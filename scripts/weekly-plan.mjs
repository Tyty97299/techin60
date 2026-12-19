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
    ['exag-charger-hydrodam', 'Charging a phone with Hoover Dam'],
    ['exag-laptop-jetengine', 'Cooling one laptop with a jet engine'],
    ['exag-movie-dialup', 'Downloading one movie on a 1998 modem'],
    ['exag-led-powergrid', 'Switching off one LED with the US grid'],
    ['exag-pizza-laser', 'Slicing a pizza with a 6 kW laser'],
    ['exag-egg-arcfurnace', 'Boiling an egg in an arc furnace'],
    ['exag-backup-punchcards', 'Backing up a phone on punch cards'],
    ['exag-selfie-voyager', 'Sending one selfie to Voyager 1'],
    ['exag-umbrella-windtunnel', 'Testing one umbrella in a wind tunnel'],
    ['exag-coffee-geothermal', 'Brewing one coffee with a geothermal plant'],
    ['exag-smartlock-castle', 'Locking one door with a castle gate'],
    ['exag-headphones-particle', 'Testing headphones in a particle lab'],
  ],
  whatIf: [
    ['whatif-computers-light', 'What if computers ran on light?'],
    ['whatif-internet-down-year', 'What if the internet stopped for a year?'],
    ['whatif-taste-screen', 'What if you could taste through your phone?'],
    ['whatif-internet-curfew', 'What if the internet shut off at night?'],
    ['whatif-batteries-shared', 'What if every battery shared one grid?'],
    ['whatif-data-visible', 'What if you could see your data?'],
    ['whatif-passwords-gone', 'What if passwords disappeared?'],
    ['whatif-zero-latency', 'What if every click was instant?'],
  ],
  explainer: [
    ['explainer-noise-cancel', 'Why noise-cancelling headphones work'],
    ['explainer-eink', 'Why an e-reader holds a page with zero power'],
    ['explainer-qr-code', 'Why a QR code still scans when damaged'],
    ['explainer-bluetooth-pair', 'How Bluetooth pairing works'],
    ['explainer-https-lock', 'What the padlock in your browser means'],
    ['explainer-face-id', 'How face unlock maps your face'],
    ['explainer-fast-charge', 'How fast charging works'],
    ['explainer-gps', 'How your phone knows where you are'],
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
lines.push('Source of metrics: TikTok @tylian.dev via Zernio, synced 2026-12-19 10:49 UTC (11 videos).');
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
  const lanes = [...new Set(ranked.map((r) => r.category || 'unknown'))].map((k) => {
    const rs = ranked.filter((r) => (r.category || 'unknown') === k);
    return {key: k, n: rs.length, avgViews: Math.round(rs.reduce((s, r) => s + r.views, 0) / rs.length)};
  }).sort((a, b) => b.avgViews - a.avgViews);
  lines.push('');
  lines.push('| Lane | Reels | Avg views |');
  lines.push('|---|---|---|');
  for (const l of lanes) lines.push(`| ${l.key} | ${l.n} | ${l.avgViews} |`);
  lines.push('');
  const retentionMeta = metricsRaw && !Array.isArray(metricsRaw) ? metricsRaw.retention : null;
  if (retentionMeta) {
    lines.push(`Retention: average watch time is **${retentionMeta.avgWatchSecMin} to ${retentionMeta.avgWatchSecMax} s per view** out of 65 s. The first 3 to 5 seconds and retention are the weak point, not the topic list. Every episode this week must show the payoff or the absurd image in the first 2 seconds, keep the hook under 12 words, and change something on screen every beat. Push this hardest in the exaggerated lane.`);
    lines.push('');
  }
  if (lanes.length > 1 && lanes[0].avgViews >= 5 * Math.max(1, lanes[1].avgViews)) {
    lines.push(`Lane gap: ${lanes[0].key} is the only lane getting views right now. Keep the 8/4/3 mix, but put the strongest topics, the sharpest hooks and the new retention fixes in the ${lanes[0].key} slots.`);
    lines.push('');
  }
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
    const formula = day === 0 && batch.episodes?.[i]?.hookType ? batch.episodes[i].hookType : hookPool[(day * 5 + i * 3) % hookPool.length];
    let experiment = '';
    if (day === 0 && (p.lane === 'exaggerated' || p.lane === 'whatIf' || p.lane === 'explainer')) {
      const e0 = batch.episodes?.[i];
      if (e0?.experiment) experiment = e0.experiment;
    }
    if (!experiment && day > 0 && p.lane === 'exaggerated' && i < 2) experiment = i === 0 ? 'Zero-word visual cold open (2 s image + SFX only)' : 'End on a comment prompt instead of the facts recap';
    if (p.lane === 'exaggerated' && i === 2) experiment = 'Comment prompt A/B';
    if (p.lane === 'whatIf' && i < 2) experiment = i === 0 ? 'Comment prompt' : 'Visual test (new art family)';
    if (!experiment && day > 0 && p.lane === 'explainer' && i === 0) experiment = 'First-person question hook in the first 2 s';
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
