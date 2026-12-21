import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {ramp} from '../kit';
import {SAFE, theme} from '../theme';
import {buildCaptionChunks, getWords} from '../timing';
import type {Scene, SceneAudio} from '../types';

const INK = '#12203A';

/**
 * Big, high-contrast lower-third captions (min 48 px, thick 6 px dark outline
 * on every word). Pure view in time `t` so the sanity checker can measure the
 * real caption box on every frame.
 */
export const CaptionsView: React.FC<{
  scene: Scene;
  audio: SceneAudio | undefined;
  accent: string;
  t: number;
}> = ({scene, audio, accent, t}) => {
  const voiceStart = audio?.voiceStart ?? scene.voiceStart ?? 0.25;
  const chunks = React.useMemo(() => buildCaptionChunks(getWords(scene, audio)), [scene, audio]);

  if (!audio) {
    return null;
  }
  const hardEnd = scene.seconds - 0.04;
  const active = chunks.find(
    (c) => t >= voiceStart + c.start - 0.14 && t <= Math.min(hardEnd, voiceStart + c.end + 0.42),
  );
  if (!active) {
    return null;
  }
  const appear = voiceStart + active.start - 0.14;
  const disappear = Math.min(hardEnd, voiceStart + active.end + 0.42);
  const opacity = ramp(t, appear, appear + 0.1) * (1 - ramp(t, disappear - 0.1, disappear));
  const chunkText = active.words.map((w) => w.text).join(' ');
  const fontSize = chunkText.length > 34 ? 48 : chunkText.length > 26 ? 50 : 54;

  // Index of the word being spoken right now (-1 before the first word).
  let current = -1;
  active.words.forEach((w, i) => {
    if (t >= voiceStart + w.start - 0.04) {
      current = i;
    }
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE.left,
        right: SAFE.right,
        bottom: SAFE.bottom,
        display: 'flex',
        justifyContent: 'center',
        opacity,
      }}
    >
      <div
        data-sanity="1"
        data-caption="1"
        data-font={fontSize}
        style={{
          maxWidth: 936,
          boxSizing: 'border-box',
          padding: '18px 28px 22px',
          borderRadius: 34,
          background: '#FFFDF7',
          border: `6px solid ${INK}`,
          boxShadow: '0 10px 0 rgba(18,32,58,0.26)',
          textAlign: 'center',
          fontFamily: theme.fonts.body,
          fontWeight: 900,
          fontSize,
          lineHeight: 1.18,
          letterSpacing: -0.2,
        }}
      >
        {active.words.map((w, i) => {
          const isCurrent = i === current;
          const isSpoken = i < current;
          return (
            <span
              key={`${w.text}-${i}`}
              style={{
                display: 'inline-block',
                margin: '0 0.17em',
                color: isCurrent ? '#FFFFFF' : isSpoken ? accent : '#FFFFFF',
                WebkitTextStroke: isCurrent ? '5px #12203A' : '6px #12203A',
                paintOrder: 'stroke fill',
                ...(isCurrent
                  ? {background: INK, borderRadius: 14, padding: '0 10px 2px'}
                  : {}),
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Remotion wrapper: reads the current frame. */
export const Captions: React.FC<{
  scene: Scene;
  audio: SceneAudio | undefined;
  accent: string;
}> = ({scene, audio, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <CaptionsView scene={scene} audio={audio} accent={accent} t={frame / fps} />;
};
