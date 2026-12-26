// Ren: a small station in the hills, where trains are rare. At night it rains.
import * as THREE from 'three';
import {Build, SKIES, Sky, drawn, drifting, setColor, shining} from '../scenery.js';
import {hash} from '../maths.js';
import {glints, lambert, lamplight, leafy, mist, ridge, rising, surface, tuft, washes} from './things.js';

const RAILS = -0.95; // how far below the platform the rails are

/** A lamp of paper in a wooden frame. */
function lamp(paper, wood, x, y, z, size = 1) {
  const w = 0.17 * size, h = 0.24 * size, dark = '#4a3a36';
  paper.box(w, h, w, '#ffd9a0', [x, y, z]);
  for (const [dx, dz] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) wood.box(0.014, h + 0.03, 0.014, dark, [x + dx * w / 2, y, z + dz * w / 2]);
  for (const k of [-0.5, 0.5]) wood.box(w + 0.03, 0.016, w + 0.03, dark, [x, y + k * h, z]);
  for (const k of [-0.17, 0.17]) wood.box(w + 0.008, 0.006, w + 0.008, dark, [x, y + k * h, z]);
  wood.box(0.007, h, w + 0.008, dark, [x, y, z]).add(new THREE.ConeGeometry(w * 0.95, 0.07 * size, 4), dark, [x, y + h / 2 + 0.045, z], [0, Math.PI / 4, 0]).tube(0.004, 0.004, 0.16, dark, [x, y + h / 2 + 0.14, z], [0, 0, 0], 5);
}

export function platform({scene, renderer}) {
  const sky = new Sky(renderer, {cover: 0.62, scale: 1.7, seed: 61.8, sun: [0.36, 0.16, -1], soft: 0.4, drift: 0.0007});
  scene.add(sky.mesh);

  // hills behind one another, with mist between them
  const land = new Build();
  ridge(land, -138, '#c6dde4', [[-26, 22, 24], [34, 12, 18], [90, 20, 26], [-95, 18, 26]], {base: 1, rough: 1.6, parts: 150});
  ridge(land, -112, '#a4cbd0', [[-9, 9, 13], [46, 13, 20], [-60, 14, 22]], {base: -1, rough: 1.4, parts: 180});
  ridge(land, -86, '#7fb3b2', [[22, 6.5, 14], [-36, 8, 16], [75, 10, 20], [-90, 9, 20]], {base: -1.5, rough: 1.1, parts: 220});
  for (let i = 0; i < 60; i++) { // cedars on the nearest hills
    const x = (i / 59 - 0.5) * 92 + hash(i) * 1.4, z = -40 - hash(i * 7) * 12, size = 3.4 + hash(i * 3) * 2.8;
    for (let k = 0; k < 3; k++) land.add(new THREE.ConeGeometry(size * (0.3 - k * 0.075), size * 0.6, 7), new THREE.Color(['#6aa896', '#7cb698', '#5f9c96'][i % 3]).offsetHSL(0, 0, k * 0.025), [x, -2.4 + size * (0.25 + k * 0.32), z]);
  }
  land.sheet(260, 90, '#93c795', [0, -2.2, -52], [-Math.PI / 2, 0, 0]);
  // a line on stone arches, and a few houses in the valley
  for (let i = 0; i < 19; i++) land.box(1.1, 4, 1.4, '#c9cbd0', [-72 + i * 8, -1.5, -58]);
  land.box(170, 0.6, 2, '#d9dade', [0, 0.65, -58]);
  const panes = new Build();
  for (let i = 0; i < 13; i++) {
    const x = (i - 6) * 5.2 + hash(i * 3) * 2.4, z = -24 - hash(i * 5) * 7, w = 1.9 + hash(i) * 0.8;
    land.box(w, 1.5, 1.6, ['#e9e4dc', '#d9dfe0', '#efe6d6'][i % 3], [x, -1.4, z]).add(new THREE.ConeGeometry(w * 0.86, 0.95, 4), ['#5f7488', '#6d6a7d', '#577a80'][i % 3], [x, -0.18, z], [0, Math.PI / 4, 0]);
    for (const k of [-0.24, 0.24]) panes.box(w * 0.2, 0.44, 0.02, hash(i * 3 + k) < 0.8 ? '#ffffff' : '#5c5c5c', [x + w * k, -1.3, z + 0.82]);
  }
  const far = land.mesh(lambert({userData: {own: true}}), {receive: false}), homes = panes.mesh(shining(), {receive: false});
  const veils = [mist(290, 20, [0, 1, -98]), mist(240, 9, [0, -1.4, -70])];
  scene.add(far, homes, ...veils);

  // a train that crosses the valley now and then
  const cars = new Build();
  for (let i = 0; i < 3; i++) {
    const x = i * 6.3;
    cars.box(6, 2, 1.5, '#5b7f8c', [x, 0, 0]).box(6.02, 0.36, 1.52, '#e9e2d0', [x, -0.42, 0]).box(5.8, 0.16, 1.3, '#8d9aa4', [x, 1.05, 0]);
    for (let k = 0; k < 6; k++) cars.box(0.68, 0.72, 0.02, '#fff0c4', [x - 2.4 + k * 0.96, 0.36, 0.77]);
  }
  const train = cars.mesh(shining(), {receive: false});
  train.position.set(-90, 2, -58);
  scene.add(train);

  // the bank across the rails: bushes, blue hydrangeas, a fence and poles with wires
  const near = new Build(), dark = '#4c4a52', timber = '#7d6156';
  near.sheet(90, 14, '#7ba67f', [0, -0.75, -12.6], [-Math.PI / 2, 0, 0]).box(90, 0.75, 0.3, '#a7a5a6', [0, -0.92, -5.5]);
  const heads = ['#7f9fe6', '#9a8fe0', '#6fb1de', '#b79fe4'];
  for (let i = 0; i < 26; i++) {
    const x = (i - 12.5) * 0.66 + hash(i) * 0.25, z = -6.15 - hash(i * 3) * 0.7, size = 0.42 + hash(i * 5) * 0.16;
    leafy(near, x, -0.62, z, size, ['#5fa184', '#6fb28a', '#569688'][i % 3], i, 5);
    for (let k = 0; k < 6; k++) { const a = k * 1.05 + i, up = 0.45 + hash(k * 3 + i) * 0.7; near.ball(0.095 + hash(k + i) * 0.035, new THREE.Color(heads[(i + (k >> 2)) % 4]).offsetHSL(0, 0, (hash(k * 7 + i) - 0.5) * 0.09), [x + Math.cos(a) * size * 0.72, -0.55 + up * size * 1.35, z + size * 0.42 + Math.abs(Math.sin(a)) * 0.08], [1, 0.84, 0.9], 7); }
  }
  for (let i = -14; i <= 14; i++) near.box(0.07, 0.85, 0.05, '#b8b2ab', [i * 1.3, -0.1, -7.5]);
  for (const y of [0.02, 0.24]) near.box(38, 0.05, 0.04, '#b8b2ab', [0, y, -7.5]);
  for (const x of [-13.4, -6.1, 1.3, 8.6, 16]) {
    near.tube(0.075, 0.1, 7.6, timber, [x, 3, -10], [0, 0, 0], 8);
    for (const y of [5.6, 5.1]) { near.box(1.25, 0.08, 0.08, timber, [x, y, -9.96]); for (const k of [-0.5, 0.5]) near.tube(0.03, 0.03, 0.1, '#e8eef0', [x + k, y + 0.09, -9.96], [0, 0, 0], 6); }
  }
  for (const [y, off] of [[5.7, -0.5], [5.7, 0.5], [5.2, 0.5]]) for (let i = 0; i < 48; i++) { const k = (i % 12 + 0.5) / 12, x = -13.4 + (i + 0.5) * 7.35 / 12 + off, dip = (1 - (2 * k - 1) ** 2) * 0.42; near.tube(0.011, 0.011, 0.63, dark, [x, y - dip, -9.96], [0, 0, Math.PI / 2 + (2 * k - 1) * 0.225], 4); }
  // the station's name, in a script nobody else can read
  near.box(1.5, 0.74, 0.06, '#f2f1ea', [1.18, 0.62, -5.62]).box(1.5, 0.12, 0.066, '#4f8f94', [1.18, 0.4, -5.62]).box(0.16, 0.12, 0.07, '#f0a35a', [1.18, 0.4, -5.62]);
  for (const x of [0.52, 1.84]) near.box(0.07, 1.8, 0.07, timber, [x, 0.1, -5.66]);
  for (const [x, y, w, h] of [[0.86, 0.78, 0.2, 0.03], [0.86, 0.68, 0.03, 0.2], [0.94, 0.62, 0.03, 0.1], [1.18, 0.74, 0.03, 0.24], [1.1, 0.7, 0.14, 0.03], [1.26, 0.64, 0.12, 0.03], [1.5, 0.79, 0.2, 0.03], [1.5, 0.7, 0.2, 0.03], [1.42, 0.66, 0.03, 0.16], [1.58, 0.63, 0.03, 0.1]]) near.box(w, h, 0.064, '#3b4650', [x, y, -5.62]);
  near.box(0.07, 2.5, 0.07, dark, [-3.4, 0.4, -8.1]).box(0.24, 0.52, 0.12, dark, [-3.4, 1.6, -8.1]).ball(0.06, '#ff8a78', [-3.4, 1.5, -8.03], [1, 1, 0.5], 12).ball(0.06, '#5a6a66', [-3.4, 1.72, -8.03], [1, 1, 0.5], 12);
  // rails in gravel
  near.box(90, 0.2, 3.4, '#9b989b', [0, RAILS - 0.18, -3.7]);
  for (let i = -44; i <= 44; i++) near.box(0.2, 0.1, 2.2, '#6d5a54', [i * 0.62, RAILS - 0.05, -3.7]);
  for (const z of [-3.05, -4.35]) near.box(90, 0.12, 0.06, '#c9ced4', [0, RAILS + 0.05, z]);
  const bank = near.mesh(lambert());
  scene.add(bank);

  // the platform with its yellow line
  const ground = new Build();
  surface(ground, 44, 10.1, '#b3b4b8', [0, 0, 2.95], [-Math.PI / 2, 0, 0], 2);
  ground.box(44, 1.2, 0.2, '#8f9096', [0, -0.605, -2.0]).box(44, 0.035, 0.3, '#d3d3d2', [0, 0.0, -1.97]);
  const stones = drawn(512, 512, (g, w) => {
    g.fillStyle = '#d6d6d8';
    g.fillRect(0, 0, w, w);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { g.fillStyle = `hsl(210,${4 + hash(x + y * 5) * 5}%,${82 + hash(x * 3 + y * 7) * 13}%)`; g.fillRect(x * 128 + (y % 2) * 64 + 2, y * 64 + 2, 124, 60); }
    for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(70,84,104,.06)'; g.beginPath(); g.ellipse(hash(i) * w, hash(i * 3) * w, 20 + hash(i * 5) * 60, 8 + hash(i * 7) * 22, 0, 0, 7); g.fill(); }
  }, {repeat: [14, 4]});
  const floor = ground.mesh(lambert({map: stones}));
  scene.add(floor);
  const things = new Build(), wood = '#b08a70', beam = '#9a7560';
  things.box(44, 0.02, 0.32, '#f0bd4c', [0, 0.008, -1.5]);
  for (let i = -36; i <= 36; i++) for (const z of [-1.58, -1.5, -1.42]) things.box(0.2, 0.012, 0.035, '#f8d272', [i * 0.3, 0.018, z]);

  // the roof on wooden posts. Its boards face down, so it never hides her from above
  const posts = [-10.87, -8.27, -5.67, -3.07, -0.47, 2.13, 4.75, 7.35, 9.95], paper = new Build(), eave = 2.2, spots = [];
  for (let i = 0; i < 90; i++) things.sheet(0.485, 4.4, new THREE.Color(wood).offsetHSL(0, 0, (hash(i) - 0.5) * 0.06), [(i - 44.5) * 0.49, eave + 0.48, 0.12], [Math.PI / 2 - 0.16, 0, 0]);
  things.box(44, 0.13, 0.1, beam, [0, eave + 0.03, -1.72]).box(44, 0.09, 0.06, '#5f7f88', [0, eave + 0.1, -2.06]);
  for (const x of posts) {
    things.box(0.09, eave + 0.05, 0.09, beam, [x, eave / 2, -1.72]).box(0.17, 0.2, 0.17, '#8f9096', [x, 0.1, -1.72]);
    for (const way of [-1, 1]) things.box(0.055, 0.42, 0.055, beam, [x + way * 0.16, eave - 0.17, -1.72], [0, 0, -way * 0.75]);
    things.box(0.06, 0.09, 3.4, beam, [x, eave + 0.25, -0.1], [-0.16, 0, 0]).box(0.3, 0.03, 0.03, dark, [x + 0.13, eave - 0.1, -1.66]);
    spots.push([x + 0.19, 1.79, -1.62]);
    lamp(paper, things, x + 0.19, 1.79, -1.62);
  }
  // a bench with an umbrella and something warm to drink, and a pot of grass
  for (const [x, z] of [[1.25, -1.0], [-2.2, -1.0]]) {
    for (let i = 0; i < 4; i++) things.box(1.5, 0.03, 0.09, wood, [x, 0.44, z - 0.16 + i * 0.105]);
    for (let i = 0; i < 3; i++) things.box(1.5, 0.08, 0.025, wood, [x, 0.6 + i * 0.12, z - 0.24 - i * 0.015], [-0.12, 0, 0]);
    for (const k of [-0.62, 0.62]) things.box(0.05, 0.44, 0.36, dark, [x + k, 0.22, z]).box(0.04, 0.5, 0.04, dark, [x + k, 0.64, z - 0.26], [-0.12, 0, 0]);
  }
  things.add(new THREE.ConeGeometry(0.045, 0.62, 8), '#3f5f86', [0.62, 0.42, -0.72], [Math.PI + 0.22, 0, 0.12]).tube(0.008, 0.008, 0.24, dark, [0.585, 0.82, -0.63], [0.22, 0, 0.12], 6).ring(0.035, 0.008, wood, [0.6, 0.94, -0.6], [0.2, 0, 0.1], Math.PI);
  things.tube(0.034, 0.028, 0.09, '#f1ece2', [1.55, 0.5, -0.98], [0, 0, 0], 14).tube(0.0345, 0.032, 0.035, '#c98350', [1.55, 0.5, -0.98], [0, 0, 0], 14);
  for (const x of [-0.62, 2.36, -5.45]) { things.tube(0.15, 0.115, 0.26, '#6f8088', [x, 0.13, -1.35], [0, 0, 0], 16); tuft(things, x, 0.25, -1.35, {leaves: 13, length: 0.5, width: 0.022, color: '#7fae84', seed: x + 9, up: 1.45, droop: 1.2}); }
  // a round clock under the roof
  things.tube(0.17, 0.17, 0.07, dark, [2.75, 1.88, -1.66], [Math.PI / 2, 0, 0], 28).tube(0.006, 0.006, 0.24, dark, [2.75, 2.12, -1.66], [0, 0, 0], 5);
  const solid = things.mesh(lambert());
  scene.add(solid);
  paper.tube(0.15, 0.15, 0.072, '#fff6e2', [2.75, 1.88, -1.66], [Math.PI / 2, 0, 0], 28).box(0.012, 0.1, 0.076, '#33353c', [2.75, 1.925, -1.66]).box(0.075, 0.012, 0.076, '#33353c', [2.785, 1.88, -1.66]);
  const shades = paper.mesh(shining(), {receive: false});
  scene.add(shades);

  const lamps = spots.map(([x, y, z]) => [x, y - 0.05, z + 0.1, 2, '#ffb066']);
  const powers = [floor, solid, bank].map(mesh => lamplight(mesh, lamps));
  const shine = glints([...spots.map(([x, y, z]) => [x, y, z + 0.1, 0.95, '#ff9f4c']), [-3.4, 1.5, -8, 0.7, '#ff5a48']]);
  // wet stone mirrors the lamps, in streaks that run towards whoever looks
  const wet = washes(spots.flatMap(([x]) => [[x * 0.84, 0.027, -0.6, 0.62, 2.9, '#ff9a48', [-Math.PI / 2, 0, -Math.atan2(x, 5.4)]], [x * 0.86, 0.029, -0.75, 0.24, 1.9, '#ffc88a', [-Math.PI / 2, 0, -Math.atan2(x, 5.4)]]]));
  const glow = washes(spots.map(([x, y, z]) => [x, y, z - 0.09, 1.1, 1.1, '#ff9a48']));
  const rain = drifting(110, {area: [9, 6, 4.5], at: [0, 1.4, -4.6], size: 0.011, stretch: 42, color: '#c9e2ff', strength: 0.75, fall: [-0.5, -8, 0], sway: 0});
  const drips = drifting(26, {area: [9, 2.6, 0.06], at: [0, 0.95, -2.1], size: 0.014, stretch: 5, color: '#dcebff', strength: 0.9, fall: [0, -3.4, 0], sway: 0});
  const steam = rising([[1.55, 0.56, -0.98, 0.24, 0.07]], {strength: 0.35, puffs: 6});
  scene.add(shine, wet, glow, rain, drips, steam);

  return {
    looks: {
      dawn: {...SKIES.dawn, top: '#8fa9c9', mid: '#dcc7d0', low: '#fbe6d6', cloud: '#fdf0ea', shade: '#b3aac6', glare: 0.5, land: '#e6d6de', landPower: 1.02, mist: '#f3dcd6', homes: '#ffdca6', homesPower: 0.9, train: 0.95, lamps: 0.5, rain: 0, wet: 0.1, key: '#ffe9de', keyPower: 2.2, soft: '#e3e3ee', softPower: 0.82, rim: '#ffd2bd', rimPower: 1.3, wrap: 0.6, tone: '#ecdfe2', bright: 1.06},
      day: {...SKIES.day, top: '#5fa8d6', mid: '#a5d8e6', low: '#eef7ec', cloud: '#ffffff', shade: '#b4d2de', glare: 0.3, haze: 0.35, land: '#ffffff', landPower: 1.15, mist: '#e6f1ee', homes: '#8aa0a8', homesPower: 0.8, train: 1.05, lamps: 0.15, rain: 0, wet: 0, key: '#fbfaf2', keyPower: 2.45, soft: '#e2edee', softPower: 0.9, rim: '#f2fbfa', rimPower: 1.1, wrap: 0.55, tone: '#f8fdfa', bright: 1.3},
      sunset: {...SKIES.sunset, top: '#46597f', mid: '#b98a94', low: '#f3bd8f', cloud: '#e9b0a2', shade: '#6f6a8c', glare: 0.8, land: '#8e8493', landPower: 0.95, mist: '#dba593', homes: '#ffc56e', homesPower: 1.4, train: 0.9, lamps: 0.85, rain: 0, wet: 0.35, key: '#ffdcc0', keyPower: 2.2, soft: '#d8cbd8', softPower: 0.76, rim: '#ffab72', rimPower: 1.8, wrap: 0.7, tone: '#d9bcb8', bright: 0.86},
      night: {...SKIES.night, top: '#081521', mid: '#142f40', low: '#2c5562', cloud: '#2b4d5c', shade: '#102632', glare: 0, stars: 0, haze: 0.45, land: '#2b6070', landPower: 1, mist: '#2c5663', homes: '#ffb95e', homesPower: 1.7, train: 1, lamps: 1.15, rain: 1, wet: 1, key: '#ffecd6', keyPower: 2.05, soft: '#b4cbd6', softPower: 0.7, rim: '#ffb066', rimPower: 1.9, wrap: 0.7, tone: '#8fb4c6', bright: 0.56},
    },
    keyAt: [-1.7, 3.9, 2.5],
    wind: 0.6,
    look(now) {
      sky.look(now);
      setColor(far.material, now.land, now.landPower);
      setColor(homes.material, now.homes, now.homesPower);
      setColor(veils[0].material, now.mist);
      setColor(veils[1].material, now.mist, 0.92);
      veils[1].material.opacity = 0.7;
      train.material.color.set(now.land).lerp(WHITE, 0.35).multiplyScalar(now.train);
      for (const power of powers) power.value = now.lamps * 1.8;
      setColor(shades.material, '#ffffff', 0.72 + now.lamps * 0.42);
      shine.uniforms.strength.value = now.lamps * 0.8;
      setColor(glow.material, '#ffffff', now.lamps * 0.3);
      setColor(wet.material, '#ffffff', now.wet * 0.3);
      rain.visible = drips.visible = now.rain > 0.02;
      rain.uniforms.opacity.value = now.rain;
      drips.uniforms.opacity.value = now.rain;
    },
    step(t) {
      sky.step(t);
      for (const thing of [shine, rain, drips, steam]) thing.step(t);
      train.position.x = (t * 4.2 + 30) % 230 - 75;
    },
    dispose: () => sky.dispose(),
  };
}

const WHITE = new THREE.Color('#fff4dc');
