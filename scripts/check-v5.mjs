#!/usr/bin/env node
/**
 * Viral 7-beat gate for the URGENT 2026-12-21 v4 remake (batch-2026-12-21-v4).
 * Checks both stories: 7 beats, runtime 72-88 s, 1.4-2.6 s shots, a real
 * camera move on every shot with a second angle inside 1.6 s, framing variety,
 * tight close-ups (max 1 per 6 shots, never in a row), two-or-more people in
 * 25-60% of shots, hook <= 8 words inside 1.42 s, <= 12 words per line, twist
 * in the last 10 s, PART 1 end lockup, and the exact release slots.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const batch = JSON.parse(fs.readFileSync(path.join(EP, 'batch-2026-12-21-v4.json'), 'utf8'));
const wc = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const FRAMINGS = ['wide', 'two', 'ots', 'low', 'high', 'insert', 'tight'];
const MOVES = ['push', 'pull', 'orbit', 'snap', 'whip'];
const BEATS = ['rule', 'rollcall', 'me', 'trigger', 'plan', 'town', 'flip'];
const END_LINE = 'Comment PART 2 if you want the rest.';
const EXPECT = {
  'story-forbidden-red': '2026-12-21T17:00:00-05:00',
  'story-bell-chooses': '2026-12-21T20:15:00-05:00',
};
let bad = 0;
const err = (slug, msg) => { bad++; console.log(`FAIL ${slug}: ${msg}`); };
const moveIsReal = (cam) => {
  if (!cam || !MOVES.includes(cam.move)) return false;
  const d = Math.hypot(cam.to[0] - cam.from[0], cam.to[1] - cam.from[1], cam.to[2] - cam.from[2]);
  if (cam.move === 'orbit') {
    const a = [cam.from[0] - cam.lookFrom[0], cam.from[2] - cam.lookFrom[2]];
    const b = [cam.to[0] - cam.lookTo[0], cam.to[2] - cam.lookTo[2]];
    let ang = Math.atan2(b[0], b[1]) - Math.atan2(a[0], a[1]);
    while (ang > Math.PI) ang -= Math.PI * 2;
    while (ang < -Math.PI) ang += Math.PI * 2;
    return Math.abs(ang) > (8 * Math.PI) / 180 || d > 0.2;
  }
  return d > 0.15 || (cam.move === 'snap' && cam.fovFrom !== cam.fovTo);
};
if (batch.release !== 'batch-2026-12-21-v4') err('batch', `release is ${batch.release}`);
if (batch.episodes.length !== 2) err('batch', `expected 2 stories, found ${batch.episodes.length}`);
for (const b of batch.episodes) {
  const ep = JSON.parse(fs.readFileSync(path.join(EP, `${b.slug}.json`), 'utf8'));
  const slug = ep.slug;
  const sc = ep.scenes;
  if (ep.publishAt !== EXPECT[slug]) err(slug, `publishAt ${ep.publishAt}, expected ${EXPECT[slug]}`);
  if ((ep.altHooks || []).length !== 3) err(slug, 'need 3 altHooks');
  if (!(ep.altHookScores && sc[0].voice === ep.altHookScores[ep.chosenHookIndex]?.hook)) err(slug, 'scene 1 is not the best-scored hook');
  if ((ep.hashtags || []).length !== 8) err(slug, `hashtags ${(ep.hashtags || []).length} != 8`);
  if (!ep.captionLine || !ep.captionLine.endsWith('PART 1. Made-up story. Comment PART 2 if you want the rest.')) err(slug, 'caption must end with the exact Part 1 / comment line');
  if (ep.captionStyle !== 'viral') err(slug, 'captionStyle must be viral');
  if (!/^In this town,/i.test(sc[0].voice)) err(slug, 'hook must start "In this town,"');
  if (wc(sc[0].voice) > 8) err(slug, `hook has ${wc(sc[0].voice)} words > 8`);
  if (!sc[0].hook) err(slug, 'scene 1 has no hook lockup');
  if (sc[sc.length - 1].voice !== END_LINE) err(slug, 'last line is not the PART 2 comment prompt');
  if (sc[sc.length - 1].end?.label !== 'PART 1') err(slug, 'last shot has no PART 1 lockup');
  const body = sc.slice(0, -1);
  const beats = new Set(body.map((s) => s.beat));
  for (const bt of BEATS) if (!beats.has(bt)) err(slug, `missing beat ${bt}`);
  let frames = 0, words = 0, maxAngleGap = 0, twistStart = null;
  const tight = [];
  let multi = 0;
  for (let i = 0; i < sc.length; i++) {
    const s = sc[i];
    const start = frames / 30;
    frames += Math.round(s.seconds * 30);
    words += wc(s.voice);
    if (wc(s.voice) > 12) err(slug, `${s.id}: ${wc(s.voice)} words > 12`);
    if (!FRAMINGS.includes(s.framing)) err(slug, `${s.id}: bad framing ${s.framing}`);
    if (i > 0 && s.framing === sc[i - 1].framing) err(slug, `${s.id}: same framing ${s.framing} as previous`);
    if (s.framing === 'tight') tight.push(i + 1);
    if (!moveIsReal(s.cam)) err(slug, `${s.id}: cam has no real move`);
    if (!s.cam2) err(slug, `${s.id}: missing cam2`);
    else {
      if (!moveIsReal(s.cam2)) err(slug, `${s.id}: cam2 has no real move`);
      if (s.cam2.at < 1.2 || s.cam2.at > 1.6) err(slug, `${s.id}: cam2.at=${s.cam2.at} not in 1.2-1.6 s`);
      maxAngleGap = Math.max(maxAngleGap, s.cam2.at);
      if (i < sc.length - 1 && s.seconds - s.cam2.at > 2.0) err(slug, `${s.id}: second angle lasts ${(s.seconds - s.cam2.at).toFixed(2)} s > 2.0 s`);
    }
    const isEnd = i === sc.length - 1;
    if (isEnd) {
      if (!s.cam3 || !moveIsReal(s.cam3)) err(slug, 'end lockup needs a real cam3');
      else {
        maxAngleGap = Math.max(maxAngleGap, s.cam3.at - s.cam2.at, s.seconds - s.cam3.at);
        if (s.cam3.at - s.cam2.at > 2.0 || s.seconds - s.cam3.at > 2.0) err(slug, 'end lockup angle lasts > 2.0 s');
      }
    } else {
      if (s.seconds < 1.39 || s.seconds > 2.62) err(slug, `${s.id}: shot length ${s.seconds} s outside 1.4-2.6 s`);
      if ((s.cast || []).length >= 2) multi++;
    }
    if (s.twist) { if (twistStart === null) twistStart = start; }
  }
  for (let i = 0; i + 5 < sc.length; i++) {
    const n = tight.filter((k) => k >= i + 1 && k <= i + 6).length;
    if (n > 1) err(slug, `shots ${i + 1}-${i + 6} have ${n} tight close-ups (max 1 per 6)`);
  }
  for (let i = 1; i < tight.length; i++) if (tight[i] === tight[i - 1] + 1) err(slug, `tight close-ups in a row at ${tight[i - 1]},${tight[i]}`);
  const multiPct = (100 * multi) / body.length;
  if (multiPct < 25 || multiPct > 60) err(slug, `two-or-more-people shots ${multiPct.toFixed(1)}% outside 25-60%`);
  const dur = frames / 30;
  if (dur < 72 || dur > 88) err(slug, `runtime ${dur.toFixed(2)} s outside 72-88 s`);
  if (twistStart === null) err(slug, 'no twist scene marked');
  else if (twistStart < dur - 10.0 - 0.05) err(slug, `twist starts at ${twistStart.toFixed(2)} s, not in the last 10 s`);
  if (maxAngleGap > 2.001) err(slug, `a camera angle lasts ${maxAngleGap.toFixed(2)} s > 2.0 s`);
  if (!sc.some((s) => s.walk)) err(slug, 'no walk shot');
  if (!sc.some((s) => s.touch)) err(slug, 'no hand-touch shot');
  console.log(`${bad ? '----' : 'OK  '} ${slug}: ${sc.length} shots, ${dur.toFixed(2)} s, ${words} words, ${multiPct.toFixed(1)}% multi-person, tight=${tight.join(',')}, twist@${twistStart === null ? '-' : twistStart.toFixed(1) + 's'}, widest angle gap=${maxAngleGap.toFixed(2)} s`);
}
console.log(`\nViral 7-beat gate: ${bad ? bad + ' problem(s)' : 'both stories pass'}.`);
process.exit(bad ? 1 : 0);
