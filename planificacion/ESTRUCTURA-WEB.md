# Estructura de la web — Portfolio Lucaslyo (v2, 14/12/2026)

Documento para continuar en Claude Code. Fuente de verdad de estructura y look del sitio.

## Dirección elegida
- **Base:** la web de referencia: estructura, forma de mostrar proyectos, about breve, transiciones suaves.
- **Detalles de:** otra referencia: nombre gigante sin foto, trabajos numerados 01–04 con categoría, muy poco texto.
- **No:** foto en el hero, efectos pesados (WebGL, shaders, carruseles).
- Referencias descartadas y el porqué: `referencias/referencias-web-2026-12-14.md`.
- HTML de referencia guardado por Lucas: `web_lucaslyo/referencias/` (la referencia + capturas de otras webs).

## Look (v2: calcado de la referencia, medido de su HTML guardado)
- Lucas pidió que sea IGUAL a la referencia: se copian layout, grilla, medidas, orden y motion. No se copian foto, logo, textos ni código de la referencia.
- Colores de la referencia: hero gris `#999D9E`, páginas blancas `#FFFFFF`, texto/footer `#1C1D20`, fondo más oscuro `#141517`, bordes `rgba(28,29,32,.175)` (claro) y `rgba(255,255,255,.2)` (oscuro).
- Acento de los botones circulares: naranja `#DC5200` del DS (la referencia usa azul `#455CE9`; queda como tweak en el canvas).
- Tipografía: Rajdhani 500 en todo (la referencia usa una sans de peso único 450). Nombre gigante del hero: Big Shoulders 800 mayúsculas, con tweak para probarlo en Rajdhani.
- Medidas de la referencia: body clamp(16px,1.2vw,19px); h1 clamp(3.25em,7vw,8em)*.875; nombre del hero 15vw; filas de trabajo clamp(3.25em,7vw,8em)*.75; intro h4 clamp(1.55em,2.3vw,2.5em); botón circular clamp(9em,12vw,11em); container padding clamp(2.5em,8vw,8em); section padding clamp(5em,21vh,12em); easing cubic-bezier(.7,0,.3,1) .5s/.7s.
- Design system: https://claude.ai/artifact/NzVexPRV49aNLsxZXgJAuY

## Mapa del sitio (orden de la referencia)
1. **Home**
   - Hero gris 110vh sin foto. Nav blanca: "© Diseño por Lucas Benítez" + Trabajos / Sobre mí / Contacto.
   - Pastilla oscura pegada al borde izquierdo: "Basado en Argentina" + globo.
   - Derecha: flecha ↘ + "Product & Game Designer".
   - Nombre gigante en marquesina infinita: "Lucas Benítez —".
   - Intro: frase grande a la izquierda; a la derecha, una línea + botón circular oscuro "Sobre mí".
   - "TRABAJOS RECIENTES": filas con línea divisoria, nombre grande a la izquierda y servicio a la derecha. Hover: el nombre se corre y baja opacidad, imagen flotante que sigue el mouse.
   - Pill "Más trabajos ⁴".
   - Footer oscuro con borde superior curvo: avatar + "Trabajemos juntos", línea con botón circular de acento "Escribime", pills de email y teléfono/LinkedIn, barra inferior con Versión, Hora local y Redes.
2. **Trabajos**: h1 grande, filtros pill con contador + toggle lista/grilla circular, tabla Proyecto / Cliente / Servicios / Año. Mismo footer.
3. **Sobre mí**: h1 grande, línea con botón circular de flecha, bio + imagen opcional, "En qué te puedo ayudar" con 3 servicios numerados 01–03. Mismo footer.
4. **Contacto**: página oscura, h1 "Arranquemos un proyecto juntos" + avatar, formulario numerado 01–05 con líneas, botón circular "Enviar" sobre la última línea, lateral con contacto, datos y redes.
5. **Caso (pendiente):** se diseña cuando se trabajen los casos.

## Motion (a implementar en código)
- Transición entre páginas: cortina que sube + título de la página (la referencia).
- Scroll suave (Lenis). Reveal de textos por línea al entrar.
- Botones circulares "magnéticos" que siguen el cursor.
- Hover en filas de trabajo: imagen flotante que sigue el mouse.
- Hora local en vivo en el footer.
- Respetar `prefers-reduced-motion`.

## Pendientes de contenido (placeholders en las pantallas)
- `[TU EMAIL]`, links reales de redes, años de cada proyecto, bio corta y ampliada, trayectoria completa, segundo stat (sin métricas inventadas).
- Confirmar "Basado en Argentina" (o ciudad).

## Archivos
- Pantallas v1 (canvas): https://claude.ai/artifact/VWjKp6rFuYvFHv5M8XVURD
- Fuentes de las pantallas (ES y EN): `web/pantallas/*.dc.html`
- Textos ES/EN y enfoque de venta: `web/COPY-WEB.md`
- Imágenes de portada de cada caso (sacadas del portfolio PDF): `web/img/`
- Referencias: `referencias/referencias-web-2026-12-14.md`

## Qué sigue
1. Lucas revisa las pantallas y ajusta.
2. Completar placeholders de contenido.
3. Pasar a código en Claude Code (stack a definir) usando este .md + el design system.
