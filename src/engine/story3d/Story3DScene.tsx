import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {BG_STYLES, buildWorld} from './sets';
import {SceneCtx, VIEW_H, VIEW_W, camAt, drawSort, easeOut, type CamSpec, type CamState, type FaceItem} from './model';
import {theme, type Palette} from '../theme';
import type {Story3DScene as Story3DSceneType} from '../types';

const INK = '#081020';

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/* ------------------------------------------------------------------ */
/* Cartoon face decals (simple, readable Roblox-style faces)           */
/* ------------------------------------------------------------------ */

const FaceDecal: React.FC<{item: FaceItem}> = ({item}) => {
  const {x, y, ppu, fx, expr, look, t, seed} = item;
  const D = '#1B1A2A';
  const W = '#FFFFFF';
  const sx = Math.max(0.22, fx);
  const e = expr === 'scared' ? 'fear' : expr;
  const bigEyes = e === 'shock' || e === 'cheer';
  const wide = e === 'fear' || bigEyes;
  const blush = look === 'girl' || look === 'mum' || look === 'hero' || look === 'redcoat' || look === 'pale' || look === 'june' || look === 'kid' || look === 'mia' || look === 'leo';

  // ---- life rig: blink every ~3 s, eyes glance around, jaw moves while talking ----
  const cycle = ((t + seed * 0.37 + 3.1) % 3.1);
  const blink = cycle < 0.13 ? Math.sin((cycle / 0.13) * Math.PI) : 0;
  const gazeX = Math.sin(t * 0.85 + seed * 2.3) * (e === 'sly' ? 0.035 : 0.018) + (e === 'sly' ? 0.022 : 0);
  const gazeY = Math.sin(t * 1.25 + seed * 1.7) * 0.012;
  const talk = 0.5 + 0.5 * Math.sin(t * 16.5 + seed * 1.9);
  const talkAmt = e === 'happy' || e === 'blank' || e === 'sad' || e === 'angry' || e === 'sly' ? talk : 0;
  const browUp = Math.sin(t * 2.4 + seed) * 0.008;
  const eyeShut = blink > 0.72;

  // eye scale for blink (squash vertically)
  const eyeScaleY = 1 - blink * 0.92;

  const brow = (side: -1 | 1, y0: number, y1: number, w = 0.036) => (
    <line x1={side * 0.09} y1={y0 + browUp} x2={side * 0.23} y2={y1 + browUp} stroke={D} strokeWidth={w} strokeLinecap="round" />
  );

  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(ppu * sx).toFixed(2)} ${(-ppu).toFixed(2)})`}>
      {/* ================= eyebrows ================= */}
      {e === 'shock' || e === 'cheer' ? (
        <>
          <line x1={-0.22} y1={0.24} x2={-0.09} y2={0.25} stroke={D} strokeWidth={0.036} strokeLinecap="round" />
          <line x1={0.09} y1={0.25} x2={0.22} y2={0.24} stroke={D} strokeWidth={0.036} strokeLinecap="round" />
        </>
      ) : null}
      {e === 'fear' ? (
        <>
          {brow(-1, 0.235, 0.2, 0.034)}
          {brow(1, 0.235, 0.2, 0.034)}
        </>
      ) : null}
      {e === 'sad' ? (
        <>
          {/* inner ends up: sad / worried */}
          {brow(-1, 0.24, 0.185, 0.036)}
          {brow(1, 0.24, 0.185, 0.036)}
        </>
      ) : null}
      {e === 'angry' ? (
        <>
          {/* inner ends down: angry */}
          {brow(-1, 0.175, 0.25, 0.045)}
          {brow(1, 0.25, 0.175, 0.045)}
        </>
      ) : null}
      {e === 'sly' ? (
        <>
          <line x1={-0.23} y1={0.175} x2={-0.08} y2={0.14} stroke={D} strokeWidth={0.04} strokeLinecap="round" />
          <line x1={0.08} y1={0.125} x2={0.23} y2={0.185} stroke={D} strokeWidth={0.04} strokeLinecap="round" />
        </>
      ) : null}
      {e === 'happy' ? (
        <>
          <line x1={-0.22} y1={0.16 + browUp} x2={-0.09} y2={0.17 + browUp} stroke={D} strokeWidth={0.03} strokeLinecap="round" />
          <line x1={0.09} y1={0.17 + browUp} x2={0.22} y2={0.16 + browUp} stroke={D} strokeWidth={0.03} strokeLinecap="round" />
        </>
      ) : null}

      {/* ================= eyes ================= */}
      {[-1, 1].map((side) => {
        const ex = side * 0.145;
        const ey = 0.04;
        if (eyeShut) {
          return <line key={side} x1={ex - 0.065} y1={ey} x2={ex + 0.065} y2={ey} stroke={D} strokeWidth={0.034} strokeLinecap="round" />;
        }
        if (wide) {
          const r = bigEyes ? 0.115 : 0.1;
          const pr = bigEyes ? 0.05 : 0.03;
          return (
            <g key={side}>
              <ellipse cx={ex} cy={ey} rx={bigEyes ? 0.098 : 0.088} ry={r * eyeScaleY} fill={W} stroke={D} strokeWidth={0.024} />
              <circle cx={ex + gazeX * 1.6} cy={ey + 0.012 + gazeY} r={pr} fill={D} />
              {bigEyes ? <circle cx={ex + 0.026 + gazeX * 1.6} cy={ey + 0.032 + gazeY} r={0.017} fill={W} /> : <circle cx={ex - 0.012} cy={ey - 0.006} r={0.008} fill={W} />}
            </g>
          );
        }
        if (e === 'sly') {
          return (
            <g key={side}>
              <rect x={ex - 0.066} y={ey - 0.034} width={0.132} height={0.066 * eyeScaleY} rx={0.03} fill={W} stroke={D} strokeWidth={0.016} />
              <rect x={ex - 0.058 + gazeX * 1.4} y={ey - 0.022} width={0.07} height={0.05} rx={0.024} fill={D} />
              <circle cx={ex - 0.032 + gazeX * 1.4} cy={ey - 0.004} r={0.012} fill={W} />
            </g>
          );
        }
        if (e === 'blank') {
          return (
            <g key={side}>
              <rect x={ex - 0.05} y={ey - 0.032} width={0.1} height={0.064 * eyeScaleY} rx={0.03} fill={D} />
              {blink < 0.2 ? <circle cx={ex + 0.018} cy={ey + 0.012} r={0.013} fill={W} /> : null}
            </g>
          );
        }
        if (e === 'sad') {
          return (
            <g key={side}>
              <ellipse cx={ex} cy={ey - 0.005} rx={0.06} ry={0.068 * eyeScaleY} fill={W} stroke={D} strokeWidth={0.02} />
              <circle cx={ex + gazeX} cy={ey + 0.012 + gazeY} r={0.034} fill={D} />
              <circle cx={ex + 0.02 + gazeX} cy={ey + 0.026 + gazeY} r={0.013} fill={W} />
              {/* droopy upper lid */}
              <path d={`M ${ex - 0.066} ${ey + 0.035} Q ${ex} ${ey + 0.085} ${ex + 0.066} ${ey + 0.045}`} fill={D} />
            </g>
          );
        }
        // happy / angry: rounded eyes with glint
        const h = e === 'angry' ? 0.092 : 0.128;
        return (
          <g key={side}>
            <rect x={ex - 0.048} y={ey - (h / 2) * eyeScaleY} width={0.096} height={h * eyeScaleY} rx={0.047} fill={D} />
            {blink < 0.25 ? <circle cx={ex + 0.02 + gazeX} cy={ey + 0.024 + gazeY} r={0.022} fill={W} /> : null}
          </g>
        );
      })}

      {/* ================= mouths ================= */}
      {e === 'happy' ? (
        <>
          <path d={`M -0.115 -0.115 Q 0 ${-0.2 - talkAmt * 0.03} 0.115 -0.115`} fill="none" stroke={D} strokeWidth={0.036} strokeLinecap="round" />
          {talkAmt > 0.55 ? <ellipse cx={0} cy={-0.15} rx={0.045} ry={0.018 + talkAmt * 0.02} fill="#3A1820" /> : null}
        </>
      ) : null}
      {e === 'sly' ? (
        <path d="M -0.105 -0.125 Q 0.035 -0.23 0.135 -0.1" fill="none" stroke={D} strokeWidth={0.038} strokeLinecap="round" />
      ) : null}
      {e === 'blank' ? (
        <>
          <rect x={-0.07} y={-0.16} width={0.14} height={0.03 + talkAmt * 0.035} rx={0.015} fill={D} />
        </>
      ) : null}
      {e === 'sad' ? (
        <>
          <path d={`M -0.105 -0.185 Q 0 ${-0.115 + talkAmt * 0.02} 0.105 -0.185`} fill="none" stroke={D} strokeWidth={0.036} strokeLinecap="round" />
        </>
      ) : null}
      {e === 'angry' ? (
        <>
          <path d={`M -0.115 -0.175 Q 0 ${-0.1 + talkAmt * 0.025} 0.115 -0.175`} fill="none" stroke={D} strokeWidth={0.04} strokeLinecap="round" />
          <rect x={-0.052} y={-0.19} width={0.104} height={0.034 + talkAmt * 0.012} rx={0.012} fill={W} stroke={D} strokeWidth={0.016} />
        </>
      ) : null}
      {bigEyes ? (
        <>
          <ellipse cx={0} cy={-0.145} rx={0.068} ry={0.088 + talkAmt * 0.012} fill="#2A1418" />
          <ellipse cx={0} cy={-0.182} rx={0.036} ry={0.03} fill="#D86A78" />
          <path d="M -0.06 -0.09 Q 0 -0.065 0.06 -0.09" fill="none" stroke="#2A1418" strokeWidth={0.02} strokeLinecap="round" />
        </>
      ) : null}
      {e === 'fear' ? (
        <>
          <ellipse cx={0} cy={-0.145} rx={0.074} ry={0.062 + talkAmt * 0.008} fill="#2A1418" />
          <rect x={-0.058} y={-0.158} width={0.116} height={0.028} rx={0.01} fill={W} stroke="#2A1418" strokeWidth={0.008} />
          <path d="M -0.082 -0.145 Q -0.1 -0.12 -0.078 -0.1 M 0.082 -0.145 Q 0.1 -0.12 0.078 -0.1" fill="none" stroke={D} strokeWidth={0.02} strokeLinecap="round" />
        </>
      ) : null}

      {blush ? (
        <>
          <ellipse cx={-0.235} cy={-0.075} rx={0.06} ry={0.034} fill="#F0808C" opacity={e === 'angry' ? 0.5 : 0.32} />
          <ellipse cx={0.235} cy={-0.075} rx={0.06} ry={0.034} fill="#F0808C" opacity={e === 'angry' ? 0.5 : 0.32} />
        </>
      ) : null}
      {e === 'fear' || e === 'sad' ? (
        <path d={`M ${e === 'sad' ? -0.27 : 0.275} 0.13 Q ${e === 'sad' ? -0.3 : 0.305} ${0.195 + talkAmt * 0.02} ${e === 'sad' ? -0.27 : 0.275} ${0.22 + talkAmt * 0.03} Q ${e === 'sad' ? -0.24 : 0.245} 0.195 ${e === 'sad' ? -0.27 : 0.275} 0.13 Z`} fill="#9FD8FF" opacity={0.9} />
      ) : null}
      {e === 'angry' ? (
        <>
          <path d="M -0.055 0.135 Q -0.035 0.115 -0.018 0.13" fill="none" stroke={D} strokeWidth={0.022} strokeLinecap="round" />
          <path d="M 0.018 0.13 Q 0.035 0.115 0.055 0.135" fill="none" stroke={D} strokeWidth={0.022} strokeLinecap="round" />
        </>
      ) : null}
      {look === 'elder' ? (
        <>
          <rect x={-0.245} y={-0.06} width={0.2} height={0.2} rx={0.045} fill="none" stroke="#E8C36A" strokeWidth={0.028} />
          <rect x={0.045} y={-0.06} width={0.2} height={0.2} rx={0.045} fill="none" stroke="#E8C36A" strokeWidth={0.028} />
          <line x1={-0.045} y1={0.04} x2={0.045} y2={0.04} stroke="#E8C36A" strokeWidth={0.028} />
        </>
      ) : null}
    </g>
  );
};

/** Screen-space foreground silhouettes: adds a near layer in front of the action. */
const Foreground: React.FC<{setName: string; t: number; duration: number}> = ({setName, t, duration}) => {
  const p = t / Math.max(0.1, duration);
  const dx = p * 14;
  const fill = '#04070E';
  return (
    <g opacity={0.94}>
      {setName === 'mirrorHall' ? (
        <>
          <rect x={-dx} y={0} width={58} height={1920} fill={fill} />
          <rect x={-dx - 8} y={0} width={74} height={150} fill={fill} rx={10} />
          <rect x={1080 - 52 + dx} y={560} width={72} height={1360} fill={fill} />
          <rect x={1080 - 86 + dx} y={540} width={140} height={40} fill={fill} rx={12} />
          <circle cx={1080 - 22 + dx} cy={640} r={26} fill="#FFB45C" opacity={0.5 + 0.3 * Math.abs(Math.sin(t * 8.2))} />
        </>
      ) : setName === 'trainPlatform' ? (
        <>
          <rect x={-dx} y={0} width={86} height={1920} fill={fill} />
          <rect x={1080 - 70 + dx} y={0} width={90} height={1920} fill={fill} />
          <rect x={0} y={0} width={1080} height={54 + p * 6} fill={fill} />
          <rect x={-dx} y={0} width={210} height={30} fill={fill} />
        </>
      ) : setName === 'wellSquare' ? (
        <>
          <rect x={-dx} y={0} width={74} height={1920} fill={fill} />
          <circle cx={-dx - 10} cy={1780} r={170} fill={fill} />
          <circle cx={1050 - dx} cy={1810} r={190} fill={fill} />
          <circle cx={990 - dx} cy={1560} r={96} fill={fill} />
          <rect x={1080 - 54 + dx} y={500} width={64} height={1420} fill={fill} />
          <rect x={1000 - dx} y={0} width={120} height={210} fill={fill} />
        </>
      ) : setName === 'elevatorHall' ? (
        <>
          <rect x={-dx} y={0} width={54} height={1920} fill={fill} />
          <rect x={1080 - 54 + dx} y={0} width={54} height={1920} fill={fill} />
          <rect x={0} y={0} width={1080} height={64} fill={fill} />
        </>
      ) : setName === 'doorHall' ? (
        <>
          <rect x={-dx} y={0} width={64} height={1920} fill={fill} />
          <rect x={1080 - 64 + dx} y={0} width={64} height={1920} fill={fill} />
          <rect x={0} y={0} width={1080} height={72} fill={fill} />
        </>
      ) : setName === 'bellTower' ? (
        <>
          <rect x={-dx} y={0} width={70} height={1920} fill={fill} />
          <rect x={1080 - 70 + dx} y={0} width={70} height={1920} fill={fill} />
          <rect x={-dx} y={0} width={1080 + dx * 2} height={58} fill={fill} />
        </>
      ) : (
        <>
          <rect x={-dx} y={0} width={60} height={1920} fill={fill} />
          <rect x={1080 - 60 + dx} y={0} width={60} height={1920} fill={fill} />
          <rect x={0} y={0} width={1080} height={58} fill={fill} />
        </>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Pure view                                                           */
/* ------------------------------------------------------------------ */

export const Story3DView: React.FC<{
  scene: Story3DSceneType;
  palette: Palette;
  t: number;
  /** Skip the 3D SVG (sanity check only needs overlays + captions). */
  textOnly?: boolean;
}> = ({scene, palette, t, textOnly = false}) => {
  const duration = scene.seconds;
  const bg = BG_STYLES[scene.set] ?? BG_STYLES.elevatorHall;
  const fx = scene.fx ?? {};

  // ---- camera (with optional hard cut to cam2) ----
  let camState: CamState;
  {
    const cam2 = scene.cam2;
    if (cam2 && t >= cam2.at) {
      const p = (t - cam2.at) / Math.max(0.05, duration - cam2.at);
      camState = camAt(cam2 as CamSpec, p, easeOut);
    } else {
      const span = cam2 ? Math.min(duration, cam2.at) : duration;
      camState = camAt(scene.cam, t / Math.max(0.05, span), (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2));
    }
    const shake = fx.shake ?? 0;
    if (shake > 0) {
      camState = {
        ...camState,
        pos: [camState.pos[0] + Math.sin(t * 63) * shake * 0.014, camState.pos[1] + Math.cos(t * 51) * shake * 0.011, camState.pos[2]],
        look: [camState.look[0] + Math.sin(t * 47) * shake * 0.008, camState.look[1] + Math.cos(t * 59) * shake * 0.008, camState.look[2]],
      };
    }
  }

  let body: React.ReactNode = null;
  if (!textOnly) {
    const ctx = new SceneCtx(camState);
    buildWorld(ctx, scene, t, duration, palette);
    const bgItems = ctx.items.filter((i) => i.layer === 'bg');
    const mainItems = drawSort(ctx.items.filter((i) => i.layer === 'main'));

    // unique glow colours -> radial gradients
    const glowColors = Array.from(new Set(ctx.glows.map((g) => g.color)));
    const glowId = new Map(glowColors.map((c, i) => [c, `sgGlow${i}`]));
    const bgGradId = `sgBg-${scene.set}`;
    const flash = fx.flashAt !== undefined && t >= fx.flashAt ? Math.max(0, 1 - (t - fx.flashAt) / 0.24) : 0;
    const fog = fx.fog ?? 0.4;
    const dark = fx.dark ?? 0;
    const danger = fx.danger ?? false;
    const particleKind = fx.particles ?? (scene.set === 'bellTower' ? 'snow' : scene.set === 'paintTown' ? 'dust' : 'dust');
    const nPart = particleKind === 'snow' ? 44 : 26;

    const particles = Array.from({length: nPart}).map((_, i) => {
      const seed = i + scene.set.length * 13;
      const speed = particleKind === 'snow' ? 0.16 : particleKind === 'embers' ? 0.24 : 0.08;
      const px = (hash(seed) * VIEW_W + Math.sin(t * (0.35 + hash(seed + 3) * 0.5) + i) * 40 + VIEW_W) % VIEW_W;
      const baseY = hash(seed + 11) * VIEW_H;
      const py = particleKind === 'embers' ? (baseY - t * speed * 420 + VIEW_H * 4) % VIEW_H : (baseY + t * speed * 420) % VIEW_H;
      const r = particleKind === 'snow' ? 3 + hash(seed + 7) * 5 : 2 + hash(seed + 7) * 4;
      const op = 0.18 + hash(seed + 5) * 0.38;
      return {px, py, r, op};
    });

    body = (
      <svg width={VIEW_W} height={VIEW_H} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id={bgGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={bg.top} />
            <stop offset="52%" stopColor={bg.mid} />
            <stop offset="100%" stopColor={bg.bottom} />
          </linearGradient>
          <radialGradient id="sgShadow">
            <stop offset="0%" stopColor="#02040A" stopOpacity="0.8" />
            <stop offset="55%" stopColor="#02040A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#02040A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sgVignette" cx="50%" cy="46%" r="72%">
            <stop offset="48%" stopColor="#02040A" stopOpacity="0" />
            <stop offset="82%" stopColor="#02040A" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#02040A" stopOpacity="0.86" />
          </radialGradient>
          <linearGradient id="sgFogBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={bg.bottom} stopOpacity="0" />
            <stop offset="100%" stopColor={bg.bottom} stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="sgFogTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={bg.top} stopOpacity="0.92" />
            <stop offset="100%" stopColor={bg.top} stopOpacity="0" />
          </linearGradient>
          {glowColors.map((c) => (
            <radialGradient key={c} id={glowId.get(c)}>
              <stop offset="0%" stopColor={c} stopOpacity="0.95" />
              <stop offset="38%" stopColor={c} stopOpacity="0.42" />
              <stop offset="72%" stopColor={c} stopOpacity="0.12" />
              <stop offset="100%" stopColor={c} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>

        {/* backdrop */}
        <rect width={VIEW_W} height={VIEW_H} fill={`url(#${bgGradId})`} />

        {/* background layer (floors, walls, wall shadows, sky) in painter order */}
        {bgItems.map((it, i) => {
          if (it.kind === 'poly') {
            return (
              <polygon
                key={`bg${i}`}
                points={it.pts}
                fill={it.fill}
                stroke={it.stroke}
                strokeWidth={it.sw}
                opacity={it.opacity}
                strokeLinejoin="round"
              />
            );
          }
          if (it.kind === 'face') return null;
          return (
            <text
              key={`bg${i}`}
              x={it.x}
              y={it.y}
              fill={it.fill}
              fontSize={it.size}
              fontWeight={it.weight}
              fontFamily={theme.fonts[it.family]}
              textAnchor="middle"
              dominantBaseline="central"
              opacity={it.opacity}
            >
              {it.text}
            </text>
          );
        })}

        {/* soft floor shadows */}
        {ctx.shadows.map((s, i) => (
          <ellipse key={`sh${i}`} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill="url(#sgShadow)" opacity={s.opacity} />
        ))}

        {/* depth-sorted geometry, faces and 3D labels */}
        {mainItems.map((it, i) => {
          if (it.kind === 'poly') {
            return (
              <polygon
                key={`mn${i}`}
                points={it.pts}
                fill={it.fill}
                stroke={it.stroke}
                strokeWidth={it.sw}
                opacity={it.opacity}
                strokeLinejoin="round"
              />
            );
          }
          if (it.kind === 'face') return <FaceDecal key={`mn${i}`} item={it} />;
          return (
            <text
              key={`mn${i}`}
              x={it.x}
              y={it.y}
              fill={it.fill}
              fontSize={it.size}
              fontWeight={it.weight}
              fontFamily={theme.fonts[it.family]}
              textAnchor="middle"
              dominantBaseline="central"
              opacity={it.opacity}
              style={{paintOrder: 'stroke fill'}}
              stroke={INK}
              strokeWidth={Math.max(3, it.size * 0.08)}
            >
              {it.text}
            </text>
          );
        })}

        {/* coloured light blooms */}
        {ctx.glows.map((g, i) => (
          <circle key={`gl${i}`} cx={g.x} cy={g.y} r={g.r} fill={`url(#${glowId.get(g.color)})`} opacity={g.opacity} />
        ))}

        {/* fog, particles, vignette */}
        <rect x={0} y={VIEW_H - 720} width={VIEW_W} height={720} fill="url(#sgFogBottom)" opacity={fog} />
        <rect x={0} y={0} width={VIEW_W} height={460} fill="url(#sgFogTop)" opacity={0.75} />
        {particles.map((p, i) => (
          <circle key={`pt${i}`} cx={p.px} cy={p.py} r={p.r} fill={particleKind === 'embers' ? palette.accent : '#DCE6FF'} opacity={p.op} />
        ))}
        <Foreground setName={scene.set} t={t} duration={duration} />
        <rect width={VIEW_W} height={VIEW_H} fill="url(#sgVignette)" />
        {danger ? <rect width={VIEW_W} height={VIEW_H} fill="#FF263C" opacity={0.1 + 0.05 * Math.sin(t * 9)} /> : null}
        {dark > 0 ? <rect width={VIEW_W} height={VIEW_H} fill="#02040A" opacity={dark * 0.55} /> : null}
        {flash > 0 ? <rect width={VIEW_W} height={VIEW_H} fill="#FFFFFF" opacity={flash * 0.92} /> : null}
      </svg>
    );
  }

  return (
    <AbsoluteFill style={{background: bg.bottom, overflow: 'hidden'}}>
      {body}
      {scene.hook ? (
        <div
          style={{
            position: 'absolute',
            left: 48,
            right: 48,
            top: 206,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            data-sanity="1"
            style={{
              fontFamily: theme.fonts.display,
              fontSize: 122,
              lineHeight: 0.95,
              letterSpacing: 1,
              color: palette.accent,
              WebkitTextStroke: '9px #081020',
              paintOrder: 'stroke fill',
              textShadow: '0 12px 0 rgba(2,6,16,0.55)',
              textAlign: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            {scene.hook.big}
          </div>
          {scene.hook.small ? (
            <div
              data-sanity="1"
              style={{
                padding: '12px 28px 14px',
                borderRadius: 999,
                background: '#081020',
                border: `5px solid ${palette.accent}`,
                fontFamily: theme.fonts.body,
                color: '#FFFFFF',
                fontWeight: 900,
                fontSize: 38,
                letterSpacing: 1.5,
                lineHeight: 1.1,
                textTransform: 'uppercase',
                textAlign: 'center',
                whiteSpace: 'nowrap',
                boxShadow: '0 8px 0 rgba(2,6,16,0.45)',
              }}
            >
              {scene.hook.small}
            </div>
          ) : null}
        </div>
      ) : null}

      {scene.end ? (
        <div
          style={{
            position: 'absolute',
            left: 48,
            right: 48,
            top: 206,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            data-sanity="1"
            style={{
              fontFamily: theme.fonts.display,
              fontSize: 188,
              lineHeight: 0.92,
              letterSpacing: 2,
              color: palette.accent,
              WebkitTextStroke: '11px #081020',
              paintOrder: 'stroke fill',
              textShadow: '0 16px 0 rgba(2,6,16,0.55)',
              textAlign: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            {scene.end.label ?? 'PART 1'}
          </div>
          <div
            data-sanity="1"
            style={{
              padding: '12px 30px 14px',
              borderRadius: 999,
              background: '#FFFDF7',
              border: '5px solid #081020',
              fontFamily: theme.fonts.body,
              color: '#081020',
              fontWeight: 900,
              fontSize: 34,
              letterSpacing: 3,
              lineHeight: 1.05,
              textTransform: 'uppercase',
              textAlign: 'center',
              boxShadow: '0 8px 0 rgba(2,6,16,0.4)',
              whiteSpace: 'nowrap',
            }}
          >
            {scene.end.note ?? 'MADE-UP STORY'}
          </div>
          <div
            data-sanity="1"
            style={{
              marginTop: 4,
              maxWidth: 928,
              boxSizing: 'border-box',
              padding: '20px 34px 24px',
              borderRadius: 30,
              background: palette.accent,
              border: '6px solid #081020',
              boxShadow: '0 10px 0 rgba(2,6,16,0.45)',
              fontFamily: theme.fonts.body,
              color: '#081020',
              fontWeight: 900,
              fontSize: 46,
              lineHeight: 1.12,
              letterSpacing: -0.2,
              textAlign: 'center',
            }}
          >
            {scene.end.prompt ?? 'Comment PART 2 if you want the rest'}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Remotion wrapper: reads the current frame. */
export const Story3DScene: React.FC<{scene: Story3DSceneType; palette: Palette}> = ({scene, palette}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <Story3DView scene={scene} palette={palette} t={frame / fps} />;
};
