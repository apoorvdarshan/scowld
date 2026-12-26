// Where the characters live. Each place is a function that builds its scenery and says how
// it looks at dawn, by day, at sunset and at night. The character stands at 0, 0, 0 facing
// the camera, and a phone held upright sees a strip about one metre wide behind them.
import {court} from './places/court.js';
import {deck} from './places/deck.js';
import {den} from './places/den.js';
import {garage} from './places/garage.js';
import {greenhouse} from './places/greenhouse.js';
import {office} from './places/office.js';
import {platform} from './places/platform.js';
import {rooftop} from './places/rooftop.js';
import {room} from './places/room.js';
import {tower} from './places/tower.js';
import {track} from './places/track.js';

export const PLACES = {room, rooftop, greenhouse, deck, den, court, office, tower, track, platform, garage};
