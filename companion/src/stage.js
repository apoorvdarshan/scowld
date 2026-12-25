// The screen: renderer, camera, light and touch.
import * as THREE from 'three';
import {Backdrop} from './backdrop.js';
import {Spring, V, clamp, damp, lerp, noise, smooth} from './maths.js';

const FOV = 28;
/** What is drawn when: the place first, then the character with a few things in front. */
export const LAYER = {place: 1, people: 2};
const LIMIT = {yaw: 0.85, up: 0.42, down: -0.1, near: 3, far: 0.47};

export class Stage {
  constructor(canvas, {calm = false} = {}) {
    this.canvas = canvas;
    this.calm = calm;
    this.renderer = new THREE.WebGLRenderer({canvas, antialias: true, powerPreference: 'high-performance'});
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.scene = new THREE.Scene();
    this.backdrop = new Backdrop(this.renderer);
    this.backdrop.picture.mesh.layers.set(LAYER.people);
    this.scene.add(this.backdrop.picture.mesh);
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 220);
    this.clock = 0;
    this.auto = {zoom: new Spring(1, {stiffness: 5, damping: 1}), until: 0};
    this.user = {yaw: 0, up: 0, zoom: 1, yawSpeed: 0};
    this.shown = {yaw: 0, up: 0, zoom: 1};
    this.quality = {ratio: Math.min(2, window.devicePixelRatio || 1), frames: 0, time: 0, settled: false};
    this.size();
    new ResizeObserver(() => { this.stale = true; }).observe(canvas);
    this.listen();
  }

  /** Fits the picture to the character's height. */
  frame(actor) {
    this.actor = actor;
    this.crown = actor.crown;
    this.tall = 1.1 * actor.rest.leftEye.y / 1.4127;
    actor.light.backdrop.value = this.backdrop.colors;
    this.size();
  }

  size() {
    const width = this.canvas.clientWidth || window.innerWidth, height = this.canvas.clientHeight || window.innerHeight;
    if (!width || !height) return; // WebKit reports nothing while the tab is hidden
    this.renderer.setPixelRatio(this.quality.ratio);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.backdrop.size(width / height);
    this.actor?.light.screen.value.copy(this.renderer.getDrawingBufferSize(new THREE.Vector2()));
  }

  /** Moves closer (above 1) or further away for a few seconds. */
  zoom(amount, lasts = 3) {
    this.auto.zoom.target = this.calm ? 1 : amount;
    this.auto.until = this.clock + lasts;
  }

  step(dt) {
    this.clock += dt;
    const {auto, user, shown, camera, clock: t} = this;
    if (t > auto.until) auto.zoom.target = 1;
    auto.zoom.step(dt);
    if (!this.touching) {
      user.yaw = clamp(user.yaw + user.yawSpeed * dt, -LIMIT.yaw, LIMIT.yaw);
      user.yawSpeed = damp(user.yawSpeed, 0, 4, dt);
    }
    for (const name of ['yaw', 'up', 'zoom']) shown[name] = damp(shown[name], user[name], 12, dt);

    const drift = this.calm ? 0 : 1;
    const yaw = shown.yaw + drift * (Math.sin(t * 0.19) * 0.05 + noise(t * 0.11) * 0.03);
    const up = shown.up + drift * (Math.sin(t * 0.13 + 1) * 0.012 + 0.005);
    const zoom = shown.zoom * lerp(1, auto.zoom.value, smooth(2.2, 1.2, shown.zoom)) * (1 + drift * noise(t * 0.09 + 7) * 0.015);
    // Wide screens show more of the place, not a bigger face.
    const tall = this.tall / zoom, distance = tall / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const middle = this.crown + tall * 0.16 - tall / 2;
    const target = this.target ??= V();
    target.set(drift * noise(t * 0.17 + 3) * 0.012, middle + drift * noise(t * 0.23 + 9) * 0.006, 0);
    camera.position.set(Math.sin(yaw) * Math.cos(up), Math.sin(up), Math.cos(yaw) * Math.cos(up)).multiplyScalar(distance).add(target);
    camera.position.y = Math.max(0.12, camera.position.y);
    camera.lookAt(target);
    // Close up the place is a soft blur, from far away it is almost sharp.
    this.backdrop.blur = clamp(1.75 + Math.log2(zoom) * 1.3, 0.5, 3);
  }

  render(dt) {
    const {renderer, scene, camera, backdrop} = this;
    // A new size clears the picture, so it only changes right before one is drawn.
    if (this.adapt(dt) || this.stale) this.size();
    this.stale = false;
    camera.layers.set(LAYER.place);
    backdrop.draw(scene, camera);
    camera.layers.set(LAYER.people);
    renderer.shadowMap.needsUpdate = true; // the place shows her shadow one frame later
    renderer.render(scene, camera);
  }

  /** Gets the first picture ready. Phones compile shaders much faster side by side than one by one. */
  async prepare(place) {
    const {renderer, scene, camera, backdrop} = this;
    camera.layers.set(LAYER.place);
    const jobs = backdrop.compile(place, camera, scene);
    camera.layers.set(LAYER.people);
    for (const part of [this.actor.root, backdrop.picture.mesh]) jobs.push(renderer.compileAsync(part, camera, scene));
    await Promise.all(jobs);
  }

  /** Lowers the resolution when a phone can't keep up. Says whether it changed. */
  adapt(dt) {
    const {quality} = this;
    if (quality.settled || dt > 0.2) return false;
    quality.frames += 1;
    quality.time += dt;
    if (quality.frames < 90) return false;
    const rate = quality.frames / quality.time;
    Object.assign(quality, {frames: 0, time: 0});
    if (quality.before) {
      // No faster at a lower resolution: the system caps the frame rate (Low Power Mode).
      if (rate < quality.before * 1.12) {
        quality.ratio = quality.was;
        quality.settled = true;
        return true;
      }
    }
    if (rate > 50 || quality.ratio <= 1) {
      quality.settled = quality.checks > 4;
      quality.checks = (quality.checks ?? 0) + 1;
      quality.before = 0;
      return false;
    }
    Object.assign(quality, {before: rate, was: quality.ratio, ratio: Math.max(1, quality.ratio * 0.8)});
    return true;
  }

  dispose() {
    this.backdrop.dispose();
    this.renderer.dispose();
  }

  // ---------- touch ----------
  listen() {
    const points = new Map(), {canvas, user} = this;
    let start = null, spread = 0, last = {time: 0};
    const apart = () => { const [a, b] = [...points.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    canvas.addEventListener('pointerdown', event => {
      points.set(event.pointerId, {x: event.clientX, y: event.clientY});
      canvas.setPointerCapture?.(event.pointerId);
      this.touching = true;
      user.yawSpeed = 0;
      start = points.size === 1 ? {x: event.clientX, y: event.clientY, time: event.timeStamp, moved: false} : null;
      if (points.size === 2) spread = apart();
    });
    canvas.addEventListener('pointermove', event => {
      const point = points.get(event.pointerId);
      if (!point) return;
      const dx = event.clientX - point.x, dy = event.clientY - point.y, across = canvas.clientWidth || 1;
      Object.assign(point, {x: event.clientX, y: event.clientY});
      if (points.size === 1) {
        if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) start.moved = true;
        if (!start?.moved) return;
        user.yaw = clamp(user.yaw - dx / across * 2.4, -LIMIT.yaw, LIMIT.yaw);
        user.up = clamp(user.up + dy / across * 0.9, LIMIT.down, LIMIT.up);
        user.yawSpeed = lerp(user.yawSpeed, -dx / across * 2.4 * 60, 0.3);
      } else if (points.size === 2) {
        const now = apart();
        if (spread) user.zoom = clamp(user.zoom * now / spread, LIMIT.far, LIMIT.near);
        spread = now;
      }
    });
    const end = event => {
      if (!points.delete(event.pointerId)) return;
      this.touching = points.size > 0;
      spread = 0;
      if (event.type === 'pointerup' && start && !start.moved && event.timeStamp - start.time < 350) {
        const twice = event.timeStamp - last.time < 320 && Math.hypot(event.clientX - last.x, event.clientY - last.y) < 40;
        last = {time: twice ? 0 : event.timeStamp, x: event.clientX, y: event.clientY};
        if (twice) Object.assign(user, {yaw: 0, up: 0, zoom: 1, yawSpeed: 0});
        else this.tap(event.clientX, event.clientY);
      }
      start = null;
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('wheel', event => { event.preventDefault(); user.zoom = clamp(user.zoom * Math.exp(-event.deltaY * 0.002), LIMIT.far, LIMIT.near); }, {passive: false});
  }

  tap(x, y) {
    const part = this.partAt(x, y);
    if (part) this.onTap?.(part);
  }

  /** What is under a point on the screen: 'head', 'face', 'hand', 'body' or nothing. */
  partAt(x, y) {
    if (!this.actor) return null;
    const box = this.canvas.getBoundingClientRect(), {at} = this.actor.rig, size = this.actor.fit.scale;
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2((x - box.left) / box.width * 2 - 1, 1 - (y - box.top) / box.height * 2), this.camera);
    const near = (point, radius) => ray.ray.distanceToPoint(point) < radius * size;
    const head = at.head.clone().add(V(0, 0.085 * size, 0.02 * size));
    if (near(head, 0.135)) {
      const hit = ray.ray.closestPointToPoint(head, V());
      return hit.y > head.y + 0.03 * size ? 'head' : 'face';
    }
    if (near(at.leftHand, 0.085) || near(at.rightHand, 0.085)) return 'hand';
    const {hips} = at, top = at.upperChest ?? at.chest ?? at.spine;
    for (let i = 0; i <= 6; i++) if (near(hips.clone().lerp(top, i / 6), 0.17)) return 'body';
    return near(at.leftLowerLeg, 0.2) || near(at.rightLowerLeg, 0.2) ? 'body' : null;
  }
}
