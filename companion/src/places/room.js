// Bella: a sunny room.
import * as THREE from 'three';
import {Build, SKIES, Sky, curtain, drawn, drifting, setColor, shining, strokes, twinkles} from '../scenery.js';
import {hash, lerp} from '../maths.js';
import {books, lambert, plant, valley} from './things.js';

export function room({scene, renderer}) {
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
