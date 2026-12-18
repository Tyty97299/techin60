import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ramp} from '../kit';
import {SAFE, theme} from '../theme';
import type {Palette} from '../theme';

/** "TECH IN 60" brand tag, top-left inside the safe area. */
export const BrandTag: React.FC<{palette: Palette; episodeNumber?: number}> = ({palette, episodeNumber}) => {
  return (
    <div
      data-sanity="1"
      style={{
        position: 'absolute',
        top: SAFE.top,
        left: SAFE.left,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '9px 24px 9px 10px',
        borderRadius: 999,
        background: 'rgba(5,7,12,0.72)',
        border: '1.5px solid rgba(255,255,255,0.16)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: palette.accent,
          color: '#05070C',
          fontFamily: theme.fonts.display,
          fontSize: 27,
          lineHeight: '40px',
          textAlign: 'center',
          letterSpacing: 0.5,
        }}
      >
        60
      </div>
      <div
        style={{
          fontFamily: theme.fonts.display,
          fontSize: 31,
          letterSpacing: 1.6,
          color: theme.ink,
          lineHeight: 1,
          paddingTop: 3,
        }}
      >
        TECH IN 60
      </div>
      {episodeNumber ? (
        <div
          style={{
            fontFamily: theme.fonts.mono,
            fontWeight: 700,
            fontSize: 21,
            color: palette.accent,
            letterSpacing: 1,
            paddingLeft: 4,
            paddingRight: 4,
          }}
        >
          EP {String(episodeNumber).padStart(2, '0')}
        </div>
      ) : null}
    </div>
  );
};

/** Thin accent progress line across the very top of the video. */
export const ProgressBar: React.FC<{palette: Palette}> = ({palette}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames - 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 8, background: 'rgba(255,255,255,0.08)'}}>
      <div
        style={{
          height: '100%',
          width: '100%',
          background: `linear-gradient(90deg, ${palette.accent}, ${palette.accent2})`,
          transform: `scaleX(${p})`,
          transformOrigin: '0 50%',
        }}
      />
    </div>
  );
};

/** Soft vignette + top/bottom shade so overlays and captions always read. */
export const Shade: React.FC<{top?: number; bottom?: number; vignette?: number}> = ({top = 0.6, bottom = 0.62, vignette = 0.32}) => {
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {top > 0 ? (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, rgba(5,7,12,${top}) 0%, rgba(5,7,12,${top * 0.45}) 24%, rgba(5,7,12,0) 46%)`,
          }}
        />
      ) : null}
      {bottom > 0 ? (
        <AbsoluteFill
          style={{
            background: `linear-gradient(0deg, rgba(5,7,12,${bottom}) 0%, rgba(5,7,12,${bottom * 0.55}) 20%, rgba(5,7,12,0) 40%)`,
          }}
        />
      ) : null}
      {vignette > 0 ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(120% 90% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,${vignette}) 100%)`,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/** Dark brand backdrop with a soft accent glow and a fine dot grid (for diagrams / text scenes). */
export const BrandBackdrop: React.FC<{palette: Palette; glowY?: number}> = ({palette, glowY = 0.42}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 40) * 20;
  return (
    <AbsoluteFill style={{background: theme.bg}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(60% 38% at ${50 + drift / 30}% ${glowY * 100}%, ${palette.accent}26 0%, rgba(5,7,12,0) 70%),
            radial-gradient(50% 34% at ${30 - drift / 40}% 82%, ${palette.accent2}1C 0%, rgba(5,7,12,0) 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.10) 1.6px, rgba(0,0,0,0) 1.8px)',
          backgroundSize: '54px 54px',
          backgroundPosition: '0 0',
          opacity: 0.55,
        }}
      />
    </AbsoluteFill>
  );
};

/** Small uppercase kicker pill. */
export const Kicker: React.FC<{text: string; color: string; style?: React.CSSProperties}> = ({text, color, style}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 24px',
      borderRadius: 999,
      border: `2px solid ${color}66`,
      background: `${color}1A`,
      color,
      fontFamily: theme.fonts.body,
      fontWeight: 800,
      fontSize: 28,
      letterSpacing: 5,
      lineHeight: 1,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    <span style={{width: 12, height: 12, borderRadius: 6, background: color, display: 'inline-block'}} />
    {text}
  </div>
);

export const useSceneSeconds = (): number => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return frame / fps;
};

export {ramp};
