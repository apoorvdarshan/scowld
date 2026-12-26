// Turns arms along their whole length. A model has one bone above the elbow and one below, so
// a hand that turns palm up would wring the cuff like a wet towel. Here extra bones share the
// turn, as the two bones in a real forearm do, and each point of a sleeve follows the nearest.
import {Bone, Matrix4, Quaternion, Skeleton, Vector3} from 'three';
import {clamp} from './maths.js';

/** The part of `rotation` that turns around `axis`. */
function around(rotation, axis) {
  const amount = rotation.x * axis.x + rotation.y * axis.y + rotation.z * axis.z;
  const turn = new Quaternion(axis.x * amount, axis.y * amount, axis.z * amount, rotation.w);
  if (turn.lengthSq() < 1e-8) return turn.identity(); // bent right back: any turn would do
  if (turn.w < 0) turn.set(-turn.x, -turn.y, -turn.z, -turn.w);
  return turn.normalize();
}

/** One bone and the two that help it. `links` lists all three from its start to its end. */
class Link {
  constructor(bone, end, follows) {
    Object.assign(this, {bone, follows, along: end.position.clone().normalize(), length: end.position.length()});
    this.rest = follows.quaternion.clone().invert();
    this.helpers = [new Bone(), new Bone()];
    this.helpers.forEach((helper, i) => { helper.name = `${bone.name}_twist${i + 1}`; });
    bone.add(...this.helpers);
  }

  /** Shares out what follows `bone` between the three links, by how far along the arm it is. */
  spread(mesh, skeleton) {
    const {position, skinIndex, skinWeight} = mesh.geometry.attributes, own = skeleton.bones.indexOf(this.bone);
    const links = this.links.map(link => skeleton.bones.indexOf(link));
    const inside = new Matrix4().multiplyMatrices(skeleton.boneInverses[own], mesh.bindMatrix), point = new Vector3();
    for (let i = 0; i < position.count; i++) {
      const joints = [0, 1, 2, 3].map(k => [skinIndex.getComponent(i, k), skinWeight.getComponent(i, k)]).filter(([, weight]) => weight > 0);
      const at = joints.findIndex(([joint]) => joint === own);
      if (at < 0) continue;
      const [[, weight]] = joints.splice(at, 1);
      const far = clamp(point.fromBufferAttribute(position, i).applyMatrix4(inside).dot(this.along) / this.length) * 2, first = far < 1 ? 0 : 1;
      joints.push([links[first], weight * (first + 1 - far)], [links[first + 1], weight * (far - first)]);
      // Graphics hardware takes four bones for each point: leave out the one that matters least.
      joints.sort((a, b) => b[1] - a[1]).splice(4);
      const total = joints.reduce((sum, [, share]) => sum + share, 0);
      for (let k = 0; k < 4; k++) {
        const [joint, share] = joints[k] ?? [0, 0];
        skinIndex.setComponent(i, k, joint);
        skinWeight.setComponent(i, k, share / total);
      }
    }
    skinIndex.needsUpdate = skinWeight.needsUpdate = true;
  }
}

/** The upper arm keeps its turn at the elbow and gives it up towards the shoulder. */
class Upper extends Link {
  constructor(bone, end) { super(bone, end, bone); }
  get links() { return [...this.helpers, this.bone]; }
  step() {
    const back = around(this.rest.clone().multiply(this.bone.quaternion), this.along).invert();
    this.helpers[0].quaternion.copy(back);
    this.helpers[1].quaternion.identity().slerp(back, 0.5);
  }
}

/** The forearm takes on the hand's turn, more and more towards the wrist. */
class Lower extends Link {
  constructor(bone, end) { super(bone, end, end); }
  get links() { return [this.bone, ...this.helpers]; }
  step() {
    const turned = around(this.follows.quaternion.clone().multiply(this.rest), this.along);
    this.helpers[0].quaternion.identity().slerp(turned, 0.5);
    this.helpers[1].quaternion.copy(turned);
  }
}

export class Twist {
  /** Expects the model in its rest pose. */
  constructor(vrm) {
    this.links = ['left', 'right'].flatMap(side => {
      const [upper, lower, hand] = ['UpperArm', 'LowerArm', 'Hand'].map(name => vrm.humanoid.getRawBoneNode(side + name));
      return upper && lower && hand ? [new Upper(upper, lower), new Lower(lower, hand)] : [];
    });
    const wider = new Map(), done = new Set();
    vrm.scene.traverse(mesh => {
      if (!mesh.isSkinnedMesh) return;
      const {skeleton} = mesh, links = this.links.filter(({bone}) => skeleton.bones.includes(bone));
      if (!links.length) return;
      if (!wider.has(skeleton)) {
        // The new bones start where their arm does, so they share its place in the rest pose.
        const bones = [...skeleton.bones], inverses = [...skeleton.boneInverses];
        for (const {bone, helpers} of links) for (const helper of helpers) {
          bones.push(helper);
          inverses.push(skeleton.boneInverses[skeleton.bones.indexOf(bone)].clone());
        }
        wider.set(skeleton, new Skeleton(bones, inverses));
      }
      mesh.bind(wider.get(skeleton), mesh.bindMatrix);
      const {skinIndex} = mesh.geometry.attributes; // parts of a model can share their points
      if (!done.has(skinIndex)) for (const link of links) link.spread(mesh, mesh.skeleton);
      done.add(skinIndex);
    });
    for (const skeleton of wider.keys()) skeleton.dispose();
  }

  /** Call once the arms are where they should be. */
  step() { for (const link of this.links) link.step(); }
}
