/**
 * db/database.js
 * Capa de persistencia ligera (localStorage).
 * Preparada para escalar a IndexedDB, SQLite o REST API.
 *
 * PARA CONECTAR A UN BACKEND:
 *   Reemplaza _load() / _save() por fetch() a tu /api/endpoint
 *   manteniendo la misma interfaz pública para no tocar los controladores.
 */

const DB = (() => {

  const STORE_KEY = 'historia_ia_data';
  const VERSION   = '1.0.0';

  /* ── Inicializar con datos por defecto ── */
  function init(defaultData) {
    const existing = _load();
    if (!existing || existing.version !== VERSION) {
      _save({ version: VERSION, ...defaultData });
    }
    return _load();
  }

  /* ── CRUD genérico ── */
  function getAll(collection) {
    return _load()?.[collection] || [];
  }

  function getById(collection, id) {
    return getAll(collection).find(item => item.id === id) || null;
  }

  function save(collection, items) {
    const data = _load() || {};
    data[collection] = items;
    _save(data);
  }

  function upsert(collection, newItem) {
    const items = getAll(collection);
    const idx   = items.findIndex(i => i.id === newItem.id);
    if (idx >= 0) items[idx] = { ...items[idx], ...newItem };
    else items.push(newItem);
    save(collection, items);
    return newItem;
  }

  function remove(collection, id) {
    save(collection, getAll(collection).filter(i => i.id !== id));
  }

  /* ── Favoritos ── */
  function getFavorites() { return getAll('favorites'); }
  function toggleFavorite(hitoId) {
    const favs = getFavorites();
    const idx  = favs.indexOf(hitoId);
    if (idx >= 0) favs.splice(idx, 1); else favs.push(hitoId);
    save('favorites', favs);
    return favs.includes(hitoId);
  }

  /* ── Notas de usuario ── */
  function getNote(hitoId) {
    return getAll('notes').find(n => n.hitoId === hitoId)?.text || '';
  }
  function saveNote(hitoId, text) {
    const notes = getAll('notes');
    const idx   = notes.findIndex(n => n.hitoId === hitoId);
    if (idx >= 0) notes[idx].text = text;
    else notes.push({ hitoId, text, updatedAt: Date.now() });
    save('notes', notes);
  }

  /* ── Historial de visitas ── */
  function recordVisit(hitoId) {
    const history = getAll('visitHistory');
    history.unshift({ hitoId, timestamp: Date.now() });
    save('visitHistory', history.slice(0, 50));
  }
  function getRecentVisits(limit = 10) {
    return getAll('visitHistory').slice(0, limit);
  }

  /* ── Configuración ── */
  function getSetting(key, defaultVal = null) {
    return _load()?.settings?.[key] ?? defaultVal;
  }
  function setSetting(key, value) {
    const data = _load() || {};
    if (!data.settings) data.settings = {};
    data.settings[key] = value;
    _save(data);
  }

  /* ── Export / Import ── */
  function exportJSON() { return JSON.stringify(_load(), null, 2); }
  function importJSON(jsonString) {
    try { _save(JSON.parse(jsonString)); return true; }
    catch (e) { console.error('[DB] Error importando JSON:', e); return false; }
  }

  /* ── Privados ── */
  function _load() {
    try { const r = localStorage.getItem(STORE_KEY); return r ? JSON.parse(r) : null; }
    catch { return null; }
  }
  function _save(data) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }
    catch (e) { console.warn('[DB] No se pudo guardar:', e); }
  }

  return {
    init, getAll, getById, save, upsert, remove,
    getFavorites, toggleFavorite,
    getNote, saveNote,
    recordVisit, getRecentVisits,
    getSetting, setSetting,
    exportJSON, importJSON
  };

})();
