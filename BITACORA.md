# Bitácora — Portfolio lucaslyo.com.ar

Registro de avances, decisiones y pendientes. La entrada más reciente va arriba.

**Formato de cada entrada**
- **Hecho:** qué se hizo.
- **Decisiones:** qué se definió y por qué.
- **Pendiente:** qué queda abierto.
- **Archivos:** qué se tocó.

---

## 2026-12-24 (2) — Videos e imágenes más livianos

- **Hecho:**
  - Videos: cada uno suma una versión AV1 a la misma medida (escritorio) y otra H.264 de 1120 px (celular). Ver todos baja de 153 MB a 69 en escritorio y 51 en celular. Los originales quedan intactos, de respaldo para navegadores sin AV1 (algunos Safari).
  - `npm run videos` las crea y mide la calidad contra el original (VMAF 95 en escritorio, 94 en celular). Si no llega o ahorra menos del 20 %, usa el original: pasa en 5 versiones.
  - Encabezado de los casos: la portada carga sola; las otras dos imágenes, con la página ya cargada. Se suma una medida de 1080 px para celular.
  - Isola: las páginas de la revista se bajan cuando está por aparecer.
- **Decisiones:** AV1 en lugar de recomprimir en H.264, que ahorraba poco.
- **Pendiente:** `--reemplazar` borra las versiones livianas del proyecto: después hay que correr `npm run videos`.
- **Versión:** `v28-carga-liviana`.

---

## 2026-12-24 — Trivia Deluxe, The Bike Gallery, Isola y Be+

- **Hecho:**
  - Cuatro casos nuevos en español y en inglés: Trivia Deluxe (14), The Bike Gallery (15), Isola (16) y Be+ de Laboratorio Victoria (17).
  - Cada uno suma una pieza interactiva (campo `extra`, componentes en `src/components/case/`): el caso jugable, el recorrido en bici con el scroll, la revista para hojear y el laboratorio de marca. Las de Bike e Isola reemplazan a `recorrido.mp4` y `revista.mp4`, que no se suben.
  - `npm run proyectos:armar` ubica las imágenes por su medida (a lo ancho o de a dos) cuando la carpeta las mezcla.
  - Dos imágenes de distinta proporción a la par quedan de la misma altura.
  - `BORRADORES=1` incluye los borradores en un build de prueba.
  - `public/_headers`: se permite el iframe del mismo sitio, que usa el juego de Trivia Deluxe.
- **Decisiones:** Be+ suma la categoría Branding, que no estaba en el INFO. Los enlaces dicen "Softonic" e "Instagram" para leerse con "Disponible en".
- **Confirmado por Lucas:** Be+ es de 2020 y ninguno de los cuatro entra en la Home; el top 5 no cambia.
- **Pruebas:** Chrome, Firefox y WebKit (escritorio, iPhone 14 y iPhone SE), sin errores.
- **Publicado:** con el OK de Lucas. Son 17 proyectos.
- **Versión:** `v27-diecisiete-proyectos`.

---

## 2026-12-23 (2) — Alespacio y ¡Picadito!

- **Hecho:**
  - Dos casos nuevos, en español y en inglés, con cuatro animaciones cada uno: Alespacio (app imaginaria de viajes al espacio) y ¡Picadito! (juego de cartas físico). Son 13 proyectos.
  - Orden: ¡Picadito! entra en el puesto 5 y pasa a la Home; Tixo Complex baja al 6 y los demás corren un lugar. Alespacio queda en el 13. En Trabajos van a lo ancho Citizen, Tixo Complex y Jetpack Joyride.
  - `npm run proyectos:armar` no repite el tipo cuando es igual al cliente ("Proyecto propio").
  - La prueba de navegadores suma el caso de ¡Picadito!.
- **Decisiones:** ¡Picadito! en el top 5 en lugar de Tixo, a pedido de Lucas. En Alespacio, las imágenes de Proceso van en dos bloques de tres, armados a mano: `--reemplazar` los pisaría.
- **Pendiente:** que Lucas confirme si ¡Picadito! es propio o de un curso y si el año es 2026.
- **Versión:** `v26-trece-proyectos`.

---

## 2026-12-23 — Los 11 proyectos publicados, orden nuevo y logo fijo

- **Hecho:**
  - Seis casos nuevos, en español y en inglés, con sus animaciones: Citizen, eterapp, Tixo Complex, Lanzamientos de videojuegos, Mercado Pago POS y Lumbra Detailing. Citizen suma el enlace a Google Play (campo `link`).
  - Orden: Citizen, CrackMe, Trivia Crack en YouTube, eterapp, Tixo Complex, Lanzamientos, Gloud VR, Mercado Pago POS, Ruvanta, Jetpack Joyride y Lumbra. La Home muestra los cinco primeros, con el título "Juegos, productos y marcas".
  - Trabajos: grupos de cinco, uno a lo ancho y cuatro de a dos. Al filtrar se arma igual.
  - Categorías nuevas: Branding, Diseño gráfico y Marketing. Tixo es Branding y Diseño gráfico; Lanzamientos, Diseño gráfico y Marketing.
  - Logo siempre fijo arriba a la izquierda: al bajar queda solo el isotipo y pasa a claro u oscuro según el fondo. Donde el contenido pasa por debajo, se apoya en un círculo translúcido.
  - Prueba de navegadores: revisa el logo y dos casos nuevos, y ya no cuenta como rotas las miniaturas del visor sin abrir.
- **Decisiones:** el lugar de cada proyecto sale solo de `order` (ORDEN en el INFO); se quitan `highlight` y `featured`. Los puestos 4 y 5 los eligió Claude entre los que Lucas había marcado como destacados. Se publicó sin pasar por borrador porque Lucas pidió subir todo y hacer push.
- **Confirmado por Lucas:** Citizen es de 2024, se nombra a Global Origin, y el logo y las reacciones animadas son suyos (sumado en Mi rol). eterapp y Tixo quedan en los puestos 4 y 5.
- **Carátula de Citizen:** la tarjeta de Trabajos y la Home suma el logo a la izquierda. La anterior queda en `_descartadas/`.
- **Citizen, actualización de la tarde:** animación del logo en Contexto (reemplaza a la imagen de los íconos), logo y animación entre los servicios, y textos ajustados en Mi rol y Qué se mejoró.
- **Versión:** `v25-once-proyectos`.

---

## 2026-12-22 (7) — Logo al compartir y borrador de Jetpack Joyride

- **Hecho:**
  - Imagen para compartir: todas las páginas, casos incluidos, muestran el logo (`public/og/lucaslyo.jpg`). El logo va centrado para que también se lea cuando WhatsApp recorta la miniatura en cuadrado. Se borran `og/es.jpg` y `og/en.jpg`.
  - Jetpack Joyride en vertical: armado desde `05-jetpack-joyride` como **borrador**, en español y en inglés, con 4 animaciones. Los títulos de los pasos del proceso van destacados.
  - Lista de pasos: el número flota a la izquierda en lugar de usar una grilla, así un paso con negrita no rompe el texto.
  - Miniaturas nítidas: la tarjeta que ocupa todo el ancho en Trabajos (Ruvanta) pedía la imagen de media columna. Ahora cada tarjeta pide la medida de su ancho real, también al filtrar. En la Home, en celular, la miniatura llega a 1200 px.
- **Publicado:** Lucas dio el OK y Jetpack Joyride sale sin borrador (`v24-jetpack`).

---

## 2026-12-22 (6) — Caso Ruvanta Insurance

- **Hecho:** se carga Ruvanta Insurance desde `04-ruvanta-insurance` con `npm run proyectos:armar`. Tiene 4 animaciones (wireframe a diseño, mapa, recorrido y celular), tarjeta propia y la versión en inglés de la guía, incluidos los textos alternativos. Se revisó en español y en inglés, en escritorio y en celular, sin errores.
- **Decisiones:** se publica con marca ficticia: la real no se nombra en la web, el código ni los commits. El foco del caso es la arquitectura de información. Se publicó sin pasar por borrador porque Lucas pidió subirlo y hacer push.
- **Versión:** `v23-ruvanta`.

---

## 2026-12-22 (5) — Sin pantalla completa y otras ilustraciones en Trivia Crack

- **Hecho:**
  - Visor: se quita el botón de pantalla completa y la tecla F. Siguen el zoom, las miniaturas y las flechas.
  - Trivia Crack en YouTube: en "Mi rol" salen los carteles Great, Wrong y Time's up. Entran los personajes festejando y decepcionados, y el grupo festejando sobre violeta (recortado a 16:10 para que las dos imágenes queden parejas). Los carteles quedan en `_descartadas/`.
- **Decisiones:** la pantalla completa no sumaba frente a un visor que ya ocupa toda la ventana.

---

## 2026-12-22 (4) — Visor con zoom, flecha fija, encabezado de Gloud y puntos de la Home

- **Hecho:**
  - Visor nuevo (`src/components/Viewer.astro` + `src/scripts/viewer.ts`): zoom con botones, rueda, doble clic o doble toque y pellizco; con zoom se arrastra la imagen. Pantalla completa real donde el navegador lo permite (en iPhone no existe para imágenes: el botón no aparece). Miniaturas abajo, flechas junto a la descripción, teclado (flechas, + − 0, F, Esc) y se adelantan la imagen anterior y la siguiente.
  - "Siguiente proyecto": la flecha va siempre en el mismo lugar, sobre el corte en diagonal (en celular, a la derecha de "Siguiente proyecto"), sin depender del largo del título.
  - Gloud VR: el encabezado arranca con el visor, sigue con la gráfica del jugador y suma el montaje del Planetario. El visor pasa a ser la portada.
  - Home: la lista de disciplinas ya no deja puntos sueltos al final o al principio de una línea.
- **Decisiones:** las flechas del visor no van sobre la imagen. En la prueba con iPhone no se dibujaban encima, y además así no tapan nada.
- **Versión:** `v22-visor-zoom`.

---

## 2026-12-22 (3) — Visor de imágenes, flecha en Siguiente proyecto y miniaturas

- **Hecho:**
  - Visor: toda imagen o video del caso se amplía a pantalla completa (clic, toque o Enter). Se pasa con flechas, teclado o deslizando, muestra la descripción y la posición (3 / 15) y se cierra con Esc, la X o tocando afuera. En el celular se puede pellizcar para acercar. Los videos tienen su propio botón de ampliar junto al de pausa.
  - "Siguiente proyecto" suma un círculo naranja con flecha que se corre al pasar el mouse.
  - Miniatura propia (`card`, en la carpeta `tarjeta.jpg`) para Trabajos y la Home: Trivia Crack con los celulares al centro y Gloud VR con el visor. El encabezado del caso sigue con la portada.
- **Versión:** `v21-visor`.

---

## 2026-12-22 (2) — CrackMe con pantallas menos repetidas

- **Hecho:** en Proceso, las pantallas de grabar y perfil (ya aparecían en Contexto, Qué se mejoró y el encabezado) se cambiaron por Inicio y Buscador; quedan las animaciones de crear y de la ruleta. En Resultado, las pantallas de jugar y grabar (repetían la portada) se cambiaron por las dos piezas de lanzamiento, a su tamaño original sobre el degradé de la marca.
- **Material:** Inicio, Buscador y las piezas salen de la versión anterior del caso (el Buscador original mide 375 px de ancho y se amplió al doble). Las imágenes descartadas quedan en `01-crackme/_descartadas/`.
- **Pendiente:** Buscador y piezas de lanzamiento en mejor resolución, si están.

---

## 2026-12-22 — Los tres casos cargados, con videos

- **Hecho:**
  - CrackMe, Trivia Crack en YouTube y Gloud VR armados desde sus carpetas de `materiales/8- Casos para subir/`, con los textos nuevos, la traducción al inglés y publicados (`draft: false`).
  - Videos en los casos: se anotan en el INFO bajo `=== VIDEOS ===` (`proceso-1: ruleta.mp4`), el comando los copia a `public/videos/<slug>/` y la página los muestra en lugar de la imagen, que queda de póster. Se reproducen solo en pantalla, tienen botón de pausa con teclado y con movimiento reducido queda la imagen.
  - El comando ahora separa cada renglón en un párrafo, resalta la primera oración de cada mejora y escribe los servicios en minúscula salvo siglas.
  - Trivia Crack: `encabezado-3.jpg` y `rol-1.png` (descartadas por Lucas) se movieron a `_descartadas/` dentro de su carpeta.
- **Revisado:** Firefox de escritorio y iPhone (WebKit), en los dos idiomas: sin errores, sin desborde, videos andando y pausa funcionando.
- **Versión:** `v20-tres-casos`.
- **Limpieza:** se borraron las 21 imágenes viejas que ya no usaba ningún caso.

---

## 2026-12-21 (13) — Trabajos en celular: solo tarjetas

- **Hecho:** en pantallas de hasta 720 px se oculta el selector Grilla/Lista y siempre se ven las tarjetas; si alguien estaba en Lista y achica la ventana, vuelve a Grilla. La prueba de navegadores lo revisa en iPhone.
- **Motivo:** en celular la lista no suma y el control ocupaba lugar arriba de los trabajos.

---

## 2026-12-21 (12) — Base para cargar proyectos

- **Hecho:**
  - `materiales/8- Casos para subir/` (fuera del repo): guía visual de imágenes, bases en PNG y SVG con el tamaño exacto, plantilla y carpetas de los tres casos con lo que ya teníamos escrito.
  - `npm run proyectos` revisa cada carpeta y dice qué falta; `npm run proyectos:armar` convierte las imágenes y crea el caso como borrador (`scripts/proyectos.mjs`).
  - Los borradores se ven con `npm run dev` y no se publican.
  - Las imágenes del cuerpo se sirven en varios tamaños según la pantalla.
- **Decisiones:** el nombre del archivo define el lugar (sección y número); la cantidad y la forma definen el formato. El inglés y la redacción final se hacen a mano sobre el borrador.
- **Versión:** `v19-base-proyectos`.
- **Pendiente:** los videos no los arma el comando.

---

## 2026-12-21 (11) — Alineaciones, columnas de los casos y nitidez

- **Hecho:** números de los filtros centrados con el texto; puntos de las categorías centrados con la letra; títulos de los casos más cerca del texto (columna de 250 px, antes 413); portadas de Trivia Crack y Gloud VR en mayor tamaño; las imágenes se sirven hasta 2880 px de ancho si el original lo permite; tamaños de exportación sumados a la ficha.
- **Error corregido:** el selector de Trabajos no ocultaba la grilla al elegir la lista. Ahora es un solo control con texto (Grilla o Lista) y la prueba automática lo revisa.
- **Versión:** `v18-alineaciones`.
- **Pendiente:** portada original de CrackMe (la del PDF mide 645 px de ancho) y originales de todas las pantallas.

---

## 2026-12-21 (10) — Tarjetas sutiles y encabezado de los casos más bajo

- **Hecho:**
  - Trabajos: cada proyecto dentro de una tarjeta sutil; el destacado se elige con `highlight: true` y va a lo ancho. Las categorías vuelven como texto chico con un punto de color.
  - Caso: encabezado más bajo en escritorio (60% del alto de pantalla, máximo 580 px). La imagen va a lo ancho y el texto se apoya en un filtro azul en diagonal hecho con la misma imagen.
  - La imagen del encabezado se alterna con otras del proyecto (`headerImages`), con un fundido de 2 s cada 6 s. Con movimiento reducido queda fija.
- **Versión:** `v17-tarjetas-y-encabezado`.

---

## 2026-12-21 (9) — Rediseño de Trabajos y de la página de cada caso

- **Hecho:**
  - Trabajos: imágenes grandes sin caja (una a lo ancho y dos a la par), filtros como texto subrayado y sin etiquetas de categoría.
  - Caso: encabezado con la imagen del proyecto de fondo, cortada con la diagonal de 30° del isotipo; títulos a la izquierda y texto a la derecha; cierre con la imagen del proyecto siguiente.
  - Imágenes en el Markdown según cuántas van en el mismo párrafo: 1 a lo ancho, 2 a la par, 3 o más como pantallas de celular sobre el color del proyecto (`tone`).
  - Pantallas de los tres casos sacadas del portfolio en PDF.
- **Decisiones:** la categoría queda solo en los filtros.
- **Versión:** `v16-casos-rediseñados`.
- **Pendiente:** reemplazar las pantallas del PDF por los originales.

---

## 2026-12-21 (8) — Foto de la home centrada y ficha para los casos

- **Hecho:** la foto de Quién soy queda centrada en su marco, con aire a los dos lados. Ficha única para cargar proyectos en `materiales/8- Casos para subir/` (fuera del repo).
- **Versión:** `v15.1-foto-centrada`.
- **Pendiente:** que Lucas complete una carpeta por proyecto.

---

## 2026-12-21 (7) — Home: textos más genéricos y menos aire en Quién soy

- **Hecho:** se quitó "que dejan huella" de la bajada del inicio y de la descripción para buscadores. En Quién soy, la descripción ya no nombra marcas ni juegos (se ven en los casos) y queda a 24 px del texto grande (antes 48).
- **Versión:** `v15-home-generica`.

---

## 2026-12-21 (6) — Imagen para compartir, accesibilidad, velocidad y textos

- **Hecho:**
  - Imagen para redes de 1200×630 en ES y EN (`public/og/`), con el isotipo, el nombre, el rol y las disciplinas. Los casos comparten su propia portada.
  - Fotos de la home y Sobre mí con el fondo en gris pleno (se iba un puntito de la pared).
  - Accesibilidad: naranja del botón primario apenas más oscuro (`#c94a00`, 4.7:1), selector de idioma con nombre accesible que incluye el texto visible, párrafos animados sin `aria-label` y números de Servicios como decorativos.
  - Textos: "game design" en minúscula en la intro, coma de Oxford pareja en todo el inglés y descripción de la foto de la home acorde al recorte.
- **Verificado:** axe (WCAG 2.2 AA) sin errores en 8 páginas, a 1440 y 390 px. Lighthouse en celular simulado: rendimiento 98, accesibilidad 100, buenas prácticas 100, SEO 100. Prueba completa en Firefox.
- **Versión:** `v14-imagen-y-accesibilidad`.
- **Pendiente:** portada de Trivia Crack en YouTube (la actual es la del 10.º aniversario); ver la tarjeta en WhatsApp y LinkedIn con la web publicada; sincronizar el README del design system con el artifact.

---

## 2026-12-21 (5) — Estrategia de marca explicada en Sobre mí

- **Hecho:** la bio ampliada suma una frase sobre estrategia de marca (ES/EN), la etiqueta del servicio 03 pasa a "Marca y motion" / "Brand & motion" y la descripción de Sobre mí para buscadores también la nombra.
- **Números (+14 y 6):** el número y su texto quedan alineados arriba en los dos bloques, en la home y en Sobre mí.
- **Decisiones:** el rol de la web queda en "Graphic, Product & Game Designer". La imagen de herramientas internas sigue en el repo por ahora.
- **Pendiente:** antes de subir el caso de herramientas internas, tapar las caras de las personas en sus imágenes.
- **Versión:** `v13-estrategia-marca`; con los números alineados, `v13.1-numeros-alineados`.

---

## 2026-12-21 (4) — Sobre mí más simple, estrategia de marca, seguridad y prueba de navegadores

- **Hecho:**
  - Contacto: las texturas del isotipo cambian con un fundido lento (3 s, cada 9 s) en lugar del barrido.
  - Fotos: `121A7138` en la home y `121A7144` en Sobre mí.
  - Sobre mí: se quitan el botón de CV, la sección de marcas y el "01" de Servicios.
  - "Estrategia de marca" / "Brand strategy" se suma a las disciplinas del hero, al número (pasa de 5 a 6) y al servicio 03.
  - Design system: sincronizado con su artifact.
- **Seguridad:**
  - Content-Security-Policy en cada página (`csp.mjs`): solo corren los scripts propios, por hash. El `security.csp` de Astro se descartó porque no incluye los scripts `is:inline`.
  - `public/_headers` con HSTS, anti-iframe, nosniff, referrer y permisos, para Netlify o Cloudflare Pages. GitHub Pages no lo lee.
  - Dependencias al día: Astro 7.5.2, Lenis 1.3.32 y `css-what` 8.1.0 por override. `npm audit`: 0 vulnerabilidades (había 4 moderadas).
  - Workflow de deploy con permisos mínimos y acciones fijadas por commit.
- **Pruebas:** `pruebas/navegadores.mjs` corre en cada push en una Mac de GitHub (`navegadores.yml`): Firefox, y WebKit en escritorio, iPhone 14 y iPhone SE. Es el motor de Safari, no un iPhone físico.
- **Versión:** `v12-seguridad`. La anterior es `v11-textos-texturas`.
- **Pendiente:** probar en un iPhone real; al elegir hosting, verificar los headers en securityheaders.com y SSL Labs. Decidir qué hacer con `planificacion/img/herramientas-internas.jpg` y con el teléfono que quedó en el historial de git (el repo es público).

---

## 2026-12-21 (3) — Texturas por sección, foto nueva en Sobre mí y redes

- **Hecho:**
  - Home en celular y tablet (900 px o menos): se quita la banda de barras entre "Quién soy" y "Trabajos recientes", que ahí no se entendía. En escritorio sigue igual.
  - Encabezados internos: cada página alterna tres o cuatro texturas de las que numeró Lucas (carpeta `materiales/3- Imagenes Lucas Lyo/Texturas`). Trabajos: 3, 14, 13, 6. Sobre mí: 7, 8, 1. Contacto: 5, 4, 11. La home no cambia (12, 10, 14, 11).
  - Sobre mí: foto nueva (`DSC00214.JPG`, recortada a 4:5), distinta de la de la home, con su texto alternativo.
  - Links de Behance e Instagram en el footer y en Contacto.
  - Se quitan `oleo-mar.jpg` y `lucas-retrato.jpg`, que ya no se usan. Texturas en WebP con calidad 65.
- **Decisiones:** Lucas descartó la tela verde (2) y la piedra noche (9) por oscuras. La cúpula blanca (13) va en Trabajos y no en Contacto, porque en celular restaba contraste al texto.
- **Versión:** `v11-textos-texturas`. La anterior, antes de los cambios del 21/12, es `v10-optimizada`.
- **Pendiente:** verificar la licencia de las texturas antes de publicar.
- **Archivos:** `src/assets/textures/`, `src/assets/photos/lucas-sobre-mi.jpg`, `src/components/BrandArt.astro`, `src/components/PageHead.astro`, `src/views/HomePage.astro`, `src/views/AboutPage.astro`, `src/data/site.ts`, `src/i18n/`, `design-system/README.md`.

---

## 2026-12-21 (2) — Ajustes después de los textos nuevos

- **Hecho:**
  - Footer: la línea de arriba pasa a "¿Tenés una idea en mente?" / "Got an idea in mind?", para no repetir "proyecto".
  - Recorrido (ES): "lideré el diseño de experiencia" pasa a "di forma a la experiencia", igual que en inglés.
  - Diseño gráfico se suma a las disciplinas del hero y al número de la home y Sobre mí, que pasa de 4 a 5.
  - Hero en celular: se muestra la intro, con el isotipo más chico y arriba. En pantallas de menos de 740 px de alto la intro sigue oculta.
  - Encabezados internos en escritorio: títulos algo más chicos, y más angostos en Trabajos y Contacto, para no cruzar las barras ni el isotipo.
  - Disciplinas del hero en dos líneas, para no pisar el isotipo; el punto separador queda al final de la línea.
- **Verificado:** build sin errores y capturas entre 360 y 1920 px, sin scroll horizontal.
- **Archivos:** `src/i18n/`, `src/views/HomePage.astro`, `src/views/AboutPage.astro`, `src/components/PageHead.astro`, `planificacion/COPY-WEB.md`, `TEXTOS-WEB.txt` (Escritorio).

---

## 2026-12-21 — Ajuste de textos ES/EN

- **Hecho:**
  - Textos nuevos en ES y EN: rol e intro del hero, "01 Quién soy" y destacado de recorrido, títulos de Trabajos, Sobre mí y Contacto, bio corta y ampliada, y cierre del footer.
  - Por coherencia con el rol y la intro nuevos, también cambian el título del sitio, las descripciones para buscadores (inicio y Sobre mí) y el rol en los datos de Contacto.
  - El título del footer pasa de 12 a 18 caracteres de ancho máximo, para que la frase nueva ocupe tres líneas en escritorio.
- **Decisiones:** el rol pasa de "Product & Game Designer" a **"Graphic, Product & Game Designer"**, igual en los dos idiomas (reemplaza lo decidido el 2026-12-11). La bio ampliada ya no nombra marcas ni Unity/Flutter.
- **Verificado:** build sin errores; Home, Trabajos, Sobre mí y Contacto en ES/EN a 390 y 1440 px, sin scroll horizontal.
- **Pendiente:** `BRIEF.md` y `planificacion/ESTRUCTURA-WEB.md` todavía citan el rol o el cierre anteriores.
- **Archivos:** `src/i18n/es.json`, `src/i18n/en.json`, `src/pages/index.astro`, `src/components/Footer.astro`, `planificacion/COPY-WEB.md`; fuera del repo, `TEXTOS-WEB.txt` (Escritorio).

---

## 2026-12-17 (7) — Optimización y compatibilidad entre navegadores y dispositivos

- **Hecho:**
  - Fuentes: las cinco Rajdhani pasan de TTF (~355 KB c/u, con devanagari) a WOFF2 con solo caracteres latinos (~15 KB c/u): de ~1,8 MB a 75 KB. Se quitó Big Shoulders Display, que ya no se usaba.
  - Texturas del isotipo: al entrar solo baja la visible; las demás, después de `load` y con el navegador libre (`.ba.is-warm`). El desplazamiento de la textura pasó de `background-position` (repinta cada frame) a `translate` en una capa interna (lo hace la GPU): mismo recorrido, mucho más liviano en celulares.
  - Safari viejo: respaldo `vh` antes de cada `svh` y `overflow-x: hidden` antes de `clip`.
  - Táctil: los hover que mueven cosas (tarjetas, filas, botones, links del menú) solo aplican con mouse (`@media (hover: hover)`); en iOS quedaban "pegados" después del toque. Sin resaltado gris al tocar.
  - Red de seguridad: si el script principal no arranca (navegador viejo, error, bloqueador), a `DOMContentLoaded` se muestra todo sin animar, se quita el loader y la cortina, y en mobile aparecen los links en la barra (sin JS el menú no abre).
  - 404: se quitó una animación vieja que quedaba aplicada a la L.
- **Verificado:** build sin errores; todas las páginas ES/EN, casos y 404 en 390, 820, 1440 y 1920 px de ancho sin scroll horizontal ni errores de consola; imágenes con `alt` y tamaño; modo "reducir movimiento" y script bloqueado.
- **Pendiente:** probar en Safari/iPhone y Firefox reales (acá solo hay Chrome); imagen para compartir en redes (og:image).
- **Archivos:** `src/assets/fonts/`, `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/Base.astro`, `src/components/BrandArt.astro`, `src/components/Nav.astro`, `src/components/ProjectCard.astro`, `src/components/WorkRows.astro`, `src/components/PageHead.astro`, `src/views/HomePage.astro`, `src/pages/404.astro`, `src/scripts/main.ts`.

---

## 2026-12-17 (6) — Foto en "01 Quién soy" de la home

- **Hecho:** la sección 01 de la home suma una foto de estudio de Lucas (`121A7144.JPG`, recortada a 4:5, 1600×2000, `src/assets/photos/lucas-estudio.jpg`). Va a la izquierda (máx. 420 px), con el texto y los números a la derecha; en mobile queda arriba del texto. Animación sutil: entra con el barrido diagonal suave, un contorno naranja claro sale de detrás y se corre 18 px, y con el scroll la imagen se desplaza apenas dentro del marco (±4%).
- **Decisiones:** contorno desplazado en vez de barra diagonal (la barra invadía el texto); repite el recurso del contorno del isotipo.
- **Pendiente:** la foto de Sobre mí es de la misma sesión y pose parecida; evaluar usar otra toma ahí.
- **Archivos:** `src/views/HomePage.astro`, `src/scripts/main.ts`, `src/assets/photos/lucas-estudio.jpg`, `design-system/README.md`.

---

## 2026-12-17 (5) — Logo de carga sin corte y hero más calmo

- **Hecho:** en la carga, la L chica se cortaba arriba al abrirse (se veía sobre todo en mobile): se quita el recorte del llenado apenas termina y el SVG deja ver lo que sale de su caja. En el hero, el isotipo ya no cambia de pose (las L no se separan, no gira, el contorno no aparece y desaparece): queda entero y quieto, y cada 6s cambia la textura con un fundido suave y la luz de fondo.
- **Decisiones:** a Lucas no le gustaba cómo se veía la animación de texturas del hero; se prioriza un logo sólido y un cambio sutil.
- **Archivos:** `src/scripts/main.ts`, `src/components/Loader.astro`, `design-system/README.md`.

---

## 2026-12-17 (4) — La cortina siempre nombra la página de destino

- **Hecho:** hacia Trabajos, Sobre mí y Contacto, la cortina muestra siempre el nombre de la página, el mismo del menú, y no el texto del botón. En inglés, "Get in touch" mostraba ese texto y al llegar cambiaba a "Contact".
- **Archivos:** `src/scripts/main.ts`.

---

## 2026-12-17 (3) — Cortina con título sutil y Contacto alineado

- **Hecho:** el nombre del destino en la cortina ya no entra ni sale letra por letra con giro: aparece entero con un fundido corto y se apaga al llegar. El isotipo del encabezado de Contacto deja de estar girado y agrandado: va en el mismo lugar y tamaño que en Trabajos, con contorno verde.
- **Decisiones:** Lucas pidió que el texto del barrido sea sutil y que Contacto no se vea distinto a las otras páginas.
- **Pendiente:** confirmar en la vista previa.
- **Archivos:** `src/scripts/main.ts`, `src/components/PageHead.astro`, `design-system/README.md`.

---

## 2026-12-17 (2) — Isotipos fijos y llegada de la transición más limpia

**Hecho**
- Los isotipos de fondo del hero y de los encabezados quedan fijos: se sacó el parallax con el mouse (que los hacía "caerse") y con el scroll.
- Llegada entre páginas:
  - El título y las capas salen a la vez, sin el instante de pantalla vacía.
  - El acento sigue al navy pegado, como un filo de color en lugar de una franja grande.
  - La página ya está debajo, quieta (antes subía 60px), y el título del encabezado empieza a animarse cuando la cortina lo destapa (antes se animaba tapado y parecía saltar).
- Design system actualizado (motion).

---

## 2026-12-17 — v9: hero sin foto con escenas de textura, encabezados animados y transición más dinámica

**Hecho**
- **Carga:** la animación ya no se corta.
  - Las L se abren, hacen una pausa y vuelven sin el rebote elástico que se pisaba con la salida.
  - La salida es en dos capas hacia arriba: primero el navy y después el acento azul.
  - El hero arranca mientras las capas salen, sin hueco entre una cosa y la otra.
- **Hero:**
  - Sin la foto.
  - Vuelve la línea "Product & Game Designer · Buenos Aires" y se suman las disciplinas (UX/UI · Game design · Motion · Dirección de arte).
  - "Lucas Lyo" más chico (44–100px) y el bloque centrado en la pantalla.
  - Cuatro escenas cada 6 s. En cada una el isotipo cambia de textura con un barrido diagonal capa por capa (azul, naranja, foil, acrílico), de pose (L juntas, abiertas, giradas o apiladas) y de color de luz de fondo.
- **Mobile:** en la barra queda solo el isotipo a la izquierda y el botón redondo a la derecha; el eyebrow del hero muestra solo el rol.
- **Menú:**
  - Sin la palabra "Cerrar": la X del botón redondo es el único cierre y su `aria-label` cambia a "Cerrar menú".
  - En mobile ese botón es el único disparador (se sacó el texto "Menú").
  - Los links ocupan la fila entera con el mismo alto (70px), así la zona de toque es pareja.
- **Transición entre páginas:**
  - Más corta (1.3 s de salida).
  - El nombre del destino entra letra por letra con un giro leve.
  - La capa de acento toma el color de la página de destino.
  - La página nueva sube 60px mientras las capas salen.
- **Encabezados de Trabajos, Sobre mí y Contacto:** componente nuevo `PageHead`.
  - El isotipo con textura animada, con su par de texturas alternando cada 7 s.
  - Cada página con su luz y sus barras: Trabajos foil + óleo con luz naranja, Sobre mí naranja + azul con luz cálida y contorno menta, Contacto acrílico + óleo con luz verde.
  - El título entra palabra por palabra y el eyebrow dibuja su línea.
  - Un velo arriba hace que el isotipo nunca tape los links de la nav.
- **Texturas nuevas** desde `materiales/3- Imagenes Lucas Lyo/Texturas/` (Unsplash), optimizadas a 1400px en `src/assets/textures/`: `fluido-naranja`, `foil-iridiscente`, `acrilico-lavanda` y `oleo-mar`.
- **Design system:** README (logo, imagen y textura, motion, tamaño del nombre) y NavBar actualizados.

**Decisiones**
- La luz de la escena del acrílico es naranja y no violeta, porque el DS no admite gradientes violeta/azul.

**Versión:** `v8-tres-capas` es la anterior. Esta queda sin etiquetar hasta el commit.

**Pendiente**
- Verificar la licencia de las texturas antes de publicar.
- Imagen para compartir en redes.
- Sincronizar el artifact del design system.

---

## 2026-12-15 (noche, 8) — v8: logo de tres capas, hero en dos escenas y números en Michroma

**Hecho**
- `v7-base` quedó guardada antes de los cambios.
- Logo nuevo (`Logo Animacion.svg`): tres L escalonadas, cada una en su path. Se usa en la carga, en el menú, en el favicon y en la cortina cuando vas a la home (las L entran y salen en diagonal).
- `BrandArt`: isotipo con la textura de fluido recortada por cada L y en movimiento lento, a distinta velocidad por capa.
- Hero:
  - Dos escenas que se alternan cada 6 s: retrato delante del isotipo, y el isotipo solo con las L separadas.
  - El retrato arranca por debajo del borde y no se mueve con el scroll, así no se ve el corte.
  - Sin la línea "Product & Game Designer · Buenos Aires".
  - Ocupa toda la pantalla (antes tenía un alto máximo y en pantallas altas quedaba una franja abajo).
  - En mobile: solo nombre y botones; la imagen arriba.
- Sobre mí y Contacto: encabezado con el isotipo de textura animada, recortado contra el borde. En Contacto va girado y las L flotan.
- Números (stats, índices, contador de carga, menú): Michroma con el token `--font-num`, en lugar de Big Shoulders, que era muy condensada.
- 404: la L chica del logo nuevo se cae.
- Design system: logo, tipografía y motion actualizados; `assets/logos/isotipo.svg` es el vector nuevo.

**Pendiente**
- Imagen para compartir en redes.
- Sincronizar el design system con su artifact.

## 2026-12-15 (noche, 7) — v7: logo animado, hero de marca y cierre de la base

**Prioridad:** cerrar primero el diseño base. Casos, CV, formulario y dominio van después.

**Hecho**
- **Isotipo vectorial:**
  - Extraído de `materiales/2 - Logo Final/logo.ai` (el `.ai` es PDF por dentro).
  - Guardado en `src/data/isotipo.ts` y en el componente `Isotipo.astro`, con la "L" grande, la chica y el corte interno como máscara.
  - Asset `design-system/assets/logos/isotipo.svg`.
- **Carga:** el isotipo se dibuja en contorno y se llena de abajo hacia arriba con un borde diagonal que sigue el porcentaje. Al final la "L" chica da un impulso elástico.
- **Hero:**
  - Retrato del About recortado localmente: la foto no salió de la máquina.
  - Va delante de un isotipo grande con la textura de fluido azul (misma familia que las piezas de redes) y un contorno naranja desplazado.
  - Barra naranja fina.
  - Parallax leve con el mouse y el scroll.
- **Menú y favicon:** usan el isotipo en SVG. En hover del menú, la "L" chica se adelanta.
- **Páginas consistentes:**
  - Trabajos, el caso y Contacto pasan a encabezado navy y contenido en blanco.
  - En el caso, la portada queda a caballo entre el navy y el blanco.
  - En Contacto, los campos son más livianos y los datos van en una tarjeta navy.
- **Tags:** contorno con un punto de color por disciplina, en lugar de pastillas llenas.
- **404:** "Game over" con el isotipo texturado al que se le cae la "L" chica.
- **Hovers:**
  - Los links del menú ruedan: el texto sube y entra una copia desde abajo.
  - Los botones secundarios se llenan con un barrido diagonal.
- **Mobile:** revisado en todas las páginas.
- **Design system:** actualizado y sincronizado con su artifact (esquinas suaves, Michroma, Rajdhani 400 en display, tema claro web, `angle-soft` y motion nuevo).

**Versión:** `v7-base`.

---

## 2026-12-15 (noche, 6) — Transición entre páginas más elegante y sin texto cruzado

**Problema:** al navegar desde el menú, el título de la cortina aparecía mientras el panel del menú seguía visible, y las letras se cruzaban. Además, la cortina de salida no se veía: el `translateX(-120%)` del CSS quedaba sumado como píxeles al `xPercent` de GSAP.

**Hecho**
- **Salida:**
  - Si el menú está abierto, primero se retira su contenido.
  - La página se aleja apenas (30px y opacidad al 50%).
  - Entran dos capas en diagonal suave, primero un acento azul y después el navy.
  - Con la pantalla ya tapada, el nombre del destino sube desde una máscara y una línea fina crece debajo.
- **Llegada:**
  - El nombre sale hacia arriba.
  - Las capas salen escalonadas: el navy primero, así se ve un instante el azul.
  - La página nueva se asienta (40px y fade).
  - El hero espera 0.8 s para no animarse tapado.
- Se verificó cuadro por cuadro controlando Chrome por su protocolo de depuración desde Node.

**Versión:** `v6-transicion`.

---

## 2026-12-15 (noche, 5) — v5: Michroma en el nombre, retrato de frente y textos sin etermax

**Hecho**
- **Tipografía del nombre:** Michroma (OFL, alojada en `src/assets/fonts/`) solo para "Lucas Lyo". Es ancha y técnica, contrasta con Rajdhani y su contorno queda limpio.
  - Comparativa de 7 opciones con la explicación de cada una: https://claude.ai/artifact/75D3pvJbD9Ki6fR5gprCEg (fuente en `planificacion/tipografias-nombre.html`).
  - Se descartó Abolition (la de la guía de estilo): es pesada y probablemente tiene licencia comercial para web.
- **Foto del hero:** retrato mirando a cámara (`Perfil.png`), en blanco y negro teñido con la marca (navy a azul).
- **Transiciones:** se corrigió lo que hacía raro el texto.
  - Se precargan Rajdhani Regular y Medium, y Michroma en el Home, así ya no aparece una fuente de reemplazo al llegar.
  - Los textos quedan ocultos hasta que los anima el script, así no se ven un instante antes de entrar.
  - La máscara de cada línea deja aire abajo para no cortar las colas (g, p, y).
- **Etermax solo en los casos:** se sacó de "Quién soy", de la bio y de la lista de marcas. Lucas ya no trabaja ahí, así que los textos pasan a pasado.
  - El stat "+9 años en la industria" se reemplazó por "4 disciplinas" (UX/UI, game, motion y dirección de arte), porque no hay fecha de salida para calcular años.

**Versiones:** `v4-foto-claro` (anterior) y `v5-michroma` (esta).

---

## 2026-12-15 (noche, 4) — v4: foto en el hero, secciones claras y tipografía más liviana

**Versiones guardadas** (etiquetas de git, para volver atrás): `v2-ds-angular`, `v3-suave` y `v4-foto-claro`. A partir de ahora, cada propuesta se etiqueta antes de cambiarla.

**Hecho**
- **Portada:** el nombre pasa a "Lucas Lyo" (Lucas relleno, Lyo en contorno).
- **Foto en el hero:** Lucas en el teclado frente a luces de neón en diagonal (`materiales/.../37-_RAN4506.jpg`, optimizada a 2400px). Ocupa la derecha y se funde con el navy. En mobile queda de fondo, atenuada.
- **Fondo blanco:** nuevo tema claro (`.theme-light`) que reasigna los roles de color.
  - En el Home lo usan "Quién soy" y "Trabajos recientes".
  - En Sobre mí lo usa la bio.
  - En fondo claro, el acento de texto pasa a `orange-700` para mantener el contraste.
- **Foto en Sobre mí:** retrato de estudio (`121A7143.JPG`). Reemplaza el `[FALTA: foto]`.
- **Tipografía más sutil:**
  - Se suman Rajdhani Light y Regular.
  - El texto pasa a 400 y los títulos a Rajdhani 400.
  - El nombre del hero va en Big Shoulders 300 y los números en Big Shoulders 300–400.
  - Labels y botones pasan a 500.
- **"Quién soy" reescrito con datos reales** del CV y del brief: historietas en San Telmo, dirección de arte en agencias, los lanzamientos de PlayStation y etermax desde 2019.
  - Stats: **+14** años de oficio (desde 2012) y **+9** en la industria de los videojuegos (desde Mil Grados, 2017). Son los mismos en el Home y en Sobre mí.
  - Se sacó "cinco años en etermax" también de la bio larga, que ahora dice "Desde 2019".

**Pendiente**
- Confirmar si Lucas sigue en etermax: los textos dicen "desde 2019" en presente.
- Las fotos son de Lucas y quedan públicas en el repo y en la web.

---

## 2026-12-15 (noche, 3) — v3: mezcla suave entre la primera versión y el design system

**Contexto:** a Lucas la v2 le resultó brusca y muy cuadrada. Pidió volver a la sutileza de la primera versión, con esquinas apenas redondeadas, tipografía más liviana, un barrido diagonal más suave y el menú anterior. La v2 quedó guardada como etiqueta `v2-ds-angular` en git.

**Hecho**
- **Formas:** esquinas redondeadas sutiles. Botones a 14px, tarjetas e imágenes a 24px y tags en píldora. Se sacaron los cortes en diagonal de botones e imágenes.
- **Tipografía:**
  - Los títulos pasan a Rajdhani 600 en tipo oración (`--font-heading`).
  - Big Shoulders queda solo para el nombre del hero (700) y los números (600).
  - Labels más chicos y con menos tracking. Botones en tipo oración.
- **Motion más suave:**
  - Curvas largas: `power4.inOut` y `expo.out`, con duraciones de 0.9 a 1.6 s.
  - Textos que suben dentro de una máscara.
  - Barrido diagonal con borde difuminado y una inclinación leve (`--angle-soft`, -14°).
  - Cortina con la misma inclinación leve y borde difuso.
  - La pantalla de carga sale con un borde inferior inclinado.
  - Se sacó el glitch del nombre y el indicador que parpadeaba, que pasa a ser una línea que baja.
- **Menú de la primera versión:**
  - La nav no queda fija.
  - Al bajar aparece un botón circular y magnético, con las líneas que se convierten en X.
  - El panel entra desde la derecha con el fondo oscureciéndose, y los links aparecen escalonados.
  - El link activo se marca con un punto naranja.
- Se mantienen la paleta navy, las bandas diagonales y el contenido.

**Pendiente**
- Revisión de Lucas en la vista previa.

---

## 2026-12-15 (noche, 2) — Limpieza de referencias de terceros

**Hecho**
- Se quitaron de los archivos versionados los nombres de las webs usadas como referencia:
  - `planificacion/ESTRUCTURA-WEB.md` se reescribió como v3, con la estructura y el look actuales basados en el design system.
  - Se actualizaron `SPEC-TECNICA.md` (componentes y motion actuales), `PROMPT-CLAUDE-CODE.md` y esta bitácora.
  - `planificacion/referencias-web-2026-12-14.md` salió del repo. Queda solo en la carpeta local `referencias/`, que está en `.gitignore`.
- `git grep` ya no encuentra menciones. Los mensajes de commit tampoco las tienen.

**Pendiente**
- Nada. A pedido de Lucas se limpió también `main` y se reescribió el historial de `main` y `web-astro` (`git filter-branch` + force push). Ningún commit nombra ya las referencias. Antes se guardó un respaldo completo en `referencias/respaldo-repo-2026-12-15.bundle` (solo local). Los identificadores de los commits cambiaron.

---

## 2026-12-15 (noche) — Rediseño con el design system Lucaslyo

**Hecho**
- Se rehízo la capa visual entera siguiendo `design-system/`, para que la web tenga identidad propia:
  - **Color:** tema dark (`navy-950` de fondo, `navy-900` y `navy-800` en superficies). El naranja queda solo para la acción principal, `orange-300` en eyebrows y links, y azul y verde en bandas y tags.
  - **Forma:** esquinas rectas (`radius-0`), botón primario con los laterales cortados en diagonal, imágenes de tarjetas, del caso y de la foto con el borde inferior en diagonal, y bandas diagonales (`DiagonalBand`) como separadores.
  - **Tipografía:** Big Shoulders 800 en mayúsculas para los display; Rajdhani 500 a 18px para el texto; labels de 14px con tracking 0.18em.
  - **Nav fija:** isotipo, wordmark LUCASLYO y links en label con subrayado naranja en el activo. Se esconde al bajar y vuelve al subir.
  - **Home:** hero con el nombre en dos líneas (relleno y contorno) con efecto glitch, bandas de color que sangran por la derecha, CTA "Ver trabajos" y un indicador "Bajá para empezar". Le siguen "01 · Quién soy" con stats y "02 · Trabajos recientes" en filas numeradas.
  - **Trabajos:** grilla de `ProjectCard` (3, 2 o 1 columnas), tags por disciplina (UX verde, Game naranja, Motion azul) y filtros como tags.
  - **Caso:** tags, título display, datos, portada en diagonal, cuerpo a 68ch con eyebrows y siguiente proyecto.
  - **Sobre mí:** stats con barra inclinada, espacio de foto con `gradient-navy-orange`, servicios en tarjetas con tag y marcas en display.
  - **Contacto:** campos del DS (`surface-raised` con borde inferior) y un lateral con borde de acción.
  - **Footer:** banda diagonal, "Trabajemos juntos", CTA "Escribime" y la barra con versión, hora local y redes.
- **Motion nuevo:**
  - Pantalla de carga tipo juego, con contador de 0 a 100 y barra de avance en diagonal.
  - Cortina en diagonal entre páginas con el nombre del destino.
  - Glitch al entrar al hero, titulares que entran 24px más fade, wipes diagonales en tarjetas e imágenes, stats que cuentan y bandas que entran deslizando.
  - Se quitaron la marquesina, los botones magnéticos y el parallax, que el DS desaconseja.
- **Favicon:** el isotipo de la marca.
- Se sacaron del código los comentarios que nombraban webs de terceros.

**Decisiones**
- Se mantienen la arquitectura (páginas, rutas, colección, i18n) y los textos de `COPY-WEB.md`. Cambia solo la identidad visual y el motion.
- El caso ya no lleva un CTA propio: el del footer alcanza (una acción primaria por vista).

**Pendiente**
- Revisión de Lucas en la vista previa.
- `planificacion/` y la bitácora todavía nombran la web de referencia (documentos de trabajo, no código). Decidir si se limpian.
- Exportar el isotipo en SVG (hoy es un PNG con fondo `navy-900`).

**Archivos**
- `src/styles/`, `src/components/` (Button, SectionHeader, DiagonalBand y ProjectCard nuevos; Nav, Footer, Loader y WorkRows rehechos), `src/views/`, `src/scripts/main.ts`, `src/assets/brand/isotipo.png`, `src/i18n/*.json`, `BITACORA.md`

---

## 2026-12-15 (tarde) — Web en Astro: etapas 2 a 5 y vista previa en GitHub Pages

**Hecho**
- **Páginas completas en ES y EN**, según `planificacion/` (estructura, spec, textos y pantallas v3):
  - Home: hero gris con la pastilla de ubicación, el rol, el nombre en marquesina, la intro con el botón "Sobre mí", los trabajos recientes y "Más trabajos".
  - Trabajos: filtros por categoría con contador, toggle entre lista (proyecto, cliente, servicios y año) y grilla de tarjetas.
  - Caso: plantilla única con portada, datos, cuerpo en Markdown, siguiente proyecto y CTA de contacto.
  - Sobre mí: bio, stats, espacio para foto, servicios 01–03, marcas y CV.
  - Contacto: página oscura con formulario 01–05, datos y redes.
- **Proyectos como content collection** (`src/content/projects/es|en/*.md`): CrackMe, Trivia Crack en YouTube y Gloud VR. El slug sale del nombre del archivo. Para sumar un caso basta copiar un `.md`.
- **Motion** (GSAP + Lenis), en `src/scripts/main.ts`:
  - Saludo en varios idiomas en la primera visita y cortina con el nombre del destino entre páginas.
  - Scroll suave, marquesina que cambia de sentido con el scroll y reveal de textos por línea.
  - Botones magnéticos, imagen flotante con "Ver caso" en las filas de trabajos y parallax.
  - Footer con el borde curvo que se aplana y botón circular fijo de menú al scrollear.
  - Con `prefers-reduced-motion` se apaga todo el motion.
- **Responsive**: en mobile las filas muestran la portada, el menú es hamburguesa y el footer va en una columna.
- **SEO**: canonical, `hreflang` también en los casos, Open Graph básico y sitemap (`@astrojs/sitemap`).
- **Vista previa en GitHub Pages**:
  - `astro.config.mjs` toma `SITE` y `BASE` del entorno.
  - `.github/workflows/deploy.yml` publica en `lucaslyo89.github.io/mi-web/` con cada push a `web-astro`.
  - La vista previa lleva `noindex` para que los buscadores no la indexen.
- Las fuentes pasaron de `public/fonts/` a `src/assets/fonts/` para que funcionen con la base `/mi-web/`.

**Decisiones**
- **Formulario:** mientras no haya servicio de formularios, "Enviar" abre el programa de correo con el mensaje armado (`mailto:`). Se cambia a Netlify Forms o Formspree cuando se elija hosting.
- **Herramientas internas de etermax** no se publica, porque sigue pendiente la decisión de Lucas (repo público). La portada `planificacion/img/herramientas-internas.jpg` ya está en `main` desde el commit anterior.
- **Contraste del naranja:** los textos de los botones circulares van en peso 700 para que cuenten como texto grande (alcanza 3:1). Los `[FALTA]` sobre blanco usan `#B84400`.
- Los `[falta]` y `[supuesto]` de los casos se muestran como `[FALTA: …]` visibles.

- **Deploy verificado:** GitHub Pages pasó de "legacy" (sitio viejo desde `main`) a GitHub Actions. Se habilitó la rama `web-astro` en el environment `github-pages`. https://lucaslyo89.github.io/mi-web/ responde 200 con HTTPS y HSTS de GitHub. Commit `e9d650f`, pusheado.

**Pendiente**
- **Revisión de Lucas:** va a chequear la web y pasar ajustes. Idea a trabajar: que tenga identidad propia, basada en el design system (hecho en la entrada de arriba).
- Contraste: el blanco sobre el gris del hero (`#999D9E`) da 2,7:1. Pasa solo en el nombre gigante, no en "Product & Game Designer" ni en la nav. Hay que decidir si se oscurece el gris o el texto.
- Material: foto para Sobre mí, PDF del CV, años de los casos y los `[FALTA]` de cada caso.
- Imagen para Open Graph y analítica (Plausible o GA4).
- Confirmar las marcas que se pueden nombrar.
- Revisar la web en el celular y ajustar.

**Archivos**
- `src/` (vistas, componentes, colección, scripts), `astro.config.mjs`, `package.json`, `.github/workflows/deploy.yml`, `BITACORA.md`

---

## 2026-12-15 — Web en Astro: etapa 1 (setup + layout base)

**Hecho**
- Se commiteó `planificacion/` en `main` y se pusheó.
- Se armó la base del sitio nuevo en la rama `web-astro`:
  - Astro 7.5 estático con i18n: `/es/...` y `/en/...`, con slugs propios por idioma (`/es/trabajos/`, `/en/work/`).
  - La raíz `/` manda a `/en/` si el navegador está en inglés; si no, a `/es/`.
  - Tokens de la web en `src/styles/tokens.css`: colores y medidas de `ESTRUCTURA-WEB.md` y acento naranja del DS.
  - Fuentes propias en `public/fonts/`: Rajdhani 500/600/700 y Big Shoulders Display.
  - Layout `Base` con `hreflang`, `lang`, título y descripción por idioma.
  - `Nav` con selector ES/EN que lleva a la misma página en el otro idioma, y panel lateral oscuro en mobile (se cierra con Escape).
  - `Footer` con borde curvo, CTA circular "Escribime", pills de email y LinkedIn, hora local en vivo de Buenos Aires y redes.
  - Páginas provisorias para Inicio, Trabajos, Sobre mí y Contacto (oscura), más el 404.
- El sitio viejo se movió a `sitio-anterior/`.

**Decisiones**
- La web nueva se arma en la rama `web-astro` para no tocar `main` hasta que esté lista.
- Los datos de contacto y redes viven en `src/data/site.ts`. Los que faltan se muestran como `[FALTA: link]`.
- Los textos de interfaz van en `src/i18n/es.json` y `en.json`.
- Publicación en dos pasos. Mientras se arma, la vista previa va en GitHub Pages (`lucaslyo89.github.io/mi-web/`, con HTTPS automático). Cuando la web esté cerrada al 100 %, se elige hosting (recomendado Netlify) y se conecta el dominio `lucaslyo.com.ar` (de Lucas, en NIC Argentina), con headers de seguridad y HSTS.

**Pendiente**
- Hechos en la entrada siguiente: Home completa, deploy a GitHub Pages y contraste del naranja.
- Al cerrar la web: hosting, DNS del dominio, headers de seguridad y prueba en SSL Labs y securityheaders.com.
- Links de Behance e Instagram.

**Archivos**
- `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/`, `public/`, `.gitignore`, `sitio-anterior/`, `BITACORA.md`

---

## 2026-12-14 — Planificación de la web

**Hecho**
- En el chat de claude.ai se armaron la estructura de la web, los textos ES/EN, la spec técnica y el prompt de arranque para Claude Code.
- Se diseñaron las pantallas v3: Main/Home, Trabajos/Work, SobreMi/About y Contacto/Contact, en español y en inglés.
- Se sacaron del portfolio PDF las portadas de los 4 casos.
- Todo quedó en `planificacion/`.

**Decisiones**
- Stack recomendado: Astro con i18n (`/es`, `/en`), GSAP + Lenis y CSS propio con tokens.
- Los proyectos se cargan como Markdown en una content collection, para sumar casos sin programar.
- `referencias/` (material de referencia de terceros) queda solo en local, en `.gitignore`. Tampoco se sube `planificacion/pantallas-v2/`, que quedó vieja.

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
