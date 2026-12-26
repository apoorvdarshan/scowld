// Kai: a wooden deck above the sea.
import * as THREE from 'three';
import {Build, SKIES, Sky, drawn, drifting, setColor, shining, twinkles} from '../scenery.js';
import {hash, noise} from '../maths.js';
import {lambert, lanterns, leafy, palm, tuft} from './things.js';

const SEA = -1.9; // how far below the deck the water is

/** Open water: small waves, foam, and light scattered towards the sun or the moon. */
function water(sun) {
  const color = () => ({value: new THREE.Color()});
  const uniforms = {time: {value: 0}, near: color(), far: color(), foam: color(), shine: color(), glint: {value: 1}, sun: {value: new THREE.Vector2(sun[0], sun[2]).normalize()}};
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(420, 200).rotateX(-Math.PI / 2).translate(0, SEA, -102), new THREE.ShaderMaterial({
    uniforms,
    vertexShader: 'varying vec3 at;void main(){vec4 p=modelMatrix*vec4(position,1.);at=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `uniform float time,glint;uniform vec3 near,far,foam,shine;uniform vec2 sun;varying vec3 at;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec2 away=at.xz-cameraPosition.xz;float d=length(away),calm=smoothstep(150.,12.,d);
      float big=n(vec2(at.x*.16+time*.05,at.z*.42+time*.28)),small=n(vec2(at.x*.9-time*.1,at.z*2.4+time*.7));
      float wave=big*.65+small*.35;vec3 c=mix(near,far,smoothstep(4.,95.,d));c*=mix(1.,.78+.44*wave,calm);
      float crest=smoothstep(.62,.72,wave)*smoothstep(.86,.74,wave);c=mix(c,foam,crest*.55*smoothstep(60.,8.,d));
      float path=pow(max(dot(normalize(away),sun),0.),160.)*.55+pow(max(dot(normalize(away),sun),0.),26.)*.3;
      float spark=smoothstep(.58,.8,n(vec2(at.x*(5./(1.+d*.05)),at.z*(9./(1.+d*.09))+time*1.4))+.12*sin(time*2.+at.x));
      c+=shine*glint*path*(.18+spark*1.5);gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`,
  }));
  mesh.step = t => { uniforms.time.value = t; };
  mesh.uniforms = uniforms;
  return mesh;
}

/** A gull that glides in wide circles. */
function gull([x, y, z], own) {
  const wing = side => new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.12, 0, 0, 0.14, side * 0.62, 0.1, 0.03, side * 0.62, 0.1, 0.03, 0, 0, 0.14, side * 1.25, 0, 0.16], 3));
  const material = new THREE.MeshBasicMaterial({side: THREE.DoubleSide, transparent: true}), bird = new THREE.Group(), wings = [-1, 1].map(side => new THREE.Mesh(wing(side), material));
  bird.add(...wings);
  bird.step = t => {
    const a = t * 0.09 + own * 2.1, beat = Math.max(0, noise(t * 0.3 + own * 5)) * Math.sin(t * 7 + own) * 0.55;
    bird.position.set(x + Math.cos(a) * 5, y + Math.sin(t * 0.21 + own) * 0.7, z + Math.sin(a) * 4);
    bird.rotation.set(0, -a, 0.22);
    wings[0].rotation.z = -0.12 - beat;
    wings[1].rotation.z = 0.12 + beat;
  };
  bird.material = material;
  return bird;
}

function guitar(build, x, y, z, turned) {
  const place = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turned)), new THREE.Vector3(1, 1, 1)), first = build.parts.length;
  const flat = [Math.PI / 2, 0, 0];
  build.tube(0.19, 0.19, 0.085, '#c9803f', [0, 0.2, 0], flat, 28).tube(0.145, 0.145, 0.085, '#c9803f', [0, 0.46, 0], flat, 28).box(0.2, 0.2, 0.085, '#c9803f', [0, 0.34, 0]);
  build.tube(0.182, 0.182, 0.092, '#eab06b', [0, 0.2, 0], flat, 28).tube(0.137, 0.137, 0.092, '#eab06b', [0, 0.46, 0], flat, 28).box(0.19, 0.2, 0.092, '#eab06b', [0, 0.34, 0]);
  build.tube(0.052, 0.052, 0.096, '#4a2c1c', [0, 0.38, 0], flat, 20).box(0.12, 0.022, 0.104, '#5b3521', [0, 0.17, 0]).box(0.046, 0.54, 0.06, '#5b3521', [0, 0.78, 0.022]).box(0.075, 0.16, 0.035, '#4a2c1c', [0, 1.12, 0.012], [-0.16, 0, 0]);
  for (const geometry of build.parts.slice(first)) geometry.applyMatrix4(place);
}

export function deck({scene, renderer}) {
  const sun = [-0.082, 0.1, -1], sky = new Sky(renderer, {cover: 0.56, scale: 2.0, seed: 21.5, sun, soft: 0.24});
  scene.add(sky.mesh);
  const sea = water(sun);
  scene.add(sea);

  // islands and boats on the horizon
  const land = new Build();
  for (const [x, z, wide, tall] of [[-13, -92, 10, 5.2], [-22, -100, 13, 8.5], [26, -110, 15, 6.4], [40, -118, 16, 10], [-52, -104, 18, 9]]) {
    land.ball(1, new THREE.Color('#7fb79c').lerp(new THREE.Color('#a9cfe0'), 0.5), [x, SEA - 0.6, z], [wide, tall, 5], 26);
    for (let i = 0; i < 7; i++) leafy(land, x + (hash(i + x) - 0.5) * wide * 1.3, SEA + tall * (0.35 + hash(i * 3) * 0.3), z + 3.5, 1.5 + hash(i * 5) * 1.3, '#7db391', i + z, 5);
  }
  land.tube(0.62, 0.85, 5.6, '#fffdf6', [-13.5, 6, -90], [0, 0, 0], 12).tube(0.7, 0.7, 1, '#e8705f', [-13.5, 9, -90], [0, 0, 0], 12).add(new THREE.ConeGeometry(0.95, 1.1, 12), '#e8705f', [-13.5, 10.1, -90]);
  for (const [x, z, size, tone] of [[7.6, -58, 1, '#ffffff'], [-6.8, -74, 1.1, '#ffe6d6'], [17, -80, 1.2, '#ffffff'], [-24, -62, 1, '#ffd9c9']]) {
    land.ball(1, '#b9694d', [x, SEA + 0.28, z], [1.5 * size, 0.42 * size, 0.5], 12).tube(0.035, 0.035, 4 * size, '#f4e6d2', [x, SEA + 2.3 * size, z], [0, 0, 0], 6);
    for (const [side, wide] of [[1, 1.45], [-1, 0.95]]) land.add(new THREE.ConeGeometry(wide * size, 3.4 * size, 3, 1, false, side > 0 ? 0 : Math.PI, Math.PI), tone, [x + side * 0.08, SEA + 2.35 * size, z], [0, 0, 0], [1, 1, 0.06]);
  }
  const far = land.mesh(lambert({userData: {own: true}, side: THREE.DoubleSide}), {receive: false});
  scene.add(far);

  // palms that grow beside the deck, rocks and bushes below it
  const green = new Build();
  palm(green, -1.75, SEA, -4.6, {height: 4.85, lean: [0.95, 0.4], size: 1.5, seed: 3});
  palm(green, 2.3, SEA, -5.6, {height: 5.3, lean: [-0.85, 0.3], size: 1.55, seed: 11, leaf: '#5aa56a'});
  palm(green, -3.7, SEA, -3.6, {height: 5.2, lean: [-0.5, 0.6], size: 1.6, seed: 17});
  palm(green, 4.3, SEA, -3.2, {height: 4.7, lean: [0.5, 0.4], size: 1.5, seed: 23});
  for (let i = 0; i < 12; i++) leafy(green, (i / 11 - 0.5) * 9, SEA - 0.1 + hash(i) * 0.4, -3.4 - hash(i * 3), 0.75 + hash(i * 5) * 0.4, ['#5fae78', '#74bb70'][i % 2], i, 9);
  scene.add(green.mesh(lambert({side: THREE.DoubleSide}), {receive: false}));

  // the deck and its railing
  const floor = new Build();
  floor.box(8, 0.12, 7.2, '#dba878', [0, -0.06, 1.1]);
  scene.add(floor.mesh(lambert({map: drawn(512, 512, (g, w) => {
    for (let x = 0; x < 8; x++) {
      g.fillStyle = `hsl(28,${24 + hash(x * 3) * 14}%,${84 + hash(x * 7) * 12}%)`;
      g.fillRect(x * 64, 0, 64, w);
      for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(120,76,44,${0.05 + hash(x * 5 + i) * 0.08})`; g.fillRect(x * 64 + 4 + hash(x + i * 3) * 54, hash(i * 7 + x) * w, 2, 60 + hash(i) * 180); }
      g.fillStyle = 'rgba(92,56,34,.55)';
      g.fillRect(x * 64, 0, 4, w);
      g.fillRect(x * 64, hash(x * 11) * w, 64, 4);
    }
  }, {repeat: [1.6, 1.6]})})));
  const things = new Build(), post = '#c58d5e', back = -2.35;
  for (let i = -4; i <= 4; i++) things.box(0.085, 1.02, 0.085, post, [i * 0.92 + 0.46, 0.5, back]).box(0.12, 0.03, 0.12, '#e9c69c', [i * 0.92 + 0.46, 1.025, back]);
  things.box(8, 0.055, 0.12, '#d9a273', [0, 0.96, back]);
  for (const y of [0.3, 0.52, 0.74]) for (let i = -9; i < 9; i++) { // rope that sags between the posts
    const k = ((i + 0.5) * 0.46 + 0.46) / 0.92, dip = Math.abs(Math.sin(k * Math.PI)) * 0.03;
    things.tube(0.014, 0.014, 0.47, '#f3e3c8', [(i + 0.5) * 0.46, y - dip, back], [0, 0, Math.PI / 2 + Math.cos(k * Math.PI) * Math.sign(Math.sin(k * Math.PI)) * 0.06], 7);
  }
  // a surfboard, a guitar on a crate, a towel, a small table and plants
  const board = new THREE.Matrix4().compose(new THREE.Vector3(0.74, 1.02, -2.16), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.1, 0.12, -0.1)), new THREE.Vector3(1, 1, 1)), first = things.parts.length;
  things.ball(1, '#fff7e8', [0, 0, 0], [0.245, 1, 0.034], 30).ball(1, '#ff8f6b', [0, 0.02, 0.007], [0.15, 0.9, 0.032], 26).ball(1, '#4fc0c0', [0, 0.02, 0.012], [0.075, 0.84, 0.03], 22).ball(1, '#fff7e8', [0, 0.02, 0.016], [0.03, 0.8, 0.029], 18);
  for (const geometry of things.parts.slice(first)) geometry.applyMatrix4(board);
  things.soft(0.5, 0.4, 0.4, 0.02, '#d19a66', [-0.86, 0.2, -1.75], [0, 0.3, 0]);
  for (const y of [0.1, 0.2, 0.3]) things.box(0.51, 0.012, 0.41, '#a8713f', [-0.86, y, -1.75], [0, 0.3, 0]);
  guitar(things, -0.72, 0.02, -1.42, [-0.2, 0.32, 0.13]);
  things.box(0.44, 0.58, 0.02, '#ffd98c', [-0.62, 0.71, back + 0.075]).box(0.44, 0.02, 0.2, '#ffd98c', [-0.62, 0.995, back]);
  for (const [y, tone] of [[0.9, '#ff8f7a'], [0.78, '#ffffff'], [0.66, '#4fb9c4'], [0.54, '#ffffff']]) things.box(0.442, 0.05, 0.026, tone, [-0.62, y, back + 0.075]);
  things.tube(0.3, 0.3, 0.035, '#e4b483', [1.5, 0.62, -1.35], [0, 0, 0], 28).tube(0.03, 0.045, 0.6, '#b98152', [1.5, 0.3, -1.35]).tube(0.2, 0.22, 0.03, '#b98152', [1.5, 0.02, -1.35]);
  things.tube(0.045, 0.034, 0.13, '#ffb35c', [1.44, 0.7, -1.3], [0, 0, 0], 16).tube(0.005, 0.005, 0.2, '#ff6f7d', [1.46, 0.78, -1.3], [0, 0, -0.25], 6).ball(0.024, '#fff0b8', [1.49, 0.77, -1.28], [1, 1, 0.3], 10);
  for (const [x, z, seed] of [[1.12, -1.95, 4], [-1.42, -2.0, 9], [2.4, -1.6, 13], [-2.4, -1.3, 18]]) {
    things.tube(0.17, 0.125, 0.3, ['#4fa7ac', '#f2d3b0'][seed % 2], [x, 0.15, z]);
    tuft(things, x, 0.29, z, {leaves: 15, length: 0.62, width: 0.045, color: '#4f9f70', seed, up: 1.4, droop: 1.35});
  }
  // poles that carry the lights
  for (const [x, z] of [[-2.1, back], [2.1, back], [-2.1, 1.6], [2.1, 1.6]]) things.tube(0.035, 0.042, 2.75, post, [x, 1.375, z], [0, 0, 0], 10);
  scene.add(things.mesh(lambert({side: THREE.DoubleSide})));

  const lights = [], beads = new Build(), warm = ['#ffcf7a', '#ff9f80', '#fff0c4'];
  for (let row = 0; row < 2; row++) for (let i = 0; i <= 22; i++) {
    const k = i / 22, x = (k - 0.5) * 4.2, sag = Math.sin(k * Math.PI) * (0.42 + row * 0.1), y = 2.62 - sag, z = back + row * 0.75;
    lights.push([x, y, z, 0.15, warm[(i + row) % 3]]);
    beads.ball(0.02, '#fff0c8', [x, y, z], [1, 1.25, 1], 8);
  }
  const spots = [[-0.43, 2.0, -2.0, 0.095, '#ffcf7a'], [0.45, 2.05, -2.2, 0.08, '#ff9f80'], [1.25, 1.96, -1.9, 0.11, '#fff0c4'], [-1.35, 1.94, -2.1, 0.1, '#8fe0d8']];
  for (const [x, y, z, , color] of spots) lights.push([x, y, z, 0.7, color]);
  const lamps = twinkles(lights), bulbs = beads.mesh(shining(), {receive: false}), [paper, caps] = lanterns(spots);
  scene.add(lamps, bulbs, paper, caps);
  const spray = drifting(26, {area: [3.4, 2.4, 2.6], at: [0, 1.3, -1.2], size: 0.018, color: '#ffffff', strength: 0.8, fall: [0.09, 0.02, 0], sway: 0.1});
  scene.add(spray);
  const gulls = [gull([-2, 6.6, -30], 1), gull([5, 8, -38], 2), gull([0, 9.4, -46], 3)];
  scene.add(...gulls);

  return {
    looks: {
      dawn: {...SKIES.dawn, near: '#5fb0bd', deep: '#a9c4dc', foam: '#ffeef0', shine: '#ffd9c0', glint: 0.9, land: '#e6d3e2', landPower: 1.05, gulls: 0.9, lamps: 0.7, spray: 0.35, key: '#ffe6d6', keyPower: 2.3, soft: '#ffe3e4', softPower: 0.82, rim: '#ffc9ae', rimPower: 1.35, wrap: 0.6, tone: '#ffe6da', bright: 1.16},
      day: {...SKIES.day, top: '#2f86ec', mid: '#7cc8fa', near: '#1fa6b4', deep: '#2f83c9', foam: '#ffffff', shine: '#ffffff', glint: 0.7, land: '#ffffff', landPower: 1.25, gulls: 1, lamps: 0.25, spray: 0.3, key: '#fff6e6', keyPower: 2.6, soft: '#e2f1fb', softPower: 0.88, rim: '#ffffff', rimPower: 1.15, wrap: 0.55, tone: '#fffaf0', bright: 1.32},
      sunset: {...SKIES.sunset, top: '#54469c', mid: '#f3806f', low: '#ffcf7d', near: '#5d5f97', deep: '#e08a7c', foam: '#ffd9c0', shine: '#ffc070', glint: 1.5, land: '#a46f94', landPower: 1, gulls: 0.7, lamps: 1.3, spray: 0.6, key: '#ffd8b4', keyPower: 2.35, soft: '#f3c6cf', softPower: 0.74, rim: '#ff9250', rimPower: 1.95, wrap: 0.7, tone: '#ffd0ac', bright: 1.08},
      night: {...SKIES.night, mid: '#1b2f6b', low: '#4b5fa6', near: '#16305c', deep: '#2f4b8c', foam: '#7f9fd6', shine: '#cfe0ff', glint: 0.75, land: '#2c3f70', landPower: 0.9, gulls: 0, lamps: 1.9, spray: 0.4, key: '#ffe9cc', keyPower: 2.1, soft: '#bccbf0', softPower: 0.7, rim: '#ffbf7f', rimPower: 1.7, wrap: 0.65, tone: '#b9aebf', bright: 0.78},
    },
    keyAt: [1.7, 3.9, 2.5],
    wind: 1.0,
    look(now) {
      sky.look(now);
      for (const [name, value] of Object.entries({near: now.near, far: now.deep, foam: now.foam, shine: now.shine})) sea.uniforms[name].value.set(value);
      sea.uniforms.glint.value = now.glint;
      setColor(far.material, now.land, now.landPower);
      lamps.uniforms.strength.value = now.lamps;
      setColor(bulbs.material, '#ffffff', 0.62 + now.lamps * 0.35);
      setColor(paper.material, '#ffffff', 0.86 + now.lamps * 0.3);
      spray.uniforms.opacity.value = now.spray;
      for (const {material} of gulls) material.opacity = now.gulls;
    },
    step(t) {
      sky.step(t);
      for (const thing of [sea, lamps, spray, ...gulls]) thing.step(t);
    },
    dispose: () => sky.dispose(),
  };
}
