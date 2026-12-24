# Lucas Gastón Benítez - Portfolio Personal (lucaslyo.com.ar)

Repositorio que contiene el código fuente para el sitio web portfolio profesional de **Lucas Gastón Benítez**, Diseñador Gráfico Senior, Diseñador UX/UI y Motion Graphics.

## Estructura de Archivos
/lucaslyo-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    └── (optimizadas en formato WebP)

## Instrucciones de Personalización y Despliegue

### 1. Colores y Variables CSS
Puedes modificar la paleta principal y los acentos visuales directamente en las variables CSS ubicadas en `css/style.css` dentro de `:root`:
- `--accent-color`: Color principal de acento (actualmente configurado en azul institucional basado en tu identidad visual).
- `--bg-color`: Color de fondo general del sitio.

### 2. Reemplazar Contenido e Imágenes
- Las imágenes de los proyectos UX/UI (Trivia Crack, Mercado Pago POS, Tutatú, Gloud VR) deben colocarse en la carpeta `/images/` optimizadas en formato `.webp` con su respectivo nombre de archivo referenciado en el HTML.
- Los textos de la biografía y la experiencia laboral pueden actualizarse directamente en los bloques correspondientes de `index.html`.

### 3. Embed de Videos de Vimeo
Para integrar tus animaciones o reels de motion graphics desde Vimeo (`vimeo.com/lucaslyo`), actualiza el atributo `src` del elemento `iframe` en la tarjeta de proyectos correspondiente:
```html
<iframe src="[https://player.vimeo.com/video/TU_ID_DE_VIDEO](https://player.vimeo.com/video/TU_ID_DE_VIDEO)" width="100%" height="100%" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>
## Cargar un proyecto

1. Copiar la carpeta `_PLANTILLA` de `materiales/8- Casos para subir/` y nombrarla `04-nombre-del-proyecto` (si el INFO no tiene ORDEN, el número define el lugar). Los 5 primeros van en la Home; en Trabajos van a lo ancho el 1, el 6, el 11…
2. Completar `INFO.txt` y sumar las imágenes con los nombres de `GUIA-DE-IMAGENES.png`. Los videos (MP4) van en `animaciones/` y se anotan en `=== VIDEOS ===`, con la imagen que reemplazan. Opcional: `tarjeta.jpg` (16:9) para la miniatura, si la portada no funciona chica.
3. `npm run proyectos` dice qué falta. `npm run proyectos:armar -- nombre-del-proyecto` crea el borrador en los dos idiomas.
4. Si tiene videos, `npm run videos` crea las versiones livianas (AV1 para escritorio y una chica para celular; necesita ffmpeg). El original queda de respaldo.
5. Verlo con `npm run dev`, corregir la redacción, traducir el inglés y sacar `draft: true` para publicarlo.
