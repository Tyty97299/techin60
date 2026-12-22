#!/usr/bin/env node
/**
 * Score the 3 alternate hooks of every story in src/episodes/batch.json.
 *
 * Each hook gets a 1-10 score on five axes (see docs/in-this-town-format.md):
 *   curiosity  - an open question / odd image that makes you need the answer
 *   stake      - a personal cost ("your mirror", "your soul", "one memory", "you")
 *   clarity    - one short rule, stated as a fact of the town (not a command)
 *   contrast   - everyday object + impossible behaviour
 *   tension    - threat words ("midnight", "never", "last", "tomorrow")
 *
 * Writes altHookScores, chosenHookIndex and hookScore into each episode JSON,
 * and fails if scene 1 does not speak the highest-scored hook.
 *
 * Run: node scripts/score-story-hooks.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const EP = path.join(ROOT, 'src', 'episodes');

const wordsOf = (t) => t.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
const hits = (words, list, stems = false) => words.filter((w) => list.some((s) => (stems ? w === s || (s.length >= 4 && w.startsWith(s)) : w === s))).length;

const RULE_VERB = ['leave', 'leaves', 'keep', 'keeps', 'cost', 'costs', 'come', 'comes', 'walk', 'walks', 'take', 'takes', 'erase', 'erases', 'forget', 'forgets', 'remember', 'remembers', 'wish', 'wishes', 'answer', 'answers', 'call', 'calls', 'turn', 'turns', 'watch', 'watches', 'hide', 'hides', 'wait', 'waits', 'choose', 'chooses', 'disappear', 'disappears', 'has', 'is', 'steal', 'steals', 'age', 'ages', 'know', 'knows', 'arrive', 'arrives', 'visit', 'visits', 'drive', 'drives', 'show', 'shows', 'end', 'ends', 'write', 'writes', 'get', 'gets', 'chooses', 'pay', 'pays', 'swap', 'swaps', 'grant', 'grants', 'shrink', 'shrinks', 'take', 'takes', 'keeps', 'keep'];
const IMPERATIVE = ['never', "don't", 'do', 'not', 'always'];
const PERSONAL = ['you', 'your', 'yours', 'my', 'me', 'our', 'we', 'someone', 'nobody'];
const LOSS = ['soul', 'memory', 'memories', 'house', 'family', "family's", 'years', 'year', 'future', 'ending', 'sister', 'brother', 'mum', 'dad', 'name', 'face', 'faces', 'life', 'daughter', 'son', 'friend', 'reflection', 'mirror', 'mirrors', 'call', 'calls', 'phone', 'voice', 'voices', 'shadow', 'shadows', 'secret', 'secrets', 'toy', 'toys'];
const ABSURD = ['leave', 'leaves', 'keep', 'keeps', 'take', 'takes', 'come', 'comes', 'cost', 'costs', 'walk', 'walks', 'forget', 'forgets', 'remember', 'remembers', 'erase', 'erases', 'wish', 'wishes', 'answer', 'answers', 'call', 'calls', 'turn', 'turns', 'watch', 'watches', 'hide', 'hides', 'wait', 'waits', 'choose', 'chooses', 'disappear', 'disappears', 'steal', 'steals', 'age', 'ages', 'know', 'knows', 'arrive', 'arrives', 'visit', 'visits', 'drive', 'drives', 'show', 'shows', 'end', 'ends', 'write', 'writes', 'pay', 'pays', 'swap', 'swaps', 'grant', 'grants', 'shrink', 'shrinks'];
const EVERYDAY = ['mirror', 'mirrors', 'reflection', 'train', 'trains', 'wish', 'wishing', 'memory', 'phone', 'call', 'calls', 'glass', 'well', 'door', 'soul', 'life', 'midnight', 'tomorrow', 'back', 'house', 'coins', 'camera', 'cameras', 'photo', 'photos', 'candle', 'candles', 'bus', 'buses', 'book', 'books', 'library', 'letter', 'letters', 'mail', 'envelope', 'envelopes', 'red', 'hoodie', 'bell', 'kid', 'kids', 'coat', 'rope', 'voice', 'voices', 'shadow', 'shadows', 'toy', 'toys', 'teddy', 'lie', 'lies', 'name', 'names', 'secret', 'secrets'];
const NEG = ['never', "don't", 'not', 'no', 'nobody', 'nothing'];
const CURIOUS = ['only', 'never', 'leave', 'keeps', 'keep', 'take', 'takes', 'come', 'comes', 'cost', 'costs', 'walk', 'walks', 'forget', 'forgets', 'remember', 'remembers', 'erase', 'erases', 'hide', 'hides', 'watch', 'watches', 'choose', 'chooses', 'wait', 'waits', 'missing', 'disappear', 'disappears', 'behind', 'after', 'midnight', 'always', 'answer', 'answers', 'call', 'calls', 'tomorrow', 'next', 'year', 'life', 'soul', 'wish', 'wishes', 'steal', 'steals', 'age', 'ages', 'know', 'knows', 'arrive', 'arrives', 'visit', 'visits', 'drive', 'drives', 'show', 'shows', 'end', 'ends', 'write', 'writes', 'before', 'future', 'ending', 'red', 'wearing', 'gets', 'taken', 'bell', 'kid', 'chooses', 'pay', 'pays', 'swap', 'swaps', 'secret', 'secrets', 'shrink', 'shrinks'];
const TENSE = ['never', "don't", 'last', 'midnight', 'before', 'run', 'scared', 'dark', 'wrong', 'stop', 'nobody', 'nothing', 'gone', 'trap', 'trapped', 'next', 'turn', 'soul', 'tomorrow', 'year', 'warning', 'erase', 'steal', 'steals', 'age', 'ages', 'future', 'ending', 'blank', 'nine', 'lie', 'lies', 'secret', 'secrets', 'pay', 'pays'];

export const scoreHook = (hook, ruleWords = []) => {
  const words = wordsOf(hook);
  const n = words.length;
  const lenScore = (best) => Math.max(0.3, 1 - Math.max(0, n - best) * 0.12);
  const commas = (hook.match(/,/g) || []).length;

  // ruleForm: 1 = "In this town, X does Y" fact; 0.45 = command ("never ..."); 0.3 = neither
  const startsRule = /^in this town,/.test(hook.toLowerCase());
  const fact = startsRule && hits(words, RULE_VERB) > 0;
  const command = startsRule && !fact && hits(words, IMPERATIVE) > 0;
  const ruleForm = fact ? 1 : command ? 0.45 : 0.3;

  const l8 = lenScore(8);
  const clarity = 1 + 9 * (0.4 * ruleForm + 0.35 * l8 + 0.25 * (commas <= 1 ? 1 : 0.4));

  const stakeHits = hits(words, PERSONAL) * 1.3 + hits(words, LOSS) * 1.0;
  const stake = 1 + 9 * Math.min(1, stakeHits / 2.6);

  const absurd = hits(words, ABSURD) + hits(words, EVERYDAY) + hits(words, NEG) * 0.6;
  const contrast = 1 + 9 * Math.min(1, absurd / 2.2);

  const cur = hits(words, CURIOUS);
  const curiosity = 1 + 9 * Math.min(1, 0.6 * Math.min(1, cur / 3) + 0.2 * l8 + 0.2 * ruleForm);

  const tn = hits(words, TENSE);
  const tension = 1 + 9 * Math.min(1, 0.7 * Math.min(1, tn / 2) + 0.3 * (n <= 8 ? 1 : 0.5));

  // the current rule's own keywords as a small relevance bonus
  const rel = ruleWords.length ? Math.min(1, words.filter((w) => ruleWords.includes(w)).length / 2) : 0.5;
  const r1 = (x) => Math.round(x * 10) / 10;
  const parts = {
    curiosity: r1(curiosity + rel * 0.4),
    stake: r1(stake + rel * 0.4),
    clarity: r1(clarity),
    contrast: r1(contrast),
    tension: r1(tension),
  };
  const total = r1((parts.curiosity + parts.stake + parts.clarity + parts.contrast + parts.tension) / 5);
  return {total, ...parts, words: n, ruleForm};
};

const STOP = new Set(['in', 'this', 'town', 'the', 'a', 'an', 'of', 'to', 'and', 'or', 'at', 'is', 'are', 'it', 'that', 'for', 'on', 'by', 'with', 'from']);
const ruleWords = (rule) => wordsOf(rule).filter((w) => !STOP.has(w));

const BATCH_FILE = process.argv[2] || path.join(EP, 'batch.json');
const batch = JSON.parse(fs.readFileSync(BATCH_FILE, 'utf8'));
let ok = true;
for (const b of batch.episodes) {
  const p = path.join(EP, `${b.slug}.json`);
  const ep = JSON.parse(fs.readFileSync(p, 'utf8'));
  const rw = ruleWords(ep.rule);
  const scored = ep.altHooks.map((h) => ({hook: h, ...scoreHook(h, rw)}));
  let best = 0;
  scored.forEach((s, i) => {
    if (s.total > scored[best].total) best = i;
  });
  ep.altHookScores = scored;
  ep.chosenHookIndex = best;
  ep.hookScore = scored[best].total;
  fs.writeFileSync(p, JSON.stringify(ep, null, 2) + '\n');
  const rendered = ep.scenes[0].voice;
  if (rendered !== scored[best].hook) {
    ok = false;
    console.log(`!! ${b.slug}: scene 1 says "${rendered}" but the best hook is #${best + 1} "${scored[best].hook}"`);
  }
  console.log(`${b.slug}:`);
  scored.forEach((s, i) => {
    console.log(`  ${i === best ? '*' : ' '} ${s.total.toFixed(1)}  cur ${s.curiosity} stake ${s.stake} clar ${s.clarity} contr ${s.contrast} ten ${s.tension}  [${s.words}w]  ${s.hook}`);
  });
}
if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(batch, null, 2) + '\n');
if (!ok) {
  console.log('Fix: render the highest-scored hook as scene 1 voice in out/build_stories_v3.mjs, rebuild, then score again.');
  process.exit(1);
}
console.log('hook scores written; the rendered hook is the best-scored one in every story.');
