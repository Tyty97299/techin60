import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp} from '../kit';
import {SAFE, theme} from '../theme';
import {getWords} from '../timing';
import type {Scene, SceneAudio, WordTiming} from '../types';

const HOT = /(\d|\$|%)|^(NOT|NEVER|ZERO|ONE|TWO|THREE|ALL|EVERY|WRONG|REAL|FREE|DAY|SECOND|SECONDS|NO|YES)$/i;

type Chunk = {words: WordTiming[]; start: number; end: number};

/**
 * Big word-by-word pop captions: 1-3 words at a time, slammed in with a
 * spring, thick dark outline, key words in the accent colour. A caption
 * experiment for the batch.
 */
export const PopCaptions: React.FC<{
  scene: Scene;
  audio: SceneAudio | undefined;
  accent: string;
}> = ({scene, audio, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const voiceStart = audio?.voiceStart ?? scene.voiceStart ?? 0.25;
  const words = React.useMemo(() => getWords(scene, audio), [scene, audio]);
  const chunks = React.useMemo<Chunk[]>(() => {
    const out: Chunk[] = [];
    let cur: WordTiming[] = [];
    const flush = () => {
      if (cur.length) out.push({words: cur, start: cur[0].start, end: cur[cur.length - 1].end});
      cur = [];
    };
    for (const w of words) {
      const next = [...cur, w];
      const span = next[next.length - 1].end - next[0].start;
      const len = next.reduce((n, x) => n + x.text.length, 0);
      if (cur.length && (next.length > 2 || span > 0.95 || len > 13)) {
        flush();
        cur = [w];
      } else {
        cur = next;
      }
    }
    flush();
    return out;
  }, [words]);

  if (!audio || !chunks.length) return null;
  const hardEnd = scene.seconds - 0.02;
  const active = chunks.find(
    (c) => t >= voiceStart + c.start - 0.08 && t <= Math.min(hardEnd, voiceStart + c.end + 0.14),
  );
  if (!active) return null;
  const appear = voiceStart + active.start - 0.06;
  const disappear = Math.min(hardEnd, voiceStart + active.end + 0.14);
  const out = 1 - clamp((t - (disappear - 0.09)) / 0.09, 0, 1);

  return (
    <div
      data-sanity="1"
      style={{
        position: 'absolute',
        left: 46,
        right: 46,
        bottom: SAFE.bottom - 10,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'flex-end',
        gap: '0px 26px',
        opacity: out,
      }}
    >
      {active.words.map((w, i) => {
        const s = spring({
          frame: frame - Math.round((voiceStart + w.start - 0.06) * fps),
          fps,
          config: {damping: 11, stiffness: 220, mass: 0.55},
        });
        const scale = 0.42 + 0.58 * s;
        const rot = (1 - s) * (i % 2 === 0 ? -7 : 7);
        const hot = HOT.test(w.text.replace(/[^a-zA-Z0-9$%]/g, ''));
        const size = w.text.length > 11 ? 96 : 124;
        return (
          <span
            key={`${w.text}-${i}`}
            style={{
              display: 'inline-block',
              fontFamily: theme.fonts.display,
              fontSize: size,
              lineHeight: 1.04,
              letterSpacing: 1,
              textTransform: 'uppercase',
              color: hot ? accent : '#FFFDF7',
              opacity: clamp(s * 1.8, 0, 1),
              transform: `scale(${scale}) rotate(${rot}deg)`,
              transformOrigin: '50% 85%',
              textShadow:
                '0 6px 0 #12203A, 0 -6px 0 #12203A, 6px 0 0 #12203A, -6px 0 0 #12203A, 5px 5px 0 #12203A, -5px 5px 0 #12203A, 5px -5px 0 #12203A, -5px -5px 0 #12203A, 0 16px 0 rgba(18,32,58,0.35)',
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
