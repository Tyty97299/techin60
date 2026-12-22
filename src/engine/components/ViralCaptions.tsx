import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SAFE, theme} from '../theme';
import {getWords} from '../timing';
import type {Scene, SceneAudio, WordTiming} from '../types';

const INK = '#081020';
const YELLOW = '#FFE14D';

const normWord = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '');
const clean = (w: string) => w.replace(/[“”"]/g, '');

type Chunk = {words: WordTiming[]; start: number; end: number};

/** Group words into caption chunks of 1 to 3 words; never cut a sentence in half. */
const buildViralChunks = (words: WordTiming[]): Chunk[] => {
  const out: Chunk[] = [];
  let cur: WordTiming[] = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    cur.push(w);
    const endsSentence = /[.!?][”"')]*$/.test(w.text);
    const next = words[i + 1];
    if (endsSentence || cur.length >= 3 || !next) {
      out.push({words: cur, start: cur[0].start, end: cur[cur.length - 1].end});
      cur = [];
    }
  }
  return out;
};

/**
 * Viral "In this town..." captions: small lower-third word groups (1 to 3
 * words), heavy ink outline, no card, the stressed key word in yellow, and the
 * word being spoken pops in sync with the voice.
 */
export const ViralCaptionsView: React.FC<{
  scene: Scene;
  audio: SceneAudio | undefined;
  accent: string;
  t: number;
  keyWord?: string;
}> = ({scene, audio, t, keyWord}) => {
  const voiceStart = audio?.voiceStart ?? scene.voiceStart ?? 0.25;
  const chunks = React.useMemo(() => buildViralChunks(getWords(scene, audio)), [scene, audio]);
  if (!audio) return null;
  const hardEnd = scene.seconds - 0.03;
  const activeIdx = chunks.findIndex((c, i) => {
    const nextStart = i + 1 < chunks.length ? chunks[i + 1].start : Infinity;
    return t >= voiceStart + c.start - 0.08 && t < Math.min(hardEnd, voiceStart + nextStart - 0.04);
  });
  if (activeIdx < 0) return null;
  const active = chunks[activeIdx];
  const appear = voiceStart + active.start - 0.08;
  const nextStart = activeIdx + 1 < chunks.length ? voiceStart + chunks[activeIdx + 1].start - 0.08 : hardEnd;
  const opacity = Math.min(1, Math.max(0, (t - appear) / 0.07)) * Math.min(1, Math.max(0, (Math.min(hardEnd, nextStart) - t) / 0.06));
  const textLen = active.words.map((w) => clean(w.text)).join(' ').length;
  const longest = Math.max(...active.words.map((w) => clean(w.text).length));
  const fontSize = longest > 11 || textLen > 19 ? 52 : active.words.length >= 3 || textLen > 12 ? 58 : 66;
  const key = keyWord ? normWord(keyWord) : '';
  const pop = Math.min(1, (t - appear) / 0.12);
  const enter = 0.86 + 0.14 * (1 - Math.pow(1 - pop, 3));

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE.left,
        right: SAFE.right,
        bottom: SAFE.bottom + 6,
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
          maxWidth: 940,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          columnGap: '0.5em',
          rowGap: 2,
          transform: `scale(${enter})`,
          transformOrigin: 'center bottom',
          textAlign: 'center',
          fontFamily: theme.fonts.body,
          fontWeight: 900,
          fontSize,
          lineHeight: 1.06,
          letterSpacing: -0.4,
          textTransform: 'uppercase',
        }}
      >
        {active.words.map((w, i) => {
          const spoken = t >= voiceStart + w.start - 0.05;
          const isCurrent = spoken && (i === active.words.length - 1 || t < voiceStart + (active.words[i + 1]?.start ?? Infinity));
          const isKey = key.length > 0 && normWord(w.text) === key;
          return (
            <span
              key={`${w.text}-${i}`}
              style={{
                display: 'inline-block',
                color: isKey ? YELLOW : '#FFFFFF',
                opacity: spoken ? 1 : 0.28,
                transform: isCurrent ? 'scale(1.08) translateY(-2px)' : 'scale(1)',
                WebkitTextStroke: `${isKey ? 10 : 9}px ${INK}`,
                paintOrder: 'stroke fill',
                textShadow: '0 7px 0 rgba(2,6,16,0.55)',
              }}
            >
              {clean(w.text)}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Remotion wrapper: reads the current frame. */
export const ViralCaptions: React.FC<{
  scene: Scene;
  audio: SceneAudio | undefined;
  accent: string;
}> = ({scene, audio, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <ViralCaptionsView scene={scene} audio={audio} accent={accent} t={frame / fps} keyWord={scene.keyWord} />;
};
