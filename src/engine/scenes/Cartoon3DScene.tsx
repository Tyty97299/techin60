import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {KineticHeadline} from '../components/KineticHeadline';
import {Shade} from '../components/Overlays';
import {lerp} from '../kit';
import type {Palette} from '../theme';
import type {Cartoon3DScene as Cartoon3DSceneType} from '../types';

/**
 * (g) A 2D cartoon character in a 3D room. The room is built from CSS 3D
 * planes (back wall, floor, side walls, furniture billboards) and the camera
 * moves through it with yaw, pitch and dolly. The character is an SVG with
 * idle animation (blink, bob, talking mouth) and holds a glowing phone.
 */
const Room: React.FC<{accent: string; accent2: string}> = ({accent, accent2}) => {
  return (
    <>
      {/* back wall */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 1400,
          height: 1300,
          transform: 'translate(-50%,-50%) translateZ(-600px)',
          background: 'linear-gradient(180deg, #1B2744 0%, #131C34 70%, #0E1528 100%)',
        }}
      >
        {/* window with night sky */}
        <div
          style={{
            position: 'absolute',
            left: 470,
            top: 150,
            width: 460,
            height: 560,
            background: 'linear-gradient(180deg, #0A1230 0%, #142A5A 60%, #1E3E78 100%)',
            border: '18px solid #2A3654',
            borderRadius: 8,
            overflow: 'hidden',
            boxShadow: '0 0 60px rgba(80,140,255,0.18)',
          }}
        >
          {Array.from({length: 26}).map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${((i * 37) % 90) + 4}%`,
                top: `${((i * 53) % 80) + 4}%`,
                width: 6,
                height: 6,
                borderRadius: 6,
                background: '#DCE8FF',
                opacity: 0.4 + ((i * 7) % 10) / 16,
              }}
            />
          ))}
          <div style={{position: 'absolute', right: 70, top: 70, width: 90, height: 90, borderRadius: 90, background: '#F4EBC8', boxShadow: '0 0 50px rgba(244,235,200,0.5)'}} />
          <div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: 18, marginLeft: -9, background: '#2A3654'}} />
          <div style={{position: 'absolute', top: '50%', left: 0, right: 0, height: 18, marginTop: -9, background: '#2A3654'}} />
        </div>
        {/* wall picture */}
        <div style={{position: 'absolute', left: 190, top: 230, width: 200, height: 250, background: '#22304F', border: '12px solid #2A3654', boxShadow: '0 12px 30px rgba(0,0,0,0.4)'}}>
          <div style={{position: 'absolute', left: 20, top: 24, right: 20, height: 120, background: `linear-gradient(135deg, ${accent}, ${accent2})`, opacity: 0.85}} />
          <div style={{position: 'absolute', left: 20, bottom: 22, right: 60, height: 16, background: '#3A4A70'}} />
          <div style={{position: 'absolute', left: 20, bottom: 48, right: 100, height: 16, background: '#2E3C5C'}} />
        </div>
        {/* shelf */}
        <div style={{position: 'absolute', right: 150, top: 770, width: 320, height: 20, background: '#2A3654', boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}} />
        <div style={{position: 'absolute', right: 220, top: 700, width: 46, height: 70, background: accent, borderRadius: 6}} />
        <div style={{position: 'absolute', right: 290, top: 690, width: 40, height: 80, background: '#3A4A70', borderRadius: 6}} />
        <div style={{position: 'absolute', right: 360, top: 720, width: 60, height: 50, background: accent2, borderRadius: 6}} />
      </div>
      {/* floor */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 1400,
          height: 1400,
          transform: 'translate(-50%,-50%) translateY(650px) rotateX(90deg)',
          background:
            'repeating-linear-gradient(90deg, #1A2338 0px, #1A2338 118px, #141C30 118px, #141C30 140px), linear-gradient(180deg, #1B2438, #10182A)',
        }}
      >
        {/* rug */}
        <div style={{position: 'absolute', left: 380, top: 420, width: 640, height: 520, borderRadius: 40, background: `radial-gradient(ellipse at center, ${accent}33 0%, ${accent}14 55%, transparent 75%)`, border: `14px solid ${accent}30`}} />
      </div>
      {/* left wall */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 1400,
          height: 1300,
          transform: 'translate(-50%,-50%) translateX(-700px) translateZ(50px) rotateY(90deg)',
          background: 'linear-gradient(180deg, #0F172E 0%, #0A1020 100%)',
        }}
      />
      {/* right wall */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 1400,
          height: 1300,
          transform: 'translate(-50%,-50%) translateX(700px) translateZ(50px) rotateY(-90deg)',
          background: 'linear-gradient(180deg, #131C36 0%, #0B1224 100%)',
        }}
      />
      {/* couch (billboard at the back) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 760,
          height: 300,
          transform: 'translate(-50%,-50%) translate3d(-40px, 320px, -430px)',
          background: 'linear-gradient(180deg, #2C3A60 0%, #222E4E 100%)',
          borderRadius: '46px 46px 24px 24px',
          boxShadow: '0 40px 60px rgba(0,0,0,0.5)',
        }}
      >
        <div style={{position: 'absolute', left: 40, top: 60, width: 330, height: 180, borderRadius: 30, background: '#33436C'}} />
        <div style={{position: 'absolute', right: 40, top: 60, width: 330, height: 180, borderRadius: 30, background: '#33436C'}} />
        <div style={{position: 'absolute', left: 120, top: 96, width: 130, height: 110, borderRadius: 24, background: accent, opacity: 0.85, transform: 'rotate(-8deg)'}} />
        <div style={{position: 'absolute', right: 130, top: 100, width: 130, height: 110, borderRadius: 24, background: accent2, opacity: 0.8, transform: 'rotate(7deg)'}} />
      </div>
      {/* side table + lamp (billboard) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 180,
          height: 360,
          transform: 'translate(-50%,-50%) translate3d(560px, 230px, -330px)',
        }}
      >
        <div style={{position: 'absolute', left: 55, top: 0, width: 70, height: 90, background: 'linear-gradient(180deg, #FFE3A0, #F2B94D)', borderRadius: '18px 18px 8px 8px', boxShadow: '0 0 70px rgba(255,211,77,0.55)'}} />
        <div style={{position: 'absolute', left: 84, top: 90, width: 12, height: 190, background: '#2A3654'}} />
        <div style={{position: 'absolute', left: 20, top: 280, width: 140, height: 18, background: '#2A3654', borderRadius: 6}} />
        <div style={{position: 'absolute', left: 44, top: 298, width: 12, height: 60, background: '#2A3654'}} />
        <div style={{position: 'absolute', left: 124, top: 298, width: 12, height: 60, background: '#2A3654'}} />
      </div>
    </>
  );
};

const Character: React.FC<{t: number; accent: string; prop: 'phone' | 'charger'}> = ({t, accent, prop}) => {
  const blink = Math.sin(t * 1.35) > 0.965 ? 0.12 : 1;
  const bob = Math.sin(t * 2.1) * 7;
  const talk = Math.max(0, Math.sin(t * 15)) * 0.5 + Math.abs(Math.sin(t * 7.3)) * 0.3;
  const headTilt = Math.sin(t * 1.6 + 0.6) * 3.5;
  const phoneGlow = 0.65 + 0.35 * Math.sin(t * 4.2);
  return (
    <svg width={420} height={760} viewBox="0 0 420 760" style={{overflow: 'visible'}}>
      {/* shadow */}
      <ellipse cx={210} cy={730} rx={150} ry={22} fill="rgba(0,0,0,0.45)" />
      <g transform={`translate(0, ${bob})`}>
        {/* legs */}
        <rect x={150} y={540} width={52} height={150} rx={22} fill="#1E2A48" />
        <rect x={218} y={540} width={52} height={150} rx={22} fill="#1E2A48" />
        <rect x={136} y={680} width={80} height={40} rx={20} fill="#E9EDF6" />
        <rect x={208} y={680} width={80} height={40} rx={20} fill="#E9EDF6" />
        {/* body: hoodie */}
        <path d="M118 300 Q120 250 175 242 L245 242 Q300 250 302 300 L318 560 Q210 590 102 560 Z" fill={accent} />
        <path d="M160 248 Q210 300 260 248" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth={10} strokeLinecap="round" />
        <path d="M196 300 L196 420 M224 300 L224 420" stroke="#F4F6FB" strokeWidth={7} strokeLinecap="round" />
        <circle cx={196} cy={424} r={7} fill="#F4F6FB" />
        <circle cx={224} cy={424} r={7} fill="#F4F6FB" />
        <rect x={168} y={480} width={86} height={56} rx={16} fill="rgba(0,0,0,0.16)" />
        {/* left arm */}
        <path d="M124 300 Q84 380 96 470" fill="none" stroke={accent} strokeWidth={54} strokeLinecap="round" />
        <circle cx={98} cy={488} r={28} fill="#F2C29B" />
        {/* right arm raised, holding the prop */}
        <path d="M296 300 Q352 340 352 404" fill="none" stroke={accent} strokeWidth={54} strokeLinecap="round" />
        <circle cx={350} cy={408} r={28} fill="#F2C29B" />
        {prop === 'phone' ? (
          <g>
            <rect x={310} y={330} width={92} height={156} rx={18} fill="#0B1020" stroke="#2A3654" strokeWidth={6} />
            <rect x={322} y={346} width={68} height={122} rx={8} fill={accent} opacity={0.75 + 0.25 * phoneGlow} />
            <rect x={322} y={346} width={68} height={122} rx={8} fill="none" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={3} />
            <circle cx={356} cy={480} r={8} fill="#4A5A80" />
            <ellipse cx={356} cy={405} rx={120} ry={150} fill={accent} opacity={0.12 * phoneGlow} />
          </g>
        ) : (
          <g>
            <rect x={318} y={360} width={66} height={66} rx={14} fill="#E9EDF6" />
            <rect x={334} y={344} width={14} height={22} fill="#C6CEDD" />
            <rect x={354} y={344} width={14} height={22} fill="#C6CEDD" />
            <path d="M352 426 Q360 500 300 540" fill="none" stroke="#E9EDF6" strokeWidth={10} strokeLinecap="round" />
            <path d="M370 362 l18 -22 M392 372 l22 -10 M390 348 l14 -24" stroke="#FFD34D" strokeWidth={8} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 7))} />
          </g>
        )}
        {/* head */}
        <g transform={`rotate(${headTilt} 210 190)`}>
          <rect x={182} y={222} width={56} height={50} rx={18} fill="#E0AC84" />
          <ellipse cx={210} cy={160} rx={98} ry={104} fill="#F2C29B" />
          {/* hair */}
          <path d="M112 150 Q110 56 210 52 Q312 56 308 152 Q290 100 240 96 Q210 120 160 104 Q128 112 112 150 Z" fill="#2A1B14" />
          <path d="M262 76 Q300 96 304 140" fill="none" stroke="#3E2A1E" strokeWidth={12} strokeLinecap="round" />
          {/* ears */}
          <ellipse cx={112} cy={168} rx={16} ry={22} fill="#E8B48C" />
          <ellipse cx={308} cy={168} rx={16} ry={22} fill="#E8B48C" />
          {/* eyebrows */}
          <path d="M150 138 Q170 126 190 136" fill="none" stroke="#2A1B14" strokeWidth={9} strokeLinecap="round" />
          <path d="M230 136 Q250 126 270 138" fill="none" stroke="#2A1B14" strokeWidth={9} strokeLinecap="round" />
          {/* eyes */}
          <g transform={`translate(170 168) scale(1 ${blink})`}>
            <ellipse cx={0} cy={0} rx={22} ry={24} fill="#FFFFFF" />
            <circle cx={4} cy={2} r={11} fill="#1B2233" />
            <circle cx={8} cy={-3} r={4} fill="#FFFFFF" />
          </g>
          <g transform={`translate(250 168) scale(1 ${blink})`}>
            <ellipse cx={0} cy={0} rx={22} ry={24} fill="#FFFFFF" />
            <circle cx={4} cy={2} r={11} fill="#1B2233" />
            <circle cx={8} cy={-3} r={4} fill="#FFFFFF" />
          </g>
          {/* mouth */}
          <ellipse cx={210} cy={212} rx={30} ry={8 + talk * 20} fill="#5A1E1E" />
          <ellipse cx={210} cy={210 + talk * 6} rx={14} ry={3 + talk * 6} fill="#E86A6A" />
          <circle cx={146} cy={200} r={14} fill="#F09A8A" opacity={0.35} />
          <circle cx={274} cy={200} r={14} fill="#F09A8A" opacity={0.35} />
        </g>
      </g>
    </svg>
  );
};

export const Cartoon3DScene: React.FC<{scene: Cartoon3DSceneType; palette: Palette}> = ({scene, palette}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const total = Math.max(1, scene.seconds * fps - 1);
  const raw = Math.min(1, frame / total);
  const p = raw * raw * (3 - 2 * raw);
  const yaw = lerp(scene.fromYaw ?? -22, scene.toYaw ?? 14, p) + Math.sin(t * 0.8) * 1.6;
  const pitch = lerp(scene.fromPitch ?? 7, scene.toPitch ?? -2, p);
  const dolly = lerp(scene.fromDolly ?? -140, scene.toDolly ?? 140, p);

  return (
    <AbsoluteFill style={{background: '#0B1020', overflow: 'hidden', perspective: 1100, perspectiveOrigin: '50% 44%'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformStyle: 'preserve-3d',
          transformOrigin: '50% 44%',
          transform: `translateZ(${dolly}px) rotateX(${pitch}deg) rotateY(${yaw}deg)`,
        }}
      >
        <Room accent={palette.accent} accent2={palette.accent2} />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 420,
            height: 760,
            transform: 'translate(-50%,-50%) translate3d(20px, 120px, -110px)',
          }}
        >
          <Character t={t} accent={palette.accent} prop={scene.prop ?? 'phone'} />
        </div>
      </div>
      {/* warm lamp light + vignette */}
      <AbsoluteFill style={{background: 'radial-gradient(circle at 78% 40%, rgba(255,211,77,0.16) 0%, transparent 45%)', pointerEvents: 'none'}} />
      <Shade top={scene.headline ? 0.8 : 0.2} bottom={0.62} vignette={0.35} />
      {scene.headline ? <KineticHeadline config={scene.headline} accent={palette.accent} accent2={palette.accent2} top={230} /> : null}
    </AbsoluteFill>
  );
};
