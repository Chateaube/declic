> **Depuis le 28/12/2026 :** DÉCLIC utilise les comptes de l'ENT (voir la fin de `CONTEXTE.md` et `supabase/ent-declic.sql`). Les étapes d'installation, le mode démo et la page Comptes décrits plus bas ne servent plus.

# DÉCLIC — Comprendre, apprendre, réussir à sa manière

Plateforme de révision pour la 1re STMG, la Terminale STMG et la Terminale générale, réservée aux élèves de l'établissement.
Version 1.1 : 16 chapitres complets (dont les 12 chapitres de management de 1re STMG), accès réservé aux élèves, comptes élèves réels, suivi de progression.

---

## 1. Ce que contient la version 1

| Fonction | Où |
|---|---|
| Accueil avec tableau de bord (niveau, XP, quêtes du jour, badges, notions à revoir) | `#accueil` |
| Choix de filière, matières STMG et générale, liste des chapitres | `#matieres` |
| 4 chapitres pilotes : Droit – le contrat ; Mercatique – la segmentation ; Maths – les suites ; SVT – la génétique | `#chapitre-…` |
| Dans chaque chapitre : cours expliqué (avec « Autrement dit »), définitions, fiche + flashcards, carte mentale, schéma interactif, quiz corrigé, mini-jeu, vidéos, exercice type bac corrigé, méthode, suivi | onglets du chapitre |
| Parcours guidé « comprendre → mémoriser → vérifier » | bouton en haut de chaque chapitre |
| Apprendre à réviser : méthode en 3 étapes, minuteur, plan de révision | `#methode` |
| Générateur de fiches à partir d'un cours collé ou importé (.txt, .md), modifiable avant enregistrement | `#generateur` |
| Recherche dans toutes les notions et définitions | barre du haut |
| Favoris, espace élève (profil, couleur, mode sobre/coloré, historique, fiches, mot de passe, effacement des résultats) | `#favoris`, `#espace` |
| Inscription, connexion, mot de passe oublié (Supabase Auth) | `#inscription`, `#connexion` |

**Mode démo** : tant que `js/config.js` est vide, le site fonctionne sans serveur et garde
les données dans le navigateur (bandeau « Mode démo » en haut). Utile pour tester.

---

## 2. Architecture

```
declic/
├── index.html                 Structure de la page (en-tête, menu, zone de contenu)
├── css/styles.css             Tout le design (palette, mode sobre, responsive, impression)
├── js/
│   ├── config.js              ← les 2 valeurs Supabase à renseigner
│   ├── app.js                 Navigation et toutes les pages
│   ├── store.js               Accès aux données : Supabase (réel) ou navigateur (démo)
│   ├── widgets.js             Schémas interactifs et mini-jeux
│   ├── generator.js           Générateur de fiches (sans IA)
│   ├── icons.js               Icônes et mascotte « Clic »
│   ├── util.js                Petites fonctions partagées
│   └── content/
│       ├── subjects.js        Filières, matières, liste des chapitres
│       ├── droit-contrat.js
│       ├── mercatique-segmentation.js
│       ├── maths-suites.js
│       └── svt-genetique.js
└── supabase/schema.sql        Tables, sécurité (RLS), création automatique du profil
```

- **Pas d'étape de compilation** : les fichiers se modifient directement depuis le site GitHub.
- **Backend** : Supabase (authentification par e-mail et mot de passe, base PostgreSQL).
- **Sécurité** : chaque table est protégée par des règles RLS. Un élève ne peut lire et
  modifier que ses propres lignes, même s'il connaît l'adresse du serveur. Les mots de passe
  sont gérés et chiffrés par Supabase, jamais stockés par DÉCLIC.
- **Tables** : `profiles` (pseudo, filière, couleur, mode), `progress` (rubriques terminées),
  `quiz_results` (scores et notions ratées), `favorites`, `fiches` (fiches du générateur).

---

## 3. Mise en ligne, sans invite de commandes

### Étape A — Créer la base Supabase (10 minutes)

1. Sur **supabase.com**, créez un projet (gratuit). Notez le mot de passe de la base.
2. Menu **SQL Editor** → **New query** → collez tout le contenu de `supabase/schema.sql` → **Run**.
   Vous devez voir « Success ». Dans **Table Editor**, les 5 tables apparaissent.
3. Menu **Authentication** → **Sign In / Providers** → vérifiez que **Email** est activé.
   Réglez la longueur minimale du mot de passe sur **8**.
4. Menu **Project Settings** → **API** : copiez **Project URL** et la clé **anon public**.
   Ne copiez jamais la clé `service_role`.

### Étape B — Mettre le code sur GitHub

1. Sur **github.com**, créez un dépôt (par exemple `declic`).
2. Bouton **Add file** → **Upload files** → glissez **le contenu** du dossier `declic`
   (index.html, les dossiers css, js, supabase…) → **Commit changes**.
3. Ouvrez `js/config.js` sur GitHub → icône crayon → collez l'URL et la clé anon entre les
   guillemets → **Commit changes**.

### Étape C — Publier le site

Avec **GitHub Pages** : dans le dépôt, **Settings** → **Pages** → Source « Deploy from a branch »,
branche `main`, dossier `/ (root)` → **Save**. L'adresse du site s'affiche après une minute
(du type `https://votre-compte.github.io/declic/`).

(Autre possibilité : Netlify → « Import from Git » → choisir le dépôt, sans réglage particulier.)

### Étape D — Relier Supabase à l'adresse du site

Supabase → **Authentication** → **URL Configuration** :
- **Site URL** : l'adresse de votre site ;
- **Redirect URLs** : ajoutez la même adresse.

Sans ce réglage, les liens de confirmation et de réinitialisation renvoient au mauvais endroit.

### Étape D bis — Réserver l'accès aux élèves

DÉCLIC refuse toute inscription sans **code de classe** valide (règle appliquée par la base,
pas seulement par la page). Sans connexion, on ne voit que l'accueil.

1. Supabase → **Table Editor** → table `codes_classe` → **Insert row** : un code par classe,
   en MAJUSCULES, difficile à deviner (ex. `1STMG-K7Q2-2026`), avec la filière
   (`stmg1` = 1re STMG, `stmg` = Terminale STMG, `generale` = Terminale générale).
2. Donnez le code aux élèves en classe. En fin d'année, passez `actif` à `false`.

**Connexion par l'ENT.** Si les comptes ENT des élèves sont des comptes Google Workspace ou
Microsoft 365 de l'école : activez ce fournisseur dans Supabase (Authentication → Sign In /
Providers), ajoutez le domaine des adresses élèves dans la table `domaines_autorises`
(ex. `ecole.mg`), puis indiquez `ENT_PROVIDER = 'google'` (ou `'azure'`) dans `js/config.js`.
Un bouton « Me connecter avec l'ENT » apparaît alors. Pour un autre ENT, il faut que
celui-ci propose une connexion OpenID Connect : à vérifier avec son éditeur.

Pour couper le verrou (site ouvert à tous), mettez `RESERVE_ELEVES = false` dans `js/config.js`.

### Étape E — Tester

1. Ouvrez le site : le bandeau « Mode démo » ne doit plus apparaître.
2. Créez un compte, cliquez sur le lien reçu par e-mail, connectez-vous.
3. Faites un quiz, puis vérifiez dans Supabase → Table Editor → `quiz_results` qu'une ligne est apparue.

**Important pour une classe entière** : le service d'e-mails intégré à Supabase n'envoie que
quelques e-mails par heure. Avant d'inscrire une classe, configurez un serveur d'envoi
(Authentication → Emails → SMTP Settings), ou désactivez temporairement la confirmation
par e-mail (Sign In / Providers → Email → « Confirm email »), en connaissant le risque
(des adresses non vérifiées).

---

## 4. Ajouter un chapitre

1. Dupliquez `js/content/droit-contrat.js` (ou un chapitre de `management-1re.js`) et remplissez chaque partie :
   `intro`, `sections` (avec `autrement`), `defs`, `fiche`, `mind`, `schema`, `quiz`,
   `game`, `bac`, `methode`, `ressources`.
2. Dans `js/content/subjects.js`, importez le fichier, ajoutez-le à `CHAPTERS` et indiquez
   son `id` dans la liste de chapitres de la matière.
3. Schémas disponibles : `flow` (étapes cliquables), `suite`, `meiose`.
   Jeux disponibles : `classify` (classer des situations), `suites`, `testcross`.
   Les types `flow` et `classify` conviennent à toutes les matières.

**Règle de contenu** : chaque notion doit pouvoir être vérifiée dans le programme officiel ou
dans un texte de référence cité (articles de loi, par exemple). Ne rien inventer ; faire relire
chaque chapitre par l'enseignant de la matière avant de le publier.

---

## 5. Limites connues de la version 1

- Le générateur de fiches repère des formes de phrases (définitions, exemples, formules) :
  il ne comprend pas le cours. L'élève doit vérifier et corriger, l'interface le rappelle.
  Il lit le texte collé et les fichiers .txt / .md ; pour un PDF ou un Word, copier-coller le texte.
- Pas encore de vidéos propres à DÉCLIC : l'onglet « Vidéos » propose une recherche prête
  à l'emploi et les ressources officielles.
- Supprimer complètement un compte se fait pour l'instant depuis Supabase
  (Authentication → Users) ; l'élève peut effacer lui-même ses résultats.

## Qualité des contenus et signalements (v1.6)

- Chaque chapitre affiche sa date de mise à jour et s'il a été relu par un enseignant. Pour marquer un chapitre comme relu, renseigner `relu` dans `js/content/qualite.js`.
- Le bouton « Signaler une erreur » enregistre le message dans la table `signalements` (voir `supabase/schema.sql`) ; l'équipe les consulte dans le tableau Supabase. En mode démo, ils restent dans le navigateur.
- Pages publiques : `#qualite` (comment les contenus sont faits) et `#sources` (sources officielles).

## v1.7 — Chargement à la demande, quiz unifié
- Le contenu complet d'un chapitre n'est téléchargé que lorsqu'on l'ouvre. La liste des chapitres (titre, durée, nombre de questions) est dans `js/content/catalogue.js`, **généré** par `node tools/catalogue.mjs` : relancer ce script après chaque ajout ou modification de chapitre (ajouter le nouveau fichier dans la liste `FILES` du script).
- Quiz et mini-jeu réunis : banque de questions par chapitre (quiz + `js/content/banque.js` + exemples à classer), questions à une ou plusieurs réponses, chemin de progression, temps fixé par question (20 s, 30 s si longue ou à plusieurs réponses, +10 s avec la lecture audio).
- Chapitre en trois étapes (Comprendre, Mémoriser, S'entraîner), barre « rubrique suivante / chapitre suivant », indice et « Revoir cette partie » dans le quiz.
- Page « L'épreuve » par matière (`#epreuve-<matière>`) : règles, méthode de l'écrit, sujets récents, Grand oral.

## Suivi des élèves et comptes (décembre 2026)
- Rôles dans `profiles.role` : `eleve`, `prof` (voit ses `classes_suivies`), `direction` (voit tout, crée les comptes). Règles dans `supabase/schema.sql`.
- Mise en route : 1) lancer `schema.sql` ; 2) déployer la fonction `supabase/functions/comptes` ; 3) ajouter une ligne `invitations` avec l'e-mail de la direction et le rôle `direction` ; 4) remplir `js/config.js` ; 5) créer ce compte sur `#inscription` (sans code) ; 6) créer les élèves dans `#comptes`.
- Les élèves se connectent avec un identifiant (prenom.nom), sans e-mail. `INSCRIPTION_LIBRE = false` masque l'inscription.
- Pages : `#suivi`, `#suivi--<id>`, `#comptes`. Calculs : `js/analyse-suivi.js`. Envoi hors connexion : `js/envoi.js`. Démo : `js/demo-suivi.js` (élèves fictifs).
