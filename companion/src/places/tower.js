// Luna: the top of an old tower, full of books and candles.
import * as THREE from 'three';
import {Build, SKIES, Sky, curtain, drawn, drifting, halo, setColor, shining} from '../scenery.js';
import {hash, noise} from '../maths.js';
import {books, lambert, lamplight, leafy, surface, washes} from './things.js';

/** Candle flames that flicker, each in its own time, as one draw call. `spots` is a list of [x, y, z]. */
function flames(spots) {
  const geometry = new THREE.BufferGeometry(), uniforms = {time: {value: 0}, tall: {value: 896}, glow: {value: 1}};
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(spots.flat(), 3));
  const points = new THREE.Points(geometry, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms,
    vertexShader: `uniform float time,tall;varying vec2 own;
      void main(){float s=fract(sin(dot(position,vec3(12.9,78.2,37.7)))*43758.5);own=vec2(.86+.09*sin(time*(7.+s*4.)+s*30.)+.07*sin(time*(13.+s*6.)+s*9.),sin(time*(2.2+s)+s*20.)*.1);
      vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=.46*tall*projectionMatrix[1][1]*.5/-p.z;}`,
    fragmentShader: `uniform float glow;varying vec2 own;
      void main(){vec2 p=(gl_PointCoord-.5)*2.;p.y=-p.y;float d=length(p);vec3 c=vec3(1.,.42,.12)*pow(max(0.,1.-d),2.6)*.55*own.x*glow;
      vec2 q=vec2(p.x-own.y*max(0.,p.y)*.8,p.y+.02);float up=clamp((q.y+.06)/(.34*own.x),0.,1.),wide=.072*sqrt(up)*(1.-up)*2.6+.001,body=smoothstep(wide,wide*.35,abs(q.x))*step(-.06,q.y)*step(up,.999);
      c+=mix(vec3(1.5,.75,.25),vec3(1.7,1.4,.85),smoothstep(.75,.15,up))*body;gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`,
  }));
  points.frustumCulled = false;
  points.onBeforeRender = renderer => { uniforms.tall.value = renderer.getRenderTarget()?.height ?? renderer.domElement.height; };
  points.step = t => { uniforms.time.value = t; };
  points.uniforms = uniforms;
  return points;
}

/** The outline of a pointed window: straight sides, then two arcs that meet at the top. */
function pointed(half, low, spring, pointy = 1.55) {
  const reach = half * pointy, off = reach - half, shape = new THREE.Shape(), end = Math.acos(off / reach);
  shape.moveTo(-half, low);
  shape.lineTo(half, low);
  shape.lineTo(half, spring);
  shape.absarc(-off, spring, reach, 0, end, false);
  shape.absarc(off, spring, reach, Math.PI - end, Math.PI, false);
  shape.lineTo(-half, low);
  return shape;
}

export function tower({scene, renderer}) {
  const sky = new Sky(renderer, {cover: 0.6, scale: 2.1, seed: 44.2, sun: [-0.2, 0.26, -1], soft: 0.32});
  scene.add(sky.mesh);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(6.6, 64), new THREE.MeshBasicMaterial({transparent: true, map: drawn(256, 256, (g, w) => {
    const shade = g.createRadialGradient(w * 0.42, w * 0.4, 10, w / 2, w / 2, w / 2);
    shade.addColorStop(0, '#fffdf2');
    shade.addColorStop(1, '#f3e2d2');
    g.fillStyle = shade;
    g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 2, 0, 7); g.fill();
    for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(150,120,160,${0.07 + hash(i) * 0.13})`; g.beginPath(); g.arc(w * (0.15 + hash(i * 3) * 0.7), w * (0.15 + hash(i * 7) * 0.7), 4 + 28 * hash(i * 11) ** 2, 0, 7); g.fill(); }
  })}));
  moon.position.set(-8.8, 15.4, -120);
  const shine = halo('#e6cfff', 44, 0.7);
  shine.position.set(-8.8, 15.4, -121);
  scene.add(moon, shine);

  // dark woods, hills and the spires of a sleeping castle outside
  const land = new Build();
  for (let i = 0; i < 12; i++) land.ball(1, new THREE.Color('#8f7fae').lerp(new THREE.Color('#c9b7d8'), (i % 3) * 0.4), [(hash(i * 3 + 1) - 0.5) * 90, -14, -46 - (i % 3) * 14], [13 + hash(i) * 8, 9 + (i % 3) * 3 + hash(i * 5) * 3, 3], 22);
  for (let i = 0; i < 44; i++) { const x = (i / 43 - 0.5) * 44 + hash(i), z = -17 - hash(i * 7) * 10, size = 2.6 + hash(i * 3) * 2.4; for (let k = 0; k < 3; k++) land.add(new THREE.ConeGeometry(size * (0.36 - k * 0.09), size * 0.62, 7), new THREE.Color('#5d5480').offsetHSL(0, 0, k * 0.025), [x, -4.4 + size * (0.3 + k * 0.38), z]); }
  for (const [x, z, wide, tall] of [[3.1, -38, 0.75, 8.2], [4.3, -39, 0.6, 6.6], [2.2, -39, 0.5, 6.2], [5.6, -40, 0.9, 7.4], [1.5, -40, 0.4, 5.2]]) land.tube(wide, wide * 1.06, tall, '#83739f', [x, tall / 2 - 5, z], [0, 0, 0], 12).add(new THREE.ConeGeometry(wide * 1.35, wide * 2.9, 12), '#5a4a7c', [x, tall - 5 + wide * 1.44, z]);
  const far = land.mesh(lambert({userData: {own: true}}), {receive: false});
  scene.add(far);
  const panes = new Build();
  for (const [x, y, z] of [[3.1, 2.1, -37.2], [4.3, 0.7, -38.35], [5.6, 1.4, -39.05], [2.2, 0.2, -38.45], [3.1, 0.4, -37.2]]) panes.sheet(0.3, 0.55, '#ffffff', [x, y, z]);
  const homes = panes.mesh(new THREE.MeshBasicMaterial({vertexColors: true}), {receive: false});
  scene.add(homes);

  // stone walls with one tall window
  const back = -2.3, side = 2.45, high = 3.7, half = 0.62, low = 0.72, spring = 1.62;
  const outline = new THREE.Shape([[-side, 0], [side, 0], [side, high], [-side, high]].map(([x, y]) => new THREE.Vector2(x, y)));
  outline.holes.push(pointed(half, low, spring));
  const walls = new Build(), stone = '#a597b4';
  const front = new THREE.ShapeGeometry(outline, 24);
  walls.add(front, stone, [0, 0, back]);
  for (const where of [-1, 1]) surface(walls, 10, high, stone, [where * side, high / 2, back + 5], [0, -where * Math.PI / 2, 0], 5);
  surface(walls, side * 2, 10, '#6f5a6d', [0, high, back + 5], [Math.PI / 2, 0, 0], 2);
  const ashlar = drawn(512, 512, (g, w) => {
    g.fillStyle = '#c9c2cc';
    g.fillRect(0, 0, w, w);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) {
      const own = x + y * 7;
      g.fillStyle = `hsl(${270 + hash(own) * 40},${5 + hash(own * 3) * 8}%,${82 + hash(own * 5) * 15}%)`;
      g.beginPath(); g.roundRect(x * 128 + (y % 2) * 64 + 3, y * 64 + 3, 122, 58, 9); g.fill();
      for (let i = 0; i < 4; i++) { g.fillStyle = `rgba(80,60,100,${0.015 + hash(own + i) * 0.03})`; g.beginPath(); g.ellipse(x * 128 + (y % 2) * 64 + 20 + hash(own * 7 + i) * 90, y * 64 + 12 + hash(own * 9 + i) * 40, 8 + hash(i) * 22, 4 + hash(i * 3) * 8, 0, 0, 7); g.fill(); }
    }
  }, {repeat: [1, 1]});
  // the front wall's texture runs in metres, so the others follow
  const {uv, position} = walls.parts[0].attributes;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / 2.2, position.getY(i) / 2.2);
  for (const part of walls.parts.slice(1)) for (let i = 0; i < part.attributes.uv.count; i++) part.attributes.uv.setXY(i, part.attributes.uv.getX(i) * 4.5, part.attributes.uv.getY(i) * 1.68);
  const room = walls.mesh(lambert({map: ashlar}));
  const ground = new Build();
  surface(ground, side * 2, 10, '#a5785c', [0, 0, back + 5], [-Math.PI / 2, 0, 0]);
  const floor = ground.mesh(lambert({map: drawn(512, 512, (g, w) => {
    for (let x = 0; x < 8; x++) {
      g.fillStyle = `hsl(18,${22 + hash(x * 3) * 14}%,${74 + hash(x * 7) * 16}%)`;
      g.fillRect(x * 64, 0, 64, w);
      for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(70,34,40,.09)'; g.fillRect(x * 64 + 4 + hash(x + i * 3) * 54, hash(i * 7 + x) * w, 2, 70 + hash(i) * 200); }
      g.fillStyle = 'rgba(48,22,36,.6)';
      g.fillRect(x * 64, 0, 3, w); g.fillRect(x * 64, hash(x * 11) * w, 64, 4);
    }
  }, {repeat: [2.2, 4]})}));
  scene.add(room, floor);

  // the window's stone and lead: two pointed lights under a rose
  const things = new Build(), pale = '#d5c7dc', gold = '#d9a94e', wood = '#6e4038', lead = '#4b3d5e';
  const along = (shape, thick, color, z, scale = 1) => {
    const points = shape.getPoints(20).map(({x, y}) => new THREE.Vector3(x, y, z));
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], long = a.distanceTo(b);
      if (long < 0.004) continue;
      things.box(thick, long + thick * 0.5, thick * scale, color, [(a.x + b.x) / 2, (a.y + b.y) / 2, z], [0, 0, Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2]);
    }
  };
  along(pointed(half + 0.05, low - 0.03, spring), 0.12, pale, back + 0.03, 1.5);
  along(pointed(half + 0.14, low - 0.1, spring), 0.05, '#b7a7c2', back + 0.02, 1.5);
  things.box(half * 2 + 0.5, 0.08, 0.34, pale, [0, low - 0.05, back + 0.14]);
  const rose = [0, 2.03, 0.22];
  for (const where of [-1, 1]) {
    const light = pointed(0.265, low, 1.42, 1.35);
    light.curves.length && along(new THREE.Shape(light.getPoints(14).map(({x, y}) => new THREE.Vector2(x + where * 0.31, y))), 0.035, pale, back - 0.01);
    for (let i = 0; i < 4; i++) things.box(0.53, 0.01, 0.012, lead, [where * 0.31, low + 0.2 + i * 0.2, back - 0.012]);
    things.box(0.01, 0.86, 0.012, lead, [where * 0.31, low + 0.42, back - 0.012]);
  }
  things.box(0.05, 0.95, 0.05, pale, [0, low + 0.45, back - 0.005]);
  things.ring(rose[2], 0.022, pale, [0, rose[1], back - 0.005]).ring(0.075, 0.011, pale, [0, rose[1], back - 0.005]);
  // coloured glass: eight petals around a golden middle, and a small round one on each side
  const stained = new Build();
  stained.add(new THREE.CircleGeometry(rose[2], 40), '#4a3488', [0, rose[1], back - 0.03]).add(new THREE.CircleGeometry(0.075, 24), '#ffcf70', [0, rose[1], back - 0.02]);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + Math.PI / 8, at = [Math.cos(a) * 0.147, rose[1] + Math.sin(a) * 0.147];
    stained.add(new THREE.CircleGeometry(0.052, 18), i % 2 ? '#d84a74' : '#8a6cf0', [...at, back - 0.02]).add(new THREE.CircleGeometry(0.02, 12), i % 2 ? '#ffb0c0' : '#cbbcff', [...at, back - 0.015]);
    things.add(new THREE.TorusGeometry(0.053, 0.007, 5, 20), pale, [...at, back - 0.008]);
  }
  for (const where of [-1, 1]) { stained.add(new THREE.CircleGeometry(0.055, 20), '#d84a74', [where * 0.4, 1.86, back - 0.02]).add(new THREE.CircleGeometry(0.02, 12), '#ffcf70', [where * 0.4, 1.86, back - 0.015]); things.add(new THREE.TorusGeometry(0.057, 0.011, 6, 22), pale, [where * 0.4, 1.86, back - 0.006]); }
  const glass = stained.mesh(new THREE.MeshBasicMaterial({vertexColors: true, transparent: true, opacity: 0.9, side: THREE.DoubleSide}), {receive: false});
  scene.add(glass);

  // bookcases from floor to ceiling, left and right, and along the walls
  const spines = ['#b8506c', '#7a5fb0', '#4f7d9c', '#d19a52', '#86a07a', '#e3c199', '#5f4d86', '#c76a72'];
  const shelf = (x, z, wide, seed, put) => {
    const first = things.parts.length;
    things.box(wide, 2.95, 0.03, '#452833', [0, 1.475, -0.14]);
    for (const edge of [-1, 1]) things.box(0.06, 3, 0.3, wood, [edge * wide / 2, 1.5, 0]).ball(0.05, gold, [edge * wide / 2, 3.1, 0.02], [1, 1.3, 1], 12);
    things.box(wide + 0.12, 0.07, 0.36, wood, [0, 3.01, 0]).box(wide + 0.06, 0.12, 0.32, wood, [0, 0.06, 0]);
    for (let row = 0; row < 7; row++) {
      const y = 0.13 + row * 0.41;
      things.box(wide, 0.032, 0.28, wood, [0, y, 0]);
      let edge = -wide / 2 + 0.05;
      while (edge < wide / 2 - 0.2) { const count = 4 + Math.floor(hash(seed + row * 5 + edge * 9) * 6); edge = books(things, edge, y + 0.016, 0.02, Math.min(count, Math.floor((wide / 2 - 0.06 - edge) / 0.046)), spines, seed + row * 17 + edge * 31) + 0.03 + hash(seed + row + edge) * 0.05; }
    }
    put(things.parts.slice(first));
  };
  const place = (x, z, turned) => parts => { const matrix = new THREE.Matrix4().makeRotationY(turned).setPosition(x, 0, z); for (const part of parts) part.applyMatrix4(matrix); };
  shelf(0, 0, 1.12, 3, place(-1.62, back + 0.17, 0));
  shelf(0, 0, 1.12, 11, place(1.62, back + 0.17, 0));
  shelf(0, 0, 1.5, 23, place(-side + 0.17, -1.05, Math.PI / 2));
  shelf(0, 0, 1.5, 37, place(side - 0.17, -1.05, -Math.PI / 2));

  // candles: on the sill, on two tall stands and on a table of old books
  const fires = [], waxes = new Build(), wax = '#ffe9c8';
  const candle = (x, y, z, tall, thick = 0.022) => { waxes.tube(thick, thick * 1.05, tall, wax, [x, y + tall / 2, z], [0, 0, 0], 12).ball(thick * 0.7, wax, [x + thick * 0.8, y + tall * 0.75, z + thick * 0.4], [0.5, 1.8, 0.5], 6); fires.push([x, y + tall + 0.018, z]); };
  for (const [x, tall] of [[-0.5, 0.16], [-0.42, 0.1], [0.47, 0.19], [0.38, 0.09], [0.55, 0.11]]) candle(x, low - 0.01, back + 0.2 + hash(x) * 0.06, tall);
  for (const [x, z, height] of [[-0.52, -1.72, 1.24], [0.55, -1.64, 1.37]]) {
    things.tube(0.011, 0.014, height, gold, [x, height / 2, z], [0, 0, 0], 10).ball(0.03, gold, [x, height * 0.55, z], [1, 1.2, 1], 12).ball(0.026, gold, [x, height, z], [1, 1, 1], 12);
    for (let i = 0; i < 3; i++) things.box(0.18, 0.016, 0.02, gold, [x + Math.cos(i * 2.09 + 0.5) * 0.08, 0.02, z + Math.sin(i * 2.09 + 0.5) * 0.08], [0, -i * 2.09 - 0.5, 0]);
    for (const arm of [-1, 1]) things.ring(0.085, 0.008, gold, [x + arm * 0.085, height, z], [0, 0, Math.PI], Math.PI).tube(0.03, 0.014, 0.024, gold, [x + arm * 0.17, height + 0.01, z], [0, 0, 0], 12);
    things.tube(0.032, 0.014, 0.024, gold, [x, height + 0.04, z], [0, 0, 0], 12);
    candle(x - 0.17, height + 0.02, z, 0.12, 0.017); candle(x, height + 0.05, z, 0.16, 0.017); candle(x + 0.17, height + 0.02, z, 0.1, 0.017);
  }
  // velvet beside the window, held by golden cords
  things.tube(0.018, 0.018, 2.2, gold, [0, 3.02, back + 0.24], [0, 0, Math.PI / 2], 12);
  const velvet = [-0.86, 0.86].map(x => { const cloth = curtain(0.42, 2.96, '#8c2f4f', {folds: 4, depth: 0.045, sway: 0.012}); cloth.position.set(x, 1.52, back + 0.24); return cloth; });
  for (const x of [-0.86, 0.86]) { for (const y of [1.2, 1.17]) things.add(new THREE.TorusGeometry(0.225, 0.011, 7, 26, Math.PI), gold, [x, y, back + 0.31], [0, 0, Math.PI], [1, 0.42, 1]); things.ball(0.022, gold, [x, 1.075, back + 0.32], [1, 1, 1], 10).tube(0.014, 0.026, 0.12, gold, [x, 1.0, back + 0.32], [0, 0, 0], 10); }
  scene.add(...velvet);
  // a round table with books, a skull that keeps the page, a globe and a high-backed chair
  things.tube(0.36, 0.36, 0.035, wood, [1.2, 0.68, -0.98], [0, 0, 0], 32).tube(0.03, 0.05, 0.62, wood, [1.2, 0.34, -0.98]).tube(0.2, 0.24, 0.04, wood, [1.2, 0.03, -0.98]);
  for (const [i, tone] of ['#5b4687', '#8f3f56', '#3d5f78'].entries()) things.box(0.26 - i * 0.02, 0.045, 0.19, tone, [1.1, 0.72 + i * 0.047, -1.02], [0, 0.3 - i * 0.25, 0]).box(0.24 - i * 0.02, 0.034, 0.195, '#f0dfc4', [1.1, 0.72 + i * 0.047, -1.018], [0, 0.3 - i * 0.25, 0]);
  things.ball(0.062, '#f3e6d2', [1.1, 0.9, -1.0], [0.92, 1, 1.1], 16).box(0.06, 0.03, 0.05, '#f3e6d2', [1.1, 0.855, -0.955]).ball(0.016, '#3a2638', [1.078, 0.9, -0.94], [1, 1.1, 0.6], 8).ball(0.016, '#3a2638', [1.122, 0.9, -0.94], [1, 1.1, 0.6], 8);
  candle(1.36, 0.7, -0.92, 0.17); candle(1.3, 0.7, -0.84, 0.09);
  things.soft(0.56, 0.14, 0.54, 0.06, '#8c2f4f', [-1.32, 0.46, -0.95], [0, 0.55, 0]).soft(0.56, 1.06, 0.12, 0.055, '#8c2f4f', [-1.45, 0.95, -1.17], [-0.06, 0.55, 0]).add(new THREE.TorusGeometry(0.24, 0.026, 10, 24, Math.PI), gold, [-1.455, 1.44, -1.175], [-0.06, 0.55, 0]);
  for (const [x, z] of [[-1.62, -0.98], [-1.2, -1.24], [-1.42, -0.66], [-1.0, -0.94]]) things.tube(0.022, 0.016, 0.42, wood, [x, 0.21, z], [0, 0, 0], 8);
  for (let i = 0; i < 6; i++) things.box(0.24, 0.042, 0.18, spines[i], [-0.62 + hash(i) * 0.03, 0.03 + i * 0.044, -1.98], [0, hash(i * 3) * 0.5 - 0.2, 0]);
  leafy(things, 0.66, 0.02, -2.02, 0.17, '#5d6a72', 6, 6);
  // sconces further along the walls
  for (const x of [-1, 1]) for (const z of [0.7, 2.6]) { things.tube(0.045, 0.02, 0.05, gold, [x * (side - 0.14), 2.02, z], [0, 0, 0], 12).box(0.14, 0.016, 0.016, gold, [x * (side - 0.07), 1.99, z]); candle(x * (side - 0.14), 2.04, z, 0.15, 0.024); }
  // lanterns that hang in front of the shelves
  for (const [x, y, z] of [[-1.16, 1.86, -1.2], [1.2, 1.94, -1.25]]) {
    things.tube(0.004, 0.004, high - y - 0.3, gold, [x, (high + y + 0.3) / 2, z], [0, 0, 0], 5).add(new THREE.ConeGeometry(0.1, 0.09, 6), gold, [x, y + 0.27, z]).tube(0.085, 0.07, 0.022, gold, [x, y, z], [0, 0, 0], 6);
    for (let i = 0; i < 6; i++) things.tube(0.004, 0.004, 0.23, gold, [x + Math.sin(i * 1.047) * 0.078, y + 0.12, z + Math.cos(i * 1.047) * 0.078], [0, 0, 0], 4);
    candle(x, y + 0.01, z, 0.1, 0.026);
  }
  // wax is brightest next to its flame
  for (const {attributes: {position, color}, boundingBox} of waxes.parts.map(part => (part.computeBoundingBox(), part))) for (let i = 0; i < color.count; i++) { const k = 0.45 + 0.55 * (position.getY(i) - boundingBox.min.y) / (boundingBox.max.y - boundingBox.min.y); color.setXYZ(i, color.getX(i) * k, color.getY(i) * k ** 1.3, color.getZ(i) * k ** 1.7); }
  const solid = things.mesh(lambert({side: THREE.DoubleSide})), candles = waxes.mesh(shining(), {receive: false});
  scene.add(solid, candles);

  // a round carpet: a star inside a ring of moons
  const carpet = new THREE.Mesh(new THREE.CircleGeometry(1.15, 56).rotateX(-Math.PI / 2).translate(0, 0.012, 0), lambert({vertexColors: false, map: drawn(512, 512, (g, w) => {
    g.fillStyle = '#6b2745';
    g.fillRect(0, 0, w, w);
    g.translate(w / 2, w / 2);
    g.strokeStyle = '#e0b45c';
    for (const [r, thick] of [[244, 7], [184, 4], [176, 2]]) { g.lineWidth = thick; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }
    for (let i = 0; i < 16; i++) { g.save(); g.rotate(i * Math.PI / 8); g.fillStyle = '#e0b45c'; g.beginPath(); g.arc(0, -214, 15, 0, 7); g.fill(); g.fillStyle = '#6b2745'; g.beginPath(); g.arc(4 + (i % 4) * 5, -217, 14, 0, 7); g.fill(); g.restore(); }
    for (const [points, far, near, tone] of [[8, 168, 62, '#8d3a5d'], [8, 122, 44, '#e0b45c'], [8, 104, 38, '#4a2350']]) { g.fillStyle = tone; g.beginPath(); for (let i = 0; i < points * 2; i++) { const a = i * Math.PI / points, r = i % 2 ? near : far; g.lineTo(Math.sin(a) * r, -Math.cos(a) * r); } g.fill(); }
  })}));
  carpet.receiveShadow = true;
  carpet.geometry.computeVertexNormals();
  scene.add(carpet);

  const lamps = [[-0.52, 1.55, -1.6, 1.8, '#ff9a4a'], [0.55, 1.68, -1.5, 1.8, '#ff9a4a'], [-0.46, 0.95, back + 0.3, 0.9, '#ff9a4a'], [0.47, 0.98, back + 0.3, 0.9, '#ff9a4a'], [1.33, 1.02, -0.88, 1.5, '#ff9a4a'], [0, 2.7, 0.8, 3.6, '#c0607a'], [-2.1, 2.3, 0.7, 1.7, '#ff9a4a'], [2.1, 2.3, 0.7, 1.7, '#ff9a4a'], [-1.16, 2, -1.05, 2.2, '#ffa050'], [1.2, 2.05, -1.1, 2.2, '#ffa050'], [-1.2, 1.2, -0.4, 1.3, '#c96a40']];
  const powers = [room, floor, solid, carpet].map(mesh => lamplight(mesh, lamps));
  const fire = flames(fires);
  const glow = washes([[-0.52, 1.46, -1.8, 1.2, 1.15, '#ff8a3c'], [0.55, 1.6, -1.72, 1.2, 1.15, '#ff8a3c'], [1.32, 1, -1.0, 0.9, 0.9, '#ff8a3c'], [-1.16, 2, -1.3, 1.2, 1.2, '#ff8a3c'], [1.2, 2.06, -1.35, 1.2, 1.2, '#ff8a3c'], ...[-1, 1].map(x => [x * (side - 0.03), 2.2, 0.7, 1.7, 1.7, '#ff8a3c', [0, x * Math.PI / 2, 0]])]);
  const beam = washes([[-0.34, 1.35, -1.5, 0.75, 3.4, '#ffffff', [0, 0, -0.42]], [0.16, 1.2, -1.7, 0.5, 3.2, '#ffffff', [0, 0, -0.42]]]);
  const dust = drifting(30, {area: [2.4, 2.3, 1.8], at: [0, 1.4, -0.9], size: 0.015, color: '#ffd9a8', strength: 0.8, fall: [0.012, 0.018, 0], sway: 0.1});
  scene.add(glow, beam, fire, dust);

  return {
    looks: {
      dawn: {...SKIES.dawn, top: '#7467ae', mid: '#d99ab8', low: '#ffd6bd', cloud: '#ffe3de', shade: '#9a7bb0', land: '#c79dbb', landPower: 1, homes: '#ffd9a0', moon: 0.35, glass: '#ffe0e4', glassPower: 1.05, candles: 0.8, beam: '#ffb9c0', beams: 0.2, key: '#ffe2dc', keyPower: 2.2, soft: '#ecd2ea', softPower: 0.76, rim: '#ffb59a', rimPower: 1.6, wrap: 0.65, tone: '#e2c4d6', bright: 0.94, dust: 0.7},
      day: {...SKIES.day, top: '#6f8fce', mid: '#b9c3e6', low: '#ece4f0', cloud: '#ffffff', shade: '#a9a3cc', land: '#d6cfe8', landPower: 1.15, homes: '#8f86a8', moon: 0, glass: '#ffffff', glassPower: 1.15, candles: 0.6, beam: '#fff0d8', beams: 0.3, key: '#fff3ea', keyPower: 2.4, soft: '#ece2f4', softPower: 0.8, rim: '#fff0e0', rimPower: 1.25, wrap: 0.6, tone: '#f3e8f0', bright: 1.12, dust: 0.8},
      sunset: {...SKIES.sunset, top: '#3d2c78', mid: '#b25a8c', low: '#ffb48e', cloud: '#f7a9ac', shade: '#74427f', land: '#7f4470', landPower: 0.9, homes: '#ffc56e', moon: 0.25, glass: '#ffd0b0', glassPower: 1.1, candles: 0.95, beam: '#ff8f74', beams: 0.2, key: '#ffd4bc', keyPower: 2.25, soft: '#e8b8cc', softPower: 0.7, rim: '#ff7f5a', rimPower: 2.1, wrap: 0.7, tone: '#dfa2ac', bright: 0.8, dust: 1},
      night: {...SKIES.night, top: '#0c0828', mid: '#2a1a55', low: '#6a478c', cloud: '#6d5596', shade: '#201440', land: '#2f2354', landPower: 0.9, homes: '#ffb95e', moon: 1.2, glass: '#b79ae0', glassPower: 0.75, candles: 1.2, beam: '#b79cff', beams: 0.16, key: '#ffe6d2', keyPower: 2.05, soft: '#c7b2e2', softPower: 0.68, rim: '#ff9a5c', rimPower: 2, wrap: 0.7, tone: '#8a76b4', bright: 0.42, dust: 0.9},
    },
    keyAt: [-1.7, 3.9, 2.5],
    wind: 0.25,
    look(now) {
      sky.look(now);
      setColor(far.material, now.land, now.landPower);
      setColor(homes.material, now.homes, 1.5);
      setColor(glass.material, now.glass, now.glassPower);
      moon.material.opacity = Math.min(1, now.moon);
      shine.material.opacity = now.moon;
      this.candles = now.candles;
      setColor(beam.material, now.beam, now.beams);
      fire.uniforms.glow.value = 0.35 + now.candles * 0.6;
      candles.material.color.setScalar(0.75 + now.candles * 0.3);
      dust.uniforms.opacity.value = now.dust;
    },
    step(t) {
      sky.step(t);
      for (const thing of [fire, dust, ...velvet]) thing.step(t);
      const flicker = this.candles * (1 + noise(t * 5) * 0.07 + noise(t * 11 + 3) * 0.04);
      for (const power of powers) power.value = flicker * 1.9;
      glow.material.color.setScalar(flicker * 0.3);
    },
    dispose: () => sky.dispose(),
  };
}
