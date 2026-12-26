// What places are furnished with: books, plants, trees and the view from a window.
import * as THREE from 'three';
import {Build} from '../scenery.js';
import {hash} from '../maths.js';

/** The surface of everything the place's own light falls on. */
export const lambert = (options = {}) => new THREE.MeshLambertMaterial({vertexColors: true, ...options});

/** Books in a row, each a little different. */
export function books(build, x, y, z, count, colors, seed = 0) {
  for (let i = 0; i < count; i++) {
    const thick = 0.028 + hash(i + seed) * 0.024, tall = 0.19 + hash(i * 3 + seed) * 0.09, leans = i === count - 1 && count > 4;
    build.box(thick, tall, 0.15, colors[Math.floor(hash(i * 7 + seed) * colors.length)], [x + thick / 2 + (leans ? 0.03 : 0), y + tall / 2, z], [0, 0, leans ? 0.2 : 0]);
    x += thick + 0.003;
  }
  return x;
}

export function plant(build, x, y, z, {pot = '#e9dccd', leaf = '#5fa36b', size = 1, leaves = 11, seed = 1} = {}) {
  build.tube(0.075 * size, 0.055 * size, 0.12 * size, pot, [x, y + 0.06 * size, z]);
  for (let i = 0; i < leaves; i++) {
    const around = i / leaves * 6.28 + hash(i + seed), out = 0.35 + hash(i * 3 + seed) * 0.75, long = (0.13 + hash(i * 5 + seed) * 0.1) * size;
    const tone = new THREE.Color(leaf).offsetHSL((hash(i + seed) - 0.5) * 0.04, 0, (hash(i * 9 + seed) - 0.5) * 0.12);
    build.ball(1, tone, [x + Math.cos(around) * Math.sin(out) * long * 0.8, y + 0.12 * size + Math.cos(out) * long * 0.8, z + Math.sin(around) * Math.sin(out) * long * 0.8], [0.028 * size, long * 0.62, 0.012 * size], 8);
    const last = build.parts.at(-1), middle = new THREE.Vector3(x + Math.cos(around) * Math.sin(out) * long * 0.8, y + 0.12 * size + Math.cos(out) * long * 0.8, z + Math.sin(around) * Math.sin(out) * long * 0.8);
    last.translate(-middle.x, -middle.y, -middle.z).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.cos(around) * Math.sin(out), Math.cos(out), Math.sin(around) * Math.sin(out)).normalize())).translate(middle.x, middle.y, middle.z);
  }
}

/** Shades many puffs as one soft shape instead of a heap of balls. */
function together(parts, [x, y, z], share = 0.72) {
  const out = new THREE.Vector3(), own = new THREE.Vector3();
  for (const {attributes: {position, normal}} of parts) for (let i = 0; i < position.count; i++) {
    out.fromBufferAttribute(position, i).sub(own.set(x, y, z)).normalize();
    own.fromBufferAttribute(normal, i).lerp(out, share).normalize();
    normal.setXYZ(i, own.x, own.y, own.z);
  }
}

/** A round tree or bush: many small puffs, dark below and light on top. */
export function leafy(build, x, y, z, size, color, seed = 1, puffs = 12) {
  const first = build.parts.length;
  for (let i = 0; i < puffs; i++) {
    const up = hash(i * 3 + seed), around = hash(i * 7 + seed) * 6.28, out = (0.25 + hash(i * 5 + seed) * 0.55) * (1.1 - up * 0.6);
    const tone = new THREE.Color(color).offsetHSL((hash(i * 11 + seed) - 0.5) * 0.03 + (up - 0.5) * -0.02, 0, (up - 0.55) * 0.2);
    build.ball(size * (0.52 - up * 0.18), tone, [x + Math.cos(around) * out * size, y + (0.2 + up * 0.95) * size, z + Math.sin(around) * out * size * 0.6], [1, 0.92, 1], 8);
  }
  together(build.parts.slice(first), [x, y + size * 0.3, z]);
}

/** What a window looks out on: hills, a small town and trees. */
export function valley(build, lights, {y = 0, near = -9, seed = 1, wide = 24, leaf = '#5b9a78', hill = '#8dbfae', roofs = ['#d9826e', '#7f97bf', '#c97f93', '#d8a56a']} = {}) {
  for (let i = 0; i < 9; i++) {
    const k = i % 3, tone = new THREE.Color(hill).lerp(new THREE.Color('#bcd8e6'), k * 0.33);
    build.ball(1, tone, [(hash(i * 3 + seed) - 0.5) * wide * 1.6, y - 1.6, near - 13 - k * 5], [6 + hash(i + seed) * 4, 2.9 + k * 1.1 + hash(i * 5 + seed), 2], 24);
  }
  for (let i = 0; i < 26; i++) {
    const x = (i / 25 - 0.5) * wide + hash(i * 3 + seed) * 0.6, row = i % 3, z = near - 2.2 - row * 1.8, w = 0.62 + hash(i * 5 + seed) * 0.45, tall = 0.55 + hash(i * 7 + seed) * 0.5, base = y + row * 0.34 - 0.2;
    build.box(w, tall, w, ['#fff3e4', '#ffe6d8', '#eef2f6', '#f7ead0'][i % 4], [x, base + tall / 2, z], [0, hash(i) * 0.5 - 0.25, 0]);
    build.add(new THREE.ConeGeometry(w * 0.84, w * 0.62, 4), roofs[Math.floor(hash(i * 9 + seed) * roofs.length)], [x, base + tall + w * 0.31, z], [0, Math.PI / 4 + hash(i) * 0.5 - 0.25, 0]);
    for (const side of [-0.2, 0.2]) lights.box(w * 0.2, tall * 0.28, 0.02, hash(i * 3 + side) < 0.75 ? '#ffffff' : '#7f7f7f', [x + w * side, base + tall * 0.55, z + w * 0.53]);
  }
  for (let i = 0; i < 46; i++) {
    const row = i % 4, x = (hash(i * 13 + seed) - 0.5) * wide, z = near - 1 - row * 1.9;
    leafy(build, x, y - 0.35 + row * 0.3, z, 0.34 + hash(i * 17 + seed) * 0.3, leaf, i + seed, 7);
  }
}
