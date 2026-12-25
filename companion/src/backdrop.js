// Draws the place behind the character: small, soft like a portrait photo, and with a glow
// around bright lights. That is cheaper than drawing it sharp, and it keeps the eye on her.
import * as THREE from 'three';
import {clamp} from './maths.js';

const HEIGHT = 896; // pixels, whatever the screen: a phone shows it at half its own resolution
const FULL = 'varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,1.,1.);}';

/** The last step for every pixel: a little richer, and never burnt out. */
export const FINISH = `
  vec3 finish(vec3 c,float rich){
    c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,rich),0.);
    float top=max(c.r,max(c.g,c.b));
    if(top>.74){float kept=.74+.26*(1.-exp((.74-top)/.26));c=mix(c*kept/top,vec3(kept),smoothstep(1.2,5.,top)*.8);}
    return c;
  }
`;

const pass = (uniforms, fragment) => {
  const values = Object.fromEntries(Object.entries(uniforms).map(([name, value]) => [name, {value}]));
  const material = new THREE.ShaderMaterial({uniforms: values, vertexShader: FULL, fragmentShader: `varying vec2 at;${fragment}`, depthTest: false, depthWrite: false});
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  return {mesh, scene: new THREE.Scene().add(mesh), set: values};
};

export class Backdrop {
  constructor(renderer) {
    this.renderer = renderer;
    this.blur = 1.6; // 0 is sharp, 3 very soft
    this.camera = new THREE.Camera();
    const target = depthBuffer => new THREE.WebGLRenderTarget(1, 1, {type: THREE.HalfFloatType, depthBuffer, generateMipmaps: false});
    this.sharp = target(true);
    this.down = [0, 1, 2].map(() => target(false)); // a half, a quarter and an eighth of its size
    this.up = [0, 1].map(() => target(false));
    this.shrink = pass({from: null, step: new THREE.Vector2()}, `uniform sampler2D from;uniform vec2 step;
      void main(){gl_FragColor=(texture2D(from,at)*4.+texture2D(from,at+step)+texture2D(from,at-step)+texture2D(from,at+vec2(step.x,-step.y))+texture2D(from,at+vec2(-step.x,step.y)))/8.;}`);
    this.grow = pass({from: null, under: null, share: 1, step: new THREE.Vector2()}, `uniform sampler2D from,under;uniform float share;uniform vec2 step;
      void main(){vec4 c=texture2D(from,at+vec2(-2.*step.x,0.))+texture2D(from,at+vec2(2.*step.x,0.))+texture2D(from,at+vec2(0.,2.*step.y))+texture2D(from,at-vec2(0.,2.*step.y));
      c+=2.*(texture2D(from,at+step)+texture2D(from,at-step)+texture2D(from,at+vec2(step.x,-step.y))+texture2D(from,at+vec2(-step.x,step.y)));gl_FragColor=mix(texture2D(under,at),c/12.,share);}`);
    /** Shown on screen before the character. */
    this.picture = pass({sharp: this.sharp.texture, soft: this.up[0].texture, share: 1}, `uniform sampler2D sharp,soft;uniform float share;${FINISH}
      void main(){vec3 blurred=texture2D(soft,at).rgb,c=mix(texture2D(sharp,at).rgb,blurred,share);c+=max(blurred-.85,0.)*.55;
      vec2 out1=(at-vec2(.5,.56))*vec2(1.05,.92);c*=1.-smoothstep(.16,.62,dot(out1,out1))*.42;gl_FragColor=vec4(finish(c,1.03),1.);
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;}`);
    this.picture.mesh.renderOrder = -1000;
  }

  /** Its colours, softened, for the light on the character's edges. */
  get colors() { return this.up[0].texture; }

  size(aspect) {
    const height = HEIGHT, width = Math.min(2048, Math.round(height * aspect));
    if (this.sharp.width === width) return;
    this.sharp.setSize(width, height);
    this.down.forEach((target, i) => target.setSize(Math.ceil(width / 2 ** (i + 1)), Math.ceil(height / 2 ** (i + 1))));
    this.up.forEach((target, i) => target.setSize(Math.ceil(width / 2 ** (i + 1)), Math.ceil(height / 2 ** (i + 1))));
  }

  run({scene, set}, to, values) {
    for (const [name, value] of Object.entries(values)) set[name].value = value;
    set.step.value.set(0.5 / to.width, 0.5 / to.height);
    this.renderer.setRenderTarget(to);
    this.renderer.render(scene, this.camera);
  }

  /** Starts compiling everything `draw` needs. */
  compile(place, camera, scene) {
    const {renderer, sharp, up, shrink, grow} = this;
    renderer.setRenderTarget(sharp);
    const jobs = [renderer.compileAsync(place, camera, scene)];
    renderer.setRenderTarget(up[0]);
    for (const {scene: own} of [shrink, grow]) jobs.push(renderer.compileAsync(own, this.camera));
    renderer.setRenderTarget(null);
    return jobs;
  }

  draw(scene, camera) {
    const {renderer, sharp, down, up, shrink, grow, blur} = this;
    renderer.setRenderTarget(sharp);
    renderer.render(scene, camera);
    down.forEach((target, i) => this.run(shrink, target, {from: (down[i - 1] ?? sharp).texture}));
    // How far the blur spreads depends on how much of the smaller pictures is let through.
    this.run(grow, up[1], {from: down[2].texture, under: down[1].texture, share: clamp(blur - 1.4)});
    this.run(grow, up[0], {from: up[1].texture, under: down[0].texture, share: clamp(blur - 0.6)});
    this.picture.set.share.value = clamp(blur);
    renderer.setRenderTarget(null);
  }

  dispose() { for (const target of [this.sharp, ...this.down, ...this.up]) target.dispose(); }
}
