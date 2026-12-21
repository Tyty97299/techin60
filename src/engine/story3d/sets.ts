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
  glasses?: boolean;
};

export const LOOKS: Record<string, LookDef> = {
  hero: {skin: '#F0BE94', hair: '#2A2030', top: '#E33A3F', trim: '#F26A6A', pants: '#2C57A6', shoe: '#151A2A', hood: true},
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
};

const defaultFace = (pose: StoryPose): StoryFace => {
  switch (pose) {
    case 'shock':
      return 'shock';
    case 'scared':
    case 'crouch':
      return 'scared';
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

type ArmAngles = {rx: number; rz: number};

export const addCharacter = (ctx: SceneCtx, def: StoryCastDef, t: number, dur: number, palette: Palette) => {
  const look = LOOKS[def.look] ?? LOOKS.hero;
  const from = def.from;
  const hasFrom = !!from && Math.hypot(def.x - from[0], def.z - from[1]) > 0.05;
  const pose: StoryPose = def.pose ?? (hasFrom ? 'walk' : 'stand');
  const prog = clamp01(t / Math.max(0.1, dur));
  const moveK = pose === 'run' ? easeOut(prog) : prog;
  let x = hasFrom ? mixN(from![0], def.x, moveK) : def.x;
  const z = hasFrom ? mixN(from![1], def.z, moveK) : def.z;
  const yaw = ((def.rot ?? 0) * Math.PI) / 180;
  const s = def.scale ?? 1;
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const ph = t * (pose === 'run' ? 12.5 : 8.5) + def.x * 1.7 + def.z;

  let armL: ArmAngles = {rx: 0.06, rz: -0.15};
  let armR: ArmAngles = {rx: 0.06, rz: 0.15};
  let legL = 0;
  let legR = 0;
  let lift = 0;
  let bob = Math.sin(t * 2.1 + def.x * 2.3) * 0.012;
  let squash = 1;

  switch (pose) {
    case 'walk':
      legL = Math.sin(ph) * 0.5;
      legR = -legL;
      armL = {rx: Math.sin(ph) * 0.42 + 0.05, rz: -0.14};
      armR = {rx: -Math.sin(ph) * 0.42 + 0.05, rz: 0.14};
      bob = Math.abs(Math.sin(ph)) * 0.045;
      break;
    case 'run':
      legL = Math.sin(ph) * 0.85;
      legR = -legL;
      armL = {rx: -0.55 + Math.sin(ph) * 0.5, rz: -0.2};
      armR = {rx: -0.55 - Math.sin(ph) * 0.5, rz: 0.2};
      bob = Math.abs(Math.sin(ph)) * 0.085;
      break;
    case 'point':
      armR = {rx: -1.38, rz: 0.2};
      armL = {rx: 0.08, rz: -0.18};
      break;
    case 'shock':
      armL = {rx: -0.25, rz: -2.32 - Math.sin(t * 10) * 0.08};
      armR = {rx: -0.25, rz: 2.32 + Math.sin(t * 10) * 0.08};
      lift = Math.abs(Math.sin(t * 9)) * 0.1;
      break;
    case 'cheer':
      armL = {rx: -0.2, rz: -2.5};
      armR = {rx: -0.2, rz: 2.5};
      lift = Math.abs(Math.sin(t * 7)) * 0.12;
      break;
    case 'scared':
      armL = {rx: -0.95, rz: -0.36};
      armR = {rx: -0.95, rz: 0.36};
      bob += Math.sin(t * 38) * 0.007;
      x += Math.sin(t * 43) * 0.014;
      squash = 0.95;
      break;
    case 'press':
      armR = {rx: -1.46, rz: 0.04 + Math.max(0, Math.sin(t * 11)) * 0.06};
      armL = {rx: 0.08, rz: -0.16};
      break;
    case 'wave':
      armR = {rx: -0.12, rz: 2.42 + Math.sin(t * 8.5) * 0.3};
      armL = {rx: 0.08, rz: -0.16};
      break;
    case 'shrug':
      armL = {rx: -0.3, rz: -1.18};
      armR = {rx: -0.3, rz: 1.18};
      break;
    case 'crouch':
      squash = 0.7;
      armL = {rx: -0.55, rz: -0.3};
      armR = {rx: -0.55, rz: 0.3};
      break;
    default:
      break;
  }

  // Floor shadow blob (soft radial gradient). The shadowless girl gets none.
  if (def.look !== 'pale') ctx.shadow(x, z, 0.86 * s, 0.3 * s, 0.5);

  const L2W = (lx: number, ly: number, lz: number): V3 => {
    const yy = (ly * squash + bob + lift) * s;
    return [x + (lx * cy + lz * sy) * s, yy, z + (-lx * sy + lz * cy) * s];
  };
  const cbox = (
    lx: number,
    ly: number,
    lz: number,
    w: number,
    h: number,
    d: number,
    color: string,
    opts: {rotX?: number; rotZ?: number; emissive?: boolean; pivot?: V3; stroke?: string | null; sw?: number} = {},
  ) => {
    const c = L2W(lx, ly, lz);
    ctx.box({
      x: c[0],
      y: c[1],
      z: c[2],
      w: w * s,
      h: h * s * (opts.pivot ? 1 : squash),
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
  cbox(0, 1.31, 0, 0.84, 0.9, 0.46, look.top);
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

  // ---- neck + bobble head ----
  cbox(0, 1.8, 0, 0.26, 0.12, 0.26, look.skin);
  cbox(0, 2.12, 0, 0.66, 0.62, 0.62, look.skin);
  // hair cap + fringe + sideburns + back of the head (so back views read as hair)
  cbox(0, 2.42, -0.02, 0.71, 0.2, 0.69, look.hair);
  cbox(0, 2.35, 0.28, 0.71, 0.15, 0.13, look.hair);
  cbox(-0.34, 2.2, -0.04, 0.07, 0.3, 0.52, look.hair);
  cbox(0.34, 2.2, -0.04, 0.07, 0.3, 0.52, look.hair);
  cbox(0, 2.18, -0.3, 0.68, 0.46, 0.1, look.hair);
  if (look.longHair) {
    cbox(0, 1.92, -0.37, 0.72, 0.92, 0.18, look.hair);
    cbox(-0.37, 1.95, 0.0, 0.1, 0.64, 0.36, look.hair);
    cbox(0.37, 1.95, 0.0, 0.1, 0.64, 0.36, look.hair);
  }
  if (look.bun) {
    cbox(0, 2.6, -0.14, 0.3, 0.25, 0.3, look.hair);
  }
  if (look.cap) {
    cbox(0, 2.5, -0.01, 0.73, 0.17, 0.71, look.trim ?? look.top);
    cbox(0, 2.4, 0.4, 0.62, 0.07, 0.28, look.trim ?? look.top);
  }

  // ---- arms ----
  const armDir = (a: ArmAngles): V3 => [Math.sin(a.rz), -Math.cos(a.rz) * Math.cos(a.rx), -Math.cos(a.rz) * Math.sin(a.rx)];
  const shoulderY = 1.66;
  const arm = (side: -1 | 1, a: ArmAngles): V3 => {
    const sh: V3 = [side * 0.55, shoulderY, 0];
    const dir = armDir(a);
    cbox(sh[0] + dir[0] * 0.42, sh[1] + dir[1] * 0.42, sh[2] + dir[2] * 0.42, 0.27, 0.84, 0.29, look.top, {rotX: a.rx, rotZ: a.rz});
    const hx = sh[0] + dir[0] * 0.9;
    const hy = sh[1] + dir[1] * 0.9;
    const hz = sh[2] + dir[2] * 0.9;
    cbox(hx, hy, hz, 0.25, 0.25, 0.25, look.skin, {rotX: a.rx, rotZ: a.rz});
    return L2W(hx, hy + 0.02, hz);
  };
  const handL = arm(-1, armL);
  const handR = arm(1, armR);

  // ---- held prop in the right hand ----
  const hold = def.hold ?? 'none';
  if (hold === 'key') {
    ctx.box({x: handR[0], y: handR[1] - 0.16, z: handR[2] + 0.1, w: 0.1, h: 0.38, d: 0.1, color: palette.accent, emissive: true});
    ctx.box({x: handR[0] - 0.08, y: handR[1] - 0.34, z: handR[2] + 0.1, w: 0.2, h: 0.08, d: 0.1, color: palette.accent, emissive: true});
    ctx.glowAt([handR[0], handR[1] - 0.2, handR[2] + 0.15], palette.accent, 0.75, 0.55);
  } else if (hold === 'suitcase') {
    ctx.box({x: x + 0.82 * s, y: 0.34 * s, z: z + 0.08, w: 0.68 * s, h: 0.5 * s, d: 0.32 * s, color: '#7A4E2E'});
    ctx.box({x: x + 0.82 * s, y: 0.62 * s, z: z + 0.08, w: 0.26 * s, h: 0.1 * s, d: 0.1 * s, color: '#C7A46A'});
    ctx.box({x: x + 0.82 * s, y: 0.34 * s, z: z + 0.25, w: 0.72 * s, h: 0.08 * s, d: 0.04, color: '#C7A46A'});
  } else if (hold === 'brush') {
    ctx.box({x: handR[0], y: handR[1] + 0.1, z: handR[2] + 0.06, w: 0.08, h: 0.62, d: 0.08, color: '#E8E2D4', rotZ: 0.4});
    ctx.box({x: handR[0] - 0.2, y: handR[1] + 0.4, z: handR[2] + 0.06, w: 0.24, h: 0.24, d: 0.12, color: palette.accent, emissive: true});
    ctx.glowAt([handR[0] - 0.2, handR[1] + 0.4, handR[2] + 0.1], palette.accent, 0.5, 0.5);
  } else if (hold === 'candle') {
    ctx.box({x: handR[0], y: handR[1] + 0.16, z: handR[2] + 0.05, w: 0.14, h: 0.34, d: 0.14, color: '#F2ECDD'});
    ctx.box({x: handR[0], y: handR[1] + 0.42, z: handR[2] + 0.05, w: 0.1, h: 0.2, d: 0.1, color: '#FFD37A', emissive: true});
    ctx.glowAt([handR[0], handR[1] + 0.44, handR[2] + 0.1], '#FFC65C', 0.9, 0.75);
  } else if (hold === 'photo') {
    ctx.box({x: handR[0], y: handR[1] + 0.14, z: handR[2] + 0.06, w: 0.42, h: 0.52, d: 0.05, color: '#F4F1E8', emissive: true});
  } else if (hold === 'phone') {
    ctx.box({x: handR[0], y: handR[1] + 0.1, z: handR[2] + 0.08, w: 0.22, h: 0.42, d: 0.07, color: '#0E1424', emissive: false});
    ctx.box({x: handR[0], y: handR[1] + 0.1, z: handR[2] + 0.12, w: 0.17, h: 0.35, d: 0.03, color: palette.accent2, emissive: true});
    ctx.glowAt([handR[0], handR[1] + 0.1, handR[2] + 0.16], palette.accent2, 0.6, 0.55);
  } else if (hold === 'scarf') {
    ctx.box({x: handR[0], y: handR[1] - 0.1, z: handR[2] + 0.05, w: 0.16, h: 0.62, d: 0.12, color: palette.accent, emissive: true});
    ctx.glowAt([handR[0], handR[1] - 0.1, handR[2] + 0.1], palette.accent, 0.6, 0.5);
  } else if (hold === 'lamp') {
    ctx.box({x: handR[0], y: handR[1] + 0.24, z: handR[2] + 0.05, w: 0.24, h: 0.3, d: 0.24, color: '#FFE7A8', emissive: true});
    ctx.glowAt([handR[0], handR[1] + 0.26, handR[2] + 0.1], '#FFD37A', 1.1, 0.7);
  }
  void handL;

  // ---- face (2D decals on the front of the head) ----
  const headWorld = L2W(0, 2.1, 0.32);
  const hp = ctx.proj(headWorld);
  const fx = cy;
  if (hp.z > 0.15 && fx > 0.2) {
    const ppu = (ctx.pr.f / hp.z) * s;
    ctx.face({
      depth: hp.z - 0.45,
      x: hp.x,
      y: hp.y,
      ppu,
      fx,
      expr: def.face ?? defaultFace(pose),
      look: def.look,
    });
  }
};

/* ------------------------------------------------------------------ */
/* Set 1: elevator hall                                                */
/* ------------------------------------------------------------------ */

const buildElevatorHall = (ctx: SceneCtx, props: Props, pal: Palette) => {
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

  // lights
  ctx.light([0, 6.2, 3.5], '#9FB6E8', 15, 0.34);
  ctx.light([-2.05, 2.6, -2.6], redAlert ? '#FF3348' : gold, 7.8, redAlert ? 1.0 : 0.85);
  ctx.light([2.05, 2.6, -2.6], cold, 7.8, 0.85);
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
};

/* ------------------------------------------------------------------ */
/* Set 2: bedroom                                                      */
/* ------------------------------------------------------------------ */

const buildBedroom = (ctx: SceneCtx, props: Props, pal: Palette) => {
  const doorOpen = clamp01(num(props, 'doorOpen', 0));
  const knock = clamp01(num(props, 'knock', 0));
  const phone = bool(props, 'phone', false);
  const card = bool(props, 'card', false);
  const ZW = -4.0;

  ctx.light([-1.2, 3.0, -2.6], '#7FA8FF', 7, 0.62);
  ctx.light([0.4, 1.4, -1.8], '#FFC77A', 5, 0.6);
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
  ctx.glowAt([wx + 0.3, 3.0, ZW + 0.3], '#BFD4FF', 1.3, 0.42);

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
  ctx.glowAt([0.32, 1.14, -2.2], '#FFC77A', 1.4, 0.55);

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

const buildDoorHall = (ctx: SceneCtx, props: Props, pal: Palette) => {
  const bigOpen = clamp01(num(props, 'bigOpen', 0));
  const blackDoor = bool(props, 'blackDoor', false);
  const blackOpen = clamp01(num(props, 'blackOpen', 0));
  const ceilingDoor = bool(props, 'ceilingDoor', false);
  const names = bool(props, 'names', false);
  const smooth = bool(props, 'smooth', false);
  const teeth = bool(props, 'teeth', false);
  const sea = bool(props, 'sea', false);
  const ZW = -5.2;

  ctx.light([0, 3.2, -3.0], pal.accent, 9, 0.85);
  ctx.light([-3.4, 2.4, -3.0], pal.accent2, 6, 0.5);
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

  if (blackDoor) {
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
  const ZW = -4.8;

  ctx.light([-3.2, 5.5, -2], '#9FB4E4', 14, 0.4);
  ctx.light([4.4, 3.6, -1.4], '#FFD28A', 6, 0.6);
  ctx.light([-2.7, 1.8, -1.9], '#FF2E45', 3.4 * (0.5 + splash + circle), 0.55);
  ctx.light([0, 7, 3.5], '#9AA6C8', 14, 0.32);

  // sky + moon (bg)
  ctx.disc([-3.4, 6.0, -9.5], 0.72, '#E4EAF8', {emissive: true, layer: 'bg'});
  ctx.disc([-3.1, 6.16, -9.45], 0.6, '#1B2439', {emissive: true, layer: 'bg'});
  ctx.glowAt([-3.4, 6.0, -9], '#C7D6FF', 2.2, 0.35);

  // ground
  ctx.quad([-10, 0, 5], [10, 0, 5], [10, 0, -5.2], [-10, 0, -5.2], '#4A5064', {layer: 'bg'});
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
  const house = (cx: number, w: number, h: number, body: string, doorOpen = 0) => {
    const z = ZW;
    ctx.box({x: cx, y: h / 2, z, w, h, d: 1.2, color: body});
    ctx.box({x: cx, y: h + 0.16, z, w: w + 0.3, h: 0.32, d: 1.5, color: '#343B52'});
    ctx.box({x: cx + w * 0.28, y: h + 0.62, z: z - 0.1, w: 0.34, h: 0.9, d: 0.34, color: '#3F4457'});
    // windows
    for (const wx of [-0.62, 0.62]) {
      ctx.box({x: cx + wx, y: h * 0.7, z: z + 0.62, w: 0.6, h: 0.72, d: 0.08, color: '#8C97B4'});
      ctx.box({x: cx + wx, y: h * 0.7, z: z + 0.67, w: 0.46, h: 0.58, d: 0.04, color: '#263044'});
    }
    // door
    ctx.box({x: cx, y: 0.95, z: z + 0.63, w: 0.92, h: 1.86, d: 0.1, color: '#6C768C'});
    if (doorOpen > 0.01) {
      ctx.box({x: cx, y: 0.95, z: z + 0.66, w: 0.8, h: 1.72, d: 0.05, color: '#E8F0FF', emissive: true, alpha: doorOpen});
      ctx.glowAt([cx, 1.0, z + 0.9], '#DCE8FF', 1.8, 0.55 * doorOpen);
    }
    ctx.box({x: cx + 0.3, y: 0.96, z: z + 0.7, w: 0.07, h: 0.07, d: 0.05, color: '#C9CFDD'});
  };
  house(-3.5, 2.7, 3.0, '#8E99B4');
  house(0, 3.0, 3.4, '#A7B1C8', houseDoor);
  house(3.5, 2.7, 2.8, '#7F8AA6');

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
  ctx.glowAt([lx, 3.86, lz + 0.2], '#FFD28A', 1.7, 0.55);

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
  const amber = pal.accent;

  ctx.light([0, 4.2, -0.4], amber, 9, 0.8 * (1 - 0.55 * (dark ? 1 : 0)));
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

  // tower floor
  ctx.quad([-6, 0, 4.5], [6, 0, 4.5], [6, 0, -4.4], [-6, 0, -4.4], '#222A42', {layer: 'bg'});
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
};

export const buildWorld = (ctx: SceneCtx, scene: Story3DScene, t: number, duration: number, pal: Palette) => {
  const props = scene.props ?? {};
  switch (scene.set) {
    case 'elevatorHall':
      buildElevatorHall(ctx, props, pal);
      break;
    case 'bedroom':
      buildBedroom(ctx, props, pal);
      break;
    case 'doorHall':
      buildDoorHall(ctx, props, pal);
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
    default:
      break;
  }
  for (const cast of scene.cast ?? []) {
    addCharacter(ctx, cast, t, duration, pal);
  }
};

