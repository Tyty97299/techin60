/**
 * Tech in 60 - episode script format.
 *
 * An episode is a JSON file in src/episodes/<slug>.json.
 * Every scene has: id, type, seconds, voice (the narration line) plus the
 * fields for its visual type. See README.md for the full reference.
 */

export type Focus = {x: number; y: number};

export type SfxName = 'whoosh' | 'click' | 'pop' | 'ding' | 'boing' | 'boom' | 'knock' | 'bell';

export type SfxCue = {
  /** Seconds after the scene starts. */
  at: number;
  name: SfxName;
  /** 0..1, default depends on the sound. */
  volume?: number;
};

/** Full-scene colour treatment: black-and-white newsreel film, or green CRT monitor. */
export type LookType = 'newsreel' | 'crt';

/** A big on-screen punch word (used when captions are off). */
export type PunchWordConfig = {
  text: string;
  /** Seconds after the scene starts. */
  at: number;
  /** How long the word stays on screen. Default 1.9. */
  seconds?: number;
  /** 'accent' (default) or 'white'. */
  color?: 'accent' | 'white';
  /** Font size in px. Default 210 (auto-shrinks for long words). */
  size?: number;
  /** Degrees of tilt. Default -4 or 4. */
  rotate?: number;
  /** Absolute top in px. Default 950. */
  top?: number;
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
  /** Human-friendly display override, e.g. "5.5B" instead of 5,500 million. */
  display?: string;
};

type SceneBase = {
  id: string;
  /** Scene length in seconds. The voice line must fit inside it (see scripts/tts.py). */
  seconds: number;
  /** The voice-over line for this scene. */
  voice: string;
  /** One-line shot description for the story shot list / release notes. */
  shot?: string;
  /** Seconds after the scene starts when the voice begins. Default 0.25. */
  voiceStart?: number;
  /** Seconds kept free after the voice ends. Default 0.30. */
  voiceTail?: number;
  /** One-shot sound effects, timed in seconds after the scene starts. */
  sfx?: SfxCue[];
  /** Key word highlighted in the accent colour in the captions (never cut from its clause). */
  keyWord?: string;
  /** Full-scene colour look (newsreel black-and-white, green CRT). No look = full colour. */
  look?: LookType;
  /** Big punch words shown over the scene (works with captionStyle "none"). */
  punchWords?: PunchWordConfig[];
  /** Words (names) coloured in the word-timed captions (batch 2026-12-30+). */
  captionNames?: string[];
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
  /** Bottom labels and right-hand status pill (optional). */
  zeroLabel?: string;
  oneLabel?: string;
  pill?: string;
};

/** Code-drawn CRT terminal scene: typed lines, optional Morse symbol strip. */
export type TerminalConfig = {
  /** Small header line inside the terminal, e.g. "MORSE-NET // TTY-01". */
  kicker?: string;
  /** Big title typed at the top of the screen. */
  title?: string;
  /** Lines typed one after another, with a blinking cursor. */
  lines: string[];
  prompt?: string;
  /** Seconds per typed character. Default 0.045. */
  charSeconds?: number;
  /** Pause between lines in seconds. Default 0.4. */
  lineGap?: number;
  /** Optional Morse string of dots, dashes and spaces, e.g. "... --- ...". */
  morse?: string;
  /** Caption under the Morse symbols. */
  morseLabel?: string;
  /** Bottom status text when there is no Morse strip. */
  footer?: string;
};

export type TerminalScene = SceneBase & {
  type: 'terminal';
  config: TerminalConfig;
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
  variant:
    | 'reactor'
    | 'earbuds'
    | 'explosion'
    | 'touchGrid'
    | 'wifi'
    | 'phoneBattery'
    | 'typewriter'
    | 'printingPress'
    | 'satellite'
    | 'windFarm'
    | 'iceShelf'
    | 'carWash'
    | 'supercomputer'
    | 'morse'
    | 'fingerprint'
    | 'chip';
  headline?: HeadlineConfig;
  /** Accent colour for the pixel scene. */
  color?: string;
};

/** (g) 2D cartoon character living in a 3D room, with a moving 3D camera. */
export type Cartoon3DScene = SceneBase & {
  type: 'cartoon3d';
  variant?: 'livingRoom' | 'dataCenter';
  headline?: HeadlineConfig;
  /** What the character holds: a glowing phone, a charger, or nothing. */
  prop?: 'phone' | 'charger' | 'none';
  /** Walk in place (legs and arms swing). */
  walk?: boolean;
  /** Camera move: start and end yaw (deg), pitch (deg) and dolly (px). */
  fromYaw?: number;
  toYaw?: number;
  fromPitch?: number;
  toPitch?: number;
  fromDolly?: number;
  toDolly?: number;
};

/** (h) Flat-vector cartoon scene: custom SVG art, a recurring mascot and beat-based layout changes. */
export type CartoonLayout = 'hero' | 'focus' | 'wide';
export type CartoonMascotPose = 'shocked' | 'point' | 'shrug' | 'hold' | 'think' | 'cheer' | 'wave' | 'cool';
export type CartoonBeat = {
  /** Seconds after the scene starts. */
  at: number;
  layout?: CartoonLayout;
  pose?: CartoonMascotPose;
  /** Optional headline override for this beat. */
  headline?: string;
  kicker?: string;
};

export type CartoonScene = SceneBase & {
  type: 'cartoon';
  /** Illustration family, e.g. "nuclear", "lightning", "wifi". */
  art: string;
  /** Variant inside the family, e.g. "reactor", "earbuds". */
  variant: string;
  headline?: HeadlineConfig;
  kicker?: string;
  stat?: StatConfig;
  badges?: string[];
  beats?: CartoonBeat[];
  /** Background tone: warm cream paper (default) or deep night blue. */
  bg?: 'cream' | 'night';
};

/** (d) Bold kinetic text over an optional image (or a dark brand backdrop). */
export type KineticTextScene = SceneBase & {
  type: 'kineticText';
  asset?: string;
  assetSize?: [number, number];
  lines: {text: string; highlight?: string}[];
  footer?: string;
};

/** Optional comment prompt shown inside the outro (experiment flag). */
export type CommentPromptConfig = {
  /** Text shown on the end card, e.g. "Comment AGENT if you want part 2". */
  text: string;
  /** Word highlighted in the accent colour, e.g. "AGENT". */
  keyword?: string;
};

/** (e) End card with "TECH IN 60" and @tylian.dev. */
export type EndCardScene = SceneBase & {
  type: 'endCard';
  /** "cartoon" uses the flat-vector mascot end card. */
  variant?: 'cartoon';
  headline?: string;
  cta?: string;
  handle?: string;
  /** Small preview cards across the top; default: the episode's first four assets. */
  strip?: string[];
  /** Experiment flag: one comment prompt shown inside the outro. */
  commentPrompt?: CommentPromptConfig;
};

/** (i) "In this town..." 3D story scene: blocky 3D characters in a lit set, moving 3D camera. */
export type StoryVec3 = [number, number, number];
export type StoryCamMove = 'push' | 'pull' | 'orbit' | 'snap' | 'whip' | 'still';
export type StoryCamSpec = {from: StoryVec3; to: StoryVec3; lookFrom: StoryVec3; lookTo: StoryVec3; fov?: number; move?: StoryCamMove; fovFrom?: number; fovTo?: number};
export type StoryLook =
  | 'hero'
  | 'leo'
  | 'mia'
  | 'conductor'
  | 'friend'
  | 'girl'
  | 'mum'
  | 'elder'
  | 'kid'
  | 'guard'
  | 'clerk'
  | 'mover'
  | 'redcoat'
  | 'pale'
  | 'june'
  | 'photographer'
  | 'driver'
  | 'waitress'
  | 'librarian'
  | 'baker'
  | 'mailman'
  | 'grandma'
  | 'mayor'
  | 'teacher'
  | 'teddy'
  | 'dad'
  | 'mumYellow'
  | 'lily'
  | 'rose';
export type StoryPose = 'stand' | 'walk' | 'run' | 'point' | 'shock' | 'scared' | 'press' | 'wave' | 'shrug' | 'crouch' | 'cheer' | 'sit' | 'touch' | 'write';
export type StoryFace = 'happy' | 'shock' | 'fear' | 'scared' | 'sly' | 'blank' | 'sad' | 'angry';
export type StoryHold = 'key' | 'suitcase' | 'brush' | 'candle' | 'photo' | 'phone' | 'scarf' | 'lamp' | 'rope' | 'ticket' | 'coin' | 'letter' | 'book' | 'camera' | 'trophy' | 'bell' | 'bucket' | 'cake' | 'strawberry' | 'coat' | 'none';
export type StorySticker = {
  kind?: 'tag' | 'burst' | 'zzz' | 'question' | 'clock' | 'lines' | 'hour';
  text?: string;
  /** Screen position in 1080x1920 pixels. */
  x: number;
  y: number;
  rot?: number;
  size?: number;
  color?: string;
  bg?: string;
  /** Local seconds when the sticker pops in / out (defaults: 0.12 / scene end). */
  at?: number;
  until?: number;
};
export type StoryCastDef = {
  look: StoryLook;
  x: number;
  z: number;
  /** Optional height offset (sitting on a bed, lying low). */
  y?: number;
  /** Optional walk start [x,z]; the character walks to (x,z) over the scene. */
  from?: [number, number];
  /** Degrees around Y. 0 = facing the camera. */
  rot?: number;
  pose?: StoryPose;
  face?: StoryFace;
  scale?: number;
  hold?: StoryHold;
};
export type StorySetName =
  | 'elevatorHall'
  | 'bedroom'
  | 'doorHall'
  | 'paintTown'
  | 'shadowHall'
  | 'attic'
  | 'bellTower'
  | 'mirrorHall'
  | 'trainPlatform'
  | 'wellSquare'
  | 'photoStudio'
  | 'nightBus'
  | 'candleDiner'
  | 'clockLibrary'
  | 'postOffice'
  | 'santaGrotto'
  | 'giftRoom'
  | 'snowStreet'
  | 'carolHall'
  | 'feastHall';
export type StoryFraming = 'wide' | 'two' | 'ots' | 'low' | 'high' | 'insert' | 'tight';
export type StoryFx = {
  fog?: number;
  particles?: 'dust' | 'embers' | 'snow' | 'sparks';
  shake?: number;
  flashAt?: number;
  danger?: boolean;
  dark?: number;
};
export type Story3DScene = SceneBase & {
  type: 'story3d';
  set: StorySetName;
  cam: StoryCamSpec;
  /** Optional hard cut to a second camera move at `at` seconds. */
  cam2?: StoryCamSpec & {at: number};
  /** Optional third camera set-up (used on the 4.2 s end lockup). */
  cam3?: StoryCamSpec & {at: number};
  /** Rule card shown on every shot to the last frame (batch 2026-12-30+). */
  ruleCard?: string;
  /** Shot variety tags (checked by scripts/check-story-shots.mjs). */
  framing?: StoryFraming;
  move?: StoryCamMove;
  walk?: boolean;
  touch?: boolean;
  wideSet?: boolean;
  twist?: boolean;
  cast?: StoryCastDef[];
  props?: Record<string, number | string | boolean>;
  fx?: StoryFx;
  /** Big top-of-frame hook lockup shown for the whole scene (first 2 s hook).
   *  style "question" (batch 2026-12-29+): small = channel tag on a pill above,
   *  big = the story's central question, wrapped on up to 3 lines from frame 0. */
  hook?: {big: string; small?: string; style?: 'rule' | 'question'};
  /** End-of-part lockup: PART 1, made-up story, comment prompt.
   *  word (batch 2026-12-29+): one-word comment gate shown big (COMMENT + WORD). */
  end?: {label?: string; note?: string; prompt?: string; repeat?: string; word?: string; follow?: string};
  /** Small comic stickers drawn in screen space (speed lines, ZZZ, ???, clock, 1 HOUR LATER). */
  stickers?: StorySticker[];
};

export type Scene =
  | KenBurnsImageScene
  | PushInScene
  | DiagramScene
  | KineticTextScene
  | EndCardScene
  | PixelArtScene
  | Cartoon3DScene
  | TerminalScene
  | CartoonScene
  | Story3DScene;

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
  captionStyle?: 'lowerThird' | 'pop' | 'none' | 'viral';
  /** Hook style label for the batch list (e.g. "shock claim", "question", "POV"). */
  hookStyle?: string;
  /** Canonical hook formula id from docs/hooks.md (e.g. "bold-claim", "pov", "question"). */
  hookType?: string;
  /** Hook score from the 1-10 rubric in docs/hooks.md (chosen hook, not the first draft). */
  hookScore?: number;
  /** Content format. "in-this-town" = 3D storytime short with PART 1 end lockup. */
  niche?: 'in-this-town';
  /** The absurd town rule this story is built on. */
  rule?: string;
  /** Story number inside the daily story batch. */
  storyNumber?: number;
  /** Alternate hooks for the A/B idea list (shown in docs, not on screen). */
  altHooks?: string[];
  /** Curiosity / stake scores (1-10) for [rendered hook, ...altHooks]. */
  altHookScores?: number[];
  /** 6-8 niche hashtags for the post caption. */
  hashtags?: string[];
  /** The chosen post caption line (hook + comment prompt). */
  captionLine?: string;
  /** Shot list notes for docs / release notes. */
  shotSummary?: string;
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
