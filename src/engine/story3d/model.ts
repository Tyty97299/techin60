/**
 * Tiny code-drawn 3D engine for the "In this town..." story shorts.
 *
 * Everything is pure maths (no WebGL): boxes, discs and characters are built
 * in world space, lit by the scene lights, projected through a moving camera
 * and returned as SVG polygons / faces / text. That keeps renders fast,
 * deterministic and testable in the frame-by-frame sanity check.
 */
export const VIEW_W = 1080;
export const VIEW_H = 1920;

export type V3 = [number, number, number];
export type CamState = {pos: V3; look: V3; fov: number; roll?: number};
export type CamMove = 'push' | 'pull' | 'orbit' | 'snap' | 'whip';
export type CamSpec = {from: V3; to: V3; lookFrom: V3; lookTo: V3; fov?: number; move?: CamMove; fovFrom?: number; fovTo?: number};

export const vadd = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const vsub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const vmul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const vdot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const vcross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const vlen = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export const vnorm = (a: V3): V3 => {
  const l = vlen(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
export const vlerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const easeInOut = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
export const easeOut = (v: number) => 1 - Math.pow(1 - v, 3);

export const camAt = (cam: CamSpec, p: number, easing: (n: number) => number = easeInOut): CamState => {
  const q = clamp01(p);
  const baseFov = cam.fov ?? 52;
  const fovAt = (k: number) => (cam.fovFrom ?? cam.fovTo) === undefined ? baseFov : (cam.fovFrom ?? baseFov) + ((cam.fovTo ?? baseFov) - (cam.fovFrom ?? baseFov)) * k;
  switch (cam.move) {
    case 'orbit': {
      // True arc around the look point (left/right orbit), with radius / height / look lerp.
      const k = easing(q);
      const look = vlerp(cam.lookFrom, cam.lookTo, k);
      const a = vsub(cam.from, cam.lookFrom);
      const b = vsub(cam.to, cam.lookTo);
      const rA = Math.hypot(a[0], a[2]);
      const rB = Math.hypot(b[0], b[2]);
      const aA = Math.atan2(a[0], a[2]);
      let d = Math.atan2(b[0], b[2]) - aA;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      const ang = aA + d * k;
      const r = rA + (rB - rA) * k;
      return {
        pos: [look[0] + Math.sin(ang) * r, cam.from[1] + (cam.to[1] - cam.from[1]) * k, look[2] + Math.cos(ang) * r],
        look,
        fov: fovAt(k),
      };
    }
    case 'snap': {
      // Snap zoom: the move lands in the first ~38% of the shot, then holds.
      const k = easeOut(clamp01(q / 0.38));
      return {
        pos: vlerp(cam.from, cam.to, k),
        look: vlerp(cam.lookFrom, cam.lookTo, k),
        fov: fovAt(k),
      };
    }
    case 'whip': {
      // Whip cut: a fast eased swing that settles in the first ~28% of the shot.
      const k = easeOut(clamp01(q / 0.28));
      return {
        pos: vlerp(cam.from, cam.to, k),
        look: vlerp(cam.lookFrom, cam.lookTo, k),
        fov: fovAt(k),
      };
    }
    default: {
      const k = easing(q);
      return {
        pos: vlerp(cam.from, cam.to, k),
        look: vlerp(cam.lookFrom, cam.lookTo, k),
        fov: fovAt(k),
      };
    }
  }
};

export const hexRgb = (hex: string): [number, number, number] => {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
};
export const rgbHex = (c: [number, number, number]) =>
  `#${c
    .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
    .join('')}`;
export const mixRgb = (a: [number, number, number], b: [number, number, number], k: number): [number, number, number] => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
  a[2] + (b[2] - a[2]) * k,
];
export const lighten = (hex: string, amt: number) => rgbHex(mixRgb(hexRgb(hex), [255, 255, 255], amt));
export const darken = (hex: string, amt: number) => rgbHex(mixRgb(hexRgb(hex), [6, 9, 20], amt));

export type Light = {pos: V3; color: [number, number, number]; radius: number; intensity: number};
const LIGHT_DIR = vnorm([0.42, 0.82, 0.55]);

export type Projector = {
  project: (p: V3) => {x: number; y: number; z: number};
  camPos: V3;
  f: number;
  fwd: V3;
};

export const makeProjector = (cam: CamState): Projector => {
  const fwd = vnorm(vsub(cam.look, cam.pos));
  const right = vnorm(vcross(fwd, [0, 1, 0]));
  const up = vcross(right, fwd);
  const f = VIEW_H / 2 / Math.tan(((cam.fov ?? 52) * Math.PI) / 360);
  return {
    camPos: cam.pos,
    fwd,
    f,
    project: (p) => {
      const d = vsub(p, cam.pos);
      const cx = vdot(d, right);
      const cy = vdot(d, up);
      const cz = vdot(d, fwd);
      const z = Math.max(0.04, cz);
      return {x: VIEW_W / 2 + (cx / z) * f, y: VIEW_H / 2 - (cy / z) * f, z: cz};
    },
  };
};

export type PolyItem = {
  kind: 'poly';
  pts: string;
  depth: number;
  fill: string;
  stroke?: string;
  sw?: number;
  opacity?: number;
  layer: 'bg' | 'main';
};
export type FaceItem = {
  kind: 'face';
  depth: number;
  x: number;
  y: number;
  ppu: number; // pixels per world unit at the head
  fx: number; // horizontal squeeze for head yaw
  expr: string;
  look: string;
  /** Scene time (s) + stable seed: drives blinking, gaze and mouth talk. */
  t: number;
  seed: number;
  layer: 'main';
};
export type TextItem = {
  kind: 'text';
  depth: number;
  x: number;
  y: number;
  text: string;
  size: number;
  fill: string;
  weight: number;
  family: 'display' | 'body' | 'mono';
  opacity?: number;
  layer: 'bg' | 'main';
};
export type DrawItem = PolyItem | FaceItem | TextItem;
export type GlowItem = {x: number; y: number; r: number; color: string; opacity: number};
export type ShadowItem = {x: number; y: number; rx: number; ry: number; opacity: number; color?: string};

export type BoxSpec = {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  color: string;
  emissive?: boolean;
  alpha?: number;
  rotX?: number;
  rotY?: number;
  rotZ?: number;
  /** Rotate around this world pivot instead of the box centre (doors, bells, limbs). */
  pivot?: V3;
  /** Internal: keep the box's own height when a character is squashing (crouch). */
  level?: number;
  layer?: 'bg' | 'main';
  stroke?: string | null;
  sw?: number;
  double?: boolean;
};

type FaceDef = {n: V3; v: [number, number, number][]};
const BOX_FACES: FaceDef[] = [
  {n: [0, 0, 1], v: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]},
  {n: [0, 0, -1], v: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]]},
  {n: [1, 0, 0], v: [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]]},
  {n: [-1, 0, 0], v: [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]]},
  {n: [0, 1, 0], v: [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]]},
  {n: [0, -1, 0], v: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]]},
];

// Local rotation order: Z (side raise) -> X (forward/back swing) -> Y (character yaw).
// Limb boxes and their centres both use this, so arms and legs stay attached at any yaw.
const rotPoint = (p: V3, rx: number, ry: number, rz: number): V3 => {
  let [x, y, z] = p;
  if (rz) {
    const c = Math.cos(rz);
    const s = Math.sin(rz);
    [x, y] = [x * c - y * s, x * s + y * c];
  }
  if (rx) {
    const c = Math.cos(rx);
    const s = Math.sin(rx);
    [y, z] = [y * c - z * s, y * s + z * c];
  }
  if (ry) {
    const c = Math.cos(ry);
    const s = Math.sin(ry);
    [x, z] = [x * c + z * s, -x * s + z * c];
  }
  return [x, y, z];
};

export class SceneCtx {
  pr: Projector;
  lights: Light[] = [];
  items: DrawItem[] = [];
  glows: GlowItem[] = [];
  shadows: ShadowItem[] = [];
  camPos: V3;

  constructor(cam: CamState) {
    this.pr = makeProjector(cam);
    this.camPos = cam.pos;
  }

  light(pos: V3, color: string, radius: number, intensity = 1) {
    this.lights.push({pos, color: hexRgb(color), radius, intensity});
  }

  shade(baseHex: string, normal: V3, center: V3, emissive = false): string {
    const base = hexRgb(baseHex);
    if (emissive) {
      let c: [number, number, number] = [base[0] * 1.06, base[1] * 1.06, base[2] * 1.06];
      for (const l of this.lights) {
        const d = vlen(vsub(center, l.pos));
        const w = Math.pow(Math.max(0, 1 - d / l.radius), 1.4) * l.intensity * 0.5;
        c = mixRgb(c, l.color, Math.min(0.85, w));
      }
      return rgbHex(c);
    }
    const ndl = Math.max(0, vdot(normal, LIGHT_DIR));
    const bounce = Math.max(0, -normal[1]) * 0.1;
    const k = 0.64 + 0.44 * ndl + bounce;
    let c: [number, number, number] = [base[0] * k, base[1] * k, base[2] * k];
    for (const l of this.lights) {
      const d = vlen(vsub(center, l.pos));
      const w = Math.pow(Math.max(0, 1 - d / l.radius), 1.4) * l.intensity;
      c = mixRgb(c, l.color, Math.min(0.58, w * 0.46));
    }
    return rgbHex(c);
  }

  proj(p: V3) {
    return this.pr.project(p);
  }

  addPoly(pts3: V3[], fill: string, opts: {layer?: 'bg' | 'main'; depth?: number; stroke?: string; sw?: number; opacity?: number} = {}) {
    const proj = pts3.map((p) => this.pr.project(p));
    if (proj.some((p) => p.z <= 0.06)) return;
    const depth = opts.depth ?? proj.reduce((s, p) => s + p.z, 0) / proj.length;
    this.items.push({
      kind: 'poly',
      pts: proj.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),
      depth,
      fill,
      stroke: opts.stroke,
      sw: opts.sw,
      opacity: opts.opacity,
      layer: opts.layer ?? 'main',
    });
  }

  /** Flat quad on the floor / wall (double sided, no culling). */
  quad(a: V3, b: V3, c: V3, d: V3, fill: string, opts: {layer?: 'bg' | 'main'; stroke?: string; sw?: number; opacity?: number} = {}) {
    this.addPoly([a, b, c, d], fill, opts);
  }

  /** Vertical-ish disc facing +Z (or rotated by rotY) for moons, buttons, splashes, portals. */
  disc(center: V3, r: number, fill: string, opts: {layer?: 'bg' | 'main'; emissive?: boolean; opacity?: number; rotY?: number; segments?: number; stroke?: string; sw?: number} = {}) {
    const n = opts.segments ?? 24;
    const ry = opts.rotY ?? 0;
    const cos = Math.cos(ry);
    const sin = Math.sin(ry);
    const pts: V3[] = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const lx = Math.cos(a) * r;
      const ly = Math.sin(a) * r;
      pts.push([center[0] + lx * cos, center[1] + ly, center[2] - lx * sin]);
    }
    const fillC = opts.emissive ? this.shade(fill, [0, 0, 1], center, true) : this.shade(fill, vnorm([-sin, 0, cos]), center, false);
    this.addPoly(pts, fillC, {layer: opts.layer ?? 'main', opacity: opts.opacity, stroke: opts.stroke, sw: opts.sw});
  }

  box(b: BoxSpec) {
    const layer = b.layer ?? 'main';
    const pivot: V3 = b.pivot ?? [b.x, b.y, b.z];
    const rx = b.rotX ?? 0;
    const ry = b.rotY ?? 0;
    const rz = b.rotZ ?? 0;
    const stroke = b.stroke === undefined ? (layer === 'main' ? 'rgba(6,10,22,0.5)' : null) : b.stroke;
    const sw = b.sw ?? 2.4;
    for (const f of BOX_FACES) {
      const pts3: V3[] = f.v.map((c) => {
        const local: V3 = [c[0] * (b.w / 2), c[1] * (b.h / 2), c[2] * (b.d / 2)];
        const r = rotPoint(local, rx, ry, rz);
        return [pivot[0] + (b.x - pivot[0]) + r[0], pivot[1] + (b.y - pivot[1]) + r[1], pivot[2] + (b.z - pivot[2]) + r[2]];
      });
      // face centre & normal in world
      const fc: V3 = [
        (pts3[0][0] + pts3[1][0] + pts3[2][0] + pts3[3][0]) / 4,
        (pts3[0][1] + pts3[1][1] + pts3[2][1] + pts3[3][1]) / 4,
        (pts3[0][2] + pts3[1][2] + pts3[2][2] + pts3[3][2]) / 4,
      ];
      const rn = rotPoint(f.n, rx, ry, rz);
      if (!b.double && vdot(rn, vsub(this.camPos, fc)) <= 0) continue;
      const fill = this.shade(b.color, rn, fc, b.emissive);
      this.addPoly(pts3, fill, {layer, stroke: stroke ?? undefined, sw, opacity: b.alpha});
    }
  }

  /** Shiny floor reflection: soft colour pools on the floor in front of a light source. */
  reflect(x: number, zWall: number, w: number, len: number, color: string, opacity: number, t: number, toward = 1) {
    if (opacity <= 0.01) return;
    const shim = 0.82 + 0.18 * Math.sin(t * 2.6 + x * 1.3);
    for (let i = 0; i < 3; i++) {
      const k0 = i / 3;
      const k1 = (i + 1) / 3;
      const z0 = zWall + toward * len * k0;
      const z1 = zWall + toward * len * k1;
      const ww = w * (1 - k0 * 0.34);
      this.quad([x - ww / 2, 0.018 + i * 0.002, z0], [x + ww / 2, 0.018 + i * 0.002, z0], [x + ww * 0.42, 0.018 + i * 0.002, z1], [x - ww * 0.42, 0.018 + i * 0.002, z1], color, {
        layer: 'bg',
        opacity: opacity * shim * (1 - i * 0.28),
      });
    }
  }

  glowAt(pos: V3, color: string, rWorld: number, opacity = 0.6) {
    const p = this.pr.project(pos);
    if (p.z <= 0.2) return;
    this.glows.push({x: p.x, y: p.y, r: (rWorld * this.pr.f) / p.z, color, opacity});
  }

  screenGlow(x: number, y: number, r: number, color: string, opacity = 0.6) {
    this.glows.push({x, y, r, color, opacity});
  }

  shadow(x: number, z: number, rx = 0.7, rz = 0.26, opacity = 0.45) {
    const p = this.pr.project([x, 0.015, z]);
    if (p.z <= 0.2) return;
    const ppu = this.pr.f / p.z;
    this.shadows.push({x: p.x, y: p.y + ppu * 0.03, rx: rx * ppu, ry: rz * ppu * 1.15, opacity});
  }

  text(pos: V3, text: string, opts: {size?: number; fill?: string; weight?: number; family?: 'display' | 'body' | 'mono'; anchor?: 'start' | 'middle' | 'end'; opacity?: number; layer?: 'bg' | 'main'; depth?: number} = {}) {
    const p = this.pr.project(pos);
    if (p.z <= 0.1) return;
    const sizePx = ((opts.size ?? 0.4) * this.pr.f) / p.z;
    this.items.push({
      kind: 'text',
      depth: opts.depth ?? p.z - 0.02,
      x: p.x,
      y: p.y,
      text,
      size: sizePx,
      fill: opts.fill ?? '#FFFFFF',
      weight: opts.weight ?? 900,
      family: opts.family ?? 'body',
      opacity: opts.opacity,
      layer: opts.layer ?? 'main',
    });
  }

  face(item: Omit<FaceItem, 'kind' | 'layer'>) {
    this.items.push({...item, kind: 'face', layer: 'main'});
  }
}

export const drawSort = (items: DrawItem[]): DrawItem[] => {
  return [...items].sort((a, b) => b.depth - a.depth);
};
