// Prueba «Draw My Life»: Cristo organiza su Iglesia y llama a los Doce Apóstoles.
import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/fonts';
import { Board, sketch, Whiteboard, type Shape } from './engine';
import words from '../../public/audio/draw/demo.words.json';

loadFont({ family: 'Kalam', url: staticFile('fonts/kalam-700.woff2'), weight: '700' });

const FPS = 30;
const INK = '#1E1E1E';
const RED = '#C0392B';
const BLUE = '#1F4E9C';
const GOLD = '#E0A21B';

// Fotograma en que empieza una palabra de la narración (un poco antes, para anticipar el dibujo).
const cue = (word: string, lead = 0.15) => {
  const i = words.words.findIndex((w) => w.toLowerCase().replace(/[.,]/g, '') === word);
  return Math.max(0, Math.round((words.start[i] - lead) * FPS));
};

// ---------- Dibujos ----------
function christ(cx: number, cy: number): Shape[] {
  return [
    sketch.circle(cx, cy - 175, 52, 0.7),
    sketch.path(`M ${cx - 24} ${cy - 122} L ${cx - 88} ${cy + 120} Q ${cx} ${cy + 140} ${cx + 88} ${cy + 120} L ${cx + 24} ${cy - 122}`, 0.8),
    sketch.path(`M ${cx - 38} ${cy - 70} Q ${cx - 100} ${cy - 60} ${cx - 160} ${cy - 108}`, 0.8),
    sketch.path(`M ${cx + 38} ${cy - 70} Q ${cx + 100} ${cy - 60} ${cx + 160} ${cy - 108}`, 0.8),
  ];
}

function rays(cx: number, cy: number): Shape[] {
  const out: Shape[] = [];
  for (let k = 0; k < 8; k++) {
    const a = (Math.PI * 2 * k) / 8 - Math.PI / 2;
    out.push(sketch.line(cx + Math.cos(a) * 70, cy + Math.sin(a) * 70, cx + Math.cos(a) * 100, cy + Math.sin(a) * 100, 0.6));
  }
  return out;
}

function apostle(x: number, y: number): Shape[] {
  return [
    sketch.circle(x, y - 42, 20, 0.6),
    // brazos y túnica en un solo trazo
    sketch.path(
      `M ${x - 34} ${y + 14} L ${x - 13} ${y - 8} L ${x - 8} ${y - 21} L ${x - 30} ${y + 48} Q ${x} ${y + 56} ${x + 30} ${y + 48} L ${x + 8} ${y - 21} L ${x + 13} ${y - 8} L ${x + 34} ${y + 14}`,
      0.7,
    ),
  ];
}

// ---------- Guion de dibujo ----------
const CX = 540;
const CY = 1080;
const board = new Board(60);
board
  .writeCentered(cue('año'), 'Año 30 d.C.', 330, 150, INK, 1.4)
  .draw(0, [sketch.line(250, 362, 830, 356, 0.8)], RED, 9)
  .draw(cue('jesucristo'), christ(CX, CY), INK, 8)
  .draw(0, rays(CX, CY - 175), GOLD, 7, 90)
  .writeCentered(cue('organizó'), 'Cristo organiza su Iglesia', 470, 72, INK, 1.1);

const ring: Shape[] = [];
for (let k = 0; k < 12; k++) {
  const a = (Math.PI * 2 * (k + 0.5)) / 12 - Math.PI / 2;
  ring.push(...apostle(CX + Math.cos(a) * 420, CY + 40 + Math.sin(a) * 360));
}
board
  .draw(cue('llamó'), ring, BLUE, 6, 75)
  .writeCentered(cue('apóstoles', -0.2), '12 apóstoles', 1620, 96, BLUE, 1.2)
  .writeCentered(cue('autoridad'), 'con su autoridad', 1730, 76, RED, 1.1);

export const DRAW_DEMO_DURATION = Math.max(Math.round(words.end[words.end.length - 1] * FPS), board.end) + 60;

// ---------- Subtítulo discreto ----------
const Caption: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / FPS;
  // Frase actual (se corta en el punto).
  const sentences: number[][] = [];
  let cur: number[] = [];
  words.words.forEach((w, i) => {
    cur.push(i);
    if (/[.]$/.test(w)) {
      sentences.push(cur);
      cur = [];
    }
  });
  if (cur.length) sentences.push(cur);
  const s = sentences.find((idx) => t < words.end[idx[idx.length - 1]] + 0.3) ?? [];
  if (!s.length || t < words.start[s[0]] - 0.2) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        right: 70,
        bottom: 70,
        textAlign: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: 38,
        fontWeight: 600,
        lineHeight: 1.3,
        color: '#55524D',
      }}
    >
      {s.map((i) => (
        <span key={i} style={{ color: t >= words.start[i] ? '#1E1E1E' : '#B5B1AA' }}>
          {words.words[i]}{' '}
        </span>
      ))}
    </div>
  );
};

export const DrawDemo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: '#F4F4F0' }}>
      <Audio src={staticFile('audio/draw/demo.wav')} />
      <Whiteboard items={board.items} frame={frame} />
      <Caption frame={frame} />
    </AbsoluteFill>
  );
};
