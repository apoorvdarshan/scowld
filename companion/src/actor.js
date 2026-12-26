// Loads a character and puts the skeleton, face, eyes and hair on screen.
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {VRMLoaderPlugin, VRMUtils} from '@pixiv/three-vrm';
import {VRMAnimationLoaderPlugin} from '@pixiv/three-vrm-animation';
import {BONES, Fit, Rig} from './rig.js';
import {Shell} from './shell.js';
import {Twist} from './twist.js';
import {FINISH} from './backdrop.js';
import {V, clamp, damp} from './maths.js';

const loader = new GLTFLoader();
loader.register(parser => new VRMLoaderPlugin(parser));
loader.register(parser => new VRMAnimationLoaderPlugin(parser));

/** Bella's measurements. Gestures are written for her and fitted to everyone else. */
export const BELLA = {heights: [0, 0.4976, 0.8961, 0.9541, 1.0682, 1.247, 1.3517, 1.4127, 1.558], width: 0.0822, size: 1.4127};

/** The breathing, shifting idle motion, read straight from its curves. */
class Idle {
  constructor(animation, rest) {
    const {translation, rotation} = animation.humanoidTracks;
    this.length = animation.duration;
    this.turns = [...rotation].filter(([bone]) => rest[bone]).map(([bone, track]) => [bone, track.createInterpolant(new Float32Array(4))]);
    this.hips = translation.get('hips').createInterpolant(new Float32Array(3));
    this.start = rest.hips;
    this.scale = rest.hips.y / animation.restHipsPosition.y;
  }

  pose(rig, time) {
    const now = ((time % this.length) + this.length) % this.length;
    rig.reset();
    for (const [bone, curve] of this.turns) rig.turns[bone]?.fromArray(curve.evaluate(now));
    rig.shift.fromArray(this.hips.evaluate(now)).multiplyScalar(this.scale).sub(this.start);
  }
}

export class Actor {
  static async load(modelURL, idleURL) {
    const [model, idle] = await Promise.all([loader.loadAsync(modelURL), loader.loadAsync(idleURL)]);
    const vrm = model.userData.vrm;
    VRMUtils.removeUnnecessaryVertices(model.scene);
    VRMUtils.combineSkeletons(model.scene);
    VRMUtils.rotateVRM0(vrm);
    return new Actor(vrm, idle.userData.vrmAnimations[0]);
  }

  constructor(vrm, idle) {
    this.vrm = vrm;
    this.old = vrm.meta.metaVersion === '0'; // VRM 0 models are built facing the other way
    this.root = new THREE.Group();
    this.root.add(vrm.scene);
    this.root.updateMatrixWorld(true);
    vrm.scene.traverse(node => { node.frustumCulled = false; });

    const human = vrm.humanoid, rest = {};
    this.nodes = {};
    for (const bone of [...BONES, 'leftEye', 'rightEye']) {
      const node = human.getNormalizedBoneNode(bone);
      if (!node) continue;
      this.nodes[bone] = node;
      rest[bone] = node.getWorldPosition(V());
    }
    this.rest = rest;
    this.rig = new Rig(rest);
    this.hips = this.nodes.hips.position.clone();
    this.measure();
    this.fit = new Fit(BELLA, Fit.landmarks(rest, this.crown));

    this.idle = new Idle(idle, rest);
    this.shell = new Shell(vrm, rest);
    this.twist = new Twist(vrm); // changes what the arms follow, so measure first

    this.gaze = new THREE.Object3D();
    this.root.add(this.gaze);
    if (vrm.lookAt) vrm.lookAt.target = this.gaze;

    this.findFace();
    this.findMaterials();
    this.findHair();
  }

  /** Finds the top of the head and the chin from the face itself. */
  measure() {
    const head = this.rest.head, point = V();
    let crown = 0, chin = Infinity, front = 0;
    this.vrm.scene.traverse(mesh => {
      if (!mesh.isMesh) return;
      const position = mesh.geometry.attributes.position, face = mesh.morphTargetInfluences?.length > 0;
      for (let i = 0; i < position.count; i += 3) {
        point.fromBufferAttribute(position, i);
        if (mesh.isSkinnedMesh) mesh.applyBoneTransform(i, point);
        point.applyMatrix4(mesh.matrixWorld);
        if (Math.abs(point.x) > 0.12) continue;
        if (point.y > crown && point.y < head.y + 0.36) crown = point.y;
        if (face && Math.abs(point.x) < 0.012) {
          front = Math.max(front, point.z);
          if (point.z > head.z + 0.03) chin = Math.min(chin, point.y);
        }
      }
    });
    Object.assign(this, {crown, chin, front});
  }

  // ---------- skeleton ----------
  /** Starts a frame with the idle motion that everything else builds on. */
  begin(time) { this.idle.pose(this.rig, time); }

  /** Ends a frame: moves the model, then lets hair and clothes catch up. */
  finish(dt) {
    const {rig} = this, flip = this.old ? -1 : 1;
    for (const bone of rig.names) {
      const {x, y, z, w} = rig.turns[bone];
      this.nodes[bone].quaternion.set(x * flip, y, z * flip, w);
    }
    this.nodes.hips.position.set(this.hips.x + rig.shift.x * flip, this.hips.y + rig.shift.y, this.hips.z + rig.shift.z * flip);
    this.root.updateMatrixWorld(true);
    // Hair needs small steps, or a slow frame makes it jump.
    const steps = Math.max(1, Math.min(4, Math.round(dt * 60)));
    for (let i = 0; i < steps; i++) this.vrm.update(dt / steps);
    this.twist.step();
  }

  /** Lets hair and clothes fall into place before the first frame is seen. */
  settle() {
    this.vrm.update(0);
    this.vrm.springBoneManager?.reset();
    for (let i = 0; i < 45; i++) this.vrm.update(1 / 60);
  }

  // ---------- face ----------
  /** VRoid faces can move the brows, eyes and mouth separately: "Fcl_BRW_Angry". */
  findFace() {
    this.shapes = {};
    this.weights = {};
    this.vrm.scene.traverse(mesh => {
      for (const [name, index] of Object.entries(mesh.morphTargetDictionary ?? {})) {
        const part = /Fcl_((?:ALL|BRW|EYE|MTH|HA)_.+)$/i.exec(name)?.[1].toUpperCase();
        if (part) (this.shapes[part] ??= []).push([mesh, index]);
      }
    });
    // The page sets the face itself, so the model's own presets stay out of the way.
    this.vrm.expressionManager?.resetValues();
  }

  /** Sets every part of the face at once: {BRW_JOY: 0.5, MTH_A: 0.3}. Unnamed parts relax. */
  face(parts) {
    for (const [part, targets] of Object.entries(this.shapes)) {
      const weight = clamp(parts[part] ?? 0);
      if (this.weights[part] === weight) continue;
      this.weights[part] = weight;
      for (const [mesh, index] of targets) mesh.morphTargetInfluences[index] = weight;
    }
  }

  // ---------- materials ----------
  findMaterials() {
    this.materials = new Set();
    this.vrm.scene.traverse(node => { for (const material of [].concat(node.material ?? [])) this.materials.add(material); });
    this.cheeks = {value: 0};
    /** Light from behind: `rimFrom` is where it comes from, `backdrop` the place's own colours. */
    this.light = {backdrop: {value: null}, screen: {value: new THREE.Vector2(1, 1)}, rimColor: {value: new THREE.Color(0)}, rimFrom: {value: V(0, 1, 0)}, wrap: {value: 0}};
    const cheeks = this.findCheeks();
    for (const material of this.materials) {
      if (!material.isMToonMaterial) continue;
      material.parametricRimColorFactor.set(0); // the light on the edges is our own, see below
      if (material.isOutline) {
        // Lines stay dark in bright light, or pale clothes lose their shape.
        material.outlineLightingMixFactor = 0.35;
        material.outlineColorFactor.multiplyScalar(/CLOTH/.test(material.name) ? 0.4 : 0.8);
      } else if (/CLOTH/.test(material.name)) {
        // VRoid leaves clothes and arms unshaded. A soft edge between light and shadow shows their shape.
        material.shadeColorFactor.multiply(new THREE.Color(0.62, 0.47, 0.56));
        Object.assign(material, {shadingShiftFactor: 0.02, shadingToonyFactor: 0.62});
        material.side = THREE.DoubleSide; // the inside of an open jacket
      } else if (/Body\S*SKIN/.test(material.name)) {
        material.shadeColorFactor.multiply(new THREE.Color(0.94, 0.76, 0.76));
        Object.assign(material, {shadingShiftFactor: 0.06, shadingToonyFactor: 0.6});
      } else if (/SKIN/.test(material.name)) {
        material.shadeColorFactor.multiply(new THREE.Color(0.95, 0.8, 0.8));
      }
    }
    for (const material of this.materials) {
      const skin = cheeks && /Face_00_SKIN/.test(material.name) && !material.isOutline, hair = /HAIR/.test(material.name);
      const earlier = material.onBeforeCompile;
      material.onBeforeCompile = (shader, renderer) => {
        earlier?.call(material, shader, renderer);
        const start = shader.fragmentShader.lastIndexOf('gl_FragColor'), end = shader.fragmentShader.indexOf(';', start) + 1;
        let head = FINISH, extra = 'gl_FragColor.rgb=finish(gl_FragColor.rgb,1.1);';
        if (!material.isOutline) {
          Object.assign(shader.uniforms, this.light);
          head += 'uniform sampler2D backdrop;uniform vec2 screen;uniform vec3 rimColor,rimFrom;uniform float wrap;\n';
          extra = `{float edge=1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.);
            gl_FragColor.rgb+=rimColor*pow(edge,3.)*smoothstep(-.1,.75,dot(normal,rimFrom))*(.35+gl_FragColor.rgb*.55);
            gl_FragColor.rgb=mix(gl_FragColor.rgb,texture2D(backdrop,gl_FragCoord.xy/screen).rgb,pow(edge,5.)*wrap*${hair ? '.45' : '1.'}*smoothstep(-.6,.1,normal.y));}` + extra;
        }
        if (skin) {
          Object.assign(shader.uniforms, {cheeks: this.cheeks, cheekLeft: {value: cheeks[0]}, cheekRight: {value: cheeks[1]}, cheekSize: {value: cheeks[2]}});
          head += 'uniform float cheeks,cheekSize;uniform vec2 cheekLeft,cheekRight;varying vec2 cheekUv;\n';
          extra = `{vec2 a=(cheekUv-cheekLeft)/cheekSize,b=(cheekUv-cheekRight)/cheekSize;a.y*=1.7;b.y*=1.7;
            float soft=max(exp(-dot(a,a)*1.6),exp(-dot(b,b)*1.6));
            vec2 near=dot(a,a)<dot(b,b)?a:b;float lines=smoothstep(.35,.1,abs(fract((near.x+near.y*.32)*2.2)-.5))*smoothstep(.75,.45,length(near));
            gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*vec3(1.,.5,.5),clamp(soft*cheeks*.75,0.,1.));
            gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.85,.16,.2),lines*smoothstep(.55,1.,cheeks)*.55);}` + extra;
          shader.vertexShader = 'varying vec2 cheekUv;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ncheekUv=uv;');
        }
        shader.fragmentShader = head + shader.fragmentShader.slice(0, end) + extra + shader.fragmentShader.slice(end);
      };
      const key = material.customProgramCacheKey?.bind(material);
      material.customProgramCacheKey = () => `${key?.() ?? ''}|scowld${skin ? '-skin' : hair ? '-hair' : ''}`;
      material.needsUpdate = true;
    }
  }

  /** Where the cheeks are on the face texture: under the eyes, a little outwards. */
  findCheeks() {
    const {leftEye, rightEye} = this.rest;
    if (!leftEye || !rightEye) return null;
    let mesh;
    this.vrm.scene.traverse(node => { if ([].concat(node.material ?? []).some(material => /Face_00_SKIN/.test(material.name))) mesh = node; });
    if (!mesh) return null;
    const {position, uv} = mesh.geometry.attributes, point = V();
    const nearest = target => {
      let best = Infinity, found;
      for (let i = 0; i < position.count; i++) {
        point.fromBufferAttribute(position, i);
        if (mesh.isSkinnedMesh) mesh.applyBoneTransform(i, point);
        point.applyMatrix4(mesh.matrixWorld);
        const distance = point.distanceTo(target);
        if (distance < best) { best = distance; found = new THREE.Vector2().fromBufferAttribute(uv, i); }
      }
      return found;
    };
    const drop = (leftEye.y - this.chin) * 0.42, out = leftEye.x * 2.1, z = this.front - 0.02;
    const left = nearest(V(out, leftEye.y - drop, z)), right = nearest(V(-out, leftEye.y - drop, z));
    return [left, right, left.distanceTo(right) * 0.24];
  }

  /** Colours the light that catches the character's edges, and how much of the place shows in it. */
  rim(color, strength, wrap = 0.55) {
    this.light.rimColor.value.set(color).multiplyScalar(strength);
    this.light.wrap.value = wrap;
  }

  /** Where that light comes from, for this camera. */
  aimRim(from, camera) { this.light.rimFrom.value.copy(from).transformDirection(camera.matrixWorldInverse); }

  // ---------- hair ----------
  findHair() {
    this.strands = [...(this.vrm.springBoneManager?.joints ?? [])].map(joint => {
      const {x, y, z} = joint.bone.getWorldPosition(V()), {settings} = joint;
      return {
        settings,
        weight: settings.gravityPower,
        direction: settings.gravityDir.clone(),
        // The fringe stays put, so it never blows across the eyes.
        fringe: z > this.rest.head.z + 0.02 && y > this.chin - 0.02 && Math.abs(x) < 0.14,
      };
    });
  }

  /** Blows on hair and skirts. `x`, `y` and `z` point where the wind goes. */
  wind(x, y, z) {
    const power = Math.hypot(x, y, z);
    for (const {settings, weight, direction, fringe} of this.strands) {
      const share = fringe ? 0.12 : 1;
      settings.gravityDir.copy(direction).multiplyScalar(weight).add(V(x * share, y * share, z * share));
      settings.gravityPower = settings.gravityDir.length();
      if (settings.gravityPower > 1e-5) settings.gravityDir.normalize();
      else settings.gravityDir.copy(direction);
    }
    this.breeze = damp(this.breeze ?? 0, power, 2, 1 / 60);
  }

  dispose() {
    VRMUtils.deepDispose(this.root);
  }
}
