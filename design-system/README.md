Sistema visual de **Lucaslyo**, la marca personal de Lucas Gastón Benítez. Abarca diseño gráfico, UX/UI, motion y game design. Se usa para el portfolio web y las piezas que lo acompañan: CV, redes y presentaciones.

**Idea central:** el isotipo "LL" está hecho de trazos inclinados a 60° con curvas de pista. Esa diagonal es el motivo de todo el sistema: cortes de tarjeta, bandas, botones y transiciones. La marca combina estructura de producto (los navy) con energía de juego (el naranja).

## Contenido y voz

- **Persona y registro:** escribí en primera persona, en español rioplatense y con voseo: "Diseño", "Te muestro", "Escribime". Nada de "nosotros" ni de tercera persona corporativa.
- **Tono:** directo, concreto y con energía de jugador. Primero el resultado, después el proceso.
  - ✔ "Llevé Trivia Crack a YouTube sin perder la esencia del juego."
  - ✘ "Soy un apasionado del diseño que busca nuevos desafíos."
- **Mayúsculas:**
  - Van en MAYÚSCULAS el nombre del hero, los labels (eyebrows), los tags y el wordmark del menú.
  - Titulares display, párrafos, subtítulos, links del menú y botones van en oración normal, nunca en Title Case.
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
- **Vector:** `assets/logos/isotipo.svg` (de "Logo Animacion.svg"). Son tres "L" escalonadas, cada una en su propio path: grande (`#00204b`), media (`#00305b`) y chica (`#004583`). Así se pueden animar por separado.
- **Sobre fondo oscuro:** las tres capas van de blanco a celeste (`#ffffff`, `#a8c3e0`, `#4f9ee3`).
- **En la web:** en la UI (menú, favicon, cortina hacia la home) va el isotipo plano. El isotipo con textura de fluido animada es una pieza de arte: se usa en el hero, en los encabezados de Trabajos, Sobre mí y Contacto, en el 404 y en redes, nunca como ícono de interfaz.
- **Animación:** en la carga se dibujan los contornos y las tres L se llenan de abajo hacia arriba con un borde diagonal que sigue el porcentaje; al final se abren en diagonal, hacen una pausa y vuelven sin rebote. En la cortina hacia la home las L entran escalonadas. En el hero aparecen de la grande a la chica y después quedan juntas y quietas: cada escena cambia solo la textura y la luz. En hover del menú se abren apenas en diagonal.
- **No hagas:** rotar, deformar, cambiar el tracking del wordmark, aplicar sombras ni biseles (la versión 3D `logo_V1` es histórica, no se usa), ni poner el logo sobre fotos sin un velo `bg`.
- **Área de resguardo:** como mínimo el alto del trazo corto de la "L" chica, alrededor de todo el logo.

## Color

Hay dos temas:
- **`dark`:** el default de la web. Es el tono de las portadas y de la experiencia gaming.
- **`light`:** para CV, documentos y lectura larga. En la web (clase `.theme-light`), cada página abre con un encabezado navy y sigue en blanco: el Home después del hero, el relato de Sobre mí, la grilla de Trabajos, el cuerpo de cada caso y el formulario de Contacto. Valores web: `bg` #fff, `surface` #f2f4f7, `surface-raised` #e6eaef, `border` #dde2e8, `text` `navy-950`, `text-muted` #4b5967, `accent-text` `orange-700`.

Pedí siempre los colores por **rol**, no por valor crudo.

| Rol | dark | light | Para qué |
|---|---|---|---|
| `bg` | `navy-950` | `gray-50` | Fondo de página |
| `surface` / `surface-raised` | `navy-900` / `navy-800` | `white` / `gray-100` | Tarjetas, modales, inputs |
| `text` | `white` (17.6:1) | `navy-900` (13:1) | Titulares y párrafos |
| `text-muted` | `gray-300` (9.4:1) | `gray-800` (6.3:1) | Bajadas, metadatos |
| `accent-text` | `orange-300` (8.6:1) | `orange-700` | Eyebrows, links, palabras clave |
| `action` / `on-action` | `orange-600` / `white` | igual | CTA primario, uno por vista. Con texto de menos de 19px bold (los botones de la web, 18px), el fondo es `#c94a00`: 4.7:1 con blanco |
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
| **Michroma** (`font-name`, `font-num`) | El nombre del hero ("LUCAS LYO") en mayúsculas con "LYO" en contorno, el wordmark del menú y **todos los números** (stats, índices, contadores). Peso 400. Licencia OFL, autoalojada. |
| **Rajdhani** (`font-heading` / `font-text`) | Titulares display en peso **400**, en oración normal y con tracking -0.015em. También subtítulos (500), párrafos (400), UI y labels (500). |
| ~~Big Shoulders Display~~ (`font-display`) | Ya no se usa: era demasiado condensada para los números. |

**Escala**
- **Display (fluido con `clamp`):** `display-hero` 48–140 (en el hero de la web, 44–100 para darle aire al isotipo), `display-xl` 48–104, `display-l` 40–72, `display-m` 34–52, `display-s` 28–36. Todos en peso 400.
- **Texto:**
  - `h3` 28/500
  - `h4` 22/500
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

- **Esquinas suaves** (desde la v3; la versión angular quedó en el tag `v2-ds-angular`):
  - `radius-sm` (6px) para detalles chicos.
  - `radius-md` (14px) para botones e inputs.
  - `radius-lg` (24px) para tarjetas, portadas y paneles.
  - `radius-pill` para tags, el selector de idioma y el botón flotante del menú.
- **Diagonal:**
  - `angle-brand` (-30deg) para barras y hairlines decorativas.
  - `angle-soft` (-14deg) para barridos: la cortina entre páginas, el hover de botones secundarios y la aparición de imágenes.
- **Bordes y sombras:**
  - Los bordes van en `border` a `hairline` (1px).
  - Hay solo dos sombras: `shadow-card` para hover de tarjeta y modal, y `shadow-action` para hover del CTA. Sin sombras en reposo.

## Imagen y textura

- **Arte de marca:** fondos oscuros con textura sutil (tela, piedra, asfalto), el isotipo como máscara sobre texturas de color (posteos) y líneas diagonales finas. Ver los assets en `Arte de marca/`.
- **Fotos de proyectos:**
  - Mockups limpios sobre `surface` o capturas reales en 16:10.
  - Nada de stock genérico de "gente en la oficina".
- **Foto de perfil:**
  - El hero no lleva foto: el protagonista es el isotipo con textura.
  - Home (01 Quién soy): de pie, manos en los bolsillos. Sobre mí: de brazos cruzados. Las dos de estudio, con el fondo en gris pleno, esquinas `radius-lg` y aire sobre la cabeza.
- **Texturas:** las de `materiales/` son de Unsplash o Envato; verificá su licencia antes de publicar.
  - Como fondo: overlay a menos del 15% de opacidad sobre `bg`.
  - Dentro del isotipo (`BrandArt`), a opacidad plena. La tela verde (2) y la piedra noche (9) quedaron afuera por oscuras.
  - Cada página alterna tres o cuatro texturas (los números son los archivos de `materiales/…/Texturas`) y tiene su color de luz: Trabajos 3, 14, 13 y 6 con luz naranja; Sobre mí 7, 8 y 1 con luz cálida y contorno menta; Contacto 5, 4 y 11 con luz verde y contorno verde. En los tres encabezados el isotipo va derecho, sin girar; Trabajos y Contacto lo ubican en el mismo lugar. El hero recorre 12 (azul), 10 (naranja), 14 (foil) y 11 (acrílico).

## Motion

Viene del motion graphics: la diagonal también se mueve.

Suave y sin apuro: los movimientos se desaceleran largo (expo out) y nada rebota salvo la "L" chica del isotipo.

- **Duraciones:**
  - `duration-fast` (300ms) para color en hover.
  - `duration-base` (500ms) para hovers con movimiento: texto que rueda o barrido del botón.
  - `duration-slow` (800ms) para imágenes en hover.
  - Las entradas por scroll van de 1.1 a 1.4s y las de página, de 1 a 1.3s. La cortina completa dura unos 1.3s de salida.
- **Curvas:** `ease-out` (expo out) para entradas; `ease-in-out` (power4) para cortinas y barridos.
- **Patrones:**
  - **Carga:** solo en la primera visita, con el isotipo que se dibuja y se llena. Sale en dos capas hacia arriba (navy y acento) y la página entra mientras salen.
  - **Entre páginas:** dos capas en `angle-soft`; la de acento toma el color del destino (naranja Trabajos, naranja claro Sobre mí, verde Contacto, azul Inicio). El nombre del destino entra entero con un fundido corto y una subida mínima (sin letras sueltas ni giros), y crece una línea naranja. Al llegar, el título y las capas salen a la vez (sin pantalla vacía), el acento sigue al navy pegado como un filo de color y los textos del encabezado se animan recién cuando quedan a la vista.
  - **Textos:** suben línea por línea dentro de una máscara. Los títulos de los encabezados entran palabra por palabra.
  - **Isotipo con textura:** el logo nunca se desarma ni gira. Hero: cada 6s la textura nueva entra con un fundido suave (1,8s, zoom leve), las tres L juntas, y la luz de fondo cambia de color. Trabajos y Sobre mí: cada 7s, barrido diagonal capa por capa. Contacto: cada 9s, fundido lento (3s) sin zoom, porque sus texturas contrastan mucho entre sí.
  - **Imágenes:** barrido diagonal con borde difuminado. Retratos (home, 01 Quién soy): además, un contorno `orange-300` desplazado 18 px que sale de detrás de la foto, y la imagen que se desplaza ±4% dentro de su marco con el scroll. Nada sigue al mouse.
  - **Stats:** cuentan hacia arriba una sola vez.
  - **Hero y encabezados:** el isotipo aparece con un barrido y después queda fijo: no sigue al mouse ni se desplaza con el scroll. Lo único que se mueve es su textura y el cambio de escena. Indicador de escena con guiones finos.
  - **Hover:** los links del menú ruedan, los secundarios se llenan en diagonal, las tarjetas suben 4px y su imagen se acerca un 4%. Todo hover que mueve algo va dentro de `@media (hover: hover)`: en pantallas táctiles queda "pegado" después del toque.
  - **Rendimiento:** animá `transform`/`translate`/`opacity`, nunca `background-position` en bucle. Las fuentes van en WOFF2 con subset latino. Las texturas que no se ven al entrar se descargan después de `load`.
- **Accesibilidad:** con `prefers-reduced-motion` no hay carga, cortina ni parallax, y todo pasa a cambio de estado sin animación. Nunca hay autoplay con sonido.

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
- DiagonalBand (en la home, la banda entre secciones no se muestra a 900 px o menos)

Cada uno tiene sus reglas en su propia ficha.
