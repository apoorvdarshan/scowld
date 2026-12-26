// Stances (how they stand for a while) and gestures (what they do on top of that).
//
// Everything is written for Bella, in metres: x goes to her left, y up, z towards you.
// `at` is where the wrist goes, `fingers` and `palm` are the directions they point in,
// `pole` is where the elbow goes, and `on` is the bone the hand moves along with. `rests` lays
// the hand on the body, `over` puts the arm on top of the other one, `behind` is behind the back,
// and `inside` is in a pocket.
// Bends are [nod, turn, tilt] in radians. rig.js fits it all to the other characters.
import {clamp, noise, smooth} from './maths.js';

const swing = (t, times, phase = 0) => Math.sin((t * times + phase) * Math.PI * 2);
/** Rises over the first seconds and falls again before the gesture ends. */
const during = (t, left, rise = 0.35, fall = 0.35) => smooth(0, rise, t) * smooth(0, fall, left);

/** Finger curls from the index to the little finger: 0 is straight, 1.4 a tight fist. */
export const HANDS = {
  relaxed: {fingers: [0.22, 0.32, 0.4, 0.46], spread: 0.05, thumb: [0.25, 0.2, 0.2]},
  soft: {fingers: [0.35, 0.5, 0.6, 0.65], spread: 0.03, thumb: [0.4, 0.25, 0.3]},
  open: {fingers: [0.04, 0.03, 0.06, 0.1], spread: 0.13, thumb: [-0.15, 0, 0]},
  flat: {fingers: [0.1, 0.12, 0.15, 0.2], spread: 0.02, thumb: [0.35, 0.1, 0.1]},
  cup: {fingers: [0.4, 0.42, 0.45, 0.5], spread: 0.02, thumb: [0.45, 0.2, 0.2]},
  fist: {fingers: [1.45, 1.5, 1.5, 1.5], spread: 0, thumb: [0.75, 0.75, 0.9]},
  loose: {fingers: [0.95, 1.05, 1.15, 1.2], spread: 0, thumb: [0.6, 0.5, 0.6]},
  point: {fingers: [0.03, 1.4, 1.5, 1.5], spread: 0, thumb: [0.7, 0.7, 0.8]},
  peace: {fingers: [0.02, 0.02, 1.5, 1.5], spread: [0.2, -0.2, 0, 0], thumb: [0.95, 0.75, 1]},
  pinch: {fingers: [0.72, 0.55, 0.5, 0.45], spread: 0.08, thumb: [0.55, 0.35, 0.35]},
  heart: {fingers: [0.62, 0.66, 0.7, 0.75], spread: 0, thumb: [0.05, 0.75, 0]},
  thumbsUp: {fingers: [1.4, 1.45, 1.5, 1.5], spread: 0, thumb: [-0.35, -0.5, -0.1]},
};

/** Where the left hand passes on its way behind the back. */
export const ASIDE = {at: [0.25, 0.93, 0.0], on: 'spine', pole: [0.55, 0.1, -1], fingers: [0.05, -1, 0.05], palm: [-1, 0, 0], hand: 'relaxed'};

export const STANCES = {
  /** Arms hang with the idle clip's own movement, the weight on one leg. */
  sides: {move: t => ({
    shift: [0.02, -0.003, 0], hips: [0, 0.04, 0.035], chest: [0, -0.02, -0.04 + noise(t * 0.21) * 0.015], head: [0.015, 0.03, 0.05 + noise(t * 0.17 + 4) * 0.03],
  })},
  /** Hands folded in front. */
  front: {pair: true, move: t => ({
    right: {at: [-0.055, 0.905, 0.15], pole: [-0.75, -0.2, -0.6], fingers: [0.72, -0.68, 0.05], palm: [0, 0, -1], hand: 'cup', rests: true, over: true},
    left: {at: [0.065, 0.905, 0.14], pole: [0.75, -0.2, -0.6], fingers: [-0.72, -0.68, 0.05], palm: [0, 0, -1], hand: 'cup', rests: true},
    chest: [0.02, 0, noise(t * 0.2) * 0.02],
  })},
  /** Hands behind the back, chest open. */
  back: {move: t => ({
    right: {at: [-0.07, 0.87, -0.15], on: 'spine', pole: [-0.8, 0, -0.75], fingers: [0.85, -0.5, -0.1], palm: [0.1, 0, -1], hand: 'cup', behind: true},
    left: {at: [0.06, 0.88, -0.17], on: 'spine', pole: [0.8, 0, -0.75], fingers: [-0.85, -0.5, -0.1], palm: [-0.1, 0, -1], hand: 'cup', behind: true},
    chest: [-0.05, 0, noise(t * 0.25) * 0.03],
  })},
  crossed: {pair: true, move: () => ({
    right: {at: [0.055, 1.085, 0.165], pole: [-1, -0.75, 0.15], fingers: [0.95, 0.3, -0.35], palm: [-0.1, -0.2, -1], hand: 'cup'},
    left: {at: [-0.02, 1.05, 0.195], pole: [1, -0.75, 0.15], fingers: [-0.95, 0.12, -0.35], palm: [0.1, 0.1, -1], hand: 'cup', over: true, rests: true},
    chest: [-0.03, 0, 0], shift: [0.02, 0, 0], hips: [0, 0, 0.03],
  })},
  hips: {move: () => ({
    right: {at: [-0.165, 0.965, 0.035], on: 'spine', pole: [-1, 0.05, -0.35], fingers: [0.3, -0.6, 0.7], palm: [1, 0.2, -0.1], hand: 'flat'},
    left: {at: [0.165, 0.965, 0.035], on: 'spine', pole: [1, 0.05, -0.35], fingers: [-0.3, -0.6, 0.7], palm: [-1, 0.2, -0.1], hand: 'flat'},
    chest: [-0.05, 0, 0], shift: [-0.02, 0, 0], hips: [0, 0, -0.04],
  })},
  /** One hand on the hip, the weight on one leg. */
  hip: {move: () => ({
    left: {at: [0.165, 0.965, 0.03], on: 'spine', pole: [1, 0.05, -0.35], fingers: [-0.3, -0.6, 0.7], palm: [-1, 0.2, -0.1], hand: 'flat'},
    shift: [0.035, -0.006, 0], hips: [0, -0.08, 0.07], chest: [0, 0.05, -0.07], head: [0, 0, 0.05],
  })},
  /** One hand holding the other arm. */
  holdArm: {pair: true, move: () => ({
    right: {at: [0.1, 1.045, 0.14], pole: [-0.8, -1, 0.1], fingers: [0.85, 0.2, -0.45], palm: [0.1, -0.1, -1], hand: 'cup', over: true, rests: true},
    left: {at: [0.165, 0.86, 0.085], pole: [0.7, -0.3, -0.8], fingers: [-0.1, -1, 0.15], palm: [-1, 0, 0.1], hand: 'relaxed'},
    shift: [-0.015, 0, 0], hips: [0, 0.05, -0.03], chest: [0.02, 0.04, 0.03],
  })},
  pockets: {move: () => ({
    right: {at: [-0.175, 0.975, 0.09], on: 'spine', pole: [-0.7, 0, -1], fingers: [0.18, -0.95, 0.08], palm: [0.6, 0.1, -0.8], hand: 'flat', inside: true},
    left: {at: [0.175, 0.975, 0.09], on: 'spine', pole: [0.7, 0, -1], fingers: [-0.18, -0.95, 0.08], palm: [-0.6, 0.1, -0.8], hand: 'flat', inside: true},
    up: [0.06, 0.06], shift: [0.015, 0, 0], hips: [0, 0, 0.03],
  })},
};

/** `room` is how far the camera steps back so nothing leaves the screen. */
export const GESTURES = {
  // ---------- hello and goodbye ----------
  wave: {lasts: 2.5, room: 0.93, move(t, {left, size}) {
    const wag = swing(t, 2.1) * smooth(0.25, 0.5, t) * smooth(0, 0.4, left);
    return {
      right: {at: [-0.205 - wag * 0.018, 1.32, 0.13], pole: [-0.7, -1, -0.2], fingers: [-0.06 - wag * 0.38, 1, 0.08], palm: [0.05, 0, 1], hand: 'open', lift: 0.06},
      head: [-0.02, 0.03, -0.12], chest: [0, -0.03, -0.05 * size], hips: [0, 0, 0.04], shift: [0.035, 0, 0], up: [0, 0.05],
    };
  }},
  /** A little wave close to the chest. */
  hi: {lasts: 2.1, move(t, {left}) {
    const wag = swing(t, 2.5) * smooth(0.25, 0.5, t) * smooth(0, 0.4, left);
    return {
      right: {at: [-0.135, 1.2, 0.2], pole: [-0.5, -1, -0.1], fingers: [-0.05 - wag * 0.2, 1, 0.1], palm: [0.1, 0, 1], hand: {fingers: [0.1, 0.12, 0.14, 0.18].map(x => x + (wag + 1) * 0.3), spread: 0.06, thumb: [0, 0, 0]}},
      head: [0.03, 0.02, -0.12], chest: [0.02, 0, -0.03], up: [0.06, 0.08],
    };
  }},
  bow: {lasts: 2.2, move(t, {left}) {
    const k = during(t, left, 0.5, 0.75);
    return {spine: [0.15 * k, 0, 0], chest: [0.1 * k, 0, 0], hips: [0.17 * k, 0, 0], neck: [0.05 * k, 0, 0], head: [0.1 * k, 0, 0.03 * k], shift: [0, -0.01 * k, -0.045 * k]};
  }},

  // ---------- happy ----------
  /** Laughing behind a hand. */
  giggle: {lasts: 2.4, move(t, {left}) {
    const shake = Math.abs(swing(t, 2.6)) * during(t, left, 0.3, 0.5);
    return {
      right: {at: [-0.066, 1.262, 0.158], on: 'head', pole: [-0.55, -1, 0.05], fingers: [0.42, 0.9, -0.1], palm: [0.12, 0.1, -1], hand: 'flat'},
      head: [0.1 + shake * 0.03, 0.06, 0.1], chest: [0.05 + shake * 0.025, 0, 0], spine: [0.03, 0, 0], up: [0.08 + shake * 0.07, 0.1 + shake * 0.07], shift: [0, -shake * 0.004, -0.01],
    };
  }},
  /** A big laugh, holding the belly. */
  laugh: {lasts: 2.8, move(t, {left}) {
    const k = during(t, left, 0.3, 0.6), shake = Math.abs(swing(t, 2.7)) * k;
    return {
      right: {at: [-0.045, 1.015, 0.168], pole: [-0.7, -1, -0.45], fingers: [0.93, 0.2, 0.05], palm: [0, 0, -1], hand: 'flat'},
      spine: [0.07 - shake * 0.03, 0, 0], chest: [-0.06 + shake * 0.05, 0, 0.03], head: [-0.16 + shake * 0.05, 0, -0.08], up: [0.08 + shake * 0.1, 0.08 + shake * 0.1], shift: [0, -shake * 0.007, -0.015],
    };
  }},
  /** Both arms in the air. */
  cheer: {lasts: 2.4, room: 0.84, move(t, {left, bounce}) {
    const k = during(t, left, 0.3, 0.4), hop = Math.abs(swing(t, 1.25)) * k * bounce, pump = swing(t, 1.25) * 0.02;
    return {
      right: {at: [-0.225, 1.55 + pump, 0.07], pole: [-1, -0.25, 0.1], fingers: [-0.1, 1, 0.05], palm: [0.35, 0, 1], hand: 'open', lift: 0.3},
      left: {at: [0.225, 1.55 + pump, 0.07], pole: [1, -0.25, 0.1], fingers: [0.1, 1, 0.05], palm: [-0.35, 0, 1], hand: 'open', lift: 0.3},
      shift: [0, hop * 0.035 - 0.012 * k, 0], chest: [-0.09, 0, 0], head: [-0.1, 0, swing(t, 0.62) * 0.07],
    };
  }},
  /** A small "yes!" with one fist. */
  yes: {lasts: 1.7, move(t, {left}) {
    const pull = smooth(0.32, 0.5, t) * smooth(0, 0.35, left);
    return {
      right: {at: [-0.15 - pull * 0.025, 1.25 - pull * 0.11, 0.2 - pull * 0.05], pole: [-0.6, -1, -0.35], fingers: [0.15, 1, 0.75], palm: [0.75, 0.25, -0.55], hand: 'fist', time: 0.4},
      head: [0.05 + pull * 0.08, 0, 0.05], chest: [0.03 + pull * 0.05, 0.05, 0], shift: [0, -0.012 * pull, 0], up: [0.02, 0.08 - pull * 0.05],
    };
  }},
  clap: {lasts: 2.3, move(t, {left}) {
    const k = during(t, left, 0.35, 0.4), gap = 0.028 + (0.5 + 0.5 * swing(t, 3.1)) * 0.05;
    return {
      right: {at: [-gap, 1.135, 0.205], pole: [-0.8, -1, -0.15], fingers: [0.02, 0.88, 0.45], palm: [1, 0, 0.12], hand: 'flat'},
      left: {at: [gap, 1.12, 0.205], pole: [0.8, -1, -0.15], fingers: [-0.02, 0.88, 0.45], palm: [-1, 0, 0.12], hand: 'flat'},
      head: [0.02, 0, 0.08], chest: [0.02, 0, 0], shift: [0, Math.abs(swing(t, 1.55)) * 0.006 * k, 0],
    };
  }},
  /** A peace sign beside the eye. */
  peace: {lasts: 2.6, move(t, {left}) {
    const k = during(t, left, 0.4, 0.4);
    return {
      right: {at: [-0.15, 1.325, 0.135], on: 'head', pole: [-0.8, -1, 0.15], fingers: [0.18, 1, 0.12], palm: [0.15, 0, 1], hand: 'peace', lift: 0.05},
      head: [0, 0.05, -0.17 * k], chest: [0, -0.04, -0.06], hips: [0, 0.05, 0.06], shift: [0.03, 0, 0], up: [0, 0.06],
    };
  }},
  thumbsUp: {lasts: 2, move(t, {left}) {
    const push = smooth(0.25, 0.5, t) * smooth(0, 0.35, left);
    return {
      right: {at: [-0.13, 1.14, 0.2 + push * 0.055], pole: [-0.7, -1, -0.2], fingers: [0.75, 0.1, 0.65], palm: [0.65, 0, -0.75], hand: 'thumbsUp'},
      head: [0.06 * push, 0, -0.08], chest: [0, 0.05, 0],
    };
  }},
  /** Swaying to a song in their head. */
  sway: {lasts: 5.5, move(t, {left, bounce}) {
    const k = during(t, left, 0.8, 0.8), side = swing(t, 0.5) * k;
    const dip = Math.abs(swing(t, 0.5, 0.25)) * k;
    return {
      right: {at: [-0.115 + side * 0.03, 1.08 + dip * 0.02, 0.185], pole: [-0.6, -1, -0.35], fingers: [0.3, 0.55, 0.65], palm: [0.6, -0.5, -0.3], hand: 'loose'},
      left: {at: [0.115 + side * 0.03, 1.08 + dip * 0.02, 0.185], pole: [0.6, -1, -0.35], fingers: [-0.3, 0.55, 0.65], palm: [-0.6, -0.5, -0.3], hand: 'loose'},
      shift: [side * 0.035, -dip * 0.01 * bounce, 0], hips: [0, side * 0.05, -side * 0.06], chest: [0, 0, side * 0.06], head: [0.03, 0, side * 0.13], up: [-side * 0.05, side * 0.05],
    };
  }},
  /** Two hands making a heart. */
  heart: {lasts: 2.8, move(t, {left}) {
    const push = smooth(0.35, 0.7, t) * smooth(0, 0.4, left);
    return {
      right: {at: [-0.068, 1.125, 0.2 + push * 0.03], pole: [-0.75, -1, 0], fingers: [0.32, 0.93, 0.12], palm: [0.9, -0.3, 0.1], hand: 'heart'},
      left: {at: [0.068, 1.125, 0.2 + push * 0.03], pole: [0.75, -1, 0], fingers: [-0.32, 0.93, 0.12], palm: [-0.9, -0.3, 0.1], hand: 'heart'},
      head: [0.03, 0, 0.13], chest: [0.02, 0, 0.03], up: [0.05, 0.05], hips: [0, 0, -0.03],
    };
  }},

  // ---------- shy, sad, cross ----------
  shy: {lasts: 4, move(t, {left}) {
    const k = during(t, left, 0.6, 0.6), sway = swing(t, 0.42) * k, fidget = noise(t * 3.4) * 0.008;
    return {
      right: {at: [-0.05, 1.05 + fidget, 0.19], pole: [-0.45, -1, -0.35], fingers: [0.5, 0.62, 0.35], palm: [0.65, 0, -0.75], hand: 'soft'},
      left: {at: [0.054, 1.04 - fidget, 0.2], pole: [0.45, -1, -0.35], fingers: [-0.5, 0.62, 0.3], palm: [-0.65, 0, -0.75], hand: 'soft'},
      head: [0.13, 0.16 + sway * 0.05, 0.08], chest: [0.05, sway * 0.09, 0], hips: [0, sway * 0.09, 0], up: [0.13, 0.13], shift: [sway * 0.01, 0, -0.015], glance: [0.35, -0.12],
    };
  }},
  /** Hands on warm cheeks. */
  blush: {lasts: 3, move(t, {left}) {
    const k = during(t, left, 0.4, 0.5), sway = swing(t, 0.7) * k;
    return {
      right: {at: [-0.078, 1.262, 0.112], on: 'head', pole: [-0.7, -1, 0.15], fingers: [-0.02, 1, 0.02], palm: [0.85, 0.05, -0.55], hand: 'flat'},
      left: {at: [0.078, 1.262, 0.112], on: 'head', pole: [0.7, -1, 0.15], fingers: [0.02, 1, 0.02], palm: [-0.85, 0.05, -0.55], hand: 'flat'},
      head: [0.07, 0, sway * 0.11], chest: [0.03, 0, sway * 0.03], up: [0.1, 0.1], glance: [0, -0.1],
    };
  }},
  /** Embarrassed, a hand on the back of the neck. */
  neck: {lasts: 2.9, room: 0.92, move(t, {left}) {
    const rub = swing(t, 1.7) * during(t, left, 0.5, 0.5);
    return {
      right: {at: [-0.13, 1.395 + rub * 0.006, -0.005], on: 'head', pole: [-1, 0.15, 0.15], fingers: [0.6, -0.2, -0.75], palm: [0.55, 0, 0.8], hand: 'cup', lift: 0.18},
      head: [0.1, 0.12, -0.1], chest: [0, -0.04, 0.04], up: [0, 0.05], glance: [0.3, -0.05],
    };
  }},
  comfort: {lasts: 3.2, move(t, {left}) {
    const k = during(t, left, 0.6, 0.6);
    return {
      right: {at: [-0.045, 1.13, 0.142], pole: [-0.6, -1, -0.15], fingers: [0.78, 0.6, 0.02], palm: [0.05, 0, -1], hand: 'flat'},
      head: [0.08 * k, 0, 0.12 * k], chest: [0.05 * k, 0, 0], spine: [0.05 * k, 0, 0], shift: [0, 0, 0.02 * k],
    };
  }},
  sigh: {lasts: 2.6, move(t, {left}) {
    const breath = smooth(0, 0.8, t) - smooth(0.85, 1.6, t) * 1.5, k = smooth(0, 0.7, left);
    return {up: [breath * 0.14 * k, breath * 0.14 * k], chest: [-breath * 0.07 * k, 0, 0], head: [(0.06 - breath * 0.1) * k, 0, 0.05], spine: [(0.03 - breath * 0.03) * k, 0, 0]};
  }},
  facepalm: {lasts: 2.6, move(t, {left}) {
    const k = during(t, left, 0.45, 0.45);
    return {
      right: {at: [-0.062, 1.345, 0.142], on: 'head', pole: [-0.65, -1, 0.15], fingers: [0.3, 0.92, -0.12], palm: [0.15, 0.1, -1], hand: 'flat'},
      head: [0.24 * k + swing(t, 0.8) * 0.02, swing(t, 0.8) * 0.07 * k, 0], chest: [0.07 * k, 0, 0],
    };
  }},
  /** Arms crossed, turned away. */
  pout: {lasts: 3.6, move(t, {left}) {
    const k = during(t, left, 0.45, 0.6);
    return {
      ...STANCES.crossed.move(t), chest: [-0.04, -0.12 * k, 0], hips: [0, -0.08 * k, 0.03], head: [-0.07 * k, -0.3 * k, -0.07 * k], up: [0.07, 0.07], glance: [-0.45, 0.08],
    };
  }},
  /** Hand up: stop. */
  stop: {lasts: 1.9, move: () => ({
    right: {at: [-0.115, 1.17, 0.335], pole: [-0.8, -1, 0], fingers: [0.05, 1, -0.05], palm: [0.05, 0, 1], hand: 'flat', time: 0.42},
    head: [0.03, 0.03, 0], chest: [-0.02, 0.07, 0], shift: [0, 0, -0.01],
  })},
  /** A wagging finger. */
  scold: {lasts: 2.2, move(t, {left}) {
    const wag = swing(t, 2.2) * during(t, left, 0.4, 0.4);
    return {
      right: {at: [-0.145 - wag * 0.012, 1.215, 0.215], pole: [-0.6, -1, -0.1], fingers: [-wag * 0.34, 1, 0.14], palm: [0.15, 0, 1], hand: 'point'},
      head: [0.03, 0, wag * 0.035 + 0.05], chest: [0.05, 0, 0], shift: [0, 0, 0.015],
    };
  }},

  // ---------- thinking and reacting ----------
  think: {lasts: 3.6, move(t, {left}) {
    const k = during(t, left, 0.5, 0.5), tap = Math.max(0, swing(t, 1.6)) * smooth(1, 1.3, t) * 0.01;
    return {
      right: {at: [-0.05, 1.225 + tap, 0.152], on: 'head', pole: [-0.3, -1, 0.15], fingers: [0.36, 0.92, -0.12], palm: [0.35, 0.1, -0.95], hand: {fingers: [0.35, 1.15, 1.3, 1.35], spread: 0, thumb: [0.3, 0.3, 0.2]}},
      left: {at: [-0.055, 1.03, 0.15], pole: [1, -0.6, 0], fingers: [-0.92, 0.25, 0.1], palm: [0, 0.2, -1], hand: 'cup'},
      head: [-0.06 * k, 0.12 * k, 0.1 * k], chest: [0, 0.04, 0], glance: [0.4, 0.24],
    };
  }},
  /** An idea: one finger up. */
  idea: {lasts: 2, move(t, {left}) {
    const pop = smooth(0.2, 0.4, t) * smooth(0, 0.35, left);
    return {
      right: {at: [-0.165, 1.205 + pop * 0.025, 0.19], pole: [-0.6, -1, -0.15], fingers: [-0.05, 1, 0.08], palm: [0.35, 0, 1], hand: 'point', time: 0.42},
      head: [-0.04 * pop, 0, -0.08], chest: [-0.02, 0, 0], up: [0, 0.05], shift: [0, 0.004 * pop, 0],
    };
  }},
  shrug: {lasts: 1.9, room: 0.95, move(t, {left}) {
    const k = smooth(0.1, 0.4, t) * smooth(0, 0.45, left);
    const arm = s => ({at: [s * 0.215, 1.045 + k * 0.03, 0.165], pole: [s * 0.35, -1, -0.35], fingers: [s * 0.8, 0.12, 0.55], palm: [s * 0.1, 1, 0.25], hand: 'open'});
    return {right: arm(-1), left: arm(1), up: [0.27 * k, 0.27 * k], head: [0.02, 0, 0.16 * k], chest: [0.02, 0, 0]};
  }},
  /** Startled, both hands up. */
  gasp: {lasts: 2.2, move(t, {left}) {
    const jump = Math.exp(-t * 5) * smooth(0, 0.08, t), k = during(t, left, 0.15, 0.5);
    return {
      right: {at: [-0.082, 1.215, 0.16], pole: [-0.7, -1, 0], fingers: [0.12, 1, 0.02], palm: [0.4, 0.05, -0.9], hand: 'cup', time: 0.32},
      left: {at: [0.082, 1.21, 0.16], pole: [0.7, -1, 0], fingers: [-0.12, 1, 0.02], palm: [-0.4, 0.05, -0.9], hand: 'cup', time: 0.32},
      shift: [0, jump * 0.02, -0.03 * k], chest: [-0.05 * k, 0, 0], head: [-0.05 * k, 0, 0], up: [0.13 * k, 0.13 * k],
    };
  }},
  /** Leaning in with a hand to the ear. */
  listen: {lasts: 2.6, move(t, {left}) {
    const k = during(t, left, 0.45, 0.45);
    return {
      right: {at: [-0.165, 1.335, 0.045], on: 'head', pole: [-0.9, -1, 0], fingers: [0.1, 0.95, 0.12], palm: [0.55, 0, 0.85], hand: 'cup'},
      head: [0.03, 0.17 * k, 0.1 * k], spine: [0.07 * k, 0, 0], chest: [0.05 * k, 0.05, 0], shift: [0, 0, 0.02 * k],
    };
  }},
  /** Leaning in, hands behind the back. */
  lean: {lasts: 3.4, move(t, {left}) {
    const k = during(t, left, 0.6, 0.6);
    return {
      ...STANCES.back.move(t), hips: [0.16 * k, 0, 0.03], spine: [0.16 * k, 0, 0], chest: [0.05 * k, 0, 0], neck: [-0.14 * k, 0, 0], head: [-0.17 * k, 0, 0.13 * k], shift: [0, -0.01 * k, -0.045 * k],
    };
  }},
  nod: {lasts: 1.1, move: (t, {left}) => ({head: [(0.07 + Math.max(0, swing(t, 1.9)) * 0.15) * during(t, left, 0.1, 0.3), 0, 0]})},
  shake: {lasts: 1.4, move: (t, {left}) => ({head: [0.05, swing(t, 1.65) * 0.2 * during(t, left, 0.15, 0.4), 0]})},
  tilt: {lasts: 1.9, move: (t, {left}) => ({head: [0.02, 0.05, 0.2 * during(t, left, 0.4, 0.5)], chest: [0, 0, 0.03]})},

  // ---------- talking with their hands ----------
  /** One open hand, as if handing you the thought. */
  offer: {lasts: 2, move: (t, {talk}) => ({
    right: {at: [-0.175, 1.075 + talk.beat * 0.022, 0.2 + talk.beat * 0.012], pole: [-0.45, -1, -0.3], fingers: [-0.28, 0.28, 0.9], palm: [0.42, 0.85, 0.1], hand: 'relaxed'},
    chest: [0, 0.03, 0],
  })},
  open: {lasts: 2.2, move: (t, {talk}) => {
    const arm = s => ({at: [s * 0.185, 1.065 + talk.beat * 0.024, 0.195], pole: [s * 0.45, -1, -0.3], fingers: [s * 0.34, 0.3, 0.88], palm: [-s * 0.45, 0.85, 0.1], hand: 'relaxed'});
    return {right: arm(-1), left: arm(1), chest: [-0.01, 0, 0]};
  }},
  /** Fingertips together, making a point. */
  precise: {lasts: 1.8, move: (t, {talk}) => ({
    right: {at: [-0.13, 1.135 + talk.beat * 0.03, 0.21], pole: [-0.5, -1, -0.2], fingers: [0.18, 0.72, 0.68], palm: [0.5, -0.45, 0.72], hand: 'pinch'},
    chest: [0.02, 0.02, 0],
  })},
  /** "Me": a hand on the chest. */
  me: {lasts: 1.9, move: () => ({
    right: {at: [-0.052, 1.12, 0.144], pole: [-0.6, -1, -0.15], fingers: [0.8, 0.58, 0.02], palm: [0.05, 0, -1], hand: 'flat'},
    head: [0.03, 0, 0.06],
  })},
  /** "You": pointing at the viewer. */
  you: {lasts: 1.6, move: () => ({
    right: {at: [-0.105, 1.15, 0.335], pole: [-0.55, -1, 0], fingers: [0.1, 0.14, 1], palm: [0.7, -0.7, 0], hand: 'point', time: 0.45},
    chest: [0.02, 0.08, 0], head: [0.03, -0.03, -0.06], shift: [0, 0, 0.012],
  })},
  /** Rolling hands: going on, and on. */
  roll: {lasts: 2, move(t) {
    const a = swing(t, 1.1), b = swing(t, 1.1, 0.25);
    return {
      right: {at: [-0.09, 1.11 + a * 0.03, 0.205 + b * 0.025], pole: [-0.6, -1, -0.15], fingers: [0.68, 0.45, 0.55], palm: [0.35, -0.2, -0.85], hand: 'soft'},
      left: {at: [0.09, 1.11 - a * 0.03, 0.205 - b * 0.025], pole: [0.6, -1, -0.15], fingers: [-0.68, 0.45, 0.55], palm: [-0.35, -0.2, -0.85], hand: 'soft'},
    };
  }},

  // ---------- when nothing is happening ----------
  hair: {lasts: 2.7, move(t, {left}) {
    const back = smooth(0.55, 1.25, t), k = during(t, left, 0.4, 0.5);
    return {
      right: {at: [-0.125 - back * 0.03, 1.355, 0.115 - back * 0.075], on: 'head', pole: [-1, -0.55, 0.1], fingers: [0.25, 0.75, -0.55 - back * 0.3], palm: [0.85, -0.1, -0.2], hand: 'soft', lift: 0.08},
      head: [0.04, 0.09 * k, 0.12 * k], glance: [-0.25 * k, -0.12 * k],
    };
  }},
  stretch: {lasts: 4.2, room: 0.84, move(t, {left}) {
    const k = during(t, left, 0.9, 0.8), reach = smooth(0.7, 1.7, t) * smooth(0, 0.8, left);
    return {
      right: {at: [-0.045, 1.615 + reach * 0.05, 0.03], pole: [-1, 0.1, 0.25], fingers: [0.95, 0.1, 0.05], palm: [0, 1, 0], hand: 'cup', lift: 0.4, time: 0.95, wide: true},
      left: {at: [0.045, 1.62 + reach * 0.05, 0.035], pole: [1, 0.1, 0.25], fingers: [-0.95, 0.1, 0.05], palm: [0, 1, 0], hand: 'cup', lift: 0.4, time: 0.95, wide: true},
      chest: [-0.13 * k, 0, 0.06 * reach], spine: [-0.06 * k, 0, 0.05 * reach], head: [-0.1 * k, 0, 0.09 * reach], shift: [0, reach * 0.012, 0.01],
    };
  }},
  yawn: {lasts: 3.4, move(t, {left}) {
    const k = during(t, left, 0.6, 0.7);
    return {
      right: {at: [-0.062, 1.258, 0.162], on: 'head', pole: [-0.6, -1, 0.05], fingers: [0.4, 0.92, -0.05], palm: [0.12, 0.1, -1], hand: 'cup'},
      head: [-0.13 * k, 0, 0.05], chest: [-0.07 * k, 0, 0], up: [0.13 * k, 0.13 * k],
    };
  }},
  look: {lasts: 3.2, move(t, {left}) {
    const k = during(t, left, 0.5, 0.5), side = smooth(0, 0.6, t) - 2 * smooth(1.5, 2.1, t);
    return {head: [-0.05 * k, side * 0.26 * k, side * 0.05 * k], chest: [0, side * 0.07 * k, 0], glance: [side * 0.6 * k, 0.1 * k]};
  }},
  /** Rocking on their heels, hands behind the back. */
  rock: {lasts: 4.4, move(t, {left}) {
    const k = during(t, left, 0.7, 0.7), s = swing(t, 0.55) * k;
    return {...STANCES.back.move(t), shift: [0, Math.max(0, s) * 0.012, s * 0.02], hips: [s * 0.04, 0, 0], chest: [-0.05 - s * 0.03, 0, 0], head: [-0.03, 0, 0.05 * k], glance: [0.2 * k, 0.15 * k]};
  }},
  /** Straightening a collar or a tie. */
  collar: {lasts: 2.6, move(t, {left}) {
    const tug = swing(t, 1.3) * during(t, left, 0.5, 0.5);
    return {
      right: {at: [-0.055, 1.165 + tug * 0.008, 0.155], pole: [-0.55, -1, 0], fingers: [0.55, 0.78, -0.15], palm: [0.3, 0.1, -0.95], hand: 'pinch'},
      head: [-0.06, 0.07, 0.03 + tug * 0.02], chest: [-0.05, 0, 0],
    };
  }},
  /** Showing off an arm. */
  flex: {lasts: 2.4, room: 0.9, move(t, {left}) {
    const k = during(t, left, 0.4, 0.4), pump = Math.max(0, swing(t, 1.4)) * k;
    return {
      right: {at: [-0.245 + pump * 0.02, 1.43, 0.02], pole: [-1, -0.25, 0], fingers: [0.35, 0.95, 0], palm: [0.95, -0.3, 0], hand: 'fist', lift: 0.12},
      left: STANCES.hips.move().left,
      head: [0.02, -0.16 * k, -0.06], chest: [-0.04, -0.05, 0.03],
    };
  }},
  salute: {lasts: 1.9, room: 0.94, move(t, {left}) {
    const flick = smooth(0.35, 0.05, left);
    return {
      right: {at: [-0.165 - flick * 0.03, 1.375 + flick * 0.02, 0.125 + flick * 0.05], on: 'head', pole: [-1, -0.35, 0.1], fingers: [0.72, 0.62, 0.02], palm: [0.35, -0.75, 0.55], hand: 'flat', time: 0.42},
      head: [0.02, 0, -0.06], chest: [-0.05, 0, 0],
    };
  }},
};

/** How far through the gesture the hands count as settled, for tests and previews. */
export const middle = plan => clamp((plan.lasts ?? 2) * 0.55, 0.7, 2);
