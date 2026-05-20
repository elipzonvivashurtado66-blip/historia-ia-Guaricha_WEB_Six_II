/**
 * controllers/videoController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Player de video con:
 *   • Hasta 5 videos por categoría en playlist
 *   • Reproducción secuencial automática (al terminar uno pasa al siguiente)
 *   • Bucle continuo: al terminar el último vuelve al primero
 *   • Indicadores visuales del video activo (puntos de navegación)
 *   • Títulos individuales por video
 *   • Soporte local (.mp4/.webm) y YouTube (iframe)
 *   • Se detiene solo cuando el usuario cierra el modal
 * ─────────────────────────────────────────────────────────────────────────────
 */

const VideoController = (() => {

  /* Estado interno del player */
  let _playlist   = [];   // array de URLs válidas (sin null)
  let _titles     = [];   // títulos por video (si los hay)
  let _current    = 0;    // índice activo
  let _isYouTube  = false;
  let _ytTimer    = null; // temporizador para YouTube (no tiene evento 'ended')

  /* ── Detecta si una URL es YouTube o local ── */
  function _isYT(url) {
    return url && (url.includes('youtube.com') || url.includes('youtu.be'));
  }

  /* ── Construye el HTML del modal completo ── */
  function _buildModal(videoData) {
    const ov = document.getElementById('vid-ov');

    // Filtrar URLs nulas y construir playlist
    _playlist = (videoData.videoUrls || []).filter(u => u);
    _titles   = videoData.videoTitles || [];
    _current  = 0;

    if (_playlist.length === 0) {
      // Sin videos → placeholder
      ov.innerHTML = `
        <div class="vid-wrap" id="vid-wrap">
          ${_headerHTML(videoData)}
          <div id="vid-content">
            <div class="vid-no-video">
              <span>🎬</span>
              Videos próximamente — agrega las rutas en models/videosData.js
            </div>
          </div>
        </div>`;
      return;
    }

    _isYouTube = _isYT(_playlist[0]);

    ov.innerHTML = `
      <div class="vid-wrap" id="vid-wrap">
        ${_headerHTML(videoData)}

        <!-- Área del video -->
        <div id="vid-content"></div>

        <!-- Barra inferior: indicadores + info del video activo -->
        <div class="vid-footer">
          <div class="vid-dots" id="vid-dots"></div>
          <div class="vid-info">
            <span class="vid-counter" id="vid-counter">1 / ${_playlist.length}</span>
            <span class="vid-vidtitle" id="vid-vidtitle"></span>
          </div>
          <div class="vid-nav">
            <button class="vid-nav-btn" id="vid-prev" title="Video anterior">&#8592;</button>
            <button class="vid-nav-btn" id="vid-next" title="Siguiente video">&#8594;</button>
          </div>
        </div>
      </div>`;

    /* Eventos de cierre y navegación */
    document.getElementById('vid-x').onclick   = close;
    document.getElementById('vid-prev').onclick = prev;
    document.getElementById('vid-next').onclick = next;
    document.getElementById('vid-ov').addEventListener('click', _onOverlayClick);

    /* Renderizar indicadores */
    _renderDots();

    /* Reproducir primer video */
    _play(_current);
  }

  /* ── HTML del encabezado del modal ── */
  function _headerHTML(videoData) {
    return `
      <div class="vid-header">
        <div style="display:flex;align-items:center;gap:.5rem;overflow:hidden;min-width:0;">
          <span class="vid-cat-badge" id="vid-badge"
            style="color:${videoData.catColor};border-color:${videoData.catColor};">
            ${videoData.catNombre}
          </span>
          <span class="vid-title-label" id="vid-title">${videoData.titulo}</span>
        </div>
        <button class="vid-x" id="vid-x">×</button>
      </div>`;
  }

  /* ── Renderiza los puntos de navegación ── */
  function _renderDots() {
    const dotsEl = document.getElementById('vid-dots');
    if (!dotsEl) return;
    dotsEl.innerHTML = _playlist.map((_, i) =>
      `<button class="vid-dot${i === _current ? ' active' : ''}"
               data-idx="${i}" title="Video ${i + 1}"></button>`
    ).join('');
    dotsEl.querySelectorAll('.vid-dot').forEach(btn => {
      btn.onclick = () => _play(parseInt(btn.getAttribute('data-idx')));
    });
  }

  /* ── Actualiza indicadores (puntos + contador + título) ── */
  function _updateIndicators() {
    /* Puntos */
    document.querySelectorAll('.vid-dot').forEach((d, i) => {
      d.classList.toggle('active', i === _current);
    });
    /* Contador */
    const counter = document.getElementById('vid-counter');
    if (counter) counter.textContent = `${_current + 1} / ${_playlist.length}`;
    /* Título individual del video */
    const vtEl = document.getElementById('vid-vidtitle');
    if (vtEl) vtEl.textContent = _titles[_current] || '';
  }

  /* ── Reproduce el video en el índice dado ── */
  function _play(idx) {
    _current = ((idx % _playlist.length) + _playlist.length) % _playlist.length; // wrap
    const url = _playlist[_current];
    _isYouTube = _isYT(url);

    const content = document.getElementById('vid-content');
    if (!content) return;
    content.innerHTML = '';

    if (_isYouTube) {
      _playYouTube(content, url);
    } else {
      _playLocal(content, url);
    }
    _updateIndicators();
  }

  /* ── Player local: <video> con evento 'ended' ── */
  function _playLocal(container, url) {
    const video = document.createElement('video');
    video.src      = url;
    video.controls = true;
    video.autoplay = true;
    video.style.cssText = 'display:block;width:100%;aspect-ratio:16/9;background:#000;';

    video.addEventListener('ended', () => {
      // Al terminar avanza al siguiente (con bucle)
      _play(_current + 1);
    });

    video.addEventListener('error', () => {
      // Si el archivo no carga, avanza al siguiente tras 1.5s
      console.warn(`[VideoController] No se pudo cargar: ${url}`);
      setTimeout(() => _play(_current + 1), 1500);
    });

    container.appendChild(video);
  }

  /* ── Player YouTube: <iframe> ── */
  /* YouTube no expone evento 'ended' sin la API JS (que requiere CORS).
     Usamos un temporizador estimado de 10 min como fallback,
     y el usuario puede avanzar manualmente con los botones. */
  function _playYouTube(container, url) {
    if (_ytTimer) clearTimeout(_ytTimer);

    const iframe = document.createElement('iframe');
    // Añadir autoplay y habilitar JS API para intentar detectar fin
    const sep = url.includes('?') ? '&' : '?';
    iframe.src = url + sep + 'autoplay=1&rel=0&enablejsapi=1';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.style.cssText = 'display:block;width:100%;aspect-ratio:16/9;border:none;';
    container.appendChild(iframe);

    // Escuchar mensajes postMessage de la iframe (YouTube API)
    const _ytMsg = (e) => {
      try {
        const data = JSON.parse(e.data);
        // info.playerState === 0 → video terminado
        if (data.event === 'infoDelivery' && data.info && data.info.playerState === 0) {
          window.removeEventListener('message', _ytMsg);
          _play(_current + 1);
        }
      } catch (_) {}
    };
    window.addEventListener('message', _ytMsg);

    // Limpiar listener cuando se cierre el modal
    iframe._ytMsgHandler = _ytMsg;
  }

  /* ── Navegar ── */
  function next() { _play(_current + 1); }
  function prev() { _play(_current - 1); }

  /* ── Cerrar overlay al clic fuera ── */
  function _onOverlayClick(e) {
    if (e.target.id === 'vid-ov') close();
  }

  /* ── Abrir modal ── */
  function open(videoData) {
    if (!videoData) return;
    const ov = document.getElementById('vid-ov');
    ov.removeEventListener('click', _onOverlayClick); // limpiar listener anterior
    _buildModal(videoData);
    ov.classList.add('on');
    document.body.style.overflow = 'hidden';
  }

  /* ── Cerrar modal ── */
  function close() {
    if (_ytTimer) clearTimeout(_ytTimer);
    _ytTimer = null;

    // Limpiar listener de mensajes YouTube si existe
    const iframe = document.querySelector('#vid-content iframe');
    if (iframe && iframe._ytMsgHandler) {
      window.removeEventListener('message', iframe._ytMsgHandler);
    }

    const ov = document.getElementById('vid-ov');
    ov.classList.remove('on');
    ov.innerHTML = '';  // destruye el iframe/video → detiene reproducción
    document.body.style.overflow = '';

    _playlist = [];
    _current  = 0;
  }

  return { open, close, next, prev };

})();
