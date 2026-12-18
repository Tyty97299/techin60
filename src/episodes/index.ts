import type {AudioManifest, EpisodeScript} from '../engine/types';
import pixelsAudio from './generated/how-pixels-make-a-screen.audio.json';
import pixelsScript from './how-pixels-make-a-screen.json';

export type EpisodeEntry = {script: EpisodeScript; audio: AudioManifest};

/**
 * Episode registry. To add an episode:
 *   1. copy an existing src/episodes/<slug>.json and edit it
 *   2. run `python3 scripts/tts.py <slug>` (writes src/episodes/generated/<slug>.audio.json)
 *   3. import both files here and add one line to EPISODES
 */
export const EPISODES: Record<string, EpisodeEntry> = {
  'how-pixels-make-a-screen': {
    script: pixelsScript as unknown as EpisodeScript,
    audio: pixelsAudio as unknown as AudioManifest,
  },
};

export const EPISODE_SLUGS = Object.keys(EPISODES);
