import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandBackdrop, Kicker} from '../components/Overlays';
import {Sfx} from '../components/Sfx';
import {clamp, easeOut, lerp, ramp, rgbToHex} from '../kit';
import type {Palette} from '../theme';
import {theme, VIDEO} from '../theme';
import type {DiagramScene, RgbMixConfig} from '../types';

type ResultPill = {key: 'yellow' | 'cyan' | 'magenta' | 'white'; at: number; label: string; color: string; dots: string[]};

/** (c) Code-drawn additive RGB diagram: three lights overlap and add up to yellow, cyan, magenta and white. */
export const RgbMixDiagram: React.FC<{scene: DiagramScene; config: RgbMixConfig; palette: Palette}> = ({
  scene,
  config,
  palette,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const demo = config.strengthDemo;
  const demoP = ramp(t, demo, demo + 0.3, easeOut);
  const tau = Math.max(0, t - demo);

  // Light intensities (0..1). Before the demo they switch on one by one at the beats.
  const redBase = ramp(t, config.redOn, config.redOn + 0.2, easeOut);
  const greenBase = ramp(t, config.greenOn, config.greenOn + 0.2, easeOut);
  const blueBase = ramp(t, config.blueOn, config.blueOn + 0.2, easeOut);
  const oscillate = (phase: number, speed: number, low: number, high: number) => {
    const w = 0.5 + 0.5 * Math.sin(tau * Math.PI * 2 * speed + phase);
    return lerp(low, high, w);
  };
  const red = lerp(redBase, oscillate(0.0, 0.23, 0.25, 1), demoP);
  const green = lerp(greenBase, oscillate(2.1, 0.31, 0.25, 1), demoP);
  const blue = lerp(blueBase, oscillate(4.2, 0.27, 0.25, 1), demoP);

  const R = {x: 540, y: 262};
  const G = {x: 398, y: 480};
  const B = {x: 682, y: 480};
  const RADIUS = 215;

  const pills: ResultPill[] = [
    {key: 'yellow', at: config.yellow, label: 'R + G = YELLOW', color: theme.yellow, dots: [theme.red, theme.green]},
    {key: 'cyan', at: config.cyan, label: 'G + B = CYAN', color: theme.cyan, dots: [theme.green, theme.blue]},
    {key: 'magenta', at: config.magenta, label: 'R + B = MAGENTA', color: theme.magenta, dots: [theme.red, theme.blue]},
    {key: 'white', at: config.white, label: 'R + G + B = WHITE', color: '#FFFFFF', dots: ['#FF6B6B', '#7CFFA8', '#7FA8FF']},
  ];
  const pillsOut = 1 - ramp(t, demo - 0.35, demo - 0.05);

  const allOffOpacity = 1 - ramp(t, config.redOn - 0.15, config.redOn + 0.15);
  const whiteFlash = Math.exp(-Math.max(0, t - config.white) / 0.35) * (t >= config.white ? 1 : 0);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <BrandBackdrop palette={palette} glowY={0.36} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 232, display: 'flex', justifyContent: 'center'}}>
        <Kicker text={config.kicker} color={palette.accent} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 40,
          right: 40,
          top: 296,
          textAlign: 'center',
          fontFamily: theme.fonts.display,
          fontSize: 104,
          lineHeight: 1,
          letterSpacing: 2,
          color: theme.ink,
          textTransform: 'uppercase',
        }}
      >
        {config.title}
      </div>

      {/* Venn of light */}
      <svg
        width={VIDEO.width}
        height={760}
        viewBox="0 0 1080 760"
        style={{position: 'absolute', left: 0, top: 430, isolation: 'isolate'}}
      >
        <rect x={0} y={0} width={1080} height={760} fill="#04060B" />
        <defs>
          <filter id="rgbGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="26" />
          </filter>
        </defs>
        {/* soft glow behind each light */}
        <g filter="url(#rgbGlow)" opacity={0.55}>
          <circle cx={R.x} cy={R.y} r={RADIUS} fill={`rgba(255,48,64,${red})`} />
          <circle cx={G.x} cy={G.y} r={RADIUS} fill={`rgba(36,232,104,${green})`} />
          <circle cx={B.x} cy={B.y} r={RADIUS} fill={`rgba(58,120,255,${blue})`} />
        </g>
        {/* the three lights add together: each circle is screen-blended onto the black backdrop */}
        <circle cx={R.x} cy={R.y} r={RADIUS} fill="#FF3040" opacity={red} style={{mixBlendMode: 'screen'}} />
        <circle cx={G.x} cy={G.y} r={RADIUS} fill="#24E868" opacity={green} style={{mixBlendMode: 'screen'}} />
        <circle cx={B.x} cy={B.y} r={RADIUS} fill="#3A78FF" opacity={blue} style={{mixBlendMode: 'screen'}} />
        {/* colour names on the light sources */}
        {(
          [
            {p: R, letter: 'R', name: 'RED', color: '#FF4D5C', i: red},
            {p: G, letter: 'G', name: 'GREEN', color: '#3BF07A', i: green},
            {p: B, letter: 'B', name: 'BLUE', color: '#5E93FF', i: blue},
          ] as const
        ).map(({p, letter, name, i}) => (
          <g key={letter} opacity={clamp(i * 1.2, 0, 1)}>
            <text
              x={p === G ? p.x - 108 : p === B ? p.x + 108 : p.x}
              y={p === G || p === B ? p.y + 110 : p.y - 46}
              textAnchor="middle"
              fontFamily={theme.fonts.display}
              fontSize={76}
              fill="#05070C"
              stroke="#05070C"
              strokeWidth={2}
            >
              {letter}
            </text>
            <text
              x={p === G ? p.x - 108 : p === B ? p.x + 108 : p.x}
              y={p === G || p === B ? p.y + 150 : p.y + 2}
              textAnchor="middle"
              fontFamily={theme.fonts.body}
              fontWeight={900}
              fontSize={25}
              letterSpacing={3}
              fill="#05070C"
            >
              {name}
            </text>
          </g>
        ))}
        {/* ring outline when a light is off, so the three circles stay readable */}
        {(
          [
            {p: R, i: red, c: '#FF3040'},
            {p: G, i: green, c: '#24E868'},
            {p: B, i: blue, c: '#3A78FF'},
          ] as const
        ).map(({p, i, c}, k) => (
          <circle key={k} cx={p.x} cy={p.y} r={RADIUS} fill="none" stroke={c} strokeWidth={3} opacity={0.45} strokeDasharray="5 12" />
        ))}
        {whiteFlash > 0.02 ? <circle cx={540} cy={420} r={240} fill="#FFFFFF" opacity={whiteFlash * 0.35} filter="url(#rgbGlow)" /> : null}
      </svg>

      {/* "all off" state */}
      {allOffOpacity > 0.01 ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 1196,
            display: 'flex',
            justifyContent: 'center',
            opacity: allOffOpacity,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              padding: '18px 34px',
              borderRadius: 20,
              background: 'rgba(10,14,24,0.9)',
              border: '2px solid rgba(255,255,255,0.16)',
              fontFamily: theme.fonts.body,
              fontWeight: 900,
              fontSize: 38,
              letterSpacing: 2,
              color: theme.dim,
            }}
          >
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 8,
                background: '#000',
                border: '3px solid rgba(255,255,255,0.35)',
                display: 'inline-block',
              }}
            />
            ALL OFF = <span style={{color: '#FFFFFF'}}>BLACK</span>
          </div>
        </div>
      ) : null}

      {/* result pills: 2 x 2 */}
      <div
        style={{
          position: 'absolute',
          left: 54,
          right: 54,
          top: 1136,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '16px 18px',
          opacity: pillsOut,
        }}
      >
        {pills.map((pill, i) => {
          const s = spring({frame: frame - Math.round(pill.at * fps), fps, config: {damping: 12, stiffness: 200, mass: 0.6}});
          const visible = frame >= Math.round(pill.at * fps) - 2;
          if (!visible) {
            return <div key={pill.key} style={{width: 470, height: 100}} />;
          }
          const flash = Math.exp(-Math.max(0, t - pill.at) / 0.25);
          return (
            <div
              key={pill.key}
              style={{
                width: 470,
                height: 100,
                borderRadius: 22,
                background: 'rgba(10,14,24,0.92)',
                border: `3px solid ${pill.color}${flash > 0.25 ? 'FF' : '77'}`,
                boxShadow: `0 0 ${20 + 36 * flash}px ${pill.color}${flash > 0.3 ? '88' : '33'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                opacity: clamp(s * 1.4, 0, 1),
                transform: `scale(${0.7 + 0.3 * s + 0.06 * flash})`,
              }}
            >
              <span style={{display: 'inline-flex', gap: 5}}>
                {pill.dots.map((d, k) => (
                  <span key={k} style={{width: 22, height: 22, borderRadius: 11, background: d, display: 'inline-block'}} />
                ))}
              </span>
              <span
                style={{
                  fontFamily: theme.fonts.body,
                  fontWeight: 900,
                  fontSize: 33,
                  letterSpacing: 1,
                  color: theme.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                {pill.label.replace(/ = .*/, '')} ={' '}
                <span style={{color: pill.color, textShadow: pill.key === 'white' ? '0 0 18px rgba(255,255,255,0.7)' : undefined}}>
                  {pill.label.split(' = ')[1]}
                </span>
              </span>
            </div>
          );
        })}
      </div>

      {/* strength demo: live mixed colour */}
      {demoP > 0.01 ? (
        <div
          style={{
            position: 'absolute',
            left: 70,
            right: 70,
            top: 1132,
            opacity: demoP,
            transform: `translateY(${(1 - demoP) * 30}px)`,
          }}
        >
          <div
            style={{
              fontFamily: theme.fonts.body,
              fontWeight: 800,
              fontSize: 28,
              letterSpacing: 5,
              color: theme.muted,
              textAlign: 'center',
              marginBottom: 12,
            }}
          >
            MIX DIFFERENT STRENGTHS
          </div>
          <div
            style={{
              height: 168,
              borderRadius: 30,
              border: '3px solid rgba(255,255,255,0.22)',
              boxShadow: '0 18px 50px rgba(0,0,0,0.5)',
              background: `rgb(${Math.round(red * 255)}, ${Math.round(green * 255)}, ${Math.round(blue * 255)})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 34px',
            }}
          >
            <div
              style={{
                padding: '10px 26px 12px',
                borderRadius: 18,
                background: 'rgba(5,7,12,0.72)',
                fontFamily: theme.fonts.display,
                fontSize: 54,
                color: '#FFFFFF',
                letterSpacing: 2,
                lineHeight: 1,
              }}
            >
              = EVERY COLOR
            </div>
            <div
              style={{
                padding: '10px 22px 12px',
                borderRadius: 16,
                background: 'rgba(5,7,12,0.72)',
                fontFamily: theme.fonts.mono,
                fontWeight: 700,
                fontSize: 38,
                color: '#FFFFFF',
                letterSpacing: 1,
                lineHeight: 1,
              }}
            >
              {rgbToHex(red * 255, green * 255, blue * 255)}
            </div>
          </div>
          <div style={{display: 'flex', justifyContent: 'center', gap: 26, marginTop: 16}}>
            {(
              [
                {n: 'R', v: red, c: '#FF4D5C'},
                {n: 'G', v: green, c: '#3BF07A'},
                {n: 'B', v: blue, c: '#5E93FF'},
              ] as const
            ).map((ch) => (
              <div
                key={ch.n}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontFamily: theme.fonts.mono,
                  fontWeight: 700,
                  fontSize: 32,
                  color: ch.c,
                }}
              >
                {ch.n} {String(Math.round(ch.v * 100)).padStart(3, ' ')}%
                <span style={{width: 120, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.12)', overflow: 'hidden', display: 'inline-block'}}>
                  <span style={{display: 'block', height: '100%', width: `${ch.v * 100}%`, background: ch.c, borderRadius: 6}} />
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* sound effects */}
      <Sfx at={0} name="whoosh" volume={0.4} />
      <Sfx at={config.redOn} name="click" volume={0.32} />
      <Sfx at={config.greenOn} name="click" volume={0.32} />
      <Sfx at={config.blueOn} name="click" volume={0.32} />
      <Sfx at={config.yellow} name="pop" volume={0.32} />
      <Sfx at={config.cyan} name="pop" volume={0.32} />
      <Sfx at={config.magenta} name="pop" volume={0.32} />
      <Sfx at={config.white} name="ding" volume={0.36} />
      <Sfx at={config.strengthDemo} name="whoosh" volume={0.34} />
    </AbsoluteFill>
  );
};
