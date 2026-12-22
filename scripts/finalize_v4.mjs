#!/usr/bin/env node
/** Mark the twist shots for batch-2026-12-22-v4: every non-END shot that starts in the last 10 s. Run after alloc_v6.py. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const batch = JSON.parse(fs.readFileSync(path.join(EP, 'batch-2026-12-22-v4.json'), 'utf8'));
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
  for (const s of ep.scenes) {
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
  fs.writeFileSync(p, JSON.stringify(ep, null, 2) + '\n');
  console.log(`${ep.slug}: ${n} twist shot(s) ${marked.join(', ')} (story ${totalSec.toFixed(2)} s, cutoff ${cutoff.toFixed(2)} s)`);
  if (!n) bad++;
}
process.exit(bad ? 1 : 0);
