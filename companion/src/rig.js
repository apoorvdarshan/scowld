// The character's skeleton as plain maths, in the character's own directions: metres,
// facing +Z, their left hand towards +X. Rest is a T-pose with palms down. Gestures move
// this skeleton, and actor.js copies the result onto the 3D model.
import {Matrix4, Quaternion, Vector3} from 'three';
import {V, clamp, lerp, turn} from './maths.js';

const FINGERS = ['Index', 'Middle', 'Ring', 'Little'];
const JOINTS = ['Proximal', 'Intermediate', 'Distal'];
const PARENTS = {hips: null, spine: 'hips', chest: 'spine', upperChest: 'chest', neck: 'upperChest', head: 'neck'};
for (const side of ['left', 'right']) {
  const chain = (parent, ...names) => names.reduce((above, name) => (PARENTS[side + name] = above, side + name), parent);
  chain('hips', 'UpperLeg', 'LowerLeg', 'Foot', 'Toes');
  const hand = chain('upperChest', 'Shoulder', 'UpperArm', 'LowerArm', 'Hand');
  chain(hand, 'ThumbMetacarpal', 'ThumbProximal', 'ThumbDistal');
  for (const finger of FINGERS) chain(hand, ...JOINTS.map(joint => finger + joint));
}
export const BONES = Object.keys(PARENTS);
export const ARM = side => [`${side}Shoulder`, `${side}UpperArm`, `${side}LowerArm`, `${side}Hand`];
export const HAND = side => BONES.filter(bone => bone.startsWith(side) && /Thumb|Index|Middle|Ring|Little/.test(bone));

/**
 * A rotation of an arm bone as three angles: how far it is twisted along its length, and two
 * bends. Moving between angles always goes the way a joint can. Between quaternions an arm
 * could just as well turn the other way round. Hands bend after the twist, arms before it.
 */
export function angles(bone, q) {
  const short = q.w < 0 ? -1 : 1, twist = 2 * Math.atan2(q.x * short, q.w * short);
  const plain = new Quaternion(-Math.sin(twist / 2), 0, 0, Math.cos(twist / 2));
  const bend = bone.endsWith('Hand') ? plain.multiply(q) : q.clone().multiply(plain);
  if (bend.w < 0) bend.set(-bend.x, -bend.y, -bend.z, -bend.w);
  const size = Math.hypot(bend.y, bend.z), share = size > 1e-7 ? 2 * Math.atan2(size, bend.w) / size : 2;
  return [twist, bend.y * share, bend.z * share];
}

/** Back from `angles` to a rotation. */
export function rotation(bone, [twist, y, z]) {
  const size = Math.hypot(y, z), share = size > 1e-7 ? Math.sin(size / 2) / size : 0.5;
  const along = new Quaternion(Math.sin(twist / 2), 0, 0, Math.cos(twist / 2)), bend = new Quaternion(0, y * share, z * share, Math.cos(size / 2));
  return bone.endsWith('Hand') ? along.multiply(bend) : bend.multiply(along);
}

const degrees = x => x * Math.PI / 180;
/** How far a wrist goes: comfortably, and at most. Bent towards the palm, back, to the little finger, to the thumb. */
const WRIST = {palm: [40, 68], back: [36, 60], little: [18, 32], thumb: [10, 20], roll: [80, 105]};
/** Lets a bend grow freely while it is comfortable, and ever less beyond that. */
const limit = (angle, [easy, most]) => {
  const size = Math.abs(angle), from = degrees(easy), room = degrees(most) - from;
  return size <= from ? angle : Math.sign(angle) * (from + room * (1 - Math.exp((from - size) / room)));
};

/** The rotation that takes direction `a` with `b` beside it to `c` with `d` beside it. */
function frame(a, b, c, d) {
  const basis = (x, y) => {
    const z = x.clone().cross(y).normalize();
    return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, z.clone().cross(x), z));
  };
  return basis(c, d).multiply(basis(a, b).invert());
}

export class Rig {
  /** `rest` holds each bone's position in the T-pose. */
  constructor(rest) {
    this.rest = rest;
    this.names = BONES.filter(bone => rest[bone]);
    this.parent = {};
    for (const bone of this.names) {
      let above = PARENTS[bone];
      while (above && !rest[above]) above = PARENTS[above]; // a model may lack some bones
      this.parent[bone] = above;
    }
    this.offset = {};
    this.turns = {}; // each bone's rotation from rest, in the character's directions
    this.facing = {}; // each bone's rotation once its parents have moved
    this.at = {}; // each bone's position
    for (const bone of this.names) {
      const above = this.parent[bone];
      this.offset[bone] = above ? rest[bone].clone().sub(rest[above]) : V();
      this.turns[bone] = new Quaternion();
      this.facing[bone] = new Quaternion();
      this.at[bone] = rest[bone].clone();
    }
    this.shift = V(); // how far the hips have moved
    this.length = Object.fromEntries(this.names.map(bone => [bone, this.offset[bone].length()]));
  }

  reset() {
    for (const bone of this.names) this.turns[bone].identity();
    this.shift.set(0, 0, 0);
  }

  /** Adds a rotation on top of what the bone is already doing. */
  add(bone, rotation) {
    if (!this.turns[bone] || !rotation) return;
    this.turns[bone].multiply(rotation.isQuaternion ? rotation : turn(rotation));
  }

  /** Works out where every bone ends up. */
  update(bones = this.names) {
    for (const bone of bones) this.place(bone);
  }

  place(bone) {
    const above = this.parent[bone];
    if (!above) {
      this.facing[bone].copy(this.turns[bone]);
      this.at[bone].copy(this.rest[bone]).add(this.shift);
      return;
    }
    this.facing[bone].copy(this.facing[above]).multiply(this.turns[bone]);
    this.at[bone].copy(this.offset[bone]).applyQuaternion(this.facing[above]).add(this.at[above]);
  }

  /** Where a point that touches `bone` in the T-pose is now. */
  follow(bone, point) {
    return point.clone().sub(this.rest[bone]).applyQuaternion(this.facing[bone]).add(this.at[bone]);
  }

  /** Sets a bone so that it ends up facing `rotation`. */
  face(bone, rotation) {
    this.turns[bone].copy(this.facing[this.parent[bone]]).invert().multiply(rotation);
    this.place(bone);
  }

  /** Bends a two-bone limb so its end reaches `target`, with the elbow or knee towards `pole`. */
  reach([upper, lower, end], target, pole, {along, bends}) {
    const start = this.at[upper], a = this.length[lower], b = this.length[end];
    const line = target.clone().sub(start);
    const distance = clamp(line.length(), Math.abs(a - b) + 0.01, (a + b) * 0.9995);
    line.normalize();
    const side = pole.clone().addScaledVector(line, -pole.dot(line)).normalize();
    const cos = clamp((a * a + distance * distance - b * b) / (2 * a * distance), -1, 1), sin = Math.sqrt(1 - cos * cos);
    const first = line.clone().multiplyScalar(cos).addScaledVector(side, sin);
    const inwards = line.clone().multiplyScalar(sin).addScaledVector(side, -cos);
    const joint = start.clone().addScaledVector(first, a);
    const second = start.clone().addScaledVector(line, distance).sub(joint).normalize();

    // Elbows and knees are hinges: the upper bone turns until the bend lies in their plane.
    this.face(upper, frame(along, bends, first, inwards));
    const now = along.clone().applyQuaternion(this.facing[upper]);
    this.face(lower, new Quaternion().setFromUnitVectors(now, second).multiply(this.facing[upper]));
    this.place(end);
  }

  /**
   * Puts the wrist on `target`. `fingers` and `palm` are the directions they point in, as
   * far as a wrist allows: it hardly bends sideways, and the forearm does the turning.
   */
  arm(side, target, {pole, fingers, palm}) {
    const s = side === 'left' ? 1 : -1, along = V(s, 0, 0), [, upper, lower, hand] = ARM(side);
    this.reach([upper, lower, hand], target, pole, {along, bends: V(0, 0, 1)});
    if (fingers) this.turns[hand].copy(this.wrist(s, this.facing[lower].clone().invert().multiply(frame(along, V(0, -1, 0), fingers.clone().normalize(), palm.clone().normalize()))));
    else this.turns[hand].identity();
    this.place(hand);
  }

  /** The nearest thing to `wanted` that a wrist can do. */
  wrist(s, wanted) {
    const [roll, y, z] = angles('Hand', wanted), palm = -s * z, thumb = -s * y;
    return rotation('Hand', [limit(roll, WRIST.roll), -s * limit(thumb, thumb > 0 ? WRIST.thumb : WRIST.little), -s * limit(palm, palm > 0 ? WRIST.palm : WRIST.back)]);
  }

  /** Keeps a moving joint from going further than it can. */
  static within(bone, s, [twist, y, z]) {
    const most = ([, end]) => degrees(end);
    if (bone.endsWith('LowerArm')) return [twist, -s * clamp(-s * y, 0.03, 2.7), z];
    if (!bone.endsWith('Hand')) return [twist, y, z];
    return [clamp(twist, -most(WRIST.roll), most(WRIST.roll)), -s * clamp(-s * y, -most(WRIST.little), most(WRIST.thumb)), -s * clamp(-s * z, -most(WRIST.back), most(WRIST.palm))];
  }

  /** Moves the wrist by `push` and lets the arm follow. `crook` is how bent the arm is. */
  shove(side, push, lift, crook = 1) {
    const s = side === 'left' ? 1 : -1, [, upper, lower, hand] = ARM(side), joint = {along: V(s, 0, 0), bends: V(0, 0, 1)};
    const before = [upper, lower].map(bone => this.facing[bone].clone()), wrist = this.at[hand].clone();
    // The elbow keeps its side: where it is now, seen from the line between shoulder and wrist.
    const line = wrist.clone().sub(this.at[upper]).normalize(), elbow = this.at[lower].clone().sub(this.at[upper]);
    elbow.addScaledVector(line, -elbow.dot(line));
    if (elbow.lengthSq() < 1e-6) elbow.set(s * 0.3, 0, -1);
    elbow.normalize();
    this.reach([upper, lower, hand], wrist, elbow, joint);
    const plain = [upper, lower].map(bone => this.facing[bone].clone().invert());
    // A hanging arm swings from the shoulder: it stays as straight as it was.
    const reach = wrist.distanceTo(this.at[upper]), out = push.dot(line);
    wrist.add(push).addScaledVector(line, -out).sub(this.at[upper]).setLength(reach + out * crook).add(this.at[upper]);
    this.reach([upper, lower, hand], wrist, lift ? elbow.add(lift) : elbow, joint);
    // Only the difference counts, so that a tiny push makes a tiny change.
    const after = [upper, lower].map((bone, i) => this.facing[bone].clone().multiply(plain[i]).multiply(before[i]));
    this.face(upper, after[0]);
    this.face(lower, after[1]);
    this.place(hand);
  }

  /** Keeps a foot planted while the hips move. */
  leg(side, target, {out = 0, knee = 0.1} = {}) {
    const s = side === 'left' ? 1 : -1, names = ['UpperLeg', 'LowerLeg', 'Foot'].map(name => side + name);
    this.reach(names, target, V(s * (knee + out * 0.6), 0, 1), {along: V(0, -1, 0), bends: V(0, 0, -1)});
    this.face(names[2], turn([0, s * out, 0]));
    if (this.turns[`${side}Toes`]) this.place(`${side}Toes`);
  }

  /** Curls the fingers. Every number is 0 for straight and about 1.4 for a tight fist. */
  hand(side, {fingers, spread = 0.04, thumb = [0.2, 0.15, 0.2]}) {
    const s = side === 'left' ? 1 : -1;
    FINGERS.forEach((finger, i) => {
      const curl = Array.isArray(fingers) ? fingers[i] : fingers;
      const fan = (Array.isArray(spread) ? spread[i] : spread * [1.4, 0.3, -0.8, -1.8][i]);
      JOINTS.forEach((joint, j) => {
        const bone = `${side}${finger}${joint}`;
        if (this.turns[bone]) this.turns[bone].copy(turn([0, j ? 0 : -s * fan, -s * curl * [1, 1.1, 0.75][j]]));
      });
    });
    const [across, down, bend] = thumb;
    const parts = {ThumbMetacarpal: [0, s * across, -s * down], ThumbProximal: [0, s * bend, -s * bend * 0.25], ThumbDistal: [0, s * bend * 1.1, 0]};
    for (const [name, rotation] of Object.entries(parts)) if (this.turns[side + name]) this.turns[side + name].copy(turn(rotation));
  }

  /** What some bones are doing, as angles. */
  read(bones) { return Object.fromEntries(bones.map(bone => [bone, angles(bone, this.turns[bone])])); }
}

/**
 * Gestures are written for Bella. This moves a point from her body to another one by
 * matching heights (hips, chest, shoulders, chin, eyes, top of the head) and width.
 */
export class Fit {
  static landmarks(rest, crown) {
    const eyes = (rest.leftEye ?? rest.head).y, shoulders = rest.leftUpperArm.y;
    return {
      heights: [0, rest.leftLowerLeg.y, rest.hips.y, rest.spine.y, (rest.chest ?? rest.spine).y, shoulders, rest.head.y, eyes, crown],
      width: rest.leftUpperArm.x,
      size: eyes,
    };
  }

  constructor(from, to) {
    Object.assign(this, {from, to, wide: to.width / from.width, scale: to.size / from.size});
  }

  point([x, y, z]) {
    const {from: {heights: a}, to: {heights: b}} = this;
    let i = 1;
    while (i < a.length - 1 && y > a[i]) i += 1;
    return new Vector3(x * this.wide, lerp(b[i - 1], b[i], (y - a[i - 1]) / (a[i] - a[i - 1])), z * this.scale);
  }
}
