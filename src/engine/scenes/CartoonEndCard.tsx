import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {CREAM, INK, Mascot, WHITE, withAlpha} from '../cartoon/props';
import {clamp, easeOut} from '../kit';
import type {Palette} from '../theme';
import {theme} from '../theme';
import type {CommentPromptConfig, EndCardScene as EndCardSceneType} from '../types';

/** Render a comment prompt, with the keyword highlighted in the accent colour. */
const renderCommentPrompt = (prompt: CommentPromptConfig, accent: string) => {
  const text = prompt.text || '';
  const keyword = (prompt.keyword || '').trim();
  if (!keyword || !text.includes(keyword)) return text;
  return text.split(keyword).map((part, i, arr) => (
    <React.Fragment key={i}>
      {part}
      {i < arr.length - 1 ? (
        <span
          style={{
            background: accent,
            color: INK,
            padding: '2px 10px',
            borderRadius: 10,
            border: `3px solid ${INK}`,
          }}
        >
          {keyword}
        </span>
      ) : null}
    </React.Fragment>
  ));
};

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** Flat-vector cartoon end card: mascot, TECH IN 60, @tylian.dev and FOLLOW. */
export const CartoonEndCardView: React.FC<{scene: EndCardSceneType; palette: Palette; t: number}> = ({scene, palette, t}) => {
  const accent = palette.accent;
  const pop = (delay: number) => easeOut(clamp((t - delay) / 0.45, 0, 1));
  const logoIn = pop(0.35);
  const handleIn = pop(0.85);
  const followIn = pop(1.35);
  const footIn = pop(1.85);
  const pulse = t > 2.2 ? 1 + 0.035 * Math.max(0, Math.sin((t - 2.2) * Math.PI * 2 * 1.1)) : 1;
  const ring = t > 2.2 ? ((t - 2.2) * 1.1) % 1 : 0;

  return (
    <AbsoluteFill style={{background: CREAM, overflow: 'hidden'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <circle cx={920} cy={300} r={320} fill={withAlpha(accent, 0.22)} />
        <circle cx={110} cy={1560} r={300} fill={withAlpha(accent, 0.16)} />
        <path d="M 0 1500 Q 270 1400 540 1490 T 1080 1460 L 1080 1920 L 0 1920 Z" fill={withAlpha(accent, 0.16)} />
        {Array.from({length: 18}).map((_, i) => {
          const x = hash(i + 2) * 1080;
          const y = (hash(i + 41) * 1920 - t * (30 + hash(i + 9) * 40) + 1920) % 1920;
          const r = 6 + hash(i + 17) * 10;
          return i % 3 === 0 ? (
            <rect key={i} x={x} y={y} width={r * 2} height={r * 1.2} rx={4} fill={accent} opacity={0.55} transform={`rotate(${i * 37 + t * 40} ${x} ${y})`} />
          ) : (
            <circle key={i} cx={x} cy={y} r={r} fill={i % 3 === 1 ? accent : INK} opacity={0.22} />
          );
        })}
        <Mascot t={t} pose={t > 1.4 ? 'cheer' : 'wave'} accent={accent} x={540} y={390} s={1.35} />
      </svg>

      <div style={{position: 'absolute', left: 60, right: 60, top: 570, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, opacity: logoIn, transform: `scale(${0.7 + 0.3 * logoIn})`}}>
          <div
            data-sanity="1"
            style={{
              fontFamily: theme.fonts.display,
              fontSize: 112,
              lineHeight: 1,
              letterSpacing: 8,
              color: INK,
              textTransform: 'uppercase',
            }}
          >
            TECH IN
          </div>
          <div
            data-sanity="1"
            style={{
              fontFamily: theme.fonts.display,
              fontSize: 280,
              lineHeight: 0.9,
              letterSpacing: 4,
              color: accent,
              WebkitTextStroke: `6px ${INK}`,
              paintOrder: 'stroke fill',
              textShadow: `0 12px 0 ${withAlpha(INK, 0.2)}`,
            }}
          >
            60
          </div>
        </div>

        <div
          data-sanity="1"
          style={{
            padding: '12px 38px 14px',
            borderRadius: 999,
            background: WHITE,
            border: `5px solid ${INK}`,
            boxShadow: `0 8px 0 ${withAlpha(INK, 0.2)}`,
            fontFamily: theme.fonts.mono,
            fontWeight: 700,
            fontSize: 48,
            color: INK,
            lineHeight: 1.1,
            opacity: handleIn,
            transform: `translateY(${(1 - handleIn) * 24}px)`,
          }}
        >
          {scene.handle ?? '@tylian.dev'}
        </div>

        <div style={{position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', height: 128, opacity: followIn}}>
          {t > 2.2 ? (
            <div
              style={{
                position: 'absolute',
                width: 540,
                height: 128,
                borderRadius: 999,
                border: `5px solid ${accent}`,
                opacity: (1 - ring) * 0.6,
                transform: `scale(${1 + ring * 0.2}, ${1 + ring * 0.6})`,
              }}
            />
          ) : null}
          <div
            data-sanity="1"
            style={{
              width: 520,
              height: 124,
              borderRadius: 999,
              background: accent,
              border: `5px solid ${INK}`,
              boxShadow: `0 10px 0 ${INK}`,
              color: INK,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              fontFamily: theme.fonts.display,
              fontSize: 68,
              letterSpacing: 4,
              transform: `scale(${(0.6 + 0.4 * followIn) * pulse})`,
            }}
          >
            <span style={{fontFamily: theme.fonts.body, fontWeight: 900, fontSize: 74, lineHeight: 1, marginTop: -6}}>+</span>
            {scene.cta ?? 'FOLLOW'}
          </div>
        </div>

        {scene.commentPrompt ? (
          <div
            data-sanity="1"
            style={{
              maxWidth: 960,
              padding: '14px 30px',
              borderRadius: 999,
              background: WHITE,
              border: `5px solid ${INK}`,
              boxShadow: `0 8px 0 ${withAlpha(INK, 0.2)}`,
              fontFamily: theme.fonts.body,
              fontWeight: 900,
              fontSize: 34,
              lineHeight: 1.15,
              color: INK,
              textAlign: 'center',
              opacity: footIn,
              transform: `translateY(${(1 - footIn) * 18}px)`,
            }}
          >
            {renderCommentPrompt(scene.commentPrompt, accent)}
          </div>
        ) : (
          <div
            data-sanity="1"
            style={{
              fontFamily: theme.fonts.body,
              fontWeight: 900,
              fontSize: 32,
              letterSpacing: 4,
              color: INK,
              textTransform: 'uppercase',
              textAlign: 'center',
              opacity: footIn,
              transform: `translateY(${(1 - footIn) * 18}px)`,
            }}
          >
            {scene.headline ?? 'NEW TECH IDEA EVERY DAY'}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const CartoonEndCard: React.FC<{scene: EndCardSceneType; palette: Palette}> = ({scene, palette}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <CartoonEndCardView scene={scene} palette={palette} t={frame / fps} />;
};
