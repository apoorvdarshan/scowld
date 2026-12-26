import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {Quaternion} from 'three';
import {BUNDLE, outdated} from '../build.mjs';
import {CHARACTERS, character} from '../src/characters.js';
import {ACTS, Director, REACTIONS} from '../src/director.js';
import {MOODS, Voice, mouthOpen, vowelsOf} from '../src/face.js';
import {GESTURES, HANDS, STANCES} from '../src/gestures.js';
import {chance, seed} from '../src/maths.js';
import {Rig, angles, rotation} from '../src/rig.js';
import {RULES} from '../src/words.js';

// ---------- names ----------
test('everything a character may do exists', () => {
  const known = name => assert.ok(GESTURES[name] || name === 'angry', `no gesture called ${name}`); // "angry" is a stance
  for (const {feel, play} of [...Object.values(ACTS), ...Object.values(REACTIONS)]) {
    assert.ok(MOODS[feel], `no mood called ${feel}`);
    play.forEach(known);
  }
  for (const {name} of RULES) assert.ok(ACTS[name], `nobody acts on "${name}"`);
  for (const id of CHARACTERS) {
    const {stands, idles, talks, swaps, rest} = character(id);
    assert.ok(MOODS[rest], rest);
    for (const stance of Object.values(stands).flat()) assert.ok(STANCES[stance], `no stance called ${stance}`);
    [...idles, ...talks, ...Object.keys(swaps), ...Object.values(swaps).flat()].forEach(known);
  }
});

test('gestures only use hand shapes that exist', () => {
  const during = {left: 1, size: 1, bounce: 1, talk: {beat: 0, level: 0}};
  for (const [name, {move, lasts}] of [...Object.entries(GESTURES), ...Object.entries(STANCES)]) {
    const pose = move((lasts ?? 2) / 2, during);
    for (const side of ['left', 'right']) {
      const hand = pose[side]?.hand;
      if (typeof hand === 'string') assert.ok(HANDS[hand], `${name} wants the hand "${hand}"`);
      if (pose[side]) assert.ok(pose[side].at.every(Number.isFinite), name);
    }
  }
});

// ---------- arms ----------
test('joint angles turn back into the same rotation', () => {
  seed(9);
  for (const bone of ['leftUpperArm', 'rightLowerArm', 'leftHand']) for (let i = 0; i < 200; i++) {
    const q = new Quaternion(chance() - 0.5, chance() - 0.5, chance() - 0.5, chance() - 0.5).normalize();
    assert.ok(q.angleTo(rotation(bone, angles(bone, q))) < 1e-4, `${bone} ${q.toArray()}`);
  }
});

test('a wrist never bends further than a person can', () => {
  seed(9);
  const rig = Object.create(Rig.prototype), most = 70 * Math.PI / 180;
  for (const s of [1, -1]) for (let i = 0; i < 300; i++) {
    const wanted = new Quaternion(chance() - 0.5, chance() - 0.5, chance() - 0.5, chance() - 0.5).normalize();
    const [, y, z] = angles('Hand', rig.wrist(s, wanted));
    assert.ok(Math.abs(y) < most / 2 && Math.abs(z) < most, `${y} ${z}`);
  }
});

// ---------- the mouth ----------
/** Speaks `text` over `levels` and returns how far the mouth was open in each 60th of a second. */
function speak(text, levels, seconds) {
  let clock = 0;
  const voice = new Voice(() => clock), open = [];
  voice.enqueue(0, 0.02, levels);
  voice.say(text);
  for (; clock < seconds; clock += 1 / 60) open.push(mouthOpen(voice.step(1 / 60)));
  return open;
}

test('the mouth opens with the voice and closes in silence', () => {
  const levels = [...Array(25).fill(0.6), ...Array(25).fill(0), ...Array(25).fill(0.6)]; // half a second each
  const open = speak('Aha ... aha', levels, 2), most = (from, to) => Math.max(...open.slice(from * 60, to * 60)), least = (from, to) => Math.min(...open.slice(from * 60, to * 60));
  assert.ok(most(0, 0.5) > 0.4, 'open while speaking');
  assert.ok(least(0.75, 0.95) < 0.05, 'closed in the pause');
  assert.ok(most(1, 1.5) > 0.4, 'open again');
  assert.ok(open.at(-1) < 0.05, 'closed at the end');
});

test('knows the vowels of many languages', () => {
  for (const [text, vowels] of Object.entries({'Hello you': 'EOO', 'año': 'AO', 'こんにちは': 'OIIA', 'カタ': 'AA', '안녕': 'AEO', 'привет': 'IE'})) {
    const found = vowelsOf(text).join('');
    if (text === '안녕') assert.equal(found[0], 'A');
    else assert.equal(found, vowels, text);
  }
});

// ---------- behaviour ----------
/** A director with nobody to direct: remembers what it asked for. */
function directing(id = 'bella') {
  seed(3);
  const done = [], feelings = [];
  const body = {
    clock: 0, gesture: null, stance: {name: 'sides'},
    get busy() { return this.gesture !== null; },
    play(name) { this.gesture = {name, until: this.clock + GESTURES[name].lasts}; done.push(name); return GESTURES[name].lasts; },
    stand(name) { this.stance = {name}; }, rest() { this.gesture = null; },
  };
  const face = {mood: {name: 'calm'}, feel(name) { this.mood = {name}; feelings.push(name); }, glanceAt() {}, winking() {}};
  const voice = {talking: false, level: 0, pace: 0.06, coming: () => false, say: () => 0, finish() {}, clear() {}};
  const director = new Director({body, face, voice, manner: character(id), stage: {zoom() {}}});
  const wait = seconds => { for (let t = 0; t < seconds; t += 1 / 30) { body.clock += 1 / 30; if (body.gesture?.until <= body.clock) body.gesture = null; director.step(1 / 30); } };
  return {director, body, face, done, feelings, wait};
}

test('waves hello when a conversation starts', () => {
  for (const id of CHARACTERS) {
    const {director, done, feelings} = directing(id);
    director.setPhase('connecting');
    director.setPhase('live');
    assert.ok(['wave', 'hi', 'peace'].includes(done.at(-1)), `${id}: ${done.at(-1)}`);
    assert.equal(feelings.at(-1), 'happy');
  }
});

test('acts on what is said, when it is said', () => {
  const {director, feelings, wait} = directing();
  director.setPhase('live');
  wait(4);
  director.setSpeaking(true);
  director.say('Haha, that is so funny! ');
  assert.notEqual(feelings.at(-1), 'joy');
  wait(0.5);
  assert.equal(feelings.at(-1), 'joy');
});

test('is careful with someone who is sad', () => {
  const cheerful = ['cheer', 'clap', 'peace', 'yes', 'flex', 'laugh', 'thumbsUp', 'sway'];
  for (const id of CHARACTERS) {
    const {director, done, feelings, wait} = directing(id);
    director.setPhase('live');
    wait(4);
    director.hear('I feel so sad and lonely today.');
    assert.equal(feelings.at(-1), 'worried');
    const before = done.length;
    director.setSpeaking(true);
    for (const reply of ['That sounds really tough. ', 'You can do this. ', 'I am so proud of you! ']) { director.say(reply); wait(4); }
    for (const name of done.slice(before)) assert.ok(!cheerful.includes(name), `${id} did "${name}"`);
  }
});

test('stops when interrupted', () => {
  const {director, body, face, wait} = directing();
  director.setPhase('live');
  director.setSpeaking(true);
  director.say('Yay, that is amazing! ');
  wait(0.4);
  assert.ok(body.gesture);
  director.interrupted();
  assert.equal(body.gesture, null);
  assert.equal(director.speaking, false);
  assert.equal(face.mood.name, 'curious');
});

test('never stands still for long', () => {
  for (const id of CHARACTERS) {
    const {done, wait} = directing(id);
    wait(60);
    assert.ok(done.length >= 4, `${id} moved ${done.length} times in a minute`);
    assert.ok(new Set(done).size >= 3, `${id} only did ${[...new Set(done)]}`);
  }
});

// ---------- what ships ----------
test('the app has the latest page', async () => {
  assert.deepEqual(await outdated(), [], 'run "npm run build"');
});

test('every character has a model that may be used and shared in an app', () => {
  assert.deepEqual(fs.readdirSync(path.join(BUNDLE, 'vrm')).sort(), CHARACTERS.map(id => `${id}.vrm`).sort());
  for (const id of CHARACTERS) {
    const file = fs.readFileSync(path.join(BUNDLE, `vrm/${id}.vrm`));
    const {extensions} = JSON.parse(file.toString('utf8', 20, 20 + file.readUInt32LE(12)));
    const {meta} = extensions.VRM ?? extensions.VRMC_vrm;
    if (extensions.VRM) {
      assert.equal(meta.allowedUserName, 'Everyone', id);
      assert.equal(meta.commercialUssageName, 'Allow', id);
      if (meta.licenseName === 'Other') assert.match(meta.otherLicenseUrl, /corporate_commercial_use=allow.*modification=allow.*redistribution=allow/, id);
      else assert.match(meta.licenseName, /^CC0$|^CC_BY$/, id);
    } else {
      assert.equal(meta.avatarPermission, 'everyone', id);
      assert.equal(meta.commercialUsage, 'corporation', id);
      assert.equal(meta.allowRedistribution, true, id);
    }
  }
});
