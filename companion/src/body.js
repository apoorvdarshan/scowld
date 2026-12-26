// Moves the body. Three things add up: the idle clip (breathing), a stance that lasts
// (arms crossed, hands behind the back) and a gesture on top (a wave). Arms glide from
// whatever they were doing to whatever comes next, even when interrupted halfway.
import {Vector3} from 'three';
import {ASIDE, GESTURES, HANDS, STANCES} from './gestures.js';
import {ARM, HAND, Rig, rotation} from './rig.js';
import {Spring, V, chance, clamp, ease, lerp, noise, smooth, turn} from './maths.js';

// Upper arms lead and fingers arrive last, as they do on people.
const PACE = {Shoulder: 0.82, UpperArm: 0.88, LowerArm: 1, Hand: 1.14};
const pace = bone => PACE[/Shoulder|UpperArm|LowerArm|Hand$/.exec(bone)?.[0]] ?? 1.22;
const DETOUR = 7; // how fast an arm may swerve around the body, in radians a second
const wrap = angle => Math.atan2(Math.sin(angle), Math.cos(angle));
const BENDS = ['hips', 'spine', 'chest', 'neck', 'head'];

/** Fades out the difference between an old angle and a new one without a jump in speed. */
class Glide {
  constructor(offset, speed, time) {
    this.sign = offset < 0 ? -1 : 1;
    this.offset = Math.abs(offset);
    this.speed = clamp(speed * this.sign, -12, 5);
    // Already on the way there: don't take longer than the motion needs.
    this.time = this.speed < 0 ? Math.min(time, Math.max(0.12, -5 * this.offset / this.speed)) : time;
    this.now = 0;
  }
  /** What is left of the difference after another `dt`. */
  step(dt) {
    this.now += dt;
    const {offset: x, speed: v, time: T, now: t} = this;
    if (t >= T) return 0;
    const a = Math.max(0, (-8 * v * T - 20 * x) / (T * T));
    const A = -(a * T * T + 6 * v * T + 12 * x) / (2 * T ** 5);
    const B = (3 * a * T * T + 16 * v * T + 30 * x) / (2 * T ** 4);
    const C = -(3 * a * T * T + 12 * v * T + 20 * x) / (2 * T ** 3);
    return this.sign * (A * t ** 5 + B * t ** 4 + C * t ** 3 + (a / 2) * t * t + v * t + x);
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
    this.dt = dt;
    if (this.gesture && this.clock - this.gesture.since >= this.gesture.lasts) this.gesture = null;

    const stance = this.pose(STANCES[this.stance.name], this.stance, talk);
    const gesture = this.gesture && this.pose(this.gesture.plan, this.gesture, talk);
    this.now = {stance, gesture};

    this.actor.begin(time);
    rig.shift.sub(this.middle).multiplyScalar(0.8);
    this.trunk(dt, stance, gesture, talk, look, calm);
    rig.update();
    this.legs(stance, gesture);

    // Folded hands need each other. A hand on the hip or behind the back can stay there alone.
    const apart = STANCES[this.stance.name].pair && gesture && (gesture.left || gesture.right);
    const plans = ['left', 'right'].map(side => {
      const own = gesture?.[side], pose = own ?? (apart ? null : stance[side]);
      return {side, pose, from: own ? this.gesture : pose ? this.stance : null};
    });
    // The arm that lies on top goes last, so it can rest on the other one.
    plans.sort((a, b) => !!a.pose?.over - !!b.pose?.over);
    for (const plan of plans) this.aim(plan);
    for (const plan of plans) this.move(plan, dt);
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

  // ---------- staying outside of the body ----------
  /** The points of an arm that could touch something: [where, how thick, how far it moves with the wrist, whether the hand rests on it]. */
  feelers(side, give) {
    const {at} = this.rig, {sleeve} = this.actor.shell, size = this.fit.scale, [, upper, lower, hand] = ARM(side);
    const knuckle = at[`${side}MiddleProximal`] ?? at[hand], points = [
      [at[hand], sleeve.lower * 0.8 - give, 1], [at[lower].clone().lerp(at[hand], 0.55), sleeve.lower * 0.9 - give, 0.55],
      [at[hand].clone().lerp(knuckle, 0.6), 0.017 * size, 1, true], [knuckle, 0.014 * size, 1, true],
    ];
    for (const finger of ['Index', 'Middle', 'Little', 'Thumb']) for (const joint of ['Intermediate', 'Distal']) {
      const point = at[`${side}${finger}${joint}`];
      if (point) points.push([point, 0.011 * size, 1, finger !== 'Thumb']);
    }
    // A straight arm moves its elbow with the hand. A bent one can turn it away, see `turnOut`.
    const straight = 1 - this.crook(side);
    if (straight > 0.05) points.push([at[lower], sleeve.upper - give, 0.5 / straight]);
    return points;
  }

  /** How much of a bend there is to turn: 0 for a straight arm. */
  crook(side) {
    const {at} = this.rig, [, upper, lower, hand] = ARM(side), line = at[hand].clone().sub(at[upper]).normalize(), elbow = at[lower].clone().sub(at[upper]);
    return smooth(0.02, 0.08, elbow.addScaledVector(line, -elbow.dot(line)).length() / this.fit.scale);
  }

  /**
   * How far to move the wrist so that nothing is inside the body, or so that the hand rests
   * on it. `up` is the only way a resting hand may move: straight off what it lies on.
   * `give` is how far a sleeve may sink into loose clothes.
   */
  room(side, {rests, over, inside} = {}, {up, give = 0} = {}) {
    const {rig} = this, {shell} = this.actor, push = V(), other = over && this.rods(side === 'left' ? 'right' : 'left');
    let most = 0, gap = Infinity;
    for (const [point, thick, follows, touches] of this.feelers(side, give)) {
      const {far, out} = shell.probe(rig, point), away = up && out.dot(up) > 0.3 ? up : out;
      if (inside) {
        // A hand in a pocket goes under the cloth instead.
        const sticks = far + thick;
        if (touches !== undefined && sticks > most) { most = sticks; push.copy(out).multiplyScalar(-sticks); }
        continue;
      }
      let free = (far - thick) / Math.max(0.3, out.dot(away));
      // Whatever lies on the other arm goes over it, away from the body.
      for (const [from, to, size] of other || []) free = Math.min(free, clearance(point, away, from, to, size + thick));
      if (-free / follows > most) { most = -free / follows; push.copy(away).multiplyScalar(most); }
      if (touches) gap = Math.min(gap, free);
    }
    if (rests && up && most <= 0 && gap > 0.002) push.copy(up).multiplyScalar(-Math.min(gap, 0.03));
    return push;
  }

  /** An arm as three rounded rods: [from, to, thickness]. */
  rods(side) {
    const {at} = this.rig, {sleeve} = this.actor.shell, size = this.fit.scale, [, upper, lower, hand] = ARM(side);
    return [[at[upper], at[lower], sleeve.upper], [at[lower], at[hand], sleeve.lower], [at[hand], at[`${side}MiddleIntermediate`] ?? at[hand], 0.018 * size]];
  }

  /** Which way a bent elbow has to turn to stay outside, if it isn't. */
  turnOut(side, give = 0) {
    const {rig} = this, {shell} = this.actor, bent = this.crook(side), {far, out} = shell.probe(rig, rig.at[`${side}LowerArm`]), inside = (shell.sleeve.upper - give - far) * bent;
    return inside > 0.002 ? out.multiplyScalar(inside / (0.12 * this.fit.scale)) : null;
  }

  /**
   * Brings an arm into a pose, as far as the body, the clothes and the other arm allow.
   * `memory` keeps what that took from one moment to the next, so it never changes suddenly.
   */
  hold(side, pose, memory) {
    const {rig} = this, joints = ARM(side).slice(1), s = side === 'left' ? 1 : -1, on = pose.on ?? 'chest', turned = rig.facing[on];
    const direction = v => v && new Vector3(...v).applyQuaternion(turned);
    const target = on === 'root' ? this.fit.point(pose.at) : rig.follow(on, this.fit.point(pose.at));
    const pole = direction(pose.pole ?? [s * 0.5, -1, -0.15]).normalize(), fingers = direction(pose.fingers), palm = direction(pose.palm);
    const up = pose.rests && palm.clone().normalize().negate();
    // Thick clothes may push the hand away, but never so far that the arm goes straight.
    const shoulder = rig.at[`${side}UpperArm`], longest = Math.max(target.distanceTo(shoulder), (rig.length[`${side}LowerArm`] + rig.length[`${side}Hand`]) * 0.92);
    rig.hand(side, typeof pose.hand === 'string' ? HANDS[pose.hand] : pose.hand ?? HANDS.relaxed);
    let plain;
    for (let i = 0; ; i++) {
      rig.arm(side, target, {pole, fingers, palm});
      rig.update(HAND(side));
      plain ??= rig.read(joints);
      if (i === 4) break;
      const push = this.room(side, pose, {up}), out = this.turnOut(side);
      if (!out && push.lengthSq() < 1e-6) break;
      target.add(push).sub(shoulder).clampLength(0, longest).add(shoulder);
      if (out) pole.add(out);
    }
    memory[side] = this.ease(side, joints, plain, memory[side]);
  }

  /** Changes how far some joints are from `plain` only as fast as an arm can move. Returns how far they are now. */
  ease(side, joints, plain, before) {
    const {rig} = this, wanted = rig.read(joints), now = {};
    for (const bone of joints) {
      const was = before?.[bone], change = wanted[bone].map((angle, i) => {
        if (bone.endsWith('LowerArm') && i !== 1) return 0; // elbows are hinges
        return wrap(angle - plain[bone][i]) - (was?.[i] ?? 0);
      });
      const share = was ? Math.min(1, DETOUR * this.dt / Math.max(1e-6, Math.hypot(...change))) : 1;
      now[bone] = change.map((x, i) => (was?.[i] ?? 0) + x * share);
      rig.turns[bone].copy(rotation(bone, plain[bone].map((angle, i) => angle + now[bone][i])));
    }
    rig.update(ARM(side));
    rig.update(HAND(side));
    return now;
  }

  /** Lifts a moving arm out of whatever it would pass through. Loose clothes give way a little. */
  free(side, pose) {
    const {rig} = this, give = (pose ? 0.012 : 0.045 - (this.manner.arms ?? 0)) * this.fit.scale;
    for (let i = 0; i < 3; i++) {
      rig.update(HAND(side));
      const push = this.room(side, {inside: pose?.inside}, {give}), out = this.turnOut(side, give);
      if (!out && push.lengthSq() < 1e-6) return;
      rig.shove(side, push, out, this.crook(side));
    }
  }

  /** Leads a moving arm around the body, starting from the way around it took a moment ago. */
  steer(side, pose) {
    const {rig} = this, state = this.sides[side], joints = ARM(side).slice(1, 3), plain = rig.read(joints), keep = Math.exp(-this.dt * 9);
    if (state.detour) {
      for (const bone of joints) rig.turns[bone].copy(rotation(bone, plain[bone].map((angle, i) => angle + state.detour[bone][i] * keep)));
      rig.update(ARM(side));
    }
    this.free(side, pose);
    state.detour = this.ease(side, joints, plain, state.detour ?? Object.fromEntries(joints.map(bone => [bone, [0, 0, 0]])));
  }

  // ---------- arms ----------
  /** Where an arm should end up: `plan.goal`, as angles. */
  aim(plan) {
    const {rig} = this, {side, pose} = plan, s = side === 'left' ? 1 : -1, [shoulder] = ARM(side);
    plan.bones = [...ARM(side), ...HAND(side)].filter(bone => rig.turns[bone]);
    rig.add(shoulder, [0, 0, s * (this.shrug[side === 'left' ? 0 : 1] + (pose?.lift ?? 0))]);
    rig.update(ARM(side));
    if (pose) this.hold(side, pose, (plan.from.fixes ??= {}));
    else {
      rig.add(`${side}LowerArm`, [0, -s * 0.22, 0]); // the idle clip holds its elbows rather straight
      rig.hand(side, HANDS.relaxed);
      rig.update(ARM(side));
    }
    plan.goal = rig.read(plan.bones);
  }

  /** Takes an arm closer to where it should be. */
  move({side, pose, from, bones, goal}, dt) {
    const {rig} = this, state = this.sides[side], s = side === 'left' ? 1 : -1;
    // A new pose: start gliding from the old one.
    const fresh = state.last && state.from !== from;
    if (fresh) {
      // Hands come out from behind the back around the side, not through the middle.
      const around = !!pose?.behind !== !!state.behind;
      const time = (pose?.time ?? 0.62) / this.manner.pace * (around ? 1.5 : 1);
      Object.assign(state, {time, now: 0, around, aside: {}, inward: around || pose?.wide ? 0 : this.inward(side, state.wrist)});
    }
    if (state.around && state.now < state.time) {
      this.hold(side, side === 'left' ? ASIDE : mirror({left: ASIDE}).right, state.aside);
      const aside = rig.read(bones), share = smooth(0.2, 0.9, state.now / state.time);
      for (const bone of bones) goal[bone] = goal[bone].map((angle, i) => lerp(aside[bone][i], angle, share));
    }
    if (fresh) state.glides = Object.fromEntries(bones.map(bone => [bone, goal[bone].map((angle, i) => new Glide(state.last[bone][i] - angle, (state.last[bone][i] - state.before[bone][i]) / dt, state.time * pace(bone)))]));
    Object.assign(state, {from, behind: pose?.behind, now: (state.now ?? 0) + dt});
    const moving = state.now < state.time * 1.3, inward = state.inward && state.now < state.time ? state.inward * Math.sin(Math.PI * state.now / state.time) ** 2 : 0;
    for (const bone of bones) {
      let now = goal[bone];
      if (moving && state.glides) {
        now = now.map((angle, i) => angle + state.glides[bone][i].step(dt));
        if (bone === `${side}UpperArm`) now[0] += inward;
        now = Rig.within(bone, s, now);
      }
      rig.turns[bone].copy(rotation(bone, now));
      rig.place(bone);
    }
    this.steer(side, pose);
    state.wrist = this.wrist(side);
    const last = rig.read(bones);
    state.before = state.last ?? last;
    state.last = last;
  }
}

/** How much room is left between a point and a rod when the point may only move along `out`. */
function clearance(point, out, from, to, thick) {
  const along = to.clone().sub(from), start = point.clone().sub(from);
  const flat = v => v.clone().addScaledVector(out, -v.dot(out));
  const across = flat(along), share = clamp(flat(start).dot(across) / Math.max(1e-8, across.lengthSq()));
  start.addScaledVector(along, -share);
  const beside = flat(start).length();
  return beside >= thick ? Infinity : start.dot(out) - Math.sqrt(thick * thick - beside * beside);
}

export {ease, smooth};
