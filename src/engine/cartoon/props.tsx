import React from 'react';

export const INK = '#12203A';
export const CREAM = '#FFF6E5';
export const WHITE = '#FFFFFF';
export const MUTED = '#5B6B85';
export const SW = 7;

export const withAlpha = (hex: string, a: number) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

export const G: React.FC<{x?: number; y?: number; s?: number; rot?: number; children: React.ReactNode; opacity?: number}> = ({
  x = 0,
  y = 0,
  s = 1,
  rot = 0,
  opacity = 1,
  children,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    {children}
  </g>
);

const S: React.FC<{d: string; fill?: string; stroke?: string; w?: number; opacity?: number; dash?: string}> = ({
  d,
  fill = 'none',
  stroke = INK,
  w = SW,
  opacity = 1,
  dash,
}) => <path d={d} fill={fill} stroke={stroke} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" opacity={opacity} strokeDasharray={dash} />;

const R: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  fill?: string;
  stroke?: string;
  sw?: number;
  opacity?: number;
  rot?: number;
}> = ({x, y, w, h, r = 18, fill = WHITE, stroke = INK, sw = SW, opacity = 1, rot}) => (
  <rect
    x={x}
    y={y}
    width={w}
    height={h}
    rx={r}
    fill={fill}
    stroke={stroke}
    strokeWidth={sw}
    opacity={opacity}
    transform={rot ? `rotate(${rot} ${x + w / 2} ${y + h / 2})` : undefined}
  />
);

const C: React.FC<{cx: number; cy: number; r: number; fill?: string; stroke?: string; sw?: number; opacity?: number}> = ({
  cx,
  cy,
  r,
  fill = WHITE,
  stroke = INK,
  sw = SW,
  opacity = 1,
}) => <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={sw} opacity={opacity} />;

/* ------------------------------------------------------------------ */
/* Mascot: one recurring rounded-square bot with a glowing antenna.    */
/* ------------------------------------------------------------------ */
export type MascotPose = 'shocked' | 'point' | 'shrug' | 'hold' | 'think' | 'cheer' | 'wave' | 'cool';

export const Mascot: React.FC<{t: number; pose: MascotPose; accent: string; x: number; y: number; s?: number; flip?: boolean}> = ({
  t,
  pose,
  accent,
  x,
  y,
  s = 1,
  flip,
}) => {
  const bob = Math.sin(t * 3.4) * 7;
  const jump = pose === 'cheer' ? -Math.abs(Math.sin(t * 6)) * 18 : pose === 'shocked' ? -Math.abs(Math.sin(t * 15)) * 7 : 0;
  const blink = Math.sin(t * 2.1 + 0.4) > 0.94 ? 0.12 : 1;
  const glow = 0.65 + 0.35 * Math.abs(Math.sin(t * 4));
  const armWave = Math.sin(t * 7) * 12;
  const bodyRot = pose === 'shocked' ? Math.sin(t * 20) * 3 : pose === 'cheer' ? Math.sin(t * 10) * 3 : Math.sin(t * 2.2) * 2;
  const mouth =
    pose === 'shocked'
      ? 'M -22 22 Q 0 52 22 22 Z'
      : pose === 'cheer'
        ? 'M -22 20 Q 0 50 22 20 Q 0 32 -22 20 Z'
        : pose === 'shrug'
          ? 'M -18 30 Q -6 24 0 30 Q 8 36 18 28'
          : pose === 'think'
            ? 'M -8 30 Q 4 34 12 28'
            : pose === 'cool'
              ? 'M -16 28 Q 2 38 20 24'
              : pose === 'point'
                ? 'M -18 24 Q 0 42 18 24 Z'
                : 'M -18 24 Q 0 40 18 24';
  const eyesClosed = pose === 'cheer';
  const mouthFill = pose === 'shocked' || pose === 'cheer' || pose === 'point' ? '#FF8B8B' : 'none';
  const lookX = pose === 'point' ? 4 : pose === 'think' ? 3 : 0;
  const lookY = pose === 'think' ? -4 : pose === 'shrug' ? 2 : 0;
  return (
    <g transform={`translate(${x} ${y + bob + jump}) scale(${flip ? -s : s} ${s})`}>
      {/* shadow */}
      <ellipse cx={0} cy={116 - jump * 0.3} rx={78} ry={16} fill="rgba(18,32,58,0.18)" />
      {/* motion lines for fast poses */}
      {pose === 'shocked' ? (
        <g stroke={accent} strokeWidth={7} strokeLinecap="round" opacity={0.9}>
          <path d={`M -92 -88 l -18 -18`} />
          <path d={`M 92 -88 l 18 -18`} />
          <path d={`M -104 24 l -22 6`} />
          <path d={`M 104 24 l 22 6`} />
        </g>
      ) : null}
      {pose === 'cheer' ? (
        <g stroke={accent} strokeWidth={7} strokeLinecap="round" opacity={0.85}>
          <path d={`M -112 -40 l -16 -10`} />
          <path d={`M 112 -40 l 16 -10`} />
          <path d={`M 0 -152 l 0 -18`} />
        </g>
      ) : null}
      {/* legs */}
      <path d="M -30 76 L -34 104" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d="M 30 76 L 34 104" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <ellipse cx={-38} cy={108} rx={22} ry={11} fill={accent} stroke={INK} strokeWidth={SW} />
      <ellipse cx={38} cy={108} rx={22} ry={11} fill={accent} stroke={INK} strokeWidth={SW} />
      {/* arms: drawn per pose so the gesture reads at a glance */}
      {pose === 'shocked' ? (
        <g>
          <path d="M -62 8 Q -102 -16 -100 -50" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M -62 8 Q -102 -16 -100 -50" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <path d="M 62 8 Q 102 -16 100 -50" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M 62 8 Q 102 -16 100 -50" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <circle cx={-100} cy={-54} r={14} fill={WHITE} stroke={INK} strokeWidth={SW} />
          <circle cx={100} cy={-54} r={14} fill={WHITE} stroke={INK} strokeWidth={SW} />
        </g>
      ) : pose === 'point' ? (
        <g>
          <path d="M -62 14 Q -92 30 -86 58" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M -62 14 Q -92 30 -86 58" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <path d={`M 62 8 Q 108 -10 ${126 + armWave * 0.35} -22`} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d={`M 62 8 Q 108 -10 ${126 + armWave * 0.35} -22`} fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <rect x={126} y={-36} width={44} height={18} rx={9} fill={WHITE} stroke={INK} strokeWidth={SW} />
          <circle cx={-86} cy={60} r={13} fill={WHITE} stroke={INK} strokeWidth={SW} />
        </g>
      ) : pose === 'shrug' ? (
        <g>
          <path d="M -62 12 Q -100 2 -108 -26" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M -62 12 Q -100 2 -108 -26" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <path d="M 62 12 Q 100 2 108 -26" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M 62 12 Q 100 2 108 -26" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <circle cx={-108} cy={-32} r={14} fill={WHITE} stroke={INK} strokeWidth={SW} />
          <circle cx={108} cy={-32} r={14} fill={WHITE} stroke={INK} strokeWidth={SW} />
          <text x={-120} y={-86} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={40} fill={INK} opacity={0.75}>?</text>
          <text x={100} y={-96} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={30} fill={INK} opacity={0.55}>?</text>
        </g>
      ) : pose === 'hold' ? (
        <g>
          <path d="M -62 14 Q -96 34 -66 52" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M -62 14 Q -96 34 -66 52" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <path d="M 62 14 Q 96 34 66 52" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M 62 14 Q 96 34 66 52" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <circle cx={-64} cy={56} r={13} fill={WHITE} stroke={INK} strokeWidth={SW} />
          <circle cx={64} cy={56} r={13} fill={WHITE} stroke={INK} strokeWidth={SW} />
        </g>
      ) : pose === 'think' ? (
        <g>
          <path d="M -62 12 Q -94 26 -56 42" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M -62 12 Q -94 26 -56 42" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <path d="M 62 14 Q 92 30 86 58" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M 62 14 Q 92 30 86 58" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <circle cx={-54} cy={42} r={14} fill={WHITE} stroke={INK} strokeWidth={SW} />
          <circle cx={86} cy={60} r={13} fill={WHITE} stroke={INK} strokeWidth={SW} />
          <circle cx={92} cy={-92} r={6} fill={INK} opacity={0.6} />
          <circle cx={108} cy={-108} r={8} fill={INK} opacity={0.45} />
        </g>
      ) : pose === 'cheer' ? (
        <g>
          <path d="M -62 6 Q -104 -30 -96 -70" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M -62 6 Q -104 -30 -96 -70" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <path d="M 62 6 Q 104 -30 96 -70" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M 62 6 Q 104 -30 96 -70" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <circle cx={-96} cy={-74} r={14} fill={WHITE} stroke={INK} strokeWidth={SW} />
          <circle cx={96} cy={-74} r={14} fill={WHITE} stroke={INK} strokeWidth={SW} />
        </g>
      ) : pose === 'wave' ? (
        <g>
          <path d="M -62 14 Q -92 30 -86 58" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M -62 14 Q -92 30 -86 58" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <path d={`M 62 8 Q 106 -22 ${116 + armWave} -66`} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d={`M 62 8 Q 106 -22 ${116 + armWave} -66`} fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <circle cx={-86} cy={60} r={13} fill={WHITE} stroke={INK} strokeWidth={SW} />
          <circle cx={116 + armWave} cy={-70} r={14} fill={WHITE} stroke={INK} strokeWidth={SW} />
        </g>
      ) : (
        <g>
          <path d="M -62 14 Q -92 30 -86 58" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M -62 14 Q -92 30 -86 58" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <path d="M 62 14 Q 96 4 104 -16" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M 62 14 Q 96 4 104 -16" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <circle cx={-86} cy={60} r={13} fill={WHITE} stroke={INK} strokeWidth={SW} />
          <circle cx={104} cy={-20} r={13} fill={WHITE} stroke={INK} strokeWidth={SW} />
        </g>
      )}
      {/* body */}
      <g transform={`rotate(${bodyRot})`}>
        {/* antenna */}
        <path d="M 0 -62 L 0 -92" stroke={INK} strokeWidth={SW} strokeLinecap="round" />
        <circle cx={0} cy={-104} r={17} fill={accent} stroke={INK} strokeWidth={SW} />
        <circle cx={0} cy={-104} r={28} fill={accent} opacity={0.25 * glow} />
        {pose === 'shocked' ? <path d="M -30 -120 L -14 -112 L -26 -100 M 30 -120 L 14 -112 L 26 -100" fill="none" stroke={accent} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /> : null}
        <R x={-64} y={-64} w={128} h={132} r={38} fill={accent} />
        {/* shine on body */}
        <path d="M -48 -52 Q -30 -58 -14 -58" fill="none" stroke={WHITE} strokeWidth={7} strokeLinecap="round" opacity={0.5} />
        {/* face screen */}
        <R x={-46} y={-44} w={92} h={70} r={26} fill={INK} stroke={INK} sw={4} />
        {/* eyes */}
        {pose === 'cool' ? (
          <g>
            <rect x={-38} y={-26} width={32} height={20} rx={9} fill="#101828" stroke={WHITE} strokeWidth={4} />
            <rect x={6} y={-26} width={32} height={20} rx={9} fill="#101828" stroke={WHITE} strokeWidth={4} />
            <path d="M -6 -16 L 6 -16" stroke={WHITE} strokeWidth={4} />
            <path d="M -38 -26 L -20 -28 M 38 -26 L 20 -28" stroke={WHITE} strokeWidth={4} strokeLinecap="round" />
          </g>
        ) : eyesClosed ? (
          <g fill="none" stroke={WHITE} strokeWidth={6} strokeLinecap="round">
            <path d="M -32 -12 Q -20 -26 -8 -12" />
            <path d="M 8 -12 Q 20 -26 32 -12" />
          </g>
        ) : (
          <g transform={`translate(${lookX} ${lookY}) scale(1 ${blink})`}>
            {pose === 'shocked' ? (
              <g fill="none" stroke={WHITE} strokeWidth={5} strokeLinecap="round">
                <path d="M -34 -30 Q -22 -38 -10 -30" />
                <path d="M 10 -30 Q 22 -38 34 -30" />
              </g>
            ) : null}
            <circle cx={-20} cy={-12} r={pose === 'shocked' ? 14 : 11} fill={WHITE} />
            <circle cx={20} cy={-12} r={pose === 'shocked' ? 14 : 11} fill={WHITE} />
            <circle cx={-18} cy={-11} r={pose === 'shocked' ? 5 : 5} fill={INK} />
            <circle cx={22} cy={-11} r={pose === 'shocked' ? 5 : 5} fill={INK} />
          </g>
        )}
        {/* mouth */}
        <path d={mouth} fill={mouthFill} stroke={WHITE} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        {/* cheeks */}
        <circle cx={-34} cy={8} r={6} fill="#FF9AA2" opacity={0.75} />
        <circle cx={34} cy={8} r={6} fill="#FF9AA2" opacity={0.75} />
      </g>
      {/* sweat drops for shock */}
      {pose === 'shocked' ? (
        <g fill="#8FD6FF" stroke={INK} strokeWidth={4}>
          <path d={`M -78 -24 q -10 12 0 20 q 10 -8 0 -20`} />
          <path d={`M 80 -12 q -10 12 0 20 q 10 -8 0 -20`} />
        </g>
      ) : null}
      {/* item held in front */}
      {pose === 'hold' ? (
        <g>
          <rect x={-30} y={36} width={60} height={46} rx={12} fill={WHITE} stroke={INK} strokeWidth={SW} />
          <path d="M 6 44 L -10 62 L 0 62 L -6 76 L 12 56 L 2 56 Z" fill={accent} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      ) : null}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Devices and everyday tech                                           */
/* ------------------------------------------------------------------ */
export const Phone: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; rot?: number; screen?: React.ReactNode; dead?: boolean; children?: React.ReactNode}> = ({
  t,
  accent,
  x = 0,
  y = 0,
  s = 1,
  rot = 0,
  screen,
  dead,
  children,
}) => (
  <G x={x} y={y} s={s} rot={rot}>
    <R x={-110} y={-210} w={220} h={420} r={38} fill={INK} />
    <R x={-92} y={-190} w={184} h={380} r={26} fill={dead ? '#2A3A55' : accent} stroke={INK} sw={4} />
    <rect x={-28} y={-198} width={56} height={16} rx={8} fill={INK} />
    <rect x={-34} y={176} width={68} height={8} rx={4} fill={INK} opacity={0.5} />
    {screen}
    {children}
    {/* shine */}
    <path d="M -80 -170 L -30 -170 L -80 -80 Z" fill={WHITE} opacity={0.18} />
  </G>
);

export const BatteryIcon: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; level?: number; w?: number}> = ({
  t,
  accent,
  x = 0,
  y = 0,
  s = 1,
  level = 0.8,
  w = 160,
}) => {
  const h = w * 0.48;
  const fill = Math.max(0.04, Math.min(1, level));
  return (
    <G x={x} y={y} s={s}>
      <R x={-w / 2} y={-h / 2} w={w} h={h} r={h * 0.22} fill={WHITE} />
      <R x={w / 2 - 2} y={-h * 0.18} w={h * 0.22} h={h * 0.36} r={6} fill={INK} sw={4} />
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={(w - 20) * fill} height={h - 20} rx={h * 0.12} fill={fill > 0.25 ? accent : '#FF6B6B'} />
    </G>
  );
};

export const Earbud: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; rot?: number}> = ({t, accent, x = 0, y = 0, s = 1, rot = 0}) => (
  <G x={x} y={y} s={s} rot={rot}>
    <ellipse cx={0} cy={-26} rx={34} ry={32} fill={WHITE} />
    <circle cx={-8} cy={-30} r={12} fill={INK} opacity={0.85} />
    <R x={-12} y={-4} w={24} h={74} r={12} fill={WHITE} />
    <rect x={-6} y={50} width={12} height={12} rx={6} fill={accent} stroke={INK} strokeWidth={4} />
  </G>
);

export const EarbudCase: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; open?: boolean; level?: number}> = ({
  t,
  accent,
  x = 0,
  y = 0,
  s = 1,
  open = false,
  level = 0.85,
}) => (
  <G x={x} y={y} s={s}>
    <R x={-150} y={-110} w={300} h={220} r={62} fill={WHITE} />
    <path d="M -146 -30 Q 0 -62 146 -30" fill="none" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-32} r={9} fill={accent} stroke={INK} strokeWidth={4} />
    {open ? (
      <g>
        <Earbud t={t} accent={accent} x={-62} y={-150} s={0.72} rot={-14} />
        <Earbud t={t} accent={accent} x={62} y={-150} s={0.72} rot={14} />
      </g>
    ) : null}
    <R x={-92} y={18} w={184} h={54} r={20} fill={CREAM} sw={5} />
    <rect x={-80} y={30} width={160 * Math.max(0.05, Math.min(1, level))} height={30} rx={12} fill={accent} />
    <circle cx={-116} cy={44} r={7} fill={accent} />
  </G>
);

export const Reactor: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const steam = (ox: number, delay: number) =>
    Array.from({length: 5}).map((_, i) => {
      const age = (t * 0.42 + i / 5 + delay) % 1;
      return (
        <g key={i} opacity={(1 - age) * 0.85}>
          <circle cx={ox + Math.sin(age * 6 + i) * 26 + age * 22} cy={-150 - age * 170} r={26 + age * 46} fill={WHITE} stroke={INK} strokeWidth={5} />
        </g>
      );
    });
  return (
    <G x={x} y={y} s={s}>
      {/* ground */}
      <ellipse cx={0} cy={150} rx={300} ry={44} fill={withAlpha(accent, 0.22)} />
      {/* cooling towers */}
      {[-150, 10].map((ox, k) => (
        <g key={ox}>
          <path d={`M ${ox - 78} 140 Q ${ox - 44} 20 ${ox - 58} -110 L ${ox + 58} -110 Q ${ox + 44} 20 ${ox + 78} 140 Z`} fill={WHITE} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d={`M ${ox - 60} -110 Q ${ox - 46} 20 ${ox - 80} 140`} fill="none" stroke={accent} strokeWidth={14} opacity={0.5} />
          <ellipse cx={ox} cy={-110} rx={58} ry={16} fill={accent} stroke={INK} strokeWidth={SW} />
          {steam(ox, k * 0.3)}
        </g>
      ))}
      {/* reactor dome */}
      <g transform="translate(190 0)">
        <path d="M -110 140 L -110 20 Q -110 -90 0 -90 Q 110 -90 110 20 L 110 140 Z" fill={accent} stroke={INK} strokeWidth={SW} />
        <rect x={-70} y={20} width={140} height={120} rx={16} fill={WHITE} stroke={INK} strokeWidth={SW} />
        <circle cx={0} cy={-20} r={26} fill={WHITE} stroke={INK} strokeWidth={SW} />
        <path d="M -12 -20 L 0 -34 L 12 -20 L 0 -6 Z" fill={accent} stroke={INK} strokeWidth={4} />
        <rect x={-44} y={54} width={88} height={18} rx={9} fill={accent} opacity={0.7} />
      </g>
    </G>
  );
};

export const Bolt: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; glow?: boolean}> = ({t, accent, x = 0, y = 0, s = 1, glow = true}) => {
  const flick = 0.82 + 0.18 * Math.abs(Math.sin(t * 16));
  return (
    <G x={x} y={y} s={s}>
      {glow ? <path d="M 10 -190 L -80 -10 L -6 -10 L -30 190 L 86 -30 L 8 -30 Z" fill={accent} opacity={0.3 * flick} transform="scale(1.18)" /> : null}
      <path d="M 10 -190 L -80 -10 L -6 -10 L -30 190 L 86 -30 L 8 -30 Z" fill={accent} stroke={INK} strokeWidth={SW} strokeLinejoin="round" opacity={flick} />
      <path d="M 2 -150 L -46 -30" stroke={WHITE} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
    </G>
  );
};

export const StormCloud: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; rain?: boolean}> = ({t, accent, x = 0, y = 0, s = 1, rain = true}) => (
  <G x={x} y={y} s={s}>
    <g fill="#DCE6F5" stroke={INK} strokeWidth={SW}>
      <circle cx={-110} cy={10} r={62} />
      <circle cx={-30} cy={-36} r={82} />
      <circle cx={70} cy={-10} r={66} />
      <circle cx={130} cy={30} r={46} />
      <rect x={-110} y={10} width={240} height={66} rx={33} fill="#DCE6F5" stroke="none" />
    </g>
    <path d="M -150 42 Q 0 80 160 42" fill="none" stroke={INK} strokeWidth={SW} strokeLinecap="round" />
    {rain
      ? Array.from({length: 7}).map((_, i) => {
          const age = (t * 1.5 + i * 0.17) % 1;
          return <path key={i} d={`M ${-110 + i * 36} ${70 + age * 80} l -10 26`} stroke={accent} strokeWidth={8} strokeLinecap="round" opacity={1 - age} />;
        })
      : null}
  </G>
);

export const Combine: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const reel = t * 120;
  return (
    <G x={x} y={y} s={s}>
      {/* header / cutting bar */}
      <R x={-330} y={40} w={420} h={54} r={20} fill={accent} />
      <g transform={`rotate(${reel} -120 40)`}>
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <line key={a} x1={-120} y1={40} x2={-120 + Math.cos((a * Math.PI) / 180) * 44} y2={40 + Math.sin((a * Math.PI) / 180) * 44} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        ))}
      </g>
      <circle cx={-120} cy={40} r={16} fill={WHITE} stroke={INK} strokeWidth={SW} />
      {/* body */}
      <path d="M -120 40 L -120 -80 Q -120 -130 -60 -130 L 150 -130 Q 230 -130 250 -60 L 280 40 L 280 110 L -120 110 Z" fill={accent} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {/* cab */}
      <R x={60} y={-190} w={140} h={110} r={22} fill={WHITE} />
      <rect x={78} y={-172} width={104} height={64} rx={12} fill="#BFE8FF" stroke={INK} strokeWidth={5} />
      <path d="M 130 -172 L 130 -108" stroke={INK} strokeWidth={5} />
      {/* grain tank */}
      <R x={-80} y={-180} w={120} h={70} r={18} fill={WHITE} />
      <path d="M -60 -160 Q -20 -140 20 -160" stroke={accent} strokeWidth={10} fill="none" strokeLinecap="round" />
      {/* wheels */}
      <circle cx={-70} cy={112} r={54} fill={INK} />
      <circle cx={-70} cy={112} r={24} fill={WHITE} stroke={INK} strokeWidth={5} />
      <circle cx={200} cy={122} r={38} fill={INK} />
      <circle cx={200} cy={122} r={16} fill={WHITE} stroke={INK} strokeWidth={5} />
      {/* dust */}
      {[0, 1, 2].map((i) => {
        const age = (t * 0.8 + i / 3) % 1;
        return <circle key={i} cx={-300 - age * 90} cy={90 - age * 30} r={14 + age * 22} fill={WHITE} stroke={INK} strokeWidth={4} opacity={(1 - age) * 0.8} />;
      })}
    </G>
  );
};

export const Mower: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-110} y={-20} w={220} h={90} r={26} fill={accent} />
    <path d="M 60 -10 L 150 -150 L 190 -150" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 60 -10 L 150 -150 L 190 -150" fill="none" stroke={WHITE} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={-66} cy={80} r={34} fill={INK} />
    <circle cx={-66} cy={80} r={14} fill={WHITE} stroke={INK} strokeWidth={5} />
    <circle cx={72} cy={80} r={34} fill={INK} />
    <circle cx={72} cy={80} r={14} fill={WHITE} stroke={INK} strokeWidth={5} />
    <path d="M -100 70 L 100 70" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    {[0, 1, 2].map((i) => {
      const age = (t * 1.4 + i / 3) % 1;
      return <path key={i} d={`M ${-130 - age * 50} ${60 - age * 30} l -14 -18`} stroke={accent} strokeWidth={7} strokeLinecap="round" opacity={1 - age} />;
    })}
  </G>
);

export const GrassTuft: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; n?: number}> = ({t, accent, x = 0, y = 0, s = 1, n = 7}) => (
  <G x={x} y={y} s={s}>
    {Array.from({length: n}).map((_, i) => {
      const sway = Math.sin(t * 2.4 + i * 0.7) * 12;
      const h = 70 + (i % 3) * 26;
      return <path key={i} d={`M ${(i - n / 2) * 22} 0 Q ${(i - n / 2) * 22 + sway} ${-h * 0.6} ${(i - n / 2) * 22 + sway * 1.6} ${-h}`} fill="none" stroke={i % 2 ? accent : INK} strokeWidth={12} strokeLinecap="round" />;
    })}
  </G>
);

export const House: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; rot?: number}> = ({t, accent, x = 0, y = 0, s = 1, rot = 0}) => (
  <G x={x} y={y} s={s} rot={rot}>
    <R x={-110} y={-40} w={220} h={150} r={14} fill={WHITE} />
    <path d="M -140 -40 L 0 -150 L 140 -40 Z" fill={accent} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <R x={-30} y={30} w={60} h={80} r={10} fill={accent} />
    <R x={-88} y={0} w={44} h={44} r={8} fill="#BFE8FF" sw={5} />
    <R x={46} y={0} w={44} h={44} r={8} fill="#BFE8FF" sw={5} />
    <rect x={60} y={-150} width={34} height={64} rx={8} fill={WHITE} />
    {[0, 1, 2].map((i) => {
      const age = (t * 0.5 + i / 3) % 1;
      return <circle key={i} cx={78 + age * 30 + Math.sin(age * 5) * 10} cy={-160 - age * 80} r={12 + age * 18} fill={WHITE} stroke={INK} strokeWidth={4} opacity={(1 - age) * 0.8} />;
    })}
  </G>
);

export const Trampoline: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const jump = Math.abs(Math.sin(t * 3.2));
  return (
    <G x={x} y={y} s={s}>
      <ellipse cx={0} cy={0} rx={130} ry={34} fill={accent} stroke={INK} strokeWidth={SW} />
      <ellipse cx={0} cy={-6} rx={100} ry={22} fill={WHITE} stroke={INK} strokeWidth={5} />
      {[-90, 90].map((lx) => (
        <g key={lx}>
          <line x1={lx} y1={10} x2={lx} y2={90} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <line x1={lx - 26} y1={90} x2={lx + 26} y2={90} stroke={INK} strokeWidth={10} strokeLinecap="round" />
        </g>
      ))}
      <circle cx={0} cy={-40 - jump * 110} r={30} fill={accent} stroke={INK} strokeWidth={SW} />
    </G>
  );
};

export const Can: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; frost?: boolean}> = ({t, accent, x = 0, y = 0, s = 1, frost}) => (
  <G x={x} y={y} s={s}>
    <R x={-70} y={-130} w={140} h={260} r={26} fill={accent} />
    <ellipse cx={0} cy={-130} rx={70} ry={20} fill={WHITE} stroke={INK} strokeWidth={SW} />
    <ellipse cx={0} cy={130} rx={70} ry={20} fill={WHITE} stroke={INK} strokeWidth={SW} />
    <path d="M -70 -40 Q 0 10 70 -40 L 70 30 Q 0 80 -70 30 Z" fill={WHITE} stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-5} r={20} fill={accent} stroke={INK} strokeWidth={5} />
    <path d="M -50 -100 L -50 100" stroke={WHITE} strokeWidth={10} strokeLinecap="round" opacity={0.45} />
    {frost
      ? Array.from({length: 8}).map((_, i) => (
          <g key={i} opacity={0.8}>
            <path d={`M ${-80 + (i % 4) * 46} ${-110 + Math.floor(i / 4) * 190} l 14 -14 M ${-66 + (i % 4) * 46} ${-110 + Math.floor(i / 4) * 190} l -14 -14`} stroke={WHITE} strokeWidth={5} strokeLinecap="round" />
          </g>
        ))
      : null}
    {[0, 1, 2].map((i) => {
      const age = (t * 0.7 + i / 3) % 1;
      return <circle key={i} cx={-40 + i * 40} cy={-150 - age * 60} r={6 + age * 8} fill={WHITE} opacity={(1 - age) * 0.8} />;
    })}
  </G>
);

export const Dewar: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-90} y={-110} w={180} h={240} r={50} fill={WHITE} />
    <rect x={-90} y={-30} width={180} height={70} fill={accent} />
    <path d="M -90 -30 L 90 -30 M -90 40 L 90 40" stroke={INK} strokeWidth={5} />
    <R x={-34} y={-150} w={68} h={50} r={14} fill={WHITE} />
    <path d="M 0 -150 Q 30 -190 70 -180" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <circle cx={74} cy={-180} r={14} fill={accent} stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => {
      const age = (t * 0.6 + i / 4) % 1;
      return <circle key={i} cx={74 + age * 50 + Math.sin(age * 6 + i) * 14} cy={-190 - age * 70} r={14 + age * 26} fill={WHITE} stroke={INK} strokeWidth={4} opacity={(1 - age) * 0.75} />;
    })}
  </G>
);

export const Fog: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    {Array.from({length: 7}).map((_, i) => {
      const dx = Math.sin(t * 0.8 + i * 1.3) * 30;
      return <ellipse key={i} cx={-240 + i * 80 + dx} cy={Math.sin(t * 1.2 + i) * 10} rx={70} ry={34} fill={WHITE} stroke={INK} strokeWidth={4} opacity={0.85} />;
    })}
  </G>
);

export const Hurricane: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const rot = t * 55;
  return (
    <G x={x} y={y} s={s}>
      <g transform={`rotate(${rot})`}>
        {[0, 1, 2, 3].map((k) => (
          <path key={k} d={`M 0 0 C ${90 + k * 20} ${-40 - k * 10} ${170 + k * 10} ${-120} ${60 + k * 14} ${-190 + k * 18} C ${-10} ${-230 + k * 16} ${-80} ${-150} ${-30} ${-90}`} fill="none" stroke={k % 2 ? accent : INK} strokeWidth={26 - k * 3} strokeLinecap="round" opacity={0.92} transform={`rotate(${k * 90})`} />
        ))}
      </g>
      <circle cx={0} cy={0} r={46} fill={WHITE} stroke={INK} strokeWidth={SW} />
      <circle cx={0} cy={0} r={20} fill={accent} />
      {Array.from({length: 6}).map((_, i) => {
        const age = (t * 1.4 + i / 6) % 1;
        return <path key={i} d={`M ${-180 + i * 72} ${160 + age * 90} l -14 30`} stroke={accent} strokeWidth={8} strokeLinecap="round" opacity={1 - age} />;
      })}
    </G>
  );
};

export const HandDryer: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-150} y={-190} w={300} h={170} r={34} fill={WHITE} />
    <R x={-70} y={-20} w={140} h={44} r={16} fill={accent} />
    <circle cx={0} cy={-100} r={30} fill={accent} stroke={INK} strokeWidth={5} />
    <path d="M -12 -100 L 12 -100" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map((i) => {
      const age = (t * 1.8 + i / 5) % 1;
      return <path key={i} d={`M ${-50 + i * 25} ${30 + age * 150} q ${Math.sin(age * 8 + i) * 16} 30 0 60`} fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" opacity={1 - age * 0.7} />;
    })}
  </G>
);

export const Hands: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; wet?: boolean}> = ({t, accent, x = 0, y = 0, s = 1, wet = true}) => (
  <G x={x} y={y} s={s}>
    {[-1, 1].map((side) => (
      <g key={side} transform={`translate(${side * 80} 0) scale(${side} 1)`}>
        <path d="M -30 80 L -30 -20 Q -30 -50 0 -50 Q 30 -50 30 -20 L 30 80 Z" fill="#FFD9B8" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -30 -20 L -54 -60 M -14 -46 L -14 -86 M 6 -46 L 6 -90 M 24 -36 L 36 -72" stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <path d="M -30 -20 L -54 -60 M -14 -46 L -14 -86 M 6 -46 L 6 -90 M 24 -36 L 36 -72" stroke="#FFD9B8" strokeWidth={8} strokeLinecap="round" />
      </g>
    ))}
    {wet
      ? [0, 1, 2, 3].map((i) => {
          const age = (t * 1.6 + i / 4) % 1;
          return <path key={i} d={`M ${-110 + i * 70} ${-70 + age * 100} q -10 16 0 26 q 10 -10 0 -26`} fill={accent} stroke={INK} strokeWidth={4} opacity={1 - age} />;
        })
      : null}
  </G>
);

export const Router: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -90 -50 L -130 -170" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M 90 -50 L 130 -170" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <circle cx={-130} cy={-170} r={12} fill={accent} stroke={INK} strokeWidth={5} />
    <circle cx={130} cy={-170} r={12} fill={accent} stroke={INK} strokeWidth={5} />
    <R x={-170} y={-60} w={340} h={130} r={36} fill={WHITE} />
    <rect x={-140} y={-34} width={280} height={26} rx={13} fill={accent} opacity={0.85} />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={-100 + i * 34} cy={28} r={9} fill={i === 0 ? '#3DDC84' : accent} opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 5 + i))} />
    ))}
    <rect x={20} y={14} width={120} height={28} rx={14} fill={CREAM} stroke={INK} strokeWidth={4} />
  </G>
);

export const WifiArcs: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; flip?: boolean; n?: number}> = ({t, accent, x = 0, y = 0, s = 1, flip, n = 4}) => (
  <G x={x} y={y} s={flip ? -s : s}>
    {Array.from({length: n}).map((_, i) => {
      const age = (t * 0.7 + i / n) % 1;
      const r = 60 + age * 260;
      return <path key={i} d={`M ${Math.cos(-0.75) * r} ${Math.sin(-0.75) * r} A ${r} ${r} 0 0 1 ${Math.cos(0.75) * r} ${Math.sin(0.75) * r}`} fill="none" stroke={i % 2 ? accent : INK} strokeWidth={14} strokeLinecap="round" opacity={(1 - age) * 0.95} />;
    })}
  </G>
);

export const BrickWall: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-90} y={-190} w={180} h={380} r={16} fill="#F2B48A" />
    {Array.from({length: 6}).map((_, r) => (
      <g key={r}>
        <line x1={-88} y1={-190 + (r + 1) * 54} x2={88} y2={-190 + (r + 1) * 54} stroke={INK} strokeWidth={5} />
        {[0, 1].map((c) => (
          <line key={c} x1={-44 + c * 88 + (r % 2 ? 44 : 0)} y1={-190 + r * 54} x2={-44 + c * 88 + (r % 2 ? 44 : 0)} y2={-190 + (r + 1) * 54} stroke={INK} strokeWidth={5} />
        ))}
      </g>
    ))}
    <circle cx={0} cy={-40} r={22} fill={accent} opacity={0.5 + 0.3 * Math.sin(t * 3)} />
  </G>
);

export const Globe: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; nodes?: boolean}> = ({t, accent, x = 0, y = 0, s = 1, nodes = true}) => {
  const rot = t * 18;
  return (
    <G x={x} y={y} s={s}>
      <circle cx={0} cy={0} r={230} fill="#9ED8FF" stroke={INK} strokeWidth={SW} />
      <g transform={`rotate(${rot})`}>
        <path d="M -150 -110 Q -80 -160 -20 -100 Q 20 -40 -50 0 Q -120 30 -160 -30 Z" fill={accent} stroke={INK} strokeWidth={5} />
        <path d="M 40 -150 Q 130 -120 150 -30 Q 100 20 50 -20 Q 10 -80 40 -150 Z" fill={accent} stroke={INK} strokeWidth={5} />
        <path d="M -40 70 Q 40 50 110 100 Q 60 170 -20 150 Q -70 120 -40 70 Z" fill={accent} stroke={INK} strokeWidth={5} />
        <path d="M -200 0 Q 0 40 200 0" fill="none" stroke={WHITE} strokeWidth={5} opacity={0.5} />
        <path d="M 0 -230 Q 60 0 0 230" fill="none" stroke={WHITE} strokeWidth={5} opacity={0.5} />
      </g>
      {nodes
        ? [[-120, -80], [90, -90], [40, 90], [-70, 70], [140, 40]].map(([nx, ny], i) => (
            <g key={i}>
              <circle cx={nx} cy={ny} r={14 + 4 * Math.sin(t * 4 + i)} fill={WHITE} stroke={INK} strokeWidth={5} />
              <circle cx={nx} cy={ny} r={26} fill={accent} opacity={0.25 + 0.2 * Math.sin(t * 4 + i)} />
            </g>
          ))
        : null}
      <ellipse cx={0} cy={0} rx={300} ry={90} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="4 18" opacity={0.4} transform={`rotate(-18)`} />
    </G>
  );
};

export const ServerRack: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; seed?: number}> = ({t, accent, x = 0, y = 0, s = 1, seed = 0}) => (
  <G x={x} y={y} s={s}>
    <R x={-80} y={-190} w={160} h={380} r={20} fill={INK} />
    {Array.from({length: 8}).map((_, i) => (
      <g key={i}>
        <rect x={-62} y={-166 + i * 42} width={124} height={30} rx={8} fill="#22345A" stroke="#3A5280" strokeWidth={3} />
        <circle cx={-42} cy={-151 + i * 42} r={6} fill={accent} opacity={Math.sin(t * 5 + i * 1.7 + seed) > 0 ? 1 : 0.25} />
        <circle cx={-22} cy={-151 + i * 42} r={6} fill="#3DDC84" opacity={Math.sin(t * 4 + i * 2.3 + seed) > 0.2 ? 1 : 0.25} />
        <rect x={-4} y={-156 + i * 42} width={52} height={8} rx={4} fill="#3A5280" />
      </g>
    ))}
  </G>
);

export const Cable: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; cut?: boolean}> = ({t, accent, x = 0, y = 0, s = 1, cut}) => (
  <G x={x} y={y} s={s}>
    <path d={cut ? 'M -260 40 Q -120 120 -20 40' : 'M -260 40 Q -120 120 -20 40 Q 80 -40 260 40'} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <path d={cut ? 'M -260 40 Q -120 120 -20 40' : 'M -260 40 Q -120 120 -20 40 Q 80 -40 260 40'} fill="none" stroke={accent} strokeWidth={12} strokeLinecap="round" />
    {cut ? (
      <g>
        <path d="M 0 40 L 40 100 Q 120 120 260 40" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <path d="M 0 40 L 40 100 Q 120 120 260 40" fill="none" stroke={accent} strokeWidth={12} strokeLinecap="round" />
        <path d="M -10 30 L 10 50 M 10 30 L -10 50" stroke="#FF6B6B" strokeWidth={10} strokeLinecap="round" />
        <circle cx={0} cy={40} r={26 + 8 * Math.sin(t * 10)} fill="#FFD34D" opacity={0.5} />
      </g>
    ) : (
      [0, 1, 2].map((i) => {
        const age = (t * 0.8 + i / 3) % 1;
        const px = -260 + age * 520;
        const py = 40 + Math.sin((px / 520) * Math.PI * 2) * 40;
        return <circle key={i} cx={px} cy={py} r={10} fill={WHITE} stroke={INK} strokeWidth={4} />;
      })
    )}
  </G>
);

export const Cord: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; tangled?: boolean}> = ({t, accent, x = 0, y = 0, s = 1, tangled = true}) => (
  <G x={x} y={y} s={s}>
    <path
      d={
        tangled
          ? 'M -240 0 C -180 -140 -80 140 -20 0 C 40 -140 120 140 180 0 C 220 -80 260 -40 280 20'
          : 'M -240 0 Q 0 60 280 0'
      }
      fill="none"
      stroke={INK}
      strokeWidth={18}
      strokeLinecap="round"
    />
    <path
      d={
        tangled
          ? 'M -240 0 C -180 -140 -80 140 -20 0 C 40 -140 120 140 180 0 C 220 -80 260 -40 280 20'
          : 'M -240 0 Q 0 60 280 0'
      }
      fill="none"
      stroke={accent}
      strokeWidth={8}
      strokeLinecap="round"
    />
  </G>
);

export const Socket: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-70} y={-70} w={140} h={140} r={28} fill={WHITE} />
    <circle cx={-22} cy={-8} r={10} fill={INK} />
    <circle cx={22} cy={-8} r={10} fill={INK} />
    <rect x={-8} y={22} width={16} height={22} rx={6} fill={INK} />
    <circle cx={0} cy={0} r={96} fill={accent} opacity={0.12 + 0.08 * Math.sin(t * 4)} />
  </G>
);

export const Typewriter: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-150} y={-20} w={300} h={150} r={30} fill={accent} />
    <R x={-110} y={-150} w={220} h={150} r={12} fill={WHITE} />
    {[0, 1, 2, 3].map((i) => (
      <line key={i} x1={-86} y1={-124 + i * 28} x2={86 - (i % 2) * 30} y2={-124 + i * 28} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    ))}
    {Array.from({length: 3}).map((_, r) =>
      Array.from({length: 6}).map((_, c) => (
        <circle key={`${r}-${c}`} cx={-100 + c * 40} cy={-4 + r * 34} r={11} fill={Math.floor(t * 8 + r + c) % 7 === 0 ? accent : WHITE} stroke={INK} strokeWidth={4} />
      )),
    )}
    <rect x={-150} y={-40} width={300} height={22} rx={11} fill={INK} />
  </G>
);

export const FilingCabinet: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-110} y={-190} w={220} h={380} r={20} fill={WHITE} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <R x={-86} y={-164 + i * 88} w={172} h={70} r={14} fill={i === 1 ? accent : CREAM} sw={5} />
        <rect x={-30} y={-140 + i * 88} width={60} height={14} rx={7} fill={INK} />
      </g>
    ))}
    <g transform={`translate(${Math.sin(t * 2) * 8} 0)`}>
      <R x={-60} y={-260} w={120} h={70} r={10} fill={WHITE} sw={5} />
      <line x1={-36} y1={-240} x2={36} y2={-240} stroke={INK} strokeWidth={5} />
      <line x1={-36} y1={-220} x2={20} y2={-220} stroke={INK} strokeWidth={5} />
    </g>
  </G>
);

export const Moon: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <circle cx={0} cy={0} r={150} fill="#FFF1B8" stroke={INK} strokeWidth={SW} />
    <circle cx={-50} cy={-40} r={26} fill="#E8D48A" stroke={INK} strokeWidth={5} />
    <circle cx={46} cy={30} r={34} fill="#E8D48A" stroke={INK} strokeWidth={5} />
    <circle cx={-20} cy={70} r={18} fill="#E8D48A" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((i) => {
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i));
      return <path key={i} d={`M ${-230 + i * 110} ${-180 + (i % 2) * 60} l 0 22 M ${-241 + i * 110} ${-169 + (i % 2) * 60} l 22 0`} stroke={accent} strokeWidth={6} strokeLinecap="round" opacity={tw} />;
    })}
  </G>
);

export const Rocket: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const flame = 0.7 + 0.3 * Math.sin(t * 18);
  return (
    <G x={x} y={y} s={s}>
      <path d="M -34 80 Q 0 190 34 80 Z" fill={accent} stroke={INK} strokeWidth={SW} transform={`scale(1 ${flame})`} />
      <path d="M 0 -170 Q 70 -90 60 80 L -60 80 Q -70 -90 0 -170 Z" fill={WHITE} stroke={INK} strokeWidth={SW} />
      <circle cx={0} cy={-40} r={26} fill="#BFE8FF" stroke={INK} strokeWidth={SW} />
      <path d="M -60 20 L -110 90 L -60 80 Z" fill={accent} stroke={INK} strokeWidth={SW} />
      <path d="M 60 20 L 110 90 L 60 80 Z" fill={accent} stroke={INK} strokeWidth={SW} />
    </G>
  );
};

export const SlideRule: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-220} y={-40} w={440} h={80} r={14} fill={WHITE} />
    <rect x={-200} y={-18} width={400} height={36} rx={8} fill={CREAM} stroke={INK} strokeWidth={4} />
    {Array.from({length: 13}).map((_, i) => (
      <line key={i} x1={-190 + i * 31} y1={-18} x2={-190 + i * 31} y2={i % 3 === 0 ? 10 : -2} stroke={INK} strokeWidth={4} />
    ))}
    <rect x={-40 + Math.sin(t * 2) * 40} y={-52} width={26} height={104} rx={8} fill={accent} stroke={INK} strokeWidth={5} />
  </G>
);

export const Train: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-190} y={-60} w={260} h={140} r={26} fill={accent} />
    <R x={-80} y={-150} w={150} h={100} r={20} fill={WHITE} />
    <rect x={-56} y={-130} width={100} height={56} rx={10} fill="#BFE8FF" stroke={INK} strokeWidth={5} />
    <R x={70} y={-150} w={50} h={90} r={14} fill={WHITE} />
    {[0, 1, 2].map((i) => {
      const age = (t * 0.7 + i / 3) % 1;
      return <circle key={i} cx={95 + age * 60} cy={-170 - age * 80} r={16 + age * 26} fill={WHITE} stroke={INK} strokeWidth={4} opacity={(1 - age) * 0.8} />;
    })}
    {[-120, 20].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={90} r={38} fill={INK} />
        <circle cx={wx} cy={90} r={16} fill={WHITE} stroke={INK} strokeWidth={5} />
      </g>
    ))}
    <line x1={-300} y1={128} x2={300} y2={128} stroke={INK} strokeWidth={10} strokeLinecap="round" />
  </G>
);

export const Factory: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-200} y={-20} w={400} h={170} r={16} fill={WHITE} />
    <path d="M -200 -20 L -130 -90 L -60 -20 L 10 -90 L 80 -20 L 150 -90 L 200 -20 Z" fill={accent} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    {[-140, -20, 100].map((cx, i) => (
      <g key={cx}>
        <rect x={cx} y={-150} width={40} height={130} rx={10} fill={WHITE} stroke={INK} strokeWidth={SW} />
        {[0, 1, 2].map((k) => {
          const age = (t * 0.5 + k / 3 + i * 0.2) % 1;
          return <circle key={k} cx={cx + 20 + age * 30} cy={-160 - age * 90} r={14 + age * 22} fill={WHITE} stroke={INK} strokeWidth={4} opacity={(1 - age) * 0.8} />;
        })}
      </g>
    ))}
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-160 + i * 110} y={30} width={60} height={50} rx={10} fill="#BFE8FF" stroke={INK} strokeWidth={5} />
    ))}
  </G>
);

export const Finger: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; press?: number}> = ({t, accent, x = 0, y = 0, s = 1, press = 0.5}) => (
  <G x={x} y={y} s={s}>
    <path d="M -46 -240 L -46 -20 Q -46 40 0 40 Q 46 40 46 -20 L 46 -240 Z" fill="#FFD9B8" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -46 -240 L -46 -20 Q -46 40 0 40 Q 46 40 46 -20 L 46 -240" fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <ellipse cx={0} cy={-8} rx={26} ry={18} fill="#FFE8D2" stroke={INK} strokeWidth={5} />
    <path d="M -28 -70 Q 0 -50 28 -70" fill="none" stroke={INK} strokeWidth={5} opacity={0.5} />
    <circle cx={0} cy={40} r={30 + press * 26} fill={accent} opacity={0.25} />
  </G>
);

export const Glove: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -70 100 L -70 -40 Q -70 -80 -30 -80 Q 0 -80 0 -40 L 0 -100 Q 0 -140 34 -140 Q 68 -140 68 -100 L 68 100 Z" fill={accent} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -70 -20 Q -120 -40 -110 -80 Q -100 -110 -70 -80" fill={accent} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -68 40 L 68 40" stroke={INK} strokeWidth={6} />
    <path d="M -50 40 L -50 100 M 50 40 L 50 100" stroke={INK} strokeWidth={5} opacity={0.5} />
  </G>
);

export const Chip: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  return (
    <G x={x} y={y} s={s}>
      {Array.from({length: 5}).map((_, i) => (
        <g key={i}>
          <rect x={-100 + i * 44} y={-150} width={22} height={40} rx={6} fill="#FFD34D" stroke={INK} strokeWidth={5} />
          <rect x={-100 + i * 44} y={110} width={22} height={40} rx={6} fill="#FFD34D" stroke={INK} strokeWidth={5} />
          <rect x={-150} y={-100 + i * 44} width={40} height={22} rx={6} fill="#FFD34D" stroke={INK} strokeWidth={5} />
          <rect x={110} y={-100 + i * 44} width={40} height={22} rx={6} fill="#FFD34D" stroke={INK} strokeWidth={5} />
        </g>
      ))}
      <R x={-120} y={-120} w={240} h={240} r={28} fill={INK} />
      <R x={-86} y={-86} w={172} h={172} r={20} fill={accent} sw={5} />
      <circle cx={0} cy={0} r={40 + pulse * 10} fill={WHITE} opacity={0.85} />
      <circle cx={0} cy={0} r={22} fill={accent} stroke={INK} strokeWidth={5} />
    </G>
  );
};

export const Wave: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; freq?: number; amp?: number; phase?: number; w?: number; color?: string}> = ({
  t,
  accent,
  x = 0,
  y = 0,
  s = 1,
  freq = 3,
  amp = 50,
  phase = 0,
  w = 520,
  color,
}) => {
  let d = '';
  for (let i = 0; i <= 80; i++) {
    const px = -w / 2 + (i / 80) * w;
    const py = Math.sin((i / 80) * Math.PI * 2 * freq + t * 4 + phase) * amp;
    d += `${i === 0 ? 'M' : 'L'}${px.toFixed(1)} ${py.toFixed(1)} `;
  }
  return (
    <G x={x} y={y} s={s}>
      <path d={d} fill="none" stroke={color ?? accent} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
};

export const Speedometer: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; value?: number}> = ({t, accent, x = 0, y = 0, s = 1, value = 0.8}) => {
  const ang = -120 + value * 240 + Math.sin(t * 5) * 4;
  return (
    <G x={x} y={y} s={s}>
      <path d="M -150 40 A 150 150 0 0 1 150 40" fill={WHITE} stroke={INK} strokeWidth={SW} strokeLinecap="round" />
      <path d="M -150 40 A 150 150 0 0 1 150 40" fill="none" stroke={accent} strokeWidth={22} strokeLinecap="round" strokeDasharray="0 999" opacity={0.25} />
      {Array.from({length: 9}).map((_, i) => {
        const a = (-120 + i * 30) * (Math.PI / 180);
        return <line key={i} x1={Math.cos(a) * 112} y1={40 + Math.sin(a) * 112} x2={Math.cos(a) * 132} y2={40 + Math.sin(a) * 132} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      })}
      <g transform={`rotate(${ang} 0 40)`}>
        <line x1={0} y1={40} x2={0} y2={-80} stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <line x1={0} y1={40} x2={0} y2={-76} stroke={accent} strokeWidth={6} strokeLinecap="round" />
      </g>
      <circle cx={0} cy={40} r={22} fill={accent} stroke={INK} strokeWidth={SW} />
    </G>
  );
};

export const IconBadge: React.FC<{kind: string; t: number; accent: string; x?: number; y?: number; s?: number; crossed?: boolean}> = ({kind, t, accent, x = 0, y = 0, s = 1, crossed}) => {
  const glyph = () => {
    switch (kind) {
      case 'map':
        return <path d="M 0 -44 Q 34 -44 34 -8 Q 34 22 0 52 Q -34 22 -34 -8 Q -34 -44 0 -44 Z M 0 -16 a 12 12 0 1 0 0.1 0" fill={accent} stroke={INK} strokeWidth={5} />;
      case 'card':
        return (
          <g>
            <rect x={-46} y={-30} width={92} height={60} rx={12} fill={accent} stroke={INK} strokeWidth={5} />
            <rect x={-46} y={-14} width={92} height={14} fill={INK} />
            <rect x={-34} y={10} width={26} height={8} rx={4} fill={INK} />
          </g>
        );
      case 'play':
        return <path d="M -20 -36 L 38 0 L -20 36 Z" fill={accent} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
      case 'car':
        return (
          <g>
            <path d="M -50 16 L -38 -22 Q -32 -36 -16 -36 L 16 -36 Q 32 -36 38 -22 L 50 16 Z" fill={accent} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <circle cx={-26} cy={20} r={14} fill={INK} />
            <circle cx={26} cy={20} r={14} fill={INK} />
          </g>
        );
      case 'plane':
        return <path d="M -50 8 L 50 -28 L 18 6 L 44 34 L 22 34 L 0 12 L -26 28 L -30 8 Z" fill={accent} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
      case 'hospital':
        return (
          <g>
            <rect x={-46} y={-46} width={92} height={92} rx={20} fill={accent} stroke={INK} strokeWidth={5} />
            <rect x={-10} y={-30} width={20} height={60} rx={6} fill={WHITE} stroke={INK} strokeWidth={4} />
            <rect x={-30} y={-10} width={60} height={20} rx={6} fill={WHITE} stroke={INK} strokeWidth={4} />
          </g>
        );
      case 'bank':
        return (
          <g>
            <path d="M -50 -20 L 0 -52 L 50 -20 Z" fill={accent} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <rect x={-40} y={-20} width={80} height={50} rx={8} fill={WHITE} stroke={INK} strokeWidth={5} />
            <rect x={-12} y={-6} width={24} height={36} rx={6} fill={accent} stroke={INK} strokeWidth={4} />
          </g>
        );
      case 'shop':
        return (
          <g>
            <path d="M -46 -20 L -36 -50 L 36 -50 L 46 -20 Z" fill={accent} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <rect x={-38} y={-20} width={76} height={62} rx={10} fill={WHITE} stroke={INK} strokeWidth={5} />
            <rect x={-12} y={0} width={24} height={42} rx={6} fill={accent} stroke={INK} strokeWidth={4} />
          </g>
        );
      case 'phone':
        return <path d="M -34 -44 Q -46 -44 -44 -28 Q -34 30 28 44 Q 44 46 44 32 L 44 16 Q 44 8 34 6 L 18 2 Q 10 0 6 8 L 2 16 Q -16 8 -24 -10 L -16 -14 Q -8 -18 -10 -26 L -14 -40 Q -16 -44 -24 -44 Z" fill={accent} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
      case 'emergency':
        return (
          <g>
            <circle cx={0} cy={0} r={48} fill={accent} stroke={INK} strokeWidth={5} />
            <path d="M 0 -28 L 0 28 M -28 0 L 28 0" stroke={WHITE} strokeWidth={14} strokeLinecap="round" />
          </g>
        );
      case 'wifi':
        return (
          <g>
            <path d="M -44 -16 Q 0 -52 44 -16" fill="none" stroke={accent} strokeWidth={12} strokeLinecap="round" />
            <path d="M -28 6 Q 0 -18 28 6" fill="none" stroke={accent} strokeWidth={12} strokeLinecap="round" />
            <circle cx={0} cy={30} r={10} fill={accent} stroke={INK} strokeWidth={4} />
          </g>
        );
      case 'gps':
        return <path d="M 0 -48 L 44 36 L 0 18 L -44 36 Z" fill={accent} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
      case 'mri':
        return (
          <g>
            <rect x={-50} y={-40} width={100} height={80} rx={24} fill={accent} stroke={INK} strokeWidth={5} />
            <circle cx={0} cy={0} r={24} fill={WHITE} stroke={INK} strokeWidth={5} />
            <circle cx={0} cy={0} r={10} fill={INK} />
          </g>
        );
      case 'cloud':
        return (
          <g>
            <circle cx={-26} cy={6} r={24} fill={accent} stroke={INK} strokeWidth={5} />
            <circle cx={0} cy={-12} r={30} fill={accent} stroke={INK} strokeWidth={5} />
            <circle cx={28} cy={8} r={22} fill={accent} stroke={INK} strokeWidth={5} />
            <rect x={-26} y={6} width={54} height={24} fill={accent} />
          </g>
        );
      case 'game':
        return (
          <g>
            <rect x={-50} y={-28} width={100} height={60} rx={26} fill={accent} stroke={INK} strokeWidth={5} />
            <path d="M -26 -8 L -26 12 M -36 2 L -16 2" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <circle cx={22} cy={-4} r={7} fill={INK} />
            <circle cx={34} cy={8} r={7} fill={INK} />
          </g>
        );
      case 'weather':
        return (
          <g>
            <circle cx={-22} cy={-14} r={22} fill="#FFD34D" stroke={INK} strokeWidth={5} />
            <circle cx={8} cy={10} r={24} fill={WHITE} stroke={INK} strokeWidth={5} />
            <circle cx={34} cy={14} r={18} fill={WHITE} stroke={INK} strokeWidth={5} />
          </g>
        );
      case 'check':
        return <path d="M -34 2 L -8 28 L 38 -26" fill="none" stroke={accent} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />;
      default:
        return <circle cx={0} cy={0} r={36} fill={accent} stroke={INK} strokeWidth={5} />;
    }
  };
  return (
    <G x={x} y={y} s={s}>
      <circle cx={0} cy={0} r={66} fill={WHITE} stroke={INK} strokeWidth={SW} />
      <circle cx={0} cy={0} r={66} fill={accent} opacity={0.12 + 0.08 * Math.sin(t * 3)} />
      {glyph()}
      {crossed ? (
        <g>
          <line x1={-52} y1={-52} x2={52} y2={52} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <line x1={52} y1={-52} x2={-52} y2={52} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        </g>
      ) : null}
    </G>
  );
};

export const Fridge: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-110} y={-190} w={220} h={380} r={26} fill={WHITE} />
    <line x1={-110} y1={-50} x2={110} y2={-50} stroke={INK} strokeWidth={SW} />
    <rect x={-80} y={-160} width={16} height={80} rx={8} fill={accent} stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-30} width={16} height={100} rx={8} fill={accent} stroke={INK} strokeWidth={5} />
    <circle cx={40} cy={-120} r={12} fill={accent} opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 3))} />
  </G>
);

export const IceBucket: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -120 -40 L -90 120 L 90 120 L 120 -40 Z" fill={accent} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <ellipse cx={0} cy={-40} rx={120} ry={30} fill={WHITE} stroke={INK} strokeWidth={SW} />
    {[-60, -20, 20, 60].map((ix, i) => (
      <rect key={i} x={ix - 18} y={-70 - (i % 2) * 14} width={36} height={36} rx={8} fill="#BFE8FF" stroke={INK} strokeWidth={5} transform={`rotate(${i * 14 - 20} ${ix} -50)`} />
    ))}
    <Can t={t} accent={accent} x={0} y={-110} s={0.42} />
  </G>
);

export const Shield: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M 0 -110 L 96 -74 L 96 10 Q 96 90 0 130 Q -96 90 -96 10 L -96 -74 Z" fill={accent} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -36 6 L -8 36 L 44 -24" fill="none" stroke={WHITE} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={0} cy={0} r={130} fill={accent} opacity={0.1 + 0.06 * Math.sin(t * 3)} />
  </G>
);

export const Sparkle: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; delay?: number}> = ({t, accent, x = 0, y = 0, s = 1, delay = 0}) => {
  const k = 0.6 + 0.4 * Math.sin(t * 5 + delay);
  return (
    <G x={x} y={y} s={s * k}>
      <path d="M 0 -26 Q 4 -4 26 0 Q 4 4 0 26 Q -4 4 -26 0 Q -4 -4 0 -26 Z" fill={accent} stroke={INK} strokeWidth={4} />
    </G>
  );
};

export const Clock: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <circle cx={0} cy={0} r={70} fill={WHITE} stroke={INK} strokeWidth={SW} />
    <line x1={0} y1={0} x2={Math.cos(t * 2) * 34} y2={Math.sin(t * 2) * 34} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.cos(t * 0.5) * 48} y2={Math.sin(t * 0.5) * 48} stroke={accent} strokeWidth={10} strokeLinecap="round" />
    <circle cx={0} cy={0} r={10} fill={INK} />
  </G>
);

export const Wheat: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M 0 120 Q 10 0 0 -130" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    {Array.from({length: 6}).map((_, i) => (
      <g key={i}>
        <ellipse cx={-22} cy={-100 + i * 34} rx={18} ry={12} fill={accent} stroke={INK} strokeWidth={5} transform={`rotate(-28 -22 ${-100 + i * 34})`} />
        <ellipse cx={22} cy={-100 + i * 34} rx={18} ry={12} fill={accent} stroke={INK} strokeWidth={5} transform={`rotate(28 22 ${-100 + i * 34})`} />
      </g>
    ))}
    <ellipse cx={0} cy={-140} rx={16} ry={24} fill={accent} stroke={INK} strokeWidth={5} />
  </G>
);

export const Cloud: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <circle cx={-50} cy={10} r={40} fill={WHITE} stroke={INK} strokeWidth={SW} />
    <circle cx={0} cy={-20} r={54} fill={WHITE} stroke={INK} strokeWidth={SW} />
    <circle cx={56} cy={12} r={38} fill={WHITE} stroke={INK} strokeWidth={SW} />
    <rect x={-50} y={10} width={106} height={40} fill={WHITE} />
  </G>
);

export const Sun: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <g transform={`rotate(${t * 20})`}>
      {Array.from({length: 8}).map((_, i) => (
        <line key={i} x1={Math.cos((i * Math.PI) / 4) * 66} y1={Math.sin((i * Math.PI) / 4) * 66} x2={Math.cos((i * Math.PI) / 4) * 92} y2={Math.sin((i * Math.PI) / 4) * 92} stroke={accent} strokeWidth={12} strokeLinecap="round" />
      ))}
    </g>
    <circle cx={0} cy={0} r={52} fill="#FFD34D" stroke={INK} strokeWidth={SW} />
  </G>
);

export const Tree: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-16} y={0} width={32} height={110} rx={10} fill="#B97A4A" stroke={INK} strokeWidth={SW} />
    <circle cx={0} cy={-40} r={76} fill={accent} stroke={INK} strokeWidth={SW} />
    <circle cx={-44} cy={-4} r={44} fill={accent} stroke={INK} strokeWidth={SW} />
    <circle cx={44} cy={-4} r={44} fill={accent} stroke={INK} strokeWidth={SW} />
    <circle cx={-20} cy={-60} r={14} fill={WHITE} opacity={0.35} />
  </G>
);

export const Arrow: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; rot?: number; dashed?: boolean}> = ({t, accent, x = 0, y = 0, s = 1, rot = 0, dashed}) => (
  <G x={x} y={y} s={s} rot={rot}>
    <path d="M -80 0 L 60 0" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeDasharray={dashed ? '18 18' : undefined} strokeDashoffset={dashed ? -t * 60 : undefined} />
    <path d="M -80 0 L 60 0" stroke={accent} strokeWidth={8} strokeLinecap="round" strokeDasharray={dashed ? '18 18' : undefined} strokeDashoffset={dashed ? -t * 60 : undefined} />
    <path d="M 44 -26 L 78 0 L 44 26" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 44 -26 L 78 0 L 44 26" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </G>
);

/* ------------------------------------------------------------------ */
/* 2026-12-19 props                                                    */
/* ------------------------------------------------------------------ */

export const Envelope: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; rot?: number}> = ({t, accent, x = 0, y = 0, s = 1, rot = 0}) => (
  <G x={x} y={y} s={s} rot={rot}>
    <R x={-110} y={-72} w={220} h={144} r={20} fill={WHITE} />
    <path d="M -104 -64 L 0 14 L 104 -64" fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <circle cx={0} cy={14} r={20 + 2 * Math.sin(t * 4)} fill={accent} stroke={INK} strokeWidth={5} />
    <path d="M -6 14 L -1 20 L 8 8" fill="none" stroke={WHITE} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </G>
);

export const NewspaperPress: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const roll = (t * 90) % 360;
  return (
    <G x={x} y={y} s={s}>
      <R x={-260} y={-150} w={520} h={300} r={36} fill={WHITE} />
      <R x={-230} y={-120} w={460} h={70} r={20} fill={accent} />
      {[-150, 0, 150].map((cx, i) => (
        <g key={i} transform={`rotate(${roll * (i % 2 ? -1 : 1)} ${cx} 40)`}>
          <circle cx={cx} cy={40} r={58} fill={CREAM} stroke={INK} strokeWidth={SW} />
          <line x1={cx - 40} y1={40} x2={cx + 40} y2={40} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <line x1={cx} y1={0} x2={cx} y2={80} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
      <path d="M -230 110 Q -120 150 0 110 Q 120 70 230 110" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M -230 110 Q -120 150 0 110 Q 120 70 230 110" fill="none" stroke={accent} strokeWidth={7} strokeLinecap="round" />
      {[0, 1, 2].map((i) => {
        const age = (t * 0.8 + i / 3) % 1;
        return (
          <g key={i} transform={`translate(${230 + age * 110} ${-40 - age * 80}) rotate(${age * 40 - 10})`} opacity={1 - age}>
            <rect x={-34} y={-44} width={68} height={88} rx={8} fill={WHITE} stroke={INK} strokeWidth={5} />
            <line x1={-22} y1={-24} x2={22} y2={-24} stroke={accent} strokeWidth={6} strokeLinecap="round" />
            <line x1={-22} y1={-6} x2={18} y2={-6} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <line x1={-22} y1={12} x2={10} y2={12} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      })}
    </G>
  );
};

export const Truck: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-220} y={-90} w={260} h={150} r={22} fill={accent} />
    <path d="M 40 -50 L 130 -50 L 190 10 L 190 60 L 40 60 Z" fill={WHITE} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <rect x={72} y={-28} width={70} height={44} rx={10} fill="#BFE8FF" stroke={INK} strokeWidth={5} />
    {[-140, -20, 120].map((cx, i) => (
      <g key={i}>
        <circle cx={cx} cy={72} r={34} fill={INK} />
        <circle cx={cx} cy={72} r={14} fill={accent} />
      </g>
    ))}
    {[0, 1, 2].map((i) => {
      const age = (t * 1.2 + i / 3) % 1;
      return <line key={i} x1={-260 - age * 60} y1={-40 + i * 34} x2={-220 - age * 60} y2={-40 + i * 34} stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={1 - age} />;
    })}
  </G>
);

export const Satellite: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.4) * 6}>
    <rect x={-150} y={-46} width={110} height={92} rx={12} fill={accent} stroke={INK} strokeWidth={SW} />
    <rect x={40} y={-46} width={110} height={92} rx={12} fill={accent} stroke={INK} strokeWidth={SW} />
    {[-120, -80, 80, 120].map((lx) => (
      <line key={lx} x1={lx} y1={-44} x2={lx} y2={44} stroke={INK} strokeWidth={4} opacity={0.5} />
    ))}
    <R x={-48} y={-64} w={96} h={128} r={22} fill={WHITE} />
    <circle cx={0} cy={0} r={22} fill={accent} stroke={INK} strokeWidth={5} />
    <path d="M 0 -64 L 0 -104" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M -34 -104 Q 0 -140 34 -104" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    {[0, 1, 2].map((i) => {
      const age = (t * 0.9 + i / 3) % 1;
      return <path key={i} d={`M ${-40 - age * 60} ${-120 - age * 40} Q ${0 - age * 60} ${-160 - age * 40} ${40 - age * 60} ${-120 - age * 40}`} fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" opacity={1 - age} />;
    })}
  </G>
);

export const Dish: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -120 -40 Q 0 120 120 -40 Q 0 -10 -120 -40 Z" fill={WHITE} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -90 -22 Q 0 70 90 -22" fill="none" stroke={accent} strokeWidth={10} strokeLinecap="round" />
    <line x1={0} y1={10} x2={0} y2={120} stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <line x1={-70} y1={130} x2={70} y2={130} stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <circle cx={0} cy={-46} r={14} fill={accent} stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => {
      const age = (t * 0.8 + i / 3) % 1;
      return <path key={i} d={`M ${-30 - age * 50} ${-70 - age * 40} Q 0 ${-110 - age * 40} ${30 + age * 50} ${-70 - age * 40}`} fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" opacity={1 - age} />;
    })}
  </G>
);

export const WindTurbine: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; speed?: number}> = ({t, accent, x = 0, y = 0, s = 1, speed = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -18 240 L -8 -120 L 8 -120 L 18 240 Z" fill={WHITE} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <R x={-34} y={-150} w={68} h={44} r={18} fill={accent} />
    <g transform={`rotate(${t * 110 * speed} 0 -128)`}>
      {[0, 120, 240].map((a) => (
        <path key={a} d="M 0 -128 Q 26 -230 6 -330 Q -18 -230 0 -128 Z" fill={WHITE} stroke={INK} strokeWidth={SW} strokeLinejoin="round" transform={`rotate(${a} 0 -128)`} />
      ))}
    </g>
    <circle cx={0} cy={-128} r={18} fill={accent} stroke={INK} strokeWidth={SW} />
  </G>
);

export const Watch: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; level?: number}> = ({t, accent, x = 0, y = 0, s = 1, level = 0.8}) => (
  <G x={x} y={y} s={s}>
    <R x={-52} y={-190} w={104} h={120} r={26} fill={accent} />
    <R x={-52} y={70} w={104} h={120} r={26} fill={accent} />
    <R x={-96} y={-112} w={192} h={224} r={46} fill={WHITE} />
    <R x={-74} y={-88} w={148} h={176} r={32} fill={INK} />
    <circle cx={0} cy={-10} r={46} fill="none" stroke={accent} strokeWidth={12} strokeDasharray={`${289 * level} 289`} transform="rotate(-90)" />
    <line x1={0} y1={-10} x2={0} y2={-44} stroke={WHITE} strokeWidth={8} strokeLinecap="round" />
    <line x1={0} y1={-10} x2={28} y2={6} stroke={accent} strokeWidth={8} strokeLinecap="round" />
    <circle cx={0} cy={-10} r={9} fill={WHITE} />
    <circle cx={76} cy={-56} r={12} fill={accent} stroke={INK} strokeWidth={5} />
  </G>
);

export const IceShelf: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -280 80 L -240 -40 L -150 -90 L -60 -50 L 20 -110 L 120 -70 L 210 -100 L 280 20 L 260 100 L -260 100 Z" fill="#DDF6FF" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -240 -40 L -150 -90 L -60 -50 L 20 -110 L 120 -70 L 210 -100 L 240 -20" fill="none" stroke={accent} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -300 120 Q -220 90 -140 120 T 20 120 T 180 120 T 320 120 L 320 210 L -300 210 Z" fill="#9ED8FF" stroke={INK} strokeWidth={SW} />
    {[0, 1, 2].map((i) => {
      const age = (t * 0.5 + i / 3) % 1;
      return <path key={i} d={`M ${-180 + i * 180} ${-130 - age * 60} q -14 20 0 34 q 14 -14 0 -34`} fill={WHITE} stroke={INK} strokeWidth={5} opacity={1 - age} />;
    })}
  </G>
);

export const Ship: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 2) * 3}>
    <path d="M -220 20 L 220 20 L 170 110 L -170 110 Z" fill={accent} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <R x={-90} y={-90} w={180} h={110} r={18} fill={WHITE} />
    {[-50, 0, 50].map((cx) => (
      <circle key={cx} cx={cx} cy={-36} r={16} fill="#BFE8FF" stroke={INK} strokeWidth={5} />
    ))}
    <line x1={0} y1={-90} x2={0} y2={-170} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M 0 -170 L 70 -140 L 0 -110 Z" fill={accent} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -300 130 Q -220 100 -140 130 T 20 130 T 180 130 T 320 130" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
  </G>
);

export const Penguin: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 3) * 4}>
    <ellipse cx={0} cy={0} rx={62} ry={86} fill={INK} />
    <ellipse cx={0} cy={18} rx={38} ry={58} fill={WHITE} />
    <circle cx={-20} cy={-36} r={9} fill={WHITE} />
    <circle cx={20} cy={-36} r={9} fill={WHITE} />
    <circle cx={-18} cy={-34} r={4} fill={INK} />
    <circle cx={22} cy={-34} r={4} fill={INK} />
    <path d="M -14 -18 L 14 -18 L 0 0 Z" fill={accent} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -50 10 Q -90 30 -60 60" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M 50 10 Q 90 30 60 60" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <ellipse cx={-26} cy={88} rx={24} ry={10} fill={accent} stroke={INK} strokeWidth={5} />
    <ellipse cx={26} cy={88} rx={24} ry={10} fill={accent} stroke={INK} strokeWidth={5} />
  </G>
);

export const CarWash: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -230 170 L -230 -80 Q -230 -170 -140 -170 L 140 -170 Q 230 -170 230 -80 L 230 170" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
    <path d="M -230 170 L -230 -80 Q -230 -170 -140 -170 L 140 -170 Q 230 -170 230 -80 L 230 170" fill="none" stroke={accent} strokeWidth={18} strokeLinecap="round" />
    {[-120, 120].map((cx, i) => (
      <g key={cx} transform={`rotate(${t * 240 * (i ? -1 : 1)} ${cx} -40)`}>
        <circle cx={cx} cy={-40} r={62} fill={WHITE} stroke={INK} strokeWidth={SW} />
        {Array.from({length: 8}).map((_, k) => {
          const a = (k / 8) * Math.PI * 2;
          return <line key={k} x1={cx + Math.cos(a) * 22} y1={-40 + Math.sin(a) * 22} x2={cx + Math.cos(a) * 58} y2={-40 + Math.sin(a) * 58} stroke={accent} strokeWidth={10} strokeLinecap="round" />;
        })}
        <circle cx={cx} cy={-40} r={20} fill={accent} stroke={INK} strokeWidth={5} />
      </g>
    ))}
    {[0, 1, 2, 3, 4].map((i) => {
      const age = (t * 1.4 + i / 5) % 1;
      return <path key={i} d={`M ${-160 + i * 80} ${-130 + age * 240} q -10 16 0 26 q 10 -10 0 -26`} fill="#9ED8FF" stroke={INK} strokeWidth={4} opacity={1 - age} />;
    })}
  </G>
);

export const Cloth: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 2) * 4}>
    <path d="M -130 -60 L 110 -80 L 140 60 L -100 84 Z" fill={accent} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -100 -30 L 100 -48 M -86 0 L 112 -18 M -72 30 L 124 12" stroke={WHITE} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    <path d="M -130 -60 L -100 84 L -130 100 L -160 -44 Z" fill={WHITE} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </G>
);

export const Droplet: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M 0 -90 Q 70 10 70 50 Q 70 110 0 110 Q -70 110 -70 50 Q -70 10 0 -90 Z" fill="#9ED8FF" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -30 40 Q -30 76 0 84" fill="none" stroke={WHITE} strokeWidth={10} strokeLinecap="round" />
    <circle cx={0} cy={50 + Math.sin(t * 4) * 6} r={10} fill={accent} opacity={0.8} />
  </G>
);

export const Padlock: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; open?: boolean}> = ({t, accent, x = 0, y = 0, s = 1, open}) => (
  <G x={x} y={y} s={s}>
    <path d={open ? 'M -50 -40 L -50 -110 Q -50 -170 0 -170 Q 50 -170 50 -110' : 'M -50 -40 L -50 -110 Q -50 -170 0 -170 Q 50 -170 50 -110 L 50 -40'} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <path d={open ? 'M -50 -40 L -50 -110 Q -50 -170 0 -170 Q 50 -170 50 -110' : 'M -50 -40 L -50 -110 Q -50 -170 0 -170 Q 50 -170 50 -110 L 50 -40'} fill="none" stroke={accent} strokeWidth={12} strokeLinecap="round" />
    <R x={-96} y={-50} w={192} h={170} r={34} fill={accent} />
    <circle cx={0} cy={20} r={22} fill={INK} />
    <rect x={-8} y={30} width={16} height={44} rx={8} fill={INK} />
    <circle cx={0} cy={20} r={40 + 4 * Math.sin(t * 4)} fill={WHITE} opacity={0.18} />
  </G>
);

export const Key: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number; rot?: number}> = ({t, accent, x = 0, y = 0, s = 1, rot = 0}) => (
  <G x={x} y={y} s={s} rot={rot}>
    <circle cx={-90} cy={0} r={58} fill="none" stroke={INK} strokeWidth={28} />
    <circle cx={-90} cy={0} r={58} fill="none" stroke={accent} strokeWidth={14} />
    <line x1={-34} y1={0} x2={140} y2={0} stroke={INK} strokeWidth={28} strokeLinecap="round" />
    <line x1={-34} y1={0} x2={140} y2={0} stroke={accent} strokeWidth={14} strokeLinecap="round" />
    <path d="M 80 0 L 80 42 M 120 0 L 120 42" stroke={INK} strokeWidth={20} strokeLinecap="round" />
    <path d="M 80 0 L 80 42 M 120 0 L 120 42" stroke={accent} strokeWidth={9} strokeLinecap="round" />
  </G>
);

export const Dice: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.6) * 8}>
    <R x={-90} y={-90} w={180} h={180} r={34} fill={WHITE} />
    {[[-44, -44], [44, -44], [0, 0], [-44, 44], [44, 44]].map(([dx, dy], i) => (
      <circle key={i} cx={dx} cy={dy} r={15} fill={i === 2 ? accent : INK} />
    ))}
  </G>
);

export const Supercomputer: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    {[-180, 0, 180].map((cx, i) => (
      <g key={i}>
        <R x={cx - 76} y={-190} w={152} h={380} r={22} fill={INK} />
        {Array.from({length: 7}).map((_, k) => (
          <g key={k}>
            <rect x={cx - 58} y={-164 + k * 46} width={116} height={32} rx={8} fill="#22345A" stroke="#3A5280" strokeWidth={3} />
            <circle cx={cx - 38} cy={-148 + k * 46} r={6} fill={accent} opacity={Math.sin(t * 6 + k * 1.4 + i) > 0 ? 1 : 0.25} />
            <circle cx={cx - 18} cy={-148 + k * 46} r={6} fill="#3DDC84" opacity={Math.sin(t * 5 + k * 2 + i) > 0.1 ? 1 : 0.25} />
            <rect x={cx} y={-154 + k * 46} width={48} height={8} rx={4} fill="#3A5280" />
          </g>
        ))}
      </g>
    ))}
    <path d="M -260 -220 Q 0 -300 260 -220" fill="none" stroke={accent} strokeWidth={10} strokeLinecap="round" strokeDasharray="20 18" strokeDashoffset={-t * 80} />
    <circle cx={0} cy={-250} r={18} fill={accent} stroke={INK} strokeWidth={5} />
  </G>
);

export const MorseKey: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const press = Math.max(0, Math.sin(t * 7)) * 14;
  return (
    <G x={x} y={y} s={s}>
      <R x={-190} y={60} w={380} h={60} r={20} fill={accent} />
      <R x={-140} y={-10} w={70} h={80} r={16} fill={WHITE} />
      <line x1={-105} y1={0} x2={150} y2={-60 + press} stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <line x1={-105} y1={0} x2={150} y2={-60 + press} stroke={accent} strokeWidth={10} strokeLinecap="round" />
      <circle cx={160} cy={-64 + press} r={34} fill={INK} />
      <circle cx={160} cy={-64 + press} r={18} fill={accent} />
      <circle cx={-105} cy={0} r={16} fill={WHITE} stroke={INK} strokeWidth={5} />
      {press > 4 ? (
        <g>
          <path d="M 190 -100 L 230 -140 M 210 -70 L 260 -90 M 180 -130 L 200 -180" stroke={accent} strokeWidth={8} strokeLinecap="round" />
        </g>
      ) : null}
    </G>
  );
};

export const Fingerprint: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <R x={-150} y={-170} w={300} h={340} r={54} fill={WHITE} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const r = 34 + i * 22;
      const dash = 40 + i * 8;
      return (
        <path
          key={i}
          d={`M 0 ${-r * 0.7} Q ${r} ${-r * 0.7} ${r} 0 Q ${r} ${r * 0.9} 0 ${r * 0.9} Q ${-r} ${r * 0.9} ${-r} 0 Q ${-r} ${-r * 0.7} 0 ${-r * 0.7}`}
          fill="none"
          stroke={i % 2 ? accent : INK}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${18 + i * 4}`}
          strokeDashoffset={t * (i % 2 ? 30 : -30)}
        />
      );
    })}
    <circle cx={0} cy={0} r={180 + 8 * Math.sin(t * 4)} fill={accent} opacity={0.1} />
  </G>
);

export const Fan: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <circle cx={0} cy={0} r={120} fill={WHITE} stroke={INK} strokeWidth={SW} />
    <g transform={`rotate(${t * 300})`}>
      {[0, 120, 240].map((a) => (
        <path key={a} d="M 0 0 Q 30 -70 0 -100 Q -30 -70 0 0 Z" fill={accent} stroke={INK} strokeWidth={5} strokeLinejoin="round" transform={`rotate(${a})`} />
      ))}
    </g>
    <circle cx={0} cy={0} r={22} fill={INK} />
    <circle cx={0} cy={0} r={10} fill={accent} />
  </G>
);
