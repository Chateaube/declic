// =====================================================================
// Logiciels et sites gratuits : BONUS proposé à l'élève, après l'activité du site.
// L'élève peut ne pas savoir les utiliser seul : chaque logiciel a un mode d'emploi court.
// =====================================================================
export const LOGICIELS = {
  geniegen: { nom: 'GenieGen 2', url: 'https://cosphilog.fr/geniegen2/', role: 'Comparer des séquences d\'ADN, d\'ARN et de protéines',
    etapes: ['Ouvre le lien : le logiciel s\'ouvre dans le navigateur, sans installation.', 'Charge des séquences depuis la banque intégrée (bouton d\'ouverture de fichiers ou de banque de séquences).', 'Sélectionne-les, puis lance la comparaison (alignement) : les différences apparaissent en couleur.'] },
  libmol: { nom: 'Libmol', url: 'https://libmol.org/', role: 'Faire tourner des molécules en 3D (successeur de RasTop)',
    etapes: ['Ouvre le lien et charge une molécule (recherche par nom ou dans la liste proposée).', 'Fais-la tourner à la souris ou au doigt ; zoome avec la molette.', 'Change l\'affichage (rubans, sphères) et colore une partie pour la repérer.'] },
  eduanat: { nom: 'EduAnat2 Online', url: 'https://acces.ens-lyon.fr/logiciels/EduAnat2Online/', role: 'Explorer des IRM et scanners en 2D et 3D',
    etapes: ['Ouvre le lien et choisis une image dans la banque (IRM anatomique du cerveau).', 'Déplace les trois coupes (de face, de profil, de dessus) pour te repérer.', 'Ajoute un calque d\'IRM fonctionnelle pour voir les zones actives pendant une tâche.'] },
  mesurim: { nom: 'Mesurim 2', url: 'https://cosphilog.fr/mesurim2/', role: 'Mesurer, compter et annoter sur des images',
    etapes: ['Ouvre le lien et charge une image (banque intégrée ou ta propre photo).', 'Étalonne l\'échelle avec la barre d\'échelle de l\'image.', 'Utilise l\'outil de comptage ou de mesure (longueur, surface), puis note tes résultats.'] },
  numworks: { nom: 'Simulateur NumWorks', url: 'https://www.numworks.com/emulator/graphing/', role: 'La calculatrice graphique NumWorks, en ligne',
    etapes: ['Ouvre le lien : la calculatrice apparaît dans le navigateur, sans installation.', 'Touche Accueil, puis choisis l\'application (Suites, Fonctions, Calculs, Python).', 'Utilise-la exactement comme ta calculatrice : c\'est le meilleur entraînement pour le jour du bac.'] },
  geogebra: { nom: 'GeoGebra Classique', url: 'https://www.geogebra.org/classic?lang=fr', role: 'Tracer des courbes et des suites, faire de la géométrie en 2D et 3D',
    etapes: ['Ouvre le lien : GeoGebra s\'ouvre en français dans le navigateur.', 'Tape une expression dans la zone de saisie à gauche, puis Entrée.', 'Remplace un nombre par un curseur pour le faire varier et observer ce qui change.'] },
  phylo: { nom: 'Phylogène / Anagene', url: 'https://www.anagene.app/modules/phylogene', role: 'Construire des matrices et des arbres de parenté',
    etapes: ['Ouvre le lien et choisis une collection d\'êtres vivants.', 'Remplis la matrice : présence ou absence de chaque caractère.', 'Construis l\'arbre et place les innovations évolutives entre les nœuds.'] },
};

// Par chapitre : [logiciel, activité proposée, inspirée des sujets d'ECE]
export const OUTILS_CHAPITRE = {
  'maths-limites-fonctions': [['numworks', 'Dans l\'application Grapheur, trace f(x) = (2x + 1)/(x − 1), puis zoome vers x = 1 et vers les grandes valeurs de x : repère les deux asymptotes.'], ['geogebra', 'Trace f(x) = e^x / x^3, puis règle la fenêtre jusqu\'à x = 20 : quand l\'exponentielle finit-elle par l\'emporter ?']],
  'maths-derivation': [['geogebra', 'Trace f(x) = x^3 − 3x^2 + 2, puis la commande Tangente(A, f) avec un point A sur la courbe : déplace A et observe quand la courbe passe au-dessus ou en dessous de sa tangente.'], ['numworks', 'Dans le Grapheur, trace f(x) = x^3 + x − 1, puis utilise Calculer > Zéro pour trouver la solution de f(x) = 0 entre 0 et 1.']],
  'maths-ln': [['geogebra', 'Trace f(x) = e^x, g(x) = ln(x) et la droite y = x : vérifie la symétrie des deux courbes.'], ['numworks', 'Dans l\'application Suites, définis u(n) = 1,04^n et cherche dans le tableau le premier n tel que u(n) ≥ 2 ; compare avec ln(2)/ln(1,04).']],
  'maths-trigo': [['geogebra', 'Trace f(x) = cos(x) et la droite y = 0.5, puis cherche les points d\'intersection entre −π et π (commande Intersection) : compare avec π/3 ≈ 1,047.'], ['numworks', 'Vérifie que ta calculatrice est en radians (Paramètres > Unité d\'angle), puis calcule cos(π/3) et sin(π/6).']],
  'maths-primitives': [['geogebra', 'Tape Primitive(x*exp(x^2)) puis Dérivée du résultat : retrouves-tu la fonction de départ ?'], ['geogebra', 'Tape RésolEquaDiff(y\' = -0.1y + 2, (0, 90)) pour obtenir la courbe du plat qui refroidit, puis compare avec 20 + 70e^(−0,1t).']],
  'maths-denombrement': [['numworks', 'Calculs > boîte à outils > Dénombrement : binomial(25,3) donne 2 300 et factorielle 5! donne 120. Vérifie tes calculs de combinaisons.'], ['geogebra', 'Dans la vue Calcul formel, tape Binomial(10,3) puis Binomial(10,7) : tu vérifies la symétrie.']],
  'maths-espace': [['geogebra', 'Ouvre GeoGebra 3D, place A=(0,0,0), B=(1,0,0), D=(0,1,0), E=(0,0,1), construis le cube et trace (AB) et (CG) : fais tourner la vue pour voir qu\'elles sont non coplanaires.'], ['numworks', 'Pour tester la colinéarité, calcule les quotients des coordonnées dans Calculs (attention aux coordonnées nulles).']],
  'maths-orthogonalite': [['geogebra', 'En 3D, tape n=Vecteur((2,1,1)) et le plan 2x+y+z=2 : vérifie que n est « planté » perpendiculairement au plan. La commande Distance((0,0,0), plan) donne la distance d\'un point au plan.'], ['numworks', 'Calcule un produit scalaire xx\' + yy\' + zz\' dans Calculs, ou utilise le menu Matrices/Vecteurs (dot) si ta version le propose.']],
  'maths-plans': [['geogebra', 'En 3D, tape la droite Droite((4,3,6),Vecteur((1,1,3))) et le plan x+y+3z=3, puis Intersection : tu retrouves H(2 ; 1 ; 0).'], ['numworks', 'Pour l\'intersection droite-plan, résous l\'équation en t dans le menu Équations, puis remplace t.']],
  'maths-binomiale': [['numworks', 'Touche boîte à outils > Probabilités > Loi binomiale : binompdf(5,30,0.2) donne P(X = 5) ≈ 0,172 et binomcdf(8,30,0.2) donne P(X ≤ 8) ≈ 0,871 pour X ~ ℬ(30 ; 0,2). (TI : 2nde var, binomFdp / binomFRép ; Casio : menu Statistique, DIST, BINOMIAL, Bpd / Bcd.)'], ['geogebra', 'Calculatrice probabilités : choisis Binomiale, n = 30, p = 0,2 : le diagramme en bâtons et P(X ≤ 8) s\'affichent.']],
  'maths-lgn': [['geogebra', 'Simule 1 000 lancers de pièce (tableur : =AléaEntreBornes(0,1)) et trace la fréquence cumulée de Pile : elle se stabilise vers 0,5.'], ['numworks', 'En Python, une boucle qui lance n fois random.random()<0.5 et affiche la fréquence pour n = 10, 100, 10 000 montre la loi des grands nombres.']],
  'maths-integrale': [['geogebra', 'Trace f(x) = x^2, puis tape Intégrale(f, 0, 2) : l\'aire apparaît coloriée. Compare avec 8/3.'], ['numworks', 'Dans Calculs, utilise la fonction int( ) (touche boîte à outils > Analyse) pour calculer l\'intégrale de x·e^(−x) entre 0 et 1, et compare avec 1 − 2/e.']],
  'maths-suites': [['numworks', 'Dans l\'application Suites, définis u(n+1) = 0,8 u(n) + 3 avec u(0) = 1, affiche le tableau de valeurs puis le graphique : la suite semble-t-elle converger, et vers quelle valeur ?'], ['geogebra', 'Avec la commande Suite(0.5^n, n, 0, 20), affiche les premiers termes d\'une suite géométrique, puis remplace 0.5 par un curseur a : pour quelles valeurs de a la suite tend-elle vers 0 ?']],
  'svt-genetique': [['geniegen', 'Compare l\'allèle normal et l\'allèle muté de l\'hémoglobine (drépanocytose) ou du gène CFTR (mucoviscidose) et repère la mutation.'], ['libmol', 'Observe une vraie molécule d\'ADN en 3D.']],
  'svt-diversification': [['geniegen', 'Compare des séquences de mitochondries, de bactéries et de cyanobactéries pour argumenter l\'endosymbiose.'], ['phylo', 'Construis un arbre de parenté entre bactéries et eucaryotes.']],
  'svt-populations': [['geniegen', 'Compare les allèles d\'un gène dans plusieurs populations.']],
  'svt-temps-roches': [['mesurim', 'Mesure la taille des cristaux d\'un granite et d\'un basalte sur des lames minces (vitesse de refroidissement).']],
  'svt-plantes': [['mesurim', 'Compte et mesure les stomates sur une vraie photo d\'épiderme, comme dans un sujet d\'ECE.'], ['libmol', 'Visualise le complexe enzyme-substrat (amylase et amidon) et repère les acides aminés du site actif.']],
  'svt-climats-passes': [['mesurim', 'Compte des grains de pollen fossiles sur une image pour reconstituer un paléoclimat.']],
  'svt-systeme-nerveux': [['eduanat', 'Superpose une IRM fonctionnelle à une IRM anatomique pour localiser les aires motrices activées par un mouvement, ou repère la zone d\'un AVC qui explique une paralysie.'], ['libmol', 'Observe le récepteur de l\'acétylcholine en 3D.']],
  'svt-muscle-energie': [['libmol', 'Observe l\'actine, la myosine ou l\'insuline en 3D.']],
  'svt-stress': [['eduanat', 'Repère l\'amygdale, l\'hippocampe et l\'hypothalamus sur une IRM du cerveau.']],
  'es-evolution-humaine': [['phylo', 'Remplis une matrice de caractères sur des crânes fossiles (Toumaï, australopithèque, Homo erectus) et place l\'ancêtre commun.'], ['geniegen', 'Compare le gène FOXP2 ou des hémoglobines chez Homo sapiens, Néandertal et le chimpanzé.']],
};

// Boîte à outils par matière (page « Logiciels et sites utiles »)
// [outil, url, à quoi il sert, chapitre ou thème, exemple d'activité]
export const BOITE = [
  { m: 'Toutes les matières : vidéos de cours', rows: [
    ['Inserm (YouTube)', 'https://www.youtube.com/@inserm', 'Institut public de recherche en santé', 'SVT, Enseignement scientifique', 'Comprendre une maladie, le corps humain ou un médicament, avec des chercheurs.'],
    ['Kurzgesagt (YouTube, en anglais)', 'https://www.youtube.com/@kurzgesagt', 'Animations scientifiques, sous-titres anglais', 'Sciences, anglais', 'Découvrir un sujet de science et s\'entraîner à l\'anglais.'],
    ['TED et TEDx (YouTube, en anglais)', 'https://www.youtube.com/@TED', 'Conférences de 18 minutes maximum', 'Toutes matières, anglais, Grand oral', "S'inspirer pour le Grand oral : comment captiver un public en quelques minutes."],
    ['ARTE (YouTube)', 'https://www.youtube.com/@arte', 'Documentaires et reportages', 'Toutes matières', 'Prendre le temps de comprendre un sujet de société ou de science.'],
    ['Lumni (audiovisuel public)', 'https://www.lumni.fr/', 'Vidéos, audios et jeux éducatifs gratuits', 'Toutes les spécialités', 'Revoir une notion en vidéo avant de faire le quiz du chapitre.'],
    ['Révisez vos spécialités avec Lumni (ministère)', 'https://www.education.gouv.fr/reussir-au-lycee/revisez-vos-specialites-avec-lumni-325415', 'Accès aux cours Lumni par spécialité', 'Maths, physique-chimie, SVT, SES…', 'Trouver la page de cours Lumni de ta spécialité.'],
    ['C\'est ton droit (Lumni)', 'https://www.lumni.fr/programme/c-est-ton-droit', 'Vidéos courtes de droit', 'Droit STMG', 'Revoir une notion de droit (contrat, responsabilité) en quelques minutes.'],
    ['Les petits tutos du Grand oral (Lumni)', 'https://www.lumni.fr/programme/les-petits-tutos-du-grand-oral', 'Vidéos sur le Grand oral', 'Grand oral', 'Voir des conseils pour la voix, la posture, la question.'],
  ] },
  { m: 'SVT, Terminale (spécialité)', rows: [
    ['GenieGen 2', 'https://cosphilog.fr/geniegen2/', 'Comparer des séquences', 'Génétique et évolution', 'Comparer FOXP2 ou des hémoglobines entre Homo sapiens, Néandertal et le chimpanzé.'],
    ['Libmol', 'https://libmol.org/', 'Molécules en 3D', 'Plantes, métabolisme', 'Visualiser le complexe amylase-amidon et repérer le site actif.'],
    ['EduAnat2 Online', 'https://acces.ens-lyon.fr/logiciels/EduAnat2Online/', 'IRM en 2D et 3D', 'Comportement, mouvement et système nerveux', 'Localiser les aires motrices sur une IRM fonctionnelle, ou la zone d\'un AVC.'],
    ['Mesurim 2', 'https://cosphilog.fr/mesurim2/', 'Mesurer et compter sur une image', 'Climats, géologie, plantes', 'Compter des stomates, des pollens fossiles, mesurer des cristaux.'],
    ['Phylogène / Anagene', 'https://www.anagene.app/modules/phylogene', 'Arbres de parenté', 'Génétique et évolution', 'Construire une matrice de caractères et un arbre.'],
  ] },
  { m: 'SVT : sites de référence pour approfondir (et préparer le Grand oral)', rows: [
    ['Planet-Vie (ENS)', 'https://planet-vie.ens.fr/', 'Articles de biologie', 'Tous les thèmes de biologie', 'Approfondir un chapitre ou trouver une source fiable pour une question de Grand oral.'],
    ['Planet-Terre (ENS de Lyon)', 'https://planet-terre.ens-lyon.fr/', 'Articles de géologie', 'Temps et roches, passé de la Terre, climats', 'Trouver des photos et explications d\'affleurements, d\'ophiolites, de chaînes de montagnes.'],
    ['Éduscol SVT', 'https://eduscol.education.fr/', 'Site officiel du ministère', 'Programmes et épreuves', 'Lire le programme officiel et les textes de l\'épreuve.'],
    ['Muséum national d\'histoire naturelle', 'https://www.mnhn.fr/', 'Dossiers, vidéos, podcasts', 'Évolution, biodiversité', 'Trouver des exemples et des ressources pour le Grand oral.'],
    ['Le cerveau à tous les niveaux (Université McGill)', 'https://lecerveau.mcgill.ca/', 'Le cerveau expliqué', 'Système nerveux, stress', 'Approfondir le fonctionnement du cerveau et des synapses.'],
  ] },
  { m: 'SVT, Première (spécialité)', rows: [
    ['GenieGen 2', 'https://cosphilog.fr/geniegen2/', 'Séquences, transcription, traduction', 'Expression du patrimoine génétique, mutations', 'Simuler transcription et traduction ; comparer allèles sains et mutés (drépanocytose, mucoviscidose, p53).'],
    ['Libmol', 'https://libmol.org/', 'Molécules en 3D', 'Enzymes, immunologie, ADN', 'Observer la double hélice, un complexe enzyme-substrat ou un anticorps fixé à un antigène.'],
    ['Mesurim 2', 'https://cosphilog.fr/mesurim2/', 'Mesures sur image', 'Dynamique interne de la Terre, écosystèmes', 'Comparer la taille des cristaux d\'un granite et d\'un basalte.'],
    ['Phylogène / Anagene', 'https://www.anagene.app/modules/phylogene', 'Parenté', 'Histoire évolutive, biodiversité', 'Étudier la parenté des vertébrés, comparer des globines.'],
  ] },
  { m: 'Enseignement scientifique, Terminale', rows: [
    ['PhET (simulations)', 'https://phet.colorado.edu/fr/', 'Simulations de physique', 'Énergie, électricité, climat', 'Faire varier les gaz à effet de serre et observer la température ; construire un circuit.'],
    ['GeoGebra Classique', 'https://www.geogebra.org/classic?lang=fr', 'Graphiques et modèles', 'Modèles démographiques', 'Comparer un modèle linéaire et un modèle exponentiel sur des données de population.'],
    ['Basthon (Python en ligne)', 'https://basthon.fr/', 'Programmer sans installation', 'De Turing à l\'intelligence artificielle', 'Écrire un petit programme, tester un algorithme de tri ou de classement.'],
    ['Phylogène / Anagene', 'https://www.anagene.app/modules/phylogene', 'Arbres de parenté', 'L\'évolution humaine', 'Construire l\'arbre des primates.'],
  ] },
  { m: 'Mathématiques, Terminale', rows: [
    ['GeoGebra Classique', 'https://www.geogebra.org/classic?lang=fr', 'Courbes, géométrie 3D, probabilités', 'Fonctions, suites, géométrie dans l\'espace', 'Tracer une fonction et sa tangente, visualiser un plan et une droite dans l\'espace.'],
    ['Basthon (Python en ligne)', 'https://basthon.fr/', 'Programmer en Python', 'Suites, algorithmes', 'Calculer les termes d\'une suite, chercher un seuil.'],
    ['Simulateur NumWorks', 'https://www.numworks.com/emulator/graphing/', 'Calculatrice en ligne', 'Toute l\'année', 'S\'entraîner au mode examen et aux menus de la calculatrice.'],
  ] },
  { m: 'Physique-chimie, Terminale', rows: [
    ['PhET (simulations)', 'https://phet.colorado.edu/fr/', 'Simulations', 'Mouvement, ondes, électricité, transformations', 'Étudier un mouvement, une onde, un circuit RC sans matériel de laboratoire.'],
    ['Basthon (Python en ligne)', 'https://basthon.fr/', 'Programmer, tracer des graphiques', 'Mouvement, cinétique', 'Tracer une évolution temporelle à partir de mesures.'],
  ] },
  { m: 'STMG : Sciences de gestion et numérique (1re), Management, sciences de gestion et numérique (Tle)', rows: [
    ['LibreOffice Calc', 'https://fr.libreoffice.org/', 'Tableur', 'Coûts, performance, tableaux de bord', 'Calculer un seuil de rentabilité, construire un tableau de bord avec graphiques.'],
    ['SQLite Online', 'https://sqliteonline.com/', 'Bases de données et requêtes SQL', 'Système d\'information', 'Écrire des requêtes SELECT sur une base de clients ou de commandes.'],
    ['diagrams.net', 'https://app.diagrams.net/', 'Schémas', 'Organisation, processus, système d\'information', 'Dessiner un organigramme, un schéma de processus ou un modèle de données.'],
    ['GanttProject', 'https://www.ganttproject.biz/', 'Planification de projet', 'Projet, étude SGN', 'Planifier les étapes de ton étude avec un diagramme de Gantt.'],
  ] },
  { m: 'STMG : Droit', rows: [
    ['Légifrance', 'https://www.legifrance.gouv.fr/', 'Textes de loi officiels', 'Contrat, travail, responsabilité', 'Retrouver un article du Code civil ou du Code du travail cité dans un cas pratique.'],
    ['Service-Public.fr', 'https://www.service-public.fr/', 'Fiches pratiques', 'Droit du quotidien', 'Vérifier une règle (rupture d\'un contrat de travail, garantie légale).'],
    ['Judilibre (Cour de cassation)', 'https://www.courdecassation.fr/acces-rapide-judilibre', 'Décisions de justice', 'Jurisprudence', 'Lire une décision citée en cours et repérer le problème juridique.'],
  ] },
  { m: 'STMG : Économie', rows: [
    ['Insee', 'https://www.insee.fr/', 'Statistiques françaises', 'Croissance, emploi, inégalités', 'Trouver le taux de chômage ou l\'évolution du PIB.'],
    ['Données de la Banque mondiale', 'https://donnees.banquemondiale.org/', 'Statistiques mondiales', 'Mondialisation, développement', 'Comparer le PIB par habitant de plusieurs pays, dont Madagascar.'],
    ['Gapminder', 'https://www.gapminder.org/tools/', 'Graphiques animés', 'Développement, croissance', 'Voir l\'évolution de l\'espérance de vie et du revenu depuis 1800.'],
  ] },
  { m: 'STMG : Mercatique (Tle)', rows: [
    ['Framaforms', 'https://framaforms.org/', 'Questionnaires en ligne', 'Étude de marché', 'Créer une petite enquête de satisfaction et analyser les réponses.'],
    ['Google Trends', 'https://trends.google.fr/', 'Tendances de recherche', 'Comportement du consommateur', 'Comparer l\'intérêt pour deux marques ou deux produits.'],
    ['LibreOffice Calc', 'https://fr.libreoffice.org/', 'Tableur', 'Prix, marges, ventes', 'Calculer une marge, un prix de vente, un taux de marque.'],
  ] },
];
