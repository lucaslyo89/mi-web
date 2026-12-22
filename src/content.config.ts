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
      categories: z.array(z.enum(['producto', 'game-design', 'direccion-de-arte'])),
      /** Etiqueta visible, por ejemplo "Propuesta" o "Curso". */
      label: z.string().optional(),
      cover: image(),
      coverAlt: z.string(),
      /** Miniatura de Trabajos y la Home, si la portada no funciona chica. Sin ella se usa la portada. */
      card: image().optional(),
      /** Imágenes que se alternan con la portada en el encabezado del caso. */
      headerImages: z.array(image()).default([]),
      /** Destacado en la grilla de Trabajos: ocupa el ancho completo. */
      highlight: z.boolean().default(false),
      /** Color del proyecto: fondo del panel donde se apoyan las pantallas de celular. */
      tone: z.string().default('#002951'),
      summary: z.string(),
      featured: z.boolean().default(false),
      order: z.number().default(99),
      /** Videos que reemplazan a una imagen del cuerpo (la imagen queda de póster). `src` es relativo a public/. */
      videos: z.array(z.object({ image: z.string(), src: z.string(), label: z.string() })).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
