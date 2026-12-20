// Terminale générale — Spécialité SVT — chapitres 2, 3, 4 et 6 de Planète SVT.
// Rédigé d'après le programme officiel, reformulé à partir de l'Annabac 2024 SVT (Hatier) (fiches 4, 5, 6 ;
// sujet d'ECE 30) et des Fiches bac SVT Tle (Hatier, Bac 2024), fiches 6 à 12.
// Données des exercices simplifiées pour l'entraînement. À relire par l'enseignant de SVT.

const diversification = {
  id: 'svt-diversification',
  subject: 'svt',
  title: 'La diversification du vivant sans reproduction sexuée',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « La Terre, la vie et l\'organisation du vivant », partie « Génétique et évolution » : la complexification des génomes et d\'autres mécanismes de diversification du vivant.',
  duree: 'Environ 3 h',
  intro: `<p>Au chapitre précédent, la diversité venait de la méiose et de la fécondation : c'est la transmission <b>verticale</b> des gènes, des parents aux enfants. Mais le vivant se diversifie aussi autrement : des gènes passent d'une espèce à une autre, des êtres vivants s'associent durablement, des comportements se transmettent par apprentissage.</p>
<p>Ce chapitre présente ces mécanismes, et une idée étonnante : les <b>mitochondries</b> de nos cellules et les <b>chloroplastes</b> des plantes sont d'anciennes bactéries.</p>
<p class="small muted">Lien avec le chapitre « L'inéluctable évolution des génomes » : tous ces mécanismes créent de la diversité sur laquelle la sélection naturelle et la dérive vont agir.</p>`,
  sections: [
    {
      t: 'Les transferts horizontaux de gènes',
      html: `<p>Un transfert est dit <b>vertical</b> quand les gènes passent des parents aux descendants (reproduction, mitose). Il est <b>horizontal</b> quand un organisme intègre des gènes venant d'un autre organisme <b>dont il ne descend pas</b>, parfois d'une autre espèce.</p>
<p class="def">Ces transferts sont possibles grâce à l'<b>universalité de l'ADN</b> : même molécule et même code génétique chez tous les êtres vivants. Un gène étranger peut donc être lu par la cellule qui le reçoit et modifier son phénotype.</p>
<p><b>Comment le sait-on ? Griffith (1928), puis Avery, MacLeod et McCarty (1944).</b> Chez le pneumocoque, la souche S (capsulée) tue la souris, la souche R (sans capsule) non. Des S tuées par la chaleur sont inoffensives… mais mélangées à des R vivantes, elles tuent la souris, et on retrouve dans son sang des bactéries S vivantes : les R ont été <b>transformées</b> en S. Avery et ses collègues montrent que le « principe transformant » est l'<b>ADN</b> des S : en détruisant les protéines, la transformation a lieu ; en détruisant l'ADN, elle n'a plus lieu.</p>
<p>Chez les bactéries, trois mécanismes :</p>
<ul><li><b>Transformation</b> : la bactérie capte un fragment d'ADN libre dans son milieu ;</li>
<li><b>Conjugaison</b> : une bactérie transmet à une autre, par un pont cytoplasmique, un <b>plasmide</b> (petite molécule d'ADN circulaire, indépendante du chromosome bactérien) ;</li>
<li><b>Transfert par un virus</b> (transduction) : un virus emporte un fragment d'ADN d'une cellule infectée vers une autre cellule qu'il peut infecter.</li></ul>
<p>Ces échanges sont une forme de <b>sexualité sans reproduction</b> : mise en commun de génomes, sans augmentation du nombre d'individus.</p>`,
      autrement: "Transfert vertical : on hérite de ses parents. Transfert horizontal : on « emprunte » un gène à un voisin, même d'une autre espèce, comme on copierait une recette. Ça marche parce que tout le vivant lit l'ADN avec le même code.",
    },
    {
      t: 'Transferts horizontaux, évolution et santé',
      html: `<p><b>Dans notre propre génome.</b> Environ 8 % du génome humain (près de 300 millions de nucléotides) vient de <b>virus</b> qui ont intégré leur ADN dans celui de nos ancêtres.</p>
<p class="def">Exemple : les <b>syncytines</b>, protéines qui font fusionner les cellules de la couche externe de l'embryon (trophoblaste) pour former le <b>placenta</b>. Leurs gènes ressemblent à des gènes de virus (comme le virus MPMV, qui fait fusionner les cellules qu'il infecte). L'arbre phylogénétique montre que des syncytines différentes sont apparues <b>plusieurs fois indépendamment</b>, chez différents groupes de mammifères et même chez un lézard à placenta : chaque fois par un transfert venu d'un virus.</p>
<ul><li>Certains <b>pucerons</b> sont roses grâce à des gènes de pigments (caroténoïdes) reçus de champignons : un animal qui fabrique lui-même ces pigments, c'est exceptionnel.</li>
<li>Certains vers microscopiques (nématodes) digèrent les parois des cellules végétales grâce à des gènes reçus de bactéries.</li></ul>
<p><b>Pour la santé humaine, deux faces :</b></p>
<ul><li><b>Négative</b> : les gènes de <b>résistance aux antibiotiques</b>, souvent portés par des plasmides, passent très vite d'une bactérie à l'autre, même entre espèces. Des infections deviennent difficiles à soigner.</li>
<li><b>Positive</b> : l'humain utilise ces transferts en <b>transgenèse</b>. On introduit par exemple le gène humain de l'<b>insuline</b> dans des bactéries ou des levures, qui la produisent pour les diabétiques. Même principe pour certains vaccins.</li></ul>`,
      autrement: "Un bout de virus, installé dans l'ADN de nos ancêtres il y a des millions d'années, sert aujourd'hui à fabriquer le placenta. Les transferts horizontaux ne sont pas une curiosité : ils ont façonné notre propre génome.",
    },
    {
      t: 'Les endosymbioses aujourd\'hui',
      html: `<p class="def">Une <b>symbiose</b> est une association durable à bénéfice réciproque. Quand l'un des partenaires vit à l'intérieur des tissus ou des <b>cellules</b> de l'autre, c'est une <b>endosymbiose</b>. Elle commence par la <b>phagocytose</b> d'une cellule par une autre, sans digestion.</p>
<p><b>Le puceron du pois et sa bactérie (<i>Buchnera</i>).</b> La bactérie vit dans des cellules spécialisées du puceron et lui fabrique des acides aminés absents de la sève dont il se nourrit ; le puceron lui offre abri et nourriture. Elle est transmise de la mère aux descendants. Au fil des générations, la bactérie a <b>perdu une grande partie de ses gènes</b> : elle ne peut plus vivre seule. Une endosymbiose s'accompagne donc d'une évolution des génomes des deux partenaires.</p>
<p><b>Un cas célèbre, et une hypothèse réfutée : la limace de mer <i>Elysia chlorotica</i>.</b> Elle mange une algue (<i>Vaucheria</i>), garde ses chloroplastes vivants dans les cellules de son tube digestif et fait la photosynthèse pendant des mois (on parle de <b>kleptoplastie</b>, « vol de plastes »). En 2008, des chercheurs ont proposé qu'un gène d'algue (<i>psbO</i>) avait été transféré dans le génome de la limace. Mais le séquençage du génome de ses œufs (2013), puis d'autres limaces du même groupe, n'a trouvé <b>aucun gène d'algue</b> transmis. Aujourd'hui, on pense que les chloroplastes fonctionnent longtemps sans gène transféré. C'est un bel exemple de science qui se corrige avec de nouvelles données.</p>`,
      autrement: "Une cellule en avale une autre et ne la digère pas : elles se rendent service. Avec le temps, la cellule invitée perd des gènes et ne peut plus vivre seule. Pour la limace verte, l'idée d'un gène « volé » à l'algue a été vérifiée… et abandonnée.",
    },
    {
      t: 'Mitochondries et chloroplastes : d\'anciennes bactéries',
      html: `<p>Il y a environ 2 milliards d'années, une cellule a englobé (phagocyté) une bactérie capable de respirer, une <b>α-protéobactérie</b>, <b>sans la digérer</b> : elle est devenue la <b>mitochondrie</b>. Plus tard, une cellule a englobé une <b>cyanobactérie</b> capable de photosynthèse : elle est devenue le <b>chloroplaste</b>. C'est la <b>théorie endosymbiotique</b>.</p>
<p><b>Les arguments :</b></p>
<ul><li>ces organites ont leur propre <b>ADN circulaire</b>, comme les bactéries, et leurs propres <b>ribosomes</b>, de type bactérien ;</li>
<li>ils se multiplient par <b>division</b>, comme les bactéries ;</li>
<li>ils sont entourés de <b>deux membranes</b> : l'interne vient de la bactérie, l'externe de la cellule qui l'a englobée ;</li>
<li>chloroplastes et cyanobactéries ont des structures communes (thylakoïdes) ;</li>
<li>surtout, leur <b>ADN est plus proche de celui de certaines bactéries</b> que de l'ADN du noyau de la cellule : dans les arbres phylogénétiques, mitochondries et chloroplastes se placent <b>parmi les bactéries</b>.</li></ul>
<p class="def">Leur génome a <b>régressé</b> : une grande partie des gènes de la bactérie a été perdue ou transférée au noyau de la cellule hôte. L'association est devenue <b>héréditaire et obligatoire</b>.</p>
<p>Les gènes des mitochondries et des chloroplastes se transmettent indépendamment du noyau : c'est l'<b>hérédité cytoplasmique</b>. Chez l'humain, les mitochondries viennent de l'ovule, donc à 100 % de la mère.</p>
<p>Comme les arbres phylogénétiques sont construits en comparant des séquences d'ADN et de protéines, les transferts horizontaux et les endosymbioses compliquent leur lecture : un gène peut raconter une histoire différente de celle de l'espèce qui le porte.</p>`,
      autrement: "Une cellule a avalé une bactérie… et ne l'a pas digérée. Elles sont restées ensemble, et la bactérie est devenue la « centrale électrique » de la cellule. Elle en garde des traces : son propre petit ADN, de type bactérien.",
    },
    {
      t: 'Le phénotype étendu : s\'associer à des objets',
      html: `<p>Des vrais jumeaux ont le même génotype, mais ne sont pas identiques : leur histoire compte. Le phénotype peut aussi se diversifier <b>sans modifier le génome</b>.</p>
<p class="def">Le <b>phénotype étendu</b> (notion proposée par Richard Dawkins en 1982) regroupe les effets d'un être vivant sur son environnement, en particulier les objets qu'il construit ou utilise.</p>
<ul><li><b>Habitat</b> : nid, barrage du castor, terrier.</li>
<li><b>Protection et survie</b> : la larve de trichoptère se construit un fourreau de grains de sable, de brindilles ou de coquilles selon ce qu'elle trouve ; le bernard-l'ermite s'abrite dans une coquille vide.</li>
<li><b>Séduction</b> : le mâle de l'oiseau jardinier satiné construit un berceau de brindilles décoré d'objets bleus (fleurs, plumes, parfois plastiques) ; les femelles choisissent les plus beaux berceaux.</li></ul>
<p>Ces constructions diffèrent d'un individu ou d'une population à l'autre, selon le milieu : c'est une diversité non génétique, qui peut influencer la survie et la reproduction, donc l'évolution.</p>`,
      autrement: "Ton « phénotype » ne s'arrête pas à ta peau : le nid d'un oiseau ou le fourreau d'une larve en font partie. Deux individus aux gènes proches peuvent fabriquer des choses très différentes selon ce qu'ils trouvent autour d'eux.",
    },
    {
      t: 'S\'associer à d\'autres êtres vivants',
      html: `<p>Un être vivant peut aussi étendre son phénotype en s'associant à d'autres êtres vivants. Ces associations sont <b>non héréditaires</b> : elles se refont à chaque génération.</p>
<div class="tbl"><table><thead><tr><th>Association</th><th>Type</th><th>Nouveauté pour les partenaires</th></tr></thead><tbody>
<tr><td><b>Fabacées</b> (haricot, pois, soja) et bactéries <b>Rhizobium</b></td><td>Symbiose</td><td>Les bactéries, logées dans des <b>nodosités</b> des racines, fixent l'azote de l'air ; la plante leur fournit des sucres. La plante peut pousser sur un sol pauvre en azote.</td></tr>
<tr><td><b>Coraux</b> et algues (zooxanthelles)</td><td>Endosymbiose</td><td>L'algue fournit des sucres par photosynthèse ; le corail lui offre abri et CO₂. Les récifs peuvent se construire dans des eaux pauvres.</td></tr>
<tr><td><b>Lichen</b> : algue et champignon</td><td>Symbiose</td><td>Une nouvelle forme de vie, capable de coloniser les rochers nus.</td></tr>
<tr><td>Humain et <b>microbiote</b> intestinal</td><td>Symbiose</td><td>Digestion de fibres, protection contre des microbes pathogènes.</td></tr>
<tr><td><b>Fourmi</b> et petite douve (ver plat parasite)</td><td>Parasitisme</td><td>Le parasite modifie le comportement de la fourmi : elle grimpe et reste accrochée en haut des herbes, où un mouton la mangera, ce qui permet au ver de poursuivre son cycle.</td></tr></tbody></table></div>
<p>Les symbioses apportent de <b>nouvelles fonctions</b> (métabolisme, protection) et facilitent l'adaptation. Les parasites, eux, modifient le phénotype, et souvent le comportement, de leur hôte, en général sans le tuer.</p>`,
      autrement: "Le haricot ne sait pas capter l'azote de l'air, mais ses bactéries oui : à deux, ils font ce qu'aucun ne fait seul. À l'inverse, un parasite peut « piloter » le comportement de son hôte pour son propre profit.",
    },
    {
      t: 'Transmission culturelle et évolution culturelle',
      html: `<p>Un comportement <b>acquis</b> (appris) peut se transmettre dans une population, par <b>imitation</b> et <b>apprentissage</b> :</p>
<ul><li>de façon <b>verticale</b>, des parents aux jeunes ;</li>
<li>de façon <b>horizontale</b>, entre individus d'une même génération.</li></ul>
<p class="def">Le partage et la transmission de pratiques et de savoirs dans une population constituent une <b>culture</b>. Sa transformation au cours du temps est l'<b>évolution culturelle</b> : des innovations apparaissent, sont conservées si elles sont utiles, abandonnées si elles ne servent pas, ou perdues par hasard.</p>
<ul><li><b>Les baleines à bosse du golfe du Maine.</b> En 1980, un chercheur observe une baleine qui frappe la surface de l'eau avec sa queue avant de plonger et de souffler un rideau de bulles qui regroupe les poissons : le <b>lobtail feeding</b>. Ce comportement apparaît après la disparition des harengs, remplacés par des lançons, plus difficiles à regrouper. En quelques années, il se répand surtout chez les baleines qui fréquentent des individus qui le pratiquent déjà : il se transmet par apprentissage social.</li>
<li><b>Les chimpanzés</b> utilisent des outils différents selon les populations (pierres pour casser les noix, bâtons pour pêcher les termites) ; les jeunes apprennent en observant les adultes.</li>
<li><b>Les macaques</b> de l'île de Koshima (Japon) : une jeune femelle s'est mise à laver ses patates douces dans l'eau ; le comportement s'est répandu dans le groupe.</li>
<li>Les <b>chants d'oiseaux</b> ou des <b>baleines</b>, et chez l'humain les <b>langues</b> et les techniques, varient d'une population à l'autre. Un nouveau chant peut même isoler une population et favoriser une spéciation.</li></ul>`,
      autrement: "Les gènes ne sont pas les seuls à se transmettre : les savoir-faire aussi, quand les jeunes imitent les anciens ou leurs voisins. Une bonne idée se répand, une mauvaise disparaît : la culture évolue, beaucoup plus vite que les gènes.",
    },
  ],
  chezNous: "Les <b>coraux</b> des récifs du sud-ouest de Madagascar, près de Toliara, vivent en symbiose avec des algues microscopiques installées dans leurs cellules : l'algue fournit des sucres grâce à la photosynthèse, le corail lui offre abri et CO₂. Quand l'eau devient trop chaude, le corail expulse ses algues et blanchit : un lien direct avec le chapitre 10 sur le réchauffement.",
  defs: [
    ['Transfert horizontal', 'Intégration par un organisme de matériel génétique venant d\'un autre organisme dont il ne descend pas.'],
    ['Transfert vertical', 'Passage de gènes des parents aux descendants, ou de la cellule mère aux cellules filles.'],
    ['Universalité de l\'ADN', 'Même molécule et même code génétique chez tous les êtres vivants, ce qui permet les transferts de gènes entre espèces.'],
    ['Transformation', 'Une bactérie intègre un fragment d\'ADN libre présent dans son milieu (Griffith, 1928 ; Avery, 1944).'],
    ['Conjugaison', 'Transfert d\'ADN, souvent un plasmide, d\'une bactérie à une autre par un pont cytoplasmique.'],
    ['Transduction', 'Transfert d\'ADN d\'une cellule à une autre par l\'intermédiaire d\'un virus.'],
    ['Plasmide', 'Petite molécule d\'ADN circulaire d\'une bactérie, indépendante de son chromosome ; porte souvent des gènes de résistance.'],
    ['Transgenèse', 'Introduction d\'un gène étranger (transgène) dans un être vivant, qui l\'exprime ; naturelle ou par génie génétique.'],
    ['Syncytine', 'Protéine qui fait fusionner les cellules du trophoblaste pour former le placenta ; codée par un gène d\'origine virale.'],
    ['Symbiose', 'Association durable à bénéfice réciproque entre deux êtres vivants.'],
    ['Endosymbiose', 'Symbiose dans laquelle un partenaire vit à l\'intérieur des cellules de l\'autre.'],
    ['Théorie endosymbiotique', 'Mitochondries et chloroplastes descendent de bactéries englobées par une cellule, il y a environ 2 milliards d\'années.'],
    ['Mitochondrie', 'Organite de la respiration, issu d\'une α-protéobactérie endosymbiotique.'],
    ['Chloroplaste', 'Organite de la photosynthèse, issu d\'une cyanobactérie endosymbiotique.'],
    ['Hérédité cytoplasmique', 'Transmission des gènes des mitochondries ou des chloroplastes, indépendante du noyau ; chez l\'humain, elle vient de la mère.'],
    ['Phénotype étendu', 'Effets d\'un être vivant sur son environnement : constructions, objets utilisés (Dawkins, 1982).'],
    ['Microbiote', 'Ensemble des micro-organismes qui vivent dans un organisme, par exemple l\'intestin.'],
    ['Parasitisme', 'Association où l\'un des partenaires vit aux dépens de l\'autre.'],
    ['Culture', 'Ensemble des pratiques et des savoirs partagés et transmis dans une population.'],
    ['Évolution culturelle', 'Transformation au cours du temps de la culture d\'une population, par innovations, sélection, abandon ou perte.'],
  ],
  fiche: {
    essentiel: [
      'Transfert horizontal : gènes intégrés d\'un organisme dont on ne descend pas ; possible grâce à l\'universalité de l\'ADN. Preuve : transformation des pneumocoques (Griffith 1928, Avery 1944).',
      'Trois mécanismes chez les bactéries : transformation (ADN libre), conjugaison (plasmide, pont cytoplasmique), transduction (virus).',
      'Chez les eucaryotes : 8 % du génome humain d\'origine virale ; syncytines du placenta ; pucerons roses.',
      'Santé : résistances aux antibiotiques (−) ; transgenèse, insuline, vaccins (+).',
      'Endosymbiose : association dans les cellules ; le génome de l\'endosymbiote régresse (Buchnera du puceron). Elysia : hypothèse de transfert de gène réfutée.',
      'Mitochondrie = α-protéobactérie ; chloroplaste = cyanobactérie. Arguments : ADN circulaire et apparenté aux bactéries, ribosomes, division, double membrane. Hérédité cytoplasmique.',
      'Sans modifier le génome : phénotype étendu (berceau, fourreau, nid), associations (Rhizobium, coraux, lichen, microbiote, parasites).',
      'Culture : comportements appris transmis verticalement ou horizontalement (baleines, chimpanzés, macaques, langues) ; évolution culturelle.',
    ],
    retenir: 'Le vivant se diversifie aussi par emprunt de gènes, par association d\'êtres vivants (jusqu\'à l\'intégration de bactéries devenues organites) et par transmission de comportements appris.',
    pieges: [
      'Un transfert horizontal ne se fait pas des parents aux enfants : c\'est le transfert vertical.',
      'La double membrane est un argument : l\'externe vient de la cellule hôte.',
      'Une symbiose comme Rhizobium-haricot se refait à chaque génération : elle n\'est pas héréditaire, contrairement à la mitochondrie.',
      'Un comportement transmis par apprentissage n\'est pas inscrit dans les gènes.',
    ],
  },
  mind: [
    { t: 'Transferts horizontaux', items: ['Universalité de l\'ADN', 'Transformation, conjugaison, virus', 'Griffith, Avery'] },
    { t: 'Évolution et santé', items: ['8 % de notre ADN viral', 'Syncytines, placenta', 'Antibiorésistance', 'Transgenèse'] },
    { t: 'Endosymbioses', items: ['Buchnera du puceron', 'Mitochondrie, chloroplaste', 'Génome qui régresse', 'Hérédité cytoplasmique'] },
    { t: 'Phénotype étendu', items: ['Berceau, fourreau, nid', 'Dawkins'] },
    { t: 'Associations', items: ['Rhizobium, coraux, lichen', 'Microbiote', 'Parasites'] },
    { t: 'Culture', items: ['Imitation, apprentissage', 'Baleines, chimpanzés', 'Évolution culturelle'] },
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
    { q: 'Un transfert horizontal de gènes se fait…', o: ['des parents aux enfants', 'entre organismes dont l\'un ne descend pas de l\'autre', 'uniquement entre individus de même espèce'], a: 1, e: 'Il passe d\'un organisme à un autre, sans reproduction, parfois entre espèces différentes.', n: 'Transferts' },
    { q: 'Dans l\'expérience de Griffith, des pneumocoques R vivants mélangés à des S tués tuent la souris car…', o: ['les R ont intégré de l\'ADN des S', 'les S tués ont ressuscité', 'les R étaient déjà dangereux'], a: 0, e: 'Les R ont été transformées : elles ont intégré l\'ADN des S et sont devenues S. Avery a montré que c\'est l\'ADN.', n: 'Transferts' },
    { q: 'La conjugaison bactérienne transfère le plus souvent…', o: ['un plasmide', 'une mitochondrie', 'un chromosome entier de levure'], a: 0, e: 'Petite molécule d\'ADN circulaire, passée par un pont cytoplasmique.', n: 'Transferts' },
    { q: 'Quelle conséquence des transferts horizontaux inquiète la santé publique ?', o: ['La diffusion de la résistance aux antibiotiques', 'La trisomie 21', 'Le diabète'], a: 0, e: 'Les gènes de résistance passent d\'une bactérie à l\'autre, même entre espèces.', n: 'Santé' },
    { q: 'Les syncytines, nécessaires à la formation du placenta, sont codées par des gènes…', o: ['d\'origine virale', 'apparus par crossing-over inégal', 'venus des chloroplastes'], a: 0, e: 'Des gènes de virus intégrés dans le génome de mammifères, plusieurs fois indépendamment.', n: 'Évolution' },
    { q: 'Quel argument soutient l\'origine bactérienne des mitochondries ?', o: ['Leur ADN est circulaire et apparenté à celui de bactéries', 'Elles sont dans le noyau', 'Elles n\'ont qu\'une membrane'], a: 0, e: 'ADN circulaire et de type bactérien, ribosomes propres, division et double membrane.', n: 'Endosymbiose' },
    { q: 'D\'où vient la membrane externe du chloroplaste ?', o: ['De la cyanobactérie', 'De la cellule qui l\'a englobée', 'Du noyau'], a: 1, e: 'Lors de la phagocytose, la vésicule formée par la cellule hôte entoure la bactérie.', n: 'Endosymbiose' },
    { q: 'Au fil des générations, le génome d\'une bactérie endosymbiotique…', o: ['régresse : elle perd des gènes', 'double de taille', 'reste identique'], a: 0, e: 'Des gènes sont perdus ou transférés au noyau de l\'hôte : elle ne peut plus vivre seule.', n: 'Endosymbiose' },
    { q: 'Le berceau décoré de l\'oiseau jardinier satiné est un exemple de…', o: ['phénotype étendu', 'transfert horizontal', 'endosymbiose'], a: 0, e: 'Une construction faite à partir du milieu, qui joue sur la reproduction.', n: 'Phénotype étendu' },
    { q: 'Les nodosités des racines de haricot contiennent…', o: ['des bactéries qui fixent l\'azote de l\'air', 'des champignons parasites', 'des chloroplastes'], a: 0, e: 'Symbiose avec Rhizobium : azote pour la plante, sucres pour les bactéries.', n: 'Associations' },
    { q: 'Le lobtail feeding s\'est répandu chez les baleines du golfe du Maine surtout…', o: ['entre individus qui se fréquentent', 'par mutation chez tous les individus en même temps', 'par transfert horizontal de gènes'], a: 0, e: 'Il se transmet par apprentissage social : c\'est une transmission culturelle.', n: 'Culture' },
  ],
  game: {
    kind: 'classify',
    titre: 'Quel mécanisme de diversification ?',
    consigne: 'Classe chaque exemple selon le mécanisme qui diversifie le vivant.',
    cats: ['Transfert horizontal', 'Endosymbiose', 'Association ou phénotype étendu', 'Transmission culturelle'],
    items: [
      ['Une bactérie reçoit d\'une autre espèce un plasmide de résistance à un antibiotique.', 0, 'Gène passé sans reproduction : transfert horizontal.'],
      ['Les chloroplastes des cellules d\'une feuille d\'épinard.', 1, 'Ancienne cyanobactérie englobée : endosymbiose.'],
      ['Des jeunes chimpanzés apprennent à casser des noix avec une pierre.', 3, 'Comportement appris et transmis.'],
      ['Le microbiote intestinal aide à digérer les fibres.', 2, 'Association à bénéfice réciproque, non héréditaire.'],
      ['Un gène de virus, intégré dans l\'ADN des mammifères, sert à former le placenta.', 0, 'Gène venu d\'un virus : transfert horizontal.'],
      ['La bactérie Buchnera vit dans les cellules du puceron et lui fabrique des acides aminés.', 1, 'Elle vit dans les cellules de son hôte : endosymbiose.'],
      ['Une larve de trichoptère se construit un fourreau de grains de sable.', 2, 'Objet du milieu utilisé : phénotype étendu.'],
      ['Des macaques se mettent à laver leurs patates douces dans la mer.', 3, 'Innovation répandue par imitation.'],
      ['Des bactéries pneumocoques R intègrent l\'ADN de bactéries S mortes.', 0, 'Transformation bactérienne.'],
      ['Une fourmi parasitée par un ver plat reste accrochée en haut d\'une herbe.', 2, 'Le parasite modifie le comportement de son hôte.'],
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
  pasapas: {
    titre: 'Exercice pas à pas : comment se transmet le lobtail feeding des baleines ?',
    duree: '40 minutes',
    sujet: `<p>En 1980, dans le golfe du Maine (États-Unis), un chercheur observe une baleine à bosse qui frappe la surface de l'eau avec sa queue juste avant de plonger et de souffler un rideau de bulles. Les poissons, regroupés par les bulles, sont plus faciles à capturer : c'est le <b>lobtail feeding</b>.</p>
<p><b>Document 1.</b> À partir de 1979, les harengs disparaissent du golfe ; les baleines se nourrissent de lançons, plus difficiles à regrouper. Le nombre de baleines pratiquant le lobtail feeding passe de 1 en 1980 à plusieurs dizaines dix ans plus tard, et à près de 40 % de la population observée vers 2007.</p>
<p><b>Document 2.</b> Parmi les baleines qui ont adopté le comportement, la proportion est bien plus forte chez celles qui ont souvent nagé avec des baleines le pratiquant déjà. Le fait d'être apparentée à une baleine qui le pratique a peu d'effet.</p>
<p><b>Document 3.</b> Un graphique des liens sociaux montre que les baleines pratiquant le lobtail feeding occupent surtout le centre du réseau, là où les liens sont les plus nombreux.</p>
<p><b>Montrer que le lobtail feeding est un comportement transmis par voie culturelle, et expliquer en quoi c'est une source de diversification du vivant.</b></p>
<p class="note">Données simplifiées et arrondies, rédigées pour l'entraînement d'après un exercice de la classe (sujet de bac 2019).</p>`,
    etapes: [
      ['1. Poser le problème', '5 min', 'Un comportement nouveau se répand dans une population. Deux hypothèses : il est inné (lié aux gènes, transmis des parents aux jeunes) ou acquis (appris, transmis entre individus qui se côtoient). Ce que les documents doivent permettre de trancher.'],
      ['2. Exploiter le document 1', '8 min', 'Je vois que le comportement apparaît juste après un changement de proies, puis se répand en quelques années. Je sais qu\'un nouveau caractère génétique ne peut pas se répandre aussi vite dans une population de grands animaux qui vivent longtemps. J\'en déduis que c\'est une innovation de comportement, en réponse à un changement du milieu.'],
      ['3. Exploiter les documents 2 et 3', '12 min', 'Je vois que la probabilité d\'adopter le comportement dépend surtout des contacts avec des baleines qui le pratiquent, peu de la parenté. J\'en déduis une transmission par imitation et apprentissage, surtout horizontale (entre individus d\'une même génération), plutôt qu\'une transmission génétique.'],
      ['4. Expliquer la diversification', '8 min', 'Les baleines du golfe du Maine se distinguent désormais d\'autres populations par une pratique de chasse : c\'est une diversité de phénotype sans modification du génome. Si l\'innovation est avantageuse (meilleure capture des lançons), elle est conservée : c\'est une évolution culturelle.'],
      ['5. Conclure', '7 min', 'Le lobtail feeding est un comportement acquis, apparu après la disparition des harengs et transmis socialement. Il illustre la transmission culturelle chez l\'animal, source de diversification non génétique du vivant.'],
    ],
  },
  methode: {
    titre: 'Argumenter une origine endosymbiotique et exploiter une expérience historique',
    etapes: [
      ['Compte les membranes', 'Organite : 2 ; bactérie : 1. La différence s\'explique par la phagocytose.'],
      ['Cherche les points communs', 'ADN circulaire, ribosomes, division, structures communes (thylakoïdes), et surtout parenté des séquences d\'ADN.'],
      ['Raconte le scénario', 'Phagocytose sans digestion → échanges → perte et transfert de gènes vers le noyau → association obligatoire.'],
      ['Expérience historique', 'Pour Griffith ou Avery : compare chaque lot au témoin, dis ce qui change, puis conclus (« je vois que, je sais que, j\'en déduis que »).'],
      ['Inné ou acquis ?', 'Pour un comportement : s\'il se répand vite et selon les contacts sociaux plutôt que selon la parenté, il est transmis culturellement.'],
    ],
  },
  kholle: [
    "Qu'est-ce qu'un transfert horizontal de gènes ? Pourquoi est-il possible entre espèces très différentes ?",
    "Décris l'expérience de Griffith et ce qu'Avery y a ajouté.",
    "Présente les trois mécanismes de transfert horizontal chez les bactéries.",
    "Pourquoi dit-on que les transferts horizontaux ont deux faces pour la santé humaine ?",
    "Donne les arguments de la théorie endosymbiotique pour la mitochondrie et le chloroplaste.",
    "Qu'est-ce que le phénotype étendu ? Donne deux exemples.",
    "Distingue symbiose, endosymbiose et parasitisme avec un exemple chacun.",
    "Comment un comportement peut-il se transmettre et évoluer sans modification des gènes ?",
  ],
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 2 (p. 39-60)', ''],
    ['Cours des chapitres 2 et 4, TD transferts horizontaux et endosymbioses, TP14, exercice lobtail feeding et fiche de mémorisation de l\'enseignant de SVT de l\'établissement (2025-2026)', ''],
    ['Bhattacharya et al., analyse du génome des œufs d\'Elysia chlorotica, Molecular Biology and Evolution (2013)', ''],
    ['Annabac 2024 SVT (Hatier) : fiche 4 (p. 245-246), sujets 2, 5, 6 (p. 32-75)', ''],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021) : fiches 7 à 9 et schéma de synthèse (p. 17-22)', ''],
  ],
};

const populations = {
  id: 'svt-populations',
  subject: 'svt',
  title: 'L\'inéluctable évolution des génomes au sein des populations',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « La Terre, la vie et l\'organisation du vivant », partie « Génétique et évolution » : l\'inéluctable évolution des génomes au sein des populations.',
  duree: 'Environ 3 h',
  intro: `<p>Une <b>population</b> est un ensemble d'individus d'une même espèce, vivant au même endroit et se reproduisant entre eux. Ils n'ont pas tous les mêmes allèles : la population a une <b>diversité génétique</b>, mesurée par les fréquences de ses allèles.</p>
<p>Ces fréquences changent-elles au fil des générations ? Pour répondre, on compare la réalité à un modèle mathématique où rien ne change : le <b>modèle de Hardy-Weinberg</b>. Quand la réalité s'en écarte, c'est qu'une <b>force évolutive</b> agit.</p>
<p class="small muted">Ce chapitre n'a pas de sujet dans les vieilles annales : il était exclu de l'écrit. En 2027, il peut tomber.</p>`,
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
<ul><li>de très grand effectif (pas de hasard d'échantillonnage, donc pas de <b>dérive</b>) ;</li><li>où les couples se forment au hasard (<b>panmixie</b>, pas de préférence sexuelle) ;</li><li>sans <b>mutation</b> ;</li><li>sans <b>sélection</b> ;</li><li>sans <b>migration</b> (ni arrivées ni départs).</li></ul>
<p>Dans la nature, au moins une de ces conditions n'est jamais remplie. L'écart entre les fréquences observées et celles prévues par le modèle révèle donc l'action d'une <b>force évolutive</b>.</p>
<p><b>Calcul type.</b> Dans un échantillon de 416 plantes, 220 sont AA, 66 sont AB et 130 sont BB. f(A) = (2 × 220 + 66) / (2 × 416) = 506 / 832 ≈ 0,61 ; f(B) ≈ 0,39. On compare ensuite p², 2pq et q² aux fréquences observées.</p>
<p>Au contraire, chez 1 000 personnes, on compte pour le gène <i>CCR5</i> 795 (A//A), 190 (A//Δ32) et 15 (Δ32//Δ32). p = (2 × 795 + 190) / 2 000 = 0,89 ; q = 0,11. Effectifs attendus : 792, 196 et 12 : très proches des effectifs observés, cette population est conforme au modèle pour ce gène.</p>`,
      autrement: 'Le modèle sert de « témoin » : si la population réelle ne colle pas au modèle, quelque chose la fait évoluer. Reste à trouver quoi.',
    },
    {
      t: 'La sélection naturelle',
      html: `<p class="def">Dans un milieu donné, certains allèles sont <b>favorables</b> : les individus qui les portent survivent mieux ou se reproduisent davantage, et laissent plus de descendants. La fréquence de ces allèles <b>augmente</b> au fil des générations ; celle des allèles défavorables diminue. C'est la <b>sélection naturelle</b>.</p>
<p>Elle agit automatiquement dès que trois conditions sont réunies : il existe des <b>variants</b> dans la population ; ces variations sont au moins en partie <b>héréditaires</b> ; elles modifient le <b>succès reproducteur</b>. Un caractère qui améliore la survie et la reproduction dans un milieu est une <b>adaptation</b>.</p>
<ul><li><b>Les moustiques et les insecticides.</b> Dans le sud de la France, les moustiques (<i>Culex</i>) résistants aux insecticides organophosphorés produisent beaucoup plus d'<b>estérases</b>, enzymes qui dégradent l'insecticide : ils possèdent plusieurs copies des gènes de ces enzymes, apparues par <b>duplication</b>. Entre 1968 et 2002, la fréquence des moustiques résistants est passée d'environ 5 % à 90 % dans la zone traitée : l'insecticide élimine les sensibles, les résistants se reproduisent. La résistance a aussi gagné la zone non traitée, par <b>migration</b>.</li>
<li><b>Les éléphants et le braconnage.</b> Les braconniers tuent les éléphants à grandes défenses. Dans des parcs d'Afrique très braconnés (Mozambique, Zambie), la proportion de femelles <b>sans défenses</b>, caractère héréditaire, a fortement augmenté en quelques décennies : elles survivent mieux. Si le braconnage cesse, l'avantage disparaît.</li>
<li><b>La drépanocytose et le paludisme.</b> L'allèle HbS de l'hémoglobine donne la drépanocytose chez les homozygotes ; mais les hétérozygotes résistent mieux au paludisme. Dans les régions à paludisme, l'allèle HbS est donc maintenu à une fréquence élevée.</li></ul>
<p>Un allèle n'est donc pas avantageux dans l'absolu, mais <b>dans un milieu donné</b> : si le milieu change, la sélection change aussi.</p>`,
      autrement: "Le milieu fait le tri : ceux dont les allèles marchent le mieux ici laissent plus de petits. L'insecticide « choisit » les moustiques résistants, le braconnier « choisit » les éléphantes sans défenses. Sans intention : c'est automatique.",
    },
    {
      t: 'La dérive génétique',
      html: `<p class="def">À chaque génération, seul un <b>échantillon</b> des gamètes possibles participe à la fécondation, tiré <b>au hasard</b>. Les fréquences des allèles varient donc d'une génération à l'autre, sans lien avec un avantage : c'est la <b>dérive génétique</b>.</p>
<ul><li>Son effet est <b>fort dans les petites populations</b> et faible dans les grandes : avec peu d'individus, le hasard pèse lourd.</li>
<li>Un allèle peut <b>disparaître</b> ou au contraire se <b>fixer</b> (fréquence 100 %) : la population perd de la diversité.</li>
<li>Elle touche surtout les allèles <b>neutres</b>, qui n'apportent ni avantage ni désavantage : c'est la majorité des allèles.</li></ul>
<p><b>Effet fondateur.</b> Dans le parc d'Addo (Afrique du Sud), il ne restait que 11 éléphants en 1931, dont plusieurs femelles sans défenses. Sans braconnage depuis, la population a grandi, mais la grande majorité des femelles y sont sans défenses : les fréquences des fondateurs, dues au hasard, se sont maintenues.</p>
<p>Chaque simulation de dérive donne un résultat différent : c'est le signe que le hasard agit.</p>`,
      autrement: "Tire 10 billes dans un sac qui en contient autant de rouges que de bleues : tu n'auras pas forcément 5 et 5. Dans une petite population, ce hasard d'échantillonnage peut faire disparaître une couleur en quelques générations.",
    },
    {
      t: 'Mutations, migrations et sélection sexuelle',
      html: `<div class="tbl"><table><thead><tr><th>Force</th><th>Effet sur les fréquences des allèles</th></tr></thead><tbody>
<tr><td><b>Mutations</b></td><td>Créent de nouveaux allèles : source de toute la variabilité. Phénomène rare à l'échelle d'un gène.</td></tr>
<tr><td><b>Migrations</b> (flux de gènes)</td><td>Des individus venus d'ailleurs apportent des allèles ; d'autres partent. Fréquent, car les populations sont rarement isolées. Les migrations rapprochent les populations.</td></tr>
<tr><td><b>Sélection sexuelle</b></td><td>Les partenaires ne se choisissent pas au hasard : les individus aux caractères préférés (plumage du paon, chant, taille) se reproduisent davantage. Elle explique le fort <b>dimorphisme sexuel</b> de certaines espèces, même quand ces caractères gênent la survie.</td></tr>
<tr><td><b>Sélection naturelle</b></td><td>Augmente la fréquence des allèles avantageux dans un milieu.</td></tr>
<tr><td><b>Dérive génétique</b></td><td>Variations au hasard, fortes dans les petites populations.</td></tr></tbody></table></div>
<p>En pratique, plusieurs forces agissent en même temps. Pour analyser un exemple, demande-toi : la population est-elle petite ? un phénotype est-il avantagé dans ce milieu ? des individus arrivent-ils d'ailleurs ? les partenaires se choisissent-ils ?</p>`,
      autrement: 'Mutation = on ajoute des billes nouvelles ; migration = on mélange avec le sac du voisin ; sélection sexuelle = certaines billes sont plus souvent choisies pour faire des petits.',
    },
    {
      t: 'Des populations aux espèces : la spéciation',
      html: `<p>Une espèce est formée de populations génétiquement différentes, qui évoluent sans cesse. Quand deux populations cessent d'échanger des gènes, chacune évolue de son côté (mutations, sélection, dérive) : elles se <b>différencient</b>.</p>
<p class="def">Une <b>espèce</b> est classiquement un ensemble d'individus capables de se reproduire entre eux et d'avoir une descendance fertile. Définition plus moderne : une population (ou un ensemble de populations) <b>suffisamment isolée génétiquement</b> des autres. Une espèce n'existe que pendant un temps limité : c'est une étape dans une histoire.</p>
<p>Les barrières peuvent être <b>géographiques</b> (mer, montagne), <b>comportementales</b> (chant, parade), <b>temporelles</b> (dates de reproduction différentes) ou <b>chromosomiques</b>. Quand les populations ne peuvent plus se reproduire entre elles, ou ne donnent que des <b>hybrides stériles</b>, la <b>spéciation</b> est réalisée.</p>
<ul><li><b>Les souris de Madère.</b> Arrivées avec les navigateurs portugais il y a quelques siècles, les souris de l'île forment aujourd'hui six groupes, chacun avec ses propres <b>fusions de chromosomes</b> (de 22 à 30 chromosomes au lieu de 40). Les hybrides entre groupes sont peu fertiles : une spéciation en 500 à 1 000 ans, très rapide.</li>
<li><b>Les pinsons des Galápagos</b>, étudiés par Darwin, descendent d'un ancêtre venu du continent ; isolés sur différentes îles, ils ont donné plusieurs espèces aux becs adaptés à leur nourriture.</li></ul>`,
      autrement: 'Sépare deux groupes assez longtemps, chacun évolue de son côté, et ils finissent par ne plus pouvoir faire des petits fertiles ensemble : ce sont deux espèces. Chez les souris de Madère, il a suffi de quelques siècles.',
    },
  ],
  chezNous: "Madagascar s'est séparée de l'Inde il y a environ 90 millions d'années. Isolées, les populations ont évolué de leur côté : tous les <b>lémuriens</b> et la grande majorité des caméléons et des plantes de l'île n'existent nulle part ailleurs. C'est un exemple frappant de spéciation par isolement géographique, qui se raisonne comme celui des pinsons des Galápagos.",
  defs: [
    ['Population', 'Ensemble d\'individus de même espèce vivant au même endroit et se reproduisant entre eux.'],
    ['Fréquence allélique', 'Proportion d\'un allèle parmi tous les allèles du gène dans la population.'],
    ['Modèle de Hardy-Weinberg', 'Modèle d\'une population idéale où les fréquences des allèles restent stables.'],
    ['Panmixie', 'Formation des couples au hasard, sans préférence entre partenaires.'],
    ['Force évolutive', 'Mécanisme qui modifie les fréquences des allèles : mutation, sélection, dérive, migration.'],
    ['Sélection naturelle', 'Augmentation de la fréquence des allèles qui améliorent la survie ou la reproduction dans un milieu donné.'],
    ['Adaptation', 'Caractère qui améliore la survie et la reproduction d\'un individu dans un milieu donné.'],
    ['Dérive génétique', 'Variation aléatoire des fréquences alléliques due au hasard de l\'échantillonnage des gamètes, forte dans les petites populations.'],
    ['Effet fondateur', 'Population fondée par quelques individus : ses fréquences alléliques reflètent, par hasard, celles des fondateurs.'],
    ['Allèle neutre', 'Allèle qui n\'apporte ni avantage ni désavantage dans le milieu considéré.'],
    ['Flux de gènes', 'Échange d\'allèles entre populations par migration d\'individus.'],
    ['Sélection sexuelle', 'Sélection liée au choix des partenaires ; explique le dimorphisme sexuel.'],
    ['Espèce', 'Ensemble d\'individus interféconds à descendance fertile ; aujourd\'hui, population suffisamment isolée génétiquement des autres.'],
    ['Isolement reproducteur', 'Impossibilité pour deux populations d\'échanger des gènes (barrière géographique, comportementale, temporelle ou chromosomique).'],
    ['Spéciation', 'Apparition d\'une nouvelle espèce à partir d\'une population ancestrale.'],
  ],
  fiche: {
    essentiel: [
      'p + q = 1 ; génotypes attendus : p² (AA), 2pq (Aa), q² (aa). f(A) = (2 × nAA + nAa) / 2N.',
      'Population idéale : fréquences des allèles stables. Conditions : grand effectif, panmixie, ni mutation, ni sélection, ni migration.',
      'Écart au modèle → une force évolutive agit.',
      'Sélection naturelle : variants + hérédité + succès reproducteur différent. Ex. : moustiques résistants (duplication des estérases), éléphantes sans défenses, HbS et paludisme.',
      'Dérive : hasard de l\'échantillonnage des gamètes ; forte dans les petites populations ; perte de diversité ; effet fondateur (Addo).',
      'Mutations (nouveaux allèles), migrations (flux de gènes), sélection sexuelle (dimorphisme).',
      'Espèce : populations isolées génétiquement ; spéciation après isolement reproducteur (souris de Madère, pinsons des Galápagos).',
    ],
    retenir: 'Le modèle de Hardy-Weinberg décrit ce qui se passerait sans évolution ; dans la réalité, sélection, dérive, mutations et migrations font inéluctablement évoluer les génomes des populations, jusqu\'à la spéciation.',
    pieges: [
      'Calcule f(A) avec les allèles : chaque individu en porte deux (divise par 2 × effectif).',
      'Le modèle ne dit pas que les populations réelles sont stables : il sert de référence.',
      'La sélection naturelle n\'a pas de but : un allèle est avantageux dans un milieu donné, pas dans l\'absolu.',
      'La dérive concerne surtout les petites populations et les allèles neutres ; ne l\'invoque pas pour une très grande population.',
    ],
  },
  mind: [
    { t: 'Modèle', items: ['p + q = 1', 'p², 2pq, q²', 'Fréquences stables'] },
    { t: 'Conditions', items: ['Grand effectif', 'Panmixie', 'Ni mutation, ni sélection, ni migration'] },
    { t: 'Sélection naturelle', items: ['Moustiques résistants', 'Éléphantes sans défenses', 'HbS et paludisme'] },
    { t: 'Dérive', items: ['Petites populations', 'Effet fondateur', 'Allèles neutres'] },
    { t: 'Autres forces', items: ['Mutations', 'Migrations', 'Sélection sexuelle'] },
    { t: 'Espèce', items: ['Isolement reproducteur', 'Hybrides stériles', 'Souris de Madère', 'Galápagos'] },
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
    { q: 'Dans un échantillon de 100 individus : 50 AA, 40 Aa, 10 aa. La fréquence de l\'allèle A est…', o: ['0,5', '0,7', '0,9'], a: 1, e: '(2 × 50 + 40) / 200 = 140 / 200 = 0,7.', n: 'Calcul' },
    { q: 'La dérive génétique a le plus d\'effet…', o: ['dans les grandes populations', 'dans les petites populations', 'seulement chez les bactéries'], a: 1, e: 'Dans une petite population, le hasard de la reproduction peut faire disparaître ou fixer un allèle.', n: 'Dérive' },
    { q: 'Entre 1968 et 2002, les moustiques résistants aux insecticides passent de 5 % à 90 % dans la zone traitée. Force principale ?', o: ['La sélection naturelle', 'La dérive génétique', 'La sélection sexuelle'], a: 0, e: 'L\'insecticide élimine les sensibles ; les résistants (gènes d\'estérases dupliqués) se reproduisent.', n: 'Sélection' },
    { q: 'Pourquoi l\'allèle HbS reste-t-il fréquent dans les régions à paludisme ?', o: ['Les hétérozygotes résistent mieux au paludisme', 'Il n\'a aucun effet', 'Il est apporté par les moustiques'], a: 0, e: 'L\'avantage des hétérozygotes compense le désavantage des homozygotes malades.', n: 'Sélection' },
    { q: 'Une population fondée par 11 éléphants garde, des décennies plus tard, une forte proportion de femelles sans défenses, sans braconnage. On parle…', o: ['d\'effet fondateur (dérive)', 'de sélection sexuelle', 'de mutation'], a: 0, e: 'Les fréquences des quelques fondateurs, dues au hasard, se maintiennent.', n: 'Dérive' },
    { q: 'Le plumage spectaculaire du paon mâle s\'explique surtout par…', o: ['la sélection sexuelle', 'la dérive', 'la migration'], a: 0, e: 'Les femelles choisissent les mâles les plus colorés : sélection sexuelle, source de dimorphisme.', n: 'Autres forces' },
    { q: 'Deux populations d\'oiseaux de la même région ne se reproduisent plus entre elles car leurs chants sont différents. C\'est une barrière…', o: ['géographique', 'comportementale', 'chromosomique'], a: 1, e: 'Le chant sert à reconnaître un partenaire : c\'est une barrière comportementale.', n: 'Espèce' },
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
  pasapas: {
    titre: 'Exercice pas à pas : des moustiques résistants aux insecticides',
    duree: '45 minutes',
    sujet: `<p>Dans le sud de la France, on pulvérise depuis les années 1960 des insecticides (organophosphorés) contre les moustiques <i>Culex pipiens</i> sur une bande côtière ; l'arrière-pays n'est pas traité.</p>
<p><b>Document 1.</b> On mesure l'activité des estérases, enzymes qui dégradent l'insecticide, chez 32 moustiques. Les 7 moustiques résistants ont une activité bien plus forte que les sensibles.</p>
<p><b>Document 2.</b> Les moustiques sensibles ont un exemplaire de chaque gène d'estérase (A et B). Selon les souches, les moustiques résistants en ont plusieurs copies (par exemple 5 gènes A et 5 gènes B, ou 9 copies du gène B).</p>
<p><b>Document 3.</b> Fréquence des moustiques résistants : environ 0,05 en 1968 et 0,9 en 2002 dans la zone traitée ; elle augmente aussi, plus lentement, dans l'arrière-pays non traité.</p>
<p><b>Expliquer l'apparition des moustiques résistants, puis l'évolution de leur fréquence.</b></p>
<p class="note">Données simplifiées, rédigées pour l'entraînement d'après un exercice de la classe.</p>`,
    etapes: [
      ['1. Poser le problème', '5 min', 'Deux questions : d\'où viennent les résistants (origine génétique de la résistance) ? Pourquoi deviennent-ils majoritaires (force évolutive) ?'],
      ['2. Documents 1 et 2', '12 min', 'Je vois que les résistants ont plus d\'estérases et plus de copies des gènes qui les codent. Je sais que des crossing-over inégaux, à la méiose, peuvent dupliquer un gène. J\'en déduis que la résistance vient de duplications des gènes d\'estérases : plus de copies → plus d\'enzymes → l\'insecticide est dégradé plus vite. Ces duplications sont apparues au hasard, sans que l\'insecticide les provoque.'],
      ['3. Document 3', '12 min', 'Je vois que la fréquence des résistants passe de 5 % à 90 % en 34 ans dans la zone traitée. Je sais qu\'un allèle avantageux dans un milieu voit sa fréquence augmenter. J\'en déduis une sélection naturelle : l\'insecticide tue les sensibles, les résistants survivent, se reproduisent et transmettent leurs gènes dupliqués.'],
      ['4. L\'arrière-pays', '8 min', 'La résistance gagne aussi la zone non traitée, plus lentement : les moustiques se déplacent ; des résistants migrent et apportent leurs allèles (flux de gènes). Sans insecticide, ils n\'y sont pas avantagés, ce qui explique une augmentation plus lente.'],
      ['5. Conclure', '8 min', 'Les duplications (crossing-over inégaux) ont créé la diversité ; l\'insecticide a sélectionné les résistants ; la migration a répandu la résistance. La population de moustiques n\'est pas à l\'équilibre de Hardy-Weinberg : sélection et migration la font évoluer.'],
    ],
  },
  methode: {
    titre: 'Réussir un calcul de Hardy-Weinberg et identifier une force évolutive',
    etapes: [
      ['Compte les allèles', 'Chaque individu en porte deux : le total d\'allèles vaut 2 × N.'],
      ['Vérifie p + q = 1', 'C\'est ton contrôle de calcul.'],
      ['Compare dans un tableau', 'Colonnes « observé » et « attendu » pour les trois génotypes.'],
      ['Conclus avec une force', 'Écart → nomme la condition non respectée et la force probable : dérive si petit effectif, sélection si un phénotype est avantagé dans ce milieu, migration si des individus arrivent, sélection sexuelle si les partenaires se choisissent.'],
    ],
  },
  kholle: [
    "Énonce le modèle de Hardy-Weinberg et ses conditions. À quoi sert-il ?",
    "Calcule les fréquences alléliques à partir d'effectifs de génotypes et compare au modèle.",
    "Quelles sont les trois conditions pour qu'une sélection naturelle s'exerce ? Donne un exemple.",
    "Explique l'évolution de la résistance des moustiques aux insecticides.",
    "Qu'est-ce que la dérive génétique ? Pourquoi est-elle plus forte dans les petites populations ?",
    "Comment la sélection sexuelle peut-elle maintenir un caractère qui gêne la survie ?",
    "Qu'est-ce qu'une espèce ? Comment une spéciation peut-elle se produire ? Appuie-toi sur un exemple.",
  ],
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 3 (p. 61-84) et méthode « Dégager une problématique » (p. 81)', ''],
    ['Cours du chapitre 3, TD drépanocytose, exercice sur la résistance des moustiques et fiche de mémorisation de l\'enseignant de SVT de l\'établissement (2025-2026)', ''],
    ['Fiches bac SVT Tle (Hatier, Bac 2024) : fiches 7 et 8 (p. 19-22)', ''],
  ],
};

const datation = {
  id: 'svt-temps-roches',
  subject: 'svt',
  title: 'Le temps et les roches',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « La Terre, la vie et l\'organisation du vivant », partie « À la recherche du passé géologique de notre planète » : le temps et les roches.',
  duree: 'Environ 3 h',
  intro: `<p>Pour raconter l'histoire de la Terre, il faut d'abord savoir <b>dans quel ordre</b> les événements se sont produits, puis <b>quand</b>. Deux méthodes se complètent : la <b>chronologie relative</b>, qui range les événements les uns par rapport aux autres, et la <b>chronologie absolue</b>, qui donne un âge chiffré grâce à la radioactivité.</p>
<p>Elles reposent sur le <b>principe d'actualisme</b> : les phénomènes qui ont agi dans le passé sont les mêmes que ceux qu'on observe aujourd'hui (sédimentation, érosion, volcanisme…).</p>`,
  sections: [
    {
      t: 'La chronologie relative : quatre principes géométriques',
      html: `<div class="tbl"><table><thead><tr><th>Principe</th><th>Ce qu'il dit</th></tr></thead><tbody>
<tr><td><b>Superposition</b></td><td>Une couche sédimentaire ou une coulée de lave, déposée à l'horizontale, est plus récente que celle qu'elle recouvre (si l'ensemble n'a pas été retourné).</td></tr>
<tr><td><b>Continuité latérale</b></td><td>Une même couche a le même âge sur toute son étendue. Deux couches de nature différente, encadrées en dessous et au-dessus par les mêmes couches, ont le même âge.</td></tr>
<tr><td><b>Recoupement</b></td><td>Une structure (faille, pli, filon, intrusion de magma, surface d'érosion) est plus récente que ce qu'elle recoupe.</td></tr>
<tr><td><b>Inclusion</b></td><td>Un objet inclus dans un autre est plus ancien que lui : un galet est plus ancien que le conglomérat qui l'entoure, une enclave plus ancienne que le magma qui l'a englobée.</td></tr></tbody></table></div>
<p>Ces principes s'appliquent à <b>toutes les échelles</b> : paysage et carte géologique (kilomètres), affleurement, échantillon de roche, et jusqu'à la <b>lame mince</b> observée au microscope (un minéral inclus dans un autre est plus ancien).</p>
<p class="def">Une <b>discordance</b> est un contact anormal entre deux ensembles de couches qui ne sont pas parallèles (par exemple des couches horizontales posées sur des couches plissées). Elle traduit une interruption de la sédimentation : les couches du dessous ont été déformées et souvent <b>émergées et érodées</b> avant que les couches du dessus ne se déposent. La discordance est plus récente que les couches qu'elle tronque et plus ancienne que celles qui la recouvrent.</p>`,
      autrement: "Comme une pile de linge : ce qui est en haut a été posé en dernier. Si un coup de ciseaux traverse la pile, il a été donné après que tout a été empilé. Et un objet coincé dans un vêtement existait avant d'y être cousu.",
    },
    {
      t: 'Les fossiles stratigraphiques',
      html: `<p class="def">Le principe d'<b>identité paléontologique</b> : deux couches qui contiennent les mêmes <b>fossiles stratigraphiques</b> ont le même âge, même si elles sont très éloignées et de nature différente.</p>
<p>Un bon fossile stratigraphique appartient à une espèce qui a <b>évolué rapidement</b> (elle a existé peu de temps, environ un million d'années), qui était <b>répandue sur une grande étendue</b> et <b>abondante</b>. Exemples : <b>trilobites</b> (Paléozoïque), <b>ammonites</b> (Mésozoïque), <b>foraminifères</b> (organismes marins microscopiques à coquille).</p>
<p>Ce principe permet des <b>corrélations</b> là où la continuité ne peut pas s'appliquer (deux affleurements séparés), et il évite au contraire de croire du même âge deux couches qui se ressemblent seulement. Un ensemble de fossiles qui ont vécu en même temps définit une <b>biozone</b>.</p>
<p><b>Exemple de TP : la plage de Zumaia</b> (Pays basque espagnol). Une fine couche d'argile y sépare des roches du Crétacé supérieur de roches du Paléocène (limite à 66 millions d'années). Sous la loupe binoculaire, les roches du Crétacé contiennent de grands foraminifères variés (comme les globotruncanidés), qui disparaissent brutalement à la limite ; au-dessus, on ne trouve que de petites formes différentes. On peut donc dater un échantillon prélevé près de cette limite en identifiant ses foraminifères.</p>`,
      autrement: "Certains fossiles sont des « tampons de date » : l'espèce n'a existé que peu de temps mais partout. Si tu la trouves dans une roche, tu sais de quand date la roche, même à l'autre bout du monde.",
    },
    {
      t: 'L\'échelle des temps géologiques',
      html: `<p>En combinant ces principes à l'échelle du globe, les géologues ont construit l'<b>échelle stratigraphique</b>, découpée (du plus long au plus court) en <b>ères</b>, <b>périodes</b> et <b>étages</b>.</p>
<ul><li>Les limites correspondent à de grands changements des fossiles : <b>apparitions</b> de groupes (diversification des animaux au début du Cambrien) ou <b>disparitions</b> lors de <b>crises biologiques</b>.</li>
<li>Fin du <b>Paléozoïque</b> (vers 252 Ma) : disparition des trilobites et de la plupart des espèces marines. Fin du <b>Mésozoïque</b> (66 Ma) : disparition des ammonites et des dinosaures non aviens. Puis vient le <b>Cénozoïque</b>.</li>
<li>Exemples de périodes : Ordovicien, Carbonifère, Permien (Paléozoïque) ; Trias, Jurassique, Crétacé (Mésozoïque) ; Paléogène, Néogène, Quaternaire (Cénozoïque).</li>
<li>Chaque étage est défini par un affleurement de référence mondiale, son <b>stratotype</b>, dont il porte souvent le nom (le Campanien, étage du Crétacé, vient de la Champagne).</li></ul>
<p class="def">La chronologie absolue a ensuite donné un âge chiffré à ces limites : l'échelle stratigraphique est devenue l'<b>échelle chronostratigraphique</b>. C'est la <b>complémentarité</b> des deux méthodes qui l'a construite.</p>
<p>Le détail de l'échelle n'est pas à apprendre : il faut savoir l'utiliser.</p>`,
      autrement: "L'échelle des temps est un calendrier géant, dont les « chapitres » commencent ou finissent souvent par une grande extinction. La radioactivité a ensuite mis des dates sur les pages.",
    },
    {
      t: 'La chronologie absolue : la radioactivité',
      html: `<p>Certains isotopes sont <b>radioactifs</b> : un élément « <b>père</b> » (P) se désintègre spontanément en élément « <b>fils</b> » (F) stable, à un rythme constant, insensible à la température ou à la pression. Le nombre d'atomes pères diminue selon une loi <b>exponentielle</b> : P = P<sub>0</sub> × e<sup>−λt</sup>, où λ est la <b>constante de désintégration</b>.</p>
<p>La <b>demi-vie</b> (ou période, T) est le temps au bout duquel la moitié des atomes pères s'est désintégrée : après une demi-vie il en reste 1/2, après deux 1/4, après trois 1/8. On a T = ln 2 / λ.</p>
<p class="def">Quand un minéral cristallise (ou qu'un organisme meurt), il ne fait plus d'échanges avec l'extérieur : c'est la <b>fermeture du système</b>. Le « chronomètre » démarre à ce moment. En mesurant au <b>spectromètre de masse</b> les quantités d'atomes pères et fils, on calcule le temps écoulé.</p>
<div class="tbl"><table><thead><tr><th>Radiochronomètre</th><th>Demi-vie</th><th>Utilisation</th></tr></thead><tbody>
<tr><td><sup>14</sup>C → <sup>14</sup>N</td><td>5 730 ans</td><td>Restes organiques, jusqu'à environ 50 000 ans</td></tr>
<tr><td><sup>40</sup>K → <sup>40</sup>Ar</td><td>1,3 milliard d'années</td><td>Roches volcaniques, de quelques centaines de milliers à plusieurs centaines de millions d'années</td></tr>
<tr><td><sup>87</sup>Rb → <sup>87</sup>Sr</td><td>49 milliards d'années</td><td>Roches magmatiques et métamorphiques anciennes (granites), de quelques dizaines de millions à plusieurs milliards d'années</td></tr>
<tr><td><sup>238</sup>U → <sup>206</sup>Pb et <sup>235</sup>U → <sup>207</sup>Pb</td><td>4,5 et 0,7 milliard d'années</td><td>Zircons, jusqu'aux plus vieilles roches (4,4 milliards d'années)</td></tr></tbody></table></div>
<p>Un chronomètre est utilisable environ entre 1/100 et 10 fois sa demi-vie. On le choisit selon l'<b>âge supposé</b> (estimé par la chronologie relative) et la <b>nature de la roche</b>. Des minéraux d'une même roche peuvent donner des âges un peu différents s'ils ne se sont pas fermés à la même température.</p>`,
      autrement: "Un élément radioactif, c'est un sablier qui s'écoule toujours à la même vitesse. On le retourne quand le minéral se forme ; en regardant combien de sable est passé, on sait depuis quand. Pour un temps court on prend un petit sablier (¹⁴C), pour des milliards d'années un très grand (Rb, U).",
    },
    {
      t: 'La méthode rubidium-strontium et l\'isochrone',
      html: `<p>Problème : un minéral contient du <sup>87</sup>Sr produit par la désintégration, mais aussi du <sup>87</sup>Sr présent dès le départ, en quantité inconnue. On mesure donc aussi le <sup>86</sup>Sr, isotope stable qui ne varie pas.</p>
<p>Dans plusieurs minéraux d'une même roche, on mesure les rapports <sup>87</sup>Sr/<sup>86</sup>Sr et <sup>87</sup>Rb/<sup>86</sup>Sr, et on place les points sur un graphique.</p>
<ul><li>À la formation, tous les minéraux ont le même <sup>87</sup>Sr/<sup>86</sup>Sr : les points sont sur une droite horizontale.</li>
<li>Avec le temps, les minéraux riches en rubidium produisent plus de <sup>87</sup>Sr : les points restent alignés, mais la droite se redresse.</li></ul>
<p class="def">Les points forment une droite, l'<b>isochrone</b>, de coefficient directeur a = e<sup>λt</sup> − 1. <b>Plus sa pente est forte, plus la roche est vieille.</b> On en tire t = ln(a + 1) / λ. Si les points ne sont pas alignés, le système n'est pas resté clos : la datation n'est pas fiable.</p>`,
      autrement: "Chaque minéral est un sablier différent. Avec le temps, ceux qui avaient plus de « sable » (rubidium) en ont laissé passer plus : la droite qui les relie penche de plus en plus.",
    },
    {
      t: 'La méthode uranium-plomb : Concordia et Discordia',
      html: `<p>Les <b>zircons</b>, minéraux très résistants, contiennent de l'uranium mais presque pas de plomb à leur formation. Deux désintégrations se déroulent en parallèle : <sup>238</sup>U → <sup>206</sup>Pb et <sup>235</sup>U → <sup>207</sup>Pb.</p>
<ul><li>Pour un zircon resté clos, les deux rapports <sup>206</sup>Pb/<sup>238</sup>U et <sup>207</sup>Pb/<sup>235</sup>U donnent le même âge : le point se place sur une courbe graduée en âges, la <b>Concordia</b>. Sa position donne directement l'âge.</li>
<li>Si un événement (par exemple un <b>métamorphisme</b>) a fait perdre du plomb, les points de plusieurs zircons s'alignent sur une droite, la <b>Discordia</b>. Son intersection haute avec la Concordia donne l'âge de <b>cristallisation</b> ; son intersection basse, l'âge de la <b>perturbation</b> (réouverture du système).</li></ul>
<p>C'est cette méthode qui a daté les plus vieux minéraux connus (zircons d'Australie, 4,4 milliards d'années) et l'âge de la Terre (4,55 milliards d'années, à partir des météorites).</p>`,
      autrement: "Deux sabliers d'uranium tournent en même temps dans le zircon. S'ils donnent la même heure, le point est sur la Concordia. Si un « choc » a renversé un peu de sable, les points s'alignent sur la Discordia, qui donne à la fois la date de départ et la date du choc.",
    },
  ],
  chezNous: "Les <b>ammonites</b> fossiles que l'on trouve sur les marchés viennent souvent de la région de Mahajanga, riche en roches sédimentaires du Mésozoïque. Ce sont de bons fossiles stratigraphiques : elles permettent de dater les couches qui les contiennent, comme dans les calcaires du Jura.",
  defs: [
    ['Chronologie relative', 'Ordre dans lequel se sont produits des événements géologiques, sans âge chiffré.'],
    ['Chronologie absolue', 'Âge chiffré (en Ma ou Ga) d\'une roche ou d\'un événement, par radiochronologie.'],
    ['Actualisme', 'Principe selon lequel les phénomènes du passé sont les mêmes que ceux d\'aujourd\'hui.'],
    ['Principe de superposition', 'Une couche est plus récente que celle qu\'elle recouvre.'],
    ['Principe de continuité', 'Une couche a le même âge sur toute son étendue.'],
    ['Principe de recoupement', 'Une structure est plus récente que ce qu\'elle recoupe.'],
    ['Principe d\'inclusion', 'Un objet inclus dans un autre est plus ancien que lui.'],
    ['Identité paléontologique', 'Deux couches qui contiennent les mêmes fossiles stratigraphiques ont le même âge.'],
    ['Fossile stratigraphique', 'Fossile d\'une espèce à évolution rapide, abondante et très répandue ; il date les couches.'],
    ['Discordance', 'Contact entre deux ensembles de couches non parallèles, témoignant d\'une déformation et d\'une érosion entre les deux dépôts.'],
    ['Stratotype', 'Affleurement de référence mondiale qui définit un étage.'],
    ['Échelle chronostratigraphique', 'Découpage des temps géologiques en ères, périodes, étages, daté par la chronologie absolue.'],
    ['Demi-vie', 'Temps au bout duquel la moitié des atomes d\'un élément radioactif s\'est désintégrée.'],
    ['Fermeture du système', 'Moment (cristallisation, mort) à partir duquel l\'objet n\'échange plus d\'éléments avec l\'extérieur.'],
    ['Radiochronomètre', 'Couple d\'isotopes père-fils utilisé pour dater (¹⁴C, K-Ar, Rb-Sr, U-Pb).'],
    ['Isochrone', 'Droite formée par les minéraux d\'une roche dans la méthode Rb-Sr ; sa pente donne l\'âge.'],
    ['Concordia', 'Courbe des rapports Pb/U de minéraux restés clos dans la méthode U-Pb ; graduée en âges.'],
  ],
  fiche: {
    essentiel: [
      'Relatif : superposition, continuité latérale, recoupement, inclusion (toutes échelles, jusqu\'à la lame mince) + identité paléontologique.',
      'Discordance : déformation et érosion entre deux dépôts ; plus récente que ce qu\'elle tronque.',
      'Bon fossile stratigraphique : évolution rapide, abondant, très répandu (trilobites, ammonites, foraminifères).',
      'Échelle : ères > périodes > étages ; limites = apparitions et disparitions de groupes ; stratotypes. Datée par l\'absolu : échelle chronostratigraphique.',
      'Absolu : désintégration P → F à vitesse constante, loi exponentielle ; demi-vie ; chronomètre démarré à la fermeture du système.',
      'Choix du chronomètre selon l\'âge supposé et la roche : ¹⁴C (≤ 50 000 ans), K-Ar, Rb-Sr, U-Pb.',
      'Rb-Sr : isochrone, pente a = e^λt − 1 ; plus la pente est forte, plus la roche est vieille.',
      'U-Pb : Concordia (âge direct) ; Discordia : âge de cristallisation (haut) et de perturbation (bas).',
    ],
    retenir: 'La chronologie relative range les événements ; la radioactivité leur donne un âge. C\'est leur complémentarité qui a permis de construire l\'échelle des temps géologiques.',
    pieges: [
      'Le ¹⁴C ne date pas les roches de millions d\'années : au-delà de 50 000 ans, il n\'en reste presque plus.',
      'L\'âge obtenu est celui de la fermeture du système (cristallisation), pas celui de la formation de la Terre.',
      'Une faille qui recoupe des couches est plus récente qu\'elles, même si elle est « en dessous ».',
      'N\'oublie pas les épisodes d\'érosion dans une chronologie : ce sont aussi des événements.',
    ],
  },
  mind: [
    { t: 'Relatif', items: ['Superposition', 'Continuité', 'Recoupement', 'Inclusion', 'Toutes échelles'] },
    { t: 'Fossiles', items: ['Identité paléontologique', 'Évolution rapide, répandus', 'Foraminifères de Zumaia'] },
    { t: 'Échelle des temps', items: ['Ères, périodes, étages', 'Crises biologiques', 'Stratotypes'] },
    { t: 'Absolu', items: ['Père → fils', 'Demi-vie, λ', 'Fermeture du système'] },
    { t: 'Chronomètres', items: ['¹⁴C', 'K-Ar', 'Rb-Sr : isochrone', 'U-Pb : Concordia'] },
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
    { q: 'Dans une lame mince, un cristal de grenat contient une inclusion de coésite. On en déduit que…', o: ['la coésite est plus ancienne que le grenat qui l\'entoure', 'le grenat est plus ancien', 'ils ont le même âge'], a: 0, e: 'Principe d\'inclusion, valable aussi à l\'échelle du minéral.', n: 'Relatif' },
    { q: 'Des couches horizontales reposent sur des couches plissées et tronquées. Entre les deux dépôts, il y a eu…', o: ['un plissement puis une érosion', 'seulement un dépôt continu', 'une intrusion de granite'], a: 0, e: 'C\'est une discordance : déformation, émersion et érosion avant le nouveau dépôt.', n: 'Relatif' },
    { q: 'Un bon fossile stratigraphique appartient à une espèce…', o: ['qui a vécu longtemps, dans une petite région', 'qui a évolué rapidement et était très répandue', 'encore vivante aujourd\'hui'], a: 1, e: 'Courte durée = précision ; grande étendue = corrélations lointaines possibles.', n: 'Fossiles' },
    { q: 'Un stratotype est…', o: ['un affleurement de référence qui définit un étage', 'un fossile', 'un radiochronomètre'], a: 0, e: 'Les étages portent souvent le nom du lieu de leur stratotype.', n: 'Échelle' },
    { q: 'La demi-vie est le temps au bout duquel…', o: ['tous les atomes pères ont disparu', 'la moitié des atomes pères s\'est désintégrée', 'le minéral cristallise'], a: 1, e: 'Après une demi-vie, il reste la moitié des atomes pères ; après deux, le quart.', n: 'Absolu' },
    { q: 'Après trois demi-vies, il reste…', o: ['1/3 des atomes pères', '1/8 des atomes pères', '1/6 des atomes pères'], a: 1, e: '1/2 × 1/2 × 1/2 = 1/8.', n: 'Absolu' },
    { q: 'Pour dater un granite de 300 millions d\'années, on choisit…', o: ['le carbone 14', 'la méthode rubidium-strontium', 'aucune méthode n\'est possible'], a: 1, e: 'Le ¹⁴C ne dépasse pas 50 000 ans ; le Rb-Sr convient aux roches magmatiques anciennes.', n: 'Chronomètres' },
    { q: 'Dans la méthode Rb-Sr, une isochrone plus pentue indique une roche…', o: ['plus jeune', 'plus vieille', 'du même âge'], a: 1, e: 'Avec le temps, les minéraux riches en Rb produisent plus de ⁸⁷Sr : la pente augmente.', n: 'Isochrone' },
    { q: 'Dans la méthode U-Pb, l\'intersection basse de la Discordia avec la Concordia donne…', o: ['l\'âge de la cristallisation', 'l\'âge de la perturbation (réouverture du système)', 'l\'âge de la Terre'], a: 1, e: 'L\'intersection haute donne la cristallisation, la basse l\'événement qui a fait perdre du plomb.', n: 'U-Pb' },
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
  pasapas: {
    titre: 'Exercice pas à pas : l\'histoire d\'une éclogite, lue dans une lame mince',
    duree: '35 minutes',
    sujet: `<p>Une <b>éclogite</b> est une roche métamorphique qui se forme sous très forte pression, dans un contexte de subduction. L'échantillon étudié a été ramené en surface par les mouvements tectoniques (dans la chaîne de l'Himalaya). Il provient d'anciennes laves mises en place dans la croûte continentale, lors d'une fracturation du continent bien antérieure à la chaîne.</p>
<p>Au microscope, on observe un cristal de <b>grenat craquelé</b>, qui contient une <b>inclusion de coésite</b> entourée d'une <b>couronne de quartz</b>.</p>
<p><b>Données.</b> Quartz et coésite ont la même formule (SiO₂). Le quartz est stable jusqu'à environ 100 km de profondeur ; la coésite se forme au-delà de 100 km. La transformation est réversible. Volume molaire : quartz 2,27 cm³, coésite 2,06 cm³.</p>
<p><b>Proposer une histoire géologique de cet échantillon, en argumentant.</b></p>
<p class="note">D'après un TD de la classe.</p>`,
    etapes: [
      ['1. Repérer les indices', '5 min', 'Liste-les : origine magmatique (laves continentales), coésite (> 100 km), grenat (minéral d\'éclogite, haute pression), couronne de quartz autour de la coésite, craquelures du grenat.'],
      ['2. Appliquer le principe d\'inclusion', '7 min', 'La coésite est incluse dans le grenat : elle existait avant que le grenat ne l\'emprisonne, ou s\'est formée en même temps. La couronne de quartz se forme autour de la coésite : elle est postérieure.'],
      ['3. Traduire en profondeurs', '8 min', 'Coésite → la roche est descendue au-delà de 100 km : c\'est la subduction. Quartz autour de la coésite → la roche est ensuite remontée au-dessus de 100 km : c\'est l\'exhumation, et la coésite a commencé à se retransformer en quartz.'],
      ['4. Expliquer les craquelures', '7 min', 'Le quartz a un volume molaire plus grand que la coésite (2,27 contre 2,06 cm³) : en se formant à la place de la coésite, il gonfle d\'environ 10 % et fait éclater le grenat qui l\'enferme.'],
      ['5. Raconter dans l\'ordre', '8 min', '1. Mise en place des laves dans la croûte continentale (fracturation). 2. Enfouissement à plus de 100 km lors de la subduction : métamorphisme, formation du grenat et de la coésite. 3. Exhumation : la coésite se transforme en partie en quartz, qui fait craqueler le grenat. Une histoire racontée à l\'échelle d\'un seul cristal.'],
    ],
  },
  methode: {
    titre: 'Reconstituer une histoire géologique',
    etapes: [
      ['Lister', 'Couches, plis, failles, filons, intrusions, surfaces d\'érosion, minéraux : tout est un événement, y compris l\'érosion.'],
      ['Ordonner', 'Superposition pour les dépôts, recoupement pour ce qui traverse, inclusion pour ce qui est englobé. Cite le principe à chaque étape.'],
      ['Corréler', 'Fossiles stratigraphiques pour relier deux affleurements ou placer une couche dans l\'échelle des temps.'],
      ['Dater', 'Choisis le chronomètre selon l\'âge supposé et la roche ; vérifie que les points de l\'isochrone sont alignés.'],
      ['Rédiger', 'Une liste numérotée du plus ancien au plus récent, chaque étape justifiée par un principe.'],
    ],
  },
  kholle: [
    "Énonce les quatre principes géométriques de la chronologie relative avec un exemple chacun.",
    "Qu'est-ce qu'un bon fossile stratigraphique ? À quoi sert-il ?",
    "Qu'est-ce qu'une discordance ? Comment l'interpréter ?",
    "Comment a été construite l'échelle chronostratigraphique ?",
    "Explique le principe de la datation absolue et le choix d'un radiochronomètre.",
    "Explique la méthode Rb-Sr et la lecture d'une isochrone.",
    "Comment lit-on une Concordia et une Discordia ?",
  ],
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Défi Lyell : s\'entraîner à la chronologie relative (académie de Nice)', 'https://www.pedagogie.ac-nice.fr/svt/productions/defi-lyell/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 4 (p. 85-104)', ''],
    ['Cours, TD chronologie relative, TP1 fossiles stratigraphiques et fiche de mémorisation de l\'enseignant de SVT de l\'établissement (2025-2026)', ''],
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
