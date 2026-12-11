# Bitácora — Portfolio lucaslyo.com.ar

Registro de avances, decisiones y pendientes. La entrada más reciente va arriba.

**Formato de cada entrada**
- **Hecho:** qué se hizo.
- **Decisiones:** qué se definió y por qué.
- **Pendiente:** qué queda abierto.
- **Archivos:** qué se tocó.

---

## 2026-12-11 (cierre) — .gitignore y staging

**Hecho**
- Se creó `.gitignore`. Excluye `materiales/`, las fuentes `design-system/fonts/Abolition-*.otf` y archivos de sistema (`.DS_Store`, `._*`, `Thumbs.db`).
- Se agregaron al staging 37 archivos: `.gitignore`, `BRIEF.md`, `BITACORA.md` y `design-system/` (Rajdhani sí, por ser OFL). **Sin commit.**

- Commit `fe321bf` en la rama `brief-design-system`, a pedido de Lucas. Todavía no se pusheó.

- Se mergeó `brief-design-system` a `main` (fast-forward) y se pusheó a GitHub (`lucaslyo89/mi-web`), a pedido de Lucas, para conectar el proyecto de claude.ai.
- Flujo acordado:
  - El chat de claude.ai (Project) se usa para pensar, escribir y revisar referencias.
  - Claude Code aplica los cambios en el repo.
  - El repo es la fuente de verdad.

**Pendiente**
- Crear el Project en claude.ai y conectar el repo o cargar los archivos.
- Si se verifica la licencia web de Abolition, sacarla del `.gitignore`.

---

## 2026-12-11 (noche) — Rol definido y design system en el repo

**Hecho**
- Lucas eligió el titular de rol **Product & Game Designer**. Se actualizó en todo `BRIEF.md`.
- Se copió el design system a `design-system/`:
  - Archivos: `tokens.json`, `tokens.css`, README de marca, fuentes y componentes con sus vistas previas.
  - Logos en `assets/logos/`. En las vistas previas, las imágenes del artifact se reemplazaron por rutas locales.
- Se sumó al brief el flujo para hacer evolucionar el design system a partir de referencias web, con una tabla para registrarlas.

**Decisiones**
- La fuente de verdad del design system es `design-system/` en el repo. El artifact es la vista navegable y se sincroniza después de cada cambio.

**Pendiente**
- Recibir las referencias web.
- Licencia de Abolition: el `.otf` está en `design-system/fonts/`; si es comercial, no debería ir a un repo público.

**Archivos**
- `design-system/` (nuevo, sin commitear)
- `BRIEF.md`
- `BITACORA.md`

---

## 2026-12-11 (tarde) — Design system y posicionamiento

**Hecho**
- Design system "Lucaslyo" publicado como artifact privado: https://claude.ai/artifact/NzVexPRV49aNLsxZXgJAuY
  - Tokens: paleta exacta de la guía, temas oscuro (web) y claro (CV), tipografía, espaciado, radios, sombras, gradientes, ángulo de marca y motion.
  - Tipografías: archivos reales de Abolition y Rajdhani.
  - Assets: logos, arte de redes y guía en PDF.
  - Componentes: Button, Tag, SectionHeader, ProjectCard, StatBadge, TimelineItem, NavBar, FormField y DiagonalBand, más la portada del sistema.
- Swatches leídos de los `.ai`: aparecen naranjas que no coinciden con la guía (#F76500 y #F47E33).
- `BRIEF.md` reescrito como v2:
  - Perfil real, diferenciales y 3 opciones de posicionamiento (recomendada A+C con B en crecimiento).
  - Plan por fases.
  - Textos de hero, bio y contacto.
  - Inventario y borradores de casos, arquitectura del sitio y 10 preguntas abiertas.

**Decisiones (propuestas, a validar)**
- Rol: "Game & Product Designer" con la bajada "UX/UI · Motion · Dirección de arte".
- Web en tema oscuro y naranja solo para acciones.
- Inter queda fuera; se usan Abolition y Rajdhani.
- Gloud VR se saca si no se confirma.

**Pendiente**
- Responder las preguntas de la sección 12 del brief.
- Recibir los trabajos nuevos.
- Exportar el SVG del logo.
- Verificar la licencia web de Abolition.

**Archivos**
- `BRIEF.md` (reescrito, sin commitear)
- `BITACORA.md`

---

## 2026-12-11

**Hecho**
- Se inventarió `materiales/`. Se leyeron el CV (PDF), la guía de estilo (PDF), el texto del portfolio (`.txt`) y algunas imágenes de muestra.
- Datos que no coinciden con el sitio actual:
  - La paleta y las tipografías reales no son las del sitio.
  - Gloud VR no figura en ningún material.
  - Hay que confirmar el vínculo con Mercado Pago.
- No se pudieron leer: `.ai`, `.psd` y las páginas del portfolio como imagen (falta `pdftoppm`).
- Se revisaron los servidores MCP de la sesión. Están activos Figma, Adobe, Google, Claude Docs y Context7. Falta autenticar Google Docs y Slides, y los plugins de design (Atlassian, Notion, Slack, etc.).
- Se creó `BRIEF.md` a partir del contenido actual del sitio. Incluye objetivos, audiencia, mensaje, secciones, sistema visual, parte técnica y pendientes.
- Se creó esta bitácora.

**Decisiones**
- No se commitea nada hasta que Lucas lo pida.

**Pendiente**
- Responder las preguntas del inventario de materiales y después armar el posicionamiento, los textos y la versión 2 del brief.
- Decidir si `materiales/` va al `.gitignore` (pesa 1,1 GB).
- Definir el hosting y el deploy.
- Elegir el servicio para el formulario: seguir con `mailto:` o pasar a Formspree, Netlify u otro.
- Elegir la herramienta de analítica.
- Ver el resto de la lista en `BRIEF.md`, sección 8.

**Archivos**
- `BRIEF.md` (nuevo, sin commitear)
- `BITACORA.md` (nuevo, sin commitear)

---

## Historial previo (según git)

| Commit | Cambio |
|---|---|
| `2d686d5` | Portfolio inicial |
| `177aade` | Corrige citas, CSS del timeline, fallbacks de imágenes y video, formulario y mobile |
| `41a2114` | Quita el teléfono y generaliza la ubicación |
