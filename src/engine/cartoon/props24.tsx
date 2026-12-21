import React from 'react';
import {G, INK, WHITE, withAlpha} from './props';

/**
 * 2026-12-23 art props. Every prop here is new: gradients, soft shadows,
 * highlight glints, one consistent 4 px outline (OL) and inner detail lines (DL).
 * All colour beyond ink / white / warm paper comes from the episode accent.
 */
export const OL = 4;
const DL = 3;

const hex2 = (hex: string) => {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
};
export const mixHex = (a: string, b: string, amt: number) => {
  const A = hex2(a);
  const B = hex2(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * amt));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};
const light = (hex: string, amt = 0.4) => mixHex(hex, '#FFFFFF', amt);
const shade = (hex: string, amt = 0.28) => mixHex(hex, '#12203A', amt);

type P = {t: number; accent: string; x?: number; y?: number; s?: number};

const GradDef: React.FC<{id: string; from: string; to: string; vertical?: boolean}> = ({id, from, to, vertical = true}) => (
  <linearGradient id={id} x1="0" y1="0" x2={vertical ? '0' : '1'} y2={vertical ? '1' : '0'}>
    <stop offset="0" stopColor={from} />
    <stop offset="1" stopColor={to} />
  </linearGradient>
);

const Shadow: React.FC<{cx?: number; cy: number; rx: number; ry?: number}> = ({cx = 0, cy, rx, ry = 16}) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="rgba(18,32,58,0.15)" />
);

const Glint: React.FC<{d: string; opacity?: number}> = ({d, opacity = 0.65}) => (
  <path d={d} fill="none" stroke={WHITE} strokeWidth={7} strokeLinecap="round" opacity={opacity} />
);

/* ------------------------------------------------------------------ */
/* 1. AA battery electric car                                          */
/* ------------------------------------------------------------------ */
export const EvCarProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  return (
    <G x={x} y={y} s={s}>
      <defs>
        <GradDef id="g24-car" from={light(accent, 0.72)} to={accent} />
        <GradDef id="g24-carwin" from="#2A3A5E" to={INK} />
      </defs>
      <Shadow cy={128} rx={236} ry={22} />
      {/* charge glow */}
      <ellipse cx={-196} cy={22} rx={70 + pulse * 22} ry={70 + pulse * 22} fill={accent} opacity={0.22 * (1 - pulse * 0.4)} />
      {/* body */}
      <path
        d="M -238 72 Q -236 22 -188 8 L -118 -14 Q -68 -88 24 -92 L 118 -92 Q 172 -88 202 -22 L 228 4 Q 244 18 240 70 L 236 96 Q 234 110 218 110 L -220 110 Q -238 110 -238 96 Z"
        fill="url(#g24-car)"
        stroke={INK}
        strokeWidth={OL}
        strokeLinejoin="round"
      />
      {/* roof + window */}
      <path d="M -104 -8 Q -62 -70 22 -74 L 108 -74 Q 152 -70 178 -18 L 0 -18 Z" fill="url(#g24-carwin)" stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
      <path d="M -4 -68 L -40 -22 M 58 -70 L 34 -22" stroke={light(accent, 0.65)} strokeWidth={6} strokeLinecap="round" opacity={0.75} />
      {/* accent stripe and door */}
      <path d="M -232 56 L 236 56" stroke={WHITE} strokeWidth={10} opacity={0.75} strokeLinecap="round" />
      <path d="M 6 8 L 6 100" stroke={INK} strokeWidth={DL} opacity={0.45} />
      <rect x={22} y={40} width={40} height={9} rx={4.5} fill={INK} opacity={0.55} />
      {/* hood glint */}
      <Glint d="M -196 24 Q -140 12 -96 2" opacity={0.8} />
      {/* charge port */}
      <circle cx={-196} cy={22} r={22} fill={WHITE} stroke={INK} strokeWidth={OL} />
      <path d="M -192 6 L -204 26 L -195 26 L -200 40 L -186 18 L -195 18 Z" fill={accent} stroke={INK} strokeWidth={DL} strokeLinejoin="round" />
      {/* wheels */}
      {[-136, 138].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={108} r={50} fill={INK} />
          <circle cx={cx} cy={108} r={26} fill={accent} stroke={INK} strokeWidth={OL} />
          <circle cx={cx} cy={108} r={9} fill={WHITE} />
          <g transform={`rotate(${t * 160} ${cx} 108)`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <line key={a} x1={cx} y1={108} x2={cx + Math.cos((a * Math.PI) / 180) * 24} y2={108 + Math.sin((a * Math.PI) / 180) * 24} stroke={INK} strokeWidth={3} />
            ))}
          </g>
        </g>
      ))}
    </G>
  );
};

export const AaBatteryProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const pulse = 0.5 + 0.5 * Math.sin(t * 6);
  return (
    <G x={x} y={y} s={s}>
      <defs>
        <GradDef id="g24-aa" from={light(accent, 0.82)} to={light(accent, 0.18)} />
      </defs>
      <Shadow cy={158} rx={86} ry={15} />
      {/* charge ring */}
      <circle cx={0} cy={-20} r={128 + pulse * 14} fill="none" stroke={accent} strokeWidth={5} opacity={0.25 + 0.25 * pulse} />
      {/* cap */}
      <rect x={-22} y={-156} width={44} height={34} rx={9} fill={accent} stroke={INK} strokeWidth={OL} />
      <rect x={-12} y={-166} width={24} height={14} rx={6} fill={light(accent, 0.5)} stroke={INK} strokeWidth={OL} />
      {/* body */}
      <rect x={-56} y={-124} width={112} height={264} rx={20} fill="url(#g24-aa)" stroke={INK} strokeWidth={OL} />
      {/* accent band */}
      <rect x={-56} y={12} width={112} height={84} fill={accent} stroke={INK} strokeWidth={OL} />
      <rect x={-56} y={-30} width={112} height={10} fill={accent} opacity={0.9} stroke={INK} strokeWidth={DL} />
      {/* + sign and bolt */}
      <path d="M -22 -84 L 22 -84 M 0 -106 L 0 -62" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M 10 28 L -24 74 L -2 74 L -14 102 L 22 56 L 0 56 Z" fill={WHITE} stroke={INK} strokeWidth={DL} strokeLinejoin="round" />
      {/* label */}
      <text x={0} y={-38} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={26} fill={INK}>AA</text>
      {/* glints */}
      <Glint d="M -40 -108 L -40 4" opacity={0.85} />
      <Glint d="M -40 108 L -40 132" opacity={0.6} />
      <circle cx={0} cy={-20} r={140 + pulse * 10} fill="none" stroke={accent} strokeWidth={3} opacity={0.3 * (1 - pulse)} />
    </G>
  );
};

export const AaTrayProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const cols = 5;
  const rows = 3;
  return (
    <G x={x} y={y} s={s}>
      <defs>
        <GradDef id="g24-tray" from={light(accent, 0.85)} to={light(accent, 0.35)} />
      </defs>
      <Shadow cy={150} rx={196} ry={18} />
      {/* tray */}
      <rect x={-190} y={-124} width={380} height={270} rx={26} fill={WHITE} stroke={INK} strokeWidth={OL} />
      <rect x={-170} y={-104} width={340} height={230} rx={16} fill="url(#g24-tray)" stroke={INK} strokeWidth={DL} />
      {Array.from({length: rows}).map((_, r) =>
        Array.from({length: cols}).map((_, c) => {
          const cx = -132 + c * 66;
          const cy = -64 + r * 72;
          const glint = Math.sin(t * 4 + r + c) > 0.6;
          return (
            <g key={`${r}-${c}`} transform={`translate(${cx} ${cy})`}>
              <rect x={-21} y={-28} width={42} height={56} rx={9} fill={WHITE} stroke={INK} strokeWidth={OL} />
              <rect x={-21} y={-4} width={42} height={16} fill={accent} stroke={INK} strokeWidth={DL} />
              <rect x={-9} y={-36} width={18} height={10} rx={4} fill={accent} stroke={INK} strokeWidth={DL} />
              <path d="M -12 -20 L -12 6" stroke={WHITE} strokeWidth={5} strokeLinecap="round" opacity={0.9} />
              {glint ? <circle cx={12} cy={-22} r={6} fill={WHITE} opacity={0.85} /> : null}
            </g>
          );
        }),
      )}
      <Glint d="M -164 -94 L -80 -94" opacity={0.7} />
    </G>
  );
};

export const WallboxProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  return (
    <G x={x} y={y} s={s}>
      <defs>
        <GradDef id="g24-wall" from="#FFFFFF" to={light(accent, 0.6)} />
      </defs>
      <Shadow cy={168} rx={110} ry={16} />
      {/* cable */}
      <path d="M -6 120 Q -40 210 40 232 Q 120 252 150 196 Q 172 150 132 138" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M -6 120 Q -40 210 40 232 Q 120 252 150 196 Q 172 150 132 138" fill="none" stroke={accent} strokeWidth={7} strokeLinecap="round" />
      {/* plug head */}
      <g transform="translate(126 136) rotate(24)">
        <rect x={-26} y={-18} width={52} height={40} rx={12} fill={WHITE} stroke={INK} strokeWidth={OL} />
        <rect x={-14} y={22} width={10} height={18} rx={3} fill={accent} stroke={INK} strokeWidth={DL} />
        <rect x={6} y={22} width={10} height={18} rx={3} fill={accent} stroke={INK} strokeWidth={DL} />
      </g>
      {/* wall unit */}
      <rect x={-92} y={-150} width={184} height={276} rx={30} fill="url(#g24-wall)" stroke={INK} strokeWidth={OL} />
      <rect x={-62} y={-110} width={124} height={150} rx={20} fill={accent} stroke={INK} strokeWidth={OL} />
      <rect x={-62} y={-110} width={124} height={150} rx={20} fill="none" stroke={INK} strokeWidth={DL} opacity={0.2} />
      {/* bolt on screen */}
      <path d="M 14 -84 L -26 -22 L 0 -22 L -12 22 L 30 -38 L 4 -38 Z" fill={WHITE} stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
      {/* status lights */}
      {[-38, 0, 38].map((dx, i) => (
        <circle key={dx} cx={dx} cy={76} r={11} fill={i === 0 ? accent : WHITE} stroke={INK} strokeWidth={OL} opacity={i === 1 ? 0.55 + 0.45 * pulse : 1} />
      ))}
      <rect x={-70} y={102} width={140} height={9} rx={4.5} fill={INK} opacity={0.35} />
      <Glint d="M -72 -134 L -20 -134" opacity={0.85} />
    </G>
  );
};

/* ------------------------------------------------------------------ */
/* 2. Hand-crank washing machine                                       */
/* ------------------------------------------------------------------ */
export const WasherProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const shake = Math.sin(t * 24) * 1.6;
  return (
    <G x={x + shake} y={y} s={s}>
      <defs>
        <GradDef id="g24-wash" from="#FFFFFF" to={light(accent, 0.55)} />
        <GradDef id="g24-washglass" from={light(accent, 0.45)} to={shade(accent, 0.25)} />
      </defs>
      <Shadow cy={218} rx={214} ry={24} />
      {/* body */}
      <rect x={-192} y={-226} width={384} height={430} rx={42} fill="url(#g24-wash)" stroke={INK} strokeWidth={OL} />
      {/* top panel */}
      <rect x={-168} y={-202} width={336} height={58} rx={18} fill={WHITE} stroke={INK} strokeWidth={OL} />
      <rect x={-152} y={-186} width={128} height={26} rx={9} fill={light(accent, 0.55)} stroke={INK} strokeWidth={DL} />
      <circle cx={142} cy={-173} r={17} fill={accent} stroke={INK} strokeWidth={OL} />
      <path d={`M 142 -186 L 142 -173`} stroke={INK} strokeWidth={DL} strokeLinecap="round" transform={`rotate(${t * 90} 142 -173)`} />
      {/* door outer */}
      <circle cx={0} cy={52} r={132} fill={WHITE} stroke={INK} strokeWidth={OL} />
      <circle cx={0} cy={52} r={104} fill="url(#g24-washglass)" stroke={INK} strokeWidth={OL} />
      {/* swirling wash water */}
      {[0, 1, 2].map((i) => {
        const a = t * 1.9 + i * 2.1;
        return (
          <path
            key={i}
            d={`M ${Math.cos(a) * 54} ${52 + Math.sin(a) * 26} Q ${Math.cos(a + 0.8) * 86} ${52 + Math.sin(a + 0.8) * 46} ${Math.cos(a + 1.5) * 60} ${52 + Math.sin(a + 1.5) * 30}`}
            fill="none"
            stroke={WHITE}
            strokeWidth={9}
            strokeLinecap="round"
            opacity={0.7}
          />
        );
      })}
      {/* bubbles + clothes */}
      {[0, 1, 2, 3].map((i) => {
        const a = t * 1.5 + i * 1.6;
        const rr = 20 + i * 9;
        return <circle key={i} cx={Math.cos(a) * (44 + i * 8)} cy={52 + Math.sin(a) * (21 + i * 4)} r={rr * 0.42} fill={WHITE} opacity={0.6} />;
      })}
      <path d="M -40 62 Q -12 40 22 56 Q 48 68 36 86 Q 6 100 -24 88 Z" fill={WHITE} stroke={INK} strokeWidth={DL} opacity={0.9} />
      {/* glass glints */}
      <path d="M -78 -12 Q -46 -38 -10 -40" fill="none" stroke={WHITE} strokeWidth={9} strokeLinecap="round" opacity={0.9} />
      <circle cx={84} cy={106} r={13} fill={WHITE} opacity={0.35} />
      {/* handle */}
      <rect x={122} y={-24} width={22} height={152} rx={11} fill={accent} stroke={INK} strokeWidth={OL} />
      {/* feet */}
      <rect x={-150} y={198} width={46} height={16} rx={8} fill={INK} />
      <rect x={104} y={198} width={46} height={16} rx={8} fill={INK} />
      <Glint d="M -164 -216 L -80 -216" opacity={0.85} />
    </G>
  );
};

export const HandCrankProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const ang = t * 220;
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  return (
    <G x={x} y={y} s={s}>
      <defs>
        <GradDef id="g24-crank" from="#FFFFFF" to={light(accent, 0.6)} />
      </defs>
      <Shadow cy={134} rx={150} ry={18} />
      {/* dynamo box */}
      <rect x={-92} y={-8} width={176} height={148} rx={26} fill="url(#g24-crank)" stroke={INK} strokeWidth={OL} />
      <path d="M -40 34 L -66 76 L -46 76 L -56 104 L -24 58 L -44 58 Z" fill={accent} stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
      {[-28, 0, 28].map((dx, i) => (
        <rect key={dx} x={dx + 4} y={52 - i * 7} width={8} height={26 + i * 7} rx={4} fill={i === 2 ? accent : light(accent, 0.4)} stroke={INK} strokeWidth={DL} />
      ))}
      <circle cx={90} cy={44} r={12} fill={accent} stroke={INK} strokeWidth={OL} opacity={0.6 + 0.4 * pulse} />
      {/* wheel */}
      <circle cx={0} cy={-86} r={104} fill={WHITE} stroke={INK} strokeWidth={OL} />
      <circle cx={0} cy={-86} r={84} fill="none" stroke={accent} strokeWidth={10} opacity={0.65} />
      <circle cx={0} cy={-86} r={20} fill={accent} stroke={INK} strokeWidth={OL} />
      {/* spinning crank */}
      <g transform={`rotate(${ang} 0 -86)`}>
        <line x1={0} y1={-86} x2={0} y2={-186} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={0} y1={-86} x2={0} y2={-186} stroke={accent} strokeWidth={9} strokeLinecap="round" />
        <circle cx={0} cy={-190} r={22} fill={WHITE} stroke={INK} strokeWidth={OL} />
        <circle cx={0} cy={-190} r={9} fill={accent} />
      </g>
      {/* sparks */}
      {[0, 1, 2].map((i) => {
        const p = (t * 1.6 + i / 3) % 1;
        return <path key={i} d={`M ${-126 - p * 26} ${44 - p * 20} L ${-146 - p * 34} ${30 - p * 28}`} stroke={accent} strokeWidth={7} strokeLinecap="round" opacity={1 - p} />;
      })}
      <Glint d="M -76 -2 L -30 -2" opacity={0.8} />
    </G>
  );
};

export const LaundryBasketProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.8) * 2}>
    <defs>
      <GradDef id="g24-basket" from={light(accent, 0.8)} to={accent} />
    </defs>
    <Shadow cy={98} rx={156} ry={16} />
    {/* clothes poking out */}
    <path d="M -92 -28 Q -110 -96 -38 -104 Q -8 -140 40 -100 Q 96 -112 96 -44 Z" fill={WHITE} stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
    <path d="M -24 -100 Q 0 -66 34 -104" fill="none" stroke={accent} strokeWidth={10} strokeLinecap="round" />
    <path d="M -64 -64 Q -30 -84 2 -62" fill="none" stroke={accent} strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    {/* basket */}
    <path d="M -146 -32 L 146 -32 L 118 96 Q 116 108 102 108 L -102 108 Q -116 108 -118 96 Z" fill="url(#g24-basket)" stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
    <path d="M -126 4 L 126 4 M -110 46 L 110 46 M -102 84 L 102 84" stroke={INK} strokeWidth={DL} opacity={0.35} />
    {[-96, -48, 0, 48, 96].map((dx) => (
      <path key={dx} d={`M ${dx} -32 L ${dx * 0.84} 104`} stroke={WHITE} strokeWidth={6} opacity={0.45} strokeLinecap="round" />
    ))}
    <Glint d="M -132 -22 L -66 -22" opacity={0.8} />
  </G>
);

export const BubbleClusterProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    {[
      [-42, 20, 46],
      [30, -18, 56],
      [58, 56, 30],
      [-60, -58, 26],
      [2, 72, 24],
    ].map(([bx, by, r], i) => {
      const fy = Math.sin(t * 2.2 + i * 1.3) * 10;
      return (
        <g key={i} transform={`translate(${bx} ${by + fy})`}>
          <circle cx={0} cy={0} r={r} fill={withAlpha('#FFFFFF', 0.65)} stroke={INK} strokeWidth={OL} />
          <path d={`M ${-r * 0.5} ${-r * 0.2} Q ${-r * 0.3} ${-r * 0.6} 0 ${-r * 0.66}`} fill="none" stroke={WHITE} strokeWidth={6} strokeLinecap="round" />
          <circle cx={r * 0.46} cy={r * 0.24} r={r * 0.13} fill={accent} opacity={0.75} />
        </g>
      );
    })}
  </G>
);

/* ------------------------------------------------------------------ */
/* 3. Microwave, popcorn and Wi-Fi routers                             */
/* ------------------------------------------------------------------ */
export const MicrowaveProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const spin = t * 1.4;
  const pulse = 0.5 + 0.5 * Math.sin(t * 6);
  return (
    <G x={x} y={y} s={s}>
      <defs>
        <GradDef id="g24-micro" from="#FFFFFF" to={light(accent, 0.55)} />
        <GradDef id="g24-microwin" from={shade(accent, 0.55)} to={INK} />
      </defs>
      <Shadow cy={136} rx={238} ry={22} />
      {/* leaking waves */}
      {[0, 1, 2].map((i) => {
        const p = (t * 1.1 + i / 3) % 1;
        return (
          <path
            key={i}
            d={`M ${-210 - p * 24} ${-140 - p * 26} q ${24 + p * 16} ${-34} 0 ${-58}`}
            fill="none"
            stroke={accent}
            strokeWidth={8}
            strokeLinecap="round"
            opacity={(1 - p) * 0.9}
          />
        );
      })}
      {/* body */}
      <rect x={-226} y={-136} width={452} height={282} rx={32} fill="url(#g24-micro)" stroke={INK} strokeWidth={OL} />
      {/* door */}
      <rect x={-204} y={-112} width={296} height={236} rx={22} fill={INK} stroke={INK} strokeWidth={OL} />
      <rect x={-190} y={-98} width={268} height={208} rx={16} fill="url(#g24-microwin)" stroke={INK} strokeWidth={DL} />
      {/* glass glow */}
      <ellipse cx={-56} cy={6} rx={100 + pulse * 10} ry={82 + pulse * 8} fill={accent} opacity={0.28} />
      {/* turntable + bag */}
      <ellipse cx={-56} cy={92} rx={112} ry={22} fill="#FFFFFF" opacity={0.2} />
      <g transform={`rotate(${spin * 22} -56 40)`}>
        <path d="M -104 78 Q -112 8 -70 -10 Q -56 6 -40 -12 Q 0 -22 4 22 Q 10 60 -8 78 Z" fill={WHITE} stroke={INK} strokeWidth={OL} />
        <path d="M -76 10 L -72 74 M -48 0 L -46 78 M -20 6 L -22 74" stroke={accent} strokeWidth={7} opacity={0.85} />
      </g>
      {/* steam / pop stars */}
      {[0, 1, 2].map((i) => {
        const p = (t * 1.4 + i / 3) % 1;
        return <circle key={i} cx={-118 + i * 62} cy={-4 - p * 62} r={7 + p * 5} fill={accent} opacity={1 - p} />;
      })}
      <path d="M -166 -70 Q -120 -88 -84 -70" fill="none" stroke={WHITE} strokeWidth={8} strokeLinecap="round" opacity={0.45} />
      {/* control panel */}
      <rect x={106} y={-112} width={100} height={236} rx={18} fill={WHITE} stroke={INK} strokeWidth={OL} />
      <rect x={120} y={-94} width={72} height={52} rx={10} fill={INK} stroke={INK} strokeWidth={OL} />
      <text x={156} y={-58} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={26} fill={accent}>2:00</text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={156} cy={-10 + i * 40} r={13} fill={i === 0 ? accent : light(accent, 0.35)} stroke={INK} strokeWidth={OL} />
      ))}
      {/* handle */}
      <rect x={94} y={-86} width={16} height={150} rx={8} fill={accent} stroke={INK} strokeWidth={OL} />
      {/* feet */}
      <rect x={-190} y={140} width={44} height={14} rx={7} fill={INK} />
      <rect x={146} y={140} width={44} height={14} rx={7} fill={INK} />
      <Glint d="M -206 -122 L -120 -122" opacity={0.85} />
    </G>
  );
};

export const PopcornBagProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.7) * 3}>
    <defs>
      <GradDef id="g24-pop" from="#FFFFFF" to={light(accent, 0.45)} />
    </defs>
    <Shadow cy={132} rx={136} ry={16} />
    {/* popcorn puffs */}
    {[
      [-62, -76, 34, 0],
      [-20, -100, 40, 1],
      [28, -88, 36, 2],
      [66, -66, 30, 3],
      [0, -62, 30, 4],
    ].map(([bx, by, r, i]) => (
      <g key={i} transform={`translate(${bx} ${by + Math.sin(t * 3 + i) * 4})`}>
        <circle cx={0} cy={0} r={r} fill={WHITE} stroke={INK} strokeWidth={OL} />
        <path d={`M ${-r * 0.5} ${-r * 0.1} Q ${-r * 0.2} ${-r * 0.5} ${r * 0.2} ${-r * 0.4}`} fill="none" stroke={accent} strokeWidth={6} strokeLinecap="round" />
      </g>
    ))}
    {/* flying kernels */}
    {[0, 1, 2].map((i) => {
      const p = (t * 1.3 + i / 3) % 1;
      return (
        <g key={i} opacity={1 - p * 0.8}>
          <circle cx={-84 + i * 84 + Math.sin(p * 5 + i) * 16} cy={-40 - p * 110} r={9} fill={accent} stroke={INK} strokeWidth={DL} />
        </g>
      );
    })}
    {/* bag */}
    <path d="M -104 -48 L 104 -48 L 128 122 Q 130 134 116 134 L -116 134 Q -130 134 -128 122 Z" fill="url(#g24-pop)" stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
    {[-68, -22, 24, 70].map((dx) => (
      <path key={dx} d={`M ${dx} -48 L ${dx * 1.16} 130`} stroke={accent} strokeWidth={18} opacity={0.85} />
    ))}
    <path d="M -104 -48 L -90 -66 L -72 -48 L -54 -66 L -36 -48 L -18 -66 L 0 -48 L 18 -66 L 36 -48 L 54 -66 L 72 -48 L 90 -66 L 104 -48" fill="none" stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
    <ellipse cx={0} cy={58} rx={56} ry={42} fill={WHITE} stroke={INK} strokeWidth={OL} />
    <path d="M -26 50 Q -12 36 10 42 Q 26 48 22 62 Q 4 74 -18 66 Z" fill={accent} stroke={INK} strokeWidth={DL} />
    <Glint d="M -92 -34 L -74 -34" opacity={0.85} />
  </G>
);

export const MegaRouterProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  return (
    <G x={x} y={y} s={s}>
      <defs>
        <GradDef id="g24-router" from="#FFFFFF" to={light(accent, 0.6)} />
      </defs>
      <Shadow cy={178} rx={128} ry={18} />
      {/* antennas */}
      {[-66, -26, 26, 66].map((dx, i) => (
        <g key={dx}>
          <line x1={dx} y1={-124} x2={dx * 1.35} y2={-236} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <line x1={dx} y1={-124} x2={dx * 1.35} y2={-236} stroke={accent} strokeWidth={6} strokeLinecap="round" />
          <circle cx={dx * 1.35} cy={-240} r={12} fill={accent} stroke={INK} strokeWidth={OL} opacity={0.65 + 0.35 * Math.sin(t * 6 + i)} />
        </g>
      ))}
      {/* signal arcs */}
      {[0, 1, 2].map((i) => {
        const p = (t * 0.9 + i / 3) % 1;
        return (
          <path
            key={i}
            d={`M ${-96 - p * 42} ${-190 - p * 46} Q 0 ${-262 - p * 70} ${96 + p * 42} ${-190 - p * 46}`}
            fill="none"
            stroke={accent}
            strokeWidth={9}
            strokeLinecap="round"
            opacity={(1 - p) * 0.95}
          />
        );
      })}
      {/* tower body */}
      <rect x={-86} y={-136} width={172} height={316} rx={30} fill="url(#g24-router)" stroke={INK} strokeWidth={OL} />
      <rect x={-60} y={-108} width={120} height={66} rx={16} fill={INK} stroke={INK} strokeWidth={OL} />
      <path d="M -38 -76 Q -18 -94 4 -78 M 4 -78 Q 22 -94 42 -76" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
      {/* LED rows */}
      {Array.from({length: 5}).map((_, r) => (
        <g key={r}>
          {[-34, 0, 34].map((dx, c) => (
            <circle key={dx} cx={dx} cy={-6 + r * 32} r={9} fill={Math.sin(t * 7 + r * 1.3 + c) > 0 ? accent : light(accent, 0.3)} stroke={INK} strokeWidth={DL} />
          ))}
          <rect x={-62} y={18 + r * 32} width={124} height={4} rx={2} fill={INK} opacity={0.25} />
        </g>
      ))}
      <rect x={-86} y={104} width={172} height={22} fill={accent} stroke={INK} strokeWidth={OL} />
      <Glint d="M -72 -122 L -24 -122" opacity={0.85} />
      <circle cx={0} cy={-170} r={140 + pulse * 10} fill="none" stroke={accent} strokeWidth={3} opacity={0.2} />
    </G>
  );
};

export const KernelProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y + Math.sin(t * 4) * 6} s={s}>
    {[
      [-24, 0, 26],
      [10, -18, 30],
      [30, 14, 24],
      [-2, 18, 22],
    ].map(([bx, by, r], i) => (
      <g key={i}>
        <circle cx={bx} cy={by} r={r} fill={WHITE} stroke={INK} strokeWidth={OL} />
        <path d={`M ${bx - r * 0.45} ${by - r * 0.1} Q ${bx - r * 0.1} ${by - r * 0.5} ${bx + r * 0.3} ${by - r * 0.35}`} fill="none" stroke={accent} strokeWidth={5} strokeLinecap="round" />
      </g>
    ))}
  </G>
);

/* ------------------------------------------------------------------ */
/* 4. Moon data center                                                 */
/* ------------------------------------------------------------------ */
export const MoonBaseProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const blink = (n: number) => (Math.sin(t * 6 + n) > 0 ? 1 : 0.25);
  return (
    <G x={x} y={y} s={s}>
      <defs>
        <GradDef id="g24-moon" from="#FFFFFF" to={light(accent, 0.25)} />
        <GradDef id="g24-moondome" from={shade(accent, 0.5)} to={INK} />
      </defs>
      <Shadow cy={190} rx={230} ry={24} />
      {/* moon body */}
      <circle cx={0} cy={0} r={192} fill="url(#g24-moon)" stroke={INK} strokeWidth={OL} />
      <circle cx={-96} cy={-84} r={30} fill={light(accent, 0.55)} stroke={INK} strokeWidth={DL} opacity={0.8} />
      <circle cx={104} cy={-48} r={22} fill={light(accent, 0.55)} stroke={INK} strokeWidth={DL} opacity={0.8} />
      <circle cx={120} cy={96} r={36} fill={light(accent, 0.55)} stroke={INK} strokeWidth={DL} opacity={0.8} />
      <circle cx={-130} cy={86} r={18} fill={light(accent, 0.55)} stroke={INK} strokeWidth={DL} opacity={0.8} />
      {/* base dome */}
      <rect x={-112} y={-6} width={224} height={150} rx={26} fill="url(#g24-moondome)" stroke={INK} strokeWidth={OL} />
      {Array.from({length: 3}).map((_, r) =>
        Array.from({length: 4}).map((_, c) => (
          <rect key={`${r}-${c}`} x={-88 + c * 48} y={14 + r * 42} width={28} height={24} rx={7} fill={accent} opacity={blink(r * 4 + c)} stroke={INK} strokeWidth={DL} />
        )),
      )}
      {/* roof + dish */}
      <path d="M -130 2 L 0 -50 L 130 2 Z" fill={WHITE} stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
      <line x1={0} y1={-50} x2={0} y2={-112} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M -38 -128 Q 0 -164 38 -128 Q 0 -112 -38 -128 Z" fill={accent} stroke={INK} strokeWidth={OL} />
      <circle cx={0} cy={-140} r={8} fill={WHITE} stroke={INK} strokeWidth={DL} />
      {/* legs */}
      <rect x={-92} y={144} width={34} height={26} rx={8} fill={INK} />
      <rect x={58} y={144} width={34} height={26} rx={8} fill={INK} />
      {/* glints */}
      <path d="M -150 -92 Q -112 -132 -62 -146" fill="none" stroke={WHITE} strokeWidth={9} strokeLinecap="round" opacity={0.85} />
      <circle cx={-44} cy={-178} r={9} fill={WHITE} opacity={0.8} />
    </G>
  );
};

export const EarthProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <defs>
      <GradDef id="g24-earth" from={light(accent, 0.4)} to={shade(accent, 0.15)} />
    </defs>
    <circle cx={0} cy={0} r={124 + Math.sin(t * 2) * 5} fill={accent} opacity={0.18} />
    <circle cx={0} cy={0} r={100} fill="url(#g24-earth)" stroke={INK} strokeWidth={OL} />
    {/* continents (rotate slowly) */}
    <g transform={`rotate(${t * 14})`}>
      <path d="M -50 -44 Q -20 -66 8 -48 Q 24 -36 6 -18 Q -24 -10 -46 -22 Z" fill={WHITE} opacity={0.85} />
      <path d="M 22 6 Q 58 -6 66 24 Q 54 56 28 44 Q 12 28 22 6 Z" fill={WHITE} opacity={0.85} />
      <path d="M -66 18 Q -40 8 -30 34 Q -44 62 -68 46 Z" fill={WHITE} opacity={0.7} />
    </g>
    <path d="M -58 -56 Q -30 -82 4 -82" fill="none" stroke={WHITE} strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    <circle cx={-44} cy={-44} r={10} fill={WHITE} opacity={0.9} />
  </G>
);

export const SignalDishProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <Shadow cy={148} rx={100} ry={14} />
    <path d="M 0 130 L 0 20" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M 0 130 L -54 146 M 0 130 L 54 146" stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <path d="M -108 -20 Q 0 86 108 -20 Q 0 6 -108 -20 Z" fill={WHITE} stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
    <path d="M -74 -2 Q 0 50 74 -2" fill="none" stroke={accent} strokeWidth={9} strokeLinecap="round" />
    <line x1={0} y1={-24} x2={0} y2={-64} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <circle cx={0} cy={-72} r={14} fill={accent} stroke={INK} strokeWidth={OL} />
    {/* outbound beam + returns */}
    {[0, 1, 2].map((i) => {
      const p = (t * 1.2 + i / 3) % 1;
      return (
        <g key={i} opacity={1 - p}>
          <line x1={-18 - p * 30} y1={-96 - p * 56} x2={-6 - p * 30} y2={-116 - p * 56} stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <line x1={18 + p * 30} y1={-96 - p * 56} x2={6 + p * 30} y2={-116 - p * 56} stroke={WHITE} strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    })}
    <path d="M -84 -6 Q -40 -30 -10 -34" fill="none" stroke={WHITE} strokeWidth={8} strokeLinecap="round" opacity={0.75} />
  </G>
);

export const LunarRackProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <defs>
      <GradDef id="g24-rack" from={shade(accent, 0.45)} to={INK} />
      <GradDef id="g24-rad" from="#FFFFFF" to={light(accent, 0.55)} />
    </defs>
    <Shadow cy={160} rx={170} ry={18} />
    {/* radiator panels */}
    {[-1, 1].map((side) => (
      <g key={side} transform={`translate(${side * 112} 0)`}>
        <rect x={-34} y={-110} width={68} height={216} rx={16} fill="url(#g24-rad)" stroke={INK} strokeWidth={OL} />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={-34} y1={-70 + i * 48} x2={34} y2={-70 + i * 48} stroke={INK} strokeWidth={DL} opacity={0.4} />
        ))}
        <path d={`M ${side * 22} -20 q ${side * 22} -18 ${side * 10} -44`} fill="none" stroke={accent} strokeWidth={6} strokeLinecap="round" opacity={0.75} />
      </g>
    ))}
    {/* rack */}
    <rect x={-76} y={-150} width={152} height={310} rx={24} fill="url(#g24-rack)" stroke={INK} strokeWidth={OL} />
    {Array.from({length: 6}).map((_, r) => (
      <g key={r}>
        <rect x={-56} y={-124 + r * 46} width={112} height={32} rx={8} fill="#22345A" stroke={light(accent, 0.25)} strokeWidth={DL} />
        <circle cx={-34} cy={-108 + r * 46} r={7} fill={accent} opacity={Math.sin(t * 6 + r * 1.4) > 0 ? 1 : 0.25} />
        <circle cx={-12} cy={-108 + r * 46} r={7} fill={WHITE} opacity={Math.sin(t * 5 + r * 2) > 0.1 ? 0.85 : 0.2} />
        <rect x={8} y={-114 + r * 46} width={38} height={8} rx={4} fill={light(accent, 0.35)} />
      </g>
    ))}
    <Glint d="M -60 -138 L -14 -138" opacity={0.8} />
    {/* antenna */}
    <line x1={0} y1={-150} x2={0} y2={-198} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <circle cx={0} cy={-206} r={13} fill={accent} stroke={INK} strokeWidth={OL} />
  </G>
);

/* ------------------------------------------------------------------ */
/* 5. Night mode phone                                                 */
/* ------------------------------------------------------------------ */
export const NightPhoneProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const dots = 15;
  const lit = Math.floor(((t * 2.6) % 1) * dots) + 1;
  return (
    <G x={x} y={y} s={s} rot={Math.sin(t * 1.4) * 2}>
      <defs>
        <GradDef id="g24-phone" from={shade(accent, 0.55)} to={INK} />
        <GradDef id="g24-phonescreen" from={shade(accent, 0.7)} to={shade(accent, 0.15)} />
      </defs>
      <Shadow cy={224} rx={120} ry={16} />
      {/* body */}
      <rect x={-112} y={-212} width={224} height={420} rx={38} fill="url(#g24-phone)" stroke={INK} strokeWidth={OL} />
      {/* screen */}
      <rect x={-92} y={-190} width={184} height={344} rx={26} fill="url(#g24-phonescreen)" stroke={INK} strokeWidth={OL} />
      {/* moon in screen */}
      <circle cx={30} cy={-96} r={44} fill={accent} stroke={INK} strokeWidth={OL} />
      <circle cx={46} cy={-112} r={38} fill={shade(accent, 0.65)} />
      {[[-56, -140, 6], [-40, -60, 4], [68, -40, 5], [-64, -30, 4], [10, -166, 4]].map(([sx, sy, r], i) => (
        <circle key={i} cx={sx} cy={sy} r={r} fill={WHITE} opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />
      ))}
      {/* photo frame */}
      <rect x={-70} y={-2} width={140} height={130} rx={16} fill={INK} opacity={0.65} stroke={accent} strokeWidth={OL} />
      <path d="M -70 100 L -28 44 L 8 86 L 34 58 L 70 100 Z" fill={accent} stroke={INK} strokeWidth={DL} />
      <circle cx={-34} cy={28} r={16} fill={WHITE} stroke={INK} strokeWidth={DL} />
      {/* burst dots */}
      {Array.from({length: dots}).map((_, i) => (
        <circle key={i} cx={-70 + i * 10} cy={146} r={4.2} fill={i < lit ? accent : WHITE} opacity={i < lit ? 1 : 0.3} />
      ))}
      {/* camera module */}
      <rect x={-92} y={-196} width={84} height={84} rx={18} fill={INK} stroke={accent} strokeWidth={OL} />
      <circle cx={-68} cy={-172} r={20} fill={shade(accent, 0.6)} stroke={INK} strokeWidth={OL} />
      <circle cx={-68} cy={-172} r={9} fill={accent} opacity={0.85} />
      <circle cx={-32} cy={-146} r={12} fill={WHITE} opacity={0.85} />
      {/* shutter */}
      <circle cx={0} cy={182} r={20} fill={accent} stroke={INK} strokeWidth={OL} />
      <circle cx={0} cy={182} r={30 + ((t * 2) % 1) * 18} fill="none" stroke={accent} strokeWidth={4} opacity={0.5 * (1 - ((t * 2) % 1))} />
      <path d="M -80 196 L 80 196" stroke={WHITE} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
      <Glint d="M -98 -190 L -98 -30" opacity={0.55} />
    </G>
  );
};

export const NightPhotoProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const pulse = 0.5 + 0.5 * Math.sin(t * 4);
  return (
    <G x={x} y={y} s={s} rot={Math.sin(t * 1.5) * 2.5}>
      <defs>
        <GradDef id="g24-photo" from={shade(accent, 0.65)} to={shade(accent, 0.2)} />
      </defs>
      <Shadow cy={158} rx={170} ry={18} />
      {/* burst stack behind */}
      <g transform="rotate(-9 -8 -6) translate(-30 -16)">
        <rect x={-126} y={-138} width={252} height={276} rx={24} fill={WHITE} stroke={INK} strokeWidth={OL} opacity={0.75} />
      </g>
      <g transform="rotate(6 8 6) translate(26 14)">
        <rect x={-126} y={-138} width={252} height={276} rx={24} fill={WHITE} stroke={INK} strokeWidth={OL} opacity={0.85} />
      </g>
      {/* front photo */}
      <rect x={-134} y={-148} width={268} height={292} rx={26} fill={WHITE} stroke={INK} strokeWidth={OL} />
      <rect x={-112} y={-124} width={224} height={220} rx={16} fill="url(#g24-photo)" stroke={INK} strokeWidth={OL} />
      {/* night scene */}
      <circle cx={48} cy={-52} r={42} fill={accent} stroke={INK} strokeWidth={OL} />
      <circle cx={64} cy={-68} r={36} fill={shade(accent, 0.68)} />
      <path d="M -112 96 L -52 20 L -8 70 L 38 16 L 112 96 Z" fill={accent} stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
      {[[-70, -86, 5], [-30, -58, 4], [0, -100, 4], [84, -8, 4], [-88, -28, 3]].map(([sx, sy, r], i) => (
        <circle key={i} cx={sx} cy={sy} r={r} fill={WHITE} opacity={0.65 + 0.35 * Math.sin(t * 3 + i)} />
      ))}
      {/* focus brackets */}
      <path d="M -96 -80 L -96 -108 L -68 -108 M 96 -80 L 96 -108 L 68 -108 M -96 72 L -96 100 L -68 100 M 96 72 L 96 100 L 68 100" fill="none" stroke={WHITE} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      {/* caption strip */}
      <rect x={-96} y={112} width={192} height={26} rx={13} fill={light(accent, 0.55)} stroke={INK} strokeWidth={DL} />
      <circle cx={-70} cy={125} r={6} fill={accent} />
      <rect x={-54} y={120} width={112} height={10} rx={5} fill={INK} opacity={0.35} />
      <Glint d="M -118 -138 L -54 -138" opacity={0.85} />
      <path d={`M 140 -140 l 10 0 l 0 10 M 150 -130 l -8 8`} stroke={accent} strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * pulse} />
    </G>
  );
};

export const TripodProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <Shadow cy={196} rx={130} ry={16} />
    {/* legs */}
    {[-1, 0, 1].map((d) => (
      <g key={d}>
        <line x1={0} y1={-30} x2={d * 118} y2={180} stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <line x1={0} y1={-30} x2={d * 118} y2={180} stroke={accent} strokeWidth={7} strokeLinecap="round" />
        <circle cx={d * 118} cy={180} r={13} fill={INK} />
        <circle cx={d * 60} cy={82} r={8} fill={accent} stroke={INK} strokeWidth={DL} />
      </g>
    ))}
    {/* head clamp */}
    <rect x={-34} y={-76} width={68} height={54} rx={14} fill={WHITE} stroke={INK} strokeWidth={OL} />
    <circle cx={0} cy={-30} r={16} fill={accent} stroke={INK} strokeWidth={OL} />
    {/* mounted phone */}
    <rect x={-58} y={-232} width={116} height={162} rx={22} fill={shade(accent, 0.6)} stroke={INK} strokeWidth={OL} />
    <rect x={-44} y={-218} width={88} height={128} rx={12} fill={shade(accent, 0.25)} stroke={INK} strokeWidth={OL} />
    <circle cx={18} cy={-176} r={22} fill={accent} stroke={INK} strokeWidth={DL} />
    <circle cx={28} cy={-186} r={18} fill={shade(accent, 0.62)} />
    <path d="M -30 -96 l 0 -12 l 12 0" fill="none" stroke={WHITE} strokeWidth={5} strokeLinecap="round" />
    <path d={`M 70 -220 q 24 10 18 34`} fill="none" stroke={accent} strokeWidth={6} strokeLinecap="round" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 3))} />
  </G>
);

export const GhostFrameProp: React.FC<P> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <Shadow cy={142} rx={130} ry={16} />
    <rect x={-124} y={-142} width={248} height={280} rx={24} fill={withAlpha('#FFFFFF', 0.65)} stroke={INK} strokeWidth={OL} strokeDasharray="18 14" strokeDashoffset={t * 30} />
    {/* two offset ghost silhouettes (same person, not aligned) */}
    <g transform={`translate(${-22 + Math.sin(t * 3) * 6} 6)`} opacity={0.55}>
      <circle cx={0} cy={-64} r={36} fill={accent} stroke={INK} strokeWidth={OL} />
      <path d="M -52 52 Q -56 -20 0 -22 Q 56 -20 52 52 Z" fill={accent} stroke={INK} strokeWidth={OL} />
    </g>
    <g transform="translate(22 0)" opacity={0.95}>
      <circle cx={0} cy={-64} r={36} fill={WHITE} stroke={INK} strokeWidth={OL} />
      <path d="M -52 52 Q -56 -20 0 -22 Q 56 -20 52 52 Z" fill={WHITE} stroke={INK} strokeWidth={OL} />
    </g>
    {/* motion trail */}
    <path d="M -86 -110 L -106 -96 M 86 96 L 106 82" stroke={accent} strokeWidth={8} strokeLinecap="round" />
    <path d="M -34 -64 l 0 0 M 2 -64 l 0 0" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M -8 -40 Q 0 -32 8 -40" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <Glint d="M -108 -130 L -58 -130" opacity={0.85} />
  </G>
);

/* ------------------------------------------------------------------ */
/* Prop switch + new art families                                      */
/* ------------------------------------------------------------------ */
export type P24Name =
  | 'car'
  | 'aacell'
  | 'aatray'
  | 'wallbox'
  | 'washer'
  | 'crank'
  | 'basket'
  | 'bubbles'
  | 'microwave'
  | 'popbag'
  | 'megarouter'
  | 'kernel'
  | 'moonbase'
  | 'earth'
  | 'dish'
  | 'lunarrack'
  | 'nightphone'
  | 'nightphoto'
  | 'tripod'
  | 'ghost';

export const renderProp24 = (name: P24Name, t: number, accent: string, x: number, y: number, s: number) => {
  switch (name) {
    case 'car':
      return <EvCarProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'aacell':
      return <AaBatteryProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'aatray':
      return <AaTrayProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'wallbox':
      return <WallboxProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'washer':
      return <WasherProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'crank':
      return <HandCrankProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'basket':
      return <LaundryBasketProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'bubbles':
      return <BubbleClusterProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'microwave':
      return <MicrowaveProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'popbag':
      return <PopcornBagProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'megarouter':
      return <MegaRouterProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'kernel':
      return <KernelProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'moonbase':
      return <MoonBaseProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'earth':
      return <EarthProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'dish':
      return <SignalDishProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'lunarrack':
      return <LunarRackProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'nightphone':
      return <NightPhoneProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'nightphoto':
      return <NightPhotoProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'tripod':
      return <TripodProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'ghost':
      return <GhostFrameProp t={t} accent={accent} x={x} y={y} s={s} />;
  }
};

/** Eight hand-composed beats per family (hook, b1..b6, deadpan). Only new props. */
export const DEC24: Record<string, Record<string, [P24Name, number, number, number][]>> = {
  aaev: {
    hook: [['car', 540, 1010, 1.28]],
    b1: [['aacell', 330, 1010, 1.1], ['wallbox', 740, 1040, 0.82]],
    b2: [['car', 420, 1020, 1.0], ['aatray', 790, 1080, 0.72]],
    b3: [['aatray', 560, 1030, 1.02], ['aacell', 250, 900, 0.55], ['wallbox', 840, 900, 0.5]],
    b4: [['aacell', 380, 1030, 1.12], ['aatray', 760, 1040, 0.82]],
    b5: [['aacell', 300, 1010, 0.92], ['aatray', 600, 1080, 0.8], ['wallbox', 850, 870, 0.46]],
    b6: [['car', 510, 1030, 0.98], ['aatray', 820, 880, 0.46], ['aacell', 230, 900, 0.5]],
    deadpan: [['wallbox', 340, 1020, 0.98], ['car', 720, 1040, 0.92]],
  },
  crankwash: {
    hook: [['washer', 520, 1010, 1.16], ['crank', 850, 1200, 0.6]],
    b1: [['washer', 360, 1020, 0.95], ['basket', 770, 1070, 0.76]],
    b2: [['washer', 540, 1010, 1.06]],
    b3: [['crank', 390, 1030, 1.05], ['washer', 770, 1050, 0.72]],
    b4: [['crank', 320, 1020, 0.95], ['bubbles', 790, 900, 0.8], ['washer', 590, 1120, 0.7]],
    b5: [['washer', 370, 1040, 0.9], ['basket', 740, 890, 0.62], ['bubbles', 800, 1150, 0.56]],
    b6: [['basket', 400, 1040, 0.98], ['crank', 760, 1030, 0.86]],
    deadpan: [['washer', 380, 1020, 0.96], ['crank', 790, 1090, 0.7], ['bubbles', 790, 850, 0.42]],
  },
  popwifi: {
    hook: [['megarouter', 360, 1010, 0.95], ['popbag', 720, 1010, 0.98]],
    b1: [['megarouter', 460, 1020, 1.0], ['kernel', 810, 900, 0.62]],
    b2: [['microwave', 460, 1010, 1.06], ['popbag', 830, 1070, 0.58]],
    b3: [['megarouter', 370, 1010, 0.86], ['microwave', 730, 1020, 0.86]],
    b4: [['microwave', 470, 1010, 1.06], ['kernel', 820, 900, 0.55]],
    b5: [['megarouter', 350, 1010, 0.9], ['microwave', 730, 1010, 0.9]],
    b6: [['popbag', 430, 1040, 0.95], ['megarouter', 790, 900, 0.58], ['kernel', 250, 880, 0.46]],
    deadpan: [['microwave', 720, 1010, 0.92], ['megarouter', 330, 1040, 0.78], ['kernel', 520, 840, 0.44]],
  },
  moondc: {
    hook: [['moonbase', 540, 1010, 1.18], ['earth', 840, 760, 0.46]],
    b1: [['earth', 330, 1010, 0.94], ['moonbase', 740, 1030, 0.86]],
    b2: [['dish', 370, 1010, 0.96], ['earth', 760, 1010, 0.72]],
    b3: [['lunarrack', 370, 1010, 0.96], ['dish', 730, 1030, 0.82]],
    b4: [['lunarrack', 380, 1010, 0.95], ['moonbase', 770, 1050, 0.74]],
    b5: [['moonbase', 530, 1020, 1.06], ['dish', 840, 860, 0.44]],
    b6: [['earth', 330, 1010, 0.86], ['lunarrack', 720, 1010, 0.86]],
    deadpan: [['moonbase', 390, 1020, 0.98], ['lunarrack', 780, 1020, 0.8]],
  },
  nightcam: {
    hook: [['nightphone', 350, 1020, 1.02], ['nightphoto', 730, 1010, 0.96]],
    b1: [['nightphone', 370, 1010, 0.96], ['nightphoto', 770, 1040, 0.72]],
    b2: [['tripod', 400, 1030, 0.95], ['nightphoto', 780, 1010, 0.76]],
    b3: [['ghost', 390, 1020, 0.96], ['nightphoto', 770, 1010, 0.86]],
    b4: [['nightphoto', 520, 1010, 1.06], ['ghost', 820, 880, 0.46]],
    b5: [['nightphoto', 370, 1020, 0.96], ['nightphone', 760, 1040, 0.82]],
    b6: [['tripod', 730, 1040, 0.86], ['ghost', 320, 1030, 0.78], ['nightphone', 300, 850, 0.46]],
    deadpan: [['nightphone', 340, 1020, 0.94], ['nightphoto', 730, 1010, 0.96]],
  },
};

export const Dec24Art: React.FC<{art: string; variant: string; t: number; accent: string}> = ({art, variant, t, accent}) => {
  const fam = DEC24[art];
  const items = fam?.[variant] || fam?.hook || [];
  return (
    <G>
      {items.map(([name, x, y, s], i) => (
        <React.Fragment key={i}>{renderProp24(name, t, accent, x, y, s)}</React.Fragment>
      ))}
    </G>
  );
};
