// =====================================================================
// Grand oral : page commune aux voies générale et technologique.
// Sources : notes de service du 10 septembre 2026 (BO spécial n° 4 du 17-9-2026, session 2027),
// FAQ Grand oral (Éduscol, avril 2024), infographie ministérielle (2023), grille indicative (annexe 1),
// guide « Ressources numériques pour les SVT » (2020) pour la fiabilité des sources.
// =====================================================================
export const GO = {
  deroule: [
    ['Avant', 'Tu présentes au jury ta convocation, ta pièce d\'identité et la fiche avec tes deux questions. Le jury en choisit une.'],
    ['20 min de préparation', 'Tu organises tes idées et tu peux écrire un support sur papier : plan, mots-clés, schéma, courbe, tableau, formule. Il n\'est pas noté. Rien de numérique, aucun autre matériel : n\'apporte ni article, ni graphique, ni affiche préparés à l\'avance. Tu peux redessiner un graphique de mémoire.'],
    ['10 min de présentation', 'Debout. Tu expliques pourquoi tu as choisi cette question, tu la présentes, puis tu y réponds. Tu peux t\'appuyer sur ton support et le montrer, mais pas le donner.'],
    ['10 min d\'échange', 'Assis ou debout. Le jury te pose des questions en lien avec ta présentation ; elles peuvent porter sur tout le programme de Terminale de la spécialité. Un tableau est disponible si tu veux.'],
  ],
  voies: [
    { v: 'Voie générale', coef: 8, q: 'Deux questions, chacune adossée à une de tes deux spécialités, ou aux deux à la fois (question transversale). Les deux questions ne peuvent pas porter sur la même spécialité seule.' },
    { v: 'Voie technologique (STMG)', coef: 12, q: 'Deux questions adossées à la spécialité dans laquelle tu as mené ton étude approfondie (en STMG : management, sciences de gestion et numérique, avec ton enseignement spécifique). Tes deux questions partent de cette étude. Le guide Éduscol demande aussi que, à elles deux, elles fassent appel aux deux spécialités : garde donc une vraie place au droit ou à l\'économie dans au moins une des deux. Pendant l\'échange, le jury peut t\'interroger sur les programmes de 1re et de Terminale de toutes les spécialités de la série, en lien avec ta question. Sans deux questions liées à la bonne spécialité, l\'épreuve ne peut pas avoir lieu et tu es convoqué à la session de remplacement.' },
  ],
  criteres: [
    ['Qualité orale', ['Difficilement audible, ne capte pas l\'attention.', 'Plus audible au fil de l\'épreuve, mais monocorde ; vocabulaire limité.', 'Voix variée, prise de parole affirmée, lexique adapté ; suscite l\'intérêt.', 'La voix soutient le discours (débit, fluidité, nuances) ; vocabulaire riche et précis.']],
    ['Prise de parole en continu', ['Énoncés courts, pauses, faux départs.', 'Discours assez clair mais schématique.', 'Discours articulé et pertinent.', 'Discours fluide qui utilise pleinement le temps.']],
    ['Connaissances', ['Imprécises, même avec de l\'aide.', 'Réelles, mais difficiles à mobiliser face aux questions.', 'Précises, mobilisées avec quelques relances.', 'Maîtrisées, mobilisées à bon escient et exposées clairement.']],
    ['Interaction avec le jury', ['Réponses rares ou très courtes.', 'Un début d\'échange, encore limité.', 'Répond, réagit, reformule avec l\'aide du jury.', 'S\'engage, prend l\'initiative, exploite les remarques du jury.']],
    ['Argumentation', ['Sujet non compris, discours décousu.', 'Début de démonstration, raisonnement lacunaire.', 'Démonstration construite, arguments précis.', 'Maîtrise des enjeux, argumentation personnelle et raisonnée.']],
  ],
  niveaux: ['Très insuffisant', 'Insuffisant', 'Satisfaisant', 'Très satisfaisant'],
  fiabilite: [
    'Les informations sont-elles précises (chiffres, dates, noms des chercheurs) ?',
    'La source cite-t-elle ses références (étude, revue scientifique) ?',
    'L\'auteur est-il qualifié (chercheur, organisme scientifique) ou s\'appuie-t-il sur des spécialistes ?',
    'Les résultats viennent-ils d\'expériences avec des témoins, sur assez d\'échantillons, reproduites ?',
    'La source est-elle récente ? Une découverte plus récente peut l\'avoir remise en cause.',
  ],
  transversales: [
    ['SVT + Mathématiques', 'Peut-on prévoir la propagation d\'une épidémie avec un modèle mathématique ?'],
    ['SVT + Mathématiques', 'Comment calcule-t-on le risque qu\'un enfant hérite d\'une maladie génétique ?'],
    ['SVT + Physique-chimie', 'Comment la radioactivité permet-elle de dater les roches ?'],
    ['SVT + Physique-chimie', 'Pourquoi le CO₂ réchauffe-t-il l\'atmosphère ?'],
    ['Maths + Physique-chimie', 'Comment prévoir la trajectoire d\'un satellite ?'],
    ['STMG (étude en mercatique)', 'Comment une marque locale peut-elle se différencier face à une marque internationale ?'],
  ],
};

// Construire sa question (d'après un support de préparation au Grand oral, avril 2026)
GO.construire = [
  ['carte', 'Ma carte mentale', 'Le thème au centre, une branche par sous-thème, un mot-clé par branche. Note ici tes branches principales.', 'Ex. : photosynthèse → lumière, CO₂, sucres, chloroplastes, agriculture, climat'],
  ['contexte', 'Le contexte', 'Où ? Quand ? Qui est concerné (une population, un groupe, le monde entier) ?', 'Ex. : à Madagascar et dans le monde, depuis 20 ans, les agriculteurs'],
  ['actu', 'L\'actualité', 'Y a-t-il eu un débat, un événement, une découverte récente sur ce sujet ?', 'Ex. : sécheresses répétées dans le Sud, nouvelles variétés résistantes'],
  ['interet', 'L\'intérêt', 'Pourquoi est-ce important ? Quel est le point de départ de ta réflexion ?', 'Ex. : ma famille cultive du riz'],
  ['angles', 'Les angles', 'Le sujet a plusieurs dimensions (scientifique, économique, éthique…). Lesquelles traites-tu, avec quelle(s) spécialité(s) ?', 'Ex. : SVT (photosynthèse, génétique) et un peu d\'économie'],
  ['probleme', 'Ma question', 'Formule une question précise, qui pose un problème et appelle un raisonnement.', 'Ex. : Peut-on créer des variétés de riz capables de résister aux sécheresses ?'],
];
GO.bonneQuestion = [
  'Elle a du sens pour moi (intérêt personnel, engagement, projet d\'études).',
  'Elle est reliée au programme de ma ou mes spécialités.',
  'Ce n\'est pas une simple question de cours : elle demande des recherches personnelles.',
  'Elle me permet d\'argumenter, en distinguant les faits établis de mon opinion.',
  'Elle est précise : un cadre, un exemple, un angle (pas un thème entier).',
];
// Exercice : choisir la meilleure formulation
GO.formulations = [
  { theme: 'L\'électricité solaire', options: [
    ['L\'électricité solaire', 'C\'est un thème, pas une question : il n\'y a rien à démontrer.'],
    ['Comment produire de l\'électricité avec le soleil ?', 'C\'est une question de cours : la réponse est dans le manuel.'],
    ['Quels sont les avantages de l\'énergie solaire à Madagascar ?', 'Plus précise, mais elle appelle surtout une liste, sans débat.'],
    ['Les panneaux solaires peuvent-ils remplacer les groupes électrogènes pour électrifier les villages de Madagascar ?', 'La meilleure : précise, ancrée dans un contexte, elle pose un débat et oblige à argumenter (avantages, limites, avis).'],
  ], best: 3 },
  { theme: 'Vaccination et protection des populations', options: [
    ['Vaccination et protection des populations', 'C\'est un thème, pas une question.'],
    ['Comment la vaccination permet-elle de protéger la population ?', 'Une question de cours : la réponse est dans le manuel, il n\'y a pas de vrai problème.'],
    ['Quels sont les avantages des différentes stratégies de vaccination contre une épidémie ?', 'Plus riche, mais encore surtout descriptive.'],
    ['Faut-il rendre obligatoire un vaccin pour protéger toute la population lors d\'une épidémie ?', 'La meilleure : elle pose un problème réel, mêle science et société, et permet d\'argumenter.'],
  ], best: 3 },
];
// Grille d'entraînement (forme et fond), pour suivre ses progrès sur 4 entraînements
GO.grilleEntrainement = [
  ['Voix', 'Diction articulée, voix plus forte qu\'en conversation'],
  ['Voix', 'Voix dynamique, intonation variée'],
  ['Voix', 'Silences qui appuient les propos'],
  ['Posture', 'Debout, face au jury, gestes qui accompagnent la parole'],
  ['Attitude', 'Visage avenant, regard vers tout le jury'],
  ['Attitude', 'Pas de long blanc ni d\'hésitations'],
  ['Fond', 'Clarté : un déroulé cohérent'],
  ['Fond', 'Exactitude des informations'],
  ['Fond', 'Pertinence : contenus en rapport avec la question'],
  ['Fond', 'Précision : vocabulaire scientifique adapté'],
  ['Fond', 'Complétude : toutes les informations utiles sont données'],
];

// Bâtir l'exposé de 10 minutes et tenir l'échange
GO.expose = [
  ['Accroche', '1 min', 'Une scène, un chiffre, une question qui donne envie. Dis aussi pourquoi TU as choisi ce sujet.', 'Je me suis posé cette question le jour où…'],
  ['Question et plan', '1 min', 'Pose la question mot pour mot, explique ses termes, annonce 2 ou 3 parties.', 'Je répondrai en deux temps : d\'abord…, ensuite…'],
  ['Partie 1', '3 min', 'Une idée, une explication, un exemple vérifié. Termine par une mini-conclusion.', 'Retenons que… Cela m\'amène à une autre question :'],
  ['Partie 2', '3 min', 'Va plus loin : une limite, un cas concret, une comparaison.', 'On pourrait croire que… En réalité,'],
  ['Réponse et ouverture', '2 min', 'Réponds clairement à la question. Apprends cette fin presque par cœur : c\'est ce que le jury retient.', 'Pour répondre à ma question : … Reste à savoir si…'],
];
GO.echange = [
  ['Je n\'ai pas compris la question', 'Si je comprends bien, vous me demandez si… ?'],
  ['J\'ai besoin de réfléchir', 'Laissez-moi quelques secondes pour y penser.'],
  ['Je ne connais pas la réponse', 'Je ne le sais pas avec certitude. Ce que je peux dire, c\'est que…'],
  ['Je me suis trompé', 'Je me corrige : je voulais dire que…'],
  ['On me demande ma source', 'Ce chiffre vient de… , publié en…'],
];
GO.eviter = [
  'Lire son support ou réciter sans regarder le jury.',
  'Remplir les silences avec « euh », « du coup », « en fait », « genre ».',
  'Avaler la fin des phrases ou parler de plus en plus vite.',
  'Jouer avec un bijou, ses manches ou ses cheveux.',
  'Répondre seulement « oui » ou « non » : ajoute toujours un « parce que » ou un exemple.',
];
GO.exemple = {
  question: 'Pourquoi un séisme de magnitude 7 est-il bien plus fort qu\'un séisme de magnitude 6 ?',
  spe: 'Mathématiques (logarithme), lien avec la SVT',
  plan: [
    ['Accroche', 'De 6 à 7, il n\'y a qu\'un point d\'écart. Pourtant les dégâts peuvent n\'avoir rien à voir. Notre intuition nous trompe : pourquoi ?'],
    ['Partie 1 : une échelle qui multiplie', 'Une échelle ordinaire additionne ; une échelle logarithmique multiplie. Avec le logarithme décimal, log(10ⁿ) = n : ajouter 1 à la magnitude, c\'est multiplier par 10 l\'amplitude des ondes enregistrées.'],
    ['Partie 2 : l\'énergie libérée', 'L\'énergie libérée est multipliée par 10¹·⁵, soit environ 32, à chaque point. Entre une magnitude 5 et une magnitude 7, elle est donc multipliée par 1 000.'],
    ['Réponse', 'Un point de magnitude n\'est pas « un peu plus » : c\'est environ 32 fois plus d\'énergie. Le logarithme permet de faire tenir des phénomènes minuscules et gigantesques sur une même échelle.'],
    ['Ouverture', 'On retrouve la même idée pour le pH et les décibels. Mais les dégâts dépendent aussi de la profondeur, de la distance et des constructions.'],
  ],
  jury: [
    ['Quel lien entre log et ln ?', 'log x = ln x / ln 10, pour x > 0. Les deux transforment les produits en sommes.'],
    ['Quelle propriété du logarithme utilisez-vous ?', 'log(10a) = log 10 + log a = 1 + log a : multiplier par 10, c\'est ajouter 1.'],
    ['Pourquoi ne pas utiliser une échelle normale ?', 'Les valeurs vont de très petites à des milliards de fois plus grandes : sur un axe normal, les petites seraient invisibles.'],
  ],
};
