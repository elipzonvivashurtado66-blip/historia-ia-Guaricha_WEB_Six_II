/**
 * models/videosData.js
 * ─────────────────────────────────────────────────────────────────────────────
 * VIDEOS DEL PROYECTO — cada categoría tiene hasta 5 videos.
 * Se reproducen en secuencia y hacen bucle hasta que el usuario cierre.
 *
 * CÓMO USAR:
 *   videoUrls: [ 'url1', 'url2', ... ]   ← array de URLs (hasta 5)
 *
 *   Para YouTube: 'https://www.youtube.com/embed/VIDEO_ID'
 *   Para local:   'assets/video/nombre.mp4'
 *   Para omitir:  null  (se salta automáticamente)
 *
 *   tipo: 'youtube'  → usa <iframe>  (una URL a la vez, sin autoplay en bucle nativo)
 *   tipo: 'local'    → usa <video> HTML5 con bucle automático
 *   tipo: 'mixed'    → el player detecta por URL (.mp4/.webm → local, resto → youtube)
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ══════════════════════════════════════════════════════════════════
   VIDEO DEL CUADRO PRINCIPAL "ESTADO ACTUAL IA (2026)"
   ══════════════════════════════════════════════════════════════════ */
const VIDEO_HEAD = {
  titulo:    'Estado Actual de la IA · 2026',
  catNombre: 'Estado Actual IA',
  catColor:  '#00ff9f',
  tipo:      'local',
  videoUrls: [
    'assets/video/vías de alta velocidad.mp4',   // ← Video 1: reemplaza null con tu URL o ruta
    'assets/video/los camiones autonomos.mp4',   // ← Video 2
    'assets/video/Exploracion_lunar_Marte.mp4',   // ← Video 3
    'assets/video/Agricultura 2030.mp4',   // ← Video 4
    'assets/video/Cabinas Medicas.mp4',   // ← Video 5
  ]
};

/* ══════════════════════════════════════════════════════════════════
   CATEGORÍA 1 — MITOS Y CONCEPTOS
   ══════════════════════════════════════════════════════════════════ */
const VIDEO_CAT1 = {
  titulo:    'Mitos y Conceptos: Los Orígenes Imaginarios de la IA',
  catNombre: '1. Mitos y Conceptos',
  catColor:  '#ff6b35',
  tipo:      'local',
  videoUrls: [
    'assets/video/Talos.mp4',
    'assets/video/Autómatas Al-Jazari (1206).mp4',
    'assets/video/Caballero Da Vinci (1495).mp4',
    'assets/video/Máquina Lagado (1726).mp4',
    'assets/video/Tres Leyes Robótica (1942).mp4',
  ]
};

/* ══════════════════════════════════════════════════════════════════
   CATEGORÍA 2 — FUNDAMENTOS MATEMÁTICOS
   ══════════════════════════════════════════════════════════════════ */
const VIDEO_CAT2 = {
  titulo:    'Fundamentos Matemáticos de la Inteligencia Artificial',
  catNombre: '2. Fundamentos Matemáticos',
  catColor:  '#4ecdc4',
  tipo:      'local',
  videoUrls: [ 
    'assets/video/Ábaco (190 A.C.).mp4',
    'assets/video/Torre Hanoi (1883).mp4',  
    'assets/video/Álgebra Booleana (1854).mp4',    
    'assets/video/Prueba Turing.mp4',    
    'assets/video/logica difusa Susan Haack.mp4',
  ]
};

/* ══════════════════════════════════════════════════════════════════
   CATEGORÍA 3 — HARDWARE Y AUTÓMATAS
   ══════════════════════════════════════════════════════════════════ */
const VIDEO_CAT3 = {
  titulo:    'Hardware y Autómatas: del Reloj al Robot',
  catNombre: '3. Hardware y Autómatas',
  catColor:  '#a29bfe',
  tipo:      'local',
  videoUrls: [
    'assets/video/Reloj Ctesibio (250 AC.mp4',
    'assets/video/Máquina Diferencial (1822).mp4',
    'assets/video/ENIAC(1946).mp4',
    'assets/video/Perceptrón (1958).mp4',
    'assets/video/SHAKEY el primer ROBOT inteligente.mp4',    
  ]
};

/* ══════════════════════════════════════════════════════════════════
   CATEGORÍA 4 — ALGORITMOS Y SOFTWARE
   ══════════════════════════════════════════════════════════════════ */
const VIDEO_CAT4 = {
  titulo:    'Algoritmos y Software: el Cerebro de la IA',
  catNombre: '4. Algoritmos y Software',
  catColor:  '#55efc4',
  tipo:      'local',
  videoUrls: [
    'assets/video/Ada Lovelace, la genio olvidada.mp4',
    'assets/video/Conferencia Dartmouth (1956).mp4',
    'assets/video/Algoritmos Genéticos.mp4',
    'assets/video/la inteligencia de enjambre.mp4',
    'assets/video/La historia de OpenAI.mp4',
  ]
};

/* ══════════════════════════════════════════════════════════════════
   CATEGORÍA 5 — IA EN LA CULTURA
   ══════════════════════════════════════════════════════════════════ */
const VIDEO_CAT5 = {
  titulo:    'La IA en la Cultura Popular',
  catNombre: '5. IA en la Cultura',
  catColor:  '#fdcb6e',
  tipo:      'local',
  videoUrls: [
    'assets/video/TIK TOK oz.mp4',
    'assets/video/HAL 900 1968 (IA) 2001- Odisea del Espacio.mp4',
    'assets/video/Blade Runner (1982).mp4',
    'assets/video/tamagotchi.mp4',
    'assets/video/AIBO_ el perro robot.mp4',
  ]
};

/* ══════════════════════════════════════════════════════════════════
   CATEGORÍA 6 — ÉTICA, RIESGO Y FUTURO
   ══════════════════════════════════════════════════════════════════ */
const VIDEO_CAT6 = {
  titulo:    'Ética, Riesgo y Futuro de la Inteligencia Artificial',
  catNombre: '6. Ética, Riesgo y Futuro',
  catColor:  '#ff7675',
  tipo:      'local',
  videoUrls: [
    'assets/video/IJ Good (1965).mp4',
    'assets/video/Habitación China (1980)_ok.mp4',
    'assets/video/Caja de IA (1993).mp4',
    'assets/video/Cirugía Autónoma (2016).mp4',
    'assets/video/Robots Humanoides (2026).mp4',
  ]
};

/* ══════════════════════════════════════════════════════════════════
   MAPA DE ACCESO RÁPIDO (no editar)
   ══════════════════════════════════════════════════════════════════ */
const VIDEOS_CATEGORIAS = {
  cat1: VIDEO_CAT1,
  cat2: VIDEO_CAT2,
  cat3: VIDEO_CAT3,
  cat4: VIDEO_CAT4,
  cat5: VIDEO_CAT5,
  cat6: VIDEO_CAT6,
};

const CAT_VIDEO_KEY = { 1:'cat1', 2:'cat2', 3:'cat3', 4:'cat4', 5:'cat5', 6:'cat6' };
