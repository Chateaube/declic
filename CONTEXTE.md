# DÉCLIC — note de reprise (à lire en premier)

Site de révision du bac (Terminale) pour un lycée français à Tamatave (candidats individuels, académie de La Réunion). Répondre en français.

## Technique
- Site statique : `index.html`, `css/styles.css`, `js/` (modules ES, routage par `#`). Mode démo sans compte (localStorage) ; Supabase optionnel (`js/config.js`, vide).
- ⚠️ Mise à jour par le site GitHub : glisser les **dossiers** (`css`, `js`, `tools`, `supabase`) et pas seulement les fichiers qu'ils contiennent, sinon tout arrive à plat à la racine et le site s'affiche vide (incident du 20/12/2026).
- Test local : `python3 -m http.server` dans ce dossier (ne s'ouvre pas en double-cliquant sur index.html).
- Chapitres : un fichier par thème dans `js/content/` ; après ajout, lancer `node tools/catalogue.mjs` (ajouter le fichier à sa liste FILES).
- Champs d'un chapitre : sections, defs, fiche, mind, interactifs, schema, quiz, game, bac, methode, ressources, revExtra, kholle, chezNous. Questions supplémentaires : `js/content/banque.js`. Expériences : `js/content/experiences.js`.

## Règles éditoriales
- Spécialités de l'école seulement : générale = maths, physique-chimie, SVT (+ enseignement scientifique) ; STMG = droit-éco, MSGN mercatique.
- Pas de PDF ni de capture de manuel : reformuler, redessiner les schémas, citer la source avec l'année (ex. « Hatier 2025 »). Les élèves n'ont que le manuel SVT.
- Pas de nom d'auteur sur le site. Nom : DÉCLIC (logo à décider par la directrice).
- Corriger les erreurs évidentes sans le signaler sur le site, mais les signaler à la directrice.
- Cours longs OK ; fiche imprimable ≤ 2 pages. Fiche de révision unique (js/fiche.js, `ficheHtml`), la même dans l'onglet Fiche et sur #fiche-<id>, style manuscrit + surligneurs, fond blanc (pas de petits carreaux). Contenu (21/12/2026) : carte mentale dessinée (mind) → À retenir → schéma à savoir refaire (1er interactif `legende`, corrigé) → fil du chapitre en flèches → L'essentiel → « Pour que ça rentre dans la tête » (bulles tirées des `autrement` + exemple chezNous) → 8 mots à savoir max → pièges → mnémos → je sais l'expliquer. Code couleur commun, légende en bas : bleu = mots à savoir, vert = idées/règles/schémas, orange = exemples/chiffres, rouge = pièges, violet = à retenir. Quiz : `pickQ` évite les répétitions (≤ 2 questions par notion, ≤ 2 questions de tri + 1 « quels exemples »).

## État (déc. 2026)
- Fait : SVT Tle (13 chapitres ; le 20/12/2026, les 11 chapitres des thèmes 1, 2A, 2B (climats passés) et 3 (nerveux, muscle) ont été repris ou enrichis d'après les cours, TP, TD et fiches de mémorisation de l'enseignant — dossiers « SVT T1 », « SVT T2 », « SVT T3 » — avec khôlles et exercices pas à pas ; interactifs `fibre` et `sommation` ajoutés ; « réchauffement » complété d'après le Bilan du manuel et des données vérifiées : GIEC AR6, OMM 2025, PNACC-3), ES Tle (biodiversité, atmosphère, climat, évolution humaine), maths/PC/STMG de base, examen blanc, khôlle, flashcards, thèmes, voix.
- Vidéos choisies par le professeur : champ `videos` d'un chapitre ([titre, url, langue, description]), affiché en tête de l'onglet Vidéos. Fiche « Argumenter en SVT » : `ARGUMENTER_SVT` (programme-svt-tle.js), affichée sur #epreuve-svt et liée depuis l'onglet Méthode.
- Maths Tle générale : js/content/programme-maths-tle.js (PROGRAMME_MATHS_TLE, 14 chapitres dans l’ordre du Barbazo Hachette 2020, programme 2019 encore en vigueur en 2026-2027 ; SOURCE_MATHS : écrit 4 h coef 16 ; GO_MATHS : pistes de Grand oral). Chapitres complets : maths-suites (ch. 1-2) , js/content/maths-analyse.js (ch. 3, 4, 6) et maths-analyse-2.js (ch. 5 trigo, ch. 7 primitives-équations différentielles, ch. 8 intégrale), rédigés depuis le programme ; à compléter avec les pages du manuel ou d’un prof quand la directrice les enverra. Les autres ont la page programme « Je sais… ». Le manuel recopie le Grand oral de 2020 (périmé).
- ETLV STMG (anglais) : page #etlv (#etlv--1re-3 ouvre un axe) ; leçons de 1re dans js/content/etlv-lecons-1re.js (LECONS_1RE, une par axe : texte, focus management, questions corrigées, modèle d’oral) et encadré « En anglais » des chapitres de management 1re (ETLV_CHAPITRES) ; Terminale à faire, contenu dans js/content/etlv-stmg.js (axes du programme d'anglais en vigueur depuis la rentrée 2026, 1re et Tle ; épreuve ETLV des candidats individuels, BO n° 30 du 23/07/2026). Le tableau académique « croisement des programmes » utilisait les 8 axes de 2019 : exemples repris, rattachés aux nouveaux axes et mis à jour.
- À faire : autres chapitres ES (climat futur, énergie, démographie, IA), arbre de parenté, lire BO n°44 du 19/11/2026 (épreuves STMG), puis les 1re, puis le DNB (3e).

## Maths : « L'essentiel bac » (décembre 2026)
- Fichier js/content/maths-essentiel.js (ESSENTIEL[id]) ; onglet « L'essentiel bac » affiché en premier seulement pour les chapitres qui en ont un.
- Pour chaque chapitre : 3-4 questions de bases de 1re avec rappel en cas d'erreur, puis 4-5 méthodes-recettes (quand ? / étapes / exemple corrigé pas à pas / « Autre façon de faire » / exercice « À toi »).
- Choix de la directrice : une méthode principale + une seule alternative (prof, manuel, cours de soutien n'ont pas les mêmes) ; rappeler que toute méthode juste et justifiée est acceptée au bac.
- Fait : suites, ln, dérivation, intégrale, dénombrement, espace, orthogonalité, plans. Chapitres 1-12 rédigés et alignés sur Barbazo (js/content/maths-geometrie.js pour 9-12). Ch. 13-14 (probabilités) faits aussi : les 14 chapitres sont complets. Le BO du 13-2-2020 (fin du manuel) qui excluait trigo, intégrale, concentration et LGN est périmé : au bac 2027 tout le programme est évaluable (NS du 11-9-2026).
- Le prof de maths utilise beaucoup les documents APMEP : lien vers apmep.fr/Annales-Terminale-Generale et coopmaths.fr/alea (exercices d'annales par thème) dans chaque chapitre de maths.
- Exercices guidés (js/content/maths-guides.js, onglet « Exercice guidé » dans S'entraîner, seulement si GUIDES[id]) : question par question, réponse vérifiée, 2 indices payants (−25 %/−50 %), rédaction modèle, chrono, score /points, meilleur score en localStorage. Prototypes : maths-plans (cube), maths-ln. Exercices originaux, format Annabac (Hatier 2025) sans recopier.
- Décembre 2026 : exercices guidés pour les 13 chapitres de maths (2 pour maths-plans dont un vrai/faux, 2 pour maths-binomiale dont probabilités conditionnelles) et « L'essentiel bac » pour les 13. VRAIS_SUJETS (maths-guides.js) : sujets officiels par thème, d'après le sommaire de l'Annabac 2026 (Hatier), à retrouver sur l'APMEP. QCM guidé : chaque erreur coûte des points.
- Algorithmes Python : seuil (maths-suites), balayage et dichotomie (maths-derivation). Vidéos Annabac : liens hatier-clic.fr/bac_mat_01 à 10, imprimés dans le livre, non testés.
- Grand oral (grand-oral.js) : GO.expose (plan de 10 min), GO.echange, GO.eviter, GO.exemple (séismes et logarithme, exemple original).

## Suivi et philosophie (23 décembre 2026)
- La directrice veut de vrais comptes, l'évolution de chaque élève et ses blocages. Code prêt (voir README, dernière partie), testé en démo et règles SQL testées sur Postgres local. RESTE : projet Supabase à créer (connecteur Supabase proposé), déployer la fonction `comptes`, remplir config.js, tester pour de vrai.
- Dépôt et fichiers de cours publics : la connexion protège les données des élèves, pas les textes de cours.
- Philo : page `#philo` (js/content/philo.js), 17 notions en générale, 7 en STMG, repères, méthode, 3 sujets guidés (GUIDES_PHILO, affichés par rGuide). Règle nouvelle session 2027 (NS du 11-9-2026) : copie défaillante sur la langue = pas la moyenne. Livres vus : Annabac 2027 (Hatier), Spécial Bac Fiches Bac 2026 (Magnard).
- Exercices guidés : options des QCM mélangées à l'affichage.
- Page `#sans-panique` (js/content/mythes.js, 23/12/2026) : idées reçues à tamponner vrai/faux + objectif transformé en plan (localStorage, rappelé sur l'accueil). Inspirée du ton du « Guide de survie au lycée » (Magnard), aimé par la directrice ; textes originaux.
- Page `#ia` (js/content/ia.js, 23/12/2026) : règles, bonne idée/mauvais plan, demandes à copier, trouver l'erreur. Déclencheur : « Réussis tes études avec l'IA » (Vuibert, à paraître le 21/01/2027). Ne pas reprendre son « étude du MIT, -30 % » (p. 8), non conforme à l'étude citée.

## Réserve pour la mercatique Tle STMG (envoyé le 23/12/2026, à utiliser plus tard)
- Source : Marketing 7.0, Kotler, Kartajaya, Setiawan, avec Vandercammen (édition française ; éditeur et année à vérifier avant de citer). Livre de niveau supérieur : enrichissement, pas base de cours. Rattacher au programme officiel et reformuler.
- Idées exploitables : évolution produit → client → humain → social → personnalisé → expérientiel → cognitif ; parcours du client connecté « 5A » (prise de conscience, intérêt, questionnement, action, recommandation) ; preuve sociale (avis, files d'attente, influenceurs) ; données et personnalisation ; réalité augmentée / virtuelle, objets connectés ; débat éthique : personnaliser ou manipuler ? (aussi utile en philo : liberté, technique, et pour le Grand oral STMG).
- Prudence : les neurones miroirs comme explication de l'influence sont très discutés, ne pas l'enseigner comme un fait. Les dates données pour les tomes sont celles des éditions françaises, pas des originaux.
- Mercatique Tle : plan officiel en place (js/content/programme-mercatique-tle.js, 8 questions, pages #programme-mercatique-1 à 8). Un seul cours complet (1.1, partiel : segmentation) ; à faire : 1.2 à 3.2. Manuel signalé par la directrice : Réseaux STMG Mercatique Tle, Delagrave, éd. mai 2026, 192 p. (à confirmer : manuel de l'école ou piste ?).
