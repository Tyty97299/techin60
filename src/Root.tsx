import React from 'react';
import {Composition} from 'remotion';
import {getTotalFrames} from './engine/timing';
import {VIDEO} from './engine/theme';
import {EPISODES} from './episodes';
import {EpisodeComposition} from './TechIn60';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {Object.values(EPISODES).map(({script}) => (
        <Composition
          key={script.slug}
          id={script.slug}
          component={EpisodeComposition}
          durationInFrames={getTotalFrames(script)}
          fps={VIDEO.fps}
          width={VIDEO.width}
          height={VIDEO.height}
          defaultProps={{slug: script.slug}}
        />
      ))}
    </>
  );
};
