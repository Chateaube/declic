// =====================================================================
// Avis en un clic, en bas des rubriques de chapitre et des jeux.
// Un élève = un avis par page, modifiable. La Direction voit des totaux, sans les noms.
// Rien ne s'affiche pour la Direction, sans connexion, ou si declic-avis.sql n'est pas installé.
// =====================================================================
import { icon } from './icons.js';
import { clePage, propre } from './temps.js';

export const AVIS = [['utile', 'pouce', 'Utile'], ['long', 'sablier', 'Trop long'], ['difficile', 'sommet', 'Trop difficile'], ['ennuyeux', 'dodo', 'Ennuyeux']];
let miens = null, qui = null, indispo = false;

// Page notée : la rubrique vraiment affichée (sans rubrique dans l'adresse, le chapitre choisit la sienne)
function pageNotee() {
  const actif = document.querySelector('#main .tabs a[aria-current=page]')?.getAttribute('href');
  const k = propre(clePage(location.hash.startsWith('#chapitre-') && actif ? actif : location.hash).replace(/~.*/, ''));
  return /^(chapitre|jeux):/.test(k) ? k : null;
}

export async function poserAvis(S, toast) {
  const el = document.getElementById('avis'); if (!el) return;
  el.hidden = true;
  if (indispo || !S.user || !S.profile || S.profile.role === 'direction' || !S.store.mesAvis) return;
  if (!/^#(chapitre-|jeux--)/.test(location.hash)) return;
  const at = location.hash;
  if (qui !== S.user.id) { qui = S.user.id; miens = null; }
  if (!miens) { try { miens = (await S.store.mesAvis()) || {}; } catch (e) { indispo = true; return; } }
  const page = pageNotee(); if (location.hash !== at || !page) return;
  const dessin = () => {
    el.innerHTML = `<p><b>Comment as-tu trouvé cette page ?</b></p><div class="avis-b">${AVIS.map(([k, i, l]) => `<button type="button" class="btn ghost sm" data-a="${k}" aria-pressed="${miens[page] === k}">${icon(i)} ${l}</button>`).join('')}</div><p class="small muted">${miens[page] ? 'Merci ! Tu peux changer d\'avis. ' : ''}La Direction voit les totaux, pas ton nom.</p>`;
    el.querySelectorAll('[data-a]').forEach((b) => b.onclick = async () => {
      const a = b.dataset.a; if (miens[page] === a) return;
      el.querySelectorAll('button').forEach((x) => { x.disabled = true; });
      try { await S.store.donnerAvis(page, a); miens[page] = a; } catch (e) { toast(e.message, 'error'); }
      if (location.hash === at) dessin();
    });
  };
  dessin(); el.hidden = false;
}
