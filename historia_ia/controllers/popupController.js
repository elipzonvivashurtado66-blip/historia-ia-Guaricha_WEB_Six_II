/**
 * controllers/popupController.js
 * Popup de información de cada hito.
 * Si el hito tiene un interactivo asociado:
 *   • La imagen muestra un overlay "▶ CLIC PARA INTERACTIVO"
 *   • Hay un botón explícito debajo de la imagen
 *   • Al hacer clic en la imagen se abre el interactivo
 */

const PopupController = (() => {

  let _currentHitoId = null;

  function open(h) {
    _currentHitoId = h.id;
    const cat     = CATS.find(c => c.id === h.cat);
    const col     = cat ? cat.c : '#00d4ff';
    const catName = cat ? cat.n.replace('\n', ' ') : 'General';

    /* Badge de categoría */
    const badge = document.getElementById('badge');
    badge.textContent       = catName;
    badge.style.color       = col;
    badge.style.borderColor = col;

    /* Año y título */
    const yr = typeof h.y === 'number'
      ? (h.y < 0 ? `${Math.abs(h.y)} A.C.` : String(h.y))
      : String(h.y);
    document.getElementById('py').textContent     = yr;
    document.getElementById('ptitle').textContent = h.t;
    document.getElementById('pbody').textContent  = h.d || 'Sin descripción disponible.';

    /* Imagen + interactivo */
    const wrap     = document.getElementById('pimg-wrap');
    wrap.innerHTML = '';

    const hasInt = InteractivoController.hasInteractivo(h.id);
    const intData = getInteractivo(h.id);

    if (h.img) {
      /* Contenedor relativo para overlay de "clic para interactivo" */
      const imgContainer = document.createElement('div');
      imgContainer.style.cssText = `position:relative;margin-bottom:${hasInt?'.4rem':'1rem'};`;

      const img = document.createElement('img');
      img.src = h.img;
      img.alt = h.t;
      img.style.cssText = `width:100%;max-height:265px;object-fit:cover;border-radius:8px;border:1px solid rgba(0,212,255,.18);display:block;
        ${hasInt ? 'cursor:pointer;transition:filter .2s;' : ''}`;
      img.onerror = () => {
        imgContainer.innerHTML = `<div style="color:#6ea8bb;font-style:italic;font-size:.78rem;padding:.4rem 0;opacity:.55;">📷 ${h.img}</div>`;
      };
      imgContainer.appendChild(img);

      /* Overlay de interactivo sobre la imagen */
      if (hasInt) {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
          position:absolute;inset:0;border-radius:8px;
          display:flex;align-items:center;justify-content:center;
          background:rgba(0,0,0,0);
          transition:background .22s;
          cursor:pointer;`;

        const hint = document.createElement('div');
        hint.style.cssText = `
          background:rgba(0,0,0,.72);color:${col};
          font-family:'Cinzel',serif;font-size:.72rem;letter-spacing:.15em;
          padding:.45rem 1.1rem;border-radius:20px;border:1px solid ${col};
          text-transform:uppercase;opacity:0;transition:opacity .22s;
          pointer-events:none;white-space:nowrap;
          box-shadow:0 0 14px ${col}55;`;
        hint.textContent = intData.label || '▶ INTERACTIVO';
        overlay.appendChild(hint);

        overlay.onmouseenter = () => {
          overlay.style.background = 'rgba(0,0,0,.28)';
          hint.style.opacity = '1';
          img.style.filter = 'brightness(.75)';
        };
        overlay.onmouseleave = () => {
          overlay.style.background = 'rgba(0,0,0,0)';
          hint.style.opacity = '0';
          img.style.filter = '';
        };
        overlay.onclick = () => {
          close();
          InteractivoController.open(h.id);
        };
        imgContainer.appendChild(overlay);
      }
      wrap.appendChild(imgContainer);
    }

    /* Botón explícito de interactivo debajo de la imagen */
    if (hasInt) {
      const intBtn = document.createElement('button');
      intBtn.style.cssText = `
        display:flex;align-items:center;gap:.45rem;
        background:rgba(${_hexToRgb(col)},.1);
        border:1px solid ${col}88;color:${col};
        font-family:'Cinzel',serif;font-size:.62rem;letter-spacing:.14em;
        padding:.45rem 1.1rem;border-radius:4px;cursor:pointer;
        text-transform:uppercase;transition:all .2s;margin-bottom:1rem;width:100%;
        justify-content:center;`;
      intBtn.innerHTML = `<span style="font-size:.9rem">▶</span> ${intData.label || 'ABRIR INTERACTIVO'}`;
      intBtn.onmouseenter = () => {
        intBtn.style.background = `rgba(${_hexToRgb(col)},.22)`;
        intBtn.style.boxShadow = `0 0 12px ${col}44`;
      };
      intBtn.onmouseleave = () => {
        intBtn.style.background = `rgba(${_hexToRgb(col)},.1)`;
        intBtn.style.boxShadow = 'none';
      };
      intBtn.onclick = () => {
        close();
        InteractivoController.open(h.id);
      };
      wrap.appendChild(intBtn);
    }

    document.getElementById('ov').classList.add('on');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    document.getElementById('ov').classList.remove('on');
    document.body.style.overflow = '';
    _currentHitoId = null;
  }

  /* Helper: convierte #rrggbb a "r,g,b" para rgba() */
  function _hexToRgb(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? `${parseInt(r[1],16)},${parseInt(r[2],16)},${parseInt(r[3],16)}` : '0,212,255';
  }

  return { open, close };

})();
