#!/usr/bin/env node
/**
 * Gate for batch-2026-12-26-christmas (In This Fucking Town, 5 Christmas stories, 65 s, Kokoro multi-voice).
 * Applies the research entries 22-31 + the 2026-12-26 upgrades on top of the
 * approved 65 s rig:
 *  - shock-statement rule with a number/clock and a loophole word, done by 3.0 s
 *  - who the hero could lose named by 6.0 s (voice end <= 6.0 s, counter on shot 2)
 *  - reveal / reversal every beat, cliffhanger on shots 3-4 of each beat
 *  - twist in the last 10 s, loop end lockup repeats the opening noun
 *  - PART 1 sticker in shot 1, short 1-2 word title, key noun in caption
 *  - one easy caption question + comment word, 5 hashtags incl #inthistown #storytime
 *  - vote at shot 15 (two clear options), named people with a colour callback,
 *    one warm Christmas story ("In this fucking town, ...")
 *  - fresh rules, twists, sets (not from 12-23/24/25) and names
 *  - Kokoro multi-voice: >= 3 distinct voices per story, Whisper heard every line
 *  - 1950 frames = 65.00 s, 1080x1920 by composition, night shade, no tight close-ups
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const batch = JSON.parse(fs.readFileSync(path.join(EP, 'batch-2026-12-26-christmas.json'), 'utf8'));
const wc = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const FRAMINGS = ['wide', 'two', 'ots', 'low', 'high', 'insert', 'tight'];
const MOVES = ['push', 'pull', 'orbit', 'snap', 'whip'];
const BEATS = ['rule', 'people', 'beat1', 'beat2', 'beat3', 'beat4', 'choice', 'twist'];
const COLOUR = /\b(red|gold|golden|green|yellow|orange|blue|purple|white|grey|gray|black|silver|pink|\d+)\b/i;
const NUM_RE = /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|twenty|thirty|forty|first|second|third|fourth|hundred|thousand|\d[\d:,]*)\b/i;
const DIGIT_RE = /\d/;
const LOOPHOLE_RE = /\b(unless|except|until|but)\b/i;
const EXPECT = {
  'story-santa-list': {slot: '2026-12-26T08:00:00-05:00', hook: 'In this fucking town, Santa takes one child. Unless you rename him.'},
  'story-gift-box': {slot: '2026-12-26T11:00:00-05:00', hook: 'In this fucking town, one gift stays wrapped. Unless you give it away.'},
  'story-snow-street': {slot: '2026-12-26T14:00:00-05:00', hook: 'In this fucking town, snow falls on one street. Unless you wait there.'},
  'story-carol-wrong': {slot: '2026-12-26T17:00:00-05:00', hook: 'In this fucking town, one carol is always wrong. Unless you sing it.'},
  'story-dinner-stay': {slot: '2026-12-26T20:00:00-05:00', hook: 'In this fucking town, nobody leaves before twelve. Unless they take your seat.'},
};
const NEW_SETS = new Set(['santaGrotto', 'giftRoom', 'snowStreet', 'carolHall', 'feastHall']);
const FORBIDDEN_SETS = new Set(['trainPlatform', 'wellSquare', 'mirrorHall', 'attic', 'shadowHall', 'nightBus', 'bellTower', 'candleDiner', 'clockLibrary', 'doorHall', 'elevatorHall', 'bedroom', 'paintTown', 'photoStudio', 'postOffice']);
const FORBIDDEN_NAMES = new Set(['Rose', 'Leo', 'Mr. Bell', 'Toby', 'Nana Ruth', 'Mr. Pick', 'June', 'Mr. Glass', 'Mia', 'Captain', 'Grandpa Eli', 'Sam', 'Mrs. Cole', 'Mr. Shade', 'Evie', 'Mr. Wren', 'Nora', 'Mayor Cole', 'Baker May', 'Pip', 'Lily', 'Miss Wren', 'Dad', 'Mum', 'Nina', 'Milo', 'Otis', 'Tessa', 'Finn', 'Lena', 'Clara', 'Bram', 'Odell', 'Gus', 'Ada', 'Juno', 'Opal', 'Crane', 'Cass', 'Quinn', 'Hal', 'Papa']);
const FORBIDDEN_RULES = [/last bus/i, /bell rings four/i, /nobody eats alone/i, /late book/i, /every door locks/i, /9:15 takes/i, /well keeps/i, /mirrors swap/i, /old toys keep/i, /lie shrinks/i, /lost my voice/i, /wrong mum/i, /old room/i, /black phone/i, /last photo/i, /elevator/i, /one parcel/i, /the dark takes/i, /photo buys/i, /one red door/i, /the lift costs/i];
const OLD_COMMENT_WORDS = new Set(['STAY', 'RING', 'GIVE', 'READ', 'GOLD', 'PART', 'NAME', 'POST', 'WAKE', 'SMILE', 'PAINT', 'RIDE']);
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
if (batch.release !== 'batch-2026-12-26-christmas') err('batch', `release is ${batch.release}`);
if (batch.episodes.length !== 5) err('batch', `expected 5 stories, found ${batch.episodes.length}`);
const slugSet = new Set(batch.episodes.map((e) => e.slug));
for (const s of Object.keys(EXPECT)) if (!slugSet.has(s)) err(s, 'missing from batch');
const allSets = new Set();
const allVoices = new Set();
let totalWords = 0;
let warmCount = 0;
for (const b of batch.episodes) {
  const ep = JSON.parse(fs.readFileSync(path.join(EP, `${b.slug}.json`), 'utf8'));
  const man = JSON.parse(fs.readFileSync(path.join(EP, 'generated', `${b.slug}.audio.json`), 'utf8'));
  const slug = ep.slug;
  const exp = EXPECT[slug];
  if (!exp) continue;
  const sc = ep.scenes;
  const body = sc.slice(0, -1);
  const end = sc[sc.length - 1];
  if (ep.release !== 'batch-2026-12-26-christmas') err(slug, `release ${ep.release}`);
  if (ep.publishAt !== exp.slot) err(slug, `publishAt ${ep.publishAt}, expected ${exp.slot}`);
  if (ep.niche !== 'in-this-town') err(slug, 'niche is not in-this-town');
  if (ep.voiceStyle !== 'kokoro-storytime') err(slug, `voiceStyle ${ep.voiceStyle}`);
  if (ep.voiceEngine !== 'kokoro-onnx 0.6.1 (Kokoro v1.0, 24 kHz)') err(slug, 'voiceEngine is not Kokoro');
  if (ep.captionStyle !== 'viral') err(slug, 'captionStyle must be viral');
  // short 1-2 word title
  if (wc(ep.title) > 2) err(slug, `title "${ep.title}" is more than 2 words`);
  if (/in this (town|world|fucking)/i.test(ep.title)) err(slug, 'title must not contain "In this town/world/fucking"');
  if ((ep.altHooks || []).length !== 3) err(slug, 'need 3 altHooks');
  if (!(ep.altHookScores && sc[0].voice === ep.altHookScores[ep.chosenHookIndex]?.hook)) err(slug, 'scene 1 is not the best-scored hook');
  if (sc[0].voice !== exp.hook) err(slug, `hook voice differs from doc: ${sc[0].voice}`);
  if (wc(sc[0].voice) > 16) err(slug, `hook has ${wc(sc[0].voice)} words > 16`);
  // UPGRADE 1: shock-statement rule: number/clock + loophole in the first line
  if (ep.rule !== sc[0].voice) err(slug, 'rule is not the first spoken line');
  if (!LOOPHOLE_RE.test(sc[0].voice)) err(slug, 'rule has no loophole word (unless/except/until/but) in the first line');
  if (!NUM_RE.test(sc[0].voice)) err(slug, 'rule has no number or clock in the first line');
  if (/^(in this (town|world)),?\s+(have you|you won't|wait)/i.test(sc[0].voice)) err(slug, 'tease opening, not a shock statement');
  for (const re of FORBIDDEN_RULES) if (re.test(sc[0].voice)) err(slug, `rule repeats an old rule (${re})`);
  // NEW INTRO: every story opens with the channel name, same title card and end lockup
  if (ep.warm) warmCount++;
  if (!/^In this fucking town,/.test(sc[0].voice)) err(slug, 'story must open "In this fucking town, ..."');
  if (sc[0].hook?.big !== 'IN THIS FUCKING TOWN') err(slug, `hook big is "${sc[0].hook?.big}", expected IN THIS FUCKING TOWN`);
  if ((ep.altHooks || []).some((h) => !String(h).startsWith('In this fucking town,'))) err(slug, 'an altHook does not start "In this fucking town,"');
  // UPGRADE: PART 1 on screen in shot 1, clock counter on shot 1, counter burst + number on shot 2
  const st1 = sc[0].stickers || [];
  const st2 = sc[1].stickers || [];
  if (!st1.some((s) => s.kind === 'clock' && DIGIT_RE.test(s.text || ''))) err(slug, 'shot 1 needs a clock sticker with digits');
  if (!st1.some((s) => /\bPART 1\b/i.test(s.text || ''))) err(slug, 'shot 1 needs an on-screen PART 1 sticker');
  if (!st2.some((s) => s.kind === 'burst' && DIGIT_RE.test(s.text || ''))) err(slug, 'shot 2 needs a counter burst sticker with digits');
  if (!NUM_RE.test(sc[1].voice)) err(slug, 'shot 2 must speak a number (stake by 6 s)');
  // timing from the audio manifest: rule done by 3.0 s, loss named by 6.0 s
  const m1 = man.scenes[sc[0].id];
  const m2 = man.scenes[sc[1].id];
  if (!m1 || !m2) err(slug, 'audio manifest missing scene 1/2');
  else {
    const end1 = (m1.voiceStart ?? 0) + m1.duration;
    const end2 = 4.4 + (m2.voiceStart ?? 0) + m2.duration;
    if (end1 > 3.0 + 1e-6) err(slug, `rule voice ends at ${end1.toFixed(2)} s, after 3.0 s`);
    if (end2 > 6.0 + 0.06) err(slug, `loss line ends at ${end2.toFixed(2)} s, after 6.0 s`);
    if (!(m2.heard || '').length) err(slug, 'no Whisper transcript for shot 2');
  }
  // every shot's voice fits and Whisper heard it word for word
  let mismatchScenes = 0;
  for (const s of sc) {
    const m = man.scenes[s.id];
    if (!m) { err(slug, `${s.id}: missing from audio manifest`); continue; }
    const limit = s.id.endsWith('-01') ? 3.0 : s.id.endsWith('-02') ? 1.6 : s.seconds - 0.05;
    const used = (m.voiceStart ?? 0) + m.duration;
    if (used > limit + 0.06) err(slug, `${s.id}: voice ends at ${used.toFixed(2)} s > ${limit.toFixed(2)} s`);
    if (!Array.isArray(m.words) || m.words.length !== s.voice.split(/\s+/).length) err(slug, `${s.id}: caption words ${m.words ? m.words.length : 0} != script words ${s.voice.split(/\s+/).length}`);
    if (m.whisperMatch !== true) { mismatchScenes++; err(slug, `${s.id}: Whisper did not hear: ${m.heard}`); }
    if (m.words && m.words.length && m.words[m.words.length - 1].end > s.seconds + 0.01) err(slug, `${s.id}: caption words run past the shot`);
  }
  // Kokoro multi-voice: >= 3 distinct voices in the story, narrator + hero both used, no single-voice story
  const vset = new Set();
  for (const s of sc) for (const v of (man.scenes[s.id]?.voiceIds || [])) vset.add(v);
  if (vset.size < 3) err(slug, `only ${vset.size} voices in the story (need >= 3)`);
  for (const v of vset) allVoices.add(v);
  const vmap = ep.voices || {};
  if (!vmap.narrator || !vmap.hero || vmap.narrator === vmap.hero) err(slug, 'episode voices need a narrator and a separate hero voice');
  const nonNarr = [...vset].filter((v) => v !== vmap.narrator).length;
  if (nonNarr < 2) err(slug, 'need at least 2 non-narrator voices (hero + a second character)');
  // UPGRADE 2: two-option vote at shot 15
  const voteIdx = sc.findIndex((s, i) => i < (sc.findIndex((x) => x.twist) < 0 ? 99 : sc.findIndex((x) => x.twist)) && /\bor\b/i.test(s.voice) && (s.stickers || []).some((k) => k.kind === 'burst' && /\bor\b/i.test(k.text || '')));
  if (voteIdx < 0) err(slug, 'no two-option vote (voice + burst sticker "... or ...") before the twist');
  else if (voteIdx !== 14) err(slug, `vote shot is ${voteIdx + 1}, expected shot 15`);
  if (!ep.vote || !/\bor\b/i.test(ep.vote)) err(slug, 'episode vote field missing "X or Y"');
  // UPGRADE 3: 3-5 named people, each in the script; one comes back later with a colour/number detail
  const names = ep.names || [];
  if (names.length < 3 || names.length > 5) err(slug, `names ${names.length} outside 3-5`);
  for (const n of names) if (FORBIDDEN_NAMES.has(n)) err(slug, `name ${n} repeats an old story`);
  const scriptText = body.map((s) => s.voice).join(' ');
  for (const n of names) {
    const re = new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
    if (!re.test(scriptText)) err(slug, `named person ${n} never appears in the script`);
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
  // comment word + caption
  const cw = ep.commentWord || '';
  if (!/^[A-Z]+$/.test(cw) || OLD_COMMENT_WORDS.has(cw)) err(slug, `bad or repeated comment word: ${cw}`);
  if (ep.ctaWord !== cw) err(slug, `ctaWord ${ep.ctaWord} != commentWord ${cw}`);
  if (end.voice !== `Comment ${cw} if you want the rest.`) err(slug, `last line is not "Comment ${cw} if you want the rest."`);
  if (end.end?.prompt !== `Comment ${cw} if you want the rest`) err(slug, 'end lockup prompt is not the comment prompt');
  if (end.end?.label !== 'IN THIS FUCKING TOWN') err(slug, `end lockup label is "${end.end?.label}", expected IN THIS FUCKING TOWN`);
  if (end.end?.note !== 'PART 1 • MADE-UP STORY') err(slug, `end lockup note is "${end.end?.note}"`);
  // loop ending: end lockup repeats the opening noun
  const keyNoun = (ep.keyNoun || '').toLowerCase();
  const ruleLow = ep.rule.toLowerCase();
  if (!keyNoun || !ruleLow.includes(keyNoun)) err(slug, `keyNoun "${ep.keyNoun}" is not in the rule`);
  if (!end.end?.repeat) err(slug, 'end lockup has no loop repeat (opening noun)');
  else {
    if (!end.end.repeat.toLowerCase().includes(keyNoun)) err(slug, `end repeat "${end.end.repeat}" does not contain the opening noun "${keyNoun}"`);
    if (end.end.repeat !== ep.endRepeat) err(slug, 'end repeat differs from episode endRepeat');
  }
  if (/type your name/i.test(JSON.stringify(ep))) err(slug, 'caption must never say "type your name"');
  const cap = ep.captionLine || '';
  if (!cap.includes(`Comment ${cw}`)) err(slug, 'caption missing the comment word');
  if (!cap.includes('PART 1. Made-up story.')) err(slug, 'caption missing PART 1 / Made-up story');
  if (!cap.toLowerCase().includes(keyNoun)) err(slug, `caption missing the key noun "${keyNoun}"`);
  if (!/\b(would|do|did|is|are|can|could|should|will|have|has|ever)\b[^.?]*\?/i.test(cap)) err(slug, 'caption needs one easy yes/no question');
  if ((cap.match(/\?/g) || []).length !== 1) err(slug, 'caption must have exactly one question');
  if (/\?/.test(end.voice)) err(slug, 'video must not end on a spoken question');
  const hs = ep.hashtags || [];
  if (hs.length > 5) err(slug, `hashtags ${hs.length} > 5`);
  if (!hs.includes('#inthistown') || !hs.includes('#storytime')) err(slug, 'hashtags missing #inthistown/#storytime');
  if (sc[0].voiceStart !== 0.05) err(slug, 'hook must start at 0.05 s');
  if (!sc[0].hook) err(slug, 'scene 1 has no hook lockup');
  if (!sc[0].hook.small) err(slug, 'scene 1 hook lockup has no sound-off rule tag');
  const sets = new Set(sc.map((s) => s.set));
  if (sets.size !== 1) err(slug, `uses ${sets.size} locations, need exactly 1`);
  const set = [...sets][0];
  if (FORBIDDEN_SETS.has(set)) err(slug, `set ${set} repeats an old story set`);
  if (!NEW_SETS.has(set)) err(slug, `set ${set} is not one of the 5 new Christmas sets`);
  allSets.add(set);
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
  console.log(`${bad ? '----' : 'OK  '} ${slug}: "${ep.title}" | ${sc.length} shots, ${dur.toFixed(2)} s, ${words} words, set=${set}, voices=${vset.size}, vote="${ep.vote}" @shot${voteIdx + 1}, comment=${cw}, ${multiPct.toFixed(0)}% multi-person, twist@${twistStart === null ? '-' : twistStart.toFixed(1) + 's'}, widest gap=${maxGap.toFixed(2)} s`);
}
if (warmCount < 1) err('batch', 'need at least one warm Christmas story ("In this fucking town, ...")');
if (allSets.size !== 5) err('batch', `batch uses ${allSets.size} different sets, need 5`);
if (allVoices.size < 4) err('batch', `batch uses ${allVoices.size} different voices, need at least 4`);
console.log(`\nbatch 2026-12-26-christmas gate: ${bad ? bad + ' problem(s)' : 'all 5 stories pass'} (${totalWords} spoken words, ${warmCount} warm, ${allSets.size} sets, ${allVoices.size} voices).`);
process.exit(bad ? 1 : 0);
