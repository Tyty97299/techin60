import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Captions} from './components/Captions';
import {ViralCaptions} from './components/ViralCaptions';
import {LookLayer} from './components/LookLayer';
import {PopCaptions} from './components/PopCaptions';
import {PunchWords} from './components/PunchWords';
import type {Palette} from './theme';
import type {
  Cartoon3DScene as Cartoon3DSceneType,
  CartoonScene as CartoonSceneType,
  ColorCounterConfig,
  DiagramScene,
  EpisodeScript,
  KenBurnsImageScene,
  KineticTextScene as KineticTextSceneType,
  PixelArtScene as PixelArtSceneType,
  PushInScene as PushInSceneType,
  RgbMixConfig,
  Scene,
  SceneAudio,
  Story3DScene as Story3DSceneType,
  EndCardScene as EndCardSceneType,
  TerminalScene as TerminalSceneType,
  WaveBitsConfig,
} from './types';
import {Cartoon3DScene} from './scenes/Cartoon3DScene';
import {CartoonEndCard} from './scenes/CartoonEndCard';
import {CartoonScene} from './scenes/CartoonScene';
import {ColorCounterDiagram} from './scenes/ColorCounterDiagram';
import {EndCardScene} from './scenes/EndCardScene';
import {KenBurnsScene} from './scenes/KenBurnsScene';
import {KineticTextScene} from './scenes/KineticTextScene';
import {PixelArtScene} from './scenes/PixelArtScene';
import {PushInScene} from './scenes/PushInScene';
import {RgbMixDiagram} from './scenes/RgbMixDiagram';
import {TerminalScene} from './scenes/TerminalScene';
import {WaveBitsDiagram} from './scenes/WaveBitsDiagram';
import {Story3DScene} from './story3d/Story3DScene';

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
 * Renders one scene (the full frame) plus the shared captions
 * (clean lower-third by default, big pop captions, or none).
 * Runs inside a <Sequence>, so useCurrentFrame() is scene-local.
 */
export const SceneRouter: React.FC<{
  scene: Scene;
  palette: Palette;
  audio: SceneAudio | undefined;
  stripAssets: string[];
  captionStyle?: 'lowerThird' | 'pop' | 'none' | 'viral';
}> = ({scene, palette, audio, stripAssets, captionStyle = 'lowerThird'}) => {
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
        ) : diagram.diagram === 'waveBits' ? (
          <WaveBitsDiagram scene={diagram} config={diagram.config as WaveBitsConfig} palette={palette} />
        ) : (
          <ColorCounterDiagram scene={diagram} config={diagram.config as ColorCounterConfig} palette={palette} />
        );
      break;
    }
    case 'pixelArt':
      visual = <PixelArtScene scene={scene as PixelArtSceneType} palette={palette} />;
      break;
    case 'cartoon3d':
      visual = <Cartoon3DScene scene={scene as Cartoon3DSceneType} palette={palette} />;
      break;
    case 'terminal':
      visual = <TerminalScene scene={scene as TerminalSceneType} palette={palette} />;
      break;
    case 'cartoon':
      visual = <CartoonScene scene={scene as CartoonSceneType} palette={palette} />;
      break;
    case 'story3d':
      visual = <Story3DScene scene={scene as Story3DSceneType} palette={palette} />;
      break;
    case 'kineticText':
      visual = <KineticTextScene scene={scene as KineticTextSceneType} palette={palette} />;
      break;
    case 'endCard':
      visual =
        (scene as EndCardSceneType).variant === 'cartoon' ? (
          <CartoonEndCard scene={scene as EndCardSceneType} palette={palette} />
        ) : (
          <EndCardScene scene={scene as EndCardSceneType} palette={palette} stripAssets={stripAssets} />
        );
      break;
    default:
      visual = <AbsoluteFill style={{background: '#05070C'}} />;
  }
  return (
    <LookLayer look={scene.look}>
      <AbsoluteFill>
        {visual}
        {scene.punchWords?.length ? <PunchWords words={scene.punchWords} accent={palette.accent} /> : null}
        {captionStyle === 'pop' ? (
          <PopCaptions scene={scene} audio={audio} accent={palette.accent} />
        ) : captionStyle === 'viral' ? (
          scene.type === 'story3d' && (scene as Story3DSceneType).end ? null : (
            <ViralCaptions scene={scene} audio={audio} accent={palette.accent} />
          )
        ) : captionStyle === 'none' ? null : scene.type === 'story3d' && (scene as Story3DSceneType).end ? null : (
          // Story PART 1 lockup already shows the comment prompt in big type: no duplicate caption.
          <Captions scene={scene} audio={audio} accent={palette.accent} />
        )}
      </AbsoluteFill>
    </LookLayer>
  );
};
