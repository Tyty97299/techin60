export const VIDEO = {width: 1080, height: 1920, fps: 30} as const;

/** TikTok UI safe area: keep key content out of these zones. */
export const SAFE = {top: 170, bottom: 380, right: 120, left: 56} as const;

export const theme = {
  bg: '#05070C',
  panel: '#0E131E',
  panelLine: 'rgba(255,255,255,0.10)',
  ink: '#F4F7FF',
  muted: '#A7B1C7',
  dim: '#C9D2E6',
  accent: '#FFC53D',
  accent2: '#38E1FF',
  red: '#FF3B4E',
  green: '#2BE06B',
  blue: '#3D7BFF',
  yellow: '#FFE23A',
  cyan: '#22E6F0',
  magenta: '#FF3BD4',
  fonts: {
    display: "'Anton', Impact, 'Arial Black', sans-serif",
    body: "'Inter', 'Segoe UI', system-ui, sans-serif",
    mono: "'JetBrains Mono', 'Consolas', monospace",
  },
} as const;

/** Shared audio levels. Voice-first: no music bed, SFX only under the voice. */
export const AUDIO = {
  voice: 1.0,
  // SFX sit under the voice: every level was set from measured RMS in scripts/mixcheck.mjs.
  sfxDefault: {whoosh: 0.22, click: 0.16, pop: 0.2, ding: 0.24, boing: 0.24, boom: 0.26, knock: 0.34, bell: 0.24} as Record<string, number>,
} as const;

export type Palette = {accent: string; accent2: string};

export const getPalette = (episode: {accent?: string; accent2?: string}): Palette => ({
  accent: episode.accent ?? theme.accent,
  accent2: episode.accent2 ?? theme.accent2,
});
