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
  [/invalid login credentials/i, 'Identifiant ou code incorrect. Ce sont les mêmes que pour l\'ENT.'],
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
// Mode réel : la base Supabase de l'ENT de l'école (tables declic_*, voir supabase/ent-declic.sql).
// L'élève se connecte avec l'identifiant et le code de l'ENT : aucun compte propre à DÉCLIC.
// ---------------------------------------------------------------------
// Filière déduite de la classe de l'ENT (« 1re STMG », « Terminale Générale »…)
export function filiereDeClasse(cls) {
  const c = String(cls || '').toLowerCase();
  if (/^(1re|1ère|premi)/.test(c)) return /stmg/.test(c) ? 'stmg1' : 'generale1';
  if (/^(t|term)/.test(c)) return /stmg/.test(c) ? 'stmg' : 'generale';
  return null;
}
const nomComplet = (p, n) => [p, n].filter(Boolean).join(' ');
async function supabaseStore() {
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
  const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'declic-ent' } });
  let user = null;
  const { data } = await sb.auth.getSession();
  user = data.session ? data.session.user : null;
  const listeners = new Set();
  sb.auth.onAuthStateChange((ev, session) => { user = session ? session.user : null; listeners.forEach((f) => f(user)); });
  const need = () => { if (!user) fail('Connecte-toi pour enregistrer ta progression.'); return user.id; };
  const q = async (p) => { const { data, error } = await p; if (error) fail(frError(error)); return data; };
  const tout = async (table, cols, ordre) => { let out = [], i = 0; for (;;) { const d = await q(sb.from(table).select(cols).order(ordre, { ascending: false }).range(i, i + 999)); out = out.concat(d); if (d.length < 1000 || out.length >= 50000) return out; i += 1000; } };
  const profil = (m) => (m ? { pseudo: m.prenom || 'Élève', nom: nomComplet(m.prenom, m.nom), classe: m.classe || '', specialites: m.specialites || [], role: m.role, filiere: m.filiere || filiereDeClasse(m.classe), couleur: m.couleur, mode: m.mode, created_at: m.created_at } : null);

  return {
    mode: 'supabase',
    onAuth: (f) => listeners.add(f),
    onRecovery: () => {},
    user: () => user,
    async signIn({ email: login, password: code }) {
      const { data: mail, error } = await sb.rpc('ent_login_check', { p_login: String(login || '').trim(), p_code: code });
      if (error) fail(/TROP_ESSAIS/.test(error.message) ? 'Trop d\'essais. Attends 15 minutes avant de réessayer.' : frError(error));
      if (!mail) fail('Identifiant ou code incorrect. Ce sont les mêmes que pour l\'ENT.');
      const r = await sb.auth.signInWithPassword({ email: mail, password: code });
      if (r.error) fail(frError(r.error));
      const moi = await q(sb.rpc('declic_moi'));
      if (!moi) { await sb.auth.signOut(); fail('DÉCLIC est ouvert aux élèves de 3e, de 1re et de Terminale, et à ceux de 2de qui passent le brevet. Si c\'est ton cas, demande à la Direction.'); }
    },
    async signOut() { await sb.auth.signOut(); },
    async getProfile() { if (!user) return null; return profil(await q(sb.rpc('declic_moi'))); },
    async updateProfile(patch) {
      need();
      const row = Object.fromEntries(Object.entries(patch).filter(([k]) => ['filiere', 'couleur', 'mode'].includes(k)));
      await q(sb.from('declic_profil').upsert({ ...row, user_id: user.id, updated_at: new Date().toISOString() }, { onConflict: 'user_id' }));
      return this.getProfile();
    },
    async getProgress() { if (!user) return []; return q(sb.from('declic_progres').select('chapter_id,rubrique,done_at').eq('user_id', user.id)); },
    async markDone(chapter_id, rubrique) { const id = need(); await q(sb.from('declic_progres').upsert({ user_id: id, chapter_id, rubrique }, { onConflict: 'user_id,chapter_id,rubrique', ignoreDuplicates: true })); },
    async saveQuiz(chapter_id, score, total, wrong_notions, created_at = new Date().toISOString()) { const id = need(); await q(sb.from('declic_quiz').insert({ user_id: id, chapter_id, score, total, wrong_notions, created_at })); },
    async saveActivite(a) {
      const id = need(), row = { id: a.id, user_id: id, chapter_id: a.chapter_id, type: a.type, exo: a.exo, score: a.score, total: a.total, fini: a.fini, duree: a.duree, detail: a.detail, created_at: a.created_at, updated_at: a.updated_at || new Date().toISOString() };
      const { error } = await sb.from('declic_activites').insert(row);
      if (error) { if (!/duplicate|23505/.test(error.message + error.code)) fail(frError(error)); await q(sb.from('declic_activites').update({ score: row.score, total: row.total, fini: row.fini, duree: row.duree, detail: row.detail, updated_at: row.updated_at }).eq('id', a.id).eq('user_id', id)); }
    },
    async getActivites() { if (!user) return []; return q(sb.from('declic_activites').select('id,chapter_id,type,exo,score,total,fini,updated_at').eq('user_id', user.id).order('updated_at', { ascending: false }).limit(500)); },
    async ajouterTemps(items) { if (!user || !items.length) return 0; return q(sb.rpc('declic_temps_ajouter', { p: items })); },
    // Avis en un clic (declic-avis.sql) : l'élève voit les siens, la Direction des totaux sans les noms
    async mesAvis() { return user ? q(sb.rpc('declic_avis_moi')) : {}; },
    async donnerAvis(page, avis) { need(); return q(sb.rpc('declic_avis_donner', { p_page: page, p_avis: avis })); },
    // Accès (declic-acces.sql) : la Direction coche les élèves de 2de qui passent le brevet
    async accesListe() {
      const { data: l, error } = await sb.rpc('declic_acces_liste');
      if (error) fail(/PGRST202|could not find|42883/i.test(`${error.code} ${error.message}`) ? 'Cette page n\'est pas encore installée : lance le fichier declic-acces.sql dans Supabase.' : frError(error));
      return l;
    },
    async accesDonner(id, ok) { need(); return q(sb.rpc('declic_acces_donner', { p_eleve: id, p_ok: ok })); },
    async avisRecus() {
      const { data: avis, error } = await sb.rpc('declic_avis_resume');
      if (error) fail(/PGRST202|could not find|42883/i.test(`${error.code} ${error.message}`) ? 'Les avis ne sont pas encore installés : lance le fichier declic-avis.sql dans Supabase.' : frError(error));
      return { avis, signalements: await tout('declic_signalements', 'chapter_id,rubrique,message,created_at', 'created_at') };
    },
    // Direction : tous les élèves, leurs résultats et le temps passé (les règles de la base refusent tout autre compte)
    async suivi() {
      const [eleves, progress, quiz, activites, temps] = await Promise.all([q(sb.rpc('declic_eleves')), tout('declic_progres', 'user_id,chapter_id,rubrique,done_at', 'done_at'),
        tout('declic_quiz', 'user_id,chapter_id,score,total,wrong_notions,created_at', 'created_at'), tout('declic_activites', 'user_id,chapter_id,type,exo,score,total,fini,duree,detail,updated_at', 'updated_at'), tout('declic_temps', 'user_id,jour,page,secondes', 'jour')]);
      const profils = eleves.map((e) => ({ id: e.id, pseudo: e.prenom, nom: nomComplet(e.prenom, e.nom), classe: e.classe || 'Sans classe', filiere: filiereDeClasse(e.classe), role: 'eleve', derniere_connexion: e.derniere_connexion }));
      return { profils, progress, quiz, activites, temps };
    },
    async comptes() { fail('Les comptes se créent dans l\'ENT (Élèves › Portail des élèves).'); },
    async getQuizResults() { if (!user) return []; return q(sb.from('declic_quiz').select('chapter_id,score,total,wrong_notions,created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(200)); },
    async getFavorites() { if (!user) return []; return (await q(sb.from('declic_favoris').select('chapter_id').eq('user_id', user.id))).map((r) => r.chapter_id); },
    async toggleFavorite(chapter_id, on) {
      const id = need();
      if (on) await q(sb.from('declic_favoris').upsert({ user_id: id, chapter_id }, { onConflict: 'user_id,chapter_id', ignoreDuplicates: true }));
      else await q(sb.from('declic_favoris').delete().eq('user_id', id).eq('chapter_id', chapter_id));
    },
    async listFiches() { if (!user) return []; return q(sb.from('declic_fiches').select('id,titre,matiere,contenu,updated_at').eq('user_id', user.id).order('updated_at', { ascending: false })); },
    async saveFiche(f) {
      const id = need(), row = { user_id: id, titre: f.titre, matiere: f.matiere || '', contenu: f.contenu, updated_at: new Date().toISOString() };
      if (f.id) return q(sb.from('declic_fiches').update(row).eq('id', f.id).eq('user_id', id).select('id').single());
      return q(sb.from('declic_fiches').insert(row).select('id').single());
    },
    async deleteFiche(fid) { const id = need(); await q(sb.from('declic_fiches').delete().eq('id', fid).eq('user_id', id)); },
    async resetResults() { fail('Demande à la direction pour effacer tes résultats.'); },
    async report({ chapter_id, rubrique, message }) { const id = need(); await q(sb.from('declic_signalements').insert({ user_id: id, chapter_id, rubrique, message })); },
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
    async suivi() { fail('Suivi indisponible hors connexion.'); },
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

// Serveur injoignable : on ne peut pas se connecter (pas de faux compte local)
function horsLigne() {
  const s = demoStore(); s.mode = 'hors-ligne'; s.user = () => null;
  s.signIn = async () => fail('Connexion au serveur impossible. Vérifie ta connexion internet, puis recharge la page.');
  return s;
}
export async function createStore() {
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try { return await supabaseStore(); }
    catch (e) { console.error(e); return horsLigne(); }
  }
  return horsLigne();
}
