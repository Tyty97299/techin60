#!/usr/bin/env node
/**
 * Gate for batch-2027-01-02 ("In this fucking town...", 2 stories, 101 s long-form, Kokoro).
 * Same pipeline as batch-2027-01-01, with the 2027-01-02 long-form brief:
 *  - 34 shots, 101.00 s (3030 frames): shot 1 3.2 s, shot 2 2.8 s, shots 3-32
 *    3.0 s, shot 33 (silent sting) 2.9 s, shot 34 (ask) 2.1 s. Shot lengths are
 *    the same as the 65 s template; the runtime grows only by the new beat.
 *  - ONE new escalation beat per story, shots 14-24 (39-72 s): 11 shots with a
 *    single moving camera (second witness + smaller rule), no cam2 cuts.
 *  - Twist at shot 26, 75.0 s = 74.3 % of the runtime.
 *  - Rule shapes: levels and one-use-only. Different from each other and from
 *    last batch (everyone-but-me, stronger-with-length).
 *  - Rule card on screen from frame 1 to the last frame, readable by 1.5 s:
 *    7 spoken words on screen from 0.5 s (hook pill), title 1-2 words, spoken
 *    rule line 11 words (rest of the rule on the card).
 *  - No cut before 3.2 s; hard cut to the locked exception at 9.0 s.
 *  - One small payoff before the old 60 s mark; 3-5 plants, said once in the
 *    setup (shots 2-3), every one paid off by shot 31.
 *  - Own word + signature SFX at the rule, at the twist payoff, in the closing
 *    line and on the ask card.
 *  - Closing "Now ..." line (~8 words) on frame one's angle (shot 32).
 *  - Ask card (shot 34): gate word + follow line ("FOLLOW FOR PART 2"), loop
 *    frame on frame one's angle, blank faces (no face needed).
 *  - Caption hook under 40 chars, no question mark, gate word AND "town"
 *    inside, <= 5 inline hashtags.
 *
 * Usage: node scripts/check-20270102.mjs [slug ...]  (default: the 2 batch stories)
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');
const BATCH_DEFAULT = ['story-fifth-floor', 'story-one-song'];
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : BATCH_DEFAULT;
const wc = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const FRAMINGS = ['wide', 'two', 'ots', 'low', 'high', 'insert', 'tight'];
const MOVES = ['push', 'pull', 'orbit', 'snap', 'whip'];
const DIGIT_RE = /\d/;
const NUM_RE = /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|twenty|thirty|forty|first|second|third|fourth|fifty|hundred|thousand|\d[\d:,]*)\b/i;
const LOOPHOLE_RE = /\b(unless|except|until|but)\b/i;
const OLD_COMMENT_WORDS = new Set(['STOP', 'POSE', 'STAY', 'RING', 'GIVE', 'READ', 'GOLD', 'PART', 'NAME', 'POST', 'WAKE', 'SMILE', 'PAINT', 'RIDE', 'LIST', 'TAG', 'SNOW', 'SING', 'PLATE', 'HATTIE', 'CAL', 'WALTER', 'AGNES', 'JUDE', 'TRUDY', 'SADIE', 'BRENDA', 'IRIS', 'CORINNE', 'RUBY', 'NOAH', 'FAYE', 'NATHAN', 'EFFIE', 'MAEVE', 'HUM', 'KNOCK', 'TICK', 'CLICK', 'BELLS', 'BURN', 'SCREAM', 'CHIME', 'BITE', 'WISH']);
const OLD_RULES = [/last bus/i, /bell rings four/i, /nobody eats alone/i, /late book/i, /every door locks/i, /9:15/i, /well keeps/i, /mirrors swap/i, /old toys/i, /lie shrinks/i, /lost my voice/i, /wrong mum/i, /old room/i, /black phone/i, /last photo/i, /elevator/i, /the lift costs/i, /one parcel/i, /the dark takes/i, /photo buys/i, /one red door/i, /reflection walks/i, /candle steals/i, /cameras keep/i, /pick your shadow/i, /every wish costs/i, /last trains? keep/i, /last calls come/i, /letters arrive one week/i, /library books show/i, /one bell chooses/i, /red gets your house/i, /front door picks/i, /night bus only stops/i, /santa takes one child/i, /gift stays wrapped/i, /snow falls on one street/i, /carol is always wrong/i, /nobody leaves before twelve/i, /refills cost/i, /doors cost one year/i, /wells give one wish/i, /letters wait one year/i, /books cost one promise/i, /candle takes one memory/i, /hall doors cost/i, /lanterns hold/i, /postcards cost/i, /stories cost one hour/i, /candles hum/i, /one door knocks back/i, /clocks tick one year/i, /stamps click one year/i, /bells give one hour/i, /candles burn one secret/i, /doors always scream/i, /clocks chime one minute/i, /mailbox bites one hand/i, /wish comes from wells/i];
const SHAPES = ['one-use-only', 'everyone-but-me', 'levels', 'stronger-with-length'];
const LAST_BATCH_SHAPES = new Set(['everyone-but-me', 'stronger-with-length']);
const ACTION_POSES = ['walk', 'run', 'point', 'shock', 'scared', 'press', 'wave', 'shrug', 'crouch', 'cheer', 'sit', 'touch', 'write'];
const SHOTS = 34;
const BEAT = ['open', 'stake', 'people', 'exception', ...Array(9).fill('beat1'), ...Array(11).fill('beat2'), 'vote', 'twist', 'twist', 'resolve', 'consequence', 'aftermath', 'aftermath', 'closing', 'sting', 'ask'];
const FRAME1_IDX = new Set([0, 31, 33]);
const BEAT1_IDX = new Set([4, 5, 6, 7, 8, 9, 10, 11, 12]);
const BEAT2_IDX = new Set([13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]);
const CUT2_IDX = new Set([1, 2, 24, 27, 28, 29, 32]);
const ESC_IDX = new Set([4, 5, 6, 7, 8, 9, 10, 11, 12, 25, 26]);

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
const shapesSeen = {};

for (const slug of slugs) {
  const epPath = path.join(EP, `${slug}.json`);
  const manPath = path.join(EP, 'generated', `${slug}.audio.json`);
  if (!fs.existsSync(epPath)) { err(slug, 'episode JSON missing'); continue; }
  if (!fs.existsSync(manPath)) { err(slug, 'audio manifest missing'); continue; }
  const ep = JSON.parse(fs.readFileSync(epPath, 'utf8'));
  const man = JSON.parse(fs.readFileSync(manPath, 'utf8'));
  const sc = ep.scenes || [];
  if (ep.template !== 'in-this-town-2027-01-02') err(slug, `template is ${ep.template}`);
  if (ep.release !== 'batch-2027-01-02') err(slug, `release ${ep.release}`);
  if (ep.publishAt) err(slug, `batch-2027-01-02 must not be scheduled (publishAt ${ep.publishAt})`);
  if (ep.niche !== 'in-this-town') err(slug, 'niche is not in-this-town');
  if (ep.voiceStyle !== 'kokoro-storytime') err(slug, `voiceStyle ${ep.voiceStyle}`);
  if (ep.captionStyle !== 'viral') err(slug, 'captionStyle must be viral');
  if (ep.voiceEngine !== 'kokoro-onnx 0.6.1 (Kokoro v1.0, 24 kHz)') err(slug, 'voiceEngine is not Kokoro');
  if (sc.length !== SHOTS) { err(slug, `expected ${SHOTS} shots, found ${sc.length}`); continue; }

  // ---- timing / frame math (95-110 s, same shot lengths as the 65 s template) ----
  let frames = 0;
  const startOf = {};
  for (const s of sc) { startOf[s.id] = frames / 30; frames += Math.round(s.seconds * 30); }
  const total = frames / 30;
  if (total < 95 || total > 110) err(slug, `runtime ${total.toFixed(2)} s outside 95-110 s`);
  if (frames !== 3030) err(slug, `frames ${frames} != 3030 (101.00 s)`);
  if (Math.abs(sc[0].seconds - 3.2) > 0.02) err(slug, `shot 1 is ${sc[0].seconds} s, expected 3.2`);
  if (Math.abs(sc[1].seconds - 2.8) > 0.02) err(slug, `shot 2 is ${sc[1].seconds} s, expected 2.8`);
  for (let i = 2; i <= 31; i++) if (Math.abs(sc[i].seconds - 3.0) > 0.02) err(slug, `${sc[i].id} is ${sc[i].seconds} s, expected 3.0`);
  if (Math.abs(sc[32].seconds - 2.9) > 0.02) err(slug, `shot 33 is ${sc[32].seconds} s, expected 2.9`);
  if (Math.abs(sc[33].seconds - 2.1) > 0.02) err(slug, `shot 34 is ${sc[33].seconds} s, expected 2.1`);
  for (let i = 0; i < SHOTS; i++) if (sc[i].beat !== BEAT[i]) err(slug, `${sc[i].id} beat ${sc[i].beat}, expected ${BEAT[i]}`);

  // ---- rule shape: levels / one-use-only, different shapes, different from last batch ----
  const shape = ep.ruleShape;
  if (!SHAPES.includes(shape)) err(slug, `ruleShape "${shape}" invalid (need ${SHAPES.join(', ')})`);
  else {
    if (LAST_BATCH_SHAPES.has(shape)) err(slug, `rule shape ${shape} was used in batch-2027-01-01 (rule shapes rotate per week)`);
    if (shapesSeen[shape]) err(slug, `rule shape ${shape} already used by ${shapesSeen[shape]} (shapes must differ)`);
    shapesSeen[shape] = slug;
    if (shape === 'levels' && !/\b(floors?|levels?|steps?)\b/i.test(ep.rule || '')) err(slug, 'levels rule must name a level (floor/level/step)');
    if (shape === 'one-use-only' && !/\bonce\b/i.test(ep.rule || '')) err(slug, 'one-use-only rule must say "once"');
  }

  // ---- first frame: title (1-2 words), rule card readable, 7 spoken words on screen from 0.5 s, hero mid-action ----
  const titleWords = String(ep.title || '').trim().split(/\s+/).filter(Boolean);
  if (titleWords.length < 1 || titleWords.length > 2) err(slug, `title "${ep.title}" is not 1-2 words`);
  if (/in this (town|world|fucking)/i.test(ep.title)) err(slug, 'title must not contain "In this town/world/fucking"');
  const s1 = sc[0];
  const rule = String(ep.rule || '');
  const ruleVoice = String(ep.ruleVoice || '');
  if (!/^In this town,/.test(rule)) err(slug, 'rule must start "In this town,"');
  if (!LOOPHOLE_RE.test(rule)) err(slug, 'rule has no loophole word');
  if (wc(rule) < 8 || wc(rule) > 22) err(slug, `rule has ${wc(rule)} words (need 8-22, spoken part 11)`);
  for (const re of OLD_RULES) if (re.test(rule)) err(slug, `rule repeats an old rule (${re})`);
  if (wc(ruleVoice) !== 11) err(slug, `spoken rule line has ${wc(ruleVoice)} words (need exactly 11)`);
  if (!ruleVoice.endsWith('.')) err(slug, 'spoken rule line must be a full sentence');
  if (s1.voice !== ruleVoice) err(slug, 'shot 1 voice must be the 11-word spoken rule line');
  const ruleStem = ruleVoice.replace(/\.$/, '');
  if (!rule.startsWith(ruleStem)) err(slug, 'full rule card must start with the spoken rule line');
  if (wc(rule) <= wc(ruleVoice)) err(slug, 'full rule must hold the rest of the rule on the card (longer than the spoken 11 words)');
  if (String(ep.ruleCard || '').length <= 64) err(slug, `rule card is ${String(ep.ruleCard || '').length} chars; a 2-line readable card needs > 64 chars`);
  if (!ep.ruleCard || ep.ruleCard !== rule.toUpperCase()) err(slug, 'ruleCard must be the full rule in capitals');
  for (const s of sc) if (s.ruleCard !== ep.ruleCard) err(slug, `${s.id}: missing ruleCard (rule card must stay to the last frame)`);
  if (s1.hook?.style !== 'rule') err(slug, `hook.style ${s1.hook?.style}, expected rule`);
  if (s1.hook?.big !== titleWords.join(' ').toUpperCase()) err(slug, `hook.big "${s1.hook?.big}" must be the 1-2 word title in capitals`);
  const first7 = ruleVoice.trim().split(/\s+/).slice(0, 7).join(' ').toUpperCase();
  if (s1.hook?.small !== first7) err(slug, `hook.small "${s1.hook?.small}" must be the first 7 spoken words "${first7}" (seven words on screen at 0.5 s)`);
  if (s1.framing !== 'wide' || !s1.wideSet) err(slug, 'shot 1 must be one wide frame');
  if (s1.cam2 || s1.cam3) err(slug, 'shot 1 must have no cut inside it');
  if (s1.move === 'still' || !moveIsReal(s1.cam)) err(slug, 'shot 1 must have real camera motion (not a still)');
  const hero1 = (s1.cast || []).find((c) => c.look === 'hero');
  if (!hero1) err(slug, 'shot 1 has no hero');
  else {
    if (Math.abs(hero1.x) > 0.25) err(slug, 'shot 1 hero must be centred');
    if ((hero1.scale ?? 0.85) < 0.95) err(slug, 'shot 1 hero scale < 0.95 (hero must be big)');
    if ((hero1.z ?? 0) < 0.9) err(slug, 'shot 1 hero must stand in front');
    if (!hero1.pose || !ACTION_POSES.includes(hero1.pose)) err(slug, `shot 1 hero must be caught mid-action (pose "${hero1.pose || 'none'}")`);
    if (s1.heroAction !== hero1.pose) err(slug, 'shot 1 heroAction must record the hero action pose');
  }
  if (!(s1.stickers || []).some((k) => /^PART 1$/i.test(k.text || '') && (k.at ?? 0.12) <= 0)) err(slug, 'shot 1 needs PART 1 from frame one');
  if (s1.voiceStart !== 0.05) err(slug, 'rule voice must start at 0.05 s');
  if (JSON.stringify(ep).includes('techin60-bed.wav')) err(slug, 'music bed referenced');

  // ---- own word + signature SFX at rule, twist payoff, closing, ask ----
  const word = ep.commentWord || '';
  if (!/^[A-Z]+$/.test(word)) err(slug, `comment word "${word}" must be capitals only`);
  if (OLD_COMMENT_WORDS.has(word)) err(slug, `comment word ${word} repeats an old batch`);
  if (ep.ctaWord !== word || ep.ownWord !== word) err(slug, 'ctaWord/ownWord must equal commentWord');
  if (!new RegExp(`\\b${word.toLowerCase()}s?\\b`).test(rule.toLowerCase())) err(slug, `own word ${word} is not in the rule`);
  if (!new RegExp(`\\b${word.toLowerCase()}s?\\b`).test(ruleVoice.toLowerCase())) err(slug, `own word ${word} is not in the 11 spoken rule words`);
  const sig = ep.sigSfx;
  if (!['bell', 'boing', 'boom', 'click', 'ding', 'knock', 'pop', 'whoosh'].includes(sig)) err(slug, `sigSfx ${sig} invalid`);
  if (!(s1.sfx || []).some((c) => c.name === sig && c.at <= 0.3)) err(slug, 'rule shot needs the signature SFX inside the first second');
  const payoffText = [sc[25].voice, sc[26].voice].join(' ').toLowerCase();
  if (!new RegExp(`\\b${word.toLowerCase()}\\b`).test(payoffText)) err(slug, `own word ${word} not heard at the twist payoff (shots 26-27)`);
  if (!(sc[25].sfx || []).some((c) => c.name === sig) && !(sc[26].sfx || []).some((c) => c.name === sig)) err(slug, 'twist payoff needs the signature SFX');

  // ---- closing line "Now ..." (~8 words) on frame one's angle, shot 32 ----
  const closing = String(ep.closingLine || '');
  if (!/^Now\s/.test(closing)) err(slug, `closing line must start "Now ": ${closing}`);
  if (sc[31].voice !== closing) err(slug, 'shot 32 voice must be the closing line');
  if (wc(closing) < 7 || wc(closing) > 10) err(slug, `closing line has ${wc(closing)} words (need about 8)`);
  if (!new RegExp(`\\b${word.toLowerCase()}\\b`).test(closing.toLowerCase())) err(slug, `closing line must repeat the own word ${word}`);
  if (!sameCam(sc[31].cam, s1.cam) || sc[31].cam2) err(slug, 'closing shot must use frame one\'s exact camera (no cut)');
  if (sc[31].framing !== s1.framing || !sc[31].wideSet) err(slug, 'closing shot must match frame one framing');
  if (!(sc[31].sfx || []).some((c) => c.name === sig)) err(slug, 'closing shot needs the signature SFX');

  // ---- hard cut to the exception at 9.0 s, locked camera on the horror beat ----
  const s4 = sc[3];
  if (s4.beat !== 'exception') err(slug, `shot 4 beat is ${s4.beat}, expected exception`);
  if (Math.abs(startOf[s4.id] - 9.0) > 0.02) err(slug, `exception cut at ${startOf[s4.id].toFixed(2)} s, expected 9.0 s`);
  if (s4.cam2 || s4.cam3) err(slug, 'exception shot must be one locked composition (no cam2)');
  if (!isLocked(s4.cam)) err(slug, 'exception/horror beat camera must be locked');

  // ---- camera plan and cut count ----
  let cam2Cuts = 0;
  for (let i = 0; i < SHOTS; i++) {
    const s = sc[i];
    if (s.cam3) err(slug, `${s.id}: no cam3`);
    if (FRAME1_IDX.has(i)) {
      if (s.move === 'still' || !moveIsReal(s.cam)) err(slug, `${s.id}: frame-one camera shot needs the moving push-in`);
      if (!sameCam(s.cam, s1.cam)) err(slug, `${s.id}: must use frame one's exact camera`);
      if (s.cam2) err(slug, `${s.id}: must be a single moving frame`);
    } else if (i === 3) {
      if (!isLocked(s.cam) || !s.cam) err(slug, `${s.id}: exception camera must be locked`);
    } else if (BEAT1_IDX.has(i)) {
      if (s.move === 'still' || !moveIsReal(s.cam)) err(slug, `${s.id}: escalation shot needs a real camera move`);
      if (!s.cam2 || !moveIsReal(s.cam2)) err(slug, `${s.id}: escalation shot needs a real cam2 move`);
      else {
        cam2Cuts++;
        const at = s.cam2.at ?? 0; const rest = s.seconds - at;
        if (at < 1.4 - 0.011 || at > 1.71 || rest < 1.4 - 0.011 || rest > 1.71) err(slug, `${s.id}: cam2.at=${at} outside 1.4-1.71`);
      }
    } else if (BEAT2_IDX.has(i)) {
      // NEW escalation beat: one continuous moving camera per shot, no cam2 cut
      if (s.move === 'still' || !moveIsReal(s.cam)) err(slug, `${s.id}: new escalation beat shot needs a real camera move`);
      if (s.cam2) err(slug, `${s.id}: new escalation beat shots are single moving frames (no cam2)`);
    } else if (ESC_IDX.has(i)) {
      if (s.move === 'still' || !moveIsReal(s.cam)) err(slug, `${s.id}: shot needs a real camera move`);
      if (!s.cam2 || !moveIsReal(s.cam2)) err(slug, `${s.id}: shot needs a real cam2 move`);
      else {
        cam2Cuts++;
        const at = s.cam2.at ?? 0; const rest = s.seconds - at;
        if (at < 1.4 - 0.011 || at > 1.71 || rest < 1.4 - 0.011 || rest > 1.71) err(slug, `${s.id}: cam2.at=${at} outside 1.4-1.71`);
      }
    } else if (i === 30) {
      // aftermath 2: single moving camera
      if (s.move === 'still' || !moveIsReal(s.cam)) err(slug, `${s.id}: aftermath shot needs a real camera move`);
      if (s.cam2) err(slug, `${s.id}: aftermath shot is a single moving frame (no cam2)`);
    } else if (CUT2_IDX.has(i)) {
      if (!isLocked(s.cam)) err(slug, `${s.id}: camera must be locked here`);
      if (!s.cam2 || !isLocked(s.cam2)) err(slug, `${s.id}: needs a locked cam2 cut`);
      else {
        cam2Cuts++;
        const at = s.cam2.at ?? 0; const rest = s.seconds - at;
        const want = i === 1 ? 1.4 : 1.5;
        if (Math.abs(at - want) > 0.011) err(slug, `${s.id}: cam2.at=${at}, expected ${want}`);
        if (at < 1.4 - 0.011 || at > 1.71 || rest < 1.4 - 0.011 || rest > 1.71) err(slug, `${s.id}: cam2.at=${at} outside 1.4-1.71 (rest ${rest.toFixed(2)})`);
      }
    } else {
      err(slug, `${s.id}: no camera rule for this shot`);
    }
  }
  if (cam2Cuts < 15 || cam2Cuts > 20) err(slug, `cam2 cuts ${cam2Cuts}, expected about 17 (15-20)`);

  // ---- new escalation beat (shots 14-24): 11 shots, tightens the trap, leads into the vote ----
  const beat2 = sc.slice(13, 24);
  if (beat2.length !== 11) err(slug, `new escalation beat has ${beat2.length} shots, expected 11`);
  for (const s of beat2) if (!theVoice(s)) err(slug, `${s.id}: new escalation beat shot has no voice line`);
  if (!beat2.some((s) => (s.stickers || []).some((k) => k.kind === 'burst'))) err(slug, 'new escalation beat needs a burst sticker');
  if (!beat2.some((s) => s.cliffhanger)) err(slug, 'new escalation beat needs a cliffhanger');

  // ---- plants: 3-5 details, said once before trouble (shots 2-3), paid off by shot 31 ----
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
    const paidIdx = sc.findIndex((s, i) => i >= 4 && i <= 30 && re.test(s.voice || ''));
    if (paidIdx < 0) err(slug, `plant "${p.name}" never paid off (seed: a plant that never returns fails the story)`);
    else {
      for (let i = 4; i < paidIdx; i++) if (re.test(sc[i].voice || '')) err(slug, `plant "${p.name}" repeated at shot ${i + 1} before its payoff`);
      const saidIdx = setupIdx.find((i) => re.test(sc[i].voice || ''));
      if (typeof p.timeIn !== 'number' || p.timeIn < 3.0 || p.timeIn > 9.0) err(slug, `plant "${p.name}" timeIn ${p.timeIn} not in setup (3.0-9.0 s)`);
      if (typeof p.timePaidOff !== 'number' || p.timePaidOff < 9.0 || p.timePaidOff > 96.0) err(slug, `plant "${p.name}" timePaidOff ${p.timePaidOff} not after trouble (9-96 s)`);
      if (saidIdx !== undefined && Math.abs(p.timeIn - startOf[sc[saidIdx].id]) > 2.9) err(slug, `plant "${p.name}" timeIn ${p.timeIn} far from said shot start ${startOf[sc[saidIdx].id].toFixed(2)}`);
      if (Math.abs(p.timePaidOff - startOf[sc[paidIdx].id]) > 2.9) err(slug, `plant "${p.name}" timePaidOff ${p.timePaidOff} far from payoff shot start ${startOf[sc[paidIdx].id].toFixed(2)}`);
      if (p.timePaidOff < 60.0) smallPayoffBefore60 = true;
    }
  }
  if (!smallPayoffBefore60) err(slug, 'no small payoff before the old 60.0 s mark');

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
    if (end1 > 3.05) err(slug, `spoken rule ends at ${end1.toFixed(2)} s, after 3.05 s`);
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

  // ---- twist at about 74 % of runtime (75.0 s of 101.0 s), sting silent, ending loop ----
  const twistIdx = sc.map((s, i) => (s.twist ? i : -1)).filter((i) => i >= 0);
  if (JSON.stringify(twistIdx) !== JSON.stringify([25, 26])) err(slug, `twist shots ${twistIdx.map((i) => i + 1)}, expected 26-27`);
  const tw = startOf[sc[25].id];
  if (Math.abs(tw - 75.0) > 0.05) err(slug, `twist starts at ${tw.toFixed(2)} s, expected 75.0 s`);
  if (tw / total < 0.72 || tw / total > 0.76) err(slug, `twist at ${((100 * tw) / total).toFixed(1)} % of runtime, expected about 74 %`);
  if (!sc[24].vote) err(slug, 'shot 25 must be the vote');
  if (!sc[27].resolve) err(slug, 'shot 28 must resolve one thing');
  if (!sc[28].consequence) err(slug, 'shot 29 must be the consequence');
  if (!sc[31].callback) err(slug, 'shot 32 must be the closing/callback line');
  if (sc[32].voice !== '') err(slug, 'shot 33 (sting) must be silent');
  if ((man.scenes[sc[32].id]?.words || []).length) err(slug, 'shot 33 must have no caption words');
  if (!sc[32].sting) err(slug, 'shot 33 must be the extra sting');
  if (!sc[32].stickers?.some((k) => k.kind === 'burst')) err(slug, 'sting shot needs a burst sticker');

  // ---- ask card (shot 34) on frame one's angle: gate word + follow line; loop frame needs no face ----
  const ask = sc[33];
  if (!ask.ask) err(slug, 'shot 34 must be the ask shot');
  if (!theVoice(ask)) err(slug, 'shot 34 must speak the one-word gate');
  if (!new RegExp(`^Comment[.,]?\\s+${word}[.,]?$`, 'i').test(String(ask.voice || '').trim())) err(slug, `shot 34 voice "${ask.voice}" must be "Comment ${word}."`);
  if (ask.keyWord !== word) err(slug, `shot 34 keyWord "${ask.keyWord}" must be ${word}`);
  if (ask.end?.word !== word) err(slug, `end.word "${ask.end?.word}" must be ${word} (ask card carries the gate word)`);
  if (ask.end?.prompt !== `COMMENT ${word}`) err(slug, `end.prompt "${ask.end?.prompt}" must be "COMMENT ${word}"`);
  if (ask.end?.label !== 'IN THIS FUCKING TOWN') err(slug, `end.label "${ask.end?.label}"`);
  if (ask.end?.note !== 'PART 1 \u2022 MADE-UP STORY') err(slug, `end.note "${ask.end?.note}"`);
  if (ask.end?.follow !== 'FOLLOW FOR PART 2') err(slug, `end.follow "${ask.end?.follow}" must be "FOLLOW FOR PART 2"`);
  const askStart = startOf[ask.id];
  if (Math.abs(askStart - 98.9) > 0.06) err(slug, `ask card cut at ${askStart.toFixed(2)} s, expected 98.9 s`);
  if (!sameCam(ask.cam, s1.cam) || ask.cam2) err(slug, 'ask shot must use frame one\'s exact camera (last frame agrees with frame one)');
  if (ask.framing !== s1.framing || !ask.wideSet) err(slug, 'ask shot must match frame one framing');
  if (!(ask.cast || []).every((c) => ['blank', 'sly'].includes(c.face))) err(slug, 'loop frame faces must be blank (no expression needed)');
  if ((ask.cast || []).some((c) => c.look === 'hero' && (c.scale ?? 0.85) >= 0.95)) err(slug, 'loop frame must not put a big centred face; keep the everyday set wide');
  const am = man.scenes[ask.id];
  if (am) {
    const aend = (am.voiceStart ?? 0) + am.duration;
    if (aend > ask.seconds - 0.05) err(slug, `spoken comment word ends at ${aend.toFixed(2)} s, after the 101 s end`);
  }
  if (!(ask.sfx || []).some((c) => c.name === sig)) err(slug, 'ask shot needs the signature SFX');

  // ---- caption: hook under 40 chars, no question, gate word + town inside; <= 5 inline tags ----
  const cap = ep.captionLine || '';
  const hook = ep.captionHook || '';
  const hs = ep.hashtags || [];
  if (!hook) err(slug, 'captionHook missing');
  if (hook.includes('?')) err(slug, 'caption hook must not have a question mark');
  if (hook.length >= 40) err(slug, `caption hook "${hook}" is ${hook.length} chars (must be under 40)`);
  if (!new RegExp(`\\b${word.toLowerCase()}\\b`, 'i').test(hook)) err(slug, `caption hook must carry the gate word ${word}`);
  if (!/\btown\b/i.test(hook)) err(slug, 'caption hook must carry the town');
  if (cap.includes('?')) err(slug, 'caption must not have a question mark');
  if (!cap.startsWith(hook + ' ')) err(slug, 'caption must start with the hook line before the hashtags');
  const first40 = cap.slice(0, 40);
  if (!new RegExp(`\\b${word.toLowerCase()}\\b`, 'i').test(first40)) err(slug, `first 40 caption characters must carry ${word}`);
  if (/type your name/i.test(JSON.stringify(ep))) err(slug, 'caption must never say "type your name"');
  if (hs.length > 5) err(slug, `hashtags ${hs.length} > 5`);
  if (!hs.includes('#inthistown') || !hs.includes('#storytime')) err(slug, 'hashtags missing #inthistown/#storytime');
  const capTags = cap.match(/#[A-Za-z0-9_]+/g) || [];
  if (capTags.length > 5) err(slug, `caption has ${capTags.length} hashtags > 5`);
  if (capTags.length !== hs.length) err(slug, `caption inline hashtags (${capTags.length}) != hashtags list (${hs.length})`);
  for (const h of hs) if (!capTags.includes(h)) err(slug, `hashtag ${h} is not inline in captionLine`);
  if (cap !== hook + ' ' + hs.join(' ')) err(slug, 'caption must be the hook line then the hashtags only');
  for (const h of capTags) if (cap.indexOf(h) < hook.length) err(slug, `hashtag ${h} inside the hook line`);

  // ---- names in script ----
  const scriptText = sc.filter((s) => theVoice(s)).map((s) => s.voice).join(' ');
  for (const n of ep.names || []) {
    const re = new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
    if (!re.test(scriptText)) err(slug, `named person ${n} never appears in the script`);
  }

  // ---- rig checks ----
  let totalWords = 0, multi = 0, maxGap = 0;
  const tight = [];
  for (let i = 0; i < SHOTS; i++) {
    const s = sc[i];
    if (!s.keyWord && theVoice(s)) err(slug, `${s.id}: no keyWord`);
    if (!FRAMINGS.includes(s.framing)) err(slug, `${s.id}: bad framing ${s.framing}`);
    if (i > 0 && s.framing === sc[i - 1].framing) err(slug, `${s.id}: same framing as previous`);
    if (s.framing === 'tight') tight.push(i + 1);
    if (s.cam2) maxGap = Math.max(maxGap, s.cam2.at ?? 0);
    if (!(s.fx && typeof s.fx.dark === 'number' && s.fx.dark >= 0.12)) err(slug, `${s.id}: no night shade (fx.dark)`);
    const people = s.cast || [];
    if (people.length < 1 || people.length > 5) err(slug, `${s.id}: ${people.length} people in shot (need 1-5)`);
    if (i < 31) {
      if (people.length >= 2) multi++;
      if (!s.sfx || !s.sfx.length) err(slug, `${s.id}: no SFX cue`);
      totalWords += theVoice(s) ? wc(s.voice) : 0;
      if (i >= 2 && i <= 30 && theVoice(s) && wc(s.voice) > 12) err(slug, `${s.id}: ${wc(s.voice)} words > 12`);
    }
  }
  if (tight.length > 0) err(slug, `${tight.length} tight close-ups (need 0)`);
  if ((100 * multi) / 31 < 50) err(slug, `two-or-more-people shots ${((100 * multi) / 31).toFixed(1)}% below 50%`);
  if (maxGap > 1.71) err(slug, `a composition lasts ${maxGap.toFixed(2)} s > 1.71 s`);
  if (!sc.some((s) => s.walk)) err(slug, 'no walk shot');
  if (!sc.some((s) => s.touch)) err(slug, 'no hand-touch shot');
  const sets = new Set(sc.map((s) => s.set));
  if (sets.size !== 1) err(slug, `uses ${sets.size} locations, need exactly 1`);
  const vset = new Set();
  for (const s of sc) for (const v of (man.scenes[s.id]?.voiceIds || [])) vset.add(v);
  if (vset.size < 3) err(slug, `only ${vset.size} voices in the story (need >= 3)`);
  const vmap = ep.voices || {};
  if (!vmap.narrator || !vmap.hero || vmap.narrator === vmap.hero) err(slug, 'episode voices need a narrator and a separate hero voice');

  console.log(`${bad ? '----' : 'OK  '} ${slug}: "${ep.title}" | shape ${shape} | ${SHOTS} shots, ${total.toFixed(2)} s (${frames} frames), ${totalWords} words | own word ${word} + ${sig} | rule voice ${wc(ruleVoice)}w / card ${wc(rule)}w | plants ${plants.map((p) => `${p.name}@${p.timeIn}/${p.timePaidOff}`).join(', ')} | title ${titleWords.length}w | closing "${closing}" | hook "${hook}" (${hook.length} chars) | twist@${tw.toFixed(1)}s (${((100 * tw) / total).toFixed(1)}%) | cam2 cuts ${cam2Cuts} | ${capTags.length} hashtags`);
}
if (!process.argv.slice(2).length) {
  if (slugs.length !== 2) { bad++; console.log(`FAIL batch: ${slugs.length} stories != 2 (daily cap: 2)`); }
  const shapes = slugs.map((s) => JSON.parse(fs.readFileSync(path.join(EP, `${s}.json`), 'utf8')).ruleShape);
  if (new Set(shapes).size !== shapes.length) { bad++; console.log('FAIL batch: both stories use the same rule shape'); }
}
console.log(`\n2027-01-02 template gate: ${bad ? bad + ' problem(s)' : 'all pass'} (${slugs.length} story/s).`);
process.exit(bad ? 1 : 0);
