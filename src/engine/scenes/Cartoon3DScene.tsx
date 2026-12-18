import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {KineticHeadline} from '../components/KineticHeadline';
import {Shade} from '../components/Overlays';
import {lerp} from '../kit';
import type {Palette} from '../theme';
import {theme} from '../theme';
import type {Cartoon3DScene as Cartoon3DSceneType} from '../types';

/**
 * (g) A 2D cartoon character in a 3D world. The set is built from CSS 3D
 * planes (walls, floor, furniture / server racks) and the camera moves through
 * it with yaw, pitch and dolly. Two sets: a cozy living room and a data center.
 * The character is an SVG with idle / walk animation (blink, bob, mouth, legs).
 */

const Rack: React.FC<{t: number; seed: number; accent: string; accent2: string; label: string}> = ({
  t,
  seed,
  accent,
  accent2,
  label,
}) => {
  const units = Array.from({length: 11});
  return (
    <div
      style={{
        width: 250,
        height: 820,
        background: 'linear-gradient(180deg, #0B1C27 0%, #07141D 100%)',
        border: '3px solid #1B4052',
        borderRadius: 10,
        boxShadow: '0 30px 60px rgba(0,0,0,0.55), inset 0 0 40px rgba(0,0,0,0.5)',
        padding: '18px 14px',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      <div
        style={{
          fontFamily: theme.fonts.mono,
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: 3,
          color: '#5FA9C2',
          marginBottom: 10,
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>{label}</span>
        <span style={{color: accent2, opacity: 0.6 + 0.4 * Math.abs(Math.sin(t * 3 + seed))}}>●</span>
      </div>
      {units.map((_, i) => {
        const on1 = Math.sin(t * (2.2 + (i % 3) * 0.6) + seed + i * 1.7) > 0.1;
        const on2 = Math.sin(t * (3.1 + (i % 2) * 0.7) + seed * 2 + i * 2.3) > 0.3;
        const on3 = Math.sin(t * (1.7 + (i % 4) * 0.4) + seed * 3 + i) > 0.55;
        return (
          <div
            key={i}
            style={{
              height: 56,
              marginBottom: 9,
              borderRadius: 5,
              background: 'linear-gradient(180deg, #102A38 0%, #0A1D28 100%)',
              border: '1px solid #1A3B4C',
              display: 'flex',
              alignItems: 'center',
              padding: '0 10px',
              gap: 8,
            }}
          >
            <div style={{display: 'flex', flexDirection: 'column', gap: 5, flex: 1}}>
              <div style={{height: 4, borderRadius: 2, background: '#1C4254', width: '82%'}} />
              <div style={{height: 4, borderRadius: 2, background: '#173848', width: '62%'}} />
            </div>
            <div style={{display: 'flex', gap: 5}}>
              <span style={{width: 8, height: 8, borderRadius: 4, background: accent2, opacity: on1 ? 1 : 0.18, boxShadow: on1 ? `0 0 10px ${accent2}` : undefined}} />
              <span style={{width: 8, height: 8, borderRadius: 4, background: '#39F07A', opacity: on2 ? 1 : 0.18, boxShadow: on2 ? '0 0 10px #39F07A' : undefined}} />
              <span style={{width: 8, height: 8, borderRadius: 4, background: accent, opacity: on3 ? 1 : 0.18, boxShadow: on3 ? `0 0 10px ${accent}` : undefined}} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

const DataCenterRoom: React.FC<{accent: string; accent2: string; t: number}> = ({accent, accent2, t}) => {
  const rackPositions = [
    {x: -610, z: -560, label: 'R-01'},
    {x: -610, z: -230, label: 'R-02'},
    {x: -610, z: 100, label: 'R-03'},
    {x: -610, z: 430, label: 'R-04'},
    {x: 610, z: -560, label: 'R-05'},
    {x: 610, z: -230, label: 'R-06'},
    {x: 610, z: 100, label: 'R-07'},
    {x: 610, z: 430, label: 'R-08'},
  ];
  return (
    <>
      {/* back wall */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 1600,
          height: 1300,
          transform: 'translate(-50%,-50%) translateZ(-780px)',
          background: 'linear-gradient(180deg, #05141E 0%, #082433 55%, #04101A 100%)',
          overflow: 'hidden',
        }}
      >
        {/* glowing cloud logo */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 120,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            filter: `drop-shadow(0 0 38px ${accent2}55)`,
          }}
        >
          <svg width={460} height={230} viewBox="0 0 460 230">
            <g fill={accent2} opacity={0.78 + 0.1 * Math.sin(t * 2)}>
              <circle cx={150} cy={140} r={78} />
              <circle cx={235} cy={92} r={96} />
              <circle cx={322} cy={140} r={72} />
              <rect x={150} y={140} width={174} height={70} />
            </g>
            <g fill="#061822" opacity={0.85}>
              <rect x={188} y={150} width={84} height={10} rx={5} />
              <rect x={210} y={130} width={40} height={10} rx={5} />
            </g>
          </svg>
          <div
            style={{
              fontFamily: theme.fonts.display,
              fontSize: 86,
              letterSpacing: 10,
              color: '#EAF7FF',
              opacity: 0.92,
            }}
          >
            THE CLOUD
          </div>
          <div
            style={{
              fontFamily: theme.fonts.mono,
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: 6,
              color: accent2,
              opacity: 0.8,
            }}
          >
            DATA CENTER · HALL 7
          </div>
        </div>
        {/* vertical light strips */}
        {[80, 760, 1440].map((x) => (
          <div key={x} style={{position: 'absolute', left: x, top: 380, width: 10, height: 700, background: `linear-gradient(180deg, transparent, ${accent2}66, transparent)`}} />
        ))}
      </div>
      {/* floor */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 1700,
          height: 1700,
          transform: 'translate(-50%,-50%) translateY(650px) rotateX(90deg)',
          background:
            'repeating-linear-gradient(90deg, #0B2432 0px, #0B2432 118px, #071620 118px, #071620 140px), repeating-linear-gradient(0deg, rgba(90,210,255,0.14) 0px, rgba(90,210,255,0.14) 2px, transparent 2px, transparent 140px), linear-gradient(180deg, #0C2836, #051018)',
        }}
      >
        {/* aisle glow */}
        <div
          style={{
            position: 'absolute',
            left: 660,
            top: 0,
            width: 380,
            height: 1700,
            background: `linear-gradient(90deg, transparent, ${accent2}26 35%, ${accent2}26 65%, transparent)`,
          }}
        />
      </div>
      {/* left wall */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 1600,
          height: 1300,
          transform: 'translate(-50%,-50%) translateX(-800px) translateZ(0px) rotateY(90deg)',
          background: 'linear-gradient(180deg, #061620 0%, #030C13 100%)',
        }}
      />
      {/* right wall */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 1600,
          height: 1300,
          transform: 'translate(-50%,-50%) translateX(800px) translateZ(0px) rotateY(-90deg)',
          background: 'linear-gradient(180deg, #081B27 0%, #040E16 100%)',
        }}
      />
      {/* ceiling light bars */}
      {[-480, -80, 320].map((z, i) => (
        <div
          key={z}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 520,
            height: 34,
            transform: `translate(-50%,-50%) translate3d(0px, -560px, ${z}px)`,
            background: 'linear-gradient(90deg, #1C4A5E, #A9F0FF, #1C4A5E)',
            borderRadius: 10,
            boxShadow: `0 0 50px ${accent2}66`,
            opacity: 0.7 + 0.2 * Math.sin(t * 3 + i),
          }}
        />
      ))}
      {/* server racks in two rows */}
      {rackPositions.map((r) => (
        <div
          key={r.label}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(-50%,-50%) translate3d(${r.x}px, 240px, ${r.z}px)`,
          }}
        >
          <Rack t={t} seed={Number(r.label.slice(-2)) * 3.7} accent={accent} accent2={accent2} label={r.label} />
        </div>
      ))}
    </>
  );
};

const LivingRoom: React.FC<{accent: string; accent2: string}> = ({accent, accent2}) => {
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

const Character: React.FC<{
  t: number;
  accent: string;
  prop: 'phone' | 'charger' | 'none';
  walk?: boolean;
  host?: boolean;
}> = ({t, accent, prop, walk, host}) => {
  const blink = Math.sin(t * 1.35) > 0.965 ? 0.12 : 1;
  const bob = walk ? -Math.abs(Math.sin(t * 5.2)) * 16 : Math.sin(t * 2.1) * 7;
  const talk = Math.max(0, Math.sin(t * 15)) * 0.5 + Math.abs(Math.sin(t * 7.3)) * 0.3;
  const headTilt = walk ? Math.sin(t * 5.2) * 3 : Math.sin(t * 1.6 + 0.6) * 3.5;
  const phoneGlow = 0.65 + 0.35 * Math.sin(t * 4.2);
  const legAngle = walk ? Math.sin(t * 5.2) * 17 : 0;
  const armSwing = walk ? Math.sin(t * 5.2) * 14 : 0;
  const gesturing = prop === 'none' ? Math.sin(t * 2.6) * 10 : 0;
  return (
    <svg width={420} height={760} viewBox="0 0 420 760" style={{overflow: 'visible'}}>
      {/* shadow */}
      <ellipse cx={210} cy={730} rx={150} ry={22} fill="rgba(0,0,0,0.45)" />
      <g transform={`translate(0, ${bob})`}>
        {/* legs */}
        <g transform={`rotate(${legAngle} 176 552)`}>
          <rect x={150} y={540} width={52} height={150} rx={22} fill="#1E2A48" />
          <rect x={136} y={680} width={80} height={40} rx={20} fill="#E9EDF6" />
        </g>
        <g transform={`rotate(${-legAngle} 244 552)`}>
          <rect x={218} y={540} width={52} height={150} rx={22} fill="#1E2A48" />
          <rect x={208} y={680} width={80} height={40} rx={20} fill="#E9EDF6" />
        </g>
        {/* body: hoodie */}
        <path d="M118 300 Q120 250 175 242 L245 242 Q300 250 302 300 L318 560 Q210 590 102 560 Z" fill={accent} />
        <path d="M160 248 Q210 300 260 248" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth={10} strokeLinecap="round" />
        <path d="M196 300 L196 420 M224 300 L224 420" stroke="#F4F6FB" strokeWidth={7} strokeLinecap="round" />
        <circle cx={196} cy={424} r={7} fill="#F4F6FB" />
        <circle cx={224} cy={424} r={7} fill="#F4F6FB" />
        <rect x={168} y={480} width={86} height={56} rx={16} fill="rgba(0,0,0,0.16)" />
        {host ? (
          <g>
            <rect x={186} y={330} width={48} height={66} rx={8} fill="#F4F6FB" />
            <circle cx={210} cy={430} r={15} fill={accent} stroke="#F4F6FB" strokeWidth={5} />
          </g>
        ) : null}
        {/* left arm */}
        <g transform={`rotate(${armSwing} 124 306)`}>
          <path d="M124 300 Q84 380 96 470" fill="none" stroke={accent} strokeWidth={54} strokeLinecap="round" />
          <circle cx={98} cy={488} r={28} fill="#F2C29B" />
        </g>
        {/* right arm raised, holding the prop or gesturing */}
        <g transform={`rotate(${gesturing} 296 304)`}>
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
          ) : prop === 'charger' ? (
            <g>
              <rect x={318} y={360} width={66} height={66} rx={14} fill="#E9EDF6" />
              <rect x={334} y={344} width={14} height={22} fill="#C6CEDD" />
              <rect x={354} y={344} width={14} height={22} fill="#C6CEDD" />
              <path d="M352 426 Q360 500 300 540" fill="none" stroke="#E9EDF6" strokeWidth={10} strokeLinecap="round" />
              <path d="M370 362 l18 -22 M392 372 l22 -10 M390 348 l14 -24" stroke="#FFD34D" strokeWidth={8} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 7))} />
            </g>
          ) : (
            <g>
              {/* open explaining hand + hologram rings */}
              <circle cx={382} cy={396} r={22} fill="#F2C29B" />
              <circle cx={392} cy={370} r={10} fill="#F2C29B" />
              {[0, 1, 2].map((k) => {
                const age = (t * 0.7 + k / 3) % 1;
                return (
                  <circle
                    key={k}
                    cx={392}
                    cy={360}
                    r={26 + age * 70}
                    fill="none"
                    stroke="#7DF3FF"
                    strokeWidth={5}
                    opacity={(1 - age) * 0.7}
                  />
                );
              })}
            </g>
          )}
        </g>
        {/* head */}
        <g transform={`rotate(${headTilt} 210 190)`}>
          <rect x={182} y={222} width={56} height={50} rx={18} fill="#E0AC84" />
          <ellipse cx={210} cy={160} rx={98} ry={104} fill="#F2C29B" />
          {/* hair */}
          <path d="M112 150 Q110 56 210 52 Q312 56 308 152 Q290 100 240 96 Q210 120 160 104 Q128 112 112 150 Z" fill="#2A1B14" />
          <path d="M262 76 Q300 96 304 140" fill="none" stroke="#3E2A1E" strokeWidth={12} strokeLinecap="round" />
          {/* headset for the data-center host */}
          {host ? (
            <g>
              <path d="M112 140 Q112 40 210 40 Q308 40 308 140" fill="none" stroke="#E9EDF6" strokeWidth={14} strokeLinecap="round" />
              <rect x={90} y={136} width={34} height={56} rx={14} fill="#E9EDF6" />
              <rect x={296} y={136} width={34} height={56} rx={14} fill="#E9EDF6" />
              <path d="M110 190 Q140 238 186 224" fill="none" stroke="#E9EDF6" strokeWidth={10} strokeLinecap="round" />
              <circle cx={190} cy={222} r={13} fill="#7DF3FF" />
            </g>
          ) : null}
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
  const variant = scene.variant ?? 'livingRoom';
  const isDataCenter = variant === 'dataCenter';
  const baseYaw = isDataCenter ? -26 : -22;
  const baseToYaw = isDataCenter ? 22 : 14;
  const yaw = lerp(scene.fromYaw ?? baseYaw, scene.toYaw ?? baseToYaw, p) + Math.sin(t * 0.8) * (isDataCenter ? 0.8 : 1.6);
  const pitch = lerp(scene.fromPitch ?? (isDataCenter ? 4 : 7), scene.toPitch ?? (isDataCenter ? -1 : -2), p);
  const dolly = lerp(scene.fromDolly ?? (isDataCenter ? -220 : -140), scene.toDolly ?? (isDataCenter ? 110 : 140), p);
  const charAccent = isDataCenter ? '#1FB6C9' : palette.accent;
  const charZ = isDataCenter ? 40 : -110;
  const charY = isDataCenter ? 230 : 120;
  const charX = isDataCenter ? 0 : 20;

  return (
    <AbsoluteFill style={{background: isDataCenter ? '#030C12' : '#0B1020', overflow: 'hidden', perspective: isDataCenter ? 1200 : 1100, perspectiveOrigin: '50% 44%'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformStyle: 'preserve-3d',
          transformOrigin: '50% 44%',
          transform: `translateZ(${dolly}px) rotateX(${pitch}deg) rotateY(${yaw}deg)`,
        }}
      >
        {isDataCenter ? <DataCenterRoom accent={palette.accent} accent2={palette.accent2} t={t} /> : <LivingRoom accent={palette.accent} accent2={palette.accent2} />}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 420,
            height: 760,
            transform: `translate(-50%,-50%) translate3d(${charX}px, ${charY}px, ${charZ}px)`,
          }}
        >
          <Character
            t={t}
            accent={charAccent}
            prop={scene.prop ?? (isDataCenter ? 'none' : 'phone')}
            walk={scene.walk ?? isDataCenter}
            host={isDataCenter}
          />
        </div>
      </div>
      {/* set lighting + vignette */}
      {isDataCenter ? (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(circle at 50% 34%, rgba(90,220,255,0.16) 0%, transparent 50%), radial-gradient(circle at 50% 90%, rgba(255,180,60,0.10) 0%, transparent 46%)',
            pointerEvents: 'none',
          }}
        />
      ) : (
        <AbsoluteFill style={{background: 'radial-gradient(circle at 78% 40%, rgba(255,211,77,0.16) 0%, transparent 45%)', pointerEvents: 'none'}} />
      )}
      <Shade top={scene.headline ? 0.8 : 0.2} bottom={0.62} vignette={0.35} />
      {scene.headline ? <KineticHeadline config={scene.headline} accent={palette.accent} accent2={palette.accent2} top={230} /> : null}
    </AbsoluteFill>
  );
};
