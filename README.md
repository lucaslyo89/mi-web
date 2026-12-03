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