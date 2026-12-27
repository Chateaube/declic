// =====================================================================
// 1re STMG — Management — les 12 chapitres
// Plan et vocabulaire : Objectif Bac Management 1re STMG, Hachette, éd. 2025
// (livret de révisions p. 4 à 15). Textes, exemples et cas rédigés pour DÉCLIC.
// Programme : management, classe de 1re STMG (BO spécial n° 1 du 22 janvier 2019).
// À faire relire par l'enseignant de management avant publication.
// =====================================================================
const LIVRE = "Objectif Bac Management 1re STMG, Hachette, éd. 2025";
const PROG = ["Programme de management de 1re STMG (ministère de l'Éducation nationale)", "https://education.gouv.fr/media/11465/download"];
const EDUS = ["Programmes et ressources en série STMG (Éduscol)", "https://eduscol.education.gouv.fr/5862/programmes-et-ressources-en-serie-stmg"];
const HC = (code, label) => [`${label} (vidéo ou quiz de l'éditeur, hachette-clic.fr/${code})`, `https://hachette-clic.fr/${code}`];
const CAS = '<p class="note">Cas fictif, rédigé pour l\'entraînement.</p>';
const methodeBase = (a, b) => ({
  titre: "Retenir et utiliser le chapitre",
  etapes: [
    a, b,
    ["Repérer dans un cas", "Au bac, on te donne une situation d'entreprise ou d'association : surligne les indices qui renvoient aux notions du chapitre avant de rédiger."],
    ["Justifier avec le document", "Chaque réponse = la notion + sa définition courte + un élément précis tiré du cas. Sans citation du cas, la réponse est incomplète."],
    ["Révise en te testant", "Fais le quiz et le mini-jeu sans regarder la fiche, puis relis seulement les notions ratées."],
  ],
});

const ch = [];

// ---------------------------------------------------------------- 1
ch.push({
  id: "mgt1-action-collective", subject: "management1", n: 1,
  title: "Organiser l'action collective",
  programme: "Programme de management de 1re STMG, thème 1, question 1.1 « Pourquoi est-il nécessaire d'organiser l'action collective ? ». Manuel : chapitre 1 ; livret de révisions p. 4-5.",
  duree: "Environ 1 h 30",
  intro: `<p>Un club de foot de quartier, un groupe de musique, une coopérative de vanille : dès que plusieurs personnes veulent atteindre ensemble un objectif, il faut se répartir le travail, décider et trouver des moyens. Sinon, chacun tire de son côté.</p><p>Ce premier chapitre explique comment on passe d'une simple <b>action collective</b> à une véritable <b>organisation</b>. C'est la base de tout le programme de management, en 1re comme en Terminale.</p>`,
  sections: [
    { t: "Agir ensemble pour un but commun", html: `<p class="def"><b>Une action collective</b> est menée par un groupe de personnes qui partagent un objectif commun et qui pensent l'atteindre plus facilement ensemble que seules.</p><p>Chaque membre garde aussi ses <b>intérêts individuels</b> (revenu, reconnaissance, plaisir d'agir). L'action collective fonctionne tant que ces intérêts restent compatibles avec l'<b>intérêt collectif</b>.</p>`, autrement: "Seul on va vite, ensemble on va plus loin : mais chacun vient aussi chercher quelque chose pour lui-même." },
    { t: "De l'action collective à l'organisation", html: `<p>Quand l'action dure et grandit, le groupe doit s'organiser :</p><ul><li>répartir les tâches et coordonner les membres ;</li><li>partager l'information et prendre des décisions ;</li><li>fixer des règles de fonctionnement ;</li><li>choisir un <b>cadre juridique</b> (association, entreprise…).</li></ul><p class="def"><b>Une organisation</b> est un ensemble de personnes interdépendantes qui partagent un intérêt commun et mobilisent durablement des ressources, dans un cadre juridique, pour atteindre des objectifs.</p>`, autrement: "Une organisation, c'est une action collective qui s'est structurée : des règles, des rôles, des ressources et un statut officiel." },
    { t: "Les ressources d'une organisation", html: `<div class="tbl"><table><thead><tr><th>Ressource</th><th>Exemples</th></tr></thead><tbody><tr><td>Humaines</td><td>Salariés, bénévoles, leurs compétences</td></tr><tr><td>Financières</td><td>Apports, emprunts, ventes, subventions</td></tr><tr><td>Matérielles</td><td>Locaux, machines, véhicules</td></tr><tr><td>Immatérielles</td><td>Marque, brevets, savoir-faire, image</td></tr><tr><td>Technologiques</td><td>Logiciels, réseaux, matériel informatique</td></tr></tbody></table></div>`, autrement: "Les ressources, ce sont tous les moyens dont l'organisation dispose : des personnes, de l'argent, des objets, des choses qu'on ne touche pas (une marque) et des outils numériques." },
  ],
  defs: [
    ["Action collective", "Action concertée d'un groupe de personnes ayant un but ou un objectif commun."],
    ["Organisation", "Ensemble de personnes interdépendantes qui mobilisent durablement des ressources, dans un cadre juridique, pour atteindre des objectifs."],
    ["Intérêt individuel", "Ce que chaque membre cherche pour lui-même (revenu, reconnaissance…)."],
    ["Intérêt collectif", "Objectif partagé par l'ensemble du groupe."],
    ["Ressources", "Moyens mobilisés : humains, financiers, matériels, immatériels, technologiques."],
    ["Cadre juridique", "Statut qui donne une existence légale à l'organisation (association, société…)."],
  ],
  fiche: {
    essentiel: [
      "Une action collective réunit des personnes autour d'un objectif commun.",
      "Chaque membre garde des intérêts individuels qui doivent rester compatibles avec l'intérêt collectif.",
      "Pour durer, l'action collective s'organise : répartition des tâches, coordination, information, décisions, règles.",
      "Elle devient une organisation quand elle adopte un cadre juridique et mobilise durablement des ressources.",
      "Cinq types de ressources : humaines, financières, matérielles, immatérielles, technologiques.",
    ],
    retenir: "Une organisation, c'est une action collective structurée : un but commun, des règles, des ressources et un cadre juridique.",
    pieges: ["Une action collective n'a pas forcément de statut juridique ; une organisation, oui.", "Une marque ou un savoir-faire sont des ressources immatérielles, pas matérielles."],
  },
  mind: [
    { t: "Action collective", items: ["Objectif commun", "Intérêts individuels", "Intérêt collectif"] },
    { t: "S'organiser", items: ["Répartir les tâches", "Coordonner", "Informer", "Décider", "Règles de fonctionnement"] },
    { t: "Organisation", items: ["Personnes interdépendantes", "Durée", "Cadre juridique"] },
    { t: "Ressources", items: ["Humaines", "Financières", "Matérielles", "Immatérielles", "Technologiques"] },
  ],
  schema: { kind: "flow", titre: "De l'idée à l'organisation", consigne: "Clique sur chaque étape pour voir ce qui change.", steps: [
    { t: "Une idée", sub: "un besoin", d: "Quelques personnes partagent un même objectif : nettoyer une plage, créer un groupe de musique, vendre un produit." },
    { t: "Action collective", sub: "agir ensemble", d: "Elles agissent ensemble parce qu'elles atteignent mieux leur objectif à plusieurs. Chacun garde ses intérêts individuels." },
    { t: "Coordination", sub: "qui fait quoi ?", d: "L'action grandit : il faut répartir les tâches, partager l'information et prendre des décisions." },
    { t: "Règles", sub: "fonctionner durablement", d: "Le groupe fixe des règles de fonctionnement pour que l'action aboutisse et dure." },
    { t: "Organisation", sub: "cadre juridique", d: "Le groupe adopte un statut (association, société) et mobilise durablement des ressources." },
  ] },
  quiz: [
    { q: "Ce qui caractérise d'abord une action collective, c'est…", o: ["un objectif commun à plusieurs personnes", "un cadre juridique obligatoire", "la recherche de profit"], a: 0, e: "Le cadre juridique arrive quand l'action collective devient une organisation." },
    { q: "Une marque connue est une ressource…", o: ["matérielle", "immatérielle", "financière"], a: 1, e: "Elle ne se touche pas mais elle a de la valeur : c'est une ressource immatérielle." },
    { q: "Pourquoi fixer des règles de fonctionnement ?", o: ["Pour coordonner les membres et faire aboutir les actions", "Pour payer moins d'impôts", "Ce n'est jamais utile"], a: 0, e: "Les règles permettent de répartir le travail et de décider ensemble." },
    { q: "Un salarié travaille aussi pour son salaire. C'est un…", o: ["intérêt collectif", "intérêt individuel"], a: 1, e: "Le salaire est un intérêt individuel, qui doit rester compatible avec l'objectif commun." },
    { q: "Qu'est-ce qui transforme une action collective en organisation ?", o: ["Le nombre de membres", "La structuration durable avec un cadre juridique", "La présence d'un chef"], a: 1, e: "Règles, ressources mobilisées durablement et statut juridique : c'est ce qui fait une organisation." },
  ],
  game: { kind: "classify", titre: "Quelle ressource ?", consigne: "Classe chaque élément dans le bon type de ressource.", cats: ["Humaine", "Financière", "Matérielle", "Immatérielle"], items: [
    ["Les 15 bénévoles de l'association", 0, "Des personnes et leurs compétences : ressource humaine."],
    ["Un prêt bancaire de 5 000 €", 1, "De l'argent emprunté : ressource financière."],
    ["Le camion de livraison", 2, "Un bien physique : ressource matérielle."],
    ["La marque connue dans toute la région", 3, "Elle ne se touche pas mais elle a de la valeur : ressource immatérielle."],
    ["Une subvention de la commune", 1, "Une aide en argent : ressource financière."],
    ["Le savoir-faire unique du chef cuisinier", 3, "Un savoir-faire est une ressource immatérielle (même s'il est porté par une personne)."],
    ["Les locaux de l'atelier", 2, "Un bâtiment : ressource matérielle."],
    ["Le comptable recruté en septembre", 0, "Une personne : ressource humaine."],
  ] },
  bac: { titre: "Mini-cas : le collectif de la plage", duree: "20 minutes",
    contexte: `<p>Cinq étudiants de Toamasina nettoient chaque samedi la plage du boulevard Joffre. Le projet attire 40 volontaires. Ils veulent maintenant acheter du matériel, demander une subvention à la commune et organiser des ateliers dans les écoles.</p>${CAS}`,
    questions: ["Montrez qu'il s'agit au départ d'une action collective.", "Expliquez pourquoi le groupe a intérêt à devenir une organisation, et sous quel cadre juridique.", "Identifiez les ressources dont il aura besoin."],
    corrige: ["Plusieurs personnes poursuivent un objectif commun (une plage propre) qu'elles atteignent mieux ensemble.", "Le projet grandit : il faut répartir les tâches, gérer de l'argent, signer avec la commune. Le statut d'association donne une existence juridique, permet de recevoir une subvention et d'avoir un compte bancaire.", "Humaines : les volontaires ; financières : la subvention ; matérielles : gants, sacs, brouettes ; immatérielles : la notoriété du collectif."] },
  methode: methodeBase(["Action ou organisation ?", "Cherche dans le cas : y a-t-il des règles, un statut, des ressources durables ? Si oui, c'est une organisation."], ["Les 5 ressources", "Humaines, financières, matérielles, immatérielles, technologiques : classe chaque moyen cité dans le cas."]),
  ressources: [[`${LIVRE}, chapitre 1 ; livret de révisions p. 4-5`, ""], HC("25mrev01", "Rencontre avec le plus jeune chef d'entreprise de France"), HC("25mrev02", "Autoévaluation des chapitres 1 et 2"), PROG, EDUS],
});

// ---------------------------------------------------------------- 2
ch.push({
  id: "mgt1-diversite", subject: "management1", n: 2,
  title: "Appréhender la diversité des organisations",
  programme: "Programme de management de 1re STMG, thème 1, question 1.2 « Comment appréhender la diversité des organisations ? ». Manuel : chapitre 2 ; livret de révisions p. 4-5.",
  duree: "Environ 1 h 30",
  intro: `<p>Une banque, l'hôpital de ta ville, une ONG qui construit des puits : ce sont toutes des organisations, mais elles ne poursuivent pas le même but et ne se financent pas de la même façon.</p><p>Ce chapitre te donne une <b>grille de critères</b> pour caractériser n'importe quelle organisation. C'est la première question de presque toutes les études de cas du bac.</p>`,
  sections: [
    { t: "Trois grandes familles", html: `<div class="tbl"><table><thead><tr><th></th><th>Entreprise privée</th><th>Organisation publique</th><th>Société civile</th></tr></thead><tbody><tr><td>Finalité</td><td>Lucrative : faire du profit</td><td>Intérêt général</td><td>Non lucrative : défendre une cause, rendre service</td></tr><tr><td>Production</td><td>Marchande</td><td>Surtout non marchande</td><td>Marchande ou non</td></tr><tr><td>Financement</td><td>Ventes, apports, emprunts</td><td>Impôts, taxes</td><td>Cotisations, dons, subventions</td></tr><tr><td>Exemples</td><td>Une banque, un hôtel</td><td>Une mairie, un hôpital public</td><td>Une association, une ONG, un syndicat, une fondation</td></tr></tbody></table></div>`, autrement: "Il y a ceux qui cherchent à gagner de l'argent (entreprises), ceux qui servent tout le monde avec l'argent public (État, communes) et ceux qui défendent une cause (associations)." },
    { t: "Les critères pour caractériser une organisation", html: `<ul><li><b>Type</b> : entreprise, organisation publique, organisation de la société civile.</li><li><b>Finalité</b> : lucrative ou non.</li><li><b>Secteur public ou privé</b>.</li><li><b>Type de production</b> : biens ou services, marchands ou non marchands.</li><li><b>Secteur d'activité</b> : primaire, secondaire, tertiaire.</li><li><b>Taille</b> et <b>champ d'action géographique</b> : local, national, international.</li><li><b>Ressources</b> mobilisées et <b>forme juridique</b>.</li></ul>`, autrement: "Pour décrire une organisation, pose-toi toujours les mêmes questions : qui est-elle, pourquoi existe-t-elle, que produit-elle, où, avec quelle taille et quels moyens ?" },
    { t: "Marchand ou non marchand ?", html: `<p class="def">Un bien ou service est <b>marchand</b> quand il est vendu à un prix qui couvre au moins son coût de production. Il est <b>non marchand</b> quand il est gratuit ou vendu à un prix très inférieur à son coût.</p><p>Public et privé travaillent parfois ensemble : c'est le <b>partenariat public-privé</b>.</p>`, autrement: "Marchand = on le vend pour le payer. Non marchand = c'est gratuit ou presque, quelqu'un d'autre (souvent l'impôt) paie le reste." },
  ],
  defs: [
    ["Finalité", "But ultime ou raison d'être d'une organisation : lucrative (profit) ou non lucrative."],
    ["Bien ou service marchand", "Bien ou service vendu à un prix qui couvre au moins son coût de production."],
    ["Non marchand", "Gratuit ou vendu à un prix très inférieur à son coût de production."],
    ["Organisation publique", "Organisation qui dépend de l'État ou d'une collectivité et poursuit l'intérêt général."],
    ["Société civile", "Associations, ONG, syndicats, fondations : organisations privées à but non lucratif."],
    ["Partenariat public-privé", "Contrat par lequel une personne publique confie un projet à une entreprise privée."],
  ],
  fiche: {
    essentiel: [
      "Trois familles : entreprises privées, organisations publiques, organisations de la société civile.",
      "Finalité lucrative pour l'entreprise, intérêt général pour le public, non lucrative pour la société civile.",
      "Critères de caractérisation : type, finalité, statut public ou privé, production, secteur, taille, zone géographique, ressources, forme juridique.",
      "Marchand : prix qui couvre au moins le coût. Non marchand : gratuit ou presque.",
    ],
    retenir: "Pour caractériser une organisation, on regarde sa finalité, sa production, son statut, son secteur, sa taille, sa zone d'action et ses ressources.",
    pieges: ["Une association peut vendre des produits : elle reste non lucrative si les bénéfices servent sa cause.", "Public ne veut pas toujours dire gratuit : un musée public peut avoir une entrée payante."],
  },
  mind: [
    { t: "Entreprise privée", items: ["Finalité lucrative", "Production marchande", "Financée par les ventes"] },
    { t: "Organisation publique", items: ["Intérêt général", "Surtout non marchande", "Financée par l'impôt"] },
    { t: "Société civile", items: ["Non lucrative", "Associations, ONG, syndicats", "Cotisations, dons, subventions"] },
    { t: "Critères", items: ["Type", "Finalité", "Production", "Secteur", "Taille", "Zone géographique", "Ressources"] },
  ],
  schema: { kind: "flow", titre: "Caractériser une organisation en 5 questions", consigne: "Clique sur chaque question pour voir comment y répondre.", steps: [
    { t: "Qui est-elle ?", sub: "type", d: "Entreprise privée, organisation publique ou organisation de la société civile ? Regarde son statut et qui la dirige." },
    { t: "Pourquoi ?", sub: "finalité", d: "Lucrative (faire du profit) ou non lucrative (intérêt général, défense d'une cause) ?" },
    { t: "Que produit-elle ?", sub: "production", d: "Des biens ou des services ? Marchands (vendus) ou non marchands (gratuits ou presque) ?" },
    { t: "Où et combien ?", sub: "taille, zone", d: "Nombre de salariés, chiffre d'affaires, champ d'action local, national ou international." },
    { t: "Avec quoi ?", sub: "ressources", d: "Ressources humaines, financières, matérielles, immatérielles et technologiques ; origine du financement." },
  ] },
  quiz: [
    { q: "Une association humanitaire fait partie…", o: ["des entreprises privées", "des organisations publiques", "des organisations de la société civile"], a: 2, e: "Associations, ONG, syndicats et fondations forment la société civile." },
    { q: "La finalité d'une entreprise privée est…", o: ["lucrative", "non lucrative"], a: 0, e: "Elle cherche à réaliser des bénéfices." },
    { q: "L'école publique, gratuite, produit un service…", o: ["marchand", "non marchand"], a: 1, e: "Il est fourni gratuitement : production non marchande, financée par l'impôt." },
    { q: "Comment se financent surtout les organisations publiques ?", o: ["Par les ventes", "Par les impôts et taxes", "Par les dons"], a: 1, e: "Les prélèvements obligatoires financent l'essentiel de l'action publique." },
    { q: "Une banque appartient au secteur…", o: ["primaire", "secondaire", "tertiaire"], a: 2, e: "Elle produit des services : secteur tertiaire." },
  ],
  game: { kind: "classify", titre: "Quelle famille d'organisation ?", consigne: "Classe chaque organisation dans sa famille.", cats: ["Entreprise privée", "Organisation publique", "Société civile"], items: [
    ["Un hôtel-restaurant de Foulpointe", 0, "Il vend ses services pour faire du profit."],
    ["Le centre hospitalier public de Toamasina", 1, "Il dépend de l'État et sert l'intérêt général."],
    ["Une ONG qui construit des puits", 2, "Organisation privée, non lucrative, qui défend une cause."],
    ["La mairie", 1, "Collectivité territoriale : organisation publique."],
    ["Une société de transport de conteneurs", 0, "Activité marchande à but lucratif."],
    ["Un syndicat de salariés", 2, "Il défend les intérêts de ses membres, sans but lucratif."],
    ["Un lycée public", 1, "Service public d'éducation, financé par l'État."],
    ["Une fondation qui finance des bourses d'études", 2, "Organisation privée à but non lucratif."],
  ] },
  bac: { titre: "Mini-cas : trois organisations de Toamasina", duree: "20 minutes",
    contexte: `<p>Une société de transport de conteneurs qui emploie 300 salariés ; le centre hospitalier public de la ville ; une association de parents qui gère une bibliothèque gratuite.</p>${CAS}`,
    questions: ["Classez ces organisations dans les trois grandes familles.", "Comparez-les selon deux critères de votre choix."],
    corrige: ["Société de transport : entreprise privée. Centre hospitalier : organisation publique. Association : organisation de la société civile.", "Finalité : lucrative pour la société de transport, non lucrative pour les deux autres. Financement : ventes de services pour la société, impôts pour l'hôpital, cotisations, dons et subventions pour l'association."] },
  methode: methodeBase(["La grille de caractérisation", "Apprends les critères dans l'ordre (type, finalité, production, secteur, taille, zone, ressources) et utilise-la en tableau dans tes copies."], ["Toujours un indice du cas", "Pour chaque critère, cite un mot ou un chiffre du document : « 300 salariés », « bibliothèque gratuite »…"]),
  ressources: [[`${LIVRE}, chapitre 2 ; livret de révisions p. 4-5`, ""], HC("25mrev01", "Rencontre avec le plus jeune chef d'entreprise de France"), HC("25mrev02", "Autoévaluation des chapitres 1 et 2"), PROG, EDUS],
});

// ---------------------------------------------------------------- 3
ch.push({
  id: "mgt1-management", subject: "management1", n: 3,
  title: "Le management des organisations",
  programme: "Programme de management de 1re STMG, thème 1, question 1.3 « Qu'est-ce que le management des organisations ? ». Manuel : chapitre 3 ; livret de révisions p. 6-7.",
  duree: "Environ 2 h",
  intro: `<p>Qui décide d'ouvrir une nouvelle boutique ? Qui organise le planning de la semaine ? Qui vérifie que les objectifs sont atteints ? Toutes ces actions relèvent du <b>management</b>.</p><p>Ce chapitre présente les 4 fonctions du management et la différence entre décisions stratégiques et opérationnelles : deux notions qui reviennent dans presque tous les sujets de Terminale.</p>`,
  sections: [
    { t: "Qu'est-ce que le management ?", html: `<p class="def"><b>Le management</b>, c'est conduire une action collective organisée et mettre en œuvre des moyens humains et matériels pour atteindre les objectifs fixés par l'organisation.</p><p>Il ne concerne pas que le patron : il s'exerce à tous les niveaux, du directeur général au chef d'équipe.</p>`, autrement: "Manager, c'est faire avancer un groupe vers un but en utilisant au mieux les personnes et les moyens disponibles." },
    { t: "Les 4 fonctions du management", html: `<div class="steps four"><div>Fixer<span>les objectifs</span></div><div>Organiser<span>déterminer les moyens à mettre en œuvre</span></div><div>Mobiliser et animer<span>diriger les équipes</span></div><div>Évaluer<span>les actions et les résultats</span></div></div>`, autrement: "Où va-t-on ? Avec quoi ? Avec qui ? Est-ce qu'on y est arrivé ? Ce sont les 4 questions du manager." },
    { t: "Décisions stratégiques et opérationnelles", html: `<div class="tbl"><table><thead><tr><th></th><th>Stratégiques</th><th>Opérationnelles</th></tr></thead><tbody><tr><td>Qui décide ?</td><td>Les dirigeants</td><td>Le management intermédiaire : responsables de site, chefs de service</td></tr><tr><td>Horizon</td><td>Long terme</td><td>Court terme</td></tr><tr><td>Investissement</td><td>Important</td><td>Faible</td></tr><tr><td>Réversibilité</td><td>Difficile à annuler</td><td>Plus facile à corriger ; met en œuvre la stratégie</td></tr><tr><td>Exemple</td><td>Ouvrir une nouvelle usine</td><td>Organiser le planning de la semaine</td></tr></tbody></table></div><p>Le <b>management stratégique</b> fixe les grandes orientations ; le <b>management opérationnel</b> assure le fonctionnement courant.</p>`, autrement: "Stratégique : une grosse décision du patron qui engage l'avenir. Opérationnel : les petites décisions du quotidien, faciles à changer." },
    { t: "Management privé, management public", html: `<p>Une entreprise cherche le profit et la pérennité face à la concurrence. Une organisation publique sert l'<b>intérêt général</b>, avec un budget public et des règles strictes. Les organisations publiques reprennent aussi des méthodes du privé : objectifs chiffrés, indicateurs de performance.</p>`, autrement: "Le privé gère pour gagner de l'argent et durer ; le public gère l'argent de tous pour rendre service à tous." },
    { t: "Évaluer l'efficacité du management", html: `<p><b>Efficacité</b> : les objectifs sont-ils atteints ? <b>Efficience</b> : sont-ils atteints avec le moins de ressources possible ? On les mesure avec des <b>indicateurs</b> : chiffre d'affaires, part de marché, satisfaction des clients, absentéisme…</p>`, autrement: "Efficace : j'ai réussi. Efficient : j'ai réussi sans gaspiller." },
  ],
  defs: [
    ["Management", "Conduite d'actions collectives et mise en œuvre de moyens dans le but d'atteindre les objectifs fixés par l'organisation."],
    ["Management stratégique", "Décisions de la direction générale, à long terme, qui engagent des moyens importants et sont difficiles à annuler."],
    ["Management opérationnel", "Décisions des managers de terrain qui assurent le fonctionnement courant de l'organisation."],
    ["Efficacité", "Capacité à atteindre les objectifs fixés."],
    ["Efficience", "Capacité à atteindre les objectifs avec le moins de ressources possible."],
    ["Indicateur", "Critère, chiffré ou non, qui permet de mesurer un résultat."],
  ],
  fiche: {
    essentiel: [
      "Le management conduit l'action collective et met en œuvre les moyens pour atteindre les objectifs.",
      "4 fonctions : fixer les objectifs, organiser, mobiliser et animer, évaluer.",
      "Décisions stratégiques : dirigeants, long terme, investissement important, difficilement réversibles.",
      "Décisions opérationnelles : management intermédiaire, court terme, faible investissement, plus facilement réversibles.",
      "Le management public sert l'intérêt général sous contraintes budgétaires et réglementaires.",
      "Efficacité = objectifs atteints ; efficience = objectifs atteints avec le moins de ressources.",
    ],
    retenir: "Manager, c'est fixer des objectifs, organiser les moyens, mobiliser et animer les équipes puis évaluer les résultats, à long terme (stratégique) comme au quotidien (opérationnel).",
    pieges: ["Ne confonds pas efficacité et efficience : on peut être efficace sans être efficient.", "Une décision n'est pas stratégique parce qu'elle est importante pour un salarié, mais parce qu'elle engage toute l'organisation à long terme."],
  },
  mind: [
    { t: "Définition", items: ["Action collective organisée", "Moyens humains et matériels", "Objectifs fixés"] },
    { t: "4 fonctions", items: ["Fixer", "Organiser", "Mobiliser et animer", "Évaluer"] },
    { t: "Décisions", items: ["Stratégiques : long terme", "Opérationnelles : court terme"] },
    { t: "Privé / public", items: ["Profit, concurrence", "Intérêt général, budget public"] },
    { t: "Évaluation", items: ["Efficacité", "Efficience", "Indicateurs"] },
  ],
  schema: { kind: "flow", titre: "Le cycle du management", consigne: "Clique sur chaque fonction pour voir un exemple dans une boulangerie.", steps: [
    { t: "Fixer", sub: "les objectifs", d: "La gérante décide d'augmenter les ventes de 15 % en un an." },
    { t: "Organiser", sub: "les moyens", d: "Elle prévoit un nouveau four, une nouvelle gamme de pains et un vendeur de plus le samedi." },
    { t: "Mobiliser et animer", sub: "les équipes", d: "Elle explique le projet à l'équipe, motive, répartit les rôles et délègue le planning au chef boulanger." },
    { t: "Évaluer", sub: "les résultats", d: "En fin d'année, elle compare les ventes réalisées à l'objectif et corrige si besoin : le cycle recommence." },
  ] },
  quiz: [
    { q: "Quelles sont les 4 fonctions du management ?", o: ["Fixer, organiser, mobiliser et animer, évaluer", "Acheter, produire, vendre, encaisser", "Recruter, former, payer, licencier"], a: 0, e: "Ce sont les 4 fonctions retenues par ton manuel." },
    { q: "« Ouvrir un deuxième magasin à Antananarivo dans trois ans » est une décision…", o: ["opérationnelle", "stratégique"], a: 1, e: "Long terme, investissement important, difficile à annuler : décision stratégique." },
    { q: "« Organiser le planning des vendeurs de la semaine prochaine » est une décision…", o: ["stratégique", "opérationnelle"], a: 1, e: "Court terme, faible investissement, facile à corriger." },
    { q: "Qui prend surtout les décisions opérationnelles ?", o: ["Les dirigeants", "Le management intermédiaire"], a: 1, e: "Responsables de site et chefs de service gèrent le fonctionnement courant." },
    { q: "Une organisation est efficace quand…", o: ["elle atteint ses objectifs", "elle dépense le moins possible"], a: 0, e: "Atteindre ses objectifs avec le moins de moyens possible, c'est l'efficience." },
    { q: "Comparer les ventes réalisées aux ventes prévues relève de la fonction…", o: ["organiser", "évaluer"], a: 1, e: "Évaluer, c'est mesurer les résultats et les comparer aux objectifs." },
  ],
  game: { kind: "classify", titre: "Stratégique ou opérationnel ?", consigne: "Classe chaque décision.", cats: ["Stratégique", "Opérationnelle"], items: [
    ["Construire une nouvelle usine de conserves", 0, "Long terme, investissement très important, difficile à annuler."],
    ["Commander la farine de la semaine", 1, "Court terme, gestion courante."],
    ["Racheter un concurrent", 0, "Engage toute l'entreprise sur le long terme."],
    ["Remplacer un vendeur absent aujourd'hui", 1, "Décision immédiate, facilement réversible."],
    ["Se lancer à l'export vers La Réunion", 0, "Nouvelle orientation durable de l'entreprise."],
    ["Fixer les horaires d'ouverture pendant les vacances", 1, "Court terme, décidé par le responsable du magasin."],
    ["Lancer une nouvelle gamme de produits bio", 0, "Investissement important qui engage l'avenir."],
    ["Organiser l'inventaire de fin de mois", 1, "Tâche courante, à court terme."],
  ] },
  bac: { titre: "Mini-cas : la boulangerie Mamy Pain", duree: "30 minutes",
    contexte: `<p>Mme Rasoa dirige une boulangerie de 12 salariés à Toamasina. Elle s'est fixé +15 % de ventes en un an, a décidé d'ouvrir un point de vente près du port d'ici 2028 et de lancer une gamme de pains complets. Chaque lundi, son chef boulanger fait le planning et commande la farine. En fin d'année, les ventes ont augmenté de 18 %, mais les heures supplémentaires ont doublé.</p>${CAS}`,
    questions: ["Montrez que Mme Rasoa exerce plusieurs fonctions du management.", "Classez les décisions en stratégiques et opérationnelles, en justifiant.", "Le management a-t-il été efficace ? efficient ?"],
    corrige: ["Fixer : +15 % de ventes. Organiser : nouveau point de vente, nouvelle gamme. Évaluer : elle mesure les ventes. Mobiliser et animer : déléguée en partie au chef boulanger.", "Stratégiques : point de vente, nouvelle gamme (long terme, investissement, dirigeante). Opérationnelles : planning et commandes (court terme, chef boulanger, faciles à corriger).", "Efficace : +18 % pour un objectif de +15 %. Efficience discutable : les heures supplémentaires ont doublé, le résultat a demandé plus de moyens."] },
  methode: methodeBase(["Les 4 verbes", "Fixer, Organiser, Mobiliser-animer, Évaluer : retrouve un exemple de chacun dans le cas avant de répondre."], ["Les 4 critères d'une décision", "Qui décide ? Quel horizon ? Quel investissement ? Réversible ou non ? Réponds aux 4 pour classer une décision."]),
  ressources: [[`${LIVRE}, chapitre 3 ; livret de révisions p. 6-7`, ""], HC("25mrev03", "La mission du manager : rôle et devoirs"), HC("25mrev04", "Les rôles du manager selon Henry Mintzberg"), HC("25mrev05", "Autoévaluation des chapitres 3 et 4"), PROG, EDUS],
});

// ---------------------------------------------------------------- 4
ch.push({
  id: "mgt1-environnement", subject: "management1", n: 4,
  title: "Répondre aux changements de l'environnement par le management",
  programme: "Programme de management de 1re STMG, thème 1, question 1.4 « Comment le management permet-il de répondre aux changements de l'environnement ? ». Manuel : chapitre 4 ; livret de révisions p. 6-7.",
  duree: "Environ 2 h",
  intro: `<p>Les salariés veulent de meilleurs salaires, les actionnaires plus de dividendes, les clients des prix bas, les riverains moins de pollution. Et pendant ce temps, le numérique et l'écologie changent les règles du jeu.</p><p>Ce chapitre montre comment le manager <b>arbitre</b> entre ces attentes et <b>adapte</b> l'organisation à son environnement.</p>`,
  sections: [
    { t: "L'organisation, un système complexe", html: `<p>Une organisation est un <b>système complexe</b> : elle décide en tenant compte des intérêts, souvent opposés, de ses <b>parties prenantes</b>, et elle subit des facteurs internes et externes.</p><div class="tbl"><table><thead><tr><th>Parties prenantes internes</th><th>Parties prenantes externes</th></tr></thead><tbody><tr><td>Dirigeants, salariés, actionnaires ou associés, représentants du personnel</td><td>Clients, fournisseurs, banques, concurrents, État, collectivités, associations, riverains</td></tr></tbody></table></div>`, autrement: "Beaucoup de monde a son mot à dire sur ce que fait l'organisation, et tous ne veulent pas la même chose." },
    { t: "La régulation managériale", html: `<p class="def"><b>La régulation managériale</b> consiste à rechercher l'équilibre et la stabilité de l'organisation en arbitrant entre les intérêts des parties prenantes, tout en protégeant ses propres intérêts.</p><p>Exemple : les salariés veulent des hausses de salaire, les actionnaires des dividendes, les clients des prix bas. Le manager cherche un compromis.</p>`, autrement: "Le manager joue l'arbitre : il essaie de contenter chacun suffisamment pour que l'organisation reste stable." },
    { t: "S'adapter aux changements de l'environnement", html: `<ul><li><b>Transformation numérique</b> : vente en ligne, télétravail, données, réseaux sociaux.</li><li><b>Mutations écologiques</b> : réduire les déchets et l'énergie, respecter de nouvelles lois.</li><li>Le manager tient aussi compte des <b>facteurs internes</b> : histoire, taille, culture, système d'information.</li></ul><p class="def"><b>La RSE</b> (responsabilité sociétale des entreprises) : l'entreprise prend en compte volontairement les conséquences sociales, environnementales et économiques de son activité.</p>`, autrement: "Le monde change (numérique, climat) : l'organisation doit changer avec lui, et la RSE est une façon de le faire de manière responsable." },
  ],
  defs: [
    ["Partie prenante", "Individu ou groupe qui peut affecter ou être affecté par la réalisation des objectifs de l'organisation ; interne ou externe."],
    ["Système complexe", "Organisation dont le fonctionnement dépend de nombreux acteurs et facteurs qui interagissent."],
    ["Régulation managériale", "Arbitrage entre les intérêts des parties prenantes pour assurer équilibre et stabilité."],
    ["RSE", "Responsabilité sociétale des entreprises : prise en compte des enjeux sociaux, environnementaux et économiques de l'activité."],
    ["Transformation numérique", "Intégration des technologies numériques dans toutes les activités de l'organisation."],
  ],
  fiche: {
    essentiel: [
      "L'organisation est un système complexe soumis à des facteurs internes et externes.",
      "Parties prenantes internes (dirigeants, salariés, actionnaires) et externes (clients, fournisseurs, État, riverains…).",
      "Leurs intérêts divergent : la régulation managériale cherche l'équilibre et la stabilité.",
      "Changements majeurs : transformation numérique, mutations écologiques.",
      "Facteurs internes à prendre en compte : histoire, taille, culture, système d'information.",
      "La RSE intègre les enjeux sociaux, environnementaux et économiques.",
    ],
    retenir: "Le manager arbitre entre des parties prenantes aux intérêts divergents et adapte l'organisation au numérique et aux enjeux écologiques, notamment par la RSE.",
    pieges: ["Les actionnaires sont des parties prenantes internes (ils détiennent l'entreprise), même s'ils n'y travaillent pas.", "La régulation ne supprime pas tous les conflits : elle cherche un équilibre acceptable."],
  },
  mind: [
    { t: "Système complexe", items: ["Facteurs internes", "Facteurs externes", "Interactions"] },
    { t: "Parties prenantes", items: ["Internes : salariés, dirigeants, actionnaires", "Externes : clients, fournisseurs, État, riverains"] },
    { t: "Régulation", items: ["Arbitrer", "Équilibre", "Stabilité"] },
    { t: "Changements", items: ["Numérique", "Écologie", "RSE"] },
  ],
  schema: { kind: "flow", titre: "Face à un changement : la démarche du manager", consigne: "Clique sur chaque étape.", steps: [
    { t: "Repérer", sub: "le changement", d: "Une nouvelle loi environnementale, l'arrivée d'une application concurrente, une demande des clients." },
    { t: "Identifier", sub: "les parties prenantes", d: "Qui est concerné ? Salariés, clients, riverains, actionnaires, collectivité…" },
    { t: "Mesurer", sub: "les intérêts", d: "Que veut chacun ? Où sont les conflits possibles ?" },
    { t: "Arbitrer", sub: "régulation", d: "Chercher un compromis qui garde l'organisation stable tout en protégeant ses intérêts." },
    { t: "Adapter", sub: "agir", d: "Investir dans le numérique, réduire les déchets, lancer une démarche RSE, communiquer." },
  ] },
  quiz: [
    { q: "Un fournisseur est une partie prenante…", o: ["interne", "externe"], a: 1, e: "Il est extérieur à l'organisation mais concerné par ses décisions." },
    { q: "La régulation managériale consiste à…", o: ["supprimer tous les conflits", "arbitrer entre les intérêts des parties prenantes pour garder l'équilibre", "obéir aux actionnaires"], a: 1, e: "Le manager cherche un équilibre stable, pas l'absence totale de conflits." },
    { q: "Quels sont les trois domaines de la RSE ?", o: ["Social, environnemental, économique", "Prix, produit, publicité", "National, européen, mondial"], a: 0, e: "Ce sont les trois piliers du développement durable." },
    { q: "Pourquoi dit-on que l'organisation est un système complexe ?", o: ["Parce qu'elle a beaucoup de salariés", "Parce qu'elle dépend de nombreux acteurs et facteurs qui interagissent"], a: 1, e: "Beaucoup d'acteurs aux intérêts différents et des facteurs internes et externes qui s'influencent." },
    { q: "La culture d'une organisation est un facteur…", o: ["interne", "externe"], a: 0, e: "Histoire, taille, culture, système d'information : facteurs internes." },
  ],
  game: { kind: "classify", titre: "Interne ou externe ?", consigne: "Classe chaque partie prenante.", cats: ["Partie prenante interne", "Partie prenante externe"], items: [
    ["Les salariés de l'usine", 0, "Ils travaillent dans l'organisation."],
    ["Les clients européens", 1, "Ils achètent, mais sont extérieurs à l'organisation."],
    ["Les actionnaires", 0, "Ils détiennent l'entreprise."],
    ["La commune où se trouve l'usine", 1, "Collectivité extérieure, concernée par l'activité."],
    ["Le directeur général", 0, "Il dirige l'organisation."],
    ["La banque qui a prêté l'argent", 1, "Partenaire financier extérieur."],
    ["Les riverains de l'usine", 1, "Ils subissent les effets de l'activité sans en faire partie."],
    ["Les délégués du personnel", 0, "Ils représentent les salariés à l'intérieur de l'organisation."],
  ] },
  bac: { titre: "Mini-cas : l'usine de conserves de litchis", duree: "25 minutes",
    contexte: `<p>Une usine de conserves de litchis près de Toamasina veut doubler sa production. Les salariés demandent une hausse des salaires, les riverains se plaignent des rejets d'eau dans la rivière, les clients européens exigent désormais des preuves d'une production responsable.</p>${CAS}`,
    questions: ["Distinguez les parties prenantes internes et externes et leurs intérêts.", "Montrez que l'entreprise doit pratiquer une régulation managériale.", "Proposez deux actions de RSE adaptées."],
    corrige: ["Internes : salariés (salaires), dirigeants (croissance). Externes : riverains (environnement propre), clients européens (garanties de production responsable).", "Les intérêts divergent (augmenter la production, les salaires, protéger la rivière) : le manager doit arbitrer pour garder l'équilibre et la stabilité de l'usine.", "Par exemple : installer une station de traitement des eaux ; améliorer les conditions de travail ou les salaires ; obtenir un label de production responsable."] },
  methode: methodeBase(["Le tableau des parties prenantes", "Fais 3 colonnes : partie prenante / interne ou externe / ce qu'elle attend. Repère ensuite les conflits."], ["Les 3 piliers de la RSE", "Social, environnemental, économique : propose toujours une action par pilier."]),
  ressources: [[`${LIVRE}, chapitre 4 ; livret de révisions p. 6-7`, ""], HC("25mrev03", "La mission du manager : rôle et devoirs"), HC("25mrev05", "Autoévaluation des chapitres 3 et 4"), PROG, EDUS],
});

// ---------------------------------------------------------------- 5
ch.push({
  id: "mgt1-strategie", subject: "management1", n: 5,
  title: "La stratégie",
  programme: "Programme de management de 1re STMG, thème 2, question 2.1 « Qu'est-ce que la stratégie ? ». Manuel : chapitre 5 ; livret de révisions p. 8-9.",
  duree: "Environ 1 h 30",
  intro: `<p>Les grandes décisions d'une organisation ne s'improvisent pas. Avant d'ouvrir un magasin ou de lancer un produit, il faut analyser la situation, fixer des objectifs et choisir un chemin : c'est la <b>stratégie</b>.</p><p>Ce chapitre ouvre le thème 2 et présente la <b>démarche stratégique</b>, qui sert de plan à tous les chapitres suivants.</p>`,
  sections: [
    { t: "Définir la stratégie", html: `<p class="def"><b>La stratégie</b> est l'ensemble des décisions prises par une organisation pour atteindre ses objectifs fixés, en tenant compte de ses ressources et de son environnement.</p>`, autrement: "La stratégie, c'est le plan de route à long terme : où l'on veut aller, et par quel chemin, avec les moyens qu'on a." },
    { t: "La démarche stratégique", html: `<div class="steps four"><div>1. Diagnostic<span>interne et externe</span></div><div>2. Objectifs<span>cohérents avec le diagnostic</span></div><div>3. Choix<span>des options stratégiques</span></div><div>4. Mise en œuvre<span>puis contrôle</span></div></div><p>Le contrôle peut conduire à revoir la stratégie : la démarche est un cycle.</p>`, autrement: "On regarde où on en est, on décide où aller, on choisit comment, on le fait et on vérifie." },
    { t: "La stratégie de rupture", html: `<p>Pour se différencier, une entreprise peut changer les règles du marché avec un produit ou un service nouveau : c'est la <b>stratégie de rupture</b>. Elle peut ouvrir un marché presque sans concurrence (un « <b>océan bleu</b> »), mais elle demande de gros investissements et comporte le risque de ne pas plaire aux clients.</p>`, autrement: "Au lieu de faire un peu mieux que les autres, on invente autre chose. Ça peut rapporter gros… ou échouer." },
  ],
  defs: [
    ["Stratégie", "Ensemble des décisions prises pour atteindre les objectifs fixés, en tenant compte des ressources et de l'environnement."],
    ["Démarche stratégique", "Processus : diagnostic, fixation des objectifs, choix des moyens, mise en œuvre et contrôle de la stratégie."],
    ["Stratégie de rupture", "Innovation qui redéfinit les règles du marché."],
    ["Océan bleu", "Marché nouveau, quasiment sans concurrence."],
  ],
  fiche: {
    essentiel: [
      "La stratégie fixe les grandes orientations de l'organisation à long terme.",
      "Démarche : diagnostic → objectifs → choix → mise en œuvre et contrôle.",
      "Le contrôle peut entraîner une révision de la stratégie.",
      "La stratégie de rupture redéfinit les règles du marché (océan bleu), avec de gros risques et investissements.",
    ],
    retenir: "La stratégie fixe les grandes orientations à long terme selon une démarche : diagnostic, objectifs, choix, mise en œuvre et contrôle.",
    pieges: ["La stratégie n'est pas réservée aux entreprises : une association ou une mairie en ont une aussi.", "Le diagnostic vient avant les objectifs, pas après."],
  },
  mind: [
    { t: "Stratégie", items: ["Long terme", "Ressources", "Environnement"] },
    { t: "Démarche", items: ["Diagnostic", "Objectifs", "Choix", "Mise en œuvre", "Contrôle"] },
    { t: "Rupture", items: ["Innovation", "Océan bleu", "Risques", "Investissements"] },
  ],
  schema: { kind: "flow", titre: "La démarche stratégique", consigne: "Clique sur chaque étape.", steps: [
    { t: "Diagnostic", sub: "où en est-on ?", d: "Analyse des forces et faiblesses (interne) et des opportunités et menaces (externe)." },
    { t: "Objectifs", sub: "où veut-on aller ?", d: "Des objectifs stratégiques cohérents avec le diagnostic et la finalité de l'organisation." },
    { t: "Choix", sub: "par quel chemin ?", d: "Choix des options stratégiques : se spécialiser, se diversifier, grandir, s'allier…" },
    { t: "Mise en œuvre", sub: "agir", d: "Les décisions stratégiques sont déclinées en décisions opérationnelles." },
    { t: "Contrôle", sub: "a-t-on réussi ?", d: "Comparer les résultats aux objectifs et corriger, voire revoir la stratégie." },
  ] },
  quiz: [
    { q: "La stratégie concerne surtout…", o: ["le court terme", "le long terme"], a: 1, e: "Elle engage l'organisation durablement." },
    { q: "Quelle est la première étape de la démarche stratégique ?", o: ["Fixer les objectifs", "Réaliser le diagnostic"], a: 1, e: "On analyse d'abord la situation avant de fixer des objectifs." },
    { q: "Un « océan bleu », c'est…", o: ["un marché très concurrentiel", "un marché nouveau, presque sans concurrents"], a: 1, e: "C'est le marché ouvert par une stratégie de rupture." },
    { q: "Le principal risque d'une stratégie de rupture est…", o: ["de ne pas plaire aux clients après de gros investissements", "de payer trop peu d'impôts"], a: 0, e: "L'innovation peut échouer alors que l'investissement est déjà fait." },
  ],
  game: { kind: "classify", titre: "Quelle étape de la démarche ?", consigne: "Place chaque action dans la bonne étape.", cats: ["Diagnostic", "Objectifs", "Mise en œuvre et contrôle"], items: [
    ["Analyser les forces et faiblesses de l'entreprise", 0, "C'est le diagnostic interne."],
    ["Décider d'atteindre 20 % de part de marché en 2030", 1, "Un objectif stratégique chiffré."],
    ["Comparer les ventes réelles aux ventes prévues", 2, "C'est le contrôle."],
    ["Étudier l'arrivée d'un nouveau concurrent", 0, "Diagnostic externe : une menace."],
    ["Recruter l'équipe du nouveau magasin", 2, "Mise en œuvre de la stratégie."],
    ["Viser la première place sur le marché régional", 1, "Un objectif stratégique."],
  ] },
  bac: { titre: "Mini-cas : les taxis-motos", duree: "20 minutes",
    contexte: `<p>Une petite entreprise de taxis-motos de Toamasina perd des clients depuis l'arrivée d'une application de réservation concurrente. Le gérant veut réagir mais hésite entre baisser ses prix et lancer sa propre application.</p>${CAS}`,
    questions: ["Pourquoi le gérant doit-il suivre une démarche stratégique avant de décider ?", "Quelle option relèverait d'une stratégie de rupture ? Avec quels risques ?"],
    corrige: ["Une décision stratégique engage l'entreprise durablement : il faut d'abord analyser ses forces, ses faiblesses et son marché, puis fixer des objectifs cohérents.", "Lancer une offre nouvelle (application avec paiement mobile et suivi du trajet, par exemple) changerait les règles. Risques : coût de développement élevé, clients pas convaincus."] },
  methode: methodeBase(["La démarche en 4 temps", "Diagnostic, objectifs, choix, mise en œuvre-contrôle : récite-la et place chaque information du cas dans une étape."], ["Rupture ou simple amélioration ?", "Rupture seulement si les règles du marché changent (nouvel usage, nouvelle technologie)."]),
  ressources: [[`${LIVRE}, chapitre 5 ; livret de révisions p. 8-9`, ""], HC("25mrev06", "Autoévaluation des chapitres 5 et 6"), PROG, EDUS],
});

// ---------------------------------------------------------------- 6
ch.push({
  id: "mgt1-diagnostic", subject: "management1", n: 6,
  title: "Le diagnostic stratégique",
  programme: "Programme de management de 1re STMG, thème 2, question 2.2 « Comment élaborer le diagnostic stratégique ? ». Manuel : chapitre 6 ; livret de révisions p. 8-9.",
  duree: "Environ 2 h",
  intro: `<p>Avant de décider, il faut savoir où l'on en est. Le <b>diagnostic stratégique</b> fait le point sur l'organisation elle-même (ses forces, ses faiblesses) et sur son environnement (ses opportunités, ses menaces).</p><p>Au bac, on te demande très souvent de réaliser ce diagnostic à partir d'un cas : c'est un exercice incontournable.</p>`,
  sections: [
    { t: "La veille stratégique", html: `<p class="def"><b>La veille stratégique</b> est la démarche qui permet de surveiller en permanence l'environnement de l'organisation : concurrents, clients, technologies, lois, économie.</p>`, autrement: "Garder les yeux ouverts en permanence sur ce qui se passe autour de l'entreprise." },
    { t: "Le diagnostic interne et externe", html: `<div class="tbl"><table><thead><tr><th>Diagnostic interne</th><th>Diagnostic externe</th></tr></thead><tbody><tr><td><b>Forces</b> et <b>faiblesses</b> : ce que l'organisation sait faire et les ressources dont elle dispose (humaines, matérielles, immatérielles, financières)</td><td><b>Opportunités</b> et <b>menaces</b> : les événements favorables ou défavorables de son environnement</td></tr><tr><td>Fait ressortir les <b>compétences distinctives</b></td><td>Fait ressortir les <b>facteurs clés de succès</b></td></tr></tbody></table></div><p>On le présente souvent dans une matrice à quatre cases, appelée <b>SWOT</b> (en anglais : Strengths, Weaknesses, Opportunities, Threats).</p><p>Pour ne rien oublier dehors, passe en revue six domaines. On les appelle <b>PESTEL</b> : <b>P</b>olitique, <b>É</b>conomique, <b>S</b>ocioculturel, <b>T</b>echnologique, <b>É</b>cologique, <b>L</b>égal. Regarde aussi les acteurs proches : clients, fournisseurs, concurrents, nouveaux arrivants, produits qui pourraient remplacer le tien.</p>`, autrement: "Dedans : ce qu'on fait bien et moins bien. Dehors : ce qui peut nous aider ou nous gêner." },
    { t: "Deux notions à ne pas confondre", html: `<p><b>Compétence distinctive</b> : ce que l'organisation sait faire mieux que ses concurrents et qui est difficile à imiter.</p><p><b>Facteur clé de succès</b> : compétence ou ressource qu'il faut absolument maîtriser pour rester compétitif sur un marché (prix bas, rapidité, qualité…).</p>`, autrement: "Compétence distinctive : mon atout à moi. Facteur clé de succès : ce que tout le monde doit savoir faire pour réussir sur ce marché." },
  ],
  defs: [
    ["Veille stratégique", "Démarche qui permet de surveiller l'environnement de l'organisation."],
    ["Diagnostic interne", "Ce que l'organisation est capable de faire en termes de compétences et de ressources : forces et faiblesses."],
    ["Diagnostic externe", "Opportunités (événements favorables) et menaces (événements défavorables) de l'environnement."],
    ["Compétence distinctive", "Savoir-faire supérieur à celui des concurrents, difficile à imiter."],
    ["Facteur clé de succès", "Compétence ou ressource indispensable pour rester compétitif sur un marché."],
    ["PESTEL", "Liste de six domaines à observer dans l'environnement : politique, économique, socioculturel, technologique, écologique, légal."], ["SWOT", "Matrice qui présente forces, faiblesses, opportunités et menaces."],
  ],
  fiche: {
    essentiel: [
      "La veille stratégique surveille l'environnement en permanence.",
      "Diagnostic interne : forces et faiblesses → compétences distinctives.",
      "Diagnostic externe : opportunités et menaces → facteurs clés de succès.",
      "Les deux se présentent dans une matrice SWOT.",
    ],
    retenir: "Le diagnostic croise les forces et faiblesses internes avec les opportunités et menaces externes, pour repérer compétences distinctives et facteurs clés de succès.",
    pieges: ["Une force ou une faiblesse est toujours interne ; une opportunité ou une menace, toujours externe.", "Ne confonds pas compétence distinctive (propre à l'entreprise) et facteur clé de succès (exigé par le marché)."],
  },
  mind: [
    { t: "Veille", items: ["Concurrents", "Clients", "Technologies", "Lois"] },
    { t: "Interne", items: ["Forces", "Faiblesses", "Compétences distinctives"] },
    { t: "Externe", items: ["Opportunités", "Menaces", "Facteurs clés de succès"] },
    { t: "Outil", items: ["Matrice SWOT"] },
  ],
  schema: { kind: "flow", titre: "Construire un SWOT", consigne: "Clique sur chaque case.", steps: [
    { t: "Forces", sub: "interne +", d: "Ce que l'organisation fait bien : savoir-faire, image, ressources solides." },
    { t: "Faiblesses", sub: "interne −", d: "Ce qui lui manque ou fonctionne mal : équipements anciens, manque de trésorerie, compétences insuffisantes." },
    { t: "Opportunités", sub: "externe +", d: "Événements favorables de l'environnement : nouveau marché, nouvelle route, reprise du tourisme." },
    { t: "Menaces", sub: "externe −", d: "Événements défavorables : nouveau concurrent, nouvelle loi, crise économique." },
    { t: "Conclusion", sub: "que retenir ?", d: "Dégager les compétences distinctives et les facteurs clés de succès, base des objectifs stratégiques." },
  ] },
  quiz: [
    { q: "Un savoir-faire unique est…", o: ["une force", "une opportunité"], a: 0, e: "Il appartient à l'organisation : c'est un élément interne, donc une force." },
    { q: "L'arrivée d'un concurrent puissant est…", o: ["une faiblesse", "une menace"], a: 1, e: "C'est un événement externe défavorable." },
    { q: "Le diagnostic externe permet surtout d'identifier…", o: ["les compétences distinctives", "les facteurs clés de succès"], a: 1, e: "Les facteurs clés de succès dépendent du marché, donc de l'environnement." },
    { q: "La veille stratégique consiste à…", o: ["surveiller l'environnement en permanence", "fixer les salaires"], a: 0, e: "Elle alimente le diagnostic externe." },
    { q: "Du matériel informatique dépassé est…", o: ["une faiblesse", "une menace"], a: 0, e: "C'est interne à l'organisation." },
  ],
  game: { kind: "classify", titre: "Construis le SWOT de l'hôtel", consigne: "Classe chaque élément dans la bonne case.", cats: ["Force", "Faiblesse", "Opportunité", "Menace"], items: [
    ["Une cuisine réputée dans toute la région", 0, "Atout interne."],
    ["Des chambres anciennes et mal isolées", 1, "Point faible interne."],
    ["La reprise du tourisme dans la région", 2, "Événement externe favorable."],
    ["Deux grands hôtels ouvrent à proximité", 3, "Événement externe défavorable."],
    ["Un personnel accueillant et fidèle", 0, "Ressource humaine de qualité : force."],
    ["Une route rénovée qui raccourcit le trajet depuis Toamasina", 2, "Changement favorable de l'environnement."],
    ["Peu de trésorerie pour rénover", 1, "Ressource financière insuffisante."],
    ["Une hausse du prix de l'électricité", 3, "Changement défavorable de l'environnement."],
  ] },
  bac: { titre: "Mini-cas : l'hôtel de Foulpointe", duree: "25 minutes",
    contexte: `<p>Un hôtel familial de Foulpointe a une excellente réputation pour sa cuisine et l'accueil de ses employés, mais ses chambres sont anciennes. Le tourisme reprend dans la région, une route rénovée raccourcit le trajet depuis Toamasina, mais deux grands hôtels ouvrent à proximité.</p>${CAS}`,
    questions: ["Réalisez le diagnostic interne et externe de l'hôtel.", "Identifiez une compétence distinctive et un facteur clé de succès."],
    corrige: ["Forces : cuisine, accueil. Faiblesse : chambres anciennes. Opportunités : reprise du tourisme, route rénovée. Menace : deux nouveaux concurrents.", "Compétence distinctive : la qualité de la cuisine et de l'accueil. Facteur clé de succès sur ce marché : par exemple le confort des chambres ou le rapport qualité-prix."] },
  methode: methodeBase(["Interne ou externe ?", "Avant de classer un élément, demande-toi : l'organisation peut-elle agir directement dessus ? Oui = interne ; non = externe."], ["Le SWOT en tableau", "Toujours 4 cases, au moins 2 éléments par case, chacun tiré du cas."]),
  ressources: [[`${LIVRE}, chapitre 6 ; livret de révisions p. 8-9`, ""], HC("25mrev06", "Autoévaluation des chapitres 5 et 6"), PROG, EDUS],
});

// ---------------------------------------------------------------- 7
ch.push({
  id: "mgt1-objectifs", subject: "management1", n: 7,
  title: "Interpréter le diagnostic et le traduire en objectifs",
  programme: "Programme de management de 1re STMG, thème 2, question 2.3 « Comment interpréter le diagnostic et le traduire en objectifs ? ». Manuel : chapitre 7 ; livret de révisions p. 10-11.",
  duree: "Environ 1 h 30",
  intro: `<p>Le diagnostic est fait : et maintenant ? Il faut le transformer en <b>objectifs</b> précis. Mais ces objectifs doivent respecter la <b>finalité</b> de l'organisation, sa politique de <b>RSE</b>, et les attentes souvent contradictoires de ses parties prenantes.</p>`,
  sections: [
    { t: "Du diagnostic aux objectifs", html: `<p>Les objectifs se fixent en combinant : le <b>diagnostic</b> interne et externe, la <b>finalité</b> de l'organisation (lucrative ou non) et, le cas échéant, sa politique de <b>RSE</b>.</p><p class="def"><b>Les objectifs stratégiques</b> sont les résultats à atteindre sur le long terme, définis par la direction. Ils peuvent être <b>quantitatifs</b> (chiffrés) ou <b>qualitatifs</b>, financiers ou non.</p>`, autrement: "On part de ce qu'on a observé, de ce pour quoi on existe, et on en déduit des buts concrets, chiffrés ou non." },
    { t: "Objectifs et parties prenantes", html: `<p>Les parties prenantes internes et externes peuvent influencer ou contester les objectifs : cela crée des <b>conflits</b>. Le manager cherche alors un <b>consensus</b>, un accord qui met fin au conflit ou l'évite.</p><p>Une politique de RSE pèse aussi sur les objectifs : la performance inclut alors les facteurs humains et environnementaux.</p>`, autrement: "Tout le monde ne sera pas d'accord avec les objectifs : le manager doit trouver un terrain d'entente." },
  ],
  defs: [
    ["Objectif stratégique", "Résultat à atteindre sur le long terme, défini par la direction ; financier ou non."],
    ["Objectif quantitatif", "Objectif chiffré (part de marché, chiffre d'affaires…)."],
    ["Objectif qualitatif", "Objectif non chiffré (image, qualité de service…)."],
    ["Conflit", "Rencontre d'éléments, d'intérêts ou de points de vue qui s'opposent."],
    ["Consensus", "Accord entre personnes qui met fin à un conflit ou l'évite."],
  ],
  fiche: {
    essentiel: [
      "Objectifs = diagnostic + finalité + éventuellement RSE.",
      "Objectifs stratégiques : long terme, fixés par la direction, quantitatifs ou qualitatifs.",
      "Les parties prenantes peuvent contester les objectifs : conflits possibles.",
      "Le manager recherche un consensus.",
    ],
    retenir: "Les objectifs stratégiques découlent du diagnostic, de la finalité et de la RSE, et doivent souvent concilier des parties prenantes en conflit.",
    pieges: ["Un objectif qualitatif peut quand même être mesuré ensuite (enquête de satisfaction), mais il n'est pas formulé avec un chiffre.", "La finalité (raison d'être) n'est pas un objectif : elle oriente les objectifs."],
  },
  mind: [
    { t: "Sources des objectifs", items: ["Diagnostic", "Finalité", "RSE"] },
    { t: "Types", items: ["Quantitatifs", "Qualitatifs", "Financiers ou non"] },
    { t: "Parties prenantes", items: ["Influence", "Conflit", "Consensus"] },
  ],
  schema: { kind: "flow", titre: "Du diagnostic à l'objectif", consigne: "Clique sur chaque étape.", steps: [
    { t: "Diagnostic", sub: "SWOT", d: "Forces, faiblesses, opportunités, menaces." },
    { t: "Finalité", sub: "raison d'être", d: "Lucrative ou non lucrative : elle oriente les objectifs." },
    { t: "RSE", sub: "si elle existe", d: "Elle ajoute des objectifs sociaux et environnementaux." },
    { t: "Objectifs", sub: "fixés", d: "Quantitatifs ou qualitatifs, à long terme." },
    { t: "Parties prenantes", sub: "réactions", d: "Accord ou conflit : le manager cherche un consensus et peut ajuster." },
  ] },
  quiz: [
    { q: "« Devenir la marque préférée des jeunes » est un objectif…", o: ["quantitatif", "qualitatif"], a: 1, e: "Il n'est pas chiffré." },
    { q: "« Atteindre 10 % de part de marché en 2030 » est un objectif…", o: ["quantitatif", "qualitatif"], a: 0, e: "Il est chiffré et daté." },
    { q: "Qui définit les objectifs stratégiques ?", o: ["La direction", "Les clients"], a: 0, e: "Ils relèvent du management stratégique." },
    { q: "Un accord qui met fin à un conflit s'appelle…", o: ["un consensus", "un diagnostic"], a: 0, e: "Le consensus permet d'avancer malgré des intérêts divergents." },
  ],
  game: { kind: "classify", titre: "Quantitatif ou qualitatif ?", consigne: "Classe chaque objectif.", cats: ["Quantitatif", "Qualitatif"], items: [
    ["Augmenter le chiffre d'affaires de 10 % en 2 ans", 0, "Chiffré."],
    ["Améliorer l'image de la marque", 1, "Non chiffré."],
    ["Ouvrir 3 nouveaux points de vente d'ici 2030", 0, "Chiffré."],
    ["Être reconnu pour la qualité de son service", 1, "Non chiffré."],
    ["Réduire de 20 % les déchets de production", 0, "Chiffré."],
    ["Créer un bon climat de travail", 1, "Non chiffré."],
  ] },
  bac: { titre: "Mini-cas : la coopérative de vanille", duree: "25 minutes",
    contexte: `<p>Une coopérative de vanille de la région Sava constate que les prix mondiaux baissent, que les acheteurs exigent une vanille certifiée biologique et que ses membres manquent de formation. Les producteurs veulent avant tout augmenter leurs revenus rapidement.</p>${CAS}`,
    questions: ["Proposez deux objectifs stratégiques, l'un quantitatif et l'autre qualitatif.", "Quel conflit peut apparaître ? Comment le dépasser ?"],
    corrige: ["Quantitatif : faire certifier 60 % de la production en 4 ans. Qualitatif : être reconnue comme une coopérative de vanille responsable.", "Conflit entre revenus immédiats et coût de la certification. Consensus possible : étaler les investissements, partager les gains de la vente certifiée plus chère."] },
  methode: methodeBase(["Objectif bien rédigé", "Un verbe d'action + un résultat + une échéance (et un chiffre s'il est quantitatif)."], ["Repérer le conflit", "Cherche deux parties prenantes dont les attentes sont incompatibles, puis propose un compromis."]),
  ressources: [[`${LIVRE}, chapitre 7 ; livret de révisions p. 10-11`, ""], HC("25mrev07", "Autoévaluation des chapitres 7 et 8"), PROG, EDUS],
});

// ---------------------------------------------------------------- 8
ch.push({
  id: "mgt1-evaluer", subject: "management1", n: 8,
  title: "Évaluer les objectifs et les pratiques",
  programme: "Programme de management de 1re STMG, thème 2, question 2.4 « Comment évaluer les objectifs et les pratiques ? ». Manuel : chapitre 8 ; livret de révisions p. 10-11.",
  duree: "Environ 1 h 30",
  intro: `<p>Un objectif ne sert à rien si on ne vérifie pas qu'il est atteint. Ce chapitre présente les <b>indicateurs</b>, le <b>tableau de bord</b> et les <b>mesures correctrices</b> : les outils pour savoir si l'organisation est performante, et réagir si elle ne l'est pas.</p>`,
  sections: [
    { t: "Mesurer la performance", html: `<p class="def"><b>La performance</b> est la capacité d'une organisation à atteindre ses objectifs.</p><p>On la mesure avec des <b>indicateurs</b>, quantitatifs (chiffre d'affaires, bénéfice, part de marché, taux d'absentéisme) ou qualitatifs (satisfaction, image). Les principaux sont réunis dans un <b>tableau de bord</b>.</p>`, autrement: "Pour savoir si on a réussi, on suit quelques chiffres et avis importants, rassemblés sur une seule page." },
    { t: "Corriger si besoin", html: `<p>Si les objectifs ne sont pas atteints, l'organisation prend des <b>mesures correctrices</b> : nouvelles actions, objectifs revus, voire changement de stratégie.</p><div class="steps four"><div>Objectifs<span>fixés</span></div><div>Indicateurs<span>mesurés</span></div><div>Écarts<span>analysés</span></div><div>Mesures<span>correctrices</span></div></div>`, autrement: "Si les résultats ne suivent pas, on change quelque chose : les actions, l'objectif ou la stratégie." },
  ],
  defs: [
    ["Performance", "Capacité d'une organisation à atteindre ses objectifs."],
    ["Indicateur", "Critère qualitatif ou quantitatif qui permet de mesurer la performance et d'aider la décision."],
    ["Tableau de bord", "Document synthétique des principaux indicateurs."],
    ["Mesure correctrice", "Action qui vise à retrouver la performance : nouvelles décisions ou objectifs revus."],
  ],
  fiche: {
    essentiel: [
      "La performance = capacité à atteindre ses objectifs.",
      "Indicateurs quantitatifs (chiffrés) ou qualitatifs.",
      "Le tableau de bord réunit les principaux indicateurs.",
      "En cas d'écart : mesures correctrices (actions, objectifs revus, stratégie modifiée).",
    ],
    retenir: "On évalue les objectifs avec des indicateurs réunis dans un tableau de bord ; en cas d'écart, on prend des mesures correctrices.",
    pieges: ["Un indicateur doit être relié à un objectif précis : on ne mesure pas pour mesurer.", "La performance ne se limite pas au profit : satisfaction, climat social, environnement comptent aussi."],
  },
  mind: [
    { t: "Performance", items: ["Atteindre ses objectifs"] },
    { t: "Indicateurs", items: ["Quantitatifs", "Qualitatifs", "Tableau de bord"] },
    { t: "Réagir", items: ["Analyser les écarts", "Mesures correctrices", "Revoir la stratégie"] },
  ],
  schema: { kind: "flow", titre: "La boucle de contrôle", consigne: "Clique sur chaque étape.", steps: [
    { t: "Objectif", sub: "fixé", d: "Exemple : 200 adoptions d'animaux dans l'année pour un refuge." },
    { t: "Indicateur", sub: "choisi", d: "Nombre d'adoptions par mois, suivi dans le tableau de bord." },
    { t: "Mesure", sub: "résultat", d: "En fin d'année : 120 adoptions." },
    { t: "Écart", sub: "analysé", d: "80 adoptions manquent : pourquoi ? Moins de bénévoles, moins de dons, peu de communication." },
    { t: "Correction", sub: "agir", d: "Journées d'adoption, réseaux sociaux, recrutement de bénévoles, ou objectif revu." },
  ] },
  quiz: [
    { q: "Le tableau de bord sert à…", o: ["réunir les principaux indicateurs", "fixer les salaires"], a: 0, e: "Il permet de suivre la performance d'un coup d'œil." },
    { q: "La satisfaction des clients est un indicateur…", o: ["qualitatif", "toujours financier"], a: 0, e: "Il mesure une perception, même si on peut la noter." },
    { q: "Que fait-on si un objectif n'est pas atteint ?", o: ["On prend des mesures correctrices", "On supprime les indicateurs"], a: 0, e: "On agit pour réduire l'écart ou on revoit l'objectif." },
    { q: "La performance, c'est…", o: ["la capacité à atteindre ses objectifs", "le nombre de salariés"], a: 0, e: "C'est la définition retenue en 1re." },
  ],
  game: { kind: "classify", titre: "Quel type d'indicateur ?", consigne: "Classe chaque indicateur.", cats: ["Quantitatif", "Qualitatif"], items: [
    ["Le chiffre d'affaires mensuel", 0, "Chiffré."],
    ["L'avis des clients sur l'accueil", 1, "Perception, non chiffrée au départ."],
    ["Le taux d'absentéisme des salariés", 0, "Chiffré."],
    ["L'image de l'association dans le quartier", 1, "Perception."],
    ["Le nombre d'adoptions par mois", 0, "Chiffré."],
    ["Le climat dans l'équipe", 1, "Perception."],
  ] },
  bac: { titre: "Mini-cas : le refuge pour animaux", duree: "20 minutes",
    contexte: `<p>Un refuge pour chiens et chats d'Antananarivo s'était fixé de faire adopter 200 animaux dans l'année. Il en a fait adopter 120. Les bénévoles sont moins nombreux et les dons ont baissé.</p>${CAS}`,
    questions: ["Proposez trois indicateurs pour suivre la performance du refuge.", "Proposez deux mesures correctrices."],
    corrige: ["Nombre d'adoptions par mois, nombre de bénévoles actifs, montant des dons, taux de retour des animaux adoptés.", "Organiser des journées d'adoption, communiquer sur les réseaux sociaux, recruter des bénévoles dans les lycées, revoir l'objectif à un niveau réaliste."] },
  methode: methodeBase(["Un objectif, un indicateur", "Pour chaque objectif du cas, propose l'indicateur qui permet de vérifier s'il est atteint."], ["Écart → cause → correction", "Calcule l'écart, cherche sa cause dans le cas, propose une mesure qui agit sur cette cause."]),
  ressources: [[`${LIVRE}, chapitre 8 ; livret de révisions p. 10-11`, ""], HC("25mrev07", "Autoévaluation des chapitres 7 et 8"), PROG, EDUS],
});

// ---------------------------------------------------------------- 9
ch.push({
  id: "mgt1-options", subject: "management1", n: 9,
  title: "Les options stratégiques de l'entreprise",
  programme: "Programme de management de 1re STMG, thème 3, question 3.1 « Quelles options stratégiques pour les entreprises ? » (1re partie). Manuel : chapitre 9 ; livret de révisions p. 12-13.",
  duree: "Environ 2 h",
  intro: `<p>Se concentrer sur un seul métier ou en exercer plusieurs ? Vendre moins cher que tout le monde ou proposer quelque chose d'unique ? Tout faire soi-même ou confier certaines tâches à d'autres ? Ce sont les grandes <b>options stratégiques</b> de l'entreprise.</p>`,
  sections: [
    { t: "Stratégie globale et stratégie de domaine", html: `<p>Une entreprise découpe ses activités en <b>domaines d'activité stratégiques</b> (DAS) : des ensembles de produits qui ont les mêmes clients, les mêmes concurrents et les mêmes savoir-faire.</p><div class="tbl"><table><thead><tr><th>Stratégie globale (toute l'entreprise)</th><th>Stratégie de domaine (chaque DAS)</th></tr></thead><tbody><tr><td><b>Spécialisation</b> : se concentrer sur un seul métier.<br><b>Diversification</b> : se lancer dans de nouveaux métiers.</td><td><b>Domination par les coûts</b> : produire moins cher pour vendre moins cher.<br><b>Différenciation</b> : offrir quelque chose d'unique.<br><b>Focalisation</b> : viser un segment étroit de clients.</td></tr></tbody></table></div>`, autrement: "D'abord on décide combien de métiers on fait (un seul ou plusieurs), puis, pour chaque métier, comment on bat les concurrents (prix bas, originalité ou clientèle très ciblée)." },
    { t: "L'avantage concurrentiel", html: `<p class="def"><b>L'avantage concurrentiel</b> est la capacité d'une organisation à développer une offre différente de celle de ses concurrents, ou moins chère, afin de mieux se positionner sur le marché.</p>`, autrement: "C'est la raison pour laquelle les clients te choisissent toi plutôt qu'un autre." },
    { t: "Chaîne de valeur : faire ou faire faire ?", html: `<p>La <b>chaîne de valeur</b> regroupe les activités principales (production, distribution…) et de soutien (ressources humaines, informatique…) qui créent de la valeur pour le client.</p><p>Pour chaque activité, l'entreprise choisit entre l'<b>intégration</b> (la réaliser elle-même) et l'<b>externalisation</b> (la confier à un prestataire).</p>`, autrement: "Pour chaque tâche, l'entreprise se demande : je la fais moi-même ou je paie quelqu'un pour la faire ?" },
  ],
  defs: [
    ["DAS", "Domaine d'activité stratégique : groupe de produits ayant les mêmes clients, concurrents et savoir-faire."],
    ["Stratégie globale", "Stratégie qui concerne l'ensemble des activités : spécialisation ou diversification."],
    ["Stratégie de domaine", "Stratégie menée dans chaque DAS : domination par les coûts, différenciation ou focalisation."],
    ["Avantage concurrentiel", "Capacité à proposer une offre différente ou moins chère que les concurrents."],
    ["Chaîne de valeur", "Ensemble des activités principales et de soutien qui créent de la valeur pour le client."],
    ["Intégration", "Réalisation par l'entreprise elle-même de ses activités."],
    ["Externalisation", "Transfert d'une ou plusieurs activités à un prestataire externe."],
  ],
  fiche: {
    essentiel: [
      "Stratégie globale : spécialisation ou diversification.",
      "Stratégie de domaine : domination par les coûts, différenciation, focalisation.",
      "Objectif : obtenir un avantage concurrentiel.",
      "Chaîne de valeur : activités principales et de soutien.",
      "Pour chaque activité : intégration ou externalisation.",
    ],
    retenir: "Stratégie globale : spécialisation ou diversification. Stratégie de domaine : coûts, différenciation ou focalisation. Le tout pour obtenir un avantage concurrentiel.",
    pieges: ["La focalisation vise un petit groupe de clients ; elle peut se combiner avec une différenciation (haut de gamme).", "Externaliser n'est pas abandonner une activité : elle est toujours faite, mais par un autre."],
  },
  mind: [
    { t: "Stratégie globale", items: ["Spécialisation", "Diversification"] },
    { t: "Stratégie de domaine", items: ["Domination par les coûts", "Différenciation", "Focalisation"] },
    { t: "Avantage concurrentiel", items: ["Offre différente", "Offre moins chère"] },
    { t: "Chaîne de valeur", items: ["Activités principales", "Activités de soutien", "Intégration", "Externalisation"] },
  ],
  schema: { kind: "flow", titre: "Choisir sa stratégie en 3 questions", consigne: "Clique sur chaque question.", steps: [
    { t: "Combien de métiers ?", sub: "stratégie globale", d: "Un seul (spécialisation) ou plusieurs (diversification) ?" },
    { t: "Comment gagner ?", sub: "stratégie de domaine", d: "Par les coûts les plus bas, par une offre unique, ou en visant une clientèle très ciblée ?" },
    { t: "Quel avantage ?", sub: "concurrentiel", d: "Qu'est-ce qui fera choisir l'entreprise plutôt qu'un concurrent ?" },
    { t: "Faire ou faire faire ?", sub: "chaîne de valeur", d: "Pour chaque activité : intégration ou externalisation." },
  ] },
  quiz: [
    { q: "Une enseigne qui vend moins cher grâce à de très gros volumes pratique…", o: ["la différenciation", "la domination par les coûts"], a: 1, e: "Elle cherche les coûts les plus bas pour vendre moins cher." },
    { q: "Un fabricant de stylos qui se lance dans les rasoirs pratique…", o: ["la spécialisation", "la diversification"], a: 1, e: "Il entre dans un nouveau métier." },
    { q: "Confier son nettoyage à une société extérieure, c'est…", o: ["l'intégration", "l'externalisation"], a: 1, e: "L'activité est transférée à un prestataire." },
    { q: "La stratégie de domaine s'applique…", o: ["à chaque domaine d'activité", "à toute l'entreprise"], a: 0, e: "La stratégie globale concerne l'ensemble des activités." },
  ],
  game: { kind: "classify", titre: "Quelle stratégie ?", consigne: "Classe chaque situation.", cats: ["Domination par les coûts", "Différenciation", "Focalisation"], items: [
    ["Un supermarché discount aux prix les plus bas de la ville", 0, "Il mise sur des coûts plus bas que ses concurrents."],
    ["Une marque de chocolat malgache aux saveurs uniques", 1, "Offre perçue comme unique."],
    ["Un magasin qui ne vend que du matériel de plongée", 2, "Une clientèle très étroite."],
    ["Une compagnie aérienne à bas prix sans repas à bord", 0, "Réduction des coûts pour baisser les prix."],
    ["Un téléphone au design reconnaissable entre tous", 1, "Différenciation par le design."],
    ["Une agence de voyages réservée aux étudiants", 2, "Un seul segment de clients."],
  ] },
  bac: { titre: "Mini-cas : le rhum arrangé haut de gamme", duree: "25 minutes",
    contexte: `<p>Une entreprise malgache de rhum arrangé vend ses bouteilles dans les hôtels haut de gamme avec des étiquettes artisanales et des épices rares. Elle confie la livraison à une société de transport et vient de racheter une plantation de canne à sucre.</p>${CAS}`,
    questions: ["Quelle stratégie de domaine l'entreprise mène-t-elle ? Justifiez.", "Repérez une décision d'intégration et une décision d'externalisation."],
    corrige: ["Une différenciation, voire une focalisation : produit présenté comme unique (épices rares, étiquettes artisanales) et vendu à une clientèle haut de gamme.", "Intégration : rachat de la plantation (elle produit elle-même sa canne). Externalisation : livraison confiée à un transporteur."] },
  methode: methodeBase(["Globale puis domaine", "Commence toujours par la stratégie globale (combien de métiers), puis la stratégie de domaine (comment gagner)."], ["Les mots-indices", "« Prix bas, volumes » → coûts ; « unique, design, qualité » → différenciation ; « réservé à, uniquement » → focalisation."]),
  ressources: [[`${LIVRE}, chapitre 9 ; livret de révisions p. 12-13`, ""], HC("25mrev08", "Exotech"), HC("25mrev09", "Autoévaluation des chapitres 9 et 10"), PROG, EDUS],
});

// ---------------------------------------------------------------- 10
ch.push({
  id: "mgt1-developpement", subject: "management1", n: 10,
  title: "Les facteurs d'influence de l'entreprise dans ses choix de développement",
  programme: "Programme de management de 1re STMG, thème 3, question 3.1 « Quelles options stratégiques pour les entreprises ? » (2e partie). Manuel : chapitre 10 ; livret de révisions p. 12-13.",
  duree: "Environ 1 h 30",
  intro: `<p>Pour grandir, une entreprise peut construire elle-même, racheter un concurrent, s'allier à d'autres ou partir à l'étranger. Ses choix sont aussi influencés par le <b>numérique</b> et par l'équilibre délicat entre <b>transparence</b> et <b>secret</b>.</p>`,
  sections: [
    { t: "Comment grandir ?", html: `<div class="tbl"><table><thead><tr><th>Modalité</th><th>Principe</th><th>Avantage / limite</th></tr></thead><tbody><tr><td>Croissance interne</td><td>Se développer avec ses propres ressources (nouvelle usine, nouveaux salariés)</td><td>Contrôle total / lente</td></tr><tr><td>Croissance externe</td><td>Racheter d'autres entreprises ou fusionner</td><td>Rapide / coûteuse, difficile à intégrer</td></tr><tr><td>Partenariats</td><td>S'allier à d'autres entreprises tout en restant indépendant</td><td>Partage des coûts / dépendance au partenaire</td></tr><tr><td>Internationalisation</td><td>Se développer à l'étranger (export, implantation)</td><td>Nouveaux marchés / risques politiques, de change</td></tr></tbody></table></div>`, autrement: "Grandir seul, racheter, s'associer ou partir à l'étranger : chaque chemin a ses avantages et ses risques." },
    { t: "Facteurs d'influence", html: `<p>La <b>numérisation de l'économie</b> transforme les choix : vente en ligne, plateformes, start-up à croissance très rapide.</p><p>L'entreprise doit aussi concilier <b>transparence</b> (informer clairement ses parties prenantes pour gagner leur confiance) et <b>secret</b> (protéger ses informations confidentielles face aux concurrents).</p>`, autrement: "Le numérique accélère tout ; et l'entreprise doit dire assez pour être crue, sans tout dévoiler à ses concurrents." },
  ],
  defs: [
    ["Croissance interne", "Développement de l'entreprise par la mobilisation de ses propres ressources."],
    ["Croissance externe", "Développement par le rachat d'entreprises ou la fusion."],
    ["Partenariat", "Accord de coopération entre entreprises qui restent indépendantes."],
    ["Internationalisation", "Développement sur des marchés étrangers, par exemple via l'exportation."],
    ["Numérisation de l'économie", "Intégration de l'informatique dans toutes les sphères d'activité."],
    ["Transparence", "Capacité à informer les parties prenantes de manière claire et objective."],
    ["Secret", "Nécessité de protéger les informations confidentielles."],
  ],
  fiche: {
    essentiel: [
      "Croissance interne : ses propres moyens, contrôle total mais lente.",
      "Croissance externe : rachat ou fusion, rapide mais coûteuse.",
      "Partenariats : s'allier en restant indépendant, partager les coûts.",
      "Internationalisation : nouveaux marchés, mais risques.",
      "Facteurs d'influence : numérisation de l'économie, équilibre transparence / secret.",
    ],
    retenir: "Une entreprise peut grandir par croissance interne, externe, partenariats ou internationalisation, sous l'influence du numérique et en équilibrant transparence et secret.",
    pieges: ["Racheter une machine, c'est de la croissance interne ; racheter une entreprise, c'est de la croissance externe.", "Un partenariat ne fait pas perdre son indépendance à l'entreprise, contrairement à un rachat."],
  },
  mind: [
    { t: "Croissance", items: ["Interne", "Externe", "Partenariats", "Internationalisation"] },
    { t: "Numérique", items: ["Plateformes", "Vente en ligne", "Start-up"] },
    { t: "Information", items: ["Transparence", "Secret"] },
  ],
  schema: { kind: "flow", titre: "Les chemins de la croissance", consigne: "Clique sur chaque chemin pour voir un exemple.", steps: [
    { t: "Interne", sub: "construire", d: "Une société de transport construit de nouveaux entrepôts avec ses propres moyens." },
    { t: "Externe", sub: "racheter", d: "Elle rachète un concurrent pour récupérer ses clients et ses camions." },
    { t: "Partenariat", sub: "s'allier", d: "Elle partage des navires avec une compagnie mauricienne." },
    { t: "International", sub: "s'ouvrir", d: "Elle ouvre une ligne régulière vers La Réunion." },
  ] },
  quiz: [
    { q: "Racheter un concurrent, c'est de la croissance…", o: ["interne", "externe"], a: 1, e: "Elle se fait par acquisition d'autres entreprises." },
    { q: "Construire une nouvelle usine avec ses propres moyens, c'est de la croissance…", o: ["interne", "externe"], a: 0, e: "Elle se fait par les ressources propres de l'entreprise." },
    { q: "Le principal avantage de la croissance externe est…", o: ["sa rapidité", "son faible coût"], a: 0, e: "On acquiert d'un coup des clients, des savoir-faire, des usines." },
    { q: "Pourquoi une entreprise garde-t-elle certains secrets ?", o: ["Pour protéger ses informations face aux concurrents", "Pour ne pas payer ses fournisseurs"], a: 0, e: "Recettes, procédés, projets doivent rester confidentiels." },
  ],
  game: { kind: "classify", titre: "Quel mode de croissance ?", consigne: "Classe chaque décision.", cats: ["Croissance interne", "Croissance externe", "Partenariat"], items: [
    ["Ouvrir un nouveau magasin en louant un local", 0, "Développement par ses propres moyens."],
    ["Racheter la boulangerie concurrente", 1, "Acquisition d'une autre entreprise."],
    ["Signer un accord de distribution avec une chaîne de supermarchés", 2, "Coopération entre entreprises indépendantes."],
    ["Recruter 20 nouveaux salariés", 0, "Ressources propres augmentées."],
    ["Fusionner avec une entreprise de même taille", 1, "Deux entreprises n'en font plus qu'une."],
    ["Créer une filiale commune avec un partenaire étranger", 2, "Alliance : chacun reste indépendant."],
  ] },
  bac: { titre: "Mini-cas : le transporteur de conteneurs", duree: "20 minutes",
    contexte: `<p>Une société de transport de conteneurs de Toamasina achète un terrain pour construire de nouveaux entrepôts. Elle signe aussi un accord avec une compagnie maritime mauricienne pour partager des navires vers La Réunion.</p>${CAS}`,
    questions: ["Identifiez les modalités de croissance utilisées.", "Présentez un avantage et un risque du partenariat."],
    corrige: ["Croissance interne (nouveaux entrepôts) et partenariat (accord avec la compagnie mauricienne), au service d'un développement international.", "Avantage : partager le coût des navires et accéder à de nouvelles lignes. Risque : dépendre du partenaire, désaccords sur le partage des gains."] },
  methode: methodeBase(["Qui possède quoi après ?", "Si l'entreprise possède une autre entreprise après l'opération : croissance externe. Si chacun reste indépendant : partenariat."], ["Avantage + limite", "Pour chaque mode de croissance, donne toujours un avantage et une limite."]),
  ressources: [[`${LIVRE}, chapitre 10 ; livret de révisions p. 12-13`, ""], HC("25mrev08", "Exotech"), HC("25mrev09", "Autoévaluation des chapitres 9 et 10"), PROG, EDUS],
});

// ---------------------------------------------------------------- 11
ch.push({
  id: "mgt1-public", subject: "management1", n: 11,
  title: "Comprendre les stratégies des organisations publiques",
  programme: "Programme de management de 1re STMG, thème 3, question 3.2 « Les stratégies des organisations publiques : quelles spécificités ? ». Manuel : chapitre 11 ; livret de révisions p. 14-15.",
  duree: "Environ 1 h 30",
  intro: `<p>Une mairie, un hôpital public ou l'État ont aussi une stratégie. Mais leur but n'est pas le profit : c'est l'<b>intérêt général</b>. Ce chapitre montre comment ils mettent en œuvre leur stratégie, et pourquoi ils doivent rendre des comptes.</p>`,
  sections: [
    { t: "Servir l'intérêt général", html: `<p class="def"><b>Le service public</b> est une activité d'intérêt général assurée par une organisation publique, ou par une organisation privée à qui elle l'a confiée (délégation).</p><p>Il respecte des principes : <b>continuité</b> (fonctionner sans interruption), <b>égalité</b> (traiter tous les usagers de la même façon), <b>adaptabilité</b> (évoluer avec les besoins).</p>`, autrement: "Le service public doit marcher tout le temps, pour tout le monde de la même façon, et s'adapter quand les besoins changent." },
    { t: "Mettre en œuvre la stratégie", html: `<ul><li><b>Régie</b> : l'organisation publique assure elle-même le service.</li><li><b>Délégation</b>, concession ou partenariat avec des organisations privées ou publiques.</li><li>Recours aux <b>outils numériques</b> (démarches en ligne).</li></ul><p>La stratégie se décide au niveau <b>central</b> (État) ou <b>territorial</b> (régions, communes), dans un cadre budgétaire et réglementaire.</p>`, autrement: "Soit la mairie fait elle-même, soit elle confie le travail à une entreprise, sous contrat." },
    { t: "Rendre des comptes", html: `<p>Les <b>groupes de pression</b> tentent d'influencer les décisions publiques. Il faut éviter les <b>conflits d'intérêts</b> et faire preuve de <b>transparence</b> sur les actions et les dépenses. La performance est évaluée par les usagers : qualité du service, bon usage des fonds.</p>`, autrement: "C'est l'argent de tous : il faut montrer comment il est utilisé et décider sans favoriser personne." },
  ],
  defs: [
    ["Intérêt général", "Ce qui concerne l'ensemble de la population, par opposition à l'intérêt individuel."],
    ["Service public", "Activité d'intérêt général assurée par une organisation publique ou par une organisation privée par délégation."],
    ["Régie", "Gestion directe du service par l'organisation publique elle-même."],
    ["Délégation de service public", "Contrat par lequel une collectivité confie la gestion d'un service public à une autre organisation."],
    ["Groupe de pression", "Groupe organisé qui cherche à influencer les décisions des pouvoirs publics."],
    ["Conflit d'intérêts", "Situation où un intérêt privé peut fausser une décision prise pour l'intérêt général."],
  ],
  fiche: {
    essentiel: [
      "But : l'intérêt général, à travers le service public.",
      "Principes : continuité, égalité, adaptabilité.",
      "Mise en œuvre : régie, délégation, partenariats, outils numériques.",
      "Niveaux : central (État) ou territorial (collectivités), dans un cadre budgétaire et réglementaire.",
      "Rendre des comptes : transparence, prévention des conflits d'intérêts, vigilance face aux groupes de pression.",
    ],
    retenir: "Une organisation publique poursuit l'intérêt général, respecte les principes du service public, agit en régie ou par délégation et doit rendre des comptes.",
    pieges: ["Un service public peut être assuré par une entreprise privée (délégation) : il reste un service public.", "La performance publique ne se mesure pas au profit mais à la qualité du service et au bon usage des fonds."],
  },
  mind: [
    { t: "Finalité", items: ["Intérêt général", "Service public"] },
    { t: "Principes", items: ["Continuité", "Égalité", "Adaptabilité"] },
    { t: "Mise en œuvre", items: ["Régie", "Délégation", "Partenariats", "Numérique"] },
    { t: "Rendre des comptes", items: ["Transparence", "Conflits d'intérêts", "Groupes de pression"] },
  ],
  schema: { kind: "flow", titre: "Régie ou délégation ?", consigne: "Clique sur chaque étape d'une décision publique.", steps: [
    { t: "Besoin", sub: "intérêt général", d: "La commune veut offrir une cantine à tous les élèves du primaire." },
    { t: "Choix du mode", sub: "régie ou délégation", d: "Recruter ses propres cuisiniers (régie) ou confier le service à une entreprise (délégation)." },
    { t: "Cadre", sub: "budget et règles", d: "Respecter le budget voté et les règles de mise en concurrence." },
    { t: "Contrôle", sub: "transparence", d: "Publier les coûts, vérifier la qualité, éviter tout conflit d'intérêts." },
  ] },
  quiz: [
    { q: "Quel principe exige qu'un service public fonctionne sans interruption ?", o: ["L'égalité", "La continuité"], a: 1, e: "Continuité : le service doit être assuré en permanence." },
    { q: "Confier la distribution de l'eau à une entreprise privée, c'est…", o: ["une régie", "une délégation de service public"], a: 1, e: "En régie, la collectivité gère elle-même le service." },
    { q: "Un groupe de pression cherche à…", o: ["influencer les décisions publiques", "assurer le service public"], a: 0, e: "Il défend des intérêts particuliers auprès des pouvoirs publics." },
    { q: "Un élu qui attribue un marché à l'entreprise de son frère est en situation de…", o: ["conflit d'intérêts", "transparence"], a: 0, e: "Son intérêt privé peut fausser sa décision publique." },
  ],
  game: { kind: "classify", titre: "Quel principe du service public ?", consigne: "Associe chaque situation au principe qu'elle illustre.", cats: ["Continuité", "Égalité", "Adaptabilité"], items: [
    ["L'hôpital reste ouvert la nuit et le dimanche", 0, "Le service ne s'interrompt pas."],
    ["Tous les élèves paient le même prix à la cantine", 1, "Même traitement pour tous les usagers."],
    ["La mairie propose ses démarches en ligne", 2, "Le service évolue avec les besoins."],
    ["Un service minimum est assuré pendant une grève", 0, "Le service continue malgré tout."],
    ["Le même tarif de bus pour tous les habitants", 1, "Pas de discrimination entre usagers."],
    ["Les horaires de la bibliothèque s'élargissent pendant les examens", 2, "Adaptation aux besoins."],
  ] },
  bac: { titre: "Mini-cas : la cantine municipale", duree: "20 minutes",
    contexte: `<p>La commune de Toamasina veut offrir une cantine à tous les élèves des écoles primaires publiques, avec des produits locaux. Elle hésite entre recruter ses propres cuisiniers et confier le service à une entreprise privée.</p>${CAS}`,
    questions: ["Montrez qu'il s'agit d'une mission de service public.", "Comparez les deux modes de gestion envisagés."],
    corrige: ["Activité d'intérêt général (nourrir tous les élèves), décidée par une collectivité, qui doit respecter l'égalité entre élèves et la continuité du service.", "Régie : contrôle direct de la qualité mais coûts de personnel pour la commune. Délégation : savoir-faire du prestataire, mais il faut contrôler le contrat et la qualité."] },
  methode: methodeBase(["Les 3 principes", "Continuité, Égalité, Adaptabilité : cherche un exemple de chacun dans le cas."], ["Régie ou délégation", "Qui assure concrètement le service : la collectivité elle-même ou une autre organisation sous contrat ?"]),
  ressources: [[`${LIVRE}, chapitre 11 ; livret de révisions p. 14-15`, ""], HC("25mrev10", "Autoévaluation des chapitres 11 et 12"), PROG, EDUS],
});

// ---------------------------------------------------------------- 12
ch.push({
  id: "mgt1-societe-civile", subject: "management1", n: 12,
  title: "Les stratégies des organisations de la société civile",
  programme: "Programme de management de 1re STMG, thème 3, question 3.3 « Les organisations de la société civile peuvent-elles se passer de stratégie ? ». Manuel : chapitre 12 ; livret de révisions p. 14-15.",
  duree: "Environ 1 h 30",
  intro: `<p>Une association ne cherche pas le profit : a-t-elle besoin d'une stratégie ? Oui, car elle doit atteindre ses objectifs avec des ressources souvent fragiles (bénévoles, dons) et rendre des comptes à ceux qui la soutiennent.</p>`,
  sections: [
    { t: "Un objet social à respecter", html: `<p class="def"><b>L'objet social</b> est l'ensemble des activités d'une association, déterminées par ses statuts. Il délimite ce qu'elle peut faire.</p><p>Comme les autres organisations, elle a besoin d'une stratégie pour atteindre ses objectifs avec des ressources limitées.</p>`, autrement: "Les statuts disent à quoi sert l'association : sa stratégie doit rester dans ce cadre." },
    { t: "Pérenniser ses ressources", html: `<div class="tbl"><table><thead><tr><th>Ressources humaines</th><th>Ressources financières</th></tr></thead><tbody><tr><td>Bénévoles à recruter et fidéliser, salariés éventuels</td><td>Cotisations, dons, subventions, ventes (actions marchandes)</td></tr></tbody></table></div><p>Elle met en œuvre sa stratégie par des <b>actions non marchandes</b> (aide gratuite) et parfois <b>marchandes</b> (vente d'objets, ateliers payants) qui financent sa cause.</p>`, autrement: "Sans bénévoles et sans argent, pas d'action : l'association doit les trouver et les garder." },
    { t: "Rendre des comptes", html: `<p>Les objectifs sont votés en <b>assemblée générale</b>. L'association doit être <b>transparente</b> envers ses donateurs, bénévoles et partenaires : bon usage des fonds, publication des comptes, efficacité des actions.</p>`, autrement: "Ceux qui donnent veulent savoir ce que devient leur argent : c'est la condition de leur confiance." },
  ],
  defs: [
    ["Objet social", "Ensemble des activités déterminées par les statuts de l'association."],
    ["Bénévole", "Personne qui donne de son temps sans être payée."],
    ["Subvention", "Aide financière versée par une organisation publique."],
    ["Action marchande", "Activité vendue qui finance la cause de l'association."],
    ["Assemblée générale", "Réunion des membres qui vote les grandes décisions et les objectifs."],
    ["Transparence", "Processus qui garantit l'honnêteté et l'intégrité de ceux qui gèrent l'organisation, notamment par la publication des comptes."],
  ],
  fiche: {
    essentiel: [
      "L'objet social, fixé par les statuts, délimite les activités.",
      "Ressources humaines : bénévoles, salariés éventuels.",
      "Ressources financières : cotisations, dons, subventions, ventes.",
      "Actions non marchandes et marchandes au service de la cause.",
      "Objectifs votés en assemblée générale ; transparence envers donateurs et partenaires.",
    ],
    retenir: "Une organisation de la société civile a aussi besoin d'une stratégie : respecter son objet social, pérenniser ses ressources et rendre des comptes.",
    pieges: ["Une association peut faire des bénéfices sur certaines ventes : ils doivent servir son objet social, pas enrichir ses membres.", "Non lucratif ne veut pas dire sans stratégie."],
  },
  mind: [
    { t: "Cadre", items: ["Objet social", "Statuts"] },
    { t: "Ressources", items: ["Bénévoles", "Cotisations", "Dons", "Subventions", "Ventes"] },
    { t: "Actions", items: ["Non marchandes", "Marchandes"] },
    { t: "Rendre des comptes", items: ["Assemblée générale", "Transparence", "Publication des comptes"] },
  ],
  schema: { kind: "flow", titre: "La stratégie d'une association", consigne: "Clique sur chaque étape.", steps: [
    { t: "Objet social", sub: "statuts", d: "Ce que l'association a le droit et la mission de faire." },
    { t: "Objectifs", sub: "assemblée générale", d: "Les membres votent les objectifs de l'année." },
    { t: "Ressources", sub: "les trouver", d: "Recruter des bénévoles, chercher des dons et des subventions, vendre des produits." },
    { t: "Actions", sub: "agir", d: "Actions gratuites pour les bénéficiaires, financées en partie par des actions marchandes." },
    { t: "Bilan", sub: "transparence", d: "Rendre compte des résultats et de l'usage des fonds aux membres et aux donateurs." },
  ] },
  quiz: [
    { q: "L'objet social d'une association est fixé…", o: ["par ses statuts", "par le gouvernement"], a: 0, e: "Les statuts délimitent ses activités." },
    { q: "Une association peut-elle vendre des produits ?", o: ["Non, jamais", "Oui, si cela sert son objet social"], a: 1, e: "Les actions marchandes peuvent financer sa cause." },
    { q: "Où sont votés les objectifs d'une association ?", o: ["En assemblée générale", "En conseil des ministres"], a: 0, e: "Les membres se réunissent en assemblée générale." },
    { q: "Pourquoi une association doit-elle être transparente ?", o: ["Pour garder la confiance de ses donateurs et partenaires", "Pour payer plus d'impôts"], a: 0, e: "Sans confiance, les dons et les bénévoles diminuent." },
  ],
  game: { kind: "classify", titre: "Quelle ressource pour l'association ?", consigne: "Classe chaque ressource.", cats: ["Ressource humaine", "Ressource financière"], items: [
    ["Les 25 bénévoles du samedi", 0, "Des personnes qui donnent leur temps."],
    ["La subvention de la région", 1, "Aide publique en argent."],
    ["Les cotisations des membres", 1, "Argent versé chaque année par les adhérents."],
    ["L'animatrice salariée à mi-temps", 0, "Une personne payée par l'association."],
    ["La vente de calendriers", 1, "Action marchande qui rapporte de l'argent."],
    ["Les dons d'une entreprise locale", 1, "Ressource financière."],
  ] },
  bac: { titre: "Mini-cas : l'aide aux devoirs", duree: "20 minutes",
    contexte: `<p>Une association de Toamasina aide les enfants des quartiers défavorisés à faire leurs devoirs. Les dons baissent et plusieurs bénévoles sont partis. Elle envisage de vendre des calendriers et de proposer des cours payants pour les familles aisées.</p>${CAS}`,
    questions: ["Pourquoi cette association a-t-elle besoin d'une stratégie ?", "Les actions envisagées sont-elles compatibles avec son objet social ?"],
    corrige: ["Ses ressources humaines et financières diminuent : sans stratégie, elle risque de ne plus pouvoir aider les enfants.", "Oui, si l'argent sert à financer l'aide gratuite aux enfants : ce sont des actions marchandes au service de l'objet social. Il faudra être transparent sur l'usage des fonds."] },
  methode: methodeBase(["Toujours l'objet social", "Avant de juger une action de l'association, vérifie qu'elle sert son objet social."], ["Ressources fragiles", "Bénévoles et dons peuvent partir : propose des moyens de les fidéliser."]),
  ressources: [[`${LIVRE}, chapitre 12 ; livret de révisions p. 14-15`, ""], HC("25mrev10", "Autoévaluation des chapitres 11 et 12"), PROG, EDUS],
});

export default ch;
