import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

let started = false;

/**
 * Loads the bundled brand fonts (public/fonts) and blocks rendering until they
 * are ready, so headlines and captions never render in a fallback font.
 */
export const ensureFonts = (): void => {
  if (started || typeof document === 'undefined') {
    return;
  }
  started = true;
  loadFont({family: 'Anton', url: staticFile('fonts/Anton-Regular.ttf'), weight: '400', format: 'truetype'});
  loadFont({family: 'Inter', url: staticFile('fonts/Inter-Variable.ttf'), weight: '100 900', format: 'truetype'});
  loadFont({family: 'JetBrains Mono', url: staticFile('fonts/JetBrainsMono-Variable.ttf'), weight: '100 800', format: 'truetype'});
};
