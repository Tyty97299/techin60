#!/usr/bin/env node
/**
 * Tech in 60 - render an episode to H.264 MP4 (with AAC audio).
 *
 *   node scripts/render.mjs <episode-slug> [output-file-or-folder]
 *   e.g. node scripts/render.mjs how-pixels-make-a-screen pixels-demo.mp4
 *
 * With no output path the video goes to out/<slug>.mp4.
 */
import fs from 'node:fs';
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const slug = process.argv[2] || 'how-pixels-make-a-screen';
const outArg = process.argv[3];
const outFile = outArg ? path.resolve(ROOT, outArg) : path.join(ROOT, 'out', `${slug}.mp4`);

const episodePath = path.join(ROOT, 'src', 'episodes', `${slug}.json`);
if (!fs.existsSync(episodePath)) {
  console.error(`No episode script at ${episodePath}`);
  process.exit(1);
}
const manifestPath = path.join(ROOT, 'src', 'episodes', 'generated', `${slug}.audio.json`);
if (!fs.existsSync(manifestPath)) {
  console.error(`No voice-over manifest at ${manifestPath}. Run: python3 scripts/tts.py ${slug}`);
  process.exit(1);
}
for (const need of ['public/music/techin60-bed.wav', 'public/sfx/whoosh.wav']) {
  if (!fs.existsSync(path.join(ROOT, need))) {
    console.error(`Missing ${need}. Run: node scripts/generate-sfx.mjs`);
    process.exit(1);
  }
}

fs.mkdirSync(path.dirname(outFile), {recursive: true});

console.log(`[1/3] Bundling ${slug} ...`);
const serveUrl = await bundle({
  entryPoint: path.join(ROOT, 'src', 'index.ts'),
  publicDir: path.join(ROOT, 'public'),
});

const inputProps = {slug};
const composition = await selectComposition({serveUrl, id: slug, inputProps});
console.log(
  `[2/3] Composition "${composition.id}": ${composition.width}x${composition.height} @ ${composition.fps} fps, ` +
    `${composition.durationInFrames} frames (${(composition.durationInFrames / composition.fps).toFixed(2)} s)`,
);

let last = -1;
const started = Date.now();
await renderMedia({
  composition,
  serveUrl,
  codec: 'h264',
  audioCodec: 'aac',
  audioBitrate: '320k',
  pixelFormat: 'yuv420p',
  imageFormat: 'jpeg',
  jpegQuality: 92,
  crf: 20,
  outputLocation: outFile,
  inputProps,
  concurrency: 2,
  overwrite: true,
  onProgress: ({progress}) => {
    const pct = Math.floor(progress * 100);
    if (pct >= last + 10 || pct === 100) {
      last = pct;
      console.log(`      rendering... ${pct}%  (${((Date.now() - started) / 1000).toFixed(0)} s elapsed)`);
    }
  },
});

const stat = fs.statSync(outFile);
console.log(`[3/3] Done: ${outFile} (${(stat.size / 1024 / 1024).toFixed(2)} MB) in ${((Date.now() - started) / 1000).toFixed(0)} s`);
