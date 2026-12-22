#!/usr/bin/env node
/**
 * Post-allocation step for the v4 "In this town..." batch (batch-2026-12-23).
 * Marks every non-END shot that starts at or after 55.0 s as a `twist` shot and
 * clears the flag elsewhere, so the twist marker always matches the real timing.
 * Run after scripts/alloc_story.py and before scripts/check-story-shots.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const batch = JSON.parse(fs.readFileSync(path.join(EP, 'batch.json'), 'utf8'));
let bad = 0;
for (const b of batch.episodes) {
  const p = path.join(EP, `${b.slug}.json`);
  const ep = JSON.parse(fs.readFileSync(p, 'utf8'));
  let t = 0;
  let n = 0;
  const marked = [];
  for (let i = 0; i < ep.scenes.length; i++) {
    const s = ep.scenes[i];
    const isEnd = Boolean(s.end) || s.type === 'endCard';
    delete s.twist;
    if (!isEnd && t >= 54.99) {
      s.twist = true;
      n++;
      marked.push(`${s.id}@${t.toFixed(2)}s`);
    }
    t += s.seconds;
  }
  fs.writeFileSync(p, JSON.stringify(ep, null, 2) + '\n');
  console.log(`${ep.slug}: ${n} twist shot(s) ${marked.join(', ')} (story ${t.toFixed(2)} s)`);
  if (!n) bad++;
}
process.exit(bad ? 1 : 0);
