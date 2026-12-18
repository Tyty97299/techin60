import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {CartoonArt} from '../cartoon/art';
import {CREAM, INK, Mascot, WHITE, withAlpha} from '../cartoon/props';
import {highlightIndices} from '../components/KineticHeadline';
import {clamp, easeOut, fmtInt, lerp} from '../kit';
import type {Palette} from '../theme';
import {theme} from '../theme';
import type {CartoonBeat, CartoonLayout, CartoonMascotPose, CartoonScene as CartoonSceneType} from '../types';

const AUTO_LAYOUTS: CartoonLayout[] = ['hero', 'focus', 'wide'];
const AUTO_POSES: CartoonMascotPose[] = ['shocked', 'point', 'shrug', 'hold', 'cheer', 'think'];

const layoutParams = (layout: CartoonLayout) => {
  if (layout === 'focus') return {zoom: 1.08, panX: 0, panY: -50, mx: 900, my: 1270, ms: 0.9};
  if (layout === 'wide') return {zoom: 0.94, panX: 0, panY: 30, mx: 540, my: 1250, ms: 0.86};
  return {zoom: 1.0, panX: 0, panY: 0, mx: 190, my: 1230, ms: 0.95};
};

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const BEAT_SECONDS = 1.7;

const autoBeats = (duration: number): CartoonBeat[] => {
  const n = Math.max(1, Math.ceil(duration / BEAT_SECONDS));
  return Array.from({length: n}).map((_, i) => ({
    at: i * BEAT_SECONDS,
    layout: AUTO_LAYOUTS[i % AUTO_LAYOUTS.length],
    pose: AUTO_POSES[i % AUTO_POSES.length],
  }));
};

/**
 * Pure view of the flat-vector cartoon scene. It takes time `t` as a prop so
 * the same component can be rendered by Remotion and by the sanity checker.
 */
export const CartoonSceneView: React.FC<{
  scene: CartoonSceneType;
  palette: Palette;
  t: number;
  duration: number;
}> = ({scene, palette, t, duration}) => {
  const accent = palette.accent;
  const beats = scene.beats?.length ? scene.beats : autoBeats(duration);
  let bi = 0;
  for (let i = 0; i < beats.length; i++) {
    if (t >= beats[i].at) bi = i;
  }
  const beat = beats[bi];
  const prev = beats[Math.max(0, bi - 1)];
  const nextAt = beats[bi + 1]?.at ?? duration;
  const blend = bi === 0 ? 1 : easeOut(clamp((t - beat.at) / 0.55, 0, 1));
  const cur = layoutParams(beat.layout ?? AUTO_LAYOUTS[bi % AUTO_LAYOUTS.length]);
  const old = layoutParams(prev.layout ?? AUTO_LAYOUTS[Math.max(0, bi - 1) % AUTO_LAYOUTS.length]);
  const zoom = lerp(old.zoom, cur.zoom, blend) * (1 + 0.05 * clamp(t / Math.max(0.1, duration), 0, 1));
  const panX = lerp(old.panX, cur.panX, blend);
  const panY = lerp(old.panY, cur.panY, blend);
  const mx = lerp(old.mx, cur.mx, blend);
  const my = lerp(old.my, cur.my, blend);
  const ms = lerp(old.ms, cur.ms, blend);
  const pose = beat.pose ?? AUTO_POSES[bi % AUTO_POSES.length];
  const artShift = scene.stat ? 110 : 0;

  const headlineText = beat.headline ?? scene.headline?.text ?? '';
  const headlineHighlight = beat.headline ? undefined : scene.headline?.highlight;
  const words = headlineText.split(/\s+/).filter(Boolean);
  const hot = highlightIndices(words, headlineHighlight);
  const hSize = Math.min(scene.headline?.size ?? 104, 108);
  const size = headlineText.length > 34 ? 84 : headlineText.length > 26 ? 94 : hSize;
  const kicker = beat.kicker ?? scene.kicker;

  // Stat count-up
  const stat = scene.stat;
  let statValue = '';
  if (stat) {
    if (stat.display) {
      statValue = stat.display;
    } else {
      const p = easeOut(clamp((t - 0.35) / (stat.countSeconds ?? 1.4), 0, 1));
      statValue = fmtInt(Math.round(stat.value * p));
    }
  }

  // Floating background particles
  const particles = Array.from({length: 14}).map((_, i) => {
    const x = hash(i + 1) * 1080;
    const baseY = hash(i + 31) * 1920;
    const y = (baseY - t * (18 + hash(i + 7) * 26) + 1920) % 1920;
    const r = 5 + hash(i + 13) * 9;
    const kind = i % 3;
    return {x, y, r, kind, a: 0.25 + hash(i + 5) * 0.35};
  });

  const topForHeadline = kicker ? 338 : 272;
  const topForStat = kicker ? 400 : 360;
  const topForBadges = stat ? 1010 : kicker ? 590 : 520;

  return (
    <AbsoluteFill style={{background: CREAM, overflow: 'hidden'}}>
      {/* layered background */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="9" floodColor={INK} floodOpacity="0.18" />
          </filter>
        </defs>
        <rect width={1080} height={1920} fill={CREAM} />
        {/* big soft accent shapes */}
        <circle cx={930 + Math.sin(t * 0.5) * 16} cy={330} r={330} fill={withAlpha(accent, 0.2)} />
        <circle cx={90 + Math.cos(t * 0.4) * 14} cy={1560} r={300} fill={withAlpha(accent, 0.14)} />
        <path d="M 0 1500 Q 270 1400 540 1490 T 1080 1460 L 1080 1920 L 0 1920 Z" fill={withAlpha(accent, 0.16)} />
        <path d="M 0 1620 Q 300 1540 600 1620 T 1080 1580 L 1080 1920 L 0 1920 Z" fill={withAlpha(accent, 0.1)} />
        {/* dot grid */}
        {Array.from({length: 8}).map((_, r) =>
          Array.from({length: 5}).map((_, c) => (
            <circle key={`${r}-${c}`} cx={70 + c * 235} cy={640 + r * 150} r={4} fill={INK} opacity={0.07} />
          )),
        )}
        {/* floating particles */}
        {particles.map((p, i) =>
          p.kind === 0 ? (
            <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={accent} opacity={p.a} />
          ) : p.kind === 1 ? (
            <path key={i} d={`M ${p.x - p.r} ${p.y} L ${p.x + p.r} ${p.y} M ${p.x} ${p.y - p.r} L ${p.x} ${p.y + p.r}`} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={p.a * 0.7} />
          ) : (
            <circle key={i} cx={p.x} cy={p.y} r={p.r * 0.8} fill="none" stroke={accent} strokeWidth={5} opacity={p.a} />
          ),
        )}
      </svg>

      {/* illustrated art layer with camera zoom / pan */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <g transform={`translate(${panX} ${panY + artShift}) translate(540 1000) scale(${zoom}) translate(-540 -1000)`} filter="url(#softShadow)">
          <CartoonArt art={scene.art} variant={scene.variant} t={t} accent={accent} />
        </g>
        {/* foreground mascot (not zoomed, so it stays readable) */}
        <Mascot t={t} pose={pose} accent={accent} x={mx} y={my} s={ms} flip={mx > 540} />
      </svg>

      {/* text overlay: kicker, headline, stat card, badges */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 1920, pointerEvents: 'none'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        {kicker ? (
          <div style={{display: 'flex', justifyContent: 'center'}}>
            <div
              data-sanity="1"
              style={{
                padding: '10px 26px 12px',
                borderRadius: 999,
                background: accent,
                border: `5px solid ${INK}`,
                color: INK,
                fontFamily: theme.fonts.body,
                fontWeight: 900,
                fontSize: 27,
                letterSpacing: 3,
                lineHeight: 1,
                textTransform: 'uppercase',
                boxShadow: `0 8px 0 ${INK}`,
                whiteSpace: 'nowrap',
              }}
            >
              {kicker}
            </div>
          </div>
        ) : null}

        {headlineText ? (
          <div
            style={{
              width: '100%',
              boxSizing: 'border-box',
              paddingLeft: 60,
              paddingRight: 60,
              marginTop: kicker ? 34 : 22,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              columnGap: size * 0.22,
              rowGap: 4,
            }}
          >
            {words.map((w, i) => (
              <span
                key={`${w}-${i}`}
                data-sanity="1"
                style={{
                  display: 'inline-block',
                  fontFamily: theme.fonts.display,
                  fontSize: size,
                  lineHeight: 0.98,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  color: hot.has(i) ? accent : INK,
                  WebkitTextStroke: hot.has(i) ? `2px ${INK}` : undefined,
                  paintOrder: 'stroke fill',
                  textShadow: hot.has(i) ? `0 6px 0 ${withAlpha(INK, 0.16)}` : `0 6px 0 ${withAlpha(INK, 0.1)}`,
                }}
              >
                {w}
              </span>
            ))}
          </div>
        ) : null}

        {stat ? (
          <div
            style={{
              width: 940,
              boxSizing: 'border-box',
              marginTop: 26,
              background: WHITE,
              border: `5px solid ${INK}`,
              borderRadius: 36,
              boxShadow: `0 12px 0 ${withAlpha(INK, 0.2)}`,
              padding: '24px 26px 26px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
            }}
          >
            <div
              data-sanity="1"
              style={{
                padding: '8px 22px 10px',
                borderRadius: 999,
                background: accent,
                border: `4px solid ${INK}`,
                color: INK,
                fontFamily: theme.fonts.body,
                fontWeight: 900,
                fontSize: 26,
                letterSpacing: 2.5,
                lineHeight: 1,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              {stat.kicker}
            </div>
            <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'baseline', gap: 24}}>
              <div
                data-sanity="1"
                style={{
                  fontFamily: theme.fonts.display,
                  fontSize: statValue.length > 8 ? 104 : 136,
                  lineHeight: 0.95,
                  color: INK,
                  letterSpacing: 1,
                  fontVariantNumeric: 'tabular-nums',
                  whiteSpace: 'nowrap',
                }}
              >
                {statValue}
              </div>
              <div
                data-sanity="1"
                style={{
                  padding: '6px 20px 8px',
                  borderRadius: 16,
                  background: accent,
                  border: `4px solid ${INK}`,
                  fontFamily: theme.fonts.display,
                  fontSize: 48,
                  lineHeight: 1,
                  letterSpacing: 1,
                  color: INK,
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                {stat.label}
              </div>
            </div>
            {stat.note ? (
              <div
                data-sanity="1"
                style={{
                  fontFamily: theme.fonts.body,
                  fontWeight: 800,
                  fontSize: 28,
                  lineHeight: 1.25,
                  color: INK,
                  textAlign: 'center',
                  background: withAlpha(accent, 0.22),
                  borderRadius: 16,
                  padding: '10px 20px',
                }}
              >
                {stat.note}
              </div>
            ) : null}
          </div>
        ) : null}
        </div>

        {scene.badges?.length ? (
          <div
            style={{
              position: 'absolute',
              left: 60,
              right: 60,
              top: topForBadges,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 24,
            }}
          >
            {scene.badges.map((b, i) => (
              <div
                key={`${b}-${i}`}
                data-sanity="1"
                style={{
                  padding: '12px 26px 14px',
                  borderRadius: 999,
                  background: i % 2 === 0 ? WHITE : accent,
                  border: `5px solid ${INK}`,
                  color: INK,
                  fontFamily: theme.fonts.body,
                  fontWeight: 900,
                  fontSize: 30,
                  letterSpacing: 1.5,
                  lineHeight: 1,
                  textTransform: 'uppercase',
                  boxShadow: `0 8px 0 ${withAlpha(INK, 0.2)}`,
                  whiteSpace: 'nowrap',
                }}
              >
                {b}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/** Remotion wrapper: reads the current frame and scene length. */
export const CartoonScene: React.FC<{scene: CartoonSceneType; palette: Palette}> = ({scene, palette}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <CartoonSceneView scene={scene} palette={palette} t={frame / fps} duration={scene.seconds} />;
};
