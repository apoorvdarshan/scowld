// Small maths helpers shared by everything on the page.
import {Euler, Quaternion, Vector3} from 'three';

export const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
export const lerp = (a, b, k) => a + (b - a) * k;
/** 0 before `a`, 1 after `b`, eased in between. */
export const smooth = (a, b, x) => {
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
/** Softer at both ends than `smooth`: how a relaxed arm starts and stops. */
export const ease = k => {
  k = clamp(k);
  return k * k * k * (k * (6 * k - 15) + 10);
};
/** Moves `a` towards `b` equally fast at any frame rate. */
export const damp = (a, b, rate, dt) => lerp(a, b, 1 - Math.exp(-rate * dt));
export const hash = n => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
/** Smooth noise between -1 and 1. */
export const noise = x => {
  const i = Math.floor(x), f = x - i, k = f * f * (3 - 2 * f);
  return lerp(hash(i), hash(i + 1), k) * 2 - 1;
};

export const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);
const euler = new Euler();
/** A rotation in the character's own directions: x nods, y turns, z tilts (radians). */
export const turn = ([x, y, z]) => new Quaternion().setFromEuler(euler.set(x, y, z, 'YXZ'));

// ---------- chance ----------
let state = (Date.now() ^ 0x5bd1e995) >>> 0;
/** Fixes the random sequence, so tests and previews repeat exactly. */
export const seed = value => { state = value >>> 0; };
export const chance = () => {
  state = (state + 0x6d2b79f5) >>> 0;
  let t = state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export const between = (low, high) => lerp(low, high, chance());
/** One of `options`, never `last` when there is anything else to choose. */
export const pick = (options, last) => {
  const others = options.filter(option => option !== last), choices = others.length ? others : options;
  return choices[Math.floor(chance() * choices.length)];
};

/** A value that settles on its target like a weight on a spring. */
export class Spring {
  constructor(value = 0, {stiffness = 60, damping = 1} = {}) {
    Object.assign(this, {value, target: value, velocity: 0, stiffness, damping});
  }
  step(dt) {
    // Small steps keep a stiff spring steady when a frame takes long.
    for (let left = Math.min(dt, 0.1); left > 0; left -= 1 / 120) {
      const step = Math.min(left, 1 / 120);
      const pull = (this.target - this.value) * this.stiffness - this.velocity * 2 * this.damping * Math.sqrt(this.stiffness);
      this.velocity += pull * step;
      this.value += this.velocity * step;
    }
    return this.value;
  }
}
