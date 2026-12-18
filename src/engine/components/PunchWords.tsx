import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp} from '../kit';
import {theme} from '../theme';
import type {PunchWordConfig} from '../types';

/**
 * Big on-screen punch words: one huge word slams in with a spring, tilts a few
 * degrees, then cuts out. Used instead of captions when captionStyle is "none".
 */
export const PunchWords: React.FC<{words: PunchWordConfig[]; accent: string}> = ({words, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  return (
    <>
      {words.map((w, i) => {
        const dur = w.seconds ?? 1.9;
        if (t < w.at - 0.02 || t > w.at + dur) return null;
        const s = spring({
          frame: frame - Math.round(w.at * fps),
          fps,
          config: {damping: 11, stiffness: 260, mass: 0.5},
        });
        const out = 1 - clamp((t - (w.at + dur - 0.12)) / 0.12, 0, 1);
        const auto = w.text.length > 11 ? 128 : w.text.length > 8 ? 158 : w.text.length > 5 ? 196 : 228;
        const size = w.size ?? auto;
        const color = w.color === 'white' ? '#FFFFFF' : accent;
        const rot = w.rotate ?? (i % 2 === 0 ? -4 : 4);
        return (
          <div
            key={`${w.text}-${i}`}
            style={{
              position: 'absolute',
              left: 40,
              right: 40,
              top: w.top ?? 930,
              display: 'flex',
              justifyContent: 'center',
              opacity: out,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                fontFamily: theme.fonts.display,
                fontSize: size,
                lineHeight: 0.96,
                letterSpacing: 2,
                textTransform: 'uppercase',
                textAlign: 'center',
                color,
                transform: `scale(${0.35 + 0.65 * s}) rotate(${rot * (0.4 + 0.6 * s)}deg)`,
                transformOrigin: '50% 60%',
                WebkitTextStroke: '10px #05070C',
                paintOrder: 'stroke fill',
                textShadow:
                  '0 14px 0 #05070C, 0 22px 46px rgba(0,0,0,0.8), 0 0 44px ' +
                  (w.color === 'white' ? 'rgba(255,255,255,0.25)' : accent + '55'),
              }}
            >
              {w.text}
            </div>
          </div>
        );
      })}
    </>
  );
};
