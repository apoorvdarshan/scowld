// Rei: a tidy office high above the city.
import * as THREE from 'three';
import {Build, SKIES, Sky, drawn, drifting, setColor, shining, skyline, strokes} from '../scenery.js';
import {hash, smooth} from '../maths.js';
import {books, glints, lambert, lamplight, mist, ridge, rising, surface, washes} from './things.js';

const STREET = -26; // how far below the office the streets are

/** A small old tree in a tray, cut into clouds. */
function bonsai(build, x, y, z) {
  build.soft(0.3, 0.06, 0.18, 0.02, '#4f6f86', [x, y + 0.04, z]).box(0.26, 0.012, 0.14, '#6d5a48', [x, y + 0.072, z]).ball(0.05, '#7da46a', [x - 0.05, y + 0.07, z], [1.7, 0.35, 1], 12);
  for (const [px, py, lean, long, thick] of [[0.02, 0.12, -0.5, 0.13, 0.02], [0.03, 0.215, 0.45, 0.12, 0.016], [-0.02, 0.3, 0.2, 0.1, 0.012], [0.075, 0.24, -1.0, 0.13, 0.009], [-0.085, 0.31, 1.15, 0.12, 0.008]]) build.tube(thick * 0.8, thick, long, '#7b5a45', [x + px, y + py, z], [0, 0, lean], 8);
  for (const [px, py, size] of [[0.14, 0.29, 0.085], [-0.14, 0.35, 0.08], [-0.03, 0.42, 0.1], [0.055, 0.37, 0.062]]) for (let i = 0; i < 9; i++) {
    const a = i * 2.4, out = Math.sqrt(i / 9) * size;
    build.ball(size * 0.48, new THREE.Color('#4f8f6a').offsetHSL(0, 0, (hash(i + px * 9) - 0.5) * 0.08 + (i % 3) * 0.015), [x + px + Math.cos(a) * out * 1.15, y + py + (hash(i * 3) - 0.3) * size * 0.35, z + Math.sin(a) * out * 0.8], [1, 0.62, 1], 9);
  }
}

export function office({scene, renderer}) {
  const sky = new Sky(renderer, {cover: 0.44, scale: 2.5, seed: 17.9, sun: [0.3, 0.12, -1], soft: 0.3});
  scene.add(sky.mesh);
  const land = new Build();
  ridge(land, -138, '#ffffff', [[15, 15, 13], [-46, 9, 16], [70, 10, 20]], {base: -1});
  ridge(land, -128, '#c4c4c4', [[-20, 5.5, 15], [44, 6, 14], [-80, 7, 20]], {base: -3});
  const hills = land.mesh(new THREE.MeshBasicMaterial({vertexColors: true}), {receive: false});
  scene.add(hills);

  // the city below, all around the glass corner, with a river through it
  const towers = [];
  for (let i = 0; i < 230; i++) {
    const angle = -1.75 + hash(i * 3) * 2.9, far = 34 + hash(i * 7) ** 0.8 * 84, x = Math.sin(angle) * far, z = -Math.cos(angle) * far;
    if (Math.abs(z + 66 + Math.sin(x * 0.05) * 9) < 6) continue; // the river
    towers.push([x, z, 3 + hash(i) * 3.4, 9 + hash(i * 11) ** 2 * 15 + (far - 34) * 0.1, hash(i * 5) * 0.5, STREET]);
  }
  towers.push([-6.7, -44, 4.6, 33.5, 0.35, STREET], [-13.5, -52, 5.5, 27.5, 0.1, STREET], [9.9, -80, 5.6, 35.5, 0.4, STREET], [17, -72, 6, 29, 0.2, STREET], [-30, -30, 6, 32.5, 0.2, STREET], [-38, -8, 7, 30, 0.5, STREET], [25, -54, 6, 31.5, 0.3, STREET]);
  const city = skyline(towers);
  city.uniforms.far.value = 105;
  const haze = mist(320, 34, [0, -7, -122]);
  const streets = new THREE.Mesh(new THREE.PlaneGeometry(420, 420).rotateX(-Math.PI / 2).translate(0, STREET, -60), new THREE.MeshBasicMaterial());
  const bends = new THREE.Shape();
  for (let i = 0; i <= 40; i++) { const x = (i / 40 - 0.5) * 300; bends[i ? 'lineTo' : 'moveTo'](x, 66 + Math.sin(x * 0.05) * 9 + 4); }
  for (let i = 40; i >= 0; i--) { const x = (i / 40 - 0.5) * 300; bends.lineTo(x, 66 + Math.sin(x * 0.05) * 9 - 4); }
  const river = new THREE.Mesh(new THREE.ShapeGeometry(bends).rotateX(-Math.PI / 2).translate(0, STREET + 0.1, 0), new THREE.MeshBasicMaterial());
  scene.add(streets, river, haze, city);
  const lights = [], beaconsAt = [[-6.7, 7.6, -44, 1.5, '#ff4a3d'], [9.9, 9.7, -80, 2.2, '#ff4a3d'], [-30, 6.6, -30, 1.4, '#ff4a3d'], [25, 5.6, -54, 1.6, '#ff4a3d']];
  for (let i = 0; i < 260; i++) { const angle = -1.6 + hash(i * 13) * 2.6, far = 40 + hash(i * 17) * 82; lights.push([Math.sin(angle) * far, STREET + 1 + hash(i * 5) * 8, -Math.cos(angle) * far, 1.1 + hash(i) * 1.5, ['#ffc27a', '#ffe2b0', '#9fc4ff'][i % 3]]); }
  const lamps = glints(lights), beacons = glints(beaconsAt);
  const cars = [['#fff0cf', -44.6, 3.4], ['#ff6a50', -46, -2.9]].map(([color, z, speed]) => drifting(26, {area: [90, 0.2, 0.3], at: [0, STREET + 13.5, z], size: 0.62, color, fall: [speed, 0, 0], sway: 0}));
  const road = new Build();
  road.box(170, 0.5, 4, '#ffffff', [0, STREET + 13, -45.3]);
  for (let i = -7; i <= 7; i++) road.box(1, 13, 1.4, '#cfcfcf', [i * 11, STREET + 6.4, -45.3]);
  const bridge = road.mesh(new THREE.MeshBasicMaterial({vertexColors: true}), {receive: false});
  scene.add(bridge, lamps, beacons, ...cars);

  // the room: glass in front and to the left, shelves to the right
  const back = -2.35, side = 2.95, high = 2.72, frame = '#46505f';
  const walls = new Build(), ground = new Build();
  surface(walls, 10, high, '#e4e1dc', [side, high / 2, back + 5], [0, -Math.PI / 2, 0], 3);
  surface(walls, side * 2, 10, '#f4f3f0', [0, high, back + 5], [Math.PI / 2, 0, 0], 3);
  surface(ground, side * 2, 10, '#8d97a6', [0, 0, back + 5], [-Math.PI / 2, 0, 0], 4);
  const room = walls.mesh(lambert({map: strokes(6, [2, 2], 3)})), floor = ground.mesh(lambert({map: drawn(256, 256, (g, w) => {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = `hsl(214,10%,${86 + hash(x * 3 + y * 5) * 9 + (x + y) % 2 * 4}%)`; g.fillRect(x * 64, y * 64, 64, 64); }
    for (let i = 0; i < 500; i++) { g.fillStyle = 'rgba(60,70,90,.07)'; g.fillRect(hash(i) * w, hash(i * 3) * w, 8, 2); }
  }, {repeat: [3, 5]})}));
  scene.add(room, floor);
  const things = new Build(), oak = '#9a6b4a', deep = '#6f4a35', brass = '#d9ac5f';
  for (const x of [-1.98, -0.45, 1.08, 2.6]) things.box(0.045, high, 0.09, frame, [x, high / 2, back]);
  things.box(side * 2, 0.07, 0.12, frame, [0, 0.035, back]).box(side * 2, 0.12, 0.14, frame, [0, high - 0.06, back]).box(side * 2, 0.022, 0.05, frame, [0, 2.24, back]);
  for (let i = 0; i < 5; i++) things.box(0.09, high, 0.045, frame, [-side, high / 2, back + i * 1.9]);
  things.box(0.12, 0.07, 9, frame, [-side, 0.035, back + 4.5]).box(0.14, 0.12, 9, frame, [-side, high - 0.06, back + 4.5]).box(0.05, 0.022, 9, frame, [-side, 2.24, back + 4.5]);
  // a low cabinet along the glass
  things.box(2.45, 0.05, 0.42, oak, [-1.55, 0.7, back + 0.36]).box(2.4, 0.58, 0.38, '#e9e6e0', [-1.55, 0.385, back + 0.35]).box(2.3, 0.1, 0.34, frame, [-1.55, 0.05, back + 0.35]);
  for (let i = 0; i < 4; i++) things.box(0.585, 0.55, 0.012, '#f6f4ef', [-2.45 + i * 0.6, 0.385, back + 0.545]).box(0.14, 0.012, 0.02, brass, [-2.45 + i * 0.6, 0.6, back + 0.555]);
  bonsai(things, -0.52, 0.725, back + 0.36);
  for (const [i, tone] of ['#2f4a5c', '#e9e6e0', '#7f3f44'].entries()) things.box(0.3 - i * 0.02, 0.032, 0.21, tone, [-1.05, 0.742 + i * 0.033, back + 0.35], [0, i * 0.06, 0]);
  things.ball(0.115, '#5d8fae', [-1.52, 0.93, back + 0.34], [1, 1, 1], 22).ring(0.135, 0.008, brass, [-1.52, 0.93, back + 0.34], [0, 0.5, 0], 4.2).tube(0.012, 0.012, 0.07, brass, [-1.52, 0.77, back + 0.34]).tube(0.06, 0.07, 0.016, brass, [-1.52, 0.735, back + 0.34]);
  for (const [x, y, z] of [[-1.48, 0.98, 0.43], [-1.56, 0.92, 0.44], [-1.45, 0.88, 0.42]]) things.ball(0.045, '#a9bf8a', [x, y, back + z - 0.005], [1.1, 0.8, 0.4], 9);
  books(things, -2.2, 0.725, back + 0.34, 9, ['#2f4a5c', '#3f5f55', '#7f3f44', '#d9d2c4'], 7);
  // the desk: lamp, tea, papers squared to the edge, a thin computer and a pen
  things.box(1.95, 0.05, 0.78, oak, [1.13, 0.735, -1.5]).box(1.85, 0.42, 0.03, deep, [1.13, 0.5, -1.84]).box(0.05, 0.71, 0.7, deep, [0.24, 0.355, -1.5]).box(0.42, 0.68, 0.68, deep, [1.86, 0.37, -1.5]);
  for (const y of [0.2, 0.42, 0.62]) things.box(0.38, 0.19, 0.01, oak, [1.86, y, -1.155]).box(0.1, 0.012, 0.02, brass, [1.86, y + 0.04, -1.145]);
  const light = [0.4, -1.62];
  things.tube(0.075, 0.085, 0.022, brass, [light[0], 0.772, light[1]]).tube(0.009, 0.011, 0.3, brass, [light[0], 0.92, light[1]], [0, 0, 0], 10).tube(0.006, 0.006, 0.05, brass, [light[0], 1.15, light[1]], [0, 0, 0], 8);
  for (const [i, tone] of ['#f7f5f0', '#f7f5f0', '#e9e4d8'].entries()) things.box(0.23, 0.012, 0.31, tone, [1.42, 0.767 + i * 0.013, -1.42]);
  things.box(0.012, 0.012, 0.15, '#22303c', [1.6, 0.767, -1.42]).box(0.36, 0.014, 0.25, '#c4cbd4', [1.0, 0.768, -1.45]).box(0.36, 0.24, 0.01, '#c4cbd4', [1.0, 0.885, -1.61], [-0.2, 0, 0]);
  things.tube(0.036, 0.028, 0.055, '#f3f1ec', [0.36, 0.792, -1.24], [0, 0, 0], 18).tube(0.058, 0.05, 0.01, '#f3f1ec', [0.36, 0.766, -1.24], [0, 0, 0], 20).tube(0.031, 0.031, 0.002, '#b9873f', [0.36, 0.818, -1.24], [0, 0, 0], 16);
  // her chair
  things.soft(0.5, 0.1, 0.48, 0.04, '#2f3a47', [1.05, 0.48, -2.0]).soft(0.48, 0.76, 0.09, 0.04, '#2f3a47', [1.05, 0.93, -2.2], [-0.06, 0, 0]).tube(0.025, 0.025, 0.4, brass, [1.05, 0.25, -2.0]);
  // shelves full of files, and pictures further along the wall
  things.box(0.03, 2.2, 1.9, deep, [side - 0.02, 1.1, -1.3]);
  for (let i = 0; i <= 5; i++) things.box(0.32, 0.035, 1.9, oak, [side - 0.17, 0.03 + i * 0.43, -1.3]);
  for (const z of [-2.25, -1.62, -0.98, -0.35]) things.box(0.32, 2.18, 0.035, oak, [side - 0.17, 1.1, z]);
  const files = ['#2f4a5c', '#2f4a5c', '#3f6257', '#7f3f44', '#cfc8ba', '#8c98a6'];
  for (let row = 0; row < 5; row++) for (let part = 0; part < 3; part++) {
    const own = row * 3 + part, tone = files[Math.floor(hash(own * 3 + 1) * files.length)], count = 5 + Math.floor(hash(own * 7) * 3);
    if (own % 5 === 4) { things.tube(0.06, 0.045, 0.15, '#e4e0d6', [side - 0.17, 0.13 + row * 0.43, -1.93 + part * 0.635]).ball(0.075, '#5a9474', [side - 0.17, 0.25 + row * 0.43, -1.93 + part * 0.635], [1, 0.9, 1], 10); continue; }
    for (let i = 0; i < count; i++) things.box(0.22, 0.31, 0.064, tone, [side - 0.18, 0.205 + row * 0.43, -2.18 + part * 0.635 + i * 0.07]).box(0.004, 0.09, 0.036, '#f3f1ec', [side - 0.292, 0.25 + row * 0.43, -2.18 + part * 0.635 + i * 0.07]);
  }
  for (const [z, w, tone, dot] of [[0.45, 0.6, '#dfe6ea', '#7f3f44'], [1.35, 0.6, '#2f4a5c', '#d9ac5f']]) things.sheet(w + 0.08, 0.88, brass, [side - 0.012, 1.55, z], [0, -Math.PI / 2, 0]).sheet(w, 0.8, tone, [side - 0.016, 1.55, z], [0, -Math.PI / 2, 0]).add(new THREE.CircleGeometry(0.17, 32), dot, [side - 0.02, 1.62, z + 0.06], [0, -Math.PI / 2, 0]).sheet(w, 0.16, new THREE.Color(tone).offsetHSL(0, 0, -0.12), [side - 0.022, 1.23, z], [0, -Math.PI / 2, 0]);
  // a dark rug
  ground.tube(1.3, 1.3, 0.012, '#efe6d8', [0, 0.006, 0], [0, 0, 0], 56).tube(1.2, 1.2, 0.014, '#7d93b0', [0, 0.007, 0], [0, 0, 0], 56);
  const solid = things.mesh(lambert()), rug = ground.mesh(lambert());
  scene.add(solid, rug);

  // the lamps: a long bar over the desk, the green one on it, and spots in the ceiling
  const shades = new Build(), glass = new Build();
  shades.box(1.5, 0.022, 0.03, '#fff1d6', [0.85, 2.02, -1.5]);
  for (let i = 0; i < 5; i++) for (const x of [-1.9, 0, 1.9]) shades.tube(0.05, 0.05, 0.01, '#fff1d6', [x, high - 0.005, back + 0.5 + i * 1.5], [0, 0, 0], 14);
  glass.add(new THREE.CylinderGeometry(0.085, 0.085, 0.25, 20, 1, true, -Math.PI / 2, Math.PI), '#ffffff', [light[0], 1.08, light[1] + 0.02], [-Math.PI / 2, 0, Math.PI / 2]);
  for (const end of [-1, 1]) glass.add(new THREE.SphereGeometry(0.085, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), '#ffffff', [light[0] + end * 0.125, 1.08, light[1] + 0.02], [0, 0, 0], [0.4, 1, 1]);
  for (const {attributes: {position, color}} of glass.parts) for (let i = 0; i < color.count; i++) { const k = (position.getY(i) - 1.08) / 0.085; color.setXYZ(i, 0.42 + (1 - k) ** 2 * 0.9, 0.62 + (1 - k) ** 2 * 0.75, 0.5 + (1 - k) ** 2 * 0.35); } // lit from below
  shades.box(0.22, 0.012, 0.05, '#ffe2a8', [light[0], 1.074, light[1] + 0.03]);
  for (const x of [0.2, 1.5]) things.tube(0.004, 0.004, high - 2.04, '#8a93a0', [x, (high + 2.04) / 2, -1.5], [0, 0, 0], 5);
  things.box(1.54, 0.03, 0.045, '#3b4552', [0.85, 2.045, -1.5]);
  const bars = things.mesh(lambert(), {receive: false}), bulbs = shades.mesh(shining(), {receive: false}), green = glass.mesh(new THREE.MeshBasicMaterial({vertexColors: true, side: THREE.DoubleSide}), {receive: false});
  scene.add(bars, bulbs, green);
  const lampsIn = [[light[0], 1.1, light[1] + 0.03, 0.95, '#ffc873'], [light[0], 0.95, light[1] + 0.25, 0.8, '#ffd9a0']];
  for (const x of [0.3, 0.85, 1.4]) lampsIn.push([x, 1.95, -1.5, 1.9, '#ffd6a0']);
  for (let i = 0; i < 5; i++) for (const x of [-1.9, 0, 1.9]) lampsIn.push([x, high - 0.35, back + 0.5 + i * 1.5, 3.4, '#ffd9b4']);
  const powers = [room, floor, solid, rug].map(mesh => lamplight(mesh, lampsIn));
  const glow = washes([[light[0], 1.08, light[1] + 0.05, 0.75, 0.62, '#ffb95e'], [light[0], 0.775, light[1] + 0.1, 0.9, 0.7, '#ffc873', [-Math.PI / 2, 0, 0]], [0.85, 2.0, -1.49, 2.3, 0.5, '#ffb866'], [0.85, 2.05, back + 0.06, 1.7, 0.1, '#ffc98a'], [0.55, 1.12, back + 0.06, 0.3, 0.24, '#ffb95e'], [-1.9, 2.4, back + 0.06, 0.5, 0.2, '#ffc98a']]);
  const steam = rising([[0.36, 0.83, -1.24, 0.22, 0.06]], {strength: 0.3, puffs: 6});
  scene.add(glow, steam);

  return {
    looks: {
      dawn: {...SKIES.dawn, top: '#86a8dc', mid: '#e9c3d4', low: '#ffe3cf', wall: '#98a3c2', far: '#f0cfd6', pane: '#dfe6f7', lit: 0.45, city: 0.35, ridge: '#c3b4d4', street: '#b3a9c4', river: '#ffdccb', lamps: 0.5, key: '#ffe9e0', keyPower: 2.3, soft: '#e3e4f6', softPower: 0.82, rim: '#ffd0c0', rimPower: 1.3, wrap: 0.6, tone: '#ece3ee', bright: 1.08},
      day: {...SKIES.day, top: '#4a93e0', mid: '#a3d2f4', low: '#eaf4f8', wall: '#b4c4d8', far: '#d8e8f2', pane: '#8db4d6', lit: 0, city: 0, ridge: '#a9c4da', street: '#a3b3c0', river: '#cfe6f3', lamps: 0.12, key: '#fff9f2', keyPower: 2.55, soft: '#e6edf6', softPower: 0.88, rim: '#f4fbff', rimPower: 1.2, wrap: 0.55, tone: '#fbfcff', bright: 1.26},
      sunset: {...SKIES.sunset, top: '#5b62a8', mid: '#f0a08a', low: '#ffdc9c', wall: '#8b7390', far: '#f7b893', pane: '#ffcb9a', lit: 0.85, city: 0.8, ridge: '#a9789a', street: '#94718a', river: '#ffd09a', lamps: 0.6, key: '#ffdcbc', keyPower: 2.35, soft: '#eccfd4', softPower: 0.75, rim: '#ffa86a', rimPower: 1.8, wrap: 0.7, tone: '#f3cdbb', bright: 0.98},
      night: {...SKIES.night, top: '#050d26', mid: '#13264f', low: '#3a5486', cloud: '#33497c', shade: '#101d40', wall: '#16233f', far: '#33496f', pane: '#1d3054', lit: 1.9, city: 1.3, ridge: '#182849', street: '#141f38', river: '#2c4470', lamps: 1.05, key: '#fff0dc', keyPower: 2.1, soft: '#c3cfe8', softPower: 0.7, rim: '#ffcf94', rimPower: 1.6, wrap: 0.65, tone: '#a9b6d6', bright: 0.5},
    },
    keyAt: [1.7, 3.9, 2.5],
    wind: 0.12,
    look(now) {
      sky.look(now);
      city.uniforms.wall.value.set(now.wall);
      city.uniforms.haze.value.set(now.far);
      city.uniforms.glass.value.set(now.pane);
      city.uniforms.lit.value = now.lit;
      setColor(hills.material, now.ridge);
      setColor(streets.material, now.street);
      setColor(river.material, now.river);
      setColor(bridge.material, now.wall, 1.15);
      lamps.uniforms.strength.value = now.city;
      for (const line of cars) line.uniforms.opacity.value = 0.25 + now.city;
      this.beacon = 0.3 + now.city;
      for (const power of powers) power.value = now.lamps * 1.8;
      setColor(haze.material, now.far);
      setColor(bulbs.material, '#ffffff', 0.75 + now.lamps * 0.6);
      setColor(green.material, '#3aa67c', 0.75 + now.lamps * 0.5);
      setColor(glow.material, '#ffffff', now.lamps * 0.55);
    },
    step(t) {
      sky.step(t);
      for (const thing of [lamps, steam, ...cars]) thing.step(t);
      beacons.uniforms.strength.value = this.beacon * smooth(0.55, 0.95, Math.sin(t * 2.4));
    },
    dispose: () => sky.dispose(),
  };
}
