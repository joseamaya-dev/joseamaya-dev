// Respuesta 1: primero el fragmento del video original al que respondemos,
// después nuestra respuesta en pizarra. El fragmento (public/clips/) no se sube al repositorio.
import React from 'react';
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { PizarraEpisode } from './GA01';
import { RP01_DURATION as BOARD_DURATION, SCENES } from './rp01-scenes';

const CLIP_FRAMES = Math.round(40.5 * 30);
export const RP01_DURATION = CLIP_FRAMES + BOARD_DURATION;

const ClipIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 12, CLIP_FRAMES - 20, CLIP_FRAMES], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <OffthreadVideo src={staticFile('clips/rp01-original.mp4')} />
      <div
        style={{
          position: 'absolute',
          bottom: 70,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: o,
        }}
      >
        <div
          style={{
            background: 'rgba(192,57,43,.95)',
            color: '#fff',
            fontFamily: 'Kalam',
            fontWeight: 700,
            fontSize: 46,
            padding: '10px 34px',
            borderRadius: 40,
            boxShadow: '0 6px 18px rgba(0,0,0,.35)',
          }}
        >
          Video al que respondemos
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const RP01: React.FC = () => (
  <AbsoluteFill style={{ background: '#F4F4F0' }}>
    <Sequence durationInFrames={CLIP_FRAMES}>
      <ClipIntro />
    </Sequence>
    <Sequence from={CLIP_FRAMES}>
      <PizarraEpisode scenes={SCENES} credits={['Citas bíblicas: Reina-Valera 1909.', 'Canal no oficial · Con respeto a todas las iglesias']} />
    </Sequence>
  </AbsoluteFill>
);
