// @ts-check
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Content-Security-Policy por página. Al terminar el build recorre los HTML, calcula el hash de cada
 * script inline y escribe el <meta> justo después del charset: solo corre el código propio.
 * (El `security.csp` de Astro no suma el hash de los scripts `is:inline`, y el navegador los bloqueaba.)
 * Los estilos llevan 'unsafe-inline' porque hay atributos style (texturas, barras).
 * Lo que un <meta> no admite (frame-ancestors, HSTS y demás) va en public/_headers.
 * @returns {import('astro').AstroIntegration}
 */
export default function csp() {
  return {
    name: 'csp',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const pages = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
        for (const page of pages) {
          const file = join(root, page);
          const html = await readFile(file, 'utf8');
          const hashes = new Set();
          for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
            if (/\bsrc=/.test(attrs) || !code) continue;
            hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
          }
          const policy = [
            "default-src 'self'",
            ["script-src 'self'", ...hashes].join(' '),
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data:",
            "font-src 'self'",
            "connect-src 'self'",
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self' mailto:",
          ].join('; ');
          const out = html.replace(/<meta charset="?utf-8"?\s*\/?>/i, (m) => `${m}<meta http-equiv="Content-Security-Policy" content="${policy}">`);
          if (out === html) throw new Error(`CSP: no se encontró el charset en ${page}`);
          await writeFile(file, out);
        }
        logger.info(`CSP escrita en ${pages.length} páginas`);
      },
    },
  };
}
