// =====================================================================
// DÉCLIC — configuration
// Collez ici les deux valeurs de votre projet Supabase
// (Supabase > Project Settings > API) :
//   - Project URL        -> SUPABASE_URL
//   - anon public key    -> SUPABASE_ANON_KEY
// La clé « anon » est faite pour être publique : la sécurité vient des
// règles RLS du fichier supabase/schema.sql. Ne mettez JAMAIS ici la clé
// « service_role ».
// Tant que ces valeurs sont vides, DÉCLIC tourne en MODE DÉMO :
// les données restent dans le navigateur et aucun compte réel n'existe.
// =====================================================================
export const SUPABASE_URL = '';
export const SUPABASE_ANON_KEY = '';

// ---------------------------------------------------------------------
// Accès réservé aux élèves inscrits
// ---------------------------------------------------------------------
// true : sans connexion, on ne voit que l'accueil et les pages de connexion.
export const RESERVE_ELEVES = true;
// false : la direction crée les comptes (page « Comptes ») ; pas de bouton « Créer mon compte ».
export const INSCRIPTION_LIBRE = false;
// Nom de l'établissement affiché sur l'accueil (laisser vide pour ne pas l'afficher).
export const ETABLISSEMENT = '';
// Signature du site.
export const AUTEUR = 'Sheena LO THION KAO';
// Connexion avec l'ENT (bouton « Me connecter avec l'ENT »).
// Laisser vide tant que l'ENT n'est pas relié. Valeurs possibles, selon l'ENT :
//   'google'  si les comptes élèves sont des comptes Google Workspace de l'école
//   'azure'   si ce sont des comptes Microsoft 365 de l'école
//   'keycloak' ou un autre fournisseur OpenID Connect pris en charge par Supabase
// Le fournisseur se règle aussi dans Supabase > Authentication > Sign In / Providers.
export const ENT_PROVIDER = '';
export const ENT_NOM = 'ENT';
