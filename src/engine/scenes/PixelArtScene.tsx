import React, {useEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {KineticHeadline} from '../components/KineticHeadline';
import {Shade} from '../components/Overlays';
import type {Palette} from '../theme';
import type {PixelArtScene as PixelArtSceneType} from '../types';

/**
 * (f) 8-bit pixel-art scene, drawn entirely in code on a 36 x 64 grid of
 * 30 px cells (1080 x 1920). Every element animates from the frame time.
 */
const CELL = 30;
type Ctx = CanvasRenderingContext2D;

const px = (c: Ctx, x: number, y: number, w: number, h: number, color: string, a = 1) => {
  if (a <= 0) return;
  c.globalAlpha = Math.min(1, a);
  c.fillStyle = color;
  c.fillRect(Math.round(x * CELL), Math.round(y * CELL), Math.ceil(w * CELL), Math.ceil(h * CELL));
  c.globalAlpha = 1;
};
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const stars = (c: Ctx, t: number, n = 64) => {
  for (let i = 0; i < n; i++) {
    const a = 0.2 + 0.8 * Math.abs(Math.sin(t * 1.5 + i * 1.7));
    px(c, hash(i) * 35.5, hash(i + 99) * 32, 1, 1, '#AFC6F2', a * 0.9);
  }
};
const bolt = (c: Ctx, x: number, y: number, color: string, on = true) => {
  if (!on) return;
  px(c, x + 1, y, 1, 2, color);
  px(c, x, y + 2, 2, 1, color);
  px(c, x + 1, y + 3, 1, 2, color);
};

const drawReactor = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#070B18');
  stars(c, t);
  px(c, 0, 52, 36, 12, '#0B1512');
  px(c, 0, 52, 36, 1, '#1E3E2D');
  // cooling towers + steam
  for (const x0 of [4, 13]) {
    for (let r = 26; r <= 52; r++) {
      const k = (r - 26) / 26;
      const ww = 9 * (0.55 + 0.45 * k);
      px(c, x0 + (9 - ww) / 2, r, ww, 1, '#1A2742');
    }
    px(c, x0 + 2, 26, 5, 1, '#2E4470');
    for (let k = 0; k < 5; k++) {
      const age = (t * 0.32 + k / 5) % 1;
      const sz = 1 + age * 2.6;
      px(c, x0 + 3 + Math.sin(k * 2.1 + t * 1.3) * 1.6 + age * 2, 25 - age * 11, sz, sz, '#C6D8F5', (1 - age) * 0.5);
    }
  }
  // reactor dome
  px(c, 24, 40, 9, 12, '#22304F');
  px(c, 25, 39, 7, 1, '#22304F');
  px(c, 26, 38, 5, 1, '#2E4470');
  const pulse = 0.5 + 0.5 * Math.sin(t * 4);
  px(c, 27, 44, 3, 4, pulse > 0.35 ? accent : '#1B6E8C', 0.65 + 0.35 * pulse);
  px(c, 28, 45, 1, 2, '#EAFBFF');
  // poles + wire + pulses
  for (const x of [31, 34]) {
    px(c, x, 30, 1, 22, '#2B3A55');
    px(c, x - 1, 30, 3, 1, '#2B3A55');
  }
  for (let x = 31; x < 36; x += 0.5) {
    px(c, x, 31 + Math.round(Math.sin(((x - 31) / 5) * Math.PI) * 1.2), 0.5, 0.5, '#3A4E72');
  }
  for (let k = 0; k < 3; k++) {
    const pos = (t * 0.75 + k / 3) % 1;
    px(c, 31 + pos * 5, 31 + Math.round(Math.sin(pos * Math.PI) * 1.2), 1, 1, '#FFD34D');
  }
  // earbud case
  px(c, 3, 55, 7, 6, '#E8ECF5');
  px(c, 4, 54, 5, 1, '#E8ECF5');
  px(c, 3, 55, 7, 1, '#FFFFFF');
  px(c, 4, 57, 5, 2, '#0B1020');
  px(c, 6, 58, 1, 1, Math.floor(t * 3) % 2 ? '#2BE06B' : '#0E5A2E');
  bolt(c, 11, 47, '#FFD34D', Math.floor(t * 5) % 2 === 0);
  bolt(c, 30, 54, '#38E1FF', Math.floor(t * 4 + 1) % 2 === 0);
};

const drawEarbuds = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#070B18');
  for (let i = 0; i < 26; i++) {
    px(c, hash(i + 5) * 35.5, hash(i + 33) * 60, 1, 1, '#13203C', 1);
  }
  // case
  px(c, 8, 18, 21, 27, '#E9EDF6');
  px(c, 8, 18, 1, 1, '#070B18');
  px(c, 28, 18, 1, 1, '#070B18');
  px(c, 8, 44, 1, 1, '#070B18');
  px(c, 28, 44, 1, 1, '#070B18');
  px(c, 8, 26, 21, 1, '#AAB4C8');
  px(c, 17, 25, 3, 1, '#8892A8');
  // battery
  px(c, 11, 30, 15, 7, '#0B1020');
  px(c, 12, 31, 13, 5, '#101828');
  px(c, 26, 32, 1, 3, '#0B1020');
  const fill = Math.min(1, t / 3.2);
  for (let i = 0; i < 10; i++) {
    const on = fill * 10 > i + 0.4;
    px(c, 12 + i * 1.3, 32, 1, 3, on ? (i > 7 ? accent : '#2BE06B') : '#1B2540');
  }
  // earbuds
  px(c, 6, 50, 2, 8, '#E9EDF6');
  px(c, 5, 47, 4, 4, '#E9EDF6');
  px(c, 6, 48, 1, 1, '#0B1020');
  px(c, 28, 50, 2, 8, '#E9EDF6');
  px(c, 27, 47, 4, 4, '#E9EDF6');
  px(c, 29, 48, 1, 1, '#0B1020');
  // sparks
  for (let k = 0; k < 10; k++) {
    const a = 0.4 + 0.6 * Math.sin(t * 5 + k * 2.3);
    px(c, 3 + hash(k) * 30, 10 + hash(k + 17) * 48, 1, 1, '#9FE8FF', a);
  }
  bolt(c, 30, 8, '#FFD34D', Math.floor(t * 6) % 2 === 0);
  bolt(c, 2, 30, '#FFD34D', Math.floor(t * 6 + 2) % 2 === 0);
};

const drawExplosion = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#0A0A14');
  stars(c, t, 30);
  px(c, 0, 52, 36, 12, '#141420');
  px(c, 0, 52, 36, 1, '#2A2A3E');
  // house
  px(c, 8, 38, 12, 14, '#1B2440');
  for (let i = 0; i < 7; i++) px(c, 7 + i, 37 - i, 14 - 2 * i, 1, '#2A3558');
  px(c, 13, 46, 3, 6, '#0E1428');
  px(c, 10, 41, 2, 3, '#FFD34D');
  px(c, 17, 41, 2, 3, '#FFD34D');
  px(c, 20, 44, 6, 8, '#1B2440');
  px(c, 20, 43, 6, 1, '#2A3558');
  // explosion loop (2.4 s)
  const q = (t % 2.4) / 2.4;
  const cx = 14;
  const cy = 38;
  if (q < 0.22) px(c, cx - 3, cy - 3, 6, 6, '#FFF3B0', 1 - q / 0.22);
  const pal = ['#FFF3B0', '#FFC53D', '#FF8A1F', '#FF3B4E', '#7A1E2E'];
  for (let k = 0; k < 46; k++) {
    const ang = hash(k) * 6.283;
    const spd = 0.45 + hash(k + 7);
    const r = q * spd * 17;
    const x = cx + Math.cos(ang) * r;
    const y = cy + Math.sin(ang) * r * 0.8 - q * 5;
    px(c, x, y, Math.max(1, Math.round((1 - q) * 3)), Math.max(1, Math.round((1 - q) * 3)), pal[Math.floor(hash(k + 3) * pal.length)], 1 - q);
  }
  for (let k = 0; k < 10; k++) {
    const age = (t * 0.3 + k / 10) % 1;
    px(c, 11 + hash(k + 50) * 8 + age * 4, 33 - age * 15, 2 + age * 3, 2 + age * 3, '#3A3A4A', (1 - age) * 0.5);
  }
  // siren lights
  px(c, 3, 30, 2, 2, accent, 0.4 + 0.6 * Math.abs(Math.sin(t * 6)));
  px(c, 31, 30, 2, 2, '#FF3B4E', Math.round(t * 6) % 2 ? 0.9 : 0.2);
};

const drawTouchGrid = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#05070C');
  px(c, 3, 10, 30, 44, '#0B1220');
  px(c, 3, 10, 30, 1, '#22304F');
  px(c, 3, 53, 30, 1, '#22304F');
  px(c, 3, 10, 1, 44, '#22304F');
  px(c, 32, 10, 1, 44, '#22304F');
  const press = Math.min(1, Math.max(0, (t - 0.45) / 0.6));
  const tx = 17;
  const ty = 30;
  const cols = 12;
  const rows = 16;
  const ripple = ((t - 0.9) * 1.1) % 1.6;
  for (let cc = 0; cc < cols; cc++) {
    for (let rr = 0; rr < rows; rr++) {
      const gx = 5 + cc * 2.2;
      const gy = 13 + rr * 2.4;
      px(c, gx, gy, 1.7, 1.9, '#14213A');
      if (press > 0) {
        const d = Math.hypot(gx - tx, gy - ty);
        if (d < 6.5) {
          const glow = Math.max(0, 1 - d / 6.5) * press * (0.55 + 0.45 * Math.sin(t * 6 - d * 0.9));
          px(c, gx, gy, 1.7, 1.9, accent, Math.min(0.95, glow));
        }
        if (t > 0.9 && Math.abs(d - ripple * 8) < 0.9) {
          px(c, gx, gy, 1.7, 1.9, '#9FF3FF', 0.7);
        }
      }
    }
  }
  // signal pulses to the chip at the right edge
  for (let k = 0; k < 3; k++) {
    const pos = (t * 1.4 + k / 3) % 1;
    px(c, tx + pos * (31 - tx), ty, 1, 1, '#FFD34D', press);
  }
  px(c, 31, ty - 2, 1, 5, '#FFD34D', press * 0.9);
  // finger
  const tipY = ty - 13 + press * 13;
  for (let r = tipY - 15; r <= tipY; r++) {
    px(c, 16, r, 5, 1, '#F2C29B');
  }
  px(c, 15, tipY - 15, 1, 16, '#C98F6B');
  px(c, 21, tipY - 15, 1, 16, '#C98F6B');
  px(c, 17, tipY, 3, 1, '#FFE0CC');
  px(c, 16, tipY - 5, 5, 1, '#D9A47F');
  // tiny "capacitance" label dots near fingertip
  if (press > 0.5) {
    for (let k = 0; k < 4; k++) {
      const a = 0.4 + 0.6 * Math.abs(Math.sin(t * 5 + k));
      px(c, 15 + k * 2, tipY - 3 - (k % 2), 1, 1, '#FFD34D', a);
    }
  }
};

const drawWifi = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#070B18');
  stars(c, t, 40);
  px(c, 0, 54, 36, 10, '#0D1426');
  px(c, 0, 54, 36, 1, '#22304F');
  // router
  px(c, 3, 42, 12, 7, '#1E2A48');
  px(c, 3, 42, 12, 1, '#33436C');
  px(c, 4, 32, 1, 10, '#2B3A55');
  px(c, 13, 32, 1, 10, '#2B3A55');
  px(c, 5, 45, 1, 1, Math.floor(t * 3) % 2 ? '#2BE06B' : '#0E5A2E');
  px(c, 7, 45, 1, 1, Math.floor(t * 4 + 1) % 2 ? accent : '#173A4A');
  px(c, 9, 45, 1, 1, '#FFD34D', 0.4 + 0.6 * Math.abs(Math.sin(t * 5)));
  // phone
  px(c, 25, 34, 7, 17, '#0B1020');
  px(c, 26, 35, 5, 14, '#0F2036');
  px(c, 26, 35, 5, 1, '#22304F');
  px(c, 27, 38, 3, 1, accent, 0.7 + 0.3 * Math.sin(t * 4));
  px(c, 27, 41, 2, 1, '#3A5A7A');
  // radio wave arcs from router to phone
  for (let k = 0; k < 6; k++) {
    const age = (t * 0.45 + k / 6) % 1;
    const r = 2 + age * 11;
    for (let a = -0.62; a <= 0.62; a += 0.08) {
      px(c, 15.5 + Math.cos(a) * r, 37 + Math.sin(a) * r * 1.7, 0.8, 0.8, accent, (1 - age) * 0.9);
    }
  }
  // data bits riding the wave
  for (let k = 0; k < 5; k++) {
    const pos = (t * 0.55 + k / 5) % 1;
    px(c, 16 + pos * 9, 36 + (k % 2 ? -1.6 : 1.6), 1, 1, '#FFD34D', 0.9);
  }
};

const drawPhoneBattery = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#0B1020');
  stars(c, t, 30);
  px(c, 0, 56, 36, 8, '#141E36');
  px(c, 0, 56, 36, 1, '#33436C');
  const level = Math.max(0, 1 - t / 2.0);
  // phone
  px(c, 8, 20, 14, 30, '#050810');
  px(c, 9, 21, 12, 28, level > 0 ? '#15203A' : '#0E1628');
  px(c, 9, 21, 12, 1, '#2A3A5E');
  // battery icon
  px(c, 11, 29, 9, 6, '#6E86B5');
  px(c, 20, 30.5, 1.4, 3, '#6E86B5');
  px(c, 11.7, 29.7, 7.6, 4.6, '#0B1020');
  for (let i = 0; i < 6; i++) {
    if (level * 6 > i + 0.15) {
      const col = i < 2 ? '#FF3B4E' : i < 4 ? '#FFC53D' : '#2BE06B';
      px(c, 12.2 + i * 1.08, 31.2, 0.86, 2.6, col);
    }
  }
  if (level <= 0) {
    // dead screen: red low-battery box with a slow pulse
    const pulse = 0.55 + 0.45 * Math.abs(Math.sin(t * 3.5));
    px(c, 10, 38, 10, 7, '#FF3B4E', pulse * 0.9);
    px(c, 11, 39, 8, 5, '#2A0A10');
    px(c, 12.5, 41, 1, 1, '#FF3B4E', pulse);
    px(c, 15, 41, 1, 1, '#FF3B4E', pulse);
    px(c, 17.5, 41, 1, 1, '#FF3B4E', pulse);
  }
  // wall socket + plug + cable (pulled away at t = 2.6)
  px(c, 30, 28, 4, 8, '#33436C');
  px(c, 31, 30, 2, 2, '#0B1020');
  px(c, 31, 34, 2, 2, '#0B1020');
  const pulled = t > 2.6;
  if (!pulled) {
    for (let i = 0; i <= 30; i++) {
      const p = i / 30;
      const x = 22 + p * 8;
      const y = 46 - p * 15 + Math.sin(p * Math.PI) * 3;
      px(c, x, y, 0.7, 0.7, '#DDE3EE');
    }
    px(c, 29, 30.6, 2, 2.8, '#E9EDF6');
  } else {
    const drop = Math.min(1, (t - 2.6) / 0.8);
    px(c, 29 + drop * 3, 30.6 + drop * 8, 2, 2.8, '#E9EDF6', 1 - drop * 0.5);
  }
  // no-portability stamp: wall bracket
  px(c, 4, 48, 7, 1, '#4A5E8A');
  px(c, 4, 48, 1, 6, '#4A5E8A');
  px(c, 10, 48, 1, 6, '#4A5E8A');
  px(c, 4, 54, 7, 1, '#4A5E8A');
};

const drawTypewriter = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#0E0E16');
  px(c, 0, 50, 36, 14, '#2A1E18');
  px(c, 0, 50, 36, 1, '#3E2E24');
  // paper stack
  px(c, 2, 40, 6, 10, '#DCD6C4');
  px(c, 1.4, 39, 6, 10, '#EFEADB');
  px(c, 2, 42, 4, 0.4, '#8A8474');
  px(c, 2, 44, 3, 0.4, '#8A8474');
  px(c, 2, 46, 4, 0.4, '#8A8474');
  // typewriter body
  px(c, 9, 36, 17, 15, '#2E4A5E');
  px(c, 9, 36, 17, 1, '#4A6E86');
  px(c, 7, 34, 21, 2, '#33436C');
  // keys
  for (let r = 0; r < 3; r++) {
    for (let k = 0; k < 5; k++) {
      const down = Math.floor(t * 7 + r * 2 + k) % 5 === 0;
      px(c, 11 + k * 2.6, 40 + r * 3, 1.4, 1.4, down ? accent : '#E9EDF6');
    }
  }
  // paper sheet with typing lines
  px(c, 11, 17, 13, 16, '#F2EFE4');
  px(c, 11, 17, 13, 1, '#FFFFFF');
  const lines = Math.min(7, Math.floor(t * 2.2));
  for (let i = 0; i < 7; i++) {
    if (i < lines) px(c, 12.6, 20 + i * 1.7, 8 + hash(i) * 2, 0.5, '#3A3A4A');
  }
  if (lines < 7 && Math.floor(t * 4) % 2 === 0) px(c, 12.6 + 8, 20 + lines * 1.7, 1, 0.6, accent);
  // abacus
  px(c, 28, 38, 6, 12, '#5A3A2A');
  px(c, 29, 39.5, 4, 9, '#2A1E18');
  for (let r = 0; r < 4; r++) {
    px(c, 29, 40.4 + r * 2.1, 4, 0.4, '#8A6A50');
    const shift = Math.sin(t * 2.2 + r * 1.3) * 1.2;
    px(c, 29.4 + 1.3 + shift, 39.7 + r * 2.1, 0.9, 1.1, accent);
    px(c, 29.4 + shift * 0.4, 39.7 + r * 2.1, 0.9, 1.1, '#E9EDF6');
  }
};

const txt = (c: Ctx, text: string, x: number, y: number, size: number, color: string, a = 1, family = "'JetBrains Mono', monospace") => {
  if (a <= 0) return;
  c.globalAlpha = Math.min(1, a);
  c.fillStyle = color;
  c.font = `700 ${Math.round(size * CELL)}px ${family}`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(text, x * CELL, y * CELL);
  c.globalAlpha = 1;
};

const drawPrintingPress = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#0E1118');
  px(c, 0, 54, 36, 10, '#1A2030');
  px(c, 0, 54, 36, 1, '#2B3650');
  // giant newsprint roll at the top
  px(c, 4, 4, 10, 10, '#D9D2BE');
  px(c, 4, 4, 10, 1, '#F5F0E2');
  px(c, 4, 13, 10, 1, '#B5AE9A');
  px(c, 3, 6, 1, 6, '#3E4A66');
  px(c, 14, 6, 1, 6, '#3E4A66');
  for (let k = 0; k < 3; k++) px(c, 5, 5 + ((t * 3 + k * 2.6) % 7), 8, 0.5, '#A8A08C', 0.7);
  // paper web running into the press
  for (let y = 13; y < 23; y += 1) px(c, 8 + Math.sin(y * 0.6 + t * 5) * 0.6, y, 3.4, 1, '#EFEAD8');
  // press body
  px(c, 2, 22, 28, 26, '#18223A');
  px(c, 2, 22, 28, 1, '#3A4A6E');
  px(c, 2, 47, 28, 1, '#0B1120');
  // spinning steel rollers
  for (let i = 0; i < 4; i++) {
    const cx = 4 + i * 7;
    px(c, cx, 25, 5, 5, '#4A5E8A');
    px(c, cx + 1, 26, 3, 3, '#9FB2D6');
    px(c, cx + 2 + Math.round(Math.sin(t * 7 + i)) , 27.5, 1, 1, '#0E1628');
  }
  // paper web + moving print marks through the press
  px(c, 2, 33, 28, 4, '#EFEAD8');
  for (let k = 0; k < 7; k++) px(c, 2 + ((t * 9 + k * 4) % 27), 34, 2, 2, '#B9B39F', 0.85);
  // ink roller
  px(c, 4, 40, 24, 2, '#2A3550');
  for (let k = 0; k < 6; k++) px(c, 5 + ((t * 5 + k * 4) % 22), 40.5, 1.6, 1, accent, 0.9);
  // printed email sheet coming out bottom-right (with a pixel @)
  const bob = Math.sin(t * 2.4) * 0.4;
  px(c, 21, 44 + bob, 13, 12, '#F4F0E2');
  px(c, 21, 44 + bob, 13, 0.6, '#FFFFFF');
  const at = ['  ####  ', ' #    # ', '#  ##  #', '# #  # #', '# #  ## #', '#  ##   #', ' #    # ', '  ####  '];
  at.forEach((row, r) => row.split('').forEach((ch, col) => { if (ch === '#') px(c, 24 + col * 0.9, 46 + bob + r * 0.9, 0.9, 0.9, '#1E2A44'); }));
  // flying copies out of the press
  for (let k = 0; k < 2; k++) {
    const age = (t * 0.55 + k * 0.5) % 1;
    const fx = 4 - age * 5 + Math.sin(age * 6 + k) * 1.5;
    const fy = 20 - age * 12;
    px(c, fx, fy, 4, 5, '#EFEAD8', 1 - age * 0.7);
    px(c, fx + 0.8, fy + 1, 2.4, 0.5, '#8A8474', 1 - age * 0.7);
    px(c, fx + 0.8, fy + 2.4, 2, 0.5, '#8A8474', 1 - age * 0.7);
  }
  // paper stack on the floor
  px(c, 2, 50, 10, 5, '#D9D2BE');
  px(c, 2, 50, 10, 0.6, '#F5F0E2');
  px(c, 2, 52, 10, 0.4, '#A8A08C');
  px(c, 2, 54, 10, 0.4, '#A8A08C');
  // ink drops
  for (let k = 0; k < 4; k++) {
    const age = (t * 0.9 + k * 0.25) % 1;
    px(c, 8 + k * 4, 24 + age * 26, 0.8, 1, k % 2 ? accent : '#050810', 0.9 - age * 0.5);
  }
};

const drawSatellite = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#060A18');
  stars(c, t, 80);
  // Earth arc
  for (let y = 42; y < 64; y++) {
    for (let x = 0; x < 36; x++) {
      const d = Math.hypot(x - 18, y - 82);
      if (d < 34) {
        const land = hash(x * 3.1 + y * 7.7) > 0.6;
        const edge = d > 32.2;
        px(c, x, y, 1, 1, edge ? '#4FC3F7' : land ? '#1E8A5A' : '#12508A');
      }
    }
  }
  // tiny house on the ground
  px(c, 25, 48, 6, 4, '#E9EDF6');
  px(c, 24, 47, 8, 1, '#C0392B');
  px(c, 25, 46, 6, 1, '#C0392B');
  px(c, 27, 49, 2, 2, '#FFD34D');
  // satellite body + solar panels
  px(c, 15, 19, 6, 6, '#D9DEE8');
  px(c, 16, 20, 4, 4, '#8A96AE');
  for (const dx of [-11, 0]) {
    const X = dx < 0 ? 4 : 22;
    px(c, X, 19, 10, 5, '#2A5DB0');
    for (let k = 1; k < 4; k++) px(c, X + k * 2.5, 19, 0.3, 5, '#6FA8FF', 0.8);
    px(c, X, 21.4, 10, 0.3, '#6FA8FF', 0.8);
    px(c, dx < 0 ? 14 : 21, 21, 1, 1, '#8A96AE');
  }
  // dish + blinking beacon + thruster
  px(c, 17, 16, 2, 3, '#E9EDF6');
  px(c, 16, 15, 4, 1, '#E9EDF6');
  px(c, 17.5, 13.5, 1, 1, accent, 0.4 + 0.6 * Math.abs(Math.sin(t * 5)));
  const flick = Math.floor(t * 18) % 2;
  px(c, 17, 25, 1.4, 1 + flick * 0.8, '#FFB347', 0.9);
  px(c, 18.6, 25, 1.4, 1 + (1 - flick) * 0.8, '#FF8A1F', 0.9);
  // Wi-Fi beam arcs from satellite to the house
  for (let k = 0; k < 6; k++) {
    const age = (t * 0.45 + k / 6) % 1;
    const r = 2 + age * 15;
    for (let a = -0.55; a <= 0.55; a += 0.07) {
      const ang = 1.02 + a;
      px(c, 19.5 + Math.cos(ang) * r, 24 + Math.sin(ang) * r, 0.9, 0.9, k % 2 ? '#9FE8FF' : accent, (1 - age) * 0.95);
    }
  }
  // orbit dots
  for (let k = 0; k < 10; k++) {
    const ang = t * 0.25 + (k / 10) * 6.283;
    px(c, 18 + Math.cos(ang) * 16, 40 + Math.sin(ang) * 7, 0.6, 0.6, '#5A7AB8', 0.6);
  }
};

const drawWindFarm = (c: Ctx, t: number, accent: string) => {
  const sky = ['#0E1A3C', '#142452', '#1E3A6A', '#28507E', '#3A5A8A', '#7A4E86', '#C46A58', '#E89A4E', '#F2B35A'];
  for (let y = 0; y < 50; y++) px(c, 0, y, 36, 1, sky[Math.min(sky.length - 1, Math.floor((y / 50) * sky.length))]);
  stars(c, t, 26);
  // setting sun
  const sunY = 43;
  for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
    if (Math.hypot(dx, dy) < 4.2) px(c, 26 + dx, sunY + dy, 1, 1, Math.hypot(dx, dy) < 2.6 ? '#FFE9A8' : '#FFC56B');
  }
  // drifting clouds
  for (let k = 0; k < 4; k++) {
    const cx = ((k * 11 + t * 1.4) % 42) - 4;
    px(c, cx, 8 + (k % 3) * 5, 8, 0.9, '#E8A9A0', 0.4);
    px(c, cx + 2, 7 + (k % 3) * 5, 4, 0.9, '#E8A9A0', 0.4);
  }
  // green hills
  for (let x = 0; x < 36; x++) {
    const h = 50 + Math.round(Math.sin(x * 0.22) * 1.6 + Math.sin(x * 0.5 + 1) * 0.8);
    px(c, x, h, 1, 64 - h, '#174A36');
    px(c, x, h, 1, 0.4, '#2A7A52');
  }
  // three wind turbines
  const turbines = [
    {x: 8, hub: 28, len: 10, speed: 1.5},
    {x: 17, hub: 24, len: 11, speed: 1.25},
    {x: 29, hub: 30, len: 9, speed: 1.7},
  ];
  for (const tb of turbines) {
    px(c, tb.x, tb.hub, 1, 51 - tb.hub, '#E9EDF6');
    px(c, tb.x + 1, tb.hub, 0.5, 51 - tb.hub, '#AEB9CF');
    px(c, tb.x - 1, 50, 3, 1, '#AEB9CF');
    for (let k = 0; k < 3; k++) {
      const ang = t * tb.speed + k * 2.094 + tb.x;
      for (let r = 1; r <= tb.len; r += 0.55) {
        px(c, tb.x + 0.5 + Math.cos(ang) * r, tb.hub + 0.5 + Math.sin(ang) * r, 1, 1, r > tb.len - 1.4 ? accent : '#F4F6FB');
      }
    }
    px(c, tb.x - 0.5, tb.hub - 0.5, 2, 2, '#3A4A6E');
  }
  // smartwatch in the foreground, charging
  px(c, 3, 45, 3, 3, '#1E2A48');
  px(c, 3, 57, 3, 3, '#1E2A48');
  px(c, 1.5, 48, 8, 9, '#0B1020');
  px(c, 2.5, 49, 6, 7, '#081826');
  px(c, 2.5, 49, 6, 0.5, '#2A4A7A');
  px(c, 2.5, 50.2, 6, 2.8, '#6FA8FF');
  px(c, 3.1, 50.8, 4.8, 1.6, '#050A14');
  const fill = Math.min(1, (t % 5) / 4.2);
  px(c, 3.1, 50.8, Math.max(0.3, 4.8 * fill), 1.6, fill > 0.85 ? '#2BE06B' : '#2BE06B', 0.95);
  bolt(c, 5.6, 54, accent, Math.floor(t * 5) % 2 === 0);
  // heart-rate line
  for (let x = 3; x < 8; x++) {
    const y = 56 + Math.sin((x - t * 9) * 2.4) * (Math.abs(x - 5.5) < 1 ? 0.9 : 0.2);
    px(c, x, y, 0.6, 0.6, accent, 0.9);
  }
};

const drawIceShelf = (c: Ctx, t: number, accent: string) => {
  for (let y = 0; y < 64; y++) px(c, 0, y, 36, 1, y < 14 ? '#06101F' : y < 34 ? '#0B1E38' : y < 50 ? '#123252' : '#062A40');
  stars(c, t, 50);
  // aurora bands
  for (let k = 0; k < 3; k++) {
    for (let x = 0; x < 36; x += 0.5) {
      const y = 8 + k * 3 + Math.sin(x * 0.4 + t * 1.1 + k * 1.4) * 2;
      px(c, x, y, 0.6, 3.2, k % 2 ? '#39E6B0' : '#2AB6E8', 0.16);
    }
  }
  // ice shelf: left and right shelves with blue shade and cracks
  const shelf = (x0: number, x1: number, top: number) => {
    for (let x = x0; x < x1; x++) {
      const jag = Math.round(Math.sin(x * 0.9) * 0.8 + hash(x * 2.7) * 1.2);
      const ty = top + jag;
      px(c, x, ty, 1, 52 - ty, '#DCEEF7');
      px(c, x, ty, 1, 1, '#FFFFFF');
      px(c, x, 48 + (x % 3), 1, 0.6, '#8FBFD8', 0.8);
      px(c, x, 54, 1, 2, '#5E93B4', 0.9);
    }
  };
  shelf(-1, 15, 45);
  shelf(21, 37, 41);
  // water line
  px(c, 0, 58, 36, 6, '#03202F');
  for (let k = 0; k < 6; k++) px(c, (k * 6 + t * 1.5) % 36, 58.5, 4, 0.4, '#2A7FA8', 0.4);
  // cracks
  for (const [x, y] of [[4, 46], [7, 47], [9, 46], [11, 48], [25, 42], [28, 43], [31, 42]]) px(c, x, y, 1, 0.5, '#6FA3C4', 0.9);
  // phone lying on the ice, overheating
  px(c, 13, 40, 10, 13, '#050810');
  px(c, 14, 41, 8, 11, '#10233E');
  px(c, 14, 41, 8, 0.5, '#2E4A7A');
  const heat = 0.6 + 0.4 * Math.sin(t * 6);
  px(c, 15, 43, 6, 5, '#FF5A3C', 0.55 + 0.3 * heat);
  px(c, 16.5, 44.5, 3, 2, '#FFD34D', heat);
  // heat waves rising from the phone
  for (let k = 0; k < 4; k++) {
    const age = (t * 1.6 + k * 0.25) % 1;
    px(c, 14 + k * 2.2 + Math.sin(age * 6 + k) * 0.5, 39 - age * 9, 0.9, 1.2, '#FF8A1F', (1 - age) * 0.8);
  }
  // cold vapor rolling off the ice
  for (let k = 0; k < 6; k++) {
    const age = (t * 0.5 + k / 6) % 1;
    px(c, 2 + k * 5 + age * 3, 45 - age * 4 + Math.sin(k * 2) * 1.5, 1.6, 1, '#9FE8FF', (1 - age) * 0.45);
  }
  // penguins (left pair and a sliding one on the right)
  const penguin = (x: number, y: number, slide = 0) => {
    px(c, x, y, 2, 5, '#0A1020');
    px(c, x + 0.5, y + 1.2, 1, 3, '#F4F6FB');
    px(c, x + 0.5, y + 0.2, 0.8, 0.6, '#F4F6FB');
    px(c, x + 1.6, y + 0.6, 0.8, 0.5, '#FFB347');
    px(c, x, y + 5, 2, 0.5, '#FFB347', 0.9 - slide * 0.3);
    px(c, x - 0.6 + slide, y + 1.8, 0.6, 1.6, '#0A1020');
  };
  penguin(8, 41, 0);
  const slide = Math.abs(Math.sin(t * 1.8));
  penguin(29 + slide * 2, 37 + slide * 2, slide);
  bolt(c, 23, 39, accent, Math.floor(t * 4) % 2 === 0);
};

const drawCarWash = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#0A1424');
  // tunnel arch
  px(c, 1, 6, 34, 50, '#1E2E4A');
  px(c, 3, 9, 30, 45, '#0A1628');
  px(c, 1, 6, 34, 1, '#3A507A');
  // light strips
  for (let k = 0; k < 5; k++) {
    px(c, 4 + k * 7, 5.4, 3, 0.8, k % 2 ? accent : '#9FE8FF', 0.4 + 0.6 * Math.abs(Math.sin(t * 5 + k)));
  }
  // conveyor belt
  px(c, 0, 52, 36, 4, '#22304F');
  px(c, 0, 52, 36, 0.6, '#3A507A');
  for (let k = 0; k < 9; k++) px(c, (k * 4 + t * 5) % 36, 53.2, 1.6, 0.8, accent, 0.7);
  // phone rides the belt through the wash (loops)
  const cycle = 11;
  const q = (t % cycle) / cycle;
  const phoneX = 14 + Math.sin(q * Math.PI * 2 - 1.57) * 6; // sways back and forth through the brushes
  const phoneY = 34 + Math.sin(t * 5) * 0.5;
  px(c, phoneX, phoneY, 7, 14, '#050810');
  px(c, phoneX + 1, phoneY + 1, 5, 12, '#143A7A');
  px(c, phoneX + 1, phoneY + 1, 5, 0.6, '#3A6AC4');
  px(c, phoneX + 2.2, phoneY + 3, 2.6, 0.7, '#9FE8FF', 0.8);
  px(c, phoneX + 2.2, phoneY + 5, 1.8, 0.6, '#9FE8FF', 0.6);
  px(c, phoneX + 2.8, phoneY + 12, 1.4, 0.5, '#2A4A7A');
  // spinning brushes left and right
  const brush = (bx: number, by: number, seed: number) => {
    for (let k = 0; k < 26; k++) {
      const ang = (k / 26) * 6.283 + t * 3.4 + seed;
      const len = 4.2 + hash(k + seed) * 1.6;
      px(c, bx + Math.cos(ang) * len * 0.72, by + Math.sin(ang) * len * 1.5, 1, 1, k % 2 ? accent : '#38E1FF');
    }
    px(c, bx - 0.9, by - 0.9, 2.2, 2.2, '#E9EDF6');
    px(c, bx - 0.3, by - 0.3, 1, 1, '#33436C');
  };
  brush(8.5, 36, 0);
  brush(27.5, 36, 1.3);
  brush(11.5, 47, 2.6);
  brush(24.5, 47, 3.9);
  // soap foam
  for (let k = 0; k < 26; k++) {
    const age = (t * 0.55 + hash(k) ) % 1;
    const fx = 5 + hash(k + 11) * 26;
    const fy = 12 + age * 40;
    const sz = 0.8 + hash(k + 5) * 1.8;
    px(c, fx, fy, sz, sz, k % 3 === 0 ? '#FFFFFF' : k % 3 === 1 ? '#9FE8FF' : '#FF8AD8', (1 - age) * 0.75);
  }
  // water jets from the top
  for (let k = 0; k < 16; k++) {
    const age = (t * 1.7 + hash(k + 3)) % 1;
    const x = 4 + hash(k + 21) * 28;
    px(c, x + age * 2, 10 + age * 24, 0.7, 1.4, '#9FE8FF', (1 - age) * 0.85);
  }
  // soap puddle + bubbles at the bottom
  for (let k = 0; k < 8; k++) px(c, 2 + k * 4.2, 58 + Math.sin(t * 3 + k) * 0.6, 2.2, 1.6, k % 2 ? '#9FE8FF' : '#FFFFFF', 0.18 + 0.1 * Math.sin(t * 4 + k));
};

const drawSupercomputer = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#070B18');
  stars(c, t, 30);
  px(c, 0, 54, 36, 10, '#101A30');
  px(c, 0, 54, 36, 1, '#243458');
  // ceiling light bars
  for (const x of [3, 15, 27]) px(c, x, 3, 6, 0.7, '#3A5A9A', 0.8);
  // racks
  for (let r = 0; r < 4; r++) {
    const rx = 2 + r * 8.5;
    px(c, rx, 10, 7, 40, '#12203A');
    px(c, rx, 10, 7, 0.8, '#3A4E7A');
    px(c, rx, 49, 7, 1, '#0A1224');
    for (let u = 0; u < 9; u++) {
      px(c, rx + 0.8, 12 + u * 4.1, 5.4, 2.8, '#0A1426');
      const s = r * 7 + u * 3.1;
      px(c, rx + 1.2, 13 + u * 4.1, 0.8, 0.8, '#2BE06B', Math.sin(t * 4 + s) > 0.1 ? 1 : 0.15);
      px(c, rx + 2.4, 13 + u * 4.1, 0.8, 0.8, accent, Math.sin(t * 5.3 + s + 1) > 0.2 ? 1 : 0.15);
      px(c, rx + 3.6, 13 + u * 4.1, 0.8, 0.8, '#FFD34D', Math.sin(t * 3.1 + s + 2) > 0.4 ? 1 : 0.15);
    }
  }
  // cooling pipes
  px(c, 2, 8, 32, 0.8, '#2A4068');
  for (let k = 0; k < 4; k++) px(c, 5 + k * 8, 7.2, 2, 1.4, accent, 0.4 + 0.6 * Math.abs(Math.sin(t * 3 + k)));
  // big screen in front
  px(c, 6, 30, 24, 19, '#050810');
  px(c, 6, 30, 24, 0.8, accent);
  px(c, 6, 48.2, 24, 0.8, '#22304F');
  px(c, 8, 34, 20, 5, '#0B1830');
  txt(c, 'password123', 18, 36.5, 1.0, '#9FE8FF', 1);
  const p = Math.min(1, (t * 0.42) % 1.05);
  px(c, 8, 41, 20, 2.6, '#1A2540');
  px(c, 8.4, 41.4, 19.2 * p, 1.8, p > 0.86 ? '#2BE06B' : accent);
  txt(c, p > 0.86 ? 'CRACKED' : 'GUESSING...', 18, 46.4, 0.85, p > 0.86 ? '#2BE06B' : '#FFD34D', 1);
  // lock icon that pops open
  px(c, 3.6, 41, 2.6, 2.6, p > 0.86 ? '#2BE06B' : accent);
  px(c, 4 + (p > 0.86 ? 0.6 : 0), 39.6, 1.8, 1.6, p > 0.86 ? '#2BE06B' : accent);
  px(c, 4.6, 42, 0.8, 0.9, '#050810');
  // percent readout
  txt(c, `${Math.round(p * 100)}%`, 18, 27, 1.1, accent, 1);
};

const drawMorse = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#140F0C');
  for (let y = 0; y < 44; y += 3) px(c, 0, y, 36, 0.4, '#1E1612', 0.6);
  // desk top
  px(c, 0, 44, 36, 20, '#3A2418');
  px(c, 0, 44, 36, 0.8, '#5A3A26');
  for (let k = 0; k < 5; k++) px(c, k * 9, 47 + k, 36, 0.3, '#2A1A10', 0.5);
  // vintage radio in the background
  px(c, 2, 6, 12, 18, '#2A1E18');
  px(c, 2, 6, 12, 0.8, '#4A3226');
  px(c, 3.4, 8.4, 4.4, 4.4, '#0B1020');
  px(c, 4.4, 9.4, 2.4, 2.4, '#3A2A1E');
  px(c, 5.2, 10.2, 0.8, 0.8, accent, 0.4 + 0.6 * Math.abs(Math.sin(t * 4)));
  for (let k = 0; k < 4; k++) px(c, 9, 9 + k * 2.2, 3.6, 0.9, '#4A3226');
  px(c, 10.6, 9 + 0.8, 0.8, 1, accent, 0.8);
  px(c, 3.4, 15, 9, 6, '#1E1410');
  for (let k = 0; k < 6; k++) px(c, 4 + k * 1.4, 16, 0.5, 4, '#5A3A26', 0.8);
  // warm lamp glow
  for (let r = 0; r < 4; r++) px(c, 28 - r, 2 + r, 8 + r * 2, 0.6, '#FFD34D', 0.1);
  // telegraph key: base, brass lever, knob
  const press = Math.sin(t * 9) > 0.25 ? 1 : 0;
  px(c, 11, 39, 15, 5, '#1E1410');
  px(c, 11, 39, 15, 0.8, '#5A3A26');
  px(c, 13, 33, 1, 6, '#D9A441');
  px(c, 12.4, 34, 2.2, 1.4, '#D9A441');
  px(c, 12, 35.5, 3, 0.6, '#B8862C');
  // lever pivots down when pressed
  const ly = 32 + press * 1.4;
  for (let x = 8; x < 27; x++) px(c, x, ly + (x - 13) * (press ? 0.08 : 0), 1, 0.8, '#D9A441');
  px(c, 25, ly - 2.8, 2.6, 2.8, '#1A1410');
  px(c, 25.4, ly - 3.2, 1.8, 0.7, '#3A2E24');
  // contact spark
  if (press) {
    px(c, 8, ly + 1, 1, 1, '#FFF3B0', 1);
    px(c, 7, ly, 0.6, 0.6, accent, 0.9);
    px(c, 9, ly + 2, 0.6, 0.6, accent, 0.9);
    px(c, 7.6, ly + 1.8, 0.6, 0.6, '#FFFFFF', 0.9);
  }
  // paper tape with dots and dashes scrolling out to the right
  px(c, 18, 42.2, 18, 2.4, '#EFEAD8');
  px(c, 18, 42.2, 18, 0.4, '#FFFFFF');
  const pattern = '...---... -.-. .--. ..- ';
  for (let i = 0; i < pattern.length; i++) {
    const ch = pattern[i];
    if (ch === ' ') continue;
    const x = 35 - ((t * 3.2 + (pattern.length - i) * 1.3) % 18);
    if (x < 18.4) continue;
    if (ch === '.') px(c, x, 43, 0.9, 0.9, '#1E1410');
    else px(c, x, 43, 1.9, 0.9, '#1E1410');
  }
  // sound waves
  for (let k = 0; k < 4; k++) {
    const age = (t * 0.9 + k / 4) % 1;
    const r = 2 + age * 10;
    for (let a = -0.9; a <= 0.9; a += 0.14) px(c, 10 + Math.cos(a) * r, ly + 0.5 + Math.sin(a) * r, 0.8, 0.8, accent, (1 - age) * 0.9);
  }
};

const drawFingerprint = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#050B16');
  for (let k = 0; k < 8; k++) {
    px(c, 0, 10 + k * 6, 36, 0.4, '#12203A', 0.6);
    px(c, 4 + k * 4, 10, 0.4, 48, '#12203A', 0.35);
  }
  // glowing fingerprint ridges
  const scanY = 20 + ((t * 5.5) % 28);
  for (let ring = 1; ring <= 11; ring++) {
    const r = 1.4 + ring * 1.05;
    for (let th = 0; th < 6.283; th += 0.09) {
      if (hash(ring * 13.7 + Math.floor(th * 2.6)) < 0.16) continue;
      const x = 18 + Math.cos(th) * r * 0.66;
      const y = 34 + Math.sin(th) * r * 1.08;
      if (y > 52 || y < 18 + 0) continue;
      const nearScan = Math.abs(y - scanY) < 1.4;
      px(c, x, y, 0.8, 0.8, nearScan ? '#FFFFFF' : accent, nearScan ? 1 : 0.45 + 0.45 * Math.abs(Math.sin(th * 3 + ring)));
    }
  }
  // scan bar
  px(c, 6, scanY, 24, 0.5, '#9FF3FF', 0.85);
  px(c, 6, scanY, 24, 1.8, '#9FF3FF', 0.12);
  // fingertip pressing from the top
  const tip = 9 + Math.sin(t * 2.4) * 0.7;
  for (let r = 0; r < 14; r++) {
    const y = tip - 14 + r;
    const half = 5.5 - (r < 4 ? (4 - r) * 0.9 : 0);
    px(c, 18 - half, y, half * 2, 1, r < 5 ? '#F2C29B' : '#E8B48C');
  }
  px(c, 12.5, tip - 14, 1, 14, '#C98F6B');
  px(c, 22.5, tip - 14, 1, 14, '#C98F6B');
  px(c, 15, tip, 6, 1, '#FFE0CC');
  // match indicator at the bottom
  const ok = Math.sin(t * 2.4) > 0;
  px(c, 14, 56, 8, 4, '#0B1830');
  px(c, 14, 56, 8, 0.5, accent);
  txt(c, ok ? 'MATCH' : 'SCANNING', 18, 58.2, 0.62, ok ? '#2BE06B' : accent, 1);
};

const drawChip = (c: Ctx, t: number, accent: string) => {
  px(c, 0, 0, 36, 64, '#060A14');
  for (let k = 0; k < 9; k++) {
    px(c, 0, 6 + k * 7, 36, 0.4, '#12203A', 0.55);
    px(c, 2 + k * 4, 0, 0.4, 64, '#12203A', 0.35);
  }
  // traces from the chip to the edges
  const traceCols = [accent, '#38E1FF'];
  for (let k = 0; k < 8; k++) {
    const col = traceCols[k % 2];
    const yy = 21 + k * 2.8;
    px(c, 0, yy, 12, 0.5, col, 0.35);
    px(c, 24, yy, 12, 0.5, col, 0.35);
    const pos = (t * (1.6 + (k % 3) * 0.5) + k * 0.31) % 1;
    px(c, 12 - pos * 12, yy - 0.2, 1.2, 0.9, col, 0.95);
    px(c, 24 + pos * 12, yy - 0.2, 1.2, 0.9, col, 0.95);
  }
  for (let k = 0; k < 6; k++) {
    const col = traceCols[(k + 1) % 2];
    const xx = 13 + k * 2;
    px(c, xx, 0, 0.5, 22, col, 0.35);
    px(c, xx, 38, 0.5, 26, col, 0.35);
    const pos = (t * (1.8 + (k % 2) * 0.6) + k * 0.27) % 1;
    px(c, xx - 0.2, 22 - pos * 22, 0.9, 1.2, col, 0.95);
    px(c, xx - 0.2, 38 + pos * 26, 0.9, 1.2, col, 0.95);
  }
  // chip body + gold pins
  for (let k = 0; k < 6; k++) {
    px(c, 9.4, 24 + k * 2.6, 2.6, 1, '#FFD34D');
    px(c, 24, 24 + k * 2.6, 2.6, 1, '#FFD34D');
    px(c, 13.4 + k * 1.6, 20.6, 1, 2.4, '#FFD34D');
    px(c, 13.4 + k * 1.6, 39, 1, 2.4, '#FFD34D');
  }
  px(c, 12, 23, 12, 16, '#16243F');
  px(c, 12, 23, 12, 0.8, '#3A5280');
  px(c, 13.2, 24.2, 9.6, 13.6, '#0A1220');
  // pulsing core
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  px(c, 15, 27, 6, 6, accent, 0.35 + 0.45 * pulse);
  px(c, 16.4, 28.4, 3.2, 3.2, '#FFFFFF', 0.55 + 0.4 * pulse);
  // radiating speed rings
  for (let k = 0; k < 3; k++) {
    const age = (t * 0.8 + k / 3) % 1;
    const rr = 4 + age * 12;
    for (let a = 0; a < 6.283; a += 0.22) {
      if (Math.abs(Math.sin(a * 3 + k)) < 0.55) continue;
      px(c, 18 + Math.cos(a) * rr, 31 + Math.sin(a) * rr * 0.9, 0.7, 0.7, accent, (1 - age) * 0.7);
    }
  }
  // speed readout
  txt(c, '1,000,000x', 18, 51, 1.2, accent, 1);
  for (let k = 0; k < 12; k++) {
    const h = 0.8 + hash(k + Math.floor(t * 14)) * 2.2;
    px(c, 6 + k * 2, 58 - h, 1.2, h, k % 2 ? '#38E1FF' : accent, 0.8);
  }
};

const draw = (c: Ctx, variant: PixelArtSceneType['variant'], t: number, accent: string) => {
  c.clearRect(0, 0, 1080, 1920);
  if (variant === 'reactor') drawReactor(c, t, accent);
  else if (variant === 'earbuds') drawEarbuds(c, t, accent);
  else if (variant === 'explosion') drawExplosion(c, t, accent);
  else if (variant === 'touchGrid') drawTouchGrid(c, t, accent);
  else if (variant === 'wifi') drawWifi(c, t, accent);
  else if (variant === 'phoneBattery') drawPhoneBattery(c, t, accent);
  else if (variant === 'typewriter') drawTypewriter(c, t, accent);
  else if (variant === 'printingPress') drawPrintingPress(c, t, accent);
  else if (variant === 'satellite') drawSatellite(c, t, accent);
  else if (variant === 'windFarm') drawWindFarm(c, t, accent);
  else if (variant === 'iceShelf') drawIceShelf(c, t, accent);
  else if (variant === 'carWash') drawCarWash(c, t, accent);
  else if (variant === 'supercomputer') drawSupercomputer(c, t, accent);
  else if (variant === 'morse') drawMorse(c, t, accent);
  else if (variant === 'fingerprint') drawFingerprint(c, t, accent);
  else drawChip(c, t, accent);
};

export const PixelArtScene: React.FC<{scene: PixelArtSceneType; palette: Palette}> = ({scene, palette}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const t = frame / fps;
  const accent = scene.color ?? palette.accent;

  useEffect(() => {
    const c = ref.current?.getContext('2d');
    if (!c) return;
    draw(c, scene.variant, t, accent);
  }, [t, scene.variant, accent]);

  return (
    <AbsoluteFill style={{background: '#05070C', overflow: 'hidden'}}>
      <canvas ref={ref} width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}} />
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.14) 0px, rgba(0,0,0,0.14) 3px, transparent 3px, transparent 6px)',
        }}
      />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 50%, transparent 52%, rgba(0,0,0,0.55) 100%)'}} />
      <Shade top={scene.headline ? 0.78 : 0.12} bottom={0.55} />
      {scene.headline ? <KineticHeadline config={scene.headline} accent={accent} accent2={palette.accent2} top={250} /> : null}
    </AbsoluteFill>
  );
};
