#!/usr/bin/env node
/**
 * Automated visual sanity check for the cartoon episodes.
 *
 *   node scripts/sanity.mjs [slug ...]
 *
 * For every episode it renders sample frames across all scenes (HTML + real
 * fonts), measures every text box and badge in headless Chrome, and fails if:
 *   - any two text boxes / badges overlap, or
 *   - any text box / badge leaves the safe zone (x 40..1040, y 150..1580),
 *   - any text box / badge enters the reserved caption zone or brand-tag zone.
 */
import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const require = createRequire(import.meta.url);
const esbuild = require('esbuild');

const ALL = [
  'exag-charger-hydrodam',
  'exag-laptop-jetengine',
  'exag-movie-dialup',
  'exag-led-powergrid',
  'exag-pizza-laser',
  'exag-egg-arcfurnace',
  'exag-backup-punchcards',
  'exag-selfie-voyager',
  'whatif-computers-light',
  'whatif-internet-down-year',
  'whatif-taste-screen',
  'whatif-internet-curfew',
  'explainer-noise-cancel',
  'explainer-eink',
  'explainer-qr-code',
];
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : ALL;

// 1. Bundle the React renderer entry for Node.
const outDir = path.join(ROOT, 'out', 'sanity');
fs.mkdirSync(outDir, {recursive: true});
const bundlePath = path.join(outDir, 'entry.cjs');
await esbuild.build({
  entryPoints: [path.join(ROOT, 'scripts', 'sanity-entry.tsx')],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile: bundlePath,
  logLevel: 'silent',
  loader: {'.json': 'json'},
});
const {renderEpisodeHtml} = require(bundlePath);

// 2. Find the Chrome headless shell that Remotion downloaded.
const remotionDir = path.join(ROOT, 'node_modules', '.remotion', 'chrome-headless-shell');
let chrome = null;
if (fs.existsSync(remotionDir)) {
  for (const v of fs.readdirSync(remotionDir)) {
    const p = path.join(remotionDir, v, 'linux64', 'chrome-headless-shell-linux64', 'chrome-headless-shell');
    if (fs.existsSync(p)) chrome = p;
  }
}
if (!chrome) {
  console.error('Chrome headless shell not found. Run: npx remotion browser ensure');
  process.exit(1);
}
const env = {...process.env};
const libDir = '/tmp/chromelibs/root/usr/lib/x86_64-linux-gnu';
if (fs.existsSync(libDir)) env.LD_LIBRARY_PATH = libDir + (env.LD_LIBRARY_PATH ? ':' + env.LD_LIBRARY_PATH : '');

// 3. Start Chrome with remote debugging and talk CDP over WebSocket.
const port = 9400 + Math.floor(Math.random() * 400);
const chromeProc = spawn(
  chrome,
  ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', `--remote-debugging-port=${port}`, `--user-data-dir=/tmp/chrome-sanity-${process.pid}`, 'about:blank'],
  {env, stdio: 'ignore'},
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl = null;
for (let i = 0; i < 60; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    const page = list.find((p) => p.type === 'page');
    if (page?.webSocketDebuggerUrl) {
      wsUrl = page.webSocketDebuggerUrl;
      break;
    }
  } catch {}
  await sleep(250);
}
if (!wsUrl) {
  console.error('Chrome did not start');
  chromeProc.kill();
  process.exit(1);
}
const ws = new WebSocket(wsUrl);
await new Promise((resolve, reject) => {
  ws.onopen = resolve;
  ws.onerror = reject;
});
let msgId = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const {resolve, reject} = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  }
};
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, {resolve, reject});
    ws.send(JSON.stringify({id, method, params}));
  });
await send('Page.enable');
await send('Runtime.enable');

const evaluate = async (expression) => {
  const res = await send('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true});
  if (res.exceptionDetails) throw new Error(res.exceptionDetails.text || 'evaluate failed');
  return res.result?.value;
};

let failed = 0;
let totalFrames = 0;
for (const slug of slugs) {
  const ep = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'episodes', `${slug}.json`), 'utf8'));
  const samples = [];
  let cursor = 0;
  const isStory = ep.niche === 'in-this-town';
  ep.scenes.forEach((scene, i) => {
    let times;
    if (isStory) {
      // "In this town..." stories: sample every 0.25 s across the whole scene (all overlays + word-timed captions).
      times = [];
      for (let t = 0.06; t < scene.seconds; t += 0.25) times.push(Math.round(t * 100) / 100);
      times.push(Math.max(0.05, Math.round((scene.seconds - 0.06) * 100) / 100));
    } else {
      times = scene.type === 'endCard' ? [0.2, 0.8, 1.5, 2.4, 3.5, 5.0, 6.2] : [0.15, 0.8, 1.6, 2.4, 3.2, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0];
    }
    for (const t of times) {
      if (t < scene.seconds) samples.push({sceneIndex: i, localT: t, label: `${scene.id}@${t.toFixed(2)}s (global ${(cursor + t).toFixed(2)}s)`});
    }
    cursor += scene.seconds;
  });
  const html = renderEpisodeHtml(slug, samples);
  const htmlPath = path.join(outDir, `${slug}.html`);
  fs.writeFileSync(htmlPath, html);
  await send('Page.navigate', {url: `file://${htmlPath}`});
  let raw = null;
  for (let i = 0; i < 80; i++) {
    await sleep(250);
    try {
      raw = await evaluate(`(async()=>{try{await document.fonts.ready}catch(e){};const el=document.getElementById('result');return el?el.textContent:null})()`);
    } catch {}
    if (raw) break;
  }
  if (!raw) {
    console.error(`${slug}: no sanity result (fonts or script did not finish)`);
    failed++;
    continue;
  }
  const results = JSON.parse(raw);
  const bad = results.filter((r) => r.overlaps.length || r.outside.length || (r.smallCaps && r.smallCaps.length));
  totalFrames += results.length;
  if (bad.length) {
    failed++;
    console.error(`FAIL ${slug}: ${bad.length}/${results.length} sample frames have layout problems`);
    for (const r of bad.slice(0, 12)) {
      if (r.overlaps.length) console.error(`  ${r.frame}: overlap ${JSON.stringify(r.overlaps)}`);
      if (r.outside.length) console.error(`  ${r.frame}: outside safe zone ${JSON.stringify(r.outside)}`);
      if (r.smallCaps && r.smallCaps.length) console.error(`  ${r.frame}: caption font below 48 px ${JSON.stringify(r.smallCaps)}`);
    }
    if (bad.length > 12) console.error(`  ... and ${bad.length - 12} more frames`);
  } else {
    console.log(`PASS ${slug}: ${results.length} sample frames, ${results.reduce((n, r) => n + r.boxes, 0)} boxes (captions, hook, PART 1 lockup), 0 overlaps, 0 safe-zone exits, captions >= 48 px`);
  }
}
ws.close();
chromeProc.kill();
console.log(`\nSanity check: ${slugs.length - failed}/${slugs.length} episodes passed, ${totalFrames} sample frames measured.`);
process.exit(failed ? 1 : 0);
