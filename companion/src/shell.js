// The outside of a character's body and clothes, measured from the model itself, so that hands
// can rest on it and arms never pass through it. Every character wears something else.
import {V, clamp, lerp, smooth} from './maths.js';

const SLICE = 0.02, SIDES = 48;
const TRUNK = ['hips', 'spine', 'chest', 'upperChest'];

/** A rounded shape around an upright line: how far out it goes at each height and in each direction. */
class Surface {
  constructor(low, high, z) {
    Object.assign(this, {low, z, rows: Math.ceil((high - low) / SLICE) + 1});
    this.reach = new Float32Array(this.rows * SIDES);
  }

  add({x, y, z}) {
    const row = Math.round((y - this.low) / SLICE);
    if (row < 0 || row >= this.rows) return;
    const side = Math.round((Math.atan2(x, z - this.z) / (Math.PI * 2) + 1) * SIDES) % SIDES, i = row * SIDES + side;
    this.reach[i] = Math.max(this.reach[i], Math.hypot(x, z - this.z));
  }

  /** Closes the gaps between measured points and smooths out buttons and seams. */
  finish() {
    const {reach, rows} = this, near = (row, side) => reach[clamp(row, 0, rows - 1) * SIDES + (side + SIDES) % SIDES];
    for (let pass = 0; pass < 6; pass++) {
      const found = reach.slice();
      for (let row = 0; row < rows; row++) for (let side = 0; side < SIDES; side++) {
        if (near(row, side)) continue;
        const beside = [near(row, side - 1), near(row, side + 1), near(row - 1, side), near(row + 1, side)].filter(Boolean);
        if (beside.length) found[row * SIDES + side] = beside.reduce((sum, x) => sum + x, 0) / beside.length;
      }
      reach.set(found);
    }
    const calm = reach.slice();
    for (let row = 0; row < rows; row++) for (let side = 0; side < SIDES; side++) {
      calm[row * SIDES + side] = near(row, side) * 0.4 + (near(row, side - 1) + near(row, side + 1) + near(row - 1, side) + near(row + 1, side)) * 0.15;
    }
    reach.set(calm);
    return this;
  }

  /** How far out the surface is in the direction of a point. */
  at(x, y, z) {
    const {reach, rows} = this, up = clamp((y - this.low) / SLICE, 0, rows - 1), row = Math.min(Math.floor(up), rows - 2);
    const round = (Math.atan2(x, z - this.z) / (Math.PI * 2) + 1) * SIDES, side = Math.floor(round);
    const read = (r, s) => reach[r * SIDES + s % SIDES];
    return lerp(lerp(read(row, side), read(row, side + 1), round - side), lerp(read(row + 1, side), read(row + 1, side + 1), round - side), up - row);
  }

  outside(x, y, z) { return Math.hypot(x, z - this.z) - this.at(x, y, z); }

  /** How far a point is from the surface (negative inside) and which way leads out. */
  probe({x, y, z}) {
    const e = 0.012, here = this.outside(x, y, z);
    const out = V(this.outside(x + e, y, z) - this.outside(x - e, y, z), (this.outside(x, y + e, z) - this.outside(x, y - e, z)) * 0.5, this.outside(x, y, z + e) - this.outside(x, y, z - e)).divideScalar(2 * e);
    const slope = Math.max(0.35, out.length());
    return {far: here / slope, out: out.normalize()};
  }
}

export class Shell {
  /** Expects the model in its rest pose. */
  constructor(vrm, rest) {
    this.rest = rest;
    const human = vrm.humanoid, owners = new Map();
    for (const bone of Object.keys(human.humanBones)) owners.set(human.getRawBoneNode(bone), bone);
    /** Which part of the body a bone belongs to. Skirts and ribbons go with what they hang on. */
    const owner = node => { while (node && !owners.has(node)) node = node.parent; return owners.get(node) ?? 'hips'; };
    const trunk = new Set([...TRUNK, 'leftShoulder', 'rightShoulder', 'leftUpperLeg', 'rightUpperLeg']);

    this.trunk = new Surface(rest.leftLowerLeg.y, rest.neck.y, rest.spine.z);
    this.head = new Surface(rest.head.y - 0.05, rest.head.y + 0.26, rest.head.z + 0.02);
    const sleeve = {UpperArm: [], LowerArm: [], Hand: []}, points = [V(), V(), V()], between = V();
    vrm.scene.traverse(mesh => {
      if (!mesh.isSkinnedMesh) return;
      const {position, skinIndex, skinWeight} = mesh.geometry.attributes, {bones} = mesh.skeleton, {index} = mesh.geometry;
      const names = bones.map(owner), cache = new Map();
      const look = i => {
        if (cache.has(i)) return cache.get(i);
        let main = 0;
        for (let k = 1; k < 4; k++) if (skinWeight.getComponent(i, k) > skinWeight.getComponent(i, main)) main = k;
        const at = mesh.applyBoneTransform(i, V().fromBufferAttribute(position, i)).applyMatrix4(mesh.matrixWorld);
        const found = [names[skinIndex.getComponent(i, main)], at];
        cache.set(i, found);
        return found;
      };
      const face = mesh.morphTargetInfluences?.length > 0;
      for (const {start, count, materialIndex = 0} of mesh.geometry.groups.length ? mesh.geometry.groups : [{start: 0, count: index.count}]) {
        const material = [].concat(mesh.material)[materialIndex];
        if (!material || material.isOutline) continue;
        for (let i = start; i < start + count; i += 3) {
          const corners = [0, 1, 2].map(k => look(index.getX(i + k)));
          const surface = face ? this.head : corners.every(([name]) => trunk.has(name)) ? this.trunk : null;
          if (!surface) {
            for (const [name, at] of corners) {
              const part = /^left(UpperArm|LowerArm|Hand)$/.exec(name)?.[1];
              if (part) sleeve[part].push(at);
            }
            continue;
          }
          corners.forEach(([, at], k) => points[k].copy(at));
          const steps = Math.ceil(Math.max(points[0].distanceTo(points[1]), points[1].distanceTo(points[2]), points[2].distanceTo(points[0])) / (SLICE * 0.5));
          for (let a = 0; a <= steps; a++) for (let b = 0; b <= steps - a; b++) {
            surface.add(between.copy(points[0]).multiplyScalar(a / steps).addScaledVector(points[1], b / steps).addScaledVector(points[2], (steps - a - b) / steps));
          }
        }
      }
    });
    this.trunk.finish();
    this.head.finish();

    /** How thick the arms are with their sleeves, when something presses on them. */
    const thick = (points, from, to) => {
      const along = to.clone().sub(from), length = along.length(), sizes = [];
      along.normalize();
      for (const point of points) {
        const at = point.clone().sub(from), on = at.dot(along);
        if (on > length * 0.15 && on < length * 1.02) sizes.push(Math.sqrt(Math.max(0, at.lengthSq() - on * on)));
      }
      sizes.sort((a, b) => a - b);
      return sizes[Math.floor(sizes.length * 0.8)] ?? 0.03;
    };
    const pressed = size => Math.min(size, 0.028 + (size - 0.028) * 0.4); // puffy sleeves give way
    this.sleeve = {
      upper: pressed(thick(sleeve.UpperArm, rest.leftUpperArm, rest.leftLowerArm)),
      lower: pressed(thick(sleeve.LowerArm, rest.leftLowerArm, rest.leftHand)),
    };
  }

  /** Follows a point back to where it would be if the body stood in its rest pose. */
  unbend(rig, point) {
    const {rest} = this, bones = TRUNK.filter(bone => rig.turns[bone]);
    const back = bone => point.clone().sub(rig.at[bone]).applyQuaternion(rig.facing[bone].clone().invert()).add(rest[bone]);
    for (let i = bones.length - 1; i > 0; i--) {
      const here = back(bones[i]), joint = rest[bones[i]].y, share = smooth(joint - 0.05, joint + 0.05, here.y);
      if (share <= 0) continue;
      const turn = rig.facing[bones[i]];
      return share >= 1 ? [here, turn] : [back(bones[i - 1]).lerp(here, share), rig.facing[bones[i - 1]].clone().slerp(turn, share)];
    }
    return [back(bones[0]), rig.facing[bones[0]]];
  }

  /** How far a point is outside the clothes (negative inside) and which way leads out, right now. */
  probe(rig, point) {
    const {rest} = this, {head} = rig.at;
    if (point.y > head.y - 0.02 && point.distanceTo(head) < 0.35) {
      const back = rig.facing.head.clone().invert(), local = point.clone().sub(head).applyQuaternion(back).add(rest.head);
      const found = this.head.probe(local);
      found.out.applyQuaternion(rig.facing.head);
      return found;
    }
    const [local, turned] = this.unbend(rig, point);
    if (local.y > rest.neck.y - 0.01 || local.y < rest.leftLowerLeg.y) return {far: 1, out: V(0, 0, 1)};
    const found = this.trunk.probe(local);
    found.out.applyQuaternion(turned);
    return found;
  }
}
