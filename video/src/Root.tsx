import React from 'react';
import { Composition } from 'remotion';
import { Episode } from './Episode';
import { EPISODES } from './episodes';
import { buildTimeline, FPS } from './timeline';
import { DRAW_DEMO_DURATION, DrawDemo } from './draw/DrawDemo';
import { RP01, RP01_DURATION } from './draw/RP01';
import { GA01, GA01_DURATION, GA02, GA02_DURATION, GA03, GA03_DURATION, GA04, GA04_DURATION } from './draw/GA01';

// Una composición por episodio: Ep01, Ep02, …
export const Root: React.FC = () => (
  <>
    {EPISODES.map((ep) => (
      <Composition
        key={ep.id}
        id={`Ep${String(ep.number).padStart(2, '0')}`}
        component={Episode}
        defaultProps={{ ep }}
        durationInFrames={buildTimeline(ep.id, ep.lines).total}
        fps={FPS}
        width={1080}
        height={1920}
      />
    ))}
    <Composition id="DrawDemo" component={DrawDemo} durationInFrames={DRAW_DEMO_DURATION} fps={FPS} width={1080} height={1920} />
      <Composition id="GA01" component={GA01} durationInFrames={GA01_DURATION} fps={FPS} width={1080} height={1920} />
      <Composition id="GA02" component={GA02} durationInFrames={GA02_DURATION} fps={FPS} width={1080} height={1920} />
      <Composition id="GA03" component={GA03} durationInFrames={GA03_DURATION} fps={FPS} width={1080} height={1920} />
      <Composition id="GA04" component={GA04} durationInFrames={GA04_DURATION} fps={FPS} width={1080} height={1920} />
      <Composition id="RP01" component={RP01} durationInFrames={RP01_DURATION} fps={FPS} width={1080} height={1920} />
  </>
);
