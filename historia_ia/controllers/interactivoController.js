/**
 * controllers/interactivoController.js
 * Abre el interactivo HTML asociado a un hito.
 * El interactivo se muestra dentro de un iframe modal de pantalla completa.
 */

const InteractivoController = (() => {

  /* Crea e inyecta el modal la primera vez */
  function _getOrCreateOverlay() {
    let ov = document.getElementById('int-ov');
    if (ov) return ov;

    ov = document.createElement('div');
    ov.id = 'int-ov';
    ov.innerHTML = `
      <div class="int-wrap" id="int-wrap">
        <div class="int-header">
          <span class="int-label" id="int-label">Interactivo</span>
          <button class="int-close" id="int-close">× CERRAR</button>
        </div>
        <iframe id="int-frame" src="" allowfullscreen></iframe>
      </div>`;
    document.body.appendChild(ov);

    document.getElementById('int-close').onclick = close;
    ov.addEventListener('click', e => { if (e.target.id === 'int-ov') close(); });

    return ov;
  }

  function open(hitoId) {
    const data = getInteractivo(hitoId);
    if (!data) return;

    const ov    = _getOrCreateOverlay();
    const frame = document.getElementById('int-frame');
    const label = document.getElementById('int-label');

    label.textContent = data.label || 'Interactivo';
    frame.src = data.archivo;

    ov.classList.add('on');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    const ov = document.getElementById('int-ov');
    if (!ov) return;
    // Vaciar src para detener el iframe (canvas, audio, etc.)
    const frame = document.getElementById('int-frame');
    if (frame) frame.src = '';
    ov.classList.remove('on');
    document.body.style.overflow = '';
  }

  function hasInteractivo(hitoId) {
    return !!getInteractivo(hitoId);
  }

  return { open, close, hasInteractivo };

})();
