// =====================================================================
// Mes fiches d'examen : brouillons des fiches demandées par le centre d'examen
// (modèles de l'académie de La Réunion, sessions 2025-2026). À recopier ou joindre
// sur la fiche officielle envoyée par le centre, qui peut changer pour 2027.
// =====================================================================
export const SPECIALITES = {
  generale: ['Mathématiques', 'Physique-chimie', 'Sciences de la vie et de la Terre'],
  stmg: ['Droit et économie', 'Management, sciences de gestion et numérique (mercatique)'],
};

export const EMC_1RE = {
  theme: 'Cohésion et diversité dans une société démocratique',
  rubriques: [
    { t: 'Les valeurs et principes de la République à l\'épreuve de la cohésion sociale',
      q: 'Comment ces valeurs et ces principes peuvent-ils être source de cohésion sociale ? Sous quelle forme de cohésion se traduisent-ils concrètement ?',
      items: [
        'En mettant en avant les principes de liberté, d\'égalité et de fraternité, la devise de la République française, comme l\'article premier de la Constitution, indiquent que la Nation est porteuse d\'un projet social. Celui-ci implique à la fois de lutter contre toutes les formes d\'inégalité et de tisser des liens étroits de solidarité entre les citoyens.',
        'Les inégalités économiques et sociales peuvent présenter un danger pour la cohésion sociale et la démocratie.',
        'L\'égalité entre les femmes et les hommes illustre la manière dont un principe, objet de mobilisations et de politiques volontaristes, transforme progressivement la société, tout en se heurtant à diverses formes de résistance.',
        'Appuyée par la loi, la lutte contre les discriminations se nourrit du principe d\'égalité et de celui de fraternité. La conception d\'une société inclusive tournée vers les personnes en situation de handicap y ajoute un impératif de solidarité.',
        'Portant atteinte à la cohésion d\'une société démocratique, le racisme, l\'antisémitisme, l\'antitsiganisme, la xénophobie et la haine anti-LGBT sont punis par la loi.',
        'Le principe de la laïcité vise à rendre possible la coexistence pacifique d\'individus et de groupes dont les options philosophiques ou religieuses restent différentes.',
      ] },
    { t: 'La République et la Nation',
      q: 'Comment forme-t-on une nation démocratique et comment la France se définit-elle comme une communauté nationale ?',
      items: [
        'Disposant que la République est « indivisible » et que « son organisation est décentralisée », la Constitution de la Ve République assure un équilibre entre l\'unité de la Nation et la diversité de ses territoires.',
        'La décentralisation opérée depuis 1982 a transféré certaines compétences de l\'État aux collectivités territoriales ; les territoires ultramarins ont vu leurs statuts évoluer.',
        'Dans la République française, la communauté nationale est une communauté ouverte marquée par la possibilité d\'acquérir la nationalité française (distinction du droit du sang et du droit du sol) comme par l\'existence d\'une citoyenneté européenne.',
        'Les questions mémorielles contribuent à une réflexion sur l\'identité de la Nation, constituant tantôt le ferment de son unité, tantôt un champ d\'affrontements idéologiques et politiques.',
        'L\'idée de patriotisme constitutionnel exprime l\'attachement des citoyens aux principes fondateurs de la République et de la démocratie françaises, ainsi que le souci de les voir respectés et de mieux en mieux réalisés.',
        'La communauté nationale se matérialise aussi par l\'existence d\'une défense nationale. Celle-ci est confrontée à des enjeux renouvelés (terrorisme, cybersécurité, etc.) dans un monde à la fois de plus en plus interdépendant et soumis à des tensions économiques, politiques et culturelles constantes.',
      ] },
  ],
};

export const SGN_CHAMPS = [
  ['question', 'Question choisie', 'Écris ta question et mets en évidence la délimitation de ton périmètre de travail (quelle organisation, quel domaine, quelle période).'],
  ['orga', 'Organisation(s) sélectionnée(s)', 'Nom, type (entreprise, association, organisation publique), secteur, taille, lieu. Une ou deux organisations suffisent.'],
  ['demarche', 'Démarche générale', 'Les grandes étapes de ton étude : observer, collecter, analyser, conclure.'],
  ['methodes', 'Méthodes de recherche, de sélection et de validation des informations', 'Où as-tu cherché (site de l\'organisation, entretien, presse, données publiques) ? Comment as-tu vérifié la fiabilité (auteur, date, recoupement) ?'],
  ['techno', 'Technologies mises en œuvre', 'Logiciels et outils utilisés : tableur, base de données, PGI, outil de présentation, réseaux sociaux…'],
  ['calendrier', 'Calendrier observé', 'Les dates ou les semaines de chaque étape, du choix du sujet à la mise au propre.'],
];
