/**
 * routers/eventRouter.js
 * Centraliza todos los eventos de interacción del usuario:
 *   – Clics en hitos (popup info)
 *   – Clic en la cabeza del pescado (video principal)
 *   – Clic en cajas de categoría (video de categoría)
 *   – Tooltip en hover
 *   – Toolbar (filtros, timeline)
 *   – Leyenda de categorías
 */

const EventRouter = (() => {

  function init() {
    _bindCanvas();
    _bindPopupClose();
    _bindVideoClose();
    _bindKeyboard();
    _bindToolbar();
    _bindLegend();
  }

  /* ── Canvas: hitos, cabeza, cajas de categoría ── */
  function _bindCanvas() {
    const canvas = document.getElementById('canvas');
    const tip    = document.getElementById('tip');

    /* Clics */
    canvas.addEventListener('click', e => {
      /* Hito con información */
      const hNode = e.target.closest('.hito-node.hd');
      if (hNode) {
        const h = HITOS.find(x => x.id === hNode.getAttribute('data-id'));
        if (h) PopupController.open(h);
        return;
      }
      /* Cabeza del diagrama → video principal */
      if (e.target.closest('[data-head]')) {
        VideoController.open(VIDEO_HEAD);
        return;
      }
      /* Caja de categoría → video de categoría */
      const catBox = e.target.closest('[data-cat-vid]');
      if (catBox) {
        const catId  = parseInt(catBox.getAttribute('data-cat-vid'));
        const key    = CAT_VIDEO_KEY[catId];
        const vData  = key && VIDEOS_CATEGORIAS[key];
        if (vData) VideoController.open(vData);
      }
    });

    /* Tooltip hover */
    canvas.addEventListener('mouseover', e => {
      if (e.target.closest('.hito-node.hd')) {
        tip.textContent = 'Clic para más información ●';
        tip.style.display = 'block';
        return;
      }
      if (e.target.closest('[data-head]')) {
        tip.textContent = '▶ Clic para ver video del Estado Actual IA';
        tip.style.display = 'block';
        return;
      }
      const catBox = e.target.closest('[data-cat-vid]');
      if (catBox) {
        const catId = parseInt(catBox.getAttribute('data-cat-vid'));
        const key   = CAT_VIDEO_KEY[catId];
        if (key && VIDEOS_CATEGORIAS[key] && VIDEOS_CATEGORIAS[key].videoUrl) {
          tip.textContent = '▶ Clic para ver video de categoría';
          tip.style.display = 'block';
        }
      }
    });
    canvas.addEventListener('mousemove', e => {
      if (tip.style.display !== 'none') {
        tip.style.left = (e.clientX + 14) + 'px';
        tip.style.top  = (e.clientY - 10) + 'px';
      }
    });
    canvas.addEventListener('mouseout', () => tip.style.display = 'none');
  }

  /* ── Popup info ── */
  function _bindPopupClose() {
    document.getElementById('cx').onclick = () => PopupController.close();
    document.getElementById('ov').addEventListener('click', e => {
      if (e.target.id === 'ov') PopupController.close();
    });
  }

  /* ── Video modal ── */
  function _bindVideoClose() {
    // El modal es dinámico; usamos delegación en el overlay
    document.getElementById('vid-ov').addEventListener('click', e => {
      if (e.target.id === 'vid-ov') VideoController.close();
    });
  }

  /* ── Teclado ── */
  function _bindKeyboard() {
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        PopupController.close();
        VideoController.close();
        InteractivoController.close();
      }
      // Flechas para navegar videos cuando el modal está abierto
      const vidOv = document.getElementById('vid-ov');
      if (vidOv && vidOv.classList.contains('on')) {
        if (e.key === 'ArrowRight') VideoController.next();
        if (e.key === 'ArrowLeft')  VideoController.prev();
      }
    });
  }

  /* ── Toolbar ── */
  function _bindToolbar() {
    /* Resaltar solo hitos con info */
    document.getElementById('bHD').addEventListener('click', function () {
      const on = this.classList.toggle('act');
      document.querySelectorAll('.hito-node:not(.hd)').forEach(n => {
        n.style.opacity = on ? '0.1' : '1';
      });
    });

    /* Línea de tiempo lateral */
    document.getElementById('bTL').addEventListener('click', _toggleTimeline);

    /* Mostrar todos */
    document.getElementById('bAL').addEventListener('click', () => {
      document.querySelectorAll('.hito-node').forEach(n => n.style.opacity = '1');
      document.querySelectorAll('.leg-item').forEach(li => li.style.opacity = '1');
      document.getElementById('bHD').classList.remove('act');
    });
  }

  /* ── Leyenda ── */
  function _bindLegend() {
    document.querySelectorAll('.leg-item').forEach(li => {
      li.addEventListener('click', () => {
        const cid = parseInt(li.getAttribute('data-c'));
        document.querySelectorAll('.hito-node').forEach(n => {
          const h = HITOS.find(x => x.id === n.getAttribute('data-id'));
          n.style.opacity = (!cid || (h && h.cat === cid)) ? '1' : '0.1';
        });
        document.querySelectorAll('.leg-item').forEach(l => {
          const c = parseInt(l.getAttribute('data-c'));
          l.style.opacity = (!cid || c === cid || c === 0) ? '1' : '0.38';
        });
      });
    });
  }

  /* ── Panel de línea de tiempo ── */
  function _toggleTimeline() {
    const ex = document.getElementById('tl');
    if (ex) { ex.remove(); return; }

    const panel = document.createElement('div');
    panel.id = 'tl';

    const sorted = [...HITOS].sort((a, b) => {
      const ya = typeof a.y === 'number' ? a.y : 9999;
      const yb = typeof b.y === 'number' ? b.y : 9999;
      return ya - yb;
    });

    panel.innerHTML = `
      <div class="tl-hdr">
        <span style="font-family:'Cinzel',serif;font-size:.74rem;letter-spacing:.1em;color:#00d4ff;text-transform:uppercase;">Línea de Tiempo</span>
        <button class="tl-cls" onclick="document.getElementById('tl').remove()">×</button>
      </div>
      <ul style="list-style:none">
        ${sorted.map(h => {
          const cat = CATS.find(c => c.id === h.cat);
          const col = cat ? cat.c : '#00d4ff';
          const yr  = typeof h.y === 'number'
            ? (h.y < 0 ? `${Math.abs(h.y)} A.C.` : h.y)
            : h.y;
          return `<li class="tl-item"
            ${h.d ? `onclick="PopupController.open(HITOS.find(x=>x.id==='${h.id}'))"` : ''}
            title="${h.d ? 'Clic para ver detalle' : ''}">
            <span class="tl-dot" style="background:${col}"></span>
            <span class="tl-yr"  style="color:${col}">${yr}</span>
            <span class="tl-tx">${h.t}${h.d ? ' ●' : ''}</span>
          </li>`;
        }).join('')}
      </ul>`;

    document.body.appendChild(panel);
  }

  return { init };

})();
