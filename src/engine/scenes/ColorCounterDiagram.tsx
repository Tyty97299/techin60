import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandBackdrop, Kicker} from '../components/Overlays';
import {Sfx} from '../components/Sfx';
import {clamp, easeOut, fmtInt, ramp} from '../kit';
import type {Palette} from '../theme';
import {theme} from '../theme';
import type {ColorCounterConfig, DiagramScene} from '../types';

const CHANNELS = [
  {key: 'R', name: 'RED', color: '#FF4D5C', x: 250},
  {key: 'G', name: 'GREEN', color: '#3BF07A', x: 540},
  {key: 'B', name: 'BLUE', color: '#5E93FF', x: 830},
] as const;

/**
 * (c) Code-drawn number / bar counter:
 * 3 bars count 0 -> 256, then 256 x 256 x 256 rolls up to 16,777,216 colours.
 */
export const ColorCounterDiagram: React.FC<{scene: DiagramScene; config: ColorCounterConfig; palette: Palette}> = ({
  scene,
  config,
  palette,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const barsStart = config.barsStart ?? 0.4;
  const barGrow = 0.85;
  const barStagger = 0.2;
  const barsDone = barsStart + barGrow + barStagger * 2;
  const multiplyAt = config.multiplyAt ?? barsDone + 0.15;
  const totalStart = config.totalStart ?? multiplyAt + 0.95;
  const totalEnd = config.totalEnd ?? totalStart + 1.9;
  const labelAt = config.labelAt ?? totalEnd - 0.15;

  const BASE_Y = 900;
  const MAX_H = 380;
  const BAR_W = 156;

  const countP = clamp((t - totalStart) / Math.max(0.1, totalEnd - totalStart), 0, 1);
  const totalValue = Math.round(config.total * easeOut(countP));
  const totalLanded = countP >= 1;
  const totalPop = totalLanded ? 1 + 0.06 * Math.exp(-(t - totalEnd) / 0.16) : 1;
  const totalGlow = totalLanded ? Math.exp(-(t - totalEnd) / 0.5) : 0;

  const mult = spring({frame: frame - Math.round(multiplyAt * fps), fps, config: {damping: 12, stiffness: 200, mass: 0.6}});
  const labelS = spring({frame: frame - Math.round(labelAt * fps), fps, config: {damping: 12, stiffness: 190, mass: 0.6}});
  const eqOpacity = ramp(t, multiplyAt, multiplyAt + 0.25);
  const totalOpacity = ramp(t, totalStart - 0.1, totalStart + 0.12);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <BrandBackdrop palette={palette} glowY={0.48} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 232, display: 'flex', justifyContent: 'center'}}>
        <Kicker text={config.kicker} color={palette.accent2} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 40,
          right: 40,
          top: 296,
          textAlign: 'center',
          fontFamily: theme.fonts.display,
          fontSize: 100,
          lineHeight: 1,
          letterSpacing: 2,
          color: theme.ink,
          textTransform: 'uppercase',
        }}
      >
        {config.title ?? 'HOW MANY COLORS?'}
      </div>

      {/* three channel bars */}
      {CHANNELS.map((ch, i) => {
        const start = barsStart + i * barStagger;
        const p = easeOut(clamp((t - start) / barGrow, 0, 1));
        const value = Math.round(config.level * p);
        const h = Math.max(8, MAX_H * p);
        const top = BASE_Y - h;
        const glow = 0.35 + 0.25 * p;
        return (
          <React.Fragment key={ch.key}>
            {/* track */}
            <div
              style={{
                position: 'absolute',
                left: ch.x - BAR_W / 2,
                top: BASE_Y - MAX_H,
                width: BAR_W,
                height: MAX_H,
                borderRadius: 24,
                background: 'rgba(255,255,255,0.055)',
                border: '2px solid rgba(255,255,255,0.10)',
              }}
            />
            {/* bar */}
            <div
              style={{
                position: 'absolute',
                left: ch.x - BAR_W / 2 + 6,
                top: top + 6,
                width: BAR_W - 12,
                height: Math.max(4, h - 12),
                borderRadius: 18,
                background: `linear-gradient(180deg, ${ch.color} 0%, ${ch.color}AA 100%)`,
                boxShadow: `0 0 ${30 + 30 * p}px ${ch.color}${Math.round(glow * 120).toString(16).padStart(2, '0')}`,
              }}
            />
            {/* counter riding on top of the bar */}
            <div
              style={{
                position: 'absolute',
                left: ch.x - 130,
                width: 260,
                top: top - 82,
                textAlign: 'center',
                fontFamily: theme.fonts.display,
                fontSize: 78,
                lineHeight: 1,
                color: ch.color,
                fontVariantNumeric: 'tabular-nums',
                textShadow: '0 6px 26px rgba(0,0,0,0.55)',
              }}
            >
              {value}
            </div>
            {/* channel name */}
            <div
              style={{
                position: 'absolute',
                left: ch.x - 130,
                width: 260,
                top: BASE_Y + 18,
                textAlign: 'center',
                fontFamily: theme.fonts.body,
                fontWeight: 900,
                fontSize: 30,
                letterSpacing: 4,
                color: ch.color,
                opacity: 0.4 + 0.6 * p,
              }}
            >
              {ch.name}
            </div>
          </React.Fragment>
        );
      })}

      {/* multiply signs */}
      {[392, 682].map((x) => (
        <div
          key={x}
          style={{
            position: 'absolute',
            left: x - 60,
            width: 120,
            top: 742,
            textAlign: 'center',
            fontFamily: theme.fonts.display,
            fontSize: 120,
            lineHeight: 1,
            color: palette.accent,
            opacity: frame >= Math.round(multiplyAt * fps) - 2 ? clamp(mult * 1.3, 0, 1) : 0,
            transform: `scale(${0.5 + 0.5 * mult}) rotate(${(1 - mult) * -12}deg)`,
            textShadow: `0 0 30px ${palette.accent}66`,
          }}
        >
          ×
        </div>
      ))}

      {/* equation */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1024,
          textAlign: 'center',
          opacity: eqOpacity,
          fontFamily: theme.fonts.mono,
          fontWeight: 700,
          fontSize: 54,
          letterSpacing: 1,
          color: theme.dim,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {config.note.replace(/\s/g, ' ')}
      </div>

      {/* big total */}
      <div
        style={{
          position: 'absolute',
          left: 20,
          right: 20,
          top: 1104,
          textAlign: 'center',
          opacity: totalOpacity,
          transform: `scale(${totalPop})`,
          fontFamily: theme.fonts.display,
          fontSize: 162,
          lineHeight: 1.05,
          letterSpacing: 1,
          color: palette.accent,
          fontVariantNumeric: 'tabular-nums',
          textShadow: `0 10px 46px rgba(0,0,0,0.6), 0 0 ${20 + 50 * totalGlow}px ${palette.accent}${Math.round((0.25 + 0.6 * totalGlow) * 255)
            .toString(16)
            .padStart(2, '0')}`,
        }}
      >
        {fmtInt(totalValue)}
      </div>

      {/* label */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1286,
          display: 'flex',
          justifyContent: 'center',
          opacity: frame >= Math.round(labelAt * fps) - 2 ? clamp(labelS * 1.4, 0, 1) : 0,
          transform: `translateY(${(1 - labelS) * 24}px) scale(${0.85 + 0.15 * labelS})`,
        }}
      >
        <div
          style={{
            padding: '10px 30px 12px',
            borderRadius: 18,
            background: 'rgba(5,7,12,0.86)',
            border: `3px solid ${palette.accent2}`,
            fontFamily: theme.fonts.body,
            fontWeight: 900,
            fontSize: 46,
            letterSpacing: 2,
            color: palette.accent2,
            whiteSpace: 'nowrap',
          }}
        >
          {config.totalShort} {config.totalLabel}
        </div>
      </div>

      <Sfx at={0} name="whoosh" volume={0.4} />
      <Sfx at={barsStart} name="click" volume={0.3} />
      <Sfx at={barsStart + barStagger} name="click" volume={0.3} />
      <Sfx at={barsStart + barStagger * 2} name="click" volume={0.3} />
      <Sfx at={multiplyAt} name="pop" volume={0.32} />
      <Sfx at={totalStart} name="click" volume={0.3} />
      <Sfx at={totalEnd} name="pop" volume={0.34} />
      <Sfx at={totalEnd} name="ding" volume={0.28} />
      <Sfx at={labelAt} name="pop" volume={0.28} />
    </AbsoluteFill>
  );
};
