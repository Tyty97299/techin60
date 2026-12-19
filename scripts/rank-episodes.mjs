#!/usr/bin/env node
/**
 * Rank recent Tech in 60 episodes by how far they beat the account average.
 *
 * Usage:
 *   npm run rank
 *   npm run rank -- analytics/metrics.json
 *   npm run rank -- analytics/metrics.json --json
 *
 * Input: a JSON array (or {episodes: [...]}) of objects with at least:
 *   slug, views
 * Optional: date, likes, comments, shares, watchTimeSec, durationSec,
 *           avgWatchPct, hookType, category, experiment.
 *
 * Each row gets:
 *   viewsMultiple      = views / account average views
 *   engagementMultiple = engagement rate / account average engagement rate
 *   viralityMultiple   = 0.7 * viewsMultiple + 0.3 * engagementMultiple
 *
 * If no metrics file exists yet, the script prints the expected path and
 * schema and exits 0, so `npm run rank` is safe to run before data exists.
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
    return {hookStyle: e.hookStyle, hookType: e.hookType, hookScore: e.hookScore, category: e.category, experiment: e.experiment, captionStyle: e.captionStyle, publishAt: e.publishAt};
  } catch {
    return {};
  }
};

const rows = loadMetrics();

if (!rows || rows.length === 0) {
  console.log('No metrics yet.');
  console.log(`Expected file: ${path.relative(process.cwd(), metricsPath)}`);
  console.log('Add one row per published episode, for example:');
  console.log(JSON.stringify({episodes: [{slug: 'exag-phone-sun', date: '2026-12-20', views: 12000, likes: 900, comments: 40, shares: 20, watchTimeSec: 28, durationSec: 65}]}, null, 2));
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
    : num(r.durationSec) > 0 && num(r.watchTimeSec) > 0
      ? num(r.watchTimeSec) / num(r.durationSec)
      : null;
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

const avg = (key) => enriched.reduce((s, r) => s + r[key], 0) / enriched.length;
const avgViews = avg('views') || 1;
const avgEng = avg('engagement') || 1;
const watchRows = enriched.filter((r) => typeof r.watchPct === 'number');
const avgWatch = watchRows.length ? watchRows.reduce((s, r) => s + r.watchPct, 0) / watchRows.length : null;

const scored = enriched
  .map((r) => {
    const viewsMultiple = r.views / avgViews;
    const engagementMultiple = r.engagement / avgEng;
    const watchMultiple = avgWatch && typeof r.watchPct === 'number' ? r.watchPct / avgWatch : null;
    const viralityMultiple = 0.7 * viewsMultiple + 0.3 * engagementMultiple;
    return {
      ...r,
      viewsMultiple: Math.round(viewsMultiple * 100) / 100,
      engagementMultiple: Math.round(engagementMultiple * 100) / 100,
      watchMultiple: watchMultiple === null ? null : Math.round(watchMultiple * 100) / 100,
      viralityMultiple: Math.round(viralityMultiple * 100) / 100,
      beatsAvg: viralityMultiple >= 1,
    };
  })
  .sort((a, b) => b.viralityMultiple - a.viralityMultiple || b.views - a.views);

if (jsonOut) {
  console.log(JSON.stringify({accountAverage: {views: Math.round(avgViews), engagementRate: avgEng, watchPct: avgWatch}, episodes: scored}, null, 2));
  process.exit(0);
}

const pct = (v) => (typeof v === 'number' && Number.isFinite(v) ? `${(v * 100).toFixed(1)}%` : 'n/a');
const x = (v) => `${v.toFixed(2)}x`;
console.log(`Ranked ${scored.length} episode(s) from ${path.relative(process.cwd(), metricsPath)}`);
console.log(`Account average: ${Math.round(avgViews)} views, ${pct(avgEng)} engagement, ${avgWatch === null ? 'watch-through n/a (not in metrics)' : pct(avgWatch) + ' watch-through'}\n`);
console.log('rank  virality  views x  eng x   views    eng%   watch%  comments  hookType          category      slug');
scored.forEach((r, i) => {
  console.log(
    `${String(i + 1).padStart(4)}  ${x(r.viralityMultiple).padStart(8)}  ${x(r.viewsMultiple).padStart(7)}  ${x(r.engagementMultiple).padStart(6)}  ${String(r.views).padStart(7)}  ${pct(r.engagement).padStart(6)}  ${pct(r.watchPct).padStart(6)}  ${String(r.comments).padStart(8)}  ${String(r.hookType || '-').padEnd(16)}  ${String(r.category || '-').padEnd(12)}  ${r.slug}`,
  );
});

const group = (key) => {
  const m = new Map();
  for (const r of scored) {
    const k = r[key] || 'unknown';
    const g = m.get(k) || {key: k, n: 0, views: 0, virality: 0, beats: 0};
    g.n += 1;
    g.views += r.views;
    g.virality += r.viralityMultiple;
    g.beats += r.beatsAvg ? 1 : 0;
    m.set(k, g);
  }
  return [...m.values()]
    .map((g) => ({
      ...g,
      avgViews: Math.round(g.views / g.n),
      avgViralityMultiple: Math.round((g.virality / g.n) * 100) / 100,
      beatRate: Math.round((g.beats / g.n) * 100),
    }))
    .sort((a, b) => b.avgViralityMultiple - a.avgViralityMultiple);
};

console.log('\nBy hook type (average multiple of account average):');
for (const g of group('hookType')) console.log(`  ${g.key.padEnd(18)} n=${g.n}  ${x(g.avgViralityMultiple)}  beat avg ${String(g.beatRate).padStart(3)}%  avg views ${g.avgViews}`);
console.log('\nBy lane (average multiple of account average):');
for (const g of group('category')) console.log(`  ${g.key.padEnd(18)} n=${g.n}  ${x(g.avgViralityMultiple)}  beat avg ${String(g.beatRate).padStart(3)}%  avg views ${g.avgViews}`);
console.log('\nBy posting time (average multiple of account average):');
for (const g of group('publishAt')) console.log(`  ${g.key.padEnd(18)} n=${g.n}  ${x(g.avgViralityMultiple)}  avg views ${g.avgViews}`);
console.log('\nBy captions (average multiple of account average):');
for (const g of group('captionStyle')) console.log(`  ${g.key.padEnd(18)} n=${g.n}  ${x(g.avgViralityMultiple)}  avg views ${g.avgViews}`);
if (Array.isArray(rows.retention)) {
  console.log(`\nRetention note: ${rows.retention}`);
}
const retentionMeta = (() => {
  try {
    const raw = JSON.parse(fs.readFileSync(metricsPath, 'utf8'));
    return raw && !Array.isArray(raw) ? raw.retention : null;
  } catch {
    return null;
  }
})();
if (retentionMeta) {
  const r = retentionMeta;
  console.log(`\nRetention: account average watch time is ${r.avgWatchSecMin ?? '?'} to ${r.avgWatchSecMax ?? '?'} s per view. ${r.note || ''}`.trim());
}

const top = scored[0];
const topHook = group('hookType')[0];
const topCat = group('category')[0];
console.log('\nNext-batch guidance:');
console.log(`  - Model the cold open on the #1 reel: ${top.slug} (${top.hookType || 'unknown hook'}, ${x(top.viralityMultiple)} account average).`);
console.log(`  - Strongest hook type: ${topHook.key} (${x(topHook.avgViralityMultiple)}). Strongest lane: ${topCat.key}.`);
console.log('  - Run `npm run plan` for next week\'s topics and hooks, and `npm run review` for the written profile review.');
