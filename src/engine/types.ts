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

/** (c) Code-drawn animated diagrams in the brand look. */
export type DiagramScene = SceneBase & {
  type: 'diagram';
  diagram: 'rgbMix' | 'colorCounter';
  config: RgbMixConfig | ColorCounterConfig;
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
  | EndCardScene;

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
