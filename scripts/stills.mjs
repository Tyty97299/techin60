#!/usr/bin/env node
/**
 * QA helper: render still frames of an episode (JPEG) so you can check text,
 * framing and timing before a full render.
 *
 *   node scripts/stills.mjs <slug> <frame> [frame ...]
 *   e.g. node scripts/stills.mjs how-pixels-make-a-screen 75 300 450 680
 */
import fs from 'node:fs';
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const slug = process.argv[2] || 'how-pixels-make-a-screen';
const frames = process.argv.slice(3).map(Number).filter((n) => Number.isFinite(n));
if (!frames.length) {
  console.error('Give at least one frame number.');
  process.exit(1);
}
const outDir = path.join(ROOT, 'out', 'stills');
fs.mkdirSync(outDir, {recursive: true});

const serveUrl = await bundle({entryPoint: path.join(ROOT, 'src', 'index.ts'), publicDir: path.join(ROOT, 'public')});
const inputProps = {slug};
const composition = await selectComposition({serveUrl, id: slug, inputProps});
for (const frame of frames) {
  const output = path.join(outDir, `${slug}_f${String(frame).padStart(4, '0')}.jpg`);
  await renderStill({composition, serveUrl, frame, output, imageFormat: 'jpeg', jpegQuality: 86, inputProps});
  console.log(`still f${frame} -> ${path.relative(ROOT, output)}`);
}
