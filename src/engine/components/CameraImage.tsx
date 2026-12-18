import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp} from '../kit';
import {VIDEO} from '../theme';

export type AssetSize = [number, number];
export const DEFAULT_ASSET_SIZE: AssetSize = [752, 1392];

/**
 * A full-bleed image with a virtual camera.
 * (fx, fy) is the image point (0..1) that sits in the centre of the frame at
 * the given zoom (1 = image covers the frame).
 */
export const CameraImage: React.FC<{
  src: string;
  size?: AssetSize;
  zoom: number;
  fx: number;
  fy: number;
  blur?: number;
  brightness?: number;
  saturate?: number;
  opacity?: number;
}> = ({src, size = DEFAULT_ASSET_SIZE, zoom, fx, fy, blur = 0, brightness = 1, saturate = 1, opacity = 1}) => {
  const baseW = VIDEO.width;
  const baseH = baseW * (size[1] / size[0]);
  // Make sure the image always covers the frame, whatever the aspect ratio.
  const minZoom = Math.max(VIDEO.width / baseW, VIDEO.height / baseH, 1);
  const z = Math.max(zoom, minZoom);
  const W = baseW * z;
  const H = baseH * z;
  const left = W <= VIDEO.width ? (VIDEO.width - W) / 2 : clamp(VIDEO.width / 2 - fx * W, VIDEO.width - W, 0);
  const top = H <= VIDEO.height ? (VIDEO.height - H) / 2 : clamp(VIDEO.height / 2 - fy * H, VIDEO.height - H, 0);
  const filters: string[] = [];
  if (blur > 0.01) filters.push(`blur(${blur.toFixed(2)}px)`);
  if (brightness !== 1) filters.push(`brightness(${brightness.toFixed(3)})`);
  if (saturate !== 1) filters.push(`saturate(${saturate.toFixed(3)})`);
  return (
    <Img
      src={staticFile(src)}
      style={{
        position: 'absolute',
        left,
        top,
        width: W,
        height: H,
        maxWidth: 'none',
        opacity,
        filter: filters.length ? filters.join(' ') : undefined,
        willChange: 'transform, filter',
      }}
    />
  );
};
