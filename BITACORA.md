# Bitácora — Portfolio lucaslyo.com.ar

Registro de avances, decisiones y pendientes. La entrada más reciente va arriba.

**Formato de cada entrada**
- **Hecho:** qué se hizo.
- **Decisiones:** qué se definió y por qué.
- **Pendiente:** qué queda abierto.
- **Archivos:** qué se tocó.

---

## 2026-12-14 — Planificación de la web

**Hecho**
- En el chat de claude.ai se armaron la estructura de la web (calcada de la web de referencia), los textos ES/EN, la spec técnica y el prompt de arranque para Claude Code.
- Se diseñaron las pantallas v3: Main/Home, Trabajos/Work, SobreMi/About y Contacto/Contact, en español y en inglés.
- Se sacaron del portfolio PDF las portadas de los 4 casos.
- Todo quedó en `planificacion/`.

**Decisiones**
- Stack recomendado: Astro con i18n (`/es`, `/en`), GSAP + Lenis y CSS propio con tokens.
- Los proyectos se cargan como Markdown en una content collection, para sumar casos sin programar.
- `referencias/` (HTML guardado de la referencia y capturas) queda solo en local, en `.gitignore`. Tampoco se sube `planificacion/pantallas-v2/`, que quedó vieja.

**Pendiente**
- Confirmar hosting y servicio de formulario.
- Completar los placeholders: email, redes y años de los casos.

**Archivos**
- `planificacion/` (nueva), `.gitignore`, `BITACORA.md`

---

## 2026-12-12 — Casos del portfolio en el repo

**Hecho**
- Se cerró en claude.ai el borrador de los casos (doc "Casos del portfolio: borrador v1").
- Se subieron a `contenido/casos/` CrackMe, Trivia Crack en YouTube y Gloud VR, un Markdown por caso, más `contenido/README.md` con el estado y el material a juntar.

**Decisiones**
- Gloud VR fue una propuesta propia para entrar a Turner Argentina y quedó en propuesta. Va con la etiqueta "Propuesta".
- App social y Gestión del Desempeño se unen en un solo caso: "Herramientas internas de etermax", anonimizado.
- Se lanza sin reel; los reels de motion y más trabajos se suman después.
- Estructura de cada caso: contexto, problema, rol, proceso, qué se mejoró y resultado. Impacto cualitativo, sin métricas.

**Pendiente**
- Caso "Herramientas internas de etermax": redactado en el doc, todavía no se sube porque el repo es público y describe productos internos de etermax. Lo decide Lucas.
- Completar los `[falta]` y validar los `[supuesto]` de cada caso.
- Juntar el material de `contenido/README.md`.
- Después del merge: `git pull` en la carpeta `web_lucaslyo` para que el chat y Claude Code vean lo mismo.

**Archivos**
- `contenido/README.md`, `contenido/casos/*.md` (nuevos), `BITACORA.md`

---

## 2026-12-11 (noche, 4) — Carpeta vinculada al chat

**Hecho**
- Lucas vinculó la carpeta completa `web_lucaslyo` al Project de claude.ai. El chat lee los archivos locales en vivo, sin pasar por GitHub ni tocar Sync.

**Decisiones**
- Un archivo lo edita una sola parte a la vez (chat o Claude Code).
- Git (commit y push) lo maneja solo Claude Code, cuando Lucas pide "subí los cambios".
- **Prueba confirmada:** el chat escribe directo en la carpeta (agregó una línea de prueba en `BITACORA.md`, que después se borró). `avances/` deja de ser necesaria.

**Pendiente**
- Nada de este punto.

---

## 2026-12-11 (noche, 3) — Sincronización chat → repo (Claude Code)

**Hecho**
- Se volcaron al repo los avances de la carpeta `avances/` (trabajados en el chat de claude.ai):
  - `BRIEF.md` y `BITACORA.md` reemplazados por sus versiones nuevas.
  - `PLAN-CONTENIDO.md` guardado en `plan/PLAN-CONTENIDO.md`.
- Se aplicó en `design-system/` el pendiente del cambio de tipografía, copiado del artifact:
  - Archivos: `tokens.json`, `tokens.css`, `README.md`, `bundle.css`, la portada y `design-system.json`.
  - Fuente nueva: `fonts/BigShouldersDisplay-Variable.woff2` con su licencia OFL.
- Se borraron las copias locales de `Abolition-*.otf` en `design-system/fonts/`. Los originales siguen en `materiales/`.
- `.gitignore`: se sacó la regla de Abolition (ya no hace falta) y se agregó `avances/` como bandeja de entrada, para no duplicar archivos en el repo.
- Commit y push a `main`.

**Decisiones**
- Flujo de sincronización: el chat deja los archivos en `avances/`, Claude Code los compara, los vuelca al repo, commitea y pushea. Después hay que tocar Sync en el Project de claude.ai.

**Pendiente**
- Las respuestas a la sección 8 de `plan/PLAN-CONTENIDO.md` y el lote 1 de material.
- Validar los `[SUPUESTO]` del plan (correcciones del hero y las stats en la sección 7). Todavía no se aplicaron al brief.

**Archivos**
- `BRIEF.md`, `BITACORA.md`, `plan/PLAN-CONTENIDO.md`, `design-system/`, `.gitignore`

---

## 2026-12-11 (noche, 2) — Plan de contenido

**Hecho**
- Se armó `plan/PLAN-CONTENIDO.md`: estructura del sitio, orden de casos, material faltante por caso y lista de subida por lotes.

**Decisiones (propuestas, a validar)**
- Home con 6 destacados: CrackMe, proyecto propio de game design, Mil Grados (PlayStation/Nintendo), Trivia Crack en YouTube, Gloud VR, Mercado Pago POS.
- "Más proyectos": herramientas internas etermax (App social + Gestión del Desempeño fusionados, anonimizado), Tutatú (curso), branding, reel.
- Dos formatos de caso: completo y visual.
- Botón Contacto fijo en la nav; CTA de contacto al final de cada caso.
- Corregir el hero: etermax en pasado (2019-2024), stat "7 años en videojuegos" en vez de "+7 en etermax".

**Pendiente**
- Respuestas de Lucas (cantidad de proyectos propios, qué es Gloud VR, fusión de casos, reel).
- Lote 1 de material.

**Archivos**
- `plan/PLAN-CONTENIDO.md` (nuevo), `BITACORA.md`

---

## 2026-12-11 (noche) — Tipografía display: Big Shoulders Display

**Hecho**
- Se reemplazó Abolition por **Big Shoulders Display** en el artifact del design system: tokens (`tokens.json` y `tokens.css`), README, `bundle.css` y la portada.
- Se subió la fuente variable autoalojada (`fonts/BigShouldersDisplay-Variable.woff2`, subset latino, cubre español) y su licencia (`fonts/OFL-BigShouldersDisplay.txt`).
- Se borraron los cuatro `Abolition-*.otf` del artifact.

**Decisiones**
- Los estilos `display-*` pasan de peso 400 a **800**, el que más se parece al negro condensado de Abolition. Tamaños, interlineado y tracking quedan igual.
- Se elimina el token `font-display-sharp` (Abolition Sharp). Para piezas más agresivas de gaming se usa la misma familia en peso 900.

**Pendiente**
- Aplicar el mismo cambio en `design-system/` del repo `lucaslyo89/mi-web` (no está conectado a este proyecto): copiar tokens, README, `bundle.css` y la fuente desde el artifact, borrar `Abolition-*.otf` y sacarlos del `.gitignore`.
- Revisar en pantalla el hero y los títulos de sección; si el bloque queda muy apretado, subir el tracking de `display-xl` a 0.02em.

**Archivos**
- Artifact del DS, `BITACORA.md`, `BRIEF.md` (secciones 10 y 11)

---

## 2026-12-11 (noche) — Respuestas a las preguntas abiertas del brief

**Hecho**
- Se respondieron las preguntas de la sección 12 de `BRIEF.md`.

**Decisiones**
- **etermax:** trabajó ahí hasta abril de 2024, así que va en pasado. Gestión del Desempeño fue un proyecto interno para RR. HH. Se muestra **anonimizado** (wireframes y flujos sin datos reales).
- **Métricas:** no hay datos de CrackMe ni del canal de YouTube de Trivia Crack. Los casos cuentan el impacto de forma cualitativa: problema, intervención y cambio.
- **Mercado Pago POS:** fue un proyecto real para el cliente, un trabajo puntual. Va como caso real.
- **Tutatú:** proyecto de formación en Digital House, con rol de UX/UI. Se etiqueta como proyecto de curso.
- **Gloud VR:** es un proyecto real y se mantiene.
- **Modalidad:** no se aclara en la web. Lo prioritario es que lo contacten, así que va un CTA de contacto visible en el hero y al final de cada caso.
- **Abolition:** se elimina y se reemplaza por **Big Shoulders Display** (Google Fonts, OFL, variable), que se puede autoalojar. Se eligió entre Anton, Big Shoulders Display y Bebas Neue por su aire industrial y gamer, que conversa con Rajdhani y con la diagonal.
- **Proyecto propio de game design:** Lucas ya tiene proyectos propios y los va a subir. Ya no hace falta crear uno de cero.
- **Fotos de PlayStation y Nintendo (Mil Grados):** Lucas las va a subir de a poco. Antes se planifica todo.

**Pendiente**
- ~~Cambiar la tipografía display en el artifact del DS~~ (hecho, ver entrada de arriba). Falta en `design-system/` del repo.
- Planificar el contenido completo: casos, orden y qué material falta de cada uno.
- Recibir los proyectos de game design y el material de Mil Grados.

**Archivos**
- `BITACORA.md`, `BRIEF.md` (sección 12 marcada como respondida)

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
