import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, lerp, ramp} from '../kit';
import type {Palette} from '../theme';
import {theme} from '../theme';
import type {DiagramScene, WaveBitsConfig} from '../types';

/**
 * Code-drawn diagram: a radio carrier wave that carries bits. Each 1 flips
 * the wave by 180 degrees, each 0 leaves it in phase (binary phase-shift
 * keying, the idea behind Wi-Fi modulation).
 */
export const WaveBitsDiagram: React.FC<{scene: DiagramScene; config: WaveBitsConfig; palette: Palette}> = ({
  scene,
  config,
  palette,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const bits = config.bits.split('');
  const n = bits.length;
  const cycles = config.cycles ?? 7;
  const bitSeconds = config.bitSeconds ?? 0.55;
  const W = 960;
  const H = 620;
  const waveY = 310;
  const amp = 122;
  const boxY = 30;
  const boxH = 86;
  const bw = W / n;
  const bitNow = Math.min(n - 1, Math.floor((t * 1) / bitSeconds));
  const head = ramp(t, 0.1, 0.6);
  const flip = Math.sin(t * 5) * 0.04;

  let d = '';
  for (let x = 0; x <= W; x += 4) {
    const idx = Math.min(n - 1, Math.floor((x / W) * n));
    const sign = bits[idx] === '1' ? -1 : 1;
    const y = waveY + amp * sign * Math.sin((x / W) * cycles * Math.PI * 2 - t * 3.2);
    d += `${x === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
  }
  const dotX = ((t * 200) % W + W) % W;
  const dotIdx = Math.min(n - 1, Math.floor((dotX / W) * n));
  const dotY = waveY + amp * (bits[dotIdx] === '1' ? -1 : 1) * Math.sin((dotX / W) * cycles * Math.PI * 2 - t * 3.2);

  return (
    <AbsoluteFill style={{background: '#05070C', overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 44%, ${palette.accent}22 0%, transparent 58%), radial-gradient(circle at 85% 90%, ${palette.accent2}18 0%, transparent 50%)`,
        }}
      />
      <div style={{position: 'absolute', left: 60, right: 60, top: 250, opacity: head}}>
        <div style={{fontFamily: theme.fonts.mono, fontSize: 30, letterSpacing: 5, color: palette.accent, fontWeight: 700}}>
          {config.kicker.toUpperCase()}
        </div>
        <div
          style={{
            fontFamily: theme.fonts.display,
            fontSize: 92,
            lineHeight: 1.02,
            color: theme.ink,
            textTransform: 'uppercase',
            marginTop: 12,
          }}
        >
          {config.title}
        </div>
      </div>

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 60, top: 640, opacity: head}}>
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={palette.accent} />
            <stop offset="100%" stopColor={palette.accent2} />
          </linearGradient>
        </defs>
        {/* bit boxes */}
        {bits.map((b, i) => {
          const x = i * bw;
          const active = i === bitNow;
          const passed = i < bitNow;
          return (
            <g key={i}>
              <rect
                x={x + 4}
                y={boxY}
                width={bw - 8}
                height={boxH}
                rx={16}
                fill={active ? palette.accent : passed ? `${palette.accent}22` : 'rgba(255,255,255,0.04)'}
                stroke={active ? palette.accent : 'rgba(255,255,255,0.16)'}
                strokeWidth={3}
              />
              <text
                x={x + bw / 2}
                y={boxY + boxH / 2 + 22}
                textAnchor="middle"
                fontFamily={theme.fonts.mono}
                fontWeight={700}
                fontSize={64}
                fill={active ? '#05070C' : passed ? palette.accent : theme.dim}
              >
                {b}
              </text>
            </g>
          );
        })}
        {/* bit boundary ticks */}
        {Array.from({length: n + 1}).map((_, i) => (
          <line key={i} x1={i * bw} y1={boxY + boxH + 8} x2={i * bw} y2={boxY + boxH + 34} stroke="rgba(255,255,255,0.22)" strokeWidth={3} />
        ))}
        {/* centre line */}
        <line x1={0} y1={waveY} x2={W} y2={waveY} stroke="rgba(255,255,255,0.10)" strokeWidth={2} strokeDasharray="10 12" />
        {/* the wave */}
        <path d={d} fill="none" stroke="url(#waveGrad)" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={dotX} cy={dotY} r={15} fill="#FFFFFF" />
        <circle cx={dotX} cy={dotY} r={26} fill={palette.accent} opacity={0.3} />
        {/* labels */}
        <text x={0} y={H - 34} fontFamily={theme.fonts.mono} fontWeight={700} fontSize={30} fill={theme.dim}>
          {config.zeroLabel ?? 'SAME PHASE = 0'}
        </text>
        <text x={W} y={H - 34} textAnchor="end" fontFamily={theme.fonts.mono} fontWeight={700} fontSize={30} fill={theme.dim}>
          {config.oneLabel ?? 'FLIPPED 180° = 1'}
        </text>
      </svg>

      {/* bottom status pill */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1360,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: lerp(0, 1, clamp((t - 0.4) / 0.5, 0, 1)),
        }}
      >
        <div style={{fontFamily: theme.fonts.mono, fontWeight: 700, fontSize: 34, color: palette.accent, padding: '14px 26px', borderRadius: 18, border: `2px solid ${palette.accent}55`, background: 'rgba(255,255,255,0.03)'}}>
          BIT {String(bitNow + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </div>
        <div style={{fontFamily: theme.fonts.mono, fontWeight: 700, fontSize: 34, color: theme.ink, padding: '14px 26px', borderRadius: 18, background: 'rgba(255,255,255,0.06)'}}>
          {config.pill ?? '2.4 GHz ≈ 12.5 cm'}
        </div>
      </div>
    </AbsoluteFill>
  );
};
