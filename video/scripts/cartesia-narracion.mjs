// Genera una narración con Cartesia y guarda también el momento de cada palabra.
// Uso: node scripts/cartesia-narracion.mjs <salida-sin-extensión> "<texto>" [voz=narrador]
// Produce <salida>.wav y <salida>.words.json ({ words, start, end } en segundos).
import { readFileSync, writeFileSync } from 'fs';

const [out, text, voiceKey = 'narrador'] = process.argv.slice(2);
if (!out || !text) throw new Error('Uso: node scripts/cartesia-narracion.mjs <salida> "<texto>" [voz]');
const voices = JSON.parse(readFileSync(new URL('../src/voices.json', import.meta.url)));
const RATE = 44100;

const headers = { 'Cartesia-Version': '2025-04-16', 'Content-Type': 'application/json' };
if (process.env.CARTESIA_API_KEY) headers['X-API-Key'] = process.env.CARTESIA_API_KEY;

const res = await fetch('https://api.cartesia.ai/tts/sse', {
  method: 'POST',
  headers,
  body: JSON.stringify({
    model_id: 'sonic-3',
    transcript: text,
    voice: { mode: 'id', id: voices[voiceKey].id },
    language: 'es',
    output_format: { container: 'raw', encoding: 'pcm_s16le', sample_rate: RATE },
    add_timestamps: true,
  }),
});
if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);

const pcm = [];
const words = { words: [], start: [], end: [] };
let buffer = '';
const decoder = new TextDecoder();
for await (const chunk of res.body) {
  buffer += decoder.decode(chunk, { stream: true });
  let idx;
  while ((idx = buffer.indexOf('\n\n')) >= 0) {
    const event = buffer.slice(0, idx);
    buffer = buffer.slice(idx + 2);
    const data = event.split('\n').filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trim()).join('');
    if (!data) continue;
    const msg = JSON.parse(data);
    if (msg.type === 'error' || msg.error) throw new Error(JSON.stringify(msg));
    if (msg.type === 'chunk' && msg.data) pcm.push(Buffer.from(msg.data, 'base64'));
    if (msg.type === 'timestamps' && msg.word_timestamps) {
      words.words.push(...msg.word_timestamps.words);
      words.start.push(...msg.word_timestamps.start);
      words.end.push(...msg.word_timestamps.end);
    }
  }
}

const body = Buffer.concat(pcm);
const header = Buffer.alloc(44);
header.write('RIFF', 0);
header.writeUInt32LE(36 + body.length, 4);
header.write('WAVEfmt ', 8);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(1, 22);
header.writeUInt32LE(RATE, 24);
header.writeUInt32LE(RATE * 2, 28);
header.writeUInt16LE(2, 32);
header.writeUInt16LE(16, 34);
header.write('data', 36);
header.writeUInt32LE(body.length, 40);
writeFileSync(`${out}.wav`, Buffer.concat([header, body]));
writeFileSync(`${out}.words.json`, JSON.stringify(words, null, 1) + '\n');
console.log(`✓ ${out}.wav (${(body.length / 2 / RATE).toFixed(2)} s, ${words.words.length} palabras)`);
