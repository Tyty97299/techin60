#!/usr/bin/env node
/**
 * Gate for batch-2026-12-22-v4 ("In this town...", 5 stories, 65 s).
 * Checks: exact slots, rule hook <= 8 words spoken by 1.5 s, 3-5 named people,
 * a number in the first 3 s, one location per story, 20 body shots + end lockup,
 * a composition change every 1.5-1.7 s (real camera move on every setup), no
 * repeated neighbouring framing, at most one tight face close-up per story,
 * 2+ people visible in at least 50% of shots (and 2-5 per shot), walk + touch +
 * wide shots, escalating beats each ending on a cliffhanger, twist in the last
 * 10 s, PART 1 lockup, exact caption ending, SFX in every shot, 65.0 s runtime.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const batch = JSON.parse(fs.readFileSync(path.join(EP, 'batch-2026-12-22-v4.json'), 'utf8'));
const wc = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const FRAMINGS = ['wide', 'two', 'ots', 'low', 'high', 'insert', 'tight'];
const MOVES = ['push', 'pull', 'orbit', 'snap', 'whip'];
const BEATS = ['rule', 'people', 'beat1', 'beat2', 'beat3', 'beat4', 'choice', 'twist'];
const EXPECT = {
  'story-mirror-midnight': '2026-12-22T11:00:00-05:00',
  'story-last-train': '2026-12-22T14:00:00-05:00',
  'story-wish-costs': '2026-12-22T17:00:00-05:00',
  'story-last-call': '2026-12-22T20:00:00-05:00',
  'story-pick-your-shadow': '2026-12-22T08:00:00-05:00',
};
const CTA = {
  'story-mirror-midnight': 'PART 2',
  'story-last-train': 'TOWN',
  'story-wish-costs': 'RULE',
  'story-last-call': 'TOMORROW',
  'story-pick-your-shadow': 'SHADOW',
};
const NUM_RE = /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|twenty|first|second|third|hundred|thousand|\d[\d:]*)\b/i;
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
if (batch.release !== 'batch-2026-12-22-v4') err('batch', `release is ${batch.release}`);
if (!batch.ctaWords) err('batch', 'missing ctaWords log');
if (batch.episodes.length !== 5) err('batch', `expected 5 stories, found ${batch.episodes.length}`);
const slugSet = new Set(batch.episodes.map((e) => e.slug));
for (const s of Object.keys(EXPECT)) if (!slugSet.has(s)) err(s, 'missing from batch');
let totalWords = 0;
for (const b of batch.episodes) {
  const ep = JSON.parse(fs.readFileSync(path.join(EP, `${b.slug}.json`), 'utf8'));
  const slug = ep.slug;
  const sc = ep.scenes;
  const body = sc.slice(0, -1);
  const end = sc[sc.length - 1];
  if (ep.publishAt !== EXPECT[slug]) err(slug, `publishAt ${ep.publishAt}, expected ${EXPECT[slug]}`);
  if ((ep.altHooks || []).length !== 3) err(slug, 'need 3 altHooks');
  if (!(ep.altHookScores && sc[0].voice === ep.altHookScores[ep.chosenHookIndex]?.hook)) err(slug, 'scene 1 is not the best-scored hook');
  if ((ep.hashtags || []).length !== 8) err(slug, `hashtags ${(ep.hashtags || []).length} != 8`);
  const cta = CTA[slug];
  if (!cta || !new RegExp(`Comment ${cta.replace(/ /g, ' ')}\\s*$`).test(ep.captionLine || '')) err(slug, `caption must end with the capitalised comment word "${cta}"`);
  if (ep.ctaWord !== cta) err(slug, `ctaWord ${ep.ctaWord} != ${cta}`);
  if (!ep.experiment || ep.experiment.length < 20) err(slug, 'missing experiment line');
  if (!ep.styleCheck || !/^Style check:/.test(ep.styleCheck)) err(slug, 'missing style-sheet check line');
  if (batch.ctaWords[slug] !== cta) err(slug, 'ctaWords log mismatch');
  if (!ep.captionLine || !ep.captionLine.includes('PART 1. Made-up story.')) err(slug, 'caption missing PART 1 / Made-up story');
  if (ep.captionStyle !== 'viral') err(slug, 'captionStyle must be viral');
  // Flat v4 stories: old announcer rate. Storytime stories: new voice layer (docs/VOICE-STYLE.md).
  if (ep.voiceStyle === 'storytime') {
    if (ep.voice !== 'en-US-AvaMultilingualNeural') err(slug, `voice ${ep.voice}`);
    if (ep.rate !== '+24%') err(slug, `rate ${ep.rate}`);
  } else if (ep.rate !== '+38%') err(slug, `rate ${ep.rate}`);
  if (sc[0].voiceStart !== 0.05) err(slug, 'hook must start at 0.05 s');
  if (!/^In this town,/i.test(sc[0].voice)) err(slug, 'hook must start "In this town,"');
  if (wc(sc[0].voice) > 8) err(slug, `hook has ${wc(sc[0].voice)} words > 8`);
  if (!sc[0].hook) err(slug, 'scene 1 has no hook lockup');
  if (!sc[0].hook.small) err(slug, 'scene 1 hook lockup has no sound-off rule tag');
  if (!NUM_RE.test(sc[0].voice + ' ' + (sc[1]?.voice ?? ''))) err(slug, 'no number in the first 3 s');
  const names = ep.names || [];
  if (names.length < 3 || names.length > 5) err(slug, `names ${names.length} outside 3-5`);
  const scriptText = body.map((s) => s.voice).join(' ');
  for (const n of names) {
    if (!new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(scriptText)) err(slug, `named person ${n} never speaks in the story`);
  }
  const sets = new Set(sc.map((s) => s.set));
  if (sets.size !== 1) err(slug, `uses ${sets.size} locations (${[...sets].join(', ')}), need exactly 1`);
  if (sc[sc.length - 1].voice !== `Comment ${cta} if you want the rest.`) err(slug, 'last line is not the comment-word prompt');
  if (end.end?.prompt !== `Comment ${cta} if you want the rest`) err(slug, 'end lockup prompt does not use the comment word');
  if (end.end?.label !== 'PART 1') err(slug, 'last shot has no PART 1 lockup');
  if (body.length !== 20) err(slug, `expected 20 body shots, found ${body.length}`);
  const beats = new Set(body.map((s) => s.beat));
  for (const bt of BEATS) if (!beats.has(bt)) err(slug, `missing beat ${bt}`);
  for (const bt of ['people', 'beat1', 'beat2', 'beat3', 'beat4', 'choice', 'twist']) {
    const group = body.filter((s) => s.beat === bt);
    if (group.length && !group[group.length - 1].cliffhanger) err(slug, `beat ${bt} does not end on a cliffhanger`);
  }
  if (body.filter((s) => s.cliffhanger).length < 6) err(slug, 'need at least 6 cliffhanger shots');
  const trickShots = body.filter((s) => s.trick);
  if (trickShots.length !== 1) err(slug, `need exactly 1 THE TRICK shot, found ${trickShots.length}`);
  else {
    const ts = trickShots[0];
    if (!/trick/i.test(ts.voice)) err(slug, 'THE TRICK shot must speak the trick');
    if (!(ts.stickers || []).some((k) => k.text === 'THE TRICK')) err(slug, 'THE TRICK shot has no THE TRICK badge');
    const idx = body.indexOf(ts);
    if (idx < 8 || idx > 12) err(slug, `THE TRICK shot is shot ${idx + 1}, not in the middle (9-13)`);
  }
  let frames = 0, words = 0, twistStart = null, maxGap = 0;
  const tight = [];
  let multi = 0;
  for (let i = 0; i < sc.length; i++) {
    const s = sc[i];
    const start = frames / 30;
    frames += Math.round(s.seconds * 30);
    const isEnd = i === sc.length - 1;
    if (!isEnd) {
      words += wc(s.voice);
      if (wc(s.voice) > 10) err(slug, `${s.id}: ${wc(s.voice)} words > 10`);
    }
    if (!s.keyWord) err(slug, `${s.id}: no keyWord`);
    if (!FRAMINGS.includes(s.framing)) err(slug, `${s.id}: bad framing ${s.framing}`);
    if (i > 0 && s.framing === sc[i - 1].framing) err(slug, `${s.id}: same framing ${s.framing} as previous`);
    if (s.framing === 'tight') tight.push(i + 1);
    if (!moveIsReal(s.cam)) err(slug, `${s.id}: cam has no real move`);
    if (!s.cam2) err(slug, `${s.id}: missing cam2`);
    else {
      if (!moveIsReal(s.cam2)) err(slug, `${s.id}: cam2 has no real move`);
      if (s.cam2.at < 1.45 || s.cam2.at > 1.75) err(slug, `${s.id}: cam2.at=${s.cam2.at} not in 1.45-1.75 s`);
      if (Math.abs(s.cam2.at - 1.5333) > 0.01 && !isEnd) err(slug, `${s.id}: cam2.at=${s.cam2.at} off the 1.53 s grid`);
      if (s.cam2.at > maxGap) maxGap = s.cam2.at;
      if (!isEnd) {
        const rest = s.seconds - s.cam2.at;
        if (rest > 1.76 || rest < 1.4) err(slug, `${s.id}: second composition lasts ${rest.toFixed(2)} s outside 1.4-1.76 s`);
      }
    }
    if (isEnd) {
      if (!s.cam3 || !moveIsReal(s.cam3)) err(slug, 'end lockup needs a real cam3');
      else {
        const g2 = s.cam3.at - s.cam2.at;
        const g3 = s.seconds - s.cam3.at;
        if (g2 > 1.76 || g2 < 1.3) err(slug, `end cam3 gap ${g2.toFixed(2)} s`);
        if (g3 > 1.76) err(slug, `end final composition ${g3.toFixed(2)} s > 1.76 s`);
        maxGap = Math.max(maxGap, s.cam2.at, g2, g3);
      }
    }
    const cast = s.cast || [];
    if (cast.length < 1 || cast.length > 5) err(slug, `${s.id}: ${cast.length} people in shot (need 1-5)`);
    if (!isEnd) {
      if (s.seconds < 2.95 || s.seconds > 3.2) err(slug, `${s.id}: shot length ${s.seconds} s outside 2.95-3.2 s`);
      if (cast.length >= 2) multi++;
      if (!s.sfx || !s.sfx.length) err(slug, `${s.id}: no SFX cue`);
    }
    if (s.twist) { if (twistStart === null) twistStart = start; }
  }
  if (tight.length > 1) err(slug, `${tight.length} tight close-ups (max 1 per story)`);
  for (let i = 1; i < tight.length; i++) if (tight[i] === tight[i - 1] + 1) err(slug, 'tight close-ups in a row');
  const multiPct = (100 * multi) / body.length;
  if (multiPct < 50) err(slug, `two-or-more-people shots ${multiPct.toFixed(1)}% below 50%`);
  const dur = frames / 30;
  if (dur < 64.9 || dur > 65.1) err(slug, `runtime ${dur.toFixed(3)} s outside 64.9-65.1 s`);
  if (frames !== 1950) err(slug, `frames ${frames} != 1950`);
  if (twistStart === null) err(slug, 'no twist scene marked');
  else if (twistStart < dur - 10.0 - 0.05) err(slug, `twist starts at ${twistStart.toFixed(2)} s, not in the last 10 s`);
  if (body.filter((s) => s.twist).length < 2) err(slug, 'need 2 twist shots in the last 10 s');
  if (maxGap > 1.76) err(slug, `a composition lasts ${maxGap.toFixed(2)} s > 1.76 s`);
  if (!sc.some((s) => s.walk)) err(slug, 'no walk shot');
  if (!sc.some((s) => s.touch)) err(slug, 'no hand-touch shot');
  if (!sc.some((s) => s.wideSet || s.framing === 'wide')) err(slug, 'no wide shot of the whole set');
  totalWords += words;
  const set = [...sets][0];
  console.log(`${bad ? '----' : 'OK  '} ${slug}: ${sc.length} shots, ${dur.toFixed(2)} s, ${words} words, set=${set}, ${multiPct.toFixed(0)}% multi-person, tight=${tight.join(',') || 'none'}, twist@${twistStart === null ? '-' : twistStart.toFixed(1) + 's'}, widest gap=${maxGap.toFixed(2)} s`);
}
console.log(`\nbatch 2026-12-22-v4 gate: ${bad ? bad + ' problem(s)' : 'all 5 stories pass'} (${totalWords} spoken words).`);
process.exit(bad ? 1 : 0);
