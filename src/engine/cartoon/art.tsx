import React from 'react';
import {DEC24, Dec24Art} from './props24';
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

/* ------------------------------------------------------------------ */
/* 2026-12-21 props                                                    */
/* ------------------------------------------------------------------ */
const Dam: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -230 120 L -140 -130 L 140 -130 L 230 120 Z" fill={WHITE} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -140 -130 L 140 -130 L 110 -60 L -110 -60 Z" fill={accent} opacity={0.35} stroke={INK} strokeWidth={6} />
    {[-150, -75, 0, 75, 150].map((cx, i) => (
      <circle key={i} cx={cx} cy={20} r={26} fill={WHITE} stroke={INK} strokeWidth={6} />
    ))}
    {[0, 1, 2].map((i) => {
      const p = (t * 0.6 + i / 3) % 1;
      return <path key={i} d={`M ${-100 + i * 100} ${-150 + p * 70} q -16 22 0 38 q 16 -14 0 -38`} fill="none" stroke="#38C6FF" strokeWidth={7} opacity={1 - p * 0.5} />;
    })}
  </G>
);
const JetEngine: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <ellipse cx={0} cy={0} rx={190} ry={160} fill={WHITE} stroke={INK} strokeWidth={8} />
    <circle cx={0} cy={0} r={118} fill={withAlpha(accent, 0.25)} stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const a = (t * 4 + (i * Math.PI) / 3) % (Math.PI * 2);
      return <path key={i} d={`M 0 0 L ${Math.cos(a) * 110} ${Math.sin(a) * 110}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />;
    })}
    <circle cx={0} cy={0} r={24} fill={accent} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => {
      const p = (t * 1.4 + i / 4) % 1;
      return <path key={i} d={`M ${190 + p * 120} ${-50 - i * 20} L ${250 + p * 120} ${-50 - i * 20}`} stroke={accent} strokeWidth={9} strokeLinecap="round" opacity={1 - p} />;
    })}
  </G>
);
const Modem: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-180} y={-80} width={360} height={160} rx={22} fill="#D8D2C4" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={-110 + i * 50} cy={-30} r={13} fill={Math.sin(t * 6 + i) > 0 ? accent : WHITE} stroke={INK} strokeWidth={5} />
    ))}
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={i} x1={-130 + i * 54} y1={30} x2={-104 + i * 54} y2={30} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    ))}
    <path d={`M 180 0 q 90 ${Math.sin(t * 3) * 30} 130 ${Math.sin(t * 3) * 50}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
  </G>
);
const LedBulb: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const glow = 0.55 + 0.35 * Math.abs(Math.sin(t * 3));
  return (
    <G x={x} y={y} s={s}>
      <circle cx={0} cy={-30} r={150} fill={withAlpha(accent, glow * 0.35)} />
      <path d="M -80 -40 Q -80 -140 0 -140 Q 80 -140 80 -40 Q 80 20 50 50 L -50 50 Q -80 20 -80 -40 Z" fill={withAlpha(accent, 0.85)} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -34 -30 L -34 10 M 0 -40 L 0 10 M 34 -30 L 34 10" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <rect x={-48} y={50} width={96} height={34} rx={10} fill={WHITE} stroke={INK} strokeWidth={7} />
      <rect x={-40} y={84} width={80} height={26} rx={10} fill="#B9B2A6" stroke={INK} strokeWidth={7} />
    </G>
  );
};
const Pizza: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.4) * 3}>
    <path d="M -150 90 L 0 -160 L 150 90 Q 0 130 -150 90 Z" fill="#FFD34D" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -110 64 L 0 -110 L 110 64 Q 0 94 -110 64 Z" fill="#FFC93D" stroke={INK} strokeWidth={5} />
    {[[-40, 20], [36, 10], [0, -50], [62, 50]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={18} fill="#E8503A" stroke={INK} strokeWidth={5} />
    ))}
    <path d="M 0 -160 L 0 110" stroke={accent} strokeWidth={10} strokeLinecap="round" />
  </G>
);
const LaserNozzle: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-46} y={-110} width={92} height={120} rx={16} fill={WHITE} stroke={INK} strokeWidth={8} />
    <path d="M -46 10 L 46 10 L 26 60 L -26 60 Z" fill="#9AA0AA" stroke={INK} strokeWidth={7} />
    <path d={`M 0 60 L 0 ${330 + Math.sin(t * 8) * 14}`} stroke={accent} strokeWidth={16} strokeLinecap="round" />
    <circle cx={0} cy={60} r={20 + Math.sin(t * 9) * 6} fill={withAlpha(accent, 0.55)} />
  </G>
);
const ArcFurnace: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -190 130 L -150 -40 L 150 -40 L 190 130 Z" fill="#6B5B7A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -145 -40 L 145 -40 L 110 40 L -110 40 Z" fill={withAlpha(accent, 0.6)} stroke={INK} strokeWidth={6} />
    {[-70, 0, 70].map((cx, i) => (
      <g key={i}>
        <rect x={cx - 18} y={-230} width={36} height={170} rx={12} fill="#3A3A46" stroke={INK} strokeWidth={7} />
        <path d={`M ${cx} -60 L ${cx + Math.sin(t * 12 + i) * 18} 40`} stroke={accent} strokeWidth={9} strokeLinecap="round" />
      </g>
    ))}
    {[0, 1, 2].map((i) => {
      const p = (t * 1.3 + i / 3) % 1;
      return <path key={i} d={`M ${-60 + i * 60} ${40 - p * 110} q -18 24 0 42 q 18 -16 0 -42`} fill="none" stroke={i === 1 ? accent : '#FF7A3D'} strokeWidth={8} opacity={1 - p} />;
    })}
  </G>
);
const PunchCard: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.2) * 3}>
    <path d="M -160 -100 L 140 -100 L 160 -80 L 160 100 L -160 100 Z" fill="#F4E6C4" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {Array.from({length: 10}).map((_, c) =>
      Array.from({length: 5}).map((_, r) =>
        (c * 7 + r * 3) % 4 === 0 ? <rect key={`${c}-${r}`} x={-140 + c * 29} y={-66 + r * 30} width={13} height={18} rx={2} fill={INK} /> : null,
      ),
    )}
    <rect x={-160} y={-100} width={300} height={16} fill={accent} opacity={0} />
  </G>
);
const Voyager: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 0.8) * 4}>
    <path d="M -70 -20 Q -70 -150 40 -150 Q 150 -150 150 -20 Q 120 40 40 40 Q -40 40 -70 -20 Z" fill={WHITE} stroke={INK} strokeWidth={8} />
    <path d="M 40 -150 L 40 -30" stroke={INK} strokeWidth={8} />
    <path d="M 40 -30 L -120 120 M 40 -30 L 160 100" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <circle cx={-130} cy={130} r={26} fill={accent} stroke={INK} strokeWidth={7} />
    <rect x={140} y={90} width={44} height={44} rx={6} fill={withAlpha(accent, 0.5)} stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => {
      const p = (t * 0.7 + i / 3) % 1;
      return <circle key={i} cx={110 + p * 120} cy={-80 - p * 40} r={14 + p * 12} fill="none" stroke={accent} strokeWidth={6} opacity={1 - p} />;
    })}
  </G>
);
const PrismChip: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-170} y={-120} width={340} height={240} rx={26} fill="#2C2F45" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={i} x1={-120} y1={-80 + i * 40} x2={120} y2={-80 + i * 40} stroke={i % 2 ? accent : '#7CF2C8'} strokeWidth={10} strokeLinecap="round" strokeDasharray="18 12" strokeDashoffset={-t * 60} opacity={0.9} />
    ))}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={-170 + i * 58} y={-138} width={30} height={18} rx={4} fill={accent} stroke={INK} strokeWidth={5} />
    ))}
    <circle cx={0} cy={0} r={40} fill={withAlpha(accent, 0.4)} stroke={WHITE} strokeWidth={6} />
  </G>
);
const TasteScreen: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-130} y={-220} width={260} height={440} rx={34} fill={INK} />
    <rect x={-112} y={-196} width={224} height={380} rx={22} fill={WHITE} stroke={INK} strokeWidth={6} />
    <path d="M -40 40 Q -40 150 40 150 Q 120 150 120 40 Q 80 86 40 60 Q 0 86 -40 40 Z" fill={accent} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => {
      const p = (t * 1.1 + i / 3) % 1;
      return <circle key={i} cx={90 + p * 70} cy={120 + p * 80} r={12 - p * 5} fill={accent} stroke={INK} strokeWidth={4} opacity={1 - p} />;
    })}
    <path d="M -70 -140 L 50 -140 M -70 -100 L 20 -100 M -70 -60 L 70 -60" stroke={INK} strokeWidth={10} strokeLinecap="round" />
  </G>
);
const NightMoon: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 0.7) * 4}>
    <path d="M 40 -150 A 150 150 0 1 0 150 40 A 110 110 0 1 1 40 -150 Z" fill={accent} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={-80 + i * 70} cy={-140 + Math.sin(t * 1.5 + i) * 20} r={8} fill={WHITE} stroke={INK} strokeWidth={4} />
    ))}
    <path d="M -170 120 Q 0 60 170 120" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
  </G>
);
const Headphones: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -150 20 Q -150 -190 0 -190 Q 150 -190 150 20" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
    <path d="M -150 20 Q -150 -190 0 -190 Q 150 -190 150 20" fill="none" stroke={accent} strokeWidth={14} strokeLinecap="round" />
    <rect x={-200} y={-10} width={100} height={170} rx={40} fill={WHITE} stroke={INK} strokeWidth={8} />
    <rect x={100} y={-10} width={100} height={170} rx={40} fill={WHITE} stroke={INK} strokeWidth={8} />
    <rect x={-180} y={20} width={50} height={110} rx={22} fill={accent} opacity={0.6} />
    <rect x={130} y={20} width={50} height={110} rx={22} fill={accent} opacity={0.6} />
    {[0, 1, 2].map((i) => {
      const p = (t * 1.2 + i / 3) % 1;
      return <path key={i} d={`M ${-250 - p * 70} ${60 - p * 60} q -22 30 0 60 q 22 -26 0 -60`} fill="none" stroke={accent} strokeWidth={8} opacity={1 - p} />;
    })}
  </G>
);
const EReader: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 0.9) * 3}>
    <rect x={-190} y={-240} width={380} height={480} rx={26} fill="#3D3F4C" stroke={INK} strokeWidth={8} />
    <rect x={-160} y={-208} width={320} height={396} rx={10} fill="#F0EDE3" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <line key={i} x1={-120} y1={-160 + i * 42} x2={i === 7 ? 10 : 120} y2={-160 + i * 42} stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={0.72} />
    ))}
    <rect x={-120} y={-160} width={90} height={18} rx={6} fill={accent} opacity={0.55} />
  </G>
);
const QRCode: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-190} y={-190} width={380} height={380} rx={22} fill={WHITE} stroke={INK} strokeWidth={8} />
    {[[-150, -150], [70, -150], [-150, 70]].map(([fx, fy], i) => (
      <g key={i}>
        <rect x={fx} y={fy} width={80} height={80} rx={6} fill="none" stroke={INK} strokeWidth={12} />
        <rect x={fx + 24} y={fy + 24} width={32} height={32} rx={4} fill={accent} stroke={INK} strokeWidth={6} />
      </g>
    ))}
    {Array.from({length: 10}).map((_, c) =>
      Array.from({length: 10}).map((_, r) => {
        const hidden = (c < 3 && r < 3) || (c > 6 && r < 3) || (c < 3 && r > 6);
        if (hidden || (c * 5 + r * 3 + (c % 3)) % 3 === 0) return null;
        return <rect key={`${c}-${r}`} x={-130 + c * 27} y={-130 + r * 27} width={22} height={22} rx={3} fill={INK} opacity={0.9} />;
      }),
    )}
    <rect x={-190} y={250 - Math.abs(Math.sin(t * 2.4)) * 190} width={380} height={14} rx={7} fill={withAlpha(accent, 0.9)} />
  </G>
);
const TearCable: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -230 80 Q -100 20 -30 70" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <path d="M 30 70 Q 100 20 230 80" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${-30 - i * 20} ${70 - i * 22} l -14 -20 M ${30 + i * 20} ${70 - i * 22} l 14 -20`} stroke={accent} strokeWidth={9} strokeLinecap="round" opacity={Math.sin(t * 5 + i) > -0.2 ? 1 : 0.4} />
    ))}
    <path d="M 0 -40 L 0 96" stroke={accent} strokeWidth={14} strokeLinecap="round" opacity={0.7} />
  </G>
);

const Egg21: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.6) * 5}>
    <path d="M 0 -130 Q 105 -130 105 20 Q 105 130 0 130 Q -105 130 -105 20 Q -105 -130 0 -130 Z" fill="#FFF7E0" stroke={INK} strokeWidth={8} />
    <circle cx={-32} cy={-10} r={10} fill={INK} /><circle cx={32} cy={-10} r={10} fill={INK} />
    <path d="M -22 34 Q 0 54 22 34" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d="M -70 -80 Q -50 -108 -20 -112" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
  </G>
);

/* ------------------------------------------------------------------ */
/* 2026-12-19-v3 props                                                 */
/* ------------------------------------------------------------------ */
const OrbitRouter: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <ellipse cx={0} cy={10} rx={230} ry={80} fill="none" stroke={accent} strokeWidth={8} strokeDasharray="18 14" strokeDashoffset={-t * 40} />
    <rect x={-110} y={-60} width={220} height={120} rx={26} fill={WHITE} stroke={INK} strokeWidth={8} />
    <circle cx={-60} cy={-10} r={12} fill={accent} stroke={INK} strokeWidth={5} />
    <circle cx={-20} cy={-10} r={12} fill={accent} stroke={INK} strokeWidth={5} />
    <path d="M 40 -10 L 90 -10 M 40 20 L 90 20" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M -60 -60 L -90 -150 M 60 -60 L 90 -150" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <circle cx={-90} cy={-150} r={12} fill={accent} stroke={INK} strokeWidth={5} />
    <circle cx={90} cy={-150} r={12} fill={accent} stroke={INK} strokeWidth={5} />
  </G>
);
const WindTurbineProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -18 220 L -8 -90 L 8 -90 L 18 220 Z" fill={WHITE} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={0} cy={-100} r={26} fill={accent} stroke={INK} strokeWidth={7} />
    {[0, 1, 2].map((i) => {
      const a = t * 2.4 + (i * Math.PI * 2) / 3;
      return <path key={i} d={`M 0 -100 L ${Math.cos(a) * 170} ${-100 + Math.sin(a) * 170}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />;
    })}
    <circle cx={0} cy={-100} r={10} fill={WHITE} stroke={INK} strokeWidth={5} />
  </G>
);
const SmartWatch: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.4) * 5}>
    <rect x={-52} y={-190} width={104} height={90} rx={22} fill={accent} stroke={INK} strokeWidth={8} />
    <rect x={-52} y={100} width={104} height={90} rx={22} fill={accent} stroke={INK} strokeWidth={8} />
    <rect x={-110} y={-110} width={220} height={220} rx={54} fill={WHITE} stroke={INK} strokeWidth={9} />
    <rect x={-82} y={-82} width={164} height={164} rx={36} fill={INK} />
    <path d={`M 0 0 L ${Math.cos(t * 2) * 48} ${Math.sin(t * 2) * 48}`} stroke={accent} strokeWidth={10} strokeLinecap="round" />
    <circle cx={0} cy={0} r={10} fill={WHITE} />
    <path d="M -46 62 Q 0 86 46 62" fill="none" stroke={accent} strokeWidth={8} strokeLinecap="round" />
  </G>
);
const IceShelfProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -240 150 L -200 -60 L -60 -110 L 80 -70 L 240 -100 L 240 150 Z" fill="#DDF6FF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -200 -60 L -60 -110 L 80 -70 L 240 -100 L 240 -30 L 80 0 L -60 -40 L -200 10 Z" fill={accent} opacity={0.55} stroke={INK} strokeWidth={6} />
    <path d="M -150 40 L -110 40 M -40 70 L 10 70 M 90 30 L 150 30" stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={0.5} />
    {[0, 1, 2].map((i) => {
      const p = (t * 0.6 + i / 3) % 1;
      return <circle key={i} cx={-120 + i * 120} cy={-150 - p * 60} r={10} fill={WHITE} stroke={INK} strokeWidth={4} opacity={1 - p} />;
    })}
  </G>
);
const CarWashArch: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -220 190 L -220 -80 Q 0 -210 220 -80 L 220 190" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <path d="M -220 190 L -220 -80 Q 0 -210 220 -80 L 220 190" fill="none" stroke={accent} strokeWidth={12} strokeLinecap="round" />
    {[-120, 0, 120].map((cx, i) => (
      <g key={i}>
        <rect x={cx - 34} y={-40} width={68} height={190} rx={30} fill={WHITE} stroke={INK} strokeWidth={7} />
        {[0, 1, 2, 3].map((j) => (
          <line key={j} x1={cx - 26} y1={-10 + j * 42} x2={cx + 26} y2={-10 + j * 42} stroke={accent} strokeWidth={8} strokeLinecap="round" opacity={0.8} />
        ))}
      </g>
    ))}
    {[0, 1, 2, 3, 4].map((i) => {
      const p = (t * 1.4 + i / 5) % 1;
      return <path key={i} d={`M ${-160 + i * 80} ${-150 + p * 120} q -12 18 0 30 q 12 -12 0 -30`} fill="none" stroke="#38C6FF" strokeWidth={7} opacity={1 - p * 0.6} />;
    })}
  </G>
);
const SuperRack: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-150} y={-210} width={300} height={420} rx={20} fill="#2C2F45" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i}>
        <rect x={-120} y={-180 + i * 62} width={240} height={44} rx={8} fill="#3D4160" stroke={INK} strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((j) => (
          <circle key={j} cx={-90 + j * 40} cy={-158 + i * 62} r={8} fill={Math.sin(t * 5 + i + j) > 0 ? accent : '#7CF2C8'} />
        ))}
      </g>
    ))}
    {[0, 1, 2].map((i) => {
      const p = (t * 1.2 + i / 3) % 1;
      return <path key={i} d={`M ${-100 + i * 100} ${-230 - p * 50} q 14 -20 0 -34 q -14 14 0 34`} fill="none" stroke={accent} strokeWidth={7} opacity={1 - p} />;
    })}
  </G>
);
const KeyLock: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.3) * 4}>
    <rect x={-110} y={-20} width={220} height={190} rx={30} fill={WHITE} stroke={INK} strokeWidth={9} />
    <path d="M -60 -20 L -60 -90 Q -60 -170 0 -170 Q 60 -170 60 -90 L 60 -20" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <circle cx={0} cy={60} r={26} fill={accent} stroke={INK} strokeWidth={7} />
    <rect x={-9} y={70} width={18} height={46} rx={6} fill={INK} />
    <path d="M 120 120 L 220 120 M 180 120 L 180 160 M 210 120 L 210 150" stroke={INK} strokeWidth={12} strokeLinecap="round" />
  </G>
);
const Telegraph: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => {
  const press = Math.abs(Math.sin(t * 4)) > 0.6 ? 14 : 0;
  return (
    <G x={x} y={y} s={s}>
      <rect x={-190} y={40} width={380} height={50} rx={14} fill="#8A6A4A" stroke={INK} strokeWidth={8} />
      <rect x={-120} y={-30} width={70} height={80} rx={12} fill={WHITE} stroke={INK} strokeWidth={7} />
      <path d={`M -85 -30 L 60 ${-90 + press}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <circle cx={60} cy={-90 + press} r={26} fill={accent} stroke={INK} strokeWidth={7} />
      <rect x={110} y={-10} width={60} height={60} rx={10} fill={WHITE} stroke={INK} strokeWidth={7} />
      {[0, 1, 2].map((i) => {
        const p = (t * 1.5 + i / 3) % 1;
        return <circle key={i} cx={-150 + p * 300} cy={-150 - p * 40} r={10} fill={accent} opacity={1 - p} />;
      })}
    </G>
  );
};
const MorseDots: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const on = Math.sin(t * 4 - i * 0.7) > 0;
      return i % 3 === 1 ? (
        <rect key={i} x={-190 + i * 50} y={-14} width={38} height={28} rx={14} fill={on ? accent : WHITE} stroke={INK} strokeWidth={6} />
      ) : (
        <circle key={i} cx={-171 + i * 50} cy={0} r={14} fill={on ? accent : WHITE} stroke={INK} strokeWidth={6} />
      );
    })}
  </G>
);
const FiberLine: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -240 120 Q -120 -160 0 20 Q 120 200 240 -100" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d="M -240 120 Q -120 -160 0 20 Q 120 200 240 -100" fill="none" stroke={accent} strokeWidth={10} strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) => {
      const p = (t * 0.9 + i / 4) % 1;
      const x0 = -240 + p * 480;
      const y0 = 120 - Math.sin(p * Math.PI) * 200 + (p > 0.5 ? (p - 0.5) * 260 : 0);
      return <circle key={i} cx={x0} cy={y0} r={16} fill={WHITE} stroke={INK} strokeWidth={6} />;
    })}
  </G>
);
const MegaChip: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-170} y={-170} width={340} height={340} rx={30} fill="#2C2F45" stroke={INK} strokeWidth={9} />
    <rect x={-100} y={-100} width={200} height={200} rx={20} fill={withAlpha(accent, 0.55)} stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i}>
        <rect x={-150 + i * 54} y={-200} width={28} height={30} rx={5} fill={accent} stroke={INK} strokeWidth={5} />
        <rect x={-150 + i * 54} y={170} width={28} height={30} rx={5} fill={accent} stroke={INK} strokeWidth={5} />
      </g>
    ))}
    <path d={`M -60 0 L -20 ${Math.sin(t * 5) * 40} L 20 0 L 60 ${Math.cos(t * 5) * 40}`} fill="none" stroke={WHITE} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
  </G>
);
const FingerGrid: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-180} y={-220} width={360} height={440} rx={40} fill={WHITE} stroke={INK} strokeWidth={9} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <ellipse key={i} cx={0} cy={-10} rx={130 - i * 20} ry={170 - i * 26} fill="none" stroke={i === 2 ? accent : INK} strokeWidth={i === 2 ? 12 : 7} strokeDasharray={i % 2 ? '26 16' : undefined} strokeDashoffset={-t * 20} opacity={0.85} />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <line key={i} x1={-150} y1={-150 + i * 100} x2={150} y2={-150 + i * 100} stroke={accent} strokeWidth={4} opacity={0.45} />
    ))}
  </G>
);
const CloudRack: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -170 60 Q -230 60 -230 0 Q -230 -60 -160 -60 Q -140 -140 -50 -140 Q 40 -140 60 -70 Q 150 -80 160 0 Q 230 0 230 60 Z" fill={WHITE} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <rect x={-110} y={80} width={220} height={150} rx={16} fill="#2C2F45" stroke={INK} strokeWidth={8} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={-86} y={98 + i * 40} width={172} height={26} rx={6} fill="#3D4160" stroke={INK} strokeWidth={4} />
        <circle cx={-60 + Math.abs(Math.sin(t * 4 + i)) * 100} cy={111 + i * 40} r={7} fill={accent} />
      </g>
    ))}
    {[0, 1, 2].map((i) => {
      const p = (t * 1.1 + i / 3) % 1;
      return <circle key={i} cx={-120 + i * 120} cy={-170 - p * 50} r={12} fill={accent} opacity={1 - p} />;
    })}
  </G>
);

/* ------------------------------------------------------------------ */
/* 2026-12-22 props                                                    */
/* ------------------------------------------------------------------ */
const FireHydrantProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-52} y={-140} width={104} height={70} rx={18} fill={accent} stroke={INK} strokeWidth={9} />
    <rect x={-70} y={-70} width={140} height={260} rx={26} fill={WHITE} stroke={INK} strokeWidth={9} />
    <rect x={-96} y={-24} width={50} height={68} rx={16} fill={accent} stroke={INK} strokeWidth={8} />
    <rect x={46} y={-24} width={50} height={68} rx={16} fill={accent} stroke={INK} strokeWidth={8} />
    <rect x={-92} y={120} width={184} height={46} rx={14} fill={WHITE} stroke={INK} strokeWidth={8} />
    <circle cx={0} cy={-105} r={18} fill={WHITE} stroke={INK} strokeWidth={7} />
    <path d={`M 0 -84 L 0 ${-20 + Math.sin(t * 3) * 6}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
    {[0, 1, 2].map((i) => {
      const p = (t * 1.3 + i / 3) % 1;
      return <path key={i} d={`M ${-104 - p * 36} ${-4 - p * 34} q -10 14 0 24 q 10 -10 0 -24`} fill="none" stroke={accent} strokeWidth={7} opacity={1 - p} />;
    })}
  </G>
);
const WaterGlass: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <path d="M -86 -120 L 86 -120 L 68 130 L -68 130 Z" fill={WHITE} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d={`M -74 20 Q -40 ${10 + Math.sin(t * 3) * 8} 0 20 T 74 20 L 64 122 L -64 122 Z`} fill={withAlpha(accent, 0.75)} stroke={INK} strokeWidth={6} />
    <path d="M -70 -40 L -62 20 M -70 -40 L 70 -40" stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={0.5} />
    {[0, 1, 2].map((i) => {
      const p = (t * 1.1 + i / 3) % 1;
      return <circle key={i} cx={-40 + i * 40} cy={-150 + p * 70} r={9} fill={accent} stroke={INK} strokeWidth={4} opacity={1 - p * 0.5} />;
    })}
  </G>
);
const RailgunProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-230} y={-70} width={460} height={54} rx={14} fill={WHITE} stroke={INK} strokeWidth={8} transform="rotate(-12 0 0)" />
    <rect x={-230} y={16} width={460} height={54} rx={14} fill={WHITE} stroke={INK} strokeWidth={8} transform="rotate(-12 0 0)" />
    <rect x={-210} y={-40} width={420} height={40} rx={8} fill={accent} opacity={0.55} transform="rotate(-12 0 0)" />
    <rect x={-150} y={110} width={300} height={90} rx={20} fill="#2C2F45" stroke={INK} strokeWidth={9} />
    <circle cx={-80} cy={155} r={20} fill={accent} stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={155} r={20} fill={accent} stroke={INK} strokeWidth={6} />
    <circle cx={80} cy={155} r={20} fill={accent} stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => {
      const p = (t * 2.2 + i / 3) % 1;
      return <path key={i} d={`M ${150 + p * 90} ${-150 - p * 20} L ${210 + p * 90} ${-168 - p * 20}`} stroke={accent} strokeWidth={10} strokeLinecap="round" opacity={1 - p} />;
    })}
    <path d="M -270 -20 q -20 40 0 80 q 20 -40 0 -80 Z" fill="#FFC83D" stroke={INK} strokeWidth={6} opacity={0.7 + 0.3 * Math.sin(t * 8)} />
  </G>
);
const PaperPlaneProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={-8 + Math.sin(t * 1.6) * 4}>
    <path d="M -210 20 L 210 -90 L -30 40 L -60 130 L 20 44 Z" fill={WHITE} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 210 -90 L -60 130" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d="M -210 20 L 210 -90" stroke={accent} strokeWidth={8} strokeLinecap="round" opacity={0.8} />
    {[0, 1, 2].map((i) => {
      const p = (t * 1.4 + i / 3) % 1;
      return <circle key={i} cx={-130 + p * 120} cy={120 + p * 70} r={9} fill={accent} opacity={1 - p} />;
    })}
  </G>
);
const PoolProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-260} y={-40} width={520} height={260} rx={60} fill={WHITE} stroke={INK} strokeWidth={10} />
    <rect x={-230} y={-10} width={460} height={200} rx={46} fill={withAlpha(accent, 0.9)} stroke={INK} strokeWidth={7} />
    {[0, 1, 2].map((i) => {
      const off = Math.sin(t * 2 + i) * 14;
      return <path key={i} d={`M -190 ${50 + i * 46} q 40 -18 80 0 t 80 0 t 80 0 t 80 0`} fill="none" stroke={WHITE} strokeWidth={9} strokeLinecap="round" opacity={0.85} transform={`translate(${off} 0)`} />;
    })}
    <path d="M 190 -40 L 190 -130 M 240 -40 L 240 -130 M 190 -130 L 240 -130" stroke={INK} strokeWidth={10} strokeLinecap="round" fill="none" />
    {[0, 1].map((i) => {
      const p = (t * 0.9 + i / 2) % 1;
      return <path key={i} d={`M ${-120 + i * 100} -70 q 18 -22 0 -40 q -18 18 0 40`} fill="none" stroke={accent} strokeWidth={7} opacity={1 - p} />;
    })}
  </G>
);
const LaptopChargerProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.2) * 3}>
    <rect x={-170} y={-110} width={340} height={210} rx={42} fill={WHITE} stroke={INK} strokeWidth={10} />
    <rect x={-130} y={-70} width={260} height={130} rx={26} fill={withAlpha(accent, 0.7)} stroke={INK} strokeWidth={7} />
    <text x={0} y={16} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={54} fill={INK}>65W</text>
    <path d="M -170 0 q -130 0 -140 130 q 0 90 -40 90" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <rect x={-40} y={-150} width={26} height={44} rx={6} fill={INK} />
    <rect x={14} y={-150} width={26} height={44} rx={6} fill={INK} />
    {[0, 1, 2].map((i) => {
      const p = (t * 1.5 + i / 3) % 1;
      return <circle key={i} cx={-50 + i * 50} cy={-170 - p * 40} r={9} fill={accent} stroke={INK} strokeWidth={4} opacity={1 - p} />;
    })}
  </G>
);
const FrozenChipProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-170} y={-170} width={340} height={340} rx={36} fill="#2C2F45" stroke={INK} strokeWidth={10} />
    <rect x={-112} y={-112} width={224} height={224} rx={24} fill={withAlpha(accent, 0.55)} stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i}>
        <rect x={-150 + i * 54} y={-204} width={28} height={34} rx={5} fill={accent} stroke={INK} strokeWidth={5} />
        <rect x={-150 + i * 54} y={170} width={28} height={34} rx={5} fill={accent} stroke={INK} strokeWidth={5} />
      </g>
    ))}
    {[0, 1, 2].map((i) => {
      const a = (i * Math.PI) / 3 + t * 0.5;
      return <line key={i} x1={-86 * Math.cos(a)} y1={-86 * Math.sin(a)} x2={86 * Math.cos(a)} y2={86 * Math.sin(a)} stroke={WHITE} strokeWidth={12} strokeLinecap="round" />;
    })}
    <circle cx={0} cy={0} r={20} fill={WHITE} stroke={INK} strokeWidth={6} />
    <path d={`M -190 -220 L 190 -220`} stroke={accent} strokeWidth={10} strokeLinecap="round" opacity={0.7} />
  </G>
);
const SnowflakeProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={t * 20}>
    {[0, 1, 2].map((i) => {
      const a = (i * Math.PI) / 3;
      return <line key={i} x1={-110 * Math.cos(a)} y1={-110 * Math.sin(a)} x2={110 * Math.cos(a)} y2={110 * Math.sin(a)} stroke={accent} strokeWidth={14} strokeLinecap="round" />;
    })}
    <circle cx={0} cy={0} r={16} fill={WHITE} stroke={INK} strokeWidth={6} />
  </G>
);
const ThermometerProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 1.1) * 4}>
    <rect x={-44} y={-200} width={88} height={330} rx={44} fill={WHITE} stroke={INK} strokeWidth={10} />
    <rect x={-14} y={-30 + Math.sin(t * 2) * 6} width={28} height={140} rx={14} fill={accent} stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={150} r={62} fill={accent} stroke={INK} strokeWidth={10} />
    <circle cx={0} cy={150} r={26} fill={WHITE} stroke={INK} strokeWidth={6} />
    {[-150, -90, -30].map((yy, i) => (
      <line key={i} x1={44} y1={yy} x2={78} y2={yy} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    ))}
  </G>
);
const SpectroProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s}>
    <rect x={-230} y={-180} width={460} height={360} rx={26} fill="#2C2F45" stroke={INK} strokeWidth={10} />
    {Array.from({length: 11}).map((_, i) => {
      const h = 40 + Math.abs(Math.sin(i * 1.7 + t * 1.2)) * 130;
      return <rect key={i} x={-200 + i * 38} y={150 - h} width={26} height={h} rx={7} fill={i % 3 === 0 ? accent : '#4B5378'} stroke={INK} strokeWidth={4} />;
    })}
    {[0, 1, 2, 3].map((i) => {
      const px = -150 + i * 96;
      const py = -80 + Math.abs(Math.sin(i * 2.1 + 0.5)) * 150;
      return (
        <g key={i}>
          <circle cx={px} cy={py} r={15} fill={accent} stroke={INK} strokeWidth={5} opacity={0.6 + 0.4 * Math.abs(Math.sin(t * 3 + i))} />
          <circle cx={px} cy={py} r={28} fill="none" stroke={accent} strokeWidth={5} opacity={0.5} />
        </g>
      );
    })}
    <rect x={-230} y={-180} width={460} height={360} rx={26} fill="none" stroke={INK} strokeWidth={10} />
  </G>
);
const SoundNoteProp: React.FC<{t: number; accent: string; x?: number; y?: number; s?: number}> = ({t, accent, x = 0, y = 0, s = 1}) => (
  <G x={x} y={y} s={s} rot={Math.sin(t * 2) * 6}>
    <ellipse cx={-40} cy={90} rx={62} ry={46} fill={accent} stroke={INK} strokeWidth={9} />
    <path d="M 18 80 L 18 -170 L 120 -200 L 120 -110 L 48 -92 L 48 80" fill={WHITE} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 18 -170 L 120 -200" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    {[0, 1].map((i) => {
      const p = (t * 1.3 + i / 2) % 1;
      return <path key={i} d={`M ${100 + p * 40} ${-130 - p * 20} q 44 40 0 90`} fill="none" stroke={accent} strokeWidth={9} strokeLinecap="round" opacity={1 - p} />;
    })}
  </G>
);

type DecProp = 'sun' | 'phone' | 'fridge' | 'can' | 'server' | 'fan' | 'house' | 'train' | 'envelope' | 'globe' | 'clock' | 'rocket' | 'reactor' | 'bolt' | 'battery' | 'shield' | 'warning' | 'arrow' | 'cable' | 'sparkle' | 'speedo' | 'cloud' | 'chip' | 'wave' | 'satellite' | 'router' | 'wifi' | 'dish' | 'factory' | 'socket' | 'cord' | 'watch' | 'droplet' | 'printer' | 'page' | 'volcano' | 'toast' | 'bike' | 'airbag' | 'holo' | 'super' | 'brick' | 'hands' | 'finger' | 'check' | 'cross' | 'dam' | 'jet' | 'modem' | 'led' | 'pizza' | 'laser' | 'furnace' | 'egg' | 'card' | 'voyager' | 'prism' | 'taste' | 'moon' | 'headphones' | 'ereader' | 'qrcode' | 'tearcable' | 'orbitrouter' | 'windturbine' | 'smartwatch' | 'iceshelf' | 'carwash' | 'superrack' | 'keylock' | 'telegraph' | 'morsedots' | 'fiberline' | 'megachip' | 'fingergrid' | 'cloudrack' | 'hydrant' | 'glass' | 'railgun' | 'plane' | 'pool' | 'charger' | 'frochip' | 'flake' | 'thermo' | 'spectro' | 'note';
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
    case 'dam': return <Dam t={t} accent={accent} x={x} y={y} s={s} />;
    case 'jet': return <JetEngine t={t} accent={accent} x={x} y={y} s={s} />;
    case 'modem': return <Modem t={t} accent={accent} x={x} y={y} s={s} />;
    case 'led': return <LedBulb t={t} accent={accent} x={x} y={y} s={s} />;
    case 'pizza': return <Pizza t={t} accent={accent} x={x} y={y} s={s} />;
    case 'laser': return <LaserNozzle t={t} accent={accent} x={x} y={y} s={s} />;
    case 'furnace': return <ArcFurnace t={t} accent={accent} x={x} y={y} s={s} />;
    case 'egg': return <Egg21 t={t} accent={accent} x={x} y={y} s={s} />;
    case 'card': return <PunchCard t={t} accent={accent} x={x} y={y} s={s} />;
    case 'voyager': return <Voyager t={t} accent={accent} x={x} y={y} s={s} />;
    case 'prism': return <PrismChip t={t} accent={accent} x={x} y={y} s={s} />;
    case 'taste': return <TasteScreen t={t} accent={accent} x={x} y={y} s={s} />;
    case 'moon': return <NightMoon t={t} accent={accent} x={x} y={y} s={s} />;
    case 'headphones': return <Headphones t={t} accent={accent} x={x} y={y} s={s} />;
    case 'ereader': return <EReader t={t} accent={accent} x={x} y={y} s={s} />;
    case 'qrcode': return <QRCode t={t} accent={accent} x={x} y={y} s={s} />;
    case 'tearcable': return <TearCable t={t} accent={accent} x={x} y={y} s={s} />;
    case 'orbitrouter': return <OrbitRouter t={t} accent={accent} x={x} y={y} s={s} />;
    case 'windturbine': return <WindTurbineProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'smartwatch': return <SmartWatch t={t} accent={accent} x={x} y={y} s={s} />;
    case 'iceshelf': return <IceShelfProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'carwash': return <CarWashArch t={t} accent={accent} x={x} y={y} s={s} />;
    case 'superrack': return <SuperRack t={t} accent={accent} x={x} y={y} s={s} />;
    case 'keylock': return <KeyLock t={t} accent={accent} x={x} y={y} s={s} />;
    case 'telegraph': return <Telegraph t={t} accent={accent} x={x} y={y} s={s} />;
    case 'morsedots': return <MorseDots t={t} accent={accent} x={x} y={y} s={s} />;
    case 'fiberline': return <FiberLine t={t} accent={accent} x={x} y={y} s={s} />;
    case 'megachip': return <MegaChip t={t} accent={accent} x={x} y={y} s={s} />;
    case 'fingergrid': return <FingerGrid t={t} accent={accent} x={x} y={y} s={s} />;
    case 'cloudrack': return <CloudRack t={t} accent={accent} x={x} y={y} s={s} />;
    case 'hydrant': return <FireHydrantProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'glass': return <WaterGlass t={t} accent={accent} x={x} y={y} s={s} />;
    case 'railgun': return <RailgunProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'plane': return <PaperPlaneProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'pool': return <PoolProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'charger': return <LaptopChargerProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'frochip': return <FrozenChipProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'flake': return <SnowflakeProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'thermo': return <ThermometerProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'spectro': return <SpectroProp t={t} accent={accent} x={x} y={y} s={s} />;
    case 'note': return <SoundNoteProp t={t} accent={accent} x={x} y={y} s={s} />;
  }
};

/* ------------------------------------------------------------------ */
/* 2026-12-22 art families (10 new families)                           */
/* ------------------------------------------------------------------ */
const DEC23: Record<string, Record<string, [DecProp, number, number, number][]>> = (() => {
  const mk = (hero: DecProp, s: DecProp[]): Record<string, [DecProp, number, number, number][]> => {
    const L: [DecProp, number, number, number][][] = [
      [[hero, 400, 1010, 0.95], [s[0], 790, 980, 0.62], [s[1], 560, 810, 0.45]],
      [[hero, 540, 1000, 1.0], [s[2], 800, 830, 0.5]],
      [[hero, 380, 1010, 0.85], [s[3], 780, 1000, 0.62], [s[4], 570, 840, 0.45]],
      [[hero, 420, 1000, 0.9], [s[5], 800, 900, 0.55], [s[6], 800, 1140, 0.45]],
      [[hero, 380, 1010, 0.82], [s[7], 780, 980, 0.65], [s[0], 280, 860, 0.42]],
      [[hero, 420, 1000, 0.88], [s[1], 790, 900, 0.55], [s[2], 790, 1130, 0.45]],
      [[hero, 400, 1000, 0.85], [s[3], 780, 1000, 0.6], [s[4], 280, 860, 0.42]],
      [[hero, 520, 1000, 0.95], [s[5], 800, 900, 0.5], [s[6], 280, 880, 0.42]],
    ];
    const keys = ['hook', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'deadpan'];
    const out: Record<string, [DecProp, number, number, number][]> = {};
    keys.forEach((k, i) => {
      out[k] = L[i];
    });
    return out;
  };
  return {
    hydrant: mk('hydrant', ['glass', 'droplet', 'speedo', 'warning', 'arrow', 'clock', 'factory', 'house']),
    hydrantfix: mk('glass', ['droplet', 'check', 'clock', 'house', 'sparkle', 'cross', 'hydrant', 'arrow']),
    railgun: mk('railgun', ['plane', 'bolt', 'speedo', 'arrow', 'warning', 'clock', 'factory', 'sparkle']),
    railgunfix: mk('plane', ['hands', 'speedo', 'check', 'clock', 'sparkle', 'cross', 'railgun', 'house']),
    poolheat: mk('pool', ['charger', 'thermo', 'clock', 'arrow', 'warning', 'droplet', 'factory', 'house']),
    poolfix: mk('pool', ['sun', 'check', 'clock', 'sparkle', 'house', 'thermo', 'socket', 'arrow']),
    zerocomp: mk('frochip', ['flake', 'thermo', 'bolt', 'clock', 'arrow', 'warning', 'server', 'sparkle']),
    zerofix: mk('server', ['flake', 'fan', 'clock', 'check', 'warning', 'socket', 'arrow', 'sparkle']),
    audiomatch: mk('spectro', ['note', 'phone', 'wave', 'clock', 'arrow', 'sparkle', 'check', 'warning']),
    audiofix: mk('phone', ['spectro', 'note', 'check', 'clock', 'sparkle', 'wave', 'cross', 'arrow']),
  };
})();
const Dec23Art: React.FC<{art: string; variant: string; t: number; accent: string}> = ({art, variant, t, accent}) => {
  const fam = DEC23[art];
  const items = fam?.[variant] || fam?.[Object.keys(fam || {})[0]] || [];
  return <G>{items.map(([name, x, y, s], i) => <React.Fragment key={i}>{renderDecProp(name, t, accent, x, y, s)}</React.Fragment>)}</G>;
};


/* ------------------------------------------------------------------ */
/* 2026-12-19-v3 art families (15 new families)                        */
/* ------------------------------------------------------------------ */
const DEC22: Record<string, Record<string, [DecProp, number, number, number][]>> = (() => {
  const mk = (hero: DecProp, s: DecProp[]): Record<string, [DecProp, number, number, number][]> => {
    const L: [DecProp, number, number, number][][] = [
      [[hero, 400, 1010, 0.95], [s[0], 790, 980, 0.62], [s[1], 560, 810, 0.45]],
      [[hero, 540, 1000, 1.0], [s[2], 800, 830, 0.5]],
      [[hero, 380, 1010, 0.85], [s[3], 780, 1000, 0.62], [s[4], 570, 840, 0.45]],
      [[hero, 420, 1000, 0.9], [s[5], 800, 900, 0.55], [s[6], 800, 1140, 0.45]],
      [[hero, 380, 1010, 0.82], [s[7], 780, 980, 0.65], [s[0], 280, 860, 0.42]],
      [[hero, 420, 1000, 0.88], [s[1], 790, 900, 0.55], [s[2], 790, 1130, 0.45]],
      [[hero, 400, 1000, 0.85], [s[3], 780, 1000, 0.6], [s[4], 280, 860, 0.42]],
      [[hero, 520, 1000, 0.95], [s[5], 800, 900, 0.5], [s[6], 280, 880, 0.42]],
    ];
    const keys = ['hook', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'deadpan'];
    const out: Record<string, [DecProp, number, number, number][]> = {};
    keys.forEach((k, i) => {
      out[k] = L[i];
    });
    return out;
  };
  return {
    wifisat: mk('orbitrouter', ['satellite', 'wifi', 'dish', 'bolt', 'arrow', 'sparkle', 'clock', 'router']),
    wififix: mk('router', ['wifi', 'house', 'cable', 'phone', 'check', 'arrow', 'sparkle', 'clock']),
    windfarm: mk('windturbine', ['smartwatch', 'house', 'bolt', 'arrow', 'sparkle', 'clock', 'factory', 'cable']),
    windwatch: mk('smartwatch', ['socket', 'cord', 'clock', 'check', 'sparkle', 'bolt', 'sun', 'house']),
    arctic: mk('iceshelf', ['phone', 'warning', 'droplet', 'arrow', 'sparkle', 'clock', 'sun', 'cross']),
    arcticfix: mk('phone', ['fan', 'droplet', 'clock', 'check', 'sparkle', 'warning', 'bolt', 'house']),
    carwash: mk('carwash', ['phone', 'warning', 'droplet', 'bolt', 'cross', 'sparkle', 'clock', 'arrow']),
    carwashfix: mk('phone', ['droplet', 'sparkle', 'check', 'clock', 'shield', 'cross', 'arrow', 'house']),
    password: mk('superrack', ['keylock', 'bolt', 'clock', 'shield', 'arrow', 'sparkle', 'warning', 'chip']),
    passfix: mk('keylock', ['shield', 'check', 'clock', 'chip', 'sparkle', 'arrow', 'warning', 'house']),
    morse: mk('telegraph', ['morsedots', 'wave', 'clock', 'bolt', 'arrow', 'sparkle', 'cross', 'phone']),
    instant: mk('fiberline', ['clock', 'globe', 'speedo', 'bolt', 'arrow', 'sparkle', 'warning', 'house']),
    megacomputer: mk('megachip', ['bolt', 'fan', 'clock', 'speedo', 'arrow', 'sparkle', 'warning', 'server']),
    fingerprint: mk('fingergrid', ['finger', 'chip', 'check', 'clock', 'shield', 'sparkle', 'warning', 'phone']),
    cloudwhere: mk('cloudrack', ['server', 'cloud', 'globe', 'cable', 'bolt', 'arrow', 'sparkle', 'clock']),
  };
})();
const Dec22Art: React.FC<{art: string; variant: string; t: number; accent: string}> = ({art, variant, t, accent}) => {
  const fam = DEC22[art];
  const items = fam?.[variant] || fam?.[Object.keys(fam || {})[0]] || [];
  return <G>{items.map(([name, x, y, s], i) => <React.Fragment key={i}>{renderDecProp(name, t, accent, x, y, s)}</React.Fragment>)}</G>;
};

/* ------------------------------------------------------------------ */
/* 2026-12-21 art families (data-driven layouts)                       */
/* ------------------------------------------------------------------ */
const DEC21: Record<string, Record<string, [DecProp, number, number, number][]>> = {
  hydrodam: {
    hook: [['dam', 400, 1000, 0.92], ['phone', 790, 1080, 0.65], ['bolt', 790, 820, 0.5]],
    math: [['dam', 360, 1010, 0.75], ['phone', 780, 940, 0.62], ['arrow', 560, 900, 0.5]],
    flow: [['dam', 460, 1020, 0.9], ['droplet', 800, 860, 0.5], ['fan', 800, 1120, 0.55]],
    battery: [['battery', 420, 1010, 0.95], ['dam', 800, 1060, 0.55], ['clock', 280, 860, 0.55]],
    limit: [['phone', 420, 1010, 0.9], ['warning', 780, 900, 0.6], ['bolt', 800, 1120, 0.5]],
    homes: [['dam', 360, 1030, 0.7], ['house', 700, 1040, 0.6], ['house', 850, 1040, 0.6], ['sparkle', 560, 840, 0.5]],
    grid: [['globe', 420, 1020, 0.85], ['factory', 780, 1020, 0.62], ['bolt', 280, 900, 0.5]],
    deadpan: [['phone', 420, 1000, 0.85], ['dam', 780, 1060, 0.55], ['clock', 280, 860, 0.5]],
  },
  jetlaptop: {
    hook: [['jet', 400, 1000, 0.8], ['fan', 800, 1020, 0.7], ['warning', 560, 840, 0.5]],
    engine: [['jet', 540, 1000, 0.95], ['speedo', 800, 820, 0.55]],
    fan: [['fan', 420, 1010, 0.85], ['jet', 800, 1060, 0.6], ['arrow', 620, 860, 0.5]],
    heat: [['chip', 420, 1010, 0.8], ['sparkle', 780, 880, 0.5], ['bolt', 780, 1120, 0.5]],
    speed: [['jet', 420, 1000, 0.7], ['speedo', 800, 960, 0.7]],
    catch: [['jet', 380, 1020, 0.72], ['warning', 780, 900, 0.6], ['sun', 800, 1120, 0.55]],
    works: [['fan', 420, 1000, 0.8], ['chip', 780, 980, 0.62], ['droplet', 780, 1160, 0.45]],
    deadpan: [['fan', 420, 1010, 0.8], ['jet', 800, 1080, 0.5], ['clock', 280, 860, 0.5]],
  },
  dialup: {
    hook: [['modem', 420, 1020, 0.85], ['clock', 800, 960, 0.7], ['phone', 800, 1160, 0.5]],
    speed: [['modem', 540, 1000, 1.0], ['speedo', 800, 820, 0.55]],
    movie: [['holo', 420, 1000, 0.85], ['modem', 780, 1060, 0.55]],
    math: [['modem', 380, 1020, 0.8], ['clock', 780, 960, 0.75]],
    dvd: [['page', 420, 1000, 0.85], ['clock', 800, 900, 0.55], ['modem', 800, 1140, 0.45]],
    today: [['cable', 400, 1020, 0.8], ['globe', 780, 1000, 0.65], ['bolt', 540, 840, 0.5]],
    mobile: [['satellite', 420, 980, 0.8], ['phone', 800, 1080, 0.62], ['wifi', 800, 860, 0.45]],
    deadpan: [['modem', 420, 1020, 0.8], ['globe', 800, 1040, 0.55], ['clock', 280, 860, 0.5]],
  },
  powergrid: {
    hook: [['globe', 380, 1020, 0.85], ['led', 780, 1000, 0.75], ['bolt', 560, 840, 0.5]],
    grid: [['factory', 420, 1020, 0.82], ['bolt', 780, 900, 0.62], ['cable', 600, 1140, 0.55]],
    led: [['led', 540, 1000, 1.05], ['sparkle', 790, 860, 0.55]],
    math: [['led', 400, 1000, 0.8], ['factory', 780, 1040, 0.62], ['arrow', 580, 880, 0.5]],
    flow: [['bolt', 420, 1000, 0.8], ['factory', 780, 1040, 0.62], ['speedo', 280, 860, 0.5]],
    balance: [['wave', 420, 1000, 0.8], ['clock', 780, 940, 0.65], ['bolt', 780, 1140, 0.45]],
    means: [['led', 420, 1020, 0.8], ['globe', 780, 1040, 0.58], ['droplet', 280, 880, 0.45]],
    deadpan: [['led', 420, 1020, 0.8], ['socket', 800, 1040, 0.62], ['check', 280, 880, 0.45]],
  },
  pizza: {
    hook: [['pizza', 400, 1040, 0.95], ['laser', 760, 900, 0.75], ['sparkle', 800, 780, 0.4]],
    cutter: [['laser', 420, 960, 0.85], ['factory', 800, 1060, 0.62], ['bolt', 620, 820, 0.5]],
    pizza: [['pizza', 540, 1040, 1.0], ['laser', 800, 800, 0.55]],
    beam: [['laser', 400, 940, 0.75], ['pizza', 720, 1120, 0.8], ['droplet', 280, 860, 0.45]],
    catch: [['pizza', 380, 1080, 0.75], ['warning', 780, 900, 0.62], ['cross', 800, 1120, 0.45]],
    speed: [['laser', 400, 960, 0.8], ['speedo', 780, 980, 0.7]],
    real: [['pizza', 400, 1040, 0.8], ['check', 800, 900, 0.5], ['clock', 800, 1120, 0.5]],
    deadpan: [['pizza', 420, 1040, 0.85], ['cross', 800, 1020, 0.62], ['clock', 280, 860, 0.5]],
  },
  arcfurnace: {
    hook: [['furnace', 400, 1010, 0.95], ['egg', 800, 980, 0.7], ['warning', 560, 820, 0.5]],
    furnace: [['furnace', 540, 1000, 1.0], ['speedo', 800, 820, 0.5]],
    eggcook: [['egg', 420, 1000, 0.95], ['furnace', 800, 1060, 0.55], ['clock', 280, 860, 0.5]],
    tooClose: [['furnace', 380, 1010, 0.78], ['egg', 760, 1040, 0.62], ['cross', 800, 820, 0.5]],
    energy: [['furnace', 400, 1010, 0.82], ['bolt', 780, 900, 0.6], ['socket', 780, 1120, 0.55]],
    steel: [['furnace', 420, 1000, 0.85], ['factory', 800, 1030, 0.6], ['arrow', 600, 860, 0.5]],
    works: [['egg', 420, 1000, 0.85], ['socket', 780, 980, 0.6], ['clock', 280, 880, 0.5]],
    deadpan: [['egg', 540, 1000, 0.95], ['furnace', 800, 1080, 0.5], ['check', 280, 880, 0.5]],
  },
  punchcards: {
    hook: [['card', 400, 1020, 0.9], ['phone', 760, 1020, 0.62], ['arrow', 570, 840, 0.5]],
    card: [['card', 540, 1000, 1.05], ['sparkle', 800, 820, 0.5]],
    phone: [['phone', 420, 1000, 0.9], ['card', 800, 1060, 0.55]],
    stack: [['card', 380, 1120, 0.62], ['card', 540, 1090, 0.62], ['card', 700, 1060, 0.62], ['globe', 540, 820, 0.55]],
    boxes: [['card', 400, 1000, 0.8], ['factory', 780, 1020, 0.62], ['arrow', 580, 860, 0.5]],
    old: [['card', 420, 1000, 0.85], ['clock', 780, 980, 0.65], ['chip', 280, 880, 0.45]],
    today: [['cloud', 420, 1000, 0.85], ['phone', 760, 1060, 0.6], ['bolt', 580, 820, 0.5]],
    deadpan: [['card', 420, 1020, 0.85], ['cloud', 800, 1020, 0.6], ['clock', 280, 860, 0.45]],
  },
  voyager: {
    hook: [['voyager', 420, 1000, 0.95], ['phone', 800, 1040, 0.62], ['clock', 800, 820, 0.5]],
    distance: [['voyager', 380, 1000, 0.85], ['globe', 780, 1040, 0.6], ['arrow', 570, 840, 0.55]],
    rate: [['dish', 420, 1000, 0.85], ['wave', 800, 900, 0.55], ['clock', 800, 1140, 0.45]],
    math: [['voyager', 380, 1000, 0.8], ['clock', 780, 960, 0.75]],
    roundtrip: [['globe', 380, 1030, 0.78], ['voyager', 760, 960, 0.62], ['clock', 560, 860, 0.5]],
    power: [['bolt', 420, 1000, 0.75], ['dish', 780, 1010, 0.62], ['sparkle', 560, 840, 0.45]],
    probe: [['voyager', 540, 1000, 1.0], ['battery', 800, 860, 0.5]],
    deadpan: [['phone', 420, 1000, 0.85], ['voyager', 800, 1020, 0.55], ['clock', 280, 860, 0.5]],
  },
  photonic: {
    hook: [['prism', 420, 1000, 0.9], ['bolt', 800, 860, 0.5], ['sparkle', 800, 1140, 0.45]],
    light: [['wave', 420, 1000, 0.8], ['speedo', 780, 980, 0.7]],
    chip: [['prism', 540, 1000, 1.0], ['sparkle', 800, 820, 0.45]],
    power: [['server', 420, 1020, 0.8], ['globe', 800, 1000, 0.55], ['bolt', 280, 860, 0.45]],
    heat: [['chip', 420, 1010, 0.8], ['sparkle', 800, 900, 0.5], ['fan', 800, 1120, 0.5]],
    ibm: [['prism', 400, 1000, 0.78], ['factory', 780, 1040, 0.6], ['arrow', 580, 840, 0.5]],
    catch: [['prism', 380, 1000, 0.75], ['chip', 760, 1040, 0.6], ['warning', 560, 820, 0.5]],
    deadpan: [['prism', 420, 1000, 0.8], ['chip', 800, 1020, 0.58], ['check', 280, 860, 0.45]],
  },
  downyear: {
    hook: [['tearcable', 420, 1000, 0.9], ['globe', 800, 1020, 0.55], ['warning', 560, 820, 0.5]],
    users: [['globe', 420, 1020, 0.85], ['phone', 800, 1040, 0.55], ['clock', 280, 860, 0.45]],
    banner: [['tearcable', 400, 960, 0.8], ['clock', 780, 960, 0.7]],
    cost: [['tearcable', 380, 980, 0.78], ['bolt', 780, 900, 0.55], ['arrow', 580, 840, 0.5]],
    money: [['factory', 380, 1020, 0.78], ['globe', 780, 1040, 0.55], ['bolt', 280, 860, 0.45]],
    labs: [['house', 380, 1020, 0.7], ['globe', 760, 1020, 0.55], ['clock', 560, 820, 0.45]],
    cash: [['factory', 380, 1020, 0.75], ['satellite', 800, 960, 0.62], ['check', 560, 840, 0.45]],
    deadpan: [['globe', 420, 1020, 0.8], ['clock', 800, 960, 0.62], ['check', 280, 860, 0.45]],
  },
  taste: {
    hook: [['taste', 420, 1000, 0.95], ['sparkle', 800, 860, 0.5], ['wave', 800, 1140, 0.5]],
    device: [['taste', 540, 1000, 1.0], ['droplet', 800, 820, 0.42]],
    work: [['taste', 380, 1000, 0.8], ['chip', 780, 960, 0.62], ['wave', 560, 840, 0.5]],
    test: [['taste', 380, 1000, 0.8], ['finger', 780, 960, 0.62], ['check', 800, 1160, 0.45]],
    speed: [['taste', 400, 1000, 0.82], ['clock', 780, 960, 0.7]],
    limits: [['taste', 380, 1000, 0.8], ['warning', 780, 900, 0.55], ['cross', 780, 1120, 0.45]],
    uses: [['taste', 380, 1000, 0.8], ['holo', 800, 980, 0.62], ['sparkle', 280, 860, 0.45]],
    deadpan: [['taste', 520, 1000, 0.92], ['check', 800, 880, 0.5], ['sparkle', 280, 880, 0.45]],
  },
  curfew: {
    hook: [['moon', 420, 1000, 0.95], ['clock', 780, 980, 0.72], ['wifi', 800, 1200, 0.5]],
    peak: [['moon', 380, 1020, 0.85], ['clock', 780, 960, 0.7]],
    sleep: [['moon', 400, 1000, 0.85], ['clock', 780, 1000, 0.65], ['wave', 280, 860, 0.45]],
    beds: [['moon', 380, 1000, 0.82], ['phone', 780, 1060, 0.62], ['clock', 560, 840, 0.45]],
    breaks: [['moon', 380, 1000, 0.8], ['factory', 780, 1040, 0.62], ['warning', 560, 820, 0.45]],
    korea: [['moon', 380, 1000, 0.8], ['clock', 780, 980, 0.68], ['sparkle', 280, 860, 0.45]],
    fix: [['moon', 380, 1000, 0.75], ['router', 780, 1020, 0.7], ['check', 560, 840, 0.45]],
    deadpan: [['moon', 420, 1000, 0.82], ['phone', 800, 1040, 0.58], ['clock', 280, 860, 0.45]],
  },
  noisecancel: {
    hook: [['headphones', 420, 1000, 0.95], ['wave', 800, 1020, 0.55], ['warning', 560, 820, 0.42]],
    anti: [['headphones', 380, 1000, 0.8], ['wave', 780, 980, 0.62], ['arrow', 580, 840, 0.5]],
    cancel: [['headphones', 380, 1000, 0.8], ['wave', 780, 980, 0.62], ['check', 560, 820, 0.45]],
    speed: [['headphones', 380, 1000, 0.78], ['speedo', 780, 980, 0.68]],
    low: [['headphones', 380, 1000, 0.8], ['wave', 780, 1000, 0.6], ['check', 560, 820, 0.45]],
    high: [['headphones', 380, 1000, 0.8], ['wave', 780, 1000, 0.6], ['cross', 560, 820, 0.45]],
    delay: [['headphones', 380, 1000, 0.8], ['clock', 780, 980, 0.7]],
    deadpan: [['headphones', 420, 1000, 0.85], ['wave', 800, 1020, 0.5], ['check', 280, 860, 0.45]],
  },
  ereader: {
    hook: [['ereader', 420, 1000, 0.95], ['sparkle', 800, 860, 0.55], ['battery', 800, 1120, 0.5]],
    capsule: [['ereader', 380, 1000, 0.85], ['droplet', 780, 920, 0.55], ['droplet', 800, 1120, 0.45]],
    charge: [['ereader', 380, 1000, 0.82], ['bolt', 780, 900, 0.55], ['arrow', 580, 840, 0.45]],
    hold: [['ereader', 420, 1000, 0.88], ['battery', 800, 880, 0.55], ['clock', 800, 1120, 0.45]],
    ppi: [['ereader', 380, 1000, 0.85], ['sparkle', 780, 920, 0.5], ['finger', 780, 1140, 0.55]],
    refresh: [['ereader', 380, 1000, 0.82], ['clock', 780, 980, 0.7]],
    contrast: [['ereader', 380, 1000, 0.82], ['sun', 780, 950, 0.6]],
    deadpan: [['ereader', 420, 1000, 0.9], ['page', 800, 1020, 0.55], ['check', 280, 860, 0.45]],
  },
  qrcode: {
    hook: [['qrcode', 420, 1000, 0.95], ['phone', 800, 1020, 0.55], ['sparkle', 560, 820, 0.45]],
    birth: [['qrcode', 380, 1000, 0.85], ['factory', 780, 1040, 0.6], ['clock', 560, 820, 0.45]],
    grid: [['qrcode', 380, 1000, 0.82], ['chip', 780, 1000, 0.58], ['arrow', 580, 840, 0.45]],
    finder: [['qrcode', 420, 1000, 0.9], ['finger', 800, 1020, 0.55], ['check', 560, 820, 0.42]],
    error: [['qrcode', 380, 1000, 0.85], ['shield', 780, 980, 0.62], ['droplet', 280, 860, 0.45]],
    capacity: [['qrcode', 380, 1000, 0.82], ['page', 780, 1000, 0.58], ['speedo', 280, 860, 0.45]],
    why: [['qrcode', 380, 1000, 0.82], ['wave', 780, 980, 0.58], ['phone', 780, 1160, 0.45]],
    deadpan: [['qrcode', 420, 1000, 0.88], ['check', 800, 900, 0.5], ['sparkle', 280, 880, 0.45]],
  },
};
const Dec21Art: React.FC<{art: string; variant: string; t: number; accent: string}> = ({art, variant, t, accent}) => {
  const fam = DEC21[art];
  const items = fam?.[variant] || fam?.[Object.keys(fam || {})[0]] || [];
  return <G>{items.map(([name, x, y, s], i) => <React.Fragment key={i}>{renderDecProp(name, t, accent, x, y, s)}</React.Fragment>)}</G>;
};
const Dec20Art: React.FC<{art: string; variant: string; t: number; accent: string}> = ({art, variant, t, accent}) => {
  const fam = DEC20[art];
  const items = fam?.[variant] || fam?.[Object.keys(fam || {})[0]] || [];
  return <G>{items.map(([name, x, y, s], i) => <React.Fragment key={i}>{renderDecProp(name, t, accent, x, y, s)}</React.Fragment>)}</G>;
};

export const CartoonArt: React.FC<{art: string; variant: string; t: number; accent: string}> = ({art, variant, t, accent}) => {
  if (DEC24[art]) return <Dec24Art art={art} variant={variant} t={t} accent={accent} />;
  if (DEC20[art]) return <Dec20Art art={art} variant={variant} t={t} accent={accent} />;
  if (DEC21[art]) return <Dec21Art art={art} variant={variant} t={t} accent={accent} />;
  if (DEC22[art]) return <Dec22Art art={art} variant={variant} t={t} accent={accent} />;
  if (DEC23[art]) return <Dec23Art art={art} variant={variant} t={t} accent={accent} />;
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
        <WindTurbineProp t={t} accent={accent} x={400} y={980} s={0.85} />
        <WindTurbineProp t={t} accent={accent} x={700} y={1020} s={0.7} />
        <Watch t={t} accent={accent} x={800} y={1200} s={0.45} />
      </G>
    );
  }
  if (variant === 'turbine') {
    return (
      <G>
        <WindTurbineProp t={t} accent={accent} x={520} y={1000} s={1.0} />
        <Bolt t={t} accent={accent} x={800} y={840} s={0.6} />
      </G>
    );
  }
  if (variant === 'math') {
    return (
      <G>
        <WindTurbineProp t={t} accent={accent} x={360} y={1000} s={0.8} />
        <Watch t={t} accent={accent} x={700} y={1040} s={0.8} />
        <Clock t={t} accent={accent} x={700} y={780} s={0.5} />
      </G>
    );
  }
  if (variant === 'deadpan') {
    return (
      <G>
        <Watch t={t} accent={accent} x={520} y={1000} s={0.95} />
        <WindTurbineProp t={t} accent={accent} x={800} y={1060} s={0.5} />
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
        <WindTurbineProp t={t} accent={accent} x={300} y={1050} s={0.62} />
        <WindTurbineProp t={t} accent={accent} x={540} y={980} s={0.85} />
        <WindTurbineProp t={t} accent={accent} x={780} y={1050} s={0.62} />
        <Cloud t={t} accent={accent} x={300} y={780} s={0.55} />
      </G>
    );
  }
  return (
    <G>
      <WindTurbineProp t={t} accent={accent} x={360} y={1000} s={0.82} />
      <Factory t={t} accent={accent} x={720} y={1040} s={0.72} />
      <Cable t={t} accent={accent} x={540} y={1120} s={0.65} />
    </G>
  );
};

const ArcticArt: React.FC<ArtProps> = ({t, accent, variant}) => {
  if (variant === 'ice') {
    return (
      <G>
        <IceShelfProp t={t} accent={accent} x={540} y={1100} s={0.95} />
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
        <IceShelfProp t={t} accent={accent} x={520} y={1080} s={0.95} />
        <Globe t={t} accent={accent} x={780} y={800} s={0.5} />
      </G>
    );
  }
  if (variant === 'risks') {
    return (
      <G>
        <IceShelfProp t={t} accent={accent} x={540} y={1120} s={0.9} />
        <Penguin t={t} accent={accent} x={300} y={900} s={0.6} />
        <Warning t={t} accent={accent} x={780} y={860} s={0.55} />
      </G>
    );
  }
  if (variant === 'deadpan') {
    return (
      <G>
        <Phone t={t} accent={accent} x={520} y={1000} s={0.95} />
        <IceShelfProp t={t} accent={accent} x={800} y={1140} s={0.5} />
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
        <CarWashArch t={t} accent={accent} x={540} y={1000} s={0.95} />
        <Phone t={t} accent={accent} x={540} y={1080} s={0.55} />
      </G>
    );
  }
  if (variant === 'brushes') {
    return (
      <G>
        <CarWashArch t={t} accent={accent} x={520} y={1020} s={0.95} />
        <Warning t={t} accent={accent} x={800} y={820} s={0.55} />
      </G>
    );
  }
  if (variant === 'jets') {
    return (
      <G>
        <CarWashArch t={t} accent={accent} x={520} y={1020} s={0.95} />
        <Droplet t={t} accent={accent} x={800} y={840} s={0.55} />
      </G>
    );
  }
  if (variant === 'soap') {
    return (
      <G>
        <CarWashArch t={t} accent={accent} x={540} y={1020} s={0.95} />
        <Droplet t={t} accent={accent} x={300} y={860} s={0.55} />
        <Warning t={t} accent={accent} x={800} y={860} s={0.5} />
      </G>
    );
  }
  if (variant === 'deadpan') {
    return (
      <G>
        <Phone t={t} accent={accent} x={520} y={1000} s={0.95} />
        <CarWashArch t={t} accent={accent} x={800} y={1140} s={0.5} />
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
