// « Voir comme un élève » : la Direction voit le site d'une classe sans compte élève.
// Le vrai compte est mis de côté ; à la place, un élève inventé et un stockage qui n'envoie JAMAIS rien
// (ni temps passé, ni quiz, ni avis, ni profil). Aucun élève n'est créé dans l'ENT, le suivi n'est pas touché.
import { icon } from './icons.js';
import { esc } from './util.js';
export const CLASSES = [['Tle STMG', 'stmg'], ['1re STMG', 'stmg1'], ['Tle générale', 'generale'], ['1re générale', 'generale1'], ['3e'], ['2de']];
const CLE = 'declic:vue', ID = 'apercu';
const garder = (v) => { try { if (v) sessionStorage.setItem(CLE, v); else sessionStorage.removeItem(CLE); } catch (e) { /* rien */ } };
export const memoire = () => { try { return sessionStorage.getItem(CLE); } catch (e) { return null; } };
let vrai = null;
export const enVue = () => Boolean(vrai);
export const vraiUser = (S) => (vrai ? vrai.user : S.user);
const oublier = () => { try { Object.keys(localStorage).filter((k) => /(^|[-:])apercu(-|$)/.test(k)).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* rien */ } };

function fauxStore(profil, sortir) {
  let favoris = [], fiches = [], avis = {};
  return {
    mode: 'supabase', user: () => ({ id: ID }), onAuth() {}, async getProfile() { return { ...profil }; },
    async updateProfile(p) { Object.assign(profil, p); return { ...profil }; },
    async getProgress() { return []; }, async getQuizResults() { return []; }, async getActivites() { return []; },
    async getFavorites() { return favoris; }, async toggleFavorite(id, on) { favoris = favoris.filter((x) => x !== id); if (on) favoris.push(id); },
    async listFiches() { return fiches; }, async saveFiche(f) { const x = { ...f, id: f.id || crypto.randomUUID(), updated_at: new Date().toISOString() }; fiches = [x, ...fiches.filter((y) => y.id !== x.id)]; return x; }, async deleteFiche(id) { fiches = fiches.filter((x) => x.id !== id); },
    async mesAvis() { return avis; }, async donnerAvis(p, a) { avis = { ...avis, [p]: a }; },
    async markDone() {}, async saveQuiz() {}, async saveActivite() {}, async report() {}, async resetResults() {}, async updatePassword() {},
    async signOut() { sortir(); },
  };
}
export function entrer(S, classe, sortir) {
  if (!CLASSES.some(([c]) => c === classe)) classe = CLASSES[0][0];
  if (!vrai) vrai = { store: S.store, user: S.user, filiere: S.filiere };
  oublier();
  S.store = fauxStore({ pseudo: 'Élève', nom: 'Élève', classe, role: 'eleve', specialites: [], filiere: CLASSES.find(([c]) => c === classe)[1] || S.filiere, mode: S.profile?.mode, couleur: S.profile?.couleur, created_at: new Date().toISOString() }, sortir);
  garder(classe);
}
export function quitter(S) {
  if (!vrai) return; S.store = vrai.store; S.filiere = vrai.filiere; vrai = null; garder(null); oublier(); barre();
}
export function barre(classe, changer, sortir) {
  document.querySelector('#vue')?.remove(); document.documentElement.toggleAttribute('data-vue', Boolean(classe)); if (!classe) return;
  const d = document.createElement('div'); d.id = 'vue'; d.className = 'vue noprint'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Vue élève');
  d.innerHTML = `${icon('eye')}<label for="vueC"><span>Tu vois le site comme un élève de</span> <select id="vueC" aria-label="Classe">${CLASSES.map(([c]) => `<option ${c === classe ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label><small>Rien n'est enregistré.</small><button type="button" id="vueX">Quitter</button>`;
  document.body.prepend(d); d.querySelector('#vueC').onchange = (e) => changer(e.target.value); d.querySelector('#vueX').onclick = sortir;
}
