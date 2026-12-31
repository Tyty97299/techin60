#!/usr/bin/env node
/**
 * Gate for batch-2026-12-31 ("In this fucking town...", 65 s, Kokoro).
 * Applies the five mandatory 2026-12-30 upgrades:
 *  1. One ownable word (the comment word) + signature SFX, heard inside the
 *     first 5 s in the rule, again at the twist payoff and in the closing line.
 *  2. 3-5 plants listed in the episode JSON (name, timeIn, timePaidOff): each
 *     said once before the trouble (shots 2-3, before 9.0 s) and paid off by
 *     the end. At least one small payoff before 60.0 s.
 *  3. Closing line (shot 20, 57.0 s) is "Now ..." + the rule in about eight
 *     words, framed on frame one's exact camera.
 *  4. First frame: rule card on every shot to the last frame, 1-2 word title,
 *     narrator's first seven words word for word on screen, hero big at centre
 *     (scale >= 0.95) by 1.5 s.
 *  5. Hard cut to the exception at 9.0 s (shot 4, single locked composition,
 *     no cam2). Camera moves ONLY in the escalation block (shots 5-13). All
 *     other shots are locked cameras (hard cuts between locked compositions).
 * Keeps the 2026-12-29/30 base: 1950 frames, 22 shots, twist at 45.0 s, silent
 * sting, one-word comment gate, caption question + gate + <= 5 inline tags.
 *
 * Usage: node scripts/check-1230.mjs [slug ...]   (default: 5 batch-2026-12-31 stories)
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const BATCH_DEFAULT = ['story-diner-burn', 'story-hall-scream', 'story-library-chime', 'story-post-bite', 'story-square-wish'];
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : BATCH_DEFAULT;
const wc = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const FRAMINGS = ['wide', 'two', 'ots', 'low', 'high', 'insert', 'tight'];
const MOVES = ['push', 'pull', 'orbit', 'snap', 'whip'];
const DIGIT_RE = /\d/;
const NUM_RE = /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|twenty|thirty|forty|first|second|third|fourth|fifty|hundred|thousand|\d[\d:,]*)\b/i;
const LOOPHOLE_RE = /\b(unless|except|until|but)\b/i;
const YES_NO_RE = /^(Will|Would|Can|Could|Does|Do|Did|Is|Are|Was|Were|Has|Have|Had|Should)\b/i;
const OLD_COMMENT_WORDS = new Set(['STAY', 'RING', 'GIVE', 'READ', 'GOLD', 'PART', 'NAME', 'POST', 'WAKE', 'SMILE', 'PAINT', 'RIDE', 'LIST', 'TAG', 'SNOW', 'SING', 'PLATE', 'HATTIE', 'CAL', 'WALTER', 'AGNES', 'JUDE', 'TRUDY', 'SADIE', 'BRENDA', 'IRIS', 'CORINNE', 'RUBY', 'NOAH', 'FAYE', 'NATHAN', 'EFFIE', 'MAEVE', 'HUM', 'KNOCK', 'TICK', 'CLICK', 'BELLS']);
const OLD_RULES = [/last bus/i, /bell rings four/i, /nobody eats alone/i, /late book/i, /every door locks/i, /9:15/i, /well keeps/i, /mirrors swap/i, /old toys/i, /lie shrinks/i, /lost my voice/i, /wrong mum/i, /old room/i, /black phone/i, /last photo/i, /elevator/i, /the lift costs/i, /one parcel/i, /the dark takes/i, /photo buys/i, /one red door/i, /reflection walks/i, /candle steals/i, /cameras keep/i, /pick your shadow/i, /every wish costs/i, /last trains? keep/i, /last calls come/i, /letters arrive one week/i, /library books show/i, /one bell chooses/i, /red gets your house/i, /front door picks/i, /night bus only stops/i, /santa takes one child/i, /gift stays wrapped/i, /snow falls on one street/i, /carol is always wrong/i, /nobody leaves before twelve/i, /refills cost/i, /doors cost one year/i, /wells give one wish/i, /letters wait one year/i, /books cost one promise/i, /candle takes one memory/i, /hall doors cost/i, /lanterns hold/i, /postcards cost/i, /stories cost one hour/i, /candles hum/i, /one door knocks back/i, /clocks tick one year/i, /stamps click one year/i, /bells give one hour/i];
let bad = 0;
const err = (slug, msg) => { bad++; console.log(`FAIL ${slug}: ${msg}`); };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const isLocked = (cam) => {
  if (!cam) return false;
  return cam.move === 'still' && dist(cam.from, cam.to) === 0 && dist(cam.lookFrom, cam.lookTo) === 0;
};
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
const sameCam = (a, b) => JSON.stringify(a) === JSON.stringify(b);

for (const slug of slugs) {
  const epPath = path.join(EP, `${slug}.json`);
  const manPath = path.join(EP, 'generated', `${slug}.audio.json`);
  if (!fs.existsSync(epPath)) { err(slug, 'episode JSON missing'); continue; }
  if (!fs.existsSync(manPath)) { err(slug, 'audio manifest missing'); continue; }
  const ep = JSON.parse(fs.readFileSync(epPath, 'utf8'));
  const man = JSON.parse(fs.readFileSync(manPath, 'utf8'));
  const sc = ep.scenes || [];
  if (ep.template !== 'in-this-town-2026-12-31') err(slug, `template is ${ep.template}`);
  if (ep.release !== 'batch-2026-12-31') err(slug, `release ${ep.release}`);
  if (ep.publishAt) err(slug, `batch-2026-12-31 must not be scheduled (publishAt ${ep.publishAt})`);
  if (ep.niche !== 'in-this-town') err(slug, 'niche is not in-this-town');
  if (ep.voiceStyle !== 'kokoro-storytime') err(slug, `voiceStyle ${ep.voiceStyle}`);
  if (ep.captionStyle !== 'viral') err(slug, 'captionStyle must be viral');
  if (sc.length !== 22) err(slug, `expected 22 shots, found ${sc.length}`);
  if (sc.length !== 22) continue;
  if (ep.voiceEngine !== 'kokoro-onnx 0.6.1 (Kokoro v1.0, 24 kHz)') err(slug, 'voiceEngine is not Kokoro');

  // ---- timing / frame math ----
  let frames = 0;
  const startOf = {};
  for (const s of sc) { startOf[s.id] = frames / 30; frames += Math.round(s.seconds * 30); }
  if (frames !== 1950) err(slug, `frames ${frames} != 1950 (65.00 s)`);
  if (Math.abs(sc[0].seconds - 3.2) > 0.02) err(slug, `shot 1 is ${sc[0].seconds} s, expected 3.2`);
  if (Math.abs(sc[1].seconds - 2.8) > 0.02) err(slug, `shot 2 is ${sc[1].seconds} s, expected 2.8`);
  for (let i = 2; i <= 19; i++) if (Math.abs(sc[i].seconds - 3.0) > 0.02) err(slug, `${sc[i].id} is ${sc[i].seconds} s, expected 3.0`);
  if (Math.abs(sc[20].seconds - 2.9) > 0.02) err(slug, `shot 21 is ${sc[20].seconds} s, expected 2.9`);
  if (Math.abs(sc[21].seconds - 2.1) > 0.02) err(slug, `shot 22 is ${sc[21].seconds} s, expected 2.1`);

  // ---- 4. FIRST FRAME: 1-2 word title, first seven words, rule card, hero big ----
  const titleWords = String(ep.title || '').trim().split(/\s+/).filter(Boolean);
  if (titleWords.length < 1 || titleWords.length > 2) err(slug, `title "${ep.title}" is not 1-2 words`);
  if (/in this (town|world|fucking)/i.test(ep.title)) err(slug, 'title must not contain "In this town/world/fucking"');
  const s1 = sc[0];
  const rule = String(ep.rule || '');
  const first7 = rule.trim().split(/\s+/).slice(0, 7).join(' ').toUpperCase();
  if (s1.voice !== rule) err(slug, 'shot 1 voice must be the rule line');
  if (!/^In this town,/.test(rule)) err(slug, 'rule must start "In this town,"');
  if (!LOOPHOLE_RE.test(rule)) err(slug, 'rule has no loophole word');
  if (!NUM_RE.test(rule)) err(slug, 'rule has no number or clock');
  if (wc(rule) < 8 || wc(rule) > 13) err(slug, `rule has ${wc(rule)} words (need 8-13)`);
  for (const re of OLD_RULES) if (re.test(rule)) err(slug, `rule repeats an old rule (${re})`);
  if (s1.hook?.style !== 'rule') err(slug, `hook.style ${s1.hook?.style}, expected rule`);
  if (s1.hook?.big !== titleWords.join(' ').toUpperCase()) err(slug, `hook.big "${s1.hook?.big}" must be the 1-2 word title in capitals`);
  if (wc(s1.hook?.big || '') > 2) err(slug, `hook.big has ${wc(s1.hook?.big)} words > 2`);
  if (s1.hook?.small !== first7) err(slug, `hook.small "${s1.hook?.small}" must be the first 7 words "${first7}"`);
  if (s1.framing !== 'wide' || !s1.wideSet) err(slug, 'shot 1 must be one wide frame');
  if (s1.cam2 || s1.cam3) err(slug, 'shot 1 must have no cut inside it');
  if (!isLocked(s1.cam)) err(slug, 'shot 1 camera must be locked');
  const hero1 = (s1.cast || []).find((c) => c.look === 'hero');
  if (!hero1) err(slug, 'shot 1 has no hero');
  else {
    if (Math.abs(hero1.x) > 0.25) err(slug, 'shot 1 hero must be centred');
    if ((hero1.scale ?? 0.85) < 0.95) err(slug, 'shot 1 hero scale < 0.95 (hero must be big)');
    if ((hero1.z ?? 0) < 0.9) err(slug, 'shot 1 hero must stand in front');
  }
  if (!(s1.stickers || []).some((k) => /^PART 1$/i.test(k.text || '') && (k.at ?? 0.12) <= 0)) err(slug, 'shot 1 needs PART 1 from frame one');
  if (s1.voiceStart !== 0.05) err(slug, 'rule voice must start at 0.05 s');
  if (JSON.stringify(ep).includes('techin60-bed.wav')) err(slug, 'music bed referenced');

  // ---- rule card on every shot to the last frame ----
  if (!ep.ruleCard || ep.ruleCard !== rule.toUpperCase()) err(slug, 'ruleCard must be the rule in capitals');
  for (const s of sc) if (s.ruleCard !== ep.ruleCard) err(slug, `${s.id}: missing ruleCard (rule card must stay to the last frame)`);

  // ---- 1. own word + signature SFX at rule, payoff, closing, gate ----
  const word = ep.commentWord || '';
  if (!/^[A-Z]+$/.test(word)) err(slug, `comment word "${word}" must be capitals only`);
  if (OLD_COMMENT_WORDS.has(word)) err(slug, `comment word ${word} repeats an old batch`);
  if (ep.ctaWord !== word || ep.ownWord !== word) err(slug, 'ctaWord/ownWord must equal commentWord');
  if (!new RegExp(`\\b${word.toLowerCase()}s?\\b`).test(rule.toLowerCase())) err(slug, `own word ${word} is not spoken in the rule`);
  const sig = ep.sigSfx;
  if (!['bell', 'boing', 'boom', 'click', 'ding', 'knock', 'pop', 'whoosh'].includes(sig)) err(slug, `sigSfx ${sig} invalid`);
  if (!(s1.sfx || []).some((c) => c.name === sig && c.at <= 0.3)) err(slug, 'rule shot needs the signature SFX inside the first 5 s');
  const payoffText = [sc[15].voice, sc[16].voice].join(' ').toLowerCase();
  if (!new RegExp(`\\b${word.toLowerCase()}\\b`).test(payoffText)) err(slug, `own word ${word} not heard at the twist payoff (shots 16-17)`);
  if (!(sc[15].sfx || []).some((c) => c.name === sig) && !(sc[16].sfx || []).some((c) => c.name === sig)) err(slug, 'twist payoff needs the signature SFX');
  if (!(sc[19].sfx || []).some((c) => c.name === sig)) err(slug, 'closing shot needs the signature SFX');

  // ---- 3. closing line "Now ..." + rule (~8 words) on frame one's angle ----
  const closing = String(ep.closingLine || '');
  if (!/^Now\s/.test(closing)) err(slug, `closing line must start "Now ": ${closing}`);
  if (sc[19].voice !== closing) err(slug, 'shot 20 voice must be the closing line');
  if (wc(closing) < 7 || wc(closing) > 10) err(slug, `closing line has ${wc(closing)} words (need about 8)`);
  if (!new RegExp(`\\b${word.toLowerCase()}\\b`).test(closing.toLowerCase())) err(slug, `closing line must repeat the own word ${word}`);
  if (!sameCam(sc[19].cam, s1.cam) || sc[19].cam2) err(slug, 'closing shot must use frame one\'s exact camera (no cut)');
  if (sc[19].framing !== s1.framing || !sc[19].wideSet) err(slug, 'closing shot must match frame one framing');

  // ---- 5. hard cut to the exception at 9-14 s, locked camera on the horror beat ----
  const s4 = sc[3];
  if (s4.beat !== 'exception') err(slug, `shot 4 beat is ${s4.beat}, expected exception`);
  if (Math.abs(startOf[s4.id] - 9.0) > 0.02) err(slug, `exception cut at ${startOf[s4.id].toFixed(2)} s, expected 9.0 s`);
  if (s4.cam2 || s4.cam3) err(slug, 'exception shot must be one locked composition (no cam2)');
  if (!isLocked(s4.cam)) err(slug, 'exception/horror beat camera must be locked');
  // camera moves belong in the escalation block only
  const ESC = new Set([4, 5, 6, 7, 8, 9, 10, 11, 12]);
  for (let i = 0; i < sc.length; i++) {
    const s = sc[i];
    if (ESC.has(i)) {
      if (s.move === 'still' || !moveIsReal(s.cam)) err(slug, `${s.id}: escalation shot needs a real camera move`);
      if (!s.cam2) err(slug, `${s.id}: escalation shot needs cam2 cut`);
      else {
        if (!moveIsReal(s.cam2)) err(slug, `${s.id}: escalation cam2 needs a real camera move`);
        const at = s.cam2.at ?? 0;
        const rest = s.seconds - at;
        if (at < 1.4 - 0.011 || at > 1.71 || rest < 1.4 - 0.011 || rest > 1.71) err(slug, `${s.id}: cam2.at=${at} outside 1.4-1.71 (rest ${rest.toFixed(2)})`);
      }
    } else {
      if (!isLocked(s.cam)) err(slug, `${s.id}: camera must be locked outside the escalation block`);
      if (s.cam2) {
        if (!isLocked(s.cam2)) err(slug, `${s.id}: cam2 must be locked outside the escalation block`);
        const at = s.cam2.at ?? 0;
        const rest = s.seconds - at;
        if (at < 1.4 - 0.011 || at > 1.71 || rest < 1.4 - 0.011 || rest > 1.71) err(slug, `${s.id}: cam2.at=${at} outside 1.4-1.71 (rest ${rest.toFixed(2)})`);
      }
    }
  }
  if (sc[0].cam2 || sc[19].cam2 || sc[21].cam2) err(slug, 'shots 1, 20 and 22 must be single frames');

  // ---- 2. plants: 3-5 details, said once before trouble (shots 2-3), paid off by end ----
  const plants = ep.plants || [];
  if (plants.length < 3 || plants.length > 5) err(slug, `plants ${plants.length} (need 3-5)`);
  const setupIdx = [1, 2];
  let smallPayoffBefore60 = false;
  for (const p of plants) {
    const nm = String(p.name || '').toLowerCase().trim();
    if (!nm) { err(slug, 'plant with empty name'); continue; }
    const re = new RegExp(`\\b${nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    let inSetup = 0;
    for (const i of setupIdx) if (re.test(sc[i].voice || '')) inSetup++;
    if (inSetup !== 1) err(slug, `plant "${p.name}" must be said exactly once in the setup (shots 2-3), found ${inSetup}`);
    const paidIdx = sc.findIndex((s, i) => i >= 4 && i <= 19 && re.test(s.voice || ''));
    if (paidIdx < 0) err(slug, `plant "${p.name}" never paid off (seed: a plant that never returns fails the story)`);
    else {
      for (let i = 4; i < paidIdx; i++) if (re.test(sc[i].voice || '')) err(slug, `plant "${p.name}" repeated at shot ${i + 1} before its payoff`);
      const saidIdx = setupIdx.find((i) => re.test(sc[i].voice || ''));
      if (typeof p.timeIn !== 'number' || p.timeIn < 3.0 || p.timeIn > 9.0) err(slug, `plant "${p.name}" timeIn ${p.timeIn} not in setup (3.0-9.0 s)`);
      if (typeof p.timePaidOff !== 'number' || p.timePaidOff < 9.0 || p.timePaidOff > 65.0) err(slug, `plant "${p.name}" timePaidOff ${p.timePaidOff} not after trouble (9-65 s)`);
      if (saidIdx !== undefined && Math.abs(p.timeIn - startOf[sc[saidIdx].id]) > 2.9) err(slug, `plant "${p.name}" timeIn ${p.timeIn} far from said shot start ${startOf[sc[saidIdx].id].toFixed(2)}`);
      if (Math.abs(p.timePaidOff - startOf[sc[paidIdx].id]) > 2.9) err(slug, `plant "${p.name}" timePaidOff ${p.timePaidOff} far from payoff shot start ${startOf[sc[paidIdx].id].toFixed(2)}`);
      if (p.timePaidOff < 60.0) smallPayoffBefore60 = true;
    }
  }
  if (!smallPayoffBefore60) err(slug, 'no small payoff before 60.0 s');

  // ---- shot 2: person at risk + number by 6.0 s ----
  const s2 = sc[1];
  if (!ep.names || !ep.names.some((n) => new RegExp(`\\b${n}\\b`).test(s2.voice || ''))) err(slug, 'shot 2 must name a person at risk');
  if (!NUM_RE.test(s2.voice || '')) err(slug, 'shot 2 must speak a number');
  if (!(s2.stickers || []).some((k) => k.kind === 'burst' && DIGIT_RE.test(k.text || ''))) err(slug, 'shot 2 needs a counter burst with digits');

  // ---- audio manifest timing + whisper ----
  const m1 = man.scenes[s1.id];
  const m2 = man.scenes[s2.id];
  if (m1) {
    const end1 = (m1.voiceStart ?? 0) + m1.duration;
    if (end1 > 3.2 + 0.05) err(slug, `rule line ends at ${end1.toFixed(2)} s, after 3.2 s`);
  } else err(slug, 'audio manifest missing shot 1');
  if (m2) {
    const end2 = startOf[s2.id] + (m2.voiceStart ?? 0) + m2.duration;
    if (end2 > 6.0 + 0.05) err(slug, `stake line ends at ${end2.toFixed(2)} s, after 6.0 s`);
  } else err(slug, 'audio manifest missing shot 2');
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

  // ---- twist in 43-45 s, sting silent, ending loop ----
  const twistIdx = sc.map((s, i) => (s.twist ? i : -1)).filter((i) => i >= 0);
  if (!twistIdx.length) err(slug, 'no twist shot');
  const tw = twistIdx.length ? startOf[sc[twistIdx[0]].id] : 0;
  if (tw < 43.0 || tw > 45.0) err(slug, `twist starts at ${tw.toFixed(2)} s, outside 43-45 s`);
  if (!sc[15].twist || !sc[16].twist) err(slug, 'twist must cover shots 16-17 (45.0-51.0 s)');
  if (!sc[14].vote) err(slug, 'shot 15 must be the vote');
  if (!sc[17].resolve) err(slug, 'shot 18 must resolve one thing');
  if (!sc[18].consequence) err(slug, 'shot 19 must be the consequence');
  if (!sc[19].callback) err(slug, 'shot 20 must be the closing/callback line');
  if (sc[20].voice !== '') err(slug, 'shot 21 (sting) must be silent');
  if ((man.scenes[sc[20].id]?.words || []).length) err(slug, 'shot 21 must have no caption words');
  if (!sc[20].sting) err(slug, 'shot 21 must be the extra sting');
  if (!sc[20].stickers?.some((k) => k.kind === 'burst')) err(slug, 'sting shot needs a burst sticker');

  // ---- one-word comment gate on frame one's angle ----
  const ask = sc[21];
  if (!ask.ask) err(slug, 'shot 22 must be the ask shot');
  if (!theVoice(ask)) err(slug, 'shot 22 must speak the one-word gate');
  if (!new RegExp(`^Comment[.,]?\\s+${word}[.,]?$`, 'i').test(String(ask.voice || '').trim())) err(slug, `shot 22 voice "${ask.voice}" must be "Comment ${word}."`);
  if (ask.keyWord !== word) err(slug, `shot 22 keyWord "${ask.keyWord}" must be ${word}`);
  if (ask.end?.word !== word) err(slug, `end.word "${ask.end?.word}" must be ${word}`);
  if (ask.end?.prompt !== `COMMENT ${word}`) err(slug, `end.prompt "${ask.end?.prompt}" must be "COMMENT ${word}"`);
  if (ask.end?.label !== 'IN THIS FUCKING TOWN') err(slug, `end.label "${ask.end?.label}"`);
  if (ask.end?.note !== 'PART 1 • MADE-UP STORY') err(slug, `end.note "${ask.end?.note}"`);
  const askStart = startOf[ask.id];
  if (Math.abs(askStart - 62.9) > 0.06) err(slug, `ask card cut at ${askStart.toFixed(2)} s, expected 62.9 s`);
  if (!sameCam(ask.cam, s1.cam) || ask.cam2) err(slug, 'ask shot must use frame one\'s exact camera (last frame agrees with frame one)');
  if (ask.framing !== s1.framing || !ask.wideSet) err(slug, 'ask shot must match frame one framing');
  const am = man.scenes[ask.id];
  if (am) {
    const aend = (am.voiceStart ?? 0) + am.duration;
    if (aend > ask.seconds - 0.05) err(slug, `spoken comment word ends at ${aend.toFixed(2)} s, after the 65 s end`);
  }
  if (!(ask.sfx || []).some((c) => c.name === sig)) err(slug, 'ask shot needs the signature SFX');

  // ---- caption: hook line with yes/no question, PART 1 line, comment gate, <= 5 hashtags inline ----
  const cap = ep.captionLine || '';
  if (!cap.includes(`PART 1. Made-up story. Comment ${word} if you want the rest.`)) err(slug, `caption must contain "PART 1. Made-up story. Comment ${word} if you want the rest."`);
  if (!YES_NO_RE.test(ep.captionQuestion || '')) err(slug, `caption question "${ep.captionQuestion}" must be a yes/no question`);
  if (!cap.includes('PART 1. Made-up story.')) err(slug, 'caption missing PART 1 / Made-up story');
  if (!cap.includes(ep.captionQuestion)) err(slug, 'caption must include the yes/no question');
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

  // ---- rig checks ----
  let words = 0, multi = 0, maxGap = 0;
  const tight = [];
  for (let i = 0; i < sc.length; i++) {
    const s = sc[i];
    if (!s.keyWord && theVoice(s)) err(slug, `${s.id}: no keyWord`);
    if (!FRAMINGS.includes(s.framing)) err(slug, `${s.id}: bad framing ${s.framing}`);
    if (i > 0 && s.framing === sc[i - 1].framing) err(slug, `${s.id}: same framing as previous`);
    if (s.framing === 'tight') tight.push(i + 1);
    if (s.cam2) maxGap = Math.max(maxGap, s.cam2.at ?? 0);
    if (s.cam3) err(slug, `${s.id}: no cam3`);
    if (i >= 1 && i <= 20 && !s.cam2 && ![3, 19].includes(i)) err(slug, `${s.id}: needs cam2 cut`);
    if (!(s.fx && typeof s.fx.dark === 'number' && s.fx.dark >= 0.12)) err(slug, `${s.id}: no night shade (fx.dark)`);
    const people = s.cast || [];
    if (people.length < 1 || people.length > 5) err(slug, `${s.id}: ${people.length} people in shot (need 1-5)`);
    if (i < 20) {
      if (people.length >= 2) multi++;
      if (!s.sfx || !s.sfx.length) err(slug, `${s.id}: no SFX cue`);
      words += theVoice(s) ? wc(s.voice) : 0;
      if (i >= 2 && theVoice(s) && wc(s.voice) > 12) err(slug, `${s.id}: ${wc(s.voice)} words > 12`);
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

  console.log(`${bad ? '----' : 'OK  '} ${slug}: "${ep.title}" | 22 shots, ${(frames / 30).toFixed(2)} s, ${words} words | own word ${word} + ${sig} | plants ${plants.map((p) => `${p.name}@${p.timeIn}/${p.timePaidOff}`).join(', ')} | title ${titleWords.length}w | closing "${closing}" | twist@${tw.toFixed(1)}s | ${capTags.length} hashtags${ep.warm ? ' | WARM' : ''}`);
}
if (!process.argv.slice(2).length) {
  const warmFlags = slugs.map((s) => JSON.parse(fs.readFileSync(path.join(EP, `${s}.json`), 'utf8')).warm === true);
  const warmCount = warmFlags.filter(Boolean).length;
  if (warmCount !== 1) { bad++; console.log(`FAIL batch: warm stories ${warmCount} != 1 (need 4 dark + 1 warm)`); }
  if (slugs.length !== 5) { bad++; console.log(`FAIL batch: ${slugs.length} stories != 5`); }
}
console.log(`\n2026-12-31 template gate: ${bad ? bad + ' problem(s)' : 'all pass'} (${slugs.length} story/s).`);
process.exit(bad ? 1 : 0);
