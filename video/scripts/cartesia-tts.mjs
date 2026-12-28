// Genera con Cartesia el audio de cada línea del episodio.
// Uso: node scripts/cartesia-tts.mjs ep01 [--force] [--only=3,5]
// La clave se toma de CARTESIA_API_KEY; en la sesión en la nube la inyecta el proxy.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { EP01 } from '../src/episodes/ep01.ts';
import { EP02 } from '../src/episodes/ep02.ts';
import { EP03 } from '../src/episodes/ep03.ts';
import { EP04 } from '../src/episodes/ep04.ts';
import { EP05 } from '../src/episodes/ep05.ts';
import { EP06 } from '../src/episodes/ep06.ts';
import { EP07 } from '../src/episodes/ep07.ts';
import { EP08 } from '../src/episodes/ep08.ts';
import { EP09 } from '../src/episodes/ep09.ts';
import { EP10 } from '../src/episodes/ep10.ts';
import { EP11 } from '../src/episodes/ep11.ts';
import { EP12 } from '../src/episodes/ep12.ts';
import { EP13 } from '../src/episodes/ep13.ts';
import { EP14 } from '../src/episodes/ep14.ts';
import { EP15 } from '../src/episodes/ep15.ts';

const EPISODES = { ep01: EP01, ep02: EP02, ep03: EP03, ep04: EP04, ep05: EP05, ep06: EP06, ep07: EP07, ep08: EP08, ep09: EP09, ep10: EP10, ep11: EP11, ep12: EP12, ep13: EP13, ep14: EP14, ep15: EP15 };
const ep = EPISODES[process.argv[2] || 'ep01'];
if (!ep) throw new Error(`Episodio desconocido: ${process.argv[2]}`);
const force = process.argv.includes('--force');
const onlyArg = process.argv.find((a) => a.startsWith('--only='));
const only = onlyArg ? new Set(onlyArg.slice(7).split(',').map(Number)) : null;
const voices = JSON.parse(readFileSync(new URL('../src/voices.json', import.meta.url)));
const dir = `public/audio/${ep.id}`;
mkdirSync(dir, { recursive: true });

const headers = { 'Cartesia-Version': '2025-04-16', 'Content-Type': 'application/json' };
if (process.env.CARTESIA_API_KEY) headers['X-API-Key'] = process.env.CARTESIA_API_KEY;

for (const [i, line] of ep.lines.entries()) {
  const n = i + 1;
  const file = `${dir}/${String(n).padStart(2, '0')}.wav`;
  if (only && !only.has(n)) continue;
  if (existsSync(file) && !force) {
    console.log(`= ${file} ya existe (usa --force para regenerar)`);
    continue;
  }
  const res = await fetch('https://api.cartesia.ai/tts/bytes', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model_id: 'sonic-3',
      transcript: line.text,
      voice: { mode: 'id', id: voices[line.speaker].id },
      language: 'es',
      output_format: { container: 'wav', encoding: 'pcm_s16le', sample_rate: 44100 },
    }),
  });
  if (!res.ok) throw new Error(`Línea ${n}: ${res.status} ${await res.text()}`);
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${file} (${line.speaker} · ${voices[line.speaker].name})`);
}
