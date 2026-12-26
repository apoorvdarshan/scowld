// Zara: a basketball court beside a painted wall, somewhere in the city.
import * as THREE from 'three';
import {Build, SKIES, Sky, drawn, drifting, setColor, shining, skyline, strokes} from '../scenery.js';
import {hash, noise} from '../maths.js';
import {glints, lambert, lamplight, petal, surface, tree, washes} from './things.js';

const INK = '#3a1d4d';

/** The painted wall, 8 metres long: a sun, waves, a crown, stars, a flower and a cloud. */
const mural = () => drawn(1536, 480, (g, w, h) => {
  const fill = (color, line = 0) => { g.fillStyle = color; g.fill(); if (line) { g.lineWidth = line; g.strokeStyle = INK; g.stroke(); } };
  const round = (x, y, r, color, line) => { g.beginPath(); g.arc(x, y, r, 0, 7); fill(color, line); };
  const wave = (from, to, color, bend, phase) => {
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w; x += 16) g.lineTo(x, from + (to - from) * x / w + Math.sin(x * 0.0075 + phase) * bend);
    g.lineTo(w, h);
    fill(color);
  };
  const star = (x, y, r, color, turned = 0, points = 5) => {
    g.beginPath();
    for (let i = 0; i <= points * 2; i++) { const a = turned + i * Math.PI / points, far = i % 2 ? r * 0.46 : r; g[i ? 'lineTo' : 'moveTo'](x + Math.sin(a) * far, y - Math.cos(a) * far); }
    g.closePath();
    fill(color, 8);
  };
  g.lineJoin = g.lineCap = 'round';
  const base = g.createLinearGradient(0, 0, w, h);
  for (const [at, tone] of [[0, '#ff9166'], [0.3, '#ff6f7d'], [0.65, '#e85aa8'], [1, '#8b5be0']]) base.addColorStop(at, tone);
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  round(104, 168, 182, '#ffa24f'); round(104, 168, 146, '#ffc24a'); round(104, 168, 106, '#ffdc6a'); // the sun, right behind her
  wave(330, 210, '#ff5f86', 34, 2.4);
  wave(372, 270, '#8a4fd0', 36, 1.9);
  wave(410, 330, '#2fb8bd', 34, 1.3);
  wave(446, 400, '#ffd257', 24, 0.6);
  for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.ellipse(hash(i) * w, 300 + hash(i * 3) * 130, 40 + hash(i * 5) * 60, 4, -0.15, 0, 7); g.fill(); }
  g.beginPath(); // a crown
  g.moveTo(330, 210); g.lineTo(312, 96); g.lineTo(366, 146); g.lineTo(404, 66); g.lineTo(442, 146); g.lineTo(496, 96); g.lineTo(478, 210); g.closePath();
  fill('#ffe066', 12);
  for (const [x, y] of [[312, 90], [404, 58], [496, 90]]) round(x, y, 15, '#7de8dc', 8);
  for (const x of [366, 404, 442]) round(x, 184, 9, '#ff5f86');
  star(610, 120, 62, '#7de8dc', 0.25); star(706, 216, 32, '#ffffff', -0.3); star(238, 62, 24, '#ffffff', 0.2);
  g.beginPath(); // a flash
  g.moveTo(842, 40); g.lineTo(764, 192); g.lineTo(822, 188); g.lineTo(786, 318); g.lineTo(912, 146); g.lineTo(850, 150); g.lineTo(896, 40); g.closePath();
  fill('#ffe066', 12);
  for (let i = 0; i < 8; i++) round(1050 + Math.cos(i * 0.785) * 72, 158 + Math.sin(i * 0.785) * 72, 38, '#ffffff', 9); // a smiling flower
  round(1050, 158, 62, '#ff9166', 9); round(1030, 146, 8, INK); round(1070, 146, 8, INK);
  g.lineWidth = 8; g.strokeStyle = INK; g.beginPath(); g.arc(1050, 162, 24, 0.3, 2.84); g.stroke();
  for (const [x, y, r] of [[1236, 168, 48], [1296, 130, 62], [1370, 142, 54], [1428, 178, 42], [1330, 188, 56]]) round(x, y, r, '#bdf3ff', 11); // a cloud that drips
  for (const [x, y, r] of [[1236, 168, 43], [1296, 130, 57], [1370, 142, 49], [1428, 178, 37], [1330, 188, 51]]) round(x, y, r, '#bdf3ff');
  g.lineWidth = 15; g.strokeStyle = '#bdf3ff';
  for (const [x, long] of [[1262, 60], [1306, 104], [1352, 74], [1404, 46]]) { g.beginPath(); g.moveTo(x, 206); g.lineTo(x, 214 + long); g.stroke(); round(x, 216 + long, 10, '#bdf3ff'); }
  for (let x = 0; x < 96; x++) for (let y = 0; y < 2; y++) { g.fillStyle = (x + y) % 2 ? '#fff3e0' : INK; g.fillRect(x * 16, h - 32 + y * 16, 16, 16); }
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${hash(i) * 0.3})`; g.beginPath(); g.arc(hash(i * 3) * w, hash(i * 7) * h, 1 + hash(i * 5) * 5, 0, 7); g.fill(); }
  for (let y = 0; y < h; y += 24) { g.fillStyle = 'rgba(70,20,70,.1)'; g.fillRect(0, y, w, 2); for (let x = (y / 24 % 2) * 28; x < w; x += 56) g.fillRect(x, y, 2, 24); }
});

/** Wire mesh. */
const wires = repeat => drawn(64, 64, (g, w) => {
  g.strokeStyle = '#fff';
  g.lineWidth = 4;
  g.beginPath();
  for (const [a, b] of [[[0, 0], [w, w]], [[w, 0], [0, w]]]) { g.moveTo(...a); g.lineTo(...b); }
  g.stroke();
}, {repeat});

export function court({scene, renderer}) {
  const sky = new Sky(renderer, {cover: 0.5, scale: 2.0, seed: 31.4, sun: [-0.3, 0.2, -1], soft: 0.24});
  scene.add(sky.mesh);

  const towers = [];
  for (let i = 0; i < 46; i++) { const z = -19 - hash(i * 3) * 34; towers.push([(i / 45 - 0.5) * 90 + hash(i) * 2, z, 3 + hash(i * 5) * 2.6, 2.2 + hash(i * 11) * 2.6 - z * 0.05, hash(i * 7) * 0.4, -0.5]); }
  towers.push([4.9, -13, 4.6, 8.6, 0.25, -0.5], [10.5, -11, 4.8, 7.2, -0.1, -0.5], [-10.5, -21, 4.6, 8.8, 0.2, -0.5], [17, -8, 5, 9, 0.2, -0.5], [-17, -12, 5, 7.6, 0.3, -0.5]);
  const city = skyline(towers);
  scene.add(city);

  // the ground, with the court painted on it
  const ground = new Build(), line = '#fff6e8', field = '#2f9fa8', key = '#ff7d5e';
  ground.sheet(90, 90, '#a9a4bd', [0, -0.03, -14], [-Math.PI / 2, 0, 0]);
  surface(ground, 13, 17, field, [-1.4, 0, -3.4], [-Math.PI / 2, 0, 0], 1.5);
  ground.sheet(3.4, 4.6, key, [-1.1, 0.006, -9], [-Math.PI / 2, 0, 0]).add(new THREE.CircleGeometry(1.7, 40), '#ffc95c', [-1.1, 0.008, -6.7], [-Math.PI / 2, 0, 0]).add(new THREE.RingGeometry(1.7, 1.78, 48), line, [-1.1, 0.012, -6.7], [-Math.PI / 2, 0, 0]);
  ground.add(new THREE.CircleGeometry(1.35, 48), key, [0, 0.006, 0.2], [-Math.PI / 2, 0, 0]).add(new THREE.RingGeometry(1.35, 1.43, 56), line, [0, 0.01, 0.2], [-Math.PI / 2, 0, 0]).add(new THREE.RingGeometry(4.6, 4.69, 64, 1, 0, Math.PI), line, [-1.1, 0.01, -10.1], [-Math.PI / 2, 0, Math.PI]);
  for (const [w, d, x, z] of [[13, 0.08, -1.4, 0.2], [0.08, 17, -7.8, -3.4], [13, 0.08, -1.4, -11.8], [0.08, 4.6, -2.8, -9], [0.08, 4.6, 0.6, -9]]) ground.box(w, 0.004, d, line, [x, 0.01, z]);
  // a little shade under the things that stand on it
  for (const [x, z, w, d] of [[1.72, -2.12, 0.13, 0.1], [1.35, -2.51, 0.06, 0.05], [1.45, -2.39, 0.06, 0.05], [1.57, -2.53, 0.06, 0.05], [0.6, -3.05, 0.27, 0.23], [1.01, -2.9, 0.27, 0.24]]) ground.add(new THREE.CircleGeometry(1, 24), '#24808b', [x, 0.004, z], [-Math.PI / 2, 0, 0], [w, d, 1]);
  const floor = ground.mesh(lambert({map: strokes(15, [1, 1], 4)}));
  scene.add(floor);

  // the painted wall runs from beside her to the right
  const from = new THREE.Vector3(-0.42, 0, -4.27), turned = -0.54, along = (s, y, off = 0) => [from.x + Math.cos(turned) * s + Math.sin(turned) * off, y, from.z - Math.sin(turned) * s + Math.cos(turned) * off], long = 8, tall = 2.44;
  const face = new Build(), stone = new Build();
  surface(face, long, tall, '#fff', along(long / 2, tall / 2), [0, turned, 0], 5);
  const paint = face.mesh(new THREE.MeshLambertMaterial({map: mural(), userData: {own: true}}));
  stone.box(long + 0.1, tall, 0.24, '#d9a08c', along(long / 2, tall / 2, -0.125), [0, turned, 0]).box(long + 0.24, 0.1, 0.36, '#f2dccb', along(long / 2, tall + 0.05, -0.12), [0, turned, 0]);
  scene.add(paint);

  // the hoop
  const things = stone, metal = '#5a5578', hoop = [-0.95, -10.3];
  things.tube(0.07, 0.09, 3.6, metal, [hoop[0], 1.8, hoop[1] - 0.75]).box(0.07, 0.07, 0.75, metal, [hoop[0], 3.3, hoop[1] - 0.4]).box(1.36, 0.94, 0.05, '#fffaf2', [hoop[0], 3.4, hoop[1]]).box(1.42, 0.07, 0.06, '#ff6f61', [hoop[0], 3.86, hoop[1]]).box(1.42, 0.07, 0.06, '#ff6f61', [hoop[0], 2.94, hoop[1]]);
  for (const x of [-0.68, 0.68]) things.box(0.07, 0.94, 0.06, '#ff6f61', [hoop[0] + x, 3.4, hoop[1]]);
  for (const [w, h, x, y] of [[0.46, 0.05, 0, 0.12], [0.46, 0.05, 0, -0.22], [0.05, 0.39, -0.21, -0.05], [0.05, 0.39, 0.21, -0.05]]) things.box(w, h, 0.06, '#ff6f61', [hoop[0] + x, 3.36 + y, hoop[1] + 0.004]);
  things.ring(0.24, 0.02, '#ff8a3c', [hoop[0], 3.04, hoop[1] + 0.3], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 12; i++) for (const way of [-1, 1]) { const a = i / 12 * 6.283, b = a + way * 0.5, p = new THREE.Vector3(Math.cos(a) * 0.23, 0, Math.sin(a) * 0.23), q = new THREE.Vector3(Math.cos(b) * 0.13, -0.42, Math.sin(b) * 0.13), lean = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize())); things.tube(0.007, 0.007, p.distanceTo(q), '#ffffff', [hoop[0] + (p.x + q.x) / 2, 3.03 - 0.21, hoop[1] + 0.3 + (p.z + q.z) / 2], [lean.x, lean.y, lean.z], 4); }
  // fence posts, trees behind the fence and a bench
  for (let i = 0; i < 9; i++) things.tube(0.035, 0.035, 3, metal, [-8 + i * 1.5, 1.5, -12.6], [0, 0, 0], 8).tube(0.035, 0.035, 3, metal, [-8, 1.5, -12.6 + i * 2], [0, 0, 0], 8);
  things.tube(0.03, 0.03, 12.5, metal, [-1.8, 2.98, -12.6], [0, 0, Math.PI / 2], 8).tube(0.03, 0.03, 17, metal, [-8, 2.98, -4.2], [Math.PI / 2, 0, 0], 8);
  for (const [x, z, size, tone] of [[-3.6, -14.5, 1.7, '#5fae86'], [-5.8, -15, 2, '#74b872'], [-9.8, -10.5, 1.9, '#5fae86'], [-10, -6, 1.7, '#7fbd6c'], [-9.7, -1.8, 1.9, '#5aa58a'], [0.6, -15.5, 1.6, '#74b872']]) tree(things, x, 0, z, {height: 1.9 + size * 0.45, crown: size * 0.98, color: tone, bark: '#8d6a58', seed: x + z, puffs: 48, puff: 0.86});
  things.box(1.7, 0.06, 0.4, '#ffb35c', [-1.75, 0.46, -5.4]).box(1.7, 0.2, 0.05, '#ffb35c', [-1.75, 0.8, -5.62]).box(0.06, 0.46, 0.36, metal, [-1.05, 0.23, -5.4]).box(0.06, 0.46, 0.36, metal, [-2.45, 0.23, -5.4]);
  things.soft(0.5, 0.32, 0.28, 0.08, '#7a4fd0', [-1.22, 0.65, -5.4], [0, 0.2, 0]).ring(0.12, 0.018, '#ffd257', [-1.22, 0.83, -5.36]);
  // crates with a loud old speaker on top, spray cans and a ball
  const crate = (x, y, z, tone, turn) => { const a = Math.cos(turn), b = Math.sin(turn); things.box(0.36, 0.3, 0.3, tone, [x, y, z], [0, turn, 0]); for (const k of [-0.09, 0, 0.09]) things.box(0.3, 0.035, 0.31, new THREE.Color(tone).offsetHSL(0, 0, -0.16), [x + b * 0.003, y + k, z + a * 0.003], [0, turn, 0]); };
  crate(0.62, 0.15, -3.05, '#ffd257', -0.3); crate(1.04, 0.15, -2.9, '#36bfc4', -0.6); crate(0.66, 0.46, -3.07, '#ff6f8f', -0.42);
  const box = new THREE.Matrix4().compose(new THREE.Vector3(0.66, 0.75, -3.04), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.34, 0)), new THREE.Vector3(1, 1, 1)), first = things.parts.length;
  things.soft(0.5, 0.26, 0.15, 0.03, '#3d3560', [0, 0, 0]).box(0.44, 0.03, 0.01, '#7de8dc', [0, 0.095, 0.075]).box(0.13, 0.09, 0.01, '#ffd257', [0, 0, 0.075]).tube(0.012, 0.012, 0.36, '#c9c4e6', [0, 0.18, 0], [0, 0, Math.PI / 2], 8);
  for (const x of [-0.15, 0.15]) things.tube(0.078, 0.078, 0.012, '#c9c4e6', [x, -0.02, 0.075], [Math.PI / 2, 0, 0]).tube(0.06, 0.06, 0.016, '#ff6f8f', [x, -0.02, 0.076], [Math.PI / 2, 0, 0]).ball(0.024, '#3d3560', [x, -0.02, 0.082], [1, 1, 0.5], 10);
  for (const geometry of things.parts.slice(first)) geometry.applyMatrix4(box);
  for (const [x, z, tone] of [[1.36, -2.5, '#ff6f8f'], [1.46, -2.38, '#7de8dc'], [1.58, -2.52, '#ffd257']]) things.tube(0.035, 0.035, 0.16, tone, [x, 0.08, z], [0, 0, 0], 12).tube(0.018, 0.026, 0.04, '#ffffff', [x, 0.18, z], [0, 0, 0], 10);
  for (const [x, y, z] of [[-1.62, 0.61, -5.36], [1.75, 0.12, -2.1]]) { things.ball(0.12, '#f08a3e', [x, y, z], [1, 1, 1], 20); for (const spin of [[0, 0, 0], [Math.PI / 2, 0, 0], [0, Math.PI / 2, 0]]) things.ring(0.1195, 0.0035, INK, [x, y, z], spin); }
  // lamps on the wall
  const spots = [0.75, 2.9, 5.1, 7.2];
  for (const s of spots) things.tube(0.014, 0.014, 0.5, metal, along(s, tall + 0.24, 0.12), [1.1, turned, 0], 8).add(new THREE.ConeGeometry(0.11, 0.13, 18, 1, true), '#3d3560', along(s, tall + 0.3, 0.38), [-0.35, turned, 0]);
  const solid = things.mesh(lambert({side: THREE.DoubleSide}));
  scene.add(solid);

  const net = new THREE.MeshBasicMaterial({map: wires([42, 10]), transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide});
  const fence = new Build();
  fence.sheet(12.5, 3, '#fff', [-1.8, 1.5, -12.6]).sheet(17, 3, '#fff', [-8, 1.5, -4.2], [0, Math.PI / 2, 0]);
  scene.add(fence.mesh(net, {receive: false}));

  // a pair of shoes that somebody threw over the wire
  const wire = new Build();
  for (let i = 0; i < 22; i++) { const k = (i + 0.5) / 22, x = -3 + i * 0.3; wire.tube(0.006, 0.006, 0.31, INK, [x, 2.42 + (2 * k - 1) ** 2 * 0.5 + x * 0.05, -2.9], [0, 0, Math.PI / 2 + (2 * k - 1) * 0.3 + 0.05], 5); }
  scene.add(wire.mesh(lambert(), {receive: false}));
  const pair = new Build();
  for (const [x, drop, tone] of [[-0.035, 0.17, '#fff6ea'], [0.045, 0.23, '#fff6ea']]) pair.tube(0.003, 0.003, drop, '#ffffff', [x * 0.5, -drop / 2, 0], [0, 0, x * 1.4], 4).soft(0.075, 0.1, 0.09, 0.03, tone, [x, -drop - 0.03, 0], [0, 0, 0.1]).soft(0.075, 0.07, 0.18, 0.03, tone, [x, -drop - 0.08, 0.045], [0.35, 0, 0.1]).box(0.078, 0.02, 0.2, '#ff6f61', [x, -drop - 0.12, 0.045], [0.35, 0, 0.1]).box(0.08, 0.03, 0.06, '#36bfc4', [x, -drop - 0.06, 0.03], [0.35, 0, 0.1]);
  const shoes = pair.mesh(lambert(), {receive: false});
  shoes.position.set(0.27, 2.44, -2.9);
  shoes.rotation.y = 0.8;
  scene.add(shoes);

  const lamps = spots.map(s => [...along(s, tall + 0.1, 0.7), 3.6, '#ffc07a']);
  lamps.push([-5.4, 4.6, -8, 8, '#9fd8e8'], [-0.2, 3.6, 0.6, 4.6, '#ffcf9a']);
  const powers = [paint, solid, floor].map(mesh => lamplight(mesh, lamps));
  const shades = new Build();
  for (const s of spots) shades.ball(0.045, '#fff0cc', along(s, tall + 0.25, 0.4), [1, 0.8, 1], 10);
  shades.box(0.5, 0.12, 0.2, '#f2fbff', [-5.6, 5.05, -11.9], [0.4, 0.3, 0]);
  const bulbs = shades.mesh(shining(), {receive: false});
  const pole = new Build();
  pole.tube(0.06, 0.08, 5, metal, [-5.6, 2.5, -12.1], [0, 0, 0], 8);
  scene.add(bulbs, pole.mesh(lambert(), {receive: false}));
  const lights = spots.map(s => [...along(s, tall + 0.22, 0.42), 0.7, '#ffb25e']);
  lights.push([-5.6, 5, -11.8, 3.4, '#bfeaff']);
  const shine = glints(lights), beams = washes(spots.map(s => [...along(s, tall - 0.55, 0.02), 1.9, 2, '#ff9a4a', [0, turned, 0]]));
  const leaves = drifting(9, {area: [4, 2.6, 2.6], at: [0, 1.3, -1.8], size: 0.036, color: '#ffc861', fall: [0.16, -0.1, 0.02], sway: 0.16, map: petal(), glow: false, spin: 1.5, opacity: 0.9});
  scene.add(beams, shine, leaves);

  return {
    looks: {
      dawn: {...SKIES.dawn, top: '#7fa0dc', mid: '#ffc3b4', wall: '#b98fae', haze2: '#ffd9c8', glass: '#ffe3d2', lit: 0.3, lamps: 0.25, paint: '#ffe6e2', paintPower: 1.12, fence: '#8f7fa6', key: '#ffe4d2', keyPower: 2.3, soft: '#f6dcea', softPower: 0.8, rim: '#ffc09a', rimPower: 1.5, wrap: 0.6, tone: '#ffe2dc', bright: 1.12},
      day: {...SKIES.day, top: '#2f8df0', mid: '#86d0fb', wall: '#e0a79a', haze2: '#cfeafa', glass: '#8fc6ea', lit: 0, lamps: 0, paint: '#fffaf4', paintPower: 1.28, fence: '#7d86a8', key: '#fff6e8', keyPower: 2.6, soft: '#e8effc', softPower: 0.88, rim: '#fff4de', rimPower: 1.2, wrap: 0.55, tone: '#fffaf2', bright: 1.3},
      sunset: {...SKIES.sunset, top: '#5a4fb0', mid: '#ff7f74', low: '#ffd57c', wall: '#8f4f82', haze2: '#ff9f7c', glass: '#ffc28a', lit: 0.9, lamps: 0.45, paint: '#e9cfe6', paintPower: 0.86, fence: '#5a3f70', key: '#ffd6b0', keyPower: 2.35, soft: '#f0bfd0', softPower: 0.75, rim: '#ff8a4c', rimPower: 2.1, wrap: 0.7, tone: '#ffc4aa', bright: 1.02},
      night: {...SKIES.night, top: '#06122e', mid: '#0f3a5c', low: '#2f8093', cloud: '#3d6f94', shade: '#0d2644', wall: '#163552', haze2: '#2b6a86', glass: '#1b4668', lit: 1.6, lamps: 1.25, paint: '#c9b4d8', paintPower: 0.62, fence: '#3c6f8c', key: '#ffe7cc', keyPower: 2.15, soft: '#b5d2ea', softPower: 0.7, rim: '#ff9d55', rimPower: 2.1, wrap: 0.7, tone: '#9aa9d6', bright: 0.56},
    },
    keyAt: [-1.7, 3.9, 2.5],
    rimFrom: [0.75, 0.5, -0.45],
    wind: 0.8,
    look(now) {
      sky.look(now);
      city.uniforms.wall.value.set(now.wall);
      city.uniforms.haze.value.set(now.haze2);
      city.uniforms.glass.value.set(now.glass);
      city.uniforms.lit.value = now.lit;
      for (const power of powers) power.value = now.lamps * 1.9;
      setColor(paint.material, now.paint, now.paintPower);
      setColor(net, now.fence);
      setColor(beams.material, '#ffffff', now.lamps * 0.2);
      setColor(bulbs.material, '#ffffff', 0.55 + now.lamps * 0.8);
      shine.uniforms.strength.value = now.lamps;
    },
    step(t) {
      sky.step(t);
      shine.step(t);
      leaves.step(t);
      shoes.rotation.z = Math.sin(t * 1.1) * 0.07 + noise(t * 0.4) * 0.05;
    },
    dispose: () => sky.dispose(),
  };
}
