/**
 * Versiones livianas de los videos de public/videos (los originales no se tocan):
 *   nombre.av1.mp4    misma medida en AV1, para navegadores de escritorio que lo leen
 *   nombre.movil.mp4  H.264 de 1120 px de ancho, para pantallas chicas
 * La página del caso elige sola (CasePage.astro); si falta una versión, usa el original.
 *
 *   npm run videos                 solo las que faltan
 *   npm run videos -- crackme      un proyecto        (--rehacer: las hace de nuevo)
 *
 * Necesita ffmpeg con libaom, libx264 y libvmaf: en el PATH o en la variable FFMPEG.
 * Cada video se comprime hasta pasar un piso de calidad (VMAF contra el original). Si así no ahorra al menos
 * un 20 %, esa versión no se guarda.
 */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const FF = process.env.FFMPEG || 'ffmpeg';
const ROOT = path.join(import.meta.dirname, '..', 'public', 'videos');
const args = process.argv.slice(2);
const only = args.find((a) => !a.startsWith('--'));
const redo = args.includes('--rehacer');
const THREADS = 4;
const WORKERS = Math.max(1, Math.floor(os.cpus().length / THREADS) - 1); // deja libre parte del procesador
const ff = (a) => run(FF, ['-hide_banner', '-nostdin', '-y', ...a], { maxBuffer: 1 << 26 });

const KINDS = {
  av1: { floor: 95, width: 1400, steps: [30, 25, 20], args: (q) => ['-c:v', 'libaom-av1', '-cpu-used', '6', '-crf', String(q), '-b:v', '0', '-row-mt', '1', '-tiles', '2x2'] },
  movil: { floor: 94, width: 1120, steps: [24, 21, 18], args: (q) => ['-vf', 'scale=1120:-2:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(q)] },
};

async function vmaf(file, src, width) {
  const s = `scale=${width}:-2:flags=bicubic,settb=AVTB,setpts=PTS-STARTPTS`;
  const { stderr } = await ff(['-i', file, '-i', src, '-lavfi', `[0:v]${s}[a];[1:v]${s}[b];[a][b]libvmaf=n_threads=${THREADS}:n_subsample=3`, '-f', 'null', '-']);
  return Number(stderr.match(/VMAF score: ([\d.]+)/)?.[1] ?? 0);
}

async function make({ src, kind }) {
  const k = KINDS[kind], out = src.replace(/\.mp4$/, `.${kind}.mp4`), tmp = `${out}.tmp.mp4`, name = path.relative(ROOT, out);
  const before = fs.statSync(src).size;
  if (kind === 'movil') {
    const { stderr } = await run(FF, ['-hide_banner', '-i', src]).catch((e) => e);
    if (Number(stderr.match(/Video:.*?, (\d+)x\d+/)?.[1]) <= k.width) return console.log(`- ${name}: el original ya es chico`);
  }
  let best = 0;
  for (const q of k.steps) {
    await ff(['-v', 'error', '-i', src, '-an', ...k.args(q), '-pix_fmt', 'yuv420p', '-threads', String(THREADS), '-movflags', '+faststart', tmp]);
    best = await vmaf(tmp, src, k.width);
    if (best >= k.floor) break;
  }
  const after = fs.statSync(tmp).size;
  const ok = best >= k.floor && after < before * 0.8;
  if (ok) fs.renameSync(tmp, out); else fs.rmSync(tmp);
  console.log(`${ok ? '✓' : '·'} ${name}: ${Math.round(before / 1024)} → ${Math.round(after / 1024)} KB, VMAF ${best.toFixed(1)}${ok ? '' : ' (no se guarda)'}`);
}

const jobs = fs.readdirSync(ROOT, { recursive: true }).map((f) => path.join(ROOT, f))
  .filter((f) => /\.mp4$/.test(f) && !/\.(av1|movil|tmp)\.mp4$/.test(f) && (!only || path.basename(path.dirname(f)) === only))
  .flatMap((src) => Object.keys(KINDS).map((kind) => ({ src, kind })))
  .filter(({ src, kind }) => redo || !fs.existsSync(src.replace(/\.mp4$/, `.${kind}.mp4`)));
console.log(`${jobs.length} versiones por hacer, de a ${WORKERS}`);
let failed = 0;
await Promise.all(Array.from({ length: WORKERS }, async () => {
  for (let j; (j = jobs.shift());) await make(j).catch((e) => { failed++; console.log(`✗ ${j.src}: ${String(e.stderr || e.message).slice(-300)}`); });
}));
process.exit(failed ? 1 : 0);
