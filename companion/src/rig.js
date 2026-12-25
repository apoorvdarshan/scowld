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

  /**
   * Bends a two-bone limb so its end reaches `target`, with the elbow or knee towards
   * `pole`. `roll` is how much the upper bone turns with the bend: all of it is
   * anatomically right, but sleeves look better with a little less.
   */
  reach([upper, lower, end], target, pole, {along, bends, roll = 0.7}) {
    const start = this.at[upper], a = this.length[lower], b = this.length[end];
    const line = target.clone().sub(start);
    const distance = clamp(line.length(), Math.abs(a - b) + 0.01, (a + b) * 0.9985);
    line.normalize();
    const side = pole.clone().addScaledVector(line, -pole.dot(line)).normalize();
    const cos = clamp((a * a + distance * distance - b * b) / (2 * a * distance), -1, 1), sin = Math.sqrt(1 - cos * cos);
    const first = line.clone().multiplyScalar(cos).addScaledVector(side, sin);
    const inwards = line.clone().multiplyScalar(sin).addScaledVector(side, -cos);
    const joint = start.clone().addScaledVector(first, a);
    const second = start.clone().addScaledVector(line, distance).sub(joint).normalize();

    const above = this.facing[this.parent[upper]];
    const rested = along.clone().applyQuaternion(above);
    const shortest = new Quaternion().setFromUnitVectors(rested, first).multiply(above);
    const hinged = frame(along, bends, first, inwards);
    this.face(upper, shortest.slerp(hinged, roll));
    const now = along.clone().applyQuaternion(this.facing[upper]);
    this.face(lower, new Quaternion().setFromUnitVectors(now, second).multiply(this.facing[upper]));
    this.place(end);
  }

  /** Puts the hand on `target`. `fingers` and `palm` are the directions they point in. */
  arm(side, target, {pole, fingers, palm}) {
    const s = side === 'left' ? 1 : -1, along = V(s, 0, 0), bones = ARM(side);
    this.reach(bones.slice(1), target, pole, {along, bends: V(0, 0, 1)});
    if (!fingers) {
      this.turns[bones[3]].identity();
      this.place(bones[3]);
      return;
    }
    const wanted = frame(along, V(0, -1, 0), fingers.clone().normalize(), palm.clone().normalize());
    // Real wrists barely roll: the forearm does most of it.
    const local = this.facing[bones[2]].clone().invert().multiply(wanted);
    const roll = new Quaternion(local.x, 0, 0, local.w).normalize();
    if (roll.w < 0) roll.set(-roll.x, 0, 0, -roll.w);
    this.turns[bones[2]].multiply(new Quaternion().slerp(roll, 0.55));
    this.place(bones[2]);
    this.face(bones[3], wanted);
  }

  /** Keeps a foot planted while the hips move. */
  leg(side, target, {out = 0, knee = 0.1} = {}) {
    const s = side === 'left' ? 1 : -1, names = ['UpperLeg', 'LowerLeg', 'Foot'].map(name => side + name);
    this.reach(names, target, V(s * (knee + out * 0.6), 0, 1), {along: V(0, -1, 0), bends: V(0, 0, -1), roll: 1});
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

  /** The rotations of some bones, to blend from later. */
  snapshot(bones) {
    return Object.fromEntries(bones.filter(bone => this.turns[bone]).map(bone => [bone, this.turns[bone].clone()]));
  }

  /** Blends bones from a snapshot to where they are now. `amount` gets 0-1 per bone. */
  blend(from, amount) {
    for (const [bone, rotation] of Object.entries(from)) {
      const wanted = this.turns[bone];
      this.turns[bone] = rotation.clone().slerp(wanted, amount(bone));
    }
  }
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
