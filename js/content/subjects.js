// =====================================================================
// DÉCLIC — catalogue des filières, matières et chapitres
// Pour ajouter un chapitre complet : créer un fichier dans js/content/
// sur le modèle de droit-contrat.js, l'importer ici et indiquer son id
// dans la liste de la matière (champ "id").
// Les chapitres sans "id" sont affichés « bientôt ».
// Intitulés repris des programmes officiels et des manuels de référence ;
// à faire valider par les enseignants avant ajout du contenu.
// =====================================================================
import { META } from './catalogue.js';
import { PROGRAMME_MATHS_TECHNO } from './programme-maths-techno.js';
import { PROGRAMME_MSGN_TLE } from './programme-msgn-tle.js';
import { PROGRAMME_MERCATIQUE_TLE } from './programme-mercatique-tle.js';
import { PROGRAMME_MATHS_TLE, SOURCE_MATHS, GO_MATHS } from './programme-maths-tle.js';
import { PROGRAMME_SVT_TLE, SOURCE_SVT, ANNABAC_SVT, METHODE_ECRIT_SVT, GO_SVT, SUJETS_BAC_SVT, ARGUMENTER_SVT } from './programme-svt-tle.js';
import { PROGRAMME_PC_TLE, SOURCE_PC, METHODE_ECRIT_PC, GO_PC } from './programme-pc-tle.js';

export { META };
// Contenu complet des chapitres, téléchargé à la demande (un fichier par groupe de chapitres).
export const CHAPTERS = {};
const LOADING = {};
export function loadChapters(ids) {
  const files = [...new Set(ids.filter((id) => META[id] && !CHAPTERS[id]).map((id) => META[id].file))];
  return Promise.all(files.map((f) => (LOADING[f] ||= import('./' + f).then((m) => { [].concat(m.default).forEach((c) => { CHAPTERS[c.id] = c; }); }).catch((e) => { delete LOADING[f]; throw e; }))));
}

// Clés de filière : 'stmg1' = 1re STMG ; 'stmg' et 'generale' = Terminale (clés d'origine conservées
// pour ne pas casser les comptes déjà créés).
export const FILIERES = {
  stmg1: { nom: '1re STMG', court: '1re STMG', desc: 'Management, sciences de gestion et numérique, droit, économie' },
  generale1: { nom: '1re générale', court: '1re générale', desc: 'Mathématiques, physique-chimie, SVT, histoire-géographie, enseignement scientifique, EMC, français, langues' },
  stmg: { nom: 'Terminale STMG', court: 'Tle STMG', desc: 'Sciences et technologies du management et de la gestion' },
  generale: { nom: 'Terminale générale', court: 'Tle générale', desc: 'Enseignements de spécialité' },
};

const L = (arr) => arr.map((x) => (Array.isArray(x) ? { t: x[0], id: x[1] } : { t: x }));

export const SUBJECTS = [
  // ---------------- 1re STMG (manuels Hachette « Objectif Bac », éd. 2025)
  { id: 'management1', filiere: 'stmg1', nom: 'Management', couleur: 'menthe', fiches: [['consigne', 'Comprendre la consigne'], ['auteurs-gestion', 'Les auteurs en gestion']], icon: 'compass', manuel: 'Objectif Bac Management 1re STMG, Hachette, éd. 2025',
    chapitres: L(Object.entries(META).filter(([, m]) => m.file === 'management-1re.js').map(([id, m]) => [m.title, id])) },
  { id: 'sgn1', filiere: 'stmg1', nom: 'Sciences de gestion et numérique', couleur: 'bleu', fiches: [['consigne', 'Comprendre la consigne'], ['auteurs-gestion', 'Les auteurs en gestion']], icon: 'chart', manuel: 'Objectif Bac SDGN 1re STMG, Hachette, éd. 2025',
    chapitres: L([["Les différents types d'organisation", "sgn1-types"], ["L'identité et le comportement de l'individu dans l'organisation", "sgn1-individu"], ["La communication interpersonnelle et les phénomènes relationnels", "sgn1-communication"], ["Les interactions de l'individu au sein d'un groupe", "sgn1-groupe"], ["La gestion efficace de l'activité de travail", "sgn1-activite"], ["L'évaluation et la rétribution des Hommes au travail", "sgn1-retribution"], ["Transformer l'information en ressource stratégique grâce au numérique", "sgn1-information"], ["Le numérique, facilitateur de l'intelligence collective", "sgn1-collectif"], ["Le système numérique pour améliorer les processus", "sgn1-processus"], ["Les valeurs ajoutée et partenariale", "sgn1-ajoutee"], ["Les valeurs financière, actionnariale et boursière", "sgn1-financiere"], ["La valeur perçue", "sgn1-percue"], ["Relation coût, marge, prix et qualité", "sgn1-marge"], ["La performance globale de l'organisation", "sgn1-performance"], ["Le temps, paramètre des décisions de gestion", "sgn1-temps"], ["Les outils d'aide à la décision et à la gestion du temps", "sgn1-outils"], ["La gestion des risques", "sgn1-risques"]]) },
  { id: 'droit1', filiere: 'stmg1', nom: 'Droit', couleur: 'lavande', icon: 'scale', manuel: 'Objectif Bac Droit 1re STMG, Hachette, éd. 2025',
    fiches: [['consigne', 'Comprendre la consigne'], ['classer-sources', 'Classer des sources'], ['cas-droit', 'Résoudre un cas'], ['qualifier', '1. Qualifier'], ['probleme-droit', '2. Poser le problème'], ['trouver-regle', '3. Trouver la règle'], ['rediger-solution', '4. Appliquer et conclure'], ['lire-decision', 'Lire une décision de justice'], ['but-regle', 'Expliquer une règle']],
    chapitres: L([["Le droit, ses fonctions et la règle de droit", "dr1-regle"], ["Les sources du droit", "dr1-sources"], ["Le litige", "dr1-litige"], ["La preuve", "dr1-preuve"], ["Le recours au juge", "dr1-juge"], ["La personne juridique", "dr1-personne"], ["La capacité et l'incapacité", "dr1-capacite"], ["Le patrimoine", "dr1-patrimoine"], ["Les droits extrapatrimoniaux", "dr1-extrapatrimoniaux"], ["Le droit de propriété", "dr1-propriete"]]) },
  { id: 'economie1', filiere: 'stmg1', nom: 'Économie', couleur: 'peche', icon: 'chart', manuel: 'Objectif Bac Économie 1re STMG, Hachette, éd. 2025',
    fiches: [['consigne', 'Comprendre la consigne'], ['mecanisme', 'Expliquer un mécanisme'], ['auteurs-eco', 'Les économistes'], ['calculs', 'Pourcentages et évolutions'], ['valeur-volume', 'Valeur, volume, par habitant'], ['texte-eco', 'Analyser un texte'], ['document', 'Lire un tableau ou un graphique'], ['argumentation-eco', 'Argumenter avec des documents']],
    chapitres: L([["L'économie, c'est pas sorcier !", "ec1-intro"], ["Les décisions du consommateur", "ec1-consommateur"], ["Les décisions du producteur", "ec1-producteur"], ["Les échanges économiques à la loupe", "ec1-echanges"], ["La combinaison des facteurs de production", "ec1-facteurs"], ["La mesure de la production", "ec1-production"], ["Les revenus", "ec1-revenus"], ["L'arbitrage entre consommation et épargne", "ec1-epargne"], ["Le pouvoir d'achat et la consommation des ménages", "ec1-pouvoir"], ["Le financement de l'activité économique", "ec1-financement"], ["Le rôle des banques et des marchés financiers", "ec1-banques"], ["Le degré de concurrence selon les marchés", "ec1-concurrence"], ["Les stratégies pour dépasser l'intensité concurrentielle", "ec1-strategies"]]) },

  // ---------------- Terminale STMG (pochettes Nathan « Réflexe », éd. 2026)
  { id: 'hg1', filiere: 'stmg1', nom: 'Histoire-géographie', couleur: 'peche', icon: 'compass',
    auBacTitre: 'Pour toi, candidat individuel :', auBac: "en fin de 1re, un écrit de 2 heures sur le programme de 1re (coefficient 3). Partie 1 : des questions de cours : définir, dater, localiser, justifier (10 points). Partie 2 : une analyse de document(s) sur un sujet d'étude à choisir (10 points). L'EMC est évalué à part.", auBacUrl: 'https://www.education.gouv.fr/bo/21/Hebdo31/MENE2121383N.htm', auBacLien: 'Format officiel de l\'évaluation',
    manuel: 'Histoire-Géographie-EMC 1re séries technologiques, Hachette Technique, éd. 2025',
    livre: ['p. 16', 'p. 48', 'p. 80', 'p. 112', 'p. 144', 'p. 176', 'p. 208', 'p. 240'],
    fiches: [['consigne', 'Comprendre la consigne'], ['document', 'Lire un tableau ou un graphique']],
    chapitres: L([["Histoire : la Révolution française et l'Europe (1789-1815)", "hg1-revolution"], ["Histoire : la France de 1848 à 1870", "hg1-1848-1870"], ["Histoire : la Troisième République et l'empire colonial", "hg1-troisieme-republique"], ["Histoire : la Première Guerre mondiale et la fin des empires", "hg1-grande-guerre"], ["Géographie : la métropolisation", "hg1-metropolisation"], ["Géographie : les espaces de la production", "hg1-espaces-productifs"], ["Géographie : les espaces ruraux", "hg1-espaces-ruraux"], ["Géographie : la Chine", "hg1-chine"]]) },
  { id: 'maths1', filiere: 'stmg1', nom: 'Mathématiques', couleur: 'bleu', icon: 'sigma',
    auBacTitre: 'Attention, deux écrits en fin de 1re :', auBac: "1) l'épreuve anticipée : 2 heures, coefficient 2, <b>sans calculatrice</b> (6 points d'automatismes, 14 points d'exercices). 2) l'évaluation de l'année des candidats individuels : 2 heures, coefficient 3. Entraîne-toi aussi avec la page Automatismes.", auBacUrl: 'https://www.education.gouv.fr/bo/2026/Special4/MENE2622640N', auBacLien: 'Texte officiel de l\'épreuve anticipée',
    manuel: 'Mathématiques 1re séries technologiques, Hachette Technique, éd. 2025',
    chapitres: L([["Les suites : calculer, dessiner, comparer", "math1-suites"], ["Suites arithmétiques et géométriques", "math1-arith-geo"], ["Les fonctions et le taux de variation", "math1-fonctions"], ["Fonctions du second et du troisième degré", "math1-degre-2-3"], ["La dérivation", "math1-derivation"], ["Tableaux croisés et probabilités conditionnelles", "math1-conditionnelles"], ["Nuages de points et droite d'ajustement", "math1-ajustement"], ["Épreuves répétées et variables aléatoires", "math1-variables-aleatoires"], ["Ensembles et logique : le vocabulaire", "math1-ensembles-logique"]]) },
  { id: 'maths1g', filiere: 'generale1', nom: 'Mathématiques (spécialité)', couleur: 'bleu', icon: 'sigma',
    auBacTitre: 'En fin de 1re :', auBac: "1) l'épreuve anticipée, pour tout le monde : 2 heures, coefficient 2, sans calculatrice (6 points d'automatismes, 14 points d'exercices). 2) si tu arrêtes la spécialité maths : un écrit de 2 heures sur tout le programme de 1re, coefficient 8. Entraîne-toi aussi avec la page Automatismes.", auBacUrl: 'https://www.education.gouv.fr/bo/2026/Special4/MENE2622640N', auBacLien: 'Texte officiel de l\'épreuve anticipée',
    manuelNote: 'Barbazo Mathématiques 1re spécialité, Hachette, éd. 2019',
    chapitres: L([["Les suites : générer, étudier, imaginer la suite", "m1g-suites"], ["Suites arithmétiques et géométriques", "m1g-arith-geo"], ["Le second degré : trois formes, un discriminant", "m1g-second-degre"], ["Nombre dérivé et tangente", "m1g-nombre-derive"], ["Fonction dérivée, variations et optimisation", "m1g-derivees-variations"], ["La fonction exponentielle", "m1g-exponentielle"], ["Le cercle trigonométrique", "m1g-trigonometrie"], ["Le produit scalaire", "m1g-produit-scalaire"], ["Géométrie repérée : droites et cercles", "m1g-geometrie-reperee"], ["Probabilités conditionnelles et indépendance", "m1g-conditionnelles"], ["Variables aléatoires : espérance, variance, simulation", "m1g-variables-aleatoires"], ["Raisonner et programmer : logique et listes", "m1g-logique-python"]]) },
  { id: 'hg1g', filiere: 'generale1', nom: 'Histoire-géographie', couleur: 'peche', icon: 'compass',
    auBacTitre: 'Pour toi, candidat individuel :', auBac: "en fin de 1re, un écrit de 2 heures sur le programme de 1re (coefficient 3). Partie 1 : une question problématisée, réponse rédigée (10 points). Partie 2 : une analyse de document(s) ou un croquis (10 points). Si l'une est en histoire, l'autre est en géographie : révise les deux. L'EMC est évalué à part.", auBacUrl: 'https://www.education.gouv.fr/bo/21/Hebdo31/MENE2121383N.htm', auBacLien: 'Format officiel de l\'évaluation',
    manuelNote: 'Histoire-Géographie 1re, Belin Éducation, éd. 2019',
    fiches: [['consigne', 'Comprendre la consigne'], ['document', 'Lire un tableau ou un graphique']],
    chapitres: L([["Histoire : la Révolution française et l'Empire", "hg1g-revolution-empire"], ["Histoire : l'Europe entre restauration et révolution (1814-1848)", "hg1g-restauration-revolutions"], ["Histoire : la difficile entrée dans l'âge démocratique (1848-1870)", "hg1g-republique-empire"], ["Histoire : l'industrialisation et la société (1848-1871)", "hg1g-industrialisation"], ["Histoire : la France et la construction de nouveaux États", "hg1g-nouveaux-etats"], ["Histoire : la mise en œuvre du projet républicain (1870-1914)", "hg1g-projet-republicain"], ["Histoire : permanences et mutations de la société jusqu'en 1914", "hg1g-societe-1914"], ["Histoire : métropole et colonies", "hg1g-metropole-colonies"], ["Histoire : la Grande Guerre, un embrasement mondial", "hg1g-guerre-etapes"], ["Histoire : les sociétés en guerre", "hg1g-societes-guerre"], ["Histoire : sortir de la guerre", "hg1g-sortir-guerre"], ["Géographie : la métropolisation", "hg1g-metropolisation"], ["Géographie : les espaces et les acteurs de la production", "hg1g-espaces-productifs"], ["Géographie : les espaces ruraux", "hg1g-espaces-ruraux"], ["Géographie : la Chine", "hg1g-chine"]]) },
  { id: 'pc1', filiere: 'generale1', nom: 'Physique-chimie', couleur: 'peche', icon: 'flask', manuel: 'Physique-Chimie 1re spécialité, Hatier, éd. 2019',
    livre: ["ch. 1, p. 12", "ch. 2, p. 36", "ch. 3, p. 62", "ch. 4, p. 84", "ch. 5, p. 106", "ch. 6, p. 128", "ch. 7, p. 150", "ch. 8, p. 172", "ch. 9, p. 194", "ch. 10, p. 216", "ch. 11, p. 238", "ch. 12, p. 260", "ch. 13 et 14, p. 282", "ch. 15, p. 326", "ch. 16, p. 350", "ch. 16, p. 350", "ch. 17, p. 378"],
    auBacTitre: 'Pour toi, candidat individuel :', auBac: "si tu gardes cette spécialité en Terminale, le programme de 1re sert de base à l'épreuve du bac. Si tu l'arrêtes en fin de 1re, tu passes un écrit de 2 heures (coefficient 8) sur ce programme.", auBacUrl: 'https://www.education.gouv.fr/bo/2026/Hebdo3/MENE2534911N', auBacLien: 'Évaluations des candidats individuels',
    fiches: [['unites', 'Unités et conversions'], ['isoler', 'Transformer une formule'], ['graphique-sciences', 'Graphiques'], ['vecteurs', 'Forces et vecteurs'], ['equation-chimie', 'Équation chimique']],
    chapitres: L([["Quantité de matière, concentration et absorbance","pc1-concentration"],["Oxydoréduction et avancement d'une réaction","pc1-oxydoreduction"],["Le titrage colorimétrique","pc1-titrage"],["Schémas de Lewis, géométrie et polarité","pc1-lewis"],["Cohésion, dissolution et extraction","pc1-cohesion-dissolution"],["Structure des entités organiques","pc1-organique"],["Synthèses organiques et rendement","pc1-synthese"],["Combustions et énergie","pc1-combustions"],["Interactions fondamentales et champs","pc1-interactions-champs"],["Les fluides au repos","pc1-fluides"],["Mouvement et somme des forces","pc1-mouvement-forces"],["Aspects énergétiques des phénomènes électriques","pc1-energie-electrique"],["Aspects énergétiques des phénomènes mécaniques","pc1-energie-mecanique"],["Les ondes mécaniques","pc1-ondes"],["Images et lentilles convergentes","pc1-lentilles"],["La couleur des objets","pc1-couleurs"],["Les modèles de la lumière","pc1-lumiere"]]) },
  { id: 'svt1', filiere: 'generale1', nom: 'SVT', couleur: 'menthe', icon: 'dna',
    manuel: 'SVT 1re spécialité, Belin',
    auBacTitre: 'Pour toi, candidat individuel :', auBac: "si tu gardes cette spécialité en Terminale, le programme de 1re sert de base à l'épreuve du bac. Si tu l'arrêtes en fin de 1re, tu passes un écrit de 2 heures (coefficient 8) sur ce programme.", auBacUrl: 'https://www.education.gouv.fr/bo/2026/Hebdo3/MENE2534911N', auBacLien: 'Évaluations des candidats individuels',
    fiches: [['unites', 'Unités et conversions'], ['graphique-sciences', 'Graphiques']],
    chapitres: L([["Les divisions cellulaires des eucaryotes","svt1-divisions"],["La réplication de l'ADN","svt1-replication"],["Mutations de l'ADN et variabilité génétique","svt1-mutations"],["L'histoire humaine lue dans son génome","svt1-histoire-humaine"],["L'expression du patrimoine génétique","svt1-expression"],["Les enzymes, des biomolécules catalyseurs","svt1-enzymes"],["La structure du globe terrestre","svt1-structure-globe"],["La mobilité des plaques et les dorsales","svt1-plaques-dorsales"],["Les zones de subduction et de collision","svt1-subduction-collision"],["Les écosystèmes : des interactions dynamiques","svt1-ecosystemes"],["L'humanité et les écosystèmes","svt1-services-ecosystemiques"],["Mutations, patrimoine génétique et santé","svt1-genes-sante"],["Cancers et résistance aux antibiotiques","svt1-cancer-antibiotiques"],["Le système immunitaire : inné et adaptatif","svt1-immunite"],["Vaccins et immunothérapie","svt1-vaccins"]]) },
  { id: 'es1', filiere: 'generale1', nom: 'Enseignement scientifique', couleur: 'lavande', icon: 'flask',
    auBacTitre: 'Pour toi, candidat individuel :', auBac: "en fin de 1re, un écrit de 2 heures (coefficient 3). Avec la spécialité maths : tu choisis deux exercices parmi trois, chacun sur un des quatre thèmes de l'année, 10 points chacun. Réviser au moins trois thèmes à fond te laisse un vrai choix.", auBacUrl: 'https://www.education.gouv.fr/bo/2026/Hebdo3/MENE2534911N', auBacLien: 'Texte officiel, janvier 2026',
    manuelNote: 'Enseignement scientifique 1re, Hachette, éd. 2019 (ancien programme)',
    fiches: [['unites', 'Unités et conversions'], ['isoler', 'Transformer une formule'], ['graphique-sciences', 'Graphiques']],
    chapitres: L([["Les éléments chimiques : de l'étoile à nous", "es1-elements"], ["Des édifices ordonnés : les cristaux", "es1-cristaux"], ["Une structure complexe : la cellule vivante", "es1-cellule"], ["Le rayonnement solaire", "es1-rayonnement-solaire"], ["Le bilan radiatif terrestre", "es1-bilan-radiatif"], ["De la photosynthèse à l'énergie des êtres vivants", "es1-photosynthese-nutrition"], ["Une diversité de sources d'énergie", "es1-sources-energie"], ["La forme de la Terre", "es1-forme-terre"], ["L'histoire de l'âge de la Terre", "es1-age-terre"], ["La Terre dans l'Univers", "es1-terre-univers"], ["Son et musique", "es1-son-musique"], ["Le son, une information à coder", "es1-son-coder"], ["Entendre et protéger son audition", "es1-audition"], ["Raisonner en scientifique : l'esprit critique", "es1-esprit-critique"]]) },
  { id: 'emc1', filiere: 'stmg1', commune: ['stmg1', 'generale1'], voie: { nom: 'Première générale et technologique', court: '1re' }, nom: 'EMC', couleur: 'menthe', icon: 'scale', manuel: 'Histoire-Géographie-EMC 1re séries technologiques, Hachette Technique, éd. 2025',
    livre: ['p. 270', 'p. 272', 'p. 274', 'p. 276', 'axe 2, après la p. 279', 'axe 2, après la p. 279'],
    auBacTitre: 'Pour toi, candidat individuel :', auBac: "en fin de 1re, un écrit d'une heure, noté sur 20 (coefficient 1) : une seule question sur le programme de 1re, sans document. Il faut un exemple, les valeurs en jeu, plusieurs positions et ton avis argumenté.", auBacUrl: 'https://www.education.gouv.fr/bo/2026/Hebdo35/MENE2622365N', auBacLien: 'Texte officiel, septembre 2026',
    fiches: [['consigne', 'Comprendre la consigne']],
    chapitres: L([['La solidarité, un projet pour la Nation', 'emc1-solidarite'], ["L'égalité entre les femmes et les hommes", 'emc1-femmes-hommes'], ['Lutter contre les discriminations et le racisme', 'emc1-discriminations'], ['La laïcité, une liberté pour tous', 'emc1-laicite'], ['Une République, des territoires, une nationalité', 'emc1-nation-territoires'], ['Se souvenir et se défendre ensemble', 'emc1-memoire-defense']]) },
  { id: 'msgn', filiere: 'stmg', nom: 'Management, sciences de gestion et numérique', couleur: 'menthe', fiches: [['consigne', 'Comprendre la consigne'], ['auteurs-gestion', 'Les auteurs en gestion']], icon: 'compass', manuel: 'Réflexe MSGN Tle STMG, Nathan, éd. 2026',
    auBac: 'L\'écrit dure 4 heures : plusieurs dossiers avec des documents et des questions. Il porte sur ce programme commun ; les notions de 1re peuvent servir. L\'orthographe et la syntaxe comptent pour 2 points sur 20. La mercatique n\'est pas au programme de l\'écrit.', auBacUrl: 'https://www.education.gouv.fr/bo/2026/Hebdo44/MENE2627404N',
    chapitres: PROGRAMME_MSGN_TLE.map((c) => ({ t: c.t, id: c.id, prog: c })) },
  { id: 'droit', filiere: 'stmg', nom: 'Droit', couleur: 'lavande', icon: 'scale', manuel: 'Réflexe Droit Tle STMG, Nathan, éd. 2026',
    livre: ['ch. 1 et 2, p. 7', 'ch. 3 et 4, p. 37', 'ch. 5 et 6, p. 69', 'ch. 7, p. 95', 'ch. 8, p. 109', 'ch. 9, p. 125', 'ch. 10, p. 137', 'ch. 11, p. 145'],
    fiches: [['consigne', 'Comprendre la consigne'], ['cas-droit', 'Résoudre un cas'], ['qualifier', '1. Qualifier'], ['probleme-droit', '2. Poser le problème'], ['trouver-regle', '3. Trouver la règle'], ['rediger-solution', '4. Appliquer et conclure'], ['choisir-regime', 'Trouver le régime de responsabilité'], ['lire-contrat', 'Lire un contrat'], ['lire-decision', 'Lire une décision de justice'], ['but-regle', 'Expliquer une règle']],
    auBac: 'L\'écrit de droit et économie dure 4 heures, avec deux parties indépendantes : compte environ 2 heures pour chacune. 9 points pour le droit, 9 pour l\'économie, 2 pour l\'orthographe et la syntaxe. En droit, on attend que tu qualifies, que tu trouves la règle et que tu l\'appliques.', auBacUrl: 'https://www.education.gouv.fr/bo/2026/Hebdo44/MENE2627404N',
    chapitres: L([["Le contrat : formation et exécution", 'droit-contrat'], ["La responsabilité : dommage réparable, régimes, exonération", 'droit-responsabilite'], ["Le contrat de travail", 'droit-contrat-travail'], ["La rupture du contrat de travail", 'droit-rupture'], ["Les libertés individuelles et collectives du salarié", 'droit-libertes'], ["L'entreprise individuelle et la société", 'droit-entreprise'], ["Le droit de la concurrence", 'droit-concurrence'], ["Les partenariats contractuels", 'droit-partenariats']]) },
  { id: 'economie', filiere: 'stmg', nom: 'Économie', couleur: 'bleu', icon: 'chart', manuel: 'Réflexe Économie Tle STMG, Nathan, éd. 2026',
    livre: ['ch. 1, p. 5', 'ch. 2, p. 19', 'ch. 3 et 4, p. 35', 'ch. 5 et 6, p. 67', 'ch. 6, p. 79', 'ch. 7 et 8, p. 97', 'ch. 9 et 10, p. 129'],
    fiches: [['consigne', 'Comprendre la consigne'], ['mecanisme', 'Expliquer un mécanisme'], ['auteurs-eco', 'Les économistes'], ['calculs', 'Pourcentages et évolutions'], ['valeur-volume', 'Valeur, volume, par habitant'], ['texte-eco', 'Analyser un texte'], ['document', 'Lire un tableau ou un graphique'], ['argumentation-eco', 'Argumenter avec des documents']],
    auBac: 'L\'écrit de droit et économie dure 4 heures, avec deux parties indépendantes : compte environ 2 heures pour l\'économie. Elle vaut 9 points, comme le droit ; 2 points vont à l\'orthographe et à la syntaxe. On attend que tu utilises les notions, que tu lises des données, que tu calcules et que tu rédiges une réponse argumentée.', auBacUrl: 'https://www.education.gouv.fr/bo/2026/Hebdo44/MENE2627404N',
    chapitres: L([["L'intervention de l'État dans l'économie", 'eco-etat'], ["Défaillances du marché et de l'État", 'eco-defaillances'], ["Les politiques économiques et sociales", 'eco-politiques'], ["Activité, emploi et chômage", 'eco-chomage'], ["Les politiques de l'emploi", 'eco-emploi'], ["Le commerce international", 'eco-commerce'], ["Croissance soutenable et développement", 'eco-croissance']]) },
  { id: 'mercatique', filiere: 'stmg', nom: 'Mercatique', couleur: 'corail', icon: 'target', manuel: 'Réseaux STMG Mercatique Tle, Delagrave, éd. 2026',
    auBac: 'À partir de la session 2027, l\'écrit de MSGN porte sur le programme commun, pas sur la mercatique. C\'est pareil pour les candidats individuels : ils passent les mêmes épreuves terminales. La mercatique te sert pour ton étude et ton Grand oral (coefficient 12). Pour l\'écrit, révise d\'abord la partie commune de MSGN.', auBacUrl: 'https://www.education.gouv.fr/bo/2026/Hebdo44/MENE2627404N',
    chapitres: PROGRAMME_MERCATIQUE_TLE.map((c) => ({ t: c.t, id: c.id, prog: c })) },
  { id: 'mathst', filiere: 'stmg', nom: 'Mathématiques', couleur: 'bleu', icon: 'sigma', manuel: 'Calao Mathématiques Tle tronc commun (STMG, STHR, ST2S), éd. 2020',
    auBacTitre: 'Pour les candidats individuels :', auBac: 'les maths comptent pour un coefficient 6, avec une évaluation écrite de 2 heures. D\'abord 20 minutes d\'automatismes, sans calculatrice, puis des exercices. L\'épreuve anticipée de fin de 1re (coefficient 2) est à part.', auBacUrl: 'https://www.education.gouv.fr/bo/21/Hebdo31/MENE2121387N.htm', auBacLien: 'Texte officiel des évaluations ponctuelles de maths',
    chapitres: PROGRAMME_MATHS_TECHNO.map((c) => ({ t: c.t, id: c.id, prog: c })) },
  { id: 'hgt', filiere: 'stmg', nom: 'Histoire-géographie', couleur: 'peche', icon: 'compass',
    auBacTitre: 'Pour toi, candidat individuel :', auBac: "un écrit de 2 heures en Terminale. Partie 1 : des questions de cours sur tout le programme : définir, dater, localiser, justifier (10 points). Partie 2 : une analyse de document(s) sur un sujet d'étude à choisir (10 points). L'EMC est évalué à part : ouvre la matière EMC.", auBacUrl: 'https://www.education.gouv.fr/bo/21/Hebdo31/MENE2121383N.htm', auBacLien: 'Format officiel de l\'évaluation',
    manuel: 'Histoire-Géographie-EMC Tle STMG, Hachette, éd. 2020',
    livre: ['p. 16', 'p. 54', 'p. 90', 'p. 128', 'p. 166', 'p. 204'],
    fiches: [['consigne', 'Comprendre la consigne'], ['document', 'Lire un tableau ou un graphique']],
    chapitres: L([["Histoire : totalitarismes et Seconde Guerre mondiale", 'hgt-totalitarismes'], ["Histoire : du monde bipolaire au monde multipolaire", 'hgt-monde-1945'], ["Histoire : la France de 1945 à nos jours", 'hgt-france-1945'], ["Géographie : mers et océans", 'hgt-mers-oceans'], ["Géographie : des territoires inégalement intégrés", 'hgt-territoires-integres'], ["Géographie : la France et ses régions", 'hgt-influence-france']]) },
  { id: 'maths', filiere: 'generale', nom: 'Mathématiques', couleur: 'bleu', icon: 'sigma', manuel: 'Barbazo Terminale spécialité mathématiques, Hachette, éd. 2020',
    source: SOURCE_MATHS, grandOral: GO_MATHS,
    chapitres: PROGRAMME_MATHS_TLE.map((c) => ({ t: c.t, id: c.id, prog: c })) },
  { id: 'pc', filiere: 'generale', nom: 'Physique-chimie', couleur: 'peche', icon: 'flask', manuel: 'Physique-Chimie Terminale spécialité, Hachette, éd. 2020',
    fiches: [['unites', 'Unités et conversions'], ['isoler', 'Transformer une formule'], ['graphique-sciences', 'Graphiques'], ['vecteurs', 'Forces et vecteurs'], ['equation-chimie', 'Équation chimique']],
    source: SOURCE_PC, methodeEcrit: METHODE_ECRIT_PC, grandOral: GO_PC,
    chapitres: PROGRAMME_PC_TLE.map((c) => ({ t: c.t, id: c.id, prog: c })) },
  { id: 'svt', filiere: 'generale', nom: 'SVT', couleur: 'menthe', icon: 'dna', manuelUrl: 'https://www.calameo.com/read/004822953b4f06feb3fa3', manuel: 'Planète SVT Terminale spécialité, Hachette, éd. 2020',
    source: SOURCE_SVT,
    annabac: ANNABAC_SVT,
    methodeEcrit: METHODE_ECRIT_SVT,
    argumenter: ARGUMENTER_SVT,
    grandOral: GO_SVT,
    sujetsBac: SUJETS_BAC_SVT,
    chapitres: PROGRAMME_SVT_TLE.map((c) => ({ t: c.t, id: c.id, prog: c })) },
  { id: 'es', filiere: 'generale', nom: 'Enseignement scientifique', couleur: 'lavande', icon: 'flask',
    source: {
      titre: 'Évaluations ponctuelles d\'enseignement scientifique, candidats individuels (BO n° 3 du 15 janvier 2026)',
      url: 'https://www.education.gouv.fr/bo/2026/Hebdo3/MENE2534911N',
      epreuve: 'Candidats individuels : évaluation écrite de 2 h en fin de Terminale, deux exercices de 10 points sur deux des trois thèmes du programme de Terminale, sans exercice de mathématiques ; coefficient 3 (ou une évaluation unique sur les deux années, coefficient 6, selon le choix fait à l\'inscription).',
      livres: 'Les 11 chapitres suivent le programme officiel de 2023. Livre utilisé pour une partie d\'entre eux : Prépabac Enseignement scientifique Tle générale (Hatier, Bac 2025).',
    },
    chapitres: [
      { t: 'L\'atmosphère terrestre et la vie', id: 'es-atmosphere' },
      { t: 'La complexité du système climatique', id: 'es-climat' },
      { t: 'Le climat du futur', id: 'es-climat-futur' },
      { t: 'Deux siècles d\'énergie électrique', id: 'es-deux-siecles' },
      { t: 'Conversion et transport de l\'énergie électrique', id: 'es-electricite' },
      { t: 'Énergie, choix de développement et futur climatique', id: 'es-choix-energie' },
      { t: 'La biodiversité et son évolution', id: 'es-biodiversite' },
      { t: 'L\'évolution comme grille de lecture du monde', id: 'es-grille-evolution' },
      { t: 'L\'évolution humaine', id: 'es-evolution-humaine' },
      { t: 'Les modèles démographiques', id: 'es-demographie' },
      { t: 'De la machine de Turing à l\'intelligence artificielle', id: 'es-turing-ia' },
    ] },
  { id: 'hg', filiere: 'generale', nom: 'Histoire-géographie', couleur: 'peche', icon: 'compass',
    auBacTitre: 'Pour toi, candidat individuel :', auBac: "un écrit de 2 heures en Terminale. Partie 1 : une question problématisée, réponse rédigée (10 points). Partie 2 : une analyse de document(s) ou un croquis (10 points). Si l'une est en histoire, l'autre est en géographie : révise les deux. L'EMC est évalué à part : ouvre la matière EMC.", auBacUrl: 'https://www.education.gouv.fr/bo/21/Hebdo31/MENE2121383N.htm', auBacLien: 'Format officiel de l\'évaluation',
    manuel: 'Histoire-Géographie Terminale, Hachette, éd. 2020',
    livre: ['ch. 1, p. 24', 'ch. 2, p. 48', 'ch. 3, p. 78', 'ch. 4, p. 114', 'ch. 5, p. 140', 'ch. 6, p. 168', 'ch. 7, p. 198 à 213', 'ch. 7, p. 214 à 230', 'ch. 8, p. 232', 'ch. 9, p. 266', 'ch. 10, p. 296', 'ch. 11, p. 318', 'thème 1, p. 342', 'thème 2, p. 438', 'thème 3, p. 536', 'thème 4, p. 610'],
    fiches: [['consigne', 'Comprendre la consigne'], ['document', 'Lire un tableau ou un graphique']],
    chapitres: L([["Histoire : l'impact de la crise de 1929", "hist-crise-1929"], ["Histoire : les régimes totalitaires", "hist-totalitarismes"], ["Histoire : la Seconde Guerre mondiale", "hist-seconde-guerre"], ["Histoire : 1945, un nouvel ordre mondial", "hist-nouvel-ordre"], ["Histoire : bipolarisation et émergence du tiers-monde", "hist-bipolarisation"], ["Histoire : la France, une nouvelle place dans le monde", "hist-france-monde"], ["Histoire : les changements économiques des années 1970 et 1980", "hist-chocs-petroliers"], ["Histoire : la modification des grands équilibres politiques", "hist-equilibres-politiques"], ["Histoire : la France de 1974 à 1988", "hist-france-1974-1988"], ["Histoire : nouveaux rapports de puissance depuis 1990", "hist-puissances-1990"], ["Histoire : la construction européenne", "hist-construction-europeenne"], ["Histoire : les évolutions de la République française", "hist-republique-francaise"], ["Géographie : mers et océans, au cœur de la mondialisation", "geo-mers-oceans"], ["Géographie : coopérations et tensions dans la mondialisation", "geo-dynamiques"], ["Géographie : l'Union européenne dans la mondialisation", "geo-union-europeenne"], ["Géographie : la France et ses régions", "geo-france-regions"]]) },
  // commune : visible dans les deux Terminales (voir deVoie et voieDe)
  { id: 'emc', filiere: 'generale', commune: ['generale', 'stmg'], nom: 'EMC', couleur: 'menthe', icon: 'scale',
    auBacTitre: 'Pour toi, candidat individuel :', auBac: "un écrit d'une heure, noté sur 20 : une seule question sur le programme, sans document. Il faut un exemple, les valeurs en jeu, plusieurs positions et ton avis argumenté. En Terminale, la question porte seulement sur le programme de Terminale (coefficient 1). Celui de 1re est évalué en fin de 1re.", auBacUrl: 'https://www.education.gouv.fr/bo/2026/Hebdo35/MENE2622365N', auBacLien: 'Texte officiel, septembre 2026',
    fiches: [['consigne', 'Comprendre la consigne']],
    chapitres: L([['Débattre en démocratie : partis et société civile', 'emc-debat'], ["L'opinion publique, les sondages et les réseaux", 'emc-opinion'], ["Participer autrement, s'engager", 'emc-participer'], ['Décider : élections, majorité et blocages', 'emc-majorite'], ["Comment naît une loi, avec ou sans l'Europe", 'emc-loi-europe'], ['Délibérer à l\'échelle du monde', 'emc-monde']]) },
];

// La philosophie a sa propre page (#philo), commune aux deux voies.
const PHILO = { id: 'philo', nom: 'Philosophie', couleur: 'corail', icon: 'brain', chapitres: [] };
export const subjectOf = (chapterId) => (String(chapterId).startsWith('philo-') ? PHILO : null) || SUBJECTS.find((s) => s.chapitres.some((c) => c.id === chapterId));

export const deVoie = (s, f) => (s.commune ? s.commune.includes(f) : s.filiere === f);
export const voieDe = (s) => (s.voie ? s.voie : s.commune ? { nom: 'Terminale générale et technologique', court: 'Tle' } : FILIERES[s.filiere]);
