// Petites fonctions partagées
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const strip = (s) => String(s ?? '').replace(/<[^>]+>/g, '');
export const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const local = () => { try { return window.localStorage; } catch (e) { return null; } };
export const lsGet = (k, d) => { try { const v = local()?.getItem('declic:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
export const lsSet = (k, v) => { try { local()?.setItem('declic:' + k, JSON.stringify(v)); } catch (e) { /* indisponible */ } };
export const dateFr = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
