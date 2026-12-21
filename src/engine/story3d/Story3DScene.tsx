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
  const {x, y, ppu, fx, expr, look} = item;
  const D = '#1B1A2A';
  const W = '#FFFFFF';
  const sx = Math.max(0.22, fx);
  const round = expr === 'shock' || expr === 'cheer';
  const wide = expr === 'scared' || round;
  const blush = look === 'girl' || look === 'mum' || look === 'hero' || look === 'redcoat' || look === 'pale' || look === 'june' || look === 'kid';
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(ppu * sx).toFixed(2)} ${(-ppu).toFixed(2)})`}>
      {/* eyebrows */}
      {expr === 'shock' || expr === 'cheer' ? (
        <>
          <line x1={-0.22} y1={0.2} x2={-0.09} y2={0.2} stroke={D} strokeWidth={0.035} strokeLinecap="round" />
          <line x1={0.09} y1={0.2} x2={0.22} y2={0.2} stroke={D} strokeWidth={0.035} strokeLinecap="round" />
        </>
      ) : null}
      {expr === 'scared' ? (
        <>
          <line x1={-0.23} y1={0.2} x2={-0.09} y2={0.23} stroke={D} strokeWidth={0.035} strokeLinecap="round" />
          <line x1={0.09} y1={0.23} x2={0.23} y2={0.2} stroke={D} strokeWidth={0.035} strokeLinecap="round" />
        </>
      ) : null}
      {expr === 'angry' ? (
        <>
          <line x1={-0.23} y1={0.23} x2={-0.09} y2={0.17} stroke={D} strokeWidth={0.04} strokeLinecap="round" />
          <line x1={0.09} y1={0.17} x2={0.23} y2={0.23} stroke={D} strokeWidth={0.04} strokeLinecap="round" />
        </>
      ) : null}
      {expr === 'sly' ? (
        <>
          <line x1={-0.23} y1={0.16} x2={-0.08} y2={0.13} stroke={D} strokeWidth={0.038} strokeLinecap="round" />
          <line x1={0.08} y1={0.13} x2={0.23} y2={0.16} stroke={D} strokeWidth={0.038} strokeLinecap="round" />
        </>
      ) : null}

      {/* eyes */}
      {[-1, 1].map((side) => {
        const ex = side * 0.145;
        const ey = 0.035;
        if (wide) {
          return (
            <g key={side}>
              <ellipse cx={ex} cy={ey} rx={round ? 0.092 : 0.085} ry={round ? 0.112 : 0.098} fill={W} stroke={D} strokeWidth={0.022} />
              <circle cx={ex + 0.008} cy={ey + 0.012} r={round ? 0.05 : 0.032} fill={D} />
              {round ? <circle cx={ex + 0.026} cy={ey + 0.03} r={0.016} fill={W} /> : null}
            </g>
          );
        }
        if (expr === 'sly') {
          return <rect key={side} x={ex - 0.062} y={ey - 0.03} width={0.124} height={0.062} rx={0.03} fill={D} />;
        }
        if (expr === 'blank') {
          return <rect key={side} x={ex - 0.05} y={ey - 0.032} width={0.1} height={0.064} rx={0.03} fill={D} />;
        }
        const h = expr === 'angry' ? 0.1 : expr === 'sad' ? 0.11 : 0.13;
        return (
          <g key={side}>
            <rect x={ex - 0.047} y={ey - h / 2} width={0.094} height={h} rx={0.047} fill={D} />
            <circle cx={ex + 0.02} cy={ey + 0.022} r={0.021} fill={W} />
          </g>
        );
      })}

      {/* mouth */}
      {expr === 'happy' ? <path d="M -0.115 -0.12 Q 0 -0.225 0.115 -0.12" fill="none" stroke={D} strokeWidth={0.034} strokeLinecap="round" /> : null}
      {expr === 'sly' ? <path d="M -0.1 -0.13 Q 0.03 -0.225 0.13 -0.115" fill="none" stroke={D} strokeWidth={0.034} strokeLinecap="round" /> : null}
      {expr === 'blank' ? <line x1={-0.07} y1={-0.15} x2={0.07} y2={-0.15} stroke={D} strokeWidth={0.036} strokeLinecap="round" /> : null}
      {expr === 'sad' ? <path d="M -0.105 -0.185 Q 0 -0.1 0.105 -0.185" fill="none" stroke={D} strokeWidth={0.034} strokeLinecap="round" /> : null}
      {expr === 'angry' ? (
        <>
          <path d="M -0.11 -0.19 Q 0 -0.12 0.11 -0.19" fill="none" stroke={D} strokeWidth={0.036} strokeLinecap="round" />
          <rect x={-0.05} y={-0.185} width={0.1} height={0.03} rx={0.012} fill={W} stroke={D} strokeWidth={0.014} />
        </>
      ) : null}
      {expr === 'shock' || expr === 'cheer' ? (
        <>
          <ellipse cx={0} cy={-0.14} rx={0.064} ry={0.086} fill="#2A1418" />
          <ellipse cx={0} cy={-0.175} rx={0.034} ry={0.03} fill="#D86A78" />
        </>
      ) : null}
      {expr === 'scared' ? (
        <>
          <ellipse cx={0} cy={-0.14} rx={0.07} ry={0.058} fill="#2A1418" />
          <line x1={-0.055} y1={-0.14} x2={0.055} y2={-0.14} stroke={W} strokeWidth={0.022} />
        </>
      ) : null}

      {blush ? (
        <>
          <ellipse cx={-0.235} cy={-0.075} rx={0.06} ry={0.034} fill="#F0808C" opacity={0.34} />
          <ellipse cx={0.235} cy={-0.075} rx={0.06} ry={0.034} fill="#F0808C" opacity={0.34} />
        </>
      ) : null}
      {expr === 'scared' ? <path d="M 0.275 0.135 Q 0.305 0.2 0.275 0.225 Q 0.245 0.2 0.275 0.135 Z" fill="#9FD8FF" opacity={0.9} /> : null}
      {look === 'elder' ? (
        <>
          <rect x={-0.245} y={-0.06} width={0.2} height={0.19} rx={0.045} fill="none" stroke="#E8C36A" strokeWidth={0.028} />
          <rect x={0.045} y={-0.06} width={0.2} height={0.19} rx={0.045} fill="none" stroke="#E8C36A" strokeWidth={0.028} />
          <line x1={-0.045} y1={0.02} x2={0.045} y2={0.02} stroke="#E8C36A" strokeWidth={0.028} />
        </>
      ) : null}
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
