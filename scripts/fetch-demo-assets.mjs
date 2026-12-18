#!/usr/bin/env node
/**
 * Tech in 60 - fetch the demo episode's binary assets (scene images + fonts).
 *
 *   node scripts/fetch-demo-assets.mjs
 *
 * Files that already exist are skipped, so you can replace any image or font
 * with your own file and this script will leave it alone.
 *
 * The four demo images are AI-generated 9:16 shots (752x1392) for the episode
 * "How pixels make a screen". Fonts are Anton, Inter and JetBrains Mono from
 * Google Fonts (SIL Open Font License).
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const FILES = [
  // demo scene images
  ['public/assets/01_living_room.jpg', 'https://www.codebuff.com/api/v1/generate-image/7382dcbc-d0da-48dc-a163-40be9a21c9ad.jpg'],
  ['public/assets/02_pixel_grid.jpg', 'https://www.codebuff.com/api/v1/generate-image/7d69182f-bae1-482c-84d7-96d9d5c33dbb.jpg'],
  ['public/assets/03_person_at_screen.jpg', 'https://www.codebuff.com/api/v1/generate-image/6d2e4d1e-7a57-4624-9fe7-ab13ce4aa746.jpg'],
  ['public/assets/04_single_pixel_rgb.jpg', 'https://www.codebuff.com/api/v1/generate-image/9808a47a-0f41-4328-88b5-00a41ee3dad1.jpg'],
  // brand fonts
  ['public/fonts/Anton-Regular.ttf', 'https://raw.githubusercontent.com/google/fonts/main/ofl/anton/Anton-Regular.ttf'],
  ['public/fonts/Inter-Variable.ttf', 'https://raw.githubusercontent.com/google/fonts/main/ofl/inter/Inter%5Bopsz%2Cwght%5D.ttf'],
  ['public/fonts/JetBrainsMono-Variable.ttf', 'https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf'],
];

let failed = 0;
for (const [rel, url] of FILES) {
  const dest = path.join(ROOT, rel);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
    console.log(`skip   ${rel} (already exists)`);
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
