# Estructura de la web — Portfolio Lucaslyo (v3, 15/12/2026)

Fuente de verdad de la estructura y el look del sitio. El código vive en `src/` (rama `web-astro`).

## Dirección
- **Identidad propia:** todo sale del design system Lucaslyo (`design-system/`). Tema dark navy, diagonal de marca a -30°, esquinas rectas, Big Shoulders 800 en mayúsculas para los display y Rajdhani para el texto.
- **Principios:** nombre grande sin foto en el hero, trabajos numerados con categoría, poco texto, transiciones suaves.
- **No va:** foto en el hero, WebGL, shaders ni carruseles.
- Design system: https://claude.ai/artifact/NzVexPRV49aNLsxZXgJAuY

## Look
- **Color por rol:** `bg` navy-950, superficies navy-900 y navy-800, texto blanco y `text-muted` gray-300. El naranja `action` es solo para la acción principal (una por vista), `orange-300` va en eyebrows y links, y azul y verde en bandas y tags.
- **Forma:** botón primario con los laterales cortados en diagonal, imágenes con el borde inferior en diagonal y bandas diagonales como separadores.
- **Tipografía:** display en mayúsculas (`display-xl` 120 → 64 en mobile, `display-l` 80 → 48), texto a 18px con peso 500 y labels de 14px con tracking 0.18em.
- **Layout:** contenedor de 1240px, 12 columnas, ritmo de sección `space-24` en desktop y `space-16` en mobile.

## Mapa del sitio
1. **Home**
   - Nav fija: isotipo, wordmark LUCASLYO, Trabajos / Sobre mí / Contacto y ES/EN.
   - Hero navy: eyebrow "Product & Game Designer · Buenos Aires, Argentina", nombre en dos líneas (lleno y contorno) con glitch y bandas de color que sangran por la derecha. Debajo, la bajada, el CTA "Ver trabajos" y "Sobre mí", más el indicador "Bajá para empezar".
   - 01 Quién soy: frase de etermax y stats (7 · +10).
   - 02 Trabajos recientes: filas numeradas con nombre display y servicios. En hover, imagen flotante con corte diagonal y etiqueta "Ver caso".
   - Footer: banda diagonal, "Trabajemos juntos", CTA "Escribime", email, LinkedIn, versión, hora local y redes.
2. **Trabajos:** título display, filtros como tags con contador, toggle grilla/lista y grilla de tarjetas (3, 2 o 1 columnas) con tags por disciplina.
3. **Caso:** tags, título, resumen, datos (cliente, año, servicios), portada en diagonal, cuerpo a 68ch y siguiente proyecto.
4. **Sobre mí:** título, bio, stats, foto con `gradient-navy-orange`, servicios 01–03 en tarjetas, marcas y CV.
5. **Contacto:** título, formulario 01–05 con campos del DS, lateral con contacto, datos y redes.

## Motion
- Pantalla de carga en la primera visita: contador de 0 a 100 con barra en diagonal.
- Transición entre páginas: cortina en diagonal con el nombre del destino.
- Hero: las bandas entran deslizando y el nombre hace glitch.
- Titulares que entran con 24px y fade, wipes diagonales en tarjetas e imágenes, y stats que cuentan una sola vez.
- Scroll suave (Lenis) y hora local en vivo en el footer.
- Sin parallax ni magnetismo. Con `prefers-reduced-motion` todo pasa a cambio de estado.

## Pendientes de contenido
- Años de cada caso, foto, PDF del CV, links de Behance e Instagram, y los `[FALTA]` de los casos.

## Archivos
- Textos ES/EN y enfoque de venta: `COPY-WEB.md`
- Spec técnica: `SPEC-TECNICA.md`
- Portadas de los casos: `img/`
