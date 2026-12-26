// Ciel: a rooftop over the city.
import * as THREE from 'three';
import {Build, SKIES, Sky, drawn, drifting, halo, setColor, shining, skyline, strokes, twinkles} from '../scenery.js';
import {hash, lerp, noise} from '../maths.js';
import {lambert, plant} from './things.js';

export function rooftop({scene, renderer}) {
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
