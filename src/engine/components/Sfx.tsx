import React from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import {AUDIO} from '../theme';

/** One-shot sound effect placed `at` seconds after the parent sequence starts. */
export const Sfx: React.FC<{at: number; name: string; volume?: number}> = ({at, name, volume}) => {
  const {fps} = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(at * fps))} layout="none">
      <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume ?? AUDIO.sfxDefault[name] ?? 0.3} />
    </Sequence>
  );
};
