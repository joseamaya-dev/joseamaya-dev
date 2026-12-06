// «La Gran Apostasía» — Episodio 2: La apostasía profetizada (Talmage, cap. 2).
// Citas: Reina-Valera 1909 (dominio público), ortografía actualizada.
import { Board, sketch, plain, type Shape } from './engine';
import {
  INK, RED, BLUE, GOLD, GREEN, BROWN, SEA, GREY, PURPLE, TEAL,
  angel, arrow, bigX, book, bookStack, bread, bubble, bust, christ, cloud, globe, jar, letter, person, rays, scroll, sheep, wolf,
} from './doodles';
import { VARIETY, buildScenes, type Cue } from './scenes';
import w1 from '../../public/audio/ga02/s1.words.json';
import w2 from '../../public/audio/ga02/s2.words.json';
import w3 from '../../public/audio/ga02/s3.words.json';
import w4 from '../../public/audio/ga02/s4.words.json';
import w5 from '../../public/audio/ga02/s5.words.json';
import w6 from '../../public/audio/ga02/s6.words.json';
import w7 from '../../public/audio/ga02/s7.words.json';

// Fachada de templo (para la Iglesia).
function temple(cx: number, top: number, w: number, h: number): Shape[] {
  const l = cx - w / 2;
  const r = cx + w / 2;
  const roofH = h * 0.26;
  const ent = top + roofH;
  const base = top + h;
  const roof = `M ${l - 20} ${ent} L ${cx} ${top} L ${r + 20} ${ent} Z`;
  const out: Shape[] = [sketch.path(roof, 0.5), sketch.path(`M ${l} ${ent} L ${r} ${ent} L ${r} ${ent + 50} L ${l} ${ent + 50} Z`, 0.5)];
  const n = 4;
  for (let k = 0; k < n; k++) {
    const x = l + (w * (k + 0.5)) / n;
    out.push(sketch.path(`M ${x - 26} ${ent + 50} L ${x - 26} ${base - 24} M ${x + 26} ${ent + 50} L ${x + 26} ${base - 24}`, 0.5));
    out.push({ ...plain(`M ${x - 8} ${ent + 66} L ${x - 8} ${base - 40}`, 3), width: 3, color: GREY });
  }
  out.push(sketch.path(`M ${l - 30} ${base - 24} L ${r + 30} ${base - 24} L ${r + 30} ${base} L ${l - 30} ${base} Z`, 0.5));
  out.push(sketch.fill(roof, '#C9A27A', 14, -41));
  return out;
}

// ---------------- Escena 1: el gancho ----------------
function scene1(c: Cue) {
  const b = new Board(75);
  b.writeCentered(0, 'LA GRAN APOSTASÍA', 270, 104, RED, 0.9)
    .draw(0, [sketch.line(110, 300, 970, 294, 0.8)], RED, 8, 140)
    .writeCentered(0, 'Episodio 2 · La apostasía profetizada', 380, 48, INK, 0.55)
    .drawGroup(c('iglesia'), temple(540, 640, 600, 560), INK, 7, 16)
    .write(0, 'IGLESIA', 420, 830, 56, INK, 0.8)
    .draw(c('perderse'), [{ ...sketch.path('M 560 650 L 520 760 L 590 860 L 510 980 L 580 1080 L 530 1200', 0.6), width: 10 }], RED, 10, 120)
    .draw(c('dios'), [...cloud(870, 560, 0.9, INK, GREY), ...cloud(230, 580, 0.7, INK, GREY)], INK, 6, 200)
    .draw(c('profetas'), scroll(540, 1420, 520, 130), INK, 6, 200)
    .write(0, 'Profecías', 395, 1445, 76, BROWN, 0.9);
  return b;
}

// ---------------- Escena 2: Isaías ----------------
function scene2(c: Cue) {
  const b = new Board(80);
  b.writeCentered(c('unos'), '~700 a.C. · Isaías', 240, 84, INK, 0.7)
    .draw(0, [sketch.line(200, 270, 880, 264, 0.8)], RED, 8, 160)
    .draw(c('isaías'), person(230, 1180, { s: 1.75, hair: 'grey', beard: true, robe: PURPLE, pose: ['down', 'point'] }), INK, 7, 120)
    .draw(c('tierra'), globe(740, 760, 210), INK, 6, 180)
    .draw(c('contaminada'), [sketch.fill('M 560 640 Q 740 520 920 660 Q 960 800 880 900 Q 740 990 600 900 Q 520 780 560 640 Z', '#4A4A4A', 13, 35), ...cloud(640, 520, 0.6, GREY, GREY), ...cloud(880, 560, 0.5, GREY, GREY)], GREY, 6, 200)
    .write(c('traspasaron'), '✗ Traspasaron las leyes', 470, 1180, 50, RED, 0.6)
    .write(c('falsearon'), '✗ Falsearon el derecho', 470, 1270, 50, RED, 0.6)
    .write(c('rompieron'), '✗ Rompieron el pacto', 470, 1360, 50, RED, 0.6)
    .write(0, 'sempiterno', 540, 1440, 50, RED, 0.6)
    .writeCentered(0, 'Isaías 24:5', 1580, 44, GREY, 0.6);
  return b;
}

// ---------------- Escena 3: Amós ----------------
function scene3(c: Cue) {
  const b = new Board(80);
  b.writeCentered(c('amós'), 'Amós: un hambre extraña', 240, 80, INK, 0.7)
    .draw(c('pan'), bread(270, 600, 1.4), INK, 6, 160)
    .draw(0, bigX(270, 540, 100), RED, 11, 160)
    .draw(c('agua'), jar(800, 640, 1.3), INK, 6, 160)
    .draw(0, bigX(800, 540, 100), RED, 11, 160)
    .draw(c('palabra'), [rays(540, 950, 200, 250, 14, Math.PI * 1.05, Math.PI * 1.95), ...book(540, 870, 380, 200)], INK, 6, 160)
    .writeCentered(0, 'Palabra de Jehová', 1150, 60, BLUE, 0.6);
  // de mar a mar
  const wave = (x: number) => `M ${x} 1260 Q ${x + 20} 1244 ${x + 40} 1260 Q ${x + 60} 1276 ${x + 80} 1260 M ${x} 1300 Q ${x + 20} 1284 ${x + 40} 1300 Q ${x + 60} 1316 ${x + 80} 1300 M ${x} 1340 Q ${x + 20} 1324 ${x + 40} 1340 Q ${x + 60} 1356 ${x + 80} 1340`;
  b.draw(c('mar'), [{ ...plain(wave(30), 3), color: SEA, width: 6 }, { ...plain(wave(970), 3), color: SEA, width: 6 }], SEA, 6, 200);
  const walkers: Shape[][] = [];
  for (let k = 0; k < 4; k++) walkers.push(person(260 + k * 180, 1500, { s: 0.75, ...VARIETY[k + 1], robe: VARIETY[k + 1]!.robe, pose: k % 2 ? 'open' : 'down' }));
  let first = true;
  for (const f of walkers) {
    b.drawGroup(first ? c('buscándola') : 0, f, INK, 5, 7);
    first = false;
  }
  b.draw(0, arrow(160, 1560, 920, 1560, GREY, 24, 0.03), GREY, 6, 200)
    .write(c('hallaría', 1, 0.5), '?', 520, 1320, 140, RED, 2)
    .writeCentered(0, 'Amós 8:11-12', 1640, 40, GREY, 0.6);
  return b;
}

// ---------------- Escena 4: Jesús advierte ----------------
function scene4(c: Cue) {
  const b = new Board(85);
  b.draw(c('jesús'), christ(230, 1240, 1.9, ['down', 'point']), INK, 7, 130)
    .writeCentered(c('muchos'), '«Muchos falsos profetas', 260, 76, RED, 0.6)
    .writeCentered(0, 'se levantarán»', 360, 76, RED, 0.6)
    .writeCentered(0, 'Mateo 24:11', 440, 42, GREY, 0.5);
  const fakes: Shape[][] = [
    person(600, 1000, { s: 0.95, hair: 'short', beard: true, robe: '#4A4A4A', pose: 'raised', hairColor: '#2E1C10' }),
    person(800, 960, { s: 0.95, hair: 'long', beard: true, robe: GREY, pose: 'open', hairColor: '#2E1C10' }),
    person(990, 1000, { s: 0.95, hair: 'short', beard: false, robe: '#4A4A4A', pose: 'raised', hairColor: '#3B2414' }),
  ];
  for (const f of fakes) b.drawGroup(c('levantarán'), f, INK, 5, 7);
  b.draw(0, bubble(790, 640, 470, 116, 800, 744), INK, 5, 200).write(0, '¡Síganme a mí!', 600, 660, 50, INK, 0.5);
  let first = true;
  for (let k = 0; k < 5; k++) {
    b.drawGroup(first ? c('engañarán') : 0, bust(560 + k * 105, 1330, 0.7, VARIETY[k % 6]), INK, 4, 5);
    first = false;
  }
  return b;
}

// ---------------- Escena 5: lobos rapaces ----------------
function scene5(c: Cue) {
  const b = new Board(80);
  b.writeCentered(c('pablo'), 'Pablo y los élderes de Éfeso', 240, 64, INK, 0.6)
    .draw(c('élderes'), person(190, 960, { s: 1.5, hair: 'grey', beard: true, robe: BLUE, pose: ['down', 'open'] }), INK, 7, 120)
    .writeCentered(0, 'Hechos 20:29-30', 320, 42, GREY, 0.5);
  const flock: Shape[][] = [sheep(470, 820, 0.95), sheep(650, 800, 0.9), sheep(560, 960, 1), sheep(760, 940, 0.95), sheep(430, 1000, 0.85)];
  let first = true;
  for (const s of flock) {
    b.drawGroup(first ? c('advertencia') : 0, s, INK, 5, 6);
    first = false;
  }
  b.draw(c('lobos'), wolf(880, 1110, 1.5, -1), INK, 6, 140)
    .write(0, 'Lobos rapaces', 560, 1215, 64, RED, 0.6);
  // de entre ellos mismos
  b.draw(c('levantarían'), person(260, 1560, { s: 0.95, hair: 'short', beard: true, robe: '#4A4A4A', pose: ['down', 'point'], hairColor: '#2E1C10' }), INK, 6, 140);
  first = true;
  for (let k = 0; k < 4; k++) {
    b.drawGroup(first ? c('arrastrar') : 0, bust(560 + k * 120, 1530, 0.7, VARIETY[(k + 2) % 6]), INK, 4, 5);
    first = false;
  }
  b.draw(0, arrow(980, 1430, 400, 1420, RED, 24, 0.05), RED, 6, 200);
  return b;
}

// ---------------- Escena 6: las cartas de Pablo ----------------
function scene6(c: Cue) {
  const b = new Board(80);
  b.writeCentered(0, 'Las cartas de Pablo', 230, 80, INK, 0.6)
    .write(c('tesalonicenses'), 'A los tesalonicenses', 60, 380, 46, BLUE, 0.5)
    .draw(0, letter(280, 640, 400, 380), INK, 6, 180)
    .write(c('sin'), 'Primero', 130, 560, 52, INK, 0.7)
    .write(0, 'vendrá la', 130, 640, 52, INK, 0.7)
    .write(0, 'apostasía', 130, 720, 56, RED, 0.7)
    .write(0, '2 Tes. 2:3', 140, 880, 40, GREY, 0.5)
    .write(c('timoteo'), 'A Timoteo', 640, 380, 46, BLUE, 0.5)
    .draw(0, letter(800, 640, 400, 380), INK, 6, 180)
    .write(c('sufrirían'), 'No sufrirán', 650, 560, 50, INK, 0.7)
    .write(0, 'la sana', 650, 640, 52, INK, 0.7)
    .write(0, 'doctrina', 650, 720, 56, RED, 0.7)
    .write(0, '2 Tim. 4:3-4', 650, 880, 40, GREY, 0.5)
    .draw(c('volverían'), [...book(300, 1150, 300, 170, BLUE)], INK, 6, 180)
    .write(0, 'Verdad', 220, 1400, 56, BLUE, 0.6)
    .draw(0, arrow(420, 1250, 640, 1250, RED, 26, -0.15), RED, 7, 200)
    .draw(c('fábulas'), bookStack(820, 1360), INK, 6, 200)
    .write(0, 'Fábulas', 720, 1440, 60, PURPLE, 0.6);
  return b;
}

// ---------------- Escena 7: el ángel con el evangelio eterno ----------------
function scene7(c: Cue) {
  const b = new Board(80);
  b.draw(c('oscuridad'), [...cloud(220, 420, 1.2, INK, '#4A4A4A'), ...cloud(860, 380, 1.0, INK, '#4A4A4A')], INK, 6, 220)
    .draw(c('ángel'), [rays(540, 820, 190, 250, 16)], GOLD, 6, 200)
    .draw(0, angel(540, 1080, 1.6), INK, 6, 130)
    .draw(c('evangelio'), scroll(820, 1160, 230, 90), INK, 6, 200)
    .write(0, 'Evangelio eterno', 720, 1290, 44, BROWN, 0.5)
    .write(0, 'Apocalipsis 14:6', 90, 1290, 40, GREY, 0.5)
    .writeCentered(c('próximo'), 'Próximo episodio:', 1400, 60, INK, 0.6)
    .writeCentered(c('cómo'), '¿Cómo comenzó', 1510, 96, RED, 0.7)
    .writeCentered(0, 'la apostasía?', 1615, 96, RED, 0.7);
  return b;
}

export const SCENES = buildScenes('ga02', [
  ['s1', w1, scene1],
  ['s2', w2, scene2],
  ['s3', w3, scene3],
  ['s4', w4, scene4],
  ['s5', w5, scene5],
  ['s6', w6, scene6],
  ['s7', w7, scene7],
]);

export const GA02_DURATION = SCENES.reduce((a, s) => a + s.dur, 0);
