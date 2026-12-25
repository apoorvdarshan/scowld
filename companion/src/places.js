// Where the characters live. Each place is a function that builds its scenery and says how
// it looks at dawn, by day, at sunset and at night. The character stands at 0, 0, 0 facing
// the camera, and a phone held upright sees a strip about one metre wide behind them.
import * as THREE from 'three';
import {Build, SKIES, Sky, curtain, drawn, drifting, halo, setColor, shining, skyline, strokes, twinkles} from './scenery.js';
import {hash, lerp, noise} from './maths.js';

const lambert = (options = {}) => new THREE.MeshLambertMaterial({vertexColors: true, ...options});
const petal = () => drawn(64, 64, (g, w) => {
  g.fillStyle = '#fff';
  g.beginPath();
  g.moveTo(w / 2, 4);
  g.bezierCurveTo(w * 0.98, w * 0.3, w * 0.8, w * 0.85, w / 2, w * 0.96);
  g.bezierCurveTo(w * 0.2, w * 0.85, w * 0.02, w * 0.3, w / 2, 4);
  g.fill();
});

/** Books in a row, each a little different. */
function books(build, x, y, z, count, colors, seed = 0) {
  for (let i = 0; i < count; i++) {
    const thick = 0.028 + hash(i + seed) * 0.024, tall = 0.19 + hash(i * 3 + seed) * 0.09, leans = i === count - 1 && count > 4;
    build.box(thick, tall, 0.15, colors[Math.floor(hash(i * 7 + seed) * colors.length)], [x + thick / 2 + (leans ? 0.03 : 0), y + tall / 2, z], [0, 0, leans ? 0.2 : 0]);
    x += thick + 0.003;
  }
  return x;
}

function plant(build, x, y, z, {pot = '#e9dccd', leaf = '#5fa36b', size = 1, leaves = 11, seed = 1} = {}) {
  build.tube(0.075 * size, 0.055 * size, 0.12 * size, pot, [x, y + 0.06 * size, z]);
  for (let i = 0; i < leaves; i++) {
    const around = i / leaves * 6.28 + hash(i + seed), out = 0.35 + hash(i * 3 + seed) * 0.75, long = (0.13 + hash(i * 5 + seed) * 0.1) * size;
    const tone = new THREE.Color(leaf).offsetHSL((hash(i + seed) - 0.5) * 0.04, 0, (hash(i * 9 + seed) - 0.5) * 0.12);
    build.ball(1, tone, [x + Math.cos(around) * Math.sin(out) * long * 0.8, y + 0.12 * size + Math.cos(out) * long * 0.8, z + Math.sin(around) * Math.sin(out) * long * 0.8], [0.028 * size, long * 0.62, 0.012 * size], 8);
    const last = build.parts.at(-1), middle = new THREE.Vector3(x + Math.cos(around) * Math.sin(out) * long * 0.8, y + 0.12 * size + Math.cos(out) * long * 0.8, z + Math.sin(around) * Math.sin(out) * long * 0.8);
    last.translate(-middle.x, -middle.y, -middle.z).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.cos(around) * Math.sin(out), Math.cos(out), Math.sin(around) * Math.sin(out)).normalize())).translate(middle.x, middle.y, middle.z);
  }
}

/** A round tree or bush: many small puffs, dark below and light on top. */
function leafy(build, x, y, z, size, color, seed = 1, puffs = 9) {
  for (let i = 0; i < puffs; i++) {
    const up = hash(i * 3 + seed), around = hash(i * 7 + seed) * 6.28, out = (0.25 + hash(i * 5 + seed) * 0.55) * (1.1 - up * 0.6);
    const tone = new THREE.Color(color).offsetHSL((hash(i * 11 + seed) - 0.5) * 0.03 + (up - 0.5) * -0.02, 0, (up - 0.55) * 0.2);
    build.ball(size * (0.62 - up * 0.2), tone, [x + Math.cos(around) * out * size, y + (0.2 + up * 0.95) * size, z + Math.sin(around) * out * size * 0.6], [1, 0.92, 1], 10);
  }
}

/** What a window looks out on: hills, a small town and trees. */
function valley(build, lights, {y = 0, near = -9, seed = 1, wide = 24, leaf = '#5b9a78', hill = '#8dbfae', roofs = ['#d9826e', '#7f97bf', '#c97f93', '#d8a56a']} = {}) {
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

// ---------- Bella: a sunny room ----------
function room({scene, renderer}) {
  const sky = new Sky(renderer, {cover: 0.52, scale: 2.1, seed: 3.2, sun: [-0.35, 0.22, -1]});
  scene.add(sky.mesh);
  const back = -1.75, left = -0.52, right = 0.6, low = 0.84, high = 2.44;

  const outside = new Build();
  const panes = new Build();
  valley(outside, panes, {y: 0.42, near: -8.5, seed: 4});
  const homes = panes.mesh(shining(), {receive: false});
  scene.add(homes);
  const far = outside.mesh(lambert({userData: {own: true}}), {receive: false});
  scene.add(far);

  const walls = new Build(), wall = '#efe3dd', trim = '#fff8f0';
  const flat = (w, h, x, y) => walls.sheet(w, h, wall, [x, y, back]);
  flat(left + 2.4, 2.9, (left - 2.4) / 2, 1.45);
  flat(2.4 - right, 2.9, (2.4 + right) / 2, 1.45);
  flat(right - left, low, (left + right) / 2, low / 2);
  flat(right - left, 2.9 - high, (left + right) / 2, (2.9 + high) / 2);
  walls.sheet(10, 2.9, wall, [-2.4, 1.45, 3.2], [0, Math.PI / 2, 0]).sheet(10, 2.9, wall, [2.4, 1.45, 3.2], [0, -Math.PI / 2, 0]).sheet(4.8, 10, '#fff6ee', [0, 2.9, 3.2], [Math.PI / 2, 0, 0]);
  scene.add(walls.mesh(lambert({map: strokes(9, [2, 2], 3)})));

  const floor = new Build();
  floor.sheet(4.8, 10, '#d9a577', [0, 0, 3.2], [-Math.PI / 2, 0, 0]);
  scene.add(floor.mesh(lambert({map: drawn(512, 512, (g, w, h) => {
    for (let y = 0; y < 8; y++) for (let x = -1; x < 3; x++) {
      g.fillStyle = `hsl(28,${24 + hash(x * 3 + y) * 14}%,${82 + hash(x + y * 7) * 14}%)`;
      g.fillRect(x * 256 + (y % 2) * 128, y * 64, 254, 62);
    }
  }, {repeat: [2.5, 6]})})));

  const things = new Build();
  // window frame, sill and skirting
  for (const [w, h, x, y] of [[right - left + 0.12, 0.07, (left + right) / 2, low], [right - left + 0.12, 0.07, (left + right) / 2, high], [0.07, high - low, left, (low + high) / 2], [0.07, high - low, right, (low + high) / 2], [0.034, high - low, lerp(left, right, 1 / 3), (low + high) / 2], [0.034, high - low, lerp(left, right, 2 / 3), (low + high) / 2], [right - left, 0.034, (left + right) / 2, 2.02]]) things.box(w, h, 0.09, trim, [x, y, back + 0.02]);
  things.box(right - left + 0.3, 0.035, 0.24, trim, [(left + right) / 2, low + 0.02, back + 0.12]).box(4.8, 0.12, 0.03, trim, [0, 0.06, back + 0.015]);
  plant(things, left + 0.16, low + 0.035, back + 0.14, {pot: '#f7b7bd', leaf: '#6fb07a', size: 1.15, seed: 2});
  plant(things, right - 0.1, low + 0.035, back + 0.13, {pot: '#fff3df', leaf: '#84b96c', size: 0.95, seed: 8});
  // a low bookcase under the window
  const wood = '#c98f63', inside = '#8f5f42', spines = ['#f28fa6', '#8fcdbd', '#ffd084', '#a99bf0', '#ee8376', '#7fabe3', '#fff0da', '#5f86b8'];
  things.box(2.36, 0.74, 0.02, inside, [0.04, 0.41, back + 0.03]).box(2.4, 0.04, 0.36, wood, [0.04, 0.8, back + 0.18]).box(2.4, 0.06, 0.34, wood, [0.04, 0.05, back + 0.17]);
  for (let i = 0; i <= 4; i++) things.box(0.035, 0.74, 0.33, wood, [-1.14 + i * 0.59, 0.42, back + 0.17]);
  things.box(2.36, 0.03, 0.32, wood, [0.04, 0.43, back + 0.17]);
  books(things, -1.1, 0.445, back + 0.2, 12, spines, 3);
  books(things, -0.51, 0.445, back + 0.2, 8, spines, 21);
  plant(things, -0.1, 0.445, back + 0.2, {pot: '#fff3df', leaf: '#7cb58a', size: 0.8, seed: 6});
  books(things, 0.09, 0.445, back + 0.2, 11, spines, 34);
  books(things, 0.78, 0.445, back + 0.2, 6, spines, 41);
  books(things, -1.1, 0.08, back + 0.2, 7, spines, 52);
  things.soft(0.5, 0.26, 0.28, 0.05, '#e8c79c', [-0.25, 0.22, back + 0.19]).soft(0.5, 0.26, 0.28, 0.05, '#f3b7b9', [0.92, 0.22, back + 0.19]);
  books(things, 0.09, 0.08, back + 0.2, 12, spines, 63);
  // shelf on the right
  things.box(0.95, 2.05, 0.03, inside, [1.82, 1.025, back + 0.02]);
  for (const x of [1.34, 2.3]) things.box(0.04, 2.05, 0.3, wood, [x, 1.025, back + 0.15]);
  for (let i = 0; i < 6; i++) things.box(0.95, 0.035, 0.3, wood, [1.82, 0.04 + i * 0.4, back + 0.15]);
  books(things, 1.38, 1.66, back + 0.15, 9, spines, 1);
  books(things, 1.4, 1.26, back + 0.15, 14, spines, 5);
  books(things, 1.7, 0.86, back + 0.15, 12, spines, 9);
  books(things, 1.38, 0.46, back + 0.15, 11, spines, 14);
  plant(things, 2.12, 1.66, back + 0.15, {pot: '#ffffff', size: 1, seed: 5});
  things.ball(0.075, '#c98f62', [1.47, 0.94, back + 0.17]).ball(0.062, '#c98f62', [1.47, 1.06, back + 0.18]).ball(0.024, '#c98f62', [1.425, 1.115, back + 0.18]).ball(0.024, '#c98f62', [1.515, 1.115, back + 0.18]).ball(0.026, '#f5dcc0', [1.47, 1.045, back + 0.235]).ball(0.008, '#3a2a22', [1.47, 1.055, back + 0.26]);
  // a bed corner on the left, with cushions, and a round rug
  things.soft(1.35, 0.3, 2, 0.09, '#fff4ee', [-1.85, 0.42, -0.6]).box(1.3, 0.26, 1.95, '#e9c09a', [-1.85, 0.15, -0.6]).soft(1.38, 0.13, 1.35, 0.06, '#f7bfca', [-1.84, 0.56, -0.2]).soft(0.6, 0.18, 0.38, 0.085, '#ffffff', [-1.7, 0.63, -1.32], [-0.35, 0, 0]).soft(0.36, 0.14, 0.34, 0.065, '#ffd792', [-1.45, 0.7, -1.12], [-0.7, 0.2, 0]);
  things.tube(1.05, 1.05, 0.016, '#fbe4dd', [0, 0.008, 0.05], [0, 0, 0], 48).tube(0.86, 0.86, 0.02, '#f7c4cb', [0, 0.01, 0.05], [0, 0, 0], 48).tube(0.8, 0.8, 0.024, '#fff1ea', [0, 0.012, 0.05], [0, 0, 0], 48);
  // pictures on the walls
  for (const [x, y, w, h, tone] of [[-1.02, 1.72, 0.3, 0.38, '#bfe0ea'], [-1.42, 1.86, 0.24, 0.24, '#ffd9a8'], [-1.4, 1.52, 0.22, 0.28, '#e6c7f2']]) things.box(w + 0.05, h + 0.05, 0.022, trim, [x, y, back + 0.012]).box(w, h, 0.026, tone, [x, y, back + 0.013]).ball(w * 0.26, '#fff6ea', [x - w * 0.12, y - h * 0.08, back + 0.026], [1, 1, 0.08]);
  // a sleeping cat on the sill
  const fur = '#f3e3d3', cat = new Build();
  cat.ball(0.1, fur, [0, 0.062, 0], [1.35, 0.72, 0.85]).ball(0.055, fur, [-0.115, 0.07, 0.035], [1, 0.9, 0.95]).add(new THREE.ConeGeometry(0.02, 0.036, 8), '#e2b9a6', [-0.14, 0.125, 0.03], [0, 0, 0.25]).add(new THREE.ConeGeometry(0.02, 0.036, 8), '#e2b9a6', [-0.095, 0.127, 0.03], [0, 0, -0.2]).add(new THREE.TorusGeometry(0.075, 0.017, 8, 20, 2.6), '#e2b9a6', [0.07, 0.02, 0.05], [Math.PI / 2, 0, -0.9]);
  const sleeper = cat.mesh(lambert());
  sleeper.position.set(right - 0.36, low + 0.036, back + 0.14);
  scene.add(sleeper);
  scene.add(things.mesh(lambert(), {cast: false}));

  const cloth = [curtain(0.46, 1.78, '#ffe3df', {folds: 5}), curtain(0.46, 1.78, '#ffe3df', {folds: 5})];
  cloth[0].position.set(left - 0.14, 1.65, back + 0.4);
  cloth[1].position.set(right + 0.14, 1.65, back + 0.4);
  scene.add(...cloth);
  const rail = new Build();
  rail.tube(0.012, 0.012, 1.9, '#d9b48c', [0.04, 2.545, back + 0.4], [0, 0, Math.PI / 2]).ball(0.026, '#d9b48c', [-0.92, 2.545, back + 0.4]).ball(0.026, '#d9b48c', [1.0, 2.545, back + 0.4]);
  scene.add(rail.mesh(lambert()));

  const bulbs = [], wire = new Build();
  for (let i = 0; i <= 26; i++) {
    const x = -1.3 + i * 0.1, y = 2.17 - Math.abs(Math.sin(i / 26 * Math.PI * 3)) * 0.13;
    bulbs.push([x, y, back + 0.2, 0.085, ['#ffd48a', '#ffb7a8', '#fff0c2'][i % 3]]);
    wire.ball(0.011, '#fff3d0', [x, y, back + 0.19], [1, 1.3, 1], 6);
  }
  const fairy = twinkles(bulbs), beads = wire.mesh(shining(), {receive: false});
  scene.add(fairy, beads);
  const dust = drifting(26, {area: [2, 1.9, 1.6], at: [0, 1.3, -0.5], size: 0.016, color: '#fff1cf', strength: 0.55, fall: [0.012, -0.012, 0], sway: 0.08});
  scene.add(dust);

  return {
    looks: {
      dawn: {...SKIES.dawn, land: '#ffdfe6', landPower: 1.2, homes: '#ffd9a0', homesPower: 1.1, key: '#ffe6da', keyPower: 2.36, soft: '#ffe3ea', softPower: 0.78, rim: '#ffd0b4', rimPower: 1.2, wrap: 0.6, lamps: 0.9, tone: '#ffeae6', bright: 1.18, dust: 0.6},
      day: {...SKIES.day, land: '#ffffff', landPower: 1.3, homes: '#8fb3cf', homesPower: 0.9, key: '#fff5ee', keyPower: 2.6, soft: '#fdeaf0', softPower: 0.82, rim: '#fffaf0', rimPower: 1.1, wrap: 0.55, lamps: 0.6, tone: '#fffaf6', bright: 1.34, dust: 0.5},
      sunset: {...SKIES.sunset, land: '#ffb7a6', landPower: 1.05, homes: '#ffc56e', homesPower: 1.7, key: '#ffdcc2', keyPower: 2.42, soft: '#f8d0d8', softPower: 0.71, rim: '#ff9d6b', rimPower: 1.7, wrap: 0.7, lamps: 1.3, tone: '#ffdccb', bright: 1.08, dust: 0.8},
      night: {...SKIES.night, land: '#3a4378', landPower: 1, homes: '#ffb95e', homesPower: 2.4, key: '#ffe6cf', keyPower: 2.11, soft: '#cdbde6', softPower: 0.68, rim: '#ffb98a', rimPower: 1.6, wrap: 0.6, lamps: 2, tone: '#cfb0c4', bright: 0.77, dust: 0.35},
    },
    keyAt: [1.7, 3.9, 2.5],
    wind: 0.45,
    look(now) {
      sky.look(now);
      setColor(far.material, now.land, now.landPower);
      setColor(homes.material, now.homes, now.homesPower);
      fairy.uniforms.strength.value = now.lamps;
      setColor(beads.material, '#ffffff', 0.45 + now.lamps * 0.6);
      dust.uniforms.opacity.value = now.dust;
    },
    step(t) {
      sky.step(t);
      for (const thing of [...cloth, fairy, dust]) thing.step(t);
      sleeper.scale.set(1, 1 + Math.sin(t * 1.5) * 0.025, 1);
    },
    dispose: () => sky.dispose(),
  };
}

// ---------- Ciel: a rooftop over the city ----------
function rooftop({scene, renderer}) {
  const sky = new Sky(renderer, {cover: 0.46, scale: 1.9, seed: 8.4, sun: [0.28, 0.2, -1], soft: 0.3});
  scene.add(sky.mesh);
  const towers = [];
  for (let i = 0; i < 74; i++) {
    const z = -15 - hash(i * 3) * 40, x = (hash(i * 7) - 0.5) * (34 - z * 1.1);
    towers.push([x, z, 2.2 + hash(i) * 2.6, 13 + hash(i * 11) * (6 - z * 0.14), hash(i * 5) * 0.5, -12]);
  }
  towers.push([-4.6, -19, 3.4, 18.5, 0.2, -12], [6.4, -24, 3.2, 19.5, -0.15, -12]);
  const city = skyline(towers);
  scene.add(city);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(4.4, 64), new THREE.MeshBasicMaterial({fog: false, transparent: true, map: drawn(512, 512, (g, w) => {
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(w / 2, w / 2, w / 2, 0, 7);
    g.fill();
    for (let i = 0; i < 34; i++) {
      g.fillStyle = `rgba(140,122,196,${0.08 + hash(i) * 0.14})`;
      g.beginPath();
      g.arc(w * (0.12 + hash(i * 3) * 0.76), w * (0.12 + hash(i * 7) * 0.76), 6 + 52 * hash(i * 11) ** 2, 0, 7);
      g.fill();
    }
  })}));
  moon.position.set(9.6, 27.5, -118);
  const shine = halo('#cdbcff', 27, 0.55);
  shine.position.copy(moon.position).setZ(-119);
  scene.add(moon, shine);

  const ground = new Build();
  ground.sheet(12, 6, '#8c8ab0', [0, 0, 0.6], [-Math.PI / 2, 0, 0]).box(12, 0.34, 0.24, '#7a78a2', [0, 0.17, -2.35]);
  for (let i = 0; i < 5; i++) ground.box(0.012, 0.002, 6, '#66648c', [-3 + i * 1.5, 0.002, 0.6]);
  scene.add(ground.mesh(lambert({map: strokes(16, [5, 3], 6)})));
  const things = new Build(), metal = '#a9a6d6';
  for (let i = -15; i <= 15; i++) things.tube(0.013, 0.013, 0.82, metal, [i * 0.36, 0.75, -2.35], [0, 0, 0], 8);
  things.box(12, 0.045, 0.06, metal, [0, 1.17, -2.35]).box(12, 0.024, 0.03, metal, [0, 0.46, -2.35]);
  // vents, a water tank and crates
  things.soft(0.9, 0.72, 0.6, 0.05, '#b9b5dc', [-1.75, 0.36, -1.6], [0, 0.25, 0]).tube(0.23, 0.23, 0.03, '#7e7aa8', [-1.68, 0.4, -1.28], [Math.PI / 2, 0, 0.25]);
  things.tube(0.62, 0.62, 1.1, '#8f8bbb', [2.55, 1.45, -1.95]).add(new THREE.ConeGeometry(0.7, 0.36, 24), '#7672a4', [2.55, 2.18, -1.95]);
  for (const [x, z] of [[2.1, -1.55], [3, -1.55], [2.1, -2.3], [3, -2.3]]) things.box(0.06, 0.9, 0.06, '#6b6796', [x, 0.45, z]);
  things.soft(0.5, 0.42, 0.42, 0.03, '#d98fb4', [1.35, 0.21, -1.75], [0, -0.35, 0]).soft(0.42, 0.34, 0.38, 0.03, '#7fc4d6', [1.4, 0.59, -1.78], [0, 0.2, 0]);
  plant(things, -1.1, 0, -2.0, {pot: '#efb0c8', leaf: '#5a9c93', size: 2.3, seed: 3, leaves: 15});
  plant(things, 0.92, 0, -2.05, {pot: '#c8c3f0', leaf: '#6aa58a', size: 1.9, seed: 12, leaves: 14});
  scene.add(things.mesh(lambert()));
  for (const x of [-2.2, 2.2]) { const pole = new Build(); pole.tube(0.02, 0.025, 2.7, '#8a86b8', [x, 1.35, -2.2]); scene.add(pole.mesh(lambert())); }

  const bulbs = [], beads = new Build();
  for (let row = 0; row < 2; row++) for (let i = 0; i <= 18; i++) {
    const k = i / 18, x = lerp(-2.2, 2.2, k), y = 2.62 - row * 0.12 - Math.sin(k * Math.PI) * (0.36 + row * 0.12), z = -2.2 + row * 0.7 * Math.sin(k * Math.PI);
    bulbs.push([x, y, z, 0.15, row ? '#ff9ed8' : '#ffd48f']);
    beads.ball(0.022, row ? '#ffd0ec' : '#fff0c8', [x, y, z], [1, 1.25, 1], 8);
  }
  const lamps = twinkles(bulbs), glass = beads.mesh(shining(), {receive: false});
  scene.add(lamps, glass);

  // a neon sign on the wall to the left
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.55), new THREE.MeshBasicMaterial({transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, map: drawn(512, 256, (g, w, h) => {
    g.lineWidth = 15;
    g.lineCap = g.lineJoin = 'round';
    const line = () => {
      g.beginPath(); // a crescent moon and a star
      g.arc(170, 128, 78, 0.7, 5.6);
      g.arc(206, 118, 60, 5.2, 1.05, true);
      g.closePath();
      for (let i = 0; i <= 10; i++) g[i ? 'lineTo' : 'moveTo'](345 + Math.sin(i * Math.PI / 5) * (i % 2 ? 26 : 62), 124 - Math.cos(i * Math.PI / 5) * (i % 2 ? 26 : 62));
      g.stroke();
    };
    g.shadowColor = '#ff4fc3';
    g.shadowBlur = 36;
    g.strokeStyle = '#ff5cc9';
    line(); line();
    g.shadowBlur = 0;
    g.strokeStyle = '#ffe3f6';
    g.lineWidth = 5;
    line();
  })}));
  sign.position.set(-1.72, 1.45, -2.1);
  sign.rotation.y = 0.3;
  scene.add(sign);
  const board = new Build();
  board.soft(1.3, 0.75, 0.08, 0.03, '#4b4780', [-1.74, 1.45, -2.16], [0, 0.3, 0]).box(0.05, 1.2, 0.05, '#6b6796', [-1.35, 0.6, -2.28]).box(0.05, 1.2, 0.05, '#6b6796', [-2.1, 0.6, -2.05]);
  scene.add(board.mesh(lambert()));
  const sparks = drifting(38, {area: [3.4, 2.6, 2.4], at: [0, 1.5, -0.6], size: 0.026, color: '#c9a2ff', strength: 1.1, fall: [0.05, 0.07, 0], sway: 0.18});
  scene.add(sparks);

  return {
    looks: {
      dawn: {...SKIES.dawn, wall: '#8c86b8', far: '#f6c3c4', glass: '#cfd8f5', lit: 0.4, moon: 0.25, lamps: 0.7, key: '#ffe0d2', keyPower: 2.17, soft: '#d6c9ee', softPower: 0.85, rim: '#ffb7a8', rimPower: 1.3, wrap: 0.6, tone: '#f3d9e6', bright: 1.23, sparks: 0.3},
      day: {...SKIES.day, wall: '#a7b6dc', far: '#d5e9f8', glass: '#7fb0e8', lit: 0, moon: 0, lamps: 0.3, key: '#fff3e2', keyPower: 2.42, soft: '#dde4fb', softPower: 0.92, rim: '#ffffff', rimPower: 1, wrap: 0.55, tone: '#ffffff', bright: 1.39, sparks: 0.12},
      sunset: {...SKIES.sunset, wall: '#7d5a94', far: '#f7a27e', glass: '#ffb98a', lit: 1, moon: 0.2, lamps: 1.2, key: '#ffd3b4', keyPower: 2.23, soft: '#d3b0de', softPower: 0.78, rim: '#ff8a5c', rimPower: 1.9, wrap: 0.7, tone: '#f2b9b0', bright: 1.13, sparks: 0.6},
      night: {...SKIES.night, mid: '#2b1d6a', low: '#a04a9c', cloud: '#7a63c8', shade: '#1a1142', wall: '#1d1a45', far: '#6b3f8e', glass: '#23205a', lit: 1.7, moon: 1.25, lamps: 2, key: '#f0e8ff', keyPower: 2.2, soft: '#b9adf7', softPower: 0.76, rim: '#d07aff', rimPower: 2.2, wrap: 0.75, tone: '#8f7fd8', bright: 0.86, sparks: 1},
    },
    keyAt: [-1.7, 3.9, 2.5],
    wind: 1.25,
    look(now) {
      sky.look(now);
      city.uniforms.wall.value.set(now.wall);
      city.uniforms.haze.value.set(now.far);
      city.uniforms.glass.value.set(now.glass);
      city.uniforms.lit.value = now.lit;
      moon.material.opacity = now.moon;
      shine.material.opacity = now.moon;
      lamps.uniforms.strength.value = now.lamps;
      setColor(glass.material, '#ffffff', 0.4 + now.lamps * 0.6);
      this.neon = 0.25 + now.lit;
      sparks.uniforms.opacity.value = now.sparks;
    },
    step(t) {
      sky.step(t);
      lamps.step(t);
      sparks.step(t);
      const flicker = noise(t * 9) > 0.86 ? 0.55 : 1;
      sign.material.opacity = Math.min(1, this.neon * flicker);
    },
    dispose: () => sky.dispose(),
  };
}

export const PLACES = {room, rooftop};
export {petal};
