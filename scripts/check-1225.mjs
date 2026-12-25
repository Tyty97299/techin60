#!/usr/bin/env node
/**
 * Gate for batch-2026-12-25 (In This Town, 5 stories, 65 s, storytime voice).
 * Stories are the 5 from docs/stories-2026-12-25.md, built on the approved
 * batch-2026-12-24 rig (story-train-voice.json). Checks:
 *  - exact slots, storytime voice (AvaMultilingualNeural, +24%) for all 5
 *  - exact doc hook from 0.05 s on screen from frame 0, 3 alt hooks
 *  - UPGRADE 1: rule with a visible gap / loophole in the first line (unless / except)
 *  - UPGRADE 2: a two-option vote (voice + burst sticker) before the twist
 *  - UPGRADE 3: 3-5 named people who all speak; one comes back later with a colour detail
 *  - UPGRADE 4: a visible counter (clock sticker on shot 1, counter burst on shot 2)
 *               and a number in the voice by 6 s
 *  - UPGRADE 5: at least one warm story that opens "In this world, ..."
 *  - one comment word per story (not "type your name"), 5 hashtags max incl
 *    #inthistown and #storytime
 *  - 20 body shots + end lockup; composition change every 1.4-1.7 s
 *  - real camera move on every setup, no neighbouring repeated framing
 *  - zero tight face close-ups, 2+ people in at least 50% of shots
 *  - twist in the last 10 s, PART 1 lockup with the comment prompt
 *  - night shade (fx.dark) on every shot, 65.00 s runtime (1950 frames)
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const batch = JSON.parse(fs.readFileSync(path.join(EP, 'batch-2026-12-25.json'), 'utf8'));
const wc = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const FRAMINGS = ['wide', 'two', 'ots', 'low', 'high', 'insert', 'tight'];
const MOVES = ['push', 'pull', 'orbit', 'snap', 'whip'];
const BEATS = ['rule', 'people', 'beat1', 'beat2', 'beat3', 'beat4', 'choice', 'twist'];
const COLOUR = /\b(red|gold|golden|green|yellow|orange|blue|purple|white|black|silver|\d+)\b/i;
const EXPECT = {
  'story-bus-fare': {slot: '2026-12-25T08:00:00-05:00', hook: 'In this town, the last bus takes a year. Unless your fare is exact.'},
  'story-bell-five': {slot: '2026-12-25T11:00:00-05:00', hook: 'In this town, the bell rings four times. Unless someone came back.'},
  'story-diner-jar': {slot: '2026-12-25T14:00:00-05:00', hook: 'In this world, nobody eats alone. Unless the jar runs empty.'},
  'story-library-aloud': {slot: '2026-12-25T17:00:00-05:00', hook: 'In this town, a late book costs one day. Unless you read it aloud.'},
  'story-door-four': {slot: '2026-12-25T20:00:00-05:00', hook: 'In this town, every door locks at midnight. Except door number 4.'},
};
const NUM_RE = /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|twenty|thirty|forty|first|second|third|fourth|hundred|thousand|\d[\d:,]*)\b/i;
const DIGIT_RE = /\d/;
let bad = 0;
const err = (slug, msg) => { bad++; console.log(`FAIL ${slug}: ${msg}`); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const moveIsReal = (cam) => {
  if (!cam || !MOVES.includes(cam.move)) return false;
  const d = dist(cam.from, cam.to);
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
if (batch.release !== 'batch-2026-12-25') err('batch', `release is ${batch.release}`);
if (batch.episodes.length !== 5) err('batch', `expected 5 stories, found ${batch.episodes.length}`);
const slugSet = new Set(batch.episodes.map((e) => e.slug));
for (const s of Object.keys(EXPECT)) if (!slugSet.has(s)) err(s, 'missing from batch');
let totalWords = 0;
let warmCount = 0;
for (const b of batch.episodes) {
  const ep = JSON.parse(fs.readFileSync(path.join(EP, `${b.slug}.json`), 'utf8'));
  const slug = ep.slug;
  const exp = EXPECT[slug];
  if (!exp) continue;
  const sc = ep.scenes;
  const body = sc.slice(0, -1);
  const end = sc[sc.length - 1];
  if (ep.release !== 'batch-2026-12-25') err(slug, `release ${ep.release}`);
  if (ep.publishAt !== exp.slot) err(slug, `publishAt ${ep.publishAt}, expected ${exp.slot}`);
  if (ep.niche !== 'in-this-town') err(slug, 'niche is not in-this-town');
  if (ep.voiceStyle !== 'storytime') err(slug, 'voiceStyle must be storytime');
  if (ep.voice !== 'en-US-AvaMultilingualNeural') err(slug, `voice ${ep.voice}`);
  if (ep.rate !== '+24%') err(slug, `rate ${ep.rate}`);
  if (ep.captionStyle !== 'viral') err(slug, 'captionStyle must be viral');
  if ((ep.altHooks || []).length !== 3) err(slug, 'need 3 altHooks');
  if (!(ep.altHookScores && sc[0].voice === ep.altHookScores[ep.chosenHookIndex]?.hook)) err(slug, 'scene 1 is not the best-scored hook');
  if (sc[0].voice !== exp.hook) err(slug, `hook voice differs from doc: ${sc[0].voice}`);
  if (wc(sc[0].voice) > 16) err(slug, `hook has ${wc(sc[0].voice)} words > 16`);
  // UPGRADE 1: rule with a visible gap / loophole in the first line
  if (ep.rule !== sc[0].voice) err(slug, 'rule is not the first spoken line');
  if (!/\b(unless|except)\b/i.test(sc[0].voice)) err(slug, 'rule has no gap / loophole word (unless / except) in the first line');
  // UPGRADE 5: warm story opens "In this world, ..."
  if (ep.warm) {
    warmCount++;
    if (!/^In this world,/.test(sc[0].voice)) err(slug, 'warm story must open "In this world, ..."');
    if (!/^IN THIS WORLD\.\.\.$/i.test(sc[0].hook?.big || '')) err(slug, 'warm hook big must be IN THIS WORLD...');
  } else if (!/^In this town,/.test(sc[0].voice)) err(slug, 'story must open "In this town, ..."');
  // UPGRADE 4: visible counter on screen + number in the voice by 6 s
  const st1 = sc[0].stickers || [];
  const st2 = sc[1].stickers || [];
  if (!st1.some((s) => s.kind === 'clock' && DIGIT_RE.test(s.text || ''))) err(slug, 'shot 1 needs a clock sticker with digits (visible counter)');
  if (!st2.some((s) => (s.kind === 'burst' || s.kind === 'tag') && DIGIT_RE.test(s.text || ''))) err(slug, 'shot 2 needs a counter burst sticker with digits');
  if (!NUM_RE.test(sc[1].voice)) err(slug, 'shot 2 (starts at 4.4 s) must speak a number to raise the stakes by 6 s');
  // UPGRADE 2: two-option vote before the twist
  const firstTwist = sc.findIndex((s) => s.twist);
  const voteIdx = sc.findIndex((s, i) => i < firstTwist && /\bor\b/i.test(s.voice) && (s.stickers || []).some((k) => k.kind === 'burst' && /\bor\b/i.test(k.text || '')));
  if (voteIdx < 0) err(slug, 'no two-option vote (voice + burst sticker "... or ...") before the twist');
  else if (voteIdx >= 18) err(slug, `vote shot ${voteIdx + 1} is inside the last 10 s`);
  if (!ep.vote || !/\bor\b/i.test(ep.vote)) err(slug, 'episode vote field missing "X or Y"');
  // UPGRADE 3: 3-5 named people who all speak; one comes back later with a colour detail
  const names = ep.names || [];
  if (names.length < 3 || names.length > 5) err(slug, `names ${names.length} outside 3-5`);
  const scriptText = body.map((s) => s.voice).join(' ');
  for (const n of names) {
    const re = new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
    if (!re.test(scriptText)) err(slug, `named person ${n} never speaks in the story`);
  }
  let comeback = false;
  for (const n of names) {
    const re = new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
    const first = body.findIndex((s) => re.test(s.voice));
    if (first < 0) continue;
    for (let i = first + 4; i < body.length; i++) {
      if (re.test(body[i].voice) && COLOUR.test(body[i].voice)) { comeback = true; break; }
    }
    if (comeback) break;
  }
  if (!comeback) err(slug, 'no named person comes back later with a colour / number detail');
  // comment word (one per story, never "type your name")
  const cw = ep.commentWord || '';
  if (!/^[A-Z]+$/.test(cw) || cw === 'PART' || cw === 'NAME') err(slug, `bad comment word: ${cw}`);
  if (ep.ctaWord !== cw) err(slug, `ctaWord ${ep.ctaWord} != commentWord ${cw}`);
  if (end.voice !== `Comment ${cw} if you want the rest.`) err(slug, `last line is not "Comment ${cw} if you want the rest."`);
  if (end.end?.prompt !== `Comment ${cw} if you want the rest`) err(slug, 'end lockup prompt is not the comment prompt');
  if (end.end?.label !== 'PART 1') err(slug, 'last shot has no PART 1 lockup');
  if (/type your name/i.test(JSON.stringify(ep))) err(slug, 'caption must never say "type your name"');
  if (!(ep.captionLine || '').includes(`Comment ${cw}`)) err(slug, 'caption missing the comment word');
  if (!(ep.captionLine || '').includes('PART 1. Made-up story.')) err(slug, 'caption missing PART 1 / Made-up story');
  const hs = ep.hashtags || [];
  if (hs.length > 5) err(slug, `hashtags ${hs.length} > 5`);
  if (!hs.includes('#inthistown') || !hs.includes('#storytime')) err(slug, 'hashtags missing #inthistown/#storytime');
  if (sc[0].voiceStart !== 0.05) err(slug, 'hook must start at 0.05 s');
  if (!sc[0].hook) err(slug, 'scene 1 has no hook lockup');
  if (!sc[0].hook.small) err(slug, 'scene 1 hook lockup has no sound-off rule tag');
  const stickerText = (sc[0].stickers || []).map((s) => s.text || '').join(' ');
  if (!NUM_RE.test(sc[0].voice + ' ' + (sc[1]?.voice ?? '') + ' ' + stickerText)) err(slug, 'no number in the first 3 s');
  const sets = new Set(sc.map((s) => s.set));
  if (sets.size !== 1) err(slug, `uses ${sets.size} locations, need exactly 1`);
  if (body.length !== 20) err(slug, `expected 20 body shots, found ${body.length}`);
  const beats = new Set(body.map((s) => s.beat));
  for (const bt of BEATS) if (!beats.has(bt)) err(slug, `missing beat ${bt}`);
  for (const bt of ['people', 'beat1', 'beat2', 'beat3', 'beat4', 'choice', 'twist']) {
    const group = body.filter((s) => s.beat === bt);
    if (group.length && !group[group.length - 1].cliffhanger) err(slug, `beat ${bt} does not end on a cliffhanger`);
  }
  if (body.filter((s) => s.cliffhanger).length < 6) err(slug, 'need at least 6 cliffhanger shots');
  let frames = 0, words = 0, twistStart = null, maxGap = 0, multi = 0;
  const tight = [];
  for (let i = 0; i < sc.length; i++) {
    const s = sc[i];
    const start = frames / 30;
    frames += Math.round(s.seconds * 30);
    const isEnd = i === sc.length - 1;
    const isHook = i === 0;
    if (!isEnd) {
      words += wc(s.voice);
      if (!isHook && wc(s.voice) > 10) err(slug, `${s.id}: ${wc(s.voice)} words > 10`);
    }
    if (!s.keyWord) err(slug, `${s.id}: no keyWord`);
    if (!FRAMINGS.includes(s.framing)) err(slug, `${s.id}: bad framing ${s.framing}`);
    if (i > 0 && s.framing === sc[i - 1].framing) err(slug, `${s.id}: same framing as previous`);
    if (s.framing === 'tight') tight.push(i + 1);
    if (!moveIsReal(s.cam)) err(slug, `${s.id}: cam has no real move`);
    if (!s.cam2) err(slug, `${s.id}: missing cam2`);
    else {
      if (!moveIsReal(s.cam2)) err(slug, `${s.id}: cam2 has no real move`);
      if (s.cam2.at < 1.4 || s.cam2.at > 1.71) err(slug, `${s.id}: cam2.at=${s.cam2.at} outside 1.4-1.7 s`);
      maxGap = Math.max(maxGap, s.cam2.at);
    }
    if (isHook) {
      if (!s.cam3 || !moveIsReal(s.cam3)) err(slug, 'hook shot needs a real cam3');
      else {
        const g = s.cam3.at - s.cam2.at;
        const g3 = s.seconds - s.cam3.at;
        if (g < 1.4 || g > 1.71 || g3 < 1.4 || g3 > 1.71) err(slug, `hook composition gap ${g.toFixed(2)}/${g3.toFixed(2)} outside 1.4-1.7 s`);
        maxGap = Math.max(maxGap, g, g3);
      }
    } else if (isEnd) {
      if (!s.cam3 || !moveIsReal(s.cam3)) err(slug, 'end lockup needs a real cam3');
      else {
        const g2 = s.cam3.at - s.cam2.at;
        if (g2 < 1.4 || g2 > 1.71) err(slug, `end cam3 gap ${g2.toFixed(2)} outside 1.4-1.71 s`);
        maxGap = Math.max(maxGap, g2);
      }
    } else {
      const rest = s.seconds - s.cam2.at;
      if (rest < 1.4 || rest > 1.71) err(slug, `${s.id}: second composition lasts ${rest.toFixed(2)} s outside 1.4-1.7 s`);
      maxGap = Math.max(maxGap, rest);
    }
    if (!(s.fx && typeof s.fx.dark === 'number' && s.fx.dark >= 0.12)) err(slug, `${s.id}: no night shade (fx.dark)`);
    const cast = s.cast || [];
    if (cast.length < 1 || cast.length > 5) err(slug, `${s.id}: ${cast.length} people in shot (need 1-5)`);
    if (!isEnd) {
      if (cast.length >= 2) multi++;
      if (!s.sfx || !s.sfx.length) err(slug, `${s.id}: no SFX cue`);
    }
    if (s.twist) { if (twistStart === null) twistStart = start; }
  }
  if (tight.length > 0) err(slug, `${tight.length} tight close-ups (need 0)`);
  const multiPct = (100 * multi) / body.length;
  if (multiPct < 50) err(slug, `two-or-more-people shots ${multiPct.toFixed(1)}% below 50%`);
  const dur = frames / 30;
  if (dur < 64.9 || dur > 65.1) err(slug, `runtime ${dur.toFixed(3)} s outside 64.9-65.1 s`);
  if (frames !== 1950) err(slug, `frames ${frames} != 1950`);
  if (twistStart === null) err(slug, 'no twist scene marked');
  else if (twistStart < dur - 10.0 - 0.05) err(slug, `twist starts at ${twistStart.toFixed(2)} s, not in the last 10 s`);
  if (body.filter((s) => s.twist).length < 2) err(slug, 'need 2 twist shots in the last 10 s');
  if (maxGap > 1.71) err(slug, `a composition lasts ${maxGap.toFixed(2)} s > 1.71 s`);
  if (!sc.some((s) => s.walk)) err(slug, 'no walk shot');
  if (!sc.some((s) => s.touch)) err(slug, 'no hand-touch shot');
  if (!sc.some((s) => s.wideSet || s.framing === 'wide')) err(slug, 'no wide shot of the whole set');
  totalWords += words;
  console.log(`${bad ? '----' : 'OK  '} ${slug}: ${sc.length} shots, ${dur.toFixed(2)} s, ${words} words, set=${[...sets][0]}, vote="${ep.vote}" @shot${voteIdx + 1}, comment=${cw}, ${multiPct.toFixed(0)}% multi-person, twist@${twistStart === null ? '-' : twistStart.toFixed(1) + 's'}, widest gap=${maxGap.toFixed(2)} s`);
}
if (warmCount < 1) err('batch', 'need at least one warm story ("In this world, ...")');
console.log(`\nbatch 2026-12-25 gate: ${bad ? bad + ' problem(s)' : 'all 5 stories pass'} (${totalWords} spoken words, ${warmCount} warm).`);
process.exit(bad ? 1 : 0);
