import {Easing, interpolate} from 'remotion';

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const easeInOut = Easing.inOut(Easing.cubic);
export const easeOut = Easing.out(Easing.cubic);
export const easeIn = Easing.in(Easing.cubic);

/** 0..1 ramp between two times (seconds or frames), eased. */
export const ramp = (
  t: number,
  from: number,
  to: number,
  easing: (n: number) => number = (n) => n,
): number => {
  if (to <= from) {
    return t >= to ? 1 : 0;
  }
  return easing(interpolate(t, [from, to], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
};

export const fmtInt = (n: number) => Math.round(n).toLocaleString('en-US');

export const hex = (n: number) => Math.round(clamp(n, 0, 255)).toString(16).padStart(2, '0').toUpperCase();

export const rgbToHex = (r: number, g: number, b: number) => `#${hex(r)}${hex(g)}${hex(b)}`;
