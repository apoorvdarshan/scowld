// What places are furnished with: books, plants, trees and the view from a window.
import * as THREE from 'three';
import {Build, drawn} from '../scenery.js';
import {hash} from '../maths.js';

/** The surface of everything the place's own light falls on. */
export const lambert = (options = {}) => new THREE.MeshLambertMaterial({vertexColors: true, ...options});

/** A picture of one petal, for `drifting`. */
export const petal = () => drawn(64, 64, (g, w) => {
  g.fillStyle = '#fff';
  g.beginPath();
  g.moveTo(w / 2, 4);
  g.bezierCurveTo(w * 0.98, w * 0.3, w * 0.8, w * 0.85, w / 2, w * 0.96);
  g.bezierCurveTo(w * 0.2, w * 0.85, w * 0.02, w * 0.3, w / 2, 4);
  g.fill();
});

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

/** A tree in leaf or in blossom: a round crown of many small puffs on a bent trunk. */
export function tree(build, x, y, z, {height = 2.4, crown = 0.9, color = '#ffd3de', bark = '#8d6a58', seed = 1, puffs = 58} = {}) {
  const lean = (hash(seed) - 0.5) * 0.25, middle = [x + lean * height * 0.6, y + height * 0.62 + crown * 0.42, z];
  build.tube(crown * 0.07, crown * 0.13, height * 0.62, bark, [x + lean * height * 0.2, y + height * 0.3, z], [0, 0, -lean], 9);
  for (const side of [-1, 1]) build.tube(crown * 0.035, crown * 0.06, height * 0.36, bark, [x + lean * height * 0.45 + side * crown * 0.2, y + height * 0.66, z], [0, 0, -side * 0.55], 7);
  const first = build.parts.length;
  for (let i = 0; i < puffs; i++) {
    // Spread evenly over a slightly flat ball, dark below and light on top.
    const up = 1 - (i + 0.5) / puffs * 1.8, around = i * 2.4 + seed, ring = Math.sqrt(1 - Math.min(1, up * up)), far = 0.66 + hash(i * 3 + seed) * 0.42;
    const tone = new THREE.Color(color).offsetHSL((hash(i * 11 + seed) - 0.5) * 0.03, 0, up * 0.05 + (hash(i * 5 + seed) - 0.5) * 0.1 - 0.01);
    build.ball(crown * (0.15 + hash(i * 7 + seed) * 0.13), tone, [middle[0] + Math.cos(around) * ring * crown * far, middle[1] + up * crown * 0.74 * far, z + Math.sin(around) * ring * crown * far * 0.7], [1, 0.86, 1], 8);
  }
  build.ball(crown * 0.62, new THREE.Color(color).offsetHSL(0, 0, -0.06), middle, [1, 0.8, 0.7], 14);
  together(build.parts.slice(first), [middle[0], middle[1] - crown * 0.6, z], 0.8);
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

/** A shape from points and triangles, ready for `Build.add`. */
function shape(points, triangles) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(points.length * 2), 2));
  geometry.setIndex(triangles.flat());
  geometry.computeVertexNormals();
  return geometry;
}

/** Points along a stem that starts in a direction and bends down under its own weight. */
function bend([x, y, z], {around, up, length, droop, parts}) {
  const points = [[x, y, z]];
  for (let i = 1; i <= parts; i++) {
    const angle = up - droop * (i / parts) ** 1.3, step = length / parts;
    x += Math.cos(around) * Math.cos(angle) * step;
    y += Math.sin(angle) * step;
    z += Math.sin(around) * Math.cos(angle) * step;
    points.push([x, y, z]);
  }
  return points;
}

/** A long leaf, folded along its middle. */
export function blade(build, from, {around = 0, up = 1, length = 0.5, width = 0.07, droop = 1.4, color = '#5fa36b', parts = 6} = {}) {
  const middle = bend(from, {around, up, length, droop, parts}), points = [], triangles = [];
  const side = [-Math.sin(around), Math.cos(around)];
  middle.forEach(([x, y, z], i) => {
    const wide = width * Math.sin(Math.PI * Math.min(1, 0.08 + (i / parts) ** 0.8 * 0.92)) ** 0.8, lift = wide * 0.35;
    points.push([x - side[0] * wide, y + lift, z - side[1] * wide], [x, y, z], [x + side[0] * wide, y + lift, z + side[1] * wide]);
    if (!i) return;
    const now = i * 3, before = now - 3;
    for (const k of [0, 1]) triangles.push([before + k, before + k + 1, now + k], [before + k + 1, now + k + 1, now + k]);
  });
  return build.add(shape(points, triangles), color);
}

/** A tuft of long leaves. */
export function tuft(build, x, y, z, {leaves = 12, length = 0.45, width = 0.06, color = '#5fa36b', seed = 1, up = 1.25, droop = 1.7} = {}) {
  for (let i = 0; i < leaves; i++) {
    const own = hash(i * 3 + seed), tone = new THREE.Color(color).offsetHSL((hash(i + seed) - 0.5) * 0.05, 0, (hash(i * 7 + seed) - 0.5) * 0.14);
    blade(build, [x, y, z], {around: i * 2.4 + own, up: up - own * 0.5, length: length * (0.7 + hash(i * 5 + seed) * 0.5), width, droop: droop * (0.7 + own * 0.6), color: tone});
  }
}

/** A palm tree. `lean` is how far its top stands from its foot. */
export function palm(build, x, y, z, {height = 4, lean = [0.8, 0], size = 1.5, seed = 1, leaf = '#4f9a63', bark = '#a9825f', fronds = 12} = {}) {
  let top = [x, y, z];
  for (let i = 0; i < 10; i++) {
    const k = (i + 1) / 10, next = [x + lean[0] * k ** 1.8, y + height * k, z + lean[1] * k ** 1.8], wide = size * (0.085 - 0.035 * k);
    const along = new THREE.Vector3(next[0] - top[0], next[1] - top[1], next[2] - top[2]), turned = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), along.clone().normalize()));
    build.tube(wide * 1.12, wide * 0.92, along.length() * 1.04, new THREE.Color(bark).offsetHSL(0, 0, (i % 2) * 0.035), next.map((value, axis) => (value + top[axis]) / 2), [turned.x, turned.y, turned.z], 9);
    top = next;
  }
  for (let i = 0; i < 4; i++) build.ball(size * 0.06, '#7d5a3c', [top[0] + Math.cos(i * 1.7) * size * 0.08, top[1] - size * 0.05, top[2] + Math.sin(i * 1.7) * size * 0.08], [1, 1.1, 1], 8);
  for (let i = 0; i < fronds; i++) {
    const own = hash(i * 3 + seed), around = i * 2.4 + own * 0.5, up = 0.95 - (i / fronds) * 1.05, parts = 26;
    const rib = bend(top, {around, up, length: size * (0.95 + own * 0.35), droop: 1.5, parts}), points = [], triangles = [];
    const tone = new THREE.Color(leaf).offsetHSL((own - 0.5) * 0.04, 0, 0.07 - (i / fronds) * 0.16);
    for (let j = 2; j <= parts; j++) for (const side of [-1, 1]) {
      const [px, py, pz] = rib[j], long = size * 0.34 * Math.sin(Math.PI * (j / parts) ** 0.75 * 0.94 + 0.06), ahead = 0.65;
      const out = [-Math.sin(around) * side + Math.cos(around) * ahead, -0.5, Math.cos(around) * side + Math.sin(around) * ahead], thick = size * 0.032, base = points.length;
      points.push([px - Math.cos(around) * thick, py, pz - Math.sin(around) * thick], [px + Math.cos(around) * thick, py, pz + Math.sin(around) * thick], [px + out[0] * long, py + out[1] * long, pz + out[2] * long]);
      triangles.push(side > 0 ? [base, base + 1, base + 2] : [base + 1, base, base + 2]);
    }
    build.add(shape(points, triangles), tone);
  }
  return top;
}

/** Paper lanterns on a string, lit from inside. `spots` is a list of [x, y, z, size, color]. */
export function lanterns(spots) {
  const build = new Build(), ribs = drawn(64, 128, (g, w, h) => {
    const shade = g.createLinearGradient(0, 0, 0, h);
    for (const [at, light] of [[0, 62], [0.3, 100], [0.62, 96], [1, 66]]) shade.addColorStop(at, `hsl(20,40%,${light}%)`);
    g.fillStyle = shade;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(120,58,30,.3)';
    for (let i = 1; i < 9; i++) g.fillRect(0, i / 9 * h, w, 2.5);
  });
  for (const [x, y, z, size, color] of spots) build.ball(size, color, [x, y, z], [1, 0.94, 1], 22);
  const paper = build.mesh(new THREE.MeshBasicMaterial({vertexColors: true, map: ribs}), {receive: false});
  for (const [x, y, z, size] of spots) build.tube(size * 0.4, size * 0.4, size * 0.16, '#6a4a3a', [x, y + size * 0.93, z], [0, 0, 0], 14).tube(size * 0.36, size * 0.36, size * 0.14, '#6a4a3a', [x, y - size * 0.93, z], [0, 0, 0], 14).tube(0.004, 0.004, 1.2, '#6a4a3a', [x, y + size + 0.6, z], [0, 0, 0], 5);
  return [paper, build.mesh(lambert(), {receive: false})];
}

/** One blossom: petals around a yellow middle, facing `towards`. */
export function blossom(build, x, y, z, size, color, {towards = [0, 0.35, 1], petals = 5, middle = '#ffd766', seed = 1} = {}) {
  const facing = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...towards).normalize());
  for (let i = 0; i < petals; i++) {
    const angle = i / petals * Math.PI * 2 + seed, at = new THREE.Vector3(Math.cos(angle) * size * 0.55, Math.sin(angle) * size * 0.55, 0).applyQuaternion(facing);
    build.ball(size * 0.46, color, [x + at.x, y + at.y, z + at.z], [1, 1, 0.62], 7);
  }
  build.ball(size * 0.26, middle, [x + towards[0] * size * 0.2, y + towards[1] * size * 0.2, z + towards[2] * size * 0.2], [1, 1, 1], 6);
}

/** A pot of flowers. */
export function flowers(build, x, y, z, {pot = '#d98a66', leaf = '#5fa36b', colors = ['#ffffff'], size = 1, count = 7, seed = 1, tall = 0.16} = {}) {
  build.tube(0.07 * size, 0.052 * size, 0.11 * size, pot, [x, y + 0.055 * size, z], [0, 0, 0], 14).tube(0.076 * size, 0.076 * size, 0.022 * size, pot, [x, y + 0.108 * size, z], [0, 0, 0], 14);
  for (let i = 0; i < 9; i++) blade(build, [x, y + 0.11 * size, z], {around: i * 2.4 + seed, up: 1.2 - hash(i + seed) * 0.7, length: (0.12 + hash(i * 3 + seed) * 0.08) * size, width: 0.026 * size, droop: 1.3, parts: 3, color: new THREE.Color(leaf).offsetHSL(0, 0, (hash(i * 5 + seed) - 0.5) * 0.12)});
  for (let i = 0; i < count; i++) {
    const around = i * 2.4 + seed, out = Math.sqrt((i + 0.4) / count) * 0.105 * size, high = y + (0.13 + tall * (1 - (i / count) * 0.55) + hash(i * 7 + seed) * 0.03) * size;
    blossom(build, x + Math.cos(around) * out, high, z + Math.sin(around) * out, 0.034 * size, colors[i % colors.length], {towards: [Math.cos(around) * 0.5, 0.5, Math.sin(around) * 0.4 + 0.8], seed: i});
  }
}

/** A trailing plant: `strands` of leaves hanging from a point, with a flower here and there. */
export function trailing(build, x, y, z, {strands = 7, long = 0.6, leaf = '#6fae7c', wide = 0.12, flower, seed = 1} = {}) {
  for (let i = 0; i < strands; i++) {
    const around = i * 2.4 + seed, reach = wide * (0.5 + hash(i + seed) * 0.6), down = long * (0.45 + hash(i * 3 + seed) * 0.6), leaves = Math.round(down / 0.045);
    for (let j = 0; j < leaves; j++) {
      const k = j / leaves, swing = Math.sin(k * 5 + i) * 0.014, px = x + Math.cos(around) * reach * Math.min(1, k * 5 + 0.3) + swing, pz = z + Math.sin(around) * reach * Math.min(1, k * 5 + 0.3), py = y + 0.03 - Math.max(0, k - 0.06) * down;
      const tone = new THREE.Color(leaf).offsetHSL(0, 0, (hash(j * 3 + i + seed) - 0.5) * 0.14);
      build.ball(0.024, tone, [px + (j % 2 ? 0.014 : -0.014), py, pz], [1, 0.62, 0.42], 6);
      if (flower && hash(j * 11 + i * 5 + seed) > 0.78) blossom(build, px, py, pz + 0.02, 0.02, flower, {seed: j});
    }
  }
}
