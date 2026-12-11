Tarjeta de proyecto para la grilla del home. La imagen tiene el borde inferior cortado en diagonal y la tarjeta entera es un link al caso.

**Lo que pone quien lo usa**
- **Imagen:** 16:10, WebP, mínimo 1200px de ancho. Con `alt` descriptivo.
- **De 1 a 3 tags:** ver Tag.
- **Título:** el nombre del proyecto, en `display-s`.
- **Meta:** "Empresa · Rol/aporte · Resultado". Si hay un resultado, es lo más valioso de la línea.
- **CTA:** texto "Ver caso →".

**Reglas**
- Todo es un único `<a>`; no metas botones dentro.
- En hover sube 4px con `shadow-card` y la imagen hace zoom al 104%. Con `prefers-reduced-motion` no se anima.
- Grilla: 3 columnas desde 1200px, 2 desde 720px y 1 en mobile, con gap `space-8`.
