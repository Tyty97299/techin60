import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandTag, ProgressBar} from './engine/components/Overlays';
import {ensureFonts} from './engine/fonts';
import {clamp} from './engine/kit';
import {getStripAssets, SceneRouter} from './engine/SceneRouter';
import {AUDIO, getPalette, theme} from './engine/theme';
import {getSceneTimings, getTotalFrames} from './engine/timing';
import {EPISODES} from './episodes';

/**
 * Full episode composition: voice-over per scene, ducked music bed, one-shot
 * sound effects, all scenes in order, shared brand tag, progress bar and
 * lower-third captions.
 */
export const EpisodeComposition: React.FC<{slug: string}> = ({slug}) => {
  ensureFonts();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const entry = EPISODES[slug];
  if (!entry) {
    throw new Error(`Unknown episode "${slug}". Add it to src/episodes/index.ts.`);
  }
  const {script, audio} = entry;
  const palette = getPalette(script);
  const timings = getSceneTimings(script, audio);
  const totalFrames = getTotalFrames(script);
  const totalSeconds = totalFrames / fps;
  const stripAssets = getStripAssets(script);
  const t = frame / fps;

  // Speech intervals (seconds) for ducking the music under the voice.
  const speech = timings
    .filter((s) => Boolean(s.audio))
    .map((s) => {
      const start = s.from / fps + (s.audio?.voiceStart ?? 0);
      return [start, start + (s.audio?.duration ?? 0)] as const;
    });

  const musicVolume = (f: number): number => {
    const time = f / fps;
    let dist = Infinity;
    for (const [start, end] of speech) {
      if (time >= start && time <= end) {
        dist = 0;
        break;
      }
      dist = Math.min(dist, Math.abs(time - start), Math.abs(time - end));
    }
    const open = clamp(dist / 0.35, 0, 1);
    const fadeIn = clamp(time / AUDIO.musicFadeIn, 0, 1);
    const fadeOut = clamp((totalSeconds - time) / AUDIO.musicFadeOut, 0, 1);
    return (AUDIO.musicSpeaking + (AUDIO.musicOpen - AUDIO.musicSpeaking) * open) * fadeIn * fadeOut;
  };

  // Hide the corner brand tag on the end card (it has its own big lockup).
  const endCard = timings.find((s) => s.scene.type === 'endCard');
  const onEndCard = endCard ? frame >= endCard.from : false;

  return (
    <AbsoluteFill style={{background: theme.bg}}>
      {timings.map((s) => (
        <Sequence key={s.scene.id} from={s.from} durationInFrames={s.durationInFrames} name={`${s.index + 1}. ${s.scene.id}`}>
          <SceneRouter scene={s.scene} palette={palette} audio={s.audio} stripAssets={stripAssets} captionStyle={script.captionStyle} />
        </Sequence>
      ))}

      {/* voice-over, one clip per scene placed at the scene start (+ voiceStart) */}
      {timings.map((s) =>
        s.audio ? (
          <Sequence
            key={`vo-${s.scene.id}`}
            from={s.from + Math.round((s.audio.voiceStart ?? 0) * fps)}
            layout="none"
            name={`voice: ${s.scene.id}`}
          >
            <Audio src={staticFile(s.audio.audio)} volume={AUDIO.voice} />
          </Sequence>
        ) : null,
      )}

      {/* one-shot sound effects declared in the episode script */}
      {timings.flatMap((s) =>
        (s.scene.sfx ?? []).map((cue, i) => (
          <Sequence key={`sfx-${s.scene.id}-${i}`} from={s.from + Math.round(cue.at * fps)} layout="none" name={`sfx: ${cue.name}`}>
            <Audio src={staticFile(`sfx/${cue.name}.wav`)} volume={cue.volume ?? AUDIO.sfxDefault[cue.name] ?? 0.3} />
          </Sequence>
        )),
      )}

      {/* background music bed, ducked under the voice */}
      <Audio src={staticFile('music/techin60-bed.wav')} volume={musicVolume} />

      {!onEndCard ? <BrandTag palette={palette} episodeNumber={script.episodeNumber} /> : null}
      <ProgressBar palette={palette} />
    </AbsoluteFill>
  );
};
