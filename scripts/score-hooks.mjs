#!/usr/bin/env node
/**
 * Score Tech in 60 hook candidates on the 1-10 rubric in docs/hooks.md.
 *
 * Criteria (each 1-10):
 *   clarity     - clarity in 1 second
 *   curiosity   - curiosity gap
 *   specificity - specificity / number
 *   tension     - tension with the payoff
 *   commentBait - comment bait
 *
 * Overall = 0.25*clarity + 0.25*curiosity + 0.20*specificity + 0.15*tension + 0.15*commentBait
 *
 * Usage:
 *   node scripts/score-hooks.mjs analytics/hooks.example.json
 *   npm run hooks -- analytics/hooks.example.json [--json] [--log path | --no-log]
 *
 * The highest-scoring candidate is marked CHOSEN and appended to
 * analytics/hook-scores.jsonl (unless --no-log).
 *
 * Import:
 *   import {scoreHook, scoreCandidates, chooseBestHook} from './scripts/score-hooks.mjs';
 */
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const WEIGHTS = {clarity: 0.25, curiosity: 0.25, specificity: 0.20, tension: 0.15, commentBait: 0.15};
export const CRITERIA = Object.keys(WEIGHTS);

const clamp10 = (v) => Math.max(1, Math.min(10, Math.round(v * 10) / 10));

const NUM_RE = /\b\d[\d,.]*\b/g;
const UNIT_RE = /(%|×|\bx\b|\b(k|m|b|kb|mb|gb|km|mw|gw|w|v|hz|km\/h|tonnes?|tons?|degrees?|hours?|seconds?|minutes?|days?|years?|million|billion|trillion|quintillion)\b)/i;
const CONCRETE_RE = /(email|phone|screen|password|charger|battery|earbuds?|smartwatch|watch|satellite|wi-?fi|router|cloud|server|fingerprint|touchscreen|reactor|wind farm|turbine|lightning|hurricane|combine harvester|ice shelf|antarctica|car wash|morse|telegraph|pixel|supercomputer|data center|fiber|cable|press|newspaper|ink|magnet|lidar|radio|laser)/i;
const CURIOSITY_RE = /(secret|nobody|no one|they don'?t|hidden|really|actually|truth|warning|stop|never|lie|lying|wrong|myth|forbidden|here is|here'?s|this is why)/i;
const QUESTION_START_RE = /^\s*(what if|why|how|where|when|who|which|can|could|would|should|do|does|did|is|are)\b/i;
const TENSION_RE = /\b(but|vs\.?|versus|instead|all for|for one|even though|until|yet|still|so you|then)\b/i;
const HUGE_RE = /\b(giant|huge|massive|million|billion|trillion|supercomputer|nuclear|reactor|hurricane|wind farm|satellite|car wash|antarctic|antarctica|ice shelf|combine harvester|newspaper press|printing press|city|ocean|street|quintillion)\b/i;
const TINY_RE = /\b(one|tiny|single|small|few|short|two|earbuds?|email|password|pixel|touch|tap|bar|watch|smartwatch|phone|soda|hands?|screen|greasy)\b/i;
const DANGER_RE = /\b(warning|never|stop|ruin|kill|burns?|hot|overheat|dead|crash|crack|steal|hack|burn down)\b/i;
const PAYOFF_RE = /(the fix|the catch|the truth|here is|here'?s|that is why|it just|just a|nothing|zero)/i;
const BAIT_RE = /(comment|part 2|which one|who wins|would you|have you|be honest|guess|pick one|tell me|what do you think)/i;
const CHOICE_RE = /\b(vs\.?|versus|or|which|best|worst|should|overrated|underrated)\b/i;

const words = (text) => String(text || '').trim().split(/\s+/).filter(Boolean);

/** Score one hook candidate {text, hookType?, scores?}. */
export const scoreHook = (candidate) => {
  const text = String(candidate?.text || candidate?.hook || '').trim();
  const w = words(text);
  const n = w.length;
  const manual = candidate?.scores || {};

  // Clarity in 1 second: short and simple wins.
  let clarity = 10 - Math.max(0, n - 9) * 0.45;
  const avgLen = n ? w.join('').length / n : 0;
  if (avgLen > 7) clarity -= 0.8;
  if (/\b[a-z]{14,}\b/i.test(text)) clarity -= 0.8;
  clarity = clamp10(Math.min(clarity, 10));

  // Curiosity gap: a question, a hidden truth, an open loop.
  let curiosity = 4.5;
  if (QUESTION_START_RE.test(text) || /\?/.test(text)) curiosity += 2.0;
  if (CURIOSITY_RE.test(text)) curiosity += 1.8;
  if (/\.\.\.|…/.test(text)) curiosity += 1.0;
  if (/\b(you|your)\b/i.test(text)) curiosity += 1.0;
  if (n > 0 && n <= 14) curiosity += 0.5;
  curiosity = clamp10(curiosity);

  // Specificity / number: real numbers, concrete objects, units.
  let specificity = 2.5;
  const numbers = text.match(NUM_RE) || [];
  if (numbers.length) specificity += Math.min(4, numbers.length * 2);
  if (CONCRETE_RE.test(text)) specificity += 2.0;
  if (UNIT_RE.test(text) || /\b(million|billion|trillion|quintillion)\b/i.test(text)) specificity += 1.5;
  if (n > 0 && n <= 14 && /\b(one|two|three|a few)\b/i.test(text)) specificity += 0.5;
  specificity = clamp10(specificity);

  // Tension with the payoff: contrast, absurd scale gap, danger, promise.
  let tension = 4.0;
  if (TENSION_RE.test(text)) tension += 2.5;
  if (HUGE_RE.test(text) && TINY_RE.test(text)) tension += 2.0;
  if (DANGER_RE.test(text)) tension += 1.5;
  if (PAYOFF_RE.test(text)) tension += 1.0;
  tension = clamp10(tension);

  // Comment bait: explicit ask, a question, a choice, direct address.
  let commentBait = 2.0;
  if (BAIT_RE.test(text)) commentBait += 4.0;
  if (/\?/.test(text)) commentBait += 1.5;
  if (CHOICE_RE.test(text)) commentBait += 1.5;
  if (/\b(you|your)\b/i.test(text)) commentBait += 1.0;
  commentBait = clamp10(commentBait);

  const auto = {clarity, curiosity, specificity, tension, commentBait};
  const criteria = {};
  for (const key of CRITERIA) {
    const override = Number(manual[key]);
    criteria[key] = Number.isFinite(override) && override >= 1 && override <= 10 ? Math.round(override * 10) / 10 : auto[key];
  }
  const score =
    Math.round(CRITERIA.reduce((sum, key) => sum + criteria[key] * WEIGHTS[key], 0) * 10) / 10;
  return {score: clamp10(score), criteria};
};

/** Score a list of candidates, highest score first. */
export const scoreCandidates = (candidates = []) =>
  candidates
    .map((candidate, index) => {
      const {score, criteria} = scoreHook(candidate);
      return {candidate, index, score, criteria};
    })
    .sort((a, b) => b.score - a.score || a.index - b.index);

/** Pick the best candidate and return the ranking. */
export const chooseBestHook = (candidates = []) => {
  const ranked = scoreCandidates(candidates);
  return {best: ranked[0] || null, ranked};
};

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMain) {
  const args = process.argv.slice(2);
  const jsonOut = args.includes('--json');
  const noLog = args.includes('--no-log');
  const logIdx = args.indexOf('--log');
  const logPath = path.resolve(logIdx >= 0 && args[logIdx + 1] ? args[logIdx + 1] : 'analytics/hook-scores.jsonl');
  const fileArg = args.find((a, i) => !a.startsWith('--') && !(logIdx >= 0 && i === logIdx + 1));

  if (!fileArg) {
    console.log('Usage: node scripts/score-hooks.mjs <candidates.json> [--json] [--log path | --no-log]');
    console.log('Candidate file: {"slug": "...", "candidates": [{"hookType": "...", "text": "..."}]}');
    console.log('Rubric: docs/hooks.md (1-10 across clarity, curiosity, specificity, tension, commentBait).');
    process.exit(0);
  }

  const raw = JSON.parse(fs.readFileSync(path.resolve(fileArg), 'utf8'));
  const candidates = Array.isArray(raw) ? raw : Array.isArray(raw.candidates) ? raw.candidates : [raw];
  const slug = raw && !Array.isArray(raw) ? raw.slug || null : null;
  const {best, ranked} = chooseBestHook(candidates);

  if (!best) {
    console.error('No hook candidates found.');
    process.exit(1);
  }

  const chosenRecord = {
    loggedAt: new Date().toISOString(),
    slug,
    hookType: best.candidate.hookType || null,
    text: best.candidate.text || best.candidate.hook || '',
    hookScore: best.score,
    criteria: best.criteria,
    candidatesScored: ranked.length,
  };

  if (!noLog) {
    fs.mkdirSync(path.dirname(logPath), {recursive: true});
    fs.appendFileSync(logPath, JSON.stringify(chosenRecord) + '\n');
  }

  if (jsonOut) {
    console.log(JSON.stringify({chosen: chosenRecord, ranked: ranked.map((r) => ({hookType: r.candidate.hookType || null, text: r.candidate.text || r.candidate.hook || '', score: r.score, criteria: r.criteria}))}, null, 2));
    process.exit(0);
  }

  console.log(`Scored ${ranked.length} hook candidate(s)${slug ? ` for ${slug}` : ''}:\n`);
  console.log('rank  score  clarity  curiosity  specific  tension  bait   hookType            text');
  ranked.forEach((r, i) => {
    const c = r.criteria;
    const mark = i === 0 ? '  <- CHOSEN' : '';
    console.log(
      `${String(i + 1).padStart(4)}  ${String(r.score).padStart(5)}  ${String(c.clarity).padStart(7)}  ${String(c.curiosity).padStart(9)}  ${String(c.specificity).padStart(8)}  ${String(c.tension).padStart(7)}  ${String(c.commentBait).padStart(4)}  ${String(r.candidate.hookType || '-').padEnd(18)}  ${r.candidate.text || r.candidate.hook || ''}${mark}`,
    );
  });
  console.log(`\nChosen: ${best.candidate.hookType || 'unknown'} — score ${best.score}/10: "${best.candidate.text || best.candidate.hook || ''}"`);
  if (!noLog) console.log(`Logged to ${path.relative(process.cwd(), logPath)}`);
}
