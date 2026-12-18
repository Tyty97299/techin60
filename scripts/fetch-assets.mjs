#!/usr/bin/env node
/**
 * Tech in 60 - fetch the binary assets listed in src/episodes/assets.manifest.json
 * (scene images + brand fonts).
 *
 *   node scripts/fetch-assets.mjs
 *
 * Files that already exist are skipped, so you can replace any image or font
 * with your own file at the same path and this script will leave it alone.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/episodes/assets.manifest.json'), 'utf8'));

let failed = 0;
for (const [rel, url] of Object.entries(manifest)) {
  const dest = path.join(ROOT, rel);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
    console.log(`skip   ${rel}`);
    continue;
  }
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 1000) throw new Error(`file too small (${buf.length} bytes)`);
    fs.writeFileSync(dest, buf);
    console.log(`ok     ${rel} (${(buf.length / 1024).toFixed(0)} KB)`);
  } catch (err) {
    failed++;
    console.error(`FAILED ${rel}: ${err.message}`);
  }
}
if (failed) {
  console.error(`${failed} file(s) could not be fetched. Put your own file at that path and run again.`);
  process.exit(1);
}
