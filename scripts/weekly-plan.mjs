#!/usr/bin/env node
/**
 * Weekly content plan generator.
 *
 * Reads analytics/metrics.json (if present), analytics/hook-scores.jsonl and
 * src/episodes/batch.json, then writes docs/weekly-plan.md with the next
 * week's 15-video/day plan: topics, lanes, hook formulas and experiments.
 *
 * Usage: npm run plan [-- --week 2026-12-21]
 *
 * If metrics.json has no usable rows, the plan is built from the hook rubric
 * and the hook-score log only, and the markdown says so.
 */
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const args = process.argv.slice(2);
const weekIdx = args.indexOf('--week');
const weekArg = weekIdx >= 0 ? args[weekIdx + 1] : null;

const readJson = (p, fallback = null) => {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return fallback;
  }
};

const metricsRaw = readJson('analytics/metrics.json', null);
const metricRows = Array.isArray(metricsRaw) ? metricsRaw : Array.isArray(metricsRaw?.episodes) ? metricsRaw.episodes : [];
const hasMetrics = metricRows.filter((r) => r && r.slug && typeof r.views === 'number').length > 0;

let ranked = [];
if (hasMetrics) {
  try {
    ranked = JSON.parse(execFileSync('node', ['scripts/rank-episodes.mjs', '--json'], {encoding: 'utf8'})).episodes || [];
  } catch {
    ranked = [];
  }
}

const hookLog = fs.existsSync('analytics/hook-scores.jsonl')
  ? fs.readFileSync('analytics/hook-scores.jsonl', 'utf8').trim().split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean)
  : [];
const lastBySlug = new Map();
for (const r of hookLog) if (r.slug) lastBySlug.set(r.slug, r);

const batch = readJson('src/episodes/batch.json', {episodes: []});
const known = new Map();
for (const e of batch.episodes || []) known.set(e.slug, {...e, ...(lastBySlug.get(e.slug) || {})});

const formulas = (() => {
  const p = 'docs/hooks.md';
  if (!fs.existsSync(p)) return ['bold-claim', 'number-shock', 'absurd-pairing', 'question', 'comparison', 'contradiction', 'warning', 'what-if', 'challenge', 'secret', 'direct-address', 'insider'];
  const text = fs.readFileSync(p, 'utf8');
  const found = [...text.matchAll(/^\s*[-*]\s*\*\*([a-z0-9-]+)\*\*/gim)].map((m) => m[1].toLowerCase());
  return found.length ? [...new Set(found)] : ['bold-claim', 'number-shock', 'absurd-pairing', 'question', 'comparison', 'contradiction', 'warning', 'what-if', 'challenge', 'secret', 'direct-address', 'insider'];
})();

const bestHooks = hasMetrics
  ? [...new Set(ranked.slice(0, 5).map((r) => r.hookType).filter(Boolean))]
  : [];
const hookPool = [...new Set([...bestHooks, ...formulas])];

// Topic seeds: proven topics from the last batch plus fresh adjacent ideas per lane.
const seeds = {
  exaggerated: [
    ['exag-phone-sun', 'Charging a phone with the entire Sun'],
    ['exag-fridge-datacenter', 'Keeping one can cold with a data center'],
    ['exag-text-train', 'Sending one text by freight train'],
    ['exag-page-3dprinter', 'Printing one page with a 3D printer'],
    ['exag-toast-volcano', 'Making toast with a volcano'],
    ['exag-bike-rocket', 'Pumping a bike tire with a rocket engine'],
    ['exag-flashlight-fusion', 'Running a flashlight on a fusion reactor'],
    ['exag-airbag-phone', 'Protecting a phone with a car airbag'],
    ['exag-elevator-orbit', 'Taking an elevator to space on a cable'],
    ['exag-fan-avalanche', 'Cooling a laptop with an avalanche'],
    ['exag-email-carrier-pigeon', 'Sending an email by carrier pigeon'],
    ['exag-printer-forest', 'Printing one document on a paper mill'],
  ],
  whatIf: [
    ['whatif-infinite-battery', 'What if batteries never ran out?'],
    ['whatif-see-wifi', 'What if you could see Wi-Fi?'],
    ['whatif-hologram-screens', 'What if screens floated in the air?'],
    ['whatif-tired-computers', 'What if computers got tired?'],
    ['whatif-no-sleep', 'What if the internet never slept?'],
    ['whatif-memory-unlimited', 'What if your phone had unlimited storage?'],
    ['whatif-zero-latency', 'What if every click was instant?'],
    ['whatif-passwords-gone', 'What if passwords disappeared?'],
  ],
  explainer: [
    ['explainer-gps', 'How your phone knows where you are'],
    ['explainer-nfc-tap', 'How tap-to-pay works'],
    ['explainer-ssd-fast', 'Why an SSD feels instant'],
    ['explainer-bluetooth-pair', 'How Bluetooth pairing works'],
    ['explainer-screen-touch', 'How a touchscreen feels your finger'],
    ['explainer-battery-charge', 'How fast charging works'],
    ['explainer-https-lock', 'What the padlock in your browser means'],
    ['explainer-face-id', 'How face unlock maps your face'],
  ],
};

const lanePlan = [
  ...Array.from({length: 8}, (_, i) => ({lane: 'exaggerated', slot: ['08:00', '09:04', '10:08', '11:12', '12:16', '13:20', '14:24', '15:28'][i]})),
  ...Array.from({length: 4}, (_, i) => ({lane: 'whatIf', slot: ['16:32', '17:36', '18:40', '19:44'][i]})),
  ...Array.from({length: 3}, (_, i) => ({lane: 'explainer', slot: ['20:48', '21:52', '22:56'][i]})),
];

const start = weekArg ? new Date(`${weekArg}T12:00:00Z`) : (() => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + ((8 - d.getUTCDay()) % 7 || 7));
  return d;
})();
const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const fmt = (d) => d.toISOString().slice(0, 10);

const lines = [];
lines.push('# Weekly content plan');
lines.push('');
lines.push(`Generated: ${new Date().toISOString().slice(0, 10)}`);
lines.push(`Plan week starting: ${fmt(start)}`);
lines.push('');
if (hasMetrics && ranked.length) {
  lines.push(`Data source: analytics/metrics.json (${ranked.length} reels) + analytics/hook-scores.jsonl.`);
  lines.push('');
  lines.push('## What the ranked data says');
  lines.push('');
  lines.push('| Rank | Reel | Hook type | Virality vs account avg |');
  lines.push('|---|---|---|---|');
  for (const [i, r] of ranked.slice(0, 5).entries()) lines.push(`| ${i + 1} | ${r.slug} | ${r.hookType} | ${r.viralityMultiple}x |`);
  lines.push('');
  lines.push(`Prioritise these hook types: ${bestHooks.join(', ') || 'question, number-shock'}.`);
} else {
  lines.push('Data source: analytics/metrics.json has **no usable rows yet**, so this plan is built from the hook rubric (docs/hooks.md), analytics/hook-scores.jsonl and the 2026-12-20 batch mix. Re-run `npm run plan` after metrics are pulled to bias the hook mix toward the best-performing types.');
  lines.push('');
  lines.push(`Hook formulas available: ${formulas.length}. Best-scoring logged hooks so far: ${[...lastBySlug.values()].sort((a, b) => b.hookScore - a.hookScore).slice(0, 5).map((r) => `${r.hookType} (${r.hookScore})`).join(', ')}.`);
}
lines.push('');
lines.push('## Rules for every video');
lines.push('');
lines.push('- 65.0 s, 1080x1920, 30 fps, H.264 + AAC, no background music, voice + SFX only, narrator +40%, ~205 words/min.');
lines.push('- Flat-vector cartoon, thick outlines, one accent, recurring bot mascot in 3+ beats, new composition every ~1.7 s.');
lines.push('- Score 5 hook candidates with `npm run hooks` before recording; open on the highest-scoring hook. Span at least 5 hook types across the 15 episodes.');
lines.push('- 15 videos/day = 8 exaggerated, 4 What-if, 3 explainers. Experiments: 2-3 exaggerated, 1-2 What-if, 1 explainer.');
lines.push('- Comment prompts on at least 3 episodes across different lanes (easy keyword, e.g. "Comment A or B").');
lines.push('- Every fact sourced; no invented numbers. Automated overlap + safe-zone sanity check must pass 15/15.');
lines.push('');
lines.push('## Daily slot plan');
for (let day = 0; day < 7; day++) {
  const date = new Date(start);
  date.setUTCDate(start.getUTCDate() + day);
  lines.push('');
  lines.push(`### ${dayNames[date.getUTCDay()]} ${fmt(date)}`);
  lines.push('');
  lines.push('| ET slot | Lane | Topic | Hook formula | Experiment |');
  lines.push('|---|---|---|---|---|');
  lanePlan.forEach((p, i) => {
    const pool = seeds[p.lane];
    const seedIdx = (day * 3 + i + (p.lane === 'exaggerated' ? 0 : p.lane === 'whatIf' ? 2 : 5)) % pool.length;
    let slug, topic;
    if (day === 0) {
      const e = batch.episodes?.[i];
      slug = e?.slug || pool[seedIdx][0];
      topic = e?.title || pool[seedIdx][1];
    } else {
      [slug, topic] = pool[seedIdx];
      if (day > 0) slug = `${slug}-d${day + 1}`;
    }
    const formula = hookPool[(day * 5 + i * 3) % hookPool.length];
    let experiment = '';
    if (p.lane === 'exaggerated' && i < 2) experiment = i === 0 ? 'Hook formula variation' : 'Caption-style test (no captions)';
    if (p.lane === 'exaggerated' && i === 2) experiment = 'Comment prompt A/B';
    if (p.lane === 'whatIf' && i < 2) experiment = i === 0 ? 'Comment prompt' : 'Visual test (new art family)';
    if (p.lane === 'explainer' && i === 0) experiment = 'Visual test (stat badge on every scene)';
    lines.push(`| ${p.slot} | ${p.lane} | ${topic} (\`${slug}\`) | ${formula} | ${experiment || '-'} |`);
  });
}
lines.push('');
lines.push('## How to use this plan');
lines.push('');
lines.push('1. Pick the 15 topics for the day from the table and write 8 content beats + endcard for each.');
lines.push('2. Write 5 hook candidates per episode; score with `npm run hooks`; keep the winner.');
lines.push('3. Build, TTS, allocate to 65.0 s, run `node scripts/sanity.mjs`, render, publish.');
lines.push('4. After metrics arrive, run `npm run rank` and `npm run review`; re-run `npm run plan` so the next week reflects what worked.');
lines.push('');
fs.writeFileSync('docs/weekly-plan.md', lines.join('\n'));
console.log(`Wrote docs/weekly-plan.md (${hasMetrics ? 'with metrics' : 'no metrics yet — plan based on hooks and batch mix'})`);
