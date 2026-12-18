import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import type {LookType} from '../types';

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * Full-scene colour looks.
 *  - newsreel: black-and-white film with grain, scratches, flicker and sprocket holes.
 *  - crt: green monochrome monitor with scanlines, glow and a rounded bezel.
 * No look = the scene keeps its full colour.
 */
export const LookLayer: React.FC<{look?: LookType; children: React.ReactNode}> = ({look, children}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;
  if (!look) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  if (look === 'newsreel') {
    const grainSeed = (frame * 37) % 997;
    const flicker = 0.05 + 0.05 * Math.abs(Math.sin(frame * 2.7));
    const scratchA = 80 + hash(Math.floor(frame / 2)) * 920;
    const scratchB = 60 + hash(Math.floor(frame / 3) + 40) * 960;
    return (
      <AbsoluteFill style={{background: '#0B0B0B', overflow: 'hidden'}}>
        <AbsoluteFill
          style={{
            filter: 'grayscale(1) contrast(1.16) brightness(0.96) sepia(0.16)',
          }}
        >
          {children}
        </AbsoluteFill>
        {/* film grain */}
        <svg
          width={1080}
          height={1920}
          style={{position: 'absolute', inset: 0, opacity: 0.22, mixBlendMode: 'overlay', pointerEvents: 'none'}}
        >
          <filter id={`grain-${grainSeed}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={grainSeed} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width={1080} height={1920} filter={`url(#grain-${grainSeed})`} />
        </svg>
        {/* scratches and dust */}
        <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
          <div style={{position: 'absolute', left: scratchA, top: 0, width: 2, height: 1920, background: 'rgba(255,255,255,0.34)'}} />
          <div style={{position: 'absolute', left: scratchB, top: 180, width: 1.5, height: 1300, background: 'rgba(255,255,255,0.2)'}} />
          {Array.from({length: 5}).map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: hash(frame * 3 + i * 17) * 1040,
                top: hash(frame * 5 + i * 29) * 1860,
                width: 5 + hash(i + frame) * 9,
                height: 4 + hash(i + 7 + frame) * 7,
                borderRadius: 8,
                background: 'rgba(20,20,20,0.55)',
              }}
            />
          ))}
        </AbsoluteFill>
        {/* flicker */}
        <AbsoluteFill style={{background: '#000', opacity: flicker, pointerEvents: 'none'}} />
        {/* film gate: sprocket holes on both edges */}
        <AbsoluteFill style={{pointerEvents: 'none'}}>
          {['left', 'right'].map((side) => (
            <div
              key={side}
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                [side]: 0,
                width: 26,
                background: '#0A0A0A',
              }}
            >
              {Array.from({length: 28}).map((_, i) => (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: 6,
                    top: i * 70 + 14 + ((frame % 2) * 2),
                    width: 14,
                    height: 26,
                    borderRadius: 5,
                    background: '#D9D4C8',
                    opacity: 0.8,
                  }}
                />
              ))}
            </div>
          ))}
          {/* film gate vignette */}
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(115% 85% at 50% 48%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.55) 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: 44,
              top: 176,
              padding: '8px 18px 10px',
              border: '3px solid rgba(245,240,225,0.72)',
              color: 'rgba(245,240,225,0.88)',
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 4,
              background: 'rgba(10,10,10,0.45)',
              transform: 'rotate(2deg)',
            }}
          >
            NEWSREEL
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // CRT: green monochrome monitor
  const flicker = 0.04 + 0.05 * Math.abs(Math.sin(t * 41));
  const roll = ((t * 140) % 2100) - 100;
  return (
    <AbsoluteFill style={{background: '#010603', overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          filter: 'grayscale(1) sepia(1) hue-rotate(56deg) saturate(4.2) brightness(0.94) contrast(1.14)',
        }}
      >
        {children}
      </AbsoluteFill>
      {/* phosphor tint */}
      <AbsoluteFill style={{background: 'rgba(24,255,96,0.08)', mixBlendMode: 'screen', pointerEvents: 'none'}} />
      {/* scanlines */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.30) 0px, rgba(0,0,0,0.30) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 5px)',
        }}
      />
      {/* slow bright roll bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: roll,
          height: 90,
          background: 'linear-gradient(180deg, rgba(140,255,170,0) 0%, rgba(140,255,170,0.10) 50%, rgba(140,255,170,0) 100%)',
          pointerEvents: 'none',
        }}
      />
      {/* flicker */}
      <AbsoluteFill style={{background: '#000', opacity: flicker, pointerEvents: 'none'}} />
      {/* rounded bezel + vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          borderRadius: 62,
          boxShadow: 'inset 0 0 0 18px #020604, inset 0 0 130px rgba(0,0,0,0.82)',
        }}
      />
      {/* end-of-scene flicker out for the last few frames */}
      {frame > durationInFrames - 3 ? <AbsoluteFill style={{background: '#000', opacity: 0.5, pointerEvents: 'none'}} /> : null}
    </AbsoluteFill>
  );
};
