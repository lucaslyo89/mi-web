import es from './es.json';
import en from './en.json';

export const locales = ['es', 'en'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'es';

const dict = { es, en } as const;
export type Key = keyof typeof es;

/** Devuelve el texto de interfaz en el idioma pedido. */
export function t(lang: Lang, key: Key): string {
  return dict[lang][key] ?? dict[defaultLang][key];
}

/** Páginas del sitio y su slug en cada idioma. */
export const routes = {
  home: { es: '', en: '' },
  work: { es: 'trabajos', en: 'work' },
  about: { es: 'sobre-mi', en: 'about' },
  contact: { es: 'contacto', en: 'contact' },
} as const;
export type Page = keyof typeof routes;

/** Base del sitio sin barra final: "" en el dominio, "/mi-web" en GitHub Pages. */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Antepone la base a una ruta absoluta del sitio: withBase('/es/') → /mi-web/es/ */
export function withBase(path: string): string {
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

/** URL de una página en un idioma: /es/trabajos/, /en/work/ */
export function url(lang: Lang, page: Page): string {
  const slug = routes[page][lang];
  return withBase(slug ? `/${lang}/${slug}/` : `/${lang}/`);
}

/** URL de un caso: /es/trabajos/crackme/, /en/work/crackme/ */
export function projectUrl(lang: Lang, slug: string): string {
  return withBase(`/${lang}/${routes.work[lang]}/${slug}/`);
}

export function otherLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}

export function getLangFromUrl(u: URL): Lang {
  const parts = u.pathname.replace(BASE, '').split('/');
  return (locales as readonly string[]).includes(parts[1]) ? (parts[1] as Lang) : defaultLang;
}
