import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraImage, DEFAULT_ASSET_SIZE} from '../components/CameraImage';
import {Shade} from '../components/Overlays';
import {clamp, easeInOut, lerp, ramp} from '../kit';
import type {Palette} from '../theme';
import {theme, VIDEO} from '../theme';
import type {PushInScene as PushInSceneType} from '../types';

/**
 * (b) Push-in zoom toward a focus point, like diving into the monitor screen.
 * Optional: cross-fade + zoom-out into the next image (exitTo) so the cut feels
 * like one continuous camera move.
 */
export const PushInScene: React.FC<{scene: PushInSceneType; palette: Palette}> = ({scene, palette}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const total = Math.max(1, Math.round(scene.seconds * fps));
  const zoomEnds = Math.round(clamp(scene.zoomEndsAt ?? 0.74, 0.2, 1) * total);
  const p = clamp(frame / zoomEnds, 0, 1);
  const eased = easeInOut(p);
  const fromZoom = scene.fromZoom ?? 1.1;
  const toZoom = scene.toZoom ?? 7.5;
  // Exponential zoom feels like a constant-speed camera move.
  const zoom = fromZoom * Math.pow(toZoom / fromZoom, eased);
  const {x: fx, y: fy} = scene.focus;
  const blur = clamp((zoom - 2.2) * 1.15, 0, 10) * ramp(eased, 0.15, 0.9);
  const brightness = 1 - 0.3 * ramp(zoom, 3.5, toZoom);

  // Exit cross-fade into the next shot.
  const exitBlend = scene.exitTo ? clamp(scene.exitBlend ?? 0.3, 0.05, 0.6) : 0;
  const exitStart = total - Math.round(exitBlend * total);
  const exitP = scene.exitTo ? ramp(frame, exitStart, total - 2, easeInOut) : 0;
  const exitZoom = lerp(1.6, 1.04, exitP);

  // Reticle on the target while the camera is still wide.
  const size = scene.assetSize ?? DEFAULT_ASSET_SIZE;
  const imgW = VIDEO.width * fromZoom;
  const imgH = VIDEO.width * (size[1] / size[0]) * fromZoom;
  const reticleX = VIDEO.width / 2 + (fx - 0.5) * imgW;
  const reticleY = VIDEO.height / 2 + (fy - 0.5) * imgH;
  const reticleIn = spring({frame: frame - 2, fps, config: {damping: 13, stiffness: 180, mass: 0.6}});
  const reticleOut = 1 - ramp(p, 0.0, 0.14);
  const reticleOpacity = clamp(reticleIn * 1.3, 0, 1) * reticleOut;

  return (
    <AbsoluteFill style={{background: '#05070C', overflow: 'hidden'}}>
      <CameraImage
        src={scene.asset}
        size={scene.assetSize}
        zoom={zoom}
        fx={fx}
        fy={fy}
        blur={blur}
        brightness={brightness}
        opacity={1 - 0.3 * exitP}
      />
      {scene.exitTo ? (
        <AbsoluteFill style={{opacity: exitP}}>
          <CameraImage
            src={scene.exitTo}
            zoom={exitZoom}
            fx={0.5}
            fy={0.5}
            brightness={lerp(0.55, 1, exitP)}
          />
        </AbsoluteFill>
      ) : null}
      <Shade top={0.3} bottom={0.55} vignette={0.28} />

      {reticleOpacity > 0.01 ? (
        <div style={{position: 'absolute', inset: 0, opacity: reticleOpacity}}>
          <div
            style={{
              position: 'absolute',
              left: reticleX - 150,
              top: reticleY - 120,
              width: 300,
              height: 240,
              transform: `scale(${1.35 - 0.35 * reticleIn}) rotate(${(1 - reticleIn) * 3}deg)`,
            }}
          >
            {[
              {left: 0, top: 0, borderLeft: true, borderTop: true},
              {right: 0, top: 0, borderRight: true, borderTop: true},
              {left: 0, bottom: 0, borderLeft: true, borderBottom: true},
              {right: 0, bottom: 0, borderRight: true, borderBottom: true},
            ].map((c, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: 58,
                  height: 58,
                  left: c.left,
                  right: c.right,
                  top: c.top,
                  bottom: c.bottom,
                  borderLeft: c.borderLeft ? `7px solid ${palette.accent}` : undefined,
                  borderRight: c.borderRight ? `7px solid ${palette.accent}` : undefined,
                  borderTop: c.borderTop ? `7px solid ${palette.accent}` : undefined,
                  borderBottom: c.borderBottom ? `7px solid ${palette.accent}` : undefined,
                  filter: `drop-shadow(0 0 12px ${palette.accent}88)`,
                }}
              />
            ))}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 22,
                height: 22,
                marginLeft: -11,
                marginTop: -11,
                borderRadius: 11,
                background: palette.accent,
                boxShadow: `0 0 0 8px ${palette.accent}33, 0 0 26px ${palette.accent}`,
              }}
            />
          </div>
          {scene.reticleLabel ? (
            <div
              style={{
                position: 'absolute',
                left: reticleX,
                top: reticleY - 196,
                transform: 'translate(-50%, -50%)',
                padding: '10px 26px 12px',
                borderRadius: 16,
                background: palette.accent,
                color: '#05070C',
                fontFamily: theme.fonts.display,
                fontSize: 40,
                letterSpacing: 2,
                whiteSpace: 'nowrap',
                lineHeight: 1,
                boxShadow: '0 12px 34px rgba(0,0,0,0.5)',
              }}
            >
              {scene.reticleLabel}
            </div>
          ) : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
