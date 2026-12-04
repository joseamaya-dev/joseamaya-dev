// Recorta el silencio del principio y del final de WAVs PCM de 16 bits, dejando un margen.
// Uso: node scripts/trim-silence.mjs archivo.wav [...]
import { readFileSync, writeFileSync } from 'fs';

const PAD = 0.15; // segundos de margen
const THRESHOLD = 0.02; // amplitud relativa a fondo de escala (~ -34 dBFS)
const WIN = 0.01; // ventana de análisis

for (const path of process.argv.slice(2)) {
  const buf = readFileSync(path);
  let pos = 12;
  let fmt = null;
  let dataStart = -1;
  let dataSize = 0;
  while (pos + 8 <= buf.length) {
    const id = buf.toString('ascii', pos, pos + 4);
    let size = buf.readUInt32LE(pos + 4);
    if (id === 'fmt ') fmt = { ch: buf.readUInt16LE(pos + 10), rate: buf.readUInt32LE(pos + 12), bits: buf.readUInt16LE(pos + 22) };
    if (id === 'data') {
      dataStart = pos + 8;
      dataSize = Math.min(size, buf.length - dataStart);
      break;
    }
    pos += 8 + size + (size % 2);
  }
  if (!fmt || fmt.bits !== 16 || dataStart < 0) {
    console.log(`- ${path}: formato no compatible, se deja igual`);
    continue;
  }
  const frameBytes = 2 * fmt.ch;
  const frames = Math.floor(dataSize / frameBytes);
  const win = Math.max(1, Math.round(WIN * fmt.rate));
  const loud = (i) => {
    let peak = 0;
    for (let j = i; j < Math.min(frames, i + win); j++) peak = Math.max(peak, Math.abs(buf.readInt16LE(dataStart + j * frameBytes)) / 32768);
    return peak > THRESHOLD;
  };
  let first = 0;
  while (first < frames && !loud(first)) first += win;
  let last = frames - win;
  while (last > first && !loud(last)) last -= win;
  const pad = Math.round(PAD * fmt.rate);
  const a = Math.max(0, first - pad);
  const b = Math.min(frames, last + win + pad);
  const pcm = buf.subarray(dataStart + a * frameBytes, dataStart + b * frameBytes);
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVEfmt ', 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(fmt.ch, 22);
  header.writeUInt32LE(fmt.rate, 24);
  header.writeUInt32LE(fmt.rate * frameBytes, 28);
  header.writeUInt16LE(frameBytes, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);
  writeFileSync(path, Buffer.concat([header, pcm]));
  console.log(`✂ ${path}: ${(frames / fmt.rate).toFixed(2)}s → ${((b - a) / fmt.rate).toFixed(2)}s`);
}
