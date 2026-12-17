Barra de navegación fija. Lleva el isotipo y el wordmark a la izquierda, y las anclas de sección con el CTA de contacto a la derecha.

**Lo que pone quien lo usa:** el isotipo (asset `Logos/isotipo-negativo-navy.png`, o mejor un SVG cuando exista), los links y un CTA.

**Reglas**
- El link activo lleva `aria-current="page"` y un subrayado `action`.
- Como máximo 4 links más el CTA.
- En mobile la barra queda en lo mínimo: solo el isotipo a la izquierda (sin wordmark) y un botón redondo a la derecha, con `aria-expanded`. Es el único disparador del menú; abierto, se vuelve la X de cierre (sin la palabra "Cerrar") y su `aria-label` pasa a "Cerrar menú".
- En el menú cada link ocupa la fila entera con el mismo alto (70px en mobile), así la zona de toque es pareja.
- El wordmark se escribe con `font-display` a 24px y tracking 0.32em, porque no hay SVG del wordmark solo.
