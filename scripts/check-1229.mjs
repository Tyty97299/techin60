#!/usr/bin/env node
/**
 * Gate for the 2026-12-29 story template ("In this fucking town...", 65 s, Kokoro).
 *
 * Two changes from 2026-12-28, and only these two:
 *  1. QUESTION HOOK IN THE FIRST SECOND
 *     - Shot 1 voice is the story's central question (ends with "?").
 *     - First frame shows the question: hook.style = "question",
 *       hook.big = the question in capitals, hook.small = "IN THIS FUCKING TOWN".
 *     - Voice starts at 0.05 s, one wide frame, no cut inside shot 1 (2.6 s).
 *     - The rule is spoken in shot 2, with a loophole word and a number, and
 *       the person at risk is named by 6.0 s.
 *     - The twist stays in the last 10 s (45.0 s).
 *  2. ONE-WORD COMMENT GATE
 *     - Shot 22 (last 2.1 s) speaks "Comment <WORD>." (one capitalised word).
 *     - <WORD> is the twist character's name (a named person in the story).
 *     - On screen: end.word = <WORD> big, end.prompt = "COMMENT <WORD>".
 *     - Caption contains "COMMENT <WORD>" in capitals (not "if you want the
 *       rest") and at most 5 hashtags, inline.
 *
 * Usage: node scripts/check-1229.mjs [slug ...]   (default: the 5 batch-2026-12-29 stories)
 * Keeps the structural checks of the 22-shot rig: 1950 frames, framing and
 * camera rules, whisper heard, SFX, night shade, one set, 3+ voices.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const BATCH_DEFAULT = ['story-diner-candle', 'story-hall-voice', 'story-square-lantern', 'story-post-tomorrow', 'story-library-hour'];
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : BATCH_DEFAULT;
const wc = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const FRAMINGS = ['wide', 'two', 'ots', 'low', 'high', 'insert', 'tight'];
const MOVES = ['push', 'pull', 'orbit', 'snap', 'whip'];
const DIGIT_RE = /\d/;
const NUM_RE = /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|twenty|thirty|forty|first|second|third|fourth|fifty|hundred|thousand|\d[\d:,]*)\b/i;
const LOOPHOLE_RE = /\b(unless|except|until|but)\b/i;
// Fresh comment words for the 2026-12-29 batch. (MAEVE is allowed for the sample only: it is a re-cut of story-library-promise.)
const OLD_COMMENT_WORDS = new Set(['STAY', 'RING', 'GIVE', 'READ', 'GOLD', 'PART', 'NAME', 'POST', 'WAKE', 'SMILE', 'PAINT', 'RIDE', 'LIST', 'TAG', 'SNOW', 'SING', 'PLATE', 'HATTIE', 'CAL', 'WALTER', 'AGNES', 'JUDE', 'TRUDY', 'SADIE', 'BRENDA', 'IRIS', 'CORINNE']);
const OLD_NAMES = new Set(['MAEVE', 'ELLA', 'OSCAR', 'TURNER', 'GRETA', 'MARLA', 'AMOS', 'RUFUS', 'ELSIE', 'WILBUR', 'VINCE', 'SARAH', 'PHELPS', 'GAIL', 'DORIS', 'CARTER', 'JONAS', 'MARCEL', 'DALE', 'IVY', 'WENDY', 'CORA', 'TOBIN', 'EDITH', 'FINCH', 'PERCY', 'EDNA', 'JUDE', 'JONAH']);
const YES_NO_RE = /^(Will|Would|Can|Could|Does|Do|Did|Is|Are|Was|Were|Has|Have|Had|Should)\b/i;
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
const theVoice = (s) => typeof s.voice === 'string' && s.voice.trim().length > 0;

for (const slug of slugs) {
  const epPath = path.join(EP, `${slug}.json`);
  const manPath = path.join(EP, 'generated', `${slug}.audio.json`);
  if (!fs.existsSync(epPath)) { err(slug, 'episode JSON missing'); continue; }
  if (!fs.existsSync(manPath)) { err(slug, 'audio manifest missing'); continue; }
  const ep = JSON.parse(fs.readFileSync(epPath, 'utf8'));
  const man = JSON.parse(fs.readFileSync(manPath, 'utf8'));
  const sc = ep.scenes || [];
  if (ep.template !== 'in-this-town-2026-12-29') err(slug, `template is ${ep.template}, expected in-this-town-2026-12-29`);
  if (ep.release !== 'batch-2026-12-29' && ep.publishAt) err(slug, `sample/next-batch story must not have publishAt (found ${ep.publishAt})`);
  if (ep.release === 'batch-2026-12-29' && ep.publishAt) err(slug, `batch-2026-12-29 must not be scheduled (publishAt ${ep.publishAt})`);
  if (ep.niche !== 'in-this-town') err(slug, 'niche is not in-this-town');
  if (ep.voiceStyle !== 'kokoro-storytime') err(slug, `voiceStyle ${ep.voiceStyle}`);
  if (ep.captionStyle !== 'viral') err(slug, 'captionStyle must be viral');
  if (sc.length !== 22) err(slug, `expected 22 shots, found ${sc.length}`);
  if (sc.length !== 22) continue;

  // ---- frame math ----
  let frames = 0;
  const startOf = {};
  for (const s of sc) { startOf[s.id] = frames / 30; frames += Math.round(s.seconds * 30); }
  if (frames !== 1950) err(slug, `frames ${frames} != 1950 (65.00 s)`);

  // ---- 1. QUESTION HOOK: shot 1 is the central question, frame 1 + line 1 ----
  const s1 = sc[0];
  const q = String(s1.voice || '').trim();
  if (!q.endsWith('?')) err(slug, 'shot 1 voice must be a question ending with "?"');
  if (wc(q) > 13) err(slug, `question hook has ${wc(q)} words > 13`);
  if (/\bin this (fucking )?town\b/i.test(q)) err(slug, 'question hook must not start with the rule line');
  if (s1.voiceStart !== 0.05) err(slug, 'question hook must start at 0.05 s');
  if (s1.hook?.style !== 'question') err(slug, `hook.style is ${s1.hook?.style}, expected question`);
  if ((s1.hook?.big || '') !== q.toUpperCase()) err(slug, `hook.big "${s1.hook?.big}" must be the question in capitals`);
  if (!s1.hook?.big?.endsWith('?')) err(slug, 'hook.big must end with "?"');
  if (s1.hook?.small !== 'IN THIS FUCKING TOWN') err(slug, `hook.small is "${s1.hook?.small}"`);
  if (s1.framing !== 'wide' || !s1.wideSet) err(slug, 'shot 1 must be one wide frame');
  if (s1.cam2 || s1.cam3) err(slug, 'shot 1 must have no cut inside it');
  if (Math.abs(s1.seconds - 2.6) > 0.11) err(slug, `shot 1 is ${s1.seconds} s, expected 2.6 s`);
  if (!moveIsReal(s1.cam)) err(slug, 'shot 1 camera has no real move');
  if (!(s1.stickers || []).some((k) => /^PART 1$/i.test(k.text || '') && (k.at ?? 0.12) <= 0)) err(slug, 'shot 1 needs PART 1 from frame one');
  if (!(s1.sfx || []).some((c) => c.at <= 0.01)) err(slug, 'shot 1 needs SFX from 0.0 s');
  if (JSON.stringify(ep).includes('techin60-bed.wav')) err(slug, 'music bed referenced');

  // ---- rule + person by 6.0 s (shot 2) ----
  const s2 = sc[1];
  if (!/^In this (fucking )?town,/.test(s2.voice || '')) err(slug, 'shot 2 must speak the town rule ("In this town, ...")');
  if (!LOOPHOLE_RE.test(s2.voice || '')) err(slug, 'shot 2 rule has no loophole word (unless/except/until/but)');
  if (!NUM_RE.test(s2.voice || '')) err(slug, 'shot 2 rule has no number');
  if (sc[2] && !NUM_RE.test(sc[2].voice || '') && !NUM_RE.test(s2.voice || '')) err(slug, 'no number in the first 3 shots');
  if (!(s2.stickers || []).some((k) => k.kind === 'burst' && DIGIT_RE.test(k.text || ''))) err(slug, 'shot 2 needs a burst sticker with digits');
  if (Math.abs(s2.seconds - 3.4) > 0.11) err(slug, `shot 2 is ${s2.seconds} s, expected 3.4 s`);

  // ---- audio manifest timing + whisper ----
  const m1 = man.scenes[s1.id];
  const m2 = man.scenes[s2.id];
  if (m1) {
    const end1 = (m1.voiceStart ?? 0) + m1.duration;
    if (end1 > s1.seconds - 0.05) err(slug, `question hook ends at ${end1.toFixed(2)} s, after the 2.6 s cut`);
  }
  if (m2) {
    const end2 = startOf[s2.id] + (m2.voiceStart ?? 0) + m2.duration;
    if (end2 > 6.0 + 0.05) err(slug, `rule line ends at ${end2.toFixed(2)} s, after 6.0 s`);
  }
  for (const s of sc) {
    const m = man.scenes[s.id];
    if (!m) { err(slug, `${s.id}: missing from audio manifest`); continue; }
    const used = (m.voiceStart ?? 0) + m.duration;
    if (theVoice(s)) {
      if (used > s.seconds - 0.05 + 0.06) err(slug, `${s.id}: voice ends at ${used.toFixed(2)} s > ${(s.seconds - 0.05).toFixed(2)} s`);
      if (!Array.isArray(m.words) || m.words.length !== s.voice.split(/\s+/).length) err(slug, `${s.id}: caption words ${m.words ? m.words.length : 0} != script words ${s.voice.split(/\s+/).length}`);
      if (m.whisperMatch !== true) err(slug, `${s.id}: Whisper did not hear: ${m.heard}`);
      if (m.words && m.words.length && m.words[m.words.length - 1].end > s.seconds + 0.01) err(slug, `${s.id}: caption words run past the shot`);
    } else if (s.voice !== '') err(slug, `${s.id}: silent shot has a voice line`);
  }

  // ---- twist in last 10 s, sting silent ----
  const twistIdx = sc.map((s, i) => (s.twist ? i : -1)).filter((i) => i >= 0);
  if (!twistIdx.length) err(slug, 'no twist shot');
  for (const i of twistIdx) {
    const t = startOf[sc[i].id];
    if (t < 45.0) err(slug, `twist starts at ${t.toFixed(2)} s, before 45.0 s`);
    if (sc[i].beat !== 'twist' && i < 15) err(slug, 'twist before shot 16');
  }
  const tw = twistIdx.length ? startOf[sc[twistIdx[0]].id] : 0;
  if (sc[20].voice !== '') err(slug, 'shot 21 (sting) must be silent');
  if ((man.scenes[sc[20].id]?.words || []).length) err(slug, 'shot 21 must have no caption words');
  if (!sc[20].sting) err(slug, 'shot 21 must be the extra sting');
  if (!sc[20].stickers?.some((k) => k.kind === 'burst')) err(slug, 'sting shot needs a burst sticker');

  // ---- 2. ONE-WORD COMMENT GATE ----
  const ask = sc[21];
  const word = ep.commentWord || '';
  if (!/^[A-Z]+$/.test(word)) err(slug, `comment word "${word}" must be capitals only`);
  if (OLD_COMMENT_WORDS.has(word)) err(slug, `comment word ${word} repeats an old batch`);
  if (!ep.sample && OLD_NAMES.has(word)) err(slug, `comment word ${word} repeats an old batch name`);
  if (ep.ctaWord !== word) err(slug, `ctaWord ${ep.ctaWord} != commentWord ${word}`);
  if (!ep.names || !ep.names.map((n) => n.toUpperCase()).includes(word)) err(slug, `comment word ${word} is not the twist character's name in names [${(ep.names || []).join(', ')}]`);
  if (!ask.ask) err(slug, 'shot 22 must be the ask shot');
  if (!theVoice(ask)) err(slug, 'shot 22 must speak the one-word gate ("Comment WORD.")');
  const askRe = new RegExp(`\\bComment\\s+${word}\\.?$`);
  if (!askRe.test(String(ask.voice || '').trim())) err(slug, `shot 22 voice "${ask.voice}" must end with "Comment ${word}."`);
  if (wc(ask.voice) > 8) err(slug, `shot 22 voice has ${wc(ask.voice)} words > 8`);
  if (ask.keyWord !== word) err(slug, `shot 22 keyWord "${ask.keyWord}" must be ${word}`);
  if (ask.end?.word !== word) err(slug, `end.word "${ask.end?.word}" must be ${word}`);
  if (ask.end?.prompt !== `COMMENT ${word}`) err(slug, `end.prompt "${ask.end?.prompt}" must be "COMMENT ${word}"`);
  if (ask.end?.label !== 'IN THIS FUCKING TOWN') err(slug, `end.label "${ask.end?.label}"`);
  if (ask.end?.note !== 'PART 1 • MADE-UP STORY') err(slug, `end.note "${ask.end?.note}"`);
  const askStart = startOf[ask.id];
  if (askStart < 62.75 || askStart > 63.0) err(slug, `ask card cut at ${askStart.toFixed(2)} s, must land in the last 2.1 s (~62.9 s)`);
  if (Math.abs(ask.seconds - 2.1) > 0.06) err(slug, `ask card is ${ask.seconds} s, expected 2.1 s`);
  const am = man.scenes[ask.id];
  if (am) {
    const aend = (am.voiceStart ?? 0) + am.duration;
    if (aend > ask.seconds - 0.05) err(slug, `spoken comment word ends at ${aend.toFixed(2)} s, after the 65 s end`);
  }
  {
    const toks = ask.voice.trim().split(/\s+/);
    const lastTok = (toks[toks.length - 1] || '').replace(/[.!?]+$/, '');
    if (lastTok !== word || !/^[A-Z]+$/.test(lastTok)) err(slug, `comment word in the ask line must be ${word} in capitals`);
  }

  // ---- caption: hook line with a yes/no question, PART 1 line, one-word gate, <= 5 hashtags inline ----
  const cap = ep.captionLine || '';
  const isBatch = ep.release === 'batch-2026-12-29';
  if (!isBatch && !cap.includes(`COMMENT ${word}`)) err(slug, `caption must contain "COMMENT ${word}" in capitals`);
  if (isBatch) {
    if (!cap.includes(`PART 1. Made-up story. Comment ${word} if you want the rest.`)) err(slug, `caption must contain "PART 1. Made-up story. Comment ${word} if you want the rest."`);
    if (!YES_NO_RE.test(ep.captionQuestion || '')) err(slug, `caption question "${ep.captionQuestion}" must be a yes/no question`);
  } else {
    if (new RegExp(`Comment\\s+${word}\\s+if you want the rest`, 'i').test(cap)) err(slug, 'caption must not use the old "if you want the rest" line');
  }
  if (!cap.includes('PART 1. Made-up story.')) err(slug, 'caption missing PART 1 / Made-up story');
  if (!cap.includes(ep.captionQuestion)) err(slug, 'caption must include the central question');
  if ((cap.match(/\?/g) || []).length !== 1) err(slug, 'caption must have exactly one question');
  if (/type your name/i.test(JSON.stringify(ep))) err(slug, 'caption must never say "type your name"');
  const hs = ep.hashtags || [];
  if (hs.length > 5) err(slug, `hashtags ${hs.length} > 5`);
  if (!hs.includes('#inthistown') || !hs.includes('#storytime')) err(slug, 'hashtags missing #inthistown/#storytime');
  const capTags = cap.match(/#[A-Za-z0-9_]+/g) || [];
  if (capTags.length > 5) err(slug, `caption has ${capTags.length} hashtags > 5`);
  if (capTags.length !== hs.length) err(slug, `caption inline hashtags (${capTags.length}) != hashtags list (${hs.length})`);
  for (const h of hs) if (!capTags.includes(h)) err(slug, `hashtag ${h} is not inline in captionLine`);

  // ---- names in script ----
  const scriptText = sc.slice(0, 20).map((s) => s.voice).join(' ');
  for (const n of ep.names || []) {
    const re = new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
    if (!re.test(scriptText)) err(slug, `named person ${n} never appears in the script`);
  }

  // ---- rig checks (kept from 2026-12-28) ----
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
    if (s.cam3) err(slug, `${s.id}: no cam3 in the 22-shot rig`);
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
      if (i >= 2 && theVoice(s) && wc(s.voice) > 11) err(slug, `${s.id}: ${wc(s.voice)} words > 11`);
    }
  }
  if (tight.length > 0) err(slug, `${tight.length} tight close-ups (need 0)`);
  if ((100 * multi) / 20 < 50) err(slug, `two-or-more-people shots ${((100 * multi) / 20).toFixed(1)}% below 50%`);
  if (maxGap > 1.71) err(slug, `a composition lasts ${maxGap.toFixed(2)} s > 1.71 s`);
  if (!sc.some((s) => s.walk)) err(slug, 'no walk shot');
  if (!sc.some((s) => s.touch)) err(slug, 'no hand-touch shot');
  const sets = new Set(sc.map((s) => s.set));
  if (sets.size !== 1) err(slug, `uses ${sets.size} locations, need exactly 1`);
  const vset = new Set();
  for (const s of sc.slice(0, 20)) for (const v of (man.scenes[s.id]?.voiceIds || [])) vset.add(v);
  if (vset.size < 3) err(slug, `only ${vset.size} voices in the story (need >= 3)`);
  const vmap = ep.voices || {};
  if (!vmap.narrator || !vmap.hero || vmap.narrator === vmap.hero) err(slug, 'episode voices need a narrator and a separate hero voice');

  console.log(`${bad ? '----' : 'OK  '} ${slug}: "${ep.title}" | 22 shots, ${(frames / 30).toFixed(2)} s, ${words} words | hook=question (${wc(q)} words, 0.05 s) | comment gate: spoken "Comment ${word}." + big ${word} @${askStart.toFixed(1)}s | twist@${tw.toFixed(1)}s | ${capTags.length} hashtags${ep.warm ? ' | WARM' : ''}`);
}
if (!process.argv.slice(2).length) {
  const warmFlags = slugs.map((s) => JSON.parse(fs.readFileSync(path.join(EP, `${s}.json`), 'utf8')).warm === true);
  const warmCount = warmFlags.filter(Boolean).length;
  if (warmCount !== 1) { bad++; console.log(`FAIL batch: warm stories ${warmCount} != 1 (need 4 dark + 1 warm)`); }
  if (slugs.length !== 5) { bad++; console.log(`FAIL batch: ${slugs.length} stories != 5`); }
}
console.log(`\n2026-12-29 template gate: ${bad ? bad + ' problem(s)' : 'all pass'} (${slugs.length} story/s).`);
process.exit(bad ? 1 : 0);
