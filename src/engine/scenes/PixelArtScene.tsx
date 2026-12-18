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

const draw = (c: Ctx, variant: PixelArtSceneType['variant'], t: number, accent: string) => {
  c.clearRect(0, 0, 1080, 1920);
  if (variant === 'reactor') drawReactor(c, t, accent);
  else if (variant === 'earbuds') drawEarbuds(c, t, accent);
  else if (variant === 'explosion') drawExplosion(c, t, accent);
  else if (variant === 'touchGrid') drawTouchGrid(c, t, accent);
  else if (variant === 'wifi') drawWifi(c, t, accent);
  else if (variant === 'phoneBattery') drawPhoneBattery(c, t, accent);
  else drawTypewriter(c, t, accent);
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
