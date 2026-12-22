#!/usr/bin/env node
/**
 * Post-allocation step for the v4 "In this town..." batch (batch-2026-12-23).
 * Marks every non-END shot that starts at or after 70.0 s (last 10 s of the 80 s story) as a `twist` shot and
 * clears the flag elsewhere, so the twist marker always matches the real timing.
 * Run after scripts/alloc_story.py and before scripts/check-story-shots.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const batch = JSON.parse(fs.readFileSync(path.join(EP, 'batch-2026-12-21-v4.json'), 'utf8'));
let bad = 0;
for (const b of batch.episodes) {
  const p = path.join(EP, `${b.slug}.json`);
  const ep = JSON.parse(fs.readFileSync(p, 'utf8'));
  const totalFrames = ep.scenes.reduce((n, s) => n + Math.round(s.seconds * 30), 0);
  const totalSec = totalFrames / 30;
  const cutoff = totalSec - 10.0 - 0.01;
  let frames = 0;
  let n = 0;
  const marked = [];
  for (let i = 0; i < ep.scenes.length; i++) {
    const s = ep.scenes[i];
    const isEnd = Boolean(s.end) || s.type === 'endCard';
    delete s.twist;
    const t = frames / 30;
    if (!isEnd && t >= cutoff) {
      s.twist = true;
      n++;
      marked.push(`${s.id}@${t.toFixed(2)}s`);
    }
    frames += Math.round(s.seconds * 30);
  }
  const t2 = totalSec;
  fs.writeFileSync(p, JSON.stringify(ep, null, 2) + '\n');
  console.log(`${ep.slug}: ${n} twist shot(s) ${marked.join(', ')} (story ${t2.toFixed(2)} s, cutoff ${cutoff.toFixed(2)} s)`);
  if (!n) bad++;
}
process.exit(bad ? 1 : 0);
