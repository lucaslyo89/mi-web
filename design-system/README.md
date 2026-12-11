Sistema visual de **Lucaslyo**, la marca personal de Lucas Gastón Benítez. Abarca diseño gráfico, UX/UI, motion y game design. Se usa para el portfolio web y las piezas que lo acompañan: CV, redes y presentaciones.

**Idea central:** el isotipo "LL" está hecho de trazos inclinados a 60° con curvas de pista. Esa diagonal es el motivo de todo el sistema: cortes de tarjeta, bandas, botones y transiciones. La marca combina estructura de producto (los navy) con energía de juego (el naranja).

## Contenido y voz

- **Persona y registro:** escribí en primera persona, en español rioplatense y con voseo: "Diseño", "Te muestro", "Escribime". Nada de "nosotros" ni de tercera persona corporativa.
- **Tono:** directo, concreto y con energía de jugador. Primero el resultado, después el proceso.
  - ✔ "Llevé Trivia Crack a YouTube sin perder la esencia del juego."
  - ✘ "Soy un apasionado del diseño que busca nuevos desafíos."
- **Mayúsculas:**
  - Titulares display (`display-*`), labels, tags, navegación y botones van siempre en MAYÚSCULAS.
  - Párrafos y subtítulos (`h3`, `h4`) van en oración normal, nunca Title Case.
- **Cifras:** solo reales y verificables ("+14 años", "2019 — Hoy"). Nada de porcentajes inventados.
- **Emoji:** no se usan. Para separar se usa el punto medio `·` y para fechas la raya `—`.
- **Nombres de proyectos y empresas:** se escriben como los escribe la empresa (etermax en minúscula dentro de su marca, Trivia Crack, Mercado Pago).

## Logo

- **Versiones:**
  - Horizontal (isotipo + LUCASLYO + sello DG): asset `Logos/lucaslyo-horizontal.png`.
  - Apilada: `Logos/lucaslyo-cuadrado.png`.
  - Isotipo en negativo sobre navy: `Logos/isotipo-negativo-navy.png`.
- **Colores permitidos** (según la guía):
  - Navy sobre blanco.
  - Blanco sobre `navy-800`, `green-500` u `orange-600`.
  - Navy, `green-500` u `orange-600` sobre blanco.
  - Negro (`black`) a una tinta.
- **En la web:** usá el isotipo blanco sobre `bg` oscuro o navy sobre `bg` claro. El isotipo naranja con textura queda solo para piezas de arte (portadas y posteos), no para la UI.
- **No hagas:** rotar, deformar, cambiar el tracking del wordmark, aplicar sombras ni biseles (la versión 3D `logo_V1` es histórica, no se usa), ni poner el logo sobre fotos sin un velo `bg`.
- **Área de resguardo:** como mínimo el alto del trazo corto de la "L" chica, alrededor de todo el logo.

## Color

Hay dos temas:
- **`dark`:** el default de la web. Es el tono de las portadas y de la experiencia gaming.
- **`light`:** para CV, documentos y casos que necesiten lectura larga.

Pedí siempre los colores por **rol**, no por valor crudo.

| Rol | dark | light | Para qué |
|---|---|---|---|
| `bg` | `navy-950` | `gray-50` | Fondo de página |
| `surface` / `surface-raised` | `navy-900` / `navy-800` | `white` / `gray-100` | Tarjetas, modales, inputs |
| `text` | `white` (17.6:1) | `navy-900` (13:1) | Titulares y párrafos |
| `text-muted` | `gray-300` (9.4:1) | `gray-800` (6.3:1) | Bajadas, metadatos |
| `accent-text` | `orange-300` (8.6:1) | `orange-700` | Eyebrows, links, palabras clave |
| `action` / `on-action` | `orange-600` / `white` | igual | CTA primario, uno por vista |
| `brand` | `blue-600` | `navy-800` | Bloques e isotipo; nunca texto chico en dark |
| `highlight` / `on-highlight` | `green-500` / `navy-950` | igual | Disciplina UX, éxito, datos |
| `focus` | `orange-300` | `blue-600` | Anillo de foco |

**Paleta de la guía (valores exactos)**
- **Primarios:** `navy-900` #002951, `navy-800` #003C68, `blue-600` #0175A4.
- **Secundarios:** `green-500` #45BB89, `mint-300` #92D3C1.
- **Terciarios:** `orange-600` #DC5200, `orange-300` #F4A44F, y la escala de grises K90 a K5.

**Derivados:** `navy-950` y `orange-700` no están en la guía. Se agregaron para el fondo web y para el contraste del naranja chico.

**Proporción por pantalla:** aproximadamente 70% `bg`/`surface`, 20% `text`, 7% `brand` + `highlight` y 3% `action`. El naranja es escaso a propósito: donde aparece, se mira.

**Contraste**
- El blanco sobre `orange-600` da **4.00:1**: alcanza solo para texto grande. Por eso el label de botón va a 19px bold (estilo `button`).
- `blue-600` sobre `navy-950` da 3.41:1: usalo como relleno o en texto de 24px o más.
- El verde nunca lleva texto blanco encima: siempre `on-highlight`.

**Gradientes:** los cinco de la guía están como tokens (`gradient-navy`, `gradient-green`, `gradient-orange`, `gradient-navy-green`, `gradient-navy-orange`). Usalos en bandas, en la mancha del hero y en separadores, nunca de fondo de texto largo. No hay gradientes violeta/azul.

## Tipografía

| Familia | Uso |
|---|---|
| **Big Shoulders Display** (`font-display`) | Display condensado, variable (100–900), licencia OFL: se autoaloja. Solo para `display-xl`, `display-l`, `display-m` y `display-s`, siempre en mayúsculas y en peso **800**. Para piezas más agresivas de gaming, 900. Reemplaza a Abolition, que se eliminó por licencia. |
| **Rajdhani** (`font-text`) | Todo lo demás: subtítulos, párrafos, UI, labels. Pesos 300 a 700. |

**Escala**
- **Display:** `display-xl` 120, `display-l` 80, `display-m` 56, `display-s` 40, todos en peso 800.
- **Texto:**
  - `h3` 28/700
  - `h4` 22/600
  - `body-l` 21
  - `body` 18
  - `body-s` 16
  - `label` 14/600 con tracking 0.18em
  - `button` 19/700
  - `caption` 14

**Reglas**
- Rajdhani es angosta y técnica: los párrafos van a **18px como mínimo, peso 500**, line-height 28px y ancho máximo `measure` (68ch). No uses Light (300) en texto menor a 28px.
- En mobile, `display-xl` baja a 64px y `display-l` a 48px.
- Las tipografías no se reemplazan por Inter, Roboto ni similares.

## Espaciado, grilla y layout

- **Escala de 4px:** `space-1` (4) a `space-32` (128).
- **Ritmo de sección:**
  - Padding vertical `space-24` en desktop y `space-16` en mobile.
  - Entre título y contenido, `space-12`.
- **Contenedor y grilla:**
  - Contenedor `container-max` de 1240px, con padding lateral `space-8` en desktop y `space-6` en mobile.
  - 12 columnas con gutter `space-8`. Los proyectos van en 3, 2 o 1 columnas.
- **Composición:** asimétrica y con tensión diagonal. Los titulares van alineados a la izquierda y los bloques de color o imagen empujan hacia la derecha y sangran por el borde, como en las portadas.

## Formas, bordes y sombras

- **Esquinas:** `radius-0` por defecto. La marca es angular: las curvas viven solo dentro del isotipo.
  - `radius-sm` (2px) para inputs y tags.
  - `radius-pill` solo para avatares y el sello circular "DG".
- **Diagonal:** `angle-brand` (-30deg con `skewX`) para bandas, el corte inferior de imágenes de tarjeta, los laterales del botón primario y las hairlines del eyebrow.
- **Bordes y sombras:**
  - Los bordes van en `border` a `hairline` (1px).
  - Hay solo dos sombras: `shadow-card` para hover de tarjeta y modal, y `shadow-action` para hover del CTA. Sin sombras en reposo.

## Imagen y textura

- **Arte de marca:** fondos oscuros con textura sutil (tela, piedra, asfalto), el isotipo como máscara sobre texturas de color (posteos) y líneas diagonales finas. Ver los assets en `Arte de marca/`.
- **Fotos de proyectos:**
  - Mockups limpios sobre `surface` o capturas reales en 16:10.
  - Nada de stock genérico de "gente en la oficina".
- **Foto de perfil:**
  - Retrato en blanco y negro.
  - Si lleva fondo de color, usá un gradiente de la guía (`gradient-navy` o `gradient-navy-orange`), no el violeta de la foto actual.
- **Texturas:** las de `materiales/` son de Unsplash o Envato. Usalas como overlay a menos del 15% de opacidad sobre `bg` y verificá su licencia antes de publicar.

## Motion

Viene del motion graphics: la diagonal también se mueve.

- **Duraciones:**
  - `duration-fast` (120ms) para hover.
  - `duration-base` (240ms) para tarjetas, filtros y modal.
  - `duration-slow` (480ms) para entradas de sección.
- **Curvas:** `ease-out` para entradas; `ease-in-out` para wipes diagonales.
- **Patrones:**
  - Las secciones entran con un wipe diagonal a `angle-brand`.
  - Los titulares display entran con desplazamiento de 24px más fade.
  - Los números de stat cuentan hacia arriba una sola vez.
- **Accesibilidad:** con `prefers-reduced-motion` todo pasa a cambio de estado sin animación. Nada de parallax ni autoplay con sonido.

## Iconografía

- La guía no define un set de íconos. El CV usa íconos de línea simples (contacto, secciones).
- **Regla:** íconos de línea, trazo de 1.5px, esquinas rectas, 24px, en `text` o `text-muted`. Nunca íconos de relleno multicolor ni emoji.
- **Logos de redes** (Behance, LinkedIn, Vimeo, GitHub): monocromos en `text-muted`; pasan a `text` en hover.
- Hasta que se defina el set, priorizá texto ("Behance ↗") por sobre íconos sueltos.

## Accesibilidad

- **Contraste:** todo texto cumple 4.5:1 en ambos temas (3:1 a partir de 24px, o de 19px en bold).
- **Foco:** anillo sólido de 2px en `focus` con offset de 2px en todos los interactivos, y nunca `outline: none` sin reemplazo.
- **Color con palabra:** las disciplinas se identifican por color **y** por palabra (tag). Los errores se marcan con borde y mensaje, no solo con color.
- **Áreas táctiles:** 44×44px como mínimo en mobile.

## Componentes

Todos los componentes usan el prefijo `ll-` y toman sus valores de los tokens:

- Button
- Tag
- SectionHeader
- ProjectCard
- StatBadge
- TimelineItem
- NavBar
- FormField
- DiagonalBand

Cada uno tiene sus reglas en su propia ficha.
