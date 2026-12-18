import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp} from '../kit';
import {theme} from '../theme';
import type {HeadlineConfig} from '../types';

const clean = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

/** Indices of `words` covered by `highlight` (contiguous run, punctuation/case ignored). */
export const highlightIndices = (words: string[], highlight?: string): Set<number> => {
  const out = new Set<number>();
  if (!highlight) {
    return out;
  }
  const target = highlight.split(/\s+/).map(clean).filter(Boolean);
  if (!target.length) {
    return out;
  }
  const hay = words.map(clean);
  for (let i = 0; i <= hay.length - target.length; i++) {
    let ok = true;
    for (let j = 0; j < target.length; j++) {
      if (hay[i + j] !== target[j]) {
        ok = false;
        break;
      }
    }
    if (ok) {
      target.forEach((_, j) => out.add(i + j));
      break;
    }
  }
  return out;
};

/**
 * Bold kinetic headline: words slam in one by one with a spring, the key word
 * takes the accent colour.
 */
export const KineticHeadline: React.FC<{
  config: HeadlineConfig;
  accent: string;
  accent2?: string;
  /** Absolute top position in px. */
  top?: number;
}> = ({config, accent, top}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = config.text.split(/\s+/).filter(Boolean);
  const hot = highlightIndices(words, config.highlight);
  const startFrame = Math.round((config.startAt ?? 0.1) * fps);
  const size = config.size ?? 132;
  const isCenter = config.position === 'center';
  const blockTop = top ?? (isCenter ? 640 : 280);

  return (
    <div
      style={{
        position: 'absolute',
        left: 52,
        right: 52,
        top: blockTop,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: `${size * 0.02}px ${size * 0.24}px`,
      }}
    >
      {words.map((word, i) => {
        const s = spring({
          frame: frame - startFrame - i * 3.5,
          fps,
          config: {damping: 13, stiffness: 170, mass: 0.65},
        });
        const isHot = hot.has(i);
        return (
          <span
            key={`${word}-${i}`}
            style={{
              display: 'inline-block',
              fontFamily: theme.fonts.display,
              fontSize: size,
              lineHeight: 0.98,
              letterSpacing: 1,
              textTransform: 'uppercase',
              color: isHot ? accent : theme.ink,
              opacity: clamp(s * 1.4, 0, 1),
              transform: `translateY(${(1 - s) * size * 0.55}px) scale(${0.82 + 0.18 * s}) rotate(${(1 - s) * (i % 2 === 0 ? -4 : 4)}deg)`,
              transformOrigin: '50% 80%',
              textShadow: isHot
                ? `0 10px 44px rgba(0,0,0,0.65), 0 0 34px ${accent}55`
                : '0 10px 44px rgba(0,0,0,0.65)',
              WebkitTextStroke: isHot ? `2px rgba(5,7,12,0.35)` : undefined,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
