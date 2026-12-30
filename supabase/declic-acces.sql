-- =============================================================================
--  DÉCLIC : qui peut entrer — à lancer dans Supabase › SQL Editor (projet de l'ENT), après ent-declic.sql.
--
--   - 3e, 1re et Terminale : accès d'office (classe de la fiche publiée dans l'ENT) ;
--   - 2de : seulement les élèves cochés par la Direction (ceux qui passent ou repassent le brevet),
--     dans DÉCLIC › Suivi › Accès ;
--   - 6e, 5e, 4e : pas d'accès ;
--   - classe pas encore publiée dans l'ENT : pas d'accès, sauf si la Direction coche l'élève.
--  N'efface aucune donnée : les révisions déjà enregistrées restent dans la base.
--  Peut être relancé sans danger. Si ent-declic.sql est relancé un jour, relancer aussi ce fichier après.
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.declic_autorises (
  user_id    uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.declic_autorises ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.declic_autorises FROM PUBLIC, anon, authenticated;

-- Classe avec accès d'office : « 3e », « 1re STMG », « Terminale Générale », « Tle »…
CREATE OR REPLACE FUNCTION declic_classe_ouverte(p_cls text) RETURNS boolean
LANGUAGE sql IMMUTABLE SET search_path = public AS $$
  SELECT coalesce(p_cls, '') ~* '^\s*(3 ?e|1 ?[rè]|premi|t(le|erm))'
$$;

CREATE OR REPLACE FUNCTION declic_acces() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT ent_has_role('DIRECTION') OR (ent_has_role('ELEVE') AND (
    EXISTS (SELECT 1 FROM declic_autorises WHERE user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM ent_doc WHERE key = 'eleve:' || ent_me()::text AND declic_classe_ouverte(value->>'cls'))))
$$;

-- Élèves suivis dans DÉCLIC : seulement ceux qui ont l'accès
CREATE OR REPLACE FUNCTION declic_eleves()
RETURNS TABLE (id uuid, prenom text, nom text, classe text, specialites jsonb, derniere_connexion timestamptz)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT declic_direction() THEN RAISE EXCEPTION 'REFUSE'; END IF;
  RETURN QUERY
    SELECT u.auth_uid, coalesce(nullif(d.value->>'usualName', ''), d.value->>'firstName', u.first_name)::text,
           coalesce(d.value->>'lastName', u.last_name)::text, coalesce(d.value->>'cls', '')::text,
           coalesce(d.value->'specialties', '[]'::jsonb), u.last_login_at
      FROM app_user u
      JOIN user_role r ON r.user_id = u.id AND r.role = 'ELEVE'
      LEFT JOIN ent_doc d ON d.key = 'eleve:' || u.id::text
     WHERE u.is_active AND u.auth_uid IS NOT NULL
       AND (declic_classe_ouverte(d.value->>'cls') OR EXISTS (SELECT 1 FROM declic_autorises a WHERE a.user_id = u.auth_uid));
END $$;

-- Direction : les élèves à cocher (2de, et classe pas encore publiée)
CREATE OR REPLACE FUNCTION declic_acces_liste()
RETURNS TABLE (id uuid, prenom text, nom text, classe text, autorise boolean)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT declic_direction() THEN RAISE EXCEPTION 'REFUSE'; END IF;
  RETURN QUERY
    SELECT u.auth_uid, coalesce(nullif(d.value->>'usualName', ''), d.value->>'firstName', u.first_name)::text,
           coalesce(d.value->>'lastName', u.last_name)::text, coalesce(d.value->>'cls', '')::text, (a.user_id IS NOT NULL)
      FROM app_user u
      JOIN user_role r ON r.user_id = u.id AND r.role = 'ELEVE'
      LEFT JOIN ent_doc d ON d.key = 'eleve:' || u.id::text
      LEFT JOIN declic_autorises a ON a.user_id = u.auth_uid
     WHERE u.is_active AND u.auth_uid IS NOT NULL AND NOT declic_classe_ouverte(d.value->>'cls')
       AND (a.user_id IS NOT NULL OR coalesce(d.value->>'cls', '') ~* '^\s*(2|sec|$)');
END $$;

-- Direction : ouvrir ou fermer l'accès d'un élève
CREATE OR REPLACE FUNCTION declic_acces_donner(p_eleve uuid, p_ok boolean) RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT declic_direction() THEN RAISE EXCEPTION 'REFUSE'; END IF;
  IF p_ok THEN
    IF NOT EXISTS (SELECT 1 FROM app_user u JOIN user_role r ON r.user_id = u.id AND r.role = 'ELEVE' WHERE u.auth_uid = p_eleve) THEN RAISE EXCEPTION 'FORMAT'; END IF;
    INSERT INTO declic_autorises (user_id) VALUES (p_eleve) ON CONFLICT DO NOTHING;
  ELSE
    DELETE FROM declic_autorises WHERE user_id = p_eleve;
  END IF;
  RETURN coalesce(p_ok, false);
END $$;

REVOKE ALL ON FUNCTION declic_acces(), declic_eleves(), declic_acces_liste(), declic_acces_donner(uuid, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION declic_acces(), declic_eleves(), declic_acces_liste(), declic_acces_donner(uuid, boolean) TO authenticated;

-- Vérification : doit afficher « accès réglés »
SELECT CASE WHEN to_regclass('public.declic_autorises') IS NOT NULL THEN 'accès réglés' END AS resultat;
