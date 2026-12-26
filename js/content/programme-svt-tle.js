// =====================================================================
// SVT, enseignement de spécialité, Terminale générale
// Plan : manuel « Planète SVT Terminale spécialité », Hachette Éducation, éd. 2020
// (sommaire p. 3 à 5). Notions et capacités : programme officiel, BO spécial n° 8
// du 25 juillet 2019 (toujours en vigueur en 2027), reformulés.
// Liens entre chapitres : proposés pour réviser en reliant les notions ;
// à valider par l'enseignant de SVT.
// =====================================================================

export const SOURCE_SVT = {
  titre: "Programme de SVT de terminale générale, enseignement de spécialité (BO spécial n° 8 du 25 juillet 2019)",
  url: "https://cache.media.education.gouv.fr/file/SPE8_MENJ_25_7_2019/11/4/spe252_annexe_1159114.pdf",
  epreuve: "Bac 2027, candidats individuels : seul l'écrit de 3 h 30 compte (exercice 1 : synthèse argumentée sur une question scientifique ; exercice 2 : pratique du raisonnement scientifique ; maîtrise de la langue), note ramenée sur 20, coefficient 16. Les candidats individuels sont dispensés de l'épreuve pratique (ECE). Tout le programme de terminale peut tomber, aucun chapitre n'est exclu ; les notions de 1re peuvent être mobilisées (note de service du 11 septembre 2026).",
  livres: "Ton manuel : Planète SVT Terminale spécialité (Hachette, 2020). Autres livres consultés pour rédiger le site (tu n'en as pas besoin) : Annabac 2024 SVT (Hatier) ; Fiches bac SVT Tle (Hatier, Bac 2024) ; Mes années BAC, Les fiches SVT Tle (Bordas, 2021) ; Fiches Spécial Bac SVT Tle (Magnard, 2022). Leurs pages sur l'organisation de l'épreuve sont antérieures à 2027 : le site suit la note de service du 11 septembre 2026.",
  avertissement: "Le manuel date de 2020 : sa page « Mon année de Terminale » (E3C, parties non évaluées, épreuves en avril, Grand oral coefficient 10) ne correspond plus au bac 2027.",
};

const T1 = "Thème 1 · La Terre, la vie et l'organisation du vivant";
const T2 = "Thème 2 · Enjeux planétaires contemporains";
const T3 = "Thème 3 · Corps humain et santé";
const P11 = "Génétique et évolution";
const P12 = "À la recherche du passé géologique de notre planète";
const P21 = "De la plante sauvage à la plante domestiquée";
const P22 = "Les climats de la Terre : comprendre le passé pour agir aujourd'hui et demain";
const P3 = "Corps humain et santé";

// Méthodes et sujets de synthèse du manuel, en fin de chaque partie
const M1 = { t: "Dégager une problématique à partir d'un sujet", page: 81 };
const M2 = { t: "Répondre à une problématique en mobilisant ses connaissances (1/2)", page: 123 };
const M3 = { t: "Répondre à une problématique en mobilisant ses connaissances (2/2)", page: 201 };
const M4 = { t: "Mettre de la valeur ajoutée sur des grandeurs chiffrées", page: 255 };
const M5 = { t: "Exprimer ses résultats par une image", page: 335 };

// tag : 'ece' = activité « Vers l'ECE » (TP), 'go' = « Vers le Grand oral », 'collab' = travail collaboratif
export const PROGRAMME_SVT_TLE = [
  { n: 1, t: "L'origine du génotype des individus", page: 15, theme: T1, partie: P11, id: "svt-genetique",
    sections: [["La transmission des caractères héréditaires lors de la reproduction sexuée"], ["Le brassage des génomes pour des gènes indépendants"], ["Les recombinaisons alléliques lors de la méiose"], ["L'identification des allèles portés par un être humain"], ["Anomalies de la méiose et conséquences"], ["Stabilité génétique et évolution clonale"]],
    notions: ["Un clone est un ensemble de cellules issues par mitoses d'une même cellule ; les mutations accumulées créent des sous-clones.", "La méiose produit des gamètes haploïdes génétiquement différents : brassage interchromosomique (anaphase I) et intrachromosomique (crossing-over, prophase I).", "La fécondation réunit au hasard deux gamètes et multiplie les combinaisons d'allèles.", "Les résultats de croisements (lois de Mendel, test-cross) révèlent si deux gènes sont indépendants ou liés.", "Le séquençage d'un trio père, mère, enfant permet d'identifier les allèles transmis.", "Un crossing-over inégal ou une mauvaise répartition des chromosomes donne des gamètes anormaux (duplication de gène, trisomie)."],
    capacites: ["Interpréter des croisements portant sur deux paires d'allèles.", "Schématiser la méiose et les deux brassages.", "Analyser des données de séquençage d'une famille.", "Schématiser l'origine d'une anomalie chromosomique.", "Estimer le nombre de mutations accumulées au cours du développement."],
    avant: "Mitose, méiose, mutations et réplication de l'ADN (1re).",
    precisions: "Croisements limités à deux paires d'allèles ; exemples humains ou organismes modèles.",
    liens: [[3, "Les allèles créés et brassés ici sont ceux dont on suit la fréquence dans les populations."], [2, "Deux autres façons de diversifier les génomes, sans reproduction sexuée."], [7, "La méiose et la fécondation se retrouvent dans la reproduction sexuée des plantes."]],
    ext: ["Maths : probabilités (proportions attendues des croisements)."] },

  { n: 2, t: "La diversification du vivant sans reproduction sexuée", page: 39, theme: T1, partie: P11, id: "svt-diversification",
    sections: [["La découverte de transferts « horizontaux » de gènes chez les bactéries"], ["Les effets des transferts horizontaux de gènes bactériens sur la santé humaine"], ["Des transferts horizontaux de gènes chez les eucaryotes"], ["Une origine bactérienne des chloroplastes ?", "ece"], ["Diversification non génétique du vivant"], ["Les comportements acquis, source de diversité"]],
    notions: ["Des gènes passent d'un organisme à un autre sans reproduction : transfert horizontal (bactéries, virus) ; exemple : la résistance aux antibiotiques.", "Mitochondries et chloroplastes sont d'anciennes bactéries : théorie endosymbiotique ; ils gardent leur propre ADN (hérédité cytoplasmique).", "Ces transferts compliquent la construction des arbres phylogénétiques.", "Une diversification peut être non génétique : symbioses, phénotype étendu.", "Des comportements appris se transmettent et évoluent : évolution culturelle."],
    capacites: ["Interpréter une expérience de transformation bactérienne.", "Exploiter un arbre phylogénétique pour argumenter l'origine bactérienne des organites.", "Analyser un exemple de phénotype étendu ou de transmission culturelle."],
    avant: "Biodiversité et parenté (2de) ; ADN et gènes (1re).",
    precisions: "Les mécanismes moléculaires des transferts ne sont pas détaillés.",
    liens: [[1, "Comparer avec la diversification par reproduction sexuée."], [6, "Les chloroplastes, d'origine bactérienne, sont le siège de la photosynthèse."], [12, "Les mitochondries, d'origine bactérienne, produisent l'ATP du muscle."], [3, "Ces nouveautés génétiques entrent ensuite dans les populations."]],
    ext: ["Enseignement scientifique : résistance aux antibiotiques."] },

  { n: 3, t: "L'inéluctable évolution des génomes au sein des populations", page: 61, theme: T1, partie: P11, id: "svt-populations", methode: M1,
    sections: [["Le modèle de Hardy-Weinberg : un modèle mathématique"], ["Sélection naturelle et sexuelle et équilibre de Hardy-Weinberg"], ["Effectif des populations et modèle de Hardy-Weinberg"], ["Des espèces face à un environnement changeant"], ["Vers une définition génétique de l'espèce ?"]],
    notions: ["Le modèle de Hardy-Weinberg décrit une population idéale où les fréquences alléliques restent stables.", "Sélection naturelle, sélection sexuelle, dérive génétique (forte dans les petites populations), mutations et migrations écartent de l'équilibre.", "Une espèce est un ensemble de populations interfécondes, isolées des autres ; la spéciation résulte de l'accumulation de différences."],
    capacites: ["Calculer des fréquences alléliques et génotypiques et les comparer à l'équilibre.", "Identifier le facteur qui explique l'évolution observée.", "Discuter la notion d'espèce à partir d'exemples."],
    avant: "Biodiversité et évolution (2de) ; calcul de fréquences.",
    precisions: "Le modèle est utilisé avec des données fournies ; les démonstrations mathématiques ne sont pas exigées.",
    liens: [[1, "Les allèles dont on suit la fréquence viennent des mutations et des brassages."], [8, "La sélection artificielle des plantes fonctionne comme la sélection naturelle, mais choisie par l'humain."], [10, "Le réchauffement modifie l'environnement des espèces et donc la sélection."]],
    ext: ["Maths : probabilités et suites (évolution des fréquences)."] },

  { n: 4, t: "Le temps et les roches", page: 85, theme: T1, partie: P12, id: "svt-temps-roches",
    sections: [["Les principes de la chronologie relative"], ["La datation relative de roches sédimentaires", "ece"], ["La datation d'un évènement géologique"], ["La datation absolue des roches magmatiques", "ece"]],
    notions: ["Principes de superposition, de continuité, de recoupement et d'inclusion pour ordonner des événements.", "Les fossiles stratigraphiques permettent de dater et de corréler des couches éloignées.", "Datation absolue : désintégration radioactive à vitesse constante (demi-vie) ; chronomètres Rb/Sr, K/Ar, U/Pb choisis selon l'âge et la roche.", "L'âge obtenu est celui de la fermeture du système (cristallisation du minéral)."],
    capacites: ["Établir la chronologie d'événements sur une coupe ou un affleurement.", "Corréler des séries grâce aux fossiles.", "Choisir un chronomètre adapté et exploiter une droite isochrone."],
    avant: "Roches et lithosphère (1re).",
    precisions: "L'échelle stratigraphique internationale n'est pas à apprendre ; les calculs d'âge et la physique de la désintégration ne sont pas exigibles.",
    liens: [[5, "La datation sert à reconstituer l'histoire des chaînes de montagnes et des océans."], [9, "La géochimie isotopique sert aussi à reconstituer les températures passées."]],
    ext: ["Physique-chimie : décroissance radioactive.", "Maths : fonction exponentielle et logarithme."] },

  { n: 5, t: "Les traces du passé mouvementé de la Terre", page: 105, theme: T1, partie: P12, id: "svt-passe-mouvemente", methode: M2,
    sections: [["Les indices d'un océan disparu dans les Alpes"], ["Des traces de l'ouverture océanique"], ["De l'océan à la chaîne de montagnes : retracer le scénario", "ece"], ["À la recherche de traces anciennes de chaînes de montagnes disparues"]],
    notions: ["Les continents contiennent des domaines d'âges variés : anciennes chaînes de montagnes (ceintures orogéniques).", "Les ophiolites sont des restes de lithosphère océanique charriés sur les continents (obduction) ; les sutures marquent la fermeture d'un océan.", "Rifts et marges passives témoignent de la fragmentation des continents et de l'ouverture des océans.", "Scénario : ouverture océanique, subduction, collision, formation de la chaîne."],
    capacites: ["Repérer des ceintures orogéniques sur une carte du monde.", "Argumenter l'origine océanique d'un complexe ophiolitique.", "Reconstituer le scénario de formation d'une chaîne de montagnes."],
    avant: "Dynamique de la lithosphère : divergence, subduction, collision (1re).",
    precisions: "L'isostasie est hors programme.",
    liens: [[4, "Les méthodes de datation permettent de placer chaque étape dans le temps."], [9, "La position des continents et des chaînes de montagnes influence le climat au Mésozoïque et au Paléozoïque."]],
    ext: [] },

  { n: 6, t: "Les plantes à fleurs : organisation fonctionnelle et production de matière organique", page: 127, theme: T2, partie: P21, id: "svt-plantes",
    sections: [["Des circulations de matière dans la plante"], ["Les adaptations des plantes à fleurs : être fixe dans des environnements variables"], ["La croissance et le développement des plantes à fleurs"], ["L'influence des conditions du milieu sur le développement d'une plante"], ["La plante productrice de matière organique"], ["La diversité des produits de la photosynthèse"], ["Le rôle des produits de la photosynthèse dans la croissance des plantes"], ["Le stockage de la matière organique", "ece"]],
    notions: ["Une plante fixée possède de grandes surfaces d'échange avec l'air (feuilles) et le sol (racines).", "Sève brute (eau et ions) et sève élaborée (sucres) circulent dans des tissus conducteurs.", "La croissance se fait dans les méristèmes, toute la vie de la plante, sous l'influence du milieu et d'hormones comme l'auxine.", "La photosynthèse dans les chloroplastes produit des sucres et du dioxygène (photolyse de l'eau).", "Les produits de la photosynthèse servent à la croissance (cellulose, lignine) ou sont stockés (amidon)."],
    capacites: ["Estimer des surfaces d'échange.", "Interpréter une expérience sur l'effet de l'auxine ou de la lumière.", "Réaliser une chromatographie des pigments ; mettre en évidence l'amidon ou la lignine."],
    avant: "Photosynthèse et organisation des végétaux (2de).",
    precisions: "Plantes à fleurs uniquement ; mécanismes moléculaires de la photosynthèse hors programme ; pas d'étude détaillée des hormones.",
    liens: [[7, "Le même organisme fixé doit aussi se reproduire et disperser ses graines."], [2, "Le chloroplaste a une origine bactérienne."], [9, "La photosynthèse capte le CO2 : lien avec le cycle du carbone et le climat."], [12, "Les sucres produits par les plantes sont la source d'énergie de nos muscles."]],
    ext: ["Physique-chimie : énergie lumineuse, chromatographie."] },

  { n: 7, t: "Reproduction des plantes, entre vie fixée et mobilité", page: 155, theme: T2, partie: P21, id: "svt-reproduction-plantes",
    sections: [["Une adaptation reproductive des végétaux"], ["Les organes et les cellules permettant la reproduction sexuée"], ["Les modes de pollinisation des fleurs", "ece"], ["Autofécondation et fécondation croisée"], ["Le devenir de l'embryon"], ["La dispersion des graines et des fruits"]],
    notions: ["Reproduction asexuée (bouturage, stolons) : formation de clones.", "Reproduction sexuée : la fleur, ses organes et ses cellules reproductrices.", "Pollinisation par le vent ou par les animaux ; coévolution plantes-pollinisateurs.", "Autofécondation ou fécondation croisée ; la graine protège l'embryon et ses réserves.", "Dissémination des graines et des fruits par le vent, l'eau ou les animaux."],
    capacites: ["Disséquer une fleur et en légender les organes.", "Exploiter des données sur les pollinisateurs.", "Mettre en évidence les réserves d'une graine."],
    avant: "Reproduction sexuée et méiose (1re, chapitre 1 de Terminale).",
    precisions: "Les mécanismes de la double fécondation et de la formation de la graine sont hors programme.",
    liens: [[1, "Méiose et fécondation, vues chez l'animal, s'appliquent aux plantes."], [6, "Même contrainte de vie fixée : la plante s'adapte."], [8, "La reproduction des plantes est la base de la sélection et de la production de semences."]],
    ext: [] },

  { n: 8, t: "La domestication des plantes", page: 177, theme: T2, partie: P21, id: "svt-domestication", methode: M3,
    sections: [["La sélection de plantes cultivées au cours des siècles"], ["De la sélection empirique à la sélection programmée", "ece"], ["La production de semences commerciales"], ["De nouvelles variétés grâce aux biotechnologies", "go"], ["S'adapter aux conséquences de la sélection des plantes", "collab"], ["Conséquences de la domestication des plantes sur les populations humaines"]],
    notions: ["L'humain a sélectionné des plantes sauvages pour obtenir des plantes cultivées : sélection artificielle.", "La sélection, d'abord empirique, devient programmée (croisements, hybrides, semences commerciales).", "Les biotechnologies (génie génétique) créent de nouvelles variétés.", "La domestication réduit la diversité génétique et rend les cultures fragiles ; plantes et sociétés humaines ont co-évolué."],
    capacites: ["Comparer une plante cultivée et son ancêtre sauvage.", "Discuter les avantages et les risques des biotechnologies.", "Argumenter sur les risques de l'homogénéisation génétique."],
    avant: "Agrosystèmes (2de).",
    precisions: "Pas d'étude détaillée des techniques de biotechnologie.",
    liens: [[3, "Comparer sélection artificielle et sélection naturelle."], [7, "La production de semences repose sur la reproduction sexuée des plantes."], [10, "L'agriculture est à la fois touchée par le réchauffement et un levier d'action."]],
    ext: ["Enseignement scientifique : nourrir l'humanité."] },

  { n: 9, t: "Reconstituer et comprendre les variations climatiques passées", page: 205, theme: T2, partie: P22, id: "svt-climats-passes",
    sections: [["Le climat de la fin du Quaternaire depuis 120 000 ans", "collab"], ["L'évolution du climat durant les derniers 800 000 ans"], ["Les causes des variations climatiques au cours du dernier million d'années", "ece"], ["L'évolution générale du climat au cours du Cénozoïque", "go"], ["Le climat au cours du Mésozoïque"], ["Le climat au Paléozoïque"], ["Les particularités de l'évolution climatique récente"]],
    notions: ["Le rapport isotopique de l'oxygène (δ18O) des glaces et des sédiments sert de thermomètre.", "Pollens, fossiles, tillites et dépôts glaciaires sont des indices de paléoclimats.", "Au Quaternaire, glaciations et interglaciaires suivent les cycles de Milankovitch, amplifiés par l'albédo et le CO2.", "Sur des millions d'années, la tectonique et la circulation océanique modifient le climat (Crétacé chaud, glaciation du Carbonifère-Permien).", "Le réchauffement récent est d'une rapidité inédite."],
    capacites: ["Utiliser le thermomètre isotopique.", "Exploiter des indices de paléoclimats.", "Modéliser des flux de CO2 entre réservoirs."],
    avant: "Cycle du carbone et effet de serre (2de, enseignement scientifique).",
    precisions: "L'effet de serre et le cycle du carbone ne sont pas redéveloppés en détail.",
    liens: [[10, "Comprendre les climats passés pour prévoir et agir sur le climat de demain."], [4, "Les méthodes de datation situent les variations dans le temps."], [5, "La tectonique (océans, chaînes de montagnes) explique les climats anciens."], [6, "La photosynthèse et le stockage du carbone pèsent sur le CO2 atmosphérique."]],
    ext: ["Enseignement scientifique de Terminale : le climat.", "Physique-chimie : isotopes."] },

  { n: 10, t: "Comprendre les conséquences du réchauffement climatique et les possibilités d'action", page: 231, theme: T2, partie: P22, methode: M4, id: "svt-rechauffement",
    sections: [["La construction d'un modèle fiable sur le changement climatique"], ["Des impacts déjà visibles sur les populations humaines"], ["Des conséquences importantes sur la biodiversité", "go"], ["L'importance de l'agriculture"], ["Des actions possibles, individuelles et collectives"], ["Les plans d'action pour le climat : des résultats visibles à poursuivre"]],
    notions: ["Le réchauffement actuel, d'origine humaine, fait l'objet d'un consensus scientifique fondé sur des modèles.", "Conséquences sur les populations humaines et la biodiversité : déplacement des espèces, perte de services écosystémiques.", "Deux stratégies : l'atténuation (réduire les émissions) et l'adaptation (se préparer aux effets).", "L'agriculture est à la fois émettrice, touchée et source de solutions."],
    capacites: ["Exploiter des données de suivi de la répartition des espèces.", "Repérer des biais cognitifs dans un débat.", "Construire un projet d'action à l'échelle locale."],
    avant: "Chapitre 9 ; enseignement scientifique.",
    precisions: "Pas de liste à apprendre des conséquences ou des actions.",
    liens: [[9, "Les climats passés donnent les clés pour comprendre le réchauffement."], [3, "Les espèces doivent s'adapter, migrer ou disparaître."], [8, "Adapter les cultures et l'agriculture au climat."]],
    ext: ["Enseignement scientifique : énergie et climat.", "Histoire-géographie : enjeux environnementaux."] },

  { n: 11, t: "Comportements, mouvement et système nerveux", page: 259, theme: T3, partie: P3, id: "svt-systeme-nerveux",
    sections: [["Le réflexe myotatique"], ["Les caractéristiques du message nerveux"], ["La transmission du message nerveux entre cellules excitables"], ["Système nerveux central et mouvement volontaire"], ["La plasticité cérébrale"], ["Le cerveau, un organe fragile à préserver"]],
    notions: ["Réflexe myotatique : l'étirement d'un muscle provoque sa contraction ; arc-réflexe : récepteur, neurone sensoriel, moelle épinière, neurone moteur, muscle.", "Le message nerveux est codé en fréquence de potentiels d'action.", "La synapse transmet le message par un neurotransmetteur (acétylcholine à la jonction neuromusculaire).", "Le mouvement volontaire est commandé par les aires motrices du cortex ; le neurone moteur intègre les messages.", "La plasticité cérébrale permet apprentissage et récupération.", "Drogues et médicaments agissent sur les synapses ; les addictions modifient le cerveau."],
    capacites: ["Analyser l'enregistrement d'un réflexe.", "Observer des coupes de moelle épinière.", "Exploiter des images IRMf.", "Expliquer l'action d'une molécule sur une synapse."],
    avant: "Système nerveux et plasticité cérébrale (collège, 2de).",
    precisions: "Un seul exemple de dysfonctionnement ; les canaux voltage-dépendants ne sont pas au programme.",
    liens: [[12, "Le message nerveux déclenche la contraction du muscle."], [13, "Le cerveau gère aussi la réponse au stress ; plasticité mal adaptée en cas de stress chronique."]],
    ext: ["Physique-chimie : signaux électriques."] },

  { n: 12, t: "Produire le mouvement : contraction musculaire et apport d'énergie", page: 283, theme: T3, partie: P3, id: "svt-muscle-energie",
    sections: [["Des structures spécialisées dans la réalisation du mouvement"], ["La contraction musculaire, une mobilité moléculaire"], ["La mitochondrie : centrale énergétique de la cellule"], ["L'origine des composés réduits NADH, H+"], ["Différentes voies métaboliques de production d'ATP"], ["Le glucose, principal nutriment énergétique disponible"], ["La glycémie, une variable contrôlée pour répondre aux besoins de l'organisme"], ["Les diabètes, des pathologies de la régulation de la glycémie"]],
    notions: ["La cellule musculaire striée contient des myofibrilles d'actine et de myosine ; la contraction est un glissement des filaments, déclenché par le calcium.", "Le pivotement des têtes de myosine consomme de l'ATP.", "Respiration (glycolyse, cycle de Krebs dans la mitochondrie, chaîne respiratoire) : beaucoup d'ATP avec du dioxygène.", "Fermentation lactique : peu d'ATP, rapidement, sans dioxygène ; rendements comparés.", "Glycémie régulée par l'insuline et le glucagon (pancréas) ; le foie stocke et libère le glucose ; les diabètes."],
    capacites: ["Observer des cellules musculaires.", "Modéliser la contraction.", "Mesurer par ExAO une consommation de dioxygène et calculer des rendements.", "Interpréter l'expérience du foie lavé ; analyser des données sur les diabètes."],
    avant: "Respiration cellulaire et métabolisme (2de).",
    precisions: "Muscle strié squelettique uniquement ; troponine et tropomyosine non attendues ; un seul exemple de produit dopant.",
    liens: [[11, "Le muscle obéit au message nerveux."], [2, "La mitochondrie descend d'une bactérie."], [6, "Le glucose vient au départ de la photosynthèse."], [13, "Lors d'un stress, adrénaline et cortisol augmentent la glycémie."]],
    ext: ["Physique-chimie : énergie et rendement."] },

  { n: 13, t: "Les réponses de l'organisme face au stress", page: 311, theme: T3, partie: P3, id: "svt-stress", methode: M5,
    sections: [["Le stress aigu, une réponse physiologique adaptative"], ["La mise en place du stress aigu"], ["La résilience : retour à la normale après un stress aigu"], ["Les effets d'un stress chronique sur l'organisme"], ["Un exemple de lutte contre le stress chronique"], ["Des pratiques non médicamenteuses pour lutter contre le stress chronique"]],
    notions: ["Face à un danger, le système limbique déclenche une réponse de stress.", "Réponse rapide par l'adrénaline ; réponse plus lente par l'axe hypothalamus, hypophyse, corticosurrénale (CRH, ACTH, cortisol).", "Le cortisol exerce un rétrocontrôle négatif ; la résilience ramène l'organisme à l'équilibre.", "Un stress chronique dérègle ce rétrocontrôle et altère le cortex préfrontal et l'hippocampe.", "Traitements médicamenteux (benzodiazépines) et pratiques non médicamenteuses (sport, méditation…)."],
    capacites: ["Construire le schéma de la boucle neuro-hormonale du stress.", "Montrer les interactions entre systèmes nerveux, endocrinien et immunitaire.", "Concevoir un protocole pour évaluer une pratique alternative."],
    avant: "Axe hypothalamo-hypophysaire (2de) ; immunité (1re).",
    precisions: "Les effets du cortisol sur l'immunité ne sont pas détaillés ; sensibiliser aux risques des médicaments « anti-stress ».",
    liens: [[11, "Le cerveau, la plasticité et les synapses sont au cœur de la réponse au stress."], [12, "Adrénaline et cortisol mobilisent le glucose pour les muscles."]],
    ext: ["1re : système immunitaire."] },
];

// =====================================================================
// Annabac 2024 SVT Terminale spécialité (Hatier) : fiches et sujets corrigés,
// classés d'après le sommaire « Les sujets et les fiches classés par thème » (p. 4-6).
// [numéro, titre, page, type, origine] ; type : 'ex1' | 'ex2' | 'go' | 'ece'
// Chapitres 6 à 13 : édition 2027 (ed: 2027). Chapitres 1 à 5 : édition 2024, en attendant les pages 2-3 du sommaire 2027.
// Dans l'édition 2024, les chapitres 3, 5, 8 et 10 n'ont pas de sujet dans cette édition : ils étaient
// exclus de l'écrit à l'époque. En 2027, ils peuvent tomber.
// =====================================================================
export const ANNABAC_SVT = {
  titre: "Annabac 2024 SVT Terminale générale (spécialité), Hatier",
  url: "https://www.annabac.com",
  avertissement: "Les pages « Quelles sont les différentes épreuves » de l'Annabac ne sont plus à jour : écrit en juin et non en mars, Grand oral au coefficient 8, et plus aucune partie du programme exclue (les astérisques « ne pouvant faire l'objet d'une évaluation » ne valent plus pour 2027). Grand oral : 10 minutes de présentation puis 10 minutes d'échange, sans partie sur l'orientation, depuis 2023.",
  ch: {
    1: { fiches: [[1, "Le brassage génétique intrachromosomique", 240], [2, "Le brassage génétique interchromosomique", 241], [3, "Analyser et exploiter un arbre familial", 242]],
         sujets: [[1, "Des mécanismes à l'origine de la diversité génétique des individus", 17, 'ex1', "corrigé étape par étape"], [3, "Des mécanismes de diversification génétique", 49, 'ex1', ""], [4, "La myopathie de Duchenne", 57, 'ex2', ""], [27, "Mucoviscidose : mutations et traitement", 270, 'ex2', "France métropolitaine, mars 2023"]] },
    2: { fiches: [[4, "L'origine des mitochondries et des chloroplastes des cellules eucaryotes", 245]],
         sujets: [[2, "L'origine d'une protéine placentaire", 32, 'ex2', "corrigé étape par étape"], [5, "Endosymbiose des mitochondries", 64, 'ex1', ""], [6, "Transferts horizontaux et verticaux chez les bactéries", 69, 'ex2', ""], [33, "Quel a été l'apport de la science à la gestion de la Covid-19 ?", 331, 'go', ""]] },
    4: { fiches: [[5, "Chronologies relative et absolue", 247]],
         sujets: [[7, "Les témoins d'une histoire géologique", 79, 'ex1', "sujet zéro"], [8, "Histoire géologique de la région d'Andlau", 87, 'ex2', "France métropolitaine, septembre 2021"]] },
    6: { ed: 2027, fiches: [[8, "Organisation fonctionnelle et reproduction de la plante", 110]],
         sujets: [[9, "Molécules organiques et germination des graines", 112, 'ex1', "France métropolitaine, mars 2023"]] },
    7: { ed: 2027, fiches: [[8, "Organisation fonctionnelle et reproduction de la plante", 110]],
         sujets: [[10, "Reproduction et hérédité chez les végétaux", 119, 'ex1', "France métropolitaine, septembre 2021"], [11, "Fleur et diversité génétique des végétaux", 125, 'ex1', "France métropolitaine, mai 2022"], [12, "Allogamie chez les angiospermes", 130, 'ex2', "France métropolitaine, mai 2022"]] },
    8: { ed: 2027, fiches: [],
         sujets: [[13, "Production de substances organiques chez les plantes domestiquées", 140, 'ex1', "France métropolitaine, juin 2025"]] },
    9: { ed: 2027, fiches: [[9, "Les variations climatiques passées", 147]],
         sujets: [[14, "Climat et utilisation des combustibles fossiles", 150, 'ex1', "France métropolitaine, mars 2023"], [15, "Étude d'une modification climatique dans la région du lac Salinas au Pérou", 157, 'ex2', "France métropolitaine, mars 2023"], [27, "L'utilisation des isotopes en sciences de la Terre", 264, 'ex1', "France métropolitaine, juin 2026"], [32, "Les sociétés humaines sont-elles dépendantes du climat ? L'exemple de l'Égypte", 322, 'go', ""]] },
    10: { ed: 2027, fiches: [],
          sujets: [[14, "Climat et utilisation des combustibles fossiles", 150, 'ex1', "France métropolitaine, mars 2023"], [16, "Le blanchissement des récifs coralliens", 167, 'ex2', "Amérique du Sud, novembre 2015, ancien bac"], [30, "Conséquences du changement climatique et applications biotechnologiques", 287, 'ex2', "Amérique du Nord, mai 2026"]] },
    11: { ed: 2027, fiches: [[10, "L'arc réflexe myotatique", 175]],
          sujets: [[17, "Tumeur cérébrale et motricité", 176, 'ex1', "France métropolitaine, juin 2024"], [18, "Les conséquences d'une lésion cérébrale", 182, 'ex1', "Amérique du Nord, mai 2025"], [19, "Le syndrome de Guillain-Barré", 187, 'ex2', "Amérique du Nord, mai 2024"], [20, "Modulation de la contraction musculaire", 197, 'ex1', "France métropolitaine, mai 2022"]] },
    12: { ed: 2027, fiches: [[11, "La régulation de la glycémie", 221]],
          sujets: [[21, "La production d'ATP dans les cellules musculaires", 204, 'ex1', ""], [22, "Vitesse de raccourcissement des cellules musculaires", 212, 'ex2', "France métropolitaine, juin 2021"], [23, "Régulation de la glycémie lors d'un jeûne", 224, 'ex2', "France métropolitaine, mai 2022"], [24, "Les besoins en glucose de l'organisme au cours de l'effort", 234, 'ex2', ""], [28, "L'effet incrétine", 270, 'ex2', "France métropolitaine, juin 2026"]] },
    13: { ed: 2027, fiches: [[12, "Mécanismes neuroendocriniens du stress aigu (1)", 241], [13, "Mécanismes neuroendocriniens du stress aigu (2)", 244]],
          sujets: [[25, "Mécanismes neuroendocriniens lors d'un stress aigu", 245, 'ex1', ""], [26, "Stress et transit intestinal", 252, 'ex2', "France métropolitaine, juin 2024"], [33, "Quelles sont les conséquences de l'utilisation de la nicotine sur l'organisme humain ?", 326, 'go', ""]] },
  },
};

// Méthode de l'écrit, reformulée d'après la note de service du 11-9-2026, l'Annabac (p. 15-16)
// et Mes années BAC, Les fiches SVT Tle (Bordas, 2021, fiche 1, p. 5-6)
export const METHODE_ECRIT_SVT = [
  { t: "Exercice 1 · 6 points · synthèse argumentée", etapes: [
    "Lis la question et souligne les mots-clés : ils te donnent la problématique.",
    "Temps conseillé : environ 1 h 30. Au brouillon : 10 à 15 min pour comprendre le sujet et lister les idées, 10 à 15 min pour le plan et l'introduction ; puis 1 h de rédaction et 5 à 10 min de relecture.",
    "Introduction en quatre temps : le grand thème du programme, les notions et définitions du sujet, la problématique mise en évidence, l'annonce du plan rédigée.",
    "Développement : peu de parties, un paragraphe par partie, chacune avec un titre. Si des documents sont fournis, ils illustrent ton propos : on n'attend pas que tu les analyses.",
    "Conclusion : résume ce que tu as démontré et ouvre sur un sujet voisin (souvent un autre chapitre : c'est là que les liens entre chapitres servent).",
    "Un schéma-bilan soigné et légendé rapporte des points, même s'il n'est pas demandé.",
  ] },
  { t: "Exercice 2 · 7 points · raisonnement scientifique à partir de documents", etapes: [
    "Comprendre le sujet : lis tous les documents, note au brouillon ce que chacun apporte au problème posé. Les documents sont souvent inconnus, mais ils s'interprètent avec les notions du programme.",
    "Exploiter les documents : pour chacun, « je vois que… (donnée chiffrée) ; or je sais que… ; donc j'en déduis que… ».",
    "Ne traite pas le sujet « document par document » : croise et regroupe les informations. Tes connaissances complètent les documents, elles ne sont jamais le point de départ. Temps conseillé : environ 1 h 45.",
    "Construire la réponse : reprends le problème en introduction, fais un plan avec titres, indique entre parenthèses les documents utilisés. Tu peux croiser deux documents dans une même partie, l'ordre des documents n'est pas obligatoire.",
    "Conclure : enchaîne les conclusions partielles pour répondre clairement au problème posé, éventuellement avec un schéma-bilan.",
  ] },
  { t: "Maîtrise de la langue · 2 points", etapes: [
    "Phrases complètes, vocabulaire scientifique exact, orthographe relue en fin d'épreuve : garde 10 minutes pour la relecture.",
  ] },
];

// Grand oral : pistes de questions par chapitre (d'après l'Annabac, fiche méthode 1, p. 306-307,
// dont la numérotation des chapitres diffère de Planète SVT) et méthode (fiches 1 à 8, p. 305-321), reformulées.
export const GO_SVT = {
  pistes: {
    1: ["Quelle est la probabilité d'avoir un sosie ?", "Pourquoi la plupart des greffes d'organe sont-elles rejetées ? (lien avec l'immunologie de 1re)"],
    2: ["Existe-t-il des cultures chez les animaux ?", "Comment les langues évoluent-elles au cours du temps ?", "Quel a été l'apport de la science face à la Covid-19 ?"],
    4: ["Quel climat régnait quand s'est formée la roche sous mon lycée ?"],
    5: ["Quel climat régnait quand s'est formée la roche sous mon lycée ?"],
    8: ["Quels sont les avantages et les risques des OGM ?", "Pourquoi conserver les variétés anciennes ?"],
    9: ["Les sociétés humaines dépendent-elles du climat ? L'exemple de l'Égypte"],
    10: ["Comment modéliser l'évolution de la température mondiale ?", "Quelles conséquences du réchauffement sur les échanges économiques entre continents ?", "Pourquoi la combustion industrielle pèse-t-elle autant dans le réchauffement ?"],
    11: ["Quelles sont les conséquences des produits dopants sur l'organisme ?"],
    12: ["Quelles sont les conséquences des produits dopants sur l'organisme ?"],
    13: ["Comment le stress nous fait-il perdre nos moyens ?", "La méditation peut-elle aider à lutter contre le stress ?", "Faut-il préférer le sport aux anxiolytiques pour lutter contre le stress chronique ?", "Les fleurs de Bach soignent-elles le stress, ou est-ce l'effet placebo ?", "Quelles conséquences de la nicotine sur l'organisme ?"],
  },
  methode: [
    { t: "1 · Choisir sa question", etapes: [
      "Elle met en lumière un grand enjeu du programme (de 1re ou de Terminale).",
      "Elle s'explique facilement à l'oral, sans notes.",
      "Tu prépares deux questions : une par spécialité, ou une sur une spécialité et une transversale, ou deux transversales. Le jury en choisit une.",
      "Ce n'est pas une simple question de cours : elle pose un problème. Elle peut relier tes deux spécialités ou une autre matière (philo, physique-chimie…).",
      "Teste-la en la « pitchant » à tes proches en 1 minute : si elle les intéresse, c'est bon signe.",
    ] },
    { t: "2 · Se documenter", etapes: [
      "Fais une liste de mots-clés pour chercher sur Internet et au CDI.",
      "Va du plus général (manuel, encyclopédie) au plus spécialisé.",
      "Vérifie chaque site : qui est l'auteur ? de quand datent les informations ? est-ce argumenté ?",
      "Fais une fiche par document : source complète (titre, auteur, date, pages), sujet, idées clés, une citation.",
    ] },
    { t: "3 · Organiser ses idées", etapes: [
      "Regroupe tes idées en grands axes, avec une carte mentale : la question au centre, une branche et une couleur par axe.",
      "Bloqué ? Une idée par post-it, puis déplace-les jusqu'à ce qu'elles s'enchaînent.",
      "Plan thématique si la question se découpe en sous-questions ; plan dialectique (thèse, antithèse, synthèse) si elle pose un débat.",
    ] },
    { t: "4 · Le jour J", etapes: [
      "20 minutes de préparation : tu peux écrire un support sur papier (plan, mots-clés, schéma, courbe). Il n'est pas noté. Aucun autre matériel, rien de numérique.",
      "10 minutes debout : explique pourquoi tu as choisi cette question, présente-la, puis réponds-y. Tu peux t'appuyer sur ton support et le montrer, mais pas le donner au jury.",
      "10 minutes d'échange avec le jury (deux professeurs de matières différentes), assis ou debout au choix. Un tableau est disponible si tu veux.",
      "Ce format existe depuis 2023 : les livres et annales plus anciens décrivent un exposé de 5 minutes et un temps sur l'orientation, qui n'existent plus.",
    ] },
  ],
};

// =====================================================================
// Sujets tombés au bac (sujets officiels). Pistes de correction rédigées pour DÉCLIC,
// en s'aidant d'une proposition de correction d'un professeur agrégé (non officielle).
// Barème 2026 : exercice 1 sur 7, exercice 2 sur 8. À partir de 2027 : 6 + 7 + 2 points de langue.
// =====================================================================
export const SUJETS_BAC_SVT = [
  { annee: 2026, centre: 'Métropole', date: 'mardi 16 juin 2026', ex: 1, pts: 7, ch: [13, 11, 12],
    titre: 'Stress et fuite',
    question: "Expliquer comment l'intervention du système nerveux dans la réaction de stress et dans le mouvement volontaire permet à l'organisme de prendre la fuite de manière efficace.",
    pistes: [
      "Introduction : définir stress aigu, agent stresseur, mouvement volontaire ; problématique ; plan en deux parties.",
      "I. La réaction de stress : le système limbique (amygdale) et l'hypothalamus détectent le danger. Réponse rapide : hypothalamus → moelle épinière → médullosurrénales → adrénaline (cœur et respiration accélérés, glucose libéré). Réponse durable : CRH → ACTH → cortisol. Exemple : un patient dont l'amygdale est lésée ne montre plus de réaction de peur.",
      "II. Le mouvement volontaire : cortex moteur → voie motrice dans la moelle épinière → motoneurone → jonction neuromusculaire (acétylcholine) → contraction, qui utilise l'ATP produit grâce au glucose et au dioxygène apportés. Exemple : une section de la moelle épinière empêche la marche même si le cerveau est intact.",
      "Conclusion et schéma fonctionnel : danger → stress (énergie disponible) + commande motrice (muscles) → fuite efficace.",
    ] },
  { annee: 2026, centre: 'Métropole', date: 'mardi 16 juin 2026', ex: 2, pts: 8, ch: [9, 10],
    titre: "Effets d'éruptions volcaniques majeures sur la température atmosphérique",
    question: "Expliquer comment des éruptions volcaniques majeures ont pu provoquer des variations de température atmosphérique à différentes échelles de temps.",
    pistes: [
      "Documents : grandes provinces magmatiques (trapps de Sibérie, du Deccan…), gaz émis (SO₂, CO₂), éruption du Pinatubo (1991), altération des basaltes, chronologie des effets.",
      "Court terme (quelques années) : le SO₂ forme des aérosols soufrés qui renvoient l'énergie solaire (albédo ↑) : refroidissement. Pinatubo : moins de rayonnement solaire au sol, anomalie de température négative.",
      "Moyen terme (milliers d'années) : le CO₂ émis renforce l'effet de serre : réchauffement.",
      "Long terme (millions d'années) : l'altération des basaltes consomme du CO₂ atmosphérique (bilan des deux réactions : 1 CO₂ consommé) : refroidissement.",
      "Bilan : refroidissement, puis réchauffement, puis refroidissement, selon l'échelle de temps. Lien avec le chapitre 9 (le CO₂ et la tectonique règlent le climat sur les temps longs).",
    ] },
  { annee: 2026, centre: 'Métropole', date: 'mercredi 17 juin 2026', ex: 1, pts: 7, ch: [4, 9],
    titre: "L'utilisation des isotopes en sciences de la Terre",
    question: "Expliquer comment l'étude de rapports isotopiques permet de retracer des variations climatiques passées et de dater des objets géologiques.",
    pistes: [
      "I. Isotopes stables et climat : δ¹⁸O des glaces (plus négatif = plus froid) et des carbonates marins (sens inverse) ; alternance glaciaire / interglaciaire tous les 100 000 ans environ ; cycles de Milankovitch amplifiés par l'albédo et le CO₂.",
      "II. Isotopes radioactifs et datation : élément père → élément fils à vitesse constante, période ; l'âge est celui de la fermeture du système ; choix du chronomètre selon l'âge supposé (¹⁴C jusqu'à environ 50 000 ans, K-Ar, Rb-Sr avec l'isochrone dont la pente augmente avec l'âge).",
      "Exemples attendus : une carotte de glace de l'Antarctique, la datation d'un granite par isochrone, un bois pris dans une coulée volcanique daté au ¹⁴C.",
      "Conclusion : les isotopes fournissent à la fois un thermomètre et un chronomètre.",
    ] },
  { annee: 2026, centre: 'Métropole', date: 'mercredi 17 juin 2026', ex: 2, pts: 8, ch: [12],
    titre: "L'effet incrétine",
    question: "Déterminer les mécanismes qui expliquent pourquoi l'ingestion de glucose par voie orale provoque une élévation de l'insulinémie plus grande qu'une injection de glucose par voie sanguine (effet incrétine).",
    pistes: [
      "Doc. 1 : pour une même glycémie, l'insulinémie est plus forte par voie orale, et seule la voie orale fait augmenter le GLP-1, une hormone de l'intestin.",
      "Doc. 2 : le glucose qui passe dans l'intestin déclenche la sécrétion de GLP-1 ; le saccharose non digéré (témoin) ne le fait pas.",
      "Doc. 3 : les récepteurs au GLP-1 se trouvent sur les cellules β des îlots de Langerhans, qui sécrètent l'insuline.",
      "Doc. 4 : le GLP-1 augmente l'expression du gène de l'insuline (plus d'ARNm) et renforce la sécrétion d'insuline en présence de glucose.",
      "Bilan : par voie orale, deux signaux agissent sur les cellules β (la glycémie et le GLP-1) ; par injection, un seul. Ouverture : des médicaments imitant le GLP-1 sont utilisés contre le diabète de type 2.",
    ] },
];

// Argumenter en SVT : d'après les fiches méthode de Y. Bellagha (licence CC BY-NC-SA)
// et les documents de méthode de l'enseignant de SVT de l'établissement (2025-2026), reformulés.
// Exemples choisis dans le programme de Terminale.
export const ARGUMENTER_SVT = {
  intro: "Un argument scientifique est une information ou un raisonnement qui justifie une affirmation ou répond à un problème scientifique. Il s'appuie sur des faits vérifiables, pas sur une opinion. Tes arguments viennent de trois sources : les documents du sujet, ton cours et tes TP.",
  types: [
    { k: 'obs', ico: '🔎', t: 'Par observation', d: "Ce que l'on voit directement : sur le terrain, au microscope, sur une photo.", ex: "Dans les métagabbros du Queyras, on observe de la glaucophane, <u class=\"cx-cons\">donc</u> ces roches ont été enfouies à haute pression : elles témoignent d'une subduction." },
    { k: 'exp', ico: '🧪', t: 'Par expérience', d: "Un protocole qui fait varier un seul facteur, comparé à un témoin : il établit une relation de cause à effet.", ex: "Le dioxygène rejeté a la même teneur en ¹⁸O que l'eau et non que le CO₂ (Ruben et Kamen) ; <u class=\"cx-cons\">c'est pourquoi</u> on sait que l'O₂ de la photosynthèse vient de l'eau." },
    { k: 'mod', ico: '🖥️', t: 'Par modélisation', d: "Une représentation construite à partir de données : maquette, simulation, modèle moléculaire.", ex: "Le modèle moléculaire montre le récepteur à l'acétylcholine maintenu fermé par le curare ; <u class=\"cx-cons\">ainsi</u>, le curare empêche la transmission à la plaque motrice." },
    { k: 'num', ico: '📊', t: 'Par valeurs numériques', d: "Des mesures, des calculs, des comparaisons chiffrées, toujours avec l'unité.", ex: "La glycémie à jeun de ce patient est de 1,40 g/L à deux reprises, <u class=\"cx-nuan\">or</u> le seuil du diabète est de 1,26 g/L : <u class=\"cx-cons\">donc</u> ce patient est diabétique." },
  ],
  attention: "Un schéma qui décrit (un cœur dessiné avec ses cavités) n'est pas un argument : il ne prouve rien. Un schéma devient un argument quand il explique un mécanisme ou présente des résultats.",
  structure: ["L'information scientifique (observation, expérience, modèle ou valeur)", 'Le connecteur logique', 'La conclusion : ce que cela montre'],
  structureEx: "Au microscope, on observe un noyau dans chaque cellule, <u class=\"cx-cons\">donc</u> ce sont des cellules eucaryotes.",
  familles: [
    { k: 'cause', t: 'Cause : justifier', l: 'car, parce que, puisque, en raison de, grâce à, à cause de, sous l\'effet de, étant donné que, du fait que' },
    { k: 'cons', t: 'Conséquence : conclure', l: 'donc, ainsi, c\'est pourquoi, par conséquent, de ce fait, d\'où, si bien que, en conséquence' },
    { k: 'nuan', t: 'Opposition, nuance : comparer, limiter', l: 'or, mais, cependant, en revanche, pourtant, toutefois, néanmoins, alors que, tandis que' },
    { k: 'illu', t: 'Illustration, ajout : appuyer', l: 'en effet, par exemple, de plus, notamment, en particulier, c\'est-à-dire, de même, ainsi que' },
    { k: 'hyp', t: 'Hypothèse, condition', l: 'si, à condition que, dans l\'hypothèse où, en supposant que, probablement, sans doute' },
    { k: 'ordre', t: 'Ordonner, conclure', l: 'd\'abord, ensuite, enfin, d\'une part… d\'autre part ; en conclusion, finalement, en définitive' },
  ],
  retenir: "Chaque argument relie une donnée à une conclusion par un connecteur. Varie les connecteurs : ton raisonnement devient fluide et facile à suivre pour le correcteur. Le trio du bac : « je vois que… », « or je sais que… », « donc j'en déduis que… ».",
  consignes: {
    cols: ['Exercice 1 · 6 points · connaissances et argumentation', 'Exercice 2 · 7 points · raisonnement à partir de documents'],
    rows: [
      ['Ce qu\'on attend', "Mobiliser et organiser ses connaissances avec le vocabulaire exact ; argumenter avec des expériences, observations, exemples (parfois tirés d'un document fourni, sans l'analyser).", "Choisir une démarche pour résoudre un problème, analyser un ensemble de documents et intégrer leur analyse, en mobilisant ses connaissances."],
      ['Au brouillon', "Lire le sujet, lister les mots-clés et leurs définitions ; lister les arguments (au moins un par partie) et les schémas possibles ; trier pour éviter le hors-sujet ; faire le plan.", "Dans chaque document, souligner le témoin et les valeurs à comparer ; tableau « ce que je vois / ce que j'en déduis » (une déduction = un argument) ; regrouper les documents par idée."],
      ['Introduction', "Définir les mots-clés, poser le problème sous forme de question, annoncer le plan.", "Poser le problème, annoncer la démarche (les grands axes du raisonnement)."],
      ['Développement', "Paragraphes avec titres, un argument par paragraphe, mini-conclusion à la fin de chacun ; schémas titrés et légendés.", "En général deux parties ; partir des documents ET des connaissances ; valeurs chiffrées, comparaison au témoin ; liens de cause, de chronologie, de lieu entre documents ; démarche visible du début à la fin."],
      ['Conclusion', "Bilan (une phrase par partie), réponse au problème, ouverture.", "Bilan, réponse claire au problème, éventuellement un schéma-bilan, ouverture."],
    ],
    note: "Bac 2027 (note de service du 11 septembre 2026, BO spécial n° 4 du 17 septembre 2026) : écrit de 3 h 30 noté sur 15, dont exercice 1 sur 6 points, exercice 2 sur 7 points et 2 points pour l'orthographe et la syntaxe. Candidats individuels : pas d'ECE, la note d'écrit est ramenée sur 20.",
  },
  credit: "D'après les fiches méthode « Argumenter en SVT » de Y. Bellagha (licence CC BY-NC-SA) et les documents de méthode de ton enseignant de SVT. Cette section est partagée sous la même licence.",
};
