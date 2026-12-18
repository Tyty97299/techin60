import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Captions} from './components/Captions';
import type {Palette} from './theme';
import type {
  ColorCounterConfig,
  DiagramScene,
  EpisodeScript,
  KenBurnsImageScene,
  KineticTextScene as KineticTextSceneType,
  PushInScene as PushInSceneType,
  RgbMixConfig,
  Scene,
  SceneAudio,
  EndCardScene as EndCardSceneType,
} from './types';
import {ColorCounterDiagram} from './scenes/ColorCounterDiagram';
import {EndCardScene} from './scenes/EndCardScene';
import {KenBurnsScene} from './scenes/KenBurnsScene';
import {KineticTextScene} from './scenes/KineticTextScene';
import {PushInScene} from './scenes/PushInScene';
import {RgbMixDiagram} from './scenes/RgbMixDiagram';

/** Assets shown on the end card: the first four image assets of the episode. */
export const getStripAssets = (episode: EpisodeScript): string[] => {
  const out: string[] = [];
  for (const s of episode.scenes) {
    if ('asset' in s && s.asset) out.push(s.asset);
    if ('exitTo' in s && s.exitTo) out.push(s.exitTo);
  }
  return Array.from(new Set(out)).slice(0, 4);
};

/**
 * Renders one scene (the full frame) plus the shared lower-third captions.
 * Runs inside a <Sequence>, so useCurrentFrame() is scene-local.
 */
export const SceneRouter: React.FC<{
  scene: Scene;
  palette: Palette;
  audio: SceneAudio | undefined;
  stripAssets: string[];
}> = ({scene, palette, audio, stripAssets}) => {
  let visual: React.ReactNode = null;
  switch (scene.type) {
    case 'kenBurnsImage':
      visual = <KenBurnsScene scene={scene as KenBurnsImageScene} palette={palette} />;
      break;
    case 'pushIn':
      visual = <PushInScene scene={scene as PushInSceneType} palette={palette} />;
      break;
    case 'diagram': {
      const diagram = scene as DiagramScene;
      visual =
        diagram.diagram === 'rgbMix' ? (
          <RgbMixDiagram scene={diagram} config={diagram.config as RgbMixConfig} palette={palette} />
        ) : (
          <ColorCounterDiagram scene={diagram} config={diagram.config as ColorCounterConfig} palette={palette} />
        );
      break;
    }
    case 'kineticText':
      visual = <KineticTextScene scene={scene as KineticTextSceneType} palette={palette} />;
      break;
    case 'endCard':
      visual = <EndCardScene scene={scene as EndCardSceneType} palette={palette} stripAssets={stripAssets} />;
      break;
    default:
      visual = <AbsoluteFill style={{background: '#05070C'}} />;
  }
  return (
    <AbsoluteFill>
      {visual}
      <Captions scene={scene} audio={audio} accent={palette.accent} />
    </AbsoluteFill>
  );
};
