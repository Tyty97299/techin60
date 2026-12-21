import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {CaptionsView} from '../src/engine/components/Captions';
import {CartoonEndCardView} from '../src/engine/scenes/CartoonEndCard';
import {CartoonSceneView} from '../src/engine/scenes/CartoonScene';
import {Story3DView} from '../src/engine/story3d/Story3DScene';
import {getPalette} from '../src/engine/theme';
import {EPISODES} from '../src/episodes';
import type {CartoonScene, EndCardScene, Story3DScene} from '../src/engine/types';

export type Sample = {sceneIndex: number; localT: number; label: string};

const FONT_DIR = process.cwd() + '/public/fonts';

/**
 * Renders measured frames for the sanity checker.
 * Story episodes ("In this town...") render the overlay + real word-timed
 * captions on every sampled frame, so hook / PART 1 / comment prompt / caption
 * boxes are measured with the real fonts.
 */
export const renderEpisodeHtml = (slug: string, samples: Sample[]): string => {
  const entry = EPISODES[slug];
  if (!entry) throw new Error(`Unknown episode ${slug}`);
  const {script, audio} = entry;
  const palette = getPalette(script);
  const isStory = script.niche === 'in-this-town';
  const captionTop = script.captionStyle === 'pop' ? 1320 : script.captionStyle === 'none' ? null : 1360;

  const frames = samples
    .map((s) => {
      const scene = script.scenes[s.sceneIndex];
      if (scene.type === 'story3d') {
        const story = scene as Story3DScene;
        const sa = audio.scenes[story.id];
        return renderToStaticMarkup(
          <div
            key={s.label}
            className="frame"
            data-frame={`${slug} ${s.label}`}
            style={{position: 'relative', width: 1080, height: 1920, overflow: 'hidden', background: '#05070C'}}
          >
            <Story3DView scene={story} palette={palette} t={s.localT} textOnly />
            {script.captionStyle !== 'none' && !story.end ? (
              <CaptionsView scene={story} audio={sa} accent={palette.accent} t={s.localT} keyWord={story.keyWord} />
            ) : null}
          </div>,
        );
      }
      const isEnd = scene.type === 'endCard';
      const visual = isEnd ? (
        <CartoonEndCardView scene={scene as EndCardScene} palette={palette} t={s.localT} />
      ) : (
        <CartoonSceneView scene={scene as CartoonScene} palette={palette} t={s.localT} duration={scene.seconds} />
      );
      const storyBefore = isStory; // unused for legacy frames
      void storyBefore;
      return renderToStaticMarkup(
        <div
          key={s.label}
          className="frame"
          data-frame={`${slug} ${s.label}`}
          style={{position: 'relative', width: 1080, height: 1920, overflow: 'hidden', background: '#FFF6E5'}}
        >
          {visual}
          {!isEnd ? (
            <div data-sanity="1" style={{position: 'absolute', left: 56, top: 170, width: 380, height: 62}} />
          ) : null}
          {captionTop !== null ? (
            <div data-sanity="1" style={{position: 'absolute', left: 50, top: captionTop, width: 980, height: 1560 - captionTop}} />
          ) : null}
        </div>,
      );
    })
    .join('\n');

  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Anton';src:url('file://${FONT_DIR}/Anton-Regular.ttf');}
@font-face{font-family:'Inter';src:url('file://${FONT_DIR}/Inter-Variable.ttf');}
@font-face{font-family:'JetBrains Mono';src:url('file://${FONT_DIR}/JetBrainsMono-Variable.ttf');}
html,body{margin:0;padding:0;background:#222;}
.frame{margin:0;}
</style></head><body>
${frames}
<script>
(async function(){
  try { await document.fonts.ready; } catch(e) {}
  const out=[];
  document.querySelectorAll('.frame').forEach(function(fr){
    const frRect=fr.getBoundingClientRect();
    const boxes=Array.from(fr.querySelectorAll('[data-sanity]')).map(function(el,i){
      const r=el.getBoundingClientRect();
      return {i:i, text:(el.textContent||'').trim().replace(/\\\\s+/g,' ').slice(0,70), x:r.left-frRect.left, y:r.top-frRect.top, w:r.width, h:r.height, caption: el.getAttribute('data-caption')==='1', font: el.getAttribute('data-font')};
    });
    const overlaps=[];
    for(let i=0;i<boxes.length;i++) for(let j=i+1;j<boxes.length;j++){
      const a=boxes[i], b=boxes[j];
      const ox=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x);
      const oy=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
      if(ox>2 && oy>2) overlaps.push({a:a.text,b:b.text,ox:Math.round(ox),oy:Math.round(oy)});
    }
    const outside=boxes.filter(function(b){return b.x<40||b.y<150||b.x+b.w>1040||b.y+b.h>1580;}).map(function(b){return {text:b.text,x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.w),h:Math.round(b.h)};});
    const smallCaps=boxes.filter(function(b){return b.caption && b.font && Number(b.font) < 48;}).map(function(b){return {text:b.text,font:b.font};});
    out.push({frame:fr.dataset.frame, overlaps:overlaps, outside:outside, smallCaps:smallCaps, boxes:boxes.length});
  });
  const pre=document.createElement('pre'); pre.id='result'; pre.textContent=JSON.stringify(out); document.body.appendChild(pre);
})();
</script></body></html>`;
};
