// «La Gran Apostasía» — Episodio 3: Así comenzó la apostasía (Talmage, cap. III).
// Citas: Reina-Valera 1909 (dominio público), ortografía actualizada.
import { Board, sketch, plain, type Shape } from './engine';
import {
  INK, RED, BLUE, GOLD, BROWN, SEA, GREY, WEED,
  arrow, bigX, bust, cloud, door, lampstand, letter, moon, palm, person, rays, scroll, shield, tablets, tare, tombstone, wheat,
} from './doodles';
import { VARIETY, buildScenes, type Cue } from './scenes';
import w1 from '../../public/audio/ga03/s1.words.json';
import w2 from '../../public/audio/ga03/s2.words.json';
import w3 from '../../public/audio/ga03/s3.words.json';
import w4 from '../../public/audio/ga03/s4.words.json';
import w5 from '../../public/audio/ga03/s5.words.json';
import w6 from '../../public/audio/ga03/s6.words.json';
import w7 from '../../public/audio/ga03/s7.words.json';

const DARK = '#3A3A3A';

// ---------------- Escena 1: el gancho ----------------
function scene1(c: Cue) {
  const b = new Board(75);
  b.writeCentered(0, 'LA GRAN APOSTASÍA', 270, 104, RED, 0.9)
    .draw(0, [sketch.line(110, 300, 970, 294, 0.8)], RED, 8, 140)
    .writeCentered(0, 'Episodio 3 · Así comenzó la apostasía', 380, 48, INK, 0.55)
    .draw(c('empezó'), [...arrow(90, 1150, 1000, 1150, INK, 30), { ...plain('M 220 1125 L 220 1175 M 460 1125 L 460 1175 M 860 1125 L 860 1175', 3), width: 7 }], INK, 7, 160)
    .write(0, '30 d.C.', 150, 1240, 44, INK, 0.5)
    .write(0, '100 d.C.', 380, 1240, 44, INK, 0.5)
    .write(c('siglos'), '500 d.C.', 780, 1240, 44, GREY, 0.5)
    .draw(0, bigX(860, 1160, 70), RED, 11, 160);
  let first = true;
  for (let k = 0; k < 3; k++) {
    b.drawGroup(first ? c('apóstoles') : 0, bust(200 + k * 105, 1060, 0.65, VARIETY[k]), INK, 4, 5);
    first = false;
  }
  b.draw(0, arrow(560, 1420, 330, 1190, RED, 26, 0.12), RED, 7, 160).writeCentered(c('vivían', 1, 0.5), '¡En vida de los apóstoles!', 1480, 56, RED, 0.6);
  return b;
}

// ---------------- Escena 2: el trigo y la cizaña ----------------
function scene2(c: Cue) {
  const b = new Board(80);
  b.writeCentered(c('jesús'), 'El trigo y la cizaña', 240, 76, INK, 0.7)
    .draw(c('parábola'), [{ ...sketch.path('M 40 1300 Q 540 1280 1040 1300', 0.5), width: 7 }], BROWN, 7, 200);
  let first = true;
  for (let k = 0; k < 8; k++) {
    b.drawGroup(first ? c('sembró') : 0, wheat(110 + k * 122, 1300, 1.3), GOLD, 5, 4);
    first = false;
  }
  b.draw(c('noche'), moon(840, 430, 62), GOLD, 6, 160)
    .draw(c('enemigo'), person(560, 920, { s: 1.2, hair: 'short', beard: true, robe: DARK, pose: ['down', 'open'], hairColor: '#1E1E1E', mood: 'serious' }), INK, 6, 160);
  first = true;
  for (let k = 0; k < 7; k++) {
    b.drawGroup(first ? c('cizaña') : 0, tare(170 + k * 122, 1300, 1.25), WEED, 5, 3);
    first = false;
  }
  b.write(0, 'Trigo', 120, 1400, 56, '#B08A2E', 0.6)
    .write(0, 'Cizaña', 760, 1400, 56, WEED, 0.6)
    .writeCentered(0, 'Mateo 13:24-30', 1500, 42, GREY, 0.5);
  return b;
}

// ---------------- Escena 3: los gálatas ----------------
function scene3(c: Cue) {
  const b = new Board(80);
  b.writeCentered(c('pablo'), 'Carta a los gálatas', 230, 76, INK, 0.7)
    .draw(c('gálatas'), letter(540, 520, 380, 280), INK, 6, 200)
    .write(0, '¿Tan pronto?', 400, 540, 56, RED, 0.7)
    .draw(c('traspasado'), [
      { ...sketch.path('M 540 1460 L 540 1180', 0.5), width: 9 },
      ...arrow(540, 1180, 250, 900, BLUE, 30, 0.05),
      ...arrow(540, 1180, 830, 900, RED, 30, -0.05),
    ], INK, 9, 200)
    .write(0, 'Evangelio de Cristo', 60, 860, 44, BLUE, 0.5)
    .write(c('otro'), 'Otro evangelio', 700, 860, 44, RED, 0.5);
  b.drawGroup(0, person(720, 1130, { s: 0.7, ...VARIETY[2], robe: VARIETY[2]!.robe, pose: 'down' }), INK, 4, 6)
    .drawGroup(0, person(820, 1060, { s: 0.65, ...VARIETY[4], robe: VARIETY[4]!.robe, pose: 'down' }), INK, 4, 6)
    .draw(c('moisés'), tablets(860, 1420, 0.8), INK, 6, 200)
    .write(0, '+ ley de Moisés', 640, 1500, 44, RED, 0.5)
    .write(0, 'Gálatas 1:6', 80, 1500, 42, GREY, 0.5);
  return b;
}

// ---------------- Escena 4: tesalonicenses y Timoteo ----------------
function scene4(c: Cue) {
  const b = new Board(80);
  b.writeCentered(c('tesalonicenses'), 'A los tesalonicenses', 230, 64, BLUE, 0.6)
    .draw(c('misterio'), cloud(540, 470, 1.4, INK, '#4A4A4A'), INK, 6, 200)
    .writeCentered(0, '«Ya obra el misterio de iniquidad»', 660, 50, RED, 0.5)
    .writeCentered(0, '2 Tes. 2:7', 725, 40, GREY, 0.5)
    .write(c('timoteo'), 'A Timoteo', 120, 880, 54, BLUE, 0.6)
    .draw(0, person(270, 1360, { s: 1.6, hair: 'grey', beard: true, robe: BLUE, pose: 'down', mood: 'worried' }), INK, 7, 140);
  let first = true;
  for (let k = 0; k < 4; k++) {
    b.drawGroup(first ? c('contrarios') : 0, person(620 + k * 110, 1320, { s: 0.75, ...VARIETY[k + 1], robe: VARIETY[k + 1]!.robe, pose: 'down' }), INK, 4, 5);
    first = false;
  }
  b.draw(0, arrow(600, 1400, 1020, 1400, GREY, 26, 0.02), GREY, 6, 200)
    .write(0, 'Asia', 750, 1090, 64, INK, 0.6)
    .write(0, '2 Tim. 1:15', 700, 1480, 40, GREY, 0.5);
  return b;
}

// ---------------- Escena 5: Judas ----------------
function scene5(c: Cue) {
  const b = new Board(80);
  b.writeCentered(c('judas'), 'Judas, hermano de Jacobo', 230, 64, INK, 0.6);
  let first = true;
  for (let k = 0; k < 3; k++) {
    b.drawGroup(first ? c('santos') : 0, bust(200 + k * 160, 1360, 0.95, VARIETY[k]), INK, 5, 6);
    first = false;
  }
  b.draw(c('fe'), shield(360, 960, 1.6, BLUE), INK, 8, 200)
    .write(0, 'LA FE', 268, 960, 72, INK, 0.8)
    .draw(c('hombres'), door(860, 1260, 1.15), INK, 6, 200)
    .drawGroup(0, person(800, 1260, { s: 0.95, hair: 'short', beard: true, robe: DARK, pose: 'down', hairColor: '#1E1E1E', mood: 'serious' }), INK, 5, 8)
    .write(0, 'Entraron', 720, 1350, 46, RED, 0.5)
    .write(0, 'encubiertamente', 640, 1410, 46, RED, 0.5)
    .writeCentered(0, 'Judas 3-4', 1540, 42, GREY, 0.5);
  return b;
}

// ---------------- Escena 6: las siete iglesias ----------------
function scene6(c: Cue) {
  const b = new Board(80);
  const isle = 'M 300 560 Q 360 470 540 480 Q 720 470 780 560 Q 540 600 300 560 Z';
  b.writeCentered(c('hacia'), 'Hacia el año 96 d.C.', 230, 72, INK, 0.6)
    .draw(c('juan'), [{ ...sketch.path('M 180 580 Q 540 640 900 580', 0.4), color: SEA, width: 5 }, sketch.path(isle, 0.4), sketch.fill(isle, '#D9B36C', 12, -41), ...palm(700, 520, 0.5)], INK, 6, 220)
    .draw(0, person(470, 500, { s: 0.7, hair: 'grey', beard: true, robe: SEA, pose: 'down' }), INK, 5, 160)
    .write(0, 'Patmos', 240, 680, 44, SEA, 0.5);
  let first = true;
  for (let k = 0; k < 7; k++) {
    b.drawGroup(first ? c('siete') : 0, lampstand(110 + k * 143, 1080, 1, k === 0 || k === 6 ? 'dim' : 'lit'), GOLD, 6, 4);
    first = false;
  }
  b.write(c('éfeso'), 'Éfeso', 50, 1150, 40, INK, 0.5)
    .writeCentered(c('primer'), '«Has dejado tu primer amor»', 1280, 50, RED, 0.5)
    .write(c('laodicea'), 'Laodicea', 860, 1150, 40, INK, 0.5)
    .writeCentered(c('tibio'), '«Eres tibio»', 1380, 56, BLUE, 0.6)
    .writeCentered(0, 'Apocalipsis 2-3', 1480, 42, GREY, 0.5);
  return b;
}

// ---------------- Escena 7: Hegesipo ----------------
function scene7(c: Cue) {
  const b = new Board(80);
  b.writeCentered(c('historiador'), 'Hegesipo, historiador antiguo', 220, 60, INK, 0.6)
    .draw(c('iglesia'), [rays(540, 440, 120, 170, 14), ...lampstand(540, 680, 1.3)], GOLD, 6, 200)
    .writeCentered(0, 'Iglesia pura', 760, 54, INK, 0.6);
  let first = true;
  for (let k = 0; k < 4; k++) {
    b.drawGroup(first ? c('murieron') : 0, tombstone(210 + k * 220, 1090, 0.8), INK, 5, 5);
    first = false;
  }
  b.writeCentered(0, 'Apóstoles', 1160, 46, GREY, 0.5)
    .drawGroup(c('falsos'), person(260, 1430, { s: 0.85, hair: 'short', beard: true, robe: DARK, pose: 'raised', hairColor: '#1E1E1E' }), INK, 5, 8)
    .drawGroup(0, person(820, 1430, { s: 0.85, hair: 'long', beard: true, robe: DARK, pose: 'open', hairColor: '#1E1E1E' }), INK, 5, 8)
    .writeCentered(0, 'Falsos maestros', 1300, 50, RED, 0.5)
    .writeCentered(c('próximo'), 'Próximo episodio:', 1520, 54, INK, 0.6)
    .writeCentered(c('persecución', 1, 0.4), 'La persecución', 1625, 90, RED, 0.7);
  return b;
}

export const SCENES = buildScenes('ga03', [
  ['s1', w1, scene1],
  ['s2', w2, scene2],
  ['s3', w3, scene3],
  ['s4', w4, scene4],
  ['s5', w5, scene5],
  ['s6', w6, scene6],
  ['s7', w7, scene7],
]);

export const GA03_DURATION = SCENES.reduce((a, s) => a + s.dur, 0);
