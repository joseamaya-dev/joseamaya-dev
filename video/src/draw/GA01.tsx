// «La Gran Apostasía» — episodios en estilo «Draw My Life».
import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';
import { loadFont } from '@remotion/fonts';
import { Whiteboard } from './engine';
import { ERASE, FPS, LEAD, type Scene, type Words } from './scenes';
import { GA01_DURATION, SCENES as GA01_SCENES } from './ga01-scenes';
import { GA02_DURATION, SCENES as GA02_SCENES } from './ga02-scenes';
import { GA03_DURATION, SCENES as GA03_SCENES } from './ga03-scenes';
import { GA04_DURATION, SCENES as GA04_SCENES } from './ga04-scenes';

loadFont({ family: 'Kalam', url: staticFile('fonts/kalam-700.woff2'), weight: '700' });

export { GA01_DURATION, GA02_DURATION, GA03_DURATION, GA04_DURATION };

// Divide la narración en fragmentos cortos para el subtítulo.
function chunks(words: Words): number[][] {
  const out: number[][] = [];
  let cur: number[] = [];
  words.words.forEach((w, i) => {
    cur.push(i);
    const hard = /[.?!:;»]$/.test(w);
    const soft = /,$/.test(w) && cur.length >= 5;
    if (hard || soft || cur.length >= 9) {
      out.push(cur);
      cur = [];
    }
  });
  if (cur.length) out.push(cur);
  return out;
}

const Caption: React.FC<{ words: Words; frame: number }> = ({ words, frame }) => {
  const t = (frame - LEAD) / FPS;
  const list = chunks(words);
  const idx = list.findIndex((c) => t < words.end[c[c.length - 1]!]! + 0.25);
  const c = list[idx];
  if (!c || t < words.start[c[0]!]! - 0.25) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        bottom: 80,
        textAlign: 'center',
        fontFamily: 'Kalam',
        fontWeight: 700,
        fontSize: 50,
        lineHeight: 1.25,
      }}
    >
      <span style={{ background: 'rgba(255,255,255,.85)', padding: '4px 18px', borderRadius: 14, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>
        {c.map((i) => (
          <span key={i} style={{ color: t >= words.start[i]! - 0.05 ? '#1E1E1E' : '#B9B5AE' }}>
            {words.words[i]}{' '}
          </span>
        ))}
      </span>
    </div>
  );
};

const SceneView: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const eraseStart = scene.dur - ERASE;
  const erase = scene.erase
    ? interpolate(frame, [eraseStart, scene.dur - 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad) })
    : 0;
  return (
    <AbsoluteFill>
      <Sequence from={LEAD} layout="none">
        <Audio src={staticFile(scene.audio)} />
      </Sequence>
      <Whiteboard items={scene.board.items} frame={frame} erase={erase} />
      {erase === 0 ? <Caption words={scene.words} frame={frame} /> : null}
    </AbsoluteFill>
  );
};

const Credits: React.FC<{ lines?: [string, string] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        right: 70,
        bottom: 90,
        opacity: o,
        textAlign: 'center',
        fontFamily: 'Kalam',
        fontWeight: 700,
        color: '#55524D',
        fontSize: 32,
        lineHeight: 1.35,
      }}
    >
      {lines ? lines[0] : 'Basado en «La Gran Apostasía», de James E. Talmage (1909).'}
      <br />
      {lines ? lines[1] : 'Adaptación libre · Canal no oficial'}
    </div>
  );
};

export const GA01: React.FC = () => <PizarraEpisode scenes={GA01_SCENES} />;
export const GA02: React.FC = () => <PizarraEpisode scenes={GA02_SCENES} />;
export const GA03: React.FC = () => <PizarraEpisode scenes={GA03_SCENES} />;
export const GA04: React.FC = () => <PizarraEpisode scenes={GA04_SCENES} />;

export const PizarraEpisode: React.FC<{ scenes: Scene[]; credits?: [string, string] }> = ({ scenes: SCENES, credits }) => {
  let t = 0;
  const last = SCENES[SCENES.length - 1]!;
  const lastStart = SCENES.slice(0, -1).reduce((a, s) => a + s.dur, 0);
  const speechEnd = LEAD + Math.ceil(last.words.end[last.words.end.length - 1]! * FPS) + 10;
  return (
    <AbsoluteFill style={{ background: '#F4F4F0' }}>
      {SCENES.map((s) => {
        const from = t;
        t += s.dur;
        return (
          <Sequence key={s.id} from={from} durationInFrames={s.dur}>
            <SceneView scene={s} />
          </Sequence>
        );
      })}
      <Sequence from={lastStart + speechEnd}>
        <Credits lines={credits} />
      </Sequence>
    </AbsoluteFill>
  );
};
