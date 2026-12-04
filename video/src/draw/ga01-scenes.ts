// «La Gran Apostasía» — Episodio 1: La Iglesia que Cristo organizó.
// Cada escena tiene su propio audio (public/audio/ga01/sN.wav) y su pizarra.
import { Board, sketch, plain, type Shape } from './engine';
import {
  INK, RED, BLUE, GOLD, GREEN, BROWN, SEA, GREY, SAND, PURPLE, TEAL,
  arrow, boat, bust, christ, cloud, globe, hills, palm, person, rays, sea, sun, scroll,
} from './doodles';
import w1 from '../../public/audio/ga01/s1.words.json';
import w2 from '../../public/audio/ga01/s2.words.json';
import w3 from '../../public/audio/ga01/s3.words.json';
import w4 from '../../public/audio/ga01/s4.words.json';
import w5 from '../../public/audio/ga01/s5.words.json';
import w6 from '../../public/audio/ga01/s6.words.json';
import w7 from '../../public/audio/ga01/s7.words.json';

export const FPS = 30;
export const LEAD = 8; // fotogramas antes de que empiece la voz
export const TAIL = 14; // pausa tras la voz, antes de borrar
export const ERASE = 16; // duración del borrado
export const END_HOLD = 150; // tarjeta final (última escena)

export type Words = { words: string[]; start: number[]; end: number[] };
export type Scene = { id: string; audio: string; words: Words; board: Board; dur: number; erase: boolean };

const norm = (w: string) => w.toLowerCase().replace(/[«»¿?¡!.,;:]/g, '');

// Fotograma (local a la escena) en que empieza una palabra; n = enésima aparición.
function cuer(words: Words) {
  return (word: string, n = 1, lead = 0.2) => {
    let seen = 0;
    const i = words.words.findIndex((w) => norm(w) === word && ++seen === n);
    if (i < 0) throw new Error(`Palabra no encontrada: ${word}`);
    return Math.max(0, LEAD + Math.round((words.start[i] - lead) * FPS));
  };
}

const VARIETY: Array<Parameters<typeof bust>[3]> = [
  { hair: 'grey', beard: true, robe: BLUE },
  { hair: 'short', beard: true, robe: TEAL, hairColor: '#3B2414' },
  { hair: 'short', beard: false, robe: PURPLE, hairColor: '#6B3E1E' },
  { hair: 'long', beard: true, robe: BROWN, hairColor: '#2E1C10' },
  { hair: 'short', beard: true, robe: GREEN, hairColor: '#8A5A2B' },
  { hair: 'grey', beard: true, robe: SEA },
];

// ---------------- Escena 1: el gancho ----------------
function scene1(c: ReturnType<typeof cuer>) {
  const b = new Board(70);
  b.writeCentered(0, 'LA GRAN APOSTASÍA', 270, 104, RED, 0.9)
    .draw(0, [sketch.line(110, 300, 970, 294, 0.8)], RED, 8, 140)
    .writeCentered(0, 'Episodio 1 · La Iglesia de Cristo', 380, 54, INK, 0.6)
    .draw(c('iglesia'), [sketch.path('M 60 1330 Q 300 1300 540 1320 Q 800 1340 1020 1310', 0.6)], BROWN, 7, 150)
    .draw(0, christ(420, 1320, 2.6, 'open'), INK, 7, 110)
    .draw(0, [rays(420, 1320 - 160 * 2.6, 78, 118, 9, Math.PI * 1.08, Math.PI * 1.92)], GOLD, 6, 150)
    .write(c('jesucristo'), '?', 790, 1120, 330, RED, 3)
    .draw(c('volver'), arrow(930, 1450, 200, 1450, BLUE, 32, -0.12), BLUE, 7, 140)
    .writeCentered(0, 'Año 30 d.C.', 1560, 68, BLUE, 1);
  return b;
}

// ---------------- Escena 2: Galilea, los Doce ----------------
function scene2(c: ReturnType<typeof cuer>) {
  const b = new Board(80);
  b.writeCentered(c('alrededor'), 'Año 30 d.C. · Galilea', 230, 84, INK, 0.8)
    .draw(0, [sketch.line(180, 262, 900, 256, 0.8)], RED, 8, 160)
    .drawGroup(c('galilea'), [...hills(640), ...sun(910, 420, 46)], INK, 6, 12)
    .drawGroup(0, sea(660, 280), SEA, 5, 12)
    .drawGroup(0, boat(780, 860, 0.85), INK, 6, 10)
    .draw(c('jesús'), christ(190, 1520, 2.0, ['down', 'open']), INK, 7, 120);
  // Los Doce, en dos filas
  const twelve: Shape[][] = [];
  for (let k = 0; k < 6; k++) twelve.push(person(445 + k * 108, 1250, { s: 0.78, ...VARIETY[k % 6], robe: VARIETY[k % 6]!.robe, pose: 'down' }));
  for (let k = 0; k < 6; k++) twelve.push(person(420 + k * 116, 1540, { s: 0.92, ...VARIETY[(k + 3) % 6], robe: VARIETY[(k + 3) % 6]!.robe, pose: 'down' }));
  b.pause(0);
  let first = true;
  for (const f of twelve) {
    b.drawGroup(first ? c('doce') : 0, f, INK, 5, 8);
    first = false;
  }
  b.write(c('apóstoles'), '12 apóstoles', 600, 1015, 66, RED, 1.1).write(0, 'Marcos 3:14', 690, 1080, 42, GREY, 0.6);
  return b;
}

// ---------------- Escena 3: «Id por todo el mundo» ----------------
function scene3(c: ReturnType<typeof cuer>) {
  const b = new Board(80);
  b.draw(c('cielo'), [...cloud(230, 560, 1.0, SEA), ...cloud(860, 520, 0.9, SEA)], SEA, 6, 160)
    .draw(0, [sketch.path('M 40 1060 Q 540 840 1040 1060', 0.6), sketch.fill('M 40 1060 Q 540 840 1040 1060 Z', GREEN, 16, -30)], BROWN, 7, 160)
    .draw(c('señor'), christ(540, 952, 1.9, 'raised'), INK, 7, 120)
    .draw(0, [rays(540, 952 - 160 * 1.9, 62, 100, 12)], GOLD, 6, 160)
    .writeCentered(c('id'), '«Id por todo el mundo»', 250, 76, BLUE, 0.8)
    .writeCentered(0, 'Marcos 16:15', 330, 44, GREY, 0.6)
    .draw(c('mundo'), globe(540, 1360, 190), INK, 6, 160);
  const arrows: Shape[] = [];
  for (let k = 0; k < 6; k++) {
    const a = Math.PI * 0.08 + (Math.PI * 2 * k) / 6;
    arrows.push(...arrow(540 + Math.cos(a) * 205, 1360 + Math.sin(a) * 205, 540 + Math.cos(a) * 300, 1360 + Math.sin(a) * 270, RED, 22));
  }
  b.draw(c('predicad'), arrows, RED, 7, 120);
  return b;
}

// ---------------- Escena 4: Matías completa a los Doce ----------------
function scene4(c: ReturnType<typeof cuer>) {
  const b = new Board(80);
  const X = [180, 420, 660, 900];
  const Y = [720, 1040, 1360];
  const S = 1.45;
  b.writeCentered(0, 'El quórum de los Doce', 250, 84, INK, 0.7).writeCentered(0, 'Hechos 1', 330, 46, GREY, 0.6);
  // asiento vacío de Judas
  const cx = X[3]!;
  const cy = Y[2]! - 75;
  let dash = '';
  for (let k = 0; k < 16; k++) {
    const a1 = (Math.PI * 2 * k) / 16;
    const a2 = a1 + Math.PI / 16;
    dash += `M ${(cx + Math.cos(a1) * 118).toFixed(1)} ${(cy + Math.sin(a1) * 118).toFixed(1)} L ${(cx + Math.cos(a2) * 118).toFixed(1)} ${(cy + Math.sin(a2) * 118).toFixed(1)} `;
  }
  b.draw(c('judas'), [plain(dash.trim(), 3)], RED, 6, 120);
  let first = true;
  for (let r = 0; r < 3; r++)
    for (let k = 0; k < 4; k++) {
      if (r === 2 && k === 3) continue;
      const v = VARIETY[(r * 4 + k) % 6]!;
      b.drawGroup(first ? c('once') : 0, bust(X[k]!, Y[r]!, S, v), INK, 5, 6);
      first = false;
    }
  b.draw(c('matías'), bust(cx, Y[2]!, S, { hair: 'short', beard: true, robe: GOLD, hairColor: '#4A2C14' }), INK, 6, 110)
    .write(0, 'Matías', cx - 75, Y[2]! + 100, 54, GOLD, 1)
    .writeCentered(c('completo', 1, 0.6), '11 + 1 = 12', 1560, 96, RED, 1.2);
  return b;
}

// ---------------- Escena 5: la organización y el edificio ----------------
function scene5(c: ReturnType<typeof cuer>) {
  const b = new Board(80);
  const L = 300;
  const R = 780;
  b.write(c('apóstoles'), 'Apóstoles', L - 150, 240, 64, BLUE, 0.9)
    .write(c('profetas'), 'Profetas', R - 130, 240, 64, BLUE, 0.9)
    .write(c('setentas'), 'Setentas', L - 150, 350, 64, TEAL, 0.9)
    .write(c('obispos'), 'Obispos', R - 130, 350, 64, TEAL, 0.9)
    .write(c('élderes'), 'Élderes', L - 150, 460, 64, PURPLE, 0.9)
    .write(c('diáconos'), 'Diáconos', R - 130, 460, 64, PURPLE, 0.9);
  // edificio: frontón, columnas, base y cimiento
  const roof = 'M 120 830 L 540 640 L 960 830 Z';
  const cols: Shape[] = [];
  for (const x of [240, 430, 650, 840]) {
    cols.push(sketch.path(`M ${x - 32} 900 L ${x - 32} 1300 M ${x + 32} 900 L ${x + 32} 1300`, 0.5));
    cols.push({ ...plain(`M ${x - 46} 900 L ${x + 46} 900 M ${x - 46} 1300 L ${x + 46} 1300`, 2), width: 7 });
    cols.push({ ...plain(`M ${x - 10} 920 L ${x - 10} 1280 M ${x + 10} 920 L ${x + 10} 1280`, 3), width: 3, color: GREY });
  }
  b.draw(c('edificio'), [sketch.path(roof, 0.5), sketch.path('M 140 830 L 940 830 L 940 890 L 140 890 Z', 0.5), ...cols], INK, 7, 150)
    .draw(0, [sketch.fill(roof, '#C9A27A', 14, -41)], INK, 7, 150)
    .write(0, 'IGLESIA', 430, 875, 52, INK, 0.8)
    .draw(c('fundado'), [
      sketch.path('M 120 1300 L 960 1300 L 960 1440 L 120 1440 Z', 0.5),
      { ...plain('M 330 1300 L 330 1440 M 540 1300 L 540 1370 M 750 1370 L 750 1440 M 330 1370 L 960 1370', 3), width: 4 },
      sketch.fill('M 330 1300 L 960 1300 L 960 1440 L 330 1440 Z', GREY, 18, -41),
    ], INK, 7, 150)
    .write(c('apóstoles', 2), 'Apóstoles y profetas', 370, 1350, 50, INK, 0.8)
    .draw(c('jesucristo'), [sketch.path('M 120 1300 L 330 1300 L 330 1440 L 120 1440 Z', 0.4), sketch.fill('M 120 1300 L 330 1300 L 330 1440 L 120 1440 Z', GOLD, 8, -41)], INK, 8, 120)
    .write(0, 'Cristo', 150, 1390, 54, INK, 1)
    .writeCentered(c('piedra', 1, 0.6), 'La principal piedra del ángulo', 1540, 58, INK, 0.7)
    .writeCentered(0, 'Efesios 2:20', 1610, 42, GREY, 0.6);
  return b;
}

// ---------------- Escena 6: el evangelio se extiende ----------------
function scene6(c: ReturnType<typeof cuer>) {
  const b = new Board(80);
  const medi =
    'M 30 820 Q 150 740 300 770 Q 360 760 400 830 Q 450 900 520 970 Q 560 900 610 870 Q 650 910 670 970 Q 730 880 810 900 Q 890 880 970 900 Q 1010 950 1015 1010 Q 1005 1070 990 1130 Q 800 1150 650 1110 Q 520 1160 380 1110 Q 220 1080 30 1070 Z';
  b.writeCentered(c('iglesia'), 'La Iglesia crece', 230, 88, INK, 0.7)
    .draw(c('creció'), arrow(140, 330, 940, 300, GREEN, 30, 0.08), GREEN, 7, 160)
    .writeCentered(c('treinta'), 'Unos 30 años después', 430, 60, BLUE, 0.6)
    .draw(0, [sketch.path(medi, 0.5), sketch.fill(medi, SEA, 24, 90)], INK, 6, 200)
    .write(0, 'Mar Mediterráneo', 70, 990, 40, SEA, 0.5);
  const city = (x: number, y: number): Shape[] => [{ ...sketch.circle(x, y, 13, 0.3), width: 6 }, sketch.fill(`M ${x - 9} ${y - 9} L ${x + 9} ${y - 9} L ${x + 9} ${y + 9} L ${x - 9} ${y + 9} Z`, RED, 4, -41)];
  b.draw(c('jerusalén'), city(990, 1100), RED, 6, 120)
    .write(0, 'Jerusalén', 800, 1200, 46, INK, 0.6)
    .draw(c('roma'), [
      ...arrow(990, 1100, 990, 910, RED, 20, 0.1),
      ...city(990, 900),
      ...arrow(985, 895, 810, 920, RED, 20, 0.2),
      ...city(800, 925),
      ...arrow(795, 925, 640, 955, RED, 20, 0.2),
      ...city(630, 960),
      ...arrow(620, 955, 410, 840, RED, 20, 0.15),
      ...city(400, 835),
    ], RED, 6, 150)
    .write(0, 'Roma', 330, 800, 50, INK, 0.8)
    .write(0, 'Antioquía', 830, 860, 40, INK, 0.5)
    .write(0, 'Éfeso', 740, 990, 40, INK, 0.5)
    .write(0, 'Corinto', 560, 1020, 40, INK, 0.5);
  // congregaciones por todas partes
  let first = true;
  for (let k = 0; k < 7; k++) {
    b.drawGroup(first ? c('mundo') : 0, bust(130 + k * 137, 1530, 0.85, VARIETY[k % 6]), INK, 4, 5);
    first = false;
  }
  b.writeCentered(0, 'Colosenses 1:23', 1610, 42, GREY, 0.6);
  return b;
}

// ---------------- Escena 7: la advertencia ----------------
function scene7(c: ReturnType<typeof cuer>) {
  const b = new Board(80);
  b.draw(c('apóstoles'), person(250, 1060, { s: 1.75, hair: 'grey', beard: true, robe: BLUE, pose: ['down', 'point'] }), INK, 7, 120)
    .draw(c('grave'), [...cloud(760, 470, 1.5, INK, GREY)], INK, 7, 160)
    .draw(0, [{ ...sketch.path('M 760 560 L 700 700 L 770 700 L 690 880', 0.4), width: 9 }, sketch.fill('M 760 560 L 700 700 L 770 700 L 690 880 L 730 720 L 660 720 Z', GOLD, 6, 20)], GOLD, 9, 140)
    .draw(0, scroll(760, 1010, 300, 110), INK, 6, 160)
    .write(0, 'Advertencia', 640, 1025, 44, RED, 0.6)
    .writeCentered(c('próximo'), 'Próximo episodio:', 1250, 64, INK, 0.7)
    .writeCentered(c('apostasía'), 'La apostasía', 1380, 110, RED, 0.8)
    .writeCentered(0, 'profetizada', 1500, 110, RED, 0.8);
  return b;
}

const DEFS: Array<[string, Words, (c: ReturnType<typeof cuer>) => Board]> = [
  ['s1', w1, scene1],
  ['s2', w2, scene2],
  ['s3', w3, scene3],
  ['s4', w4, scene4],
  ['s5', w5, scene5],
  ['s6', w6, scene6],
  ['s7', w7, scene7],
];

export const SCENES: Scene[] = DEFS.map(([id, words, build], i) => {
  const board = build(cuer(words));
  const last = i === DEFS.length - 1;
  const speech = LEAD + Math.ceil(words.end[words.end.length - 1]! * FPS) + TAIL;
  const body = Math.max(speech, board.end + 12);
  return { id, audio: `audio/ga01/${id}.wav`, words, board, dur: body + (last ? END_HOLD : ERASE), erase: !last };
});

export const GA01_DURATION = SCENES.reduce((a, s) => a + s.dur, 0);
