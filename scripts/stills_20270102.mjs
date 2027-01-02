#!/usr/bin/env node
/**
 * batch-2027-01-02 delivery: one still per shot for each story.
 *   node scripts/stills_20270102.mjs <video-dir> <out-dir>
 * Reads the two episode JSONs, takes a frame mid-shot from each MP4 with
 * ffmpeg and writes <out-dir>/<slug>-shot-01.jpg ... -shot-34.jpg.
 */
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SLUGS = ['story-fifth-floor', 'story-one-song'];
const videoDir = path.resolve(ROOT, process.argv[2] || 'out');
const outDir = path.resolve(ROOT, process.argv[3] || '2027-01-02');
fs.mkdirSync(outDir, {recursive: true});
const ffmpeg = process.env.FFMPEG || 'ffmpeg';

for (const slug of SLUGS) {
  const ep = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'episodes', `${slug}.json`), 'utf8'));
  const mp4 = path.join(videoDir, `${slug}.mp4`);
  if (!fs.existsSync(mp4)) throw new Error(`missing ${mp4}`);
  let t = 0;
  let n = 0;
  for (const sc of ep.scenes) {
    n++;
    const at = t + (sc.seconds >= 2.5 ? 1.2 : sc.seconds * 0.5);
    const out = path.join(outDir, `${slug}-shot-${String(n).padStart(2, '0')}.jpg`);
    execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', at.toFixed(2), '-i', mp4, '-frames:v', '1', '-q:v', '3', out]);
    t += sc.seconds;
  }
  console.log(`${slug}: ${n} stills -> ${outDir}`);
}
