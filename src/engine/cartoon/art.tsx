import React from 'react';
import {
  Arrow,
  BatteryIcon,
  Bolt,
  BrickWall,
  Cable,
  Can,
  CarWash,
  Cloth,
  Chip,
  Clock,
  Cloud,
  Combine,
  Cord,
  CREAM,
  Dewar,
  Dice,
  Dish,
  Droplet,
  Earbud,
  EarbudCase,
  Envelope,
  Factory,
  Fan,
  FilingCabinet,
  Finger,
  Fingerprint,
  Fog,
  Fridge,
  G,
  Globe,
  Glove,
  GrassTuft,
  HandDryer,
  Hands,
  House,
  Hurricane,
  IceShelf,
  IceBucket,
  IconBadge,
  INK,
  Key,
  Mower,
  Moon,
  MorseKey,
  NewspaperPress,
  Padlock,
  Penguin,
  Phone,
  Reactor,
  Rocket,
  Router,
  Satellite,
  ServerRack,
  Shield,
  Ship,
  SlideRule,
  Socket,
  Sparkle,
  Speedometer,
  StormCloud,
  Sun,
  Supercomputer,
  Train,
  Trampoline,
  Tree,
  Truck,
  Typewriter,
  Watch,
  Wave,
  Wheat,
  WHITE,
  WifiArcs,
  WindTurbine,
  withAlpha,
} from './props';

type ArtProps = {t: number; accent: string; variant: string};

const PaperStack: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`rotate(${(i - 1.5) * 3 + Math.sin(t * 2 + i) * 1.5} 0 ${-i * 16})`}>
        <rect x={-90} y={-i * 16 - 14} width={180} height={26} rx={8} fill={WHITE} stroke={INK} strokeWidth={6} />
        <line x1={-60} y1={-i * 16 - 1} x2={40} y2={-i * 16 - 1} stroke={accent} strokeWidth={5} strokeLinecap="round" />
      </g>
    ))}
  </G>
);

const Warning: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M 0 -70 L 76 62 L -76 62 Z" fill={accent} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-8} y={-26} width={16} height={48} rx={8} fill={INK} />
    <circle cx={0} cy={42} r={10} fill={INK} />
    <circle cx={0} cy={0} r={96} fill={accent} opacity={0.12 + 0.08 * Math.sin(t * 4)} />
  </G>
);

const Shards: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const a = (i / 6) * Math.PI * 2 + t * 0.6;
      const r = 150 + Math.sin(t * 3 + i) * 20;
      return <path key={i} d="M 0 -18 L 22 10 L -14 16 Z" fill={i % 2 ? accent : WHITE} stroke={INK} strokeWidth={5} strokeLinejoin="round" transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r * 0.7}) rotate(${a * 60})`} />;
    })}
  </G>
);

const PeopleDots: React.FC<{t: number; accent: string}> = ({t, accent}) => (
  <G>
    {Array.from({length: 18}).map((_, i) => {
      const a = (i / 18) * Math.PI * 2 + t * 0.25;
      const r = 300 + (i % 3) * 34;
      return (
        <g key={i} transform={`translate(${540 + Math.cos(a) * r} ${1000 + Math.sin(a) * r * 0.82})`}>
          <circle cx={0} cy={-10} r={13} fill={i % 2 ? accent : WHITE} stroke={INK} strokeWidth={5} />
          <path d="M -18 20 Q 0 0 18 20 Z" fill={i % 2 ? accent : WHITE} stroke={INK} strokeWidth={5} />
        </g>
      );
    })}
  </G>
);

const GridScreen: React.FC<{t: number; accent: string; x: number; y: number; s: number}> = ({t, accent, x, y, s}) => (
  <G x={x} y={y} s={s}>
    {Array.from({length: 5}).map((_, r) =>
      Array.from({length: 4}).map((_, c) => {
        const on = Math.sin(t * 6 + r * 1.3 + c * 0.9) > 0.3;
        return <rect key={`${r}-${c}`} x={-66 + c * 34} y={-140 + r * 52} width={28} height={44} rx={7} fill={on ? WHITE : withAlpha(WHITE, 0.35)} stroke={INK} strokeWidth={4} />;
      }),
    )}
  </G>
);

/* ---------------------------- families ---------------------------- */

const Nuclear: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'reactor') {
    return (
      <G>
        <Reactor t={t} accent={accent} x={500} y={1000} s={1.0} />
        <EarbudCase t={t} accent={accent} x={850} y={1190} s={0.55} open />
        <Bolt t={t} accent="#FFD34D" x={170} y={1120} s={0.4} />
      </G>
    );
  }
  if (variant === 'earbuds') {
    return (
      <G>
        <EarbudCase t={t} accent={accent} x={540} y={1010} s={1.5} open level={0.9} />
        <Earbud t={t} accent={accent} x={230} y={880} s={1.1} rot={-18} />
        <Earbud t={t} accent={accent} x={850} y={880} s={1.1} rot={18} />
        <BatteryIcon t={t} accent={accent} x={540} y={1240} s={1.0} level={0.9} />
      </G>
    );
  }
  if (variant === 'math') {
    return (
      <G>
        <Reactor t={t} accent={accent} x={330} y={1010} s={0.72} />
        <Clock t={t} accent={accent} x={790} y={860} s={1.1} />
        <EarbudCase t={t} accent={accent} x={790} y={1130} s={0.95} open />
        <Sparkle t={t} accent={accent} x={620} y={800} s={1.0} />
        <Sparkle t={t} accent={accent} x={940} y={1010} s={0.8} delay={1} />
      </G>
    );
  }
  if (variant === 'guarantee') {
    return (
      <G>
        <EarbudCase t={t} accent={accent} x={540} y={1040} s={1.5} open level={1} />
        <Shield t={t} accent={accent} x={850} y={860} s={0.85} />
        <Sparkle t={t} accent="#FFD34D" x={220} y={880} s={1.1} />
        <Sparkle t={t} accent="#FFD34D" x={880} y={1140} s={0.9} delay={1.2} />
      </G>
    );
  }
  if (variant === 'steady') {
    return (
      <G>
        <Reactor t={t} accent={accent} x={330} y={1020} s={0.78} />
        <G x={770} y={1000}>
          <rect x={-190} y={-150} width={380} height={300} rx={34} fill={WHITE} stroke={INK} strokeWidth={7} />
          <line x1={-150} y1={-40} x2={150} y2={-40} stroke={accent} strokeWidth={14} strokeLinecap="round" />
          <Wave t={t} accent="#FF7A7A" x={0} y={70} s={1} freq={2.2} amp={34} w={300} />
          <circle cx={-150} cy={-40} r={12} fill={accent} stroke={INK} strokeWidth={5} />
          <circle cx={150} cy={-40} r={12} fill={accent} stroke={INK} strokeWidth={5} />
        </G>
      </G>
    );
  }
  if (variant === 'charger') {
    return (
      <G>
        <Socket t={t} accent={accent} x={190} y={900} s={0.9} />
        <Cord t={t} accent={accent} x={390} y={1010} s={0.55} tangled={false} />
        <G x={470} y={1020}>
          <rect x={-90} y={-80} width={180} height={160} rx={34} fill={WHITE} stroke={INK} strokeWidth={7} />
          <rect x={-50} y={-30} width={100} height={60} rx={16} fill={accent} stroke={INK} strokeWidth={5} />
          <Bolt t={t} accent="#FFD34D" x={0} y={0} s={0.22} glow={false} />
        </G>
        <Cord t={t} accent={accent} x={640} y={1080} s={0.5} tangled={false} />
        <EarbudCase t={t} accent={accent} x={830} y={1100} s={0.95} open />
      </G>
    );
  }
  return (
    <G>
      <EarbudCase t={t} accent={accent} x={540} y={1050} s={1.45} open level={1} />
      <Clock t={t} accent={accent} x={850} y={860} s={0.95} />
      <Sparkle t={t} accent="#FFD34D" x={220} y={900} s={1.0} />
      <Sparkle t={t} accent="#FFD34D" x={860} y={1180} s={0.8} delay={0.8} />
    </G>
  );
};

const Lightning: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'bolt') {
    return (
      <G>
        <StormCloud t={t} accent={accent} x={540} y={760} s={1.15} />
        <Bolt t={t} accent="#FFD34D" x={540} y={1020} s={1.05} />
        <Phone t={t} accent={accent} x={540} y={1190} s={0.62} rot={-8}>
          <BatteryIcon t={t} accent="#3DDC84" x={0} y={-10} s={0.85} level={0.9} />
        </Phone>
      </G>
    );
  }
  if (variant === 'fast') {
    return (
      <G>
        <Clock t={t} accent={accent} x={280} y={900} s={1.25} />
        <Bolt t={t} accent="#FFD34D" x={540} y={1010} s={0.8} />
        <Phone t={t} accent={accent} x={790} y={1080} s={0.8} rot={6}>
          <BatteryIcon t={t} accent="#3DDC84" x={0} y={-10} s={0.85} level={0.95} />
        </Phone>
        <Arrow t={t} accent={accent} x={540} y={1200} s={0.8} />
      </G>
    );
  }
  if (variant === 'energy') {
    return (
      <G>
        <Bolt t={t} accent="#FFD34D" x={300} y={1000} s={1.25} />
        <Phone t={t} accent={accent} x={770} y={1040} s={0.95} rot={4}>
          <BatteryIcon t={t} accent="#3DDC84" x={0} y={-10} s={0.85} level={0.8} />
        </Phone>
        <Arrow t={t} accent={accent} x={540} y={1200} s={0.9} />
      </G>
    );
  }
  if (variant === 'guarantee') {
    return (
      <G>
        <Phone t={t} accent={accent} x={540} y={1050} s={1.05} rot={-4}>
          <Bolt t={t} accent="#FFD34D" x={0} y={-10} s={0.55} />
        </Phone>
        <Shield t={t} accent={accent} x={840} y={860} s={0.85} />
        <Sparkle t={t} accent="#FFD34D" x={220} y={880} s={1.1} />
        <Sparkle t={t} accent="#FFD34D" x={860} y={1160} s={0.9} delay={1} />
      </G>
    );
  }
  if (variant === 'realBolt') {
    return (
      <G>
        <StormCloud t={t} accent={accent} x={540} y={760} s={1.15} />
        <Bolt t={t} accent="#FFD34D" x={540} y={1030} s={1.0} />
        <Speedometer t={t} accent={accent} x={800} y={1190} s={0.85} value={0.9} />
      </G>
    );
  }
  if (variant === 'fry') {
    return (
      <G>
        <Bolt t={t} accent="#FFD34D" x={300} y={900} s={0.85} />
        <Phone t={t} accent={accent} x={560} y={1080} s={1.05} rot={8} dead>
          <path d="M -50 -60 L 10 -20 L -30 20 L 30 70" fill="none" stroke="#FF5A5A" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 50 -70 L -10 -30 L 30 10 L -20 60" fill="none" stroke="#FF5A5A" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </Phone>
        {[0, 1, 2].map((i) => {
          const age = (t * 0.7 + i / 3) % 1;
          return <circle key={i} cx={640 + age * 60 + Math.sin(age * 6 + i) * 16} cy={860 - age * 130} r={18 + age * 28} fill="#C9D2E6" stroke={INK} strokeWidth={5} opacity={(1 - age) * 0.85} />;
        })}
        <Sparkle t={t} accent="#FF5A5A" x={800} y={880} s={1.0} />
      </G>
    );
  }
  if (variant === 'fastCharge') {
    return (
      <G>
        <G x={300} y={1000}>
          <rect x={-90} y={-80} width={180} height={160} rx={34} fill={WHITE} stroke={INK} strokeWidth={7} />
          <rect x={-50} y={-30} width={100} height={60} rx={16} fill={accent} stroke={INK} strokeWidth={5} />
          <Bolt t={t} accent="#FFD34D" x={0} y={0} s={0.22} glow={false} />
        </G>
        <Cord t={t} accent={accent} x={500} y={1080} s={0.55} tangled={false} />
        <Phone t={t} accent={accent} x={790} y={1060} s={0.9} rot={4}>
          <BatteryIcon t={t} accent="#3DDC84" x={0} y={-10} s={0.85} level={0.85} />
        </Phone>
        <Shield t={t} accent={accent} x={850} y={840} s={0.7} />
      </G>
    );
  }
  return (
    <G>
      <Phone t={t} accent={accent} x={540} y={1050} s={0.95} rot={-3}>
        <BatteryIcon t={t} accent="#3DDC84" x={0} y={-10} s={0.85} level={0.9} />
      </Phone>
      <Shield t={t} accent={accent} x={830} y={880} s={0.85} />
      <IconBadge kind="check" t={t} accent={accent} x={240} y={900} s={0.8} />
      <Sparkle t={t} accent="#FFD34D" x={860} y={1180} s={0.8} />
    </G>
  );
};

const CombineArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'combine') {
    return (
      <G>
        <Combine t={t} accent={accent} x={540} y={1000} s={1.0} />
        <GrassTuft t={t} accent={accent} x={180} y={1200} s={1.0} />
        <House t={t} accent={accent} x={860} y={900} s={0.6} />
      </G>
    );
  }
  if (variant === 'pass') {
    return (
      <G>
        <Combine t={t} accent={accent} x={500} y={980} s={0.95} />
        <Trampoline t={t} accent={accent} x={830} y={1130} s={0.8} />
        <House t={t} accent={accent} x={860} y={820} s={0.5} />
        <GrassTuft t={t} accent={accent} x={200} y={1210} s={0.9} />
      </G>
    );
  }
  if (variant === 'mower') {
    return (
      <G>
        <Mower t={t} accent={accent} x={300} y={1080} s={1.05} />
        <Combine t={t} accent={accent} x={740} y={1000} s={0.55} />
        <Arrow t={t} accent={accent} x={540} y={1200} s={0.8} />
      </G>
    );
  }
  if (variant === 'guarantee') {
    return (
      <G>
        <Combine t={t} accent={accent} x={540} y={1020} s={1.0} />
        <Wheat t={t} accent={accent} x={860} y={1060} s={0.85} />
        <Sparkle t={t} accent="#FFD34D" x={220} y={880} s={1.1} />
        <Sparkle t={t} accent="#FFD34D" x={860} y={860} s={0.9} delay={1} />
      </G>
    );
  }
  if (variant === 'realMachine') {
    return (
      <G>
        <Combine t={t} accent={accent} x={540} y={1000} s={1.05} />
        <Wheat t={t} accent={accent} x={180} y={1100} s={1.0} />
        <Wheat t={t} accent={accent} x={880} y={1100} s={1.0} />
      </G>
    );
  }
  if (variant === 'grain') {
    return (
      <G>
        <Wheat t={t} accent={accent} x={320} y={1020} s={1.35} />
        <GrassTuft t={t} accent={accent} x={760} y={1140} s={1.5} />
        <IconBadge kind="check" t={t} accent={accent} x={320} y={820} s={0.7} />
        <Arrow t={t} accent={accent} x={540} y={1200} s={0.8} />
      </G>
    );
  }
  if (variant === 'mow') {
    return (
      <G>
        <GrassTuft t={t} accent={accent} x={540} y={1140} s={2.0} n={9} />
        <Mower t={t} accent={accent} x={280} y={1000} s={0.8} />
        <Clock t={t} accent={accent} x={830} y={880} s={0.9} />
      </G>
    );
  }
  return (
    <G>
      <Mower t={t} accent={accent} x={540} y={1080} s={1.25} />
      <House t={t} accent={accent} x={840} y={900} s={0.6} />
      <Combine t={t} accent={accent} x={190} y={900} s={0.38} />
      <Sparkle t={t} accent="#FFD34D" x={860} y={1180} s={0.8} />
    </G>
  );
};

const Soda: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'can') {
    return (
      <G>
        <Can t={t} accent={accent} x={380} y={1020} s={1.3} />
        <Dewar t={t} accent={accent} x={770} y={1000} s={1.0} />
        <Fog t={t} accent={accent} x={540} y={1250} s={1.0} />
      </G>
    );
  }
  if (variant === 'cold') {
    return (
      <G>
        <Can t={t} accent={accent} x={540} y={1020} s={1.4} frost />
        <Clock t={t} accent={accent} x={830} y={860} s={0.95} />
        <Fog t={t} accent={accent} x={540} y={1250} s={1.0} />
      </G>
    );
  }
  if (variant === 'shatter') {
    return (
      <G>
        <Can t={t} accent={accent} x={540} y={1020} s={1.3} frost />
        <path d="M 500 900 L 540 980 L 510 1040 L 560 1120" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <Shards t={t} accent={accent} x={540} y={1040} s={1.0} />
      </G>
    );
  }
  if (variant === 'guarantee') {
    return (
      <G>
        <Can t={t} accent={accent} x={540} y={1020} s={1.4} frost />
        <Shield t={t} accent={accent} x={840} y={880} s={0.85} />
        <Sparkle t={t} accent="#FFD34D" x={220} y={880} s={1.1} />
        <Sparkle t={t} accent="#FFD34D" x={860} y={1180} s={0.9} delay={1} />
      </G>
    );
  }
  if (variant === 'boil') {
    return (
      <G>
        <Dewar t={t} accent={accent} x={540} y={1020} s={1.3} />
        <Fog t={t} accent={accent} x={540} y={1250} s={1.0} />
        {[0, 1, 2, 3].map((i) => {
          const age = (t * 0.9 + i / 4) % 1;
          return <circle key={i} cx={470 + i * 46} cy={-120 - age * 80} r={10 + age * 14} fill={WHITE} stroke={INK} strokeWidth={4} opacity={1 - age} />;
        })}
      </G>
    );
  }
  if (variant === 'expand') {
    return (
      <G>
        <Dewar t={t} accent={accent} x={280} y={1020} s={1.0} />
        <Cloud t={t} accent={accent} x={760} y={980} s={1.7} />
        <Arrow t={t} accent={accent} x={520} y={1200} s={0.9} />
        <Warning t={t} accent="#FF7A7A" x={820} y={820} s={0.55} />
      </G>
    );
  }
  if (variant === 'danger') {
    return (
      <G>
        <Hands t={t} accent={accent} x={540} y={1040} s={1.1} wet={false} />
        <Dewar t={t} accent={accent} x={840} y={980} s={0.8} />
        <Warning t={t} accent="#FF7A7A" x={240} y={880} s={0.8} />
      </G>
    );
  }
  return (
    <G>
      <IceBucket t={t} accent={accent} x={330} y={1080} s={1.1} />
      <Fridge t={t} accent={accent} x={770} y={1020} s={1.0} />
      <Sparkle t={t} accent="#FFD34D" x={540} y={860} s={1.0} />
    </G>
  );
};

const HurricaneArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'storm') {
    return (
      <G>
        <Hurricane t={t} accent={accent} x={540} y={980} s={1.0} />
        <Tree t={t} accent={accent} x={190} y={1160} s={0.8} />
        <House t={t} accent={accent} x={860} y={1080} s={0.6} />
      </G>
    );
  }
  if (variant === 'cat5') {
    return (
      <G>
        <Hurricane t={t} accent={accent} x={540} y={900} s={1.1} />
        <Hands t={t} accent={accent} x={540} y={1190} s={0.8} wet={false} />
        <House t={t} accent={accent} x={870} y={1120} s={0.5} rot={12} />
      </G>
    );
  }
  if (variant === 'dryer') {
    return (
      <G>
        <HandDryer t={t} accent={accent} x={540} y={900} s={1.1} />
        <Hands t={t} accent={accent} x={540} y={1170} s={0.9} />
      </G>
    );
  }
  if (variant === 'guarantee') {
    return (
      <G>
        <Hands t={t} accent={accent} x={540} y={1060} s={1.2} wet={false} />
        <IconBadge kind="check" t={t} accent={accent} x={840} y={880} s={0.85} />
        <Sparkle t={t} accent="#FFD34D" x={220} y={880} s={1.1} />
        <Sparkle t={t} accent="#FFD34D" x={860} y={1180} s={0.9} delay={1} />
      </G>
    );
  }
  if (variant === 'realStorm') {
    return (
      <G>
        <Hurricane t={t} accent={accent} x={540} y={980} s={1.0} />
        <Speedometer t={t} accent={accent} x={820} y={1190} s={0.85} value={0.75} />
      </G>
    );
  }
  if (variant === 'energy') {
    return (
      <G>
        <Hurricane t={t} accent={accent} x={310} y={980} s={0.8} />
        <Factory t={t} accent={accent} x={780} y={1020} s={0.9} />
        <Arrow t={t} accent={accent} x={540} y={1210} s={0.9} />
      </G>
    );
  }
  if (variant === 'works') {
    return (
      <G>
        <HandDryer t={t} accent={accent} x={540} y={900} s={1.0} />
        <Hands t={t} accent={accent} x={540} y={1170} s={0.9} />
        <Wave t={t} accent={accent} x={540} y={1080} s={0.8} freq={2} amp={22} w={420} />
      </G>
    );
  }
  return (
    <G>
      <HandDryer t={t} accent={accent} x={300} y={960} s={0.9} />
      <Clock t={t} accent={accent} x={770} y={900} s={0.95} />
      <Hands t={t} accent={accent} x={770} y={1130} s={0.7} wet={false} />
    </G>
  );
};

const Internet: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'globe') {
    return (
      <G>
        <Globe t={t} accent={accent} x={540} y={1000} s={1.1} />
        <Phone t={t} accent={accent} x={830} y={1170} s={0.55} rot={8}>
          <IconBadge kind="wifi" t={t} accent={accent} x={0} y={-10} s={0.7} />
        </Phone>
        <IconBadge kind="map" t={t} accent={accent} x={210} y={880} s={0.75} />
      </G>
    );
  }
  if (variant === 'billions') {
    return (
      <G>
        <Globe t={t} accent={accent} x={540} y={1000} s={1.1} />
        <PeopleDots t={t} accent={accent} />
      </G>
    );
  }
  if (variant === 'services') {
    return (
      <G>
        <IconBadge kind="map" t={t} accent={accent} x={360} y={880} s={1.05} crossed />
        <IconBadge kind="card" t={t} accent={accent} x={720} y={880} s={1.05} crossed />
        <IconBadge kind="play" t={t} accent={accent} x={360} y={1130} s={1.05} crossed />
        <IconBadge kind="car" t={t} accent={accent} x={720} y={1130} s={1.05} crossed />
      </G>
    );
  }
  if (variant === 'slowdown') {
    return (
      <G>
        <IconBadge kind="shop" t={t} accent={accent} x={360} y={880} s={1.05} crossed />
        <IconBadge kind="bank" t={t} accent={accent} x={720} y={880} s={1.05} crossed />
        <IconBadge kind="hospital" t={t} accent={accent} x={360} y={1130} s={1.05} crossed />
        <IconBadge kind="plane" t={t} accent={accent} x={720} y={1130} s={1.05} crossed />
      </G>
    );
  }
  if (variant === 'network') {
    return (
      <G>
        <ServerRack t={t} accent={accent} x={280} y={1000} s={0.9} seed={1} />
        <ServerRack t={t} accent={accent} x={540} y={1000} s={0.9} seed={2} />
        <ServerRack t={t} accent={accent} x={800} y={1000} s={0.9} seed={3} />
        <Cable t={t} accent={accent} x={540} y={1230} s={0.9} />
        <Globe t={t} accent={accent} x={870} y={820} s={0.38} nodes={false} />
      </G>
    );
  }
  if (variant === 'cable') {
    return (
      <G>
        <Cable t={t} accent={accent} x={540} y={1040} s={1.1} cut />
        <Globe t={t} accent={accent} x={280} y={860} s={0.5} />
        <IconBadge kind="wifi" t={t} accent={accent} x={810} y={900} s={0.75} crossed />
      </G>
    );
  }
  return (
    <G>
      <IconBadge kind="phone" t={t} accent={accent} x={340} y={1000} s={1.25} />
      <IconBadge kind="emergency" t={t} accent={accent} x={740} y={1000} s={1.25} />
      <Arrow t={t} accent={accent} x={540} y={1200} s={0.85} />
      <Sparkle t={t} accent="#FFD34D" x={540} y={820} s={1.0} />
    </G>
  );
};

const Battery: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'phone') {
    return (
      <G>
        <Phone t={t} accent={accent} x={540} y={1020} s={1.15} dead>
          <BatteryIcon t={t} accent="#FF6B6B" x={0} y={-10} s={0.9} level={0.03} />
          <path d="M -30 70 L 30 70" stroke={WHITE} strokeWidth={8} strokeLinecap="round" />
        </Phone>
        <Sparkle t={t} accent={accent} x={840} y={860} s={0.9} />
      </G>
    );
  }
  if (variant === 'plugged') {
    return (
      <G>
        <Socket t={t} accent={accent} x={200} y={880} s={0.9} />
        <Cord t={t} accent={accent} x={520} y={1060} s={1.0} tangled />
        <Phone t={t} accent={accent} x={830} y={1080} s={0.8} rot={6}>
          <BatteryIcon t={t} accent="#3DDC84" x={0} y={-10} s={0.85} level={0.6} />
        </Phone>
        <Sparkle t={t} accent="#FF7A7A" x={420} y={880} s={0.9} />
      </G>
    );
  }
  if (variant === 'portable') {
    return (
      <G>
        <Phone t={t} accent={accent} x={300} y={1000} s={0.85} rot={-6} dead>
          <BatteryIcon t={t} accent="#FF6B6B" x={0} y={-10} s={0.85} level={0.03} />
        </Phone>
        <IconBadge kind="car" t={t} accent={accent} x={760} y={880} s={0.9} crossed />
        <Clock t={t} accent={accent} x={760} y={1130} s={0.9} />
        <Cord t={t} accent={accent} x={540} y={1210} s={0.8} tangled={false} />
      </G>
    );
  }
  if (variant === 'everyRoom') {
    return (
      <G>
        <House t={t} accent={accent} x={540} y={980} s={1.2} />
        <Cord t={t} accent={accent} x={540} y={1190} s={1.0} tangled />
        <IconBadge kind="plane" t={t} accent={accent} x={860} y={850} s={0.65} crossed />
        <IconBadge kind="car" t={t} accent={accent} x={220} y={850} s={0.65} crossed />
      </G>
    );
  }
  if (variant === 'battery') {
    return (
      <G>
        <BatteryIcon t={t} accent={accent} x={540} y={960} s={2.0} level={0.8} />
        <Wave t={t} accent={accent} x={540} y={1180} s={0.9} freq={2} amp={22} w={440} />
        <Sparkle t={t} accent="#FFD34D" x={850} y={850} s={1.0} />
      </G>
    );
  }
  if (variant === 'numbers') {
    return (
      <G>
        <BatteryIcon t={t} accent={accent} x={540} y={1000} s={2.2} level={0.9} />
        <Phone t={t} accent={accent} x={840} y={1140} s={0.5} rot={8}>
          <BatteryIcon t={t} accent="#3DDC84" x={0} y={-10} s={0.85} level={0.9} />
        </Phone>
        <Sparkle t={t} accent="#FFD34D" x={220} y={880} s={1.0} />
      </G>
    );
  }
  return (
    <G>
      <Phone t={t} accent={accent} x={540} y={1040} s={1.0} rot={-3}>
        <BatteryIcon t={t} accent="#3DDC84" x={0} y={-10} s={0.85} level={0.9} />
      </Phone>
      <BatteryIcon t={t} accent={accent} x={260} y={880} s={0.8} level={0.9} />
      <Chip t={t} accent={accent} x={820} y={900} s={0.7} />
      <Arrow t={t} accent={accent} x={540} y={1210} s={0.8} />
    </G>
  );
};

const Computer: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'noComputers') {
    return (
      <G>
        <Phone t={t} accent={accent} x={300} y={1000} s={0.85} rot={-6} dead>
          <IconBadge kind="wifi" t={t} accent={accent} x={0} y={-10} s={0.7} crossed />
        </Phone>
        <IconBadge kind="game" t={t} accent={accent} x={760} y={880} s={0.9} crossed />
        <IconBadge kind="play" t={t} accent={accent} x={760} y={1130} s={0.9} crossed />
      </G>
    );
  }
  if (variant === 'paper') {
    return (
      <G>
        <Typewriter t={t} accent={accent} x={340} y={1020} s={1.0} />
        <FilingCabinet t={t} accent={accent} x={780} y={1020} s={1.0} />
        <PaperStack t={t} accent={accent} x={540} y={1240} s={0.9} />
      </G>
    );
  }
  if (variant === 'noForecasts') {
    return (
      <G>
        <IconBadge kind="weather" t={t} accent={accent} x={360} y={880} s={1.05} crossed />
        <IconBadge kind="gps" t={t} accent={accent} x={720} y={880} s={1.05} crossed />
        <IconBadge kind="card" t={t} accent={accent} x={360} y={1130} s={1.05} crossed />
        <IconBadge kind="mri" t={t} accent={accent} x={720} y={1130} s={1.05} crossed />
      </G>
    );
  }
  if (variant === 'moon') {
    return (
      <G>
        <Moon t={t} accent={accent} x={340} y={960} s={1.0} />
        <Rocket t={t} accent={accent} x={760} y={1000} s={0.9} />
        <Chip t={t} accent={accent} x={540} y={1210} s={0.6} />
      </G>
    );
  }
  if (variant === 'human') {
    return (
      <G>
        <SlideRule t={t} accent={accent} x={540} y={1080} s={1.0} />
        <PaperStack t={t} accent={accent} x={300} y={980} s={0.9} />
        <Clock t={t} accent={accent} x={830} y={900} s={0.9} />
        <Sparkle t={t} accent="#FFD34D" x={830} y={1160} s={0.9} />
      </G>
    );
  }
  if (variant === 'stillRuns') {
    return (
      <G>
        <Train t={t} accent={accent} x={320} y={1040} s={0.9} />
        <Factory t={t} accent={accent} x={770} y={1020} s={0.9} />
        <Wheat t={t} accent={accent} x={540} y={1180} s={0.7} />
      </G>
    );
  }
  return (
    <G>
      <Globe t={t} accent={accent} x={300} y={980} s={0.7} />
      <Chip t={t} accent={accent} x={760} y={980} s={0.95} />
      <IconBadge kind="check" t={t} accent={accent} x={540} y={1200} s={0.8} />
      <Sparkle t={t} accent="#FFD34D" x={860} y={820} s={1.0} />
    </G>
  );
};

const Wifi: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'radio') {
    return (
      <G>
        <Router t={t} accent={accent} x={340} y={1040} s={1.0} />
        <WifiArcs t={t} accent={accent} x={470} y={1000} s={1.0} />
        <Phone t={t} accent={accent} x={820} y={1060} s={0.8} rot={6}>
          <IconBadge kind="wifi" t={t} accent={accent} x={0} y={-10} s={0.7} />
        </Phone>
      </G>
    );
  }
  if (variant === 'routerPhone') {
    return (
      <G>
        <Router t={t} accent={accent} x={300} y={1040} s={1.0} />
        <WifiArcs t={t} accent={accent} x={440} y={1000} s={1.0} />
        <Phone t={t} accent={accent} x={810} y={1060} s={0.8} rot={6}>
          <IconBadge kind="wifi" t={t} accent={accent} x={0} y={-10} s={0.7} />
        </Phone>
        <Arrow t={t} accent={accent} x={540} y={1220} s={0.8} />
      </G>
    );
  }
  if (variant === 'waveBits') {
    return (
      <G>
        <Wave t={t} accent={accent} x={540} y={900} s={1.0} freq={4} amp={70} w={620} />
        <Wave t={t} accent={INK} x={540} y={1120} s={1.0} freq={4} amp={70} phase={3.14} w={620} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={240 + i * 120} cy={1010} r={16} fill={i % 2 ? accent : WHITE} stroke={INK} strokeWidth={6} />
        ))}
      </G>
    );
  }
  if (variant === 'twoBands') {
    return (
      <G>
        <Wave t={t} accent={accent} x={540} y={880} s={1.0} freq={2} amp={52} w={560} />
        <Wave t={t} accent={INK} x={540} y={1120} s={1.0} freq={6} amp={52} w={560} />
        <Router t={t} accent={accent} x={180} y={1000} s={0.65} />
        <Phone t={t} accent={accent} x={880} y={1000} s={0.55} />
      </G>
    );
  }
  if (variant === 'wavelength') {
    return (
      <G>
        <Wave t={t} accent={accent} x={500} y={900} s={1.0} freq={2.5} amp={60} w={520} />
        <BrickWall t={t} accent={accent} x={790} y={1080} s={0.9} />
        <Router t={t} accent={accent} x={220} y={1060} s={0.75} />
        <WifiArcs t={t} accent={accent} x={330} y={1020} s={0.7} />
      </G>
    );
  }
  if (variant === 'walls') {
    return (
      <G>
        <Router t={t} accent={accent} x={220} y={1040} s={0.9} />
        <WifiArcs t={t} accent={accent} x={340} y={1000} s={0.85} />
        <BrickWall t={t} accent={accent} x={560} y={1020} s={1.0} />
        <Phone t={t} accent={accent} x={860} y={1060} s={0.7} rot={6} />
      </G>
    );
  }
  return (
    <G>
      <Speedometer t={t} accent={accent} x={540} y={1000} s={1.3} value={0.85} />
      <Router t={t} accent={accent} x={230} y={1190} s={0.7} />
      <Phone t={t} accent={accent} x={850} y={1190} s={0.6} rot={6} />
    </G>
  );
};

const Touch: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'finger') {
    return (
      <G>
        <Phone t={t} accent={accent} x={540} y={1060} s={1.1}>
          <GridScreen t={t} accent={accent} x={0} y={0} s={1} />
        </Phone>
        <Finger t={t} accent={accent} x={540} y={900} s={1.0} press={0.5 + 0.5 * Math.sin(t * 3)} />
        {[0, 1, 2].map((i) => {
          const age = (t * 0.9 + i / 3) % 1;
          return <circle key={i} cx={540} cy={1040} r={40 + age * 150} fill="none" stroke={accent} strokeWidth={8} opacity={(1 - age) * 0.8} />;
        })}
      </G>
    );
  }
  if (variant === 'grid') {
    return (
      <G>
        <Phone t={t} accent={accent} x={540} y={1040} s={1.25}>
          <GridScreen t={t} accent={accent} x={0} y={0} s={1.05} />
        </Phone>
        <Sparkle t={t} accent="#FFD34D" x={840} y={860} s={1.0} />
        <Sparkle t={t} accent="#FFD34D" x={230} y={1180} s={0.9} delay={0.8} />
      </G>
    );
  }
  if (variant === 'charge') {
    return (
      <G>
        <Phone t={t} accent={accent} x={540} y={1080} s={1.0}>
          <GridScreen t={t} accent={accent} x={0} y={0} s={0.9} />
        </Phone>
        <Finger t={t} accent={accent} x={540} y={900} s={1.0} press={0.5 + 0.5 * Math.sin(t * 3)} />
        <Bolt t={t} accent="#FFD34D" x={260} y={880} s={0.45} />
        {[0, 1, 2].map((i) => {
          const age = (t * 0.8 + i / 3) % 1;
          return <circle key={i} cx={540} cy={1040} r={40 + age * 150} fill="none" stroke={accent} strokeWidth={8} opacity={(1 - age) * 0.8} />;
        })}
      </G>
    );
  }
  if (variant === 'chip') {
    return (
      <G>
        <Chip t={t} accent={accent} x={540} y={1000} s={1.2} />
        <Phone t={t} accent={accent} x={830} y={1140} s={0.5} rot={8} />
        <Arrow t={t} accent={accent} x={540} y={1220} s={0.8} />
      </G>
    );
  }
  if (variant === 'gloves') {
    return (
      <G>
        <Glove t={t} accent={accent} x={540} y={960} s={1.1} />
        <Phone t={t} accent={accent} x={540} y={1140} s={0.9}>
          <GridScreen t={t} accent={accent} x={0} y={0} s={0.8} />
        </Phone>
        {[0, 1, 2, 3].map((i) => {
          const age = (t * 1.2 + i / 4) % 1;
          return <path key={i} d={`M ${240 + i * 180} ${820 + age * 60} q -14 22 0 36 q 14 -14 0 -36`} fill={accent} stroke={INK} strokeWidth={5} opacity={1 - age} />;
        })}
      </G>
    );
  }
  if (variant === 'sampling') {
    return (
      <G>
        <Phone t={t} accent={accent} x={540} y={1040} s={1.1}>
          <GridScreen t={t} accent={accent} x={0} y={0} s={1} />
        </Phone>
        <Clock t={t} accent={accent} x={830} y={860} s={0.95} />
        <Sparkle t={t} accent="#FFD34D" x={230} y={880} s={1.0} />
      </G>
    );
  }
  return (
    <G>
      <Phone t={t} accent={accent} x={540} y={1060} s={1.1}>
        <GridScreen t={t} accent={accent} x={0} y={0} s={1} />
      </Phone>
      <Finger t={t} accent={accent} x={540} y={900} s={0.95} press={0.5 + 0.5 * Math.sin(t * 3)} />
      <Sparkle t={t} accent="#FFD34D" x={840} y={880} s={1.0} />
      <Sparkle t={t} accent="#FFD34D" x={230} y={1180} s={0.9} delay={0.8} />
    </G>
  );
};

/* ------------------------------------------------------------------ */
/* 2026-12-20 art families (data-driven layouts)                       */
/* ------------------------------------------------------------------ */
const Printer3D: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-150} y={-170} width={300} height={30} rx={12} fill={WHITE} stroke={INK} strokeWidth={7} />
    <rect x={-150} y={-170} width={30} height={330} rx={12} fill={WHITE} stroke={INK} strokeWidth={7} />
    <rect x={120} y={-170} width={30} height={330} rx={12} fill={WHITE} stroke={INK} strokeWidth={7} />
    <rect x={-120} y={140} width={270} height={30} rx={12} fill={WHITE} stroke={INK} strokeWidth={7} />
    <rect x={-40 + Math.sin(t * 2.2) * 70} y={-140} width={80} height={56} rx={12} fill={accent} stroke={INK} strokeWidth={7} />
    <path d={`M ${Math.sin(t * 2.2) * 70} -84 L ${Math.sin(t * 2.2) * 70} -30`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={-78} y={110 - i * 22} width={156} height={18} rx={6} fill={i === 4 ? accent : WHITE} stroke={INK} strokeWidth={5} opacity={0.55 + 0.45 * Math.abs(Math.sin(t * 1.6 + i * 0.5))} />
    ))}
  </G>
);
const PageSheet: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.5) * 4}>
    <rect x={-95} y={-125} width={190} height={250} rx={14} fill={WHITE} stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <line key={i} x1={-60} y1={-80 + i * 30} x2={i === 5 ? 10 : 60} y2={-80 + i * 30} stroke={i === 1 ? accent : INK} strokeWidth={8} strokeLinecap="round" opacity={0.75} />
    ))}
  </G>
);
const Volcano: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -190 150 L -60 -110 L 60 -110 L 190 150 Z" fill="#6B5B7A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -60 -110 L 60 -110 L 34 -60 L -34 -60 Z" fill="#FF7A3D" stroke={INK} strokeWidth={6} />
    <path d={`M -34 -60 Q -10 ${-20 + Math.sin(t * 3) * 10} -50 40 Q -20 90 -70 150`} fill="none" stroke={accent} strokeWidth={16} strokeLinecap="round" />
    <path d={`M 34 -60 Q 20 ${-10 + Math.cos(t * 3) * 10} 54 60 Q 30 110 80 150`} fill="none" stroke="#FF7A3D" strokeWidth={14} strokeLinecap="round" />
    {[0, 1, 2].map((i) => {
      const p = (t * 0.5 + i / 3) % 1;
      return <circle key={i} cx={-20 + i * 24 + Math.sin(t * 2 + i) * 18} cy={-130 - p * 110} r={18 + p * 16} fill={WHITE} stroke={INK} strokeWidth={5} opacity={1 - p} />;
    })}
  </G>
);
const Toast: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 2) * 6}>
    <path d="M -80 -40 Q -96 -110 -30 -110 Q 0 -140 30 -110 Q 96 -110 80 -40 L 80 80 Q 80 110 50 110 L -50 110 Q -80 110 -80 80 Z" fill="#E8A85C" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -50 -50 Q -60 -86 -24 -86 Q 0 -104 24 -86 Q 60 -86 50 -50 L 50 60 Q 50 80 30 80 L -30 80 Q -50 80 -50 60 Z" fill="#FFE2A8" stroke={INK} strokeWidth={5} />
    <circle cx={-22} cy={0} r={7} fill={INK} /><circle cx={22} cy={0} r={7} fill={INK} />
    <path d="M -16 26 Q 0 42 16 26" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </G>
);
const Bike: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <circle cx={-110} cy={60} r={72} fill="none" stroke={INK} strokeWidth={14} />
    <circle cx={110} cy={60} r={72} fill="none" stroke={INK} strokeWidth={14} />
    <circle cx={-110} cy={60} r={58} fill="none" stroke={accent} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-t * 80} />
    <circle cx={110} cy={60} r={58} fill="none" stroke={accent} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-t * 80} />
    <path d="M -110 60 L -30 -40 L 70 -40 L 110 60 M -30 -40 L 10 60 L 70 -40 M 10 60 L -110 60" fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M 70 -40 L 84 -86 L 118 -86" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <rect x={-52} y={-58} width={44} height={16} rx={8} fill={accent} stroke={INK} strokeWidth={6} />
  </G>
);
const Airbag: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const k = 0.86 + 0.14 * Math.abs(Math.sin(t * 2.4));
  return (
    <G x={x} y={y} s={s}>
      <circle cx={0} cy={40} r={150} fill="none" stroke={INK} strokeWidth={18} />
      <circle cx={0} cy={40} r={150} fill="none" stroke={accent} strokeWidth={8} />
      <path d="M -150 40 L 150 40 M 0 -110 L 0 190" stroke={INK} strokeWidth={12} />
      <ellipse cx={0} cy={40} rx={120 * k} ry={110 * k} fill={WHITE} stroke={INK} strokeWidth={8} />
      <ellipse cx={-34} cy={10} rx={26} ry={20} fill={accent} opacity={0.35} />
      <path d="M -60 40 Q 0 80 60 40" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </G>
  );
};
const HoloScreen: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.4) * 5}>
    <rect x={-130} y={-90} width={260} height={180} rx={22} fill={withAlpha(accent, 0.22)} stroke={accent} strokeWidth={8} />
    <rect x={-96} y={-56} width={192} height={112} rx={14} fill={WHITE} opacity={0.55} stroke={INK} strokeWidth={5} />
    <line x1={-64} y1={-24} x2={40} y2={-24} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <line x1={-64} y1={8} x2={70} y2={8} stroke={accent} strokeWidth={8} strokeLinecap="round" />
    <line x1={-64} y1={40} x2={10} y2={40} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={-90 + i * 60} cy={130 + Math.sin(t * 3 + i) * 8} r={7} fill={accent} opacity={0.7} />
    ))}
  </G>
);

type DecProp = 'sun' | 'phone' | 'fridge' | 'can' | 'server' | 'fan' | 'house' | 'train' | 'envelope' | 'globe' | 'clock' | 'rocket' | 'reactor' | 'bolt' | 'battery' | 'shield' | 'warning' | 'arrow' | 'cable' | 'sparkle' | 'speedo' | 'cloud' | 'chip' | 'wave' | 'satellite' | 'router' | 'wifi' | 'dish' | 'factory' | 'socket' | 'cord' | 'watch' | 'droplet' | 'printer' | 'page' | 'volcano' | 'toast' | 'bike' | 'airbag' | 'holo' | 'super' | 'brick' | 'hands' | 'finger' | 'check' | 'cross';
const DEC20: Record<string, Record<string, [DecProp, number, number, number][]>> = {
  sun: {
    sun: [['sun', 540, 880, 1.5], ['phone', 540, 1160, 0.75]],
    beam: [['sun', 300, 800, 1.0], ['arrow', 540, 900, 0.8], ['phone', 800, 1080, 0.7]],
    math: [['sun', 360, 900, 1.1], ['bolt', 720, 860, 0.8], ['battery', 720, 1120, 0.8]],
    panel: [['sun', 540, 760, 0.9], ['factory', 360, 1120, 0.7], ['bolt', 780, 1060, 0.6]],
    battery: [['battery', 520, 1000, 1.1], ['sun', 800, 820, 0.6], ['clock', 280, 900, 0.6]],
    heat: [['phone', 520, 1020, 0.95], ['sun', 800, 840, 0.7], ['warning', 300, 900, 0.55]],
    globe: [['globe', 540, 1020, 0.95], ['sun', 800, 800, 0.7], ['arrow', 540, 780, 0.55]],
    deadpan: [['phone', 520, 1000, 0.95], ['sun', 800, 1140, 0.5], ['clock', 280, 900, 0.55]],
  },
  fridge: {
    fridge: [['fridge', 420, 1000, 0.95], ['can', 780, 1080, 0.75]],
    datacenter: [['server', 320, 1020, 0.72], ['server', 540, 1020, 0.72], ['server', 760, 1020, 0.72], ['can', 540, 780, 0.6]],
    heat: [['server', 380, 1020, 0.85], ['fan', 760, 900, 0.65], ['can', 760, 1140, 0.6]],
    reuse: [['server', 360, 1020, 0.8], ['house', 760, 1040, 0.7], ['arrow', 560, 900, 0.55]],
    city: [['house', 320, 1040, 0.6], ['house', 540, 1040, 0.6], ['house', 760, 1040, 0.6], ['server', 540, 780, 0.5]],
    math: [['server', 380, 1020, 0.85], ['bolt', 760, 880, 0.62], ['clock', 760, 1120, 0.55]],
    globe: [['globe', 540, 1020, 0.95], ['server', 800, 880, 0.48], ['can', 280, 900, 0.55]],
    deadpan: [['fridge', 520, 1000, 0.95], ['server', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
  train: {
    train: [['train', 540, 1060, 0.95], ['envelope', 540, 780, 0.6]],
    bits: [['envelope', 420, 1000, 0.9], ['chip', 760, 900, 0.62], ['phone', 760, 1140, 0.55]],
    load: [['train', 540, 1080, 0.9], ['server', 800, 860, 0.48], ['globe', 280, 900, 0.5]],
    speed: [['train', 420, 1060, 0.8], ['speedo', 780, 980, 0.72]],
    fuel: [['train', 520, 1060, 0.9], ['droplet', 800, 860, 0.55], ['clock', 280, 900, 0.55]],
    fiber: [['globe', 520, 1020, 0.9], ['cable', 520, 800, 0.65], ['envelope', 800, 920, 0.5]],
    math: [['train', 380, 1060, 0.72], ['envelope', 760, 900, 0.65], ['clock', 760, 1140, 0.55]],
    deadpan: [['train', 520, 1060, 0.9], ['phone', 800, 860, 0.5], ['clock', 280, 900, 0.55]],
  },
  printer: {
    printer: [['printer', 540, 1000, 0.95], ['page', 800, 860, 0.5]],
    layers: [['printer', 520, 1000, 0.9], ['page', 800, 1100, 0.55]],
    thin: [['page', 420, 1000, 0.85], ['printer', 760, 980, 0.62]],
    speed: [['printer', 420, 1000, 0.82], ['speedo', 780, 980, 0.7]],
    plastic: [['printer', 520, 1000, 0.9], ['droplet', 800, 860, 0.55], ['sparkle', 300, 900, 0.55]],
    history: [['printer', 520, 1000, 0.9], ['clock', 800, 880, 0.6], ['page', 280, 1080, 0.5]],
    math: [['printer', 380, 1000, 0.8], ['page', 760, 900, 0.62], ['clock', 760, 1140, 0.55]],
    deadpan: [['printer', 520, 1000, 0.9], ['page', 800, 860, 0.5], ['clock', 280, 900, 0.55]],
  },
  volcano: {
    volcano: [['volcano', 540, 1020, 1.0], ['toast', 800, 860, 0.55]],
    lava: [['volcano', 520, 1020, 0.95], ['toast', 800, 1080, 0.55]],
    heat: [['volcano', 420, 1020, 0.85], ['toast', 760, 900, 0.65], ['warning', 780, 1160, 0.45]],
    bread: [['toast', 420, 1000, 0.95], ['volcano', 780, 1080, 0.55]],
    maillard: [['toast', 520, 1000, 0.95], ['sparkle', 800, 860, 0.55], ['clock', 280, 900, 0.55]],
    flow: [['volcano', 420, 1020, 0.85], ['speedo', 780, 980, 0.7]],
    math: [['volcano', 380, 1020, 0.78], ['toast', 760, 900, 0.6], ['clock', 760, 1140, 0.55]],
    deadpan: [['toast', 520, 1000, 0.95], ['volcano', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
  bikerocket: {
    bike: [['bike', 520, 1040, 0.95], ['rocket', 800, 840, 0.55]],
    pump: [['bike', 420, 1060, 0.85], ['rocket', 780, 960, 0.65]],
    pressure: [['rocket', 420, 1000, 0.85], ['speedo', 780, 980, 0.72]],
    turbopump: [['rocket', 520, 1000, 0.9], ['fan', 800, 880, 0.55], ['bolt', 300, 900, 0.55]],
    tire: [['bike', 520, 1040, 0.95], ['warning', 800, 860, 0.55]],
    math: [['bike', 380, 1060, 0.78], ['rocket', 760, 900, 0.58], ['clock', 760, 1140, 0.55]],
    real: [['bike', 520, 1040, 0.95], ['socket', 800, 900, 0.55], ['cord', 660, 1040, 0.5]],
    deadpan: [['bike', 520, 1040, 0.95], ['rocket', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
  fusion: {
    reactor: [['reactor', 540, 1000, 1.0], ['phone', 800, 860, 0.5]],
    shot: [['reactor', 420, 1000, 0.85], ['bolt', 760, 880, 0.65], ['sparkle', 780, 1140, 0.5]],
    gain: [['reactor', 380, 1000, 0.82], ['battery', 760, 900, 0.65], ['arrow', 560, 900, 0.5]],
    temp: [['reactor', 520, 1000, 0.9], ['sun', 800, 860, 0.65]],
    led: [['phone', 420, 1000, 0.9], ['reactor', 780, 1000, 0.62]],
    math: [['reactor', 380, 1000, 0.8], ['clock', 760, 900, 0.62], ['battery', 760, 1140, 0.55]],
    grid: [['reactor', 420, 1000, 0.82], ['house', 780, 1040, 0.62], ['cable', 600, 900, 0.5]],
    deadpan: [['phone', 520, 1000, 0.95], ['reactor', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
  airbag: {
    airbag: [['airbag', 540, 1000, 1.0], ['phone', 800, 860, 0.5]],
    crash: [['airbag', 420, 1000, 0.85], ['speedo', 780, 900, 0.68], ['phone', 780, 1140, 0.5]],
    chem: [['airbag', 420, 1000, 0.85], ['chip', 780, 900, 0.58], ['droplet', 780, 1140, 0.5]],
    inflate: [['airbag', 520, 1000, 0.95], ['clock', 800, 860, 0.58]],
    hot: [['airbag', 420, 1000, 0.85], ['warning', 780, 880, 0.55], ['fan', 780, 1140, 0.55]],
    gforce: [['airbag', 520, 1000, 0.95], ['speedo', 800, 880, 0.62], ['shield', 300, 900, 0.55]],
    math: [['airbag', 380, 1000, 0.8], ['phone', 760, 900, 0.58], ['clock', 760, 1140, 0.55]],
    deadpan: [['phone', 520, 1000, 0.95], ['airbag', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
  hologram: {
    holo: [['holo', 540, 940, 1.0], ['phone', 540, 1240, 0.55]],
    parallax: [['holo', 420, 900, 0.82], ['globe', 780, 1080, 0.55], ['sparkle', 780, 820, 0.5]],
    pixels: [['holo', 520, 940, 0.95], ['chip', 800, 860, 0.55], ['warning', 300, 900, 0.5]],
    lightfield: [['holo', 420, 940, 0.85], ['sun', 780, 860, 0.55], ['arrow', 600, 1080, 0.5]],
    air: [['holo', 520, 940, 0.95], ['cloud', 800, 1140, 0.5], ['sparkle', 300, 900, 0.5]],
    glasses: [['holo', 420, 960, 0.85], ['phone', 780, 1040, 0.65]],
    math: [['holo', 380, 940, 0.8], ['clock', 760, 900, 0.58], ['chip', 760, 1140, 0.55]],
    deadpan: [['phone', 520, 1000, 0.95], ['holo', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
  infinite: {
    phone: [['phone', 540, 1000, 1.0], ['battery', 800, 860, 0.6]],
    plugged: [['socket', 420, 1000, 0.9], ['cord', 620, 1000, 0.7], ['phone', 800, 1000, 0.65]],
    portable: [['battery', 520, 1000, 1.05], ['bolt', 800, 860, 0.6]],
    everyRoom: [['house', 380, 1040, 0.7], ['battery', 760, 1000, 0.7], ['sparkle', 760, 780, 0.5]],
    battery: [['battery', 520, 1000, 1.1], ['clock', 800, 880, 0.6], ['sparkle', 300, 900, 0.55]],
    numbers: [['server', 380, 1020, 0.8], ['battery', 760, 1000, 0.7], ['bolt', 760, 800, 0.5]],
    default: [['globe', 520, 1020, 0.9], ['battery', 800, 880, 0.55], ['warning', 300, 900, 0.5]],
    deadpan: [['phone', 520, 1000, 0.95], ['battery', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
  seewifi: {
    radio: [['router', 420, 1040, 0.9], ['wifi', 420, 820, 0.8], ['phone', 800, 1080, 0.6]],
    routerPhone: [['router', 360, 1020, 0.8], ['wifi', 360, 800, 0.7], ['phone', 760, 1040, 0.75]],
    waveBits: [['wave', 520, 1000, 0.95], ['router', 800, 880, 0.5], ['chip', 300, 900, 0.5]],
    twoBands: [['router', 380, 1020, 0.8], ['wifi', 380, 800, 0.7], ['wave', 760, 1040, 0.65]],
    wavelength: [['wave', 520, 1000, 0.95], ['sun', 800, 860, 0.55], ['clock', 300, 900, 0.5]],
    walls: [['brick', 520, 1040, 0.9], ['router', 300, 900, 0.55], ['phone', 800, 1120, 0.55]],
    default: [['router', 400, 1040, 0.85], ['phone', 720, 1080, 0.7], ['wifi', 560, 820, 0.65]],
    deadpan: [['phone', 520, 1000, 0.95], ['wifi', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
  tired: {
    chip: [['chip', 520, 1000, 1.0], ['clock', 800, 860, 0.6]],
    human: [['super', 420, 1020, 0.75], ['fan', 780, 900, 0.62], ['warning', 780, 1140, 0.5]],
    stillRuns: [['chip', 420, 1000, 0.85], ['speedo', 780, 980, 0.7]],
    paper: [['server', 420, 1020, 0.82], ['warning', 780, 900, 0.58], ['chip', 780, 1140, 0.5]],
    noForecasts: [['server', 360, 1020, 0.75], ['server', 760, 1020, 0.75], ['fan', 560, 820, 0.55]],
    moon: [['super', 520, 1020, 0.82], ['clock', 800, 880, 0.6]],
    default: [['chip', 520, 1000, 0.95], ['fan', 800, 900, 0.6], ['clock', 300, 900, 0.5]],
    deadpan: [['super', 520, 1020, 0.8], ['fan', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
  gps: {
    orbit: [['globe', 540, 1080, 0.9], ['satellite', 540, 760, 0.65]],
    dish: [['dish', 420, 1040, 0.95], ['satellite', 780, 800, 0.5]],
    radio: [['satellite', 520, 900, 0.85], ['wave', 520, 1140, 0.7], ['phone', 800, 1120, 0.5]],
    walls: [['phone', 420, 1020, 0.9], ['satellite', 780, 860, 0.6], ['arrow', 600, 960, 0.5]],
    bars: [['phone', 520, 1020, 0.95], ['satellite', 800, 860, 0.55], ['clock', 300, 900, 0.5]],
    globe: [['globe', 420, 1040, 0.8], ['satellite', 760, 860, 0.55], ['satellite', 760, 1140, 0.45]],
    default: [['phone', 520, 1020, 0.95], ['satellite', 800, 880, 0.55], ['check', 300, 900, 0.55]],
    deadpan: [['phone', 520, 1000, 0.95], ['satellite', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
  nfc: {
    chip: [['phone', 420, 1020, 0.9], ['chip', 780, 1000, 0.7]],
    finger: [['phone', 520, 1020, 0.95], ['finger', 520, 860, 0.75]],
    grid: [['phone', 420, 1020, 0.9], ['shield', 780, 1000, 0.65]],
    charge: [['phone', 420, 1020, 0.9], ['clock', 780, 900, 0.62], ['bolt', 780, 1140, 0.5]],
    gloves: [['phone', 420, 1020, 0.9], ['router', 780, 1000, 0.65]],
    sampling: [['phone', 420, 1020, 0.9], ['wave', 780, 1000, 0.7]],
    default: [['phone', 520, 1020, 0.95], ['check', 800, 880, 0.58], ['sparkle', 300, 900, 0.5]],
    deadpan: [['phone', 520, 1000, 0.95], ['chip', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
  ssd: {
    globe: [['globe', 520, 1020, 0.9], ['chip', 800, 880, 0.55], ['clock', 300, 900, 0.5]],
    fiber: [['cable', 520, 1000, 0.95], ['chip', 800, 880, 0.55], ['arrow', 520, 800, 0.5]],
    sat: [['chip', 520, 1000, 0.95], ['clock', 800, 880, 0.6], ['bolt', 300, 900, 0.5]],
    lag: [['chip', 420, 1000, 0.85], ['clock', 780, 980, 0.7]],
    light: [['chip', 420, 1000, 0.85], ['speedo', 780, 980, 0.7]],
    chip: [['server', 380, 1020, 0.8], ['chip', 760, 1000, 0.7], ['bolt', 760, 800, 0.5]],
    default: [['chip', 520, 1000, 0.95], ['check', 800, 880, 0.58], ['sparkle', 300, 900, 0.5]],
    deadpan: [['chip', 520, 1000, 0.95], ['clock', 800, 1140, 0.45], ['clock', 280, 900, 0.55]],
  },
};
const renderDecProp = (name: DecProp, t: number, accent: string, x: number, y: number, s: number) => {
  switch (name) {
    case 'sun': return <Sun t={t} accent={accent} x={x} y={y} s={s} />;
    case 'phone': return <Phone t={t} accent={accent} x={x} y={y} s={s} />;
    case 'fridge': return <Fridge t={t} accent={accent} x={x} y={y} s={s} />;
    case 'can': return <Can t={t} accent={accent} x={x} y={y} s={s} frost />;
    case 'server': return <ServerRack t={t} accent={accent} x={x} y={y} s={s} />;
    case 'fan': return <Fan t={t} accent={accent} x={x} y={y} s={s} />;
    case 'house': return <House t={t} accent={accent} x={x} y={y} s={s} />;
    case 'train': return <Train t={t} accent={accent} x={x} y={y} s={s} />;
    case 'envelope': return <Envelope t={t} accent={accent} x={x} y={y} s={s} />;
    case 'globe': return <Globe t={t} accent={accent} x={x} y={y} s={s} />;
    case 'clock': return <Clock t={t} accent={accent} x={x} y={y} s={s} />;
    case 'rocket': return <Rocket t={t} accent={accent} x={x} y={y} s={s} />;
    case 'reactor': return <Reactor t={t} accent={accent} x={x} y={y} s={s} />;
    case 'bolt': return <Bolt t={t} accent={accent} x={x} y={y} s={s} />;
    case 'battery': return <BatteryIcon t={t} accent={accent} x={x} y={y} s={s} />;
    case 'shield': return <Shield t={t} accent={accent} x={x} y={y} s={s} />;
    case 'warning': return <Warning t={t} accent={accent} x={x} y={y} s={s} />;
    case 'arrow': return <Arrow t={t} accent={accent} x={x} y={y} s={s} />;
    case 'cable': return <Cable t={t} accent={accent} x={x} y={y} s={s} />;
    case 'sparkle': return <Sparkle t={t} accent={accent} x={x} y={y} s={s} />;
    case 'speedo': return <Speedometer t={t} accent={accent} x={x} y={y} s={s} />;
    case 'cloud': return <Cloud t={t} accent={accent} x={x} y={y} s={s} />;
    case 'chip': return <Chip t={t} accent={accent} x={x} y={y} s={s} />;
    case 'wave': return <Wave t={t} accent={accent} x={x} y={y} s={s} />;
    case 'satellite': return <Satellite t={t} accent={accent} x={x} y={y} s={s} />;
    case 'router': return <Router t={t} accent={accent} x={x} y={y} s={s} />;
    case 'wifi': return <WifiArcs t={t} accent={accent} x={x} y={y} s={s} />;
    case 'dish': return <Dish t={t} accent={accent} x={x} y={y} s={s} />;
    case 'factory': return <Factory t={t} accent={accent} x={x} y={y} s={s} />;
    case 'socket': return <Socket t={t} accent={accent} x={x} y={y} s={s} />;
    case 'cord': return <Cord t={t} accent={accent} x={x} y={y} s={s} />;
    case 'watch': return <Watch t={t} accent={accent} x={x} y={y} s={s} />;
    case 'droplet': return <Droplet t={t} accent={accent} x={x} y={y} s={s} />;
    case 'printer': return <Printer3D t={t} accent={accent} x={x} y={y} s={s} />;
    case 'page': return <PageSheet t={t} accent={accent} x={x} y={y} s={s} />;
    case 'volcano': return <Volcano t={t} accent={accent} x={x} y={y} s={s} />;
    case 'toast': return <Toast t={t} accent={accent} x={x} y={y} s={s} />;
    case 'bike': return <Bike t={t} accent={accent} x={x} y={y} s={s} />;
    case 'airbag': return <Airbag t={t} accent={accent} x={x} y={y} s={s} />;
    case 'holo': return <HoloScreen t={t} accent={accent} x={x} y={y} s={s} />;
    case 'super': return <Supercomputer t={t} accent={accent} x={x} y={y} s={s} />;
    case 'brick': return <BrickWall t={t} accent={accent} x={x} y={y} s={s} />;
    case 'hands': return <Hands t={t} accent={accent} x={x} y={y} s={s} />;
    case 'finger': return <Finger t={t} accent={accent} x={x} y={y} s={s} />;
    case 'check': return <IconBadge kind="check" t={t} accent={accent} x={x} y={y} s={s} />;
    case 'cross': return <IconBadge kind="x" t={t} accent={accent} x={x} y={y} s={s} />;
  }
};
const Dec20Art: React.FC<{art: string; variant: string; t: number; accent: string}> = ({art, variant, t, accent}) => {
  const fam = DEC20[art];
  const items = fam?.[variant] || fam?.[Object.keys(fam || {})[0]] || [];
  return <G>{items.map(([name, x, y, s], i) => <React.Fragment key={i}>{renderDecProp(name, t, accent, x, y, s)}</React.Fragment>)}</G>;
};

export const CartoonArt: React.FC<{art: string; variant: string; t: number; accent: string}> = ({art, variant, t, accent}) => {
  if (DEC20[art]) return <Dec20Art art={art} variant={variant} t={t} accent={accent} />;
  switch (art) {
    case 'nuclear':
      return <Nuclear t={t} accent={accent} variant={variant} />;
    case 'lightning':
      return <Lightning t={t} accent={accent} variant={variant} />;
    case 'combine':
      return <CombineArt t={t} accent={accent} variant={variant} />;
    case 'soda':
      return <Soda t={t} accent={accent} variant={variant} />;
    case 'hurricane':
      return <HurricaneArt t={t} accent={accent} variant={variant} />;
    case 'internet':
      return <Internet t={t} accent={accent} variant={variant} />;
    case 'battery':
      return <Battery t={t} accent={accent} variant={variant} />;
    case 'computer':
      return <Computer t={t} accent={accent} variant={variant} />;
    case 'wifi':
      return <Wifi t={t} accent={accent} variant={variant} />;
    case 'touch':
      return <Touch t={t} accent={accent} variant={variant} />;
    case 'email':
      return <EmailArt t={t} accent={accent} variant={variant} />;
    case 'satellite':
      return <SatelliteArt t={t} accent={accent} variant={variant} />;
    case 'windfarm':
      return <WindfarmArt t={t} accent={accent} variant={variant} />;
    case 'arctic':
      return <ArcticArt t={t} accent={accent} variant={variant} />;
    case 'carwash':
      return <CarwashArt t={t} accent={accent} variant={variant} />;
    case 'password':
      return <PasswordArt t={t} accent={accent} variant={variant} />;
    case 'morse':
      return <MorseArt t={t} accent={accent} variant={variant} />;
    case 'instant':
      return <InstantArt t={t} accent={accent} variant={variant} />;
    case 'millionx':
      return <MillionxArt t={t} accent={accent} variant={variant} />;
    case 'fingerprint':
      return <FingerprintArt t={t} accent={accent} variant={variant} />;
    case 'cloud':
      return <CloudArt t={t} accent={accent} variant={variant} />;
    default:
      return <Globe t={t} accent={accent} x={540} y={1000} s={1.0} />;
  }
};
/* ------------------------------------------------------------------ */
/* 2026-12-19 art families                                             */
/* ------------------------------------------------------------------ */

const EmailArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'press') {
    return (
      <G>
        <NewspaperPress t={t} accent={accent} x={540} y={1040} s={0.9} />
        <Envelope t={t} accent={accent} x={540} y={760} s={0.55} rot={-6} />
      </G>
    );
  }
  if (variant === 'roll') {
    return (
      <G>
        <NewspaperPress t={t} accent={accent} x={520} y={1040} s={0.88} />
        <Envelope t={t} accent={accent} x={800} y={820} s={0.55} rot={8} />
      </G>
    );
  }
  if (variant === 'truck') {
    return (
      <G>
        <Truck t={t} accent={accent} x={540} y={1060} s={0.95} />
        <Envelope t={t} accent={accent} x={540} y={800} s={0.6} rot={-5} />
      </G>
    );
  }
  if (variant === 'deadpan') {
    return (
      <G>
        <NewspaperPress t={t} accent={accent} x={520} y={1060} s={0.85} />
        <Clock t={t} accent={accent} x={800} y={820} s={0.55} />
      </G>
    );
  }
  if (variant === 'tiny') {
    return (
      <G>
        <Phone t={t} accent={accent} x={540} y={1020} s={1.0} />
        <Envelope t={t} accent={accent} x={540} y={800} s={0.6} rot={-6} />
      </G>
    );
  }
  if (variant === 'fiber') {
    return (
      <G>
        <Globe t={t} accent={accent} x={540} y={1020} s={0.9} />
        <Cable t={t} accent={accent} x={540} y={820} s={0.7} />
        <Envelope t={t} accent={accent} x={800} y={900} s={0.5} rot={8} />
      </G>
    );
  }
  return (
    <G>
      <ServerRack t={t} accent={accent} x={480} y={1020} s={0.85} />
      <Clock t={t} accent={accent} x={780} y={900} s={0.6} />
      <Envelope t={t} accent={accent} x={780} y={1120} s={0.55} rot={-8} />
    </G>
  );
};

const SatelliteArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'bars') {
    return (
      <G>
        <Phone t={t} accent={accent} x={620} y={1000} s={1.0} />
        <WifiArcs t={t} accent={accent} x={620} y={780} s={0.75} />
        <Router t={t} accent={accent} x={300} y={1120} s={0.65} />
      </G>
    );
  }
  if (variant === 'rocket') {
    return (
      <G>
        <Rocket t={t} accent={accent} x={540} y={1000} s={1.0} />
        <Router t={t} accent={accent} x={300} y={1160} s={0.6} />
      </G>
    );
  }
  if (variant === 'orbit') {
    return (
      <G>
        <Globe t={t} accent={accent} x={540} y={1060} s={0.9} />
        <Satellite t={t} accent={accent} x={540} y={780} s={0.65} />
      </G>
    );
  }
  if (variant === 'dish') {
    return (
      <G>
        <Dish t={t} accent={accent} x={520} y={1040} s={1.05} />
        <Satellite t={t} accent={accent} x={780} y={800} s={0.45} />
      </G>
    );
  }
  if (variant === 'radio') {
    return (
      <G>
        <Router t={t} accent={accent} x={520} y={1060} s={0.95} />
        <WifiArcs t={t} accent={accent} x={520} y={820} s={0.85} />
        <Phone t={t} accent={accent} x={800} y={1120} s={0.55} />
      </G>
    );
  }
  if (variant === 'walls') {
    return (
      <G>
        <BrickWall t={t} accent={accent} x={540} y={1040} s={0.95} />
        <Router t={t} accent={accent} x={280} y={900} s={0.55} />
        <Phone t={t} accent={accent} x={800} y={1120} s={0.55} />
      </G>
    );
  }
  return (
    <G>
      <Router t={t} accent={accent} x={400} y={1040} s={0.85} />
      <Phone t={t} accent={accent} x={720} y={1080} s={0.7} />
      <Cable t={t} accent={accent} x={560} y={860} s={0.65} />
      <IconBadge t={t} accent={accent} x={780} y={820} s={0.55} kind="check" />
    </G>
  );
};

const WindfarmArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'farm') {
    return (
      <G>
        <WindTurbine t={t} accent={accent} x={400} y={980} s={0.85} />
        <WindTurbine t={t} accent={accent} x={700} y={1020} s={0.7} speed={1.2} />
        <Watch t={t} accent={accent} x={800} y={1200} s={0.45} />
      </G>
    );
  }
  if (variant === 'turbine') {
    return (
      <G>
        <WindTurbine t={t} accent={accent} x={520} y={1000} s={1.0} />
        <Bolt t={t} accent={accent} x={800} y={840} s={0.6} />
      </G>
    );
  }
  if (variant === 'math') {
    return (
      <G>
        <WindTurbine t={t} accent={accent} x={360} y={1000} s={0.8} />
        <Watch t={t} accent={accent} x={700} y={1040} s={0.8} />
        <Clock t={t} accent={accent} x={700} y={780} s={0.5} />
      </G>
    );
  }
  if (variant === 'deadpan') {
    return (
      <G>
        <Watch t={t} accent={accent} x={520} y={1000} s={0.95} />
        <WindTurbine t={t} accent={accent} x={800} y={1060} s={0.5} />
        <Clock t={t} accent={accent} x={280} y={900} s={0.55} />
      </G>
    );
  }
  if (variant === 'watch') {
    return (
      <G>
        <Watch t={t} accent={accent} x={500} y={1000} s={1.0} />
        <Socket t={t} accent={accent} x={780} y={1120} s={0.6} />
        <Cord t={t} accent={accent} x={660} y={1060} s={0.6} />
      </G>
    );
  }
  if (variant === 'wind') {
    return (
      <G>
        <WindTurbine t={t} accent={accent} x={300} y={1050} s={0.62} />
        <WindTurbine t={t} accent={accent} x={540} y={980} s={0.85} speed={1.1} />
        <WindTurbine t={t} accent={accent} x={780} y={1050} s={0.62} speed={0.9} />
        <Cloud t={t} accent={accent} x={300} y={780} s={0.55} />
      </G>
    );
  }
  return (
    <G>
      <WindTurbine t={t} accent={accent} x={360} y={1000} s={0.82} />
      <Factory t={t} accent={accent} x={720} y={1040} s={0.72} />
      <Cable t={t} accent={accent} x={540} y={1120} s={0.65} />
    </G>
  );
};

const ArcticArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'ice') {
    return (
      <G>
        <IceShelf t={t} accent={accent} x={540} y={1100} s={0.95} />
        <Phone t={t} accent={accent} x={540} y={800} s={0.65} />
      </G>
    );
  }
  if (variant === 'ship') {
    return (
      <G>
        <Ship t={t} accent={accent} x={540} y={1080} s={0.95} />
        <Phone t={t} accent={accent} x={780} y={800} s={0.55} />
      </G>
    );
  }
  if (variant === 'shelf') {
    return (
      <G>
        <IceShelf t={t} accent={accent} x={520} y={1080} s={0.95} />
        <Globe t={t} accent={accent} x={780} y={800} s={0.5} />
      </G>
    );
  }
  if (variant === 'risks') {
    return (
      <G>
        <IceShelf t={t} accent={accent} x={540} y={1120} s={0.9} />
        <Penguin t={t} accent={accent} x={300} y={900} s={0.6} />
        <Warning t={t} accent={accent} x={780} y={860} s={0.55} />
      </G>
    );
  }
  if (variant === 'deadpan') {
    return (
      <G>
        <Phone t={t} accent={accent} x={520} y={1000} s={0.95} />
        <IceShelf t={t} accent={accent} x={800} y={1140} s={0.5} />
        <Clock t={t} accent={accent} x={280} y={900} s={0.55} />
      </G>
    );
  }
  if (variant === 'heat') {
    return (
      <G>
        <Phone t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Fan t={t} accent={accent} x={780} y={920} s={0.62} />
        <Warning t={t} accent={accent} x={300} y={900} s={0.55} />
      </G>
    );
  }
  if (variant === 'fix') {
    return (
      <G>
        <Phone t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Cloth t={t} accent={accent} x={780} y={1060} s={0.6} />
        <Fan t={t} accent={accent} x={300} y={900} s={0.55} />
      </G>
    );
  }
  return (
    <G>
      <Phone t={t} accent={accent} x={520} y={1000} s={0.95} />
      <BatteryIcon t={t} accent={accent} x={780} y={900} s={0.65} />
      <Shield t={t} accent={accent} x={300} y={900} s={0.6} />
    </G>
  );
};

const CarwashArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'wash') {
    return (
      <G>
        <CarWash t={t} accent={accent} x={540} y={1000} s={0.95} />
        <Phone t={t} accent={accent} x={540} y={1080} s={0.55} />
      </G>
    );
  }
  if (variant === 'brushes') {
    return (
      <G>
        <CarWash t={t} accent={accent} x={520} y={1020} s={0.95} />
        <Warning t={t} accent={accent} x={800} y={820} s={0.55} />
      </G>
    );
  }
  if (variant === 'jets') {
    return (
      <G>
        <CarWash t={t} accent={accent} x={520} y={1020} s={0.95} />
        <Droplet t={t} accent={accent} x={800} y={840} s={0.55} />
      </G>
    );
  }
  if (variant === 'soap') {
    return (
      <G>
        <CarWash t={t} accent={accent} x={540} y={1020} s={0.95} />
        <Droplet t={t} accent={accent} x={300} y={860} s={0.55} />
        <Warning t={t} accent={accent} x={800} y={860} s={0.5} />
      </G>
    );
  }
  if (variant === 'deadpan') {
    return (
      <G>
        <Phone t={t} accent={accent} x={520} y={1000} s={0.95} />
        <CarWash t={t} accent={accent} x={800} y={1140} s={0.5} />
        <Clock t={t} accent={accent} x={280} y={900} s={0.55} />
      </G>
    );
  }
  if (variant === 'coating') {
    return (
      <G>
        <Phone t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Droplet t={t} accent={accent} x={780} y={920} s={0.62} />
        <Sparkle t={t} accent={accent} x={300} y={900} s={0.6} />
      </G>
    );
  }
  if (variant === 'clean') {
    return (
      <G>
        <Phone t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Cloth t={t} accent={accent} x={760} y={1060} s={0.68} />
        <Droplet t={t} accent={accent} x={300} y={900} s={0.55} />
      </G>
    );
  }
  return (
    <G>
      <Phone t={t} accent={accent} x={520} y={1000} s={0.95} />
      <Shield t={t} accent={accent} x={780} y={920} s={0.68} />
      <Droplet t={t} accent={accent} x={300} y={900} s={0.55} />
    </G>
  );
};

const PasswordArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'lock') {
    return (
      <G>
        <Padlock t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Supercomputer t={t} accent={accent} x={800} y={1140} s={0.42} />
      </G>
    );
  }
  if (variant === 'super') {
    return (
      <G>
        <Supercomputer t={t} accent={accent} x={520} y={1000} s={0.9} />
        <Padlock t={t} accent={accent} x={800} y={820} s={0.42} />
      </G>
    );
  }
  if (variant === 'speed') {
    return (
      <G>
        <Supercomputer t={t} accent={accent} x={400} y={1000} s={0.78} />
        <Speedometer t={t} accent={accent} x={760} y={1000} s={0.72} />
      </G>
    );
  }
  if (variant === 'energy') {
    return (
      <G>
        <Supercomputer t={t} accent={accent} x={400} y={1000} s={0.78} />
        <Bolt t={t} accent={accent} x={760} y={860} s={0.62} />
        <Fan t={t} accent={accent} x={760} y={1120} s={0.58} />
      </G>
    );
  }
  if (variant === 'deadpan') {
    return (
      <G>
        <Padlock t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Supercomputer t={t} accent={accent} x={800} y={1140} s={0.42} />
        <Clock t={t} accent={accent} x={280} y={900} s={0.55} />
      </G>
    );
  }
  if (variant === 'entropy') {
    return (
      <G>
        <Padlock t={t} accent={accent} x={400} y={1000} s={0.82} />
        <Dice t={t} accent={accent} x={720} y={1020} s={0.75} />
        <Key t={t} accent={accent} x={720} y={800} s={0.42} rot={-12} />
      </G>
    );
  }
  if (variant === 'length') {
    return (
      <G>
        <Key t={t} accent={accent} x={520} y={1000} s={0.95} rot={-8} />
        <Padlock t={t} accent={accent} x={800} y={860} s={0.48} />
        <Dice t={t} accent={accent} x={300} y={900} s={0.55} />
      </G>
    );
  }
  return (
    <G>
      <Chip t={t} accent={accent} x={520} y={1000} s={0.95} />
      <Padlock t={t} accent={accent} x={780} y={900} s={0.52} />
      <Clock t={t} accent={accent} x={300} y={900} s={0.55} />
    </G>
  );
};

const MorseArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'key') {
    return (
      <G>
        <MorseKey t={t} accent={accent} x={520} y={1020} s={0.95} />
        <Globe t={t} accent={accent} x={780} y={820} s={0.5} />
      </G>
    );
  }
  if (variant === 'speed') {
    return (
      <G>
        <MorseKey t={t} accent={accent} x={400} y={1020} s={0.85} />
        <Clock t={t} accent={accent} x={760} y={940} s={0.68} />
      </G>
    );
  }
  if (variant === 'photo') {
    return (
      <G>
        <MorseKey t={t} accent={accent} x={360} y={1020} s={0.8} />
        <Phone t={t} accent={accent} x={720} y={1020} s={0.78} />
        <Wave t={t} accent={accent} x={720} y={780} s={0.5} />
      </G>
    );
  }
  if (variant === 'stream') {
    return (
      <G>
        <MorseKey t={t} accent={accent} x={360} y={1020} s={0.8} />
        <Wave t={t} accent={accent} x={720} y={1000} s={0.85} />
      </G>
    );
  }
  if (variant === 'deadpan') {
    return (
      <G>
        <MorseKey t={t} accent={accent} x={520} y={1020} s={0.9} />
        <ServerRack t={t} accent={accent} x={800} y={1080} s={0.52} />
        <Clock t={t} accent={accent} x={280} y={900} s={0.55} />
      </G>
    );
  }
  if (variant === 'bits') {
    return (
      <G>
        <Wave t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Chip t={t} accent={accent} x={780} y={900} s={0.52} />
        <MorseKey t={t} accent={accent} x={300} y={1100} s={0.45} />
      </G>
    );
  }
  if (variant === 'packets') {
    return (
      <G>
        <ServerRack t={t} accent={accent} x={520} y={1000} s={0.85} />
        <Cable t={t} accent={accent} x={520} y={820} s={0.65} />
        <Globe t={t} accent={accent} x={780} y={900} s={0.52} />
      </G>
    );
  }
  return (
    <G>
      <MorseKey t={t} accent={accent} x={520} y={1020} s={0.95} />
      <IconBadge t={t} accent={accent} x={780} y={860} s={0.58} kind="check" />
    </G>
  );
};

const InstantArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'globe') {
    return (
      <G>
        <Globe t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Bolt t={t} accent={accent} x={780} y={860} s={0.58} />
        <Clock t={t} accent={accent} x={300} y={900} s={0.55} />
      </G>
    );
  }
  if (variant === 'fiber') {
    return (
      <G>
        <Cable t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Globe t={t} accent={accent} x={780} y={900} s={0.52} />
        <Arrow t={t} accent={accent} x={520} y={800} s={0.55} />
      </G>
    );
  }
  if (variant === 'sat') {
    return (
      <G>
        <Satellite t={t} accent={accent} x={540} y={900} s={0.85} />
        <Globe t={t} accent={accent} x={540} y={1180} s={0.5} />
        <Clock t={t} accent={accent} x={800} y={800} s={0.5} />
      </G>
    );
  }
  if (variant === 'lag') {
    return (
      <G>
        <Phone t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Clock t={t} accent={accent} x={780} y={920} s={0.62} />
        <Wave t={t} accent={accent} x={300} y={900} s={0.52} />
      </G>
    );
  }
  if (variant === 'deadpan') {
    return (
      <G>
        <Globe t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Clock t={t} accent={accent} x={780} y={920} s={0.58} />
        <Speedometer t={t} accent={accent} x={300} y={900} s={0.52} />
      </G>
    );
  }
  if (variant === 'light') {
    return (
      <G>
        <Globe t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Speedometer t={t} accent={accent} x={780} y={920} s={0.62} />
        <Bolt t={t} accent={accent} x={300} y={900} s={0.55} />
      </G>
    );
  }
  return (
    <G>
      <Globe t={t} accent={accent} x={520} y={1000} s={0.95} />
      <Speedometer t={t} accent={accent} x={780} y={920} s={0.62} />
      <Clock t={t} accent={accent} x={300} y={900} s={0.55} />
    </G>
  );
};

const MillionxArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'chip') {
    return (
      <G>
        <Chip t={t} accent={accent} x={520} y={1000} s={1.0} />
        <Bolt t={t} accent={accent} x={780} y={860} s={0.58} />
        <Speedometer t={t} accent={accent} x={300} y={900} s={0.52} />
      </G>
    );
  }
  if (variant === 'laptop') {
    return (
      <G>
        <Chip t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Speedometer t={t} accent={accent} x={780} y={920} s={0.62} />
        <Clock t={t} accent={accent} x={300} y={900} s={0.55} />
      </G>
    );
  }
  if (variant === 'super') {
    return (
      <G>
        <Supercomputer t={t} accent={accent} x={520} y={1000} s={0.9} />
        <Chip t={t} accent={accent} x={800} y={840} s={0.48} />
      </G>
    );
  }
  if (variant === 'weather') {
    return (
      <G>
        <Cloud t={t} accent={accent} x={420} y={900} s={0.85} />
        <Sun t={t} accent={accent} x={720} y={880} s={0.75} />
        <Wave t={t} accent={accent} x={540} y={1140} s={0.65} />
      </G>
    );
  }
  if (variant === 'deadpan') {
    return (
      <G>
        <Chip t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Clock t={t} accent={accent} x={780} y={920} s={0.58} />
        <Warning t={t} accent={accent} x={300} y={900} s={0.52} />
      </G>
    );
  }
  if (variant === 'bottleneck') {
    return (
      <G>
        <Chip t={t} accent={accent} x={380} y={1000} s={0.85} />
        <Arrow t={t} accent={accent} x={640} y={1000} s={0.7} />
        <ServerRack t={t} accent={accent} x={820} y={1100} s={0.42} />
      </G>
    );
  }
  if (variant === 'heat') {
    return (
      <G>
        <Chip t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Fan t={t} accent={accent} x={780} y={920} s={0.62} />
        <Warning t={t} accent={accent} x={300} y={900} s={0.52} />
      </G>
    );
  }
  return (
    <G>
      <Globe t={t} accent={accent} x={520} y={1000} s={0.95} />
      <Chip t={t} accent={accent} x={780} y={920} s={0.52} />
      <Sparkle t={t} accent={accent} x={300} y={900} s={0.58} />
    </G>
  );
};

const FingerprintArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'finger') {
    return (
      <G>
        <Fingerprint t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Finger t={t} accent={accent} x={780} y={900} s={0.65} />
        <Phone t={t} accent={accent} x={300} y={1020} s={0.55} />
      </G>
    );
  }
  if (variant === 'grid') {
    return (
      <G>
        <Fingerprint t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Chip t={t} accent={accent} x={780} y={920} s={0.52} />
      </G>
    );
  }
  if (variant === 'charge') {
    return (
      <G>
        <Fingerprint t={t} accent={accent} x={400} y={1000} s={0.85} />
        <Finger t={t} accent={accent} x={720} y={1000} s={0.7} />
        <Bolt t={t} accent={accent} x={720} y={780} s={0.5} />
      </G>
    );
  }
  if (variant === 'template') {
    return (
      <G>
        <Fingerprint t={t} accent={accent} x={400} y={1000} s={0.85} />
        <ServerRack t={t} accent={accent} x={760} y={1060} s={0.58} />
        <Arrow t={t} accent={accent} x={580} y={900} s={0.5} />
      </G>
    );
  }
  if (variant === 'ultrasonic') {
    return (
      <G>
        <Fingerprint t={t} accent={accent} x={400} y={1000} s={0.85} />
        <Wave t={t} accent={accent} x={740} y={1000} s={0.78} />
      </G>
    );
  }
  if (variant === 'wet') {
    return (
      <G>
        <Fingerprint t={t} accent={accent} x={400} y={1000} s={0.85} />
        <Droplet t={t} accent={accent} x={720} y={1020} s={0.68} />
        <Warning t={t} accent={accent} x={760} y={800} s={0.5} />
      </G>
    );
  }
  if (variant === 'twins') {
    return (
      <G>
        <Fingerprint t={t} accent={accent} x={360} y={1000} s={0.72} />
        <Fingerprint t={t} accent={accent} x={720} y={1000} s={0.72} />
        <IconBadge t={t} accent={accent} x={540} y={800} s={0.55} kind="check" />
      </G>
    );
  }
  return (
    <G>
      <Fingerprint t={t} accent={accent} x={400} y={1000} s={0.85} />
      <Clock t={t} accent={accent} x={740} y={1020} s={0.68} />
      <Sparkle t={t} accent={accent} x={760} y={800} s={0.55} />
    </G>
  );
};

const CloudArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'tour') {
    return (
      <G>
        <Cloud t={t} accent={accent} x={520} y={900} s={0.95} />
        <ServerRack t={t} accent={accent} x={520} y={1140} s={0.65} />
        <Arrow t={t} accent={accent} x={780} y={900} s={0.55} />
      </G>
    );
  }
  if (variant === 'datacenter') {
    return (
      <G>
        <ServerRack t={t} accent={accent} x={340} y={1040} s={0.75} />
        <ServerRack t={t} accent={accent} x={540} y={1040} s={0.75} />
        <ServerRack t={t} accent={accent} x={740} y={1040} s={0.75} />
        <Cloud t={t} accent={accent} x={540} y={780} s={0.55} />
      </G>
    );
  }
  if (variant === 'racks') {
    return (
      <G>
        <ServerRack t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Cable t={t} accent={accent} x={780} y={1000} s={0.55} />
        <Fan t={t} accent={accent} x={300} y={900} s={0.52} />
      </G>
    );
  }
  if (variant === 'globe') {
    return (
      <G>
        <Globe t={t} accent={accent} x={520} y={1000} s={0.95} />
        <ServerRack t={t} accent={accent} x={780} y={920} s={0.48} />
        <Cable t={t} accent={accent} x={520} y={800} s={0.55} />
      </G>
    );
  }
  if (variant === 'cables') {
    return (
      <G>
        <Cable t={t} accent={accent} x={520} y={1000} s={0.95} />
        <Globe t={t} accent={accent} x={780} y={920} s={0.52} />
      </G>
    );
  }
  if (variant === 'copies') {
    return (
      <G>
        <ServerRack t={t} accent={accent} x={360} y={1000} s={0.72} />
        <ServerRack t={t} accent={accent} x={720} y={1000} s={0.72} />
        <Arrow t={t} accent={accent} x={540} y={1000} s={0.55} />
      </G>
    );
  }
  if (variant === 'energy') {
    return (
      <G>
        <ServerRack t={t} accent={accent} x={400} y={1000} s={0.82} />
        <Bolt t={t} accent={accent} x={720} y={900} s={0.62} />
        <Fan t={t} accent={accent} x={720} y={1120} s={0.58} />
      </G>
    );
  }
  return (
    <G>
      <Cloud t={t} accent={accent} x={520} y={880} s={0.85} />
      <Phone t={t} accent={accent} x={520} y={1140} s={0.6} />
      <Clock t={t} accent={accent} x={780} y={920} s={0.52} />
    </G>
  );
};
