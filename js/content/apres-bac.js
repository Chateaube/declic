// « Après le bac » : textes originaux DÉCLIC. Dates 2027 : service-public.gouv.fr (actualité A17923, décembre 2026).
// Règles Madagascar : Campus France Madagascar, « Parcoursup, suis-je concerné ? ». À revérifier chaque année.
export const AB_DATES = [
  ['2026-12-17', '17 décembre 2026', 'La carte des formations est ouverte', 'Cherche sans t\'inscrire : lis les fiches, compare les villes, les frais et les attendus.'],
  ['2027-01-18', '18 janvier', 'Inscription et premiers vœux', 'Crée ton dossier avec une adresse mail que tu lis vraiment. Tu peux faire jusqu\'à 10 vœux.'],
  ['2027-03-11', '11 mars', 'Dernier jour pour ajouter un vœu', 'Après cette date, tu ne peux plus en ajouter. N\'attends pas le dernier soir : une coupure de courant, et c\'est trop tard.'],
  ['2027-04-01', '1er avril', 'Dernier jour pour compléter et confirmer', 'Un vœu non confirmé n\'existe pas. Vérifie que chacun est bien marqué comme confirmé.'],
  ['2027-06-01', '1er juin', 'Premières réponses', 'Regarde ton dossier tous les jours et respecte les délais de réponse.'],
  ['2027-06-04', 'du 4 au 7 juin', 'Classement des vœux en attente', 'Mets-les dans ton ordre de préférence.'],
  ['2027-06-10', '10 juin', 'Phase complémentaire', 'Pour faire de nouveaux vœux là où il reste des places.'],
  ['2027-07-10', '10 juillet', 'Fin de la phase principale', 'Dernier jour pour accepter une proposition reçue pendant cette phase.'],
  ['2027-09-09', '9 septembre', 'Fin de la phase complémentaire', 'Fin de la procédure 2027.'],
];
export const AB_CAS = [
  ['fr', 'Je suis français(e)', ['Tu passes par Parcoursup, comme les élèves de France.', 'Tu n\'es pas concerné(e) par la procédure Études en France, ni par le visa étudiant.', 'Pense tôt au logement et aux aides : demande-les dès l\'ouverture des dossiers.']],
  ['ue', 'J\'ai une autre nationalité européenne', ['Tu passes par Parcoursup.', 'Vérifie avec Campus France Madagascar que tu n\'as aucune autre démarche à faire.']],
  ['autre', 'Je suis malgache ou d\'une autre nationalité', ['Tu prépares le bac français : tu fais tes vœux sur Parcoursup.', 'Dès que tu reçois une admission, tu ouvres un dossier « Études en France » et tu y déposes ton attestation. C\'est obligatoire pour demander le visa.', 'Prépare tôt le passeport et le budget : la famille devra prouver qu\'elle peut payer. À l\'université, les étudiants venus de pays hors Union européenne peuvent payer des frais plus élevés (2 902 € en licence en 2026-2027), sauf exonération.']],
];
export const AB_PISTES = {
  stmg: { titre: 'Après un bac STMG', l: [
    ['BTS', '2 ans', 'Concret, petits groupes, stages. Beaucoup de bacheliers STMG le choisissent.', 'Management commercial opérationnel (MCO), Négociation et digitalisation de la relation client (NDRC), Comptabilité et gestion, Gestion de la PME, Tourisme'],
    ['BUT', '3 ans', 'À l\'IUT : des cours, des projets et des stages. Des places sont prévues pour les bacs technologiques.', 'Techniques de commercialisation (TC), Gestion des entreprises et des administrations (GEA)'],
    ['DCG', '3 ans', 'La voie de l\'expertise comptable. Il faut aimer les chiffres et la rigueur.', 'Diplôme de comptabilité et de gestion'],
    ['Prépa ECT', '2 ans', 'Une classe préparatoire réservée aux STMG, pour entrer en école de commerce. Beaucoup de travail.', 'Classe préparatoire économique et commerciale, voie technologique'],
    ['Licence', '3 ans', 'À l\'université : beaucoup d\'autonomie et de lecture. Un bon niveau écrit est indispensable.', 'Droit, Économie et gestion, Administration économique et sociale (AES)']] },
  generale: { titre: 'Après un bac général scientifique', l: [
    ['Licence', '3 ans', 'À l\'université : cours théoriques et autonomie, puis souvent un master.', 'Mathématiques, Informatique, Physique-chimie, Sciences de la vie, Sciences de la Terre'],
    ['Études de santé', 'au moins 5 ans', 'Très sélectif. L\'organisation varie selon les universités : lis bien chaque fiche.', 'Médecine, pharmacie, dentaire, maïeutique, kinésithérapie'],
    ['Classe préparatoire', '2 ans', 'Rythme soutenu, pour préparer les concours des grandes écoles.', 'MPSI, PCSI, BCPST, selon tes spécialités'],
    ['BUT', '3 ans', 'Plus concret : projets, travaux pratiques et stages.', 'Génie biologique, Informatique, Mesures physiques, Génie civil'],
    ['BTS', '2 ans', 'Un métier précis, avec des stages, et la possibilité de continuer.', 'Domaines du laboratoire, de l\'agriculture, du bâtiment, de l\'informatique'],
    ['École après le bac', 'souvent 5 ans', 'Ingénieur, commerce, vétérinaire… Vérifie le prix, la reconnaissance du diplôme et les concours.', 'Écoles d\'ingénieurs avec prépa intégrée, par exemple']] },
};
export const AB_DOSSIER = ['J\'ai une adresse mail simple, que je consulte tous les jours.', 'J\'ai retrouvé mes bulletins de première et de terminale. S\'ils ne sont pas remontés automatiquement, je devrai saisir mes notes moi-même.', 'J\'ai demandé à l\'école quel numéro INE utiliser, ou s\'il faut cocher « Je n\'ai pas d\'INE ».', 'J\'ai lu la fiche complète de chaque formation : attendus, frais, pièces demandées.', 'J\'ai au moins un vœu sûr, un vœu raisonnable et un vœu ambitieux.', 'J\'ai rempli la rubrique « Activités et centres d\'intérêt » : sport, association, aide à la famille, petit travail, langues.', 'J\'ai une solution de secours à Madagascar, à La Réunion ou ailleurs.', 'J\'ai parlé du budget avec ma famille.'];
export const AB_LETTRE = [
  ['pourquoi', 'Pourquoi cette formation ?', 'Cite un élément précis lu sur la fiche : une matière, un stage, un projet.', 'Ce qui m\'intéresse dans cette formation, c\'est…'],
  ['preuve', 'Qu\'est-ce que j\'ai déjà fait qui le montre ?', 'Un exemple vrai : un exposé, une étude, un stage, une responsabilité.', 'Cette année, pour mon étude, j\'ai…'],
  ['qualite', 'Quelle qualité va m\'aider à réussir ?', 'Une seule qualité, avec une preuve. Pas une liste.', 'Je suis organisé(e) : par exemple…'],
  ['apres', 'Et après ?', 'Une idée de métier ou de suite. Tu as le droit de ne pas être sûr(e).', 'Plus tard, j\'aimerais… ; cette formation me permettrait de…'],
];
export const AB_CLICHES = [['depuis toujours', 'Personne ne te croira. Raconte plutôt quand l\'envie est venue.'], ['depuis mon plus jeune âge', 'Phrase vue mille fois : donne un moment précis.'], ['motivé', 'Ne le dis pas, montre-le avec un exemple.'], ['passionné', 'Remplace ce mot par ce que tu fais vraiment.'], ['votre établissement prestigieux', 'Un compliment ne prouve rien : cite un cours ou un projet.'], ['madame, monsieur', 'Inutile ici : tu as peu de place, va droit au but.']];
export const AB_SOURCES = [['Parcoursup', 'https://www.parcoursup.gouv.fr'], ['Calendrier 2027 (Service-Public)', 'https://www.service-public.gouv.fr/particuliers/actualites/A17923'], ['Campus France Madagascar : Parcoursup, suis-je concerné ?', 'https://www.madagascar.campusfrance.org/parcoursup-suis-je-concerne'], ['Onisep : que faire après le bac STMG ?', 'https://www.onisep.fr/formation/apres-le-bac-les-etudes-superieures/apres-un-bac-techno/que-faire-apres-le-bac-stmg'], ['Onisep : que faire après un bac général ?', 'https://www.onisep.fr/formation/apres-le-bac-les-etudes-superieures/que-faire-apres-le-bac/que-faire-apres-un-bac-general']];
