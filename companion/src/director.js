// Decides what the character does: how they stand, which gesture comes next, how they feel
// and how close the camera is. It never touches the model itself.
import {GESTURES} from './gestures.js';
import {COMPLIMENT, Sentences, meaning} from './words.js';
import {between, chance, pick} from './maths.js';

/** What each meaning looks like: a feeling, gestures to choose from, and a camera move. */
export const ACTS = {
  laugh: {feel: 'joy', play: ['giggle', 'laugh']},
  night: {feel: 'sleepy', play: ['hi', 'wave'], strength: 0.6, zoom: 1.08},
  bye: {feel: 'happy', play: ['wave', 'hi']},
  hello: {feel: 'happy', play: ['wave', 'hi']},
  kidding: {feel: 'smug', play: ['shrug', 'lean', 'giggle'], wink: true},
  jealous: {feel: 'jealous', play: ['pout'], lasts: 4},
  love: {feel: 'love', play: ['heart', 'blush', 'me'], zoom: 1.16, lasts: 5},
  shy: {feel: 'shy', play: ['shy', 'blush', 'neck'], zoom: 1.12, lasts: 4.5},
  sorry: {feel: 'worried', play: ['comfort', 'bow', 'shy']},
  sad: {feel: 'sad', play: ['comfort', 'sigh'], zoom: 1.12, lasts: 5, strength: 0.85},
  comfort: {feel: 'love', play: ['comfort', 'offer', 'me'], zoom: 1.1, strength: 0.6, lasts: 4.5},
  courage: {feel: 'happy', play: ['yes', 'flex', 'cheer']},
  great: {feel: 'excited', play: ['cheer', 'clap', 'yes', 'peace']},
  wow: {feel: 'surprised', play: ['gasp', 'open'], lasts: 2.2, zoom: 1.06},
  thanks: {feel: 'happy', play: ['bow', 'me', 'comfort']},
  angry: {feel: 'angry', play: ['angry'], lasts: 3.5},
  sleepy: {feel: 'sleepy', play: ['yawn', 'stretch'], lasts: 4.5},
  unsure: {feel: 'thinking', play: ['shrug'], strength: 0.7, lasts: 2.4},
  think: {feel: 'thinking', play: ['think'], lasts: 3},
  idea: {feel: 'curious', play: ['idea', 'lean', 'precise']},
  secret: {feel: 'smug', play: ['lean', 'listen'], zoom: 1.2, lasts: 4},
  careful: {feel: 'serious', play: ['scold', 'precise'], strength: 0.6},
  music: {feel: 'happy', play: ['sway'], lasts: 5},
  salute: {feel: 'smug', play: ['salute', 'thumbsUp']},
  yes: {feel: 'happy', play: ['nod', 'nod', 'nod', 'thumbsUp'], strength: 0.7},
  no: {feel: 'serious', play: ['shake', 'stop'], strength: 0.45, lasts: 1.8},
};

/** Gestures of the head alone: anything else may take over from them. */
const SMALL = new Set(['nod', 'tilt', 'shake', 'look', 'sigh']);
/** What happens instead while the user is having a hard time. */
const GENTLE = {thumbsUp: 'nod', cheer: 'comfort', clap: 'nod', peace: 'nod', yes: 'nod', flex: 'offer', laugh: 'giggle', sway: 'tilt'};
/** Gestures that look alike, so one shouldn't follow the other. */
const KIND = {hi: 'wave', flex: 'yes', me: 'comfort', open: 'offer'};

/** How they take what the user says, while still listening. */
export const REACTIONS = {
  laugh: {feel: 'joy', play: ['giggle']}, hello: {feel: 'happy', play: ['wave', 'hi']}, bye: {feel: 'worried', play: ['wave', 'hi'], strength: 0.4},
  love: {feel: 'shy', play: ['blush', 'shy', 'heart'], zoom: 1.1}, sad: {feel: 'worried', play: ['tilt', 'comfort'], zoom: 1.1, lasts: 8}, angry: {feel: 'worried', play: ['nod', 'tilt'], lasts: 7},
  sorry: {feel: 'calm', play: ['shake', 'tilt']}, great: {feel: 'excited', play: ['clap', 'yes']}, wow: {feel: 'happy', play: ['giggle', 'nod']}, thanks: {feel: 'happy', play: ['bow', 'nod']},
  sleepy: {feel: 'worried', play: ['tilt', 'nod'], strength: 0.6}, jealous: {feel: 'smug', play: ['shrug', 'tilt']}, secret: {feel: 'curious', play: ['listen', 'lean'], zoom: 1.14}, music: {feel: 'happy', play: ['sway']},
};
const FLATTERED = {feel: 'shy', play: ['shy', 'blush', 'neck'], zoom: 1.1, lasts: 5};

export class Director {
  /** `body`, `face` and `voice` belong to one character; `stage` moves the camera. */
  constructor({body, face, voice, manner, stage}) {
    Object.assign(this, {body, face, voice, manner, stage});
    this.clock = 0;
    this.phase = 'idle';
    this.speaking = false;
    this.sentences = new Sentences();
    this.plan = []; // what is still to come, in order
    this.last = {gesture: null, stance: null, played: -9, heard: -9};
    this.done = {}; // when each kind of gesture was last seen
    this.gentle = 0; // until when they are careful with the user
    this.next = {stance: 4, idle: between(3, 6), nod: 3, away: 5};
    this.quiet = 0;
    this.stand('idle');
  }

  // ---------- what the app reports ----------
  /** The user opened the app. */
  greet() { this.act({feel: 'happy', play: ['wave', 'hi'], lasts: 3.6, zoom: 1.04}); }

  /** 'idle', 'connecting' or 'live'. */
  setPhase(phase) {
    if (phase === this.phase) return;
    const before = this.phase;
    this.phase = phase;
    this.quiet = 0;
    if (phase === 'connecting') {
      this.face.feel('curious', 0.8, 6);
      this.body.rest();
    } else if (phase === 'live') {
      this.act({feel: 'happy', play: ['wave', 'hi'], lasts: 4});
      this.stand('listen');
      this.next.nod = this.clock + 4;
    } else {
      this.hush();
      if (before === 'live') this.act({feel: 'happy', play: ['wave', 'hi'], lasts: 4});
      this.stand('idle');
      this.next.idle = this.clock + between(7, 11);
    }
  }

  setSpeaking(speaking) {
    if (speaking === this.speaking) return;
    this.speaking = speaking;
    this.quiet = 0;
    if (speaking) {
      if (['think', 'listen', ...SMALL].includes(this.body.gesture?.name)) this.body.rest();
      if (this.face.mood.name === 'thinking') this.face.feel('calm');
      this.stand('talk');
      this.next.away = this.clock + between(2.5, 5);
      this.stage?.zoom(1.05, 3);
    } else {
      this.voice.finish();
      this.sentences.clear();
      this.read = null;
      this.stand('listen');
      this.next.nod = this.clock + between(3, 6);
      this.stage?.zoom(1.02, 2);
    }
  }

  /** More words of the reply. */
  say(text) {
    const delay = this.voice.say(text);
    for (const sentence of this.sentences.add(text, this.clock + delay, this.voice.pace)) this.schedule(sentence);
    // Long sentences are read before they end, or the gesture would come too late.
    const {open} = this.sentences;
    if (open && open.text.length > 24 && this.read !== open.at) {
      const means = meaning(open.text);
      if (means) { this.read = open.at; this.schedule({...open, means}); }
    }
  }

  schedule({text, at, question, loud, means = meaning(text)}) {
    if (this.read === at && !means) return;
    if (this.read === at && this.plan.some(act => act.about === at)) return;
    const act = means ? {...ACTS[means]} : question ? {feel: 'curious', play: chance() < 0.45 ? ['tilt', 'lean', 'offer'] : [], strength: 0.8} : loud ? {feel: 'happy', play: chance() < 0.4 ? ['yes', 'open', 'offer'] : []} : null;
    if (!act) return;
    this.plan.push({...act, about: at, at: Math.max(this.clock, at - 0.25)});
    this.plan.sort((a, b) => a.at - b.at);
  }

  /** What the user said, as far as it is known. */
  hear(text) {
    this.quiet = 0;
    this.last.heard = this.clock;
    const said = text.trim().split(/(?<=[.!?。！？…؟।])\s*/u).filter(Boolean).pop() ?? '';
    if (!said || this.speaking || said === this.last.said) return;
    this.last.said = said;
    const means = meaning(said), act = COMPLIMENT.pattern.test(said) ? FLATTERED : REACTIONS[means];
    if (['sad', 'angry', 'worried'].includes(act?.feel) || means === 'sad') this.gentle = this.clock + 30;
    if (act && this.clock - (this.last.reacted ?? -9) > 2.5) {
      this.last.reacted = this.clock;
      this.act(act);
    }
  }

  /** The user spoke over them, or the conversation ended: stop mid-gesture. */
  hush() {
    this.plan.length = 0;
    this.sentences.clear();
    this.read = null;
    this.voice.clear();
    this.body.rest();
    this.speaking = false;
  }

  interrupted() {
    this.hush();
    this.face.feel('curious', 0.9, 2.5);
    this.stand('listen');
    this.next.nod = this.clock + 2.5;
  }

  /** A tap on the character. `part` is 'head', 'face', 'hand' or 'body'. */
  touched(part) {
    this.quiet = 0;
    const often = this.clock - (this.last.touched ?? -9) < 6 ? (this.last.touches ?? 0) + 1 : 0;
    Object.assign(this.last, {touched: this.clock, touches: often});
    if (part === 'head') return this.act({feel: 'joy', play: ['tilt', 'sway'], lasts: 2.6, strength: 0.75, now: true});
    if (part === 'hand') return this.act({feel: 'happy', play: ['hi', 'wave', 'peace', 'thumbsUp'], now: true});
    if (part === 'face') return this.act(often > 1 ? {feel: 'jealous', play: ['pout'], lasts: 3.5, now: true} : {feel: 'shy', play: ['blush', 'giggle', 'shy'], lasts: 3, now: true});
    return this.act(often > 0 ? {feel: 'jealous', play: ['pout'], lasts: 3.5, now: true} : {feel: 'surprised', play: ['stop', 'gasp'], strength: 0.6, lasts: 1.8, now: true});
  }

  // ---------- doing things ----------
  act({feel, play = [], strength = 1, lasts = 3.2, zoom, wink, now}) {
    if (feel) this.face.feel(feel, strength, lasts);
    if (wink) this.face.winking();
    if (zoom) this.stage?.zoom(zoom, lasts + 1.5);
    // Two gestures in a row look like a robot reading a list.
    if (play.length && (now || !this.body.busy || SMALL.has(this.body.gesture.name) || this.clock - this.last.played > 1.4)) this.play(play, {now});
  }

  play(options, {now, ...more} = {}) {
    let own = options.flatMap(name => this.manner.swaps[name] ?? [name]);
    if (this.clock < this.gentle) own = own.map(name => GENTLE[name] ?? name);
    // The same move twice in ten seconds looks like a loop.
    const kind = name => KIND[name] ?? name, fresh = own.filter(name => SMALL.has(name) || !(this.clock - this.done[kind(name)] < 10));
    const name = pick([...new Set(fresh.length || !now ? fresh : own)], this.last.gesture);
    if (!name) return 0;
    this.done[kind(name)] = this.clock;
    if (name === 'angry') { this.stand('angry'); this.next.stance = this.clock + 4; return 0; }
    if (!GESTURES[name]) return 0;
    const lasts = this.body.play(name, {mirrored: this.lefty(name), ...more});
    Object.assign(this.last, {gesture: name, played: this.clock});
    if (GESTURES[name].room) this.stage?.zoom(GESTURES[name].room, lasts);
    return lasts;
  }

  /** Most people use one hand more than the other, but not only that one. */
  lefty(name) {
    return !['wave', 'salute', 'me', 'comfort'].includes(name) && chance() < 0.3;
  }

  stand(when) {
    const options = when === 'angry' ? ['crossed', 'hips'] : this.manner.stands[when];
    // The first ones are the character's favourites.
    const favourite = chance() < 0.5 ? options[0] : pick(options);
    this.last.stance = favourite === this.last.stance ? pick(options, favourite) : favourite;
    this.body.stand(this.last.stance);
    this.next.stance = this.clock + between(when === 'idle' ? 11 : 8, when === 'idle' ? 22 : 15);
  }

  // ---------- each frame ----------
  step(dt) {
    this.clock += dt;
    this.quiet += dt;
    while (this.plan.length && this.plan[0].at <= this.clock) this.act(this.plan.shift());
    if (this.speaking || this.voice.talking) this.talk();
    else if (this.phase === 'live') this.listen();
    else if (this.phase === 'connecting') this.wait();
    else this.idle();
  }

  talk() {
    const {clock, last, voice, manner} = this, since = clock - last.played;
    // Hands move with the voice: start early, so the gesture lands on the stressed word.
    if (!this.body.busy && since > between(1.8, 3.4) / Math.max(0.3, manner.chatty) * 0.55 && voice.coming(0.45) && chance() < manner.chatty) {
      this.play(manner.talks, {size: 0.8 + voice.level * 0.4});
    }
    if (clock > this.next.away) {
      // People look away while finding words, and back at whoever they talk to.
      this.face.glanceAt(between(0.12, 0.4) * (chance() < 0.5 ? -1 : 1), between(-0.12, 0.2), between(0.5, 1.2));
      this.next.away = clock + between(3, 7);
    }
    if (clock > this.next.stance) this.stand('talk');
  }

  listen() {
    const {clock} = this, hearing = clock - this.last.heard < 2.5;
    if (clock > this.next.nod) {
      if (!this.body.busy) this.play(hearing || chance() < 0.4 ? ['nod', 'nod', 'tilt'] : ['tilt', 'look']);
      this.next.nod = clock + (hearing ? between(2.5, 5) : between(5, 10));
    }
    if (clock > this.next.stance) this.stand('listen');
    const since = clock - this.last.heard;
    if (since > 1.2 && since < 6 && this.last.thought !== this.last.heard) {
      // They have finished asking and the answer isn't there yet.
      this.last.thought = this.last.heard;
      this.face.feel('thinking', 0.8, 2.6);
      this.face.glanceAt(0.35, 0.3, 1.4);
      if (!this.body.busy && chance() < 0.5) this.play(['think']);
    }
    if (this.quiet > 25 && !this.body.busy) {
      this.act({feel: pick(['curious', 'bored']), play: ['lean', 'look', 'hi', 'tilt'], lasts: 4});
      this.quiet = 8;
    }
  }

  wait() {
    if (this.clock > this.next.stance) this.stand('listen');
  }

  idle() {
    const {clock, manner} = this;
    if (clock > this.next.idle && !this.body.busy) {
      const late = new Date().getHours() >= 23 || new Date().getHours() < 5;
      // The first ones are what the character does most.
      const favourites = manner.idles.slice(0, chance() < 0.65 ? 4 : manner.idles.length);
      const name = late && chance() < 0.25 ? 'yawn' : pick(favourites, this.last.gesture);
      if (name === 'yawn') this.face.feel('sleepy', 1, 4.5);
      else if (name === 'hi' || name === 'peace') this.face.feel('happy', 1, 3);
      else if (name === 'sway') this.face.feel('happy', 0.6, 6);
      else if (name === 'lean') this.face.feel('curious', 1, 3.5);
      this.play([name]);
      this.next.idle = clock + between(6, 13);
    }
    if (clock > this.next.stance && !this.body.busy) this.stand('idle');
  }
}
