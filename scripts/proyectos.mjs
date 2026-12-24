/**
 * Arma los casos a partir de las carpetas de "materiales/8- Casos para subir".
 *
 *   npm run proyectos                      revisa todas las carpetas y dice qué falta
 *   npm run proyectos:armar                además crea los casos nuevos, como borrador
 *   npm run proyectos:armar -- crackme     solo ese proyecto
 *   npm run proyectos:armar -- crackme --reemplazar   pisa un caso que ya existe
 *
 * Cada carpeta tiene un INFO.txt y las imágenes. El nombre del archivo dice dónde va cada una:
 *   portada, encabezado-2, encabezado-3 y <sección>-<número> (contexto-1, proceso-1, proceso-2…).
 *   Opcional: tarjeta, la miniatura de Trabajos y la Home cuando la portada no funciona recortada chica.
 * El campo ORDEN del INFO define el lugar en la web; sin él se usa el número de la carpeta.
 * Videos: los MP4 van en la subcarpeta animaciones/ y en el INFO, bajo === VIDEOS ===, se dice a qué imagen
 *   reemplazan: "proceso-1: ruleta.mp4" (opcional: "| descripción"). La imagen queda de póster.
 * Los borradores (`draft: true`) se ven con `npm run dev`, pero no se publican.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.join(import.meta.dirname, '..');
const IN = path.join(ROOT, 'materiales', '8- Casos para subir');
const args = process.argv.slice(2);
const build = args.includes('--armar');
const replace = args.includes('--reemplazar');
const only = args.find((a) => !a.startsWith('--'));

const SECTIONS = {
  contexto: { txt: 'CONTEXTO', es: 'Contexto', en: 'Context', must: true },
  problema: { txt: 'PROBLEMA', es: 'Problema', en: 'Problem' },
  rol: { txt: 'MI ROL', es: 'Mi rol', en: 'My role', must: true },
  proceso: { txt: 'PROCESO', es: 'Proceso', en: 'Process', list: true },
  mejoras: { txt: 'QUÉ SE MEJORÓ', es: 'Qué se mejoró', en: 'What improved' },
  resultado: { txt: 'RESULTADO', es: 'Resultado', en: 'Outcome' },
};
const CATS = { producto: 'producto', 'game design': 'game-design', 'direccion de arte': 'direccion-de-arte', branding: 'branding', 'diseno grafico': 'diseno-grafico', marketing: 'marketing' };
const TYPES = { propuesta: ['Propuesta', 'Proposal'], propio: ['Proyecto propio', 'Personal project'], curso: ['Curso', 'Course'] };

const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const empty = (s) => !s || /^(no se|no va|-+)\.?$/.test(plain(s)) || /\[FALTA/i.test(s);

/** INFO.txt: "CAMPO: valor", "# SECCIÓN" con texto debajo y "archivo: descripción". Las líneas con // son ayuda. */
function readInfo(file) {
  const fields = {}; const texts = {}; const alts = {}; const videos = {};
  let zone = 'datos'; let section = '';
  for (const raw of fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith('//')) continue;
    if (line.startsWith('===')) { zone = plain(line.replace(/=/g, '')); section = ''; continue; }
    if (zone === 'historia') {
      if (line.startsWith('#')) section = plain(line.replace(/^#+/, ''));
      else if (section) (texts[section] ??= []).push(line);
      continue;
    }
    const m = line.match(/^([^:]+):\s*(.*)$/);
    if (!m) continue;
    if (zone === 'imagenes') alts[plain(m[1]).replace(/\.\w+$/, '')] = m[2].trim();
    else if (zone === 'videos') { const [file, label] = m[2].split('|').map((v) => v.trim()); if (file) videos[plain(m[1]).replace(/\.\w+$/, '')] = { file, label }; }
    else fields[plain(m[1])] = m[2].trim();
  }
  for (const k in texts) texts[k] = texts[k].join('\n').trim();
  return { fields, texts, alts, videos };
}

async function readProject(dir) {
  const errors = []; const warnings = [];
  const folder = path.join(IN, dir);
  const slug = plain(dir.replace(/^\d+[-_ .]*/, '')).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const infoFile = path.join(folder, 'INFO.txt');
  if (!fs.existsSync(infoFile)) return { dir, slug, errors: ['No está el INFO.txt'], warnings };
  const info = readInfo(infoFile);
  const f = info.fields;

  for (const k of ['nombre', 'cliente', 'que hice', 'resumen']) if (empty(f[k])) errors.push(`Falta completar ${k.toUpperCase()}`);
  if (!/^\d{4}$/.test(f['ano'] ?? '')) errors.push('Falta el AÑO (cuatro números)');
  const cats = (f['categoria'] ?? '').split(',').map((c) => CATS[plain(c)]).filter(Boolean);
  if (!cats.length) errors.push('Falta la CATEGORÍA: Producto, Game design, Dirección de arte, Branding, Diseño gráfico o Marketing');
  for (const s of Object.values(SECTIONS)) {
    if (/\[FALTA/i.test(info.texts[plain(s.txt)] ?? '')) errors.push(`${s.txt}: queda una parte marcada con [FALTA], completala o borrala`);
    else if (empty(info.texts[plain(s.txt)])) (s.must ? errors : warnings).push(`Falta el texto de ${s.txt}${s.must ? '' : ' (la sección no se muestra)'}`);
  }

  // Imágenes: el nombre dice el lugar; el tamaño y la forma, el formato.
  const images = { portada: null, card: null, header: [], sections: {} };
  const files = fs.readdirSync(folder).filter((n) => /\.(jpe?g|png|webp|tiff?)$/i.test(n)).sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));
  for (const name of files) {
    const id = plain(name.replace(/\.\w+$/, ''));
    const meta = await sharp(path.join(folder, name)).metadata();
    const img = { id, name, file: path.join(folder, name), w: meta.width, h: meta.height, alt: info.alts[id] ?? '' };
    const [, key] = id.match(/^([a-z]+)-\d+$/) ?? [];
    if (id === 'portada') images.portada = img;
    else if (id === 'tarjeta') { images.card = img; continue; }
    else if (key === 'encabezado') images.header.push(img);
    else if (SECTIONS[key]) (images.sections[key] ??= []).push(img);
    else { warnings.push(`${name}: no reconozco el nombre, no se usa`); continue; }
    if (empty(img.alt) && key !== 'encabezado') warnings.push(`${name}: falta decir qué muestra`);
  }
  if (fs.readdirSync(folder).some((n) => /\.(mp4|mov|webm|gif)$/i.test(n))) warnings.push('Hay videos o GIF sueltos: los MP4 van en la subcarpeta animaciones/');
  const videos = [];
  const inSections = Object.values(images.sections).flat();
  for (const [id, v] of Object.entries(info.videos)) {
    const file = path.join(folder, 'animaciones', v.file);
    const img = inSections.find((i) => i.id === id);
    if (!/\.mp4$/i.test(v.file)) errors.push(`VIDEOS: ${v.file} tiene que ser MP4`);
    else if (!fs.existsSync(file)) errors.push(`VIDEOS: no encuentro animaciones/${v.file}`);
    else if (!img) errors.push(`VIDEOS: ${v.file} reemplaza a "${id}", que no es una imagen de las secciones`);
    else videos.push({ image: id, file, name: v.file.toLowerCase(), label: v.label || img.alt });
  }

  const size = (img, min) => { if (img.w < min) warnings.push(`${img.name}: mide ${img.w} px de ancho y conviene ${min} o más; se puede ver pixelada`); };
  if (!images.portada) errors.push('Falta la imagen "portada"');
  for (const img of [images.portada, ...images.header].filter(Boolean)) {
    size(img, 2880);
    if (Math.abs(img.w / img.h - 16 / 9) > 0.1) warnings.push(`${img.name}: no es 16:9 (2880 × 1620), se va a recortar`);
  }
  if (!images.header.length) warnings.push('Sin "encabezado-2": el encabezado queda fijo, sin transición');

  // Cada sección se parte en renglones: celulares juntos; el resto, de a dos, y si sobra una va primero y a lo ancho.
  const rows = {};
  for (const [key, list] of Object.entries(images.sections)) {
    if (empty(info.texts[plain(SECTIONS[key].txt)])) errors.push(`Hay imágenes de "${key}" pero falta el texto de esa sección`);
    const phones = list.filter((i) => i.w / i.h < 0.65);
    const rest = list.filter((i) => i.w / i.h >= 0.65);
    rows[key] = [];
    // Si las medidas ya dicen el formato (16:10 de 2480 o más = a lo ancho; el resto, de a dos), se respeta el orden
    const byShape = [];
    for (const i of rest) {
      if (i.w >= 2480 && i.w / i.h > 1.45) byShape.push([i]);
      else if (byShape.at(-1)?.open) { byShape.at(-1).push(i); byShape.at(-1).open = false; }
      else byShape.push(Object.assign([i], { open: true }));
    }
    if (byShape.some((r) => r.length === 2) && !byShape.some((r) => r.open)) { byShape.flat().forEach((i) => size(i, 1400)); rows[key].push(...byShape); rest.length = 0; }
    if (rest.length % 2) { size(rest[0], 2480); rows[key].push([rest.shift()]); }
    while (rest.length) { const pair = rest.splice(0, 2); pair.forEach((i) => size(i, 1400)); rows[key].push(pair); }
    if (phones.length && phones.length < 3) errors.push(`${key}: hay ${phones.length} pantalla(s) de celular; tienen que ser 3 o más, o un mockup horizontal`);
    if (phones.length > 6) warnings.push(`${key}: ${phones.length} pantallas de celular juntas son muchas, conviene hasta 5`);
    phones.forEach((i) => size(i, 750));
    if (phones.length) rows[key].push(phones);
  }
  return { dir, slug, info, cats, images, rows, videos, errors, warnings, order: Number(f['orden'] || (dir.match(/^\d+/)?.[0] ?? 99)) };
}

/** Color del panel de los celulares: el del INFO o el dominante de la portada. */
async function toneOf(p) {
  const given = p.info.fields['color'];
  if (/^#[0-9a-f]{6}$/i.test(given ?? '')) return given;
  const { dominant: c } = await sharp(p.images.portada.file).stats();
  return `#${[c.r, c.g, c.b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

async function writeProject(p) {
  const out = path.join(ROOT, 'src/assets/projects', p.slug);
  fs.mkdirSync(out, { recursive: true });
  const save = async (img, max, as = img.id) => {
    await sharp(img.file).rotate().flatten({ background: '#fff' }).resize({ width: max, withoutEnlargement: true })
      .jpeg({ quality: 90, chromaSubsampling: '4:4:4', mozjpeg: true }).toFile(path.join(out, `${as}.jpg`));
    return `../../../assets/projects/${p.slug}/${as}.jpg`;
  };
  const cover = await save(p.images.portada, 2880, 'cover');
  const card = p.images.card ? await save(p.images.card, 2560, 'card') : null;
  const header = [];
  for (const img of p.images.header) header.push(await save(img, 2880));
  const paths = new Map();
  for (const row of Object.values(p.rows).flat()) for (const img of row) paths.set(img, await save(img, row.length > 2 ? 1000 : row.length === 2 ? 1600 : 2480));
  // Los videos se sirven tal cual desde public/videos/<slug>/
  const vOut = path.join(ROOT, 'public/videos', p.slug);
  fs.rmSync(vOut, { recursive: true, force: true });
  if (p.videos.length) fs.mkdirSync(vOut, { recursive: true });
  for (const v of p.videos) fs.copyFileSync(v.file, path.join(vOut, v.name));

  const f = p.info.fields; const q = JSON.stringify; const tone = await toneOf(p);
  const services = f['que hice'].split(',').map((s) => s.trim()).filter(Boolean);
  const link = empty(f['enlace']) ? null : f['enlace'].split('|').map((v) => v.trim());
  const type = Object.entries(TYPES).find(([k]) => plain(f['tipo'] ?? '').includes(k))?.[1];
  // "Identidad, UI y flujos": en minúscula salvo las siglas (UI, UX/UI)
  const low = (s, i) => (i && /^\p{Lu}\p{Ll}/u.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
  const line = (and) => { const l = services.map(low); return l.length > 1 ? `${l.slice(0, -1).join(', ')} ${and} ${l.at(-1)}` : l[0]; };
  for (const lang of ['es', 'en']) {
    const body = Object.entries(SECTIONS).flatMap(([key, s]) => {
      const text = p.info.texts[plain(s.txt)];
      if (empty(text)) return [];
      const steps = text.split('\n').map((l) => l.replace(/^(\d+[.)-]|[-•*])\s*/, '').trim()).filter(Boolean);
      const imgs = (p.rows[key] ?? []).map((row) => row.map((i) => `![${i.alt.replace(/[[\]]/g, '')}](${paths.get(i)})`).join('\n'));
      // Cada renglón es un párrafo; en "Qué se mejoró" la primera oración va resaltada
      const paras = steps.map((l) => (key === 'mejoras' ? l.replace(/^([^.]+\.)\s+/, '**$1** ') : l));
      return [`## ${s[lang]}`, s.list ? steps.map((l, i) => `${i + 1}. ${l}`).join('\n') : paras.join('\n\n'), ...imgs];
    });
    const front = [
      `title: ${q(f['nombre'])}`, `client: ${q(f['cliente'])}`, `year: ${f['ano']}`,
      `services: ${q(services)}`, `servicesLine: ${q(line(lang === 'es' ? 'y' : 'and'))}`, `categories: ${q(p.cats)}`,
      ...(type && plain(type[0]) !== plain(f['cliente']) ? [`label: ${q(type[lang === 'es' ? 0 : 1])}`] : []),
      `cover: ${cover}`, ...(card ? [`card: ${card}`] : []), `coverAlt: ${q(p.images.portada.alt)}`, `headerImages: ${q(header)}`,
      `tone: ${q(tone)}`,
      `summary: ${q(f['resumen'])}`, `order: ${p.order}`,
      ...(link ? [`link: ${q({ label: link[0], href: link[1] })}`] : []),
      ...(p.videos.length ? [`videos: ${q(p.videos.map((v) => ({ image: v.image, src: `videos/${p.slug}/${v.name}`, label: v.label })))}`] : []),
      'draft: true',
    ];
    const note = lang === 'en' ? '\n<!-- Borrador: texto en español, falta traducir -->\n' : '';
    fs.writeFileSync(path.join(ROOT, 'src/content/projects', lang, `${p.slug}.md`), `---\n${front.join('\n')}\n---\n${note}\n${body.join('\n\n')}\n`);
  }
}

if (!fs.existsSync(IN)) { console.error(`No encuentro la carpeta ${IN}`); process.exit(1); }
const dirs = fs.readdirSync(IN, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name);
let shown = 0;
for (const dir of dirs) {
  const p = await readProject(dir);
  if (only && p.slug !== only) continue;
  shown++;
  console.log(`\n${dir}`);
  p.errors.forEach((e) => console.log(`  ✗ ${e}`));
  p.warnings.forEach((w) => console.log(`  ! ${w}`));
  if (p.errors.length) { console.log('  → Incompleto: no se puede armar todavía'); continue; }
  const exists = ['es', 'en'].some((l) => fs.existsSync(path.join(ROOT, 'src/content/projects', l, `${p.slug}.md`)));
  if (!build) console.log(`  → Listo para armar${exists ? ' (ya existe en la web: necesita --reemplazar)' : ''}`);
  else if (exists && !replace) console.log('  → Ya existe en la web: no se tocó. Para pisarlo, sumá --reemplazar');
  else { await writeProject(p); console.log(`  ✓ Borrador creado. Para verlo: npm run dev → /es/trabajos/${p.slug}/`); }
}
if (!shown) console.log(only ? `No hay una carpeta para "${only}"` : 'No hay proyectos: copiá la carpeta _PLANTILLA y ponele nombre');
