Barra de navegación fija. Lleva el isotipo y el wordmark a la izquierda, y las anclas de sección con el CTA de contacto a la derecha.

**Lo que pone quien lo usa:** el isotipo (asset `Logos/isotipo-negativo-navy.png`, o mejor un SVG cuando exista), los links y un CTA.

**Reglas**
- El link activo lleva `aria-current="page"` y un subrayado `action`.
- Como máximo 4 links más el CTA.
- En mobile los links pasan a un menú hamburguesa con un botón que tenga `aria-expanded`.
- El wordmark se escribe con `font-display` a 24px y tracking 0.32em, porque no hay SVG del wordmark solo.
