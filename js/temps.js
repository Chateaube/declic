// =====================================================================
// Temps passé : on compte seulement le temps où l'élève est vraiment là
// (onglet visible, et une action dans la dernière minute ou une lecture à voix haute).
// Le temps est groupé par page et par jour (heure de Madagascar), gardé sur l'appareil,
// puis envoyé toutes les 30 secondes et quand l'élève quitte la page.
// Rien n'est compté pour la Direction ni sans connexion.
// =====================================================================
const TICK = 5, INACTIF = 60, ENVOI = 30;

// Clé de page lisible par la page « Temps passé » de la Direction
export function clePage(hash) {
  let h = decodeURIComponent(String(hash || '').replace(/^#/, '')) || 'accueil';
  if (h.startsWith('chapitre-')) { const [id, tab] = h.slice(9).split('--'); return `chapitre:${id}:${tab || 'cours'}`; }
  const m = /^(matiere|examen|epreuve|programme|carte)-(.+)$/.exec(h);
  if (m) return `${m[1]}:${m[2]}`;
  const p = /^([a-z0-9-]+?)(?:--(.+))?$/.exec(h);
  if (!p) return 'autre';
  return p[2] ? `${p[1]}:${p[2]}` : p[1];
}
export const propre = (k) => k.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9:_-]/g, '-').slice(0, 120);
const jourMada = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);

export function suivreTemps(S) {
  let derniere = Date.now(), envoiEnCours = false;
  const cle = () => 'temps-' + (S.user?.id || 'x');
  const lire = () => { try { return JSON.parse(localStorage.getItem(cle()) || '{}'); } catch (e) { return {}; } };
  const ecrire = (o) => { try { localStorage.setItem(cle(), JSON.stringify(o)); } catch (e) { /* stockage plein */ } };
  const actif = () => document.visibilityState === 'visible' && (Date.now() - derniere < INACTIF * 1000 || (window.speechSynthesis && speechSynthesis.speaking));
  const eleve = () => S.user && S.profile && S.profile.role !== 'direction' && S.store.ajouterTemps;
  ['pointerdown', 'keydown', 'scroll', 'touchstart', 'wheel', 'input'].forEach((e) => addEventListener(e, () => { derniere = Date.now(); }, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') derniere = Date.now(); else envoyer(); });
  addEventListener('pagehide', () => envoyer());

  setInterval(() => {
    if (!eleve() || !actif()) return;
    const o = lire(), k = jourMada() + '|' + propre(clePage(location.hash));
    o[k] = (o[k] || 0) + TICK; ecrire(o);
  }, TICK * 1000);
  setInterval(() => envoyer(), ENVOI * 1000);

  async function envoyer() {
    if (!eleve() || envoiEnCours || !navigator.onLine) return;
    const o = lire(), cles = Object.keys(o).filter((k) => o[k] > 0).slice(0, 60);
    if (!cles.length) return;
    const items = cles.map((k) => { const [jour, page] = k.split('|'); return { jour, page, s: o[k] }; });
    envoiEnCours = true;
    try {
      await S.store.ajouterTemps(items);
      const n = lire(); cles.forEach((k) => { n[k] = Math.max(0, (n[k] || 0) - o[k]); if (!n[k]) delete n[k]; });
      // le serveur n'accepte qu'aujourd'hui et hier : on oublie le plus ancien
      const hier = new Date(Date.now() + 3 * 3600e3 - 864e5).toISOString().slice(0, 10);
      Object.keys(n).forEach((k) => { if (k.split('|')[0] < hier) delete n[k]; });
      ecrire(n);
    } catch (e) { /* on réessaiera */ } finally { envoiEnCours = false; }
  }
}
