// The face: moods, blinking, where the eyes go, and the mouth while talking.
import {Vector3} from 'three';
import {between, chance, clamp, damp, lerp, noise, smooth} from './maths.js';

/**
 * Moods are mixed from VRoid's separate brow, eye and mouth shapes. `cheeks` is how much
 * they blush, `lids` how far the eyes stay closed, `gaze` where the eyes rest.
 */
export const MOODS = {
  calm: {MTH_UP: 0.35, MTH_FUN: 0.32, EYE_FUN: 0.16, BRW_JOY: 0.15, BRW_FUN: 0.12},
  happy: {BRW_JOY: 0.55, EYE_FUN: 0.5, MTH_FUN: 0.85, cheeks: 0.18},
  joy: {BRW_JOY: 0.9, EYE_JOY: 1, MTH_FUN: 0.55, MTH_JOY: 0.45, cheeks: 0.3},
  excited: {BRW_SURPRISED: 0.45, BRW_JOY: 0.4, EYE_SPREAD: 0.55, MTH_JOY: 0.62, cheeks: 0.25},
  love: {BRW_JOY: 0.45, BRW_SORROW: 0.2, EYE_FUN: 0.35, MTH_FUN: 0.8, cheeks: 0.75},
  shy: {BRW_SORROW: 0.55, EYE_FUN: 0.2, MTH_UP: 0.55, MTH_SMALL: 0.3, cheeks: 1, lids: 0.1, gaze: [0.3, -0.14]},
  smug: {BRW_FUN: 0.7, BRW_ANGRY: 0.2, EYE_FUN: 0.75, MTH_FUN: 0.55, MTH_UP: 0.3, lids: 0.12},
  curious: {BRW_SURPRISED: 0.5, EYE_SPREAD: 0.3, MTH_UP: 0.35},
  thinking: {BRW_SORROW: 0.25, BRW_ANGRY: 0.2, MTH_DOWN: 0.25, MTH_SMALL: 0.3},
  surprised: {BRW_SURPRISED: 0.95, EYE_SPREAD: 0.7, EYE_SURPRISED: 0.3, MTH_SURPRISED: 0.42},
  sad: {BRW_SORROW: 0.95, EYE_SORROW: 0.55, MTH_DOWN: 0.65, lids: 0.08, gaze: [0.05, -0.12]},
  worried: {BRW_SORROW: 0.8, EYE_SORROW: 0.18, MTH_DOWN: 0.32},
  angry: {BRW_ANGRY: 0.95, EYE_ANGRY: 0.75, MTH_ANGRY: 0.7},
  jealous: {BRW_ANGRY: 0.55, EYE_ANGRY: 0.3, MTH_ANGRY: 0.35, MTH_DOWN: 0.45, cheeks: 0.55, lids: 0.1},
  bored: {BRW_SORROW: 0.1, EYE_SORROW: 0.15, MTH_DOWN: 0.28, lids: 0.32, gaze: [0.22, 0.05]},
  sleepy: {BRW_SORROW: 0.3, BRW_SURPRISED: 0.25, MTH_UP: 0.2, lids: 0.48, gaze: [0, -0.1]},
  serious: {BRW_ANGRY: 0.42, EYE_ANGRY: 0.12, MTH_NEUTRAL: 0.3},
};

// Brows move first, the mouth last.
const RATE = {BRW: 11, EYE: 12, MTH: 9};

export class Face {
  /** `manner.rest` is the mood this character falls back to. */
  constructor(actor, manner = {}) {
    Object.assign(this, {actor, manner, clock: 0});
    this.mood = {name: manner.rest ?? 'calm', strength: 1, until: Infinity};
    this.parts = {};
    this.cheeks = 0;
    this.lids = 0;
    this.blink = {at: 1.2, twice: false};
    this.wink = null;
    this.glance = {x: 0, y: 0, until: 0};
    this.look = {x: 0, y: 0};
    this.jitter = {x: 0, y: 0, until: 0};
    this.mouth = {A: 0, I: 0, U: 0, E: 0, O: 0};
  }

  /** Changes the mood, for a while or until the next one. */
  feel(name, strength = 1, lasts = Infinity) {
    if (!MOODS[name]) return;
    if (name !== this.mood.name && chance() < 0.6) this.shut();
    this.mood = {name, strength, until: this.clock + lasts};
  }

  /** Blinks soon, as people do when their attention moves. */
  shut() { this.blink.at = Math.min(this.blink.at, this.clock + between(0, 0.12)); }

  winking(lasts = 0.55) { this.wink = {since: this.clock, lasts}; }

  /** Looks away from the viewer, in metres beside their face, then back. */
  glanceAt(x, y, lasts = 1) {
    if (Math.hypot(x - this.look.x, y - this.look.y) > 0.25 && chance() < 0.5) this.shut();
    this.glance = {x, y, until: this.clock + lasts};
  }

  /**
   * `vowels` is how open the mouth is per vowel, `aside` where a gesture wants the eyes,
   * and `viewer` the camera, seen from the character.
   */
  step(dt, {vowels = {}, aside, viewer}) {
    this.clock += dt;
    if (this.clock > this.mood.until) this.mood = {name: this.manner.rest ?? 'calm', strength: 1, until: Infinity};
    const recipe = MOODS[this.mood.name], strength = this.mood.strength;
    this.eyes(dt, recipe, aside, viewer);

    const open = Math.min(1, Object.values(vowels).reduce((sum, value) => sum + value, 0));
    const wanted = {};
    for (const [part, amount] of Object.entries(recipe)) {
      if (typeof amount !== 'number' || !/^[A-Z]+_/.test(part)) continue;
      // Words need the mouth: smiles stay, open shapes give way.
      const room = part.startsWith('MTH') ? 1 - open * (/JOY|SURPRISED|SMALL|DOWN|ANGRY/.test(part) ? 0.85 : 0.45) : 1;
      wanted[part] = amount * strength * room;
    }
    for (const part of new Set([...Object.keys(this.parts), ...Object.keys(wanted)])) {
      this.parts[part] = damp(this.parts[part] ?? 0, wanted[part] ?? 0, RATE[part.slice(0, 3)] ?? 10, dt);
      if (this.parts[part] < 0.002 && !wanted[part]) delete this.parts[part];
    }
    this.cheeks = damp(this.cheeks, (recipe.cheeks ?? 0) * strength, 1.8, dt);
    this.lids = damp(this.lids, (recipe.lids ?? 0) * strength, 6, dt);
    this.actor.cheeks.value = this.cheeks;

    const shown = {...this.parts};
    const closed = Math.max(this.blinking(), this.lids);
    for (const part of Object.keys(shown)) if (part.startsWith('EYE')) shown[part] *= 1 - closed * (part === 'EYE_JOY' ? 0 : 1);
    shown.EYE_CLOSE = closed * (1 - (this.parts.EYE_JOY ?? 0));
    if (this.wink) {
      const t = this.clock - this.wink.since, shut = smooth(0, 0.09, t) * smooth(this.wink.lasts, this.wink.lasts - 0.12, t);
      shown.EYE_JOY_L = shut * (1 - (this.parts.EYE_JOY ?? 0));
      shown.EYE_CLOSE *= 1 - shut;
      if (t > this.wink.lasts) this.wink = null;
    }
    for (const vowel of 'AIUEO') {
      this.mouth[vowel] = vowels[vowel] ?? 0;
      shown[`MTH_${vowel}`] = this.mouth[vowel];
    }
    this.actor.face(shown);
  }

  blinking() {
    const t = this.clock - this.blink.at;
    if (t < 0) return 0;
    if (t > 0.19) {
      const twice = !this.blink.twice && chance() < 0.14;
      this.blink = {at: this.clock + (twice ? 0.07 : between(1.9, 5.6)), twice};
      return 0;
    }
    return smooth(0, 0.065, t) * smooth(0.19, 0.08, t); // shuts faster than it opens
  }

  eyes(dt, recipe, aside, viewer) {
    if (this.clock > this.jitter.until) {
      // Eyes are never still: they hop between the viewer's eyes and mouth.
      this.jitter = {x: between(-0.045, 0.045), y: between(-0.05, 0.02), until: this.clock + between(0.5, 2.1)};
    }
    let [x, y] = recipe.gaze ?? [0, 0];
    if (this.clock < this.glance.until) ({x, y} = this.glance);
    else if (aside) [x, y] = aside;
    const quick = 26;
    this.look.x = damp(this.look.x, x + this.jitter.x, quick, dt);
    this.look.y = damp(this.look.y, y + this.jitter.y + noise(this.clock * 0.7) * 0.008, quick, dt);
    const distance = Math.max(0.6, viewer.length()), across = new Vector3(viewer.z, 0, -viewer.x).normalize();
    this.actor.gaze.position.copy(viewer).addScaledVector(across, this.look.x * distance * 0.5);
    this.actor.gaze.position.y += this.look.y * distance * 0.5;
  }
}

// ---------- the mouth, from the voice ----------
const LETTERS = {
  A: 'aáàâäãåāăąæạảấầẩẫậắằẳẵặαаяあかさたなはまやらわがざだばぱゃาаั',
  I: 'iíìîïīįıịỉĩyýỳỷỹỵιиыіїйいきしちにひみりぎじぢびぴิีึื',
  U: 'uúùûüūůűųưụủũứừửữựυуюうくすつぬふむゆるぐずづぶぷゅุู',
  E: 'eéèêëēėęěẹẻẽếềểễệεηеэєёえけせてねへめれげぜでべぺเแ',
  O: 'oóòôöõøōőœơọỏốồổỗộớờởỡợοωоおこそとのほもよろをごぞどぼぽょโอ',
};
const VOWEL = new Map(Object.entries(LETTERS).flatMap(([vowel, letters]) => [...letters].map(letter => [letter, vowel])));
const HANGUL = 'AEAEOEOEOAEEOUOEIUUII'; // by the order of vowels in a Korean syllable

/** The vowels someone's mouth makes while saying `text`. */
export function vowelsOf(text) {
  const found = [];
  const letters = [...text.toLowerCase()];
  let inside = false; // "ea" in "read" is one shape
  for (const [i, letter] of letters.entries()) {
    if (/[yй]/.test(letter) && VOWEL.has(letters[i + 1])) continue; // a consonant, as in "you"
    const code = letter.codePointAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) { found.push(HANGUL[Math.floor(((code - 0xac00) % 588) / 28)]); inside = false; continue; }
    const plain = code >= 0x30a1 && code <= 0x30f6 ? String.fromCodePoint(code - 0x60) : letter; // katakana to hiragana
    const vowel = VOWEL.get(plain);
    if (vowel && (!inside || code > 0x3000)) found.push(vowel);
    inside = !!vowel;
  }
  return found;
}

/** How long text takes to say, counted in Latin letters: 日 takes as long as three or four. */
export const lengthOf = text => [...text].reduce((sum, letter) => {
  const code = letter.codePointAt(0);
  if (code >= 0x3040 && code <= 0x30ff) return sum + 2; // kana
  if (code >= 0x3400 && code <= 0x9fff) return sum + 3.4; // kanji and hanzi
  if (code >= 0xac00 && code <= 0xd7a3) return sum + 2.6; // hangul
  return sum + 1;
}, 0);
const PER_LETTER = 0.064;

/** How each vowel looks when mixed. "I" and "E" barely open the lips, so the jaw helps: "A". */
const SHAPE = {
  A: {A: 0.95}, I: {I: 0.6, A: 0.32}, U: {U: 0.85, O: 0.15}, E: {E: 0.65, A: 0.3}, O: {O: 0.9, A: 0.08},
};
const SYLLABLE = 0.18; // seconds

/** Follows the voice: its levels arrive just before they are heard. */
export class Voice {
  constructor(now = () => performance.now() / 1000) {
    Object.assign(this, {now, chunks: [], words: [], open: 0, level: 0, beat: 0, average: 0, peak: 0.25, before: 0, vowel: 'A', shape: {A: 0, I: 0, U: 0, E: 0, O: 0}});
  }

  /** Loudness every `step` seconds, starting in `delay` seconds. */
  enqueue(delay, step, levels) {
    const start = this.now() + delay;
    this.reply ??= {letters: 0, sound: 0};
    if (!this.reply.sound) this.reply.start = start;
    this.reply.sound += step * levels.length;
    this.chunks.push({start, step, levels});
  }

  /** The seconds each letter of this reply takes: a guess until enough of it has arrived. */
  get pace() {
    const {letters = 0, sound = 0} = this.reply ?? {};
    return letters > 40 && sound > 2 ? clamp(sound / letters, 0.05, 0.085) : PER_LETTER;
  }

  /**
   * Words of the reply. Text and sound arrive in pieces, not always together, so words are
   * placed as far into the sound as they are into the text. Returns in how many seconds
   * they will be heard.
   */
  say(text) {
    const now = this.now();
    this.reply ??= {letters: 0, sound: 0, start: now + 0.25};
    const at = Math.max(now - 0.3, this.reply.start + this.reply.letters * this.pace);
    this.reply.letters += lengthOf(text);
    this.words.push({at, vowels: vowelsOf(text)});
    return at - now;
  }

  /** The reply has been heard. */
  finish() {
    this.reply = null;
    this.words.length = 0;
  }

  clear() {
    this.finish();
    this.chunks.length = 0;
  }

  get talking() { return this.chunks.length > 0; }

  loudness(at) {
    while (this.chunks.length && this.chunks[0].start + this.chunks[0].step * this.chunks[0].levels.length < this.now()) this.chunks.shift();
    const chunk = this.chunks.find(({start, step, levels}) => at >= start && at < start + step * levels.length);
    if (!chunk) return 0;
    const x = (at - chunk.start) / chunk.step, i = Math.floor(x);
    return lerp(chunk.levels[i] ?? 0, chunk.levels[i + 1] ?? chunk.levels[i] ?? 0, x - i);
  }

  /** Is a stressed word about `ahead` seconds away? Gestures start early to land on it. */
  coming(ahead) {
    const at = this.now() + ahead, then = this.loudness(at) / Math.max(0.05, this.peak);
    return then > 0.5 && then > 1.35 * this.loudness(at - 0.12) / Math.max(0.05, this.peak);
  }

  step(dt) {
    // Lips move slightly before the sound.
    const loud = this.loudness(this.now() + 0.035);
    this.peak = Math.max(loud, damp(this.peak, 0.12, 0.12, dt));
    const now = smooth(0.06, 0.72, loud / Math.max(0.05, this.peak));
    this.open = damp(this.open, now, now > this.open ? 34 : 19, dt);
    this.level = damp(this.level, now, 3.2, dt);
    this.average = damp(this.average, now, 7, dt);
    // A stressed syllable: louder than what came just before.
    const rising = now > this.average + 0.2 && now > 0.45 && this.before <= this.average + 0.2;
    this.beat = rising ? 1 : damp(this.beat, 0, 6, dt);
    this.held = (this.held ?? 0) + dt;
    if (now > 0.25 && this.before <= 0.25 || rising && this.held > 0.08 || now > 0.25 && this.held > SYLLABLE) {
      this.vowel = this.nextVowel();
      this.held = 0;
    }
    this.before = now;
    for (const vowel of 'AIUEO') {
      const wanted = (SHAPE[this.vowel][vowel] ?? 0) * this.open;
      this.shape[vowel] = damp(this.shape[vowel], wanted, 30, dt);
    }
    return this.shape;
  }

  nextVowel() {
    const now = this.now();
    while (this.words.length > 1 && (this.words[1].at <= now || !this.words[0].vowels.length)) this.words.shift();
    const next = this.words[0]?.at <= now + 0.15 ? this.words[0].vowels.shift() : undefined;
    if (next) return next;
    const roll = chance();
    return roll < 0.38 ? 'A' : roll < 0.58 ? 'E' : roll < 0.76 ? 'O' : roll < 0.9 ? 'I' : 'U';
  }
}

export const mouthOpen = shape => clamp(shape.A + shape.O + 0.7 * shape.E + 0.5 * shape.U + 0.4 * shape.I);
