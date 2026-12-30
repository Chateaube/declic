-- =============================================================================
--  DÉCLIC dans l'ENT Chateaubriand — à lancer une fois dans Supabase › SQL Editor (projet de l'ENT)
--  Les élèves se connectent à DÉCLIC avec leur identifiant et leur code de l'ENT : aucun nouveau compte.
--  ⚠️ Après ce fichier, lancer aussi declic-acces.sql (classes autorisées) : sans lui, tous les élèves entrent.
--  Ce fichier n'ajoute que des tables « declic_… » : il ne modifie rien de l'ENT.
--
--  Qui voit quoi :
--   - un élève (rôle ELEVE) : seulement ses propres révisions ;
--   - la Direction : les révisions et le temps passé de tous les élèves ;
--   - les autres comptes de l'ENT (professeurs, parents, bureau…) : rien.
--  Le temps passé n'est compté que lorsque la page est ouverte à l'écran et que l'élève s'en sert
--  (pas d'écran en veille, pas d'onglet caché). Aucune autre donnée de l'ENT n'est lue, sauf le nom
--  et la classe de l'élève.
--  Peut être relancé sans danger.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. Qui a le droit d'utiliser DÉCLIC
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION declic_acces() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT ent_has_role('ELEVE', 'DIRECTION')
$$;
CREATE OR REPLACE FUNCTION declic_direction() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT ent_has_role('DIRECTION')
$$;
REVOKE ALL ON FUNCTION declic_acces(), declic_direction() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION declic_acces(), declic_direction() TO authenticated;

-- ---------------------------------------------------------------------------
-- 2. Tables (une ligne = un compte Supabase de l'ENT, auth.users.id)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS declic_profil (
  user_id    uuid PRIMARY KEY DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  filiere    text CHECK (filiere IN ('stmg1', 'generale1', 'stmg', 'generale')),
  couleur    text NOT NULL DEFAULT 'lavande' CHECK (couleur IN ('lavande', 'corail', 'menthe', 'bleu', 'peche')),
  mode       text NOT NULL DEFAULT 'colore' CHECK (mode IN ('colore', 'sobre')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS declic_progres (
  user_id    uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  chapter_id text NOT NULL CHECK (char_length(chapter_id) <= 80),
  rubrique   text NOT NULL CHECK (char_length(rubrique) <= 30),
  done_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, chapter_id, rubrique)
);
CREATE TABLE IF NOT EXISTS declic_quiz (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id       uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  chapter_id    text NOT NULL CHECK (char_length(chapter_id) <= 80),
  score         int  NOT NULL CHECK (score >= 0),
  total         int  NOT NULL CHECK (total > 0 AND score <= total),
  wrong_notions text[] NOT NULL DEFAULT '{}',
  created_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS declic_quiz_user ON declic_quiz (user_id, created_at DESC);
CREATE TABLE IF NOT EXISTS declic_favoris (
  user_id    uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  chapter_id text NOT NULL CHECK (char_length(chapter_id) <= 80),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, chapter_id)
);
CREATE TABLE IF NOT EXISTS declic_fiches (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  titre      text NOT NULL CHECK (char_length(titre) BETWEEN 1 AND 150),
  matiere    text NOT NULL DEFAULT '' CHECK (char_length(matiere) <= 60),
  contenu    jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (pg_column_size(contenu) < 200000),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS declic_fiches_user ON declic_fiches (user_id, updated_at DESC);
CREATE TABLE IF NOT EXISTS declic_activites (
  id         uuid PRIMARY KEY,
  user_id    uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  chapter_id text NOT NULL CHECK (char_length(chapter_id) <= 80),
  type       text NOT NULL CHECK (char_length(type) <= 20),
  exo        int  NOT NULL DEFAULT 0,
  score      numeric NOT NULL DEFAULT 0 CHECK (score >= 0),
  total      numeric NOT NULL DEFAULT 0 CHECK (total >= 0),
  fini       boolean NOT NULL DEFAULT false,
  duree      int NOT NULL DEFAULT 0 CHECK (duree >= 0),
  detail     jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (pg_column_size(detail) < 30000),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS declic_activites_user ON declic_activites (user_id, updated_at DESC);
CREATE TABLE IF NOT EXISTS declic_signalements (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  chapter_id text NOT NULL CHECK (char_length(chapter_id) <= 80),
  rubrique   text NOT NULL DEFAULT '' CHECK (char_length(rubrique) <= 30),
  message    text NOT NULL CHECK (char_length(message) BETWEEN 5 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
-- Temps passé : une ligne par élève, par jour et par page (« chapitre:<id>:<rubrique> », « jeux », « jour-j »…)
CREATE TABLE IF NOT EXISTS declic_temps (
  user_id  uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  jour     date NOT NULL,
  page     text NOT NULL CHECK (char_length(page) <= 120),
  secondes int  NOT NULL DEFAULT 0 CHECK (secondes BETWEEN 0 AND 86400),
  PRIMARY KEY (user_id, jour, page)
);
CREATE INDEX IF NOT EXISTS declic_temps_jour ON declic_temps (jour);

-- ---------------------------------------------------------------------------
-- 3. Droits : chacun ses lignes ; la Direction lit tout
-- ---------------------------------------------------------------------------
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['declic_profil', 'declic_progres', 'declic_quiz', 'declic_favoris', 'declic_fiches',
                           'declic_activites', 'declic_signalements', 'declic_temps'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON %I FROM anon, authenticated', t);
    EXECUTE format('DROP POLICY IF EXISTS declic_lire ON %I', t);
    EXECUTE format('CREATE POLICY declic_lire ON %I FOR SELECT TO authenticated USING ((user_id = auth.uid() AND declic_acces()) OR declic_direction())', t);
    EXECUTE format('GRANT SELECT ON %I TO authenticated', t);
  END LOOP;
  -- écriture : seulement ses propres lignes (le temps passe par la fonction declic_temps_ajouter)
  FOREACH t IN ARRAY ARRAY['declic_profil', 'declic_progres', 'declic_quiz', 'declic_favoris', 'declic_fiches',
                           'declic_activites', 'declic_signalements'] LOOP
    EXECUTE format('DROP POLICY IF EXISTS declic_ajouter ON %I', t);
    EXECUTE format('CREATE POLICY declic_ajouter ON %I FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid() AND declic_acces())', t);
    EXECUTE format('GRANT INSERT ON %I TO authenticated', t);
  END LOOP;
  FOREACH t IN ARRAY ARRAY['declic_profil', 'declic_fiches', 'declic_activites'] LOOP
    EXECUTE format('DROP POLICY IF EXISTS declic_modifier ON %I', t);
    EXECUTE format('CREATE POLICY declic_modifier ON %I FOR UPDATE TO authenticated USING (user_id = auth.uid() AND declic_acces()) WITH CHECK (user_id = auth.uid())', t);
    EXECUTE format('GRANT UPDATE ON %I TO authenticated', t);
  END LOOP;
  FOREACH t IN ARRAY ARRAY['declic_favoris', 'declic_fiches'] LOOP
    EXECUTE format('DROP POLICY IF EXISTS declic_effacer ON %I', t);
    EXECUTE format('CREATE POLICY declic_effacer ON %I FOR DELETE TO authenticated USING (user_id = auth.uid() AND declic_acces())', t);
    EXECUTE format('GRANT DELETE ON %I TO authenticated', t);
  END LOOP;
END $$;
-- Le profil : l'élève ne change que sa filière, sa couleur et son style
REVOKE UPDATE ON declic_profil FROM authenticated;
GRANT UPDATE (filiere, couleur, mode, updated_at) ON declic_profil TO authenticated;
-- Les résultats d'exercices : on complète une ligne, on ne la réattribue pas
REVOKE UPDATE ON declic_activites FROM authenticated;
GRANT UPDATE (score, total, fini, duree, detail, updated_at) ON declic_activites TO authenticated;

-- ---------------------------------------------------------------------------
-- 4. Qui suis-je ? (nom et classe lus dans l'ENT, jamais modifiables depuis DÉCLIC)
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION declic_moi() RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE u app_user; fiche jsonb; p declic_profil;
BEGIN
  SELECT * INTO u FROM app_user WHERE id = ent_me();
  IF u.id IS NULL OR NOT declic_acces() THEN RETURN NULL; END IF;
  SELECT value INTO fiche FROM ent_doc WHERE key = 'eleve:' || u.id::text;
  SELECT * INTO p FROM declic_profil WHERE user_id = auth.uid();
  RETURN jsonb_build_object(
    'prenom', coalesce(nullif(fiche->>'usualName', ''), fiche->>'firstName', u.first_name),
    'nom', coalesce(fiche->>'lastName', u.last_name),
    'classe', coalesce(fiche->>'cls', ''),
    'specialites', coalesce(fiche->'specialties', '[]'::jsonb),
    'role', CASE WHEN declic_direction() THEN 'direction' ELSE 'eleve' END,
    'filiere', p.filiere, 'couleur', coalesce(p.couleur, 'lavande'), 'mode', coalesce(p.mode, 'colore'),
    'created_at', coalesce(p.created_at, now()));
END $$;
REVOKE ALL ON FUNCTION declic_moi() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION declic_moi() TO authenticated;

-- Liste des élèves (Direction seulement) : nom, classe, dernière connexion à l'ENT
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
     WHERE u.is_active AND u.auth_uid IS NOT NULL;
END $$;
REVOKE ALL ON FUNCTION declic_eleves() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION declic_eleves() TO authenticated;

-- ---------------------------------------------------------------------------
-- 5. Ajouter du temps passé (envoyé par paquets par le site, toutes les 30 secondes environ)
--    p : [{"jour": "2026-12-28", "page": "chapitre:es1-cristaux:cours", "s": 42}, …]
--    Garde-fous : aujourd'hui ou hier seulement (heure de Madagascar), 15 minutes au plus par envoi et par page.
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION declic_temps_ajouter(p jsonb) RETURNS integer
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = public AS $$
DECLARE x jsonb; j date; s int; n int := 0; today date := (now() AT TIME ZONE 'Indian/Antananarivo')::date;
BEGIN
  IF auth.uid() IS NULL OR NOT declic_acces() OR declic_direction() THEN RETURN 0; END IF;
  IF jsonb_typeof(p) <> 'array' OR jsonb_array_length(p) > 60 THEN RAISE EXCEPTION 'FORMAT'; END IF;
  FOR x IN SELECT * FROM jsonb_array_elements(p) LOOP
    BEGIN j := (x->>'jour')::date; EXCEPTION WHEN others THEN CONTINUE; END;
    s := least(greatest(coalesce((x->>'s')::numeric, 0)::int, 0), 900);
    IF s = 0 OR j NOT BETWEEN today - 1 AND today OR coalesce(x->>'page', '') !~ '^[a-z0-9:_-]{1,120}$' THEN CONTINUE; END IF;
    INSERT INTO declic_temps (user_id, jour, page, secondes) VALUES (auth.uid(), j, x->>'page', s)
    ON CONFLICT (user_id, jour, page) DO UPDATE SET secondes = least(declic_temps.secondes + EXCLUDED.secondes, 86400);
    n := n + 1;
  END LOOP;
  RETURN n;
END $$;
REVOKE ALL ON FUNCTION declic_temps_ajouter(jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION declic_temps_ajouter(jsonb) TO authenticated;

-- Pour vérifier depuis le site que l'installation est faite (ne révèle rien)
CREATE OR REPLACE FUNCTION declic_version() RETURNS integer LANGUAGE sql IMMUTABLE AS $$ SELECT 1 $$;
GRANT EXECUTE ON FUNCTION declic_version() TO anon, authenticated;

-- Vérification : doit afficher 8 tables et 20 règles
SELECT (SELECT count(*) FROM pg_tables WHERE tablename LIKE 'declic\_%') AS tables,
       (SELECT count(*) FROM pg_policies WHERE tablename LIKE 'declic\_%') AS regles;
