// The page the app shows. Swift sets `window.scowldConfig` before it loads and then reports the
// conversation through `scowld.tell`. The page never talks to anything outside the app.
import {Companion} from './companion.js';

const config = {character: 'bella', name: 'Bella', ...window.scowldConfig};
const canvas = document.querySelector('canvas');
canvas.setAttribute('aria-label', config.name);

const report = message => window.webkit?.messageHandlers?.companion?.postMessage(message);
window.addEventListener('error', ({message, filename, lineno}) => report({problem: `${message} (${filename}:${lineno})`}));
window.addEventListener('unhandledrejection', ({reason}) => report({problem: String(reason?.stack ?? reason)}));

let companion;
const early = []; // what the app said while the model was still loading
window.scowld = {tell: event => { companion ? companion.tell(event) : early.push(event); }};

const calm = matchMedia('(prefers-reduced-motion: reduce)');
companion = await Companion.create(canvas, {
  who: config.character, model: `vrm/${config.character}.vrm`, idle: 'idle.vrma', place: config.place, hour: config.hour, calm: calm.matches,
});
calm.addEventListener('change', () => companion.relax(calm.matches));
// Sound that has been heard by now can't move the mouth any more.
for (const {lips, ...event} of early.splice(0)) companion.tell(event);

let last = performance.now(), shown = 0;
const frame = time => {
  const dt = (time - last) / 1000;
  last = time;
  if (dt > 0) {
    companion.step(Math.min(dt, 0.1));
    companion.render(dt);
    shown += 1;
    if (shown === 2) {
      canvas.classList.add('ready');
      report({ready: true, after: Math.round(performance.now())});
    }
    // The first frames compile and upload everything: say hello once it runs smoothly.
    if (shown === 24 && companion.director.phase === 'idle') companion.director.greet();
  }
  requestAnimationFrame(frame);
};
requestAnimationFrame(frame);

// iOS may take the graphics memory back while the app is in the background.
canvas.addEventListener('webglcontextlost', event => event.preventDefault());
canvas.addEventListener('webglcontextrestored', () => location.reload());
