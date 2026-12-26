// Hana: a greenhouse full of flowers.
import * as THREE from 'three';
import {Build, SKIES, Sky, drawn, drifting, setColor, shining, twinkles} from '../scenery.js';
import {hash, noise} from '../maths.js';
import {blade, blossom, flowers, lambert, leafy, petal, trailing, tree, tuft} from './things.js';

const POTS = ['#d98a66', '#f3e7d8', '#e7a98c', '#9fc4bd', '#f6cf9c', '#c9d6ec'];
const BLOOMS = [['#ffffff', '#fff2c9'], ['#ff9fb6', '#ffc9d6'], ['#ffd36b', '#fff0b5'], ['#c7a6f2', '#e6d5ff'], ['#ff8d72', '#ffc0a4'], ['#8fb8f5', '#d3e4ff']];

/** A butterfly that wanders around a point. */
function butterfly(color, [x, y, z], own) {
  const wing = new THREE.PlaneGeometry(0.036, 0.05).translate(0.018, 0, 0), material = new THREE.MeshBasicMaterial({side: THREE.DoubleSide, transparent: true, map: drawn(64, 64, (g, w) => {
    g.fillStyle = '#fff';
    for (const [cy, r] of [[w * 0.3, w * 0.28], [w * 0.7, w * 0.22]]) { g.beginPath(); g.ellipse(r * 1.05, cy, r, r * 0.95, 0, 0, 7); g.fill(); }
  })});
  material.color.set(color);
  const both = new THREE.Group(), left = new THREE.Mesh(wing, material), right = new THREE.Mesh(wing, material);
  right.scale.x = -1;
  both.add(left, right);
  both.step = t => {
    const flap = Math.sin(t * 17 + own * 9) * 0.95;
    left.rotation.y = -flap;
    right.rotation.y = flap;
    both.position.set(x + noise(t * 0.23 + own * 31) * 0.55, y + noise(t * 0.31 + own * 17) * 0.4 + Math.abs(Math.sin(t * 8.5 + own)) * 0.012, z + noise(t * 0.19 + own * 7) * 0.4);
    both.rotation.set(-0.7, noise(t * 0.4 + own * 3) * 2.2, noise(t * 0.7 + own) * 0.4);
  };
  both.material = material;
  return both;
}

export function greenhouse({scene, renderer}) {
  const sky = new Sky(renderer, {cover: 0.6, scale: 2.5, seed: 5.3, sun: [0.42, 0.34, -1], soft: 0.26});
  scene.add(sky.mesh);
  const back = -2.45, side = 2.3, low = 0.52, eaves = 2.08, ridge = 3.15;

  // the garden outside
  const garden = new Build();
  garden.sheet(70, 60, '#9ccb7e', [0, -0.04, -30], [-Math.PI / 2, 0, 0]).sheet(0.9, 14, '#ecdcc0', [0, -0.03, -9.4], [-Math.PI / 2, 0, 0]);
  for (let i = 0; i < 10; i++) garden.ball(1, new THREE.Color('#8cc0a0').lerp(new THREE.Color('#bfdde6'), (i % 3) * 0.33), [(hash(i * 3 + 2) - 0.5) * 46, -1.4, -24 - (i % 3) * 7], [7 + hash(i) * 5, 3.4 + (i % 3) * 1.3 + hash(i * 5), 2], 22);
  for (let i = 0; i < 26; i++) leafy(garden, (i / 25 - 0.5) * 30 + hash(i) * 0.8, -0.2, -13.5 - hash(i * 7) * 3.5, 1 + hash(i * 3) * 0.7, ['#6bab74', '#5a9c78', '#84ba6c'][i % 3], i, 8);
  for (const [x, z, crown, color, seed] of [[-1.75, -6.2, 0.95, '#ffcbd8', 3], [2.0, -7.6, 1.1, '#ffe6ea', 11], [-4.6, -8.4, 1.25, '#ffc2d2', 19], [4.8, -6.8, 1.1, '#ffd2de', 27], [-0.9, -11.5, 1.2, '#ffdde5', 35]]) tree(garden, x, 0, z, {height: 1.9 + crown * 0.6, crown, color, seed});
  for (let i = 0; i < 34; i++) {
    const where = i % 2 ? 1 : -1, z = -3.4 - (i >> 1) * 0.55, x = where * (0.62 + hash(i * 3) * 0.5);
    leafy(garden, x, -0.12, z, 0.2 + hash(i) * 0.1, '#6fae72', i, 5);
    blossom(garden, x - where * 0.05, 0.16 + hash(i * 5) * 0.12, z + 0.15, 0.055, BLOOMS[i % 6][0], {petals: 5, seed: i});
  }
  const outside = garden.mesh(lambert({userData: {own: true}}), {receive: false});
  scene.add(outside);

  // the glass, with light running across it
  const streaks = drawn(256, 256, (g, w) => {
    g.translate(w / 2, w / 2);
    g.rotate(-0.55);
    for (let i = 0; i < 7; i++) {
      g.fillStyle = `rgba(255,255,255,${0.12 + hash(i) * 0.3})`;
      g.fillRect(-w, (hash(i * 3) - 0.5) * w * 1.7, w * 2, 5 + hash(i * 7) * 34);
    }
  });
  const glass = new THREE.MeshBasicMaterial({map: streaks, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide});
  const pane = (w, h, at, turned = [0, 0, 0]) => {
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glass);
    sheet.position.set(...at);
    sheet.rotation.set(...turned);
    scene.add(sheet);
  };
  pane(1.75, 1.6, [-1.42, 1.3, back]);
  pane(1.75, 1.6, [1.42, 1.3, back]);
  pane(6, 1.6, [-side, 1.3, 0.4], [0, Math.PI / 2, 0]);
  pane(6, 1.6, [side, 1.3, 0.4], [0, -Math.PI / 2, 0]);

  // its white frame, with a round door open to the garden
  const frame = new Build(), iron = '#fdfaf2';
  const bar = (from, to, thick = 0.03) => {
    const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to), turned = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()));
    frame.add(new THREE.BoxGeometry(thick, a.distanceTo(b), thick), iron, a.clone().add(b).multiplyScalar(0.5).toArray(), [turned.x, turned.y, turned.z]);
  };
  const roof = x => ridge - (ridge - eaves) * Math.abs(x) / side, door = 0.5, spring = 1.62;
  for (let x = -side; x <= side + 0.01; x += side / 5) {
    if (Math.abs(x) > door + 0.05) bar([x, low, back], [x, roof(x), back]);
    else bar([x, spring + door, back], [x, roof(x), back]);
  }
  for (const y of [low, 1.3, eaves]) for (const where of [-1, 1]) bar([where * (door + (y > spring ? 0.35 : 0)), y, back], [where * side, y, back], y === eaves ? 0.05 : 0.026);
  for (const where of [-1, 1]) {
    bar([where * door, 0, back], [where * door, spring, back], 0.05);
    for (let z = back; z < 3.2; z += 0.82) { bar([where * side, low, z], [where * side, eaves, z]); bar([where * side, eaves, z], [0, ridge, z]); }
    for (const y of [low, 1.3, eaves]) bar([where * side, y, back], [where * side, y, 3.2], y === eaves ? 0.05 : 0.026);
    bar([where * side / 2, roof(side / 2), back], [where * side / 2, roof(side / 2), 3.2]);
  }
  bar([0, ridge, back], [0, ridge, 3.2], 0.05);
  frame.ring(door, 0.028, iron, [0, spring, back], [0, 0, 0], Math.PI);
  for (let i = 1; i < 6; i++) { const a = i / 6 * Math.PI; bar([Math.cos(a) * door, spring + Math.sin(a) * door, back], [Math.cos(a) * door * 1.34, spring + Math.sin(a) * door * 1.34, back], 0.02); }
  frame.ring(door * 1.34, 0.02, iron, [0, spring, back], [0, 0, 0], Math.PI);
  scene.add(frame.mesh(lambert()));

  // brick below the glass and warm tiles on the floor
  const brick = new Build();
  for (const where of [-1, 1]) brick.box(side - door, low, 0.12, '#f0cdb9', [where * (side + door) / 2, low / 2, back]).box(0.12, low, 6, '#f0cdb9', [where * side, low / 2, 0.4]);
  scene.add(brick.mesh(lambert({map: drawn(256, 256, (g, w) => {
    g.fillStyle = '#fff3ea';
    g.fillRect(0, 0, w, w);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { g.fillStyle = `hsl(18,${20 + hash(x + y * 3) * 22}%,${84 + hash(x * 5 + y) * 11}%)`; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); }
  }, {repeat: [3, 1]})})));
  const floor = new Build();
  floor.sheet(side * 2, 8, '#ead2b8', [0, 0, 0.8], [-Math.PI / 2, 0, 0]);
  scene.add(floor.mesh(lambert({map: drawn(512, 512, (g, w) => {
    g.fillStyle = '#d9c6b2';
    g.fillRect(0, 0, w, w);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = `hsl(${24 + hash(x * 3 + y) * 10},${26 + hash(x + y * 7) * 18}%,${84 + hash(x * 11 + y * 5) * 12}%)`; g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); }
  }, {repeat: [2.4, 4]})})));

  // wooden steps full of pots, left and right of the door
  const things = new Build(), wood = '#d7a878';
  for (const where of [-1, 1]) for (let step = 0; step < 3; step++) {
    const y = 0.3 + step * 0.34, z = -1.5 - step * 0.33;
    things.box(1.62, 0.035, 0.3, wood, [where * 1.4, y, z]).box(0.045, y, 0.045, wood, [where * 0.64, y / 2, z]).box(0.045, y, 0.045, wood, [where * 2.14, y / 2, z]);
    for (let i = 0; i < 6; i++) {
      const own = i + step * 7 + (where > 0 ? 40 : 0), x = where * (0.7 + i * 0.265 + hash(own) * 0.04), kind = own % 5;
      if (kind === 3) { things.tube(0.072, 0.054, 0.12, POTS[own % 6], [x, y + 0.075, z], [0, 0, 0], 14); tuft(things, x, y + 0.13, z, {leaves: 11, length: 0.24, width: 0.022, color: ['#6fb07a', '#8cc07a', '#5a9f86'][own % 3], seed: own}); }
      else flowers(things, x, y + 0.018, z, {pot: POTS[(own * 5) % 6], colors: BLOOMS[(own * 7) % 6], size: 0.95 + hash(own * 3) * 0.3, seed: own, leaf: ['#5fa36b', '#77b36a', '#4f9778'][own % 3], tall: 0.13 + hash(own * 9) * 0.08});
    }
  }
  // tall leaves in the corners
  for (const [x, z, length, own] of [[-0.78, -2.1, 0.95, 2], [0.84, -2.12, 0.9, 9], [-1.95, -1.05, 1.15, 5], [1.98, -0.9, 1.1, 14]]) {
    things.tube(0.16, 0.12, 0.28, '#f3e7d8', [x, 0.14, z]);
    for (let i = 0; i < 9; i++) blade(things, [x, 0.28, z], {around: i * 2.4 + own, up: 1.42 - hash(i + own) * 0.35, length: length * (0.75 + hash(i * 3 + own) * 0.5), width: 0.1, droop: 1.25, parts: 8, color: new THREE.Color('#4f9d6c').offsetHSL(0, 0, (hash(i * 7 + own) - 0.5) * 0.12)});
  }
  // baskets hanging from the roof, and a climber around the door
  for (const [x, z, flower, own] of [[-0.6, -1.5, '#ffb3c6', 3], [0.62, -1.72, '#fff4d6', 8], [-1.5, -1.9, '#c9b1f5', 13], [1.55, -1.45, '#ffb3c6', 21]]) {
    const y = 1.93 + hash(own) * 0.1;
    things.ball(0.115, '#b98a62', [x, y, z], [1, 0.62, 1], 14).tube(0.004, 0.004, roof(x) - y, '#f6efe0', [x, (roof(x) + y) / 2, z], [0, 0, 0], 5);
    trailing(things, x, y + 0.05, z, {strands: 9, long: 0.52, flower, seed: own});
    for (let i = 0; i < 8; i++) blossom(things, x + Math.cos(i * 2.4) * 0.09, y + 0.08 + hash(i + own) * 0.05, z + Math.sin(i * 2.4) * 0.09, 0.03, flower, {seed: i, towards: [Math.cos(i * 2.4) * 0.5, 0.5, 1]});
  }
  for (let i = 0; i < 64; i++) {
    const a = (i / 63) * Math.PI * 1.36 - 0.18 * Math.PI, wave = Math.sin(i * 1.3) * 0.035, reach = door * 1.17 + wave, x = Math.cos(a) * reach, y = a < 0 || a > Math.PI ? spring - Math.abs(Math.sin(a)) * 1.6 : spring + Math.sin(a) * reach;
    things.ball(0.045, new THREE.Color('#6cab74').offsetHSL(0, 0, (hash(i) - 0.5) * 0.15), [x, y, back + 0.06], [1, 0.75, 0.5], 7);
    if (i % 3 === 0) blossom(things, x + hash(i) * 0.03, y + 0.02, back + 0.1, 0.034, i % 2 ? '#ffd9e2' : '#ffffff', {seed: i});
  }
  // a potting bench and a watering can
  things.box(0.95, 0.04, 0.5, '#c99462', [-1.62, 0.78, -0.35]).box(0.05, 0.76, 0.05, '#b98152', [-1.2, 0.38, -0.15]).box(0.05, 0.76, 0.05, '#b98152', [-1.2, 0.38, -0.55]);
  things.tube(0.085, 0.095, 0.17, '#8fc3bb', [-1.4, 0.885, -0.3]).tube(0.012, 0.02, 0.24, '#8fc3bb', [-1.26, 0.93, -0.3], [0, 0, -0.9]).ring(0.07, 0.009, '#8fc3bb', [-1.5, 0.92, -0.3], [0, 0, 0], Math.PI * 1.9);
  flowers(things, -1.78, 0.8, -0.3, {pot: '#f3e7d8', colors: BLOOMS[1], size: 1.2, seed: 77});
  scene.add(things.mesh(lambert({side: THREE.DoubleSide}), {cast: false}));

  // sunbeams, lamps on a wire, petals, butterflies and fireflies
  const beams = new THREE.MeshBasicMaterial({transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, map: drawn(64, 256, (g, w, h) => {
    const across = g.createLinearGradient(0, 0, w, 0);
    for (const [at, alpha] of [[0, 0], [0.5, 1], [1, 0]]) across.addColorStop(at, `rgba(255,255,255,${alpha})`);
    g.fillStyle = across;
    g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'destination-in';
    const down = g.createLinearGradient(0, 0, 0, h);
    down.addColorStop(0, 'rgba(0,0,0,.9)');
    down.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = down;
    g.fillRect(0, 0, w, h);
  })});
  for (const [x, z, wide] of [[-0.55, -1.9, 0.5], [0.1, -2.2, 0.34], [0.95, -1.7, 0.6], [-1.5, -1.6, 0.45]]) {
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(wide, 3.2), beams);
    beam.position.set(x - 0.35, 1.5, z);
    beam.rotation.z = -0.38;
    scene.add(beam);
  }
  const lights = [], beads = new Build();
  for (let row = 0; row < 2; row++) for (let i = 0; i <= 26; i++) {
    const k = i / 26, x = (k - 0.5) * side * 2, z = -1.75 - row * 0.55, y = 2.14 + row * 0.1 - Math.sin(k * Math.PI * 4 + row * 1.2) ** 2 * 0.13;
    lights.push([x, y, z, 0.12, i % 2 ? '#ffd890' : '#fff1c8']);
    beads.ball(0.015, '#fff3d0', [x, y, z], [1, 1.3, 1], 6);
  }
  for (let i = 0; i < 8; i++) { // lanterns along the garden path
    const x = (i % 2 ? 1 : -1) * 0.62, z = -3.9 - (i >> 1) * 1.7;
    beads.tube(0.055, 0.045, 0.13, '#ffe2a8', [x, 0.42, z], [0, 0, 0], 8);
    lights.push([x, 0.42, z, 0.75, '#ffb763'], [x, 0.42, z, 0.2, '#fff0cc']);
  }
  const lamps = twinkles(lights), bulbs = beads.mesh(shining(), {receive: false});
  scene.add(lamps, bulbs);
  const falling = drifting(16, {area: [3, 2.6, 2.4], at: [0, 1.3, -1.4], size: 0.032, color: '#ffd7e2', fall: [0.05, -0.12, 0.02], sway: 0.12, map: petal(), glow: false, spin: 1.3, opacity: 0.95});
  const fireflies = drifting(26, {area: [3.4, 1.8, 2.6], at: [0, 1.1, -1.5], size: 0.045, color: '#e9ff9c', strength: 1.3, fall: [0.02, 0.015, 0], sway: 0.25});
  scene.add(falling, fireflies);
  const wings = [butterfly('#ffcf5c', [-0.5, 1.75, -1.35], 1), butterfly('#8fd0ff', [0.55, 1.5, -1.6], 2), butterfly('#ffffff', [1.2, 1.6, -1.2], 3)];
  scene.add(...wings);

  return {
    looks: {
      dawn: {...SKIES.dawn, land: '#ffe3e2', landPower: 1.12, glass: 0.24, beams: 0.16, beam: '#ffd9c2', lamps: 0.6, flies: 0.15, wings: 0.8, petals: 0.9, key: '#ffe9dc', keyPower: 2.35, soft: '#ffe6ec', softPower: 0.8, rim: '#ffd6bd', rimPower: 1.25, wrap: 0.6, tone: '#ffeae2', bright: 1.16},
      day: {...SKIES.day, land: '#ffffff', landPower: 1.28, glass: 0.2, beams: 0.2, beam: '#fff6d8', lamps: 0.3, flies: 0, wings: 1, petals: 0.95, key: '#fff8ee', keyPower: 2.6, soft: '#eef6ea', softPower: 0.86, rim: '#fbffe9', rimPower: 1.15, wrap: 0.55, tone: '#fffdf4', bright: 1.32},
      sunset: {...SKIES.sunset, land: '#ffbf9e', landPower: 1.05, glass: 0.24, beams: 0.26, beam: '#ffb56e', lamps: 1.1, flies: 0.4, wings: 0.5, petals: 0.9, key: '#ffdec2', keyPower: 2.4, soft: '#f7d3d3', softPower: 0.72, rim: '#ffa06a', rimPower: 1.75, wrap: 0.7, tone: '#ffdcc2', bright: 1.08},
      night: {...SKIES.night, mid: '#24357a', low: '#6a5aa6', cloud: '#6f78bd', land: '#5570a0', landPower: 1.05, glass: 0.12, beams: 0.05, beam: '#a9c0ff', lamps: 1.7, flies: 1.3, wings: 0, petals: 0.6, key: '#ffeacf', keyPower: 2.1, soft: '#c4cdea', softPower: 0.7, rim: '#ffd18a', rimPower: 1.5, wrap: 0.6, tone: '#c2bfca', bright: 0.76},
    },
    keyAt: [-1.7, 3.9, 2.5],
    wind: 0.3,
    look(now) {
      sky.look(now);
      setColor(outside.material, now.land, now.landPower);
      glass.opacity = now.glass;
      setColor(beams, now.beam, now.beams);
      lamps.uniforms.strength.value = now.lamps;
      setColor(bulbs.material, '#ffffff', 0.5 + now.lamps * 0.55);
      fireflies.uniforms.opacity.value = now.flies;
      falling.uniforms.opacity.value = now.petals;
      for (const {material} of wings) material.opacity = now.wings;
    },
    step(t) {
      sky.step(t);
      for (const thing of [lamps, falling, fireflies, ...wings]) thing.step(t);
    },
    dispose: () => sky.dispose(),
  };
}
