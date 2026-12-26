// Dibujos detallados para la serie «La Gran Apostasía».
// Las figuras se escriben en coordenadas locales (pies en 0,0; la cabeza arriba, y negativa)
// y se trasladan/escalan con tf(). Solo se usan comandos M, L, Q, C y Z (pares x y).
import { plain, sketch, type Shape } from './engine';

export const INK = '#1E1E1E';
export const RED = '#C0392B';
export const BLUE = '#1F4E9C';
export const GOLD = '#E0A21B';
export const GREEN = '#4E9A3F';
export const BROWN = '#7A4A22';
export const SEA = '#3A86C8';
export const GREY = '#8A8F96';
export const SAND = '#D9B36C';
export const PURPLE = '#6C3E8E';
export const TEAL = '#2A8C82';

// Traslada, escala y (opcionalmente) refleja un path en coordenadas locales.
export function tf(d: string, x0: number, y0: number, s: number, flip = 1) {
  let i = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (n) => {
    const v = parseFloat(n);
    const out = i % 2 === 0 ? x0 + flip * v * s : y0 + v * s;
    i++;
    return out.toFixed(1);
  });
}

const dot = (x: number, y: number, w: number): Shape => ({ d: [`M ${x} ${y} L ${x + 1.5} ${y + 0.5}`], width: w, fast: 3 });
const W = (s: number, k = 6) => Math.max(3.2, k * s);

// ---------- Cara (coordenadas centradas en la cabeza, radio 22) ----------
export type Hair = 'long' | 'short' | 'grey' | 'none';
export type FaceOpts = { hair?: Hair; beard?: boolean; hairColor?: string; mood?: 'smile' | 'serious' | 'worried' };

const HAIR_LONG = 'M -23 -2 Q -22 -31 0 -29 Q 22 -31 23 -2 Q 0 -17 -23 -2 Z';
const HAIR_SHORT = 'M -22 -5 Q -20 -29 0 -27 Q 20 -29 22 -5 Q 0 -15 -22 -5 Z';
const LOCK = 'M -23 -4 Q -29 14 -24 28';
const GREY_SIDE = 'M -22 -7 Q -26 6 -20 15';
const BEARD = 'M -20 3 Q -21 28 0 32 Q 21 28 20 3 Q 10 15 0 13 Q -10 15 -20 3 Z';

export function face(hx: number, hy: number, s: number, o: FaceOpts = {}, ink = INK): Shape[] {
  const P = (d: string, f = 1) => tf(d, hx, hy, s, f);
  const hairColor = o.hairColor ?? BROWN;
  const out: Shape[] = [{ ...sketch.circle(hx, hy, 22 * s, 0.45), width: W(s), color: ink }];
  const hair = o.hair ?? 'short';
  if (hair === 'long' || hair === 'short') {
    const cap = hair === 'long' ? HAIR_LONG : HAIR_SHORT;
    out.push({ ...sketch.path(P(cap), 0.4), width: W(s, 4.5), color: ink, fast: 2 });
    out.push(sketch.fill(P(cap), hairColor, Math.max(3, 4 * s), -60));
    if (hair === 'long') {
      out.push({ ...sketch.path(P(LOCK), 0.4), width: W(s, 4.5), color: hairColor, fast: 2 });
      out.push({ ...sketch.path(P(LOCK, -1), 0.4), width: W(s, 4.5), color: hairColor, fast: 2 });
    }
  } else if (hair === 'grey') {
    out.push({ ...sketch.path(P(GREY_SIDE), 0.4), width: W(s, 5), color: GREY, fast: 2 });
    out.push({ ...sketch.path(P(GREY_SIDE, -1), 0.4), width: W(s, 5), color: GREY, fast: 2 });
  }
  if (o.beard) {
    const bc = hair === 'grey' ? GREY : hairColor;
    out.push({ ...sketch.path(P(BEARD), 0.4), width: W(s, 4), color: ink, fast: 2 });
    out.push(sketch.fill(P(BEARD), bc, Math.max(3, 4 * s), 60));
  }
  // cejas, ojos y boca
  const brow = o.mood === 'worried' ? ['M -13 -10 L -4 -13', 'M 4 -13 L 13 -10'] : ['M -13 -12 L -4 -12', 'M 4 -12 L 13 -12'];
  for (const b of brow) out.push({ ...plain(P(b), 3), width: W(s, 3.2), color: ink });
  out.push(dot(hx - 8 * s, hy - 4 * s, W(s, 6.5)), dot(hx + 8 * s, hy - 4 * s, W(s, 6.5)));
  const mouth = o.mood === 'serious' || o.mood === 'worried' ? 'M -6 10 L 6 10' : 'M -7 8 Q 0 14 7 8';
  out.push({ ...plain(P(mouth), 3), width: W(s, 3.5), color: ink });
  return out;
}

// ---------- Figura de cuerpo entero ----------
export type Pose = 'down' | 'open' | 'raised' | 'point';
const ARMS: Record<Pose, { outer: string; inner: string; cuff: string; hand: [number, number] }> = {
  down: { outer: 'M -31 -124 Q -48 -96 -46 -66', inner: 'M -22 -110 Q -28 -90 -30 -70', cuff: 'M -46 -66 Q -38 -63 -30 -70', hand: [-39, -58] },
  open: { outer: 'M -31 -124 Q -60 -104 -82 -92', inner: 'M -24 -108 Q -50 -94 -73 -79', cuff: 'M -82 -92 Q -80 -84 -73 -79', hand: [-85, -80] },
  raised: { outer: 'M -31 -126 Q -50 -148 -71 -177', inner: 'M -22 -113 Q -42 -136 -58 -168', cuff: 'M -71 -177 Q -64 -176 -58 -168', hand: [-71, -186] },
  point: { outer: 'M -30 -127 Q -62 -129 -96 -126', inner: 'M -24 -110 Q -58 -112 -96 -112', cuff: 'M -96 -126 L -96 -112', hand: [-104, -119] },
};
const ROBE = 'M -16 -138 Q -30 -134 -32 -122 L -40 -14 Q 0 -4 40 -14 L 32 -122 Q 30 -134 16 -138';
const SASH = 'M -16 -137 L -2 -138 Q 18 -96 40 -30 L 38 -13 Q 16 -86 -16 -137 Z';

export type PersonOpts = FaceOpts & {
  s?: number;
  robe?: string | null; // color del relleno de la túnica (null = blanca)
  sash?: string | null; // banda diagonal (Cristo)
  belt?: string | null;
  pose?: Pose | [Pose, Pose]; // [izquierdo, derecho] desde el punto de vista del espectador
  ink?: string;
};

export function person(x: number, y: number, o: PersonOpts = {}): Shape[] {
  const s = o.s ?? 1;
  const ink = o.ink ?? INK;
  const P = (d: string, f = 1) => tf(d, x, y, s, f);
  const [pl, pr] = Array.isArray(o.pose) ? o.pose : [o.pose ?? 'down', o.pose ?? 'down'];
  const out: Shape[] = [];
  out.push(...face(x, y - 160 * s, s, o, ink));
  // túnica
  out.push({ ...sketch.path(P(ROBE), 0.5), width: W(s), color: ink });
  out.push({ ...plain(P('M -9 -137 L 0 -124 L 9 -137'), 2), width: W(s, 4), color: ink });
  // brazos
  for (const [pose, f] of [
    [pl, 1],
    [pr, -1],
  ] as const) {
    const a = ARMS[pose];
    out.push({ ...sketch.path(P(a.outer, f), 0.4), width: W(s), color: ink, fast: 1.5 });
    out.push({ ...sketch.path(P(a.inner, f), 0.4), width: W(s, 4.5), color: ink, fast: 1.5 });
    out.push({ ...plain(P(a.cuff, f), 2), width: W(s, 4.5), color: ink });
    out.push({ ...sketch.circle(x + f * a.hand[0] * s, y + a.hand[1] * s, 7.5 * s, 0.3), width: W(s, 4.5), color: ink, fast: 2 });
  }
  // cinturón, pliegues y sandalias
  if (o.belt !== null) {
    out.push({ ...sketch.path(P('M -37 -80 Q 0 -71 37 -80'), 0.4), width: W(s, 6.5), color: o.belt ?? BROWN, fast: 2 });
    out.push({ ...plain(P('M 12 -76 L 16 -52'), 2), width: W(s, 4.5), color: o.belt ?? BROWN });
  }
  out.push({ ...plain(P('M -11 -64 L -15 -22'), 3), width: W(s, 3), color: ink });
  out.push({ ...plain(P('M 9 -64 L 13 -22'), 3), width: W(s, 3), color: ink });
  out.push({ ...plain(P('M -26 -10 Q -30 2 -8 1'), 3), width: W(s, 4.5), color: BROWN });
  out.push({ ...plain(P('M 26 -10 Q 30 2 8 1'), 3), width: W(s, 4.5), color: BROWN });
  // color de la ropa (al final, como cuando se colorea)
  if (o.robe) out.push(sketch.fill(P(ROBE + ' Z'), o.robe, Math.max(5, 9 * s), -41));
  if (o.sash) {
    out.push({ ...sketch.path(P(SASH), 0.4), width: W(s, 4), color: ink, fast: 2 });
    out.push(sketch.fill(P(SASH), o.sash, Math.max(3, 5 * s), 30));
  }
  return out;
}

// Jesucristo: túnica blanca con banda roja, cabello largo y barba.
export const christ = (x: number, y: number, s: number, pose: PersonOpts['pose'] = 'open') =>
  person(x, y, { s, pose, hair: 'long', beard: true, robe: null, sash: RED, belt: null, hairColor: '#6B3E1E' });

// Busto (cabeza y hombros), para grupos grandes.
export function bust(x: number, y: number, s: number, o: FaceOpts & { robe?: string; ink?: string } = {}): Shape[] {
  const ink = o.ink ?? INK;
  const P = (d: string) => tf(d, x, y, s);
  const body = 'M -52 0 Q -50 -36 -18 -45 L 18 -45 Q 50 -36 52 0';
  const out = [...face(x, y - 70 * s, s, o, ink)];
  out.push({ ...sketch.path(P(body), 0.4), width: W(s), color: ink });
  out.push({ ...plain(P('M -10 -46 L 0 -32 L 10 -46'), 2), width: W(s, 4), color: ink });
  if (o.robe) out.push(sketch.fill(P(body + ' Z'), o.robe, Math.max(4, 8 * s), -41));
  return out;
}

// ---------- Paisaje ----------
export function hills(y: number, color = GREEN): Shape[] {
  const d = `M 0 ${y} Q 180 ${y - 120} 400 ${y - 30} Q 620 ${y - 150} 860 ${y - 50} Q 980 ${y - 90} 1080 ${y - 60}`;
  return [
    { ...sketch.path(d, 0.6), color: INK, width: 6 },
    sketch.fill(`${d} L 1080 ${y + 40} L 0 ${y + 40} Z`, color, 16, -30),
  ];
}

export function sea(y: number, h: number): Shape[] {
  const out: Shape[] = [{ ...sketch.line(0, y, 1080, y + 4, 0.5), color: INK, width: 6 }];
  for (let r = 0; r < 3; r++) {
    let d = '';
    const yy = y + 34 + r * (h / 3);
    for (let x = 40 + (r % 2) * 50; x < 1060; x += 150) d += `M ${x} ${yy} Q ${x + 20} ${yy - 16} ${x + 40} ${yy} Q ${x + 60} ${yy + 16} ${x + 80} ${yy} `;
    out.push({ ...plain(d.trim(), 3), color: SEA, width: 5 });
  }
  out.push(sketch.fill(`M 0 ${y} L 1080 ${y + 4} L 1080 ${y + h} L 0 ${y + h} Z`, SEA, 30, 90));
  return out;
}

export function boat(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  const hull = 'M -120 -20 L 120 -20 Q 104 30 70 34 L -76 34 Q -108 30 -120 -20 Z';
  return [
    { ...sketch.path(P(hull), 0.6), color: INK, width: 6 },
    { ...sketch.line(x, y - 20 * s, x + 4 * s, y - 210 * s, 0.4), color: INK, width: 6 },
    { ...sketch.path(P('M 10 -200 Q 80 -120 96 -32 L 10 -32 Z'), 0.5), color: INK, width: 5 },
    { ...plain(P('M -110 -6 L 110 -6'), 3), color: INK, width: 3 },
    sketch.fill(P(hull), BROWN, 9, -30),
    sketch.fill(P('M 10 -200 Q 80 -120 96 -32 L 10 -32 Z'), '#F2E6C9', 10, 40),
    // red de pesca
    { ...plain(P('M -96 -20 Q -150 30 -190 20 M -60 -20 Q -120 60 -170 40 M -150 -10 L -130 50 M -180 0 L -160 50'), 2), color: GREY, width: 3 },
  ];
}

export function palm(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  return [
    { ...sketch.path(P('M -8 0 Q -2 -120 22 -230 M 12 0 Q 16 -120 40 -228'), 0.5), color: BROWN, width: 6 },
    { ...plain(P('M -4 -50 L 16 -54 M -1 -100 L 20 -104 M 6 -150 L 26 -154 M 12 -195 L 32 -198'), 3), color: BROWN, width: 4 },
    { ...sketch.path(P('M 30 -230 Q -30 -280 -110 -220 M 30 -230 Q -10 -300 -60 -300'), 0.5), color: GREEN, width: 7, fast: 1.5 },
    { ...sketch.path(P('M 30 -230 Q 100 -290 170 -230 M 30 -230 Q 80 -310 130 -300 M 30 -230 Q 40 -170 90 -150 M 30 -230 Q -30 -190 -50 -150'), 0.5), color: GREEN, width: 7, fast: 1.5 },
  ];
}

export function sun(x: number, y: number, r = 60): Shape[] {
  const out: Shape[] = [{ ...sketch.circle(x, y, r, 0.5), color: GOLD, width: 7 }, sketch.fill(`M ${x - r * 0.7} ${y - r * 0.7} L ${x + r * 0.7} ${y - r * 0.7} L ${x + r * 0.7} ${y + r * 0.7} L ${x - r * 0.7} ${y + r * 0.7} Z`, GOLD, 10, -41)];
  let d = '';
  for (let k = 0; k < 10; k++) {
    const a = (Math.PI * 2 * k) / 10;
    d += `M ${(x + Math.cos(a) * (r + 18)).toFixed(1)} ${(y + Math.sin(a) * (r + 18)).toFixed(1)} L ${(x + Math.cos(a) * (r + 46)).toFixed(1)} ${(y + Math.sin(a) * (r + 46)).toFixed(1)} `;
  }
  out.push({ ...plain(d.trim(), 4), color: GOLD, width: 6 });
  return out;
}

export function rays(x: number, y: number, r1: number, r2: number, n = 12, from = 0, to = Math.PI * 2): Shape {
  let d = '';
  for (let k = 0; k < n; k++) {
    const a = from + ((to - from) * (k + 0.5)) / n;
    d += `M ${(x + Math.cos(a) * r1).toFixed(1)} ${(y + Math.sin(a) * r1).toFixed(1)} L ${(x + Math.cos(a) * r2).toFixed(1)} ${(y + Math.sin(a) * r2).toFixed(1)} `;
  }
  return { ...plain(d.trim(), 4), color: GOLD, width: 6 };
}

export function cloud(x: number, y: number, s = 1, color = INK, fill: string | null = null): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  const c = 'M -110 20 Q -150 20 -140 -10 Q -140 -40 -100 -36 Q -90 -80 -40 -70 Q -10 -110 40 -80 Q 90 -100 100 -50 Q 150 -46 140 -6 Q 140 24 100 20 Z';
  const out: Shape[] = [{ ...sketch.path(P(c), 0.5), color, width: 6 }];
  if (fill) out.push(sketch.fill(P(c), fill, 10, -41));
  return out;
}

export function arrow(x1: number, y1: number, x2: number, y2: number, color: string, head = 26, curve = 0): Shape[] {
  const mx = (x1 + x2) / 2 - (y2 - y1) * curve;
  const my = (y1 + y2) / 2 + (x2 - x1) * curve;
  const a = Math.atan2(y2 - my, x2 - mx);
  const h = (da: number) => `${(x2 - Math.cos(a + da) * head).toFixed(1)} ${(y2 - Math.sin(a + da) * head).toFixed(1)}`;
  return [
    { ...sketch.path(`M ${x1} ${y1} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2} ${y2}`, 0.5), color, width: 7 },
    { ...plain(`M ${h(0.5)} L ${x2} ${y2} L ${h(-0.5)}`, 3), color, width: 7 },
  ];
}

export function globe(x: number, y: number, r: number): Shape[] {
  return [
    { ...sketch.circle(x, y, r, 0.4), color: INK, width: 7 },
    { ...sketch.ellipse(x, y, r * 0.9, r * 2, 0.4), color: GREY, width: 3.5, fast: 2 },
    { ...sketch.line(x - r, y, x + r, y, 0.4), color: GREY, width: 3.5, fast: 2 },
    { ...sketch.path(`M ${x - r * 0.87} ${y - r * 0.5} Q ${x} ${y - r * 0.38} ${x + r * 0.87} ${y - r * 0.5}`, 0.4), color: GREY, width: 3.5, fast: 2 },
    { ...sketch.path(`M ${x - r * 0.87} ${y + r * 0.5} Q ${x} ${y + r * 0.62} ${x + r * 0.87} ${y + r * 0.5}`, 0.4), color: GREY, width: 3.5, fast: 2 },
    // continentes (aproximados)
    ...landmass(`M ${x - r * 0.62} ${y - r * 0.55} Q ${x - r * 0.2} ${y - r * 0.75} ${x - r * 0.1} ${y - r * 0.4} Q ${x - r * 0.3} ${y - r * 0.2} ${x - r * 0.35} ${y + r * 0.1} Q ${x - r * 0.15} ${y + r * 0.45} ${x - r * 0.35} ${y + r * 0.7} Q ${x - r * 0.6} ${y + r * 0.2} ${x - r * 0.75} ${y - r * 0.15} Z`),
    ...landmass(`M ${x + r * 0.1} ${y - r * 0.6} Q ${x + r * 0.5} ${y - r * 0.75} ${x + r * 0.78} ${y - r * 0.35} Q ${x + r * 0.55} ${y - r * 0.1} ${x + r * 0.45} ${y + r * 0.3} Q ${x + r * 0.3} ${y + r * 0.6} ${x + r * 0.15} ${y + r * 0.2} Q ${x + r * 0.02} ${y - r * 0.2} ${x + r * 0.1} ${y - r * 0.6} Z`),
  ];
}
const landmass = (d: string): Shape[] => [{ ...sketch.path(d, 0.5), color: GREEN, width: 5, fast: 1.5 }, sketch.fill(d, GREEN, 10, -41)];

// Rollo de pergamino abierto.
export function scroll(x: number, y: number, w: number, h: number): Shape[] {
  const l = x - w / 2;
  const r = x + w / 2;
  return [
    { ...sketch.path(`M ${l} ${y - h / 2} L ${r} ${y - h / 2} M ${l} ${y + h / 2} L ${r} ${y + h / 2}`, 0.5), color: INK, width: 6 },
    { ...sketch.ellipse(l, y, 34, h + 20, 0.4), color: BROWN, width: 6 },
    { ...sketch.ellipse(r, y, 34, h + 20, 0.4), color: BROWN, width: 6 },
    sketch.fill(`M ${l} ${y - h / 2} L ${r} ${y - h / 2} L ${r} ${y + h / 2} L ${l} ${y + h / 2} Z`, SAND, 16, -41),
  ];
}

// ---------- Episodio 2: animales y objetos ----------
export const CLAY = '#B5653A';

// Oveja (pies en 0,0; mira a la derecha; flip = -1 para la izquierda).
export function sheep(x: number, y: number, s = 1, flip = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s, flip);
  let wool = '';
  const N = 11;
  for (let k = 0; k <= N; k++) {
    const a = (Math.PI * 2 * k) / N;
    const px = Math.cos(a) * 62;
    const py = -62 + Math.sin(a) * 36;
    if (k === 0) wool = `M ${px.toFixed(1)} ${py.toFixed(1)}`;
    else {
      const am = (Math.PI * 2 * (k - 0.5)) / N;
      wool += ` Q ${(Math.cos(am) * 84).toFixed(1)} ${(-62 + Math.sin(am) * 52).toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`;
    }
  }
  const head = 'M 52 -84 Q 80 -96 96 -76 Q 100 -60 84 -56 Q 62 -54 52 -66 Z';
  return [
    { ...plain(P('M -36 -32 L -38 0 M -14 -28 L -15 0 M 18 -28 L 19 0 M 38 -32 L 41 0'), 2), width: W(s, 6), color: INK },
    { ...sketch.path(P(wool), 0.4), width: W(s, 5.5), color: INK },
    { ...sketch.path(P(head), 0.3), width: W(s, 5), color: INK, fast: 2 },
    sketch.fill(P(head), INK, Math.max(3, 4 * s), 30),
    { ...plain(P('M 60 -86 Q 52 -100 44 -94'), 3), width: W(s, 5), color: INK },
    sketch.fill(P(wool + ' Z'), '#D9D6CF', Math.max(6, 12 * s), -41),
  ];
}

// Lobo (pies en 0,0; mira a la derecha; flip = -1 para la izquierda).
export function wolf(x: number, y: number, s = 1, flip = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s, flip);
  const body = 'M -70 -62 Q -10 -82 46 -68 Q 62 -42 46 -32 Q -10 -26 -60 -34 Q -80 -44 -70 -62 Z';
  const head = 'M 40 -66 L 56 -100 L 66 -80 L 76 -104 L 82 -78 Q 106 -72 128 -60 L 102 -50 Q 76 -42 50 -46 Z';
  return [
    { ...sketch.path(P(body), 0.5), width: W(s, 6), color: INK },
    { ...sketch.path(P(head), 0.4), width: W(s, 6), color: INK },
    { ...plain(P('M 36 -34 L 42 0 M 20 -31 L 16 0 M -40 -32 L -46 0 M -56 -36 L -64 0'), 2), width: W(s, 6), color: INK },
    { ...sketch.path(P('M -68 -56 Q -104 -50 -116 -20'), 0.4), width: W(s, 7), color: INK, fast: 2 },
    { ...plain(P('M 104 -52 L 108 -45 L 112 -53 L 116 -47 L 120 -55'), 3), width: W(s, 3), color: INK },
    dot(x + flip * 80 * s, y - 72 * s, W(s, 8)),
    sketch.fill(P(body), GREY, Math.max(5, 9 * s), -41),
    sketch.fill(P(head), GREY, Math.max(4, 7 * s), 41),
    { ...dot(x + flip * 80 * s, y - 72 * s, W(s, 7)), color: RED },
  ];
}

export function bread(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  const loaf = 'M -90 0 Q -96 -58 0 -62 Q 96 -58 90 0 Q 0 14 -90 0 Z';
  return [
    { ...sketch.path(P(loaf), 0.5), width: 6, color: INK },
    { ...plain(P('M -46 -46 L -30 -22 M -8 -52 L 8 -26 M 30 -48 L 46 -24'), 3), width: 5, color: BROWN },
    sketch.fill(P(loaf), SAND, 9, -41),
  ];
}

export function jar(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  const body = 'M -18 -120 Q -14 -96 -42 -76 Q -66 -36 -38 0 L 38 0 Q 66 -36 42 -76 Q 14 -96 18 -120 Z';
  return [
    { ...sketch.path(P(body), 0.5), width: 6, color: INK },
    { ...plain(P('M -26 -124 L 26 -124'), 2), width: 8, color: INK },
    { ...sketch.path(P('M -30 -86 Q -74 -98 -48 -116 M 30 -86 Q 74 -98 48 -116'), 0.4), width: 6, color: INK },
    { ...plain(P('M -44 -50 Q 0 -40 44 -50'), 3), width: 4, color: INK },
    sketch.fill(P(body), CLAY, 9, -41),
  ];
}

// Gran cruz roja (✗).
export function bigX(x: number, y: number, r: number): Shape[] {
  return [
    { ...sketch.line(x - r, y - r, x + r, y + r, 0.6), color: RED, width: 11 },
    { ...sketch.line(x + r, y - r, x - r, y + r, 0.6), color: RED, width: 11 },
  ];
}

// Libro abierto (centro del lomo arriba en x,y).
export function book(x: number, y: number, w: number, h: number, cover = RED): Shape[] {
  const half = w / 2;
  const left = `M ${x} ${y} Q ${x - half / 2} ${y - 26} ${x - half} ${y - 10} L ${x - half} ${y + h - 10} Q ${x - half / 2} ${y + h - 26} ${x} ${y + h} Z`;
  const right = `M ${x} ${y} Q ${x + half / 2} ${y - 26} ${x + half} ${y - 10} L ${x + half} ${y + h - 10} Q ${x + half / 2} ${y + h - 26} ${x} ${y + h} Z`;
  let lines = '';
  for (let k = 1; k <= 5; k++) {
    const yy = y + (h * k) / 7;
    lines += `M ${x - half + 26} ${yy - 4} L ${x - 24} ${yy + 4} M ${x + 24} ${yy + 4} L ${x + half - 26} ${yy - 4} `;
  }
  return [
    { ...sketch.path(`M ${x - half - 12} ${y - 6} L ${x - half - 12} ${y + h + 4} Q ${x} ${y + h + 26} ${x + half + 12} ${y + h + 4} L ${x + half + 12} ${y - 6}`, 0.4), width: 7, color: cover },
    { ...sketch.path(left, 0.4), width: 6, color: INK },
    { ...sketch.path(right, 0.4), width: 6, color: INK },
    { ...plain(lines.trim(), 4), width: 3.5, color: GREY },
  ];
}

// Carta con esquina doblada y sello de cera.
export function letter(x: number, y: number, w: number, h: number): Shape[] {
  const l = x - w / 2;
  const r = x + w / 2;
  const t = y - h / 2;
  const b = y + h / 2;
  const sheet = `M ${l} ${t} L ${r - 50} ${t} L ${r} ${t + 50} L ${r} ${b} L ${l} ${b} Z`;
  return [
    { ...sketch.path(sheet, 0.5), width: 6, color: INK },
    { ...plain(`M ${r - 50} ${t} L ${r - 50} ${t + 50} L ${r} ${t + 50}`, 3), width: 5, color: INK },
    sketch.fill(sheet, SAND, 22, -41),
    { ...sketch.circle(r - 40, b - 40, 22, 0.3), width: 6, color: RED },
    sketch.fill(`M ${r - 56} ${b - 56} L ${r - 24} ${b - 56} L ${r - 24} ${b - 24} L ${r - 56} ${b - 24} Z`, RED, 5, -41),
  ];
}

// Globo de diálogo con cola hacia (tx, ty).
export function bubble(x: number, y: number, w: number, h: number, tx: number, ty: number): Shape[] {
  const l = x - w / 2;
  const r = x + w / 2;
  const t = y - h / 2;
  const b = y + h / 2;
  const k = 26;
  const d = `M ${l + k} ${t} L ${r - k} ${t} Q ${r} ${t} ${r} ${t + k} L ${r} ${b - k} Q ${r} ${b} ${r - k} ${b} L ${x + 30} ${b} L ${tx} ${ty} L ${x - 10} ${b} L ${l + k} ${b} Q ${l} ${b} ${l} ${b - k} L ${l} ${t + k} Q ${l} ${t} ${l + k} ${t} Z`;
  return [{ ...sketch.path(d, 0.4), width: 5, color: INK }];
}

// Pila de libros.
export function bookStack(x: number, y: number, colors = [PURPLE, TEAL, GOLD]): Shape[] {
  const out: Shape[] = [];
  colors.forEach((c, i) => {
    const w = 260 - i * 30;
    const off = (i % 2 ? 18 : -14);
    const yy = y - i * 56;
    const d = `M ${x - w / 2 + off} ${yy - 52} L ${x + w / 2 + off} ${yy - 52} L ${x + w / 2 + off} ${yy} L ${x - w / 2 + off} ${yy} Z`;
    out.push({ ...sketch.path(d, 0.4), width: 6, color: INK }, sketch.fill(d, c, 10, -41), { ...plain(`M ${x - w / 2 + off + 20} ${yy - 26} L ${x + w / 2 + off - 20} ${yy - 26}`, 3), width: 3, color: '#FFFFFF' });
  });
  return out;
}

// Ángel con alas y trompeta (pies en 0,0).
export function angel(x: number, y: number, s: number): Shape[] {
  const P = (d: string, f = 1) => tf(d, x, y, s, f);
  const wing = 'M -20 -130 Q -60 -204 -150 -218 Q -182 -210 -166 -188 Q -194 -176 -170 -156 Q -192 -140 -164 -126 Q -176 -104 -142 -100 Q -100 -94 -24 -108 Z';
  const out: Shape[] = [];
  for (const f of [1, -1]) {
    out.push({ ...sketch.path(P(wing, f), 0.4), width: W(s, 5), color: INK });
    out.push({ ...plain(P('M -40 -124 Q -100 -160 -158 -168 M -44 -114 Q -100 -128 -150 -132', f), 3), width: W(s, 3), color: GREY });
    out.push(sketch.fill(P(wing, f), '#EBC877', Math.max(5, 8 * s), -41));
  }
  out.push(...person(x, y, { s, hair: 'long', beard: false, robe: null, sash: GOLD, belt: null, pose: ['raised', 'open'], hairColor: '#C79A3A' }));
  // trompeta en la mano levantada
  out.push({ ...sketch.path(P('M -66 -192 L -150 -262 M -150 -262 L -178 -268 L -160 -240 Z'), 0.3), width: W(s, 6), color: GOLD });
  return out;
}

// ---------- Episodio 3 ----------
export const WEED = '#4F6B3A';

// Espiga de trigo (base en x,y).
export function wheat(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  let grains = '';
  for (let k = 0; k < 5; k++) {
    const gy = -150 - k * 16;
    grains += `M 0 ${gy} Q -16 ${gy - 6} -14 ${gy - 20} M 0 ${gy} Q 16 ${gy - 6} 14 ${gy - 20} `;
  }
  return [
    { ...plain(P('M 0 0 Q 6 -80 0 -150 L 0 -238'), 2), width: W(s, 5), color: '#B08A2E' },
    { ...plain(P(grains.trim() + ' M 0 -232 L 0 -250'), 3), width: W(s, 6), color: GOLD },
    { ...plain(P('M 2 -60 Q 24 -80 30 -110'), 3), width: W(s, 4), color: '#B08A2E' },
  ];
}

// Cizaña (mala hierba oscura).
export function tare(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  return [
    { ...plain(P('M 0 0 L -8 -60 L 6 -110 L -4 -170 M 0 -40 L -30 -80 M 2 -90 L 30 -126 M -4 -140 L -28 -176'), 2), width: W(s, 5), color: WEED },
    { ...plain(P('M -4 -170 Q -14 -186 -4 -196 Q 6 -186 -4 -170'), 3), width: W(s, 5), color: '#2F3A24' },
  ];
}

export function moon(x: number, y: number, r: number): Shape[] {
  const d = `M ${x} ${y - r} Q ${x - r * 1.5} ${y} ${x} ${y + r} Q ${x - r * 0.7} ${y} ${x} ${y - r} Z`;
  let stars = '';
  for (const [sx, sy] of [[-180, -40], [-90, 70], [120, -60], [190, 40], [60, 110]]) stars += `M ${x + sx - 10} ${y + sy} L ${x + sx + 10} ${y + sy} M ${x + sx} ${y + sy - 10} L ${x + sx} ${y + sy + 10} `;
  return [
    { ...sketch.path(d, 0.4), width: 6, color: GOLD },
    sketch.fill(d, GOLD, 7, -41),
    { ...plain(stars.trim(), 4), width: 4, color: GOLD },
  ];
}

// Tablas de la ley.
export function tablets(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  const one = (ox: number) => `M ${ox - 60} 0 L ${ox - 60} -120 Q ${ox - 60} -170 ${ox} -170 Q ${ox + 60} -170 ${ox + 60} -120 L ${ox + 60} 0 Z`;
  let lines = '';
  for (const ox of [-64, 64]) for (let k = 0; k < 5; k++) lines += `M ${ox - 36} ${-130 + k * 24} L ${ox + 36} ${-130 + k * 24} `;
  return [
    { ...sketch.path(P(one(-64)), 0.4), width: 6, color: INK },
    { ...sketch.path(P(one(64)), 0.4), width: 6, color: INK },
    { ...plain(P(lines.trim()), 4), width: 4, color: GREY },
    sketch.fill(P(one(-64)), '#BDB4A6', 12, -41),
    sketch.fill(P(one(64)), '#BDB4A6', 12, -41),
  ];
}

// Escudo.
export function shield(x: number, y: number, s = 1, color = BLUE): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  const d = 'M 0 -170 Q 80 -130 140 -140 Q 150 20 0 120 Q -150 20 -140 -140 Q -80 -130 0 -170 Z';
  return [{ ...sketch.path(P(d), 0.4), width: 8, color: INK }, sketch.fill(P(d), color, 14, -41)];
}

// Puerta entreabierta.
export function door(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  return [
    { ...sketch.path(P('M -80 0 L -80 -300 L 80 -300 L 80 0'), 0.4), width: 7, color: INK },
    { ...sketch.path(P('M -80 0 L -20 -20 L -20 -280 L -80 -300'), 0.4), width: 6, color: INK },
    sketch.fill(P('M -80 0 L -20 -20 L -20 -280 L -80 -300 Z'), BROWN, 9, -41),
    sketch.fill(P('M -20 -20 L 80 0 L 80 -300 L -20 -280 Z'), '#2E2E2E', 10, 30),
    { ...sketch.circle(x - 34 * s, y - 150 * s, 6 * s, 0.2), width: 5, color: GOLD },
  ];
}

// Candelero de oro (lit = llama encendida, dim = débil).
export function lampstand(x: number, y: number, s = 1, flame: 'lit' | 'dim' = 'lit'): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  const out: Shape[] = [
    { ...plain(P('M -40 0 L 40 0 M -24 0 Q 0 -20 24 0 M 0 -14 L 0 -150 M -28 -150 L 28 -150'), 2), width: W(s, 7), color: '#B08A2E' },
  ];
  const f = 'M 0 -160 Q -22 -190 0 -232 Q 22 -190 0 -160 Z';
  if (flame === 'lit') out.push({ ...sketch.path(P(f), 0.3), width: W(s, 5), color: RED }, sketch.fill(P(f), GOLD, 5, 20));
  else out.push({ ...plain(P('M 0 -160 Q -8 -176 0 -186 Q 8 -176 0 -160 M -6 -196 Q -14 -214 -2 -230 M 8 -200 Q 14 -216 6 -232'), 3), width: W(s, 4), color: GREY });
  return out;
}

// Lápida.
export function tombstone(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  const d = 'M -60 0 L -60 -120 Q -60 -180 0 -180 Q 60 -180 60 -120 L 60 0 Z';
  return [
    { ...sketch.path(P(d), 0.4), width: 6, color: INK },
    { ...plain(P('M -34 -110 L 34 -110 M -26 -84 L 26 -84 M -30 -58 L 30 -58'), 3), width: 4, color: GREY },
    sketch.fill(P(d), '#A9ADB3', 11, -41),
    { ...plain(P('M -90 2 L 90 2'), 2), width: 6, color: BROWN },
  ];
}
