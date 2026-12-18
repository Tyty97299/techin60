/**
 * Tech in 60 - episode script format.
 *
 * An episode is a JSON file in src/episodes/<slug>.json.
 * Every scene has: id, type, seconds, voice (the narration line) plus the
 * fields for its visual type. See README.md for the full reference.
 */

export type Focus = {x: number; y: number};

export type SfxName = 'whoosh' | 'click' | 'pop' | 'ding';

export type SfxCue = {
  /** Seconds after the scene starts. */
  at: number;
  name: SfxName;
  /** 0..1, default depends on the sound. */
  volume?: number;
};

export type HeadlineConfig = {
  text: string;
  /** Word (or words) in the text that gets the accent colour. */
  highlight?: string;
  position?: 'top' | 'center';
  /** Seconds after the scene starts. */
  startAt?: number;
  /** Font size in px (Anton). Default 132. */
  size?: number;
};

export type CalloutConfig = {
  label: string;
  sub?: string;
  /** Label centre, in frame coordinates (0..1). */
  x: number;
  y: number;
  position?: 'above' | 'below';
  /** Draw a ring of this radius (px) at x/y. 0 = no ring. */
  radius?: number;
  /** Draw a pointer line from the label to this frame point (0..1). */
  pointerTo?: Focus;
  startAt?: number;
  color?: string;
};

export type StatConfig = {
  kicker: string;
  value: number;
  label: string;
  note?: string;
  startAt?: number;
  countSeconds?: number;
};

type SceneBase = {
  id: string;
  /** Scene length in seconds. The voice line must fit inside it (see scripts/tts.py). */
  seconds: number;
  /** The voice-over line for this scene. */
  voice: string;
  /** Seconds after the scene starts when the voice begins. Default 0.25. */
  voiceStart?: number;
  /** Seconds kept free after the voice ends. Default 0.30. */
  voiceTail?: number;
  /** One-shot sound effects, timed in seconds after the scene starts. */
  sfx?: SfxCue[];
};

/** (a) Full-screen image with a slow Ken Burns zoom / pan. */
export type KenBurnsImageScene = SceneBase & {
  type: 'kenBurnsImage';
  /** Path under public/, e.g. "assets/01_living_room.jpg". */
  asset: string;
  /** Optional natural size of the image, default 752x1392 (the 9:16 generator size). */
  assetSize?: [number, number];
  fromZoom?: number;
  toZoom?: number;
  fromFocus?: Focus;
  toFocus?: Focus;
  headline?: HeadlineConfig;
  callouts?: CalloutConfig[];
  stat?: StatConfig;
  /** Dark gradient at the top so headlines stay readable. Default true. */
  topShade?: boolean;
  /** Optional 3D camera move: the image sits on a plane in 3D space. */
  tilt3d?: {fromRotateY: number; toRotateY: number; fromRotateX?: number; toRotateX?: number; fromZ?: number; toZ?: number};
};

/** (b) Push-in zoom toward a focus point, with an optional cross-fade + zoom-out into the next image. */
export type PushInScene = SceneBase & {
  type: 'pushIn';
  asset: string;
  assetSize?: [number, number];
  /** Image point to dive into (0..1). */
  focus: Focus;
  fromZoom?: number;
  toZoom?: number;
  /** Fraction of the scene where the zoom ends (rest holds). Default 0.72. */
  zoomEndsAt?: number;
  /** Image to reveal at the end (for an "infinite zoom" into the next shot). */
  exitTo?: string;
  /** Last fraction of the scene used for the cross-fade into exitTo. Default 0.3. */
  exitBlend?: number;
  /** Small label shown in the target reticle before the zoom starts. */
  reticleLabel?: string;
  headline?: HeadlineConfig;
};

export type RgbMixConfig = {
  kicker: string;
  title: string;
  /** Beats in seconds after the scene starts. */
  redOn: number;
  greenOn: number;
  blueOn: number;
  yellow: number;
  cyan: number;
  magenta: number;
  white: number;
  /** Live "mix different strengths" colour swatch. */
  strengthDemo: number;
};

export type ColorCounterConfig = {
  kicker: string;
  title?: string;
  level: number;
  total: number;
  totalLabel: string;
  totalShort: string;
  note: string;
  /** Beats in seconds after the scene starts (optional, sensible defaults exist). */
  barsStart?: number;
  multiplyAt?: number;
  totalStart?: number;
  totalEnd?: number;
  labelAt?: number;
};

export type WaveBitsConfig = {
  kicker: string;
  title: string;
  /** Bit string that rides the wave, e.g. "101100101". */
  bits: string;
  /** Carrier cycles across the screen. Default 7. */
  cycles?: number;
  /** Seconds per bit. Default 0.55. */
  bitSeconds?: number;
};

/** (c) Code-drawn animated diagrams in the brand look. */
export type DiagramScene = SceneBase & {
  type: 'diagram';
  diagram: 'rgbMix' | 'colorCounter' | 'waveBits';
  config: RgbMixConfig | ColorCounterConfig | WaveBitsConfig;
};

/** (f) 8-bit pixel-art animation drawn entirely in code on a canvas. */
export type PixelArtScene = SceneBase & {
  type: 'pixelArt';
  variant: 'reactor' | 'earbuds' | 'explosion' | 'touchGrid' | 'wifi' | 'phoneBattery' | 'typewriter';
  headline?: HeadlineConfig;
  /** Accent colour for the pixel scene. */
  color?: string;
};

/** (g) 2D cartoon character living in a 3D room, with a moving 3D camera. */
export type Cartoon3DScene = SceneBase & {
  type: 'cartoon3d';
  variant?: 'livingRoom';
  headline?: HeadlineConfig;
  /** What the character holds: a glowing phone or a charger. */
  prop?: 'phone' | 'charger';
  /** Camera move: start and end yaw (deg), pitch (deg) and dolly (px). */
  fromYaw?: number;
  toYaw?: number;
  fromPitch?: number;
  toPitch?: number;
  fromDolly?: number;
  toDolly?: number;
};

/** (d) Bold kinetic text over an optional image (or a dark brand backdrop). */
export type KineticTextScene = SceneBase & {
  type: 'kineticText';
  asset?: string;
  assetSize?: [number, number];
  lines: {text: string; highlight?: string}[];
  footer?: string;
};

/** (e) End card with "TECH IN 60" and @tylian.dev. */
export type EndCardScene = SceneBase & {
  type: 'endCard';
  headline?: string;
  cta?: string;
  handle?: string;
  /** Small preview cards across the top; default: the episode's first four assets. */
  strip?: string[];
};

export type Scene =
  | KenBurnsImageScene
  | PushInScene
  | DiagramScene
  | KineticTextScene
  | EndCardScene
  | PixelArtScene
  | Cartoon3DScene;

export type EpisodeScript = {
  slug: string;
  title: string;
  topic: string;
  episodeNumber?: number;
  /** Accent colours for the topic (hex). */
  accent?: string;
  accent2?: string;
  /** edge-tts narrator. Keep one voice for the whole account. */
  voice?: string;
  /** edge-tts speaking rate, e.g. "+8%". */
  rate?: string;
  /** Default voice start delay for every scene (seconds). */
  voiceStart?: number;
  /** Content lane: exaggerated myth-busting, tech what-if, or explainer. */
  category?: 'exaggerated' | 'whatIf' | 'explainer';
  /** Caption style: clean lower-third (default), big word-by-word pop captions, or none. */
  captionStyle?: 'lowerThird' | 'pop' | 'none';
  /** Hook style label for the batch list (e.g. "shock claim", "question", "POV"). */
  hookStyle?: string;
  /** What this episode tests, if it is an experiment. */
  experiment?: string;
  /** Planned publish slot (e.g. "08:00"). */
  publishAt?: string;
  scenes: Scene[];
};

export type WordTiming = {text: string; start: number; end: number};

export type SceneAudio = {
  audio: string;
  voice: string;
  duration: number;
  voiceStart: number;
  words: WordTiming[];
};

export type AudioManifest = {
  slug: string;
  voice: string;
  rate: string;
  scenes: Record<string, SceneAudio>;
};
