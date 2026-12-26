// Leo: a garage with its door up, where the band never quite rehearses.
import * as THREE from 'three';
import {Build, SKIES, Sky, drawn, drifting, setColor, shining, strokes} from '../scenery.js';
import {hash, noise} from '../maths.js';
import {books, glints, lambert, lamplight, leafy, rising, surface, tree, washes} from './things.js';

const BULBS = ['#ffcf5a', '#ff7a5c', '#5fd6c4', '#ffe9b8', '#ff9fb0'];

/** An electric guitar nobody sells: two uneven horns and a flash for a pickguard. */
function guitar(build, place) {
  const first = build.parts.length, body = new THREE.Shape();
  body.moveTo(0, -0.02);
  body.bezierCurveTo(0.13, -0.03, 0.2, 0.05, 0.185, 0.14);
  body.bezierCurveTo(0.175, 0.21, 0.13, 0.22, 0.14, 0.29);
  body.bezierCurveTo(0.155, 0.35, 0.18, 0.4, 0.12, 0.42);
  body.bezierCurveTo(0.07, 0.43, 0.06, 0.36, 0.03, 0.35);
  body.lineTo(-0.03, 0.35);
  body.bezierCurveTo(-0.06, 0.38, -0.08, 0.48, -0.14, 0.47);
  body.bezierCurveTo(-0.19, 0.45, -0.15, 0.36, -0.14, 0.3);
  body.bezierCurveTo(-0.13, 0.22, -0.185, 0.2, -0.185, 0.12);
  body.bezierCurveTo(-0.185, 0.03, -0.11, -0.02, 0, -0.02);
  const solid = new THREE.ExtrudeGeometry(body, {depth: 0.03, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 10});
  solid.deleteAttribute('uv');
  solid.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(solid.attributes.position.count * 2), 2));
  build.add(solid, '#e4493f');
  const guard = new THREE.Shape([[-0.12, 0.1], [0.02, 0.05], [0.0, 0.16], [0.12, 0.13], [0.05, 0.33], [-0.05, 0.33], [-0.03, 0.22], [-0.12, 0.24]].map(([x, y]) => new THREE.Vector2(x, y)));
  build.add(new THREE.ShapeGeometry(guard), '#fff4dc', [0, 0, 0.0435]);
  for (const y of [0.15, 0.26]) build.box(0.085, 0.028, 0.012, '#3a2c33', [0, y, 0.048]);
  build.box(0.1, 0.022, 0.014, '#cfd3da', [0, 0.085, 0.048]).ball(0.013, '#ffcf5a', [0.09, 0.075, 0.05], [1, 1, 0.7], 8).ball(0.013, '#ffcf5a', [0.125, 0.1, 0.05], [1, 1, 0.7], 8);
  build.box(0.046, 0.62, 0.022, '#c98d58', [0, 0.62, 0.045]).box(0.04, 0.62, 0.006, '#5a3a30', [0, 0.62, 0.058]).box(0.072, 0.14, 0.018, '#e4493f', [0.008, 0.99, 0.04], [0, 0, -0.12]);
  for (let i = 0; i < 3; i++) for (const side of [-1, 1]) build.ball(0.011, '#e8ebf0', [0.008 + side * 0.047 + i * 0.005, 0.95 + i * 0.038, 0.04], [1, 1, 0.8], 7);
  for (const geometry of build.parts.slice(first)) geometry.applyMatrix4(place);
}

export function garage({scene, renderer}) {
  const sky = new Sky(renderer, {cover: 0.47, scale: 2.2, seed: 71.3, sun: [0.3, 0.22, -1], soft: 0.24});
  scene.add(sky.mesh);

  // the yard: grass, a fence, a tree with a swing, a grill and the neighbours
  const yard = new Build(), panes = new Build();
  yard.sheet(120, 90, '#8ecb6a', [0, -0.05, -47], [-Math.PI / 2, 0, 0]);
  for (let i = 0; i < 9; i++) yard.tube(0.3 + hash(i) * 0.08, 0.32, 0.04, '#e3d6c4', [0.5 + Math.sin(i * 0.9) * 0.35, -0.035, -3.5 - i * 0.82], [0, i, 0], 9);
  for (let i = 0; i < 62; i++) yard.box(0.37, 1.55 + hash(i) * 0.05, 0.05, new THREE.Color('#e6b98c').offsetHSL(0, 0, (hash(i * 3) - 0.5) * 0.07), [(i - 30.5) * 0.4, 0.75, -11.4]).add(new THREE.ConeGeometry(0.262, 0.16, 4), '#e6b98c', [(i - 30.5) * 0.4, 1.6 + hash(i) * 0.03, -11.4], [0, Math.PI / 4, 0], [1, 1, 0.14]);
  for (const y of [0.4, 1.15]) yard.box(25, 0.09, 0.05, '#cf9f74', [0, y, -11.35]);
  for (const [x, z, w, tall, wall, roof] of [[4.2, -19, 4.6, 3.7, '#fbe3c4', '#d9604f'], [-6.4, -20, 4.8, 3.8, '#d8e6ea', '#5f83a8'], [11.5, -21, 4.6, 3.8, '#f7d3c0', '#6f8f7c'], [-14, -19, 4.6, 3.6, '#fbeecb', '#c9713f'], [-1.2, -25, 4.4, 3.2, '#f3dccd', '#8a6a8f']]) {
    yard.box(w, tall, 3.4, wall, [x, tall / 2, z]).add(new THREE.CylinderGeometry(0.01, w * 0.66, 1.7, 4, 1), roof, [x, tall + 0.85, z], [0, Math.PI / 4, 0], [1, 1, 0.8]).box(0.42, 1, 0.42, '#b9745c', [x + w * (x === -1.2 ? -0.3 : 0.24), tall + 1.3, z]);
    for (const k of [-0.27, 0.27]) panes.box(w * 0.17, 0.72, 0.03, x > 0 || x < -9 ? '#ffffff' : '#656c76', [x + w * k, tall - 0.72, z + 1.72]);
  }
  for (let i = 0; i < 13; i++) leafy(yard, (i - 6) * 1.55 + hash(i) * 0.5, -0.1, -10.8 + hash(i * 3) * 0.3, 0.42 + hash(i * 5) * 0.3, ['#6bb368', '#83c26a', '#5fa877'][i % 3], i, 5);
  for (let i = 0; i < 7; i++) leafy(yard, (i - 3) * 6.4 + hash(i) * 2, 0.5, -28 - hash(i * 3) * 3, 1.7 + hash(i * 5) * 0.9, ['#74bb8a', '#8ac87c'][i % 2], i, 7);
  tree(yard, -2.35, 0, -8.6, {height: 3.3, crown: 1.62, color: '#8fce6c', bark: '#8f6a50', seed: 6, puffs: 106, puff: 0.7});
  yard.tube(0.05, 0.08, 1.5, '#8f6a50', [-1.4, 2.8, -8.1], [0, 0, -1.25], 8);
  leafy(yard, -0.72, 2.92, -8.0, 0.44, '#8fce6c', 4, 10);
  // the grill
  const grill = [1.42, -6.3];
  yard.ball(0.3, '#3f9c96', [grill[0], 0.86, grill[1]], [1, 0.72, 1], 20).tube(0.305, 0.305, 0.03, '#4a4048', [grill[0], 0.87, grill[1]], [0, 0, 0], 24).tube(0.02, 0.02, 0.05, '#4a4048', [grill[0], 1.1, grill[1]], [0, 0, 0], 8).box(0.12, 0.025, 0.04, '#d7a070', [grill[0], 1.13, grill[1]]);
  for (let i = 0; i < 3; i++) yard.tube(0.016, 0.016, 0.78, '#6a606a', [grill[0] + Math.cos(i * 2.09) * 0.17, 0.33, grill[1] + Math.sin(i * 2.09) * 0.17], [Math.sin(i * 2.09) * 0.2, 0, -Math.cos(i * 2.09) * 0.2], 6);
  const outside = yard.mesh(lambert({userData: {own: true}}), {receive: false}), homes = panes.mesh(shining(), {receive: false});
  scene.add(outside, homes);
  const tyre = new Build();
  tyre.add(new THREE.TorusGeometry(0.27, 0.095, 10, 24), '#5b5260', [0, -2.02, 0], [0, 0.5, 0]).tube(0.012, 0.012, 1.68, '#e0c49a', [0, -0.84, 0], [0, 0, 0], 5);
  const swing = tyre.mesh(lambert({userData: {own: true}}), {receive: false});
  swing.position.set(-0.78, 3, -7.9);
  scene.add(swing);

  // a kite over the roofs, by day
  const paper = new Build(), kiteShape = (points, color) => { const part = new THREE.ShapeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)))); paper.add(part, color); };
  kiteShape([[0, 0], [0, 0.95], [-0.62, 0.15]], '#ff7a5c'); kiteShape([[0, 0], [0.62, 0.15], [0, 0.95]], '#ffcf5a'); kiteShape([[0, 0], [-0.62, 0.15], [0, -1.05]], '#5fd6c4'); kiteShape([[0, 0], [0, -1.05], [0.62, 0.15]], '#fff4dc');
  for (let i = 0; i < 7; i++) for (const way of [-1, 1]) kiteShape([[Math.sin(i * 0.9) * 0.2, -1.35 - i * 0.36], [Math.sin(i * 0.9) * 0.2 + way * 0.17, -1.26 - i * 0.36], [Math.sin(i * 0.9) * 0.2 + way * 0.17, -1.46 - i * 0.36]], BULBS[i % 3]);
  const kite = paper.mesh(new THREE.MeshBasicMaterial({vertexColors: true, side: THREE.DoubleSide, transparent: true}), {receive: false});
  scene.add(kite);

  // the garage: brick to the left, boards to the right, and a door rolled up over the yard
  const back = -2.6, side = 2.85, high = 2.9, open = 1.55, lintel = 2.3;
  const walls = new Build(), boards = new Build(), brick = '#e2937a', cream = '#f4e2c2';
  surface(walls, 10, high, brick, [-side, high / 2, back + 5], [0, Math.PI / 2, 0], 4);
  surface(walls, side - open, high, brick, [-(side + open) / 2, high / 2, back]);
  surface(boards, side - open, high, cream, [(side + open) / 2, high / 2, back]);
  surface(boards, 10, high, cream, [side, high / 2, back + 5], [0, -Math.PI / 2, 0], 4);
  surface(boards, open * 2, high - lintel, cream, [0, (high + lintel) / 2, back]);
  surface(boards, side * 2, 10, '#d9b48c', [0, high, back + 5], [Math.PI / 2, 0, 0], 2);
  for (const {attributes: {uv, position, normal}} of [...walls.parts, ...boards.parts]) for (let i = 0; i < uv.count; i++) uv.setXY(i, (Math.abs(normal.getX(i)) > 0.5 ? position.getZ(i) : position.getX(i)) / 1.6, (Math.abs(normal.getY(i)) > 0.5 ? position.getZ(i) : position.getY(i)) / 1.6);
  const bricks = walls.mesh(lambert({map: drawn(256, 256, (g, w) => {
    g.fillStyle = '#fbe9dc';
    g.fillRect(0, 0, w, w);
    for (let y = 0; y < 10; y++) for (let x = -1; x < 4; x++) { g.fillStyle = `hsl(14,${18 + hash(x + y * 3) * 22}%,${80 + hash(x * 5 + y) * 15}%)`; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 25.6 + 2, 60, 21.6); }
  }, {repeat: [1, 1]})}));
  const planks = boards.mesh(lambert({map: drawn(256, 256, (g, w) => {
    for (let y = 0; y < 8; y++) { g.fillStyle = `hsl(34,${10 + hash(y) * 10}%,${90 + hash(y * 3) * 9}%)`; g.fillRect(0, y * 32, w, 32); g.fillStyle = 'rgba(130,86,50,.28)'; g.fillRect(0, y * 32, w, 2); }
  }, {repeat: [1, 1]})}));
  const ground = new Build();
  surface(ground, side * 2, 10, '#c9bdb4', [0, 0, back + 5], [-Math.PI / 2, 0, 0], 4);
  const floor = ground.mesh(lambert({map: strokes(14, [3, 5], 12)}));
  scene.add(bricks, planks, floor);

  const things = new Build(), wood = '#c58d5c', dark = '#5a4650', steel = '#b9bcc4', mustard = '#eda93b';
  for (const x of [-1, 1]) things.box(0.1, lintel, 0.14, '#fff2da', [x * open, lintel / 2, back + 0.02]).box(0.05, lintel, 0.05, steel, [x * (open - 0.08), lintel / 2, back + 0.12]);
  things.box(open * 2 + 0.1, 0.1, 0.14, '#fff2da', [0, lintel, back + 0.02]).tube(0.17, 0.17, open * 2, '#e9e3da', [0, lintel + 0.2, back + 0.24], [0, 0, Math.PI / 2], 14).box(open * 2 - 0.1, 0.1, 0.03, '#d2cbc4', [0, lintel - 0.06, back + 0.13]);
  for (let i = 0; i < 4; i++) things.box(side * 2, 0.14, 0.09, wood, [0, high - 0.08, back + 0.9 + i * 1.9]);
  // the sofa, soft from years of naps, with cushions and a sock
  const couch = -0.72;
  things.soft(1.72, 0.24, 0.72, 0.08, mustard, [couch, 0.25, -1.42]).soft(1.72, 0.62, 0.22, 0.09, mustard, [couch, 0.63, -1.74], [-0.1, 0, 0]);
  for (const x of [-0.41, 0.41]) things.soft(0.8, 0.17, 0.62, 0.07, '#f6b94d', [couch + x, 0.43, -1.38]).soft(0.78, 0.44, 0.16, 0.07, '#f6b94d', [couch + x, 0.72, -1.62], [-0.16, 0, 0]);
  for (const x of [-0.93, 0.93]) things.soft(0.22, 0.52, 0.78, 0.09, mustard, [couch + x, 0.36, -1.42]);
  things.soft(0.36, 0.36, 0.13, 0.06, '#3f9c96', [couch + 0.6, 0.71, -1.42], [-0.3, -0.25, 0.12]).soft(0.34, 0.34, 0.13, 0.06, '#e4624f', [couch - 0.58, 0.7, -1.42], [-0.3, 0.3, -0.16]).soft(0.09, 0.05, 0.24, 0.022, '#ffffff', [couch - 0.1, 0.55, -1.2], [0, 0.7, 0]).box(0.092, 0.052, 0.04, '#e4624f', [couch - 0.03, 0.55, -1.12], [0, 0.7, 0]);
  for (const x of [-0.8, 0.8]) for (const z of [-1.7, -1.14]) things.tube(0.026, 0.018, 0.13, dark, [couch + x, 0.065, z], [0, 0, 0], 8);
  // the amplifier with the guitar against it, and a cable that goes nowhere
  things.soft(0.52, 0.5, 0.28, 0.03, '#4b4652', [0.68, 0.27, -1.7], [0, -0.22, 0]).box(0.46, 0.33, 0.012, '#c9a878', [0.71, 0.22, -1.562], [0, -0.22, 0]).box(0.46, 0.055, 0.012, '#fff2da', [0.71, 0.455, -1.562], [0, -0.22, 0]);
  for (let i = 0; i < 5; i++) things.tube(0.011, 0.011, 0.016, dark, [0.56 + i * 0.073, 0.455, -1.592 + i * 0.0163], [Math.PI / 2, 0, 0], 10);
  things.ring(0.07, 0.012, dark, [0.7, 0.535, -1.7], [0, -0.22, 0], Math.PI);
  guitar(things, new THREE.Matrix4().compose(new THREE.Vector3(0.42, 0.05, -1.36), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.2, 0.14, -0.05)), new THREE.Vector3(1.06, 1.06, 1.06)));
  things.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({length: 15}, (_, i) => new THREE.Vector3(0.98 + Math.cos(i * 0.95) * (0.1 + i * 0.011), 0.012 + (i % 5) * 0.002, -1.12 + Math.sin(i * 0.95) * (0.08 + i * 0.009)))), 70, 0.009, 5), dark);
  // to the right: a bench with paint and a radio, tools on the wall and a small round fridge
  things.box(0.66, 0.06, 1.7, wood, [side - 0.35, 0.86, -1.45]).box(0.06, 0.84, 0.06, wood, [side - 0.64, 0.42, -0.66]).box(0.06, 0.84, 0.06, wood, [side - 0.64, 0.42, -2.24]).box(0.6, 0.04, 1.6, wood, [side - 0.35, 0.3, -1.45]);
  for (const [z, tone] of [[-0.8, '#3f9c96'], [-0.98, '#e4624f'], [-1.15, '#ffcf5a']]) things.tube(0.07, 0.07, 0.15, steel, [side - 0.3, 0.965, z], [0, 0, 0], 16).tube(0.071, 0.071, 0.07, tone, [side - 0.3, 0.96, z], [0, 0, 0], 16);
  things.soft(0.16, 0.22, 0.36, 0.04, '#5fb8ac', [side - 0.32, 1.0, -1.62]).tube(0.07, 0.07, 0.01, '#fff2da', [side - 0.405, 1.0, -1.54], [0, 0, Math.PI / 2], 18).tube(0.004, 0.004, 0.3, steel, [side - 0.3, 1.22, -1.78], [0.3, 0, 0], 5);
  for (let i = 0; i < 3; i++) things.soft(0.36, 0.3, 0.42, 0.02, ['#d9ab74', '#cf9c66', '#e0b584'][i], [side - 0.35, 0.48, -2.0 + i * 0.52]).box(0.362, 0.302, 0.05, '#f4e2c2', [side - 0.35, 0.48, -2.0 + i * 0.52]);
  things.box(0.02, 0.95, 1.5, '#d9a16a', [side - 0.012, 1.72, -1.4]);
  for (const [y, z, h, w, tone] of [[1.78, -2.0, 0.34, 0.035, '#e4624f'], [1.95, -2.0, 0.07, 0.18, steel], [1.74, -1.72, 0.4, 0.04, steel], [1.78, -1.5, 0.3, 0.04, '#3f9c96'], [1.62, -1.5, 0.14, 0.02, steel], [1.86, -1.22, 0.06, 0.3, '#ffcf5a'], [1.6, -1.14, 0.2, 0.2, steel], [1.76, -0.85, 0.42, 0.03, wood], [1.98, -0.85, 0.1, 0.12, dark]]) things.box(0.025, h, w, tone, [side - 0.035, y, z]);
  things.soft(0.62, 1.1, 0.6, 0.12, '#8fd3c4', [1.98, 0.62, back + 0.36]).box(0.6, 0.014, 0.01, '#5fa898', [1.98, 0.86, back + 0.665]).tube(0.012, 0.012, 0.2, '#f1f3f4', [1.76, 1.0, back + 0.69], [0, 0, 0], 8).tube(0.012, 0.012, 0.2, '#f1f3f4', [1.76, 0.7, back + 0.69], [0, 0, 0], 8);
  for (const [x, y, tone] of [[1.95, 1.0, '#ffcf5a'], [2.07, 0.95, '#e4624f'], [2.12, 1.06, '#ffffff']]) things.box(0.07, 0.07, 0.008, tone, [x, y, back + 0.668], [0, 0, hash(y) - 0.5]);
  // to the left: records, boxes, a ladder, and skateboards on the brick
  things.box(0.4, 0.04, 1.7, wood, [-side + 0.22, 1.02, -1.5]).box(0.4, 0.04, 1.7, wood, [-side + 0.22, 0.52, -1.5]).box(0.4, 0.04, 1.7, wood, [-side + 0.22, 0.06, -1.5]);
  for (const z of [-2.34, -1.5, -0.66]) things.box(0.4, 1.02, 0.04, wood, [-side + 0.22, 0.53, z]);
  const first = things.parts.length;
  for (const [y, start, count, seed] of [[0.54, 0, 17, 3], [0.54, 0.86, 16, 9], [0.08, 0.86, 16, 17], [1.04, 0.95, 12, 23]]) books(things, start, y, 0, count, ['#e4624f', '#ffcf5a', '#3f9c96', '#fff2da', '#7d6a9c', '#5f83a8'], seed);
  const turn = new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(-side + 0.27, 0, -0.7);
  for (const part of things.parts.slice(first)) part.applyMatrix4(turn);
  things.soft(0.34, 0.36, 0.6, 0.02, '#d9ab74', [-side + 0.22, 0.27, -1.08]).box(0.345, 0.05, 0.605, '#f4e2c2', [-side + 0.22, 0.27, -1.08]).ball(0.13, '#e98a3c', [-side + 0.24, 1.17, -0.9], [1, 1, 1], 18);
  for (const [z, tone, stripe] of [[-0.1, '#3f9c96', '#ffcf5a'], [0.28, '#e4624f', '#fff2da']]) {
    things.soft(0.03, 0.86, 0.22, 0.014, tone, [-side + 0.09, 1.72, z]).ball(0.108, tone, [-side + 0.09, 2.14, z], [0.14, 0.7, 1], 16).ball(0.108, tone, [-side + 0.09, 1.3, z], [0.14, 0.7, 1], 16).box(0.032, 0.84, 0.05, stripe, [-side + 0.092, 1.72, z]);
    for (const y of [1.42, 2.02]) for (const k of [-0.075, 0.075]) things.tube(0.028, 0.028, 0.04, '#fff2da', [-side + 0.135, y, z + k], [Math.PI / 2, 0, 0], 12);
  }
  const solid = things.mesh(lambert());
  scene.add(solid);
  const rug = new THREE.Mesh(new THREE.CircleGeometry(1.15, 56).rotateX(-Math.PI / 2).translate(0, 0.012, 0.05), new THREE.MeshLambertMaterial({map: drawn(256, 256, (g, w) => {
    ['#a8503f', '#e07a4a', '#f2b04c', '#fbe6bd', '#4a9c94', '#fbe6bd', '#e07a4a'].forEach((tone, i) => { g.fillStyle = tone; g.beginPath(); g.arc(w / 2, w / 2, w / 2 * (1 - i * 0.145) + (i ? 0 : 4), 0, 7); g.fill(); });
  })}));
  rug.receiveShadow = true;
  scene.add(rug);

  // big coloured bulbs across the door, a lamp from the ceiling, and a smile made of light
  const lights = [], beads = new Build(), sockets = new Build();
  for (let row = 0; row < 2; row++) for (let i = 0; i < 13; i++) {
    const k = i / 12, x = (k - 0.5) * open * 2.05, sag = Math.sin(k * Math.PI) * (0.2 + row * 0.13), y = lintel - 0.03 - sag + row * 0.06, z = back + 0.28 + row * 0.5, tone = BULBS[(i * 2 + row) % 5];
    beads.ball(0.031, tone, [x, y - 0.045, z], [1, 1.25, 1], 8);
    sockets.tube(0.015, 0.018, 0.035, dark, [x, y, z], [0, 0, 0], 8);
    if (i) { const px = ((i - 1) / 12 - 0.5) * open * 2.05, py = lintel - 0.03 - Math.sin((i - 1) / 12 * Math.PI) * (0.2 + row * 0.13) + row * 0.06, long = Math.hypot(x - px, y - py); sockets.tube(0.005, 0.005, long, dark, [(x + px) / 2, (y + py) / 2 + 0.015, z], [0, 0, Math.atan2(y - py, x - px) - Math.PI / 2], 5); }
    lights.push([x, y - 0.045, z, 0.42, tone]);
  }
  beads.ring(0.15, 0.011, '#ffcf5a', [-2.2, 2.05, back + 0.05]).ring(0.08, 0.011, '#ffcf5a', [-2.2, 2.035, back + 0.05], [0, 0, Math.PI], Math.PI).ball(0.02, '#ffcf5a', [-2.25, 2.09, back + 0.05], [1, 1.3, 0.6], 8).box(0.05, 0.012, 0.012, '#ffcf5a', [-2.145, 2.09, back + 0.05], [0, 0, 0.25]);
  lights.push([-2.2, 2.05, back + 0.1, 0.9, '#ffb03a']);
  sockets.add(new THREE.ConeGeometry(0.2, 0.17, 22, 1, true), '#3f9c96', [0.2, 2.42, 0.1]).tube(0.005, 0.005, 0.4, dark, [0.2, 2.7, 0.1], [0, 0, 0], 5);
  beads.ball(0.05, '#fff2cc', [0.2, 2.37, 0.1], [1, 1, 1], 12);
  const bulbs = beads.mesh(shining(), {receive: false}), shine = glints(lights);
  // a mirror ball: every facet has its own brightness, and it turns
  const facets = new THREE.SphereGeometry(0.105, 16, 12).toNonIndexed(), tones = [];
  for (let i = 0; i < facets.attributes.position.count / 3; i++) { const tone = new THREE.Color(['#cfd6e6', '#8f9ab4', '#ffffff', '#ffd9a0', '#a9d8dc', '#6f7894'][Math.floor(hash((i >> 1) * 7) * 6)]); for (let k = 0; k < 3; k++) tones.push(tone.r, tone.g, tone.b); }
  facets.setAttribute('color', new THREE.Float32BufferAttribute(tones, 3));
  const mirror = new THREE.Mesh(facets, shining());
  mirror.position.set(0.31, 1.93, -1.75);
  sockets.tube(0.004, 0.004, high - 2.04, dark, [0.31, (high + 2.03) / 2, -1.75], [0, 0, 0], 5).tube(0.026, 0.026, 0.03, steel, [0.31, 2.04, -1.75], [0, 0, 0], 12);
  scene.add(bulbs, shine, mirror, sockets.mesh(lambert({side: THREE.DoubleSide}), {receive: false}));

  const lamps = [[0.2, 2.3, 0.1, 3.6, '#ffc078'], [-1.1, 2.0, back + 0.5, 1.7, '#ffb45c'], [0, 1.95, back + 0.5, 1.7, '#ff9f6a'], [1.1, 2.0, back + 0.5, 1.7, '#ffb45c'], [-2.2, 2.05, back + 0.35, 1.5, '#ffb03a'], [2.2, 2.2, -0.9, 2, '#ffc078'], [-2.1, 2.2, -0.6, 2, '#ffb078']];
  const powers = [bricks, planks, floor, solid, rug].map(mesh => lamplight(mesh, lamps));
  const glow = washes([[-2.2, 2.05, back + 0.03, 1.1, 1.1, '#ff9f2c'], [0, 2.05, back + 0.2, 3.4, 0.9, '#ff9a4a'], [grill[0], 0.7, grill[1] + 0.32, 0.8, 0.5, '#ff6a2c']]);
  const smoke = rising([[grill[0], 1.12, grill[1], 1.7, 0.42]], {strength: 0.16, puffs: 9, speed: 0.13});
  const flies = drifting(24, {area: [6, 2.2, 5], at: [0, 1.2, -6.2], size: 0.06, color: '#ffe98a', strength: 1.2, fall: [0.03, 0.015, 0], sway: 0.3});
  scene.add(glow, smoke, flies);

  return {
    looks: {
      dawn: {...SKIES.dawn, top: '#7fa6de', mid: '#ffc7a6', low: '#fff0c8', land: '#ffe2cc', landPower: 1.08, homes: '#ffd9a0', homesPower: 1.1, lamps: 0.55, flies: 0, kite: 0, smoke: 0, key: '#ffe8d2', keyPower: 2.35, soft: '#ffe6d6', softPower: 0.8, rim: '#ffcf9c', rimPower: 1.4, wrap: 0.6, tone: '#ffe4d2', bright: 1.06},
      day: {...SKIES.day, top: '#3f97ee', mid: '#93d3f7', low: '#f3f8ea', land: '#ffffff', landPower: 1.28, homes: '#93b4c4', homesPower: 0.9, lamps: 0.3, flies: 0, kite: 1, smoke: 0.16, key: '#fff8ea', keyPower: 2.55, soft: '#f7efe2', softPower: 0.86, rim: '#fff8dc', rimPower: 1.2, wrap: 0.55, tone: '#fffaf0', bright: 1.24},
      sunset: {...SKIES.sunset, top: '#5a5aa4', mid: '#ff9b62', low: '#ffe08c', land: '#f0bfa0', landPower: 1, homes: '#ffc56e', homesPower: 1.6, lamps: 0.8, flies: 0.5, kite: 0.9, smoke: 0.2, key: '#ffdcb2', keyPower: 2.4, soft: '#f8d2bc', softPower: 0.75, rim: '#ffa04c', rimPower: 2, wrap: 0.7, tone: '#ffdcc2', bright: 0.96},
      night: {...SKIES.night, top: '#0a1236', mid: '#23386f', low: '#5a6a9c', cloud: '#4c5f94', shade: '#18244c', land: '#486a92', landPower: 1, homes: '#ffbe64', homesPower: 2.1, lamps: 1.2, flies: 1.2, kite: 0, smoke: 0.1, key: '#ffe6c2', keyPower: 2.15, soft: '#d8c8cc', softPower: 0.7, rim: '#ffb45c', rimPower: 1.9, wrap: 0.7, tone: '#cbb2aa', bright: 0.6},
    },
    keyAt: [1.7, 3.9, 2.5],
    wind: 0.55,
    look(now) {
      sky.look(now);
      setColor(outside.material, now.land, now.landPower);
      setColor(swing.material, now.land, now.landPower);
      setColor(homes.material, now.homes, now.homesPower);
      for (const power of powers) power.value = now.lamps * 1.25;
      setColor(bulbs.material, '#ffffff', 0.72 + now.lamps * 0.5);
      setColor(mirror.material, now.tone, 0.55 + now.lamps * 0.4);
      setColor(glow.material, '#ffffff', now.lamps * 0.3);
      shine.uniforms.strength.value = now.lamps * 0.95;
      flies.uniforms.opacity.value = now.flies;
      flies.visible = now.flies > 0.02;
      kite.material.opacity = now.kite;
      kite.visible = now.kite > 0.02;
      kite.material.color.copy(now.land);
      smoke.uniforms.strength.value = now.smoke;
    },
    step(t) {
      sky.step(t);
      for (const thing of [shine, smoke, flies]) thing.step(t);
      swing.rotation.z = Math.sin(t * 1.25) * 0.07 + noise(t * 0.3) * 0.04;
      kite.position.set(3.1 + noise(t * 0.16) * 0.9, 6.4 + noise(t * 0.21 + 5) * 0.8, -34);
      kite.rotation.z = -0.35 + noise(t * 0.5 + 9) * 0.3;
      mirror.rotation.y = t * 0.35;
    },
    dispose: () => sky.dispose(),
  };
}
