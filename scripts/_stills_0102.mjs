import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const slug = process.argv[2];
const times = (process.argv[3] || '0.5,1.2,9.5,40,60,76,94,99.5').split(',').map(Number);
const outDir = path.join(ROOT, 'out', 'stills-0102');
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.join(ROOT, 'src', 'index.ts'), publicDir: path.join(ROOT, 'public')});
const composition = await selectComposition({serveUrl, id: slug, inputProps: {slug}});
console.log(slug, composition.durationInFrames, 'frames', composition.fps, 'fps', composition.width, composition.height);
for (const t of times) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(t * composition.fps));
  const out = path.join(outDir, `${slug}-t${t}.jpg`);
  await renderStill({composition, serveUrl, output: out, frame, imageFormat: 'jpeg', inputProps: {slug}});
  console.log('wrote', out, 'frame', frame);
}
