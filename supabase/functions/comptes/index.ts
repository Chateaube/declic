// DÉCLIC — création et gestion des comptes élèves et professeurs.
// Réservé au rôle « direction ». La clé de service reste ici, côté serveur, jamais dans le site.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const rep = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const DOMAINE = 'declic.invalid';
const MOTS = ['vanille', 'baobab', 'lagon', 'girofle', 'corail', 'zebu', 'palmier', 'riziere', 'tortue', 'pirogue', 'letchi', 'orchidee', 'mangue', 'baleine', 'ravinala', 'soleil', 'cannelle', 'papaye', 'nuage', 'riviere', 'dauphin', 'savane', 'volcan', 'etoile', 'jasmin', 'cacao', 'bambou', 'plume', 'galet', 'phare', 'marin', 'colibri'];
const rnd = (n: number) => { const lim = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= lim); return a[0] % n; };
const motDePasse = () => `${MOTS[rnd(MOTS.length)]}-${1000 + rnd(9000)}-${MOTS[rnd(MOTS.length)]}`;
const identifiant = (nom: string) => nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$/g, '').slice(0, 40);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const jeton = (req.headers.get('Authorization') || '').replace('Bearer ', '');
  const { data: { user } } = await sb.auth.getUser(jeton);
  if (!user) return rep({ erreur: 'Reconnecte-toi.' }, 401);
  const { data: moi } = await sb.from('profiles').select('role').eq('id', user.id).single();
  if (moi?.role !== 'direction') return rep({ erreur: 'Réservé à la direction.' }, 403);

  const b = await req.json().catch(() => ({}));
  if (b.action === 'creer') {
    const noms = (Array.isArray(b.noms) ? b.noms : []).map((n: unknown) => String(n).trim().slice(0, 80)).filter(Boolean).slice(0, 60);
    const role = b.role === 'prof' ? 'prof' : 'eleve';
    const comptes = [];
    for (const nom of noms) {
      const base = identifiant(nom);
      if (!base) { comptes.push({ nom, erreur: 'Nom illisible' }); continue; }
      let fait = false, derniere = '';
      for (let i = 1; i <= 9 && !fait; i++) {
        const id = i === 1 ? base : base + i, email = `${id}@${DOMAINE}`, mdp = motDePasse();
        const inv = { email, nom, role, classe: String(b.classe || '').slice(0, 40), filiere: b.filiere, classes_suivies: Array.isArray(b.classes_suivies) ? b.classes_suivies : [] };
        const { error: e1 } = await sb.from('invitations').upsert(inv);
        if (e1) { derniere = e1.message; break; }
        const { error } = await sb.auth.admin.createUser({ email, password: mdp, email_confirm: true, user_metadata: { pseudo: nom.slice(0, 40) } });
        if (!error) { comptes.push({ nom, identifiant: id, mdp }); fait = true; }
        else { await sb.from('invitations').delete().eq('email', email); derniere = error.message; if (!/already/i.test(error.message)) break; }
      }
      if (!fait) comptes.push({ nom, erreur: derniere || 'Échec' });
    }
    return rep({ comptes });
  }
  if (b.action === 'mdp' || b.action === 'supprimer') {
    const { data: cible } = await sb.from('profiles').select('role,nom').eq('id', b.id).single();
    if (!cible || cible.role === 'direction') return rep({ erreur: 'Compte introuvable ou protégé.' }, 400);
    if (b.action === 'supprimer') {
      const { error } = await sb.auth.admin.deleteUser(b.id);
      return error ? rep({ erreur: error.message }, 400) : rep({ ok: true });
    }
    const mdp = motDePasse();
    const { data, error } = await sb.auth.admin.updateUserById(b.id, { password: mdp });
    return error ? rep({ erreur: error.message }, 400) : rep({ comptes: [{ nom: cible.nom, identifiant: (data.user.email || '').replace('@' + DOMAINE, ''), mdp }] });
  }
  return rep({ erreur: 'Action inconnue.' }, 400);
});
