import {VIDEO} from './theme';
import type {AudioManifest, EpisodeScript, Scene, SceneAudio, WordTiming} from './types';

export type SceneTiming = {
  scene: Scene;
  index: number;
  /** First frame of the scene in the full video. */
  from: number;
  durationInFrames: number;
  audio: SceneAudio | undefined;
};

export const sceneDurationInFrames = (scene: Scene): number =>
  Math.round(scene.seconds * VIDEO.fps);

export const getSceneTimings = (episode: EpisodeScript, manifest: AudioManifest): SceneTiming[] => {
  let cursor = 0;
  return episode.scenes.map((scene, index) => {
    const durationInFrames = sceneDurationInFrames(scene);
    const timing: SceneTiming = {
      scene,
      index,
      from: cursor,
      durationInFrames,
      audio: manifest.scenes[scene.id],
    };
    cursor += durationInFrames;
    return timing;
  });
};

export const getTotalFrames = (episode: EpisodeScript): number =>
  episode.scenes.reduce((sum, s) => sum + sceneDurationInFrames(s), 0);

/** Word timings for captions. Falls back to an even spread if TTS gave no word boundaries. */
export const getWords = (scene: Scene, audio: SceneAudio | undefined): WordTiming[] => {
  if (audio?.words?.length) {
    return audio.words;
  }
  const text = scene.voice;
  const tokens = text.split(/\s+/).filter(Boolean);
  const total = audio?.duration ?? Math.min(scene.seconds - 0.6, tokens.length * 0.36);
  const weights = tokens.map((t) => t.replace(/[^a-zA-Z0-9']/g, '').length + 1.5);
  const sum = weights.reduce((a, b) => a + b, 0);
  let cursor = 0;
  return tokens.map((t, i) => {
    const d = (weights[i] / sum) * total;
    const w: WordTiming = {text: t, start: round(cursor), end: round(cursor + d)};
    cursor += d;
    return w;
  });
};

const round = (n: number) => Math.round(n * 1000) / 1000;

export type CaptionChunk = {start: number; end: number; words: WordTiming[]};

/** Split a voice line into short, readable caption chunks (max 30 characters, max 2.2 s: at most two big lines). */
export const buildCaptionChunks = (words: WordTiming[]): CaptionChunk[] => {
  const chunks: WordTiming[][] = [];
  let cur: WordTiming[] = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const prev = cur[cur.length - 1];
    if (cur.length > 0) {
      const textLen = cur.reduce((n, x) => n + x.text.length + 1, -1) + 1 + w.text.length;
      const dur = w.end - cur[0].start;
      const prevEndsSentence = prev ? /[.!?]$/.test(prev.text) : false;
      const prevEndsClause = prev ? /[,;:]$/.test(prev.text) : false;
      const curLen = cur.reduce((n, x) => n + x.text.length + 1, -1);
      if (textLen > 30 || dur > 2.2 || prevEndsSentence || (prevEndsClause && curLen >= 14)) {
        chunks.push(cur);
        cur = [];
      }
    }
    cur.push(w);
  }
  if (cur.length) {
    chunks.push(cur);
  }
  return chunks.map((c) => ({start: c[0].start, end: c[c.length - 1].end, words: c}));
};
