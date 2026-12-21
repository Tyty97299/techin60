import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandTag, ProgressBar} from './engine/components/Overlays';
import {ensureFonts} from './engine/fonts';
import {getStripAssets, SceneRouter} from './engine/SceneRouter';
import {AUDIO, getPalette, theme} from './engine/theme';
import {getSceneTimings} from './engine/timing';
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
  const stripAssets = getStripAssets(script);

  // Hide the corner brand tag on the end card (it has its own big lockup).
  // Story episodes ("In this town...") keep the frame clean: no corner tag.
  const isStory = script.niche === 'in-this-town';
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

      {/* No background music bed: voice-first mix with SFX only. */}

      {!onEndCard && !isStory ? <BrandTag palette={palette} episodeNumber={script.episodeNumber} /> : null}
      <ProgressBar palette={palette} />
    </AbsoluteFill>
  );
};
