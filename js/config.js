// =====================================================================
// DÉCLIC — configuration
// DÉCLIC utilise la base Supabase de l'ENT de l'école : les élèves se
// connectent avec leur identifiant et leur code de l'ENT.
// Les tables propres à DÉCLIC (declic_*) et leurs règles d'accès sont dans
// supabase/ent-declic.sql, à lancer une fois dans Supabase > SQL Editor.
// La clé ci-dessous est la clé publique (« publishable ») : elle est faite
// pour être visible ; la sécurité vient des règles de la base.
// Ne mettez JAMAIS ici la clé « service_role » ni une clé « secret ».
// =====================================================================
export const SUPABASE_URL = 'https://kznhazemmybzjlwbqfrc.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_5-4bj2AoymeGyxNJLSaY0Q_5N1RN2dJ';

// true : sans connexion, on ne voit que l'accueil et les pages de connexion.
export const RESERVE_ELEVES = true;
// Nom de l'établissement affiché sur l'accueil (laisser vide pour ne pas l'afficher).
export const ETABLISSEMENT = '';
// Signature du site.
export const AUTEUR = 'Sheena LO THION KAO';
// Page « Le jour J » (et « Les consignes ») : false = masquée pour les élèves, visible par la Direction.
export const JOUR_J_ELEVES = false;
