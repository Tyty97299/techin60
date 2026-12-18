import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraImage} from '../components/CameraImage';
import {highlightIndices} from '../components/KineticHeadline';
import {BrandBackdrop, Kicker, Shade} from '../components/Overlays';
import {clamp} from '../kit';
import type {Palette} from '../theme';
import {theme} from '../theme';
import type {KineticTextScene as KineticTextSceneType} from '../types';

/** (d) Bold kinetic text lines over an image or the brand backdrop. */
export const KineticTextScene: React.FC<{scene: KineticTextSceneType; palette: Palette}> = ({scene, palette}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const total = Math.max(1, Math.round(scene.seconds * fps));
  const p = clamp(frame / total, 0, 1);
  return (
    <AbsoluteFill style={{background: theme.bg, overflow: 'hidden'}}>
      {scene.asset ? (
        <>
          <CameraImage src={scene.asset} size={scene.assetSize} zoom={1.06 + 0.1 * p} fx={0.5} fy={0.5} brightness={0.72} />
          <Shade top={0.6} bottom={0.72} vignette={0.35} />
        </>
      ) : (
        <BrandBackdrop palette={palette} />
      )}
      <div style={{position: 'absolute', left: 48, right: 48, top: 430, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
        {scene.lines.map((line, li) => {
          const words = line.text.split(/\s+/).filter(Boolean);
          const hot = highlightIndices(words, line.highlight);
          const size = scene.lines.length > 2 ? 112 : 148;
          return (
            <div key={li} style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: size * 0.24, rowGap: 4}}>
              {words.map((w, i) => {
                const s = spring({
                  frame: frame - 4 - li * 8 - i * 3.5,
                  fps,
                  config: {damping: 13, stiffness: 175, mass: 0.65},
                });
                return (
                  <span
                    key={`${w}-${i}`}
                    style={{
                      display: 'inline-block',
                      fontFamily: theme.fonts.display,
                      fontSize: size,
                      lineHeight: 0.98,
                      letterSpacing: 1,
                      textTransform: 'uppercase',
                      color: hot.has(i) ? palette.accent : theme.ink,
                      opacity: clamp(s * 1.4, 0, 1),
                      transform: `translateY(${(1 - s) * size * 0.5}px) scale(${0.84 + 0.16 * s})`,
                      textShadow: '0 10px 44px rgba(0,0,0,0.7)',
                    }}
                  >
                    {w}
                  </span>
                );
              })}
            </div>
          );
        })}
        {scene.footer ? (
          <div style={{marginTop: 26, opacity: clamp((frame - 26) / 10, 0, 1)}}>
            <Kicker text={scene.footer} color={palette.accent2} />
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
