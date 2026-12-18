import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraImage} from '../components/CameraImage';
import {CalloutLayer, StatOverlay} from '../components/Callouts';
import {KineticHeadline} from '../components/KineticHeadline';
import {Shade} from '../components/Overlays';
import {lerp} from '../kit';
import type {Palette} from '../theme';
import type {KenBurnsImageScene} from '../types';

/** (a) Full-screen image with a slow Ken Burns zoom / pan toward a focus point. */
export const KenBurnsScene: React.FC<{scene: KenBurnsImageScene; palette: Palette}> = ({scene, palette}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const total = Math.max(1, Math.round(scene.seconds * fps) - 1);
  const p = Math.min(1, Math.max(0, frame / total));
  const zoom = lerp(scene.fromZoom ?? 1.04, scene.toZoom ?? 1.16, p);
  const from = scene.fromFocus ?? {x: 0.5, y: 0.5};
  const to = scene.toFocus ?? from;
  const fx = lerp(from.x, to.x, p);
  const fy = lerp(from.y, to.y, p);
  const hasOverlayText = Boolean(scene.headline || scene.stat);
  const topShade = scene.topShade ?? hasOverlayText;
  const tilt = scene.tilt3d;
  const ry = tilt ? lerp(tilt.fromRotateY, tilt.toRotateY, p) : 0;
  const rx = tilt ? lerp(tilt.fromRotateX ?? 0, tilt.toRotateX ?? 0, p) : 0;
  const tz = tilt ? lerp(tilt.fromZ ?? 0, tilt.toZ ?? 0, p) : 0;

  return (
    <AbsoluteFill style={{background: '#05070C', overflow: 'hidden', perspective: tilt ? 1500 : undefined}}>
      <AbsoluteFill
        style={
          tilt
            ? {
                transform: `rotateY(${ry}deg) rotateX(${rx}deg) translateZ(${tz}px) scale(1.2)`,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
      >
        <CameraImage src={scene.asset} size={scene.assetSize} zoom={zoom} fx={fx} fy={fy} />
      </AbsoluteFill>
      <Shade top={topShade ? 0.82 : 0.18} bottom={0.72} vignette={0.3} />
      {scene.headline ? (
        <KineticHeadline config={scene.headline} accent={palette.accent} accent2={palette.accent2} top={270} />
      ) : null}
      {scene.stat ? <StatOverlay stat={scene.stat} accent={palette.accent} accent2={palette.accent2} top={255} /> : null}
      {scene.callouts?.length ? <CalloutLayer callouts={scene.callouts} accent={palette.accent} accent2={palette.accent2} /> : null}
    </AbsoluteFill>
  );
};
