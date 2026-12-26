// Mika: a gaming den where it is always a little too late.
import * as THREE from 'three';
import {Build, SKIES, Sky, curtain, drawn, drifting, setColor, shining, strokes} from '../scenery.js';
import {hash} from '../maths.js';
import {books, glints, lambert, lamplight, plant, rising, surface, washes} from './things.js';

const TEAL = '#35dcd6', VIOLET = '#9a5cff', PINK = '#ff6fc8';

/** Six-sided lamps on the wall. Their colours wander slowly from one to the next. */
function panels(spots) {
  const build = new Build(), own = [];
  for (const [x, y, z, size] of spots) {
    const cell = new THREE.CircleGeometry(size, 6, Math.PI / 6);
    for (let i = 0; i < cell.attributes.position.count; i++) own.push(x * 1.7 + y * 2.3, i ? 1 : 0);
    build.add(cell, '#fff', [x, y, z]);
  }
  const uniforms = {time: {value: 0}, power: {value: 1}};
  const mesh = build.mesh(new THREE.ShaderMaterial({
    uniforms,
    vertexShader: 'attribute vec2 own;varying vec2 o;void main(){o=own;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float time,power;varying vec2 o;
      void main(){float k=.5+.5*sin(time*.35+o.x*3.),j=.5+.5*sin(time*.23+o.x*5.+2.);vec3 c=mix(mix(vec3(.08,.7,.72),vec3(.32,.14,1.),k),vec3(1.,.2,.6),j*j*.75);
      gl_FragColor=vec4(mix(c,vec3(1.),.3*(1.-o.y))*(1.15-.35*o.y)*power,1.);
      #include <colorspace_fragment>
      }`,
  }), {receive: false});
  mesh.geometry.setAttribute('own', new THREE.Float32BufferAttribute(own, 2));
  mesh.step = t => { uniforms.time.value = t; };
  mesh.uniforms = uniforms;
  return mesh;
}

/** The game on the big screen: hills that scroll by, painted in large pixels. */
const game = () => drawn(256, 128, (g, w, h) => {
  const dot = (x, y, wide, tall, color) => { g.fillStyle = color; g.fillRect(x * 4, y * 4, wide * 4, tall * 4); };
  ['#3a2f8f', '#4a3ca6', '#6a4dbd', '#9560c9', '#d077c4', '#ff9db4', '#ffc7a6'].forEach((tone, i) => dot(0, i * 3, 64, 3, tone));
  for (let i = 0; i < 16; i++) dot(Math.floor(hash(i) * 64), Math.floor(hash(i * 3) * 9), 1, 1, '#fff3d6');
  for (let r = 0; r < 5; r++) dot(44 - 5 + r, 12 - r, 10 - r * 2, 1, '#fff0c0');
  dot(39, 13, 10, 3, '#fff0c0');
  for (let x = 0; x < 64; x++) {
    const far = 6 + Math.round(3 * Math.sin(x / 64 * Math.PI * 4) + 2 * Math.sin(x / 64 * Math.PI * 10)), near = 5 + Math.round(2 * Math.sin(x / 64 * Math.PI * 6 + 2));
    dot(x, 27 - far, 1, far + 5, '#5a4bb0');
    dot(x, 29 - near, 1, near + 3, '#2f8f9c');
    dot(x, 28, 1, 1, x % 3 ? '#7be08f' : '#5cc97e');
    dot(x, 29, 1, 3, (x >> 1) % 2 ? '#8a5a78' : '#7a4d70');
  }
  for (const x of [10, 13, 16, 52, 55]) { dot(x, 19, 2, 2, '#ffd75e'); dot(x, 19, 1, 1, '#fff6c8'); }
  dot(27, 23, 4, 5, '#ffffff'); dot(28, 22, 2, 1, '#ffffff'); dot(28, 24, 1, 2, '#3a2f8f'); dot(30, 24, 1, 2, '#3a2f8f'); // a small ghost
}, {repeat: [0.5, 1]});

/** Posters and the second screen share one picture: a planet, a slime, a sword and a chat. */
const prints = () => drawn(512, 256, (g, w, h) => {
  const page = (x, top, bottom) => {
    const shade = g.createLinearGradient(0, 0, 0, h);
    shade.addColorStop(0, top);
    shade.addColorStop(1, bottom);
    g.fillStyle = shade;
    g.fillRect(x, 0, 128, h);
  };
  const round = (x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  page(0, '#2a2468', '#e0719f');
  for (let i = 0; i < 26; i++) round(hash(i) * 128, hash(i * 3) * 150, 1 + hash(i * 7) * 1.6, '#fff6d8');
  round(64, 104, 38, '#ffb86b'); round(54, 94, 26, '#ffd596');
  g.strokeStyle = '#fff0d0'; g.lineWidth = 7; g.beginPath(); g.ellipse(64, 106, 60, 14, -0.35, 0.35, Math.PI - 0.1); g.stroke();
  g.fillStyle = '#3b2a6b'; g.beginPath(); g.moveTo(0, 206); g.quadraticCurveTo(40, 172, 78, 200); g.quadraticCurveTo(104, 214, 128, 190); g.lineTo(128, 256); g.lineTo(0, 256); g.fill();
  page(128, '#ffe08a', '#ff9f8a');
  g.fillStyle = '#58cfa9'; g.beginPath(); g.moveTo(140, 200); g.bezierCurveTo(138, 110, 170, 84, 192, 62); g.bezierCurveTo(214, 84, 246, 110, 244, 200); g.closePath(); g.fill();
  round(172, 150, 9, '#24434a'); round(212, 150, 9, '#24434a'); round(175, 147, 3, '#fff'); round(215, 147, 3, '#fff');
  g.strokeStyle = '#24434a'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.arc(192, 158, 11, 0.4, 2.7); g.stroke();
  page(256, '#7fd6e8', '#5a62c9');
  g.save(); g.translate(320, 128); g.rotate(0.7);
  g.fillStyle = '#f7fbff'; g.beginPath(); g.moveTo(0, -104); g.lineTo(13, -84); g.lineTo(13, 34); g.lineTo(-13, 34); g.lineTo(-13, -84); g.fill();
  g.fillStyle = '#ffd166'; g.fillRect(-36, 34, 72, 13); g.fillStyle = '#a34d6b'; g.fillRect(-7, 47, 14, 38); g.restore();
  g.fillStyle = '#171434'; g.fillRect(384, 0, 128, h);
  for (let i = 0; i < 13; i++) { round(400, 18 + i * 19, 6, ['#ff7fc4', '#5fe0d8', '#ffd166', '#a98bff'][Math.floor(hash(i * 5) * 4)]); g.fillStyle = `rgba(220,214,255,${0.45 + hash(i) * 0.4})`; g.fillRect(414, 14 + i * 19, 24 + hash(i * 3) * 62, 7); }
});

export function den({scene, renderer}) {
  const sky = new Sky(renderer, {cover: 0.5, scale: 2.3, seed: 12.7, sun: [-0.3, 0.24, -1]});
  scene.add(sky.mesh);
  const back = -1.95, side = 2.5, high = 2.7, left = -1.3, right = -0.22, low = 0.95, top = 1.9;

  // roofs and wires outside
  const outside = new Build(), panes = new Build();
  for (let i = 0; i < 22; i++) {
    const row = i % 2, x = (i >> 1) * 1.55 - 9.4 + row * 0.7 + hash(i) * 0.25, z = -7.2 - row * 3, w = 1.05 + hash(i * 3) * 0.3, y = 0.62 + row * 0.55 + hash(i * 5) * 0.3;
    outside.box(w, 3, 1, ['#fbeae6', '#e3e6f7', '#f8eedb'][i % 3], [x, y - 1.5, z]).add(new THREE.ConeGeometry(w * 0.84, 0.55, 4), ['#7486c9', '#a07bc0', '#5f9dbd'][i % 3], [x, y + 0.27, z], [0, Math.PI / 4, 0], [1, 1, 0.9]);
    for (const at of [-0.22, 0.22]) panes.box(w * 0.22, 0.3, 0.02, hash(i * 3 + at) < 0.8 ? '#ffffff' : '#6a6a6a', [x + w * at, y - 0.36, z + 0.51]);
  }
  for (const [y, from] of [[2.75, 0], [2.56, 0.3]]) for (let i = 0; i < 12; i++) { const k = (i + 0.5) / 12; outside.tube(0.01, 0.01, 0.9, '#7d74a0', [-6.2 + i * 0.84 + from, y - 0.32 + (2 * k - 1) ** 2 * 0.4, -6.2], [0, 0, Math.PI / 2 + (k - 0.5) * 0.36], 5); }
  const far = outside.mesh(lambert({userData: {own: true}}), {receive: false}), homes = panes.mesh(shining(), {receive: false});
  scene.add(far, homes);

  // walls around the window, and the floor
  const walls = new Build(), wall = '#cfc6ee';
  const flat = (w, h, x, y) => surface(walls, w, h, wall, [x, y, back]);
  flat(left + side, high, (left - side) / 2, high / 2);
  flat(side - right, high, (side + right) / 2, high / 2);
  flat(right - left, low, (left + right) / 2, low / 2);
  flat(right - left, high - top, (left + right) / 2, (high + top) / 2);
  for (const where of [-1, 1]) surface(walls, 10, high, wall, [where * side, high / 2, back + 5], [0, -where * Math.PI / 2, 0], 4);
  surface(walls, side * 2, 10, '#ddd6f2', [0, high, back + 5], [Math.PI / 2, 0, 0], 2);
  const room = walls.mesh(lambert({map: strokes(9, [2, 2], 5)}));
  const ground = new Build();
  surface(ground, side * 2, 10, '#8f82b8', [0, 0, back + 5], [-Math.PI / 2, 0, 0]);
  const floor = ground.mesh(lambert({map: strokes(16, [4, 8], 9)}));
  scene.add(room, floor);

  const things = new Build(), dark = '#4b4378', white = '#f4efff', wood = '#b79ad0';
  things.box(right - left + 0.1, 0.05, 0.1, white, [(left + right) / 2, low, back + 0.03]).box(right - left + 0.1, 0.05, 0.08, white, [(left + right) / 2, top, back + 0.02]);
  for (const x of [left, (left + right) / 2, right]) things.box(0.045, top - low, 0.07, white, [x, (low + top) / 2, back + 0.02]);
  things.box(side * 2, 0.1, 0.03, white, [0, 0.05, back + 0.015]);
  // a shelf above the window: a slime, a robot, games and a cup won long ago
  things.box(1.36, 0.035, 0.23, wood, [-0.84, 1.99, back + 0.115]);
  things.ball(0.1, '#7fe3c0', [-0.36, 2.085, back + 0.13], [1.12, 0.92, 0.95], 20).add(new THREE.ConeGeometry(0.035, 0.08, 14), '#7fe3c0', [-0.36, 2.195, back + 0.13]).ball(0.012, '#23424a', [-0.4, 2.09, back + 0.222], [1, 1.3, 0.6], 8).ball(0.012, '#23424a', [-0.32, 2.09, back + 0.222], [1, 1.3, 0.6], 8);
  things.soft(0.14, 0.12, 0.11, 0.02, '#ffd98c', [-0.62, 2.07, back + 0.12]).soft(0.11, 0.09, 0.1, 0.02, '#ff9fc0', [-0.62, 2.175, back + 0.12]).ball(0.013, '#3b2f5c', [-0.645, 2.18, back + 0.172], [1, 1, 0.5], 8).ball(0.013, '#3b2f5c', [-0.595, 2.18, back + 0.172], [1, 1, 0.5], 8);
  books(things, -1.12, 2.01, back + 0.12, 8, ['#7f8bf0', '#ff8fb8', '#5fcfc8', '#ffd98c', '#efe9ff'], 4);
  things.tube(0.055, 0.03, 0.09, '#ffd166', [-1.3, 2.13, back + 0.12]).tube(0.045, 0.05, 0.05, '#ffd166', [-1.3, 2.04, back + 0.12]);
  // the desk with its screens, keyboard and mug
  things.box(1.72, 0.045, 0.62, wood, [1.04, 0.73, back + 0.32]).box(0.05, 0.72, 0.56, dark, [0.22, 0.36, back + 0.32]).box(0.05, 0.72, 0.56, dark, [1.86, 0.36, back + 0.32]);
  things.soft(0.74, 0.45, 0.045, 0.02, dark, [0.63, 1.13, back + 0.27]).box(0.06, 0.2, 0.05, dark, [0.63, 0.84, back + 0.23]).box(0.26, 0.016, 0.17, dark, [0.63, 0.76, back + 0.25]);
  things.soft(0.34, 0.6, 0.045, 0.02, dark, [1.27, 1.13, back + 0.32], [0, -0.35, 0]).box(0.05, 0.14, 0.05, dark, [1.27, 0.81, back + 0.28]).box(0.2, 0.016, 0.15, dark, [1.27, 0.76, back + 0.28]);
  things.box(0.46, 0.022, 0.15, '#efeaff', [0.64, 0.765, back + 0.5]).ball(0.032, '#efeaff', [0.97, 0.768, back + 0.5], [0.8, 0.5, 1.2], 12);
  things.tube(0.036, 0.032, 0.085, '#ff9fc0', [0.31, 0.795, back + 0.42]).ring(0.024, 0.007, '#ff9fc0', [0.27, 0.8, back + 0.42]);
  // the machine beside it, and a big chair
  things.soft(0.25, 0.52, 0.5, 0.02, dark, [1.66, 1.015, back + 0.3]);
  things.soft(0.5, 0.12, 0.5, 0.05, '#6a5cb0', [1.32, 0.5, -0.72], [0, 0.5, 0]).soft(0.46, 0.78, 0.12, 0.05, '#7a6bc4', [1.44, 0.95, -0.5], [0.12, 0.5, 0]).soft(0.3, 0.16, 0.08, 0.035, '#ff9fc0', [1.43, 1.2, -0.56], [0.12, 0.5, 0]).tube(0.03, 0.03, 0.36, dark, [1.32, 0.26, -0.72]);
  for (let i = 0; i < 5; i++) things.box(0.28, 0.035, 0.045, dark, [1.32 + Math.cos(i * 1.257) * 0.14, 0.07, -0.72 + Math.sin(i * 1.257) * 0.14], [0, -i * 1.257, 0]);
  // a beanbag with a cushion and a controller on it
  things.ball(0.46, '#f2a7c3', [-1.02, 0.27, -0.98], [1.08, 0.62, 1], 28).ball(0.34, '#f2a7c3', [-1.12, 0.52, -1.2], [1.05, 0.8, 0.75], 24).soft(0.32, 0.28, 0.12, 0.055, '#fff1d8', [-0.98, 0.62, -0.98], [-0.6, 0.2, 0.1]);
  things.soft(0.17, 0.045, 0.09, 0.02, '#f7f3ff', [-0.78, 0.545, -0.72], [0.35, 0.5, -0.1]).ball(0.035, '#f7f3ff', [-0.85, 0.53, -0.66], [1, 0.8, 1.2], 10).ball(0.035, '#f7f3ff', [-0.71, 0.52, -0.72], [1, 0.8, 1.2], 10);
  // a small table with a mushroom lamp, a plant and snacks
  things.tube(0.21, 0.21, 0.03, wood, [-0.42, 0.5, back + 0.33], [0, 0, 0], 28).tube(0.02, 0.03, 0.5, dark, [-0.42, 0.25, back + 0.33]).tube(0.13, 0.14, 0.025, dark, [-0.42, 0.015, back + 0.33]);
  things.tube(0.032, 0.045, 0.16, '#fff3e2', [-0.4, 0.59, back + 0.32]);
  plant(things, -1.72, 0, back + 0.4, {pot: '#efeaff', leaf: '#5aa596', size: 3.2, seed: 5, leaves: 15});
  things.box(0.5, 0.36, 0.34, wood, [-2.12, 0.18, back + 0.2]);
  books(things, -2.34, 0.36, back + 0.2, 11, ['#7f8bf0', '#ff8fb8', '#5fcfc8', '#ffd98c', '#efe9ff', '#8f7be0'], 27);
  const solid = things.mesh(lambert());
  scene.add(solid);

  // a round rug with a pixel heart
  const rug = new THREE.Mesh(new THREE.CircleGeometry(0.98, 48).rotateX(-Math.PI / 2).translate(0, 0.012, -0.12), new THREE.MeshLambertMaterial({map: drawn(256, 256, (g, w) => {
    g.fillStyle = '#d9cffa';
    g.fillRect(0, 0, w, w);
    g.lineWidth = 12; g.strokeStyle = '#a593e6'; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
    ['.xx.xx.', 'xxxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'].forEach((row, y) => [...row].forEach((cell, x) => { if (cell === 'x') { g.fillStyle = y === 1 && x === 1 ? '#fff0f7' : '#f59ac2'; g.fillRect(79 + x * 14, 90 + y * 14, 14, 14); } }));
  })}));
  rug.receiveShadow = true;
  scene.add(rug);

  // what shines: the screens, the strips of light and the mushroom
  const big = new THREE.Mesh(new THREE.PlaneGeometry(0.69, 0.4).translate(0.63, 1.13, back + 0.296), new THREE.MeshBasicMaterial({map: game()}));
  const papers = new Build(), print = (index, w, h, at, turned) => {
    const page = new THREE.PlaneGeometry(w, h), {uv} = page.attributes;
    for (let i = 0; i < uv.count; i++) uv.setX(i, (uv.getX(i) + index) / 4);
    papers.add(page, '#fff', at, turned);
  };
  print(3, 0.29, 0.55, [1.262, 1.13, back + 0.35], [0, -0.35, 0]);
  const chat = papers.mesh(new THREE.MeshBasicMaterial({map: prints()}), {receive: false});
  print(0, 0.44, 0.62, [1.72, 1.86, back + 0.012]);
  print(1, 0.3, 0.42, [1.27, 1.86, back + 0.012]);
  print(2, 0.5, 0.72, [side - 0.012, 1.55, -0.5], [0, -Math.PI / 2, 0]);
  print(1, 0.46, 0.62, [-side + 0.012, 1.6, 0.1], [0, Math.PI / 2, 0]);
  print(0, 0.56, 0.78, [-side + 0.012, 1.6, -0.85], [0, Math.PI / 2, 0]);
  const posters = papers.mesh(new THREE.MeshLambertMaterial({map: chat.material.map}));
  scene.add(big, chat, posters);
  const strips = new Build();
  strips.box(1.34, 0.012, 0.012, VIOLET, [-0.84, 1.966, back + 0.03]).box(1.66, 0.012, 0.012, TEAL, [1.04, 0.7, back + 0.03]).box(side * 2, 0.014, 0.014, VIOLET, [0, high - 0.03, back + 0.03]);
  for (const where of [-1, 1]) strips.box(0.014, 0.014, 9, where > 0 ? PINK : TEAL, [where * (side - 0.03), high - 0.03, back + 4.5]);
  for (const y of [0.88, 1.12]) strips.ring(0.085, 0.009, y > 1 ? PINK : TEAL, [1.66, y, back + 0.556]);
  for (let i = 0; i < 12; i++) strips.box(0.03, 0.006, 0.1, [TEAL, '#6f8dff', VIOLET, PINK][i >> 2 & 3], [0.44 + i * 0.0365, 0.779, back + 0.5]);
  const lines = strips.mesh(shining(), {receive: false});
  const cap = new Build();
  cap.add(new THREE.SphereGeometry(0.115, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), '#ffb98a', [-0.4, 0.655, back + 0.32], [0, 0, 0], [1, 0.82, 1]).tube(0.115, 0.1, 0.012, '#ffe0b8', [-0.4, 0.652, back + 0.32]);
  for (const [x, y, z] of [[-0.44, 0.72, 0.4], [-0.36, 0.735, 0.38], [-0.31, 0.69, 0.36], [-0.4, 0.745, 0.33]]) cap.ball(0.016, '#fff6e2', [x, y, back + z], [1, 1, 0.7], 8);
  const mushroom = cap.mesh(shining(), {receive: false});
  const cells = [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [2, 2], [3, 2]].map(([column, row]) => [0.2 + (column + (row % 2) * 0.5) * 0.157, 1.76 + row * 0.136, back + 0.02, 0.083]);
  const hexes = panels(cells);
  scene.add(lines, mushroom, hexes);

  const lamps = [[-1.2, 1.94, back + 0.12, 1.1, VIOLET], [-0.8, 1.94, back + 0.12, 1.1, VIOLET], [-0.4, 1.94, back + 0.12, 1.1, VIOLET], [0.6, 0.72, back + 0.1, 1.15, TEAL], [1.2, 0.72, back + 0.1, 1.15, TEAL], [0.63, 1.13, back + 0.6, 1.5, '#8fa0ff'], [0.4, 1.95, back + 0.22, 1.2, PINK], [1.66, 1, back + 0.8, 0.9, PINK], [-0.4, 0.82, back + 0.5, 0.95, '#ff9a5c'], [-0.75, 0.9, back + 0.95, 0.9, '#ff9a5c'], [-0.36, 2.2, back + 0.5, 0.75, '#e6fff4'], [0.4, 2.3, 0.4, 2.7, '#7a68e0'], [-0.9, 1.5, 0.2, 1.4, '#ff8fb4']];
  for (let i = 0; i < 6; i++) lamps.push([-2.1 + i * 0.84, high - 0.1, back + 0.1, 1.25, VIOLET], [side - 0.15, high - 0.1, back + 0.6 + i * 1.1, 1.5, PINK], [-side + 0.15, high - 0.1, back + 0.6 + i * 1.1, 1.5, TEAL]);
  const powers = [room, floor, solid].map(mesh => lamplight(mesh, lamps));
  const glow = washes([[-0.84, 1.84, back + 0.02, 1.9, 0.6, VIOLET], [0.45, 2, back + 0.015, 1.1, 0.95, '#c04dff'], [0.7, 0.92, back + 0.02, 1.9, 1, TEAL], [0.63, 1.13, back + 0.3, 1.3, 0.95, '#4a54c8'], [-0.4, 0.7, back + 0.34, 0.8, 0.75, '#ff8a4a']]);
  const steam = rising([[0.31, 0.84, back + 0.42, 0.24, 0.07]], {strength: 0.35, color: '#d9ccff'});
  const dust = drifting(20, {area: [2, 1.9, 1.5], at: [0, 1.3, -0.7], size: 0.014, color: '#cbb8ff', strength: 0.7, fall: [0.012, 0.012, 0], sway: 0.08});
  const bits = glints([[1.66, 1.24, back + 0.56, 0.06, '#7dffcf'], [0.95, 0.92, back + 0.3, 0.05, '#ff8fb8'], [1.4, 0.86, back + 0.36, 0.05, '#7dffcf']]);
  const cloth = [-1.42, -0.12].map((x, i) => {
    const sheet = curtain(i ? 0.26 : 0.4, 1.35, '#8d7bd0', {folds: i ? 3 : 4, depth: 0.03});
    sheet.position.set(x, 1.33, back + 0.1);
    return sheet;
  });
  scene.add(glow, steam, dust, bits, cloth[0]);

  return {
    looks: {
      dawn: {...SKIES.dawn, land: '#e8c6dc', landPower: 1.05, homes: '#ffd9a0', homesPower: 1.1, leds: 0.55, key: '#ffe3e0', keyPower: 2.2, soft: '#e6dafa', softPower: 0.8, rim: '#ffc4d0', rimPower: 1.4, wrap: 0.6, tone: '#e6d2f2', bright: 0.98, dust: 0.5},
      day: {...SKIES.day, land: '#ffffff', landPower: 1.25, homes: '#8fb3cf', homesPower: 0.9, leds: 0.35, key: '#fff4f0', keyPower: 2.5, soft: '#e9e6fd', softPower: 0.86, rim: '#eef0ff', rimPower: 1.15, wrap: 0.55, tone: '#f4f0ff', bright: 1.18, dust: 0.4},
      sunset: {...SKIES.sunset, land: '#d98fa6', landPower: 1, homes: '#ffc56e', homesPower: 1.7, leds: 0.75, key: '#ffd8cc', keyPower: 2.25, soft: '#e3c4ea', softPower: 0.74, rim: '#ff9a90', rimPower: 1.8, wrap: 0.7, tone: '#e6b3cf', bright: 0.85, dust: 0.7},
      night: {...SKIES.night, top: '#0b1040', mid: '#26348c', low: '#7a63cf', cloud: '#5a68b8', shade: '#1f2a68', land: '#5358a8', landPower: 0.95, homes: '#ffb95e', homesPower: 2.2, leds: 1.25, key: '#ece4ff', keyPower: 2.05, soft: '#b9b0f2', softPower: 0.72, rim: '#b48cff', rimPower: 2.1, wrap: 0.75, tone: '#9a8fd8', bright: 0.44, dust: 0.8},
    },
    keyAt: [1.7, 3.9, 2.5],
    wind: 0.2,
    look(now) {
      sky.look(now);
      setColor(far.material, now.land, now.landPower);
      setColor(homes.material, now.homes, now.homesPower);
      for (const power of powers) power.value = now.leds * 1.7;
      setColor(glow.material, '#ffffff', now.leds * 0.34);
      setColor(lines.material, '#ffffff', 0.75 + now.leds * 0.6);
      setColor(mushroom.material, '#ffffff', 0.72 + now.leds * 0.4);
      setColor(big.material, '#ffffff', 0.8 + now.leds * 0.25);
      setColor(chat.material, '#ffffff', 0.8 + now.leds * 0.3);
      hexes.uniforms.power.value = 0.65 + now.leds * 0.4;
      dust.uniforms.opacity.value = now.dust;
    },
    step(t) {
      sky.step(t);
      for (const thing of [cloth[0], hexes, steam, dust, bits]) thing.step(t);
      big.material.map.offset.x = t * 0.02 % 1;
    },
    dispose: () => sky.dispose(),
  };
}
