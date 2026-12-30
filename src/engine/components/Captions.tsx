import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {ramp} from '../kit';
import {SAFE, theme} from '../theme';
import {buildCaptionChunks, getWords} from '../timing';
import type {Scene, SceneAudio} from '../types';

const INK = '#12203A';

const normWord = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '');
const NUM_TOKEN = /^(\d[\d,]*|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand)$/;

/**
 * Big, high-contrast lower-third captions (min 48 px, thick 6 px dark outline
 * on every word). Chunks follow whole clauses so no word is ever cut from its
 * clause, the key word stays in the accent colour, and the last clause holds
 * until the scene ends. Pure view in time `t` so the sanity checker measures
 * the real caption box.
 */
export const CaptionsView: React.FC<{
  scene: Scene;
  audio: SceneAudio | undefined;
  accent: string;
  t: number;
  keyWord?: string;
}> = ({scene, audio, accent, t, keyWord}) => {
  const voiceStart = audio?.voiceStart ?? scene.voiceStart ?? 0.25;
  const chunks = React.useMemo(() => buildCaptionChunks(getWords(scene, audio)), [scene, audio]);

  if (!audio) {
    return null;
  }
  const hardEnd = scene.seconds - 0.04;
  const activeIdx = chunks.findIndex(
    (c) => t >= voiceStart + c.start - 0.14 && t <= Math.min(hardEnd, voiceStart + c.end + 0.42),
  );
  const active = activeIdx >= 0 ? chunks[activeIdx] : undefined;
  if (!active) {
    return null;
  }
  const isLast = activeIdx === chunks.length - 1;
  const appear = voiceStart + active.start - 0.14;
  const disappear = isLast ? hardEnd : Math.min(hardEnd, voiceStart + active.end + 0.42);
  const opacity = ramp(t, appear, appear + 0.1) * (isLast ? 1 : 1 - ramp(t, disappear - 0.1, disappear));
  const chunkText = active.words.map((w) => w.text).join(' ');
  // Whole clause stays on one card: fewer lines get 54 px, longer clauses step down to 48 px.
  const fontSize = chunkText.length > 66 ? 48 : chunkText.length > 52 ? 50 : chunkText.length > 36 ? 52 : 54;
  const key = keyWord ? normWord(keyWord) : '';
  const names = (scene.captionNames || []).map(normWord);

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
          const nw = normWord(w.text);
          const isKey = key.length > 0 && nw === key;
          const isName = names.includes(nw);
          const isNum = NUM_TOKEN.test(nw);
          const isAccent = isKey || isName || isNum;
          return (
            <span
              key={`${w.text}-${i}`}
              style={{
                display: 'inline-block',
                margin: '0 0.17em',
                color: isAccent ? accent : '#FFFFFF',
                WebkitTextStroke: isAccent ? '6px #081020' : isCurrent ? '5px #12203A' : '6px #12203A',
                paintOrder: 'stroke fill',
                ...(isKey
                  ? {padding: '0 8px 2px', transform: 'scale(1.08)', textShadow: '0 3px 0 rgba(8,16,32,0.4)'}
                  : isCurrent
                    ? {background: INK, borderRadius: 14, padding: '0 10px 2px'}
                    : isAccent
                      ? {padding: '0 4px 2px'}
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
  return <CaptionsView scene={scene} audio={audio} accent={accent} t={frame / fps} keyWord={scene.keyWord} />;
};
