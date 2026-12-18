import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {ramp} from '../kit';
import {SAFE, theme} from '../theme';
import {buildCaptionChunks, getWords} from '../timing';
import type {Scene, SceneAudio} from '../types';

/**
 * Clean lower-third captions for the voice-over.
 * Words are timed from edge-tts word boundaries and the spoken word lights up
 * in the topic accent colour.
 */
export const Captions: React.FC<{
  scene: Scene;
  audio: SceneAudio | undefined;
  accent: string;
}> = ({scene, audio, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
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
  const fontSize = chunkText.length > 30 ? 42 : chunkText.length > 22 ? 45 : 48;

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
        style={{
          maxWidth: 920,
          padding: '16px 30px 18px',
          borderRadius: 28,
          background: 'rgba(5,7,12,0.80)',
          border: '1.5px solid rgba(255,255,255,0.12)',
          boxShadow: '0 14px 40px rgba(0,0,0,0.45)',
          textAlign: 'center',
          fontFamily: theme.fonts.body,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.26,
          letterSpacing: -0.3,
        }}
      >
        {active.words.map((w, i) => {
          const isCurrent = i === current;
          const isSpoken = i < current;
          return (
            <span
              key={`${w.text}-${i}`}
              style={{
                color: isCurrent ? accent : isSpoken ? theme.ink : theme.dim,
                opacity: i > current + 3 ? 0.72 : 1,
                textShadow: isCurrent ? `0 0 22px ${accent}66` : undefined,
              }}
            >
              {w.text}
              {i < active.words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </div>
    </div>
  );
};
