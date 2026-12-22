// =====================================================================
// DÉCLIC — accès aux données
// Une seule interface pour toute l'application :
//   - mode réel : Supabase (authentification + base Postgres protégée par RLS)
//   - mode démo : navigateur uniquement, quand config.js est vide
// =====================================================================
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

export const RUBRIQUES = ['cours', 'fiche', 'carte', 'schema', 'quiz', 'bac', 'methode'];

// Messages d'erreur Supabase traduits pour les élèves
const ERR = [
  [/database error saving new user/i, 'Code de classe invalide ou désactivé. Demande le bon code à ton professeur ou à la vie scolaire.'],
  [/invalid login credentials/i, 'E-mail ou mot de passe incorrect.'],
  [/email not confirmed/i, 'Ton adresse n\'est pas encore confirmée : clique sur le lien reçu par e-mail.'],
  [/already registered|already been registered|user already exists/i, 'Un compte existe déjà avec cette adresse. Connecte-toi ou réinitialise ton mot de passe.'],
  [/password should be at least|weak password/i, 'Mot de passe trop court ou trop simple.'],
  [/rate limit|too many requests|security purposes/i, 'Trop de tentatives. Patiente une minute puis réessaie.'],
  [/invalid email|unable to validate email/i, 'Adresse e-mail invalide.'],
  [/failed to fetch|network|load failed/i, 'Connexion impossible au serveur. Vérifie ta connexion internet.'],
  [/jwt|session|refresh token/i, 'Ta session a expiré. Reconnecte-toi.'],
];
export function frError(e) {
  const m = (e && (e.message || e.error_description || String(e))) || '';
  for (const [re, fr] of ERR) if (re.test(m)) return fr;
  return 'Une erreur est survenue. Réessaie dans un instant.';
}

// Les comptes créés par la direction utilisent un identifiant (prenom.nom) sans adresse e-mail.
const DOMAINE_COMPTES = 'declic.invalid';
const versEmail = (x) => (x.includes('@') ? x : x.trim().toLowerCase() + '@' + DOMAINE_COMPTES);

class StoreError extends Error {}
const fail = (msg) => { throw new StoreError(msg); };

// ---------------------------------------------------------------------
// Mode réel : Supabase
// ---------------------------------------------------------------------
async function supabaseStore() {
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
  const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
  let user = null;
  const { data } = await sb.auth.getSession();
  user = data.session ? data.session.user : null;
  const listeners = new Set(), recovery = new Set();
  sb.auth.onAuthStateChange((ev, session) => {
    user = session ? session.user : null;
    if (ev === 'PASSWORD_RECOVERY') recovery.forEach((f) => f());
    listeners.forEach((f) => f(user));
  });
  const need = () => { if (!user) fail('Connecte-toi pour enregistrer ta progression.'); return user.id; };
  const tout = async (table, cols, ordre) => { let out = [], i = 0; for (;;) { const d = await q(sb.from(table).select(cols).order(ordre, { ascending: false }).range(i, i + 999)); out = out.concat(d); if (d.length < 1000) return out; i += 1000; } };
  const PROFIL = 'pseudo,filiere,couleur,mode,created_at,role,nom,classe,classes_suivies';
  const q = async (p) => { const { data, error } = await p; if (error) fail(frError(error)); return data; };

  return {
    mode: 'supabase',
    onAuth: (f) => listeners.add(f),
    onRecovery: (f) => recovery.add(f),
    user: () => user,
    async signUp({ email, password, pseudo, filiere, code }) {
      const { data, error } = await sb.auth.signUp({
        email, password,
        options: { data: { pseudo, filiere, code }, emailRedirectTo: location.origin + location.pathname },
      });
      if (error) fail(frError(error));
      // Supabase renvoie un utilisateur sans identités si l'adresse existe déjà
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) fail(frError({ message: 'already registered' }));
      return { needsConfirmation: !data.session };
    },
    async signIn({ email, password }) {
      const { error } = await sb.auth.signInWithPassword({ email: versEmail(email), password });
      if (error) fail(frError(error));
    },
    async signInEnt(provider) {
      const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo: location.origin + location.pathname } });
      if (error) fail(frError(error));
    },
    async signOut() { await sb.auth.signOut(); },
    async resetPassword(email) {
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
      if (error) fail(frError(error));
    },
    async updatePassword(password) {
      const { error } = await sb.auth.updateUser({ password });
      if (error) fail(frError(error));
    },
    async getProfile() {
      if (!user) return null;
      return q(sb.from('profiles').select(PROFIL).eq('id', user.id).single());
    },
    async updateProfile(patch) {
      const id = need();
      return q(sb.from('profiles').update(patch).eq('id', id).select(PROFIL).single());
    },
    async getProgress() {
      if (!user) return [];
      return q(sb.from('progress').select('chapter_id,rubrique,done_at').eq('user_id', user.id));
    },
    async markDone(chapter_id, rubrique) {
      const id = need();
      await q(sb.from('progress').upsert({ user_id: id, chapter_id, rubrique }, { onConflict: 'user_id,chapter_id,rubrique', ignoreDuplicates: true }));
    },
    async saveQuiz(chapter_id, score, total, wrong_notions, created_at = new Date().toISOString()) {
      const id = need();
      await q(sb.from('quiz_results').insert({ user_id: id, chapter_id, score, total, wrong_notions, created_at }));
    },
    async saveActivite(a) { const id = need(); await q(sb.from('activites').upsert({ ...a, user_id: id })); },
    async getActivites() {
      if (!user) return [];
      return q(sb.from('activites').select('id,chapter_id,type,exo,score,total,fini,updated_at').eq('user_id', user.id).order('updated_at', { ascending: false }).limit(500));
    },
    // Espace professeur : les règles de la base ne renvoient que les élèves autorisés.
    async suivi() {
      const [profils, progress, quiz, activites] = await Promise.all([
        tout('profiles', 'id,pseudo,nom,classe,filiere,role,classes_suivies,created_at', 'created_at'), tout('progress', 'user_id,chapter_id,rubrique,done_at', 'done_at'),
        tout('quiz_results', 'user_id,chapter_id,score,total,wrong_notions,created_at', 'created_at'), tout('activites', 'user_id,chapter_id,type,exo,score,total,fini,duree,detail,updated_at', 'updated_at')]);
      return { profils, progress, quiz, activites };
    },
    async comptes(body) {
      const { data, error } = await sb.functions.invoke('comptes', { body });
      if (error) { let m = ''; try { m = (await error.context.json()).erreur; } catch (e) { /* rien */ } fail(m || frError(error)); }
      if (data.erreur) fail(data.erreur);
      return data;
    },
    async getQuizResults() {
      if (!user) return [];
      return q(sb.from('quiz_results').select('chapter_id,score,total,wrong_notions,created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(200));
    },
    async getFavorites() {
      if (!user) return [];
      return (await q(sb.from('favorites').select('chapter_id').eq('user_id', user.id))).map((r) => r.chapter_id);
    },
    async toggleFavorite(chapter_id, on) {
      const id = need();
      if (on) await q(sb.from('favorites').upsert({ user_id: id, chapter_id }, { onConflict: 'user_id,chapter_id', ignoreDuplicates: true }));
      else await q(sb.from('favorites').delete().eq('user_id', id).eq('chapter_id', chapter_id));
    },
    async listFiches() {
      if (!user) return [];
      return q(sb.from('fiches').select('id,titre,matiere,contenu,updated_at').eq('user_id', user.id).order('updated_at', { ascending: false }));
    },
    async saveFiche(f) {
      const id = need();
      const row = { user_id: id, titre: f.titre, matiere: f.matiere || '', contenu: f.contenu };
      if (f.id) return q(sb.from('fiches').update(row).eq('id', f.id).eq('user_id', id).select('id').single());
      return q(sb.from('fiches').insert(row).select('id').single());
    },
    async deleteFiche(fid) {
      const id = need();
      await q(sb.from('fiches').delete().eq('id', fid).eq('user_id', id));
    },
    async resetResults() { fail('Demande à la direction pour effacer tes résultats.'); },
    async report({ chapter_id, rubrique, message }) {
      const id = need();
      await q(sb.from('signalements').insert({ user_id: id, chapter_id, rubrique, message }));
    },
  };
}

// ---------------------------------------------------------------------
// Mode démo : tout reste dans ce navigateur (pour tester sans serveur)
// ---------------------------------------------------------------------
function demoStore() {
  const KEY = 'declic:demo';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  let db = load();
  db.accounts ||= {}; db.data ||= {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* stockage indisponible : la démo continue en mémoire */ } };
  let user = db.current && db.accounts[db.current] ? { id: db.current, email: db.accounts[db.current].email } : null;
  const listeners = new Set();
  const emit = () => listeners.forEach((f) => f(user));
  const D = () => { if (!user) fail('Connecte-toi pour enregistrer ta progression.'); return (db.data[user.id] ||= { profile: {}, progress: [], quiz: [], fav: [], fiches: [] }); };
  const norm = (e) => String(e || '').trim().toLowerCase();

  return {
    mode: 'demo',
    onAuth: (f) => listeners.add(f),
    onRecovery: () => {},
    user: () => user,
    async signUp({ email, pseudo, filiere }) {
      const id = norm(email);
      if (db.accounts[id]) fail('Un compte de démonstration existe déjà avec cette adresse.');
      db.accounts[id] = { email: id };
      db.data[id] = { profile: { pseudo, filiere, couleur: 'lavande', mode: 'colore', created_at: new Date().toISOString() }, progress: [], quiz: [], fav: [], fiches: [] };
      db.current = id; user = { id, email: id }; save(); emit();
      return { needsConfirmation: false };
    },
    async signIn({ email }) {
      const id = norm(email);
      if (!db.accounts[id]) fail('Aucun compte de démonstration avec cette adresse : crée-le d\'abord.');
      db.current = id; user = { id, email: id }; save(); emit();
    },
    async signOut() { db.current = null; user = null; save(); emit(); },
    async signInEnt() { fail('En mode démo, la connexion par l\'ENT n\'est pas disponible.'); },
    async resetPassword() { fail('En mode démo, il n\'y a pas de mot de passe à réinitialiser.'); },
    async updatePassword() { fail('En mode démo, les mots de passe ne sont pas enregistrés.'); },
    async getProfile() { return user ? { ...D().profile } : null; },
    async updateProfile(p) { Object.assign(D().profile, p); save(); return { ...D().profile }; },
    async getProgress() { return user ? D().progress.slice() : []; },
    async markDone(chapter_id, rubrique) {
      const d = D();
      if (!d.progress.some((r) => r.chapter_id === chapter_id && r.rubrique === rubrique)) { d.progress.push({ chapter_id, rubrique, done_at: new Date().toISOString() }); save(); }
    },
    async saveQuiz(chapter_id, score, total, wrong_notions, created_at = new Date().toISOString()) { D().quiz.unshift({ chapter_id, score, total, wrong_notions, created_at }); save(); },
    async saveActivite(a) { const d = D(); d.act = (d.act || []).filter((x) => x.id !== a.id); d.act.unshift(a); d.act = d.act.slice(0, 200); save(); },
    async getActivites() { return user ? (D().act || []).slice() : []; },
    async suivi() { return (await import('./demo-suivi.js')).donneesFictives(); },
    async comptes(b) { if (b.action === 'supprimer') return { ok: true }; return { comptes: (b.noms || ['Élève fictif']).map((nom) => ({ nom, identifiant: nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '.'), mdp: 'exemple-1234-demo' })) }; },
    async getQuizResults() { return user ? D().quiz.slice() : []; },
    async getFavorites() { return user ? D().fav.slice() : []; },
    async toggleFavorite(id, on) { const d = D(); d.fav = d.fav.filter((x) => x !== id); if (on) d.fav.push(id); save(); },
    async listFiches() { return user ? D().fiches.slice() : []; },
    async saveFiche(f) {
      const d = D(), now = new Date().toISOString();
      if (f.id) { const x = d.fiches.find((y) => y.id === f.id); if (x) Object.assign(x, { titre: f.titre, matiere: f.matiere, contenu: f.contenu, updated_at: now }); }
      else { f = { ...f, id: 'f' + Date.now().toString(36), updated_at: now }; d.fiches.unshift(f); }
      save(); return { id: f.id };
    },
    async deleteFiche(id) { const d = D(); d.fiches = d.fiches.filter((x) => x.id !== id); save(); },
    async resetResults() { const d = D(); d.progress = []; d.quiz = []; d.act = []; save(); },
    async report(r) { (db.reports ||= []).unshift({ ...r, user: user?.id || null, created_at: new Date().toISOString() }); save(); },
  };
}

export async function createStore() {
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try { return await supabaseStore(); }
    catch (e) { console.error(e); const s = demoStore(); s.mode = 'demo-fallback'; return s; }
  }
  return demoStore();
}
