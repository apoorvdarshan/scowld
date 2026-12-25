// Building blocks for places: a painted sky, merged furniture, glows, drifting particles and
// the time of day. Everything is drawn by code, so places add nothing to download.
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {clamp, hash, lerp} from './maths.js';

// ---------- time of day ----------
const HOURS = [[0, 'night'], [5, 'night'], [6.2, 'dawn'], [8, 'day'], [16.3, 'day'], [18, 'sunset'], [19.6, 'night'], [24, 'night']];

/** Which looks to mix at an hour (0-24): [before, after, how far between]. */
export function timeOfDay(hour) {
  const i = Math.max(1, HOURS.findIndex(([start]) => start > hour));
  const [[from, before], [to, after]] = [HOURS[i - 1], HOURS[i]];
  return [before, after, before === after ? 0 : clamp((hour - from) / (to - from))];
}

/** Mixes one palette per time of day into the one for now. Colours and numbers both work. */
export function mixLooks(looks, [before, after, k]) {
  const a = looks[before], b = looks[after], out = {};
  for (const key of Object.keys(looks.day)) {
    const from = a[key] ?? looks.day[key], to = b[key] ?? looks.day[key];
    out[key] = typeof from === 'number' ? lerp(from, to, k) : new THREE.Color(from).lerp(new THREE.Color(to), k);
  }
  return out;
}

// ---------- sky ----------
const NOISE = `
  float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
  float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}`;
const ACROSS = 2.1, UPWARDS = 0.72, BELOW = 0.03; // how much of the sky the painted clouds cover, in radians

/** Clouds are painted once into a texture, so the sky costs a phone almost nothing. */
export class Sky {
  constructor(renderer, {cover = 0.5, soft = 0.2, scale = 2.2, seed = 0, sun = [-0.5, 0.35, -1], drift = 0.0011, size = 4096} = {}) {
    const width = Math.min(size, renderer.capabilities.maxTextureSize), height = width / 4;
    this.target = new THREE.WebGLRenderTarget(width, height, {format: THREE.RGFormat, depthBuffer: false, wrapS: THREE.MirroredRepeatWrapping, generateMipmaps: false});
    const towards = new THREE.Vector3(...sun).normalize();
    const paint = new THREE.ShaderMaterial({
      uniforms: {cover: {value: cover}, soft: {value: soft}, size: {value: scale}, seed: {value: seed}, sun: {value: towards}},
      vertexShader: 'varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `uniform float cover,soft,size,seed;uniform vec3 sun;varying vec2 at;${NOISE}
        float den(vec3 r){vec3 p=r*size+seed;p.y*=1.9;float big=n(p*.7+3.);return fb(p+fb(p*1.7)*.55)*.72+big*.42;}
        void main(){float yaw=(at.x-.5)*${ACROSS.toFixed(3)},up=at.y*${(UPWARDS + BELOW).toFixed(3)}-${BELOW.toFixed(3)};vec3 r=vec3(sin(yaw)*cos(up),sin(up),-cos(yaw)*cos(up));
        float a=den(r),b=den(normalize(r+(sun-r)*.09+vec3(0,.05,0)));float m=smoothstep(1.-cover,1.-cover+soft,a)*smoothstep(-.01,.09,up)*smoothstep(1.,.86,at.y);
        float lit=clamp(.55+(a-b)*4.2,0.,1.);lit=mix(lit,smoothstep(.35,.62,lit),.65);gl_FragColor=vec4(lit,m,0.,1.);}`,
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), paint), before = renderer.getRenderTarget();
    quad.frustumCulled = false;
    renderer.setRenderTarget(this.target);
    renderer.render(new THREE.Scene().add(quad), new THREE.Camera());
    renderer.setRenderTarget(before);
    paint.dispose();
    quad.geometry.dispose();

    const color = () => ({value: new THREE.Color()});
    this.uniforms = {clouds: {value: this.target.texture}, top: color(), mid: color(), low: color(), cloud: color(), shade: color(), glow: color(), sun: {value: towards}, glare: {value: 0}, stars: {value: 0}, haze: {value: 0.2}, shift: {value: 0}, time: {value: 0}};
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(150, 48, 32), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.uniforms,
      vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D clouds;uniform vec3 top,mid,low,cloud,shade,glow,sun;uniform float glare,stars,haze,shift,time;varying vec3 d;
        float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
        void main(){vec3 r=normalize(d);float y=r.y;vec3 c=mix(low,mid,smoothstep(-.05,.2,y));c=mix(c,top,smoothstep(.12,.7,y));
        if(stars>0.){vec3 g=r*190.,q=floor(g);float s=h(q),near=length(fract(g)-.5);c+=step(.9972,s)*smoothstep(.45,.05,near)*stars*(.45+.55*sin(time*(1.+3.*h(q+5.))+s*900.))*smoothstep(.02,.25,y)*1.4;}
        float sd=max(dot(r,sun),0.);c+=glow*glare*(pow(sd,900.)*3.+pow(sd,18.)*.35+pow(sd,4.)*.16);
        vec2 at=vec2(atan(r.x,-r.z)/${ACROSS.toFixed(3)}+.5,(asin(clamp(y,-1.,1.))+${BELOW.toFixed(3)})/${(UPWARDS + BELOW).toFixed(3)});
        if(at.y>0.&&at.y<1.&&r.z<.2){vec2 near=texture2D(clouds,vec2(at.x+shift,at.y)).rg;vec3 l=mix(shade,cloud,near.r)+glow*glare*pow(sd,6.)*.3;c=mix(c,l,near.g);}
        c=mix(c,low,haze*smoothstep(.16,-.02,y));gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        }`,
    }));
    this.mesh.renderOrder = -10;
    this.mesh.frustumCulled = false;
    this.drift = drift;
  }

  look({top, mid, low, cloud, shade, glow, glare = 0, stars = 0, haze = 0.2}) {
    const u = this.uniforms;
    for (const [name, value] of Object.entries({top, mid, low, cloud, shade, glow})) u[name].value.set(value);
    Object.assign(u.glare, {value: glare});
    u.stars.value = stars;
    u.haze.value = haze;
  }

  step(t) {
    this.uniforms.time.value = t;
    this.uniforms.shift.value = t * this.drift;
  }

  dispose() { this.target.dispose(); }
}

/** Skies most places share. */
export const SKIES = {
  dawn: {top: '#6d8fd6', mid: '#f3b9c6', low: '#ffe6c4', cloud: '#fff2ec', shade: '#bb9fc9', glow: '#ffd9b0', glare: 0.7, stars: 0, haze: 0.3},
  day: {top: '#3c8ff0', mid: '#8fcdf8', low: '#e9f6fc', cloud: '#ffffff', shade: '#a5c0e6', glow: '#fff4d6', glare: 0.45, stars: 0, haze: 0.25},
  sunset: {top: '#4b4aa6', mid: '#f28b7c', low: '#ffd28c', cloud: '#ffdcc4', shade: '#a5648f', glow: '#ffb56b', glare: 0.95, stars: 0.05, haze: 0.35},
  night: {top: '#070b26', mid: '#1c2456', low: '#4c4284', cloud: '#525e9c', shade: '#151b3e', glow: '#aebcff', glare: 0.12, stars: 1, haze: 0.3},
};

// ---------- solid things ----------
/** Collects simple shapes and turns them into one mesh, so a whole room is one draw call. */
export class Build {
  constructor() { this.parts = []; }

  add(geometry, color, at = [0, 0, 0], turned = [0, 0, 0], size = [1, 1, 1]) {
    const matrix = new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turned)), new THREE.Vector3(...size));
    geometry.applyMatrix4(matrix);
    const count = geometry.attributes.position.count, {r, g, b} = new THREE.Color(color), colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) colors.set([r, g, b], i * 3);
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    if (!geometry.index) geometry.setIndex([...Array(count).keys()]);
    this.parts.push(geometry);
    return this;
  }

  box(w, h, d, color, at, turned) { return this.add(new THREE.BoxGeometry(w, h, d), color, at, turned); }
  tube(top, bottom, height, color, at, turned, sides = 20) { return this.add(new THREE.CylinderGeometry(top, bottom, height, sides), color, at, turned); }
  ball(radius, color, at, size, detail = 16) { return this.add(new THREE.SphereGeometry(radius, detail, Math.ceil(detail * 0.75)), color, at, [0, 0, 0], size); }
  ring(radius, thick, color, at, turned, arc) { return this.add(new THREE.TorusGeometry(radius, thick, 10, 32, arc), color, at, turned); }
  sheet(w, h, color, at, turned) { return this.add(new THREE.PlaneGeometry(w, h), color, at, turned); }

  /** A box with soft edges, for cushions and furniture. */
  soft(w, h, d, radius, color, at, turned) {
    const shape = new THREE.BoxGeometry(w, h, d, 6, 6, 6), {position, normal} = shape.attributes, point = new THREE.Vector3(), inner = new THREE.Vector3();
    const half = new THREE.Vector3(w, h, d).multiplyScalar(0.5).subScalar(radius);
    for (let i = 0; i < position.count; i++) {
      point.fromBufferAttribute(position, i);
      // Spread the points into the corners, then round them.
      for (const [axis, size] of [['x', w], ['y', h], ['z', d]]) {
        const k = point[axis] / (size / 2), away = Math.abs(k);
        point[axis] = Math.sign(k) * (away > 0.34 ? size / 2 - radius * (1 - (away - 0.34) / 0.66) : away / 0.34 * (size / 2 - radius));
      }
      inner.copy(point).clamp(half.clone().negate(), half);
      point.sub(inner).normalize();
      normal.setXYZ(i, point.x, point.y, point.z);
      point.multiplyScalar(radius).add(inner);
      position.setXYZ(i, point.x, point.y, point.z);
    }
    return this.add(shape, color, at, turned);
  }

  mesh(material = new THREE.MeshLambertMaterial({vertexColors: true}), {cast = false, receive = true} = {}) {
    const mesh = new THREE.Mesh(mergeGeometries(this.parts), material);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    this.parts = [];
    return mesh;
  }
}

/** Things that shine by themselves: lamps, screens, signs. */
export const shining = (options = {}) => new THREE.MeshBasicMaterial({vertexColors: true, ...options});

export function drawn(width, height, draw, {repeat, srgb = true} = {}) {
  const canvas = document.createElement('canvas');
  Object.assign(canvas, {width, height});
  draw(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  if (srgb) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  if (repeat) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(...repeat);
  }
  return texture;
}

/** Brush strokes, so large flat walls look painted instead of plastic. */
export const strokes = (spread = 10, repeat = [2, 2], seed = 1) => drawn(256, 256, (g, w, h) => {
  g.fillStyle = '#fff';
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) {
    const light = 100 - hash(i + seed) * spread;
    g.fillStyle = `hsla(0,0%,${light}%,.3)`;
    g.save();
    g.translate(hash(i * 5 + seed) * w, hash(i * 7 + seed) * h);
    g.rotate((hash(i * 11) - 0.5) * 0.5);
    g.fillRect(-34, -4, 34 + 50 * hash(i * 2), 3 + 9 * hash(i * 9));
    g.restore();
  }
}, {repeat});

let softDot;
const dot = () => softDot ??= drawn(128, 128, (g, w) => {
  const shade = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  for (const [at, alpha] of [[0, 1], [0.25, 0.45], [0.6, 0.1], [1, 0]]) shade.addColorStop(at, `rgba(255,255,255,${alpha})`);
  g.fillStyle = shade;
  g.fillRect(0, 0, w, w);
});

/** A soft glow that always faces the camera. */
export function halo(color, size, strength = 1) {
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({map: dot(), color: new THREE.Color(color).multiplyScalar(strength), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false}));
  sprite.scale.setScalar(size);
  return sprite;
}

/** Many small lights that twinkle, as one draw call. `lights` is a list of [x, y, z, size, color]. */
export function twinkles(lights, strength = 1) {
  const geometry = new THREE.BufferGeometry(), colors = lights.flatMap(light => new THREE.Color(light[4]).toArray());
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(lights.flatMap(light => light.slice(0, 3)), 3));
  geometry.setAttribute('size', new THREE.Float32BufferAttribute(lights.map(light => light[3]), 1));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const uniforms = {time: {value: 0}, strength: {value: strength}, tall: {value: 1000}, map: {value: dot()}};
  const points = new THREE.Points(geometry, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms, vertexColors: true,
    vertexShader: `attribute float size;uniform float time,strength,tall;varying vec3 tone;
      void main(){float own=fract(sin(dot(position,vec3(12.9,78.2,37.7)))*43758.5);tone=color*strength*(.72+.28*sin(time*(1.2+own*2.)+own*40.));
      vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=size*tall*projectionMatrix[1][1]*.5/-p.z;}`,
    fragmentShader: 'uniform sampler2D map;varying vec3 tone;void main(){gl_FragColor=vec4(tone*texture2D(map,gl_PointCoord).a,1.);\n#include <colorspace_fragment>\n}',
  }));
  points.frustumCulled = false;
  points.onBeforeRender = renderer => { uniforms.tall.value = renderer.domElement.height; };
  points.step = t => { uniforms.time.value = t; };
  points.uniforms = uniforms;
  return points;
}

/** Dust, petals, snow, rain or sparks. The phone's graphics chip moves them all. */
export function drifting(count, {area = [4, 3, 3], at = [0, 1.4, 0], size = 0.03, stretch = 1, color = '#fff', strength = 1, fall = [0, 0.1, 0], sway = 0.2, map, glow = true, spin = 0, opacity = 1} = {}) {
  const quad = new THREE.PlaneGeometry(1, 1), geometry = new THREE.InstancedBufferGeometry();
  geometry.index = quad.index;
  geometry.setAttribute('position', quad.attributes.position);
  geometry.setAttribute('uv', quad.attributes.uv);
  geometry.setAttribute('seed', new THREE.InstancedBufferAttribute(Float32Array.from({length: count * 4}, (_, i) => hash(i * 7.13 + 3.7)), 4));
  geometry.instanceCount = count;
  const uniforms = {
    time: {value: 0}, area: {value: new THREE.Vector3(...area)}, middle: {value: new THREE.Vector3(...at)}, fall: {value: new THREE.Vector3(...fall)}, sway: {value: sway}, size: {value: size}, stretch: {value: stretch}, spin: {value: spin},
    color: {value: new THREE.Color(color).multiplyScalar(strength)}, opacity: {value: opacity}, map: {value: map ?? dot()},
  };
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: glow ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms,
    vertexShader: `attribute vec4 seed;uniform float time,sway,size,spin,stretch;uniform vec3 area,middle,fall;varying vec2 at;varying float shade;
      void main(){at=uv;vec3 p=mod(seed.xyz*area+fall*time*(.6+.8*seed.w),area)-area*.5+middle;
      p.x+=sin(time*(.6+seed.x)+seed.y*30.)*sway;p.z+=cos(time*.7+seed.z*30.)*sway*.5;
      float s=size*(.5+seed.w);vec3 q=vec3(position.x*s,position.y*s*stretch,0.);shade=1.;
      if(spin>0.){float a=time*spin*(.4+seed.x)+seed.y*6.3,b=time*spin*(.3+seed.z)+seed.w*6.3;q=vec3(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a),0.);q=vec3(q.x*cos(b),q.y,q.x*sin(b));shade=.82+.18*abs(cos(b));gl_Position=projectionMatrix*modelViewMatrix*vec4(p+q,1.);}
      else gl_Position=projectionMatrix*(modelViewMatrix*vec4(p,1.)+vec4(q,0.));}`,
    fragmentShader: `uniform sampler2D map;uniform vec3 color;uniform float opacity;varying vec2 at;varying float shade;void main(){vec4 t=texture2D(map,at);${glow ? 'gl_FragColor=vec4(color*t.a*opacity,1.);' : 'gl_FragColor=vec4(color*t.rgb*shade,t.a*opacity);'}
      #include <colorspace_fragment>
      }`,
  }));
  mesh.frustumCulled = false;
  mesh.step = t => { uniforms.time.value = t; };
  mesh.uniforms = uniforms;
  return mesh;
}

/** Cloth that sways: curtains and flags. Pinned along the top edge. */
export function curtain(width, height, color, {folds = 9, depth = 0.028, sway = 0.02, opacity = 1} = {}) {
  const uniforms = {time: {value: 0}, sway: {value: sway}};
  const material = new THREE.MeshLambertMaterial({color, side: THREE.DoubleSide, transparent: opacity < 1, opacity});
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = 'uniform float time,sway;\n' + shader.vertexShader
      .replace('#include <beginnormal_vertex>', `float x=uv.x*${(folds * Math.PI * 2).toFixed(2)},down=1.-uv.y;vec3 objectNormal=normalize(vec3(-cos(x)*${(depth * folds * 6.28 / width * 0.5).toFixed(3)},0.,1.));`)
      .replace('#include <begin_vertex>', `vec3 transformed=position;transformed.z+=sin(x)*${depth.toFixed(3)}*(.6+.4*down)+sin(time*.9+uv.x*3.)*sway*down*down;transformed.x+=sin(time*.7+uv.y*2.)*sway*.6*down*down;`);
  };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height, folds * 8, 10), material);
  mesh.step = t => { uniforms.time.value = t; };
  mesh.receiveShadow = true;
  return mesh;
}

/** A city: boxes whose windows are drawn by the graphics chip and light up at night. */
export function skyline(buildings) {
  const parts = new Build();
  const sizes = [];
  for (const [x, z, width, height, turned = 0, base = -12] of buildings) {
    const box = new THREE.BoxGeometry(width, height, width), {uv, normal} = box.attributes, seed = hash(x * 3.1 + z * 7.7);
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.round(width * 2.2), uv.getY(i) * Math.round(height * 1.5));
    for (let i = 0; i < uv.count; i++) sizes.push(seed, Math.abs(normal.getY(i)) > 0.5 ? 0 : 1);
    parts.add(box, '#fff', [x, base + height / 2, z], [0, turned, 0]);
  }
  const mesh = parts.mesh(new THREE.ShaderMaterial());
  mesh.geometry.setAttribute('own', new THREE.Float32BufferAttribute(sizes, 2));
  const uniforms = {wall: {value: new THREE.Color()}, haze: {value: new THREE.Color()}, glass: {value: new THREE.Color()}, lit: {value: 0}, far: {value: 60}};
  mesh.material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: 'attribute vec2 own;varying vec2 at,o;varying float away,side;void main(){at=uv;o=own;side=.82+.18*normalize(mat3(modelMatrix)*normal).x;vec4 p=modelViewMatrix*vec4(position,1.);away=-p.z;gl_Position=projectionMatrix*p;}',
    fragmentShader: `uniform vec3 wall,haze,glass;uniform float lit,far;varying vec2 at,o;varying float away,side;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec3 c=wall*side*(.88+.24*o.x);vec2 cell=floor(at),in1=fract(at);float r=h(cell+o.x*91.);
      float pane=o.y*smoothstep(.16,.2,in1.x)*smoothstep(.84,.8,in1.x)*smoothstep(.2,.26,in1.y)*smoothstep(.8,.74,in1.y);
      c=mix(c,glass*side,pane*.55);vec3 lamp=mix(vec3(1.,.72,.36),mix(vec3(.55,.8,1.),vec3(1.,.55,.85),step(.5,h(cell+7.))),step(.74,h(cell+o.x*3.+2.)));
      c+=lamp*pane*step(.52,r)*(.35+.65*h(cell+4.))*lit;c=mix(c,haze,clamp((away-8.)/far,0.,.86));gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`,
  });
  mesh.uniforms = uniforms;
  mesh.receiveShadow = false;
  return mesh;
}

/** Moves a texture's brightness between places' looks. */
export const setColor = (material, color, strength = 1) => material.color.set(color).multiplyScalar(strength);
