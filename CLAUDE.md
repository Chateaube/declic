# DÉCLIC : règles du projet

Site de révision des élèves du Lycée Chateaubriand (brevet et bac). Site statique, sans construction, publié par GitHub Pages dès que `main` change.
**Lire d'abord `CONTEXTE.md`** : contenus, règles éditoriales, ce qui reste à faire.

## Règles à toujours respecter
- Répondre en français, avec des mots simples, une étape à la fois.
- **Le dépôt est public.** Jamais de nom réel d'élève, de parent ou de professeur, ni dans le code, ni dans les tests, ni dans les messages de commit. Exemples inventés seulement.
- Jamais de mot de passe ni de clé secrète (`service_role`). Seule la clé publique de `js/config.js` est permise.
- Ne jamais effacer ni écraser de données. Un fichier SQL doit pouvoir être relancé sans danger ; c'est la directrice adjointe qui le lance dans Supabase.
- École laïque ; solutions gratuites ; ne pas changer la police.
- Pas de scan ni de copie de manuel : reformuler et citer la source.
- Plusieurs conversations travaillent ici : `git fetch` puis fusionner `origin/main` avant de publier. Jamais de publication forcée.

## Qui entre (règle tenue par la base, `supabase/declic-acces.sql`)
3e, 1re et Terminale d'office ; 2de seulement si la Direction a coché l'élève (page `#acces`) ; les autres classes non.
Côté site, `brevet()` dans `js/app.js` montre la page d'attente aux élèves du brevet : à remplacer quand les cours de 3e existent.

## SQL à lancer, dans l'ordre
`ent-declic.sql`, `declic-avis.sql`, `declic-acces.sql`. Le site doit rester utilisable si un fichier n'est pas encore lancé.

## Avant de publier
1. Chapitre ajouté ou modifié : `node tools/catalogue.mjs`.
2. `node tests/ecrans.cjs` doit dire « Aucun problème » (demande Playwright). Ajouter un contrôle pour chaque nouvelle page.
3. Changement de droits : tester le SQL sur une base locale avec un élève, un parent, un professeur et la Direction.
4. Publier sur `main`, vérifier l'adresse en ligne, puis regarder l'onglet Actions de GitHub.
