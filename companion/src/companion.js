// Puts it all together: one character, in one place, reacting to the conversation.
import * as THREE from 'three';
import {Actor} from './actor.js';
import {Body} from './body.js';
import {character} from './characters.js';
import {Director} from './director.js';
import {Face, Voice} from './face.js';
import {PLACES} from './places.js';
import {mixLooks, timeOfDay} from './scenery.js';
import {LAYER, Stage} from './stage.js';
import {V, noise, smooth} from './maths.js';

export class Companion {
  /** `who` is the character's id, `model` and `idle` the files to load. */
  static async create(canvas, {who, model, idle, place, calm = false, hour, now}) {
    const stage = new Stage(canvas, {calm}), manner = character(who);
    const world = new Companion(stage, manner, {calm, hour, now});
    world.goTo(PLACES[place] ? place : manner.place);
    world.meet(await Actor.load(model, idle));
    await stage.prepare(world.ground);
    return world;
  }

  /** `now` is the clock the voice follows, in seconds, and `hour` fixes the time of day. */
  constructor(stage, manner, {calm, hour, now = () => performance.now() / 1000}) {
    Object.assign(this, {stage, manner, calm, hour, now, clock: 0});
    const {scene} = stage;
    this.key = new THREE.DirectionalLight('#fff', 1.4);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(1024, 1024);
    Object.assign(this.key.shadow, {bias: -0.0008, normalBias: 0.012, radius: 2.2, intensity: 1});
    Object.assign(this.key.shadow.camera, {left: -1, right: 1, top: 1, bottom: -1, near: 0.5, far: 9});
    this.soft = new THREE.AmbientLight('#fff', 1);
    for (const light of [this.key, this.soft]) light.layers.enableAll();
    scene.add(this.key, this.key.target, this.soft);
  }

  /** Builds a place and removes the one before. */
  goTo(name) {
    const {scene, renderer} = this.stage;
    if (this.place) {
      this.place.dispose?.();
      scene.remove(this.ground);
      this.ground.traverse(node => {
        node.geometry?.dispose();
        for (const material of [].concat(node.material ?? [])) { material.map?.dispose(); material.dispose(); }
      });
    }
    this.ground = new THREE.Group();
    scene.add(this.ground);
    this.place = PLACES[name]({scene: this.ground, renderer});
    this.ground.traverse(node => { if (node.layers.mask === 1) node.layers.set(LAYER.place); });
    this.solid = []; // what the place's own light falls on, with its real colour
    this.ground.traverse(({material}) => { if (material?.isMeshLambertMaterial && !material.userData.own) this.solid.push([material, material.color.clone()]); });
    this.back = V(...(this.place.rimFrom ?? [-0.75, 0.5, -0.45])).normalize();
    this.placeName = name;
    this.key.position.set(...this.place.keyAt);
    this.key.target.position.set(0, 0.9, 0);
    this.light();
  }

  /** Matches the place to the time where the user is. */
  light() {
    const now = new Date(), hour = this.hour ?? now.getHours() + now.getMinutes() / 60;
    const look = mixLooks(this.place.looks, timeOfDay(hour));
    this.place.look(look);
    for (const [material, color] of this.solid) material.color.set(look.tone).multiply(color).multiplyScalar(look.bright);
    this.key.color.set(look.key);
    this.key.intensity = look.keyPower;
    this.soft.color.set(look.soft);
    this.soft.intensity = look.softPower;
    this.rim = look;
    this.actor?.rim(look.rim, look.rimPower, look.wrap);
    this.lit = this.clock;
  }

  meet(actor) {
    const {stage, manner} = this;
    this.actor = actor;
    actor.root.traverse(node => {
      node.layers.set(LAYER.people);
      if (!node.isMesh) return;
      node.castShadow = true;
      // Arms darken what they cross. Faces and hair look better without.
      node.receiveShadow = [].concat(node.material).some(({name}) => /CLOTH|Body/i.test(name)) && ![].concat(node.material).some(({name}) => /Face|Hair/i.test(name));
    });
    stage.scene.add(actor.root);
    stage.frame(actor);
    this.voice = new Voice(this.now);
    this.body = new Body(actor, manner);
    this.face = new Face(actor, manner);
    this.director = new Director({body: this.body, face: this.face, voice: this.voice, manner, stage});
    stage.onTap = part => this.director.touched(part);
    actor.rim(this.rim.rim, this.rim.rimPower, this.rim.wrap);
    this.body.step(1 / 60, {time: 0});
    actor.settle();
  }

  /**
   * Something happened in the conversation. One or more of:
   *   phase        'idle', 'connecting' or 'live'
   *   speaking     whether their reply can be heard
   *   says         the next words of the reply
   *   hears        everything the user has said so far in this turn
   *   lips         the reply's loudness every `step` seconds, heard in `delay` seconds
   *   interrupted  the user spoke over the reply
   */
  tell({phase, speaking, says, hears, lips, delay = 0, step = 0.02, interrupted}) {
    const {director, voice} = this;
    if (phase) director.setPhase(phase);
    if (speaking !== undefined) director.setSpeaking(speaking);
    if (hears) director.hear(hears);
    if (says) director.say(says);
    if (lips) voice.enqueue(delay, step, lips);
    if (interrupted) director.interrupted();
  }

  step(dt) {
    this.clock += dt;
    const {stage, place, body, face, voice, director, actor, clock} = this;
    if (clock - this.lit > 60) this.light();
    place.step(clock);
    stage.step(dt);
    actor.aimRim(this.back, stage.camera);
    const vowels = voice.step(dt), viewer = stage.camera.position;
    director.step(dt);
    const [turned, nod] = body.towards(viewer);
    body.step(dt, {time: clock * (0.85 + 0.15 * this.manner.pace), talk: voice, look: [turned + face.look.x * 0.35, nod - face.look.y * 0.3], calm: this.calm ? 0.4 : 1});
    const {gesture, stance} = body.now;
    face.step(dt, {vowels, aside: gesture?.glance ?? stance.glance, viewer});
    if (!this.calm) this.blow(place.wind ?? 0.5);
  }

  /** Follows the phone's Reduce Motion setting. */
  relax(calm) {
    this.calm = this.stage.calm = calm;
    if (calm) this.actor.wind(0, 0, 0);
  }

  /** A light breeze from the side, with a gust now and then. */
  blow(strength) {
    const t = this.clock, gust = smooth(0.25, 0.9, noise(t * 0.16 + 40)) * 2.4 + 1, flutter = 1 + noise(t * 2.1) * 0.45;
    const power = strength * gust * flutter * 0.022;
    this.actor.wind(power * (0.8 + noise(t * 0.21) * 0.6), power * 0.15, power * (noise(t * 0.33 + 9) * 0.6 - 0.35));
  }

  render(dt) { this.stage.render(dt); }

  dispose() {
    this.place.dispose?.();
    this.actor.dispose();
    this.stage.dispose();
  }
}
