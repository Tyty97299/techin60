/**
 * World builders for the "In this town..." story sets + blocky Roblox-style
 * bobble-head characters. Every builder is deterministic in (scene, t): the
 * same frame always produces the same geometry, so Remotion and the sanity
 * checker agree.
 */
import {SceneCtx, clamp01, easeOut, type V3} from './model';
import type {Palette} from '../theme';
import type {Story3DScene, StoryCastDef, StoryFace, StoryPose} from '../types';

type Props = Record<string, number | string | boolean>;
const num = (p: Props, k: string, d = 0) => (typeof p[k] === 'number' ? (p[k] as number) : d);
const str = (p: Props, k: string, d = '') => (typeof p[k] === 'string' ? (p[k] as string) : d);
const bool = (p: Props, k: string, d = false) => (typeof p[k] === 'boolean' ? (p[k] as boolean) : d);
const mixN = (a: number, b: number, k: number) => a + (b - a) * clamp01(k);

/* ------------------------------------------------------------------ */
/* Characters                                                          */
/* ------------------------------------------------------------------ */

type LookDef = {
  skin: string;
  hair: string;
  top: string;
  pants: string;
  shoe: string;
  trim?: string;
  hood?: boolean;
  coat?: boolean; // long coat / dress
  longHair?: boolean;
  bun?: boolean;
  cap?: boolean;
  capColor?: string;
  glasses?: boolean;
  chefHat?: boolean;
  topHat?: boolean;
  apron?: boolean;
  apronColor?: string;
  sash?: string;
  emblem?: string;
  satchel?: string;
};

export const LOOKS: Record<string, LookDef> = {
  hero: {skin: '#F0BE94', hair: '#2A2030', top: '#E33A3F', trim: '#F26A6A', pants: '#2C57A6', shoe: '#151A2A', hood: true, cap: true, capColor: '#FFD34D', emblem: '#FFE066'},
  friend: {skin: '#9C6A46', hair: '#1F1612', top: '#2BB8A8', trim: '#65DED0', pants: '#2B2E3F', shoe: '#EDEFF7', hood: true},
  girl: {skin: '#F4CBA9', hair: '#5B3B29', top: '#3F63CC', trim: '#7C9BF0', pants: '#28304A', shoe: '#F1F2F8', hood: true, longHair: true},
  mum: {skin: '#E8B58E', hair: '#3B2A22', top: '#7B4FAE', trim: '#A47BD6', pants: '#2C2F42', shoe: '#221C2B', bun: true},
  elder: {skin: '#D8AF8B', hair: '#D7DBE6', top: '#5E6878', trim: '#8F9BB0', pants: '#363B4A', shoe: '#20232D', glasses: true},
  kid: {skin: '#E9B98F', hair: '#3A2A1D', top: '#E2A23B', trim: '#F6C56C', pants: '#2E3B5E', shoe: '#F0F0F5'},
  guard: {skin: '#E4BA92', hair: '#231D1E', top: '#E8ECF5', trim: '#C9A23F', pants: '#2B3042', shoe: '#141B2A', cap: true},
  clerk: {skin: '#E4BA92', hair: '#3A2C24', top: '#C4922F', trim: '#FFD470', pants: '#2B3042', shoe: '#1A1D28', cap: true},
  mover: {skin: '#C08A62', hair: '#201916', top: '#3A7A6A', trim: '#58A08C', pants: '#31364A', shoe: '#1A1D28', cap: true},
  redcoat: {skin: '#F4D0B4', hair: '#1B1418', top: '#E3263C', trim: '#FF7A88', pants: '#2A1B22', shoe: '#E3263C', longHair: true, coat: true},
  pale: {skin: '#E8DCE8', hair: '#15121C', top: '#EEF0F8', trim: '#FFFFFF', pants: '#DDE2EF', shoe: '#DDE2EF', longHair: true, coat: true},
  june: {skin: '#F1C6A4', hair: '#6A3B24', top: '#D9A441', trim: '#FFD36A', pants: '#3A2F2A', shoe: '#241B18', longHair: true, coat: true},
  leo: {skin: '#C98E62', hair: '#3A2A1D', top: '#F28C28', trim: '#FFC15E', pants: '#2B2E3F', shoe: '#F2F2F7', hood: true},
  mia: {skin: '#F1C3A0', hair: '#5A3424', top: '#4FC3A1', trim: '#8BE0C8', pants: '#2B3046', shoe: '#F1F2F8', longHair: true},
  conductor: {skin: '#D8AF8B', hair: '#2A2420', top: '#1F2A4A', trim: '#E8C36A', pants: '#161C2E', shoe: '#0E1220', cap: true, coat: true},
  photographer: {skin: '#E8B58E', hair: '#3A2420', top: '#F4E3C3', trim: '#D94F45', pants: '#2C3048', shoe: '#241C22', cap: true},
  driver: {skin: '#C98E62', hair: '#1F1A1A', top: '#2EC4C9', trim: '#FFE066', pants: '#1F2440', shoe: '#0F1424', cap: true},
  waitress: {skin: '#F1C6A4', hair: '#5A2A2A', top: '#FF86B0', trim: '#FFF0F4', pants: '#2B2B44', shoe: '#F4F4FA', bun: true},
  librarian: {skin: '#E4BA92', hair: '#C9CBD6', top: '#2E6B55', trim: '#F4C95D', pants: '#22302E', shoe: '#1A1A1E', bun: true, glasses: true},
  baker: {skin: '#F1C6A4', hair: '#5A3424', top: '#F4F1E8', trim: '#E8C36A', pants: '#4A4F63', shoe: '#2A2020', chefHat: true, apron: true, bun: true},
  mailman: {skin: '#C98E62', hair: '#2A201C', top: '#3F63CC', trim: '#FFD34D', pants: '#28304A', shoe: '#171B2A', cap: true, capColor: '#2E4AA8', satchel: '#8A5A32'},
  grandma: {skin: '#E8C3A2', hair: '#D7DBE6', top: '#8B5E83', trim: '#E7B8D8', pants: '#3A3A4E', shoe: '#2A2028', bun: true, glasses: true, longHair: false},
  mayor: {skin: '#E4BA92', hair: '#BFC3CF', top: '#2B2B3A', trim: '#E8C36A', pants: '#1E1E2A', shoe: '#111118', topHat: true, sash: '#E8C36A'},
  teacher: {skin: '#F1C6A4', hair: '#6A3B24', top: '#4C8A6A', trim: '#F0D58A', pants: '#2E3548', shoe: '#221C2B', bun: true, glasses: true, coat: true},
  teddy: {skin: '#B07A48', hair: '#6E4424', top: '#C08A55', trim: '#E3B37A', pants: '#8A5A32', shoe: '#5E3A1E'},
  dad: {skin: '#E3B088', hair: '#2B2320', top: '#2F6BB5', trim: '#6FA0E0', pants: '#2B2E3F', shoe: '#161A26'},
  mumYellow: {skin: '#E8B58E', hair: '#3B2A22', top: '#C99A2E', trim: '#F4C430', pants: '#2C2F42', shoe: '#221C2B', bun: true, apron: true, apronColor: '#FFD23F'},
  lily: {skin: '#F4CBA9', hair: '#7A4A2A', top: '#E86FA8', trim: '#FFA6CC', pants: '#28304A', shoe: '#F1F2F8', longHair: true},
  rose: {skin: '#F1C6A4', hair: '#4A2A20', top: '#2E9E8E', trim: '#7FE0D0', pants: '#2E3048', shoe: '#EDEFF7', longHair: true},
};

/** Optional world-text sign board on the back wall (reads the rule with the sound off). */
const signBoard = (ctx: SceneCtx, props: Props, pal: Palette, x: number, y: number, z: number, w: number, def = '') => {
  const txt = str(props, 'signText', def);
  if (!txt) return;
  ctx.box({x, y, z: z - 0.06, w: w + 0.34, h: 0.62, d: 0.1, color: '#0C1628'});
  ctx.box({x, y: y + 0.31, z, w: w + 0.46, h: 0.07, d: 0.12, color: pal.accent, emissive: true});
  ctx.box({x, y: y - 0.31, z, w: w + 0.46, h: 0.07, d: 0.12, color: pal.accent, emissive: true});
  ctx.text([x, y - 0.01, z + 0.06], txt, {size: Math.min(0.26, (w * 0.94) / Math.max(6, txt.length)), fill: pal.accent, weight: 900, family: 'display', anchor: 'middle', depth: 1.05});
};

const defaultFace = (pose: StoryPose): StoryFace => {
  switch (pose) {
    case 'shock':
      return 'shock';
    case 'scared':
    case 'crouch':
      return 'fear';
    case 'point':
      return 'sly';
    case 'press':
      return 'blank';
    case 'run':
      return 'scared';
    default:
      return 'happy';
  }
};

type ArmAngles = {rx: number; rz: number; bend: number};

/** Local arm-chain vector: rotate [0,-len,0] by rotZ (side raise) then rotX (forward swing). */
const armVec = (len: number, rx: number, rz: number): V3 => [
  len * Math.sin(rz),
  -len * Math.cos(rz) * Math.cos(rx),
  -len * Math.cos(rz) * Math.sin(rx),
];

export const addCharacter = (ctx: SceneCtx, def: StoryCastDef, t: number, dur: number, palette: Palette) => {
  const look = LOOKS[def.look] ?? LOOKS.hero;
  const from = def.from;
  const hasFrom = !!from && Math.hypot(def.x - from[0], def.z - from[1]) > 0.05;
  const pose: StoryPose = def.pose ?? (hasFrom ? 'walk' : 'stand');
  const prog = clamp01(t / Math.max(0.1, dur));
  const moveK = pose === 'run' ? easeOut(prog) : prog;
  let x = hasFrom ? mixN(from![0], def.x, moveK) : def.x;
  const z = hasFrom ? mixN(from![1], def.z, moveK) : def.z;
  const baseY = def.y ?? 0;
  const expr: StoryFace = def.face ?? defaultFace(pose);
  const seed = def.x * 3.1 + def.z * 1.7 + (def.rot ?? 0) * 0.013;
  const idle = Math.sin(t * 2.15 + seed);
  const yaw = ((def.rot ?? 0) * Math.PI) / 180 + Math.sin(t * 0.8 + seed) * 0.03;
  const s = def.scale ?? 1;
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const ph = t * (pose === 'run' ? 12.5 : 8.8) + def.x * 1.7 + def.z;

  // Idle life: breathing chest, soft arm sway. Every pose adds to these defaults.
  let armL: ArmAngles = {rx: 0.05 + idle * 0.035, rz: -0.12, bend: -0.28 + idle * 0.06};
  let armR: ArmAngles = {rx: 0.05 + idle * 0.035, rz: 0.12, bend: -0.28 + idle * 0.06};
  let legL = 0;
  let legR = 0;
  let lift = 0;
  let bob = Math.sin(t * 2.15 + seed) * 0.014;
  let squash = 1;
  let shiver = 0;

  switch (pose) {
    case 'walk':
      legL = Math.sin(ph) * 0.56;
      legR = -legL;
      // Opposite arm swings forward with the leading leg, elbow bends on the forward swing.
      armL = {rx: Math.sin(ph) * 0.66 + 0.04, rz: -0.12, bend: -0.5 - Math.max(0, Math.sin(ph)) * 0.3};
      armR = {rx: -Math.sin(ph) * 0.66 + 0.04, rz: 0.12, bend: -0.5 - Math.max(0, -Math.sin(ph)) * 0.3};
      bob = Math.abs(Math.sin(ph)) * 0.052;
      squash = 1 + Math.sin(ph * 2) * 0.014;
      break;
    case 'run':
      legL = Math.sin(ph) * 0.88;
      legR = -legL;
      armL = {rx: -0.5 + Math.sin(ph) * 0.55, rz: -0.18, bend: -1.15};
      armR = {rx: -0.5 - Math.sin(ph) * 0.55, rz: 0.18, bend: -1.15};
      bob = Math.abs(Math.sin(ph)) * 0.09;
      break;
    case 'point':
      armR = {rx: -1.34 + Math.sin(t * 4.2) * 0.03, rz: 0.1, bend: -0.06};
      armL = {rx: 0.07 + idle * 0.03, rz: -0.16, bend: -0.4};
      break;
    case 'shock':
      armL = {rx: -0.32, rz: -2.12 - Math.sin(t * 10) * 0.09, bend: -0.62 + Math.sin(t * 10) * 0.1};
      armR = {rx: -0.32, rz: 2.12 + Math.sin(t * 10) * 0.09, bend: -0.62 + Math.sin(t * 10) * 0.1};
      lift = Math.abs(Math.sin(t * 9)) * 0.1;
      break;
    case 'cheer':
      armL = {rx: -0.22, rz: -2.42, bend: -0.5 + Math.sin(t * 9 + seed) * 0.18};
      armR = {rx: -0.22, rz: 2.42, bend: -0.5 + Math.sin(t * 9 + seed) * 0.18};
      lift = Math.abs(Math.sin(t * 7 + seed)) * 0.12;
      break;
    case 'scared':
      armL = {rx: -0.5, rz: -0.2, bend: -2.0 + Math.sin(t * 26) * 0.05};
      armR = {rx: -0.5, rz: 0.2, bend: -2.0 + Math.sin(t * 26) * 0.05};
      bob += Math.sin(t * 36) * 0.007;
      shiver = Math.sin(t * 42 + seed) * 0.016;
      squash = 0.95;
      break;
    case 'press':
      armR = {rx: -1.38, rz: 0.05, bend: -0.42 + Math.max(0, Math.sin(t * 9.5)) * 0.26};
      armL = {rx: 0.08 + idle * 0.03, rz: -0.16, bend: -0.3};
      break;
    case 'wave':
      armR = {rx: -0.1, rz: 2.28 + Math.sin(t * 8.5 + seed) * 0.26, bend: -0.5 + Math.sin(t * 8.5 + seed) * 0.22};
      armL = {rx: 0.08 + idle * 0.03, rz: -0.16, bend: -0.3};
      break;
    case 'shrug':
      armL = {rx: -0.32, rz: -1.02, bend: -1.38};
      armR = {rx: -0.32, rz: 1.02, bend: -1.38};
      break;
    case 'sit':
      squash = 0.72;
      armL = {rx: -0.42 + idle * 0.04, rz: -0.18, bend: -0.95};
      armR = {rx: -0.42 + idle * 0.04, rz: 0.18, bend: -0.95};
      legL = -0.95;
      legR = -0.95;
      break;
    case 'crouch':
      squash = 0.7;
      armL = {rx: -0.62, rz: -0.34, bend: -1.0};
      armR = {rx: -0.62, rz: 0.34, bend: -1.0};
      break;
    case 'touch':
      // reaches forward to touch a prop; the held object sits right in the hand
      armR = {rx: -1.12 + Math.sin(t * 3.4) * 0.05, rz: 0.12, bend: -0.62 + Math.sin(t * 3.4) * 0.06};
      armL = {rx: 0.07 + idle * 0.03, rz: -0.16, bend: -0.36};
      break;
    case 'write':
      // bent over a counter/letter, writing hand moves in small loops
      armR = {rx: -0.96 + Math.sin(t * 11) * 0.1, rz: 0.16, bend: -1.02 + Math.cos(t * 11) * 0.1};
      armL = {rx: -0.6, rz: -0.34, bend: -1.1};
      break;
    default:
      break;
  }

  // Floor shadow blob (soft radial gradient). The shadowless girl gets none.
  if (def.look !== 'pale') ctx.shadow(x + shiver, z, 0.86 * s, 0.3 * s, 0.5);

  const L2W = (lx: number, ly: number, lz: number): V3 => {
    const yy = (ly * squash + bob + lift) * s + baseY;
    return [x + shiver + (lx * cy + lz * sy) * s, yy, z + (-lx * sy + lz * cy) * s];
  };
  const cbox = (
    lx: number,
    ly: number,
    lz: number,
    w: number,
    h: number,
    d: number,
    color: string,
    opts: {rotX?: number; rotZ?: number; emissive?: boolean; pivot?: V3; stroke?: string | null; sw?: number; level?: number} = {},
  ) => {
    const c = L2W(lx, ly, lz);
    ctx.box({
      x: c[0],
      y: c[1],
      z: c[2],
      w: w * s,
      h: h * s * (opts.pivot || opts.level !== undefined ? 1 : squash),
      d: d * s,
      color,
      rotX: opts.rotX ?? 0,
      rotY: yaw,
      rotZ: opts.rotZ ?? 0,
      pivot: opts.pivot,
      emissive: opts.emissive,
      stroke: opts.stroke,
      sw: opts.sw,
    });
  };

  // ---- legs + shoes (legs swing around the hip) ----
  const hipY = 0.88;
  const legLen = 0.88;
  const leg = (side: -1 | 1, a: number) => {
    const hx = side * 0.21;
    const lcY = hipY - (legLen / 2) * Math.cos(a);
    const lcZ = -(legLen / 2) * Math.sin(a);
    cbox(hx, lcY, lcZ, 0.34, legLen, 0.4, look.pants, {rotX: a});
    const fx = hipY - legLen * Math.cos(a) + 0.02;
    const fz = -legLen * Math.sin(a) + 0.07;
    cbox(hx, fx + 0.07, fz, 0.38, 0.15, 0.54, look.shoe, {rotX: a});
  };
  leg(-1, legL);
  leg(1, legR);

  // ---- torso ----
  const chestY = 1.31 + Math.sin(t * 2.15 + seed) * 0.008;
  cbox(0, chestY, 0, 0.84, 0.9, 0.46, look.top);
  if (look.coat) {
    cbox(0, 0.74, 0, 0.94, 0.56, 0.52, look.top, {stroke: 'rgba(6,10,22,0.45)'});
    cbox(0, 0.74, 0.27, 0.08, 0.54, 0.04, look.trim ?? look.top);
  }
  if (look.hood) {
    cbox(0, 1.72, -0.25, 0.64, 0.26, 0.26, look.trim ?? look.top);
    cbox(0, 1.15, 0.245, 0.46, 0.2, 0.05, look.trim ?? look.top);
  } else {
    cbox(0, 1.74, -0.2, 0.6, 0.14, 0.2, look.trim ?? look.top);
  }
  cbox(0, 1.32, 0.245, 0.07, 0.74, 0.04, look.trim ?? look.top);
  if (look.emblem) {
    // signature chest emblem (the hero's gold star stays the same in every episode)
    cbox(0, 1.43, 0.275, 0.34, 0.34, 0.05, look.emblem, {rotZ: Math.PI / 4, emissive: true});
    cbox(0, 1.43, 0.3, 0.19, 0.19, 0.04, '#FFF3B0', {rotZ: Math.PI / 4, emissive: true});
  }
  if (look.apron) {
    cbox(0, 1.1, 0.265, 0.62, 0.78, 0.05, look.apronColor ?? '#FFFDF7');
    cbox(0, 1.56, 0.27, 0.3, 0.26, 0.04, look.apronColor ?? '#FFFDF7');
  }
  if (look.sash) {
    cbox(0, 1.34, 0.295, 0.16, 0.98, 0.04, look.sash, {rotZ: 0.62, emissive: true});
  }
  if (look.satchel) {
    cbox(0, 1.3, 0.3, 0.11, 1.1, 0.04, look.satchel, {rotZ: -0.68});
    cbox(0.44, 1.04, 0.32, 0.34, 0.36, 0.18, look.satchel);
  }

  // ---- neck + bobble head (turns a little and tilts with the expression) ----
  const neckW = L2W(0, 1.86, 0);
  const exprTilt = expr === 'sad' ? 0.13 : expr === 'sly' ? -0.1 : expr === 'angry' ? -0.05 : expr === 'shock' || expr === 'fear' || expr === 'scared' ? 0.05 : 0;
  const headYaw = Math.sin(t * 1.05 + seed * 0.7) * 0.17 + (expr === 'sly' ? -0.1 : expr === 'sad' ? 0.08 : 0);
  const headTilt = exprTilt + Math.sin(t * 1.6 + seed) * 0.035;
  const hbox = (lx: number, ly: number, lz: number, w: number, h: number, d: number, color: string, opts: {rotX?: number; rotZ?: number; emissive?: boolean} = {}) => {
    const c = L2W(lx, ly, lz);
    ctx.box({
      x: c[0],
      y: c[1],
      z: c[2],
      w: w * s,
      h: h * s,
      d: d * s,
      color,
      rotX: opts.rotX ?? 0,
      rotY: yaw + headYaw,
      rotZ: headTilt + (opts.rotZ ?? 0),
      pivot: neckW,
      emissive: opts.emissive,
      level: 0,
    });
  };
  hbox(0, 1.8, 0, 0.26, 0.12, 0.26, look.skin);
  hbox(0, 2.12, 0, 0.66, 0.62, 0.62, look.skin);
  // hair cap + fringe + sideburns + back of the head
  hbox(0, 2.42, -0.02, 0.71, 0.2, 0.69, look.hair);
  hbox(0, 2.35, 0.28, 0.71, 0.15, 0.13, look.hair);
  hbox(-0.34, 2.2, -0.04, 0.07, 0.3, 0.52, look.hair);
  hbox(0.34, 2.2, -0.04, 0.07, 0.3, 0.52, look.hair);
  hbox(0, 2.18, -0.3, 0.68, 0.46, 0.1, look.hair);
  if (look.longHair) {
    hbox(0, 1.92, -0.37, 0.72, 0.92, 0.18, look.hair);
    hbox(-0.37, 1.95, 0.0, 0.1, 0.64, 0.36, look.hair);
    hbox(0.37, 1.95, 0.0, 0.1, 0.64, 0.36, look.hair);
  }
  if (look.bun) {
    hbox(0, 2.6, -0.14, 0.3, 0.25, 0.3, look.hair);
  }
  if (look.cap) {
    hbox(0, 2.5, -0.01, 0.73, 0.17, 0.71, look.capColor ?? look.trim ?? look.top);
    hbox(0, 2.4, 0.4, 0.62, 0.07, 0.28, look.capColor ?? look.trim ?? look.top);
  }
  if (look.chefHat) {
    hbox(0, 2.62, -0.01, 0.58, 0.32, 0.58, '#FFFDF7');
    hbox(0, 2.83, -0.01, 0.72, 0.16, 0.66, '#FFFDF7');
  }
  if (look.topHat) {
    hbox(0, 2.74, -0.01, 0.62, 0.46, 0.62, '#16161F');
    hbox(0, 2.52, 0.02, 0.88, 0.09, 0.86, '#16161F');
    hbox(0, 2.6, -0.01, 0.65, 0.08, 0.65, '#E8C36A');
  }

  // ---- arms: shoulder joint + upper arm + elbow joint + forearm + blocky hand with thumb ----
  const shoulderY = 1.64;
  const UP = 0.43;
  const FORE = 0.4;
  const arm = (side: -1 | 1, a: ArmAngles): V3 => {
    const sh: V3 = [side * 0.53, shoulderY, 0];
    const u = armVec(UP, a.rx, a.rz);
    const f = armVec(FORE, a.rx + a.bend, a.rz);
    const hv = armVec(0.2, a.rx + a.bend, a.rz);
    const elbow: V3 = [sh[0] + u[0], sh[1] + u[1], sh[2] + u[2]];
    const wrist: V3 = [elbow[0] + f[0], elbow[1] + f[1], elbow[2] + f[2]];
    const handP: V3 = [wrist[0] + hv[0] * 0.55, wrist[1] + hv[1] * 0.55, wrist[2] + hv[2] * 0.55];
    // shoulder ball
    cbox(sh[0], sh[1], sh[2], 0.3, 0.3, 0.32, look.trim ?? look.top, {rotX: a.rx, rotZ: a.rz});
    // upper arm sleeve
    cbox(sh[0] + u[0] / 2, sh[1] + u[1] / 2, sh[2] + u[2] / 2, 0.27, UP + 0.08, 0.29, look.top, {rotX: a.rx, rotZ: a.rz});
    // elbow joint
    cbox(elbow[0], elbow[1], elbow[2], 0.265, 0.2, 0.285, look.trim ?? look.top, {rotX: a.rx + a.bend * 0.5, rotZ: a.rz});
    // forearm sleeve
    cbox(elbow[0] + f[0] / 2, elbow[1] + f[1] / 2, elbow[2] + f[2] / 2, 0.25, FORE + 0.04, 0.27, look.top, {rotX: a.rx + a.bend, rotZ: a.rz});
    // wrist cuff
    cbox(wrist[0] - f[0] * 0.08, wrist[1] - f[1] * 0.08, wrist[2] - f[2] * 0.08, 0.265, 0.1, 0.285, look.trim ?? look.top, {rotX: a.rx + a.bend, rotZ: a.rz});
    // blocky hand + thumb
    cbox(handP[0], handP[1], handP[2], 0.27, 0.27, 0.28, look.skin, {rotX: a.rx + a.bend, rotZ: a.rz});
    cbox(handP[0] - side * 0.12, handP[1] + 0.03, handP[2] + 0.1, 0.11, 0.15, 0.13, look.skin, {rotX: a.rx + a.bend, rotZ: a.rz});
    return L2W(handP[0], handP[1] + 0.03, handP[2]);
  };
  const handL = arm(-1, armL);
  const handR = arm(1, armR);

  // ---- held prop in the right hand ----
  const hold = def.hold ?? 'none';
  if (hold === 'key') {
    ctx.box({x: handR[0], y: handR[1] - 0.2, z: handR[2] + 0.1, w: 0.1, h: 0.4, d: 0.1, color: palette.accent, emissive: true});
    ctx.box({x: handR[0] - 0.09, y: handR[1] - 0.38, z: handR[2] + 0.1, w: 0.22, h: 0.08, d: 0.1, color: palette.accent, emissive: true});
    ctx.box({x: handR[0] + 0.09, y: handR[1] - 0.33, z: handR[2] + 0.1, w: 0.1, h: 0.07, d: 0.1, color: palette.accent, emissive: true});
    ctx.box({x: handR[0], y: handR[1] + 0.04, z: handR[2] + 0.1, w: 0.17, h: 0.17, d: 0.07, color: palette.accent, emissive: true});
    ctx.glowAt([handR[0], handR[1] - 0.2, handR[2] + 0.15], palette.accent, 0.8, 0.55);
  } else if (hold === 'suitcase') {
    const sx = handR[0];
    const szz = handR[2] + 0.06;
    const by = Math.max(0.3, handR[1] - 0.46);
    ctx.box({x: sx, y: by, z: szz, w: 0.66 * s, h: 0.5 * s, d: 0.3 * s, color: '#7A4E2E'});
    ctx.box({x: sx, y: by, z: szz + 0.16 * s, w: 0.68 * s, h: 0.09 * s, d: 0.04, color: '#C7A46A'});
    ctx.box({x: sx - 0.16, y: by + 0.31 * s, z: szz, w: 0.06, h: 0.16 * s, d: 0.06, color: '#C7A46A'});
    ctx.box({x: sx + 0.16, y: by + 0.31 * s, z: szz, w: 0.06, h: 0.16 * s, d: 0.06, color: '#C7A46A'});
  } else if (hold === 'brush') {
    ctx.box({x: handR[0], y: handR[1] + 0.12, z: handR[2] + 0.06, w: 0.08, h: 0.62, d: 0.08, color: '#E8E2D4', rotZ: 0.4});
    ctx.box({x: handR[0] - 0.2, y: handR[1] + 0.42, z: handR[2] + 0.06, w: 0.24, h: 0.24, d: 0.12, color: palette.accent, emissive: true});
    ctx.glowAt([handR[0] - 0.2, handR[1] + 0.42, handR[2] + 0.1], palette.accent, 0.5, 0.5);
  } else if (hold === 'candle') {
    ctx.box({x: handR[0], y: handR[1] + 0.18, z: handR[2] + 0.05, w: 0.14, h: 0.34, d: 0.14, color: '#F2ECDD'});
    const fl = 0.85 + 0.15 * Math.sin(t * 19 + seed);
    ctx.box({x: handR[0], y: handR[1] + 0.44, z: handR[2] + 0.05, w: 0.1 * fl, h: 0.2 * fl, d: 0.1, color: '#FFD37A', emissive: true});
    ctx.glowAt([handR[0], handR[1] + 0.46, handR[2] + 0.1], '#FFC65C', 0.9 * fl, 0.75);
  } else if (hold === 'photo') {
    ctx.box({x: handR[0], y: handR[1] + 0.16, z: handR[2] + 0.06, w: 0.42, h: 0.52, d: 0.05, color: '#F4F1E8', emissive: true});
    ctx.box({x: handR[0], y: handR[1] + 0.2, z: handR[2] + 0.09, w: 0.28, h: 0.28, d: 0.03, color: '#8C7A6A'});
  } else if (hold === 'phone') {
    ctx.box({x: handR[0], y: handR[1] + 0.12, z: handR[2] + 0.08, w: 0.24, h: 0.44, d: 0.07, color: '#0E1424'});
    const scr = 0.82 + 0.18 * Math.sin(t * 16 + seed);
    ctx.box({x: handR[0], y: handR[1] + 0.12, z: handR[2] + 0.12, w: 0.19, h: 0.37, d: 0.03, color: palette.accent2, emissive: true});
    ctx.glowAt([handR[0], handR[1] + 0.12, handR[2] + 0.16], palette.accent2, 0.7 * scr, 0.55);
  } else if (hold === 'scarf') {
    ctx.box({x: handR[0], y: handR[1] - 0.1, z: handR[2] + 0.05, w: 0.16, h: 0.62, d: 0.12, color: palette.accent, emissive: true});
    ctx.glowAt([handR[0], handR[1] - 0.1, handR[2] + 0.1], palette.accent, 0.6, 0.5);
  } else if (hold === 'lamp') {
    ctx.box({x: handR[0], y: handR[1] + 0.26, z: handR[2] + 0.05, w: 0.24, h: 0.3, d: 0.24, color: '#FFE7A8', emissive: true});
    ctx.glowAt([handR[0], handR[1] + 0.28, handR[2] + 0.1], '#FFD37A', 1.1, 0.7);
  } else if (hold === 'rope') {
    ctx.box({x: handR[0], y: handR[1] - 0.1, z: handR[2] + 0.06, w: 0.12, h: 0.5, d: 0.12, color: '#C9B28A', rotX: 0.12});
    ctx.box({x: handR[0], y: handR[1] - 0.34, z: handR[2] + 0.1, w: 0.18, h: 0.18, d: 0.18, color: '#B89F78'});
  } else if (hold === 'ticket') {
    ctx.box({x: handR[0], y: handR[1] + 0.14, z: handR[2] + 0.07, w: 0.36, h: 0.24, d: 0.04, color: '#FFF3D0', emissive: true, rotZ: -0.12});
    ctx.box({x: handR[0] - 0.1, y: handR[1] + 0.14, z: handR[2] + 0.1, w: 0.1, h: 0.05, d: 0.02, color: '#B32636'});
  } else if (hold === 'coin') {
    ctx.box({x: handR[0], y: handR[1] + 0.08, z: handR[2] + 0.08, w: 0.2, h: 0.06, d: 0.2, color: '#FFD36A', emissive: true});
    ctx.glowAt([handR[0], handR[1] + 0.1, handR[2] + 0.12], '#FFD36A', 0.55, 0.5);
  } else if (hold === 'letter') {
    ctx.box({x: handR[0], y: handR[1] + 0.16, z: handR[2] + 0.08, w: 0.5, h: 0.34, d: 0.05, color: '#FFF3D6', emissive: true, rotZ: -0.1});
    ctx.box({x: handR[0], y: handR[1] + 0.16, z: handR[2] + 0.12, w: 0.14, h: 0.14, d: 0.03, color: palette.accent, rotZ: -0.1});
    ctx.glowAt([handR[0], handR[1] + 0.18, handR[2] + 0.16], palette.accent, 0.55, 0.42);
  } else if (hold === 'book') {
    ctx.box({x: handR[0], y: handR[1] + 0.2, z: handR[2] + 0.08, w: 0.56, h: 0.7, d: 0.14, color: '#0E5A4A', rotZ: -0.08});
    ctx.box({x: handR[0], y: handR[1] + 0.22, z: handR[2] + 0.16, w: 0.44, h: 0.56, d: 0.04, color: '#FFE8A8', emissive: true, rotZ: -0.08});
    ctx.box({x: handR[0] - 0.27, y: handR[1] + 0.2, z: handR[2] + 0.1, w: 0.07, h: 0.72, d: 0.16, color: palette.accent, emissive: true, rotZ: -0.08});
    ctx.glowAt([handR[0], handR[1] + 0.24, handR[2] + 0.18], palette.accent, 1.1, 0.65);
  } else if (hold === 'camera') {
    ctx.box({x: handR[0], y: handR[1] + 0.2, z: handR[2] + 0.08, w: 0.58, h: 0.4, d: 0.32, color: '#2C2A36'});
    ctx.box({x: handR[0], y: handR[1] + 0.44, z: handR[2] + 0.08, w: 0.26, h: 0.14, d: 0.24, color: '#4A4658'});
    ctx.box({x: handR[0], y: handR[1] + 0.2, z: handR[2] + 0.27, w: 0.28, h: 0.28, d: 0.12, color: '#E8C36A', emissive: true});
    ctx.box({x: handR[0], y: handR[1] + 0.2, z: handR[2] + 0.34, w: 0.16, h: 0.16, d: 0.05, color: '#BFEAFF', emissive: true});
    ctx.glowAt([handR[0], handR[1] + 0.2, handR[2] + 0.38], palette.accent, 0.9, 0.55);
  } else if (hold === 'trophy') {
    ctx.box({x: handR[0], y: handR[1] + 0.08, z: handR[2] + 0.06, w: 0.3, h: 0.34, d: 0.3, color: '#FFD34D', emissive: true});
    ctx.box({x: handR[0], y: handR[1] + 0.38, z: handR[2] + 0.06, w: 0.48, h: 0.28, d: 0.36, color: '#FFE066', emissive: true});
    ctx.box({x: handR[0], y: handR[1] - 0.18, z: handR[2] + 0.06, w: 0.42, h: 0.12, d: 0.34, color: '#C99A2E'});
    ctx.glowAt([handR[0], handR[1] + 0.34, handR[2] + 0.14], '#FFD34D', 1.0, 0.6);
  } else if (hold === 'bell') {
    ctx.box({x: handR[0], y: handR[1] + 0.06, z: handR[2] + 0.05, w: 0.12, h: 0.3, d: 0.12, color: '#8A5A32'});
    ctx.box({x: handR[0], y: handR[1] + 0.3, z: handR[2] + 0.05, w: 0.34, h: 0.34, d: 0.32, color: '#F2C25C', emissive: true});
    ctx.box({x: handR[0], y: handR[1] + 0.48, z: handR[2] + 0.05, w: 0.14, h: 0.14, d: 0.14, color: '#8A5A32'});
    ctx.glowAt([handR[0], handR[1] + 0.3, handR[2] + 0.12], '#FFD37A', 0.7, 0.45);
  } else if (hold === 'bucket') {
    ctx.box({x: handR[0], y: handR[1] - 0.28, z: handR[2] + 0.04, w: 0.5, h: 0.42, d: 0.46, color: '#B9C0CE'});
    ctx.box({x: handR[0], y: handR[1] - 0.07, z: handR[2] + 0.04, w: 0.56, h: 0.07, d: 0.52, color: '#7A8394'});
    ctx.box({x: handR[0] - 0.18, y: handR[1] - 0.35, z: handR[2] + 0.27, w: 0.24, h: 0.22, d: 0.04, color: '#FF3448', emissive: true});
  } else if (hold === 'cake') {
    ctx.box({x: handR[0], y: handR[1] - 0.04, z: handR[2] + 0.05, w: 0.66, h: 0.08, d: 0.5, color: '#FFFFFF'});
    ctx.box({x: handR[0], y: handR[1] + 0.18, z: handR[2] + 0.05, w: 0.54, h: 0.38, d: 0.4, color: '#8C94A6'});
    ctx.box({x: handR[0], y: handR[1] + 0.4, z: handR[2] + 0.05, w: 0.58, h: 0.08, d: 0.44, color: '#D9DEE8'});
    ctx.box({x: handR[0] - 0.14, y: handR[1] + 0.5, z: handR[2] + 0.12, w: 0.16, h: 0.16, d: 0.16, color: '#FF3448', emissive: true});
    ctx.box({x: handR[0] + 0.15, y: handR[1] + 0.5, z: handR[2] + 0.12, w: 0.16, h: 0.16, d: 0.16, color: '#FF3448', emissive: true});
    ctx.glowAt([handR[0], handR[1] + 0.42, handR[2] + 0.18], '#FF3448', 0.65, 0.35);
  } else if (hold === 'strawberry') {
    ctx.box({x: handR[0], y: handR[1] + 0.2, z: handR[2] + 0.08, w: 0.3, h: 0.3, d: 0.28, color: '#FF3448', emissive: true});
    ctx.box({x: handR[0], y: handR[1] + 0.4, z: handR[2] + 0.08, w: 0.18, h: 0.1, d: 0.18, color: '#3FD08A'});
    ctx.glowAt([handR[0], handR[1] + 0.24, handR[2] + 0.14], '#FF3448', 0.6, 0.4);
  } else if (hold === 'coat') {
    ctx.box({x: handR[0], y: handR[1] + 0.1, z: handR[2] + 0.08, w: 0.62, h: 0.86, d: 0.2, color: '#F2C25C', emissive: true});
    ctx.box({x: handR[0], y: handR[1] + 0.1, z: handR[2] + 0.2, w: 0.12, h: 0.8, d: 0.04, color: '#FFF0B8'});
    ctx.glowAt([handR[0], handR[1] + 0.14, handR[2] + 0.24], '#FFD37A', 0.9, 0.45);
  }
  void handL;

  // ---- face (2D decals on the front of the head; turns with the head and blinks) ----
  const faceLocal: V3 = [0.32 * Math.sin(headYaw), 2.1 - Math.abs(headTilt) * 0.05, 0.32 * Math.cos(headYaw) + 0.05];
  const headWorld = L2W(faceLocal[0], faceLocal[1], faceLocal[2]);
  const hp = ctx.proj(headWorld);
  const fx = Math.cos(yaw + headYaw);
  if (hp.z > 0.15 && fx > 0.2) {
    const ppu = (ctx.pr.f / hp.z) * s;
    ctx.face({
      depth: hp.z - 0.45,
      x: hp.x,
      y: hp.y,
      ppu,
      fx,
      expr,
      look: def.look,
      t,
      seed,
    });
  }
};

/* ------------------------------------------------------------------ */
/* Set 1: elevator hall                                                */
/* ------------------------------------------------------------------ */

const buildElevatorHall = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const gold = pal.accent;
  const cold = pal.accent2;
  const goldOpen = clamp01(num(props, 'goldOpen', 0));
  const blackOpen = clamp01(num(props, 'blackOpen', 0));
  const redAlert = bool(props, 'redAlert', false);
  const ind = str(props, 'indicator', '');
  const ind2 = str(props, 'indicator2', '');
  const piano = bool(props, 'piano', false);
  const focusLeft = bool(props, 'focusLeft', false);
  const focusRight = bool(props, 'focusRight', false);

  // lights (steady hum + light flicker)
  const fl1 = 0.93 + 0.07 * Math.sin(t * 7.1) + 0.03 * Math.sin(t * 19.3);
  const fl2 = 0.94 + 0.06 * Math.sin(t * 5.6 + 1.4);
  ctx.light([0, 6.2, 3.5], '#9FB6E8', 15, 0.34 * fl2);
  ctx.light([-2.05, 2.6, -2.6], redAlert ? '#FF3348' : gold, 7.8, (redAlert ? 1.0 : 0.85) * fl1);
  ctx.light([2.05, 2.6, -2.6], cold, 7.8, 0.85 * fl2);
  if (focusLeft) ctx.light([-2.05, 2.2, -3.0], gold, 4.0, 0.7);
  if (focusRight) ctx.light([2.05, 2.2, -3.0], cold, 4.0, 0.7);

  const ZW = -5.2;
  // floor
  ctx.quad([-11, 0, 6], [11, 0, 6], [11, 0, ZW], [-11, 0, ZW], '#0C1222', {layer: 'bg'});
  // marble tiles
  for (let ix = -4; ix < 4; ix++) {
    for (let iz = -4; iz < 4; iz++) {
      if ((ix + iz) % 2 === 0) {
        const x0 = ix * 1.35 + 0.6;
        const z0 = iz * 1.3 - 0.2;
        ctx.quad([x0, 0.01, z0], [x0 + 1.3, 0.01, z0], [x0 + 1.3, 0.01, z0 - 1.25], [x0, 0.01, z0 - 1.25], '#141D36', {layer: 'bg', opacity: 0.75});
      }
    }
  }
  // back wall
  ctx.quad([-8, 0, ZW], [8, 0, ZW], [8, 7, ZW], [-8, 7, ZW], '#17203A', {layer: 'bg'});
  // side walls
  ctx.quad([-7.2, 0, 4.5], [-7.2, 0, ZW], [-7.2, 7, ZW], [-7.2, 7, 4.5], '#0E1528', {layer: 'bg'});
  ctx.quad([7.2, 0, ZW], [7.2, 0, 4.5], [7.2, 7, 4.5], [7.2, 7, ZW], '#0E1528', {layer: 'bg'});
  // carpet
  ctx.quad([-1.15, 0.02, 3.2], [1.15, 0.02, 3.2], [1.15, 0.02, ZW + 0.15], [-1.15, 0.02, ZW + 0.15], '#4A1B2A', {layer: 'bg'});
  ctx.quad([-1.15, 0.025, 3.2], [-0.98, 0.025, 3.2], [-0.98, 0.025, ZW + 0.15], [-1.15, 0.025, ZW + 0.15], '#8A6A2E', {layer: 'bg'});
  ctx.quad([0.98, 0.025, 3.2], [1.15, 0.025, 3.2], [1.15, 0.025, ZW + 0.15], [0.98, 0.025, ZW + 0.15], '#8A6A2E', {layer: 'bg'});

  // columns
  for (const cx of [-4.6, 4.6]) {
    ctx.box({x: cx, y: 2.7, z: -2.1, w: 0.6, h: 5.4, d: 0.6, color: '#2C3858'});
    ctx.box({x: cx, y: 0.2, z: -2.1, w: 0.82, h: 0.4, d: 0.82, color: '#3C4A70'});
    ctx.box({x: cx, y: 5.5, z: -2.1, w: 0.82, h: 0.34, d: 0.82, color: '#3C4A70'});
  }

  // elevator doors + indicators
  const base = ctx.shade('#1B2440', [0, 0, 1], [0, 2, ZW]);
  const elevator = (cx: number, open: number, doorCol: string, glowCol: string, indicator: string, dir: 'up' | 'down') => {
    const z = ZW + 0.16;
    // portal behind doors
    ctx.box({x: cx, y: 1.62, z: z - 0.2, w: 1.5, h: 2.9, d: 0.06, color: glowCol, emissive: true, layer: 'bg'});
    // frame
    ctx.box({x: cx - 0.97, y: 1.62, z, w: 0.18, h: 3.3, d: 0.34, color: base});
    ctx.box({x: cx + 0.97, y: 1.62, z, w: 0.18, h: 3.3, d: 0.34, color: base});
    ctx.box({x: cx, y: 3.24, z, w: 2.12, h: 0.2, d: 0.38, color: base});
    // doors
    const slide = 0.73 * open + 0.02;
    for (const side of [-1, 1]) {
      ctx.box({x: cx + side * (0.4 + slide), y: 1.56, z: z + 0.05, w: 0.78, h: 2.92, d: 0.14, color: doorCol});
      // glowing edge strip
      ctx.box({x: cx + side * (0.05 + slide), y: 1.56, z: z + 0.13, w: 0.07, h: 2.5, d: 0.05, color: glowCol, emissive: true});
      // door bars
      ctx.box({x: cx + side * (0.42 + slide), y: 1.92, z: z + 0.13, w: 0.5, h: 0.08, d: 0.04, color: base, stroke: null});
    }
    // indicator panel
    ctx.box({x: cx, y: 3.78, z: z + 0.1, w: 1.3, h: 0.52, d: 0.18, color: '#060A14'});
    if (indicator) {
      ctx.text([cx - 0.22, 3.72, z + 0.21], indicator, {
        size: 0.36,
        fill: indicator === '??' ? '#7E8AA8' : glowCol,
        weight: 900,
        family: 'display',
        anchor: 'middle',
        depth: 4.2,
      });
    }
    // arrow
    const ax = cx + 0.44;
    const ay = 3.78;
    const zz = z + 0.22;
    const tri: V3[] =
      dir === 'up'
        ? [
            [ax - 0.13, ay - 0.12, zz],
            [ax + 0.13, ay - 0.12, zz],
            [ax, ay + 0.13, zz],
          ]
        : [
            [ax - 0.13, ay + 0.12, zz],
            [ax + 0.13, ay + 0.12, zz],
            [ax, ay - 0.13, zz],
          ];
    ctx.addPoly(tri, glowCol, {depth: 4.19});
    // glow
    ctx.glowAt([cx, 1.6, z + 0.3], glowCol, 2.0 + open * 1.8, 0.34 + open * 0.42);
    ctx.glowAt([cx, 3.78, z + 0.3], glowCol, 0.8, 0.4);
  };
  elevator(-2.05, goldOpen, '#E3A22B', redAlert ? '#FF4458' : gold, ind, 'up');
  elevator(2.05, blackOpen, '#14213A', cold, ind2, 'down');

  if (piano) {
    ctx.box({x: 0.2, y: 0.78, z: -2.5, w: 2.2, h: 1.3, d: 0.85, color: '#0E1220'});
    ctx.box({x: 0.2, y: 1.5, z: -2.5, w: 2.3, h: 0.12, d: 0.95, color: '#1B2236'});
    ctx.box({x: 0.2, y: 0.98, z: -2.05, w: 1.8, h: 0.1, d: 0.14, color: '#F2F0E8', emissive: false});
    for (let i = 0; i < 5; i++) {
      ctx.box({x: -0.45 + i * 0.32, y: 1.05, z: -2.05, w: 0.12, h: 0.08, d: 0.1, color: '#0A0C12', stroke: null});
    }
    ctx.box({x: 0.2, y: 0.35, z: -2.0, w: 0.7, h: 0.12, d: 0.35, color: '#10141F'});
  }

  // subtle back-wall trim lines
  ctx.box({x: 0, y: 0.1, z: ZW + 0.08, w: 16, h: 0.2, d: 0.16, color: '#222D4C'});

  // shiny floor reflections under both elevators (visible depth cue)
  ctx.reflect(-2.05, ZW + 0.4, 2.0 + goldOpen * 0.9, 3.6, redAlert ? '#FF4458' : gold, 0.16 + goldOpen * 0.2, t);
  ctx.reflect(2.05, ZW + 0.4, 2.0 + blackOpen * 0.9, 3.6, cold, 0.16 + blackOpen * 0.2, t);
};

/* ------------------------------------------------------------------ */
/* Set 2: bedroom                                                      */
/* ------------------------------------------------------------------ */

const buildBedroom = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const doorOpen = clamp01(num(props, 'doorOpen', 0));
  const knock = clamp01(num(props, 'knock', 0));
  const phone = bool(props, 'phone', false);
  const card = bool(props, 'card', false);
  const wallTrain = bool(props, 'wallTrain', false);
  const ZW = -4.0;
  const flick = 0.9 + 0.1 * Math.sin(t * 9.2) + 0.04 * Math.sin(t * 23.1);

  ctx.light([-1.2, 3.0, -2.6], '#7FA8FF', 7, 0.62 * (0.95 + 0.05 * Math.sin(t * 3.1)));
  ctx.light([0.4, 1.4, -1.8], '#FFC77A', 5, 0.6 * flick);
  ctx.light([1.5, 5.5, 3.5], '#8E9AD0', 12, 0.3);

  ctx.quad([-7, 0, 5], [7, 0, 5], [7, 0, ZW], [-7, 0, ZW], '#241E34', {layer: 'bg'});
  // planks
  for (let i = -5; i <= 5; i++) {
    ctx.quad([i * 1.1 - 0.03, 0.01, 4.5], [i * 1.1 + 0.03, 0.01, 4.5], [i * 1.1 + 0.03, 0.01, ZW], [i * 1.1 - 0.03, 0.01, ZW], '#1A1528', {layer: 'bg', opacity: 0.7});
  }
  ctx.quad([-7, 0, ZW], [7, 0, ZW], [7, 5.5, ZW], [-7, 5.5, ZW], '#2E2748', {layer: 'bg'});
  ctx.quad([-7, 0, ZW + 0.01], [7, 0, ZW + 0.01], [7, 1.0, ZW + 0.01], [-7, 1.0, ZW + 0.01], '#241E3A', {layer: 'bg'});
  // rug
  ctx.quad([-2.0, 0.02, 2.0], [1.8, 0.02, 2.0], [1.8, 0.02, -1.2], [-2.0, 0.02, -1.2], '#342B58', {layer: 'bg'});
  ctx.quad([-1.5, 0.025, 1.6], [1.3, 0.025, 1.6], [1.3, 0.025, -0.8], [-1.5, 0.025, -0.8], '#3F3568', {layer: 'bg'});

  // window
  const wx = -1.1;
  ctx.box({x: wx, y: 2.72, z: ZW + 0.06, w: 1.96, h: 1.72, d: 0.14, color: '#8C96BC'});
  ctx.box({x: wx, y: 2.72, z: ZW + 0.12, w: 1.64, h: 1.4, d: 0.06, color: '#1E3466', emissive: false});
  ctx.disc([wx + 0.34, 3.02, ZW + 0.16], 0.3, '#FFF2C4', {emissive: true, layer: 'bg'});
  ctx.disc([wx + 0.24, 3.1, ZW + 0.16], 0.27, '#1E3466', {emissive: true, layer: 'bg'});
  ctx.box({x: wx, y: 2.72, z: ZW + 0.16, w: 0.08, h: 1.4, d: 0.08, color: '#8C96BC', stroke: null});
  ctx.box({x: wx, y: 2.72, z: ZW + 0.16, w: 1.64, h: 0.08, d: 0.08, color: '#8C96BC', stroke: null});
  ctx.box({x: wx, y: 1.82, z: ZW + 0.16, w: 2.1, h: 0.12, d: 0.3, color: '#A3ACCB'});
  ctx.glowAt([wx + 0.3, 3.0, ZW + 0.3], '#BFD4FF', 1.3, 0.42 + 0.05 * Math.sin(t * 2.2));

  // door (back wall, left)
  const dx = -3.35;
  ctx.box({x: dx, y: 1.2, z: ZW + 0.1, w: 1.36, h: 2.48, d: 0.16, color: '#8C96BC'});
  ctx.box({x: dx - 0.4, y: 1.16, z: ZW + 0.17, w: 0.5, h: 2.26, d: 0.1, color: '#6A4C90'});
  ctx.box({x: dx + 0.4, y: 1.16, z: ZW + 0.17, w: 0.5, h: 2.26, d: 0.1, color: '#6A4C90'});
  if (doorOpen > 0.02) {
    ctx.box({x: dx, y: 1.16, z: ZW + 0.12, w: 0.6, h: 2.2, d: 0.25, color: '#FFD98C', emissive: true, alpha: doorOpen});
    ctx.glowAt([dx, 1.4, ZW + 0.5], '#FFD98C', 1.6, 0.5 * doorOpen);
  }
  ctx.box({x: dx + 0.22, y: 1.12, z: ZW + 0.25, w: 0.1, h: 0.1, d: 0.06, color: '#E8C36A', emissive: true});

  // bed (right)
  ctx.box({x: 1.85, y: 0.9, z: -2.62, w: 2.3, h: 1.25, d: 0.22, color: '#423462'});
  ctx.box({x: 1.85, y: 0.32, z: -1.55, w: 2.26, h: 0.44, d: 2.1, color: '#4A3B6E'});
  ctx.box({x: 1.85, y: 0.66, z: -1.55, w: 2.06, h: 0.28, d: 1.92, color: '#D9DCEA'});
  ctx.box({x: 1.32, y: 0.84, z: -1.45, w: 1.38, h: 0.16, d: 1.86, color: '#3D5A9E'});
  ctx.box({x: 2.42, y: 0.9, z: -2.2, w: 0.78, h: 0.22, d: 0.52, color: '#F4F4FA'});

  // nightstand + lamp
  ctx.box({x: 0.32, y: 0.36, z: -2.3, w: 0.66, h: 0.72, d: 0.56, color: '#3B2F5A'});
  ctx.box({x: 0.32, y: 0.86, z: -2.3, w: 0.14, h: 0.3, d: 0.14, color: '#C9A23F'});
  ctx.box({x: 0.32, y: 1.14, z: -2.3, w: 0.44, h: 0.32, d: 0.44, color: '#FFE0A0', emissive: true});
  ctx.glowAt([0.32, 1.14, -2.2], '#FFC77A', 1.4, 0.55 * flick);
  ctx.reflect(0.32, -2.0, 1.3, 2.6, '#FFC77A', 0.14 * flick, t);
  ctx.reflect(wx + 0.3, ZW + 0.4, 1.6, 2.8, '#BFD4FF', 0.13, t);

  if (wallTrain) {
    // a train door has appeared in the bedroom wall: glowing window, cold light, steam and a rail line
    const tx = 1.7;
    ctx.box({x: tx, y: 1.28, z: ZW + 0.2, w: 1.42, h: 2.56, d: 0.16, color: '#101A30'});
    ctx.box({x: tx, y: 1.28, z: ZW + 0.3, w: 1.2, h: 2.34, d: 0.1, color: '#1B2C4E'});
    ctx.box({x: tx, y: 1.95, z: ZW + 0.37, w: 0.86, h: 0.74, d: 0.04, color: '#FFE2A0', emissive: true});
    ctx.box({x: tx, y: 1.2, z: ZW + 0.37, w: 0.08, h: 1.5, d: 0.05, color: '#0A1020'});
    ctx.box({x: tx - 0.3, y: 1.5, z: ZW + 0.39, w: 0.1, h: 0.32, d: 0.05, color: '#FF7A4A', emissive: true});
    ctx.box({x: tx + 0.3, y: 1.5, z: ZW + 0.39, w: 0.1, h: 0.32, d: 0.05, color: '#FF7A4A', emissive: true});
    ctx.glowAt([tx, 1.7, ZW + 0.5], '#FFD37A', 2.4, 0.6);
    ctx.glowAt([tx, 1.1, ZW + 0.55], '#6FC3FF', 1.6, 0.4);
    ctx.reflect(tx, ZW + 0.5, 1.9, 3.0, '#FFD37A', 0.22, t);
    // rails running out of the wall across the floor
    for (const rx of [tx - 0.42, tx + 0.42]) {
      ctx.box({x: rx, y: 0.05, z: ZW + 1.6, w: 0.09, h: 0.06, d: 3.0, color: '#8E9AB8', stroke: null});
    }
    for (let i = 0; i < 5; i++) {
      ctx.box({x: tx, y: 0.04, z: ZW + 0.6 + i * 0.55, w: 1.1, h: 0.05, d: 0.14, color: '#3A4260', stroke: null});
    }
  }

  if (phone) {
    ctx.box({x: 1.35, y: 0.94, z: -0.95, w: 0.3, h: 0.05, d: 0.56, color: '#0E1424'});
    ctx.box({x: 1.35, y: 0.975, z: -0.95, w: 0.25, h: 0.02, d: 0.48, color: pal.accent2, emissive: true});
    ctx.glowAt([1.35, 0.98, -0.95], pal.accent2, 0.8, 0.55);
  }
  if (card) {
    ctx.box({x: -0.5, y: 0.04, z: 0.9, w: 0.62, h: 0.05, d: 0.42, color: '#F2EEE2', rotY: 0.35});
    ctx.box({x: -0.5, y: 0.075, z: 0.9, w: 0.3, h: 0.02, d: 0.05, color: '#D43A4A', rotY: 0.35, emissive: true});
  }
  if (knock > 0) {
    const cx = -0.25;
    const cz = 1.25;
    const w = 0.028 * knock;
    const rays: [number, number, number][] = [
      [0.95, 0.45, 1.0],
      [-0.75, 0.6, 0.85],
      [0.35, -0.85, 0.9],
      [-0.55, -0.7, 0.8],
      [1.15, -0.2, 0.7],
      [-0.15, 1.0, 0.65],
    ];
    for (const [dx, dz, len] of rays) {
      const l = Math.hypot(dx, dz) || 1;
      const nx = (-dz / l) * w;
      const nz = (dx / l) * w;
      const ex = cx + (dx / l) * len;
      const ez = cz + (dz / l) * len;
      ctx.quad([cx - nx, 0.03, cz - nz], [cx + nx, 0.03, cz + nz], [ex + nx * 0.4, 0.03, ez + nz * 0.4], [ex - nx * 0.4, 0.03, ez - nz * 0.4], pal.accent2, {
        layer: 'bg',
        opacity: 0.9 * knock,
      });
    }
    ctx.glowAt([cx, 0.05, cz], pal.accent, 1.5 * knock, 0.45 * knock);
  }
};

/* ------------------------------------------------------------------ */
/* Set 3: door hall                                                    */
/* ------------------------------------------------------------------ */

const buildDoorHall = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const bigOpen = clamp01(num(props, 'bigOpen', 0));
  const blackDoor = bool(props, 'blackDoor', false);
  const blackOpen = clamp01(num(props, 'blackOpen', 0));
  const ceilingDoor = bool(props, 'ceilingDoor', false);
  const names = bool(props, 'names', false);
  const smooth = bool(props, 'smooth', false);
  const teeth = bool(props, 'teeth', false);
  const sea = bool(props, 'sea', false);
  const ZW = -5.2;

  const dflick = 0.93 + 0.07 * Math.sin(t * 6.4) + 0.03 * Math.sin(t * 17.7);
  ctx.light([0, 3.2, -3.0], pal.accent, 9, 0.85 * dflick);
  ctx.light([-3.4, 2.4, -3.0], pal.accent2, 6, 0.5 * dflick);
  ctx.light([3.4, 2.4, -3.0], '#8B6CFF', 6, 0.5);
  ctx.light([0, 6, 4], '#8FA8D8', 14, 0.3);

  ctx.quad([-9, 0, 5], [9, 0, 5], [9, 0, ZW], [-9, 0, ZW], '#0B1A26', {layer: 'bg'});
  for (let i = -3; i <= 3; i++) {
    ctx.quad([i * 1.4 - 0.05, 0.01, 4.5], [i * 1.4 + 0.05, 0.01, 4.5], [i * 1.4 + 0.05, 0.01, ZW], [i * 1.4 - 0.05, 0.01, ZW], '#143248', {layer: 'bg', opacity: 0.55});
  }
  ctx.quad([-7, 0, ZW], [7, 0, ZW], [7, 6.8, ZW], [-7, 6.8, ZW], '#132033', {layer: 'bg'});
  ctx.quad([-6.5, 0, 4.5], [-6.5, 0, ZW], [-6.5, 6.8, ZW], [-6.5, 6.8, 4.5], '#0D1826', {layer: 'bg'});
  ctx.quad([6.5, 0, ZW], [6.5, 0, 4.5], [6.5, 6.8, 4.5], [6.5, 6.8, ZW], '#0D1826', {layer: 'bg'});

  if (smooth) {
    // the front door is gone: only a smooth wall remains
    ctx.box({x: 0, y: 2.25, z: ZW + 0.14, w: 3.6, h: 4.5, d: 0.24, color: '#1B2C42'});
    ctx.box({x: 0, y: 2.25, z: ZW + 0.27, w: 2.6, h: 3.4, d: 0.06, color: '#22364F', stroke: 'rgba(8,14,26,0.4)'});
    ctx.box({x: 0, y: 4.52, z: ZW + 0.24, w: 3.8, h: 0.14, d: 0.34, color: '#31486A'});
  } else {
    // big glowing door in the middle
    ctx.box({x: 0, y: 1.95, z: ZW - 0.05, w: 2.3, h: 3.9, d: 0.08, color: pal.accent, emissive: true, layer: 'bg'});
    ctx.box({x: -1.3, y: 1.95, z: ZW + 0.12, w: 0.22, h: 4.05, d: 0.36, color: '#D8C79E'});
    ctx.box({x: 1.3, y: 1.95, z: ZW + 0.12, w: 0.22, h: 4.05, d: 0.36, color: '#D8C79E'});
    ctx.box({x: 0, y: 3.95, z: ZW + 0.12, w: 2.82, h: 0.24, d: 0.4, color: '#D8C79E'});
    // swinging panel (hinge on the left)
    const ang = bigOpen * 1.32;
    const hingeX = -1.16;
    const z0 = ZW + 0.2;
    ctx.box({
      x: hingeX + 1.08 * Math.cos(ang),
      y: 1.86,
      z: z0 + 1.08 * Math.sin(ang),
      w: 2.16,
      h: 3.6,
      d: 0.14,
      color: '#EDE2C4',
      rotY: -ang,
    });
    ctx.glowAt([0, 1.9, ZW + 0.6], pal.accent, 2.6 + bigOpen * 2.2, 0.4 + bigOpen * 0.45);
    ctx.glowAt([0, 4.0, ZW + 0.6], pal.accent, 1.4, 0.35);
    if (teeth) {
      const toothCol = '#F4F1E8';
      for (const tx of [-0.72, -0.24, 0.24, 0.72]) {
        ctx.box({x: tx, y: 2.7, z: ZW + 0.42, w: 0.3, h: 0.72, d: 0.18, color: toothCol, emissive: false});
        ctx.box({x: tx, y: 2.78, z: ZW + 0.52, w: 0.26, h: 0.26, d: 0.08, color: '#D8F7EC', emissive: true});
      }
      for (const tx of [-0.48, 0, 0.48]) {
        ctx.box({x: tx, y: 1.3, z: ZW + 0.42, w: 0.3, h: 0.56, d: 0.18, color: toothCol});
      }
      ctx.glowAt([0, 2.0, ZW + 0.7], '#FF4D6A', 1.9, 0.4);
    }
    if (sea) {
      for (const [wy, ww] of [
        [0.9, 1.9],
        [1.7, 2.0],
        [2.5, 1.9],
        [3.2, 1.7],
      ]) {
        ctx.box({x: 0, y: wy, z: ZW + 0.16, w: ww, h: 0.16, d: 0.08, color: '#8FE6FF', emissive: true});
      }
    }

    // rows of small doors on the back wall
    const cols = ['#D9A441', '#3F6FD8', '#D83A4A', '#7C8598', '#2A3242', '#3FBF9F', '#9A6BFF'];
    let ci = 0;
    for (const side of [-1, 1]) {
      for (const cx of [2.55, 3.75, 4.95]) {
        for (const cy of [1.25, 4.35]) {
          const col = cols[ci % cols.length];
          ci++;
          const w = cy < 2 ? 0.86 : 0.74;
          const h = cy < 2 ? 2.3 : 1.7;
          ctx.box({x: side * cx, y: cy, z: ZW + 0.1, w, h, d: 0.14, color: col});
          ctx.box({x: side * cx, y: cy, z: ZW + 0.18, w: (cy < 2 ? 0.86 : 0.74) * 0.72, h: h * 0.76, d: 0.04, color: col, stroke: 'rgba(6,10,22,0.35)', sw: 2});
          ctx.box({x: side * cx + 0.28, y: cy, z: ZW + 0.22, w: 0.07, h: 0.07, d: 0.05, color: '#F2DE9E', emissive: true});
          if (names) {
            const pw = (cy < 2 ? 0.86 : 0.74) * 0.8;
            ctx.box({x: side * cx, y: cy + h / 2 + 0.14, z: ZW + 0.17, w: pw, h: 0.16, d: 0.05, color: '#F2E6C8', emissive: true});
            ctx.box({x: side * cx - pw * 0.08, y: cy + h / 2 + 0.155, z: ZW + 0.21, w: pw * 0.55, h: 0.035, d: 0.02, color: '#2B3A52', stroke: null});
            ctx.box({x: side * cx + pw * 0.12, y: cy + h / 2 + 0.11, z: ZW + 0.21, w: pw * 0.34, h: 0.03, d: 0.02, color: '#2B3A52', stroke: null});
          }
        }
      }
    }
  }

  // ceiling beams
  for (const bz of [-3.6, -1.2, 1.4, 3.8]) {
    ctx.box({x: 0, y: 5.9, z: bz, w: 13, h: 0.26, d: 0.36, color: '#1A2A40'});
  }

  if (ceilingDoor) {
    ctx.box({x: 0, y: 4.9, z: -0.6, w: 1.1, h: 0.14, d: 1.0, color: pal.accent, emissive: true});
    ctx.glowAt([0, 4.9, -0.6], pal.accent, 1.6, 0.55);
    // ladder
    for (const lx of [-0.36, 0.36]) {
      ctx.box({x: lx, y: 2.45, z: -0.6, w: 0.1, h: 4.9, d: 0.1, color: '#D9C08A'});
    }
    for (let i = 0; i < 7; i++) {
      ctx.box({x: 0, y: 0.5 + i * 0.68, z: -0.6, w: 0.82, h: 0.08, d: 0.09, color: '#D9C08A'});
    }
  }

  if (!smooth) ctx.reflect(0, ZW + 0.5, 2.7 + bigOpen * 1.2, 4.0, pal.accent, 0.14 + bigOpen * 0.2, t, 1);
  if (blackDoor) {
    ctx.reflect(-2.35, -2.4, 1.5, 2.6, pal.accent2, 0.15 + blackOpen * 0.2, t, 1);
    ctx.box({x: -2.35, y: 0.98, z: -2.9, w: 1.06, h: 1.72, d: 0.2, color: '#05070D'});
    ctx.box({x: -2.35, y: 1.86, z: -2.8, w: 1.22, h: 0.1, d: 0.26, color: pal.accent2, emissive: true});
    ctx.box({x: -2.35, y: 0.1, z: -2.8, w: 1.22, h: 0.1, d: 0.26, color: pal.accent2, emissive: true});
    ctx.box({x: -2.9, y: 0.98, z: -2.8, w: 0.1, h: 1.8, d: 0.26, color: pal.accent2, emissive: true});
    ctx.box({x: -1.8, y: 0.98, z: -2.8, w: 0.1, h: 1.8, d: 0.26, color: pal.accent2, emissive: true});
    ctx.glowAt([-2.35, 1.0, -2.6], pal.accent2, 1.8, 0.45);
    if (blackOpen > 0.01) {
      const a2 = blackOpen * 1.25;
      ctx.box({x: -2.9, y: 0.98, z: -2.75, w: 0.95, h: 1.6, d: 0.08, color: '#0A0E18', rotY: a2});
      ctx.box({x: -2.35, y: 0.98, z: -2.78, w: 0.96, h: 1.62, d: 0.06, color: pal.accent2, emissive: true, layer: 'bg'});
      ctx.glowAt([-2.35, 1.0, -2.5], pal.accent2, 2.2 + blackOpen * 1.4, 0.55 * blackOpen);
    }
  }
};

/* ------------------------------------------------------------------ */
/* Set 4: grey town square (forbidden red)                             */
/* ------------------------------------------------------------------ */

const buildPaintTown = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const splash = clamp01(num(props, 'splash', 0));
  const flower = clamp01(num(props, 'flower', 0));
  const circle = clamp01(num(props, 'circle', 0));
  const scarf = bool(props, 'scarf', false);
  const houseDoor = clamp01(num(props, 'houseDoor', 0));
  const redBox = bool(props, 'redBox', false);
  const medal = bool(props, 'medal', false);
  const contest = bool(props, 'contest', false);
  const ZW = -4.8;

  ctx.light([-3.2, 5.5, -2], '#9FB4E4', 14, 0.5);
  ctx.light([4.4, 3.6, -1.4], '#FFD28A', 6, 0.65);
  if (contest) {
    ctx.light([-2.0, 4.8, -1.2], '#FFD37A', 7.5, 0.5);
    ctx.light([2.0, 4.8, -1.2], '#FFD37A', 7.5, 0.5);
  }
  ctx.light([-2.7, 1.8, -1.9], '#FF2E45', 3.4 * (0.5 + splash + circle), 0.55);
  ctx.light([0, 7, 3.5], '#9AA6C8', 14, 0.32);

  // sky + moon (bg)
  ctx.disc([-3.4, 6.0, -9.5], 0.72, '#E4EAF8', {emissive: true, layer: 'bg'});
  ctx.disc([-3.1, 6.16, -9.45], 0.6, '#1B2439', {emissive: true, layer: 'bg'});
  ctx.glowAt([-3.4, 6.0, -9], '#C7D6FF', 2.2, 0.35);

  // ground
  ctx.quad([-10, 0, 13], [10, 0, 13], [10, 0, -5.2], [-10, 0, -5.2], '#4A5064', {layer: 'bg'});
  for (let ix = -4; ix < 4; ix++) {
    for (let iz = -3; iz < 3; iz++) {
      if ((ix + iz) % 2 === 0) {
        const x0 = ix * 2.2 + 0.4;
        const z0 = iz * 1.6 + 0.6;
        ctx.quad([x0, 0.01, z0], [x0 + 2.0, 0.01, z0], [x0 + 2.0, 0.01, z0 - 1.45], [x0, 0.01, z0 - 1.45], '#3D4356', {layer: 'bg', opacity: 0.6});
      }
    }
  }

  // three grey houses
  const house = (cx: number, w: number, h: number, body: string, label: string, doorOpen = 0) => {
    const z = ZW;
    ctx.box({x: cx, y: h / 2, z, w, h, d: 1.2, color: body});
    ctx.box({x: cx, y: h + 0.16, z, w: w + 0.3, h: 0.32, d: 1.5, color: '#343B52'});
    ctx.box({x: cx + w * 0.28, y: h + 0.62, z: z - 0.1, w: 0.34, h: 0.9, d: 0.34, color: '#3F4457'});
    // warm lit windows + one neighbour watching from each house
    for (const [wi, wx] of [-0.62, 0.62].entries()) {
      ctx.box({x: cx + wx, y: h * 0.7, z: z + 0.62, w: 0.62, h: 0.76, d: 0.08, color: '#D9C9A8'});
      ctx.box({x: cx + wx, y: h * 0.7, z: z + 0.67, w: 0.48, h: 0.62, d: 0.04, color: wi === 0 ? '#FFD28A' : '#F2B96A', emissive: true});
      if (wi === 0) {
        ctx.box({x: cx + wx, y: h * 0.7 - 0.08, z: z + 0.72, w: 0.26, h: 0.26, d: 0.04, color: '#3B4359'});
        ctx.box({x: cx + wx - 0.07, y: h * 0.7 - 0.04, z: z + 0.75, w: 0.05, h: 0.05, d: 0.03, color: '#FFFDF7', emissive: true});
        ctx.box({x: cx + wx + 0.07, y: h * 0.7 - 0.04, z: z + 0.75, w: 0.05, h: 0.05, d: 0.03, color: '#FFFDF7', emissive: true});
      }
      ctx.glowAt([cx + wx, h * 0.7, z + 0.95], '#FFD28A', 0.95, 0.34);
    }
    // door
    ctx.box({x: cx, y: 0.95, z: z + 0.63, w: 0.92, h: 1.86, d: 0.1, color: '#6C768C'});
    if (doorOpen > 0.01) {
      ctx.box({x: cx, y: 0.95, z: z + 0.66, w: 0.8, h: 1.72, d: 0.05, color: '#E8F0FF', emissive: true, alpha: doorOpen});
      ctx.glowAt([cx, 1.0, z + 0.9], '#DCE8FF', 1.8, 0.55 * doorOpen);
    }
    ctx.box({x: cx + 0.3, y: 0.96, z: z + 0.7, w: 0.07, h: 0.07, d: 0.05, color: '#C9CFDD'});
    // shop / building sign with readable world text
    ctx.box({x: cx, y: h - 0.34, z: z + 0.64, w: 1.95, h: 0.4, d: 0.1, color: '#252B3C'});
    ctx.text([cx, h - 0.34, z + 0.7], label, {size: 0.23, fill: '#F5E6B8', weight: 900, family: 'body', anchor: 'middle', depth: 1.4});
  };
  house(-3.5, 2.7, 3.0, '#8E99B4', 'BAKERY');
  house(0, 3.0, 3.4, '#A7B1C8', 'TOWN HALL', houseDoor);
  house(3.5, 2.7, 2.8, '#7F8AA6', 'POST OFFICE');

  // big NO RED sign above the garden wall (the rule, readable at frame 0)
  ctx.box({x: -2.55, y: 3.42, z: -2.3, w: 2.35, h: 0.72, d: 0.14, color: '#1E2433'});
  ctx.box({x: -2.55, y: 3.42, z: -2.22, w: 2.23, h: 0.6, d: 0.06, color: '#2C3346'});
  ctx.text([-2.55, 3.48, -2.18], 'NO RED', {size: 0.42, fill: pal.accent, weight: 900, family: 'display', anchor: 'middle', depth: 1.3});
  ctx.text([-2.55, 3.13, -2.18], 'BY ORDER OF THE MAYOR', {size: 0.125, fill: '#E6EAF4', weight: 800, family: 'body', anchor: 'middle', depth: 1.3});
  for (const px of [-3.3, -1.8]) ctx.box({x: px, y: 2.45, z: -2.3, w: 0.12, h: 1.5, d: 0.12, color: '#2B3144'});

  // warm lanterns on a wire across the square
  for (const [lx2, ly2] of [[-1.35, 4.15], [1.25, 4.05]] as [number, number][]) {
    ctx.box({x: lx2, y: ly2 + 0.36, z: -2.2, w: 0.04, h: 0.55, d: 0.04, color: '#1C2230'});
    ctx.box({x: lx2, y: ly2, z: -2.2, w: 0.42, h: 0.5, d: 0.42, color: '#FFD28A', emissive: true});
    ctx.glowAt([lx2, ly2, -1.9], '#FFD28A', 1.5 * (0.92 + 0.08 * Math.sin(t * 7.3 + lx2)), 0.5);
  }

  // centre garden wall where the forbidden paint appears
  const wx = -2.55;
  const wz = -2.35;
  ctx.box({x: wx, y: 1.02, z: wz, w: 2.3, h: 2.04, d: 0.24, color: '#CFD5E4'});
  ctx.box({x: wx, y: 2.1, z: wz, w: 2.46, h: 0.16, d: 0.36, color: '#E3E7F1'});
  if (splash > 0.01) {
    const zf = wz + 0.14;
    const r = 0.58 * splash;
    ctx.disc([wx + 0.05, 1.25, zf], r, pal.accent, {emissive: true});
    ctx.disc([wx - 0.5, 1.42, zf], r * 0.42, pal.accent, {emissive: true});
    ctx.disc([wx + 0.62, 1.05, zf], r * 0.36, pal.accent, {emissive: true});
    ctx.disc([wx - 0.26, 0.8, zf], r * 0.3, pal.accent, {emissive: true});
    // drips
    for (const [ddx, len] of [
      [-0.4, 0.62],
      [0.18, 0.9],
      [0.52, 0.5],
    ]) {
      ctx.box({x: wx + ddx, y: 1.25 - len * 0.5 * splash, z: zf, w: 0.1, h: len * splash, d: 0.04, color: pal.accent, emissive: true});
    }
    ctx.glowAt([wx, 1.2, zf + 0.2], pal.accent, 2.2, 0.5 * splash);
  }
  if (circle > 0.01) {
    const zf = wz + 0.15;
    const r = 0.86 * circle;
    ctx.disc([wx, 1.08, zf], r, pal.accent, {emissive: true});
    ctx.disc([wx, 1.08, zf + 0.02], r * 0.76, '#070910', {emissive: true});
    ctx.glowAt([wx, 1.08, zf + 0.3], pal.accent, 2.6, 0.65 * circle);
  }

  // red flower growing by the wall
  if (flower > 0.01) {
    const fh = 0.7 * flower;
    ctx.box({x: wx + 1.6, y: 0.15 + fh / 2, z: wz + 0.1, w: 0.08, h: fh, d: 0.08, color: '#5E6A80'});
    const py = 0.2 + fh;
    for (const [ox, oy] of [
      [0, 0],
      [0.16, 0.05],
      [-0.16, 0.05],
      [0.06, 0.16],
      [-0.06, -0.14],
    ]) {
      ctx.disc([wx + 1.6 + ox, py + oy, wz + 0.16], 0.12 * flower, pal.accent, {emissive: true});
    }
    ctx.disc([wx + 1.6, py, wz + 0.19], 0.07 * flower, '#FFD36A', {emissive: true});
    ctx.glowAt([wx + 1.6, py, wz + 0.3], pal.accent, 0.9, 0.5 * flower);
  }

  // street lamp
  const lx = 4.55;
  const lz = -1.3;
  ctx.box({x: lx, y: 1.9, z: lz, w: 0.14, h: 3.8, d: 0.14, color: '#2B3144'});
  ctx.box({x: lx, y: 3.86, z: lz, w: 0.46, h: 0.42, d: 0.46, color: '#FFE2A4', emissive: true});
  ctx.box({x: lx, y: 4.14, z: lz, w: 0.62, h: 0.12, d: 0.62, color: '#2B3144'});
  ctx.glowAt([lx, 3.86, lz + 0.2], '#FFD28A', 1.7 * (0.92 + 0.08 * Math.sin(t * 8.1)), 0.55);
  ctx.reflect(lx, lz + 0.2, 1.5, 2.4, '#FFD28A', 0.16, t);
  if (splash > 0.01) ctx.reflect(wx, wz + 0.2, 1.8, 2.2, pal.accent, 0.2 * splash, t);

  if (contest) {
    // Greyest Family Contest stage: banner, bunting, podium and the golden key
    ctx.box({x: 0, y: 4.55, z: -2.9, w: 6.6, h: 0.86, d: 0.14, color: '#22283A'});
    ctx.box({x: 0, y: 4.55, z: -2.8, w: 6.3, h: 0.66, d: 0.08, color: '#3A1F2A'});
    ctx.text([0, 4.66, -2.74], 'GREYEST FAMILY CONTEST', {size: 0.36, fill: '#FFD34D', weight: 900, family: 'display', anchor: 'middle', depth: 1.2});
    ctx.text([0, 4.35, -2.74], 'PRIZE: ONE GOLDEN KEY', {size: 0.16, fill: '#FFF3D0', weight: 800, family: 'body', anchor: 'middle', depth: 1.2});
    for (const bx of [-3.2, -1.6, 0, 1.6, 3.2]) {
      ctx.box({x: bx, y: 4.0, z: -2.75, w: 0.5, h: 0.5, d: 0.06, color: bx === 0 ? '#FFD34D' : '#59627A', rotZ: Math.PI / 4});
    }
    // podium with the golden key on top
    ctx.box({x: 2.55, y: 0.58, z: -0.85, w: 0.9, h: 1.16, d: 0.62, color: '#343B52'});
    ctx.box({x: 2.55, y: 1.2, z: -0.85, w: 1.04, h: 0.12, d: 0.74, color: '#E8C36A'});
    ctx.box({x: 2.55, y: 1.49, z: -0.78, w: 0.42, h: 0.1, d: 0.08, color: '#FFD34D', emissive: true, rotZ: 0.18});
    ctx.box({x: 2.34, y: 1.49, z: -0.78, w: 0.22, h: 0.24, d: 0.08, color: '#FFD34D', emissive: true});
    ctx.box({x: 2.76, y: 1.42, z: -0.78, w: 0.09, h: 0.16, d: 0.08, color: '#FFD34D', emissive: true});
    ctx.glowAt([2.55, 1.5, -0.6], '#FFD34D', 1.1, 0.55);
    ctx.reflect(2.55, -0.5, 1.5, 2.2, '#FFD34D', 0.18, t);
  }
  if (scarf) {
    // red scarf hidden on the chimney
    ctx.box({x: -3.9, y: 3.62, z: ZW + 0.3, w: 0.2, h: 0.7, d: 0.14, color: pal.accent, emissive: true, rotZ: 0.2});
    ctx.glowAt([-3.9, 3.6, ZW + 0.5], pal.accent, 0.9, 0.45);
  }
  if (redBox) {
    // the birthday box with the red paintbrush inside
    ctx.box({x: 0.1, y: 0.16, z: 1.5, w: 0.72, h: 0.32, d: 0.52, color: '#B31F33'});
    ctx.box({x: 0.1, y: 0.35, z: 1.5, w: 0.78, h: 0.08, d: 0.58, color: pal.accent, emissive: true});
    ctx.box({x: 0.1, y: 0.5, z: 1.5, w: 0.24, h: 0.2, d: 0.06, color: pal.accent, emissive: true});
    ctx.glowAt([0.1, 0.34, 1.6], pal.accent, 1.15, 0.6);
  }
  if (medal) {
    // the medal for painting your door white
    ctx.disc([2.55, 3.05, ZW + 0.72], 0.3, '#FFD36A', {emissive: true});
    ctx.disc([2.55, 3.05, ZW + 0.74], 0.2, '#FFF0B8', {emissive: true});
    ctx.glowAt([2.55, 3.05, ZW + 0.9], '#FFD36A', 1.1, 0.55);
  }
  void t;
};

/* ------------------------------------------------------------------ */
/* Set 5: shadow hall                                                  */
/* ------------------------------------------------------------------ */

const wallShadow = (
  ctx: SceneCtx,
  wx: number,
  baseY: number,
  z: number,
  h: number,
  color: string,
  opts: {wave?: number; point?: number; sway?: number; glow?: string; opacity?: number; flip?: number} = {},
) => {
  const w = h * 0.36;
  const sway = opts.sway ?? 0;
  const s = opts.flip ?? 1;
  {
    const x = wx + s * sway * 0.6;
    ctx.addPoly(
      [
        [x - w * 0.42, baseY, z],
        [x + w * 0.42, baseY, z],
        [x + w * 0.52, baseY + h * 0.62, z],
        [x + w * 0.22, baseY + h * 0.74, z],
        [x - w * 0.22, baseY + h * 0.74, z],
        [x - w * 0.52, baseY + h * 0.62, z],
      ],
      color,
      {layer: 'bg', opacity: opts.opacity ?? 0.92},
    );
  }
  // head
  ctx.disc([wx + s * sway * 0.5, baseY + h * 0.86, z + 0.01], h * 0.17, color, {emissive: true, layer: 'bg', opacity: opts.opacity ?? 0.92});
  // legs
  ctx.addPoly(
    [
      [wx - w * 0.28 + s * sway * 0.4, baseY, z + 0.01],
      [wx - w * 0.04 + s * sway * 0.4, baseY, z + 0.01],
      [wx - w * 0.02 + s * sway * 0.6, baseY + h * 0.42, z + 0.01],
      [wx - w * 0.22 + s * sway * 0.6, baseY + h * 0.42, z + 0.01],
    ],
    color,
    {layer: 'bg', opacity: opts.opacity ?? 0.92},
  );
  ctx.addPoly(
    [
      [wx + w * 0.04 + s * sway * 0.4, baseY, z + 0.01],
      [wx + w * 0.3 + s * sway * 0.4, baseY, z + 0.01],
      [wx + w * 0.24 + s * sway * 0.6, baseY + h * 0.42, z + 0.01],
      [wx + w * 0.03 + s * sway * 0.6, baseY + h * 0.42, z + 0.01],
    ],
    color,
    {layer: 'bg', opacity: opts.opacity ?? 0.92},
  );
  if (opts.wave) {
    // arm raised and waving
    const a = 0.9 + opts.wave * 0.9;
    const sx = wx + s * w * 0.25;
    const sy = baseY + h * 0.68;
    const ex = sx + s * Math.sin(a) * h * 0.42;
    const ey = sy + Math.cos(a) * h * 0.42;
    ctx.addPoly(
      [
        [sx - w * 0.09, sy, z + 0.01],
        [sx + w * 0.09, sy, z + 0.01],
        [ex + w * 0.06, ey, z + 0.01],
        [ex - w * 0.06, ey, z + 0.01],
      ],
      color,
      {layer: 'bg', opacity: opts.opacity ?? 0.92},
    );
  }
  if (opts.point) {
    const sx = wx + s * w * 0.25;
    const sy = baseY + h * 0.66;
    const ex = sx + s * h * 0.5 * opts.point;
    const ey = sy + h * 0.04;
    ctx.addPoly(
      [
        [sx, sy - h * 0.06, z + 0.01],
        [sx, sy + h * 0.06, z + 0.01],
        [ex, ey + h * 0.04, z + 0.01],
        [ex, ey - h * 0.04, z + 0.01],
      ],
      color,
      {layer: 'bg', opacity: opts.opacity ?? 0.92},
    );
  }
  if (opts.glow) {
    ctx.glowAt([wx, baseY + h * 0.55, z + 0.2], opts.glow, h * 0.75, 0.38);
  }
};

const buildShadowHall = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const small = bool(props, 'smallShadow', false);
  const highlight = clamp01(num(props, 'highlight', 0));
  const dimOthers = clamp01(num(props, 'dimOthers', 0));
  const waveAll = bool(props, 'waveAll', false);
  const ZW = -4.6;

  ctx.light([0, 3.4, -2.8], pal.accent, 9, 0.75);
  ctx.light([-2.4, 2.2, -1.5], pal.accent2, 6, 0.45);
  ctx.light([0, 6, 4], '#8C86D8', 13, 0.3);

  ctx.quad([-9, 0, 5], [9, 0, 5], [9, 0, ZW], [-9, 0, ZW], '#151129', {layer: 'bg'});
  ctx.quad([-1.0, 0.01, 4.0], [1.0, 0.01, 4.0], [1.0, 0.01, ZW + 0.2], [-1.0, 0.01, ZW + 0.2], '#2A2250', {layer: 'bg'});
  ctx.quad([-7, 0, ZW], [7, 0, ZW], [7, 6.8, ZW], [-7, 6.8, ZW], '#231D3F', {layer: 'bg'});
  ctx.quad([-6.4, 0, 4.5], [-6.4, 0, ZW], [-6.4, 6.8, ZW], [-6.4, 6.8, 4.5], '#17132E', {layer: 'bg'});
  ctx.quad([6.4, 0, ZW], [6.4, 0, 4.5], [6.4, 6.8, 4.5], [6.4, 6.8, ZW], '#17132E', {layer: 'bg'});

  // pillars
  for (const cx of [-4.4, 4.4]) {
    ctx.box({x: cx, y: 2.9, z: -2.3, w: 0.56, h: 5.8, d: 0.56, color: '#2B2554'});
    ctx.box({x: cx, y: 5.85, z: -2.3, w: 0.8, h: 0.3, d: 0.8, color: '#372F6A'});
  }

  // hook rail
  ctx.box({x: 0, y: 3.72, z: ZW + 0.1, w: 8.6, h: 0.14, d: 0.16, color: '#4C4780'});

  // hanging shadows on silver hooks
  const xs = [-3.4, -2.25, -1.1, 0.05, 1.2, 2.35, 3.5];
  xs.forEach((wx, i) => {
    const hookY = 3.52;
    // silver hook
    ctx.box({x: wx, y: hookY - 0.08, z: ZW + 0.22, w: 0.1, h: 0.3, d: 0.1, color: '#C9D2EC', emissive: true, layer: 'bg'});
    const isFocus = small && i === 3;
    const dim = dimOthers > 0 && !isFocus ? 1 - 0.45 * dimOthers : 1;
    if (isFocus) {
      const h = 1.25;
      const baseY = 1.65 + Math.sin(t * 2.2) * 0.03;
      wallShadow(ctx, wx + 0.05, baseY, ZW + 0.12, h, '#070912', {
        glow: pal.accent,
        sway: Math.sin(t * 2.6) * 0.08,
        wave: 0.5 + 0.5 * Math.sin(t * 5.2),
        opacity: 0.96,
      });
      ctx.glowAt([wx, baseY + h * 0.5, ZW + 0.4], pal.accent, 1.5 + highlight * 0.8, 0.5 + highlight * 0.3);
    } else {
      const h = 1.72 + (i % 3) * 0.12;
      wallShadow(ctx, wx, 1.6, ZW + 0.12, h, '#080A16', {
        sway: Math.sin(t * 1.5 + i * 1.3) * 0.06,
        wave: waveAll ? 0.45 + 0.45 * Math.sin(t * 3.4 + i * 0.9) : i === 1 || i === 5 ? 0.5 + 0.5 * Math.sin(t * 3 + i) : 0,
        point: !waveAll && i === 2 ? 0.55 + 0.2 * Math.sin(t * 2) : 0,
        opacity: 0.9 * dim,
      });
    }
  });

  // pedestal under the chosen shadow
  if (small) {
    ctx.box({x: 0.05, y: 0.24, z: -3.9, w: 0.8, h: 0.48, d: 0.6, color: '#3A3270'});
    ctx.box({x: 0.05, y: 0.5, z: -3.9, w: 0.94, h: 0.08, d: 0.7, color: '#C9B2FF', emissive: true});
  }

  ctx.reflect(0.05, -3.6, 1.5 + highlight * 0.5, 2.6, pal.accent, 0.2 + highlight * 0.12, t);
  // floating candles
  for (const [cx, cy, cz] of [
    [-2.9, 2.5, -3.3],
    [2.7, 2.9, -3.4],
    [0.6, 4.4, -2.2],
  ] as V3[]) {
    ctx.box({x: cx, y: cy, z: cz, w: 0.12, h: 0.34, d: 0.12, color: '#F2EBDD'});
    ctx.box({x: cx, y: cy + 0.24, z: cz, w: 0.1, h: 0.18, d: 0.1, color: '#FFD98A', emissive: true});
    ctx.glowAt([cx, cy + 0.26, cz + 0.1], '#FFC65C', 0.9, 0.65);
  }

  // staircase on the right
  for (let i = 0; i < 5; i++) {
    ctx.box({x: 2.4 + i * 0.62, y: 0.14 + i * 0.28, z: -2.6 - i * 0.1, w: 0.66, h: 0.28, d: 1.3, color: '#332B62'});
  }
  ctx.box({x: 3.5, y: 1.25, z: -2.2, w: 3.4, h: 0.1, d: 0.1, color: '#4C468A', rotZ: 0.42, stroke: null});
  ctx.glowAt([4.2, 1.9, -3.0], pal.accent2, 1.6, 0.35);
  signBoard(ctx, props, pal, 0, 4.35, ZW + 0.16, 4.4);
};

/* ------------------------------------------------------------------ */
/* Set 6: attic                                                        */
/* ------------------------------------------------------------------ */

const buildAttic = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const shadowTo = clamp01(num(props, 'shadowTo', 0));
  const wallShadowProp = clamp01(num(props, 'wallShadow', 0));
  const ZW = -3.6;

  ctx.light([0.8, 3.0, -2.6], '#8FB0FF', 7, 0.7);
  ctx.light([-0.6, 1.6, -0.8], pal.accent, 5, 0.6);
  ctx.light([0, 5.5, 3.5], '#7C76C0', 11, 0.28);

  ctx.quad([-6, 0, 4.5], [6, 0, 4.5], [6, 0, ZW], [-6, 0, ZW], '#261F3A', {layer: 'bg'});
  for (let i = -5; i <= 5; i++) {
    ctx.quad([i * 1.05 - 0.03, 0.01, 4.2], [i * 1.05 + 0.03, 0.01, 4.2], [i * 1.05 + 0.03, 0.01, ZW], [i * 1.05 - 0.03, 0.01, ZW], '#191428', {layer: 'bg', opacity: 0.7});
  }
  ctx.quad([-6, 0, ZW], [6, 0, ZW], [6, 5.4, ZW], [-6, 5.4, ZW], '#2A2346', {layer: 'bg'});

  if (wallShadowProp > 0.01) {
    // the picked shadow, alive on the bedroom wall
    wallShadow(ctx, -1.25, 1.42 + Math.sin(t * 2.1) * 0.03, ZW + 0.12, 1.7, '#070912', {
      glow: pal.accent,
      sway: Math.sin(t * 2.4) * 0.09,
      wave: 0.5 + 0.5 * Math.sin(t * 5.4),
      opacity: 0.96 * wallShadowProp,
    });
  }

  // round window
  const wx = 0.9;
  const wy = 2.9;
  ctx.disc([wx, wy, ZW + 0.05], 0.74, '#8E9AC2', {emissive: true, layer: 'bg'});
  ctx.disc([wx, wy, ZW + 0.08], 0.6, '#152456', {emissive: true, layer: 'bg'});
  ctx.disc([wx + 0.2, wy + 0.16, ZW + 0.11], 0.22, '#FFF2C6', {emissive: true, layer: 'bg'});
  ctx.box({x: wx, y: wy, z: ZW + 0.12, w: 0.07, h: 1.2, d: 0.06, color: '#8E9AC2', stroke: null});
  ctx.box({x: wx, y: wy, z: ZW + 0.12, w: 1.2, h: 0.07, d: 0.06, color: '#8E9AC2', stroke: null});
  ctx.glowAt([wx, wy, ZW + 0.3], '#B9CCFF', 1.8, 0.4);

  ctx.reflect(wx, ZW + 0.4, 1.6, 2.8, '#B9CCFF', 0.14, t);
  // slanted roof beams
  ctx.box({x: -2.3, y: 4.2, z: -1.2, w: 5.2, h: 0.26, d: 0.34, color: '#3B2E52', rotZ: -0.42});
  ctx.box({x: 2.3, y: 4.2, z: -1.2, w: 5.2, h: 0.26, d: 0.34, color: '#3B2E52', rotZ: 0.42});
  ctx.box({x: 0, y: 4.95, z: -1.2, w: 8.4, h: 0.3, d: 0.4, color: '#33284A'});

  // trunks + boxes
  ctx.box({x: -2.1, y: 0.36, z: -2.3, w: 1.3, h: 0.72, d: 0.8, color: '#4A3A66'});
  ctx.box({x: -2.1, y: 0.74, z: -2.3, w: 1.36, h: 0.1, d: 0.86, color: '#5E4C80'});
  ctx.box({x: -2.9, y: 0.25, z: -1.6, w: 0.7, h: 0.5, d: 0.7, color: '#3E325A'});
  ctx.box({x: 2.2, y: 0.3, z: -2.4, w: 0.9, h: 0.6, d: 0.7, color: '#3A2F56'});

  // candle stool
  ctx.box({x: -0.15, y: 0.28, z: -2.45, w: 0.5, h: 0.56, d: 0.5, color: '#43365F'});

  // floor shadow creeping toward the girl
  const sx = 0.2;
  const sz = -0.5;
  const reach = 0.5 + 1.5 * shadowTo;
  if (shadowTo > 0.02) {
    ctx.addPoly(
      [
        [sx - 0.34, 0.02, sz + 0.3],
        [sx + 0.3, 0.02, sz + 0.3],
        [sx + 0.22, 0.02, sz - reach],
        [sx - 0.24, 0.02, sz - reach],
      ],
      '#06070F',
      {layer: 'bg', opacity: 0.85},
    );
    ctx.addPoly(
      [
        [sx - 0.2, 0.02, sz + 0.05],
        [sx + 0.18, 0.02, sz + 0.05],
        [sx + 0.26, 0.02, sz - 0.25],
        [sx - 0.26, 0.02, sz - 0.25],
      ],
      '#06070F',
      {layer: 'bg', opacity: 0.9 * shadowTo},
    );
    ctx.glowAt([sx, 0.1, sz - 0.3], pal.accent, 1.2, 0.25 * shadowTo);
  }
  signBoard(ctx, props, pal, -1.55, 3.72, ZW + 0.14, 2.5);
  void t;
};

/* ------------------------------------------------------------------ */
/* Set 7: bell tower                                                   */
/* ------------------------------------------------------------------ */

const buildBellTower = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const swing = clamp01(num(props, 'swing', 0));
  const ropeDrop = clamp01(num(props, 'ropeDrop', 0));
  const photo = bool(props, 'photo', false);
  const dark = bool(props, 'dark', false);
  const ladder = bool(props, 'ladder', false);
  const warning = bool(props, 'warning', false);
  const townWake = bool(props, 'townWake', false);
  const calendar = bool(props, 'calendar', false);
  const amber = pal.accent;

  ctx.light([0, 4.2, -0.4], amber, 9, 0.8 * (1 - 0.55 * (dark ? 1 : 0)));
  if (townWake) {
    ctx.light([-3.4, 2.2, -4.4], '#FFC66E', 7, 0.55);
    ctx.light([3.4, 2.2, -4.4], '#FFC66E', 7, 0.55);
  }
  ctx.light([-3.2, 5.5, -2.5], '#8FAEFF', 14, 0.42);
  ctx.light([0, 6.5, 4], '#8494CC', 12, 0.26);

  // sky decorations (bg)
  const stars: [number, number, number][] = [
    [-4.2, 6.4, -9.2],
    [-1.4, 7.3, -9.4],
    [0.8, 6.6, -9.5],
    [2.6, 7.4, -9.3],
    [4.4, 6.2, -9.1],
    [-3.0, 5.2, -9.6],
    [3.6, 5.6, -9.5],
    [1.8, 5.9, -9.4],
    [-5.0, 7.0, -9.2],
    [5.0, 7.2, -9.2],
  ];
  stars.forEach(([sx, sy, sz], i) => {
    const tw = 0.55 + 0.45 * Math.sin(t * 2.2 + i * 1.7);
    ctx.disc([sx, sy, sz], 0.08, '#E8EEFF', {emissive: true, layer: 'bg', opacity: 0.5 + 0.4 * tw});
  });
  ctx.disc([-2.7, 6.0, -9.8], 0.85, '#E8EEFF', {emissive: true, layer: 'bg'});
  ctx.glowAt([-2.7, 6.0, -9.4], '#BFD0FF', 2.6, 0.35);

  // skyline (bg)
  ctx.addPoly(
    [
      [-8, -0.4, -8.4],
      [-8, 0.9, -8.4],
      [-5.6, 0.9, -8.4],
      [-5.6, 1.5, -6.2],
      [-5.0, 1.5, -6.2],
      [-5.0, 0.6, -8.4],
      [-2.6, 0.6, -8.4],
      [-2.6, 1.3, -6.4],
      [-2.0, 1.3, -6.4],
      [-2.0, 0.4, -8.4],
      [0.6, 0.4, -8.4],
      [0.6, 1.7, -6.0],
      [1.3, 1.7, -6.0],
      [1.3, 0.7, -8.4],
      [3.8, 0.7, -8.4],
      [3.8, 1.2, -6.3],
      [4.4, 1.2, -6.3],
      [4.4, 0.5, -8.4],
      [8, 0.5, -8.4],
      [8, -0.4, -8.4],
    ],
    '#0B1022',
    {layer: 'bg'},
  );
  if (!dark) {
    const wins: [number, number][] = [
      [-6.6, 0.35],
      [-3.6, 0.25],
      [-1.2, 0.15],
      [2.2, 0.35],
      [5.6, 0.2],
      [0.9, 0.9],
    ];
    wins.forEach(([x, y]) => {
      ctx.quad([x, y, -8.35], [x + 0.18, y, -8.35], [x + 0.18, y + 0.26, -8.35], [x, y + 0.26, -8.35], '#FFC66E', {layer: 'bg'});
    });
  }

  if (townWake) {
    // every window in town is lit and neighbours wave from the skyline
    const more: [number, number][] = [[-7.2, 0.5], [-4.4, 0.6], [-3.0, 0.35], [-0.4, 0.55], [0.2, 0.2], [3.0, 0.45], [4.8, 0.65], [-5.8, 0.2], [6.6, 0.3]];
    more.forEach(([wx, wy], i) => {
      ctx.quad([wx, wy, -8.33], [wx + 0.22, wy, -8.33], [wx + 0.22, wy + 0.3, -8.33], [wx, wy + 0.3, -8.33], '#FFD37A', {layer: 'bg'});
      ctx.glowAt([wx + 0.1, wy + 0.15, -8.2], '#FFC66E', 0.75 + (i % 3) * 0.12, 0.42);
    });
  }

  // tower floor
  ctx.quad([-6, 0, 13], [6, 0, 13], [6, 0, -4.4], [-6, 0, -4.4], '#222A42', {layer: 'bg'});
  for (let i = -3; i <= 3; i++) {
    ctx.quad([i * 1.5 - 0.04, 0.01, 4.2], [i * 1.5 + 0.04, 0.01, 4.2], [i * 1.5 + 0.04, 0.01, -4.2], [i * 1.5 - 0.04, 0.01, -4.2], '#192036', {layer: 'bg', opacity: 0.6});
  }
  // low parapet at the back
  ctx.box({x: 0, y: 0.5, z: -3.9, w: 10.5, h: 1.0, d: 0.42, color: '#2E3854'});
  ctx.box({x: 0, y: 1.04, z: -3.9, w: 10.7, h: 0.14, d: 0.56, color: '#3D4A6E'});
  // side posts
  ctx.box({x: -5.0, y: 2.9, z: -3.9, w: 0.5, h: 5.8, d: 0.5, color: '#2E3854'});
  ctx.box({x: 5.0, y: 2.9, z: -3.9, w: 0.5, h: 5.8, d: 0.5, color: '#2E3854'});

  // wooden frame
  for (const px of [-1.95, 1.95]) {
    ctx.box({x: px, y: 2.9, z: -0.9, w: 0.42, h: 5.8, d: 0.42, color: '#3E302A'});
  }
  ctx.box({x: 0, y: 5.45, z: -0.9, w: 5.2, h: 0.42, d: 0.5, color: '#4A3A32'});
  // read-the-rule signs in the world
  ctx.box({x: 0, y: 6.14, z: -0.82, w: 4.3, h: 0.72, d: 0.14, color: '#1B2135'});
  ctx.box({x: 0, y: 6.14, z: -0.73, w: 4.08, h: 0.56, d: 0.06, color: '#38281F'});
  ctx.text([0, 6.2, -0.68], 'THE WINTER BELL', {size: 0.34, fill: '#FFE066', weight: 900, family: 'display', anchor: 'middle', depth: 1.1});
  ctx.text([0, 5.9, -0.68], 'RING ONCE  •  WIN EVERYTHING', {size: 0.135, fill: '#FFF3D0', weight: 800, family: 'body', anchor: 'middle', depth: 1.1});
  ctx.box({x: -1.95, y: 2.75, z: -0.67, w: 0.62, h: 0.82, d: 0.08, color: '#F4F1E6'});
  ctx.box({x: -1.95, y: 3.04, z: -0.62, w: 0.62, h: 0.22, d: 0.07, color: '#C93642'});
  ctx.text([-1.95, 2.74, -0.61], 'DEC', {size: 0.16, fill: '#20263A', weight: 900, family: 'body', anchor: 'middle', depth: 0.9});
  ctx.text([-1.95, 2.54, -0.61], calendar ? '24' : '31', {size: 0.22, fill: '#20263A', weight: 900, family: 'display', anchor: 'middle', depth: 0.9});
  ctx.box({x: -1.1, y: 4.9, z: -0.9, w: 1.9, h: 0.22, d: 0.3, color: '#3E302A', rotZ: 0.72});
  ctx.box({x: 1.1, y: 4.9, z: -0.9, w: 1.9, h: 0.22, d: 0.3, color: '#3E302A', rotZ: -0.72});

  // the great bell (swings around the beam pivot)
  const pivot: V3 = [0, 5.2, -0.9];
  const ang = Math.sin(t * 2.3) * 0.3 * swing;
  const bellCol = dark ? '#8A6A2E' : '#D9A43C';
  const bell = (y: number, w: number, h: number, d: number, color: string, extra: {rotZ?: number; emissive?: boolean} = {}) => {
    ctx.box({x: 0, y, z: -0.9, w, h, d, color, pivot, rotZ: ang + (extra.rotZ ?? 0), emissive: extra.emissive});
  };
  bell(5.12, 0.52, 0.34, 0.52, '#3A2C24');
  bell(4.86, 0.72, 0.24, 0.72, bellCol);
  bell(4.5, 1.0, 0.5, 1.0, bellCol);
  bell(4.1, 1.18, 0.34, 1.18, bellCol);
  bell(3.82, 1.4, 0.26, 1.4, bellCol, {emissive: !dark});
  bell(3.66, 1.54, 0.1, 1.54, '#F2C25C', {emissive: !dark});
  bell(3.5, 0.28, 0.32, 0.28, '#4A3A2A');
  bell(4.3, 1.2, 0.08, 1.2, '#FFE08A', {rotZ: 0, emissive: !dark});
  if (!dark) {
    ctx.glowAt([0, 4.1, -0.5], amber, 2.7, 0.5);
    ctx.glowAt([0, 5.0, -0.5], amber, 1.4, 0.35);
  }

  // rope
  const ropeTop = 3.42;
  const ropeLen = 2.5;
  const rx = Math.sin(ang) * (ropeTop - 1.0);
  ctx.box({
    x: -Math.sin(ang) * 2.2,
    y: 2.2,
    z: -0.9 + Math.sin(ang) * 0.15,
    w: 0.1,
    h: ropeLen + 0.9,
    d: 0.1,
    color: ropeDrop > 0.4 ? '#F2D48A' : '#C9B28A',
    pivot,
    rotZ: ang - Math.sin(ang) * 0.0,
    emissive: ropeDrop > 0.4,
  });
  ctx.box({x: -Math.sin(ang) * 2.2, y: 0.92, z: -0.9 + Math.sin(ang) * 0.15, w: 0.22, h: 0.2, d: 0.22, color: '#B89F78', pivot, rotZ: ang});
  void rx;
  if (ropeDrop > 0.01) {
    ctx.glowAt([0, 1.2, 0.0], amber, 1.6, 0.5 * ropeDrop);
  }
  if (!dark) {
    ctx.reflect(0, -0.4, 2.2, 3.4, amber, 0.18 * (0.9 + 0.1 * Math.sin(t * 5.2)) + ropeDrop * 0.14, t);
  }

  if (warning) {
    ctx.box({x: 0, y: 3.3, z: 0.2, w: 1.55, h: 0.32, d: 0.05, color: '#2A1E1A'});
    ctx.text([0, 3.3, 0.26], 'DO NOT HOLD THE ROPE', {size: 0.105, fill: '#FFE7B0', weight: 900, family: 'body', anchor: 'middle', depth: 1.9});
  }

  if (photo) {
    const card: V3 = [0.55, 3.05, 0.15];
    ctx.box({x: card[0], y: card[1], z: card[2], w: 0.74, h: 0.94, d: 0.06, color: '#F4F1E6', emissive: true, rotY: -0.18});
    // tiny portrait of June
    ctx.box({x: card[0] - 0.02, y: card[1] + 0.08, z: card[2] + 0.05, w: 0.4, h: 0.46, d: 0.03, color: '#7A5A48'});
    ctx.box({x: card[0] - 0.02, y: card[1] + 0.26, z: card[2] + 0.07, w: 0.2, h: 0.18, d: 0.03, color: '#F1C6A4'});
    ctx.box({x: card[0] - 0.02, y: card[1] + 0.42, z: card[2] + 0.07, w: 0.24, h: 0.12, d: 0.03, color: '#6A3B24'});
    ctx.text([card[0], card[1] - 0.31, card[2] + 0.055], 'NEXT WINTER', {size: 0.072, fill: '#B32636', weight: 800, family: 'body', anchor: 'middle'});
    ctx.glowAt([card[0], card[1], card[2] + 0.2], amber, 1.5, 0.45);
  }

  if (ladder) {
    for (const lx of [-1.25, -0.65]) {
      ctx.box({x: lx, y: 1.5, z: 0.35, w: 0.1, h: 3.0, d: 0.1, color: '#C9B28A'});
    }
    for (let i = 0; i < 5; i++) {
      ctx.box({x: -0.95, y: 0.35 + i * 0.58, z: 0.35, w: 0.6, h: 0.08, d: 0.09, color: '#C9B28A'});
    }
  }
};

/* ------------------------------------------------------------------ */
/* Set 8: mirror hall (your reflection leaves at midnight)             */
/* ------------------------------------------------------------------ */

const buildMirrorHall = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const glassGlow = clamp01(num(props, 'glassGlow', 0.35));
  const handprints = bool(props, 'handprints', false);
  const crack = bool(props, 'crack', false);
  const mirrorOpen = clamp01(num(props, 'mirrorOpen', 0));
  const ZW = -5.0;
  const ZG = -4.42; // glass plane (the "reflection" cast stands behind it at z ~ -4.7)
  const fl = 0.9 + 0.1 * Math.sin(t * 6.8) + 0.04 * Math.sin(t * 17.2);
  const flB = 0.88 + 0.12 * Math.sin(t * 9.4 + 1.1);

  ctx.light([0, 2.3, -3.6], pal.accent2, 10, 0.62 * fl);
  ctx.light([-3.4, 2.6, -1.6], pal.accent, 6, 0.45 * flB);
  ctx.light([2.8, 1.6, 0.4], '#FFC77A', 4.5, 0.5 * flB);
  ctx.light([0, 6.2, 3.6], '#7E96D8', 14, 0.28);

  // room shell
  ctx.quad([-8, 0, 5], [8, 0, 5], [8, 0, ZW], [-8, 0, ZW], '#0B1626', {layer: 'bg'});
  for (let ix = -4; ix < 4; ix++) {
    for (let iz = -4; iz < 4; iz++) {
      if ((ix + iz) % 2 === 0) {
        const x0 = ix * 1.3 + 0.3;
        const z0 = iz * 1.25 - 0.2;
        ctx.quad([x0, 0.01, z0], [x0 + 1.25, 0.01, z0], [x0 + 1.25, 0.01, z0 - 1.2], [x0, 0.01, z0 - 1.2], '#13263C', {layer: 'bg', opacity: 0.7});
      }
    }
  }
  ctx.quad([-7, 0, ZW], [7, 0, ZW], [7, 6.4, ZW], [-7, 6.4, ZW], '#142338', {layer: 'bg'});
  ctx.quad([-6.5, 0, 4.5], [-6.5, 0, ZW], [-6.5, 6.4, ZW], [-6.5, 6.4, 4.5], '#0C1828', {layer: 'bg'});
  ctx.quad([6.5, 0, ZW], [6.5, 0, 4.5], [6.5, 6.4, 4.5], [6.5, 6.4, ZW], '#0C1828', {layer: 'bg'});

  // ceiling bulbs (flicker)
  for (const [bx, bz, ph] of [
    [-1.7, -1.4, 0.0],
    [0, -2.0, 1.3],
    [1.7, -1.4, 2.1],
  ] as [number, number, number][]) {
    const flick = 0.72 + 0.28 * Math.abs(Math.sin(t * 7.3 + ph));
    ctx.box({x: bx, y: 5.35, z: bz, w: 0.06, h: 0.7, d: 0.06, color: '#20293E', stroke: null});
    ctx.box({x: bx, y: 4.92, z: bz, w: 0.24, h: 0.24, d: 0.24, color: '#FFF0C8', emissive: true});
    ctx.glowAt([bx, 4.9, bz + 0.1], '#FFE2A8', 1.5 * flick, 0.42 * flick);
  }

  // big ornate mirror on the back wall
  const frameCol = '#9FB4D6';
  ctx.box({x: -1.06, y: 2.05, z: ZG - 0.02, w: 0.2, h: 3.5, d: 0.3, color: frameCol});
  ctx.box({x: 1.06, y: 2.05, z: ZG - 0.02, w: 0.2, h: 3.5, d: 0.3, color: frameCol});
  ctx.box({x: 0, y: 3.74, z: ZG - 0.02, w: 2.32, h: 0.24, d: 0.34, color: frameCol});
  ctx.box({x: 0, y: 0.36, z: ZG - 0.02, w: 2.16, h: 0.22, d: 0.34, color: frameCol});
  ctx.box({x: 0, y: 4.02, z: ZG, w: 1.1, h: 0.3, d: 0.2, color: pal.accent2, emissive: true});
  ctx.box({x: 0, y: 2.05, z: ZG - 0.22, w: 1.92, h: 3.16, d: 0.04, color: '#0A1424'});
  if (mirrorOpen > 0.01) {
    ctx.box({x: 0, y: 2.05, z: ZG - 0.28, w: 1.92, h: 3.16, d: 0.04, color: pal.accent2, emissive: true});
    ctx.glowAt([0, 2.0, ZG + 0.3], pal.accent2, 3.2, 0.72 * mirrorOpen);
  }
  // glass pane (translucent, tinted, in front of the reflection cast)
  ctx.box({x: 0, y: 2.05, z: ZG, w: 1.94, h: 3.18, d: 0.04, color: '#BFEAFF', emissive: true, alpha: 0.17});
  // diagonal glass shine
  ctx.box({x: -0.42, y: 2.6, z: ZG + 0.04, w: 0.1, h: 1.5, d: 0.02, color: '#E8FBFF', emissive: true, alpha: 0.36, rotZ: -0.5, stroke: null});
  ctx.box({x: -0.14, y: 2.6, z: ZG + 0.04, w: 0.04, h: 1.1, d: 0.02, color: '#E8FBFF', emissive: true, alpha: 0.24, rotZ: -0.5, stroke: null});
  ctx.glowAt([0, 2.2, ZG + 0.2], pal.accent2, 2.4, 0.3 + glassGlow * 0.3);
  ctx.glowAt([0, 3.2, ZG + 0.2], '#FFFFFF', 1.1, 0.25 + 0.06 * Math.sin(t * 3.4));
  ctx.reflect(0, ZG + 0.3, 2.3, 4.2, pal.accent2, 0.18 + glassGlow * 0.16 + mirrorOpen * 0.2, t);

  if (handprints) {
    // two glowing hand prints on the glass (one from him, one from her)
    for (const [hx, hy, col] of [
      [-0.38, 1.72, '#FFE6B0'],
      [0.38, 1.72, pal.accent2],
    ] as [number, number, string][]) {
      ctx.box({x: hx, y: hy, z: ZG + 0.06, w: 0.24, h: 0.26, d: 0.02, color: col, emissive: true, alpha: 0.85, stroke: null});
      for (const fx of [-0.09, -0.03, 0.03, 0.09]) {
        ctx.box({x: hx + fx, y: hy + 0.2, z: ZG + 0.06, w: 0.045, h: 0.16, d: 0.02, color: col, emissive: true, alpha: 0.85, stroke: null});
      }
      ctx.glowAt([hx, hy + 0.1, ZG + 0.12], col, 0.55, 0.5);
    }
  }
  if (crack) {
    const cx = 0.12;
    const cy = 2.12;
    const lines: [number, number, number][] = [
      [0.55, 0.9, 0.12],
      [-0.45, 0.72, -0.1],
      [0.25, 0.68, 0.5],
      [-0.25, 0.6, -0.55],
      [0.35, 0.42, 1.0],
    ];
    for (const [dx, len, rot] of lines) {
      ctx.box({x: cx + dx * 0.5, y: cy + dx * 0.35, z: ZG + 0.07, w: 0.055, h: len, d: 0.02, color: '#E8FBFF', emissive: true, rotZ: rot, stroke: null});
    }
    ctx.glowAt([cx, cy, ZG + 0.15], '#E8FBFF', 1.1, 0.5);
  }

  const cloth = clamp01(num(props, 'cloth', 0));
  if (cloth > 0.01) {
    const ch = 3.26 * cloth;
    ctx.box({x: 0, y: 3.66 - ch / 2, z: ZG + 0.12, w: 2.06, h: ch, d: 0.08, color: '#CFC4AC'});
    ctx.box({x: 0, y: 3.66 - ch + 0.07, z: ZG + 0.17, w: 2.1, h: 0.15, d: 0.06, color: '#B8AD94'});
    ctx.box({x: -0.55, y: 3.66 - ch / 2, z: ZG + 0.17, w: 0.08, h: ch * 0.94, d: 0.04, color: '#B8AD94', stroke: null});
    ctx.box({x: 0.5, y: 3.66 - ch / 2, z: ZG + 0.17, w: 0.08, h: ch * 0.94, d: 0.04, color: '#B8AD94', stroke: null});
  }
  if (bool(props, 'backDoor', false)) {
    ctx.box({x: 1.2, y: 1.25, z: ZG + 0.0, w: 0.44, h: 2.06, d: 0.24, color: '#0A1424'});
    ctx.box({x: 1.24, y: 1.25, z: ZG + 0.04, w: 0.24, h: 1.84, d: 0.1, color: pal.accent2, emissive: true});
    ctx.glowAt([1.24, 1.3, ZG + 0.3], pal.accent2, 1.7, 0.55);
    ctx.reflect(1.24, ZG + 0.4, 1.1, 2.4, pal.accent2, 0.18, t);
  }

  // side mirrors on the walls (angled)
  for (const side of [-1, 1] as const) {
    ctx.box({x: side * 4.9, y: 2.0, z: -2.2, w: 0.22, h: 3.0, d: 1.5, color: '#2C4264', rotY: side * 0.5});
    ctx.box({x: side * 4.82, y: 2.0, z: -2.16, w: 0.1, h: 2.6, d: 1.16, color: '#9FD8F0', emissive: true, alpha: 0.55, rotY: side * 0.5});
    ctx.glowAt([side * 4.4, 2.1, -2.1], pal.accent2, 1.7, 0.22);
  }

  // vanity + sink (left) and candles (right)
  ctx.box({x: -2.7, y: 0.72, z: 0.35, w: 1.5, h: 0.14, d: 0.7, color: '#D9DEEA'});
  ctx.box({x: -2.7, y: 0.36, z: 0.35, w: 1.3, h: 0.72, d: 0.56, color: '#2E4664'});
  ctx.box({x: -2.7, y: 0.84, z: 0.35, w: 0.72, h: 0.12, d: 0.42, color: '#9FD8F0', emissive: true});
  ctx.box({x: -2.7, y: 1.06, z: 0.08, w: 0.12, h: 0.3, d: 0.12, color: '#C7D6EE'});
  ctx.box({x: -2.7, y: 1.2, z: 0.2, w: 0.1, h: 0.1, d: 0.26, color: '#C7D6EE'});
  ctx.box({x: -3.42, y: 1.12, z: 0.3, w: 0.16, h: 0.5, d: 0.16, color: '#F2ECDD'});
  ctx.box({x: -3.42, y: 1.46, z: 0.3, w: 0.1, h: 0.2, d: 0.1, color: '#FFD37A', emissive: true});
  ctx.glowAt([-3.42, 1.44, 0.4], '#FFC65C', 1.0 * flB, 0.6 * flB);
  ctx.reflect(-2.7, 0.7, 1.2, 1.6, '#9FD8F0', 0.12, t);

  for (const [cx, cz] of [
    [2.75, 0.2],
    [3.15, -0.5],
    [2.45, -0.9],
  ] as [number, number][]) {
    const cy = 0.32 + (Math.abs(cx - 2.75) < 0.05 ? 0 : 0.18);
    ctx.box({x: cx, y: cy, z: cz, w: 0.3, h: 0.6, d: 0.3, color: '#3A4E72'});
    ctx.box({x: cx, y: cy + 0.44, z: cz, w: 0.12, h: 0.3, d: 0.12, color: '#F2ECDD'});
    const f2 = 0.78 + 0.22 * Math.abs(Math.sin(t * 10.2 + cx * 3));
    ctx.box({x: cx, y: cy + 0.68, z: cz, w: 0.11 * f2, h: 0.2 * f2, d: 0.11, color: '#FFD37A', emissive: true});
    ctx.glowAt([cx, cy + 0.7, cz + 0.1], '#FFC65C', 0.95 * f2, 0.6 * f2);
  }
  ctx.reflect(2.75, 0.5, 1.3, 1.6, '#FFC77A', 0.13 * flB, t);
  signBoard(ctx, props, pal, 0, 4.62, ZW + 0.14, 3.2);
};

/* ------------------------------------------------------------------ */
/* Set 9: last train platform                                          */
/* ------------------------------------------------------------------ */

const buildTrainPlatform = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const trainOpen = clamp01(num(props, 'trainOpen', 0));
  const whistle = clamp01(num(props, 'whistle', 0));
  const ticket = bool(props, 'ticket', false);
  const ZT = -5.4; // train side plane
  const ZE = -2.9; // platform edge
  const flL = 0.86 + 0.14 * Math.abs(Math.sin(t * 6.2 + 0.4));
  const flC = 0.82 + 0.18 * Math.abs(Math.sin(t * 8.1 + 1.7));

  ctx.light([0, 3.4, -3.4], pal.accent, 9, 0.55 * flL);
  ctx.light([-2.4, 4.2, 0.6], '#FFD89A', 7, 0.5 * flC);
  ctx.light([2.6, 4.0, 0.6], '#FFD89A', 7, 0.42 * flL);
  ctx.light([0, 6.5, 3.6], '#7E96D8', 13, 0.3);

  // night sky + far town silhouette (bg)
  ctx.disc([-3.6, 5.6, -11], 0.7, '#E8EEFF', {emissive: true, layer: 'bg'});
  ctx.glowAt([-3.6, 5.6, -10.6], '#BFD0FF', 2.2, 0.3);
  ctx.addPoly(
    [
      [-10, -0.5, -9.5],
      [-10, 1.4, -9.5],
      [-6.2, 1.4, -9.5],
      [-6.2, 2.4, -9.5],
      [-4.6, 2.4, -9.5],
      [-4.6, 1.2, -9.5],
      [-1.4, 1.2, -9.5],
      [-1.4, 2.0, -9.5],
      [0.6, 2.0, -9.5],
      [0.6, 1.2, -9.5],
      [3.8, 1.2, -9.5],
      [3.8, 2.2, -9.5],
      [5.4, 2.2, -9.5],
      [5.4, 1.3, -9.5],
      [10, 1.3, -9.5],
      [10, -0.5, -9.5],
    ],
    '#0B1226',
    {layer: 'bg'},
  );
  for (const [wx, wy] of [
    [-5.6, 1.5],
    [-4.2, 0.7],
    [-1.0, 0.5],
    [1.4, 0.6],
    [4.4, 1.5],
  ] as [number, number][]) {
    ctx.quad([wx, wy, -9.45], [wx + 0.22, wy, -9.45], [wx + 0.22, wy + 0.3, -9.45], [wx, wy + 0.3, -9.45], '#FFC66E', {layer: 'bg', opacity: 0.85});
  }

  // gravel + rails + sleepers
  ctx.quad([-10, -0.4, ZT - 3.2], [10, -0.4, ZT - 3.2], [10, 0, ZE - 0.15], [-10, 0, ZE - 0.15], '#1A1F2E', {layer: 'bg'});
  for (const rz of [-3.3, -3.75, -4.2]) {
    ctx.box({x: 0, y: -0.02, z: rz, w: 14, h: 0.12, d: 0.24, color: '#2A3044', layer: 'bg', stroke: null});
  }
  ctx.box({x: 0, y: 0.07, z: -3.05, w: 14, h: 0.12, d: 0.1, color: '#8E9AB8', layer: 'bg', stroke: null});
  ctx.box({x: 0, y: 0.07, z: -4.45, w: 14, h: 0.12, d: 0.1, color: '#8E9AB8', layer: 'bg', stroke: null});

  // platform deck + yellow safety line + edge
  ctx.quad([-9, 0, 5], [9, 0, 5], [9, 0, ZE], [-9, 0, ZE], '#252C42', {layer: 'bg'});
  for (let i = -4; i <= 4; i++) {
    ctx.quad([i * 1.6 - 0.03, 0.01, 4.6], [i * 1.6 + 0.03, 0.01, 4.6], [i * 1.6 + 0.03, 0.01, ZE], [i * 1.6 - 0.03, 0.01, ZE], '#1C2336', {layer: 'bg', opacity: 0.7});
  }
  ctx.quad([-9, 0.02, ZE + 0.42], [9, 0.02, ZE + 0.42], [9, 0.02, ZE + 0.14], [-9, 0.02, ZE + 0.14], '#E8B53A', {layer: 'bg', opacity: 0.85});
  ctx.box({x: 0, y: 0.05, z: ZE - 0.02, w: 14, h: 0.12, d: 0.12, color: '#39425C', layer: 'bg', stroke: null});

  // the train (long dark-blue body along the platform edge)
  const bodyY = 1.72;
  const bodyH = 3.15;
  ctx.box({x: 0, y: bodyY, z: ZT, w: 18, h: bodyH, d: 2.2, color: '#16243F'});
  ctx.box({x: 0, y: 0.42, z: ZT, w: 18, h: 0.5, d: 2.0, color: '#0E182C'});
  ctx.box({x: 0, y: 2.42, z: ZT + 1.12, w: 18, h: 0.16, d: 0.06, color: pal.accent, emissive: true});
  ctx.box({x: 0, y: 3.34, z: ZT, w: 18, h: 0.22, d: 2.3, color: '#22314F'});
  ctx.box({x: 0, y: 3.58, z: ZT, w: 8.6, h: 0.2, d: 1.7, color: '#263758'});
  // windows (warm) + passengers silhouettes
  for (let i = 0; i < 7; i++) {
    const wx = -5.4 + i * 1.8;
    if (Math.abs(wx - 0.9) < 0.6) continue; // door slot
    ctx.box({x: wx, y: 1.92, z: ZT + 1.1, w: 1.1, h: 0.86, d: 0.05, color: '#FFD98C', emissive: true});
    ctx.box({x: wx, y: 1.92, z: ZT + 1.14, w: 0.08, h: 0.86, d: 0.04, color: '#22314F', stroke: null});
    if (i % 2 === 0) {
      ctx.box({x: wx - 0.24, y: 1.76, z: ZT + 1.16, w: 0.34, h: 0.42, d: 0.04, color: '#4A3A2E', stroke: null});
      ctx.box({x: wx - 0.24, y: 2.0, z: ZT + 1.16, w: 0.22, h: 0.2, d: 0.04, color: '#2A2F44', stroke: null});
    }
  }
  // door (right of centre, x = 0.9)
  const dx = 0.9;
  ctx.box({x: dx, y: 1.5, z: ZT + 1.12, w: 1.24, h: 2.5, d: 0.08, color: trainOpen > 0.05 ? '#FFD98C' : '#1E3158', emissive: trainOpen > 0.05});
  if (trainOpen > 0.05) {
    ctx.box({x: dx, y: 0.22, z: ZT + 0.4, w: 1.1, h: 0.28, d: 0.5, color: '#2A3854'});
    ctx.box({x: dx - 0.9, y: 1.5, z: ZT + 1.2, w: 0.5, h: 2.44, d: 0.07, color: '#1E3158', rotY: -trainOpen * 0.9});
    ctx.glowAt([dx, 1.6, ZT + 1.5], '#FFD98C', 2.4 + trainOpen, 0.45 + trainOpen * 0.3);
    ctx.reflect(dx, ZE - 0.1, 1.7, 3.6, '#FFD98C', 0.16 + trainOpen * 0.24, t, 1);
  }
  // headlight + taillight + whistle steam
  ctx.box({x: -4.6, y: 2.25, z: ZT + 1.12, w: 0.5, h: 0.5, d: 0.12, color: '#FFF6D8', emissive: true});
  ctx.glowAt([-4.6, 2.25, ZT + 1.3], '#FFF0C0', 2.2, 0.75);
  ctx.box({x: 5.1, y: 1.6, z: ZT + 1.12, w: 0.4, h: 0.66, d: 0.1, color: '#FF4458', emissive: true});
  ctx.glowAt([5.1, 1.6, ZT + 1.3], '#FF4458', 1.4, 0.5);
  if (whistle > 0.01) {
    ctx.box({x: -4.2, y: 3.74, z: ZT + 0.6, w: 0.24, h: 0.2, d: 0.24, color: '#D9A43C', emissive: true});
    for (let i = 0; i < 4; i++) {
      const ph = (t * 1.8 + i * 0.25) % 1;
      ctx.disc([-4.2 + i * 0.18, 4.0 + ph * 1.8, ZT + 0.8], 0.3 + ph * 0.7, '#DCE6FF', {layer: 'bg', opacity: whistle * 0.3 * (1 - ph)});
    }
    ctx.glowAt([-4.2, 4.1, ZT + 0.8], '#FFE9A8', 1.8, 0.4 * whistle);
  }

  // canopy roof + pillars + hanging lamps
  ctx.box({x: 0, y: 5.2, z: 0.8, w: 13, h: 0.26, d: 5.2, color: '#1A2136'});
  ctx.box({x: 0, y: 4.94, z: 0.8, w: 13, h: 0.16, d: 0.3, color: '#2A3450'});
  for (const [px, pz] of [
    [-3.7, 2.6],
    [3.7, 2.6],
    [-3.7, -0.8],
    [3.7, -0.8],
  ] as [number, number][]) {
    ctx.box({x: px, y: 2.55, z: pz, w: 0.34, h: 5.1, d: 0.34, color: '#2A3450'});
    ctx.box({x: px, y: 0.22, z: pz, w: 0.5, h: 0.44, d: 0.5, color: '#3A4666'});
  }
  for (const [lx, ph] of [
    [-2.5, 0.3],
    [0, 1.5],
    [2.5, 2.4],
  ] as [number, number][]) {
    const fl = 0.7 + 0.3 * Math.abs(Math.sin(t * 7.6 + ph));
    ctx.box({x: lx, y: 4.55, z: -0.4, w: 0.06, h: 0.6, d: 0.06, color: '#20293E', stroke: null});
    ctx.box({x: lx, y: 4.1, z: -0.4, w: 0.52, h: 0.2, d: 0.32, color: '#FFF0C8', emissive: true});
    ctx.glowAt([lx, 4.05, -0.3], '#FFE2A8', 2.0 * fl, 0.42 * fl);
    ctx.reflect(lx, -0.2, 1.8, 3.0, '#FFE2A8', 0.13 * fl, t);
  }

  // bench (left) + sign + clock
  ctx.box({x: -3.0, y: 0.52, z: 1.7, w: 2.2, h: 0.14, d: 0.6, color: '#6A4E36'});
  ctx.box({x: -3.0, y: 1.0, z: 1.98, w: 2.2, h: 0.62, d: 0.12, color: '#5E452F'});
  ctx.box({x: -3.95, y: 0.26, z: 1.7, w: 0.12, h: 0.52, d: 0.56, color: '#20293E'});
  ctx.box({x: -2.05, y: 0.26, z: 1.7, w: 0.12, h: 0.52, d: 0.56, color: '#20293E'});
  // station sign hanging on the right
  ctx.box({x: 2.5, y: 3.35, z: 0.9, w: 2.3, h: 0.74, d: 0.1, color: '#0E1A2E'});
  ctx.box({x: 2.5, y: 3.75, z: 0.9, w: 2.4, h: 0.08, d: 0.14, color: '#E8B53A', emissive: true});
  ctx.text([2.5, 3.33, 0.98], str(props, 'signText', 'LAST TRAIN 00:01'), {size: 0.13, fill: '#FFE9B0', weight: 900, family: 'body', anchor: 'middle', depth: 1.2});
  ctx.box({x: 1.9, y: 4.0, z: 0.9, w: 0.05, h: 0.6, d: 0.05, color: '#39425C', stroke: null});
  ctx.box({x: 3.1, y: 4.0, z: 0.9, w: 0.05, h: 0.6, d: 0.05, color: '#39425C', stroke: null});
  // station clock on the platform edge pole
  ctx.box({x: -1.6, y: 1.55, z: 0.2, w: 0.14, h: 3.1, d: 0.14, color: '#2A3450'});
  ctx.disc([-1.6, 3.2, 0.28], 0.44, '#E8ECF5', {emissive: true});
  ctx.disc([-1.6, 3.2, 0.31], 0.36, '#F8FAFF', {emissive: true});
  ctx.box({x: -1.6, y: 3.33, z: 0.34, w: 0.05, h: 0.28, d: 0.02, color: '#16243F', stroke: null, layer: 'bg'});
  ctx.box({x: -1.52, y: 3.2, z: 0.35, w: 0.2, h: 0.045, d: 0.02, color: '#16243F', stroke: null, layer: 'bg'});
  ctx.glowAt([-1.6, 3.2, 0.4], '#FFF0C8', 0.9, 0.4);

  if (ticket) {
    ctx.box({x: 0, y: 2.2, z: 1.6, w: 0.9, h: 0.56, d: 0.05, color: '#FFF3D0', emissive: true, rotZ: -0.08});
    ctx.box({x: -0.22, y: 2.2, z: 1.64, w: 0.34, h: 0.1, d: 0.03, color: '#B32636', rotZ: -0.08});
    ctx.box({x: 0.2, y: 2.28, z: 1.64, w: 0.34, h: 0.07, d: 0.03, color: '#2A3450', rotZ: -0.08, stroke: null});
    ctx.box({x: 0.16, y: 2.12, z: 1.64, w: 0.24, h: 0.06, d: 0.03, color: '#2A3450', rotZ: -0.08, stroke: null});
    ctx.glowAt([0, 2.2, 1.7], '#FFF0C8', 1.4, 0.5);
  }
};

/* ------------------------------------------------------------------ */
/* Set 10: wishing well square (every wish costs one memory)           */
/* ------------------------------------------------------------------ */

const buildWellSquare = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const wellGlow = clamp01(num(props, 'wellGlow', 0.4));
  const coins = clamp01(num(props, 'coins', 0));
  const splash = clamp01(num(props, 'splash', 0));
  const ZW = -4.6;
  const WX = 0;
  const WZ = -1.65;
  const fl = 0.86 + 0.14 * Math.abs(Math.sin(t * 6.6 + 0.8));
  const wflick = 0.9 + 0.1 * Math.sin(t * 5.2);

  ctx.light([WX, 1.5, WZ + 0.4], pal.accent2, 8, (0.35 + wellGlow * 0.65) * wflick);
  ctx.light([-3.2, 3.4, 1.0], '#FFD28A', 6, 0.5 * fl);
  ctx.light([3.2, 3.4, 1.0], '#FFD28A', 6, 0.44 * fl);
  ctx.light([0, 7, 3.5], '#8E9ED4', 15, 0.32);

  // sky + moon + distant houses
  ctx.disc([-3.3, 5.6, -9.6], 0.74, '#E8EEFF', {emissive: true, layer: 'bg'});
  ctx.disc([-3.0, 5.74, -9.55], 0.6, '#141C30', {emissive: true, layer: 'bg'});
  ctx.glowAt([-3.3, 5.6, -9.2], '#C7D6FF', 2.2, 0.32);
  const house = (cx: number, w: number, h: number, col: string) => {
    ctx.box({x: cx, y: h / 2, z: -7.2, w, h, d: 1.4, color: col, layer: 'bg'});
    ctx.box({x: cx, y: h + 0.26, z: -7.2, w: w + 0.2, h: 0.5, d: 1.6, color: '#232C44', layer: 'bg'});
    ctx.box({x: cx, y: h + 1.0, z: -7.2, w: 0.36, h: 0.9, d: 0.36, color: '#232C44', layer: 'bg'});
    for (const wx of [-0.6, 0.55]) {
      ctx.box({x: cx + wx, y: h * 0.62, z: -6.48, w: 0.42, h: 0.56, d: 0.06, color: '#FFC66E', emissive: true, layer: 'bg'});
    }
  };
  house(-4.4, 2.4, 3.0, '#2A3552');
  house(-1.7, 2.0, 2.5, '#24304A');
  house(1.9, 2.2, 2.8, '#283350');
  house(4.6, 2.4, 3.1, '#24304A');

  // cobblestone square
  ctx.quad([-10, 0, 5], [10, 0, 5], [10, 0, ZW], [-10, 0, ZW], '#2A3146', {layer: 'bg'});
  for (let ix = -4; ix < 4; ix++) {
    for (let iz = -3; iz < 3; iz++) {
      if ((ix + iz) % 2 === 0) {
        const x0 = ix * 2.1 + 0.4;
        const z0 = iz * 1.5 + 0.5;
        ctx.quad([x0, 0.01, z0], [x0 + 1.95, 0.01, z0], [x0 + 1.95, 0.01, z0 - 1.38], [x0, 0.01, z0 - 1.38], '#343C54', {layer: 'bg', opacity: 0.65});
      }
    }
  }

  // two lantern posts
  for (const [lx, lz, ph] of [
    [-3.3, 0.2, 0.2],
    [3.3, 0.2, 1.4],
  ] as [number, number, number][]) {
    const f2 = 0.72 + 0.28 * Math.abs(Math.sin(t * 8.3 + ph));
    ctx.box({x: lx, y: 1.7, z: lz, w: 0.16, h: 3.4, d: 0.16, color: '#242C44'});
    ctx.box({x: lx, y: 0.16, z: lz, w: 0.36, h: 0.32, d: 0.36, color: '#303A56'});
    ctx.box({x: lx, y: 3.5, z: lz, w: 0.44, h: 0.44, d: 0.44, color: '#FFE2A4', emissive: true});
    ctx.box({x: lx, y: 3.78, z: lz, w: 0.58, h: 0.12, d: 0.58, color: '#242C44'});
    ctx.glowAt([lx, 3.5, lz + 0.2], '#FFD28A', 1.8 * f2, 0.55 * f2);
    ctx.reflect(lx, lz + 0.2, 1.5, 2.4, '#FFD28A', 0.14 * f2, t);
  }

  // the stone wishing well (centre)
  ctx.box({x: WX, y: 0.48, z: WZ, w: 1.9, h: 0.96, d: 1.9, color: '#57617C'});
  ctx.box({x: WX, y: 0.94, z: WZ, w: 2.06, h: 0.16, d: 2.06, color: '#7A86A4'});
  ctx.box({x: WX, y: 0.2, z: WZ, w: 2.14, h: 0.2, d: 2.14, color: '#48516A'});
  // stone block seams
  for (const [sx, sz] of [
    [-0.5, 0.97],
    [0.1, 0.97],
    [0.62, 0.97],
  ] as [number, number][]) {
    ctx.box({x: WX + sx, y: 0.48, z: WZ + sz, w: 0.05, h: 0.8, d: 0.03, color: '#3A4258', stroke: null});
  }
  // water surface (glowing when the well wakes up)
  const wcol = wellGlow > 0.02 ? pal.accent2 : '#1A3A5A';
  ctx.box({x: WX, y: 1.0, z: WZ, w: 1.42, h: 0.05, d: 1.42, color: wcol, emissive: wellGlow > 0.02});
  ctx.glowAt([WX, 1.1, WZ + 0.2], pal.accent2, 1.6 + wellGlow * 2.0, 0.25 + wellGlow * 0.55 * wflick);
  ctx.reflect(WX, WZ + 0.9, 2.2, 3.2, pal.accent2, 0.14 + wellGlow * 0.26, t);
  if (splash > 0.01) {
    for (let i = 0; i < 3; i++) {
      const ph = (t * 1.4 + i * 0.33) % 1;
      const rr = 0.18 + ph * 0.55;
      for (let k = 0; k < 12; k++) {
        const a0 = (k / 12) * Math.PI * 2;
        const a1 = ((k + 0.55) / 12) * Math.PI * 2;
        const p0: V3 = [WX + Math.cos(a0) * rr, 1.04, WZ + Math.sin(a0) * rr];
        const p1: V3 = [WX + Math.cos(a1) * rr, 1.04, WZ + Math.sin(a1) * rr];
        ctx.quad(p0, p1, [p1[0] + (p1[0] - WX) * 0.06, 1.04, p1[2] + (p1[2] - WZ) * 0.06], [p0[0] + (p0[0] - WX) * 0.06, 1.04, p0[2] + (p0[2] - WZ) * 0.06], '#E8FBFF', {opacity: splash * 0.7 * (1 - ph), layer: 'bg'});
      }
    }
  }

  // wooden roof frame + crossbar + rope
  for (const px of [-0.86, 0.86]) {
    ctx.box({x: WX + px, y: 1.72, z: WZ, w: 0.16, h: 1.6, d: 0.16, color: '#5A4030'});
  }
  ctx.box({x: WX, y: 2.48, z: WZ, w: 2.1, h: 0.14, d: 0.16, color: '#6A4C38'});
  ctx.box({x: WX - 0.56, y: 2.86, z: WZ, w: 1.5, h: 0.12, d: 0.94, color: '#7A4A3A', rotZ: 0.5});
  ctx.box({x: WX + 0.56, y: 2.86, z: WZ, w: 1.5, h: 0.12, d: 0.94, color: '#7A4A3A', rotZ: -0.5});
  ctx.box({x: WX, y: 3.22, z: WZ, w: 1.0, h: 0.14, d: 0.2, color: '#5A4030'});
  // rope + bucket hanging down into the well
  const sway = Math.sin(t * 1.9) * 0.05;
  ctx.box({x: WX + 0.3 + sway, y: 1.95, z: WZ, w: 0.07, h: 1.0, d: 0.07, color: '#C9B28A', rotZ: sway * 0.6});
  ctx.box({x: WX + 0.3 + sway * 1.6, y: 1.32, z: WZ, w: 0.3, h: 0.32, d: 0.3, color: '#6A4C38', rotZ: sway * 0.6});
  ctx.box({x: WX + 0.3 + sway * 1.6, y: 1.46, z: WZ, w: 0.34, h: 0.07, d: 0.34, color: '#8A6A4E', rotZ: sway * 0.6});

  if (coins > 0.01) {
    // gold coins spilled out of the well onto the cobbles
    ctx.glowAt([WX + 0.1, 0.5, WZ + 1.2], '#FFD36A', 1.4 + coins * 1.6, 0.45 * coins);
    const pile = (px: number, pz: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + px;
        const rr = 0.16 + (i % 3) * 0.22;
        const cy = 0.13 + ((i * 7) % 5) * 0.055 * coins;
        ctx.box({x: WX + px + Math.cos(a) * rr, y: cy, z: WZ + pz + Math.sin(a) * rr * 0.8, w: 0.26, h: 0.06, d: 0.26, color: '#FFD36A', emissive: true, rotY: a});
      }
    };
    pile(0.15, 1.35, 9);
    pile(-0.55, 1.05, 4);
    ctx.reflect(WX + 0.1, WZ + 0.95, 2.0, 2.6, '#FFD36A', 0.2 * coins, t);
  }
  signBoard(ctx, props, pal, 0, 3.55, -2.05, 2.9);
};

/* ------------------------------------------------------------------ */
/* Set 11: photo studio (cameras keep your last face)                  */
/* ------------------------------------------------------------------ */

const buildPhotoStudio = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const flash = clamp01(num(props, 'flash', 0));
  const photos = bool(props, 'photos', true);
  const newPhoto = bool(props, 'newPhoto', false);
  const cameraTurn = clamp01(num(props, 'cameraTurn', 0));
  const smashed = bool(props, 'smashed', false);
  const fl = 0.9 + 0.1 * Math.sin(t * 5.2);
  const fl2 = 0.86 + 0.14 * Math.abs(Math.sin(t * 7.8 + 0.6));

  ctx.light([-3.0, 3.6, 2.2], '#FFE2B8', 8, 0.55 * fl);
  ctx.light([3.6, 2.8, -1.2], pal.accent, 7, 0.5 * fl2);
  ctx.light([0, 4.2, -3.4], pal.accent2, 9, 0.4 * fl);
  ctx.light([0, 6.2, 3.0], '#FFD2A8', 14, 0.3);

  // warm room shell
  ctx.quad([-8, 0, 6], [8, 0, 6], [8, 0, -5.2], [-8, 0, -5.2], '#E6B58E', {layer: 'bg'});
  for (let ix = -3; ix < 3; ix++) {
    for (let iz = -3; iz < 3; iz++) {
      if ((ix + iz) % 2 === 0) {
        const x0 = ix * 2.2 + 0.4;
        const z0 = iz * 1.8 + 1.4;
        ctx.quad([x0, 0.01, z0], [x0 + 2.1, 0.01, z0], [x0 + 2.1, 0.01, z0 - 1.7], [x0, 0.01, z0 - 1.7], '#F7DFC4', {layer: 'bg', opacity: 0.85});
      }
    }
  }
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 6.2, -5.2], [-7, 6.2, -5.2], '#EE9E84', {layer: 'bg'});
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 1.7, -5.2], [-7, 1.7, -5.2], '#F8E6D0', {layer: 'bg'});
  ctx.quad([-6.5, 0, 4.8], [-6.5, 0, -5.2], [-6.5, 6.2, -5.2], [-6.5, 6.2, 4.8], '#DA8E70', {layer: 'bg'});
  ctx.quad([6.5, 0, -5.2], [6.5, 0, 4.8], [6.5, 6.2, 4.8], [6.5, 6.2, -5.2], '#F2B394', {layer: 'bg'});
  ctx.quad([-6.5, 6.2, 4.8], [6.5, 6.2, 4.8], [6.5, 6.2, -5.2], [-6.5, 6.2, -5.2], '#F6D8BE', {layer: 'bg'});

  // curved white shooting backdrop on the right
  ctx.box({x: 4.3, y: 2.5, z: -3.9, w: 3.2, h: 5.0, d: 0.16, color: '#FFF7EC', layer: 'bg'});
  ctx.box({x: 4.3, y: 0.04, z: -1.6, w: 3.2, h: 0.08, d: 4.6, color: '#FFF7EC', layer: 'bg'});

  // paper lanterns
  for (const [lx, ly, lz, ph, col] of [
    [-3.4, 4.9, 0.8, 0.2, '#FFC46A'],
    [-1.2, 5.2, -0.6, 1.3, '#FF8E7A'],
    [1.0, 5.0, 1.0, 2.2, '#FFD98C'],
    [3.2, 4.7, 0.2, 0.8, '#FFB0A0'],
  ] as [number, number, number, number, string][]) {
    const f2 = 0.8 + 0.2 * Math.abs(Math.sin(t * 6.4 + ph));
    ctx.box({x: lx, y: ly, z: lz, w: 0.06, h: 1.2, d: 0.06, color: '#7A4E40', stroke: null});
    ctx.box({x: lx, y: ly - 0.62, z: lz, w: 0.56, h: 0.54, d: 0.56, color: col, emissive: true});
    ctx.glowAt([lx, ly - 0.6, lz + 0.1], col, 1.6 * f2, 0.45 * f2);
  }

  // wall of framed photos (left side of the back wall)
  if (photos) {
    const cols = [-4.9, -3.95, -3.0];
    const rows = [3.85, 2.85, 1.85];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const fx = cols[c];
        const fy = rows[r];
        const tint = ['#F7D9C4', '#D8E8F2', '#F4E3B0', '#E8D4F2', '#CDE8D6'][(r * 3 + c) % 5];
        ctx.box({x: fx, y: fy, z: -5.06, w: 0.78, h: 0.9, d: 0.1, color: '#B8742E'});
        ctx.box({x: fx, y: fy, z: -4.98, w: 0.64, h: 0.76, d: 0.06, color: tint, emissive: true});
        ctx.box({x: fx, y: fy + 0.1, z: -4.93, w: 0.26, h: 0.28, d: 0.04, color: '#C98E62', stroke: null});
        ctx.box({x: fx, y: fy + 0.26, z: -4.92, w: 0.3, h: 0.12, d: 0.04, color: '#3A2A2A', stroke: null});
        ctx.box({x: fx, y: fy - 0.2, z: -4.93, w: 0.5, h: 0.24, d: 0.04, color: ['#D94F45', '#3F63CC', '#2E6B55', '#E2A23B'][(r + c) % 4], stroke: null});
      }
    }
  }
  // featured new photo on the wall
  if (newPhoto) {
    ctx.box({x: -1.15, y: 3.05, z: -5.04, w: 1.42, h: 1.74, d: 0.12, color: '#1B1418'});
    ctx.box({x: -1.15, y: 3.05, z: -4.96, w: 1.22, h: 1.54, d: 0.06, color: '#FFF3D6', emissive: true});
    ctx.box({x: -1.15, y: 3.12, z: -4.9, w: 0.5, h: 0.5, d: 0.04, color: '#F0BE94', stroke: null});
    ctx.box({x: -1.15, y: 3.4, z: -4.89, w: 0.58, h: 0.2, d: 0.04, color: '#2A2030', stroke: null});
    ctx.box({x: -1.15, y: 2.66, z: -4.9, w: 0.86, h: 0.42, d: 0.04, color: '#E33A3F', stroke: null});
    ctx.box({x: -1.36, y: 3.12, z: -4.88, w: 0.14, h: 0.05, d: 0.03, color: '#1B1A2A', stroke: null});
    ctx.box({x: -0.94, y: 3.12, z: -4.88, w: 0.14, h: 0.05, d: 0.03, color: '#1B1A2A', stroke: null});
    ctx.glowAt([-1.15, 3.05, -4.7], pal.accent, 2.0, 0.5 + 0.1 * Math.sin(t * 4.2));
    ctx.reflect(-1.15, -4.8, 1.6, 2.4, pal.accent, 0.16, t);
  }

  // ring light on a stand (left-back)
  const standFl = 0.82 + 0.18 * Math.abs(Math.sin(t * 9.1));
  ctx.box({x: -2.55, y: 1.2, z: -1.5, w: 0.12, h: 2.4, d: 0.12, color: '#5A4A44'});
  ctx.box({x: -2.55, y: 0.08, z: -1.5, w: 0.9, h: 0.12, d: 0.9, color: '#4A3A36'});
  ctx.disc([-2.55, 2.45, -1.5], 0.72, '#FFF3D0', {emissive: true});
  ctx.disc([-2.55, 2.45, -1.44], 0.42, '#E8B58E', {emissive: true});
  ctx.glowAt([-2.55, 2.45, -1.3], '#FFE8B8', 2.4 * standFl, 0.5 * standFl);
  ctx.reflect(-2.55, -1.1, 1.8, 2.6, '#FFE8B8', 0.18 * standFl, t);

  // softbox light (front-right)
  ctx.box({x: 3.1, y: 3.1, z: 0.4, w: 1.5, h: 1.5, d: 0.3, color: '#2C2A36', rotY: -0.5});
  ctx.box({x: 3.03, y: 3.1, z: 0.5, w: 1.3, h: 1.3, d: 0.12, color: '#FFF7E4', emissive: true, rotY: -0.5});
  ctx.glowAt([3.0, 3.1, 0.7], '#FFF0D0', 2.6 * fl2, 0.42 * fl2);
  ctx.box({x: 3.1, y: 1.5, z: 0.4, w: 0.1, h: 3.0, d: 0.1, color: '#4A4448'});

  // big vintage camera on a tripod (right of centre, aimed at the actors)
  const camX = 1.75;
  const camZ = -0.85;
  const shake = smashed ? 0 : Math.sin(t * 40) * 0.012 * cameraTurn;
  for (const lx of [-0.42, 0.42]) {
    ctx.box({x: camX + lx, y: 0.85, z: camZ, w: 0.1, h: 1.7, d: 0.1, color: '#3A2A22', rotZ: lx > 0 ? -0.22 : 0.22});
  }
  ctx.box({x: camX, y: 1.2, z: camZ, w: 0.1, h: 1.5, d: 0.1, color: '#3A2A22'});
  if (!smashed) {
    const cy = -0.38 + cameraTurn * 0.5;
    ctx.box({x: camX + shake, y: 1.95, z: camZ, w: 0.95, h: 0.74, d: 0.7, color: '#2C2A36', rotY: cy});
    ctx.box({x: camX + shake, y: 2.42, z: camZ, w: 0.5, h: 0.26, d: 0.42, color: '#4A4658', rotY: cy});
    ctx.box({x: camX + shake - 0.55, y: 1.95, z: camZ + 0.28, w: 0.5, h: 0.5, d: 0.5, color: '#5A5266', rotY: cy});
    ctx.box({x: camX + shake - 0.92, y: 1.95, z: camZ + 0.52, w: 0.28, h: 0.46, d: 0.46, color: '#E8C36A', emissive: true, rotY: cy});
    ctx.box({x: camX + shake - 1.08, y: 1.95, z: camZ + 0.62, w: 0.1, h: 0.34, d: 0.34, color: '#BFEAFF', emissive: true, rotY: cy});
    ctx.glowAt([camX + shake - 1.0, 1.95, camZ + 0.6], pal.accent2, 1.2, 0.45 + 0.1 * Math.sin(t * 6));
    ctx.box({x: camX + shake + 0.18, y: 2.56, z: camZ, w: 0.14, h: 0.14, d: 0.14, color: '#FF4458', emissive: true});
    ctx.glowAt([camX + shake + 0.18, 2.56, camZ + 0.06], '#FF4458', 0.7, 0.6);
    ctx.box({x: camX + shake - 0.2, y: 2.72, z: camZ + 0.2, w: 0.34, h: 0.34, d: 0.34, color: flash > 0.05 ? '#FFFFFF' : '#E8DCC0', emissive: true});
    if (flash > 0.02) {
      ctx.glowAt([camX - 0.2, 2.72, camZ + 0.2], '#FFFFFF', 5.0 * flash, 0.95 * flash);
      ctx.glowAt([camX - 1.0, 1.95, camZ + 0.6], '#FFFFFF', 4.0 * flash, 0.9 * flash);
    }
  } else {
    ctx.box({x: camX - 0.3, y: 0.26, z: camZ + 0.2, w: 0.9, h: 0.42, d: 0.56, color: '#2C2A36', rotZ: 0.35});
    ctx.box({x: camX - 0.82, y: 0.18, z: camZ + 0.42, w: 0.36, h: 0.26, d: 0.36, color: '#E8C36A', emissive: true, rotZ: 0.5});
    ctx.box({x: camX - 1.1, y: 0.08, z: camZ + 0.6, w: 0.14, h: 0.1, d: 0.3, color: '#BFEAFF', emissive: true, rotZ: 0.9});
    for (const [gx, gz] of [[-0.2, 1.1], [0.3, 1.4], [-0.55, 1.5], [0.1, 1.8]] as [number, number][]) {
      ctx.box({x: camX + gx, y: 0.06, z: camZ + gz, w: 0.14, h: 0.04, d: 0.14, color: '#E8FBFF', emissive: true, rotZ: gx});
    }
  }

  // red velvet stool + plant
  ctx.box({x: -1.9, y: 0.45, z: 1.5, w: 0.8, h: 0.18, d: 0.8, color: '#D93A4A'});
  ctx.box({x: -1.9, y: 0.16, z: 1.5, w: 0.16, h: 0.32, d: 0.16, color: '#3A2A22'});
  ctx.box({x: -1.9, y: 0.04, z: 1.5, w: 0.6, h: 0.08, d: 0.6, color: '#3A2A22'});
  ctx.box({x: 4.9, y: 0.45, z: 1.5, w: 0.7, h: 0.9, d: 0.7, color: '#C9663E'});
  for (const [px, pz] of [[-0.22, 0.1], [0.24, -0.08], [0.02, 0.24]] as [number, number][]) {
    ctx.box({x: 4.9 + px, y: 1.3, z: 1.5 + pz, w: 0.46, h: 0.7, d: 0.42, color: '#3F8A5A', rotZ: px, rotX: pz});
  }
  ctx.reflect(-3.0, -4.6, 2.2, 3.4, '#FFE8B8', 0.14, t);
};

/* ------------------------------------------------------------------ */
/* Set 12: night bus (night buses visit your memories)                 */
/* ------------------------------------------------------------------ */

const buildNightBus = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const doorOpen = clamp01(num(props, 'doorOpen', 0));
  const memory = clamp01(num(props, 'memory', 0));
  const moving = num(props, 'moving', 1);
  const fl = 0.86 + 0.14 * Math.abs(Math.sin(t * 5.4 + 0.3));

  ctx.light([0, 3.9, 0.6], pal.accent, 8, 0.5 * fl);
  ctx.light([-3.8, 2.6, -1.2], '#FF6AD5', 7, 0.48 * fl);
  ctx.light([3.8, 2.6, -1.2], pal.accent2, 7, 0.46 * fl);
  ctx.light([0, 6.0, 3.0], '#FFE9C0', 14, 0.28);

  // floor + aisle carpet
  ctx.quad([-5, 0, 5.4], [5, 0, 5.4], [5, 0, -5.6], [-5, 0, -5.6], '#2A1B44', {layer: 'bg'});
  ctx.quad([-1.9, 0.012, 5.0], [1.9, 0.012, 5.0], [1.9, 0.012, -4.6], [-1.9, 0.012, -4.6], '#4B2E70', {layer: 'bg'});
  for (let i = 0; i < 6; i++) {
    const z = 3.6 - i * 1.5;
    ctx.quad([-1.9, 0.02, z], [1.9, 0.02, z], [1.9, 0.02, z - 0.12], [-1.9, 0.02, z - 0.12], pal.accent, {layer: 'bg', opacity: 0.55});
  }

  // walls + ceiling
  ctx.quad([-4.7, 0, -5.6], [-4.7, 0, 5.4], [-4.7, 4.5, 5.4], [-4.7, 4.5, -5.6], '#3B2A60', {layer: 'bg'});
  ctx.quad([4.7, 0, -5.6], [4.7, 0, 5.4], [4.7, 4.5, 5.4], [4.7, 4.5, -5.6], '#3B2A60', {layer: 'bg'});
  ctx.quad([-4.7, 4.5, -5.6], [4.7, 4.5, -5.6], [4.7, 4.5, 5.4], [-4.7, 4.5, 5.4], '#2A1E48', {layer: 'bg'});
  ctx.quad([-4.7, 0, -5.6], [4.7, 0, -5.6], [4.7, 4.5, -5.6], [-4.7, 4.5, -5.6], '#33235A', {layer: 'bg'});

  // windows along both walls with neon city outside
  for (let i = 0; i < 5; i++) {
    const z = 3.4 - i * 1.8;
    for (const side of [-1, 1] as const) {
      const wx = side * 4.62;
      const pane = memory > 0.05 ? (memory > 0.6 ? '#FFD98C' : '#B06AC8') : side < 0 ? '#FF5FC8' : '#6B7DFF';
      ctx.box({x: wx, y: 2.55, z, w: 0.08, h: 1.25, d: 1.5, color: pane, emissive: true, alpha: 0.92});
      ctx.box({x: wx - side * 0.06, y: 2.16, z: z - 0.3, w: 0.04, h: 0.42, d: 0.34, color: '#1A1238', stroke: null});
      ctx.box({x: wx - side * 0.06, y: 2.24, z: z + 0.3, w: 0.04, h: 0.58, d: 0.3, color: '#241848', stroke: null});
      ctx.box({x: wx, y: 2.55, z: z + 0.78, w: 0.12, h: 1.35, d: 0.08, color: '#E9E3D2'});
      ctx.box({x: wx, y: 1.86, z, w: 0.12, h: 0.1, d: 1.6, color: '#E9E3D2'});
      ctx.box({x: wx, y: 3.24, z, w: 0.12, h: 0.1, d: 1.6, color: '#E9E3D2'});
      ctx.glowAt([wx - side * 0.3, 2.55, z], memory > 0.05 ? '#FFD98C' : side < 0 ? '#FF5FC8' : '#6B7DFF', 2.4, 0.4);
    }
  }

  // ceiling light strips + handrails + hanging straps
  for (const sx of [-1.1, 1.1]) {
    ctx.box({x: sx, y: 4.36, z: -0.4, w: 0.34, h: 0.1, d: 8.6, color: '#FFF1C8', emissive: true});
    ctx.glowAt([sx, 4.2, 0.6], '#FFE9B0', 2.6, 0.36);
  }
  for (const px of [-2.2, 2.2]) {
    ctx.box({x: px, y: 3.55, z: -0.4, w: 0.08, h: 0.08, d: 8.8, color: '#E9E3D2'});
    for (let i = 0; i < 6; i++) {
      const z = 3.6 - i * 1.5;
      const sw = Math.sin(t * 2.6 + i * 0.8) * 0.16 * moving;
      ctx.box({x: px + sw * 0.4, y: 3.2, z, w: 0.05, h: 0.66, d: 0.05, color: '#FFE066', rotZ: sw * 0.5});
      ctx.box({x: px + sw * 0.9, y: 2.84, z, w: 0.26, h: 0.3, d: 0.07, color: '#FFE066', rotZ: sw * 0.7});
      ctx.box({x: px + sw * 0.9, y: 2.84, z, w: 0.14, h: 0.18, d: 0.1, color: '#3B2A60', stroke: null});
    }
  }

  // rows of lime seats on both sides
  for (const side of [-1, 1] as const) {
    const sx = side * 3.55;
    for (let i = 0; i < 4; i++) {
      const z = 2.9 - i * 1.7;
      ctx.box({x: sx, y: 0.5, z, w: 1.5, h: 0.52, d: 1.05, color: '#B8F03A'});
      ctx.box({x: sx, y: 0.82, z, w: 1.54, h: 0.16, d: 1.1, color: '#8CCB22'});
      ctx.box({x: sx + side * 0.62, y: 1.3, z, w: 0.24, h: 1.1, d: 1.05, color: '#B8F03A'});
      ctx.box({x: sx + side * 0.7, y: 1.86, z, w: 0.16, h: 0.14, d: 1.1, color: '#FFE066', emissive: true});
      ctx.box({x: sx, y: 0.2, z, w: 1.2, h: 0.3, d: 0.8, color: '#1E1634'});
    }
  }

  // driver cab at the front (left-back)
  ctx.box({x: -2.6, y: 1.55, z: -4.55, w: 2.9, h: 3.1, d: 0.18, color: '#2A1E4E'});
  ctx.box({x: -2.6, y: 2.35, z: -4.4, w: 1.3, h: 0.95, d: 0.1, color: '#6B7DFF', emissive: true, alpha: 0.7});
  ctx.box({x: -1.9, y: 0.55, z: -3.8, w: 1.0, h: 0.9, d: 0.9, color: '#4B2E70'});
  ctx.box({x: -2.45, y: 1.72, z: -3.55, w: 0.1, h: 0.78, d: 0.78, color: '#1A1238', rotX: 0.35});
  ctx.box({x: -2.45, y: 1.72, z: -3.5, w: 0.38, h: 0.38, d: 0.12, color: '#FFE066', rotX: 0.35});
  ctx.glowAt([-2.45, 1.8, -3.4], '#FFE066', 0.9, 0.4);

  // route sign above the front windscreen
  ctx.box({x: 1.1, y: 4.0, z: -5.3, w: 4.4, h: 0.78, d: 0.14, color: '#121A2E'});
  ctx.box({x: 1.1, y: 4.38, z: -5.22, w: 4.44, h: 0.07, d: 0.1, color: pal.accent, emissive: true});
  ctx.text([1.1, 3.99, -5.2], 'NIGHT BUS 13', {size: 0.24, fill: '#FFE066', weight: 900, family: 'display', anchor: 'middle', depth: 1.0});
  ctx.glowAt([1.1, 4.0, -5.1], '#FFE066', 2.2, 0.4);

  // front door / memory door on the right-back wall
  const dx = 1.4;
  ctx.box({x: dx, y: 1.55, z: -5.34, w: 1.7, h: 2.95, d: 0.14, color: '#121A2E'});
  ctx.box({x: dx, y: 1.55, z: -5.24, w: 1.42, h: 2.66, d: 0.08, color: doorOpen > 0.03 ? '#FFD98C' : '#2A3C64', emissive: doorOpen > 0.03});
  if (doorOpen > 0.03) {
    ctx.box({x: dx - 1.14, y: 1.55, z: -5.1, w: 0.72, h: 2.6, d: 0.08, color: '#2A3C64', rotY: -doorOpen * 0.9, pivot: [dx - 1.14, 1.55, -5.1]});
    ctx.glowAt([dx, 1.6, -4.9], '#FFD98C', 2.6 + doorOpen, 0.5 + doorOpen * 0.35);
    ctx.reflect(dx, -4.8, 2.2, 4.0, '#FFD98C', 0.18 + doorOpen * 0.28, t);
    if (memory > 0.05) {
      ctx.box({x: dx, y: 0.55, z: -4.95, w: 1.1, h: 0.12, d: 0.5, color: '#8A5A32', emissive: true, alpha: memory});
      ctx.box({x: dx - 0.4, y: 0.95, z: -4.95, w: 0.1, h: 0.8, d: 0.1, color: '#6A4024', emissive: true, alpha: memory});
      ctx.box({x: dx + 0.4, y: 0.95, z: -4.95, w: 0.1, h: 0.8, d: 0.1, color: '#6A4024', emissive: true, alpha: memory});
      ctx.box({x: dx + 0.35, y: 1.72, z: -4.9, w: 0.34, h: 0.42, d: 0.26, color: '#FFE8A8', emissive: true, alpha: memory});
      ctx.glowAt([dx + 0.35, 1.75, -4.8], '#FFD98C', 1.8, 0.65 * memory);
      ctx.reflect(dx, -4.6, 2.6, 4.6, '#FFD98C', 0.32 * memory, t);
    }
  }

  // interior poles + stop button
  for (const [px, pz] of [[-1.35, -2.9], [1.35, -2.9], [2.45, 2.2]] as [number, number][]) {
    ctx.box({x: px, y: 2.2, z: pz, w: 0.1, h: 4.4, d: 0.1, color: '#E9E3D2'});
  }
  ctx.box({x: -1.35, y: 1.45, z: -2.84, w: 0.22, h: 0.22, d: 0.1, color: '#FF4458', emissive: true});
  ctx.glowAt([-1.35, 1.45, -2.75], '#FF4458', 0.6, 0.5);

  // fare box / ticket machine at the right of the cab
  ctx.box({x: 0.05, y: 0.82, z: -3.25, w: 0.62, h: 1.62, d: 0.5, color: '#2A3454'});
  ctx.box({x: 0.05, y: 1.42, z: -2.98, w: 0.42, h: 0.3, d: 0.06, color: pal.accent, emissive: true});
  ctx.box({x: 0.05, y: 0.95, z: -2.98, w: 0.34, h: 0.08, d: 0.06, color: '#121A2E'});
  ctx.glowAt([0.05, 1.42, -2.9], pal.accent, 0.9, 0.45);
  ctx.reflect(0.05, -2.8, 1.0, 2.0, pal.accent, 0.12, t);

  ctx.box({x: 0.4, y: 3.15, z: 1.2, w: 7.4, h: 0.07, d: 0.07, color: '#E9E3D2'});
  ctx.reflect(0, -3.0, 2.0, 3.2, '#FF6AD5', 0.12, t);
  ctx.reflect(0, 1.0, 2.4, 3.4, pal.accent, 0.1, t);
};

/* ------------------------------------------------------------------ */
/* Set 13: candle diner (candles steal your family's years)            */
/* ------------------------------------------------------------------ */

const buildCandleDiner = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const lit = Math.max(0, Math.min(16, num(props, 'lit', 16)));
  const secondCake = bool(props, 'secondCake', false);
  const fl = 0.9 + 0.1 * Math.sin(t * 6.4);
  const neon = 0.82 + 0.18 * Math.abs(Math.sin(t * 8.5));

  ctx.light([-3.4, 3.2, 0.6], pal.accent2, 8, 0.52 * fl);
  ctx.light([3.4, 3.1, -1.0], pal.accent, 8, 0.5 * fl);
  ctx.light([-0.6, 2.6, -2.6], '#FFD98C', 5, 0.42 + 0.05 * lit);
  ctx.light([0, 6.4, 3.0], '#FFD0E0', 14, 0.3);

  // black-and-cream checker floor (retro diner)
  ctx.quad([-7, 0, 5.6], [7, 0, 5.6], [7, 0, -5.2], [-7, 0, -5.2], '#2E2036', {layer: 'bg'});
  for (let ix = -6; ix < 6; ix++) {
    for (let iz = -4; iz < 4; iz++) {
      if ((ix + iz) % 2 === 0) {
        const x0 = ix * 1.15 + 0.6;
        const z0 = iz * 1.3 + 0.8;
        ctx.quad([x0, 0.01, z0], [x0 + 1.1, 0.01, z0], [x0 + 1.1, 0.01, z0 - 1.24], [x0, 0.01, z0 - 1.24], '#F2E2D0', {layer: 'bg', opacity: 0.92});
      }
    }
  }
  // walls: teal wainscot + blush pink top
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 6.3, -5.2], [-7, 6.3, -5.2], '#F4A9BC', {layer: 'bg'});
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 1.85, -5.2], [-7, 1.85, -5.2], '#1F8A86', {layer: 'bg'});
  ctx.quad([-6.6, 0, 5.2], [-6.6, 0, -5.2], [-6.6, 6.3, -5.2], [-6.6, 6.3, 5.2], '#1B7A78', {layer: 'bg'});
  ctx.quad([6.6, 0, -5.2], [6.6, 0, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], '#E88AA4', {layer: 'bg'});
  ctx.quad([-6.6, 6.3, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], [-6.6, 6.3, -5.2], '#3A2040', {layer: 'bg'});
  ctx.box({x: 0, y: 1.9, z: -5.12, w: 13, h: 0.1, d: 0.08, color: '#E8EEF4', emissive: true});

  // sunset window on the left wall
  for (let i = 0; i < 2; i++) {
    const z = 1.6 - i * 2.4;
    ctx.box({x: -6.52, y: 2.9, z, w: 0.08, h: 2.1, d: 1.9, color: '#FF9A6A', emissive: true});
    ctx.box({x: -6.48, y: 2.9, z, w: 0.06, h: 2.1, d: 0.1, color: '#1B7A78'});
    ctx.box({x: -6.48, y: 2.9, z, w: 0.06, h: 0.1, d: 1.9, color: '#1B7A78'});
    ctx.glowAt([-6.2, 2.9, z], '#FFB07A', 2.2, 0.36);
  }
  // neon DINER sign on the back wall
  ctx.box({x: 0.6, y: 4.35, z: -5.08, w: 3.9, h: 1.25, d: 0.1, color: '#2A1A36'});
  ctx.text([0.6, 4.36, -4.98], 'DINER', {size: 0.78, fill: pal.accent, weight: 900, family: 'display', anchor: 'middle', depth: 1.0});
  ctx.glowAt([0.6, 4.36, -4.8], pal.accent, 2.8 * neon, 0.6 * neon);
  ctx.reflect(0.6, -4.9, 3.4, 4.4, pal.accent, 0.16 * neon, t);

  // chrome counter along the back-left, cake sits on its right end
  ctx.box({x: -2.1, y: 0.52, z: -3.45, w: 6.4, h: 1.04, d: 0.9, color: '#239C96'});
  ctx.box({x: -2.1, y: 1.08, z: -3.3, w: 6.7, h: 0.14, d: 1.35, color: '#E8EEF4', emissive: true});
  ctx.box({x: -2.1, y: 0.2, z: -3.0, w: 6.4, h: 0.1, d: 0.1, color: '#FFE066', emissive: true});
  // counter stools
  for (const sx of [-4.4, -3.4, -2.4, -1.4]) {
    ctx.box({x: sx, y: 0.38, z: -2.15, w: 0.14, h: 0.76, d: 0.14, color: '#C8D0DA'});
    ctx.box({x: sx, y: 0.8, z: -2.15, w: 0.62, h: 0.16, d: 0.62, color: '#E33A3F'});
    ctx.box({x: sx, y: 0.04, z: -2.15, w: 0.5, h: 0.08, d: 0.5, color: '#A8B0BA'});
  }
  // back shelves behind the counter with bottles and cups
  ctx.box({x: -2.1, y: 2.7, z: -4.9, w: 6.2, h: 0.12, d: 0.4, color: '#E8EEF4'});
  ctx.box({x: -2.1, y: 3.5, z: -4.9, w: 6.2, h: 0.12, d: 0.4, color: '#E8EEF4'});
  for (let i = 0; i < 9; i++) {
    const bx = -4.8 + i * 0.68;
    ctx.box({x: bx, y: 2.96, z: -4.86, w: 0.26, h: 0.4, d: 0.24, color: ['#FFE066', '#FF86B0', '#7FE8E0', '#F4F1EA'][i % 4], emissive: true});
    if (i % 2 === 0) ctx.box({x: bx + 0.3, y: 3.26, z: -4.86, w: 0.22, h: 0.4, d: 0.22, color: '#FF5FA2', emissive: true});
  }

  // birthday cake on the counter
  const cx = -0.55;
  const cz = -2.95;
  ctx.box({x: cx, y: 1.2, z: cz, w: 1.42, h: 0.08, d: 1.18, color: '#F4F1EA', emissive: true});
  ctx.box({x: cx, y: 1.44, z: cz, w: 1.06, h: 0.36, d: 0.82, color: '#FFD9E6'});
  ctx.box({x: cx, y: 1.74, z: cz, w: 0.76, h: 0.26, d: 0.58, color: '#FFF1D6'});
  for (let i = 0; i < 5; i++) {
    ctx.box({x: cx - 0.42 + i * 0.21, y: 1.6, z: cz + 0.42, w: 0.1, h: 0.16, d: 0.05, color: '#FF86B0', stroke: null});
  }
  for (const [dx2, dz2] of [[-0.38, -0.2], [0.38, -0.2], [-0.38, 0.2], [0.38, 0.2]] as [number, number][]) {
    ctx.box({x: cx + dx2, y: 1.92, z: cz + dz2, w: 0.13, h: 0.13, d: 0.13, color: '#E33A3F', emissive: true});
  }
  let ci = 0;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const px = cx - 0.27 + c * 0.18;
      const pz = cz - 0.18 + r * 0.12;
      const isLit = ci < lit;
      const fl2 = 0.82 + 0.18 * Math.abs(Math.sin(t * 17 + ci * 1.7));
      ctx.box({x: px, y: 2.06, z: pz, w: 0.05, h: 0.38, d: 0.05, color: isLit ? '#FFE9B0' : '#B0A496', emissive: isLit, stroke: null});
      if (isLit) {
        ctx.box({x: px, y: 2.36, z: pz, w: 0.1 * fl2, h: 0.2 * fl2, d: 0.1, color: '#FFD37A', emissive: true, stroke: null});
        if (ci % 2 === 0) ctx.glowAt([px, 2.38, pz + 0.05], '#FFC65C', 0.6 * fl2, 0.55 * fl2);
      }
      ci++;
    }
  }
  if (lit > 0.5) {
    ctx.glowAt([cx, 2.45, cz + 0.1], '#FFD37A', 1.6 + lit * 0.08, 0.35 + lit * 0.02);
    ctx.reflect(cx, cz + 0.5, 2.0, 2.2, '#FFD37A', 0.16 + lit * 0.008, t);
  }
  if (secondCake) {
    const sx2 = 1.15;
    const sz2 = -2.95;
    ctx.box({x: sx2, y: 1.2, z: sz2, w: 0.86, h: 0.08, d: 0.76, color: '#F4F1EA', emissive: true});
    ctx.box({x: sx2, y: 1.42, z: sz2, w: 0.64, h: 0.36, d: 0.56, color: '#FFF1D6'});
    ctx.box({x: sx2, y: 1.64, z: sz2, w: 0.66, h: 0.08, d: 0.58, color: '#FF86B0'});
    ctx.box({x: sx2, y: 1.96, z: sz2, w: 0.06, h: 0.34, d: 0.06, color: '#FFE9B0', emissive: true});
    const fl3 = 0.84 + 0.16 * Math.abs(Math.sin(t * 15 + 2));
    ctx.box({x: sx2, y: 2.26, z: sz2, w: 0.11 * fl3, h: 0.22 * fl3, d: 0.11, color: '#FFD37A', emissive: true});
    ctx.glowAt([sx2, 2.3, sz2 + 0.1], '#FFD37A', 1.3, 0.62);
    ctx.box({x: sx2 + 0.6, y: 1.36, z: sz2 + 0.42, w: 0.62, h: 0.38, d: 0.05, color: '#FFF3D6', emissive: true, rotZ: -0.06});
  }

  // jukebox on the right
  ctx.box({x: 4.25, y: 1.42, z: -3.75, w: 1.9, h: 2.84, d: 1.0, color: '#FF5FA2'});
  ctx.box({x: 4.25, y: 2.95, z: -3.75, w: 1.5, h: 0.42, d: 1.0, color: '#FFE066', emissive: true});
  ctx.box({x: 4.25, y: 1.9, z: -3.22, w: 1.2, h: 1.1, d: 0.1, color: '#FFE9B0', emissive: true});
  ctx.box({x: 4.25, y: 0.86, z: -3.22, w: 1.3, h: 0.5, d: 0.1, color: '#2A1A36'});
  for (const sx3 of [-0.34, 0.34]) {
    ctx.box({x: 4.25 + sx3, y: 0.86, z: -3.15, w: 0.4, h: 0.4, d: 0.08, color: '#E8EEF4'});
  }
  ctx.box({x: 4.25, y: 3.32, z: -3.75, w: 1.1, h: 0.3, d: 0.8, color: '#FF86B0'});
  ctx.glowAt([4.25, 2.9, -3.0], '#FF5FA2', 2.6 * neon, 0.5 * neon);
  ctx.glowAt([4.25, 1.7, -3.0], '#FFE066', 2.0, 0.42);
  ctx.reflect(4.25, -3.0, 1.8, 3.0, '#FF5FA2', 0.18 * neon, t);

  // booths on the right side
  ctx.box({x: 4.9, y: 0.52, z: 0.6, w: 1.5, h: 0.54, d: 3.0, color: '#2AA7A0'});
  ctx.box({x: 5.35, y: 1.1, z: 0.6, w: 0.5, h: 1.2, d: 3.0, color: '#2AA7A0'});
  ctx.box({x: 4.95, y: 0.6, z: 0.6, w: 1.5, h: 0.12, d: 3.0, color: '#FF86B0'});
  ctx.box({x: 3.7, y: 0.95, z: 0.6, w: 1.1, h: 0.12, d: 2.1, color: '#E8EEF4', emissive: true});
  ctx.box({x: 3.7, y: 0.48, z: 0.6, w: 0.12, h: 0.96, d: 0.12, color: '#C8D0DA'});
  for (const kz of [-0.6, 1.8]) {
    ctx.box({x: 3.7, y: 1.0, z: kz, w: 1.5, h: 0.9, d: 0.24, color: '#2AA7A0'});
    ctx.box({x: 3.7, y: 0.52, z: kz, w: 1.5, h: 0.4, d: 0.6, color: '#2AA7A0'});
  }

  // pendant lamps over the counter
  for (const [lx, lz, ph] of [[-3.6, -2.6, 0.2], [-1.3, -2.5, 1.1], [1.0, -2.6, 2.0]] as [number, number, number][]) {
    const f3 = 0.78 + 0.22 * Math.abs(Math.sin(t * 8.2 + ph));
    ctx.box({x: lx, y: 4.4, z: lz, w: 0.06, h: 1.4, d: 0.06, color: '#2A1A36', stroke: null});
    ctx.box({x: lx, y: 3.62, z: lz, w: 0.72, h: 0.18, d: 0.52, color: '#FFE9B0', emissive: true});
    ctx.box({x: lx, y: 3.72, z: lz, w: 0.82, h: 0.1, d: 0.6, color: '#FF5FA2'});
    ctx.glowAt([lx, 3.56, lz + 0.1], '#FFD98C', 1.9 * f3, 0.5 * f3);
    ctx.reflect(lx, lz + 0.3, 1.8, 2.4, '#FFD98C', 0.12 * f3, t);
  }
};

/* ------------------------------------------------------------------ */
/* Set 14: clock library (library books know your future)              */
/* ------------------------------------------------------------------ */

const buildClockLibrary = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const bookGlow = clamp01(num(props, 'bookGlow', 0.5));
  const bookOpen = clamp01(num(props, 'bookOpen', 0));
  const bookFloat = clamp01(num(props, 'bookFloat', 0));
  const lightsOut = clamp01(num(props, 'lightsOut', 0));
  const pages = clamp01(num(props, 'pages', 0));
  const ladder = bool(props, 'ladder', true);
  const dim = 1 - lightsOut * 0.72;
  const fl = (0.88 + 0.12 * Math.abs(Math.sin(t * 5.6 + 0.4))) * dim;
  const fl2 = (0.8 + 0.2 * Math.abs(Math.sin(t * 9.2 + 1.5))) * dim;
  const bookFlick = 0.86 + 0.14 * Math.abs(Math.sin(t * 5.8));

  ctx.light([0, 3.9, -2.2], pal.accent, 9, 0.55 * fl);
  ctx.light([-3.2, 2.6, 0.4], pal.accent2, 7, 0.44 * fl);
  ctx.light([2.8, 2.2, -2.6], '#FFE2A0', 6, 0.48 * fl2);
  ctx.light([0, 6.5, 3.2], '#FFE9C0', 14, 0.28 * dim);

  // deep green floor with gold border + reading rug
  ctx.quad([-7, 0, 5.6], [7, 0, 5.6], [7, 0, -5.4], [-7, 0, -5.4], '#1E3A30', {layer: 'bg'});
  for (let ix = -3; ix < 3; ix++) {
    for (let iz = -3; iz < 3; iz++) {
      const x0 = ix * 2.1 + 0.2;
      const z0 = iz * 1.7 + 0.9;
      ctx.quad([x0, 0.01, z0], [x0 + 2.0, 0.01, z0], [x0 + 2.0, 0.01, z0 - 1.6], [x0, 0.01, z0 - 1.6], (ix + iz) % 2 === 0 ? '#2B5244' : '#254639', {layer: 'bg', opacity: 0.9});
    }
  }
  ctx.quad([-2.6, 0.02, 2.6], [2.6, 0.02, 2.6], [2.6, 0.02, 0.6], [-2.6, 0.02, 0.6], '#7A2E32', {layer: 'bg', opacity: 0.9});
  ctx.box({x: 0, y: 0.03, z: 1.6, w: 4.6, h: 0.03, d: 0.12, color: pal.accent, emissive: true});
  // back wall: dark wood + huge arched window with moon
  ctx.quad([-7, 0, -5.4], [7, 0, -5.4], [7, 6.6, -5.4], [-7, 6.6, -5.4], '#3A2A1E', {layer: 'bg'});
  ctx.box({x: 0, y: 4.1, z: -5.3, w: 3.3, h: 3.1, d: 0.12, color: '#2E5FA8', emissive: true});
  ctx.box({x: 0, y: 5.9, z: -5.3, w: 2.3, h: 0.7, d: 0.12, color: '#2E5FA8', emissive: true});
  ctx.disc([0.8, 5.2, -5.2], 0.42, '#FFF3D6', {emissive: true});
  ctx.glowAt([0.8, 5.2, -5.0], '#CFE0FF', 2.4, 0.36);
  for (const wx of [-0.75, 0, 0.75]) ctx.box({x: wx, y: 4.2, z: -5.22, w: 0.1, h: 3.0, d: 0.1, color: '#3A2A1E'});
  for (const wy of [2.9, 3.9, 4.9]) ctx.box({x: 0, y: wy, z: -5.22, w: 3.0, h: 0.1, d: 0.1, color: '#3A2A1E'});
  // side walls wood
  ctx.quad([-6.6, 0, 5.2], [-6.6, 0, -5.2], [-6.6, 6.6, -5.2], [-6.6, 6.6, 5.2], '#2E241C', {layer: 'bg'});
  ctx.quad([6.6, 0, -5.2], [6.6, 0, 5.2], [6.6, 6.6, 5.2], [6.6, 6.6, -5.2], '#34281E', {layer: 'bg'});
  ctx.quad([-6.6, 6.6, 5.2], [6.6, 6.6, 5.2], [6.6, 6.6, -5.2], [-6.6, 6.6, -5.2], '#1E1610', {layer: 'bg'});

  // tall bookshelves flanking the window
  const shelfCols = ['#C84A3E', '#E8B04A', '#3F8A6A', '#4A6FA8', '#B86A9A', '#E8D9B8', '#8A5A32'];
  const shelf = (cx: number, wz: number, cols: number) => {
    ctx.box({x: cx, y: 2.7, z: wz, w: cols * 0.62 + 0.3, h: 5.4, d: 0.5, color: '#5A3A22'});
    for (let r = 0; r < 5; r++) {
      const ry = 0.72 + r * 1.05;
      ctx.box({x: cx, y: ry - 0.36, z: wz + 0.28, w: cols * 0.62 + 0.1, h: 0.1, d: 0.16, color: '#7A5232'});
      for (let c = 0; c < cols; c++) {
        const bx = cx - (cols - 1) * 0.31 + c * 0.62;
        const bh = 0.56 + ((r * 5 + c * 3) % 4) * 0.08;
        ctx.box({x: bx, y: ry - 0.3 + bh / 2, z: wz + 0.3, w: 0.44, h: bh, d: 0.26, color: shelfCols[(r * 3 + c) % shelfCols.length]});
        if ((r + c) % 4 === 0) ctx.box({x: bx, y: ry - 0.3 + bh - 0.08, z: wz + 0.44, w: 0.32, h: 0.06, d: 0.02, color: pal.accent, emissive: true, stroke: null});
      }
    }
  };
  shelf(-4.55, -4.95, 4);
  shelf(4.55, -4.95, 4);
  // low bookcase near the left wall
  ctx.box({x: -5.8, y: 0.9, z: 2.4, w: 1.1, h: 1.8, d: 3.6, color: '#4A3020'});
  ctx.box({x: -5.2, y: 1.8, z: 2.4, w: 0.2, h: 0.14, d: 3.6, color: '#7A5232'});
  for (let i = 0; i < 5; i++) {
    ctx.box({x: -5.19, y: 1.1 + (i % 2) * 0.7, z: 1.2 + i * 0.55, w: 0.12, h: 0.5, d: 0.36, color: shelfCols[i % shelfCols.length]});
  }

  // rolling ladder on the left shelves
  if (ladder) {
    for (const lx of [-5.1, -5.55]) {
      ctx.box({x: lx, y: 2.35, z: -4.3, w: 0.09, h: 4.7, d: 0.12, color: '#C9A46A'});
    }
    for (let i = 0; i < 8; i++) {
      ctx.box({x: -5.32, y: 0.5 + i * 0.58, z: -4.3, w: 0.56, h: 0.08, d: 0.12, color: '#C9A46A'});
    }
    ctx.box({x: -5.3, y: 0.12, z: -4.05, w: 0.8, h: 0.12, d: 0.8, color: '#7A5232'});
  }

  // long reading table (left) with two green banker lamps + books
  ctx.box({x: -2.85, y: 0.98, z: 0.55, w: 2.5, h: 0.14, d: 1.15, color: '#6A4226'});
  for (const [tx, tz] of [[-3.95, 0.05], [-1.75, 0.05], [-3.95, 1.05], [-1.75, 1.05]] as [number, number][]) {
    ctx.box({x: tx, y: 0.48, z: tz, w: 0.14, h: 0.96, d: 0.14, color: '#4A2E1A'});
  }
  for (const lx of [-3.45, -2.25]) {
    const lf = 0.86 + 0.14 * Math.abs(Math.sin(t * 7.4 + lx));
    ctx.box({x: lx, y: 1.24, z: 0.45, w: 0.12, h: 0.38, d: 0.12, color: pal.accent, emissive: true});
    ctx.box({x: lx, y: 1.5, z: 0.45, w: 0.56, h: 0.16, d: 0.28, color: '#2E8A5A', emissive: true});
    ctx.glowAt([lx, 1.46, 0.5], '#FFE9A8', 1.3 * lf, 0.5 * lf);
    ctx.reflect(lx, 0.7, 1.4, 1.8, '#FFE9A8', 0.13 * lf, t);
  }
  ctx.box({x: -2.5, y: 1.11, z: 0.7, w: 0.6, h: 0.1, d: 0.42, color: '#C84A3E', rotY: 0.2});
  ctx.box({x: -2.45, y: 1.21, z: 0.68, w: 0.52, h: 0.09, d: 0.38, color: '#4A6FA8', rotY: -0.12});

  // central pedestal + the glowing book
  const px = 0.05;
  const pz = -2.25;
  ctx.box({x: px, y: 0.55, z: pz, w: 0.95, h: 1.1, d: 0.8, color: '#4A3020'});
  ctx.box({x: px, y: 1.12, z: pz, w: 1.3, h: 0.14, d: 1.05, color: '#7A5232'});
  ctx.box({x: px, y: 1.2, z: pz, w: 1.1, h: 0.06, d: 0.86, color: pal.accent, emissive: true});
  ctx.reflect(px, pz + 0.55, 1.8, 2.8, pal.accent, 0.16 + bookGlow * 0.2, t);
  const bLift = bookFloat * (1.15 + Math.sin(t * 2.4) * 0.06);
  const bSway = bookFloat * Math.sin(t * 1.7) * 0.08;
  const by = 1.44 + bLift;
  const bz = pz + bSway;
  ctx.box({x: px, y: by, z: bz, w: 1.0, h: 0.24, d: 0.74, color: '#0E5A4A', rotY: bookFloat * Math.sin(t * 1.3) * 0.3});
  ctx.box({x: px, y: by + 0.125, z: bz, w: 0.86, h: 0.04, d: 0.6, color: '#FFE8A8', emissive: true});
  ctx.box({x: px - 0.5, y: by, z: bz, w: 0.08, h: 0.27, d: 0.76, color: pal.accent, emissive: true});
  if (bookOpen > 0.01) {
    for (const side of [-1, 1] as const) {
      ctx.box({x: px + side * (0.26 + bookOpen * 0.1), y: by + 0.28, z: bz, w: 0.44, h: 0.06, d: 0.62, color: '#FFF3D0', emissive: true, rotZ: side * -0.42 * bookOpen});
      ctx.box({x: px + side * (0.26 + bookOpen * 0.1), y: by + 0.33, z: bz + 0.12, w: 0.06, h: 0.04, d: 0.34, color: '#3A2A1E', rotZ: side * -0.42 * bookOpen, stroke: null});
    }
    ctx.glowAt([px, by + 0.3, bz + 0.1], '#FFF0C0', 2.2 + bookOpen * 1.4, 0.55 * bookOpen);
  }
  ctx.glowAt([px, by + 0.1, bz + 0.1], pal.accent, 1.5 + bookGlow * 1.5, 0.35 + bookGlow * 0.35 * bookFlick);
  ctx.glowAt([px, by + 0.1, bz + 0.1], pal.accent2, 1.0 + bookGlow * 0.9, 0.25 + bookGlow * 0.2);
  if (pages > 0.01) {
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + t * 1.5;
      const rr = 0.7 + (i % 3) * 0.32;
      ctx.box({x: px + Math.cos(a) * rr, y: by + 0.5 + Math.sin(a * 2 + i) * 0.4, z: bz + Math.sin(a) * rr * 0.6, w: 0.34, h: 0.03, d: 0.44, color: '#FFF7E4', emissive: true, rotZ: a * 0.8, rotY: a, alpha: 0.9 * pages, stroke: '#E8D9B8'});
    }
  }

  // brass chandelier
  ctx.box({x: 0, y: 5.5, z: -0.2, w: 0.1, h: 1.8, d: 0.1, color: '#B8862E'});
  ctx.box({x: 0, y: 4.62, z: -0.2, w: 2.2, h: 0.1, d: 0.4, color: '#C99A3A'});
  for (const lx of [-1.0, -0.5, 0, 0.5, 1.0]) {
    const cf = 0.8 + 0.2 * Math.abs(Math.sin(t * 6.8 + lx));
    ctx.box({x: lx, y: 4.42, z: -0.2, w: 0.24, h: 0.32, d: 0.24, color: '#FFE9A8', emissive: true});
    ctx.glowAt([lx, 4.4, -0.1], '#FFE9A8', 1.3 * cf * dim, 0.42 * cf * dim);
  }
  // light shaft from the arched window onto the floor
  ctx.quad([-1.0, 0.025, -4.4], [1.6, 0.025, -4.4], [2.4, 0.025, 0.4], [-0.2, 0.025, 0.4], '#FFE9B0', {layer: 'bg', opacity: 0.1 * dim});
};

/* ------------------------------------------------------------------ */
/* Set 15: post office (letters arrive before you write them)          */
/* ------------------------------------------------------------------ */

const buildPostOffice = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const hum = clamp01(num(props, 'hum', 0));
  const burst = clamp01(num(props, 'burst', 0));
  const reply = bool(props, 'reply', false);
  const fl = 0.9 + 0.1 * Math.sin(t * 6.0 + 0.4);
  const fl2 = 0.84 + 0.16 * Math.abs(Math.sin(t * 8.0 + 1.2));
  const jig = Math.sin(t * 34) * 0.014 * hum;

  ctx.light([0, 4.4, 0.4], '#FFE2A0', 9, 0.5 * fl);
  ctx.light([-3.2, 2.8, -1.2], pal.accent, 7, 0.48 * fl2);
  ctx.light([3.2, 3.0, -1.6], pal.accent2, 7, 0.46 * fl);
  ctx.light([0, 6.4, 3.2], '#FFE9C0', 14, 0.28);

  // cream + red checker floor
  ctx.quad([-7, 0, 5.6], [7, 0, 5.6], [7, 0, -5.2], [-7, 0, -5.2], '#E6CFA8', {layer: 'bg'});
  for (let ix = -6; ix < 6; ix++) {
    for (let iz = -4; iz < 4; iz++) {
      if ((ix + iz) % 2 === 0) {
        const x0 = ix * 1.15 + 0.5;
        const z0 = iz * 1.3 + 0.8;
        ctx.quad([x0, 0.01, z0], [x0 + 1.1, 0.01, z0], [x0 + 1.1, 0.01, z0 - 1.24], [x0, 0.01, z0 - 1.24], '#B84A3A', {layer: 'bg', opacity: 0.88});
      }
    }
  }
  // walls: warm mustard with red wainscot
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 6.3, -5.2], [-7, 6.3, -5.2], '#E8B04A', {layer: 'bg'});
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 1.6, -5.2], [-7, 1.6, -5.2], '#B8382E', {layer: 'bg'});
  ctx.quad([-6.6, 0, 5.2], [-6.6, 0, -5.2], [-6.6, 6.3, -5.2], [-6.6, 6.3, 5.2], '#D89A3E', {layer: 'bg'});
  ctx.quad([6.6, 0, -5.2], [6.6, 0, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], '#E8B04A', {layer: 'bg'});
  ctx.quad([-6.6, 6.3, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], [-6.6, 6.3, -5.2], '#5A2E1E', {layer: 'bg'});

  // wall of brass pigeonholes with letters (back-left)
  const gx0 = -4.75;
  const gy0 = 1.75;
  ctx.box({x: -1.6, y: 3.0, z: -5.0, w: 6.6, h: 4.3, d: 0.32, color: '#6A3A20'});
  const letterCols = ['#FFF3D6', '#FFF3D6', '#FFD9C8', '#FFF3D6', '#FFE9A8'];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 9; c++) {
      const hx = gx0 + c * 0.7;
      const hy = gy0 + r * 0.66;
      ctx.box({x: hx, y: hy, z: -4.82, w: 0.58, h: 0.54, d: 0.08, color: '#2A160E'});
      if ((r * 3 + c * 5) % 3 !== 1) {
        ctx.box({x: hx + ((c % 2) - 0.5) * 0.06, y: hy - 0.04, z: -4.76, w: 0.4, h: 0.32, d: 0.04, color: letterCols[(r + c) % letterCols.length], emissive: (r + c) % 4 === 0, rotZ: ((c % 3) - 1) * 0.08});
      }
      ctx.box({x: hx, y: hy + 0.3, z: -4.8, w: 0.6, h: 0.05, d: 0.1, color: '#C99A3A'});
    }
  }
  ctx.text([-1.6, 5.62, -4.8], 'TOWN POST OFFICE', {size: 0.34, fill: '#FFF3D6', weight: 900, family: 'display', anchor: 'middle', depth: 1.0});
  ctx.glowAt([-1.6, 3.0, -4.6], '#FFD98C', 3.0, 0.28);

  // service counter (right-back) with clerk window, scale, parcels
  ctx.box({x: 3.0, y: 0.55, z: -3.25, w: 3.0, h: 1.1, d: 1.0, color: '#B8382E'});
  ctx.box({x: 3.0, y: 1.14, z: -3.1, w: 3.25, h: 0.14, d: 1.35, color: '#E8C890', emissive: true});
  ctx.box({x: 3.0, y: 2.7, z: -5.05, w: 2.6, h: 2.5, d: 0.2, color: '#3A1E12'});
  ctx.box({x: 3.0, y: 2.75, z: -4.92, w: 2.2, h: 2.0, d: 0.08, color: '#8A4A2A', emissive: true, alpha: 0.5});
  for (const wx of [-1.25, -0.42, 0.42, 1.25]) ctx.box({x: 3.0 + wx, y: 2.7, z: -4.86, w: 0.09, h: 2.3, d: 0.1, color: '#E8C890'});
  ctx.box({x: 3.0, y: 3.55, z: -4.86, w: 2.4, h: 0.1, d: 0.1, color: '#E8C890'});
  ctx.text([3.0, 4.2, -4.82], 'STAMPS & PARCELS', {size: 0.2, fill: '#3A1E12', weight: 900, family: 'body', anchor: 'middle', depth: 1.0});
  ctx.box({x: 2.2, y: 1.32, z: -3.05, w: 0.46, h: 0.28, d: 0.4, color: '#4A3020'});
  ctx.box({x: 2.2, y: 1.5, z: -3.05, w: 0.52, h: 0.08, d: 0.46, color: '#E8C36A', emissive: true});
  ctx.box({x: 3.6, y: 1.32, z: -2.95, w: 0.5, h: 0.3, d: 0.46, color: '#C99A6A'});
  ctx.box({x: 3.6, y: 1.49, z: -2.95, w: 0.52, h: 0.06, d: 0.48, color: '#F4E3C3'});
  ctx.box({x: 3.6, y: 1.34, z: -2.95, w: 0.1, h: 0.3, d: 0.48, color: '#B8382E'});

  // big red postbox (left, centre-left)
  const pbx = -3.0 + jig;
  const pbz = -1.35;
  ctx.box({x: pbx, y: 0.12, z: pbz, w: 1.7, h: 0.24, d: 1.5, color: '#3A2A1E'});
  ctx.box({x: pbx, y: 1.25, z: pbz, w: 1.5, h: 2.3, d: 1.3, color: '#D93A3A'});
  ctx.box({x: pbx, y: 2.44, z: pbz, w: 1.3, h: 0.2, d: 1.14, color: '#C22E2E'});
  ctx.box({x: pbx, y: 2.6, z: pbz, w: 1.0, h: 0.16, d: 0.9, color: '#B02626'});
  ctx.box({x: pbx, y: 0.42, z: pbz, w: 1.54, h: 0.2, d: 1.34, color: '#B02626'});
  ctx.box({x: pbx, y: 1.95, z: pbz + 0.67, w: 1.0, h: 0.16, d: 0.06, color: '#1A0F0C'});
  ctx.box({x: pbx, y: 1.95, z: pbz + 0.7, w: 1.06, h: 0.08, d: 0.04, color: pal.accent2, emissive: true});
  ctx.box({x: pbx, y: 1.45, z: pbz + 0.67, w: 0.86, h: 0.42, d: 0.05, color: '#FFE9A8', emissive: true});
  ctx.text([pbx, 1.45, pbz + 0.73], 'POST', {size: 0.26, fill: '#7A1E1E', weight: 900, family: 'display', anchor: 'middle', depth: 1.0});
  ctx.box({x: pbx, y: 2.95, z: pbz, w: 0.22, h: 0.3, d: 0.22, color: '#E8C36A', emissive: true});
  ctx.glowAt([pbx, 2.0, pbz + 0.8], hum > 0.05 ? pal.accent2 : '#FFD98C', 1.4 + hum + burst * 1.6, 0.34 + hum * 0.35 + burst * 0.3);
  ctx.reflect(pbx, pbz + 0.7, 2.0, 3.0, pal.accent2, 0.12 + hum * 0.2 + burst * 0.14, t);
  if (reply) {
    ctx.box({x: pbx + 0.1, y: 2.06, z: pbz + 0.72, w: 0.62, h: 0.4, d: 0.06, color: '#FFF3D6', emissive: true, rotZ: 0.14});
    ctx.box({x: pbx + 0.1, y: 2.06, z: pbz + 0.76, w: 0.14, h: 0.14, d: 0.04, color: pal.accent, rotZ: 0.14});
    ctx.glowAt([pbx + 0.1, 2.1, pbz + 0.8], pal.accent, 1.2, 0.55);
  }
  if (burst > 0.01) {
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const ph = (t * (0.5 + (i % 3) * 0.15) + i * 0.17) % 1;
      const rr = 0.35 + ph * (1.6 + (i % 4) * 0.35);
      ctx.box({
        x: pbx + Math.cos(a) * rr,
        y: 2.05 + Math.sin(ph * Math.PI) * (1.0 + (i % 3) * 0.3) + ph * 0.6,
        z: pbz + 0.6 + Math.sin(a) * rr * 0.6,
        w: 0.46, h: 0.32, d: 0.05,
        color: ['#FFF3D6', '#FFD9C8', '#FFE9A8', '#F4E3C3'][i % 4],
        emissive: true, rotZ: a + t * (1.2 + (i % 3) * 0.4), alpha: burst * (1 - ph * 0.55),
      });
    }
    ctx.glowAt([pbx, 2.4, pbz + 0.8], pal.accent2, 3.4, 0.5 * burst);
  }

  // parcel stacks (right-front) + mail sack (left)
  const parcel = (px: number, py: number, pz: number, w: number, h: number, d: number, col: string) => {
    ctx.box({x: px, y: py + h / 2, z: pz, w, h, d, color: col});
    ctx.box({x: px, y: py + h / 2, z: pz + d / 2 + 0.012, w: 0.12, h: h * 0.94, d: 0.03, color: '#F4E3C3', stroke: null});
    ctx.box({x: px, y: py + h / 2, z: pz + d / 2 + 0.012, w: w * 0.94, h: 0.1, d: 0.03, color: '#F4E3C3', stroke: null});
  };
  parcel(4.4, 0, 1.0, 1.5, 0.8, 1.1, '#C99A6A');
  parcel(4.3, 0.8, 0.95, 1.15, 0.7, 0.9, '#B8885A');
  parcel(4.5, 1.5, 1.0, 0.8, 0.56, 0.72, '#D9AE7A');
  parcel(2.7, 0, 2.3, 1.05, 0.72, 0.85, '#C99A6A');
  ctx.box({x: -4.6, y: 0.55, z: 1.2, w: 1.0, h: 1.1, d: 0.9, color: '#A88A5A'});
  ctx.box({x: -4.6, y: 1.16, z: 1.2, w: 0.5, h: 0.2, d: 0.5, color: '#8A6E44'});
  ctx.text([-4.6, 0.6, 1.67], 'MAIL', {size: 0.22, fill: '#4A3020', weight: 900, family: 'body', anchor: 'middle', depth: 1.0});

  // hanging globe lamps + clock
  for (const [lx, lz, ph] of [[-3.4, 0.2, 0.2], [-0.4, 0.1, 1.0], [2.6, -0.4, 2.1]] as [number, number, number][]) {
    const f3 = 0.8 + 0.2 * Math.abs(Math.sin(t * 7.6 + ph));
    ctx.box({x: lx, y: 4.9, z: lz, w: 0.06, h: 1.1, d: 0.06, color: '#3A2A1E', stroke: null});
    ctx.box({x: lx, y: 4.24, z: lz, w: 0.52, h: 0.52, d: 0.52, color: '#FFF1C8', emissive: true});
    ctx.glowAt([lx, 4.2, lz + 0.1], '#FFE9B0', 2.2 * f3, 0.48 * f3);
    ctx.reflect(lx, lz + 0.3, 1.8, 2.4, '#FFE9B0', 0.12 * f3, t);
  }
  ctx.disc([1.2, 5.25, -5.08], 0.5, '#FFF3D6', {emissive: true});
  ctx.disc([1.2, 5.25, -5.04], 0.4, '#FFE9A8', {emissive: true});
  ctx.box({x: 1.2, y: 5.37, z: -5.0, w: 0.06, h: 0.28, d: 0.02, color: '#3A1E12', stroke: null});
  ctx.box({x: 1.3, y: 5.25, z: -4.99, w: 0.22, h: 0.05, d: 0.02, color: '#3A1E12', stroke: null});
  ctx.reflect(0, -4.6, 2.6, 3.6, pal.accent, 0.14, t);
};

/* ------------------------------------------------------------------ */
/* Christmas sets (batch 2026-12-26-christmas)                         */
/* ------------------------------------------------------------------ */

const xmasBulbCols = ['#FF4D4D', '#FFE066', '#4FE08A', '#5FB8FF', '#FF8AD8'];

const xmasString = (ctx: SceneCtx, x0: number, x1: number, y: number, z: number, t: number, n = 11) => {
  ctx.box({x: (x0 + x1) / 2, y: y + 0.1, z, w: Math.abs(x1 - x0) + 0.2, h: 0.04, d: 0.04, color: '#2A1C14', stroke: null});
  for (let i = 0; i <= n; i++) {
    const k = i / n;
    const x = x0 + (x1 - x0) * k;
    const yy = y - Math.abs(Math.sin(k * Math.PI * 3)) * 0.24;
    const tw = 0.6 + 0.4 * Math.abs(Math.sin(t * 5.2 + i * 1.1));
    ctx.box({x, y: yy, z: z + 0.02, w: 0.13, h: 0.17, d: 0.08, color: xmasBulbCols[i % xmasBulbCols.length], emissive: true, alpha: 0.55 + 0.45 * tw, stroke: null});
  }
};

const xmasTree = (ctx: SceneCtx, x: number, z: number, s: number, t: number) => {
  ctx.box({x, y: 0.18 * s, z, w: 0.7 * s, h: 0.36 * s, d: 0.7 * s, color: '#4A2E1A'});
  const tiers: [number, number, string][] = [[1.9, 1.3, '#1E6E3C'], [2.7, 1.06, '#238044'], [3.35, 0.82, '#1E6E3C'], [3.9, 0.56, '#238044']];
  for (const [yy, ww, col] of tiers) ctx.box({x, y: yy * s, z, w: ww * s, h: 0.82 * s, d: ww * s, color: col});
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const rr = 0.86 - (i % 4) * 0.15;
    ctx.box({x: x + Math.cos(a) * rr * s, y: (1.55 + (i % 4) * 0.6) * s, z: z + 0.46 * s + Math.sin(a) * 0.2 * s, w: 0.15 * s, h: 0.15 * s, d: 0.1 * s, color: xmasBulbCols[i % xmasBulbCols.length], emissive: true, stroke: null});
  }
  ctx.box({x, y: 4.44 * s, z, w: 0.3 * s, h: 0.44 * s, d: 0.24 * s, color: '#FFD23F', emissive: true});
  ctx.glowAt([x, 4.2 * s, z + 0.3], '#FFE9A0', 2.4 * s, 0.34 + 0.12 * Math.abs(Math.sin(t * 4.2)));
};

const buildSantaGrotto = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const hum = clamp01(num(props, 'hum', 0));
  const burst = clamp01(num(props, 'burst', 0));
  const fl = 0.86 + 0.14 * Math.sin(t * 5.4 + 0.3);
  ctx.light([0, 4.6, 0.6], '#FFE3A8', 10, 0.5 * fl);
  ctx.light([-3.4, 2.8, -1.0], pal.accent, 7, 0.44 * fl);
  ctx.light([3.4, 3.0, -1.4], pal.accent2, 7, 0.46 * fl);
  ctx.light([0, 6.4, 3.0], '#FFE9C0', 14, 0.26);

  // candy checker floor
  ctx.quad([-7, 0, 5.6], [7, 0, 5.6], [7, 0, -5.2], [-7, 0, -5.2], '#E9D6B4', {layer: 'bg'});
  for (let ix = -6; ix < 6; ix++) {
    for (let iz = -4; iz < 4; iz++) {
      if ((ix + iz) % 2 === 0) {
        const x0 = ix * 1.15 + 0.5;
        const z0 = iz * 1.3 + 0.8;
        ctx.quad([x0, 0.01, z0], [x0 + 1.1, 0.01, z0], [x0 + 1.1, 0.01, z0 - 1.24], [x0, 0.01, z0 - 1.24], '#B8322C', {layer: 'bg', opacity: 0.88});
      }
    }
  }
  // deep red walls with green wainscot and a snow ledge
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 6.3, -5.2], [-7, 6.3, -5.2], '#8E2420', {layer: 'bg'});
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 1.7, -5.2], [-7, 1.7, -5.2], '#1F5A34', {layer: 'bg'});
  ctx.quad([-6.6, 0, 5.2], [-6.6, 0, -5.2], [-6.6, 6.3, -5.2], [-6.6, 6.3, 5.2], '#7A1C1A', {layer: 'bg'});
  ctx.quad([6.6, 0, -5.2], [6.6, 0, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], '#8E2420', {layer: 'bg'});
  ctx.quad([-6.6, 6.3, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], [-6.6, 6.3, -5.2], '#3A1418', {layer: 'bg'});
  ctx.box({x: 0, y: 5.96, z: -4.84, w: 12.6, h: 0.32, d: 0.5, color: '#F2F6FF', emissive: true, alpha: 0.92});
  ctx.box({x: -4.0, y: 5.82, z: -4.56, w: 2.3, h: 0.28, d: 0.42, color: '#F2F6FF', emissive: true, alpha: 0.9});
  ctx.box({x: 4.1, y: 5.84, z: -4.56, w: 2.4, h: 0.26, d: 0.42, color: '#F2F6FF', emissive: true, alpha: 0.9});
  ctx.text([0, 5.36, -4.82], 'IN THIS FUCKING TOWN', {size: 0.24, fill: '#FFE066', weight: 900, family: 'display', anchor: 'middle', depth: 1.0});
  signBoard(ctx, props, pal, 0, 4.62, -4.72, 4.6);
  xmasString(ctx, -5.6, 5.6, 5.62, -4.6, t, 13);

  // the town Santa's big chair (left-back), red with white snow trim
  const sx = -3.3;
  const sz = -2.9;
  ctx.box({x: sx, y: 0.35, z: sz, w: 1.9, h: 0.7, d: 1.3, color: '#6A1A1A'});
  ctx.box({x: sx, y: 1.15, z: sz - 0.5, w: 1.9, h: 2.3, d: 0.32, color: '#B82A2A'});
  ctx.box({x: sx, y: 2.4, z: sz - 0.5, w: 1.5, h: 0.28, d: 0.36, color: '#F4F0E6', emissive: true});
  ctx.box({x: sx, y: 0.82, z: sz + 0.62, w: 1.5, h: 0.24, d: 0.28, color: '#F4F0E6', emissive: true});
  ctx.box({x: sx - 0.98, y: 0.95, z: sz + 0.2, w: 0.3, h: 0.9, d: 1.2, color: '#C83030'});
  ctx.box({x: sx + 0.98, y: 0.95, z: sz + 0.2, w: 0.3, h: 0.9, d: 1.2, color: '#C83030'});
  ctx.box({x: sx - 0.98, y: 1.44, z: sz + 0.2, w: 0.36, h: 0.16, d: 1.26, color: '#F4F0E6', emissive: true});
  ctx.box({x: sx + 0.98, y: 1.44, z: sz + 0.2, w: 0.36, h: 0.16, d: 1.26, color: '#F4F0E6', emissive: true});

  // the naughty list board (right-back): dark board, paper rows, one red line
  ctx.box({x: 3.0, y: 2.7, z: -4.86, w: 2.9, h: 3.3, d: 0.24, color: '#2A1A12'});
  ctx.box({x: 3.0, y: 4.36, z: -4.72, w: 3.0, h: 0.16, d: 0.3, color: '#C99A3A', emissive: true});
  ctx.box({x: 3.0, y: 1.04, z: -4.72, w: 3.0, h: 0.16, d: 0.3, color: '#C99A3A', emissive: true});
  for (let r = 0; r < 6; r++) {
    const ry = 1.5 + r * 0.5;
    const red = r === 4;
    ctx.box({x: 3.0 - (r % 2) * 0.1, y: ry, z: -4.7, w: 2.3, h: 0.3, d: 0.05, color: red ? '#FF3B3B' : '#F4E3C3', emissive: red, rotZ: red ? 0.03 : ((r % 3) - 1) * 0.015});
  }
  ctx.text([3.0, 1.0, -4.6], 'LIST', {size: 0.15, fill: '#FFE066', weight: 900, family: 'body', anchor: 'middle', depth: 0.95});
  ctx.glowAt([3.0, 3.0, -4.4], '#FF5030', 1.6 + hum * 1.8 + burst * 1.4, 0.24 + hum * 0.34 + burst * 0.25);

  // candy cane poles
  for (const [cx, cz] of [[-5.1, -1.0], [5.1, -1.0]] as [number, number][]) {
    for (let k = 0; k < 9; k++) {
      ctx.box({x: cx, y: 0.25 + k * 0.42, z: cz, w: 0.26, h: 0.42, d: 0.26, color: k % 2 === 0 ? '#F6F2EA' : '#E23A3A'});
    }
    ctx.box({x: cx + 0.42, y: 3.95, z: cz, w: 0.9, h: 0.28, d: 0.26, color: '#F6F2EA'});
    ctx.box({x: cx + 0.86, y: 3.6, z: cz, w: 0.28, h: 0.7, d: 0.26, color: '#E23A3A'});
  }

  // gift stack (right-front) and tree (left-front)
  const gift = (gx: number, gy: number, gz: number, w: number, h: number, col: string, rib: string) => {
    ctx.box({x: gx, y: gy + h / 2, z: gz, w, h, d: w * 0.86, color: col});
    ctx.box({x: gx, y: gy + h / 2, z: gz + w * 0.43 + 0.01, w: 0.14, h: h * 0.96, d: 0.04, color: rib, stroke: null});
    ctx.box({x: gx, y: gy + h / 2, z: gz + w * 0.43 + 0.01, w: w * 0.96, h: 0.12, d: 0.04, color: rib, stroke: null});
  };
  gift(4.1, 0, 1.6, 1.3, 0.95, '#238044', '#FFD23F');
  gift(4.0, 0.95, 1.58, 0.95, 0.7, '#C83030', '#F6F2EA');
  gift(2.9, 0, 2.1, 0.95, 0.72, '#2C57A6', '#FFD23F');
  xmasTree(ctx, -4.7, 0.9, 0.85, t);

  // present pile behind the chair
  ctx.box({x: -5.4, y: 0.5, z: -3.4, w: 1.1, h: 1.0, d: 1.0, color: '#2C57A6'});
  ctx.box({x: -5.4, y: 0.5, z: -2.88, w: 1.12, h: 0.16, d: 0.04, color: '#FFD23F', stroke: null});
  for (const [lx, lz, ph] of [[-3.4, -0.3, 0.4], [0.2, -0.4, 1.3], [3.2, 0.1, 2.2]] as [number, number, number][]) {
    const f3 = 0.8 + 0.2 * Math.abs(Math.sin(t * 7.2 + ph));
    ctx.box({x: lx, y: 4.95, z: lz, w: 0.06, h: 0.9, d: 0.06, color: '#3A2A1E', stroke: null});
    ctx.box({x: lx, y: 4.42, z: lz, w: 0.44, h: 0.44, d: 0.44, color: '#FFF1C8', emissive: true});
    ctx.glowAt([lx, 4.4, lz + 0.1], '#FFE9B0', 2.0 * f3, 0.42 * f3);
  }
  ctx.reflect(0, -4.6, 2.6, 3.4, pal.accent, 0.14 + burst * 0.1, t);
};

const buildGiftRoom = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const hum = clamp01(num(props, 'hum', 0));
  const burst = clamp01(num(props, 'burst', 0));
  const fire = 0.78 + 0.22 * Math.abs(Math.sin(t * 8.2 + 0.6));
  ctx.light([0, 4.4, 0.6], '#FFE3B0', 10, 0.46);
  ctx.light([3.8, 2.4, -3.4], '#FF8A4A', 7, 0.56 * fire);
  ctx.light([-3.6, 3.4, -1.8], '#FFE066', 7, 0.4);
  ctx.light([0, 6.4, 3.0], '#FFE9C0', 14, 0.24);

  // wooden floor
  ctx.quad([-7, 0, 5.6], [7, 0, 5.6], [7, 0, -5.2], [-7, 0, -5.2], '#8A5A34', {layer: 'bg'});
  for (let i = 0; i < 8; i++) {
    ctx.quad([-7, 0.012, 5.4 - i * 1.36], [7, 0.012, 5.4 - i * 1.36], [7, 0.012, 5.1 - i * 1.36], [-7, 0.012, 5.1 - i * 1.36], '#6A4224', {layer: 'bg', opacity: 0.55});
  }
  // deep green walls with cream wainscot
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 6.3, -5.2], [-7, 6.3, -5.2], '#1F4A38', {layer: 'bg'});
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 1.7, -5.2], [-7, 1.7, -5.2], '#E9DCC0', {layer: 'bg'});
  ctx.quad([-6.6, 0, 5.2], [-6.6, 0, -5.2], [-6.6, 6.3, -5.2], [-6.6, 6.3, 5.2], '#1A4030', {layer: 'bg'});
  ctx.quad([6.6, 0, -5.2], [6.6, 0, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], '#1F4A38', {layer: 'bg'});
  ctx.quad([-6.6, 6.3, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], [-6.6, 6.3, -5.2], '#12241C', {layer: 'bg'});
  ctx.text([0, 5.46, -4.84], 'IN THIS FUCKING TOWN', {size: 0.24, fill: '#FFE066', weight: 900, family: 'display', anchor: 'middle', depth: 1.0});
  signBoard(ctx, props, pal, 0, 4.72, -4.72, 4.6);
  xmasString(ctx, -5.2, 2.2, 5.72, -4.62, t, 10);

  // fireplace (right-back) with brick surround and a warm fire
  const fx0 = 4.0;
  ctx.box({x: fx0, y: 1.5, z: -4.9, w: 3.0, h: 3.0, d: 0.5, color: '#8A4A3A'});
  ctx.box({x: fx0, y: 0.95, z: -4.62, w: 1.7, h: 1.5, d: 0.12, color: '#1A0E0A'});
  ctx.box({x: fx0, y: 1.98, z: -4.62, w: 3.2, h: 0.22, d: 0.7, color: '#5A3424'});
  ctx.box({x: fx0, y: 0.44, z: -4.56, w: 1.1, h: 0.34, d: 0.2, color: '#FF8A2A', emissive: true, alpha: fire});
  ctx.box({x: fx0 - 0.28, y: 0.74, z: -4.56, w: 0.3, h: 0.78, d: 0.18, color: '#FFC03A', emissive: true, alpha: 0.84 * fire});
  ctx.box({x: fx0 + 0.26, y: 0.66, z: -4.56, w: 0.26, h: 0.62, d: 0.18, color: '#FF6A2A', emissive: true, alpha: 0.86 * fire});
  ctx.glowAt([fx0, 1.1, -4.4], '#FF9A4A', 3.2 * fire, 0.46 * fire);
  ctx.reflect(fx0, -4.4, 2.8, 3.2, '#FF9A4A', 0.18 * fire, t);
  // two stockings on the mantel
  ctx.box({x: fx0 - 0.7, y: 1.82, z: -4.24, w: 0.36, h: 0.5, d: 0.1, color: '#C83030'});
  ctx.box({x: fx0 - 0.7, y: 2.02, z: -4.24, w: 0.4, h: 0.14, d: 0.12, color: '#F4F0E6', emissive: true});
  ctx.box({x: fx0 + 0.7, y: 1.82, z: -4.24, w: 0.36, h: 0.5, d: 0.1, color: '#238044'});
  ctx.box({x: fx0 + 0.7, y: 2.02, z: -4.24, w: 0.4, h: 0.14, d: 0.12, color: '#F4F0E6', emissive: true});

  // Christmas tree (left-back)
  xmasTree(ctx, -3.8, -2.4, 1.0, t);

  // the black gift (front-right): black wrap, red ribbon, blank tag; hum makes it glow red
  const gx = 3.1;
  const gz = 1.7;
  ctx.box({x: gx, y: 0.6, z: gz, w: 1.35, h: 1.2, d: 1.1, color: '#14141C'});
  ctx.box({x: gx, y: 1.24, z: gz, w: 1.45, h: 0.14, d: 1.2, color: '#0C0C12'});
  ctx.box({x: gx, y: 0.6, z: gz + 0.56, w: 0.16, h: 1.2, d: 0.04, color: '#D92A2A', emissive: hum > 0.6, stroke: null});
  ctx.box({x: gx, y: 0.6, z: gz + 0.56, w: 1.36, h: 0.16, d: 0.04, color: '#D92A2A', emissive: hum > 0.6, stroke: null});
  ctx.box({x: gx, y: 1.48, z: gz, w: 0.42, h: 0.3, d: 0.42, color: '#D92A2A'});
  ctx.box({x: gx, y: 1.62, z: gz + 0.2, w: 0.5, h: 0.2, d: 0.1, color: '#A81E1E'});
  ctx.box({x: gx - 0.68, y: 1.32, z: gz + 0.3, w: 0.46, h: 0.32, d: 0.05, color: '#F4F0E6', emissive: true, rotZ: 0.12});
  ctx.glowAt([gx, 0.9, gz + 0.4], hum > 0.7 ? '#FF3B3B' : '#FFD98C', 1.5 + hum * 2.0 + burst * 1.8, 0.2 + hum * 0.36 + burst * 0.3);
  ctx.reflect(gx, gz, 1.8, 2.0, '#FF3B3B', 0.12 + hum * 0.16 + burst * 0.14, t);

  // plate of cookies + glass of milk (floor, back-left of the gift)
  ctx.box({x: 2.0, y: 0.12, z: 1.2, w: 0.8, h: 0.1, d: 0.8, color: '#F4F0E6'});
  ctx.box({x: 2.0, y: 0.26, z: 1.2, w: 0.34, h: 0.14, d: 0.34, color: '#C98A4A'});
  ctx.box({x: 2.0, y: 0.4, z: 1.2, w: 0.32, h: 0.1, d: 0.32, color: '#D9A05A'});
  ctx.box({x: 1.3, y: 0.34, z: 1.3, w: 0.26, h: 0.5, d: 0.26, color: '#F4F0E6', alpha: 0.8});

  // tiny lights around the room
  for (const [lx, lz, ph] of [[-4.6, 0.2, 0.5], [-0.4, -0.6, 1.4], [3.4, -0.8, 2.4]] as [number, number, number][]) {
    const f3 = 0.82 + 0.18 * Math.abs(Math.sin(t * 6.8 + ph));
    ctx.box({x: lx, y: 4.95, z: lz, w: 0.05, h: 0.9, d: 0.05, color: '#2A1C14', stroke: null});
    ctx.box({x: lx, y: 4.42, z: lz, w: 0.4, h: 0.4, d: 0.4, color: '#FFE9A8', emissive: true});
    ctx.glowAt([lx, 4.4, lz + 0.1], '#FFE9B0', 2.0 * f3, 0.4 * f3);
  }
};

const buildSnowStreet = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const hum = clamp01(num(props, 'hum', 0));
  const burst = clamp01(num(props, 'burst', 0));
  const tw = 0.8 + 0.2 * Math.abs(Math.sin(t * 6.4));
  ctx.light([0, 5.0, 1.0], '#B8D8FF', 12, 0.44);
  ctx.light([-4.4, 3.2, 0.6], '#FFE08A', 7, 0.5 * tw);
  ctx.light([4.4, 3.2, 0.6], '#FFE08A', 7, 0.48 * tw);
  ctx.light([0, 6.6, 3.0], '#9FC4FF', 14, 0.24);

  // snow ground
  ctx.quad([-7, 0, 5.6], [7, 0, 5.6], [7, 0, -5.4], [-7, 0, -5.4], '#DCE8FA', {layer: 'bg'});
  ctx.quad([-2.4, 0.012, 4.6], [5.8, 0.012, 4.2], [5.0, 0.012, -3.8], [-1.8, 0.012, -4.2], '#F4F8FF', {layer: 'bg', opacity: 0.6});
  ctx.quad([-6.4, 0.014, 1.4], [-3.2, 0.014, 1.6], [-3.0, 0.014, -2.6], [-6.2, 0.014, -2.8], '#C6D8F2', {layer: 'bg', opacity: 0.55});
  // night sky + stars + moon
  ctx.quad([-7, 0, -5.4], [7, 0, -5.4], [7, 7.2, -5.4], [-7, 7.2, -5.4], '#0B1430', {layer: 'bg'});
  for (let i = 0; i < 26; i++) {
    const sx = -5.8 + ((i * 37) % 116) / 10;
    const sy = 3.6 + ((i * 53) % 32) / 10;
    ctx.box({x: sx, y: sy, z: -5.2, w: 0.08, h: 0.08, d: 0.04, color: '#EAF2FF', emissive: true, alpha: 0.5 + 0.5 * Math.abs(Math.sin(t * 2.6 + i)), stroke: null});
  }
  ctx.disc([-4.0, 5.6, -5.1], 0.62, '#FFF3C8', {emissive: true});
  ctx.glowAt([-4.0, 5.6, -4.9], '#FFF3C8', 2.6, 0.36);

  // row of Christmas houses
  const house = (cx: number, w: number, h: number, body: string, roof: string, door: string) => {
    const z = -4.0;
    ctx.box({x: cx, y: h / 2, z, w, h, d: 1.5, color: body});
    ctx.box({x: cx, y: h + 0.36, z, w: w + 0.4, h: 0.62, d: 1.9, color: roof});
    ctx.box({x: cx, y: h + 0.76, z, w: w * 0.66, h: 0.32, d: 1.7, color: '#F2F6FF', emissive: true, alpha: 0.92});
    ctx.box({x: cx, y: 0.72, z: z + 0.78, w: 0.62, h: 1.44, d: 0.12, color: door});
    ctx.box({x: cx - w * 0.28, y: h * 0.62, z: z + 0.78, w: 0.62, h: 0.66, d: 0.1, color: '#FFE08A', emissive: true});
    ctx.box({x: cx + w * 0.28, y: h * 0.62, z: z + 0.78, w: 0.62, h: 0.66, d: 0.1, color: '#FFE08A', emissive: true});
    ctx.glowAt([cx, h * 0.62, z + 1.0], '#FFE08A', 1.8, 0.3);
  };
  house(-4.4, 2.6, 3.0, '#7A2A2A', '#3A2028', '#238044');
  house(0, 2.8, 3.3, '#24406A', '#1A2238', '#B82A2A');
  house(4.4, 2.6, 3.0, '#3A5A3A', '#22301E', '#C98A3A');

  // town gateway sign with the channel name + rule board
  for (const px of [-5.3, 5.3]) {
    ctx.box({x: px, y: 2.4, z: -2.5, w: 0.34, h: 4.8, d: 0.34, color: '#2A1C14'});
    ctx.box({x: px, y: 4.86, z: -2.5, w: 0.5, h: 0.2, d: 0.5, color: '#F2F6FF', emissive: true});
  }
  ctx.box({x: 0, y: 4.4, z: -2.5, w: 10.9, h: 1.0, d: 0.3, color: '#16223E'});
  ctx.box({x: 0, y: 4.94, z: -2.5, w: 10.9, h: 0.16, d: 0.4, color: '#F2F6FF', emissive: true, alpha: 0.9});
  ctx.text([0, 4.28, -2.28], 'IN THIS FUCKING TOWN', {size: 0.29, fill: '#FFE066', weight: 900, family: 'display', anchor: 'middle', depth: 1.0});
  signBoard(ctx, props, pal, 0, 3.34, -2.34, 4.4);
  for (let i = 0; i < 9; i++) {
    const k = i / 8;
    const bx = -4.6 + k * 9.2;
    const by = 3.86 - Math.abs(Math.sin(k * Math.PI * 3)) * 0.16;
    ctx.box({x: bx, y: by, z: -2.3, w: 0.13, h: 0.16, d: 0.08, color: xmasBulbCols[i % xmasBulbCols.length], emissive: true, stroke: null});
  }

  // lamp posts (left and right) with warm lanterns
  for (const [lx, lz, ph] of [[-4.9, 0.8, 0.4], [4.9, 0.8, 1.6]] as [number, number, number][]) {
    const f3 = 0.82 + 0.18 * Math.abs(Math.sin(t * 6.0 + ph));
    ctx.box({x: lx, y: 1.7, z: lz, w: 0.22, h: 3.4, d: 0.22, color: '#1E1A1E'});
    ctx.box({x: lx, y: 3.52, z: lz, w: 0.52, h: 0.56, d: 0.52, color: '#FFE08A', emissive: true});
    ctx.box({x: lx, y: 3.84, z: lz, w: 0.68, h: 0.14, d: 0.68, color: '#1E1A1E'});
    ctx.box({x: lx, y: 3.9, z: lz, w: 0.58, h: 0.12, d: 0.58, color: '#F2F6FF', emissive: true});
    ctx.glowAt([lx, 3.5, lz + 0.2], '#FFE08A', 2.8 * f3, 0.46 * f3);
    ctx.reflect(lx, lz + 0.2, 1.6, 2.6, '#FFE08A', 0.16 * f3, t);
  }

  // snow piles
  ctx.box({x: -2.9, y: 0.32, z: 2.4, w: 1.6, h: 0.64, d: 1.2, color: '#F2F6FF', emissive: true, alpha: 0.94});
  ctx.box({x: 3.2, y: 0.28, z: 2.6, w: 1.8, h: 0.56, d: 1.1, color: '#F2F6FF', emissive: true, alpha: 0.94});
  ctx.box({x: -5.8, y: 0.42, z: -1.8, w: 1.4, h: 0.84, d: 1.4, color: '#E6F0FF', emissive: true, alpha: 0.92});
  ctx.glowAt([0, 1.2, 0.4], '#BFE0FF', 5.0 + hum * 2.4 + burst * 2.0, 0.14 + hum * 0.14 + burst * 0.12);
  ctx.reflect(0, 2.0, 3.2, 3.0, '#9FD4FF', 0.14 + burst * 0.1, t);
};

const buildCarolHall = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const hum = clamp01(num(props, 'hum', 0));
  const burst = clamp01(num(props, 'burst', 0));
  const fl = 0.8 + 0.2 * Math.abs(Math.sin(t * 7.4 + 0.5));
  ctx.light([0, 4.8, 0.8], '#FFE3B0', 10, 0.48 * fl);
  ctx.light([-4.0, 3.8, -4.4], '#7FB8FF', 7, 0.42);
  ctx.light([4.0, 3.8, -4.4], '#FF9A7A', 7, 0.42);
  ctx.light([0, 6.4, 3.0], '#FFE9C0', 14, 0.24);

  // wooden plank floor
  ctx.quad([-7, 0, 5.6], [7, 0, 5.6], [7, 0, -5.2], [-7, 0, -5.2], '#7A5232', {layer: 'bg'});
  for (let i = 0; i < 8; i++) {
    ctx.quad([-7, 0.012, 5.4 - i * 1.36], [7, 0.012, 5.4 - i * 1.36], [7, 0.012, 5.14 - i * 1.36], [-7, 0.012, 5.14 - i * 1.36], '#59391E', {layer: 'bg', opacity: 0.6});
  }
  // timber walls
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 6.3, -5.2], [-7, 6.3, -5.2], '#3E2A20', {layer: 'bg'});
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 1.6, -5.2], [-7, 1.6, -5.2], '#2A1B14', {layer: 'bg'});
  ctx.quad([-6.6, 0, 5.2], [-6.6, 0, -5.2], [-6.6, 6.3, -5.2], [-6.6, 6.3, 5.2], '#33231A', {layer: 'bg'});
  ctx.quad([6.6, 0, -5.2], [6.6, 0, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], '#3E2A20', {layer: 'bg'});
  ctx.quad([-6.6, 6.3, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], [-6.6, 6.3, -5.2], '#1E130E', {layer: 'bg'});
  for (let i = 0; i < 5; i++) ctx.box({x: -5.6 + i * 2.8, y: 6.05, z: -1.2, w: 0.34, h: 0.5, d: 8.6, color: '#2A1A12'});

  // banner with the channel name + rule board on the back wall
  ctx.box({x: 0, y: 5.5, z: -4.94, w: 8.6, h: 0.86, d: 0.22, color: '#6A1A1E'});
  ctx.text([0, 5.38, -4.82], 'IN THIS FUCKING TOWN', {size: 0.27, fill: '#FFE066', weight: 900, family: 'display', anchor: 'middle', depth: 1.0});
  signBoard(ctx, props, pal, 0, 4.12, -4.72, 4.6);

  // stained glass windows left and right (glow falls with hum)
  const glassCols = ['#FF4D4D', '#FFE066', '#4FE08A', '#5FB8FF', '#FF8AD8', '#FFB347'];
  for (const wx of [-4.6, 4.6]) {
    ctx.box({x: wx, y: 3.3, z: -4.96, w: 2.2, h: 3.2, d: 0.2, color: '#1A120E'});
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 2; c++) {
        const col = glassCols[(r * 2 + c + (wx > 0 ? 2 : 0)) % glassCols.length];
        ctx.box({x: wx - 0.5 + c * 1.0, y: 2.1 + r * 0.72, z: -4.82, w: 0.82, h: 0.58, d: 0.06, color: col, emissive: true, alpha: 0.8 + 0.2 * (1 - hum * 0.5)});
      }
    }
    ctx.glowAt([wx, 3.3, -4.6], wx < 0 ? '#7FB8FF' : '#FF9A7A', 3.2 * fl, 0.3 * fl);
  }

  // organ pipes (left-back)
  const pipes = [1.9, 2.8, 3.4, 2.5, 1.7];
  for (let i = 0; i < pipes.length; i++) {
    const hh = pipes[i];
    ctx.box({x: -5.4 + i * 0.42, y: 0.9 + hh / 2, z: -4.5, w: 0.34, h: hh, d: 0.34, color: '#C9A23A'});
    ctx.box({x: -5.4 + i * 0.42, y: 0.9 + hh + 0.08, z: -4.5, w: 0.38, h: 0.16, d: 0.38, color: '#E8C86A', emissive: true});
  }

  // candelabra left and right (candles driven by hum/burst)
  for (const [cx, cz, ph] of [[-3.6, -1.4, 0.3], [3.6, -1.4, 1.2]] as [number, number, number][]) {
    ctx.box({x: cx, y: 0.08, z: cz, w: 0.8, h: 0.16, d: 0.8, color: '#2A1A12'});
    ctx.box({x: cx, y: 0.9, z: cz, w: 0.2, h: 1.6, d: 0.2, color: '#C99A3A'});
    ctx.box({x: cx, y: 1.72, z: cz, w: 1.1, h: 0.16, d: 0.26, color: '#E8C36A'});
    for (const ox of [-0.42, 0, 0.42]) {
      const cy = 1.85 + (ox === 0 ? 0.34 : 0);
      ctx.box({x: cx + ox, y: cy + 0.18, z: cz, w: 0.16, h: 0.36, d: 0.16, color: '#F4EBD6', emissive: true});
      ctx.box({x: cx + ox, y: cy + 0.44, z: cz, w: 0.12, h: 0.16, d: 0.12, color: '#FFD23F', emissive: true, alpha: 0.7 + 0.3 * Math.abs(Math.sin(t * 9 + ph))});
      ctx.glowAt([cx + ox, cy + 0.44, cz + 0.1], '#FFE08A', 1.4 * fl, 0.34 * fl);
    }
  }

  // choir rail behind the cast
  ctx.box({x: 0, y: 0.42, z: -3.0, w: 6.4, h: 0.84, d: 0.24, color: '#5A3A22'});
  ctx.box({x: 0, y: 0.9, z: -3.0, w: 6.6, h: 0.16, d: 0.34, color: '#8A5A32'});

  // music stands left and right front
  for (const [mx, mz] of [[-4.3, 1.5], [4.3, 1.5]] as [number, number][]) {
    ctx.box({x: mx, y: 0.7, z: mz, w: 0.12, h: 1.4, d: 0.12, color: '#1E1A1E'});
    ctx.box({x: mx, y: 1.48, z: mz, w: 0.8, h: 0.56, d: 0.1, color: '#2A2420', rotX: -0.4});
    ctx.box({x: mx, y: 1.5, z: mz + 0.06, w: 0.66, h: 0.4, d: 0.04, color: '#F4EBD6', emissive: true, rotX: -0.4});
  }
  ctx.reflect(0, -4.4, 2.8, 3.4, pal.accent, 0.12 + burst * 0.1, t);
  ctx.glowAt([0, 1.6, 0.4], '#FFE3B0', 4.6 + hum * 2.0 + burst * 1.8, 0.12 + hum * 0.12 + burst * 0.12);
};

const buildFeastHall = (ctx: SceneCtx, props: Props, pal: Palette, t: number) => {
  const hum = clamp01(num(props, 'hum', 0));
  const burst = clamp01(num(props, 'burst', 0));
  const fl = 0.82 + 0.18 * Math.abs(Math.sin(t * 6.8 + 0.4));
  ctx.light([0, 4.8, 0.8], '#FFE3B0', 10, 0.5 * fl);
  ctx.light([-3.8, 2.6, -2.6], '#FFD06A', 7, 0.44 * fl);
  ctx.light([3.8, 2.6, -2.6], '#FF8A5A', 7, 0.42 * fl);
  ctx.light([0, 6.4, 3.0], '#FFE9C0', 14, 0.24);

  // wooden floor
  ctx.quad([-7, 0, 5.6], [7, 0, 5.6], [7, 0, -5.2], [-7, 0, -5.2], '#7A4A2C', {layer: 'bg'});
  for (let i = 0; i < 8; i++) {
    ctx.quad([-7, 0.012, 5.4 - i * 1.36], [7, 0.012, 5.4 - i * 1.36], [7, 0.012, 5.14 - i * 1.36], [-7, 0.012, 5.14 - i * 1.36], '#5A341C', {layer: 'bg', opacity: 0.6});
  }
  // burgundy walls with cream panel
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 6.3, -5.2], [-7, 6.3, -5.2], '#4A1622', {layer: 'bg'});
  ctx.quad([-7, 0, -5.2], [7, 0, -5.2], [7, 1.5, -5.2], [-7, 1.5, -5.2], '#E2CEAA', {layer: 'bg'});
  ctx.quad([-6.6, 0, 5.2], [-6.6, 0, -5.2], [-6.6, 6.3, -5.2], [-6.6, 6.3, 5.2], '#3C121C', {layer: 'bg'});
  ctx.quad([6.6, 0, -5.2], [6.6, 0, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], '#4A1622', {layer: 'bg'});
  ctx.quad([-6.6, 6.3, 5.2], [6.6, 6.3, 5.2], [6.6, 6.3, -5.2], [-6.6, 6.3, -5.2], '#240B10', {layer: 'bg'});

  // channel name banner + rule board
  ctx.box({x: 0, y: 5.62, z: -4.96, w: 8.8, h: 0.8, d: 0.2, color: '#2A0E14'});
  ctx.text([0, 5.5, -4.84], 'IN THIS FUCKING TOWN', {size: 0.26, fill: '#FFE066', weight: 900, family: 'display', anchor: 'middle', depth: 1.0});
  signBoard(ctx, props, pal, 0, 4.92, -4.74, 4.6);

  // snowy window (centre back)
  ctx.box({x: 0, y: 3.3, z: -5.04, w: 2.6, h: 2.4, d: 0.2, color: '#2A1A14'});
  ctx.box({x: 0, y: 3.3, z: -4.92, w: 2.1, h: 1.9, d: 0.06, color: '#12234E', emissive: true, alpha: 0.92});
  ctx.disc([0.62, 3.94, -4.86], 0.3, '#FFF3C8', {emissive: true});
  for (let i = 0; i < 10; i++) {
    const sx = -0.85 + ((i * 29) % 17) / 10;
    const sy = 2.6 + ((i * 41) % 19) / 10;
    ctx.box({x: sx, y: sy, z: -4.85, w: 0.09, h: 0.09, d: 0.03, color: '#F2F6FF', emissive: true, alpha: 0.6 + 0.4 * Math.abs(Math.sin(t * 3 + i)), stroke: null});
  }
  ctx.box({x: 0, y: 3.3, z: -4.86, w: 0.1, h: 1.9, d: 0.05, color: '#2A1A14'});
  ctx.box({x: 0, y: 3.3, z: -4.86, w: 2.1, h: 0.1, d: 0.05, color: '#2A1A14'});
  ctx.glowAt([0, 3.3, -4.6], '#7FB8FF', 2.6, 0.24);

  // long Christmas table behind the cast
  const tz = -2.7;
  ctx.box({x: 0, y: 0.82, z: tz, w: 8.4, h: 0.16, d: 1.3, color: '#8A5A34'});
  ctx.box({x: 0, y: 0.74, z: tz, w: 8.5, h: 0.12, d: 1.42, color: '#F4EBD6'});
  for (const lx of [-3.7, -1.2, 1.2, 3.7]) {
    ctx.box({x: lx, y: 0.38, z: tz, w: 0.2, h: 0.76, d: 1.1, color: '#5A3A20'});
  }
  // plates, candles, roast and glasses on the table
  for (const px of [-3.1, -1.85, -0.62, 0.62, 1.85, 3.1]) {
    ctx.disc([px, 0.95, tz + 0.34], 0.26, '#F4EBD6', {emissive: true});
    ctx.disc([px, 0.96, tz + 0.34], 0.17, '#E8D6A8', {emissive: true});
  }
  for (const cx of [-2.5, 0, 2.5]) {
    ctx.box({x: cx, y: 1.08, z: tz - 0.1, w: 0.14, h: 0.36, d: 0.14, color: '#F4EBD6', emissive: true});
    ctx.box({x: cx, y: 1.32, z: tz - 0.1, w: 0.1, h: 0.16, d: 0.1, color: '#FFD23F', emissive: true, alpha: 0.7 + 0.3 * Math.abs(Math.sin(t * 9 + cx))});
    ctx.glowAt([cx, 1.34, tz + 0.1], '#FFE08A', 1.6 * fl, 0.34 * fl);
  }
  ctx.box({x: 0, y: 1.12, z: tz, w: 1.0, h: 0.42, d: 0.6, color: '#B8622A'});
  ctx.box({x: 0, y: 1.4, z: tz, w: 0.7, h: 0.22, d: 0.44, color: '#D9823A'});

  // the empty chair (left of the table), old dark wood with a pale cushion; hum makes it glow
  const ex = -4.7;
  const ez = -1.8;
  ctx.box({x: ex, y: 0.62, z: ez, w: 1.1, h: 0.2, d: 1.0, color: '#3A2416'});
  ctx.box({x: ex, y: 0.78, z: ez, w: 0.86, h: 0.14, d: 0.8, color: '#D9CBA8'});
  ctx.box({x: ex, y: 1.62, z: ez - 0.42, w: 1.0, h: 1.7, d: 0.18, color: '#3A2416'});
  ctx.box({x: ex - 0.48, y: 0.44, z: ez + 0.3, w: 0.14, h: 0.88, d: 0.14, color: '#2A1A10'});
  ctx.box({x: ex + 0.48, y: 0.44, z: ez + 0.3, w: 0.14, h: 0.88, d: 0.14, color: '#2A1A10'});
  ctx.box({x: ex - 0.48, y: 1.02, z: ez, w: 0.18, h: 0.7, d: 0.9, color: '#4A2E1A'});
  ctx.box({x: ex + 0.48, y: 1.02, z: ez, w: 0.18, h: 0.7, d: 0.9, color: '#4A2E1A'});
  ctx.glowAt([ex, 1.1, ez + 0.4], hum > 0.8 ? '#FFD23F' : '#8FA8C8', 1.5 + hum * 1.8 + burst * 1.4, 0.2 + hum * 0.3 + burst * 0.24);

  // chandelier over the table
  ctx.box({x: 0, y: 5.2, z: 0.2, w: 0.06, h: 1.8, d: 0.06, color: '#2A1A14', stroke: null});
  ctx.box({x: 0, y: 4.3, z: 0.2, w: 2.2, h: 0.14, d: 2.2, color: '#C99A3A'});
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const lx = Math.cos(a) * 1.0;
    const lz = 0.2 + Math.sin(a) * 1.0;
    const f3 = 0.78 + 0.22 * Math.abs(Math.sin(t * 7.0 + i));
    ctx.box({x: lx, y: 4.42, z: lz, w: 0.16, h: 0.22, d: 0.16, color: '#FFE08A', emissive: true});
    ctx.glowAt([lx, 4.46, lz + 0.1], '#FFE08A', 1.3 * f3, 0.32 * f3);
  }
  ctx.reflect(0, -4.0, 2.8, 3.4, pal.accent, 0.12 + burst * 0.1, t);
  ctx.glowAt([0, 1.4, 0.4], '#FFE3B0', 4.8 + hum * 2.0 + burst * 1.6, 0.12 + hum * 0.12 + burst * 0.12);
};

/* ------------------------------------------------------------------ */
/* Public entry                                                        */
/* ------------------------------------------------------------------ */


export const BG_STYLES: Record<string, {top: string; mid: string; bottom: string; tint?: string}> = {
  elevatorHall: {top: '#0B1226', mid: '#121B36', bottom: '#04060E', tint: '#FFC44D'},
  bedroom: {top: '#151430', mid: '#221E42', bottom: '#090814', tint: '#8FB0FF'},
  doorHall: {top: '#081420', mid: '#102438', bottom: '#040A12', tint: '#2EE6C8'},
  paintTown: {top: '#1E2740', mid: '#3A4258', bottom: '#141826', tint: '#FF3B4E'},
  shadowHall: {top: '#100D24', mid: '#1E1838', bottom: '#07060F', tint: '#9B7BFF'},
  attic: {top: '#14132C', mid: '#242047', bottom: '#090814', tint: '#8FB0FF'},
  bellTower: {top: '#0A1028', mid: '#16224A', bottom: '#070A16', tint: '#FFB347'},
  mirrorHall: {top: '#081A2A', mid: '#0F2A40', bottom: '#040A12', tint: '#4FE3FF'},
  trainPlatform: {top: '#0A1028', mid: '#18203C', bottom: '#070A14', tint: '#FFB347'},
  wellSquare: {top: '#0B1226', mid: '#1A2440', bottom: '#070A14', tint: '#4FD8FF'},
  photoStudio: {top: '#C96A4E', mid: '#E89A72', bottom: '#2A1018', tint: '#FF5A5F'},
  nightBus: {top: '#2A124E', mid: '#5B2A86', bottom: '#140A26', tint: '#B8F03A'},
  candleDiner: {top: '#3A1B52', mid: '#7A2E68', bottom: '#1A0E2A', tint: '#FF5FA2'},
  clockLibrary: {top: '#081A16', mid: '#143A2E', bottom: '#060E0C', tint: '#F4C95D'},
  postOffice: {top: '#4A1E14', mid: '#8A3A20', bottom: '#1E0A08', tint: '#FFD23F'},
  santaGrotto: {top: '#2A0E12', mid: '#5A1818', bottom: '#120508', tint: '#FFC44D'},
  giftRoom: {top: '#0E1C16', mid: '#1F3A2A', bottom: '#080E0C', tint: '#FFC44D'},
  snowStreet: {top: '#0A1230', mid: '#1A2C56', bottom: '#0A1226', tint: '#9FD4FF'},
  carolHall: {top: '#1A0F0C', mid: '#33201A', bottom: '#0E0806', tint: '#FFC44D'},
  feastHall: {top: '#1C0A12', mid: '#3A1420', bottom: '#10060A', tint: '#FFC44D'},
};

export const buildWorld = (ctx: SceneCtx, scene: Story3DScene, t: number, duration: number, pal: Palette) => {
  const props = scene.props ?? {};
  switch (scene.set) {
    case 'elevatorHall':
      buildElevatorHall(ctx, props, pal, t);
      break;
    case 'bedroom':
      buildBedroom(ctx, props, pal, t);
      break;
    case 'doorHall':
      buildDoorHall(ctx, props, pal, t);
      break;
    case 'paintTown':
      buildPaintTown(ctx, props, pal, t);
      break;
    case 'shadowHall':
      buildShadowHall(ctx, props, pal, t);
      break;
    case 'attic':
      buildAttic(ctx, props, pal, t);
      break;
    case 'bellTower':
      buildBellTower(ctx, props, pal, t);
      break;
    case 'mirrorHall':
      buildMirrorHall(ctx, props, pal, t);
      break;
    case 'trainPlatform':
      buildTrainPlatform(ctx, props, pal, t);
      break;
    case 'wellSquare':
      buildWellSquare(ctx, props, pal, t);
      break;
    case 'photoStudio':
      buildPhotoStudio(ctx, props, pal, t);
      break;
    case 'nightBus':
      buildNightBus(ctx, props, pal, t);
      break;
    case 'candleDiner':
      buildCandleDiner(ctx, props, pal, t);
      break;
    case 'clockLibrary':
      buildClockLibrary(ctx, props, pal, t);
      break;
    case 'postOffice':
      buildPostOffice(ctx, props, pal, t);
      break;
    case 'santaGrotto':
      buildSantaGrotto(ctx, props, pal, t);
      break;
    case 'giftRoom':
      buildGiftRoom(ctx, props, pal, t);
      break;
    case 'snowStreet':
      buildSnowStreet(ctx, props, pal, t);
      break;
    case 'carolHall':
      buildCarolHall(ctx, props, pal, t);
      break;
    case 'feastHall':
      buildFeastHall(ctx, props, pal, t);
      break;
    default:
      break;
  }
  for (const cast of scene.cast ?? []) {
    addCharacter(ctx, cast, t, duration, pal);
  }
};

