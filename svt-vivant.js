// Terminale générale — Spécialité SVT — chapitres 2, 3, 4 et 6 de Planète SVT.
// Rédigé d'après le programme officiel, reformulé à partir de l'Annabac 2024 SVT (Hatier) (fiches 4, 5, 6 ;
// sujet d'ECE 30) et des Fiches bac SVT Tle (Hatier, Bac 2024), fiches 6 à 12.
// Données des exercices simplifiées pour l'entraînement. À relire par l'enseignant de SVT.

const diversification = {
  id: 'svt-diversification',
  subject: 'svt',
  title: 'La diversification du vivant sans reproduction sexuée',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « La Terre, la vie et l\'organisation du vivant », partie « Génétique et évolution » : la complexification des génomes et d\'autres mécanismes de diversification du vivant.',
  duree: 'Environ 2 h',
  intro: `<p>Au chapitre 1, la diversité venait de la méiose et de la fécondation. Mais le vivant se diversifie aussi autrement : des gènes passent d'une espèce à une autre, des êtres vivants s'associent durablement, des comportements se transmettent par apprentissage.</p>
<p>Ce chapitre présente ces mécanismes, et une idée étonnante : les <b>mitochondries</b> de nos cellules et les <b>chloroplastes</b> des plantes sont d'anciennes bactéries.</p>`,
  sections: [
    {
      t: 'Les transferts horizontaux de gènes',
      html: `<p>Un transfert est dit <b>vertical</b> quand les gènes passent des parents aux descendants. Il est <b>horizontal</b> quand des gènes passent d'un organisme à un autre <b>sans reproduction</b>, parfois entre espèces différentes.</p>
<p>Chez les bactéries, ces transferts sont fréquents. Trois mécanismes : la <b>transformation</b> (la bactérie capte de l'ADN libre), la <b>conjugaison</b> (ADN reçu d'une autre bactérie par un pont entre cytoplasmes) et la <b>transduction</b> (ADN apporté par un virus).</p>
<p class="def">Conséquence majeure pour la santé : des gènes de <b>résistance aux antibiotiques</b> se répandent rapidement d'une bactérie à l'autre, y compris entre espèces.</p>
<p>Des transferts existent aussi chez les eucaryotes. Exemple : certains nématodes (vers microscopiques) digèrent les parois des cellules végétales grâce à des gènes hérités de bactéries du sol. Chez les mammifères, une protéine indispensable au placenta vient d'un gène de virus intégré il y a des millions d'années.</p>`,
      autrement: 'Transfert vertical : on hérite de ses parents. Transfert horizontal : on « emprunte » un gène à un voisin, même d\'une autre espèce, comme on copierait une recette.',
    },
    {
      t: 'Mitochondries et chloroplastes : d\'anciennes bactéries',
      html: `<p class="def">Une <b>endosymbiose</b> est une association durable dans laquelle un organisme vit à l'intérieur des cellules d'un autre, au bénéfice des deux.</p>
<p>Il y a environ 2 milliards d'années, une cellule eucaryote primitive a englobé (phagocyté) une bactérie capable de respirer, <b>sans la digérer</b>. Cette bactérie est devenue la <b>mitochondrie</b>. Plus tard, une cellule a englobé une <b>cyanobactérie</b> capable de photosynthèse : elle est devenue le <b>chloroplaste</b>.</p>
<p><b>Les arguments :</b></p>
<ul><li>ces organites ont leur propre <b>ADN circulaire</b>, comme les bactéries, et leurs propres ribosomes ;</li>
<li>ils se divisent par <b>division</b>, comme les bactéries ;</li>
<li>ils sont entourés de <b>deux membranes</b> : l'interne vient de la bactérie, l'externe de la cellule qui l'a englobée ;</li>
<li>les chloroplastes et les cyanobactéries ont des structures communes (thylakoïdes).</li></ul>
<p>L'ADN des mitochondries est transmis par l'ovule : chez l'humain, cette <b>hérédité cytoplasmique</b> vient à 100 % de la mère.</p>
<p>L'association est devenue <b>héréditaire et obligatoire</b> : une grande partie des gènes de la bactérie a été transférée au noyau de la cellule hôte.</p>`,
      autrement: 'Une cellule a avalé une bactérie… et ne l\'a pas digérée. Elles sont restées ensemble, et la bactérie est devenue la « centrale électrique » de la cellule.',
    },
    {
      t: 'Diversification sans modification du génome',
      html: `<p>Le vivant se diversifie aussi sans changer les gènes :</p>
<ul><li><b>Les symbioses</b> : associations à bénéfice réciproque. Le lichen associe une algue (qui fait la photosynthèse) et un champignon (qui apporte eau et sels minéraux et protège). Notre <b>microbiote</b> intestinal aide à la digestion.</li>
<li><b>Le parasitisme</b> : l'un des partenaires vit aux dépens de l'autre.</li>
<li><b>Le phénotype étendu</b> : des constructions faites à partir du milieu (barrage du castor, nid, « berceau » décoré du jardinier satiné pour attirer une femelle).</li>
<li><b>La transmission culturelle</b> : des comportements appris (chants d'oiseaux, utilisation d'outils par les chimpanzés, pratiques humaines) se transmettent d'une génération à l'autre. Un nouveau chant peut même isoler une population.</li></ul>`,
      autrement: 'Pas besoin de changer d\'ADN pour se diversifier : s\'associer avec un partenaire ou apprendre une nouvelle façon de faire suffit parfois.',
    },
  ],
  chezNous: "Les <b>coraux</b> des récifs du sud-ouest de Madagascar, près de Toliara, vivent en symbiose avec des algues microscopiques installées dans leurs cellules : l'algue fournit des sucres grâce à la photosynthèse, le corail lui offre abri et CO₂. Quand l'eau devient trop chaude, le corail expulse ses algues et blanchit : un lien direct avec le chapitre 10 sur le réchauffement.",
  defs: [
    ['Transfert horizontal', 'Passage de gènes d\'un organisme à un autre sans reproduction.'],
    ['Transfert vertical', 'Passage de gènes des parents aux descendants.'],
    ['Endosymbiose', 'Association durable dans laquelle un organisme vit dans les cellules d\'un autre.'],
    ['Mitochondrie', 'Organite de la respiration, issu d\'une bactérie endosymbiotique.'],
    ['Chloroplaste', 'Organite de la photosynthèse, issu d\'une cyanobactérie endosymbiotique.'],
    ['Symbiose', 'Association durable à bénéfice réciproque entre deux espèces.'],
    ['Microbiote', 'Ensemble des micro-organismes qui vivent dans un organisme, par exemple l\'intestin.'],
    ['Phénotype étendu', 'Effets d\'un organisme sur son environnement (constructions, objets utilisés).'],
    ['Transmission culturelle', 'Transmission d\'un comportement par apprentissage, sans passer par les gènes.'],
    ['Transformation', 'Une bactérie intègre de l\'ADN libre présent dans son milieu (Griffith, 1928).'],
    ['Conjugaison', 'Transfert d\'ADN d\'une bactérie à une autre par contact, grâce à un pont cytoplasmique.'],
    ['Transduction', 'Transfert d\'ADN d\'une bactérie à une autre par l\'intermédiaire d\'un virus (phage).'],
    ['Hérédité cytoplasmique', 'Transmission des gènes des mitochondries ou des chloroplastes ; chez l\'humain, elle vient de la mère.'],
  ],
  fiche: {
    essentiel: [
      'Transfert horizontal : gènes échangés sans reproduction (bactéries, virus) ; diffusion des résistances aux antibiotiques.',
      'Mitochondrie = ancienne bactérie respirante ; chloroplaste = ancienne cyanobactérie.',
      'Arguments : ADN circulaire, ribosomes propres, division, double membrane.',
      'L\'endosymbiose est devenue héréditaire et obligatoire ; des gènes sont passés au noyau.',
      'Sans modifier le génome : symbioses (lichen, microbiote), phénotype étendu, transmission culturelle.',
    ],
    retenir: 'Le vivant se diversifie aussi par emprunt de gènes, par association d\'êtres vivants et par transmission de comportements.',
    pieges: [
      'Un transfert horizontal ne se fait pas des parents aux enfants : c\'est le transfert vertical.',
      'La double membrane est un argument : l\'externe vient de la cellule hôte.',
      'Un comportement transmis par apprentissage n\'est pas inscrit dans les gènes.',
    ],
  },
  mind: [
    { t: 'Transferts horizontaux', items: ['Bactéries, virus', 'Résistance aux antibiotiques', 'Aussi chez les eucaryotes'] },
    { t: 'Endosymbioses', items: ['Mitochondrie', 'Chloroplaste', 'ADN circulaire', 'Double membrane'] },
    { t: 'Associations', items: ['Symbiose : lichen', 'Microbiote', 'Parasitisme'] },
    { t: 'Sans gènes', items: ['Phénotype étendu', 'Chants, outils', 'Transmission culturelle'] },
  ],
  interactifs: [{ kind: 'alignement', mode: 'parente', titre: 'D\'où vient la mitochondrie ?', consigne: 'Compare une séquence d\'ADN de mitochondrie à celles de plusieurs êtres vivants.', consigne2: 'Séquences simplifiées pour l\'entraînement, inspirées d\'un gène d\'ARN ribosomique.', seqs: [['Mitochondrie (humain)', 'AGCTTGACGGTACCGTAAGGCTTAACGGTC'], ['Bactérie respirante', 'AGCTTGACGGTACCGTTAGGCTTAACGGAC'], ['Cyanobactérie', 'AGCATGACGCTACGGTTAGCCTTATCGGAC'], ['Noyau (humain)', 'TGCATCACGCTTCGGATAGCCATATCCGAC']], question: 'De quel être vivant la séquence mitochondriale est-elle la plus proche ?', conclusion: 'La séquence de la mitochondrie ressemble beaucoup plus à celle d\'une bactérie respirante qu\'à l\'ADN du noyau de la même cellule : un argument fort pour l\'origine bactérienne des mitochondries (endosymbiose).' }],
  schema: {
    kind: 'flow',
    titre: 'L\'origine de la mitochondrie',
    consigne: 'Clique sur chaque étape pour suivre l\'endosymbiose.',
    steps: [
      { t: 'Deux cellules', sub: '≈ −2 milliards d\'années', d: 'Une cellule eucaryote primitive, sans respiration, et une bactérie capable de respirer (utiliser le dioxygène).' },
      { t: 'Phagocytose', sub: 'la cellule englobe', d: 'La cellule eucaryote englobe la bactérie dans une vésicule : elle est entourée d\'une seconde membrane.' },
      { t: 'Pas de digestion', sub: 'la bactérie survit', d: 'La bactérie n\'est pas digérée : elle se multiplie dans la cellule sans l\'envahir.' },
      { t: 'Échanges', sub: 'bénéfice réciproque', d: 'La bactérie produit de l\'énergie (ATP) ; la cellule lui fournit abri et nutriments.' },
      { t: 'Transferts de gènes', sub: 'vers le noyau', d: 'Beaucoup de gènes de la bactérie passent dans le noyau : l\'association devient obligatoire.' },
      { t: 'Mitochondrie', sub: 'aujourd\'hui', d: 'Elle garde un petit ADN circulaire, ses ribosomes, sa double membrane, et se divise comme une bactérie.' },
    ],
  },
  quiz: [
    { q: 'Un transfert horizontal de gènes se fait…', o: ['des parents aux enfants', 'entre organismes, sans reproduction', 'uniquement entre individus de même espèce'], a: 1, e: 'Il passe d\'un organisme à un autre, sans reproduction, parfois entre espèces différentes.', n: 'Transferts' },
    { q: 'Quelle conséquence des transferts horizontaux inquiète la santé publique ?', o: ['La diffusion de la résistance aux antibiotiques', 'La trisomie 21', 'Le diabète'], a: 0, e: 'Les gènes de résistance passent d\'une bactérie à l\'autre, même entre espèces.', n: 'Transferts' },
    { q: 'Quel argument soutient l\'origine bactérienne des mitochondries ?', o: ['Elles possèdent un ADN circulaire', 'Elles sont dans le noyau', 'Elles n\'ont qu\'une membrane'], a: 0, e: 'ADN circulaire, ribosomes propres, division et double membrane rapprochent mitochondries et bactéries.', n: 'Endosymbiose' },
    { q: 'D\'où vient la membrane externe du chloroplaste ?', o: ['De la cyanobactérie', 'De la cellule qui l\'a englobée', 'Du noyau'], a: 1, e: 'Lors de la phagocytose, la vésicule formée par la cellule hôte entoure la bactérie.', n: 'Endosymbiose' },
    { q: 'Le lichen est…', o: ['une algue seule', 'une symbiose entre une algue et un champignon', 'un parasite des arbres'], a: 1, e: 'L\'algue fournit la matière organique, le champignon l\'eau, les sels minéraux et la protection.', n: 'Symbioses' },
    { q: 'Le chant d\'une population d\'oiseaux, appris par les jeunes, est un exemple de…', o: ['transfert horizontal', 'transmission culturelle', 'mutation'], a: 1, e: 'Le chant se transmet par apprentissage, sans modification des gènes.', n: 'Transmission culturelle' },
  ],
  game: {
    kind: 'classify',
    titre: 'Quel mécanisme de diversification ?',
    consigne: 'Classe chaque exemple selon le mécanisme qui diversifie le vivant.',
    cats: ['Transfert horizontal', 'Endosymbiose', 'Symbiose ou association', 'Transmission culturelle'],
    items: [
      ['Une bactérie reçoit d\'une autre espèce un gène de résistance à un antibiotique.', 0, 'Gène passé sans reproduction : transfert horizontal.'],
      ['Les chloroplastes des cellules d\'une feuille d\'épinard.', 1, 'Ancienne cyanobactérie englobée : endosymbiose.'],
      ['Des jeunes chimpanzés apprennent à casser des noix avec une pierre.', 3, 'Comportement appris et transmis.'],
      ['Le microbiote intestinal aide à digérer les fibres.', 2, 'Association à bénéfice réciproque.'],
      ['Un gène de virus, intégré dans l\'ADN des mammifères, sert à former le placenta.', 0, 'Gène venu d\'un virus : transfert horizontal.'],
      ['Les mitochondries de nos muscles.', 1, 'Ancienne bactérie respirante : endosymbiose.'],
      ['Un lichen sur un rocher.', 2, 'Symbiose algue-champignon.'],
      ['Un nouveau chant apparaît dans une population de pinsons.', 3, 'Chant appris : transmission culturelle, qui peut isoler la population.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : l\'origine des chloroplastes',
    duree: '35 minutes',
    contexte: `<p>On compare un chloroplaste d'une cellule de feuille et une cyanobactérie, observés au microscope électronique.</p>
<div class="tbl"><table><thead><tr><th>Caractère</th><th>Chloroplaste</th><th>Cyanobactérie</th></tr></thead><tbody>
<tr><td>Membranes qui l'entourent</td><td>2</td><td>1 (membrane plasmique, plus une paroi)</td></tr>
<tr><td>Thylakoïdes (pigments, photosynthèse)</td><td>Oui</td><td>Oui</td></tr>
<tr><td>ADN</td><td>Circulaire, sans noyau</td><td>Circulaire, sans noyau</td></tr>
<tr><td>Ribosomes</td><td>Petits, de type bactérien</td><td>Petits, de type bactérien</td></tr>
<tr><td>Multiplication</td><td>Par division</td><td>Par division</td></tr></tbody></table></div>
<p class="note">Tableau rédigé pour l'entraînement.</p>`,
    questions: [
      'Relevez les points communs entre chloroplaste et cyanobactérie.',
      'Proposez une hypothèse sur l\'origine des chloroplastes.',
      'Expliquez la présence de deux membranes autour du chloroplaste.',
      'Pourquoi un chloroplaste isolé ne peut-il plus vivre seul aujourd\'hui ?',
    ],
    corrige: [
      'Thylakoïdes (photosynthèse), ADN circulaire sans noyau, ribosomes de type bactérien, multiplication par division.',
      'Le chloroplaste serait une ancienne cyanobactérie, englobée par une cellule eucaryote sans être digérée : une endosymbiose.',
      'La membrane interne correspond à la membrane de la cyanobactérie ; la membrane externe vient de la vésicule de phagocytose formée par la cellule hôte.',
      'Au cours de l\'évolution, une grande partie des gènes de la cyanobactérie a été transférée au noyau de la cellule hôte. Le chloroplaste dépend des protéines codées par ces gènes : l\'association est devenue obligatoire.',
    ],
  },
  methode: {
    titre: 'Argumenter une origine endosymbiotique',
    etapes: [
      ['Compte les membranes', 'Organite : 2 ; bactérie : 1. La différence s\'explique par la phagocytose.'],
      ['Cherche les points communs', 'ADN circulaire, ribosomes, division, structures communes (thylakoïdes).'],
      ['Raconte le scénario', 'Phagocytose sans digestion → échanges → transferts de gènes vers le noyau → association obligatoire.'],
    ],
  },
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Annabac 2024 SVT (Hatier) : fiche 4 (p. 245-246), sujets 2, 5, 6 (p. 32-75)', ''],
    ['Fiches bac SVT Tle (Hatier, Bac 2024) : fiches 6 et 9 (p. 17-18, 23-24)', ''],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021) : fiches 7 à 9 et schéma de synthèse (p. 17-22)', ''],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 2 (p. 39-60)', ''],
  ],
};

const populations = {
  id: 'svt-populations',
  subject: 'svt',
  title: 'L\'inéluctable évolution des génomes au sein des populations',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « La Terre, la vie et l\'organisation du vivant », partie « Génétique et évolution » : l\'inéluctable évolution des génomes au sein des populations.',
  duree: 'Environ 2 h',
  intro: `<p>Les fréquences des allèles dans une population changent-elles au fil des générations ? Pour répondre, on compare la réalité à un modèle mathématique où rien ne change : le <b>modèle de Hardy-Weinberg</b>. Quand la réalité s'en écarte, c'est qu'une force évolutive agit.</p>
<p>Ce chapitre n'a pas de sujet dans les vieilles annales : il était exclu de l'écrit. <b>En 2027, il peut tomber.</b></p>`,
  sections: [
    {
      t: 'Le modèle de Hardy-Weinberg',
      html: `<p>On étudie un gène à deux allèles, A et a. On note <b>p</b> la fréquence de A et <b>q</b> celle de a dans la population, avec <b>p + q = 1</b>.</p>
<p>Si les gamètes se rencontrent au hasard, les génotypes de la génération suivante ont pour fréquences :</p>
<div class="tbl"><table><thead><tr><th>Génotype</th><th>AA</th><th>Aa</th><th>aa</th></tr></thead><tbody><tr><td>Fréquence</td><td>p²</td><td>2pq</td><td>q²</td></tr></tbody></table></div>
<p>La fréquence de A à la génération suivante vaut alors p² + pq = p(p + q) = p : elle n'a pas changé.</p>
<p class="def">Dans une population idéale, les <b>fréquences des allèles restent stables</b> de génération en génération : c'est l'équilibre de Hardy-Weinberg.</p>`,
      autrement: 'Si on mélange au hasard les mêmes billes à chaque génération, la proportion de billes de chaque couleur ne change pas. Hardy-Weinberg, c\'est ce « mélange parfait ».',
    },
    {
      t: 'Une population idéale… qui n\'existe pas',
      html: `<p>Le modèle suppose une population :</p>
<ul><li>de très grand effectif (pas de hasard d'échantillonnage) ;</li><li>où les couples se forment au hasard ;</li><li>sans mutation ;</li><li>sans sélection ;</li><li>sans migration (ni arrivées ni départs).</li></ul>
<p>Dans la nature, au moins une de ces conditions n'est jamais remplie. L'écart entre les fréquences observées et celles prévues par le modèle révèle donc l'action d'une <b>force évolutive</b>.</p>
<p><b>Calcul type.</b> Dans un échantillon de 416 plantes, 220 sont AA, 66 sont AB et 130 sont BB. f(A) = (2 × 220 + 66) / (2 × 416) = 506 / 832 ≈ 0,61 ; f(B) ≈ 0,39. On compare ensuite p², 2pq et q² aux fréquences observées.</p>`,
      autrement: 'Le modèle sert de « témoin » : si la population réelle ne colle pas au modèle, quelque chose la fait évoluer. Reste à trouver quoi.',
    },
    {
      t: 'Les forces évolutives',
      html: `<div class="tbl"><table><thead><tr><th>Force</th><th>Effet sur les fréquences des allèles</th></tr></thead><tbody>
<tr><td><b>Mutations</b></td><td>Créent de nouveaux allèles : source de la variabilité.</td></tr>
<tr><td><b>Sélection naturelle</b></td><td>Un allèle qui favorise la survie ou la reproduction dans un milieu donné devient plus fréquent.</td></tr>
<tr><td><b>Sélection sexuelle</b></td><td>Les individus aux caractères préférés par les partenaires se reproduisent davantage.</td></tr>
<tr><td><b>Dérive génétique</b></td><td>Variations dues au hasard de la reproduction ; forte dans les <b>petites populations</b>, où un allèle peut disparaître ou se fixer.</td></tr>
<tr><td><b>Migrations</b></td><td>Apportent ou retirent des allèles.</td></tr></tbody></table></div>
<p>La plupart des allèles sont <b>neutres</b> : leurs variations de fréquence sont surtout dues à la dérive.</p>
<p>Exemple de sélection : dans deux forêts, les chenilles sont abondantes à des dates différentes. Chez les mésanges, l'allèle « ponte précoce » est avantageux là où les chenilles arrivent tôt, l'allèle « ponte tardive » là où elles arrivent tard. Chaque milieu sélectionne un allèle différent.</p>`,
      autrement: 'Mutation = on ajoute des billes nouvelles ; sélection = le milieu retire plus souvent certaines billes ; dérive = on tire au hasard dans un petit sac, et le hasard pèse lourd.',
    },
    {
      t: 'L\'espèce, une notion qui évolue',
      html: `<p class="def">Une <b>espèce</b> est un ensemble de populations dont les individus peuvent se reproduire entre eux et avoir une descendance fertile, et qui sont <b>isolées génétiquement</b> des autres.</p>
<p>Les barrières peuvent être géographiques (mer, montagne), mais aussi comportementales (chant, parade), temporelles (dates de reproduction différentes) ou chromosomiques.</p>
<p>Quand deux populations sont séparées, mutations, sélection et dérive les font diverger. Avec le temps, elles peuvent ne plus pouvoir se reproduire entre elles : c'est la <b>spéciation</b>. L'espèce n'est donc pas figée : c'est une étape dans une histoire.</p>
<p>Exemple classique : les pinsons des îles Galápagos, étudiés par Darwin, descendent d'un ancêtre commun venu du continent ; isolés sur différentes îles, ils ont donné plusieurs espèces aux becs adaptés à leur nourriture.</p>`,
      autrement: 'Sépare deux groupes assez longtemps, chacun évolue de son côté, et ils finissent par devenir deux espèces. C\'est ce qui s\'est passé pour les pinsons des Galápagos.',
    },
  ],
  chezNous: "Madagascar s'est séparée de l'Inde il y a environ 90 millions d'années. Isolées, les populations ont évolué de leur côté : tous les <b>lémuriens</b> et la grande majorité des caméléons et des plantes de l'île n'existent nulle part ailleurs. C'est un exemple frappant de spéciation par isolement géographique, qui se raisonne comme celui des pinsons des Galápagos.",
  defs: [
    ['Population', 'Ensemble d\'individus de même espèce vivant au même endroit et se reproduisant entre eux.'],
    ['Fréquence allélique', 'Proportion d\'un allèle parmi tous les allèles du gène dans la population.'],
    ['Modèle de Hardy-Weinberg', 'Modèle d\'une population idéale où les fréquences des allèles restent stables.'],
    ['Sélection naturelle', 'Reproduction plus importante des individus porteurs d\'allèles avantageux dans un milieu donné.'],
    ['Dérive génétique', 'Variation aléatoire des fréquences alléliques, forte dans les petites populations.'],
    ['Sélection sexuelle', 'Sélection liée au choix des partenaires de reproduction.'],
    ['Espèce', 'Ensemble de populations interfécondes, à descendance fertile, isolées génétiquement des autres.'],
    ['Spéciation', 'Apparition de nouvelles espèces à partir d\'une population ancestrale.'],
  ],
  fiche: {
    essentiel: [
      'p + q = 1 ; génotypes attendus : p² (AA), 2pq (Aa), q² (aa).',
      'Population idéale : fréquences des allèles stables.',
      'Conditions : grand effectif, couples au hasard, ni mutation, ni sélection, ni migration.',
      'Écart au modèle → une force évolutive agit : mutation, sélection (naturelle, sexuelle), dérive, migration.',
      'Dérive : forte dans les petites populations ; la plupart des allèles sont neutres.',
      'Espèce : populations interfécondes isolées génétiquement ; la spéciation suit leur séparation.',
    ],
    retenir: 'Le modèle de Hardy-Weinberg décrit ce qui se passerait sans évolution ; tout écart révèle une force évolutive.',
    pieges: [
      'Calcule f(A) avec les allèles : chaque individu en porte deux (divise par 2 × effectif).',
      'Le modèle ne dit pas que les populations réelles sont stables : il sert de référence.',
      'La sélection naturelle n\'a pas de but : un allèle est avantageux dans un milieu donné, pas dans l\'absolu.',
    ],
  },
  mind: [
    { t: 'Modèle', items: ['p + q = 1', 'p², 2pq, q²', 'Fréquences stables'] },
    { t: 'Conditions', items: ['Grand effectif', 'Panmixie', 'Ni mutation, ni sélection, ni migration'] },
    { t: 'Forces évolutives', items: ['Mutations', 'Sélection naturelle', 'Sélection sexuelle', 'Dérive', 'Migrations'] },
    { t: 'Espèce', items: ['Interfécondité', 'Barrières', 'Spéciation', 'Pinsons des Galápagos'] },
  ],
  interactifs: [{ kind: 'derive', titre: 'Simule la dérive génétique', consigne: 'Choisis la taille des populations et l\'avantage de l\'allèle A, puis lance la simulation : compare les petites et les grandes populations.' }],
  schema: {
    kind: 'flow',
    titre: 'Tester une population avec Hardy-Weinberg',
    consigne: 'Clique sur chaque étape de la démarche.',
    steps: [
      { t: 'Compter', sub: 'les génotypes', d: 'Relève l\'effectif de chaque génotype dans l\'échantillon (par exemple 220 AA, 66 AB, 130 BB).' },
      { t: 'Calculer p et q', sub: 'avec les allèles', d: 'f(A) = (2 × nAA + nAB) / (2 × N). Ici (440 + 66) / 832 ≈ 0,61 ; f(B) ≈ 0,39.' },
      { t: 'Prévoir', sub: 'p², 2pq, q²', d: 'Fréquences attendues si la population est à l\'équilibre : 0,37 ; 0,48 ; 0,15.' },
      { t: 'Comparer', sub: 'observé / attendu', d: 'Observé : 0,53 ; 0,16 ; 0,31. Les hétérozygotes sont bien moins nombreux qu\'attendu.' },
      { t: 'Conclure', sub: 'force évolutive ?', d: 'L\'écart est grand : la population n\'est pas à l\'équilibre. Une condition du modèle n\'est pas respectée (par exemple, les couples ne se forment pas au hasard).' },
    ],
  },
  quiz: [
    { q: 'Dans le modèle de Hardy-Weinberg, si p = 0,7, la fréquence attendue des hétérozygotes est…', o: ['0,21', '0,42', '0,49'], a: 1, e: 'q = 0,3 ; 2pq = 2 × 0,7 × 0,3 = 0,42.', n: 'Modèle' },
    { q: 'Que prévoit le modèle de Hardy-Weinberg ?', o: ['Des fréquences d\'allèles stables', 'La disparition des allèles rares', 'Des fréquences qui varient au hasard'], a: 0, e: 'Dans une population idéale, les fréquences des allèles ne changent pas.', n: 'Modèle' },
    { q: 'Quelle condition n\'est PAS une hypothèse du modèle ?', o: ['Effectif très grand', 'Sélection naturelle forte', 'Absence de migration'], a: 1, e: 'Le modèle suppose l\'absence de sélection.', n: 'Conditions' },
    { q: 'La dérive génétique a le plus d\'effet…', o: ['dans les grandes populations', 'dans les petites populations', 'seulement chez les bactéries'], a: 1, e: 'Dans une petite population, le hasard de la reproduction peut faire disparaître ou fixer un allèle.', n: 'Dérive' },
    { q: 'Deux populations d\'oiseaux de la même région ne se reproduisent plus entre elles car leurs chants sont différents. C\'est une barrière…', o: ['géographique', 'comportementale', 'chromosomique'], a: 1, e: 'Le chant sert à reconnaître un partenaire : c\'est une barrière comportementale.', n: 'Espèce' },
    { q: 'Dans un échantillon de 100 individus : 50 AA, 40 Aa, 10 aa. La fréquence de l\'allèle A est…', o: ['0,5', '0,7', '0,9'], a: 1, e: '(2 × 50 + 40) / 200 = 140 / 200 = 0,7.', n: 'Calcul' },
  ],
  game: {
    kind: 'classify',
    titre: 'Quelle force évolutive ?',
    consigne: 'Pour chaque situation, retrouve la force évolutive principale.',
    cats: ['Mutation', 'Sélection naturelle', 'Dérive génétique', 'Migration'],
    items: [
      ['Un nouvel allèle apparaît chez un seul individu.', 0, 'Seule une mutation crée un allèle nouveau.'],
      ['Après une sécheresse, les pinsons à gros bec, qui cassent les graines dures, survivent mieux.', 1, 'Le milieu favorise un caractère : sélection naturelle.'],
      ['Sur une petite île, seuls 10 individus fondent une population ; un allèle rare disparaît par hasard.', 2, 'Petit effectif et hasard : dérive génétique.'],
      ['Des bovins venus d\'une autre région se reproduisent avec le troupeau local.', 3, 'Arrivée d\'individus porteurs d\'autres allèles : migration.'],
      ['Des bactéries résistantes deviennent majoritaires dans un hôpital qui utilise beaucoup d\'antibiotiques.', 1, 'L\'antibiotique élimine les sensibles : sélection.'],
      ['Dans un petit troupeau isolé, la fréquence d\'un allèle de couleur varie beaucoup d\'une génération à l\'autre, sans lien avec la survie.', 2, 'Allèle neutre, petite population : dérive.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : la population est-elle à l\'équilibre ?',
    duree: '35 minutes',
    contexte: `<p>Chez une plante, un gène qui gouverne la couleur des fleurs possède deux allèles, R et B. Les génotypes se reconnaissent au phénotype : RR [rouge], RB [rose], BB [blanc].</p>
<p>Dans une population isolée sur un plateau, on compte 360 [rouge], 480 [rose] et 160 [blanc]. Dans une population voisine, très petite, on compte 18 [rouge], 2 [rose] et 0 [blanc].</p>
<p class="note">Données rédigées pour l'entraînement.</p>`,
    questions: [
      'Calculez les fréquences des allèles R et B dans la première population.',
      'Cette population est-elle à l\'équilibre de Hardy-Weinberg ? Justifiez par le calcul.',
      'Calculez les fréquences des allèles dans la petite population et comparez.',
      'Proposez une explication à cette différence.',
    ],
    corrige: [
      'N = 1 000 individus, soit 2 000 allèles. f(R) = (2 × 360 + 480) / 2 000 = 1 200 / 2 000 = 0,6 ; f(B) = 0,4.',
      'Attendu : RR = 0,6² = 0,36 ; RB = 2 × 0,6 × 0,4 = 0,48 ; BB = 0,4² = 0,16. Observé : 360/1 000 = 0,36 ; 0,48 ; 0,16. Les valeurs sont identiques : la population est à l\'équilibre.',
      'N = 20, soit 40 allèles. f(R) = (36 + 2) / 40 = 0,95 ; f(B) = 0,05. L\'allèle B, fréquent dans la grande population, est presque absent ici.',
      'La petite population a un effectif très faible : le hasard de la reproduction (dérive génétique) peut faire varier fortement les fréquences et presque éliminer un allèle. On peut aussi envisager une sélection défavorable aux fleurs blanches ou une fondation par quelques individus surtout [rouge].',
    ],
  },
  methode: {
    titre: 'Réussir un calcul de Hardy-Weinberg',
    etapes: [
      ['Compte les allèles', 'Chaque individu en porte deux : le total d\'allèles vaut 2 × N.'],
      ['Vérifie p + q = 1', 'C\'est ton contrôle de calcul.'],
      ['Compare dans un tableau', 'Colonnes « observé » et « attendu » pour les trois génotypes.'],
      ['Conclus avec une force', 'Écart → nomme la condition non respectée et la force probable (dérive si petit effectif, sélection si un phénotype est défavorisé…).'],
    ],
  },
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 3 (p. 61-84) et méthode « Dégager une problématique » (p. 81)', ''],
    ['Fiches bac SVT Tle (Hatier, Bac 2024) : fiches 7 et 8 (p. 19-22)', ''],
  ],
};

const datation = {
  id: 'svt-temps-roches',
  subject: 'svt',
  title: 'Le temps et les roches',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « La Terre, la vie et l\'organisation du vivant », partie « À la recherche du passé géologique de notre planète » : le temps et les roches.',
  duree: 'Environ 2 h',
  intro: `<p>Pour raconter l'histoire de la Terre, il faut d'abord savoir <b>dans quel ordre</b> les événements se sont produits, puis <b>quand</b>. Deux méthodes se complètent : la <b>chronologie relative</b>, qui range les événements les uns par rapport aux autres, et la <b>chronologie absolue</b>, qui donne un âge chiffré grâce à la radioactivité.</p>`,
  sections: [
    {
      t: 'La chronologie relative : quatre principes',
      html: `<div class="tbl"><table><thead><tr><th>Principe</th><th>Ce qu'il dit</th></tr></thead><tbody>
<tr><td><b>Superposition</b></td><td>Une couche sédimentaire est plus récente que celle qu'elle recouvre (si elles n'ont pas été retournées).</td></tr>
<tr><td><b>Continuité</b></td><td>Une même couche a le même âge sur toute son étendue.</td></tr>
<tr><td><b>Recoupement</b></td><td>Une structure (faille, filon, intrusion) est plus récente que les couches qu'elle recoupe.</td></tr>
<tr><td><b>Inclusion</b></td><td>Un morceau de roche inclus dans une autre est plus ancien qu'elle.</td></tr></tbody></table></div>
<p>S'ajoute l'<b>identité paléontologique</b> : deux couches qui contiennent les mêmes <b>fossiles stratigraphiques</b> ont le même âge, même si elles sont éloignées. Un bon fossile stratigraphique appartient à une espèce qui a vécu peu de temps (environ un million d'années) et qui était très répandue.</p>
<p>Une <b>discordance</b> (couches horizontales reposant sur des couches plissées et érodées) montre que le plissement et l'érosion ont eu lieu entre les deux dépôts.</p>`,
      autrement: 'Comme une pile de linge : ce qui est en haut a été posé en dernier. Et si un coup de ciseaux traverse la pile, il a été donné après que tout soit empilé.',
    },
    {
      t: 'L\'échelle des temps géologiques',
      html: `<p>En combinant ces principes à l'échelle du globe, les géologues ont construit l'<b>échelle stratigraphique</b>, découpée en ères, périodes et étages.</p>
<p>Les limites correspondent à de grands changements de la biodiversité : apparition de groupes (diversification des animaux au début du Cambrien) ou <b>crises biologiques</b> (fin du Permien, fin du Crétacé avec la disparition des dinosaures non aviens). Chaque étage est défini par un affleurement de référence, le <b>stratotype</b>.</p>
<p>Le détail de l'échelle n'est pas à apprendre : il faut savoir l'utiliser.</p>`,
      autrement: 'L\'échelle des temps est un calendrier géant, dont les « chapitres » commencent ou finissent souvent par une grande extinction.',
    },
    {
      t: 'La chronologie absolue : la radioactivité',
      html: `<p>Certains éléments sont <b>radioactifs</b> : un élément « père » se désintègre en élément « fils » stable, à vitesse constante. La <b>période</b> (ou demi-vie) est le temps au bout duquel la moitié des atomes pères s'est désintégrée.</p>
<p>Quand un minéral cristallise, il piège des éléments radioactifs et devient un <b>système clos</b> : plus rien n'entre ni ne sort. Le « chronomètre » démarre à cette <b>fermeture du système</b>. En mesurant les quantités d'atomes pères et fils, on calcule le temps écoulé.</p>
<div class="tbl"><table><thead><tr><th>Couple</th><th>Période</th><th>Utilisation</th></tr></thead><tbody>
<tr><td><sup>14</sup>C → <sup>14</sup>N</td><td>5 730 ans</td><td>Restes organiques jusqu'à environ 50 000 ans</td></tr>
<tr><td><sup>40</sup>K → <sup>40</sup>Ar</td><td>1,3 milliard d'années</td><td>Roches volcaniques de quelques milliers à plusieurs centaines de millions d'années</td></tr>
<tr><td><sup>87</sup>Rb → <sup>87</sup>Sr</td><td>49 milliards d'années</td><td>Roches magmatiques anciennes (granites)</td></tr></tbody></table></div>
<p>On choisit le chronomètre selon l'âge supposé et le type de roche.</p>`,
      autrement: 'Un élément radioactif, c\'est un sablier qui s\'écoule toujours à la même vitesse. On le retourne quand le minéral se forme ; en regardant combien de sable est passé, on sait depuis quand.',
    },
    {
      t: 'La méthode rubidium-strontium et l\'isochrone',
      html: `<p>Problème : un minéral contient du <sup>87</sup>Sr produit par la désintégration, mais aussi du <sup>87</sup>Sr présent dès le départ, en quantité inconnue. On mesure donc aussi le <sup>86</sup>Sr, isotope stable qui ne varie pas.</p>
<p>Dans plusieurs minéraux d'une même roche, on mesure les rapports <sup>87</sup>Sr/<sup>86</sup>Sr et <sup>87</sup>Rb/<sup>86</sup>Sr, et on place les points sur un graphique.</p>
<ul><li>À la formation, tous les minéraux ont le même <sup>87</sup>Sr/<sup>86</sup>Sr : les points sont sur une droite horizontale.</li>
<li>Avec le temps, les minéraux riches en rubidium produisent plus de <sup>87</sup>Sr : les points restent alignés, mais la droite se redresse.</li></ul>
<p class="def">Les points forment une droite, l'<b>isochrone</b>. <b>Plus sa pente est forte, plus la roche est vieille.</b> L'âge se calcule à partir de la pente (le calcul est donné dans les sujets).</p>`,
      autrement: 'Chaque minéral est un sablier différent. Avec le temps, ceux qui avaient plus de « sable » (rubidium) en ont laissé passer plus : la droite qui les relie penche de plus en plus.',
    },
  ],
  chezNous: "Les <b>ammonites</b> fossiles que l'on trouve sur les marchés viennent souvent de la région de Mahajanga, riche en roches sédimentaires du Mésozoïque. Ce sont de bons fossiles stratigraphiques : elles permettent de dater les couches qui les contiennent, comme dans les calcaires du Jura.",
  defs: [
    ['Chronologie relative', 'Ordre dans lequel se sont produits des événements géologiques.'],
    ['Chronologie absolue', 'Âge chiffré d\'une roche ou d\'un événement.'],
    ['Principe de superposition', 'Une couche est plus récente que celle qu\'elle recouvre.'],
    ['Principe de recoupement', 'Une structure est plus récente que ce qu\'elle recoupe.'],
    ['Fossile stratigraphique', 'Fossile d\'une espèce qui a vécu peu de temps et sur une grande étendue ; il date les couches.'],
    ['Discordance', 'Contact entre des couches qui ne sont pas parallèles, témoignant d\'un plissement et d\'une érosion.'],
    ['Période radioactive', 'Temps au bout duquel la moitié des atomes d\'un élément radioactif s\'est désintégrée.'],
    ['Système clos', 'Minéral qui n\'échange plus d\'éléments avec l\'extérieur depuis sa cristallisation.'],
    ['Isochrone', 'Droite formée par les minéraux d\'une roche dans la méthode Rb-Sr ; sa pente donne l\'âge.'],
  ],
  fiche: {
    essentiel: [
      'Relatif : superposition, continuité, recoupement, inclusion, identité paléontologique.',
      'Bon fossile stratigraphique : espèce de courte durée et très répandue.',
      'Limites de l\'échelle des temps : crises biologiques et apparitions de groupes.',
      'Absolu : désintégration radioactive à vitesse constante ; le chronomètre démarre à la fermeture du système.',
      '¹⁴C (≈ 50 000 ans max), K-Ar (roches volcaniques), Rb-Sr (roches anciennes).',
      'Rb-Sr : isochrone ; plus la pente est forte, plus la roche est vieille.',
    ],
    retenir: 'La chronologie relative range les événements ; la radioactivité leur donne un âge. Les deux se vérifient l\'une l\'autre.',
    pieges: [
      'Le ¹⁴C ne date pas les roches de millions d\'années : au-delà de 50 000 ans, il n\'en reste presque plus.',
      'L\'âge obtenu est celui de la cristallisation du minéral, pas celui de la formation de la Terre.',
      'Une faille qui recoupe des couches est plus récente qu\'elles, même si elle est « en dessous ».',
    ],
  },
  mind: [
    { t: 'Relatif', items: ['Superposition', 'Continuité', 'Recoupement', 'Inclusion', 'Fossiles stratigraphiques'] },
    { t: 'Échelle des temps', items: ['Ères, périodes, étages', 'Crises biologiques', 'Stratotypes'] },
    { t: 'Absolu', items: ['Père → fils', 'Période', 'Système clos'] },
    { t: 'Chronomètres', items: ['¹⁴C', 'K-Ar', 'Rb-Sr : isochrone'] },
  ],
  interactifs: [{ kind: 'isochrone', titre: 'Fais vieillir un granite', consigne: 'Déplace le curseur du temps : regarde la droite isochrone se redresser, puis relève le défi de la roche mystère.' }],
  schema: {
    kind: 'flow',
    titre: 'Reconstituer l\'histoire d\'une coupe géologique',
    consigne: 'Clique sur chaque étape de la démarche.',
    steps: [
      { t: 'Lister', sub: 'structures et événements', d: 'Couches sédimentaires, plis, failles, filons, intrusions, surfaces d\'érosion : fais-en la liste au brouillon.' },
      { t: 'Superposition', sub: 'ordre des dépôts', d: 'Range les couches de la plus ancienne (en bas) à la plus récente (en haut), sauf si elles ont été renversées.' },
      { t: 'Recoupement', sub: 'failles et filons', d: 'Une faille ou un filon est plus récent que tout ce qu\'il recoupe, et plus ancien que ce qui le recouvre.' },
      { t: 'Discordances', sub: 'plissement et érosion', d: 'Des couches horizontales sur des couches plissées : plissement puis érosion entre les deux dépôts.' },
      { t: 'Fossiles', sub: 'corréler', d: 'Les fossiles stratigraphiques relient la coupe à l\'échelle des temps ou à une autre région.' },
      { t: 'Dater', sub: 'chronologie absolue', d: 'Un granite ou une coulée volcanique datés (K-Ar, Rb-Sr) encadrent les âges des événements.' },
    ],
  },
  quiz: [
    { q: 'Un filon de basalte traverse trois couches sédimentaires. Il est…', o: ['plus ancien que les trois couches', 'plus récent que les trois couches', 'du même âge que la couche du milieu'], a: 1, e: 'Principe de recoupement : ce qui recoupe est plus récent que ce qui est recoupé.', n: 'Relatif' },
    { q: 'Un bon fossile stratigraphique appartient à une espèce…', o: ['qui a vécu longtemps, dans une petite région', 'qui a vécu peu de temps, sur une grande étendue', 'encore vivante aujourd\'hui'], a: 1, e: 'Courte durée = précision ; grande étendue = corrélations lointaines possibles.', n: 'Fossiles' },
    { q: 'La période radioactive est le temps au bout duquel…', o: ['tous les atomes pères ont disparu', 'la moitié des atomes pères s\'est désintégrée', 'le minéral cristallise'], a: 1, e: 'Après une période, il reste la moitié des atomes pères ; après deux, le quart.', n: 'Absolu' },
    { q: 'Pour dater un granite de 300 millions d\'années, on choisit…', o: ['le carbone 14', 'la méthode rubidium-strontium', 'aucune méthode n\'est possible'], a: 1, e: 'Le ¹⁴C ne dépasse pas 50 000 ans ; le Rb-Sr convient aux roches magmatiques anciennes.', n: 'Chronomètres' },
    { q: 'Dans la méthode Rb-Sr, une isochrone plus pentue indique une roche…', o: ['plus jeune', 'plus vieille', 'du même âge'], a: 1, e: 'Avec le temps, les minéraux riches en Rb produisent plus de ⁸⁷Sr : la pente augmente.', n: 'Isochrone' },
    { q: 'Le chronomètre radioactif d\'un minéral démarre…', o: ['à la formation de la Terre', 'quand le minéral devient un système clos', 'quand on le prélève'], a: 1, e: 'À la cristallisation, le minéral n\'échange plus d\'éléments : c\'est la fermeture du système.', n: 'Absolu' },
  ],
  game: {
    kind: 'classify',
    titre: 'Quel principe ?',
    consigne: 'Pour chaque raisonnement, retrouve le principe de chronologie relative utilisé.',
    cats: ['Superposition', 'Recoupement', 'Inclusion', 'Identité paléontologique'],
    items: [
      ['La couche de grès est au-dessus du calcaire : elle est plus récente.', 0, 'Une couche recouvre une couche plus ancienne.'],
      ['La faille coupe les couches A, B et C : elle est postérieure à C.', 1, 'Ce qui recoupe est plus récent.'],
      ['Un galet de granite est pris dans un conglomérat : le granite est plus ancien.', 2, 'L\'élément inclus existait avant la roche qui l\'englobe.'],
      ['Deux calcaires, l\'un dans le Jura, l\'autre en Angleterre, contiennent les mêmes ammonites : ils ont le même âge.', 3, 'Mêmes fossiles stratigraphiques, même âge.'],
      ['Un filon de quartz traverse le granite : il est plus récent que le granite.', 1, 'Principe de recoupement.'],
      ['Des enclaves de basalte sont visibles dans une couche de cendres : le basalte est plus ancien.', 2, 'Principe d\'inclusion.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : l\'histoire d\'un affleurement',
    duree: '35 minutes',
    contexte: `<p>Sur un affleurement, on observe de bas en haut :</p>
<ul><li>des couches de grès (A) puis de calcaire (B), plissées ;</li>
<li>un filon de basalte (F) qui traverse A et B, mais pas C ;</li>
<li>une surface d'érosion qui coupe le sommet des plis de A, B et du filon ;</li>
<li>des couches horizontales d'argile (C) au-dessus de cette surface.</li></ul>
<p>Le basalte du filon F est daté par la méthode potassium-argon à 85 millions d'années.</p>
<p class="note">Affleurement rédigé pour l'entraînement.</p>`,
    questions: [
      'Classez dans l\'ordre chronologique : dépôt de A, dépôt de B, plissement, mise en place de F, érosion, dépôt de C. Justifiez chaque étape.',
      'Comment appelle-t-on le contact entre les couches plissées et les couches C ? Que montre-t-il ?',
      'Que peut-on dire de l\'âge des couches A, B et C ?',
      'Pourquoi n\'utilise-t-on pas le carbone 14 pour dater le basalte ?',
    ],
    corrige: [
      'Dépôt de A puis de B (superposition) ; plissement de A et B ; mise en place de F (il recoupe A et B, il est plus récent ; il est coupé par l\'érosion, donc antérieur à celle-ci) ; érosion ; dépôt de C (horizontal, au-dessus de la surface d\'érosion). Le filon peut être avant ou après le plissement : s\'il est lui-même plissé, il est antérieur au plissement.',
      'C\'est une discordance. Elle montre qu\'entre le dépôt de B et celui de C, il y a eu un plissement puis une érosion.',
      'A et B sont plus anciennes que F : plus de 85 millions d\'années. C est plus récente que l\'érosion qui coupe F : moins de 85 millions d\'années.',
      'Le ¹⁴C a une période de 5 730 ans : au-delà d\'environ 50 000 ans, il n\'en reste presque plus. Il ne sert de plus qu\'aux restes organiques. On utilise K-Ar, adapté aux roches volcaniques.',
    ],
  },
  methode: {
    titre: 'Réussir une chronologie',
    etapes: [
      ['Liste d\'abord', 'Écris tous les événements (dépôts, plis, failles, filons, érosions) avant de les ordonner.'],
      ['Un principe par étape', 'Pour chaque événement, cite le principe utilisé : c\'est ce qui rapporte les points.'],
      ['Encadre avec les dates', 'Une roche datée donne un « avant » et un « après » pour les autres événements.'],
      ['Choisis le bon chronomètre', 'Âge supposé et nature de la roche : ¹⁴C, K-Ar ou Rb-Sr.'],
    ],
  },
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Annabac 2024 SVT (Hatier) : fiche 5 « Chronologies relative et absolue » (p. 247-249), sujets 7 et 8 (p. 79-95)', ''],
    ['Fiches bac SVT Tle (Hatier, Bac 2024) : fiches 11 et 12 (p. 27-30)', ''],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 4 (p. 85-104)', ''],
  ],
};

const plantes = {
  id: 'svt-plantes',
  subject: 'svt',
  title: 'Les plantes à fleurs : organisation fonctionnelle et production de matière organique',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « Enjeux planétaires contemporains », partie « De la plante sauvage à la plante domestiquée » : l\'organisation fonctionnelle des plantes à fleurs et la plante, productrice de matière organique.',
  duree: 'Environ 2 h',
  intro: `<p>Une plante ne peut pas se déplacer pour chercher sa nourriture, fuir le soleil ou la sécheresse. Pourtant, elle fabrique elle-même toute sa matière organique à partir de lumière, d'eau, de CO<sub>2</sub> et de sels minéraux.</p>
<p>Ce chapitre montre comment son organisation est adaptée à la <b>vie fixée</b> et comment elle produit, transporte et stocke la matière organique, celle que nous mangeons (blé, riz, pommes de terre, fruits).</p>`,
  sections: [
    {
      t: 'De grandes surfaces d\'échange',
      html: `<p>Fixée, la plante doit tout prélever là où elle est. Elle développe de très grandes <b>surfaces d'échange</b> :</p>
<ul><li>avec le sol : les <b>racines</b> ramifiées et leurs <b>poils absorbants</b> prélèvent l'eau et les ions minéraux ;</li>
<li>avec l'air : les <b>feuilles</b>, larges et fines, captent la lumière et échangent des gaz par les <b>stomates</b>, de petits orifices dont l'ouverture est réglable.</li></ul>
<p>Par les stomates entre le CO<sub>2</sub> nécessaire à la photosynthèse, et sort de la vapeur d'eau. Cette évaporation (<b>transpiration</b>) entraîne la montée de l'eau depuis les racines.</p>`,
      autrement: 'Les racines sont comme des milliers de pailles dans le sol, les feuilles comme des panneaux solaires percés de petites fenêtres qui s\'ouvrent et se ferment.',
    },
    {
      t: 'Deux sèves, deux circulations',
      html: `<div class="tbl"><table><thead><tr><th></th><th>Sève brute</th><th>Sève élaborée</th></tr></thead><tbody>
<tr><td>Contenu</td><td>Eau et ions minéraux</td><td>Eau, matières organiques (saccharose, acides aminés) et ions</td></tr>
<tr><td>Vaisseaux</td><td><b>Xylème</b></td><td><b>Phloème</b></td></tr>
<tr><td>Trajet</td><td>Des racines vers les feuilles</td><td>Des feuilles (organes producteurs) vers tous les organes, en particulier ceux de croissance et de réserve</td></tr></tbody></table></div>
<p>La plante se protège aussi et s'adapte aux variations du milieu : cuticule cireuse contre la perte d'eau, fermeture des stomates en cas de sécheresse, molécules toxiques ou épines contre les herbivores, chute des feuilles en saison sèche chez certains arbres.</p>`,
      autrement: 'La sève brute monte « l\'eau du robinet » des racines aux feuilles ; la sève élaborée distribue les « repas » fabriqués dans les feuilles à toute la plante.',
    },
    {
      t: 'La photosynthèse',
      html: `<p>Dans les <b>chloroplastes</b> des cellules des feuilles, la <b>chlorophylle</b> capte l'énergie lumineuse. Elle sert à fabriquer du glucose à partir de CO<sub>2</sub> et d'eau :</p>
<p class="def">6 CO<sub>2</sub> + 6 H<sub>2</sub>O + énergie lumineuse → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub></p>
<p>L'énergie lumineuse est convertie en <b>énergie chimique</b>. À partir du glucose et des ions minéraux, la plante fabrique toutes ses molécules : saccharose (transporté dans le phloème), amidon (réserve), cellulose et lignine (parois, bois), lipides, protéines.</p>`,
      autrement: 'La feuille est une usine solaire : elle prend de l\'air et de l\'eau, utilise la lumière comme énergie, et fabrique du sucre en rejetant de l\'oxygène.',
    },
    {
      t: 'Stocker la matière organique',
      html: `<p>Une partie de la matière organique est mise en <b>réserve</b>, sous forme d'amidon, de lipides ou de protéines, dans des organes spécialisés :</p>
<ul><li>tubercules (pomme de terre), racines tubérisées (manioc, patate douce) ;</li><li>graines (riz, maïs, haricot, arachide) ;</li><li>fruits.</li></ul>
<p>Ces réserves permettent à la plante de passer la mauvaise saison ou de redémarrer sa croissance, et à la graine de <b>germer</b> avant de pouvoir faire elle-même la photosynthèse. Ce sont aussi elles qui nourrissent l'humanité.</p>
<p>Le test à l'<b>eau iodée</b> révèle l'amidon (coloration bleu-noir).</p>`,
      autrement: 'La plante met de côté une partie de son sucre, transformé en amidon, dans des « garde-manger » : graines, tubercules, racines. C\'est ce que nous récoltons.',
    },
  ],
  chezNous: "Dans le <b>ravitoto</b>, on mange les feuilles du manioc, organes de la photosynthèse ; dans le manioc bouilli, on mange sa racine tubérisée, organe de réserve riche en amidon. Le <b>riz</b>, base de l'alimentation, stocke lui aussi de l'amidon dans ses graines. Tu peux faire le test à l'eau iodée sur une tranche de manioc : elle devient bleu-noir.",
  defs: [
    ['Poil absorbant', 'Cellule de la racine, très allongée, qui absorbe l\'eau et les ions du sol.'],
    ['Stomate', 'Orifice de l\'épiderme des feuilles, entouré de deux cellules, par où passent les gaz.'],
    ['Transpiration', 'Évaporation de l\'eau par les stomates, moteur de la montée de la sève brute.'],
    ['Xylème', 'Vaisseaux qui transportent la sève brute.'],
    ['Phloème', 'Vaisseaux qui transportent la sève élaborée.'],
    ['Photosynthèse', 'Production de matière organique à partir de CO₂ et d\'eau grâce à l\'énergie lumineuse.'],
    ['Chloroplaste', 'Organite contenant la chlorophylle, siège de la photosynthèse.'],
    ['Amidon', 'Molécule de réserve des plantes, formée de nombreux glucoses.'],
  ],
  fiche: {
    essentiel: [
      'Vie fixée : grandes surfaces d\'échange (racines et poils absorbants, feuilles).',
      'Stomates : entrée du CO₂, sortie de vapeur d\'eau (transpiration).',
      'Sève brute (eau + ions) dans le xylème, des racines aux feuilles.',
      'Sève élaborée (saccharose, acides aminés) dans le phloème, des feuilles vers tous les organes.',
      'Photosynthèse : 6 CO₂ + 6 H₂O + lumière → C₆H₁₂O₆ + 6 O₂, dans les chloroplastes.',
      'Réserves : amidon, lipides, protéines dans graines, tubercules, fruits.',
    ],
    retenir: 'Fixée, la plante compense par de grandes surfaces d\'échange ; elle fabrique sa matière organique par photosynthèse et la distribue par la sève élaborée.',
    pieges: [
      'Sève brute = xylème (monte) ; sève élaborée = phloème (va partout). Ne les inverse pas.',
      'Évite le finalisme : ne dis pas « pour éviter de perdre de l\'eau », dis « ce qui limite la perte d\'eau ».',
      'La respiration existe aussi chez les plantes, jour et nuit.',
    ],
  },
  mind: [
    { t: 'Échanges', items: ['Racines, poils absorbants', 'Feuilles', 'Stomates'] },
    { t: 'Circulations', items: ['Sève brute : xylème', 'Sève élaborée : phloème', 'Transpiration'] },
    { t: 'Photosynthèse', items: ['Chloroplastes', 'Énergie lumineuse → chimique', 'Glucose, O₂'] },
    { t: 'Réserves', items: ['Amidon', 'Graines, tubercules', 'Germination'] },
    { t: 'Vie fixée', items: ['Cuticule', 'Fermeture des stomates', 'Défenses chimiques'] },
  ],
  interactifs: [{ kind: 'stomates', titre: 'Compte les stomates', consigne: 'Comme au microscope : compte les stomates sur chaque face d\'une feuille horizontale, puis compare les densités.' }],
  schema: {
    kind: 'flow',
    titre: 'Le trajet de la matière dans une plante',
    consigne: 'Clique sur chaque étape pour suivre l\'eau, le CO₂ et la matière organique.',
    steps: [
      { t: 'Poils absorbants', sub: 'racines', d: 'Ils absorbent l\'eau et les ions minéraux du sol.' },
      { t: 'Sève brute', sub: 'xylème', d: 'L\'eau et les ions montent vers les feuilles, tirés par la transpiration.' },
      { t: 'Stomates', sub: 'feuilles', d: 'Le CO₂ entre, la vapeur d\'eau sort. Les stomates se ferment en cas de sécheresse.' },
      { t: 'Photosynthèse', sub: 'chloroplastes', d: 'Lumière + CO₂ + eau → glucose + O₂ : l\'énergie lumineuse devient énergie chimique.' },
      { t: 'Sève élaborée', sub: 'phloème', d: 'Le saccharose et les acides aminés partent vers les organes en croissance et de réserve.' },
      { t: 'Réserves', sub: 'graines, tubercules', d: 'La matière organique est stockée (amidon, lipides, protéines) : ce sont nos aliments.' },
    ],
  },
  quiz: [
    { q: 'Par où le CO₂ entre-t-il dans la feuille ?', o: ['Par les poils absorbants', 'Par les stomates', 'Par le phloème'], a: 1, e: 'Les stomates sont les portes d\'entrée et de sortie des gaz.', n: 'Échanges' },
    { q: 'La sève brute contient…', o: ['de l\'eau et des ions minéraux', 'du saccharose', 'de l\'amidon'], a: 0, e: 'Absorbée par les racines, elle monte dans le xylème vers les feuilles.', n: 'Sèves' },
    { q: 'Quels vaisseaux transportent la sève élaborée ?', o: ['Le xylème', 'Le phloème', 'Les stomates'], a: 1, e: 'Le phloème distribue la matière organique des feuilles à tous les organes.', n: 'Sèves' },
    { q: 'Quel est le moteur principal de la montée de la sève brute ?', o: ['La photosynthèse', 'La transpiration par les stomates', 'Le cœur de la plante'], a: 1, e: 'L\'évaporation de l\'eau par les stomates « tire » l\'eau depuis les racines.', n: 'Sèves' },
    { q: 'Où a lieu la photosynthèse ?', o: ['Dans les mitochondries', 'Dans les chloroplastes', 'Dans le noyau'], a: 1, e: 'La chlorophylle des chloroplastes capte l\'énergie lumineuse.', n: 'Photosynthèse' },
    { q: 'L\'eau iodée devient bleu-noir sur une tranche de pomme de terre. Cela montre la présence…', o: ['de glucose', 'd\'amidon', 'de protéines'], a: 1, e: 'L\'eau iodée révèle l\'amidon, la principale réserve des racines tubérisées.', n: 'Réserves' },
  ],
  game: {
    kind: 'classify',
    titre: 'Sève brute ou sève élaborée ?',
    consigne: 'Pour chaque affirmation, décide de quelle sève il s\'agit.',
    cats: ['Sève brute', 'Sève élaborée'],
    items: [
      ['Elle circule dans le xylème.', 0, 'Le xylème transporte la sève brute.'],
      ['Elle contient du saccharose.', 1, 'Le saccharose est produit par la photosynthèse.'],
      ['Elle monte des racines vers les feuilles.', 0, 'Elle vient des poils absorbants.'],
      ['Elle alimente les tubercules de pomme de terre en matière organique.', 1, 'La matière organique part des feuilles vers les organes de réserve.'],
      ['Elle est tirée par la transpiration.', 0, 'L\'évaporation par les stomates fait monter l\'eau.'],
      ['Elle circule dans le phloème.', 1, 'Le phloème transporte la sève élaborée.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : la position des stomates',
    duree: '35 minutes',
    contexte: `<p>On compte les stomates sur les deux faces de feuilles de deux plantes, sur une même surface observée au microscope.</p>
<div class="tbl"><table><thead><tr><th>Plante</th><th>Position des feuilles</th><th>Face supérieure</th><th>Face inférieure</th></tr></thead><tbody>
<tr><td>Lierre</td><td>Horizontales</td><td>0</td><td>32</td></tr>
<tr><td>Poireau</td><td>Verticales</td><td>10</td><td>9</td></tr></tbody></table></div>
<p class="note">Comptages simplifiés, d'après un sujet d'ECE sur les stomates.</p>`,
    questions: [
      'Comparez la répartition des stomates chez les deux plantes.',
      'Rappelez le rôle des stomates.',
      'Mettez en relation la répartition des stomates et la position des feuilles.',
      'Formulez votre conclusion sans tomber dans le finalisme.',
    ],
    corrige: [
      'Lierre : tous les stomates sont sur la face inférieure (32 contre 0). Poireau : répartition presque égale entre les deux faces (10 et 9).',
      'Ils permettent l\'entrée du CO₂ nécessaire à la photosynthèse et la sortie de vapeur d\'eau (transpiration).',
      'Une feuille horizontale a une face supérieure exposée au soleil, plus chaude, et une face inférieure à l\'ombre. Chez le lierre, les stomates sont sur la face la moins exposée, où l\'évaporation est plus faible. Une feuille verticale a ses deux faces éclairées de la même façon : chez le poireau, les stomates sont répartis sur les deux.',
      'Il existe une corrélation entre la position des feuilles et la répartition des stomates. Chez les feuilles horizontales, cette répartition limite la perte d\'eau tout en permettant les échanges gazeux : c\'est une adaptation. On évite de dire « la plante place ses stomates en dessous pour ne pas perdre d\'eau », qui prête une intention à la plante.',
    ],
  },
  methode: {
    titre: 'Réussir les exercices sur la plante',
    etapes: [
      ['Un schéma fonctionnel', 'Plante entière avec racines, tige, feuilles ; sève brute et sève élaborée en deux couleurs ; entrée du CO₂, sortie de O₂ et d\'H₂O.'],
      ['Pas de finalisme', 'Constate une corrélation, puis dis ce qu\'elle permet : « cela limite… », « c\'est une adaptation ».'],
      ['Relie aux autres chapitres', 'Les chloroplastes viennent d\'une cyanobactérie (ch. 2) ; la photosynthèse ancienne a formé le charbon (ch. 10).'],
    ],
  },
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Annabac 2024 SVT (Hatier) : fiche 6 (p. 250-251), sujets 9, 10, 28 et sujet d\'ECE 30 (p. 96-115, 280, 298-304)', ''],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 6 (p. 127-154)', ''],
  ],
};

export default [diversification, populations, datation, plantes];
