// «La Gran Apostasía» — Episodio 4: La persecución (Talmage, cap. IV).
// Talmage distingue entre el pueblo judío y el sistema que se opuso a la Iglesia:
// Jesús, sus apóstoles y los primeros discípulos eran judíos. El guion lo deja claro.
// Citas: Reina-Valera 1909 (dominio público), ortografía actualizada.
import { Board, sketch, plain, type Shape } from './engine';
import {
  INK, RED, BLUE, GOLD, BROWN, SEA, GREY, SAND,
  arrow, bigX, bubble, bust, christ, cloud, person, rays, sheep, tombstone, wolf, tf,
} from './doodles';
import { VARIETY, buildScenes, type Cue } from './scenes';
import w1 from '../../public/audio/ga04/s1.words.json';
import w2 from '../../public/audio/ga04/s2.words.json';
import w3 from '../../public/audio/ga04/s3.words.json';
import w4 from '../../public/audio/ga04/s4.words.json';
import w5 from '../../public/audio/ga04/s5.words.json';
import w6 from '../../public/audio/ga04/s6.words.json';
import w7 from '../../public/audio/ga04/s7.words.json';

const STONE = '#A9ADB3';

function temple(cx: number, top: number, w: number, h: number): Shape[] {
  const l = cx - w / 2;
  const r = cx + w / 2;
  const ent = top + h * 0.26;
  const base = top + h;
  const roof = `M ${l - 20} ${ent} L ${cx} ${top} L ${r + 20} ${ent} Z`;
  const out: Shape[] = [sketch.path(roof, 0.5), sketch.path(`M ${l} ${ent} L ${r} ${ent} L ${r} ${ent + 44} L ${l} ${ent + 44} Z`, 0.5)];
  for (let k = 0; k < 4; k++) {
    const x = l + (w * (k + 0.5)) / 4;
    out.push(sketch.path(`M ${x - 22} ${ent + 44} L ${x - 22} ${base - 22} M ${x + 22} ${ent + 44} L ${x + 22} ${base - 22}`, 0.5));
  }
  out.push(sketch.path(`M ${l - 30} ${base - 22} L ${r + 30} ${base - 22} L ${r + 30} ${base} L ${l - 30} ${base} Z`, 0.5));
  out.push(sketch.fill(roof, '#C9A27A', 14, -41));
  return out;
}

// Rejas de cárcel.
function bars(l: number, t: number, r: number, b: number): Shape[] {
  let d = '';
  for (let x = l + 50; x < r; x += 70) d += `M ${x} ${t} L ${x} ${b} `;
  return [
    { ...sketch.path(`M ${l} ${t} L ${r} ${t} L ${r} ${b} L ${l} ${b} Z`, 0.4), width: 9, color: INK },
    { ...plain(d.trim(), 3), width: 8, color: '#4A4A4A' },
    { ...plain(`M ${l} ${t + 40} L ${r} ${t + 40} M ${l} ${b - 40} L ${r} ${b - 40}`, 3), width: 8, color: '#4A4A4A' },
  ];
}

function stones(x: number, y: number): Shape[] {
  const out: Shape[] = [];
  for (const [dx, dy, r] of [[-60, 10, 16], [-20, 24, 12], [30, 14, 18], [70, 26, 11], [-90, 30, 10]] as const) {
    out.push({ ...sketch.circle(x + dx, y + dy, r, 0.4), width: 5, color: INK }, sketch.fill(`M ${x + dx - r * 0.7} ${y + dy - r * 0.7} L ${x + dx + r * 0.7} ${y + dy - r * 0.7} L ${x + dx + r * 0.7} ${y + dy + r * 0.7} L ${x + dx - r * 0.7} ${y + dy + r * 0.7} Z`, STONE, 5, -41));
  }
  return out;
}

function sword(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  const blade = 'M -8 -40 L -8 -220 L 0 -250 L 8 -220 L 8 -40 Z';
  return [
    { ...sketch.path(P(blade), 0.3), width: 5, color: INK },
    sketch.fill(P(blade), '#C9CDD2', 5, 80),
    { ...plain(P('M -40 -40 L 40 -40 M 0 -40 L 0 0'), 2), width: 9, color: BROWN },
  ];
}

// Báculo de pastor.
const crook = (x: number, y: number, s = 1): Shape => ({ ...plain(tf('M 0 0 L 0 -230 Q 0 -270 30 -270 Q 56 -270 56 -244', x, y, s), 2), width: 7, color: BROWN });

// Murallas de Jerusalén con torres.
function walls(l: number, base: number, r: number): Shape[] {
  const top = base - 180;
  let d = `M ${l} ${base} L ${l} ${top}`;
  for (let x = l; x < r; x += 60) d += ` L ${x + 20} ${top} L ${x + 20} ${top - 26} L ${x + 40} ${top - 26} L ${x + 40} ${top} L ${x + 60} ${top}`;
  d += ` L ${r} ${base}`;
  const out: Shape[] = [{ ...sketch.path(d, 0.4), width: 7, color: INK }];
  const tower = (tx: number) => `M ${tx - 50} ${top} L ${tx - 50} ${top - 120} L ${tx + 50} ${top - 120} L ${tx + 50} ${top}`;
  out.push({ ...sketch.path(tower(l + 90), 0.4), width: 7, color: INK }, { ...sketch.path(tower(r - 90), 0.4), width: 7, color: INK });
  out.push({ ...sketch.path(`M ${(l + r) / 2 - 60} ${top - 60} Q ${(l + r) / 2} ${top - 170} ${(l + r) / 2 + 60} ${top - 60} Z`, 0.4), width: 6, color: INK });
  out.push(sketch.fill(`M ${l} ${base} L ${l} ${top} L ${r} ${top} L ${r} ${base} Z`, SAND, 16, -41));
  out.push(sketch.fill(`M ${(l + r) / 2 - 60} ${top - 60} Q ${(l + r) / 2} ${top - 170} ${(l + r) / 2 + 60} ${top - 60} Z`, GOLD, 8, -41));
  return out;
}

function flames(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  const f = 'M -40 0 Q -60 -60 -20 -110 Q -16 -70 0 -60 Q 10 -120 40 -150 Q 36 -90 60 -60 Q 70 -20 40 0 Z';
  return [{ ...sketch.path(P(f), 0.4), width: 6, color: RED }, sketch.fill(P(f), '#E8762B', 7, 20)];
}

function colosseum(cx: number, base: number, w: number): Shape[] {
  const l = cx - w / 2;
  const r = cx + w / 2;
  const out: Shape[] = [
    { ...sketch.path(`M ${l} ${base} L ${l} ${base - 300} Q ${cx} ${base - 360} ${r} ${base - 300} L ${r} ${base}`, 0.4), width: 7, color: INK },
    { ...sketch.path(`M ${l} ${base - 100} Q ${cx} ${base - 140} ${r} ${base - 100} M ${l} ${base - 200} Q ${cx} ${base - 245} ${r} ${base - 200}`, 0.4), width: 5, color: INK },
  ];
  let arches = '';
  for (const [yb, n] of [[base, 7], [base - 100, 7], [base - 200, 7]] as const) {
    for (let k = 0; k < n; k++) {
      const ax = l + 30 + (k * (w - 60)) / (n - 1);
      const lift = Math.sin((Math.PI * (ax - l)) / w) * 40;
      arches += `M ${ax - 20} ${yb - lift * (yb === base ? 0 : 1)} L ${ax - 20} ${yb - 60 - lift} Q ${ax} ${yb - 86 - lift} ${ax + 20} ${yb - 60 - lift} L ${ax + 20} ${yb - lift * (yb === base ? 0 : 1)} `;
    }
  }
  out.push({ ...plain(arches.trim(), 4), width: 4, color: INK });
  out.push(sketch.fill(`M ${l} ${base} L ${l} ${base - 300} Q ${cx} ${base - 360} ${r} ${base - 300} L ${r} ${base} Z`, '#D9B36C', 18, -41));
  return out;
}

// ---------------- Escena 1: el gancho ----------------
function scene1(c: Cue) {
  const b = new Board(75);
  b.writeCentered(0, 'LA GRAN APOSTASÍA', 270, 104, RED, 0.9)
    .draw(0, [sketch.line(110, 300, 970, 294, 0.8)], RED, 8, 140)
    .writeCentered(0, 'Episodio 4 · La persecución', 380, 52, INK, 0.55)
    .drawGroup(c('iglesia'), temple(540, 720, 420, 420), INK, 7, 14)
    .write(0, 'IGLESIA', 445, 865, 44, INK, 0.7)
    .draw(c('fuera'), [
      ...arrow(80, 760, 290, 880, RED, 26, 0.05), ...arrow(1000, 760, 790, 880, RED, 26, -0.05),
      ...arrow(80, 1300, 290, 1150, RED, 26, -0.05), ...arrow(1000, 1300, 790, 1150, RED, 26, 0.05),
    ], RED, 7, 200)
    .writeCentered(c('persecución'), 'Persecución', 1420, 96, RED, 0.8);
  return b;
}

// ---------------- Escena 2: «también a vosotros perseguirán» ----------------
function scene2(c: Cue) {
  const b = new Board(85);
  b.draw(c('jesús'), christ(300, 1400, 2.1, ['down', 'open']), INK, 7, 130)
    .draw(c('si'), bubble(600, 640, 900, 250, 470, 860), INK, 5, 200)
    .write(0, '«Si a mí me han perseguido,', 190, 610, 52, INK, 0.5)
    .write(0, 'también a vosotros perseguirán»', 180, 690, 52, RED, 0.5)
    .write(0, 'Juan 15:20', 760, 1300, 44, GREY, 0.5);
  return b;
}

// ---------------- Escena 3: los apóstoles encarcelados ----------------
function scene3(c: Cue) {
  const b = new Board(80);
  b.writeCentered(c('jesús'), 'Jesús y sus apóstoles', 240, 70, BLUE, 0.6)
    .writeCentered(0, 'eran judíos', 330, 70, BLUE, 0.6)
    .writeCentered(c('líderes'), 'Muchos líderes religiosos', 480, 54, INK, 0.5)
    .writeCentered(c('amenaza'), 'la vieron como una amenaza', 560, 54, RED, 0.5);
  const inmates: Shape[][] = [
    person(400, 1290, { s: 1.0, ...VARIETY[0], robe: VARIETY[0]!.robe, pose: 'down', mood: 'worried' }),
    person(560, 1290, { s: 1.0, ...VARIETY[3], robe: VARIETY[3]!.robe, pose: 'down', mood: 'worried' }),
    person(720, 1290, { s: 1.0, ...VARIETY[1], robe: VARIETY[1]!.robe, pose: 'down', mood: 'worried' }),
  ];
  let first = true;
  for (const p of inmates) {
    b.drawGroup(first ? c('apóstoles', 2) : 0, p, INK, 5, 7);
    first = false;
  }
  b.draw(c('encarcelados'), bars(270, 920, 850, 1330), INK, 8, 220).writeCentered(0, 'Hechos 5:18', 1420, 44, GREY, 0.5);
  return b;
}

// ---------------- Escena 4: Esteban, Jacobo y Pedro ----------------
function scene4(c: Cue) {
  const b = new Board(80);
  b.draw(c('esteban'), [...person(180, 900, { s: 1.1, hair: 'short', beard: false, robe: SEA, pose: 'raised', hairColor: '#4A2C14' }), ...stones(180, 900)], INK, 6, 140)
    .write(0, 'Esteban', 80, 1010, 50, INK, 0.6)
    .write(0, 'Hechos 7', 90, 1070, 38, GREY, 0.5)
    .draw(c('herodes'), [...tombstone(540, 900, 0.9), ...sword(640, 920, 0.8)], INK, 6, 160)
    .write(0, 'Jacobo', 470, 1010, 50, INK, 0.6)
    .write(0, 'Hechos 12:2', 450, 1070, 38, GREY, 0.5)
    .draw(c('pedro'), [...bars(790, 640, 1010, 900)], INK, 7, 220)
    .draw(c('milagro', 1, 0.6), [rays(900, 770, 150, 200, 12)], GOLD, 6, 220)
    .write(0, 'Pedro', 840, 1010, 50, INK, 0.6)
    .write(0, 'Hechos 12:7-10', 790, 1070, 38, GREY, 0.5)
    .drawGroup(0, person(900, 1450, { s: 1.0, hair: 'grey', beard: true, robe: BLUE, pose: 'open' }), INK, 5, 10)
    .draw(0, arrow(900, 1080, 900, 1180, GOLD, 24), GOLD, 7, 200);
  return b;
}

// ---------------- Escena 5: sin pastores, los lobos entran ----------------
function scene5(c: Cue) {
  const b = new Board(80);
  b.writeCentered(c('golpes'), 'Contra los líderes', 240, 76, INK, 0.6);
  const shepherds: Shape[][] = [];
  for (let k = 0; k < 3; k++) shepherds.push([...person(260 + k * 280, 720, { s: 1.0, ...VARIETY[k], robe: VARIETY[k]!.robe, pose: 'down' }), crook(320 + k * 280, 720)]);
  let first = true;
  for (const p of shepherds) {
    b.drawGroup(first ? c('líderes') : 0, p, INK, 5, 7);
    first = false;
  }
  b.draw(c('caían'), [...bigX(260, 620, 80), ...bigX(540, 620, 80), ...bigX(820, 620, 80)], RED, 11, 220)
    .write(0, 'Pastores', 420, 830, 52, BROWN, 0.6);
  const flock: Shape[][] = [sheep(220, 1200, 0.9), sheep(420, 1240, 0.95), sheep(860, 1220, 0.9), sheep(320, 1400, 1)];
  first = true;
  for (const s of flock) {
    b.drawGroup(first ? c('pastores') : 0, s, INK, 5, 5);
    first = false;
  }
  b.draw(c('lobos'), wolf(680, 1400, 1.25, -1), INK, 6, 160)
    .writeCentered(c('cambiar'), 'Cambian la doctrina', 1540, 60, RED, 0.6);
  return b;
}

// ---------------- Escena 6: Jerusalén, año 70 ----------------
function scene6(c: Cue) {
  const b = new Board(80);
  b.writeCentered(c('jesús'), 'Jerusalén, año 70 d.C.', 230, 76, INK, 0.6)
    .draw(c('destrucción'), walls(80, 820, 640), INK, 7, 200)
    .write(0, 'Lucas 21:20-21', 120, 900, 40, GREY, 0.5);
  const river = 'M 760 420 Q 720 600 780 780 Q 830 960 770 1140 Q 720 1300 780 1480';
  b.draw(c('cristianos'), [{ ...sketch.path(river, 0.4), color: SEA, width: 9 }, { ...sketch.path('M 820 420 Q 780 600 840 780 Q 890 960 830 1140 Q 780 1300 840 1480', 0.4), color: SEA, width: 5 }], SEA, 7, 220)
    .write(0, 'Jordán', 850, 640, 48, SEA, 0.6);
  let first = true;
  for (let k = 0; k < 3; k++) {
    b.drawGroup(first ? c('huyeron') : 0, person(940, 1180 + k * 150, { s: 0.6, ...VARIETY[k + 2], robe: VARIETY[k + 2]!.robe, pose: 'down' }), INK, 4, 5);
    first = false;
  }
  b.draw(0, arrow(330, 1100, 900, 1120, BLUE, 28, -0.12), BLUE, 7, 200)
    .draw(c('cayera'), [...flames(220, 640, 1.2), ...flames(480, 640, 1.0), ...cloud(360, 420, 0.9, GREY, '#4A4A4A')], RED, 6, 200);
  return b;
}

// ---------------- Escena 7: Roma ----------------
function scene7(c: Cue) {
  const b = new Board(80);
  b.draw(c('persecución'), [...cloud(260, 420, 1.1, INK, '#4A4A4A'), ...cloud(820, 380, 0.9, INK, '#4A4A4A')], INK, 6, 220)
    .draw(c('imperio'), colosseum(540, 1150, 760), INK, 6, 200)
    .writeCentered(c('próximo'), 'Próximo episodio:', 1330, 60, INK, 0.6)
    .writeCentered(c('romano'), 'Roma contra', 1450, 96, RED, 0.7)
    .writeCentered(0, 'los cristianos', 1560, 96, RED, 0.7);
  return b;
}

export const SCENES = buildScenes('ga04', [
  ['s1', w1, scene1],
  ['s2', w2, scene2],
  ['s3', w3, scene3],
  ['s4', w4, scene4],
  ['s5', w5, scene5],
  ['s6', w6, scene6],
  ['s7', w7, scene7],
]);

export const GA04_DURATION = SCENES.reduce((a, s) => a + s.dur, 0);
