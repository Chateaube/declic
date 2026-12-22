// Envoi des résultats avec file d'attente : si la connexion coupe, rien n'est perdu.
import { lsGet, lsSet } from './util.js';
const cle = (uid) => 'attente-' + uid;
const poster = (store, k, d) => (k === 'act' ? store.saveActivite(d) : store.saveQuiz(...d));
export async function envoyer(store, uid, k, d) {
  try { await poster(store, k, d); }
  catch (e) {
    const f = (lsGet(cle(uid), []) || []).filter((x) => !(k === 'act' && x.k === 'act' && x.d.id === d.id));
    f.push({ k, d, t: Date.now() }); lsSet(cle(uid), f.slice(-60));
  }
}
let actif = null;
export async function vider(store, uid) {
  actif = [store, uid];
  const f = lsGet(cle(uid), []) || []; if (!f.length) return;
  lsSet(cle(uid), []);
  for (const x of f) if (Date.now() - x.t < 21 * 864e5) await envoyer(store, uid, x.k, x.d);
}
if (typeof window !== 'undefined') window.addEventListener('online', () => { if (actif && actif[0].user()?.id === actif[1]) vider(...actif); });
