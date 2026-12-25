// Films or photographs a character exactly as the app shows them, one frame at a time, so the
// result never stutters. Needs Google Chrome, and ffmpeg for films.
//
//   node tools/film.mjs bella picture.jpg --at 3 --hour 18
//   node tools/film.mjs ciel film.mp4 --lasts 12 --scene talk.json
//
// A scene is a list of what happens when, in seconds:
//   [{"at": 0, "phase": "live"}, {"at": 1, "hears": "Hi!"}, {"at": 2, "says": "Hey you!", "voice": "hey.wav"},
//    {"at": 5, "touch": "head"}, {"at": 7, "play": "peace"}, {"at": 9, "feel": "shy"}, {"at": 10, "stand": "crossed"}]
//
// The app itself can act out a scene, too, in a Debug build on a simulator:
//   node tools/film.mjs bella scene.json --scene talk.json     writes what the app is told, and when
//   xcrun simctl launch booted com.apoorvdarshan.Scowld --preview-tab chat --preview-scene /path/to/scene.json
import {execFileSync, spawn} from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {build} from 'esbuild';
import {chromium} from 'playwright-core';

const here = path.dirname(fileURLToPath(import.meta.url)), project = path.join(here, '..');
const {positionals: [who, out], values: options} = parseArgs({allowPositionals: true, options: {
  at: {type: 'string', default: '2'}, // seconds before the picture is taken, or the film starts
  lasts: {type: 'string', default: '8'},
  hour: {type: 'string', default: '12'},
  place: {type: 'string', default: ''},
  view: {type: 'string', default: '0,0,1'}, // turned, raised and how close
  size: {type: 'string', default: '402x874'},
  scale: {type: 'string', default: '2'},
  fps: {type: 'string', default: '60'},
  seed: {type: 'string', default: '7'},
  scene: {type: 'string'},
  model: {type: 'string'},
  quality: {type: 'string', default: '17'}, // ffmpeg's crf: lower is better
}});
if (!who || !out) throw new Error('Usage: node tools/film.mjs <character> <picture.jpg, film.mp4 or scene.json> [options]');
const [width, height] = options.size.split('x').map(Number), film = /\.(mp4|mov)$/i.test(out), fps = Number(options.fps);
const model = path.resolve(options.model ?? path.join(project, `../ios/Scowld/Resources/companion.bundle/vrm/${who}.vrm`));

// ---------- the scene ----------
const STEP = 0.02; // the app measures loudness every 20 ms, too
const scene = options.scene ? JSON.parse(fs.readFileSync(options.scene, 'utf8')) : [];
for (const event of scene) {
  if (!event.voice) continue;
  event.voice = path.resolve(path.dirname(options.scene), event.voice);
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', event.voice, '-ac', '1', '-ar', '24000', '-f', 'f32le', '-'], {maxBuffer: 1 << 30});
  const sound = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength >> 2), window = 24000 * STEP;
  event.levels = Array.from({length: Math.ceil(sound.length / window)}, (_, i) => +sound.subarray(i * window, (i + 1) * window).reduce((top, x) => Math.max(top, Math.abs(x)), 0).toFixed(3));
}

/** What the app would tell the page, and when. Replies stream in: sound and words arrive in pieces, a little faster than they are heard. */
const told = scene.flatMap(({at, says, voice, levels, lasts = levels ? levels.length * STEP : (says?.length ?? 0) * 0.065, ...event}) => {
  if (!says) return [{at, ...event}];
  const pieces = says.match(/.{1,9}/gsu), chunk = 15, chunks = Math.ceil((levels?.length ?? 0) / chunk);
  return [
    ...(Object.keys(event).length ? [{at, ...event}] : []),
    {at, speaking: true},
    ...pieces.map((text, i) => ({at: at + 0.05 + i * 0.12, says: text})),
    ...Array.from({length: chunks}, (_, i) => ({at: at + i * chunk * STEP * 0.4, lips: levels.slice(i * chunk, (i + 1) * chunk), step: STEP, delay: +(0.05 + i * chunk * STEP * 0.6).toFixed(3)})),
    {at: at + lasts, speaking: false},
  ];
}).sort((a, b) => a.at - b.at);
if (/\.json$/i.test(out)) {
  fs.writeFileSync(out, JSON.stringify(told));
  process.exit();
}

// ---------- the page ----------
const {outputFiles: [script]} = await build({
  absWorkingDir: project, bundle: true, write: false, format: 'iife', logLevel: 'warning',
  stdin: {resolveDir: path.join(project, 'src'), contents: `
    import {Companion} from './companion.js';
    import {seed} from './maths.js';
    const canvas = document.querySelector('canvas');
    let world, clock = 0, todo;
    window.open = async ({who, place, hour, view, start, told}) => {
      seed(start);
      todo = told;
      world = await Companion.create(canvas, {who, model: 'model.vrm', idle: 'idle.vrma', place, hour, now: () => clock});
      Object.assign(world.stage.user, view);
      Object.assign(world.stage.shown, view);
      world.stage.quality.settled = true;
      return world.placeName;
    };
    const happen = ({touch, play, feel, stand, zoom, ...event}) => {
      const {director, body, face} = world;
      world.tell(event);
      if (touch) director.touched(touch);
      if (play) director.play([play]);
      if (feel) face.feel(feel, 1, 4);
      if (stand) { director.stand('idle'); body.stand(stand); director.next.stance = director.clock + 30; }
      if (zoom) world.stage.zoom(zoom, 4);
    };
    window.advance = (seconds, picture) => {
      for (let left = seconds; left > 1e-6; left -= 1 / 60) {
        const dt = Math.min(left, 1 / 60);
        clock += dt;
        while (todo.length && todo[0].at <= clock) happen(todo.shift());
        world.step(dt);
      }
      if (!picture) return null;
      world.render(seconds || 1 / 60);
      return canvas.toDataURL('image/' + picture, 0.96).split(',')[1];
    };
    window.state = () => ({clock: +clock.toFixed(2), gesture: world.body.gesture?.name ?? '', stance: world.body.stance.name, mood: world.face.mood.name, calls: world.stage.renderer.info.render.calls});
  `},
});
const files = {'/': [Buffer.from('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#000}canvas{position:fixed;inset:0;width:100%;height:100%}</style><canvas></canvas><script src="film.js"></script>'), 'text/html'], '/film.js': [Buffer.from(script.contents), 'text/javascript'], '/model.vrm': [fs.readFileSync(model)], '/idle.vrma': [fs.readFileSync(path.join(project, 'assets/idle.vrma'))]};
const server = http.createServer((request, answer) => {
  const [bytes, type = 'application/octet-stream'] = files[request.url] ?? [];
  answer.writeHead(bytes ? 200 : 404, {'content-type': type}).end(bytes);
}).listen(0, '127.0.0.1');
await new Promise(ready => server.once('listening', ready));

const browser = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-angle=metal', '--ignore-gpu-blocklist']});
try {
  const page = await browser.newPage({viewport: {width, height}, deviceScaleFactor: Number(options.scale)});
  page.on('pageerror', error => { console.error(error.stack); process.exitCode = 1; });
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  const [yaw, up, zoom] = options.view.split(',').map(Number), start = Number(options.at);
  await page.evaluate(setup => window.open(setup), {who, place: options.place, hour: Number(options.hour), view: {yaw, up, zoom}, start: Number(options.seed), told: told.map(event => ({...event, at: event.at + (film ? start : 0)}))});
  if (film) {
    const lasts = Number(options.lasts), voices = scene.filter(({voice}) => voice);
    const sound = voices.flatMap(({voice}) => ['-i', voice]);
    const mix = voices.map(({at}, i) => `[${i + 1}:a]adelay=${Math.round((at + 0.05) * 1000)}:all=1[a${i}]`).join(';') + `;${voices.map((_, i) => `[a${i}]`).join('')}amix=${voices.length}:normalize=0,apad[sound]`;
    const encoder = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', ...sound, ...(voices.length ? ['-filter_complex', mix, '-map', '0:v', '-map', '[sound]', '-c:a', 'aac', '-b:a', '160k'] : []),
      '-t', String(lasts), '-vf', 'crop=trunc(iw/2)*2:trunc(ih/2)*2,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'slow', '-crf', options.quality, '-movflags', '+faststart', out], {stdio: ['pipe', 'inherit', 'inherit']});
    const done = new Promise((ok, failed) => encoder.on('close', code => (code ? failed(new Error(`ffmpeg stopped with ${code}`)) : ok())));
    await page.evaluate(seconds => window.advance(seconds), start);
    for (let i = 0; i < lasts * fps; i++) {
      const frame = await page.evaluate(seconds => window.advance(seconds, 'jpeg'), 1 / fps);
      if (!encoder.stdin.write(Buffer.from(frame, 'base64'))) await new Promise(ready => encoder.stdin.once('drain', ready));
      if (i % (fps / 2) === 0) console.log(Object.values(await page.evaluate(() => window.state())).join('  '));
    }
    encoder.stdin.end();
    await done;
  } else {
    await page.evaluate(seconds => window.advance(seconds), start);
    await page.evaluate(() => window.advance(0, 'jpeg')); // shadows on the ground arrive one frame later
    fs.writeFileSync(out, Buffer.from(await page.evaluate(type => window.advance(0, type), /\.png$/i.test(out) ? 'png' : 'jpeg'), 'base64'));
    console.log(Object.values(await page.evaluate(() => window.state())).join('  '));
  }
} finally {
  await browser.close();
  server.close();
}
