// Sol: a running track under a big sky.
import * as THREE from 'three';
import {Build, SKIES, Sky, drawn, drifting, setColor, shining, strokes} from '../scenery.js';
import {hash} from '../maths.js';
import {glints, lambert, leafy, washes} from './things.js';

const LANE = 1.22, INNER = -3.5 * LANE, OUTER = 4.5 * LANE; // she stands in the fourth of eight lanes

/** Bunting and flags. `loose` says how far each corner may move in the wind. */
function flutter(build, loose) {
  const uniforms = {time: {value: 0}}, material = lambert({side: THREE.DoubleSide});
  material.onBeforeCompile = shader => {
    shader.uniforms.time = uniforms.time;
    shader.vertexShader = 'attribute float loose;uniform float time;\n' + shader.vertexShader.replace('#include <begin_vertex>', `vec3 transformed=position;float wind=sin(time*2.6+position.x*2.1+position.z*.7)+.5*sin(time*4.3+position.x*3.7);
      transformed.z+=wind*loose;transformed.y+=abs(wind)*loose*.18;`);
  };
  const mesh = build.mesh(material, {receive: false});
  mesh.geometry.setAttribute('loose', new THREE.Float32BufferAttribute(loose, 1));
  mesh.step = t => { uniforms.time.value = t; };
  return mesh;
}

export function track({scene, renderer}) {
  const sky = new Sky(renderer, {cover: 0.45, scale: 1.9, seed: 3.2, sun: [-0.34, 0.3, -1], soft: 0.22, drift: 0.0016});
  scene.add(sky.mesh);

  // grass, cut in stripes
  const lawn = new Build();
  lawn.sheet(320, 320, '#7ed063', [0, -0.03, -60], [-Math.PI / 2, 0, 0]);
  const grass = lawn.mesh(lambert({map: drawn(128, 256, (g, w, h) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#e2f2cf';
    g.fillRect(0, 0, w, h / 2);
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(60,120,50,${0.04 + hash(i) * 0.07})`; g.fillRect(hash(i * 3) * w, hash(i * 7) * h, 2, 4 + hash(i * 5) * 8); }
  }, {repeat: [40, 32]})}));
  scene.add(grass);

  // the track: a straight that bends to the left far behind her
  const course = new Build(), red = '#dd7a63', white = '#fff8ee', length = 78, middle = -length / 2 + 14, bend = [INNER - 24, -length + 14];
  course.sheet(OUTER - INNER + 0.5, length, red, [(INNER + OUTER) / 2, 0, middle], [-Math.PI / 2, 0, 0]).add(new THREE.RingGeometry(23.75, 24 + OUTER - INNER + 0.25, 60, 1, 0, Math.PI), red, [bend[0], 0.001, bend[1]], [-Math.PI / 2, 0, 0]);
  for (let i = 0; i <= 8; i++) course.sheet(0.055, length, white, [INNER + i * LANE, 0.006, middle], [-Math.PI / 2, 0, 0]).add(new THREE.RingGeometry(23.97 + i * LANE, 24.03 + i * LANE, 60, 1, 0, Math.PI), white, [bend[0], 0.007, bend[1]], [-Math.PI / 2, 0, 0]);
  course.sheet(OUTER - INNER, 0.07, white, [(INNER + OUTER) / 2, 0.007, -0.62], [-Math.PI / 2, 0, 0]);
  course.box(0.06, 0.05, length, white, [INNER - 0.06, 0.02, middle]);
  const floor = course.mesh(lambert({map: strokes(9, [1, 3], 7)}));
  scene.add(floor);
  const figures = new Build();
  for (let i = 0; i < 8; i++) {
    const figure = new THREE.PlaneGeometry(0.62, 0.8), {uv} = figure.attributes;
    for (let k = 0; k < uv.count; k++) uv.setX(k, (uv.getX(k) + i) / 8);
    figures.add(figure, white, [INNER + (i + 0.5) * LANE, 0.01, -1.3], [-Math.PI / 2, 0, 0]);
  }
  const numbers = figures.mesh(lambert({transparent: true, depthWrite: false, map: drawn(768, 128, (g, w, h) => {
    g.fillStyle = '#fff';
    g.font = '800 118px ui-rounded, "SF Pro Rounded", system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (let i = 0; i < 8; i++) g.fillText(i + 1, i * 96 + 48, h / 2 + 6);
  })}));
  scene.add(numbers);

  // hills and trees all around
  const land = new Build();
  for (let i = 0; i < 16; i++) { const a = (i / 15 - 0.5) * 4.4, far = 118 + (i % 3) * 8; land.ball(1, new THREE.Color('#79bfa0').lerp(new THREE.Color('#a9d3e2'), (i % 3) * 0.42), [Math.sin(a) * far, -4, -Math.cos(a) * far], [26 + hash(i) * 12, 11 + (i % 3) * 3.5 + hash(i * 5) * 4, 8], 20); }
  for (let i = 0; i < 38; i++) { const a = (i / 37 - 0.5) * 4.3, far = 74 + hash(i * 3) * 14, size = 2.5 + hash(i * 7) * 1.9; leafy(land, Math.sin(a) * far, 0.4, -Math.cos(a) * far - 8, size, ['#6cc487', '#8bd172', '#5fb594'][i % 3], i + 40, 10); }
  const far = land.mesh(lambert({userData: {own: true}}), {receive: false});
  scene.add(far);

  // the stand along the straight: steps with seats, a roof and a rail
  const things = new Build(), steel = '#e8edf6', navy = '#3b5a94', near = OUTER + 1.9, from = -62, to = -5, long = to - from, centre = (from + to) / 2, seats = new Build();
  for (let row = 0; row < 7; row++) {
    things.box(0.86, 0.5 + row * 0.46, long, '#dfe4ee', [near + 0.43 + row * 0.84, (0.5 + row * 0.46) / 2, centre]);
    const bench = new THREE.PlaneGeometry(long, 0.42), {uv} = bench.attributes;
    for (let k = 0; k < uv.count; k++) uv.setX(k, uv.getX(k) * long / 6.4 + row * 0.25);
    seats.add(bench, '#ffffff', [near + 0.46 + row * 0.84, 0.72 + row * 0.46, centre], [0, -Math.PI / 2, 0]);
  }
  things.box(6.6, 0.16, long + 1, '#ffffff', [near + 3.2, 6.1, centre], [0, 0, 0.1]).box(0.22, 0.5, long + 1, '#ffb52e', [near - 0.1, 5.78, centre]).box(0.1, 5.8, long, '#cfd8ea', [near + 6.3, 2.9, centre]).box(0.05, 0.06, long, steel, [near - 0.1, 1.05, centre]).box(0.04, 0.62, long, navy, [near - 0.08, 0.5, centre]);
  for (let i = 0; i <= 9; i++) { const z = from + i * long / 9; things.tube(0.09, 0.09, 6, steel, [near + 0.1, 3, z], [0, 0, 0], 8).box(0.06, 1.05, 0.06, steel, [near - 0.1, 0.52, z]); }
  for (let i = 0; i < 26; i++) things.add(new THREE.CircleGeometry(0.16, i % 2 ? 24 : 3), i % 2 ? '#ffd23f' : '#ffffff', [near - 0.102, 0.5, from + 1 + i * 2.2], [0, -Math.PI / 2, 0]);
  const chairs = seats.mesh(new THREE.MeshLambertMaterial({map: drawn(512, 32, (g, w, h) => {
    g.fillStyle = '#7e8bab';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { g.fillStyle = ['#2fb5c9', '#2fb5c9', '#ffd23f', '#2fb5c9', '#ffffff', '#2fb5c9', '#ff8a4c', '#2fb5c9'][i % 8]; g.beginPath(); g.roundRect(i * 32 + 3, 2, 26, 34, 8); g.fill(); }
  }, {repeat: [1, 1]})}));
  scene.add(chairs);

  // hurdles in the lanes beside hers
  const hurdle = (x, z, tone) => {
    things.box(1.06, 0.075, 0.03, white, [x, 0.99, z]);
    for (const k of [-0.4, 0, 0.4]) things.box(0.2, 0.077, 0.032, tone, [x + k, 0.99, z]);
    for (const k of [-0.5, 0.5]) things.box(0.035, 0.98, 0.035, navy, [x + k, 0.48, z]).box(0.04, 0.035, 0.62, navy, [x + k, 0.02, z + 0.26]);
  };
  for (let i = 0; i < 5; i++) for (const lane of [-1, 1, 2]) hurdle(lane * LANE, -9.5 - i * 8.5, i % 2 ? '#2fb5c9' : '#ff7d4a');
  // the field: a goal, a mat to jump on, cones, and a bench with a bag, bottles and a towel
  for (const [w, h, d, y, z] of [[0.12, 2.44, 0.12, 1.22, -33], [0.12, 2.44, 0.12, 1.22, -25.7], [0.12, 0.12, 7.4, 2.44, -29.35]]) things.box(w, h, d, '#ffffff', [-16, y, z]);
  things.soft(4.6, 0.75, 3, 0.16, '#3f8be0', [-10.5, 0.38, -14.5], [0, 0.2, 0]).soft(4.62, 0.2, 3.02, 0.09, '#ffd23f', [-10.5, 0.68, -14.5], [0, 0.2, 0]);
  for (const x of [-8.5, -12.6]) things.tube(0.045, 0.045, 2.2, steel, [x, 1.1, -12.4], [0, 0, 0], 8);
  things.tube(0.022, 0.022, 4.1, '#ff7d4a', [-10.55, 1.7, -12.4], [0, 0, Math.PI / 2], 8);
  for (let i = 0; i < 6; i++) things.add(new THREE.ConeGeometry(0.13, 0.36, 14), '#ff8a3c', [INNER - 1 - (i % 2) * 0.5, 0.18, -4 - i * 2.4]).tube(0.085, 0.1, 0.06, '#ffffff', [INNER - 1 - (i % 2) * 0.5, 0.19, -4 - i * 2.4], [0, 0, 0], 14).box(0.32, 0.03, 0.32, '#ff8a3c', [INNER - 1 - (i % 2) * 0.5, 0.0, -4 - i * 2.4]);
  things.box(0.46, 0.05, 2.1, '#ffffff', [INNER - 1.2, 0.46, -1.4]).box(0.4, 0.45, 0.05, navy, [INNER - 1.2, 0.22, -0.6]).box(0.4, 0.45, 0.05, navy, [INNER - 1.2, 0.22, -2.2]);
  things.soft(0.32, 0.32, 0.62, 0.1, '#ff7d4a', [INNER - 1.2, 0.65, -1.85]).ring(0.13, 0.018, navy, [INNER - 1.2, 0.84, -1.85], [0, Math.PI / 2, 0]).soft(0.34, 0.09, 0.4, 0.035, '#ffd23f', [INNER - 1.2, 0.53, -1.2]);
  for (const [z, tone] of [[-0.86, '#2fb5c9'], [-0.72, '#ffffff']]) things.tube(0.036, 0.036, 0.2, tone, [INNER - 1.2, 0.58, z], [0, 0, 0], 12).tube(0.016, 0.024, 0.05, navy, [INNER - 1.2, 0.7, z], [0, 0, 0], 10);
  // floodlights
  const masts = [[-6.5, -61, 13.4], [7.4, -72, 16.4], [-34, -46, 13], [-32, -6, 12.5], [22, -30, 13]], heads = new Build(), lights = [];
  for (const [x, z, tall] of masts) {
    const facing = Math.atan2(-x, -z + 4);
    things.tube(0.13, 0.24, tall, steel, [x, tall / 2, z], [0, 0, 0], 8).box(2.9, 1.9, 0.18, '#aeb9cf', [x, tall + 0.6, z], [0.16, facing, 0]);
    for (let i = 0; i < 12; i++) { const u = (i % 4 - 1.5) * 0.68, v = ((i >> 2) - 1) * 0.58; heads.add(new THREE.CircleGeometry(0.25, 14), '#ffffff', [x + Math.cos(facing) * u + Math.sin(facing) * 0.13, tall + 0.6 + v, z - Math.sin(facing) * u + Math.cos(facing) * 0.13], [0, facing, 0]); }
    lights.push([x, tall + 0.6, z + 0.4, 15, '#dcecff'], [x, tall + 0.6, z + 0.5, 6, '#ffffff']);
  }
  // poles that carry the bunting
  for (const x of [-1.95, 1.95]) things.tube(0.024, 0.03, 2.72, white, [x, 1.36, -3], [0, 0, 0], 10).ball(0.045, '#ffd23f', [x, 2.74, -3], [1, 1, 1], 12).tube(0.16, 0.2, 0.1, navy, [x, 0.05, -3], [0, 0, 0], 18);
  const solid = things.mesh(lambert({side: THREE.DoubleSide}));
  scene.add(solid);
  const bulbs = heads.mesh(shining(), {receive: false}), shine = glints(lights);
  const haze = washes(masts.slice(0, 2).map(([x, z, tall]) => [x * 0.8, tall * 0.66, z + 2, 30, 26, '#a9ccff']));
  scene.add(haze, bulbs, shine);

  // bunting above her and flags on the roof of the stand
  const cloth = new Build(), loose = [], tones = ['#ffd23f', '#2fb5c9', '#ffffff', '#ff7d4a'];
  for (let i = 0; i < 21; i++) {
    const k = (i + 0.5) / 21, x = (k - 0.5) * 3.9, y = 2.7 - Math.sin(k * Math.PI) * 0.27, flag = new THREE.BufferGeometry();
    flag.setAttribute('position', new THREE.Float32BufferAttribute([-0.07, 0, 0, 0.07, 0, 0, 0, -0.17, 0], 3));
    flag.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
    flag.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 2));
    flag.setIndex([0, 2, 1]);
    cloth.add(flag, tones[i % 4], [x, y, -3], [0, 0, (k - 0.5) * 0.5]);
    loose.push(0, 0, 0.035);
  }
  for (let i = 0; i < 6; i++) {
    const banner = new THREE.PlaneGeometry(2.4, 1.3, 8, 1), {position} = banner.attributes;
    for (let k = 0; k < position.count; k++) loose.push((position.getX(k) / 2.4 + 0.5) * 0.28);
    cloth.add(banner, tones[i % 4], [near + 1.35, 7.9, from + 2 + i * 10.6]);
  }
  const flags = flutter(cloth, loose), poles = new Build();
  for (let i = 0; i < 6; i++) poles.tube(0.05, 0.05, 3, steel, [near + 0.12, 7.2, from + 2 + i * 10.6], [0, 0, 0], 6);
  scene.add(flags, poles.mesh(lambert(), {receive: false}));
  const seeds = drifting(22, {area: [3.4, 2.4, 2.6], at: [0, 1.4, -1.3], size: 0.022, color: '#fffbe6', strength: 0.9, fall: [0.16, 0.03, 0], sway: 0.18});
  scene.add(seeds);

  return {
    looks: {
      dawn: {...SKIES.dawn, top: '#6fa3e4', mid: '#ffc9b0', low: '#fff0c4', shade: '#d3a9c4', land: '#ffdcd0', landPower: 1.05, floods: 0.35, haze2: 0.03, seeds: 0.5, key: '#ffe8d4', keyPower: 2.4, soft: '#ffe9dc', softPower: 0.82, rim: '#ffd09a', rimPower: 1.5, wrap: 0.6, tone: '#ffe8da', bright: 1.16},
      day: {...SKIES.day, top: '#1c78ee', mid: '#66bffb', low: '#dcf3ff', cloud: '#ffffff', shade: '#9dc4ee', glare: 0.55, land: '#ffffff', landPower: 1.3, floods: 0, haze2: 0, seeds: 0.35, key: '#fffaf0', keyPower: 2.7, soft: '#e6f4fb', softPower: 0.88, rim: '#fffbe6', rimPower: 1.25, wrap: 0.55, tone: '#fffdf6', bright: 1.36},
      sunset: {...SKIES.sunset, top: '#4f66b8', mid: '#ff9d62', low: '#ffe08a', cloud: '#ffe0a8', shade: '#c9708a', land: '#dfb09a', landPower: 1.05, floods: 0.55, haze2: 0.06, seeds: 1, key: '#ffdca8', keyPower: 2.45, soft: '#fbd3bf', softPower: 0.76, rim: '#ffa23c', rimPower: 2.1, wrap: 0.72, tone: '#ffdfc4', bright: 1.1},
      night: {...SKIES.night, top: '#030d2a', mid: '#0b2a5e', low: '#2f74ac', cloud: '#2f5c98', shade: '#0b2350', land: '#2f6a92', landPower: 0.95, floods: 1.1, haze2: 0.17, seeds: 0.6, key: '#f3f7ff', keyPower: 2.3, soft: '#b9d0f2', softPower: 0.7, rim: '#d3e8ff', rimPower: 2.2, wrap: 0.65, tone: '#c6d8f4', bright: 1},
    },
    keyAt: [1.7, 3.9, 2.5],
    wind: 1.15,
    look(now) {
      sky.look(now);
      setColor(far.material, now.land, now.landPower);
      setColor(haze.material, '#ffffff', now.haze2);
      setColor(bulbs.material, '#ffffff', 0.8 + now.floods * 1.6);
      shine.uniforms.strength.value = now.floods * 0.62;
      seeds.uniforms.opacity.value = now.seeds;
    },
    step(t) {
      sky.step(t);
      for (const thing of [flags, seeds, shine]) thing.step(t);
    },
    dispose: () => sky.dispose(),
  };
}
