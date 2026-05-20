/**
 * controllers/diagramController.js
 * Construye el SVG del diagrama de pescado (Ishikawa).
 * Dibuja espina, cabeza clickable, categorías y hitos.
 */

const DiagramController = (() => {

  const W = 1480, H = 570, MY = 282;
  const SX1 = 55, SX2 = 1278;

  /* Helper: crea elemento SVG con atributos */
  function _ns(tag, attrs) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  /* Construye el SVG completo y lo retorna */
  function build() {
    const svg = _ns('svg', {
      viewBox: `0 0 ${W} ${H}`,
      xmlns: 'http://www.w3.org/2000/svg',
      style: 'display:block;width:100%;min-width:1300px;'
    });

    /* ── Filtros glow ── */
    const defs = _ns('defs');
    const _gf = (id, col) => {
      const f  = _ns('filter', { id, x:'-60%', y:'-60%', width:'220%', height:'220%' });
      const fe = _ns('feDropShadow', { dx:0, dy:0, stdDeviation:5, 'flood-color':col, 'flood-opacity':0.7 });
      f.appendChild(fe);
      return f;
    };
    defs.appendChild(_gf('gB', '#00d4ff'));
    defs.appendChild(_gf('gG', '#00ff9f'));
    svg.appendChild(defs);

    /* ── Título ── */
    const ti = _ns('text', {
      x: W / 2, y: 22, 'text-anchor':'middle', fill:'#e8f4f8',
      'font-family':"'Cinzel',serif", 'font-size':12.5, 'font-weight':900,
      'letter-spacing':'0.11em', opacity:0.82
    });
    ti.textContent = 'DIAGRAMA DE PESCADO: RECORRIDO HISTÓRICO DE LA IA EN LA HUMANIDAD';
    svg.appendChild(ti);

    /* ── Espina central ── */
    svg.appendChild(_ns('line', {
      x1:SX1, y1:MY, x2:SX2, y2:MY,
      stroke:'#00d4ff', 'stroke-width':3, filter:'url(#gB)'
    }));
    svg.appendChild(_ns('polygon', {
      points:`${SX2},${MY-9} ${SX2+16},${MY} ${SX2},${MY+9}`,
      fill:'#00d4ff', filter:'url(#gB)'
    }));

    /* ── Cabeza clickable (abre video principal) ── */
    const HX = SX2 + 20, HY = MY - 58, HW = 170, HH = 115;
    const headG = _ns('g', { class:'head-clickable', 'data-head':'1', cursor:'pointer' });
    headG.appendChild(_ns('rect', {
      x:HX, y:HY, width:HW, height:HH, rx:10,
      fill:'rgba(0,255,159,0.07)', stroke:'#00ff9f', 'stroke-width':2, filter:'url(#gG)'
    }));
    ['ESTADO ACTUAL', 'DE LA IA', '(2026)'].forEach((ln, i) => {
      const tx = _ns('text', {
        x: HX + HW / 2, y: HY + 28 + i * 24,
        'text-anchor':'middle', fill:'#00ff9f',
        'font-family':"'Cinzel',serif", 'font-size':11.5, 'font-weight':600, 'letter-spacing':'0.05em'
      });
      tx.textContent = ln;
      headG.appendChild(tx);
    });
    const playHint = _ns('text', {
      x: HX + HW / 2, y: HY + HH - 8,
      'text-anchor':'middle', fill:'#00ff9f',
      'font-family':"'Cinzel',serif", 'font-size':9, 'letter-spacing':'0.06em',
      class:'head-play-hint', opacity:0.65
    });
    playHint.textContent = '▶ VER VIDEO';
    headG.appendChild(playHint);
    svg.appendChild(headG);

    /* ── Categorías y hitos ── */
    const nC = CATS.length;
    const span = SX2 - SX1 - 90;

    CATS.forEach((cat, ci) => {
      const col   = cat.c;
      const baseX = SX1 + 60 + ci * span / (nC - 1);
      const cx    = cat.offX_cat ? baseX + cat.offX_cat : baseX;
      const up    = ci % 2 === 0;
      const baseY = up ? MY - 152 : MY + 152;
      const bY    = baseY + (cat.offY_cat || 0) + (cat.offY_box || 0);

      /* Rama diagonal */
      svg.appendChild(_ns('line', {
        x1:cx, y1:MY, x2:cx, y2:bY,
        stroke:col, 'stroke-width':2.5, 'stroke-dasharray':'7 3', opacity:0.75
      }));

      /* Caja de categoría */
      const BW = 120, BH = 42;
      const by2 = up ? bY - BH : bY;
      const catVidKey  = CAT_VIDEO_KEY[cat.id];
      const catVidData = VIDEOS_CATEGORIAS[catVidKey];
      const hasCatVid  = catVidData && catVidData.videoUrl;

      const catG = _ns('g', {
        class: 'cat-box-group',
        'data-cat-vid': cat.id,
        cursor: hasCatVid ? 'pointer' : 'default'
      });
      catG.appendChild(_ns('rect', {
        x: cx - BW / 2, y: by2, width:BW, height:BH, rx:7,
        fill: col + (hasCatVid ? '28' : '18'),
        stroke: col, 'stroke-width': hasCatVid ? 2 : 1.5
      }));
      cat.n.split('\n').forEach((ln, li) => {
        const tx = _ns('text', {
          x:cx, y: by2 + 16 + li * 15,
          'text-anchor':'middle', fill:col,
          'font-family':"'Cinzel',serif", 'font-size':8.5,
          'font-weight':600, 'letter-spacing':'0.04em'
        });
        tx.textContent = ln;
        catG.appendChild(tx);
      });
      if (hasCatVid) {
        const vt = _ns('text', {
          x:cx, y: by2 + BH - 3,
          'text-anchor':'middle', fill:col,
          'font-family':"'Cinzel',serif", 'font-size':6.5,
          'letter-spacing':'0.07em', opacity:0.7
        });
        vt.textContent = '▶ VIDEO';
        catG.appendChild(vt);
      }
      svg.appendChild(catG);

      cat._x  = cx;
      cat._up = up;

      /* Hitos de la categoría */
      const ch = HITOS.filter(h => h.cat === cat.id);
      const NW = 118, NH = 21;
      ch.forEach((h, hi) => {
        const off = (hi - (ch.length - 1) / 2) * (NW + 7);
        const nx  = cx + off;
        const baseNy = MY + (up ? -(38 + hi * 32) : (38 + hi * 32));
        const ny     = baseNy + (cat.offY_cat || 0);

        /* Línea al hito */
        svg.appendChild(_ns('line', {
          x1:cx, y1: MY + (up ? -18 : 18), x2:nx, y2:ny,
          stroke:col, 'stroke-width':0.9, 'stroke-dasharray':'3 3', opacity:0.45
        }));

        /* Nodo del hito */
        const g = _ns('g', {
          class: `hito-node${h.d ? ' hd' : ''}`,
          'data-id': h.id,
          cursor: h.d ? 'pointer' : 'default'
        });
        g.appendChild(_ns('rect', {
          x: nx - NW / 2, y: ny - NH / 2, width:NW, height:NH, rx:6,
          fill: col + 'd2',
          stroke: h.d ? 'rgba(255,255,255,0.55)' : 'none',
          'stroke-width': h.d ? 1.2 : 0
        }));
        const full = `${typeof h.y === 'number' && h.y < 0 ? Math.abs(h.y) + ' A.C.' : h.y}: ${h.t}`;
        const lbl  = full.length > 22 ? full.slice(0, 21) + '…' : full;
        const tx   = _ns('text', {
          x:nx, y:ny, 'text-anchor':'middle', 'dominant-baseline':'middle',
          fill:'#0d1b2a', 'font-family':"'Crimson Pro',serif",
          'font-size':7.8, 'font-weight': h.d ? 600 : 400, 'pointer-events':'none'
        });
        tx.textContent = lbl;
        g.appendChild(tx);

        if (h.d) {
          g.appendChild(_ns('circle', {
            class:'dot-ind',
            cx: nx + NW / 2 - 5, cy: ny - NH / 2 + 4,
            r:2.8, fill:'white', opacity:0.9
          }));
        }
        svg.appendChild(g);
      });
    });

    return svg;
  }

  return { build };

})();
