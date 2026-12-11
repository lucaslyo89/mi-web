Botón de acción con corte diagonal en la variante primaria, el mismo ángulo del isotipo.

**Variantes**
- `ll-btn--primary`: fondo `action` y texto `on-action`. Usá **una sola por vista**, para la acción principal (Ver proyectos, Escribime). Los bordes laterales cortados con `clip-path` repiten la diagonal de la marca.
- `ll-btn--secondary`: borde y texto `text`. En hover se invierte. Va en acciones secundarias como Descargar CV o LinkedIn.
- `ll-btn--ghost`: solo texto `accent-text`. Sirve para links de acción dentro de tarjetas y cierres de caso.

**Lo que pone quien lo usa**
- El label, en mayúsculas por CSS. Que sea un verbo concreto: "Ver proyectos", no "Click acá".
- Opcionalmente, `<span class="ll-btn__arrow">→</span>`: se desplaza 4px en hover.
- `<a>` si navega; `<button>` si ejecuta algo.

**Reglas**
- El label va siempre a 19px bold (estilo `button`). Por debajo de eso, el blanco sobre `orange-600` no llega al contraste mínimo.
- Para deshabilitar, usá el atributo `disabled` o `aria-disabled="true"`, nunca solo opacidad.
- No redondees esquinas: `radius-0`.
