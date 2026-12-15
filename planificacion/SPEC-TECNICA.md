# Spec técnica — Portfolio Lucaslyo (v1, 14/12/2026)

Para Claude Code. Leer junto con `ESTRUCTURA-WEB.md` (estructura, look y medidas) y `COPY-WEB.md` (textos ES/EN).
Pantallas de referencia: canvas https://claude.ai/artifact/VWjKp6rFuYvFHv5M8XVURD y sus fuentes en `pantallas-v3/`.

## Stack (recomendado, a confirmar por Lucas)
- **Astro** (última estable), sitio estático. TypeScript.
- **GSAP** (+ ScrollTrigger) para animaciones. **Lenis** para scroll suave.
- CSS propio con variables (sin framework de UI). Tokens tomados de `design-system/`.
- Fuentes self-hosted: Rajdhani (500/600/700) y Big Shoulders Display (variable, 800).
- Deploy: Netlify o Vercel (a definir). Formulario: Netlify Forms o Formspree (a definir).

## Idiomas
- i18n nativo de Astro: `locales: ["es", "en"]`, `defaultLocale: "es"`, `prefixDefaultLocale: true` → URLs `/es/...` y `/en/...`. La raíz `/` redirige según el idioma del navegador (con fallback a `/es/`).
- Textos de interfaz en `src/i18n/es.json` y `src/i18n/en.json` (se cargan desde `COPY-WEB.md`).
- Botón ES/EN en la nav: lleva a la misma página en el otro idioma. `hreflang` + `<html lang>` correctos.

## Proyectos (lo más importante para crecer)
Lucas va a sumar varios proyectos después, así que cargar uno NO debe requerir programar.
- Content collection `projects` con el loader `glob()`: un archivo Markdown por proyecto y por idioma.
  `src/content/projects/es/crackme.md`, `src/content/projects/en/crackme.md`
- Imágenes en `src/assets/projects/<slug>/` (optimizadas con `astro:assets`).
- Frontmatter (schema con zod):
  ```yaml
  title: CrackMe
  slug: crackme
  client: etermax
  year: 2021            # opcional mientras falte
  services: [Identidad, UI, Mobile]
  categories: [producto, game-design]   # filtros de /trabajos
  cover: ../../assets/projects/crackme/cover.jpg
  hoverColor: "#E9EAEB"  # fondo de la imagen flotante
  summary: Frase gancho de 1-2 líneas
  featured: true        # aparece en el Home
  order: 1
  draft: false
  ```
- El cuerpo del .md es el caso (contexto, problema, rol, proceso, resultado). Página de caso: plantilla única.
- Ahora se cargan los 4 casos actuales como ejemplo con lo que hay; el resto se suma después.
- Imágenes de la app interna de etermax: difuminar o reemplazar las caras de personas antes de publicar.

## Páginas
| Ruta | Contenido |
|---|---|
| `/[lang]/` | Home: hero gris + nombre en marquesina, intro, trabajos `featured`, footer |
| `/[lang]/trabajos` (`/en/work`) | Filtros por categoría + toggle lista/grilla |
| `/[lang]/trabajos/[slug]` | Caso: portada, datos (cliente, año, servicios), cuerpo, siguiente proyecto |
| `/[lang]/sobre-mi` (`/en/about`) | Bio, stats, servicios 01–03, marcas, CV |
| `/[lang]/contacto` (`/en/contact`) | Formulario 01–05 + datos |
| `404` | Mismo estilo, botón al Home |

## Componentes
`Nav` (fija, con ES/EN y menú lateral en mobile), `Button` (primary, secondary, ghost), `SectionHeader`, `DiagonalBand`, `WorkRows` (con imagen flotante), `ProjectCard`, `Footer` (hora local en vivo), `Loader` y la cortina de transición.

## Motion
- **Transición entre páginas:** cortina en diagonal (-30°) con el nombre de la página destino.
- **Carga inicial:** contador de 0 a 100 con barra de avance en diagonal, solo en la primera visita de la sesión.
- **Hero:** las bandas de color entran deslizando y el nombre hace glitch.
- **Textos:** los titulares entran por línea con 24px y fade.
- **Bloques:** wipe diagonal en tarjetas e imágenes; los stats cuentan una sola vez.
- **Filas de trabajo:** imagen flotante con corte diagonal y etiqueta "Ver caso".
- Todo respeta `prefers-reduced-motion`.

## Responsive
- Breakpoints: 540 / 800 / 1024 / 1440.
- Mobile: nav en hamburguesa, filas de trabajo con imagen visible (sin hover), botones circulares más chicos, footer en una columna.

## Calidad
- Lighthouse ≥ 90 en Performance, Accesibilidad, SEO.
- Contraste AA (el gris del hero `#999D9E` con texto blanco solo para el nombre gigante).
- SEO: título y descripción por página e idioma, Open Graph con imagen, sitemap.
- Analítica liviana (a definir: Plausible o GA4).

## Pendientes de Lucas (no bloquean el código)
- Confirmar stack, hosting y servicio de formulario.
- Años de los casos, nuevos proyectos e imágenes.
- Qué marcas se pueden nombrar además de etermax.
- Foto (opcional) para Sobre mí y PDF del CV.
