#!/usr/bin/env node
/**
 * Rank recent Tech in 60 episodes by the numbers that matter.
 *
 * Usage:
 *   npm run rank
 *   npm run rank -- analytics/metrics.json
 *   npm run rank -- analytics/metrics.json --json
 *
 * Input: a JSON array (or {episodes: [...]}) of objects with at least:
 *   slug, views
 * Optional: date, likes, comments, shares, watchTimeSec, durationSec,
 *           avgWatchPct, hookStyle, category, experiment.
 *
 * If no metrics file exists yet, the script prints the expected path and
 * schema and exits 0. That makes it safe to run every day before data exists.
 */
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const jsonOut = args.includes('--json');
const fileArg = args.find((a) => !a.startsWith('--'));
const metricsPath = path.resolve(fileArg || 'analytics/metrics.json');

const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

const loadMetrics = () => {
  if (!fs.existsSync(metricsPath)) return null;
  const raw = JSON.parse(fs.readFileSync(metricsPath, 'utf8'));
  const list = Array.isArray(raw) ? raw : Array.isArray(raw.episodes) ? raw.episodes : [];
  return list.filter((r) => r && typeof r.slug === 'string');
};

const loadEpisodeMeta = (slug) => {
  const p = path.resolve('src/episodes', `${slug}.json`);
  if (!fs.existsSync(p)) return {};
  try {
    const e = JSON.parse(fs.readFileSync(p, 'utf8'));
    return {hookStyle: e.hookStyle, hookType: e.hookType, hookScore: e.hookScore, category: e.category, experiment: e.experiment};
  } catch {
    return {};
  }
};

const rows = loadMetrics();

if (!rows || rows.length === 0) {
  console.log('No metrics yet.');
  console.log(`Expected file: ${path.relative(process.cwd(), metricsPath)}`);
  console.log('Add one row per published episode, for example:');
  console.log(JSON.stringify({episodes: [{slug: 'exag-nuclear-earbuds', date: '2026-12-18', views: 12000, likes: 900, comments: 40, watchTimeSec: 28, durationSec: 65}]}, null, 2));
  console.log('Then run: npm run rank');
  process.exit(0);
}

const enriched = rows.map((r) => {
  const meta = loadEpisodeMeta(r.slug);
  const views = num(r.views);
  const likes = num(r.likes);
  const comments = num(r.comments);
  const shares = num(r.shares);
  const engagement = views > 0 ? (likes + comments + shares) / views : 0;
  const watchPct = num(r.avgWatchPct) > 0
    ? num(r.avgWatchPct)
    : num(r.durationSec) > 0
      ? num(r.watchTimeSec) / num(r.durationSec)
      : 0;
  const hookType = r.hookType || meta.hookType || r.hookStyle || meta.hookStyle || 'unknown';
  return {
    ...r,
    ...meta,
    hookType,
    hookStyle: r.hookStyle || meta.hookStyle || hookType,
    hookScore: num(r.hookScore) || num(meta.hookScore) || null,
    views,
    likes,
    comments,
    shares,
    engagement,
    watchPct,
  };
});

const max = (key) => Math.max(...enriched.map((r) => r[key]), 0) || 1;
const maxViews = max('views');
const maxEng = max('engagement');
const maxWatch = max('watchPct');
const maxComments = max('comments');

// Views matter most, then engagement, then watch-through, then comments.
const scored = enriched
  .map((r) => ({
    ...r,
    score: Math.round(
      (0.45 * (r.views / maxViews) +
        0.25 * (r.engagement / maxEng) +
        0.20 * (r.watchPct / maxWatch) +
        0.10 * (r.comments / maxComments)) *
        1000,
    ) / 10,
  }))
  .sort((a, b) => b.score - a.score || b.views - a.views);

if (jsonOut) {
  console.log(JSON.stringify(scored, null, 2));
  process.exit(0);
}

const pct = (v) => `${(v * 100).toFixed(1)}%`;
console.log(`Ranked ${scored.length} episode(s) from ${path.relative(process.cwd(), metricsPath)}\n`);
console.log('rank  score  views    eng%   watch%  comments  hookType          hook  category      slug');
scored.forEach((r, i) => {
  console.log(
    `${String(i + 1).padStart(4)}  ${String(r.score).padStart(5)}  ${String(r.views).padStart(7)}  ${pct(r.engagement).padStart(6)}  ${pct(r.watchPct).padStart(6)}  ${String(r.comments).padStart(8)}  ${String(r.hookType || '-').padEnd(18)}  ${String(r.hookScore ?? '-').padStart(4)}  ${String(r.category || '-').padEnd(12)}  ${r.slug}`,
  );
});

const group = (key) => {
  const m = new Map();
  for (const r of scored) {
    const k = r[key] || 'unknown';
    const g = m.get(k) || {key: k, n: 0, views: 0, score: 0};
    g.n += 1;
    g.views += r.views;
    g.score += r.score;
    m.set(k, g);
  }
  return [...m.values()].map((g) => ({...g, avgViews: Math.round(g.views / g.n), avgScore: Math.round((g.score / g.n) * 10) / 10})).sort((a, b) => b.avgScore - a.avgScore);
};

console.log('\nBy hook type (avg score):');
for (const g of group('hookType')) console.log(`  ${g.key.padEnd(18)} n=${g.n}  avg score ${g.avgScore}  avg views ${g.avgViews}`);
console.log('\nBy hook style (avg score):');
for (const g of group('hookStyle')) console.log(`  ${g.key.padEnd(14)} n=${g.n}  avg score ${g.avgScore}  avg views ${g.avgViews}`);
console.log('\nBy category (avg score):');
for (const g of group('category')) console.log(`  ${g.key.padEnd(14)} n=${g.n}  avg score ${g.avgScore}  avg views ${g.avgViews}`);

const top = scored[0];
const topHook = group('hookType')[0];
const topCat = group('category')[0];
console.log('\nNext-batch guidance:');
console.log(`  - Model the cold open on the #1 hook: ${top.slug} (${top.hookType || 'unknown hook'}, score ${top.score}).`);
console.log(`  - Strongest hook type: ${topHook.key} (avg score ${topHook.avgScore}). Strongest category: ${topCat.key}.`);
console.log('  - Rewrite the winning hook type for the audience\'s voice, then test one new hook formula (docs/hooks.md) against it.');
