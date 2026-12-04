// Motor de pizarra estilo «Draw My Life».
// Los dibujos son trazos SVG con aspecto de plumón (rough.js) que se revelan
// poco a poco mientras una mano con plumón sigue la punta del trazo.
import React from 'react';
import rough from 'roughjs';
import { getLength, getPointAtLength } from '@remotion/paths';

const gen = rough.generator();
let seedCounter = 1;

type Pt = { x: number; y: number };
const pointAt = (d: string, len: number): Pt => getPointAtLength(d, len) ?? { x: 0, y: 0 };

export type Item =
  | { kind: 'stroke'; d: string; len: number; color: string; width: number; start: number; dur: number; p0: Pt; p1: Pt }
  | {
      kind: 'text';
      text: string;
      x: number;
      y: number;
      size: number;
      w: number;
      color: string;
      start: number;
      dur: number;
      p0: Pt;
      p1: Pt;
    };

export type Shape = { d: string[] };

const ROUGH = { roughness: 1.1, bowing: 0.9, disableMultiStroke: true, preserveVertices: false };

// ---------- Formas con trazo de plumón ----------
function toShape(drawable: ReturnType<typeof gen.path>): Shape {
  return { d: gen.toPaths(drawable).map((p) => p.d).filter((d) => d && d.length > 4) };
}
export const sketch = {
  path: (d: string, rough = 1): Shape => toShape(gen.path(d, { ...ROUGH, roughness: ROUGH.roughness * rough, seed: seedCounter++ })),
  circle: (cx: number, cy: number, r: number, rough = 1): Shape =>
    toShape(gen.circle(cx, cy, r * 2, { ...ROUGH, roughness: ROUGH.roughness * rough, seed: seedCounter++ })),
  line: (x1: number, y1: number, x2: number, y2: number, rough = 1): Shape =>
    toShape(gen.line(x1, y1, x2, y2, { ...ROUGH, roughness: ROUGH.roughness * rough, seed: seedCounter++ })),
};

// Ancho aproximado de un texto en Kalam Bold.
export const textWidth = (text: string, size: number) => text.length * size * 0.5;

// ---------- Guion de dibujo ----------
// Cola: cada elemento empieza en su momento (cue) o cuando termina el anterior.
export class Board {
  items: Item[] = [];
  private cursor = 0;

  constructor(private speed = 55 /* px por fotograma */) {}

  draw(cue: number, shapes: Shape[], color: string, width = 7, speed = this.speed) {
    let t = Math.max(cue, this.cursor);
    for (const s of shapes) {
      for (const d of s.d) {
        const len = getLength(d);
        if (len < 2) continue;
        const dur = Math.max(2, Math.min(28, Math.round(len / speed)));
        const a = pointAt(d, 0);
        const b = pointAt(d, len);
        this.items.push({ kind: 'stroke', d, len, color, width, start: t, dur, p0: a, p1: b });
        t += dur + 1;
      }
    }
    this.cursor = t;
    return this;
  }

  write(cue: number, text: string, x: number, y: number, size: number, color: string, framesPerChar = 1.6) {
    const t = Math.max(cue, this.cursor);
    const w = textWidth(text, size);
    const dur = Math.max(6, Math.round(text.length * framesPerChar));
    const mid = y - size * 0.3;
    this.items.push({ kind: 'text', text, x, y, size, w, color, start: t, dur, p0: { x, y: mid }, p1: { x: x + w, y: mid } });
    this.cursor = t + dur + 2;
    return this;
  }

  // Texto centrado horizontalmente en el lienzo de 1080 px.
  writeCentered(cue: number, text: string, y: number, size: number, color: string, framesPerChar?: number) {
    return this.write(cue, text, (1080 - textWidth(text, size)) / 2, y, size, color, framesPerChar);
  }

  get end() {
    return this.cursor;
  }
}

// ---------- Posición de la mano ----------
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const OFF: Pt = { x: 1250, y: 2150 };

function handAt(items: Item[], frame: number): { pt: Pt; color: string; drawing: boolean } {
  const active = items.find((it) => frame >= it.start && frame < it.start + it.dur);
  if (active) {
    const p = clamp01((frame - active.start) / active.dur);
    if (active.kind === 'stroke') return { pt: pointAt(active.d, active.len * p), color: active.color, drawing: true };
    return {
      pt: { x: active.x + active.w * p, y: active.p0.y + Math.sin(frame * 1.7) * 7 },
      color: active.color,
      drawing: true,
    };
  }
  const prev = [...items].reverse().find((it) => it.start + it.dur <= frame);
  const next = items.find((it) => it.start > frame);
  if (!prev && next) {
    const t = clamp01(1 - (next.start - frame) / 12);
    return { pt: { x: lerp(OFF.x, next.p0.x, t), y: lerp(OFF.y, next.p0.y, t) }, color: next.color, drawing: false };
  }
  if (prev && next) {
    const gap = next.start - (prev.start + prev.dur);
    const t = clamp01((frame - (prev.start + prev.dur)) / Math.max(1, Math.min(gap, 8)));
    const lift = Math.sin(Math.PI * t) * 18;
    return {
      pt: { x: lerp(prev.p1.x, next.p0.x, t), y: lerp(prev.p1.y, next.p0.y, t) - lift },
      color: t < 0.5 ? prev.color : next.color,
      drawing: false,
    };
  }
  if (prev) {
    const t = clamp01((frame - (prev.start + prev.dur) - 10) / 18);
    return { pt: { x: lerp(prev.p1.x, OFF.x, t), y: lerp(prev.p1.y, OFF.y, t) }, color: prev.color, drawing: false };
  }
  return { pt: OFF, color: '#1E1E1E', drawing: false };
}

// ---------- Mano con plumón (la punta está en 0,0) ----------
const Hand: React.FC<{ x: number; y: number; color: string }> = ({ x, y, color }) => (
  <g transform={`translate(${x} ${y}) rotate(-28)`}>
    <g transform="translate(14 16)" opacity={0.16}>
      <rect x={-15} y={22} width={30} height={160} rx={8} fill="#000" />
      <ellipse cx={40} cy={190} rx={78} ry={96} fill="#000" />
    </g>
    <path d="M0 0 L-9 26 L9 26 Z" fill="#2A2A2A" />
    <rect x={-15} y={24} width={30} height={170} rx={8} fill={color} />
    <rect x={-15} y={24} width={30} height={22} rx={6} fill="rgba(255,255,255,.25)" />
    <rect x={-16} y={150} width={32} height={60} rx={8} fill="#2B2B2B" />
    <ellipse cx={44} cy={196} rx={76} ry={94} fill="#F1C4A3" stroke="#C99474" strokeWidth={3} />
    <rect x={-30} y={92} width={58} height={34} rx={17} fill="#F1C4A3" stroke="#C99474" strokeWidth={3} />
    <rect x={-22} y={122} width={70} height={34} rx={17} fill="#F1C4A3" stroke="#C99474" strokeWidth={3} />
    <rect x={-12} y={152} width={76} height={34} rx={17} fill="#F1C4A3" stroke="#C99474" strokeWidth={3} />
    <path d="M 22 100 Q -28 70 -36 120" stroke="#C99474" strokeWidth={3} fill="#F1C4A3" />
  </g>
);

// ---------- Pizarra ----------
export const Whiteboard: React.FC<{ items: Item[]; frame: number; showHand?: boolean }> = ({
  items,
  frame,
  showHand = true,
}) => {
  const hand = handAt(items, frame);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="wb" cx="50%" cy="45%" r="75%">
          <stop offset="0" stopColor="#FDFDFB" />
          <stop offset="1" stopColor="#ECECE6" />
        </radialGradient>
        {items.map((it, i) =>
          it.kind === 'text' ? (
            <clipPath key={i} id={`clip-${i}`}>
              <rect
                x={it.x - 20}
                y={it.y - it.size * 1.2}
                width={frame >= it.start + it.dur ? 4000 : Math.max(0, it.w * clamp01((frame - it.start) / it.dur)) + 20}
                height={it.size * 1.6}
              />
            </clipPath>
          ) : null,
        )}
      </defs>
      <rect width={1080} height={1920} fill="url(#wb)" />
      {/* manchas de borrador antiguas, muy tenues */}
      <ellipse cx={260} cy={640} rx={220} ry={60} fill="#9AA0A6" opacity={0.035} />
      <ellipse cx={820} cy={1500} rx={260} ry={70} fill="#9AA0A6" opacity={0.03} />
      <ellipse cx={600} cy={260} rx={300} ry={50} fill="#9AA0A6" opacity={0.025} />

      {items.map((it, i) => {
        if (frame < it.start) return null;
        const p = clamp01((frame - it.start) / it.dur);
        if (it.kind === 'stroke') {
          return (
            <path
              key={i}
              d={it.d}
              fill="none"
              stroke={it.color}
              strokeWidth={it.width}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={it.len + 2}
              strokeDashoffset={(it.len + 2) * (1 - p)}
            />
          );
        }
        return (
          <text
            key={i}
            x={it.x}
            y={it.y}
            fontFamily="Kalam"
            fontWeight={700}
            fontSize={it.size}
            fill={it.color}
            clipPath={`url(#clip-${i})`}
          >
            {it.text}
          </text>
        );
      })}
      {showHand ? <Hand x={hand.pt.x} y={hand.pt.y} color={hand.color} /> : null}
    </svg>
  );
};
