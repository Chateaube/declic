-- =============================================================================
--  DÉCLIC : avis des élèves en un clic — à lancer une fois dans Supabase › SQL Editor (projet de l'ENT),
--  après ent-declic.sql. N'ajoute qu'une table « declic_avis » : ne modifie et n'efface rien d'autre.
--
--  Un élève : un seul avis par page, qu'il peut changer.
--  La Direction : le nombre d'avis par page, sans les noms. Les autres comptes : rien.
--  La table est fermée à tous : on n'y accède que par les trois fonctions ci-dessous.
--  Peut être relancé sans danger.
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.declic_avis (
  user_id    uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  page       text NOT NULL CHECK (char_length(page) <= 120),
  avis       text NOT NULL CHECK (avis IN ('utile', 'long', 'difficile', 'ennuyeux')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, page)
);
ALTER TABLE public.declic_avis ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.declic_avis FROM PUBLIC, anon, authenticated;

-- L'élève donne ou change son avis (rien n'est enregistré pour la Direction)
CREATE OR REPLACE FUNCTION declic_avis_donner(p_page text, p_avis text) RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT declic_acces() OR declic_direction() THEN RETURN false; END IF;
  IF coalesce(p_page, '') !~ '^(chapitre|jeux):[a-z0-9:_-]{1,110}$' OR coalesce(p_avis, '') NOT IN ('utile', 'long', 'difficile', 'ennuyeux') THEN
    RAISE EXCEPTION 'FORMAT';
  END IF;
  INSERT INTO declic_avis AS a (user_id, page, avis) VALUES (auth.uid(), p_page, p_avis)
  ON CONFLICT (user_id, page) DO UPDATE SET avis = EXCLUDED.avis, updated_at = now();
  RETURN true;
END $$;

-- L'élève retrouve ses propres avis : {"page": "avis", …}
CREATE OR REPLACE FUNCTION declic_avis_moi() RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT coalesce(jsonb_object_agg(page, avis), '{}'::jsonb) FROM declic_avis WHERE user_id = auth.uid() AND declic_acces()
$$;

-- La Direction : combien d'avis de chaque sorte par page (sans les noms)
CREATE OR REPLACE FUNCTION declic_avis_resume()
RETURNS TABLE (page text, utile int, long int, difficile int, ennuyeux int)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT declic_direction() THEN RAISE EXCEPTION 'REFUSE'; END IF;
  RETURN QUERY
    SELECT a.page, count(*) FILTER (WHERE a.avis = 'utile')::int, count(*) FILTER (WHERE a.avis = 'long')::int,
           count(*) FILTER (WHERE a.avis = 'difficile')::int, count(*) FILTER (WHERE a.avis = 'ennuyeux')::int
      FROM declic_avis a GROUP BY a.page;
END $$;

REVOKE ALL ON FUNCTION declic_avis_donner(text, text), declic_avis_moi(), declic_avis_resume() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION declic_avis_donner(text, text), declic_avis_moi(), declic_avis_resume() TO authenticated;

-- Vérification : doit afficher « avis installés »
SELECT CASE WHEN to_regclass('public.declic_avis') IS NOT NULL THEN 'avis installés' END AS resultat;
