import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Proyectos: un Markdown por proyecto y por idioma.
 *   src/content/projects/es/crackme.md
 *   src/content/projects/en/crackme.md
 * Para sumar un proyecto se copia uno existente y se cambian los datos.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      year: z.number().optional(),
      services: z.array(z.string()),
      /** Línea de servicios que se ve en las filas del Home. */
      servicesLine: z.string(),
      tags: z.array(z.string()).default([]),
      categories: z.array(z.enum(['producto', 'game-design', 'direccion-de-arte', 'branding', 'diseno-grafico', 'marketing'])),
      /** Etiqueta visible, por ejemplo "Propuesta" o "Curso". */
      label: z.string().optional(),
      cover: image(),
      coverAlt: z.string(),
      /** Miniatura de Trabajos y la Home, si la portada no funciona chica. Sin ella se usa la portada. */
      card: image().optional(),
      /** Imágenes que se alternan con la portada en el encabezado del caso. */
      headerImages: z.array(image()).default([]),
      /** Color del proyecto: fondo del panel donde se apoyan las pantallas de celular. */
      tone: z.string().default('#002951'),
      summary: z.string(),
      /** Lugar en la web: los 5 primeros van en la Home y en Trabajos van a lo ancho el 1, el 6, el 11… (data/grid.ts). */
      order: z.number().default(99),
      /** Dónde ver el proyecto publicado, por ejemplo Google Play. */
      link: z.object({ label: z.string(), href: z.url() }).optional(),
      /** Videos que reemplazan a una imagen del cuerpo (la imagen queda de póster). `src` es relativo a public/. */
      videos: z.array(z.object({ image: z.string(), src: z.string(), label: z.string() })).default([]),
      /** Pieza interactiva propia del caso (src/components/case/). */
      extra: z.enum(['trivia', 'bici', 'revista', 'laboratorio']).optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
