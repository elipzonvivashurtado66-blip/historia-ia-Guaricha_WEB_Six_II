# Historia de la IA · Diagrama de Pescado Interactivo

#Créditos Bibliográficos:
https://www.strategy-business.com/article/Siri-Who-Is-Terry-Winograd
https://forums.opensuse.org/t/consola-terminal-o-tty/184833
https://cryptlabs.com/understanding-shrdlu-a-pioneering-ai-in-language-and-reasoning/
https://www.nndb.com/people/711/000117360/
https://www.gettyimages.com.mx/search/2/image?phrase=terry+winograd&tracked_gsrp_landing=https%3A%2F%2Fwww.gettyimages.com.mx%2Ffotos%2Fterry-winograd
Nóinui Jitóma (2026). Diona komúiya úai. Gelcil, Universidad de Antioquia.
https://www.publico.es/opinion/columnas/origenes-almacenamiento-informacion-iv-memorias-ferritas.html
https://www.reddit.com/r/electronics/comments/1e0wm3w/a_piece_of_history_50_bytes_of_magnetic_memory/?tl=es-419
https://www.columbia.edu/cu/computinghistory/pdp10.html
https://www.youtube.com/watch?v=f5hVKXzyNro
https://espaciociencia.com/que-es-el-abaco-y-como-se-usa/
https://letraschinas.site/el-abaco-chino-suanpan/
https://www.inci.gov.co/sites/default/files/Abaco%20accesible%202024.pdf?utm_source=chatgpt.com
https://upload.wikimedia.org/wikipedia/commons/6/69/%C3%81baco_Oriental-Wikilibro.pdf
https://www.youtube.com/watch?v=JtiUQPwPpRc
https://www.youtube.com/watch?v=eSYxFlFb_ts
https://www.youtube.com/watch?v=Aw8SEbQjViA
https://www.youtube.com/watch?v=IRz_WeJQhEE
https://paduamateriales.com/estructura-del-abaco/
https://www.youtube.com/watch?v=WOHxF7wcu6s
https://www.youtube.com/watch?v=5-_rENx8cjI
https://www.youtube.com/watch?v=JtiUQPwPpRc&t=2s
https://www.tiktok.com/@espacio_didactico_peru/video/7244734968176413958?q=suma%20abaco&t=1778504604947
https://www.tiktok.com/@ce_galileogalilei/video/7341120854207515910?q=suma%20abaco&t=1778504604947
https://www.youtube.com/watch?v=9iBuEG0SS6U
https://www.youtube.com/watch?v=DnjevFDuOiE&t=24s
https://www.youtube.com/shorts/QA741o_rd2Q
https://www.youtube.com/watch?v=3k2SlM_Ccp8
https://www.youtube.com/watch?v=uYRWlv0H5Vo&list=PLk_TidYpPGMjPiIWUFMvvP1x0bmKlCL1d&index=2
https://www.youtube.com/watch?v=HzQ6AP6ZCUI
https://estadisticando.blogspot.com/2015/06/las-torres-de-hanoi.html
https://www.tiktok.com/@blopa.e/video/6996077118358605061?q=torre%20Hanoi&t=1778686072708
https://www.tiktok.com/@tiktokgamesfinalboss/video/7432889835259563269?q=torre%20Hanoi&t=1778686072708
https://www.tiktok.com/@ai.mindscope/video/7637396179038326029?q=torre%20Hanoi&t=1778686072708

https://www.tiktok.com/@ber.mate/video/7382051858438835461?q=vista%20frontal%20torre%20de%20hanoi&t=1778690961901
https://www.tiktok.com/@matematicasprofealex/video/7579056918451342610?q=torre%20hanoi&t=1778690637332
https://www.youtube.com/watch?v=B88xjyIuCbM&t=19s
https://yandex.com/video/preview/3131239300877819150
https://yandex.com/video/preview/7636018258144954769
https://yandex.com/video/preview/11138022163812190552
https://yandex.com/video/preview/5594894399176112178
https://www.fujielectric.fr/es/blog/fundamentos-de-la-logica-difusa/

https://yandex.com/video/preview/16743601894591757338
https://www.youtube.com/watch?v=xozM0uFUFIk
https://www.youtube.com/shorts/gnB65tSKMIM
https://www.tiktok.com/@fesaragonunam/video/7248041940845923589?q=Alan%20M.%20Turing%20&t=1779103254283
https://yandex.com/images/search?from=tabbar&img_url=https%3A%2F%2Fimage2.slideserve.com%2F4804340%2Fmanchester-mark-i-l.jpg&lr=21174&pos=3&rpt=simage&text=Turing%20Manchester%20Mark%201%20(Baby)%20%C2%B7%201948


https://www.facebook.com/100063856080824/videos/televisores-de-rayos-cat%C3%B3dicos-crt-c%C3%B3mo-funcionabanlos-televisores-de-rayos-cat%C3%B3/4286396164964324/

https://www.youtube.com/shorts/TdYGA1U62Qs
https://boffosocko.com/2024/05/28/acquisition-1950-remington-all-new-portable-typewriter/
https://insget.net/





























## Estructura del proyecto

```
historia_ia/
├── index.html              ← Página principal (no editar)
├── app.js                  ← Punto de entrada (no editar)
│
├── assets/
│   ├── css/
│   │   └── styles.css      ← Todos los estilos
│   ├── img/                ← Imágenes de los hitos (coloca aquí tus imágenes)
│   └── video/              ← Videos locales (coloca aquí tus .mp4)
│
├── models/
│   ├── hitosData.js        ← ✏️ DATOS de los hitos históricos
│   └── videosData.js       ← ✏️ URLS de los videos (edita aquí)
│
├── controllers/
│   ├── diagramController.js  ← Motor SVG (no editar)
│   ├── popupController.js    ← Popup de información (no editar)
│   └── videoController.js    ← Modal de video (no editar)
|
|___interactivos/
|   |__img/
    |   |___ '/interactivos/img/vegetacion_atardecer.jpg'
|   |__<>  torre-hanoi.html 
|
|___models/
|   |__hitosData.js
|   |__interactivosData.js
|   |__videosData.js
│
├── routers/
│   └── eventRouter.js      ← Eventos del usuario (no editar)
│
└── db/
    └── database.js         ← Persistencia localStorage (no editar)
```

---

## ▶ Cómo agregar videos

Abre el archivo `models/videosData.js`.

### Video del cuadro principal "ESTADO ACTUAL IA (2026)"

```js
const VIDEO_HEAD = {
  titulo:   'Estado Actual de la IA · 2026',
  catColor: '#00ff9f',
  tipo:     'youtube',
  videoUrl: 'https://www.youtube.com/embed/TU_ID_AQUI'  // ← pon tu URL aquí
};
```

### Video de una categoría específica

Cada categoría tiene su propio objeto independiente. Ejemplo para Categoría 1:

```js
const VIDEO_CAT1 = {
  titulo:   'Mitos y Conceptos: Los Orígenes Imaginarios de la IA',
  catColor: '#ff6b35',
  tipo:     'youtube',
  videoUrl: 'https://www.youtube.com/embed/TU_ID_AQUI'  // ← pon tu URL aquí
};
```

### ¿Cómo obtener la URL embed de YouTube?

1. Ve al video en YouTube
2. URL normal: `https://www.youtube.com/watch?v=XXXXX`
3. URL embed:  `https://www.youtube.com/embed/XXXXX`  ← usa esta

### Video desde archivo local (.mp4)

```js
const VIDEO_CAT2 = {
  titulo:   'Fundamentos Matemáticos',
  tipo:     'local',
  videoUrl: 'assets/video/mi-video.mp4'  // ← ruta relativa al archivo
};
```

### Sin video (placeholder)

```js
videoUrl: null   // muestra mensaje "Video próximamente"
```

---

## ✏️ Cómo agregar/editar hitos

Abre `models/hitosData.js` y agrega un objeto al array `HITOS`:

```js
{
  id:  'h43',          // ID único
  cat: 1,             // categoría (1-6)
  y:   2024,          // año (negativo = A.C., string para '2030+')
  t:   'Nombre corto', // título en el nodo (máx ~22 chars)
  img: 'assets/img/mi-imagen.jpg',  // o null
  d: `TÍTULO DEL POPUP

Descripción larga del hito.
Puede tener múltiples párrafos.`
},
```

---

## 🎨 Colores de categorías

| Cat | Color    |
|-----|----------|
| 1   | #ff6b35  |
| 2   | #4ecdc4  |
| 3   | #a29bfe  |
| 4   | #55efc4  |
| 5   | #fdcb6e  |
| 6   | #ff7675  |

---

## 🚀 Cómo abrir el proyecto

Abre `index.html` directamente en el navegador, o usa un servidor local:

```bash
# Con Python
python -m http.server 8000

# Con Node.js (npx)
npx serve .
```

Luego abre: `http://localhost:8000`

---

## 🎮 Cómo agregar un interactivo a cualquier hito

### Paso 1 — Crea el archivo HTML
Guárdalo en `interactivos/nombre-descriptivo.html`.  
Puede ser cualquier HTML: canvas, Three.js, p5.js, juego, simulación, etc.

### Paso 2 — Regístralo en `models/interactivosData.js`
```js
'h15': {   // ← id del hito (ver hitosData.js)
  archivo: 'interactivos/eniac-1946.html',
  label:   '▶ Programar el ENIAC',
  tooltip: 'Simula la programación por cables del primer computador',
},
```

### Paso 3 — Listo
El popup del hito mostrará automáticamente:
- Un overlay sobre la imagen: "▶ clic para interactivo"
- Un botón explícito debajo de la imagen
- Al hacer clic abre el interactivo en un iframe pantalla completa

### Interactivos incluidos
| Hito | Archivo | Descripción |
|------|---------|-------------|
| Talos 400 A.C. | `talos-400ac.html` | Simulador de patrulla del guardián |
| Álgebra Booleana 1854 | `algebra-booleana-1854.html` | Lluvia de bits binarios animada |
| Torre de Hanói 1883 | `torre-hanoi-1883.html` | Puzzle interactivo con auto-solver |
| Prueba de Turing 1950 | `prueba-turing-1950.html` | Chat: ¿humano o máquina? |

### Plantilla mínima para un interactivo
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8"/>
  <title>Mi Interactivo</title>
  <style>
    * { margin:0; padding:0; box-sizing:border-box }
    html,body { width:100%; height:100%; background:#0d1b2a; }
    /* tu CSS aquí */
  </style>
</head>
<body>
  <!-- tu contenido aquí -->
  <button onclick="history.back()">← Volver</button>
  <script>
    // tu JS aquí
  </script>
</body>
</html>
```
