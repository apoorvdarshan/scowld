// Who they are: how each character stands, moves, reacts and where they live.
//
// pace    how quickly they move (1 is Bella)
// size    how big their gestures are
// bounce  how much their body follows the rhythm of their voice
// chatty  how often they use their hands while talking (0-1)
// arms    how much further from the body their arms hang, for wide sleeves (metres)
// rest    the face they fall back to
// stands  how they like to stand, most common first
// idles   what they do when nothing happens, most common first
// talks   the hand gestures they reach for while talking
// swaps   gestures they do their own way
const EVERYONE = {
  pace: 1, size: 1, bounce: 1, chatty: 0.6, slouch: 0, feet: 0.05, turnout: 0.2, rest: 'calm',
  stands: {idle: ['sides', 'front', 'back'], listen: ['front', 'sides', 'back'], talk: ['sides', 'front']},
  idles: ['look', 'sway', 'hair', 'tilt', 'stretch', 'hi'],
  talks: ['offer', 'open', 'precise', 'me', 'roll'],
  swaps: {},
  place: 'room',
};

const CAST = {
  bella: {
    pace: 0.95, size: 0.9, chatty: 0.55, feet: 0.042,
    stands: {idle: ['sides', 'back', 'front', 'holdArm'], listen: ['front', 'back', 'holdArm'], talk: ['sides', 'front']},
    idles: ['hair', 'sway', 'look', 'lean', 'rock', 'tilt', 'hi', 'stretch'],
    talks: ['offer', 'precise', 'open', 'me', 'roll'],
    swaps: {wave: ['hi', 'wave'], laugh: ['giggle'], cheer: ['clap', 'yes', 'cheer'], angry: ['pout'], salute: ['bow']},
    place: 'room',
  },
  ciel: {
    pace: 1.12, size: 1.1, bounce: 1.25, chatty: 0.7, feet: 0.07, turnout: 0.3, arms: 0.015, rest: 'smug',
    stands: {idle: ['hip', 'crossed', 'pockets', 'sides'], listen: ['crossed', 'hip', 'hips'], talk: ['hip', 'sides', 'hips']},
    idles: ['look', 'hair', 'peace', 'sway', 'stretch', 'yawn', 'tilt'],
    talks: ['you', 'open', 'offer', 'precise', 'roll', 'scold'],
    swaps: {hi: ['wave', 'peace'], bow: ['peace', 'yes'], heart: ['peace', 'me'], shy: ['neck', 'pout'], giggle: ['laugh', 'giggle'], clap: ['cheer', 'yes'], thumbsUp: ['peace', 'yes']},
    place: 'rooftop',
  },
};

/** Everything about one character, with the shared defaults filled in. */
export function character(id) {
  const own = CAST[id] ?? {};
  return {id, ...EVERYONE, ...own, stands: {...EVERYONE.stands, ...own.stands}};
}

export const CHARACTERS = Object.keys(CAST);
