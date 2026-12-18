import React from 'react';
import {AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrandBackdrop} from '../components/Overlays';
import {Sfx} from '../components/Sfx';
import {clamp} from '../kit';
import type {Palette} from '../theme';
import {theme} from '../theme';
import type {EndCardScene as EndCardSceneType} from '../types';

/**
 * (e) End card: TECH IN 60, @tylian.dev and a pulsing follow button.
 */
export const EndCardScene: React.FC<{scene: EndCardSceneType; palette: Palette; stripAssets: string[]}> = ({
  scene,
  palette,
  stripAssets,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cards = (scene.strip?.length ? scene.strip : stripAssets).slice(0, 4);

  const logoIn = spring({frame: frame - Math.round(0.42 * fps), fps, config: {damping: 11, stiffness: 150, mass: 0.8}});
  const handleIn = spring({frame: frame - Math.round(1.0 * fps), fps, config: {damping: 13, stiffness: 180, mass: 0.6}});
  const followIn = spring({frame: frame - Math.round(1.75 * fps), fps, config: {damping: 11, stiffness: 190, mass: 0.6}});
  const footOpacity = clamp((t - 2.2) / 0.35, 0, 1);

  // heartbeat pulse on the follow button + expanding ring
  const pulse = t > 2.3 ? 1 + 0.035 * Math.max(0, Math.sin((t - 2.3) * Math.PI * 2 * 1.1)) : 1;
  const ringT = t > 2.3 ? ((t - 2.3) * 1.1) % 1 : 0;
  const wholeZoom = 1 + 0.018 * (t / Math.max(0.1, scene.seconds));

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <BrandBackdrop palette={palette} glowY={0.42} />
      <AbsoluteFill style={{transform: `scale(${wholeZoom})`}}>
        {/* preview strip of the episode's four shots */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 236, height: 270}}>
          {cards.map((asset, i) => {
            const s = spring({frame: frame - Math.round((0.04 + i * 0.07) * fps), fps, config: {damping: 12, stiffness: 170, mass: 0.6}});
            const cx = 540 + (i - (cards.length - 1) / 2) * 190;
            return (
              <div
                key={asset + i}
                style={{
                  position: 'absolute',
                  left: cx - 84,
                  top: 10,
                  width: 168,
                  height: 250,
                  borderRadius: 22,
                  overflow: 'hidden',
                  border: '2.5px solid rgba(255,255,255,0.25)',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
                  opacity: clamp(s * 1.4, 0, 1),
                  transform: `translateY(${(1 - s) * -220}px) rotate(${(i - (cards.length - 1) / 2) * -4}deg) scale(${0.8 + 0.2 * s})`,
                }}
              >
                <Img src={staticFile(asset)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              </div>
            );
          })}
        </div>

        {/* logo lockup */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 536,
            textAlign: 'center',
            opacity: clamp(logoIn * 1.4, 0, 1),
            transform: `scale(${0.6 + 0.4 * logoIn})`,
            transformOrigin: '50% 60%',
          }}
        >
          <div
            style={{
              fontFamily: theme.fonts.display,
              fontSize: 132,
              lineHeight: 1,
              letterSpacing: 8,
              color: theme.ink,
              textShadow: '0 10px 40px rgba(0,0,0,0.6)',
            }}
          >
            TECH IN
          </div>
          <div
            style={{
              fontFamily: theme.fonts.display,
              fontSize: 350,
              lineHeight: 0.94,
              color: palette.accent,
              textShadow: `0 16px 60px rgba(0,0,0,0.6), 0 0 60px ${palette.accent}44`,
              marginTop: 2,
            }}
          >
            60
          </div>
        </div>

        {/* handle */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 992,
            display: 'flex',
            justifyContent: 'center',
            opacity: clamp(handleIn * 1.4, 0, 1),
            transform: `translateY(${(1 - handleIn) * 30}px)`,
          }}
        >
          <div
            style={{
              padding: '12px 40px 14px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.07)',
              border: '2px solid rgba(255,255,255,0.18)',
              fontFamily: theme.fonts.mono,
              fontWeight: 700,
              fontSize: 54,
              color: palette.accent2,
              letterSpacing: 0.5,
              lineHeight: 1.1,
            }}
          >
            {scene.handle ?? '@tylian.dev'}
          </div>
        </div>

        {/* follow button */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 1112,
            height: 130,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* expanding ring */}
          {t > 2.3 ? (
            <div
              style={{
                position: 'absolute',
                left: 540 - 285,
                top: 65 - 65,
                width: 570,
                height: 130,
                borderRadius: 999,
                border: `4px solid ${palette.accent}`,
                opacity: (1 - ringT) * 0.55,
                transform: `scale(${1 + ringT * 0.22}, ${1 + ringT * 0.7})`,
              }}
            />
          ) : null}
          <div
            style={{
              width: 560,
              height: 128,
              borderRadius: 999,
              background: palette.accent,
              color: '#05070C',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              fontFamily: theme.fonts.display,
              fontSize: 70,
              letterSpacing: 4,
              opacity: clamp(followIn * 1.4, 0, 1),
              transform: `scale(${(0.5 + 0.5 * followIn) * pulse})`,
              boxShadow: `0 18px 50px rgba(0,0,0,0.5), 0 0 50px ${palette.accent}55`,
            }}
          >
            <span style={{fontFamily: theme.fonts.body, fontWeight: 900, fontSize: 76, lineHeight: 1, marginTop: -6}}>+</span>
            {scene.cta ?? 'FOLLOW'}
          </div>
        </div>

        {/* footer line, or the comment prompt experiment flag */}
        {scene.commentPrompt ? (
          <div
            style={{
              position: 'absolute',
              left: 60,
              right: 60,
              top: 1240,
              display: 'flex',
              justifyContent: 'center',
              opacity: footOpacity,
            }}
          >
            <div
              style={{
                maxWidth: 940,
                padding: '16px 34px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.08)',
                border: `3px solid ${palette.accent}`,
                fontFamily: theme.fonts.body,
                fontWeight: 900,
                fontSize: 36,
                lineHeight: 1.15,
                color: theme.ink,
                textAlign: 'center',
              }}
            >
              {scene.commentPrompt.text}
            </div>
          </div>
        ) : (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 1272,
              textAlign: 'center',
              opacity: footOpacity,
              fontFamily: theme.fonts.body,
              fontWeight: 900,
              fontSize: 34,
              letterSpacing: 5,
              color: theme.muted,
              textTransform: 'uppercase',
            }}
          >
            {scene.headline ?? 'NEW TECH IDEA EVERY DAY'}
          </div>
        )}
      </AbsoluteFill>

      <Sfx at={0} name="whoosh" volume={0.4} />
      <Sfx at={0.06} name="click" volume={0.28} />
      <Sfx at={0.2} name="click" volume={0.28} />
      <Sfx at={0.34} name="click" volume={0.28} />
      <Sfx at={0.48} name="ding" volume={0.42} />
      <Sfx at={1.0} name="pop" volume={0.32} />
      <Sfx at={1.75} name="pop" volume={0.36} />
      <Sfx at={2.45} name="click" volume={0.3} />
    </AbsoluteFill>
  );
};
