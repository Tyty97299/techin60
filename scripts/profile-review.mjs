#!/usr/bin/env node
/**
 * Profile review generator.
 *
 * Writes a written review of the account's last week to docs/profile-review.md:
 * what worked by hook type, lane, topic, posting time and captions, and what
 * to change next week.
 *
 * Reads analytics/metrics.json (if present), analytics/hook-scores.jsonl and
 * src/episodes/batch.json. If metrics.json has no usable rows, the review says
 * so explicitly and falls back to hook-score and batch data.
 *
 * Usage: npm run review [-- --week 2026-12-20]
 */
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const args = process.argv.slice(2);
const weekIdx = args.indexOf('--week');
const week = weekIdx >= 0 && args[weekIdx + 1] ? args[weekIdx + 1] : null;

const readJson = (p, fallback = null) => {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return fallback;
  }
};

const metricsRaw = readJson('analytics/metrics.json', null);
const metricRows = Array.isArray(metricsRaw) ? metricsRaw : Array.isArray(metricsRaw?.episodes) ? metricsRaw.episodes : [];
const usable = metricRows.filter((r) => r && r.slug && typeof r.views === 'number' && r.views > 0);

const batch = readJson('src/episodes/batch.json', {episodes: []});
const hookLog = fs.existsSync('analytics/hook-scores.jsonl')
  ? fs.readFileSync('analytics/hook-scores.jsonl', 'utf8').trim().split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean)
  : [];
const lastBySlug = new Map();
for (const r of hookLog) if (r.slug) lastBySlug.set(r.slug, r);

const lines = [];
lines.push('# Profile review');
lines.push('');
lines.push(`Generated: ${new Date().toISOString()}`);
if (week) lines.push(`Week under review: ${week}`);
lines.push('');

let ranked = null;
if (usable.length) {
  try {
    ranked = JSON.parse(execFileSync('node', ['scripts/rank-episodes.mjs', '--json'], {encoding: 'utf8'}));
  } catch {
    ranked = null;
  }
}

if (!ranked) {
  lines.push('## Status: no usable metrics yet');
  lines.push('');
  lines.push('`analytics/metrics.json` has no rows with real view counts yet, so there is nothing to rank for this week. The first metrics pull is expected after 07:15 ET on 2026-12-19. Run `npm run review` again after `analytics/metrics.json` is populated.');
  lines.push('');
  lines.push('## What is already known from hook scoring and the batch');
  lines.push('');
  const eps = batch.episodes || [];
  const byHook = new Map();
  for (const e of eps) {
    const k = e.hookType || 'unknown';
    const g = byHook.get(k) || {n: 0, score: 0};
    g.n += 1;
    g.score += Number(e.hookScore) || 0;
    byHook.set(k, g);
  }
  lines.push(`- Planned for this batch: ${eps.length} episodes (${eps.filter((e) => e.category === 'exaggerated').length} exaggerated, ${eps.filter((e) => e.category === 'whatIf' || e.category === 'what-if').length} What-if, ${eps.filter((e) => e.category === 'explainer').length} explainers).`);
  lines.push(`- Hook types used: ${[...byHook.entries()].map(([k, g]) => `${k} (${g.n})`).join(', ')}.`);
  lines.push(`- Logged hook scores: ${hookLog.length} records in analytics/hook-scores.jsonl.`);
  lines.push(`- Comment prompts planned: ${eps.filter((e) => e.commentPrompt).map((e) => e.slug).join(', ') || 'none'}.`);
  lines.push('');
  lines.push('## What to check when the numbers arrive');
  lines.push('');
  lines.push('- Which hook type has the highest average multiple of the account average (views and engagement), with at least 2 reels per type before trusting a winner.');
  lines.push('- Whether the exaggerated lane still beats What-if and explainers; if one lane trails, keep the lane but change its hook types first.');
  lines.push('- Whether comment-prompt reels get more comments per view, and whether the prompt keyword shows up in the comments.');
  lines.push('- Whether the caption-style experiment (no captions on `exag-page-3dprinter`) changes watch-through or comments.');
  lines.push('- Whether the visual experiment (multi-prop compositions on `exag-phone-sun`) changes watch-through vs the single-prop reels.');
  lines.push('- Which posting times beat the account average; keep the best slots and move weak topics to stronger slots.');
  lines.push('');
  lines.push('## What to change next week (default plan until data says otherwise)');
  lines.push('');
  lines.push('- Keep 15/day: 8 exaggerated, 4 What-if, 3 explainers.');
  lines.push('- Test at least 5 hook types again, but give extra slots to the types that scored highest in `analytics/hook-scores.jsonl` and in the first day of metrics.');
  lines.push('- Keep comment prompts on 3-4 episodes across lanes; use easy two-choice or "comment X for part 2" wording.');
  lines.push('- Run one caption-style test and one visual test in the exaggerated lane, one test in What-if, one in explainers.');
  lines.push('- Do not change style: stay flat-vector cartoon, voice + SFX only, +40% narrator, ~205 words/min.');
  lines.push('');
  fs.writeFileSync('docs/profile-review.md', lines.join('\n'));
  console.log('Wrote docs/profile-review.md (no usable metrics yet)');
  process.exit(0);
}

const eps = ranked.episodes;
const avg = ranked.accountAverage;
const top = eps[0];
const pct = (v) => (typeof v === 'number' && Number.isFinite(v) ? `${(v * 100).toFixed(1)}%` : 'n/a');

const group = (key, label) => {
  const m = new Map();
  for (const r of eps) {
    const k = r[key] || 'unknown';
    const g = m.get(k) || {key: k, n: 0, views: 0, virality: 0, engagement: 0, comments: 0, watch: 0, watchN: 0};
    g.n += 1;
    g.views += r.views;
    g.virality += r.viralityMultiple;
    g.engagement += r.engagement;
    g.comments += r.comments;
    g.watch += typeof r.watchPct === 'number' ? r.watchPct : 0;
    g.watchN += typeof r.watchPct === 'number' ? 1 : 0;
    m.set(k, g);
  }
  const rows = [...m.values()]
    .map((g) => ({...g, avgViews: Math.round(g.views / g.n), avgVirality: Math.round((g.virality / g.n) * 100) / 100, avgEng: g.engagement / g.n, avgComments: g.comments / g.n, avgWatch: g.watchN ? g.watch / g.watchN : null}))
    .sort((a, b) => b.avgVirality - a.avgVirality);
  lines.push(`## ${label}`);
  lines.push('');
  lines.push('| Value | n | Avg virality vs account | Avg views | Avg engagement | Avg comments | Avg watch |');
  lines.push('|---|---|---|---|---|---|---|');
  for (const r of rows) lines.push(`| ${r.key} | ${r.n} | ${r.avgVirality}x | ${r.avgViews} | ${pct(r.avgEng)} | ${r.avgComments.toFixed(1)} | ${pct(r.avgWatch)} |`);
  lines.push('');
  return rows;
};

lines.push(`## Headline`);
lines.push('');
lines.push(`Account average: **${avg.views} views**, **${pct(avg.engagementRate)} engagement**, **${avg.watchPct === null ? 'watch-through n/a (not in this metrics pull)' : pct(avg.watchPct) + ' watch-through'}** across ${eps.length} reels.`);
lines.push('');
lines.push(`Top reel: **${top.slug}** — ${top.views} views, ${top.viralityMultiple}x account average, hook type **${top.hookType}**.`);
lines.push('');
lines.push(`Most reels above account average: ${eps.filter((r) => r.beatsAvg).length}/${eps.length}.`);
lines.push('');
const retentionRaw = metricsRaw && !Array.isArray(metricsRaw) ? metricsRaw.retention : null;
if (retentionRaw) {
  lines.push(`**Retention:** average watch time is **${retentionRaw.avgWatchSecMin} to ${retentionRaw.avgWatchSecMax} s per view** out of 65 s. That is the main limit right now, not the topic list. Fix the first 3 to 5 seconds first: put the payoff or the absurd image on screen in the first 2 seconds, keep the hook under 12 words, and give every beat something new.`);
  lines.push('');
}
const laneRows = [...new Set(eps.map((r) => r.category || 'unknown'))].map((k) => {
  const rs = eps.filter((r) => (r.category || 'unknown') === k);
  return {key: k, n: rs.length, avgViews: Math.round(rs.reduce((s, r) => s + r.views, 0) / rs.length), avgVirality: Math.round((rs.reduce((s, r) => s + r.viralityMultiple, 0) / rs.length) * 100) / 100};
}).sort((a, b) => b.avgViews - a.avgViews);
if (laneRows.length > 1 && laneRows[0].avgViews >= 5 * Math.max(1, laneRows[1].avgViews)) {
  lines.push(`**Lane gap:** ${laneRows[0].key} averages ${laneRows[0].avgViews} views per reel. ${laneRows.slice(1).map((l) => `${l.key} averages ${l.avgViews}`).join('; ')}. Keep the lane mix, but put the strongest ideas and the new retention fixes in the ${laneRows[0].key} lane.`);
  lines.push('');
}
lines.push('## Reel ranking');
lines.push('');
lines.push('| Rank | Reel | Hook type | Lane | Virality vs avg | Views | Eng% | Watch% | Comments |');
lines.push('|---|---|---|---|---|---|---|---|---|');
eps.forEach((r, i) => lines.push(`| ${i + 1} | ${r.slug} | ${r.hookType} | ${r.category || '-'} | ${r.viralityMultiple}x | ${r.views} | ${pct(r.engagement)} | ${pct(r.watchPct)} | ${r.comments} |`));
lines.push('');

const hooks = group('hookType', 'What worked by hook type');
const lanes = group('category', 'What worked by lane');
const times = group('publishAt', 'What worked by posting time (America/New_York)');
const captions = group('captionStyle', 'What worked by captions / caption experiment');
const experiments = group('experiment', 'What worked by experiment');
const topics = [...eps].sort((a, b) => b.viralityMultiple - a.viralityMultiple).slice(0, 5);

lines.push('## Top topics');
lines.push('');
for (const r of topics) lines.push(`- ${r.slug} — ${r.viralityMultiple}x account average, ${r.views} views, hook ${r.hookType}.`);
lines.push('');
lines.push('## What to change next week');
lines.push('');
lines.push(`- Double down on **${hooks[0].key}** hooks (${hooks[0].avgVirality}x average). Write them first for the strongest topics.`);
lines.push(`- Give the most slots to **${lanes[0].key}** (${lanes[0].avgVirality}x average); if another lane is below 1x, keep the lane but swap its hook types toward ${hooks[0].key}.`);
lines.push(`- Keep the **${times[0].key} ET** slot for the strongest topic, and move weaker topics out of the **${times[times.length - 1].key} ET** slot if it trails.`);
lines.push(`- Captions: ${captions[0].key} averaged ${captions[0].avgVirality}x. ${captions.length > 1 ? 'Keep or drop the caption-style test based on whether the test beat the default.' : 'Run one no-caption test next week.'}`);
lines.push(`- Experiments: ${experiments.map((e) => `${e.key} (${e.avgVirality}x)`).join('; ')}. Repeat the winning experiment and retire the losing one.`);
lines.push('- Keep comment prompts on 3-4 episodes across lanes; check whether prompted reels beat the account average on comments per view.');
lines.push('- Keep the format fixed: flat-vector cartoon, voice + SFX only, +40% narrator, ~205 words/min, 65.0 s.');
lines.push('');
fs.writeFileSync('docs/profile-review.md', lines.join('\n'));
console.log(`Wrote docs/profile-review.md (${eps.length} reels reviewed)`);
