// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import csp from './csp.mjs';

// Vista previa en GitHub Pages: el workflow define SITE y BASE
// (https://lucaslyo89.github.io + /mi-web). Sin variables: dominio final.
const site = process.env.SITE ?? 'https://lucaslyo.com.ar';
const base = process.env.BASE ?? '/';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-AR', en: 'en-US' } } }), csp()],
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: true,
      // La raíz "/" la resuelve src/pages/index.astro según el idioma del navegador.
      redirectToDefaultLocale: false,
    },
  },
});
