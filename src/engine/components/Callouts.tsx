import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp} from '../kit';
import {theme, VIDEO} from '../theme';
import type {CalloutConfig, StatConfig} from '../types';
import {fmtInt} from '../kit';

/** Animated callout labels, pointer lines and highlight rings drawn over a scene. */
export const CalloutLayer: React.FC<{callouts: CalloutConfig[]; accent: string; accent2: string}> = ({
  callouts,
  accent,
  accent2,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      {callouts.map((c, i) => {
        const startFrame = Math.round((c.startAt ?? 0.5) * fps);
        const s = spring({frame: frame - startFrame, fps, config: {damping: 12, stiffness: 190, mass: 0.6}});
        if (frame < startFrame - 2) {
          return null;
        }
        const color = c.color ?? accent;
        const cx = c.x * VIDEO.width;
        const cy = c.y * VIDEO.height;
        const radius = c.radius ?? 0;
        const labelY = c.position === 'below' ? cy + radius + 76 : cy - radius - 78;
        const target = c.pointerTo ? {x: c.pointerTo.x * VIDEO.width, y: c.pointerTo.y * VIDEO.height} : null;
        return (
          <React.Fragment key={`${c.label}-${i}`}>
            {radius > 0 ? (
              <div
                style={{
                  position: 'absolute',
                  left: cx - radius,
                  top: cy - radius,
                  width: radius * 2,
                  height: radius * 2,
                  borderRadius: '50%',
                  border: `5px solid ${color}`,
                  boxShadow: `0 0 0 4px rgba(5,7,12,0.55), 0 0 34px ${color}AA, inset 0 0 24px ${color}55`,
                  opacity: clamp(s * 1.3, 0, 1),
                  transform: `scale(${1.5 - 0.5 * s})`,
                }}
              />
            ) : null}
            {target ? (
              <svg
                width={VIDEO.width}
                height={VIDEO.height}
                style={{position: 'absolute', left: 0, top: 0, opacity: clamp(s * 1.3, 0, 1)}}
              >
                <line
                  x1={cx}
                  y1={labelY + 12}
                  x2={target.x}
                  y2={target.y - 8}
                  stroke={color}
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeDasharray="2 16"
                />
                <circle cx={target.x} cy={target.y} r={16} fill={color} stroke="rgba(5,7,12,0.8)" strokeWidth={5} />
              </svg>
            ) : null}
            <div
              style={{
                position: 'absolute',
                left: cx,
                top: labelY,
                transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * s})`,
                opacity: clamp(s * 1.3, 0, 1),
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <div
                style={{
                  padding: '8px 24px 10px',
                  borderRadius: 16,
                  background: 'rgba(5,7,12,0.86)',
                  border: `3px solid ${color}`,
                  color: theme.ink,
                  fontFamily: theme.fonts.display,
                  fontSize: 46,
                  letterSpacing: 1.5,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  boxShadow: `0 10px 34px rgba(0,0,0,0.5)`,
                }}
              >
                {c.label}
              </div>
              {c.sub ? (
                <div
                  style={{
                    padding: '5px 18px 7px',
                    borderRadius: 12,
                    background: 'rgba(5,7,12,0.82)',
                    color: accent2,
                    fontFamily: theme.fonts.body,
                    fontWeight: 800,
                    fontSize: 30,
                    letterSpacing: 2,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {c.sub}
                </div>
              ) : null}
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

/** Animated number counter used for big stats (e.g. 8,294,400 pixels on a 4K screen). */
export const StatOverlay: React.FC<{stat: StatConfig; accent: string; accent2: string; top?: number}> = ({
  stat,
  accent,
  accent2,
  top = 250,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const startFrame = Math.round((stat.startAt ?? 0.5) * fps);
  const countFrames = Math.max(1, Math.round((stat.countSeconds ?? 1.6) * fps));
  const s = spring({frame: frame - startFrame, fps, config: {damping: 14, stiffness: 160, mass: 0.7}});
  if (frame < startFrame - 2) {
    return null;
  }
  const progress = clamp((frame - startFrame) / countFrames, 0, 1);
  // ease-out so the number decelerates into its final value
  const eased = 1 - Math.pow(1 - progress, 3);
  const value = Math.round(eased * stat.value);
  const landed = progress >= 1;
  const pop = landed ? 1 + 0.05 * Math.exp(-(frame - startFrame - countFrames) / 5) : 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: 40,
        right: 40,
        top,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity: clamp(s * 1.3, 0, 1),
        transform: `translateY(${(1 - s) * 40}px)`,
      }}
    >
      <div
        style={{
          padding: '10px 26px 12px',
          borderRadius: 999,
          background: accent,
          color: '#05070C',
          fontFamily: theme.fonts.body,
          fontWeight: 900,
          fontSize: 30,
          letterSpacing: 4,
          lineHeight: 1,
        }}
      >
        {stat.kicker}
      </div>
      <div
        style={{
          marginTop: 8,
          fontFamily: theme.fonts.display,
          fontSize: 170,
          lineHeight: 1.05,
          color: theme.ink,
          letterSpacing: 2,
          fontVariantNumeric: 'tabular-nums',
          textShadow: '0 12px 50px rgba(0,0,0,0.75)',
          transform: `scale(${pop})`,
          WebkitTextStroke: '2px rgba(5,7,12,0.4)',
        }}
      >
        {fmtInt(value)}
      </div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}>
        <div
          style={{
            fontFamily: theme.fonts.display,
            fontSize: 84,
            lineHeight: 1,
            color: accent,
            letterSpacing: 3,
            textShadow: '0 8px 34px rgba(0,0,0,0.7)',
          }}
        >
          {stat.label}
        </div>
        {stat.note ? (
          <div
            style={{
              fontFamily: theme.fonts.mono,
              fontWeight: 700,
              fontSize: 36,
              color: accent2,
              padding: '6px 16px',
              borderRadius: 12,
              background: 'rgba(5,7,12,0.78)',
              border: `2px solid ${accent2}55`,
            }}
          >
            {stat.note}
          </div>
        ) : null}
      </div>
    </div>
  );
};
