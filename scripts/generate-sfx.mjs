#!/usr/bin/env node
/**
 * Tech in 60 - synth for the music bed and sound effects.
 * Everything is generated in plain Node (no samples, no dependencies).
 *
 *   node scripts/generate-sfx.mjs [bedSeconds] [outDir]
 *
 * Writes:
 *   public/music/techin60-bed.wav   (subtle 104 BPM pad + pluck bed)
 *   public/sfx/whoosh.wav
 *   public/sfx/click.wav
 *   public/sfx/pop.wav
 *   public/sfx/ding.wav
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const BED_SECONDS = Number(process.argv[2] || 61);
const PUBLIC_DIR = path.resolve(process.argv[3] || path.join(ROOT, 'public'));
const SR = 44100;

// ---------- helpers ----------
let seed = 1337;
const rand = () => {
  // deterministic white noise
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
};
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const TAU = Math.PI * 2;

function writeWav(file, samples) {
  fs.mkdirSync(path.dirname(file), {recursive: true});
  const n = samples.length;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const s = clamp(samples[i], -1, 1);
    buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(file, buf);
  console.log(`wrote ${path.relative(ROOT, file)}  (${(buf.length / 1024).toFixed(1)} KB, ${(n / SR).toFixed(2)} s)`);
}

function normalize(samples, peak = 0.85) {
  let max = 0;
  for (const s of samples) max = Math.max(max, Math.abs(s));
  if (max < 1e-6) return samples;
  const g = peak / max;
  return samples.map((s) => s * g);
}

// ---------- background music bed ----------
function makeBed(seconds) {
  const n = Math.ceil(seconds * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n); // right channel = delayed copy for a little width (kept mono-compatible)
  const add = (i, v, pan = 0) => {
    if (i < 0 || i >= n) return;
    L[i] += v * (1 - Math.max(0, pan) * 0.6);
    R[i] += v * (1 + Math.min(0, pan) * 0.6);
  };

  const BPM = 104;
  const beat = 60 / BPM;
  const eighth = beat / 2;
  const bar = beat * 4;

  // Am7 | Fmaj7 | Cmaj7 | G6  (warm, modern, loops cleanly)
  const chords = [
    {root: 55.0, notes: [110.0, 130.81, 164.81, 196.0], arp: [440.0, 523.25, 659.25, 783.99, 659.25, 523.25, 659.25, 783.99]},
    {root: 43.65, notes: [87.31, 110.0, 130.81, 164.81], arp: [349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 523.25, 659.25]},
    {root: 65.41, notes: [130.81, 164.81, 196.0, 246.94], arp: [523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 783.99, 987.77]},
    {root: 49.0, notes: [98.0, 123.47, 146.83, 164.81], arp: [392.0, 493.88, 587.33, 739.99, 587.33, 493.88, 587.33, 739.99]},
  ];

  const bars = Math.ceil(n / (bar * SR)) + 1;

  for (let b = 0; b < bars; b++) {
    const chord = chords[b % chords.length];
    const barStart = b * bar;

    // --- pad: additive soft saw with slow attack/release ---
    for (const [k, f0] of chord.notes.entries()) {
      const attack = 0.45;
      const release = 0.5;
      const len = bar + release;
      const start = barStart;
      const detunes = [0.9972, 1.0031];
      for (const det of detunes) {
        const f = f0 * det * (k === 1 ? 1 : 1);
        const i0 = Math.floor(start * SR);
        const i1 = Math.min(n, Math.floor((start + len) * SR));
        const ph = (k * 1.7 + (det > 1 ? 0.4 : 0)) % TAU;
        for (let i = i0; i < i1; i++) {
          const t = (i - i0) / SR;
          const env = Math.min(1, t / attack) * (t > bar ? Math.max(0, 1 - (t - bar) / release) : 1);
          // mellow spectrum: fundamental + weak 2nd/3rd partials + slow tremolo
          const w = TAU * f * (i / SR) + ph;
          const v = Math.sin(w) + 0.32 * Math.sin(2 * w) + 0.14 * Math.sin(3 * w) + 0.05 * Math.sin(4 * w);
          const trem = 0.86 + 0.14 * Math.sin(TAU * 0.17 * (i / SR) + k);
          add(i, v * env * trem * 0.055, (k - 1.5) * 0.25);
        }
      }
    }

    // --- bass on beat 1 and the "and" of 2 ---
    for (const [off, dur, amp] of [
      [0, 1.4 * beat, 0.22],
      [1.5 * beat, 1.0 * beat, 0.14],
      [2.5 * beat, 1.2 * beat, 0.16],
    ]) {
      const freq = chord.root;
      const i0 = Math.floor((barStart + off) * SR);
      const i1 = Math.min(n, Math.floor((barStart + off + dur) * SR));
      for (let i = i0; i < i1; i++) {
        const t = (i - i0) / SR;
        const env = Math.min(1, t / 0.03) * Math.exp(-t / 0.55);
        const w = TAU * freq * t;
        add(i, (Math.sin(w) + 0.25 * Math.sin(2 * w)) * env * amp);
      }
    }

    // --- plucked arpeggio, eighth notes ---
    for (let e = 0; e < 8; e++) {
      const f = chord.arp[e];
      const t0 = barStart + e * eighth;
      const i0 = Math.floor(t0 * SR);
      const i1 = Math.min(n, i0 + Math.floor(0.9 * SR));
      const vel = e % 2 === 0 ? 0.085 : 0.06;
      for (let i = i0; i < i1; i++) {
        const t = (i - i0) / SR;
        const env = Math.min(1, t / 0.006) * Math.exp(-t / 0.16);
        const w = TAU * f * t;
        add(i, (Math.sin(w) + 0.35 * Math.sin(2 * w) + 0.1 * Math.sin(3 * w)) * env * vel, e % 2 === 0 ? -0.35 : 0.35);
      }
      // dotted-eighth echo
      const echo = Math.floor(t0 + eighth * 1.5);
      const j0 = echo * SR;
      for (let i = 0; i < Math.min(Math.floor(0.6 * SR), n - j0); i++) {
        const t = i / SR;
        const env = Math.min(1, t / 0.006) * Math.exp(-t / 0.14);
        add(j0 + i, Math.sin(TAU * f * t) * env * vel * 0.32, e % 2 === 0 ? 0.45 : -0.45);
      }
    }

    // --- soft kick on 1 and 3, quiet shaker on the off-beats ---
    for (const kBeat of [0, 2]) {
      const i0 = Math.floor((barStart + kBeat * beat) * SR);
      const i1 = Math.min(n, i0 + Math.floor(0.3 * SR));
      for (let i = i0; i < i1; i++) {
        const t = (i - i0) / SR;
        const f = 46 + 55 * Math.exp(-t / 0.035);
        // phase integral of the sweeping frequency
        const ph = TAU * (46 * t + 55 * 0.035 * (1 - Math.exp(-t / 0.035)));
        const env = Math.min(1, t / 0.004) * Math.exp(-t / 0.09);
        add(i, Math.sin(ph) * env * 0.2);
        void f;
      }
    }
    for (let e = 0; e < 8; e++) {
      if (e % 2 === 0) continue;
      const i0 = Math.floor((barStart + e * eighth) * SR);
      const len = Math.floor(0.06 * SR);
      let hp = 0;
      let prev = 0;
      for (let i = 0; i < len && i0 + i < n; i++) {
        const t = i / SR;
        const x = rand();
        hp = 0.72 * (hp + x - prev);
        prev = x;
        const env = Math.exp(-t / 0.016);
        add(i0 + i, hp * env * 0.034, 0.25);
      }
    }
  }

  // gentle one-pole low-pass on the pad/arp mix so nothing sounds harsh
  const out = new Float32Array(n);
  let lpL = 0;
  let lpR = 0;
  const a = 0.55;
  for (let i = 0; i < n; i++) {
    lpL += a * (L[i] - lpL);
    lpR += a * (R[i] - lpR);
    // fold to mono so the file is small and plays the same on any phone
    out[i] = (lpL + lpR) * 0.5;
  }

  // fades
  const fadeIn = 0.6;
  const fadeOut = 3.2;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let g = 1;
    if (t < fadeIn) g = t / fadeIn;
    const left = seconds - t;
    if (left < fadeOut) g *= clamp(left / fadeOut, 0, 1);
    out[i] *= g;
  }
  return normalize(out, 0.42);
}

// ---------- sound effects ----------
function makeWhoosh(seconds = 0.7) {
  const n = Math.floor(seconds * SR);
  const out = new Float32Array(n);
  // state-variable band-pass swept up then down
  let low = 0;
  let band = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const p = t / seconds;
    const env = Math.pow(Math.sin(Math.PI * p), 1.7);
    const fc = 320 + 2900 * Math.pow(Math.sin(Math.PI * p), 1.4);
    const f = 2 * Math.sin((Math.PI * fc) / SR);
    const q = 0.55;
    const x = rand();
    low += f * band;
    const high = x - low - q * band;
    band += f * high;
    const sub = Math.sin(TAU * (72 - 26 * p) * t) * 0.22;
    out[i] = (band * 0.5 + sub) * env;
  }
  return normalize(out, 0.8);
}

function makeClick(seconds = 0.055) {
  const n = Math.floor(seconds * SR);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = Math.exp(-t / 0.009);
    out[i] = (Math.sin(TAU * 2350 * t) * 0.7 + Math.sin(TAU * 4700 * t) * 0.2 + rand() * 0.12) * env;
  }
  return normalize(out, 0.75);
}

function makePop(seconds = 0.16) {
  const n = Math.floor(seconds * SR);
  const out = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const f = 240 + 640 * Math.exp(-t / 0.028);
    ph += (TAU * f) / SR;
    const env = Math.min(1, t / 0.002) * Math.exp(-t / 0.042);
    out[i] = (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * env;
  }
  return normalize(out, 0.8);
}

function makeBoing(seconds = 0.5) {
  // Springy cartoon boing: pitch drops fast, then wobbles.
  const n = Math.floor(seconds * SR);
  const out = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const wob = Math.sin(TAU * 13 * t) * 0.5 + 0.5;
    const f = 420 * Math.exp(-t / 0.16) + 120 + 46 * Math.sin(TAU * 17 * t) * Math.exp(-t / 0.3);
    ph += (TAU * f) / SR;
    const env = Math.min(1, t / 0.004) * Math.exp(-t / 0.22);
    out[i] = (Math.sin(ph) + 0.28 * Math.sin(2 * ph) + 0.1 * Math.sin(3 * ph)) * env * (0.7 + 0.3 * wob);
  }
  return normalize(out, 0.78);
}

function makeBoom(seconds = 0.72) {
  // Low impact: falling sub thump plus a short noise crack.
  const n = Math.floor(seconds * SR);
  const out = new Float32Array(n);
  let ph = 0;
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const f = 132 * Math.exp(-t / 0.085) + 34;
    ph += (TAU * f) / SR;
    const env = Math.min(1, t / 0.004) * Math.exp(-t / 0.24);
    const crackEnv = Math.min(1, t / 0.002) * Math.exp(-t / 0.035);
    const x = rand();
    lp += 0.28 * (x - lp);
    out[i] = (Math.sin(ph) * 0.95 + Math.sin(2 * ph) * 0.18) * env + lp * 0.5 * crackEnv;
  }
  return normalize(out, 0.82);
}

function makeKnock(seconds = 1.15) {
  // Three hollow knocks from under the floor: muffled low thumps + short wood knock.
  const n = Math.floor(seconds * SR);
  const out = new Float32Array(n);
  for (const [t0, amp, pitch] of [
    [0.02, 0.8, 1.0],
    [0.36, 0.95, 1.05],
    [0.7, 0.7, 0.96],
  ]) {
    const i0 = Math.floor(t0 * SR);
    let lp = 0;
    for (let i = 0; i < n - i0; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.003) * Math.exp(-t / 0.055);
      const sub = Math.sin(TAU * (72 * pitch - 22 * t) * t) * Math.exp(-t / 0.09);
      const knock = Math.sin(TAU * 186 * pitch * t) + 0.5 * Math.sin(TAU * 372 * pitch * t);
      const x = rand();
      lp += 0.16 * (x - lp);
      out[i0 + i] += (sub * 0.9 + knock * 0.42 + lp * 0.5) * env * amp;
    }
  }
  return normalize(out, 0.82);
}

function makeBell(seconds = 2.6) {
  // Deep tower bell: inharmonic partials, slow decay, tiny strike noise.
  const n = Math.floor(seconds * SR);
  const out = new Float32Array(n);
  const partials = [
    [146.8, 0.5, 1.4],
    [293.7, 0.34, 1.0],
    [370.0, 0.2, 0.8],
    [440.0, 0.22, 0.75],
    [587.3, 0.18, 0.55],
    [880.0, 0.1, 0.34],
    [1174.7, 0.06, 0.22],
  ];
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let v = 0;
    for (const [f, amp, tau] of partials) {
      const beat = 1 + 0.0025 * Math.sin(TAU * 2.2 * t + f);
      v += Math.sin(TAU * f * beat * t) * amp * Math.exp(-t / tau);
    }
    const x = rand();
    lp += 0.3 * (x - lp);
    v += lp * Math.exp(-t / 0.02) * 0.5;
    out[i] = v * Math.min(1, t / 0.004);
  }
  return normalize(out, 0.78);
}

function makeDing(seconds = 1.4) {
  const n = Math.floor(seconds * SR);
  const out = new Float32Array(n);
  const partials = [
    [1046.5, 0.5, 0.42],
    [1568.0, 0.3, 0.32],
    [2093.0, 0.2, 0.24],
    [3136.0, 0.1, 0.16],
    [523.25, 0.18, 0.5],
  ];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let v = 0;
    for (const [f, amp, tau] of partials) {
      v += Math.sin(TAU * f * t) * amp * Math.exp(-t / tau);
    }
    out[i] = v * Math.min(1, t / 0.003);
  }
  return normalize(out, 0.75);
}

// ---------- run ----------
const musicDir = path.join(PUBLIC_DIR, 'music');
const sfxDir = path.join(PUBLIC_DIR, 'sfx');
writeWav(path.join(musicDir, 'techin60-bed.wav'), makeBed(BED_SECONDS));
writeWav(path.join(sfxDir, 'whoosh.wav'), makeWhoosh());
writeWav(path.join(sfxDir, 'click.wav'), makeClick());
writeWav(path.join(sfxDir, 'pop.wav'), makePop());
writeWav(path.join(sfxDir, 'ding.wav'), makeDing());
writeWav(path.join(sfxDir, 'boing.wav'), makeBoing());
writeWav(path.join(sfxDir, 'boom.wav'), makeBoom());
writeWav(path.join(sfxDir, 'knock.wav'), makeKnock());
writeWav(path.join(sfxDir, 'bell.wav'), makeBell());
console.log('done. SFX only (no music bed). Levels in src/engine/theme.ts; run node scripts/mixcheck.mjs to verify voice stays on top.');
