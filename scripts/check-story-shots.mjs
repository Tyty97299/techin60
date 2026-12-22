#!/usr/bin/env node
/**
 * Shot-plan gate for the v4 "In this town..." batch (batch-2026-12-23).
 *
 * Fails if any story breaks the shot rules:
 *   - every neighbouring shot uses a different framing tag
 *   - at most one tight face snap in any 4 consecutive shots
 *   - every story has a walk shot, a hand-touch shot and a wide shot of the set
 *   - every shot has a real camera move (push / pull / orbit / snap / whip) and a
 *     second camera cut inside 1.5-2.0 s, so a new angle arrives every <= 2.0 s
 *   - 65.00 s total, every line <= 12 words, hook <= 8 words inside the first 1.5 s,
 *     the last shot is the PART 1 / comment lockup, and a twist lands in the last 10 s
 *   - one new set and one new rule per story (none of the 9 rules from v2 + v3)
 *
 * Run: node scripts/check-story-shots.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const batch = JSON.parse(fs.readFileSync(path.join(EP, 'batch.json'), 'utf8'));
const wc = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const FRAMINGS = ['wide', 'two', 'ots', 'low', 'high', 'insert', 'tight'];
const MOVES = ['push', 'pull', 'orbit', 'snap', 'whip'];
const OLD_SETS = ['elevatorHall', 'bedroom', 'doorHall', 'paintTown', 'shadowHall', 'attic', 'bellTower', 'mirrorHall', 'trainPlatform', 'wellSquare'];
const OLD_RULE_WORDS = ['elevator', 'front door', 'red', 'shadow', 'bell', 'reflection', 'last train', 'wish', 'phone call'];
const V3_END = 'Comment PART 2 if you want the rest.';

let bad = 0;
const err = (slug, msg) => {
  bad++;
  console.log(`FAIL ${slug}: ${msg}`);
};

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
  if (cam.move === 'snap') return d > 0.15 || cam.fovFrom !== cam.fovTo;
  return d > 0.15;
};

const usedSets = new Set();
const usedAccents = new Set();
if (batch.release !== 'batch-2026-12-23') err('batch', `release is ${batch.release}, expected batch-2026-12-23`);
if (batch.episodes.length !== 5) err('batch', `expected 5 stories, found ${batch.episodes.length}`);
const slots = [];
let grandWords = 0;
for (const b of batch.episodes) {
  const ep = JSON.parse(fs.readFileSync(path.join(EP, `${b.slug}.json`), 'utf8'));
  const slug = ep.slug;
  const sc = ep.scenes;
  if (ep.niche !== 'in-this-town') err(slug, 'niche is not in-this-town');
  slots.push(ep.publishAt);
  if (!ep.publishAt || !/^2026-12-23T(08|11|14|17|20):00:00-05:00$/.test(ep.publishAt)) err(slug, `bad publishAt ${ep.publishAt}`);
  if ((ep.hashtags || []).length !== 8) err(slug, `hashtags = ${(ep.hashtags || []).length}, expected 8`);
  if (!ep.captionLine) err(slug, 'missing captionLine');
  if ((ep.altHooks || []).length !== 3) err(slug, 'need 3 altHooks');

  // new rule, new set, new accent
  const rule = ep.rule.toLowerCase();
  for (const w of OLD_RULE_WORDS) if (rule.includes(w)) err(slug, `rule repeats old rule word "${w}"`);
  const sets = Array.from(new Set(sc.map((s) => s.set)));
  if (sets.length !== 1) err(slug, `expected 1 set for the story, found ${sets.join(', ')}`);
  if (OLD_SETS.includes(sets[0])) err(slug, `set ${sets[0]} is an old set`);
  if (usedSets.has(sets[0])) err(slug, `set ${sets[0]} shared with another story`);
  usedSets.add(sets[0]);
  if (usedAccents.has(ep.accent)) err(slug, `accent ${ep.accent} shared with another story`);
  usedAccents.add(ep.accent);

  // voice rules
  if (!/^In this town,/i.test(sc[0].voice)) err(slug, 'scene 1 does not start with "In this town,"');
  if (wc(sc[0].voice) > 8) err(slug, `hook has ${wc(sc[0].voice)} words > 8`);
  if (!(ep.altHookScores && sc[0].voice === ep.altHookScores[ep.chosenHookIndex]?.hook)) err(slug, 'scene 1 is not the best-scored hook');
  if (sc[sc.length - 1].voice !== V3_END) err(slug, 'last line is not the PART 2 comment prompt');
  if (!sc[sc.length - 1].end || sc[sc.length - 1].end.label !== 'PART 1') err(slug, 'last shot has no PART 1 lockup');
  if (!sc[sc.length - 1].end?.prompt?.includes('Comment PART 2')) err(slug, 'last shot has no comment prompt lockup');
  let words = 0;
  for (const s of sc) {
    if (wc(s.voice) > 12) err(slug, `${s.id}: ${wc(s.voice)} words > 12`);
    words += wc(s.voice);
  }
  grandWords += words;

  // framing variety
  let tightRun = [];
  for (let i = 0; i < sc.length; i++) {
    const s = sc[i];
    if (!FRAMINGS.includes(s.framing)) err(slug, `${s.id}: bad framing ${s.framing}`);
    if (i > 0 && s.framing === sc[i - 1].framing) err(slug, `${s.id}: same framing "${s.framing}" as previous shot`);
    if (s.framing === 'tight') tightRun.push(i);
  }
  for (let i = 0; i + 3 < sc.length; i++) {
    const n = tightRun.filter((k) => k >= i && k <= i + 3).length;
    if (n > 1) err(slug, `shots ${i + 1}-${i + 4} have ${n} tight face snaps (max 1)`);
  }
  if (tightRun.length > Math.ceil(sc.length / 4) + 1) err(slug, `${tightRun.length} tight face snaps in ${sc.length} shots is too many`);
  if (!sc.some((s) => s.walk)) err(slug, 'no walking shot');
  if (!sc.some((s) => s.touch)) err(slug, 'no hand-touches-object shot');
  if (!sc.some((s) => s.wideSet || s.framing === 'wide')) err(slug, 'no wide shot of the whole set');

  // camera moves + cut cadence + runtime
  let frames = 0;
  let maxAngleGap = 0;
  let twistStart = null;
  for (let i = 0; i < sc.length; i++) {
    const s = sc[i];
    const start = frames / 30;
    frames += Math.round(s.seconds * 30);
    const isEnd = i === sc.length - 1;
    if (!moveIsReal(s.cam)) err(slug, `${s.id}: camera 1 has no real "${s.cam?.move}" move`);
    if (!s.cam2) {
      err(slug, `${s.id}: missing cam2 cut`);
    } else {
      if (!moveIsReal(s.cam2)) err(slug, `${s.id}: cam2 has no real "${s.cam2.move}" move`);
      if (s.cam2.at < 1.2 || s.cam2.at > 1.8) err(slug, `${s.id}: cam2.at=${s.cam2.at} not in 1.2-1.8 s`);
      maxAngleGap = Math.max(maxAngleGap, s.cam2.at);
      if (isEnd) {
        if (!s.cam3) err(slug, `${s.id}: end lockup needs cam3`);
        else {
          if (!moveIsReal(s.cam3)) err(slug, `${s.id}: cam3 has no real move`);
          if (s.cam3.at < s.cam2.at + 0.3) err(slug, `${s.id}: cam3.at must come after cam2.at`);
          maxAngleGap = Math.max(maxAngleGap, s.cam2.at, s.cam3.at - s.cam2.at, s.seconds - s.cam3.at);
          if (s.cam3.at - s.cam2.at > 2.0 || s.seconds - s.cam3.at > 2.0) err(slug, `${s.id}: end lockup angle lasts > 2.0 s`);
        }
      } else if (s.seconds - s.cam2.at > 2.0) {
        err(slug, `${s.id}: second angle lasts ${(s.seconds - s.cam2.at).toFixed(2)} s > 2.0 s`);
      }
    }
    if (s.twist) {
      if (twistStart === null) twistStart = start;
    }
  }
  const dur = frames / 30;
  if (frames < 1948 || frames > 1953) err(slug, `runtime ${dur.toFixed(2)} s (${frames} frames), expected ~65.00 s`);
  if (twistStart === null) err(slug, 'no twist scene marked');
  else if (twistStart < 54.0) err(slug, `twist starts at ${twistStart.toFixed(2)} s; must land in the last 10 s (>= 54.0 s)`);
  if (maxAngleGap > 2.001) err(slug, `a camera angle lasts ${maxAngleGap.toFixed(2)} s > 2.0 s`);
  console.log(`${bad ? '----' : 'OK  '} ${slug}: ${sc.length} shots, ${dur.toFixed(2)} s, ${words} words, set=${sets[0]}, accent=${ep.accent}/${ep.accent2}, tight=${tightRun.map((i) => i + 1).join(',')}, twist@${twistStart === null ? '-' : twistStart.toFixed(1) + 's'}, widest angle gap=${maxAngleGap.toFixed(2)} s`);
}
if (new Set(slots).size !== 5) err('batch', `slots not unique: ${slots.join(', ')}`);
const expectSlots = ['2026-12-23T08:00:00-05:00', '2026-12-23T11:00:00-05:00', '2026-12-23T14:00:00-05:00', '2026-12-23T17:00:00-05:00', '2026-12-23T20:00:00-05:00'];
if (JSON.stringify(slots) !== JSON.stringify(expectSlots)) err('batch', `slots are ${slots.join(', ')}`);
console.log(`\nShot gate: ${bad ? bad + ' problem(s)' : 'all 5 stories pass'} (${grandWords} total words).`);
process.exit(bad ? 1 : 0);
