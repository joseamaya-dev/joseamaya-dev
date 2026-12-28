// Respuesta 1 — «¿Somos pseudocristianos?»
// Respuesta respetuosa a un video de redes; no se nombra ni se muestra a su autor.
// Citas: Reina-Valera 1909 (dominio público), ortografía actualizada; 2 Nefi 25:26 (cita breve).
import { Board, sketch, plain, type Shape } from './engine';
import {
  INK, RED, BLUE, GOLD, GREEN, BROWN, GREY, PURPLE, TEAL, SEA,
  arrow, book, bubble, bust, christ, cloud, person, rays, tf,
} from './doodles';
import { VARIETY, buildScenes, type Cue } from './scenes';
import w1 from '../../public/audio/rp01/s1.words.json';
import w2 from '../../public/audio/rp01/s2.words.json';
import w3 from '../../public/audio/rp01/s3.words.json';
import w4 from '../../public/audio/rp01/s4.words.json';
import w5 from '../../public/audio/rp01/s5.words.json';
import w6 from '../../public/audio/rp01/s6.words.json';
import w7 from '../../public/audio/rp01/s7.words.json';

function phone(cx: number, cy: number, w: number, h: number): Shape[] {
  const l = cx - w / 2, r = cx + w / 2, t = cy - h / 2, b = cy + h / 2;
  const k = 40;
  const body = `M ${l + k} ${t} L ${r - k} ${t} Q ${r} ${t} ${r} ${t + k} L ${r} ${b - k} Q ${r} ${b} ${r - k} ${b} L ${l + k} ${b} Q ${l} ${b} ${l} ${b - k} L ${l} ${t + k} Q ${l} ${t} ${l + k} ${t} Z`;
  const play = `M ${cx - 40} ${cy - 55} L ${cx + 55} ${cy} L ${cx - 40} ${cy + 55} Z`;
  return [
    { ...sketch.path(body, 0.4), width: 8, color: INK },
    { ...plain(`M ${cx - 40} ${t + 30} L ${cx + 40} ${t + 30}`, 2), width: 7, color: INK },
    { ...sketch.path(play, 0.3), width: 7, color: RED },
    sketch.fill(play, RED, 8, -41),
  ];
}

function heart(cx: number, cy: number, s = 1): Shape[] {
  const d = tf('M 0 60 Q -110 -10 -70 -70 Q -30 -110 0 -50 Q 30 -110 70 -70 Q 110 -10 0 60 Z', cx, cy, s);
  return [{ ...sketch.path(d, 0.4), width: 7, color: RED }, sketch.fill(d, RED, 8, -41)];
}

// Sepulcro vacío con la piedra corrida y luz.
function tomb(cx: number, base: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, cx, base, s);
  const rock = 'M -150 0 Q -170 -200 0 -220 Q 170 -200 150 0 Z';
  const mouth = 'M -55 0 L -55 -90 Q 0 -140 55 -90 L 55 0 Z';
  return [
    { ...sketch.path(P(rock), 0.5), width: 7, color: INK },
    sketch.fill(P(rock), '#A9ADB3', 13, -41),
    { ...sketch.path(P(mouth), 0.4), width: 6, color: INK },
    { ...sketch.circle(cx + 130 * s, base - 70 * s, 70 * s, 0.4), width: 7, color: INK },
    sketch.fill(P('M 80 -120 L 180 -120 L 180 -20 L 80 -20 Z'), '#8A8F96', 10, 30),
    rays(cx, base - 60 * s, 70 * s, 110 * s, 7, Math.PI * 1.1, Math.PI * 1.9),
  ];
}

function check(x: number, y: number, s = 1): Shape {
  return { ...plain(tf('M -40 0 L -10 34 L 50 -40', x, y, s), 2), width: 12, color: GREEN };
}

function wind(x: number, y: number, s = 1): Shape[] {
  const P = (d: string) => tf(d, x, y, s);
  return [
    { ...sketch.path(P('M -160 -40 Q 0 -80 80 -40 Q 120 -20 90 0 Q 60 10 50 -10'), 0.4), width: 6, color: GREY },
    { ...sketch.path(P('M -200 30 Q -20 0 120 30 Q 170 44 140 70 Q 110 84 96 64'), 0.4), width: 6, color: GREY },
    { ...sketch.path(P('M -140 100 Q 0 80 70 100'), 0.4), width: 6, color: GREY },
  ];
}

function foundation(l: number, top: number, r: number): Shape[] {
  const d = `M ${l} ${top} L ${r} ${top} L ${r} ${top + 120} L ${l} ${top + 120} Z`;
  let joints = `M ${l} ${top + 60} L ${r} ${top + 60} `;
  for (let x = l + 120; x < r; x += 160) joints += `M ${x} ${top} L ${x} ${top + 60} M ${x + 80} ${top + 60} L ${x + 80} ${top + 120} `;
  return [{ ...sketch.path(d, 0.4), width: 7, color: INK }, { ...plain(joints.trim(), 3), width: 4, color: INK }, sketch.fill(d, '#A9ADB3', 18, -41)];
}

// ---------------- 1: el gancho ----------------
function scene1(c: Cue) {
  const b = new Board(80);
  b.writeCentered(0, '¿PSEUDOCRISTIANOS?', 270, 96, RED, 0.8)
    .draw(0, [sketch.line(110, 300, 970, 294, 0.8)], RED, 8, 160)
    .writeCentered(0, 'Una respuesta, con respeto', 380, 52, INK, 0.5)
    .draw(c('video'), phone(540, 950, 360, 580), INK, 7, 160)
    .draw(c('pseudocristianos'), bubble(560, 560, 720, 130, 470, 640), INK, 5, 220)
    .write(0, '«Pseudocristianos»', 290, 580, 64, RED, 0.6)
    .write(c('doctrinas'), 'por «apartarse de las doctrinas', 140, 1320, 48, INK, 0.45)
    .write(0, 'fundamentales de la iglesia»', 170, 1390, 48, INK, 0.45)
    .writeCentered(c('hablemos'), 'Hablemos de eso', 1520, 72, BLUE, 0.6);
  return b;
}

// ---------------- 2: todo se trata de Cristo ----------------
function scene2(c: Cue) {
  const b = new Board(85);
  b.writeCentered(c('razón'), '«Todo se trata de Él»', 240, 76, INK, 0.6)
    .draw(0, [check(990, 215, 0.9)], GREEN, 12, 200)
    .draw(c('jesucristo'), [rays(540, 1060 - 160 * 2.2, 90, 140, 12)], GOLD, 6, 200)
    .draw(0, christ(540, 1060, 2.2, 'open'), INK, 7, 140)
    .writeCentered(c('nombre'), 'La Iglesia de', 1240, 60, INK, 0.6)
    .writeCentered(c('jesucristo', 2, 0.1), 'JESUCRISTO', 1350, 110, RED, 0.7)
    .writeCentered(0, 'de los Santos de los Últimos Días', 1440, 50, INK, 0.45);
  return b;
}

// ---------------- 3: lo que creemos de Cristo ----------------
function scene3(c: Cue) {
  const b = new Board(85);
  b.writeCentered(0, 'Lo que creemos', 230, 80, INK, 0.6)
    .write(c('hijo'), '✓ Es el Hijo de Dios', 140, 370, 56, BLUE, 0.5)
    .write(c('murió'), '✓ Murió por nosotros', 140, 460, 56, BLUE, 0.5)
    .write(c('resucitó'), '✓ Resucitó al tercer día', 140, 550, 56, BLUE, 0.5)
    .draw(0, tomb(540, 900, 1.3), INK, 6, 200)
    .draw(c('libro'), book(540, 1000, 440, 230, BLUE), INK, 6, 200)
    .write(0, 'Libro de Mormón', 390, 1300, 50, BLUE, 0.5)
    .writeCentered(c('hablamos'), '«Hablamos de Cristo,', 1410, 56, RED, 0.5)
    .writeCentered(0, 'predicamos de Cristo»', 1490, 56, RED, 0.5)
    .writeCentered(0, '2 Nefi 25:26', 1570, 40, GREY, 0.5);
  return b;
}

// ---------------- 4: ¿cuáles doctrinas fundamentales? ----------------
function scene4(c: Cue) {
  const b = new Board(85);
  b.writeCentered(c('cuáles'), '¿Cuáles «fundamentales»?', 240, 70, INK, 0.6)
    .draw(c('concilios'), [...arrow(80, 760, 1000, 760, INK, 30), { ...plain('M 200 735 L 200 785 M 820 735 L 820 785', 3), width: 7 }], INK, 7, 200)
    .write(0, 'Apóstoles', 110, 850, 46, BLUE, 0.5)
    .write(0, '~30–100 d.C.', 100, 910, 40, GREY, 0.5);
  let first = true;
  for (let k = 0; k < 4; k++) {
    b.drawGroup(first ? c('nicea') : 0, bust(700 + k * 80, 690, 0.55, { hair: 'grey', beard: true, robe: k % 2 ? PURPLE : '#B0372B' }), INK, 4, 4);
    first = false;
  }
  b.write(0, 'Nicea', 750, 850, 52, PURPLE, 0.5)
    .write(0, '325 d.C.', 760, 910, 40, GREY, 0.5)
    .draw(c('casi'), [{ ...sketch.path('M 220 990 Q 510 1090 800 990', 0.4), width: 6 }], RED, 6, 200)
    .writeCentered(0, 'casi 300 años después', 1110, 52, RED, 0.5)
    .writeCentered(c('biblia'), 'En la Biblia:', 1260, 56, INK, 0.5)
    .writeCentered(c('cristiano'), 'cristiano = discípulo de Cristo', 1360, 56, BLUE, 0.5)
    .writeCentered(0, 'Hechos 11:26', 1440, 40, GREY, 0.5);
  return b;
}

// ---------------- 5: la prueba de Jesús ----------------
function scene5(c: Cue) {
  const b = new Board(90);
  b.writeCentered(c('prueba'), 'La prueba de Jesús', 240, 76, INK, 0.6)
    .drawGroup(c('conocerán'), person(300, 1160, { s: 1.5, ...VARIETY[1], robe: TEAL, pose: ['down', 'open'] }), INK, 6, 10)
    .drawGroup(0, person(780, 1160, { s: 1.5, ...VARIETY[2], robe: PURPLE, pose: ['open', 'down'] }), INK, 6, 10)
    .draw(c('amor'), heart(540, 760, 1.0), RED, 7, 200)
    .writeCentered(0, '«Si tuviereis amor', 1320, 64, RED, 0.5)
    .writeCentered(0, 'los unos con los otros»', 1410, 64, RED, 0.5)
    .writeCentered(0, 'Juan 13:35', 1490, 42, GREY, 0.5);
  return b;
}

// ---------------- 6: un Señor, una fe, un bautismo ----------------
function scene6(c: Cue) {
  const b = new Board(85);
  b.writeCentered(c('un'), '«Un Señor, una fe,', 260, 72, BLUE, 0.6)
    .writeCentered(0, 'un bautismo»', 360, 72, BLUE, 0.6)
    .writeCentered(0, 'Efesios 4:5', 430, 40, GREY, 0.5)
    .draw(c('acuerdo'), [check(540, 540, 1.6)], GREEN, 12, 200)
    .draw(c('unidad'), wind(780, 860, 1.1), GREY, 6, 200)
    .write(0, 'todo viento de doctrina', 520, 1010, 44, GREY, 0.5)
    .draw(c('apóstoles'), foundation(110, 1200, 970), INK, 7, 200)
    .writeCentered(0, 'Apóstoles y profetas', 1270, 54, INK, 0.5)
    .drawGroup(0, person(380, 1200, { s: 1.0, ...VARIETY[4], robe: GREEN, pose: 'open' }), INK, 5, 8)
    .drawGroup(0, person(700, 1200, { s: 1.0, ...VARIETY[0], robe: BLUE, pose: 'open' }), INK, 5, 8)
    .writeCentered(c('doctrina', 1, 0.4), 'Efesios 4:11-14', 1400, 42, GREY, 0.5);
  return b;
}

// ---------------- 7: «Ven y ve» ----------------
function scene7(c: Cue) {
  const b = new Board(85);
  b.writeCentered(c('restauró'), 'Cristo restauró su Iglesia', 240, 64, INK, 0.6)
    .write(c('apóstoles'), 'con apóstoles y profetas', 220, 330, 50, BLUE, 0.5);
  let first = true;
  for (let k = 0; k < 6; k++) {
    b.drawGroup(first ? c('profetas') : 0, bust(190 + k * 140, 620, 0.75, VARIETY[k]), INK, 4, 4);
    first = false;
  }
  b.writeCentered(c('pregúntanos'), '¿Dudas? Pregúntanos', 820, 66, INK, 0.6)
    .draw(c('felipe'), [rays(540, 1130, 150, 220, 14)], GOLD, 6, 200)
    .writeCentered(c('ven'), '«Ven y ve»', 1170, 120, RED, 0.7)
    .writeCentered(0, 'Juan 1:46', 1260, 44, GREY, 0.5);
  return b;
}

export const SCENES = buildScenes('rp01', [
  ['s1', w1, scene1],
  ['s2', w2, scene2],
  ['s3', w3, scene3],
  ['s4', w4, scene4],
  ['s5', w5, scene5],
  ['s6', w6, scene6],
  ['s7', w7, scene7],
]);

export const RP01_DURATION = SCENES.reduce((a, s) => a + s.dur, 0);
