// Builds the page into the app:
//   node build.mjs           writes ios/Scowld/Resources/companion.bundle
//   node build.mjs --check   only says whether that copy is up to date
// The models in its vrm folder come from tools/pack-vrm.js and stay as they are.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
export const BUNDLE = path.join(here, '../ios/Scowld/Resources/companion.bundle');
const read = file => fs.readFileSync(path.join(here, file));

/** Every file of the page, by name. */
export async function files() {
  const {outputFiles, metafile} = await build({
    absWorkingDir: here, entryPoints: ['src/page.js'], bundle: true, minify: true, write: false, metafile: true,
    format: 'esm', target: 'safari17', legalComments: 'none', outfile: 'companion.js', logLevel: 'warning',
  });
  const packages = [...new Set(Object.keys(metafile.inputs).map(input => /node_modules\/((?:@[^/]+\/)?[^/]+)/.exec(input)?.[1]).filter(Boolean))].sort();
  const notice = (title, text) => `${title}\n${'='.repeat(title.length)}\n\n${text.trim()}\n`;
  const licenses = [
    ...packages.map(name => notice(`${name} ${JSON.parse(read(`node_modules/${name}/package.json`)).version}`, read(`node_modules/${name}/LICENSE`).toString())),
    notice('Idle motion (idle.vrma), from ChatVRM', read('assets/idle-LICENSE.txt').toString()),
  ].join('\n\n');
  return {
    'index.html': read('src/index.html'),
    'companion.js': Buffer.from(outputFiles[0].contents),
    'idle.vrma': read('assets/idle.vrma'),
    'licenses.txt': Buffer.from(licenses),
  };
}

/** The files in the app that differ from a fresh build. */
export async function outdated() {
  return Object.entries(await files())
    .filter(([name, bytes]) => { try { return !fs.readFileSync(path.join(BUNDLE, name)).equals(bytes); } catch { return true; } })
    .map(([name]) => name);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--check')) {
    const old = await outdated();
    console.log(old.length ? `Out of date: ${old.join(', ')}. Run "npm run build".` : 'The app has the latest page.');
    process.exitCode = old.length ? 1 : 0;
  } else {
    fs.mkdirSync(path.join(BUNDLE, 'vrm'), {recursive: true});
    for (const [name, bytes] of Object.entries(await files())) {
      fs.writeFileSync(path.join(BUNDLE, name), bytes);
      console.log(`${name}: ${(bytes.length / 1024).toFixed(0)} KB`);
    }
  }
}
