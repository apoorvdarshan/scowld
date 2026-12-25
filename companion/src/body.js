// Moves the body. Three things add up: the idle clip (breathing), a stance that lasts
// (arms crossed, hands behind the back) and a gesture on top (a wave). Arms glide from
// whatever they were doing to whatever comes next, even when interrupted halfway.
import {Quaternion, Vector3} from 'three';
import {GESTURES, HANDS, STANCES} from './gestures.js';
import {ARM, HAND} from './rig.js';
import {Spring, V, chance, clamp, ease, noise, smooth, turn} from './maths.js';

// Upper arms lead and fingers arrive last, as they do on people.
const PACE = {Shoulder: 0.82, UpperArm: 0.88, LowerArm: 1, Hand: 1.14};
const pace = bone => PACE[/Shoulder|UpperArm|LowerArm|Hand$/.exec(bone)?.[0]] ?? 1.22;
const BENDS = ['hips', 'spine', 'chest', 'neck', 'head'];

/** Fades out the difference between an old pose and a new one without a jump in speed. */
class Glide {
  constructor(last, before, wanted, time, dt) {
    const offset = last.clone().multiply(wanted.clone().invert());
    if (offset.w < 0) offset.set(-offset.x, -offset.y, -offset.z, -offset.w);
    const size = Math.hypot(offset.x, offset.y, offset.z);
    this.angle = 2 * Math.atan2(size, offset.w);
    this.axis = size > 1e-6 ? V(offset.x / size, offset.y / size, offset.z / size) : V(1, 0, 0);
    const earlier = before.clone().multiply(wanted.clone().invert());
    const was = 2 * Math.atan2(earlier.x * this.axis.x + earlier.y * this.axis.y + earlier.z * this.axis.z, earlier.w);
    this.time = time;
    this.speed = clamp((this.angle - was) / dt, -12, 6);
    // Already on the way there: don't take longer than the motion needs.
    if (this.speed < 0) this.time = Math.min(time, Math.max(0.12, -5 * this.angle / this.speed));
    this.now = 0;
    this.turn = new Quaternion();
  }
  get done() { return this.now >= this.time; }
  apply(wanted, dt) {
    this.now += dt;
    if (this.done) return wanted;
    const {angle: x, speed: v, time: T, now: t} = this;
    const a = Math.max(0, (-8 * v * T - 20 * x) / (T * T));
    const A = -(a * T * T + 6 * v * T + 12 * x) / (2 * T ** 5);
    const B = (3 * a * T * T + 16 * v * T + 30 * x) / (2 * T ** 4);
    const C = -(3 * a * T * T + 12 * v * T + 20 * x) / (2 * T ** 3);
    const left = A * t ** 5 + B * t ** 4 + C * t ** 3 + (a / 2) * t * t + v * t + x;
    return this.turn.setFromAxisAngle(this.axis, left).multiply(wanted);
  }
}

const flip = ([x, y, z]) => [-x, y, z];
const flipTurn = ([x, y, z]) => [x, -y, -z];
/** The same pose with left and right swapped. */
export function mirror(pose) {
  const arm = side => side && {...side, at: flip(side.at), pole: side.pole && flip(side.pole), fingers: side.fingers && flip(side.fingers), palm: side.palm && flip(side.palm)};
  const out = {...pose, left: arm(pose.right), right: arm(pose.left)};
  for (const name of BENDS) if (pose[name]) out[name] = flipTurn(pose[name]);
  if (pose.shift) out.shift = flip(pose.shift);
  if (pose.up) out.up = [pose.up[1], pose.up[0]];
  if (pose.glance) out.glance = [-pose.glance[0], pose.glance[1]];
  return out;
}

export class Body {
  /** `manner` is how this character moves: {pace, size, bounce, feet, slouch}. */
  constructor(actor, manner = {}) {
    Object.assign(this, {actor, rig: actor.rig, fit: actor.fit});
    this.manner = {pace: 1, size: 1, bounce: 1, feet: 0.05, turnout: 0.2, ...manner};
    this.stance = {name: 'sides', since: 0};
    this.gesture = null;
    this.clock = 0;
    this.sides = {left: {}, right: {}};
    this.springs = {};
    for (const name of [...BENDS, 'shift']) this.springs[name] = [0, 1, 2].map(() => new Spring(0, {stiffness: 42 * this.manner.pace, damping: 0.86}));
    this.springs.up = [0, 1].map(() => new Spring(0, {stiffness: 60 * this.manner.pace, damping: 0.8}));
    this.center();
  }

  /** The idle clip stands and looks a little to one side. Finds out how far, to undo it. */
  center() {
    const {actor, rig} = this, {length} = actor.idle, middle = V(), feet = V(), count = 24;
    this.aside = [0, 0];
    for (let i = 0; i < count; i++) {
      actor.begin(i / count * length);
      rig.update();
      middle.add(rig.shift);
      feet.add(rig.at.leftFoot).add(rig.at.rightFoot);
      const ahead = V(0, 0, 1).applyQuaternion(rig.facing.head);
      this.aside[0] += Math.atan2(ahead.x, ahead.z) / count;
      this.aside[1] -= Math.asin(ahead.y) / count;
    }
    this.middle = middle.divideScalar(count);
    this.lean = feet.divideScalar(count * 2).sub(this.middle).setY(0); // hips rest over one leg
  }

  // ---------- what to do ----------
  /** Changes how they stand until told otherwise. */
  stand(name) {
    if (this.stance.name !== name && STANCES[name]) this.stance = {name, since: this.clock, mirrored: chance() < 0.4};
  }

  /** How far to turn the head to face a point: [turn, nod]. */
  towards(point) {
    const head = this.rig.at.head, x = point.x - head.x, y = point.y - head.y - 0.06 * this.fit.scale, z = point.z - head.z;
    return [clamp(Math.atan2(x, z), -0.95, 0.95), clamp(-Math.atan2(y, Math.hypot(x, z)), -0.4, 0.4)];
  }

  /** Plays a gesture. Returns its length in seconds. */
  play(name, {size = 1, mirrored = false, lasts} = {}) {
    const plan = GESTURES[name];
    if (!plan) return 0;
    this.gesture = {name, plan, size, mirrored, since: this.clock, lasts: lasts ?? plan.lasts};
    return this.gesture.lasts;
  }

  /** Ends the gesture early. */
  rest() { this.gesture = null; }

  get busy() { return this.gesture !== null; }

  // ---------- each frame ----------
  step(dt, {time, talk = {level: 0, beat: 0}, look = [0, 0], calm = 1} = {}) {
    const {rig, manner} = this;
    this.clock += dt;
    if (this.gesture && this.clock - this.gesture.since >= this.gesture.lasts) this.gesture = null;

    const stance = this.pose(STANCES[this.stance.name], this.stance, talk);
    const gesture = this.gesture && this.pose(this.gesture.plan, this.gesture, talk);
    this.now = {stance, gesture};

    this.actor.begin(time);
    rig.shift.sub(this.middle).multiplyScalar(0.8);
    this.trunk(dt, stance, gesture, talk, look, calm);
    rig.update();
    this.legs(stance, gesture);

    const pair = STANCES[this.stance.name].pair && gesture && (gesture.left || gesture.right);
    for (const side of ['left', 'right']) {
      const own = gesture?.[side], held = pair ? null : stance[side];
      const from = own ? this.gesture : held ? this.stance : null;
      this.arm(side, own ?? held, from, dt, gesture?.speed ?? 1);
    }
    this.actor.finish(dt);
  }

  pose(plan, played, talk) {
    const t = this.clock - played.since;
    const pose = plan.move(t, {
      size: (played.size ?? 1) * this.manner.size, left: (played.lasts ?? Infinity) - t, talk, bounce: this.manner.bounce,
    });
    return played.mirrored ? mirror(pose) : pose;
  }

  trunk(dt, stance, gesture, talk, look, calm) {
    const {rig, springs, manner} = this, t = this.clock;
    const yaw = look[0] - this.aside[0], pitch = look[1] - this.aside[1];
    // Looking around starts with the eyes, then the head follows, then the shoulders.
    const base = {
      head: [pitch * 0.5, yaw * 0.5, 0], neck: [pitch * 0.2, yaw * 0.2, 0], chest: [0, yaw * 0.12, 0], spine: [0, yaw * 0.06, 0], hips: [0, 0, 0],
    };
    const alive = 0.35 + talk.level * 1.1;
    base.head[0] += (talk.beat * 0.075 + noise(t * 1.3 + 5) * 0.03 * alive) * manner.bounce * calm;
    base.head[1] += noise(t * 0.62 + 30) * 0.06 * alive * calm;
    base.head[2] += noise(t * 0.51 + 70) * 0.075 * alive * calm;
    base.chest[1] += noise(t * 0.4 + 11) * 0.03 * alive * calm;
    base.spine[2] += noise(t * 0.33 + 23) * 0.018 * alive * calm;
    base.spine[0] += (manner.slouch ?? 0) * 0.5;
    base.neck[0] += (manner.slouch ?? 0) * 0.35;
    for (const name of BENDS) {
      springs[name].forEach((spring, i) => {
        const during = gesture?.[name] ? gesture[name][i] : (stance[name]?.[i] ?? 0) * (gesture ? 0.6 : 1);
        spring.target = base[name][i] + during;
      });
      rig.add(name, turn(springs[name].map(spring => spring.step(dt))));
    }
    const shift = gesture?.shift ?? stance.shift ?? [0, 0, 0];
    springs.shift.forEach((spring, i) => {
      spring.target = shift[i] * this.fit.scale;
      rig.shift.setComponent(i, rig.shift.getComponent(i) + spring.step(dt));
    });
    const up = gesture?.up ?? stance.up ?? [0, 0];
    springs.up.forEach((spring, i) => {
      spring.target = up[i] + talk.beat * 0.03;
      this.shrug ??= [0, 0];
      this.shrug[i] = spring.step(dt);
    });
    if (rig.turns.upperChest) rig.add('upperChest', [0, 0, 0]);
  }

  legs(stance, gesture) {
    const {rig, manner} = this, feet = gesture?.feet ?? stance.feet ?? manner.feet;
    for (const side of ['left', 'right']) {
      const s = side === 'left' ? 1 : -1, foot = rig.rest[`${side}Foot`];
      const lift = Math.max(0, rig.shift.y); // jumping takes the feet along
      const target = V(s * feet * this.fit.scale + this.lean.x * 0.6, foot.y + lift, foot.z + (side === 'left' ? 0.015 : -0.02));
      rig.leg(side, target, {out: manner.turnout, knee: 0.12});
      if (lift > 0.004) { rig.add(`${side}Foot`, [clamp(lift * 6, 0, 0.7), 0, 0]); rig.place(`${side}Foot`); }
    }
  }

  /** Where the wrist is, seen from the shoulder: [outwards, up]. */
  wrist(side) {
    const {at} = this.rig, wrist = at[`${side}Hand`].clone().sub(at[`${side}UpperArm`]);
    return [(side === 'left' ? wrist.x : -wrist.x) / this.fit.scale, wrist.y / this.fit.scale];
  }

  /** People lift a hand past their chest, not out to the side. How far to turn the arm in on the way. */
  inward(side, before) {
    const now = this.wrist(side), [out] = now[1] > before[1] ? now : before;
    return 1.05 * smooth(0.15, 0.4, Math.abs(now[1] - before[1])) * smooth(-0.03, 0.1, out);
  }

  arm(side, pose, from, dt, speed) {
    const {rig, sides} = this, state = sides[side], s = side === 'left' ? 1 : -1;
    const [shoulder] = ARM(side), bones = [...ARM(side), ...HAND(side)].filter(bone => rig.turns[bone]);
    rig.add(shoulder, [0, 0, s * (this.shrug[side === 'left' ? 0 : 1] + (pose?.lift ?? 0))]);
    for (const bone of ARM(side)) rig.place(bone);
    if (pose) {
      const on = pose.on ?? 'chest', turned = rig.facing[on];
      const direction = v => v && new Vector3(...v).applyQuaternion(turned);
      const target = on === 'root' ? this.fit.point(pose.at) : rig.follow(on, this.fit.point(pose.at));
      rig.arm(side, target, {pole: direction(pose.pole ?? [s * 0.5, -1, -0.15]), fingers: direction(pose.fingers), palm: direction(pose.palm)});
      rig.hand(side, typeof pose.hand === 'string' ? HANDS[pose.hand] : pose.hand ?? HANDS.relaxed);
    } else {
      // Puffy sleeves need more room beside the body.
      rig.turns[`${side}UpperArm`].premultiply(turn([0, 0, s * (this.manner.arms ?? 0)]));
      rig.hand(side, HANDS.relaxed);
    }
    // A new pose: start gliding from the old one.
    if (state.last && state.from !== from) {
      const time = (pose?.time ?? 0.62) / this.manner.pace / speed;
      state.glides = Object.fromEntries(bones.map(bone => [bone, new Glide(state.last[bone], state.before[bone], rig.turns[bone], time * pace(bone), dt)]));
      Object.assign(state, {time, now: 0, inward: this.inward(side, state.wrist)});
    }
    state.from = from;
    state.now += dt;
    for (const bone of bones) {
      const glide = state.glides?.[bone];
      if (glide && !glide.done) rig.turns[bone].copy(glide.apply(rig.turns[bone], dt));
      if (state.inward && state.now < state.time && bone === `${side}UpperArm`) rig.add(bone, [state.inward * Math.sin(Math.PI * state.now / state.time) ** 2, 0, 0]);
      rig.place(bone);
    }
    state.wrist = this.wrist(side);
    state.before = state.last ?? rig.snapshot(bones);
    state.last = rig.snapshot(bones);
  }
}

export {ease, smooth};
