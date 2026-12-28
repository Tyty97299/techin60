#!/usr/bin/env node
/**
 * Gate for batch-2026-12-28 ("In this fucking town", 5 new stories, 65 s, Kokoro multi-voice).
 * Applies research entries 44-52 (the five 2026-12-28 upgrades):
 *  1. New opener shot 1: one strong wide frame at the real place, NO cut inside it
 *     (no cam2/cam3), first cut at 2.6 s, 7-word text hook (hook.small) with a
 *     digit, shock number visible (burst sticker with digits), PART 1 from frame
 *     one, narrator's first word at 0.05 s, audio SFX run-up from 0.0 s.
 *  2. No silent lead-in, no music bed under talking (SFX only).
 *  3. Line 1 is a flat bold claim, never a question; flat claim + number +
 *     loophole ("unless/except/until/but").
 *  4. Comment word is the real answer to the story; two-word ask card
 *     "COMMENT <WORD>" on a cut at 63.1 s (last 2 s); NO spoken sign-off
 *     (shots 21-22 have no voice).
 *  5. Ending loops: shot 20 callback line repeats the opening noun; shot 21 is
 *     one extra (silent) sting; shot 22 is the ask card. Shot 18 resolves one
 *     thing before the story stops.
 * Story work: named person at risk + counter by 6.0 s; three escalations
 * (beat1-beat3, each one costs the narrator more, cliffhanger each); two-option
 * vote at shot 15; gut-punch twist at 45.0 s (shots 16-17); named townsman with
 * a colour callback; one warm story; every rule fresh.
 * Fresh rules, fresh names, fresh slugs; 1950 frames = 65.00 s.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const batch = JSON.parse(fs.readFileSync(path.join(EP, 'batch-2026-12-28.json'), 'utf8'));
const wc = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const FRAMINGS = ['wide', 'two', 'ots', 'low', 'high', 'insert', 'tight'];
const MOVES = ['push', 'pull', 'orbit', 'snap', 'whip'];
const COLOUR = /\b(red|gold|golden|green|yellow|orange|blue|purple|white|grey|gray|black|silver|pink|brown|\d+)\b/i;
const NUM_RE = /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|twenty|thirty|forty|first|second|third|fourth|fifty|hundred|thousand|\d[\d:,]*)\b/i;
const DIGIT_RE = /\d/;
const LOOPHOLE_RE = /\b(unless|except|until|but)\b/i;
const EXPECT = {
  'story-coffee-refill': {slot: '2026-12-28T08:00:00-05:00', hook: 'In this fucking town, refills cost one memory, unless you leave.'},
  'story-hall-years': {slot: '2026-12-28T11:00:00-05:00', hook: 'In this fucking town, doors cost one year, unless you knock.'},
  'story-well-wish': {slot: '2026-12-28T14:00:00-05:00', hook: 'In this fucking town, wells give one wish, unless you share it.'},
  'story-kept-letter': {slot: '2026-12-28T17:00:00-05:00', hook: 'In this fucking town, letters wait one year, unless you claim them.'},
  'story-library-promise': {slot: '2026-12-28T20:00:00-05:00', hook: 'In this fucking town, books cost one promise, unless you return them.'},
};
const BATCH_SETS = new Set(['candleDiner', 'doorHall', 'wellSquare', 'postOffice', 'clockLibrary']);
const OLD_RULES = [
  /last bus/i, /bell rings four/i, /nobody eats alone/i, /late book/i, /every door locks/i, /9:15/i,
  /well keeps/i, /mirrors swap/i, /old toys/i, /lie shrinks/i, /lost my voice/i, /wrong mum/i,
  /old room/i, /black phone/i, /last photo/i, /elevator/i, /the lift costs/i, /one parcel/i,
  /the dark takes/i, /photo buys/i, /one red door/i, /reflection walks/i, /candle steals/i,
  /cameras keep/i, /pick your shadow/i, /every wish costs/i, /last trains? keep/i, /last calls come/i,
  /letters arrive one week/i, /library books show/i, /one bell chooses/i, /red gets your house/i,
  /front door picks/i, /night bus only stops/i, /santa takes one child/i, /gift stays wrapped/i,
  /snow falls on one street/i, /carol is always wrong/i, /nobody leaves before twelve/i,
  /forgot her birthday/i, /stranger was sleeping/i, /threw away dad/i,
  /you pay nine dollars/i, /gate costs one name/i, /one song plays at noon/i, /letters take one name/i, /libraries take one word/i,
];
const OLD_SLUGS = new Set(['story-diner-tab-nope']);
const OLD_COMMENT_WORDS = new Set(['STAY', 'RING', 'GIVE', 'READ', 'GOLD', 'PART', 'NAME', 'POST', 'WAKE', 'SMILE', 'PAINT', 'RIDE', 'LIST', 'TAG', 'SNOW', 'SING', 'PLATE', 'HATTIE', 'CAL', 'WALTER', 'AGNES', 'JUDE']);
const OLD_NAMES = new Set(['Rose', 'Leo', 'Mr. Bell', 'Toby', 'Nana Ruth', 'Mr. Pick', 'June', 'Mr. Glass', 'Mia', 'Captain', 'Grandpa Eli', 'Sam', 'Mrs. Cole', 'Mr. Shade', 'Evie', 'Mr. Wren', 'Nora', 'Mayor Cole', 'Baker May', 'Pip', 'Lily', 'Miss Wren', 'Mum', 'Nina', 'Milo', 'Otis', 'Tessa', 'Finn', 'Lena', 'Clara', 'Bram', 'Odell', 'Gus', 'Ada', 'Juno', 'Opal', 'Crane', 'Cass', 'Quinn', 'Hal', 'Papa', 'Jess', 'Eva', 'Tess', 'May', 'Vera', 'Kit', 'Kringle', 'Dove', 'Maya', 'Anna', 'Hazel', 'Voss', 'Tilly', 'Bo', 'Maria', 'Otto', 'Pia', 'Laura', 'Lucy', 'Sable', 'Owen', 'Willa', 'Gil', 'Mabel', 'Quill', 'Gail', 'Hattie', 'Doris', 'Mr. Carter', 'Jonas', 'Marcel', 'Dale', 'Ivy', 'Wendy', 'Cora', 'Edith', 'Mr. Finch', 'Jude', 'Percy', 'Edna']);
const NEW_SLUGS = Object.keys(EXPECT);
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
if (batch.release !== 'batch-2026-12-28') err('batch', `release is ${batch.release}`);
if (batch.episodes.length !== 5) err('batch', `expected 5 stories, found ${batch.episodes.length}`);
const slugSet = new Set(batch.episodes.map((e) => e.slug));
for (const s of NEW_SLUGS) if (!slugSet.has(s)) err(s, 'missing from batch');
const allSets = new Set();
const allVoices = new Set();
let totalWords = 0;
let warmCount = 0;
for (const b of batch.episodes) {
  const ep = JSON.parse(fs.readFileSync(path.join(EP, `${b.slug}.json`), 'utf8'));
  const man = JSON.parse(fs.readFileSync(path.join(EP, 'generated', `${b.slug}.audio.json`), 'utf8'));
  const slug = ep.slug;
  const exp = EXPECT[slug];
  if (!exp) { err(slug, 'unexpected slug'); continue; }
  const sc = ep.scenes;
  if (ep.release !== 'batch-2026-12-28') err(slug, `release ${ep.release}`);
  if (ep.publishAt !== exp.slot) err(slug, `publishAt ${ep.publishAt}, expected ${exp.slot}`);
  if (ep.niche !== 'in-this-town') err(slug, 'niche is not in-this-town');
  if (ep.voiceStyle !== 'kokoro-storytime') err(slug, `voiceStyle ${ep.voiceStyle}`);
  if (ep.voiceEngine !== 'kokoro-onnx 0.6.1 (Kokoro v1.0, 24 kHz)') err(slug, 'voiceEngine is not Kokoro');
  if (ep.captionStyle !== 'viral') err(slug, 'captionStyle must be viral');
  if (wc(ep.title) > 2) err(slug, `title "${ep.title}" is more than 2 words`);
  if (/in this (town|world|fucking)/i.test(ep.title)) err(slug, 'title must not contain "In this town/world/fucking"');
  if ((ep.altHooks || []).length !== 3) err(slug, 'need 3 altHooks');
  if ((ep.altHooks || []).some((h) => !String(h).startsWith('In this fucking town,'))) err(slug, 'an altHook does not start "In this fucking town,"');
  if (sc.length !== 22) err(slug, `expected 22 shots, found ${sc.length}`);
  if (sc[0].voice !== exp.hook) err(slug, `hook voice differs from doc: ${sc[0].voice}`);
  if (wc(sc[0].voice) > 14) err(slug, `hook has ${wc(sc[0].voice)} words > 14`);
  // ---- UPGRADE 3: line 1 is a flat bold claim, never a question ----
  if (ep.rule !== sc[0].voice) err(slug, 'rule is not the first spoken line');
  if (/\?/.test(sc[0].voice)) err(slug, 'line 1 is a question');
  if (/^(have you|ever|did you|you won't|wait)/i.test(sc[0].voice)) err(slug, 'tease opening, not a bold claim');
  if (!/^In this fucking town,/.test(sc[0].voice)) err(slug, 'story must open "In this fucking town, ..."');
  if (!LOOPHOLE_RE.test(sc[0].voice)) err(slug, 'rule has no loophole word (unless/except/until/but) in the first line');
  if (!NUM_RE.test(sc[0].voice)) err(slug, 'rule has no number or clock in the first line');
  for (const re of OLD_RULES) if (re.test(sc[0].voice)) err(slug, `rule repeats an old rule (${re})`);
  // ---- UPGRADE 1: new opener shot 1, no cut, 7-word text hook, shock number, PART 1 ----
  if (sc[0].framing !== 'wide' || !sc[0].wideSet) err(slug, 'opener must be one wide frame of the real place');
  if (sc[0].cam2 || sc[0].cam3) err(slug, 'opener must have NO cut inside it (no cam2/cam3)');
  if (Math.abs(sc[0].seconds - 2.6) > 0.11) err(slug, `opener is ${sc[0].seconds} s, expected about 2.6 s (first cut ~2.5 s)`);
  if (!moveIsReal(sc[0].cam)) err(slug, 'opener camera has no real move');
  if (sc[0].hook?.big !== 'IN THIS FUCKING TOWN') err(slug, `hook big is "${sc[0].hook?.big}"`);
  const small = sc[0].hook?.small || '';
  if (wc(small) !== 7) err(slug, `opener text hook "${small}" has ${wc(small)} words, need 7`);
  if (!DIGIT_RE.test(small)) err(slug, 'opener 7-word text hook has no shock number');
  const st1 = sc[0].stickers || [];
  if (!st1.some((k) => /^PART 1$/i.test(k.text || ''))) err(slug, 'opener needs the PART 1 sticker from frame one');
  if (!st1.some((k) => (k.kind === 'burst' || k.kind === 'clock') && DIGIT_RE.test(k.text || ''))) err(slug, 'opener needs a visible shock-number sticker with digits');
  if (!st1.some((k) => (k.at ?? 0.12) <= 0)) err(slug, 'opener stickers must be on screen from frame one (at <= 0)');
  if (sc[0].voiceStart !== 0.05) err(slug, 'opener voice must start at 0.05 s');
  const sfx0 = sc[0].sfx || [];
  if (!sfx0.some((c) => c.at <= 0.01)) err(slug, 'opener needs a sound/SFX run-up from 0.0 s');
  if (JSON.stringify(ep).includes('techin60-bed.wav')) err(slug, 'music bed referenced');
  // ---- shot 2: person at risk + counter by 6.0 s ----
  const st2 = sc[1].stickers || [];
  if (!st2.some((k) => k.kind === 'burst' && DIGIT_RE.test(k.text || ''))) err(slug, 'shot 2 needs a counter burst sticker with digits');
  if (!NUM_RE.test(sc[1].voice)) err(slug, 'shot 2 must speak a number (stake by 6 s)');
  if (Math.abs(sc[1].seconds - 3.4) > 0.11) err(slug, `shot 2 is ${sc[1].seconds} s, expected 3.4 s`);
  // ---- audio manifest checks ----
  let frames = 0;
  const startOf = {};
  for (const s of sc) { startOf[s.id] = frames / 30; frames += Math.round(s.seconds * 30); }
  const dur = frames / 30;
  if (frames !== 1950) err(slug, `frames ${frames} != 1950`);
  const m1 = man.scenes[sc[0].id];
  const m2 = man.scenes[sc[1].id];
  if (!m1 || !m2) err(slug, 'audio manifest missing scene 1/2');
  else {
    const end1 = (m1.voiceStart ?? 0) + m1.duration;
    const end2 = startOf[sc[1].id] + (m2.voiceStart ?? 0) + m2.duration;
    if (end1 > sc[0].seconds - 0.05) err(slug, `opener voice ends at ${end1.toFixed(2)} s, after the 2.6 s cut`);
    if (end2 > 6.0 + 0.05) err(slug, `loss line ends at ${end2.toFixed(2)} s, after 6.0 s`);
  }
  for (let i = 0; i < sc.length; i++) {
    const s = sc[i];
    const m = man.scenes[s.id];
    if (!m) { err(slug, `${s.id}: missing from audio manifest`); continue; }
    const limit = s.seconds - 0.05;
    const used = (m.voiceStart ?? 0) + m.duration;
    if (theVoice(s)) {
      if (used > limit + 0.06) err(slug, `${s.id}: voice ends at ${used.toFixed(2)} s > ${limit.toFixed(2)} s`);
      if (!Array.isArray(m.words) || m.words.length !== s.voice.split(/\s+/).length) err(slug, `${s.id}: caption words ${m.words ? m.words.length : 0} != script words ${s.voice.split(/\s+/).length}`);
      if (m.whisperMatch !== true) err(slug, `${s.id}: Whisper did not hear: ${m.heard}`);
      if (m.words && m.words.length && m.words[m.words.length - 1].end > s.seconds + 0.01) err(slug, `${s.id}: caption words run past the shot`);
    } else if (s.voice !== '') err(slug, `${s.id}: silent shot has a voice line`);
  }
  // shots 21-22: no spoken sign-off
  for (const i of [20, 21]) {
    if (sc[i].voice !== '') err(slug, `${sc[i].id}: must be silent (no spoken sign-off)`);
    if ((man.scenes[sc[i].id]?.words || []).length) err(slug, `${sc[i].id}: must have no caption words`);
  }
  // ---- beats / twist / vote / ending ----
  const beats = sc.map((s) => s.beat);
  const want = ['open', 'stake', 'people', 'people', 'beat1', 'beat1', 'beat1', 'beat2', 'beat2', 'beat2', 'beat3', 'beat3', 'beat3', 'turn', 'vote', 'twist', 'twist', 'resolve', 'consequence', 'callback', 'sting', 'ask'];
  for (let i = 0; i < want.length; i++) if (beats[i] !== want[i]) err(slug, `${sc[i].id}: beat ${beats[i]}, expected ${want[i]}`);
  for (const i of [6, 9, 12, 16]) if (!sc[i].cliffhanger) err(slug, `${sc[i].id}: escalation/twist must end on a cliffhanger`);
  const voteIdx = 14;
  if (!/\bor\b/i.test(sc[voteIdx].voice)) err(slug, 'vote shot 15 voice has no "X or Y"');
  if (!(sc[voteIdx].stickers || []).some((k) => k.kind === 'burst' && /\bor\b/i.test(k.text || ''))) err(slug, 'vote shot 15 needs a burst sticker "X or Y"');
  if (!ep.vote || !/\bor\b/i.test(ep.vote)) err(slug, 'episode vote field missing "X or Y"');
  for (const i of [15, 16]) if (!sc[i].twist) err(slug, `${sc[i].id}: twist shot not marked`);
  const tw = startOf[sc[15].id];
  if (tw < 45.0 - 0.05 || tw > 50.0) err(slug, `twist starts at ${tw.toFixed(2)} s, need 45-50 s`);
  if (!sc[17].resolve) err(slug, 'shot 18 must resolve one thing');
  if (!sc[19].callback) err(slug, 'shot 20 must be the callback line');
  if (!sc[20].sting) err(slug, 'shot 21 must be the extra sting');
  if (!sc[21].ask || !sc[21].end) err(slug, 'shot 22 must be the ask card with an end lockup');
  // ---- UPGRADE 4: two-word ask card, comment word = answer, cut in last 2 s ----
  const cw = ep.commentWord || '';
  if (!/^[A-Z]+$/.test(cw) || OLD_COMMENT_WORDS.has(cw)) err(slug, `bad or repeated comment word: ${cw}`);
  if (ep.ctaWord !== cw) err(slug, `ctaWord ${ep.ctaWord} != commentWord ${cw}`);
  const end = sc[21];
  if (end.end?.label !== 'IN THIS FUCKING TOWN') err(slug, `end lockup label is "${end.end?.label}"`);
  if (end.end?.note !== 'PART 1 • MADE-UP STORY') err(slug, `end lockup note is "${end.end?.note}"`);
  if (end.end?.prompt !== `COMMENT ${cw}`) err(slug, `ask card is "${end.end?.prompt}", expected two words "COMMENT ${cw}"`);
  if (wc(end.end?.prompt || '') !== 2) err(slug, 'ask card must be two words');
  const askStart = startOf[end.id];
  if (askStart < 63.0 || askStart > 63.25) err(slug, `ask card cut at ${askStart.toFixed(2)} s, must land in the last 2 s (~63.1 s)`);
  if (Math.abs(end.seconds - 1.9) > 0.06) err(slug, `ask card is ${end.seconds} s, expected 1.9 s`);
  // ---- UPGRADE 5: loop, callback repeats opening noun, end pill ----
  const keyNoun = (ep.keyNoun || '').toLowerCase();
  if (!keyNoun || !ep.rule.toLowerCase().includes(keyNoun)) err(slug, `keyNoun "${ep.keyNoun}" is not in the rule`);
  if (!sc[19].voice.toLowerCase().includes(keyNoun)) err(slug, `callback line does not repeat "${ep.keyNoun}"`);
  if (!end.end?.repeat || !end.end.repeat.toLowerCase().includes(keyNoun)) err(slug, `loop pill "${end.end?.repeat}" does not contain "${keyNoun}"`);
  if (end.end?.repeat !== ep.endRepeat) err(slug, 'end repeat differs from episode endRepeat');
  // ---- names + colour callback ----
  const names = ep.names || [];
  if (names.length < 3 || names.length > 4) err(slug, `names ${names.length} outside 3-4`);
  for (const n of names) if (OLD_NAMES.has(n)) err(slug, `name ${n} repeats an old story`);
  const scriptText = sc.slice(0, 20).map((s) => s.voice).join(' ');
  for (const n of names) {
    const re = new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
    if (!re.test(scriptText)) err(slug, `named person ${n} never appears in the script`);
  }
  let comeback = false;
  for (const n of names) {
    const re = new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
    const first = sc.findIndex((s) => re.test(s.voice));
    if (first < 0) continue;
    for (let i = first + 4; i < 20; i++) if (re.test(sc[i].voice) && COLOUR.test(sc[i].voice)) { comeback = true; break; }
    if (comeback) break;
  }
  if (!comeback) err(slug, 'no named person comes back later with a colour / number detail');
  // ---- caption + hashtags ----
  if (/type your name/i.test(JSON.stringify(ep))) err(slug, 'caption must never say "type your name"');
  const cap = ep.captionLine || '';
  if (!cap.includes(`Comment ${cw} if you want the rest.`)) err(slug, 'caption missing "Comment WORD if you want the rest."');
  if (!cap.includes('PART 1. Made-up story.')) err(slug, 'caption missing PART 1 / Made-up story');
  if (!cap.toLowerCase().includes(keyNoun)) err(slug, `caption missing the key noun "${keyNoun}"`);
  if ((cap.match(/\?/g) || []).length !== 1) err(slug, 'caption must have exactly one question');
  if (!cap.includes(ep.captionQuestion)) err(slug, 'caption must include the captionQuestion');
  const hs = ep.hashtags || [];
  if (hs.length > 5) err(slug, `hashtags ${hs.length} > 5`);
  if (!hs.includes('#inthistown') || !hs.includes('#storytime')) err(slug, 'hashtags missing #inthistown/#storytime');
  const capTags = cap.match(/#[A-Za-z0-9_]+/g) || [];
  if (capTags.length > 5) err(slug, `caption has ${capTags.length} hashtags > 5`);
  if (capTags.length !== hs.length) err(slug, `caption inline hashtags (${capTags.length}) != hashtags list (${hs.length})`);
  for (const h of hs) if (!capTags.includes(h)) err(slug, `hashtag ${h} is not inline in captionLine`);
  // ---- shots / cameras / people / SFX / night shade ----
  let words = 0, multi = 0, maxGap = 0;
  const tight = [];
  for (let i = 0; i < sc.length; i++) {
    const s = sc[i];
    if (!s.keyWord && theVoice(s)) err(slug, `${s.id}: no keyWord`);
    if (!FRAMINGS.includes(s.framing)) err(slug, `${s.id}: bad framing ${s.framing}`);
    if (i > 0 && s.framing === sc[i - 1].framing) err(slug, `${s.id}: same framing as previous`);
    if (s.framing === 'tight') tight.push(i + 1);
    if (!moveIsReal(s.cam)) err(slug, `${s.id}: cam has no real move`);
    if (s.cam2) {
      if (!moveIsReal(s.cam2)) err(slug, `${s.id}: cam2 has no real move`);
      if ((s.cam2.at ?? 0) < 1.4 - 0.011 || (s.cam2.at ?? 0) > 1.71) err(slug, `${s.id}: cam2.at=${s.cam2.at} outside 1.4-1.71`);
      maxGap = Math.max(maxGap, s.cam2.at);
    }
    if (s.cam3) err(slug, `${s.id}: no cam3 in the 2026-12-28 22-shot rig`);
    if (i >= 1 && i <= 20) {
      if (!s.cam2) err(slug, `${s.id}: needs cam2 cut at 1.5 s`);
      else {
        const rest = s.seconds - s.cam2.at;
        if (rest < 1.4 || rest > 1.71) err(slug, `${s.id}: second composition lasts ${rest.toFixed(2)} s outside 1.4-1.7 s`);
        maxGap = Math.max(maxGap, rest);
      }
    }
    if (!(s.fx && typeof s.fx.dark === 'number' && s.fx.dark >= 0.12)) err(slug, `${s.id}: no night shade (fx.dark)`);
    const people = s.cast || [];
    if (people.length < 1 || people.length > 5) err(slug, `${s.id}: ${people.length} people in shot (need 1-5)`);
    if (i < 20) {
      if (people.length >= 2) multi++;
      if (!s.sfx || !s.sfx.length) err(slug, `${s.id}: no SFX cue`);
      words += theVoice(s) ? wc(s.voice) : 0;
      if (i > 0 && theVoice(s) && wc(s.voice) > 11) err(slug, `${s.id}: ${wc(s.voice)} words > 11`);
    }
  }
  if (tight.length > 0) err(slug, `${tight.length} tight close-ups (need 0)`);
  const multiPct = (100 * multi) / 20;
  if (multiPct < 50) err(slug, `two-or-more-people shots ${multiPct.toFixed(1)}% below 50%`);
  if (maxGap > 1.71) err(slug, `a composition lasts ${maxGap.toFixed(2)} s > 1.71 s`);
  if (!sc.some((s) => s.walk)) err(slug, 'no walk shot');
  if (!sc.some((s) => s.touch)) err(slug, 'no hand-touch shot');
  if (!sc[20].stickers || !sc[20].stickers.some((k) => k.kind === 'burst')) err(slug, 'sting shot needs a burst sticker');
  if (!(sc[20].sfx || []).some((c) => ['boom', 'bell', 'ding'].includes(c.name))) err(slug, 'sting shot needs a boom/bell/ding cue');
  // sets
  const sets = new Set(sc.map((s) => s.set));
  if (sets.size !== 1) err(slug, `uses ${sets.size} locations, need exactly 1`);
  const set = [...sets][0];
  if (!BATCH_SETS.has(set)) err(slug, `set ${set} is not one of this batch's 5 real-place sets`);
  allSets.add(set);
  // Kokoro multi-voice
  const vset = new Set();
  for (const s of sc.slice(0, 20)) for (const v of (man.scenes[s.id]?.voiceIds || [])) vset.add(v);
  if (vset.size < 3) err(slug, `only ${vset.size} voices in the story (need >= 3)`);
  for (const v of vset) allVoices.add(v);
  const vmap = ep.voices || {};
  if (!vmap.narrator || !vmap.hero || vmap.narrator === vmap.hero) err(slug, 'episode voices need a narrator and a separate hero voice');
  const nonNarr = [...vset].filter((v) => v !== vmap.narrator).length;
  if (nonNarr < 2) err(slug, 'need at least 2 non-narrator voices (hero + a second character)');
  if (ep.warm) warmCount++;
  totalWords += words;
  console.log(`${bad ? '----' : 'OK  '} ${slug}: "${ep.title}" | 22 shots, ${dur.toFixed(2)} s, ${words} words, set=${set}, voices=${vset.size}, vote="${ep.vote}" @15, comment=${cw}, twist@${tw.toFixed(1)}s, ask@${askStart.toFixed(1)}s, ${multiPct.toFixed(0)}% multi-person`);
}
if (warmCount < 1) err('batch', 'need at least one warmer story');
if (allSets.size !== 5) err('batch', `batch uses ${allSets.size} different sets, need 5`);
if (allVoices.size < 4) err('batch', `batch uses ${allVoices.size} different voices, need at least 4`);
console.log(`\nbatch 2026-12-28 gate: ${bad ? bad + ' problem(s)' : 'all 5 stories pass'} (${totalWords} spoken words, ${warmCount} warm, ${allSets.size} sets, ${allVoices.size} voices).`);
process.exit(bad ? 1 : 0);

function theVoice(s) { return typeof s.voice === 'string' && s.voice.trim().length > 0; }
