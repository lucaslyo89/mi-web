import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/utils';

type Entry = CollectionEntry<'projects'>;
/** Proyecto con su slug, que sale del nombre del archivo (es/crackme.md → crackme). */
export type Project = Entry & { slug: string };

/** Proyectos de un idioma, ordenados por `order`. Los borradores solo se ven con `npm run dev` (o en un build de prueba con BORRADORES=1). */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection('projects', (p) => p.id.startsWith(`${lang}/`) && (import.meta.env.DEV || !!process.env.BORRADORES || !p.data.draft));
  return all
    .map((p) => ({ ...p, slug: p.id.slice(lang.length + 1) }))
    .sort((a, b) => a.data.order - b.data.order);
}

export const categories = ['producto', 'game-design', 'direccion-de-arte', 'branding', 'diseno-grafico', 'marketing'] as const;
