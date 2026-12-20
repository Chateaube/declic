-- =====================================================================
-- DÉCLIC — base de données Supabase
-- À coller UNE FOIS dans Supabase : SQL Editor > New query > Run.
-- Crée les tables, la sécurité par ligne (RLS) et le profil automatique.
-- Chaque élève ne peut lire et modifier QUE ses propres données.
-- =====================================================================

-- 1. Profils (un par compte, créé automatiquement à l'inscription)
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  pseudo      text not null default 'Élève' check (char_length(pseudo) between 1 and 40),
  filiere     text not null default 'stmg' check (filiere in ('stmg1','stmg','generale')),
  couleur     text not null default 'lavande' check (couleur in ('lavande','corail','menthe','bleu','peche')),
  mode        text not null default 'colore' check (mode in ('colore','sobre')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- 2. Progression : une ligne par rubrique terminée d'un chapitre
create table if not exists public.progress (
  user_id     uuid not null references auth.users(id) on delete cascade,
  chapter_id  text not null check (char_length(chapter_id) <= 60),
  rubrique    text not null check (rubrique in ('cours','fiche','carte','schema','quiz','jeu','bac','methode')),
  done_at     timestamptz not null default now(),
  primary key (user_id, chapter_id, rubrique)
);

-- 3. Résultats des quiz (historique complet)
create table if not exists public.quiz_results (
  id            bigint generated always as identity primary key,
  user_id       uuid not null references auth.users(id) on delete cascade,
  chapter_id    text not null check (char_length(chapter_id) <= 60),
  score         int  not null check (score >= 0),
  total         int  not null check (total > 0 and score <= total),
  wrong_notions text[] not null default '{}',
  created_at    timestamptz not null default now()
);
create index if not exists quiz_results_user_idx on public.quiz_results(user_id, created_at desc);

-- 4. Favoris
create table if not exists public.favorites (
  user_id     uuid not null references auth.users(id) on delete cascade,
  chapter_id  text not null check (char_length(chapter_id) <= 60),
  created_at  timestamptz not null default now(),
  primary key (user_id, chapter_id)
);

-- 5. Fiches créées avec le générateur
create table if not exists public.fiches (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  titre       text not null check (char_length(titre) between 1 and 150),
  matiere     text not null default '' check (char_length(matiere) <= 60),
  contenu     jsonb not null default '{}'::jsonb check (pg_column_size(contenu) < 200000),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists fiches_user_idx on public.fiches(user_id, updated_at desc);

-- ---------------------------------------------------------------------
-- Sécurité par ligne (Row Level Security)
-- ---------------------------------------------------------------------
alter table public.profiles     enable row level security;
alter table public.progress     enable row level security;
alter table public.quiz_results enable row level security;
alter table public.favorites    enable row level security;
alter table public.fiches       enable row level security;

drop policy if exists "profil: lire le sien"     on public.profiles;
drop policy if exists "profil: modifier le sien" on public.profiles;
create policy "profil: lire le sien"     on public.profiles for select using (auth.uid() = id);
create policy "profil: modifier le sien" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "progress: tout sur les siennes" on public.progress;
create policy "progress: tout sur les siennes" on public.progress for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "quiz: lire les siens"    on public.quiz_results;
drop policy if exists "quiz: ajouter les siens" on public.quiz_results;
drop policy if exists "quiz: effacer les siens" on public.quiz_results;
create policy "quiz: lire les siens"    on public.quiz_results for select using (auth.uid() = user_id);
create policy "quiz: ajouter les siens" on public.quiz_results for insert with check (auth.uid() = user_id);
create policy "quiz: effacer les siens" on public.quiz_results for delete using (auth.uid() = user_id);

drop policy if exists "favoris: tout sur les siens" on public.favorites;
create policy "favoris: tout sur les siens" on public.favorites for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "fiches: tout sur les siennes" on public.fiches;
create policy "fiches: tout sur les siennes" on public.fiches for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------
-- Création automatique du profil à l'inscription
-- (pseudo et filière viennent du formulaire d'inscription)
-- ---------------------------------------------------------------------
-- ---------------------------------------------------------------------
-- Accès réservé aux élèves de l'établissement
-- codes_classe : un code par classe, donné aux élèves en classe.
-- domaines_autorises : domaines des adresses ENT de l'école (connexion ENT).
-- RLS activée SANS aucune règle : personne ne peut lire ces tables depuis le site.
-- On les remplit dans Supabase > Table Editor.
-- ---------------------------------------------------------------------
create table if not exists public.codes_classe (
  code     text primary key check (code = upper(code) and char_length(code) between 4 and 30),
  filiere  text not null check (filiere in ('stmg1','stmg','generale')),
  classe   text not null default '',
  actif    boolean not null default true
);
alter table public.codes_classe enable row level security;

create table if not exists public.domaines_autorises (
  domaine  text primary key check (domaine = lower(domaine))
);
alter table public.domaines_autorises enable row level security;

-- Exemples à remplacer (choisir des codes difficiles à deviner) :
-- insert into public.codes_classe (code, filiere, classe) values ('1STMG-XXXX-2026', 'stmg1', '1re STMG'), ('TSTMG-XXXX-2026', 'stmg', 'Terminale STMG');
-- insert into public.domaines_autorises (domaine) values ('ecole-exemple.mg');

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  v_code     text := upper(trim(coalesce(new.raw_user_meta_data->>'code', '')));
  v_filiere  text;
  v_domaine  text := lower(split_part(coalesce(new.email, ''), '@', 2));
  v_provider text := coalesce(new.raw_app_meta_data->>'provider', 'email');
begin
  -- Accès réservé : inscription par code de classe valide,
  -- ou connexion par l'ENT avec une adresse d'un domaine autorisé.
  select c.filiere into v_filiere from public.codes_classe c where c.code = v_code and c.actif;
  if v_filiere is null then
    if v_provider = 'email' or not exists (select 1 from public.domaines_autorises d where d.domaine = v_domaine) then
      raise exception 'inscription_refusee';
    end if;
  end if;
  insert into public.profiles (id, pseudo, filiere)
  values (
    new.id,
    coalesce(nullif(left(new.raw_user_meta_data->>'pseudo', 40), ''), nullif(left(new.raw_user_meta_data->>'full_name', 40), ''), 'Élève'),
    coalesce(v_filiere,
      case when new.raw_user_meta_data->>'filiere' in ('stmg1','stmg','generale') then new.raw_user_meta_data->>'filiere' else 'stmg' end)
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Mise à jour automatique de updated_at
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
drop trigger if exists fiches_touch on public.fiches;
create trigger fiches_touch before update on public.fiches for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------
-- Base déjà créée avec une version précédente : ajouter la 1re STMG
-- (sans effet sur une base neuve)
-- ---------------------------------------------------------------------
alter table public.profiles drop constraint if exists profiles_filiere_check;
alter table public.profiles add constraint profiles_filiere_check check (filiere in ('stmg1','stmg','generale'));


-- ---------------------------------------------------------------------
-- Signalements d'erreurs dans les contenus (bouton « Signaler une erreur »)
-- Les élèves peuvent écrire, pas lire ; l'équipe les consulte dans le tableau Supabase.
-- ---------------------------------------------------------------------
create table if not exists public.signalements (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  chapter_id  text not null check (char_length(chapter_id) <= 80),
  rubrique    text not null default '' check (char_length(rubrique) <= 30),
  message     text not null check (char_length(message) between 5 and 2000),
  statut      text not null default 'nouveau' check (statut in ('nouveau', 'corrige', 'rejete')),
  created_at  timestamptz not null default now()
);
alter table public.signalements enable row level security;
drop policy if exists "signalement_insert" on public.signalements;
create policy "signalement_insert" on public.signalements for insert to authenticated with check (auth.uid() = user_id);
