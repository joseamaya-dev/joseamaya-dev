// Piezas comunes de los episodios de pizarra: tiempos, marcas por palabra y escenas.
import { Board } from './engine';
import { BLUE, BROWN, GREEN, PURPLE, SEA, TEAL, bust } from './doodles';

export const FPS = 30;
export const LEAD = 8; // fotogramas antes de que empiece la voz
export const TAIL = 14; // pausa tras la voz, antes de borrar
export const ERASE = 16; // duración del borrado
export const END_HOLD = 150; // tarjeta final (última escena)

export type Words = { words: string[]; start: number[]; end: number[] };
export type Scene = { id: string; audio: string; words: Words; board: Board; dur: number; erase: boolean };

const norm = (w: string) => w.toLowerCase().replace(/[«»¿?¡!.,;:…]/g, '');

// Fotograma (local a la escena) en que empieza una palabra; n = enésima aparición.
export function cuer(words: Words) {
  return (word: string, n = 1, lead = 0.2) => {
    let seen = 0;
    const i = words.words.findIndex((w) => norm(w) === word && ++seen === n);
    if (i < 0) throw new Error(`Palabra no encontrada: ${word}`);
    return Math.max(0, LEAD + Math.round((words.start[i] - lead) * FPS));
  };
}

export const VARIETY: Array<Parameters<typeof bust>[3]> = [
  { hair: 'grey', beard: true, robe: BLUE },
  { hair: 'short', beard: true, robe: TEAL, hairColor: '#3B2414' },
  { hair: 'short', beard: false, robe: PURPLE, hairColor: '#6B3E1E' },
  { hair: 'long', beard: true, robe: BROWN, hairColor: '#2E1C10' },
  { hair: 'short', beard: true, robe: GREEN, hairColor: '#8A5A2B' },
  { hair: 'grey', beard: true, robe: SEA },
];

export type Cue = ReturnType<typeof cuer>;

export function buildScenes(ep: string, defs: Array<[string, Words, (c: Cue) => Board]>): Scene[] {
  return defs.map(([id, words, build], i) => {
    const board = build(cuer(words));
    const last = i === defs.length - 1;
    const speech = LEAD + Math.ceil(words.end[words.end.length - 1]! * FPS) + TAIL;
    const body = Math.max(speech, board.end + 12);
    return { id, audio: `audio/${ep}/${id}.wav`, words, board, dur: body + (last ? END_HOLD : ERASE), erase: !last };
  });
}
