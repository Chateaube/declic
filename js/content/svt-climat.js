// Terminale générale — Spécialité SVT — Thème 2 : les climats de la Terre
// Chapitres 9 et 10 de Planète SVT. Contenu rédigé d'après le programme officiel,
// reformulé à partir de l'Annabac 2024 SVT (Hatier) (fiche 7 p. 252-254, sujet 26 p. 263-269).
// Données des exercices simplifiées pour l'entraînement. À relire par l'enseignant de SVT.

const climatPasse = {
  id: 'svt-climats-passes',
  subject: 'svt',
  title: 'Reconstituer et comprendre les variations climatiques passées',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « Enjeux planétaires contemporains », partie « Les climats de la Terre : comprendre le passé pour agir aujourd\'hui et demain ».',
  duree: 'Environ 3 h',
  intro: `<p>Depuis 150 ans, la température moyenne à la surface de la Terre a augmenté d'environ <b>1,1 à 1,2 °C</b>, en lien avec les gaz à effet de serre rejetés par les activités humaines (CO₂ surtout), qui perturbent le cycle du carbone. Pour comprendre ce réchauffement et prévoir la suite, on étudie les climats du passé.</p>
<p>Ce chapitre remonte le temps : les <b>glaciations</b> du Quaternaire, puis le refroidissement du <b>Cénozoïque</b>, la chaleur du <b>Crétacé</b> et la grande glaciation de la fin du <b>Paléozoïque</b>. À chaque fois : quels indices, et quelles causes ?</p>
<p class="small muted">Toutes les reconstitutions reposent sur le <b>principe d'actualisme</b> : les processus actuels fonctionnaient de la même façon dans le passé. Suite logique : le chapitre sur le réchauffement actuel et les possibilités d'action.</p>`,
  sections: [
    {
      t: 'Les glaces et les sédiments, archives du climat',
      html: `<p>Les calottes de l'Antarctique et du Groenland accumulent de la neige depuis des centaines de milliers d'années. Une carotte de glace de 3 km de long (station de Vostok, puis EPICA) remonte jusqu'à environ 800 000 ans.</p>
<p>L'oxygène existe sous deux formes stables : <sup>16</sup>O, léger, et <sup>18</sup>O, lourd. On compare le rapport <sup>18</sup>O/<sup>16</sup>O d'un échantillon à celui d'un étalon (eau de mer) : c'est le <b>δ<sup>18</sup>O</b>, exprimé en ‰.</p>
<div class="tbl"><table><thead><tr><th>Archive</th><th>Quand il fait plus chaud…</th><th>Pourquoi</th></tr></thead><tbody>
<tr><td><b>Glace</b> des calottes</td><td>Le δ<sup>18</sup>O <b>augmente</b> (moins négatif)</td><td>Pendant le trajet de l'air humide vers les pôles, l'eau lourde se condense en premier ; plus il fait froid, plus la neige qui arrive aux pôles est appauvrie en <sup>18</sup>O</td></tr>
<tr><td><b>Coquilles de foraminifères</b> (carbonates des sédiments marins)</td><td>Le δ<sup>18</sup>O <b>diminue</b></td><td>En période froide, l'<sup>16</sup>O léger est stocké dans les glaces ; l'océan s'enrichit en <sup>18</sup>O, que les coquilles enregistrent</td></tr></tbody></table></div>
<p class="def">Le δ<sup>18</sup>O est un <b>thermomètre isotopique</b> : il varie dans le même sens que la température dans les glaces, en sens inverse dans les carbonates marins.</p>
<p>Les bulles d'air piégées dans la glace donnent en plus la composition de l'atmosphère passée : teneurs en <b>CO₂</b> et en <b>méthane</b> (CH₄).</p>`,
      autrement: "La glace et les coquilles marines sont des « disques durs » du climat. Le δ¹⁸O, c'est la petite différence entre deux formes d'oxygène, qui change avec la température… dans un sens pour la glace, dans l'autre pour les coquilles.",
    },
    {
      t: 'Glaciations et interglaciaires au Quaternaire',
      html: `<p class="def">Une <b>glaciation</b> est une période où la baisse de la température à l'échelle de la planète fait s'étendre les calottes de glace : les étés sont trop froids pour faire fondre toute la neige de l'hiver. Un <b>interglaciaire</b> est une période plus chaude, entre deux glaciations.</p>
<p>Les carottes de glace montrent l'alternance de glaciations et d'interglaciaires, environ <b>tous les 100 000 ans</b> au cours des derniers 800 000 ans. En Antarctique, la température a varié d'environ −10 °C à +2 °C par rapport à aujourd'hui. La dernière glaciation s'étend d'environ −120 000 à −11 000 ans, avec un maximum vers −20 000 ans. Nous vivons dans un interglaciaire, l'Holocène.</p>
<p>D'autres indices, indépendants, confirment ces variations :</p>
<ul><li><b>Sur les continents</b> : les <b>pollens</b> conservés dans les tourbières et les sédiments de lacs (un <b>diagramme pollinique</b> montre, couche par couche, les plantes présentes : une flore de toundra indique un climat froid) ; les <b>moraines</b> et blocs erratiques laissés par les glaciers ; les peintures rupestres (animaux de climat froid).</li>
<li><b>Dans les océans</b> : le δ<sup>18</sup>O des coquilles de foraminifères.</li></ul>
<p>C'est la <b>convergence des indices</b> qui rend la reconstitution solide.</p>`,
      autrement: "Depuis 800 000 ans, la Terre alterne de longs « hivers » glaciaires et de courts « étés » interglaciaires, environ tous les 100 000 ans. Glaces, pollens, moraines et coquilles racontent tous la même histoire.",
    },
    {
      t: 'Pourquoi ces cycles ? L\'orbite et les amplificateurs',
      html: `<p>Le déclencheur est <b>astronomique</b> : trois paramètres de l'orbite et de l'axe de la Terre varient lentement, selon des cycles. Ce sont les <b>paramètres de Milankovitch</b>.</p>
<div class="tbl"><table><thead><tr><th>Paramètre</th><th>Ce qui change</th><th>Période</th></tr></thead><tbody>
<tr><td><b>Excentricité</b></td><td>Forme de l'orbite, plus ou moins allongée</td><td>Environ 100 000 et 400 000 ans</td></tr>
<tr><td><b>Obliquité</b></td><td>Inclinaison de l'axe (entre 22,1° et 24,5° ; 23,44° aujourd'hui) : plus elle est forte, plus les saisons sont marquées</td><td>Environ 41 000 ans</td></tr>
<tr><td><b>Précession</b></td><td>Direction de l'axe dans l'espace, donc saison à laquelle la Terre est la plus proche du Soleil</td><td>Environ 20 000 ans</td></tr></tbody></table></div>
<p>Ils modifient l'<b>insolation</b> d'été aux hautes latitudes de l'hémisphère nord : des étés frais laissent la neige s'accumuler. Le volume des glaces varie au même rythme que cette insolation.</p>
<p class="def">Ces variations d'insolation sont faibles. Elles sont <b>amplifiées</b> par des <b>rétroactions positives</b> (une variation qui entraîne une variation dans le même sens) :</p>
<ul><li><b>L'albédo</b> (part de la lumière réfléchie ; 0,3 en moyenne pour la Terre) : si la température baisse, les glaces blanches s'étendent, renvoient plus de lumière vers l'espace, et la Terre se refroidit davantage. À la sortie d'une glaciation, la fonte diminue l'albédo et accélère le réchauffement.</li>
<li><b>L'océan et le CO₂</b> : un océan froid dissout plus de CO₂ ; l'effet de serre diminue ; la Terre se refroidit davantage. À l'inverse, un océan qui se réchauffe libère du CO₂ et renforce l'effet de serre.</li></ul>
<p>Températures, CO₂ et CH₄ varient ensemble : c'est une corrélation. Elle ne dit pas à elle seule qui est la cause de quoi, car les gaz à effet de serre réchauffent, mais la température modifie aussi leur teneur.</p>`,
      autrement: "L'orbite de la Terre donne une petite « pichenette » : un peu moins de soleil l'été dans le Nord. Ensuite, deux amplificateurs s'emballent : plus de glace blanche qui renvoie la lumière, et un océan qui garde plus de CO₂.",
    },
    {
      t: 'Le Cénozoïque : un refroidissement sur 50 millions d\'années',
      html: `<p>Le δ<sup>18</sup>O des carbonates marins et les estimations de CO₂ atmosphérique montrent qu'après un maximum chaud vers −50 Ma, le climat s'est <b>refroidi progressivement</b> jusqu'aux glaciations du Quaternaire. La calotte de l'Antarctique s'installe vers −34 Ma, celle du Groenland bien plus tard (vers −3 Ma).</p>
<p>On estime le CO₂ ancien grâce aux isotopes du carbone des sédiments, et grâce à l'<b>indice stomatique</b> des feuilles fossiles (pourcentage de stomates parmi les cellules de l'épiderme) : il est d'autant plus faible que le CO₂ était abondant.</p>
<p><b>Deux explications</b>, liées à la tectonique des plaques :</p>
<ul><li><b>L'altération des chaînes de montagnes</b> formées par la collision de l'Inde avec l'Asie (Himalaya) et par l'orogenèse alpine. L'altération des roches silicatées consomme du CO₂ : CaSiO₃ + 2 CO₂ + H₂O → SiO₂ + Ca²⁺ + 2 HCO₃⁻. Les ions sont emportés vers l'océan, où une partie précipite en carbonates. Résultat : <b>moins de CO₂</b>, moins d'effet de serre, refroidissement.</li>
<li><b>La circulation océanique</b> : en se séparant de l'Australie et de l'Amérique du Sud, l'Antarctique s'est entouré d'un <b>courant froid circumpolaire</b> qui l'isole des eaux chaudes, ce qui favorise la calotte ; la glace augmente l'albédo et accentue le refroidissement.</li></ul>`,
      autrement: "Depuis 50 millions d'années, la Terre se refroidit. En se cognant, l'Inde et l'Asie ont dressé l'Himalaya, dont l'usure « pompe » le CO₂ de l'air ; et l'Antarctique, isolé par un courant froid, s'est couvert de glace.",
    },
    {
      t: 'Le Crétacé : un climat chaud',
      html: `<p>Au Crétacé (−145 à −66 Ma), le climat était <b>plus chaud qu'aujourd'hui</b>, sans calottes polaires : la température moyenne aurait atteint environ 20 °C (15 °C aujourd'hui), avec un CO₂ atmosphérique plusieurs fois plus élevé qu'actuellement. Les indices :</p>
<ul><li><b>aucun dépôt glaciaire</b> ;</li>
<li>des gisements de <b>charbon</b> et de pétrole jusqu'à de hautes latitudes, signes d'une forte production de matière végétale sous un climat chaud et humide ;</li>
<li>des fossiles de plantes et d'animaux de climat chaud loin des tropiques actuels ;</li>
<li>d'immenses dépôts marins (<b>craie</b>, sables verts à glauconie) à l'intérieur des continents : la mer avait envahi les terres. C'est une <b>transgression marine</b> (la craie des falaises d'Étretat s'est déposée au Crétacé supérieur, dans une mer qui recouvrait le nord de la France).</li></ul>
<p class="def">Explication : l'<b>activité des dorsales</b> était très intense. Leur volcanisme rejetait beaucoup de <b>CO₂</b> : effet de serre renforcé, climat chaud. En outre, des dorsales plus actives et plus larges occupent plus de volume au fond des océans : l'eau, « poussée », envahit les continents (s'y ajoute la dilatation de l'eau chaude).</p>`,
      autrement: "Au temps des derniers dinosaures, la Terre était une serre : pas de glace aux pôles, la mer sur une partie des continents. Les dorsales, très actives, crachaient du CO₂ et « soulevaient » le fond des océans.",
    },
    {
      t: 'La fin du Paléozoïque : charbon et grande glaciation',
      html: `<p><b>Au Carbonifère</b> (−359 à −299 Ma), d'immenses forêts poussent sous un climat chaud et humide dans les régions tropicales. Leurs débris s'accumulent dans des marécages et deviennent du <b>charbon</b> (d'où le nom de la période). La lignine du bois était alors mal décomposée. Ce carbone, retiré de l'atmosphère, est resté piégé jusqu'à ce que l'humanité le brûle depuis 150 ans.</p>
<p><b>À la fin du Carbonifère et au Permien</b>, une grande glaciation s'installe sur le <b>Gondwana</b>, alors proche du pôle Sud. On en retrouve les traces aujourd'hui en Afrique du Sud, en Inde, en Australie ou en Amérique du Sud : <b>tillites</b> (anciennes moraines consolidées) et roches striées par les glaciers. Au même moment, des <b>évaporites</b> se déposent dans les régions tropicales sèches.</p>
<p class="def">Causes : le <b>piégeage du carbone</b> dans le charbon, et l'<b>altération</b> intense de la chaîne hercynienne, formée près de l'équateur lors de la naissance de la <b>Pangée</b>, ont fait baisser le CO₂ atmosphérique ; la position d'un grand continent au pôle Sud a permis la formation de calottes.</p>
<p>Bien plus tôt, au Précambrien, la Terre a même connu des glaciations qui l'auraient presque entièrement recouverte de glace (hypothèse de la « Terre boule de neige », vers −700 Ma).</p>
<p><b>Bilan.</b> À l'échelle des temps géologiques, les variations du climat s'expliquent surtout par des variations de l'<b>effet de serre</b> : le volcanisme libère du CO₂ ; l'altération des chaînes de montagnes et le stockage de matière organique en retirent. La position des continents et la circulation océanique jouent aussi. Les indices sédimentaires (tillites, évaporites, charbons, bauxites) permettent de reconstituer des <b>paléoceintures climatiques</b>.</p>`,
      autrement: "Il y a 300 millions d'années, la Terre a enterré une énorme quantité de carbone sous forme de charbon et usé une grande chaîne de montagnes : le CO₂ a baissé, et la glace a recouvert le sud du supercontinent. En brûlant ce charbon, nous rendons ce carbone à l'air.",
    },
  ],
  chezNous: "Les lacs des Hautes Terres malgaches accumulent depuis des dizaines de milliers d'années des sédiments riches en <b>pollens</b>. En les étudiant couche par couche, des chercheurs ont montré que la végétation des Hautes Terres a changé pendant la dernière glaciation, signe d'un climat plus froid et plus sec : la même méthode que les pollens des lacs européens.",
  defs: [
    ['Actualisme', 'Principe selon lequel les processus actuels fonctionnaient de la même façon dans le passé.'],
    ['δ¹⁸O', 'Écart, en ‰, entre le rapport ¹⁸O/¹⁶O d\'un échantillon et celui d\'un étalon ; thermomètre isotopique.'],
    ['Glaciation', 'Période où la baisse de la température planétaire fait s\'étendre les calottes de glace.'],
    ['Interglaciaire', 'Période plus chaude entre deux glaciations ; nous vivons dans l\'interglaciaire de l\'Holocène.'],
    ['Diagramme pollinique', 'Composition en pollens des couches successives d\'un sédiment, qui renseigne sur la végétation et le climat passés.'],
    ['Foraminifères', 'Organismes marins microscopiques à coquille calcaire, dont le δ¹⁸O enregistre le volume des glaces et la température.'],
    ['Paramètres de Milankovitch', 'Variations cycliques de l\'excentricité (100 000 ans), de l\'obliquité (41 000 ans) et de la précession (20 000 ans).'],
    ['Insolation', 'Énergie solaire reçue en un lieu de la surface de la Terre.'],
    ['Albédo', 'Part du rayonnement solaire réfléchi par une surface (0 pour le noir, 1 pour un miroir) ; environ 0,3 pour la Terre.'],
    ['Rétroaction positive', 'Mécanisme par lequel une variation en entraîne une autre qui l\'amplifie.'],
    ['Altération des silicates', 'Dégradation chimique des roches silicatées, qui consomme du CO₂ atmosphérique.'],
    ['Indice stomatique', 'Pourcentage de stomates parmi les cellules de l\'épiderme d\'une feuille ; il diminue quand le CO₂ augmente.'],
    ['Transgression marine', 'Avancée de la mer sur les continents.'],
    ['Tillite', 'Roche formée par la consolidation d\'anciens dépôts glaciaires (moraines) : témoin d\'un climat glaciaire.'],
    ['Évaporite', 'Roche (sel, gypse) formée par évaporation de l\'eau : témoin d\'un climat chaud et sec.'],
    ['Paléoceinture climatique', 'Zone climatique d\'une époque passée, reconstituée à partir d\'indices géologiques et paléontologiques.'],
  ],
  fiche: {
    essentiel: [
      'Réchauffement actuel : environ +1,1 à 1,2 °C en 150 ans, lié au CO₂ d\'origine humaine. Méthode : actualisme et convergence des indices.',
      'δ¹⁸O : dans la glace, varie comme la température ; dans les carbonates marins (foraminifères), en sens inverse. Bulles d\'air : CO₂, CH₄.',
      'Quaternaire : glaciations et interglaciaires tous les 100 000 ans (800 000 ans d\'archives) ; dernière glaciation −120 000 à −11 000 ans. Indices : glaces, pollens, moraines, foraminifères.',
      'Causes : paramètres de Milankovitch (excentricité 100 ka, obliquité 41 ka, précession 20 ka) → insolation ; amplifiés par l\'albédo et par la solubilité du CO₂ dans l\'océan (rétroactions positives).',
      'Cénozoïque : refroidissement depuis −50 Ma ; altération de l\'Himalaya (consomme du CO₂) ; courant circumpolaire et calotte antarctique (−34 Ma). Indice stomatique.',
      'Crétacé : chaud ; pas de glaces, charbons en hautes latitudes, transgression (craie) ; dorsales très actives → CO₂.',
      'Fin du Paléozoïque : charbon du Carbonifère (carbone piégé), altération de la chaîne hercynienne → glaciation permo-carbonifère du Gondwana (tillites).',
    ],
    retenir: 'Aux échelles courtes, l\'orbite de la Terre déclenche les cycles glaciaires, amplifiés par l\'albédo et le CO₂ ; aux échelles géologiques, la tectonique (volcanisme, altération des montagnes, position des continents) fait varier l\'effet de serre.',
    pieges: [
      'Le δ¹⁸O de la glace et celui des foraminifères varient en sens inverse : lis bien de quelle archive il s\'agit.',
      'Une corrélation CO₂-température ne dit pas, seule, qui est la cause.',
      'L\'altération des silicates retire du CO₂ ; le volcanisme en ajoute.',
      'Un indice stomatique faible indique beaucoup de CO₂, pas peu.',
    ],
  },
  mind: [
    { t: 'Archives', items: ['Glaces, bulles d\'air', 'δ¹⁸O', 'Pollens, moraines', 'Foraminifères'] },
    { t: 'Quaternaire', items: ['Cycles de 100 000 ans', 'Milankovitch', 'Albédo', 'CO₂ et océan'] },
    { t: 'Cénozoïque', items: ['Refroidissement', 'Altération de l\'Himalaya', 'Courant circumpolaire'] },
    { t: 'Crétacé', items: ['Climat chaud', 'Dorsales actives', 'Transgression, craie'] },
    { t: 'Paléozoïque', items: ['Charbon du Carbonifère', 'Glaciation du Gondwana', 'Tillites, évaporites'] },
  ],
  interactifs: [
    { kind: 'legende', titre: 'Complète le scénario de sortie de glaciation', consigne: 'Place chaque étiquette dans la bonne case : du déclencheur astronomique aux deux boucles qui amplifient le réchauffement.', w: 560, h: 380, titreSchema: 'Entrée dans un interglaciaire',
      zones: [{ x: 8, y: 120, w: 266, h: 250, c: '#2e86ab', t: 'Boucle de l\'albédo' }, { x: 286, y: 120, w: 266, h: 250, c: '#d64545', t: 'Boucle du CO₂ océanique' }],
      nodes: [
        { id: 'm', x: 280, y: 28, w: 340, label: 'Paramètres de Milankovitch', fixe: true },
        { id: 'i', x: 280, y: 86, w: 340, label: 'Insolation d\'été plus forte au nord' },
        { id: 'f', x: 140, y: 170, w: 220, label: 'Fonte des glaces' },
        { id: 'a', x: 140, y: 250, w: 220, label: 'Albédo diminue' },
        { id: 'r1', x: 140, y: 330, w: 220, label: 'Réchauffement amplifié' },
        { id: 'o', x: 420, y: 170, w: 220, label: 'Océan plus chaud' },
        { id: 'c', x: 420, y: 250, w: 220, label: 'CO₂ libéré dans l\'air' },
        { id: 'r2', x: 420, y: 330, w: 220, label: 'Effet de serre renforcé' },
      ],
      edges: [['m', 'i', 'etape'], ['i', 'f', 'etape'], ['i', 'o', 'etape'], ['f', 'a', 'etape'], ['a', 'r1', 'etape'], ['o', 'c', 'etape'], ['c', 'r2', 'etape']],
      conclusion: "Le déclencheur est astronomique ; deux rétroactions positives amplifient le réchauffement : la fonte diminue l'albédo, et l'océan réchauffé dissout moins de CO₂, ce qui renforce l'effet de serre." },
  ],
  schema: {
    kind: 'flow',
    titre: 'Comment une petite variation d\'orbite devient une glaciation',
    consigne: 'Clique sur chaque étape pour suivre la boucle de rétroaction positive.',
    steps: [
      { t: 'Orbite et axe', sub: 'cycles de Milankovitch', d: 'L\'orbite et l\'axe de la Terre changent lentement. L\'été devient moins ensoleillé aux hautes latitudes de l\'hémisphère nord.' },
      { t: 'Insolation ↓', sub: 'le déclencheur', d: 'La neige de l\'hiver ne fond plus entièrement en été : elle s\'accumule d\'année en année.' },
      { t: 'Température ↓', sub: 'surface et océans', d: 'La surface terrestre et les océans se refroidissent un peu.' },
      { t: 'Glaces ↑ → albédo ↑', sub: '1er amplificateur', d: 'Les glaces s\'étendent, renvoient plus de lumière vers l\'espace : la Terre absorbe moins d\'énergie et se refroidit encore.' },
      { t: 'CO₂ ↓ → effet de serre ↓', sub: '2e amplificateur', d: 'Un océan plus froid dissout plus de CO₂ : l\'atmosphère en contient moins, l\'effet de serre diminue, la Terre se refroidit encore.' },
      { t: 'Glaciation', sub: 'et l\'inverse', d: 'La boucle s\'emballe jusqu\'à une glaciation. Quand l\'insolation remonte, la même boucle fonctionne dans l\'autre sens : déglaciation.' },
    ],
  },
  quiz: [
    { q: 'Dans une carotte de glace, une hausse du δ¹⁸O indique…', o: ['un réchauffement', 'un refroidissement', 'une éruption volcanique'], a: 0, e: 'Dans la glace, le δ¹⁸O varie dans le même sens que la température.', n: 'Archives' },
    { q: 'Dans les coquilles de foraminifères, une hausse du δ¹⁸O indique…', o: ['un refroidissement (plus de glaces)', 'un réchauffement', 'aucun changement'], a: 0, e: 'Dans les carbonates marins, le δ¹⁸O varie en sens inverse de la température.', n: 'Archives' },
    { q: 'Au cours des 800 000 dernières années, glaciations et interglaciaires alternent environ tous les…', o: ['100 000 ans', '10 000 ans', '1 million d\'années'], a: 0, e: 'Un rythme proche de celui de l\'excentricité de l\'orbite.', n: 'Quaternaire' },
    { q: 'Un diagramme pollinique montrant surtout des pollens de toundra indique…', o: ['un climat froid', 'un climat tropical', 'un désert chaud'], a: 0, e: 'Chaque espèce a ses exigences climatiques : principe d\'actualisme.', n: 'Quaternaire' },
    { q: 'Quel paramètre orbital varie avec une période d\'environ 41 000 ans ?', o: ['L\'obliquité', 'L\'excentricité', 'La précession'], a: 0, e: 'Excentricité : 100 000 ans ; précession : environ 20 000 ans.', n: 'Milankovitch' },
    { q: 'Pourquoi l\'albédo est-il une rétroaction positive ?', o: ['Plus de glace renvoie plus de lumière, ce qui refroidit encore', 'La glace absorbe la chaleur', 'L\'albédo ne change jamais'], a: 0, e: 'La variation de température entraîne une variation qui l\'amplifie.', n: 'Rétroactions' },
    { q: 'Un océan qui se réchauffe…', o: ['libère du CO₂ et renforce l\'effet de serre', 'absorbe plus de CO₂', 'n\'échange pas de CO₂'], a: 0, e: 'Le CO₂ est moins soluble dans l\'eau chaude.', n: 'Rétroactions' },
    { q: 'L\'altération des roches silicatées de l\'Himalaya a contribué au refroidissement du Cénozoïque car elle…', o: ['consomme du CO₂ atmosphérique', 'libère du CO₂', 'augmente l\'insolation'], a: 0, e: 'Moins de CO₂, moins d\'effet de serre.', n: 'Cénozoïque' },
    { q: 'Un indice stomatique élevé sur une feuille fossile indique un CO₂ atmosphérique…', o: ['faible', 'élevé', 'nul'], a: 0, e: 'Quand le CO₂ est abondant, les feuilles ont moins de stomates.', n: 'Cénozoïque' },
    { q: 'Au Crétacé, le climat chaud s\'explique surtout par…', o: ['une forte activité des dorsales, qui libèrent du CO₂', 'une glaciation', 'l\'altération de la chaîne hercynienne'], a: 0, e: 'Les dorsales actives renforcent l\'effet de serre et font monter le niveau de la mer.', n: 'Crétacé' },
    { q: 'Des tillites du Permien en Afrique du Sud et en Inde indiquent…', o: ['d\'anciens glaciers', 'un climat désertique chaud', 'une transgression marine'], a: 0, e: 'Ce sont d\'anciennes moraines consolidées : glaciation du Gondwana.', n: 'Paléozoïque' },
  ],
  game: {
    kind: 'classify',
    titre: 'Chaud ou froid ?',
    consigne: 'Pour chaque indice, décide s\'il signale un climat plus froid ou plus chaud qu\'aujourd\'hui.',
    cats: ['Climat plus froid', 'Climat plus chaud'],
    items: [
      ['Le δ¹⁸O d\'une couche de glace de l\'Antarctique est très négatif.', 0, 'δ¹⁸O de la glace très négatif → température basse.'],
      ['Des pollens de bouleau nain et de graminées de toundra en Europe de l\'Ouest.', 0, 'Une flore de toundra indique un climat froid.'],
      ['Des bulles d\'air riches en CO₂ et en méthane.', 1, 'Teneurs élevées en gaz à effet de serre → période chaude (interglaciaire).'],
      ['Des blocs erratiques et des moraines loin des montagnes actuelles.', 0, 'Ils ont été transportés par d\'anciens glaciers.'],
      ['Des récifs coralliens fossiles à des latitudes aujourd\'hui tempérées.', 1, 'Les coraux constructeurs vivent dans des eaux chaudes.'],
      ['Un niveau de la mer 120 m plus bas qu\'aujourd\'hui.', 0, 'L\'eau était stockée dans les calottes : maximum glaciaire.'],
      ['Des calottes polaires absentes, au Crétacé.', 1, 'Crétacé : CO₂ élevé, climat chaud.'],
      ['Des tillites datées du Carbonifère-Permien.', 0, 'Moraines fossiles : grande glaciation de la fin du Paléozoïque.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : 800 000 ans de climat en Antarctique',
    duree: '45 minutes',
    contexte: `<p>On a mesuré, à différentes profondeurs d'une carotte de glace de l'Antarctique, le δ<sup>18</sup>O de la glace et la teneur en CO<sub>2</sub> des bulles d'air.</p>
<div class="tbl"><table><thead><tr><th>Âge (milliers d'années)</th><th>δ¹⁸O de la glace (‰)</th><th>CO₂ (ppm)</th></tr></thead><tbody>
<tr><td>0 (préindustriel)</td><td>−54</td><td>280</td></tr><tr><td>20</td><td>−62</td><td>185</td></tr><tr><td>125</td><td>−52</td><td>285</td></tr><tr><td>140</td><td>−61</td><td>190</td></tr><tr><td>240</td><td>−53</td><td>275</td></tr><tr><td>260</td><td>−61</td><td>190</td></tr></tbody></table></div>
<p>Document complémentaire : la courbe d'étalonnage montre que la température moyenne d'une région de l'Antarctique augmente quand le δ<sup>18</sup>O de sa neige augmente (relation proche d'une droite).</p>
<p class="note">Valeurs arrondies, rédigées pour l'entraînement.</p>`,
    questions: [
      'Rappelez pourquoi le δ¹⁸O de la glace permet de connaître une température passée.',
      'Identifiez, à partir du tableau, les périodes glaciaires et interglaciaires. Quelle périodicité apparaît ?',
      'Décrivez la relation entre le δ¹⁸O et la teneur en CO₂. Peut-on en conclure que le CO₂ est la cause des variations de température ?',
      'Expliquez, à l\'aide de vos connaissances, l\'origine de ces alternances climatiques.',
    ],
    corrige: [
      'Plus il fait froid, plus le δ¹⁸O de la neige qui tombe est négatif. La courbe d\'étalonnage établie aujourd\'hui en Antarctique relie δ¹⁸O et température : on l\'applique aux couches de glace anciennes pour retrouver la température de l\'époque.',
      'δ¹⁸O très négatif (−61 à −62 ‰) à 20, 140 et 260 milliers d\'années : glaciations. δ¹⁸O plus élevé (−52 à −54 ‰) à 0, 125 et 240 milliers d\'années : interglaciaires. Les interglaciaires (0, 125, 240) sont espacés d\'environ 100 000 à 120 000 ans : cycles d\'environ 100 000 ans.',
      'Quand le δ¹⁸O est élevé (chaud), le CO₂ est élevé (275 à 285 ppm) ; quand il est bas (froid), le CO₂ est bas (185 à 190 ppm). Les deux varient ensemble : c\'est une corrélation. On ne peut pas conclure seul à une cause : le CO₂ réchauffe par effet de serre, mais un océan froid dissout aussi plus de CO₂. Les deux s\'amplifient mutuellement.',
      'Le déclencheur est la variation de l\'insolation due aux cycles de Milankovitch (orbite et axe de la Terre). Une baisse d\'insolation refroidit un peu la Terre ; les glaces s\'étendent et augmentent l\'albédo ; l\'océan froid dissout plus de CO₂, ce qui réduit l\'effet de serre. Ces rétroactions positives amplifient le refroidissement jusqu\'à une glaciation. La hausse d\'insolation déclenche l\'inverse.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : pourquoi le climat s\'est-il refroidi au Cénozoïque ?',
    duree: '45 minutes',
    sujet: `<p><b>Document 1.</b> Le δ<sup>18</sup>O des carbonates marins augmente globalement depuis −50 Ma, avec un saut vers −34 Ma.</p>
<p><b>Document 2.</b> Les estimations de CO₂ atmosphérique (isotopes du carbone, indices stomatiques de feuilles fossiles) passent d'environ 1 000 ppm vers −50 Ma à moins de 300 ppm au début du Quaternaire.</p>
<p><b>Document 3.</b> La collision de l'Inde avec l'Asie commence vers −50 Ma ; le plateau du Tibet et l'Himalaya s'élèvent ensuite. Équation de l'altération d'un silicate : CaSiO₃ + 2 CO₂ + H₂O → SiO₂ + Ca²⁺ + 2 HCO₃⁻.</p>
<p><b>Document 4.</b> Vers −34 Ma, l'Antarctique se sépare de l'Amérique du Sud ; un courant circumpolaire froid s'installe autour de lui. Les premiers dépôts glaciaires antarctiques datent de cette époque.</p>
<p><b>Expliquer l'évolution du climat au Cénozoïque.</b></p>
<p class="note">Valeurs arrondies, rédigées pour l'entraînement d'après le TD de la classe.</p>`,
    etapes: [
      ['1. Décrire l\'évolution du climat', '7 min', 'Je sais que, dans les carbonates marins, le δ¹⁸O varie en sens inverse de la température. Son augmentation depuis −50 Ma indique un refroidissement global, avec une accélération vers −34 Ma.'],
      ['2. Relier au CO₂', '8 min', 'Le CO₂ chute en même temps : moins de gaz à effet de serre, donc moins d\'effet de serre. La baisse du CO₂ est une cause probable du refroidissement (corrélation appuyée par un mécanisme connu).'],
      ['3. Expliquer la baisse du CO₂', '12 min', 'La surrection de l\'Himalaya expose de grandes surfaces de roches silicatées à l\'altération. L\'équation montre que l\'altération consomme 2 CO₂ par CaSiO₃ : elle retire du CO₂ de l\'atmosphère sur des millions d\'années.'],
      ['4. Expliquer le saut de −34 Ma', '10 min', 'L\'isolement de l\'Antarctique par le courant circumpolaire froid empêche l\'arrivée d\'eaux chaudes : une calotte se forme. Elle augmente l\'albédo, ce qui amplifie le refroidissement (rétroaction positive).'],
      ['5. Conclure avec un schéma', '8 min', 'Collision Inde-Asie → altération des silicates → baisse du CO₂ → effet de serre diminué → refroidissement ; séparation de l\'Antarctique → courant circumpolaire → calotte → albédo → refroidissement amplifié. Deux causes tectoniques, une même tendance qui conduit aux glaciations du Quaternaire.'],
    ],
  },
  methode: {
    titre: 'Reconstituer un climat passé',
    etapes: [
      ['Identifier l\'archive', 'Glace, carbonate marin, pollens, roche : le sens de lecture du δ¹⁸O dépend de l\'archive.'],
      ['Appliquer l\'actualisme', 'Une tillite = des glaciers ; une évaporite = un climat chaud et sec ; un charbon = une végétation abondante.'],
      ['Croiser les indices', 'Une reconstitution solide repose sur des indices indépendants qui concordent.'],
      ['Chercher la cause', 'Échelle de 100 000 ans : orbite + rétroactions. Échelle de millions d\'années : tectonique (volcanisme, altération, position des continents, courants).'],
    ],
  },
  kholle: [
    "Comment le δ¹⁸O permet-il de reconstituer les températures passées ? Pourquoi varie-t-il en sens inverse dans la glace et dans les foraminifères ?",
    "Quels indices montrent l'alternance glaciaire-interglaciaire au Quaternaire ?",
    "Explique le rôle des paramètres de Milankovitch et des rétroactions positives.",
    "Comment explique-t-on le refroidissement du Cénozoïque ?",
    "Quels indices montrent un climat chaud au Crétacé ? Quelle en est la cause ?",
    "Comment explique-t-on la glaciation de la fin du Paléozoïque ?",
    "Quels mécanismes géologiques ajoutent ou retirent du CO₂ de l'atmosphère ?",
  ],
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 9 (p. 205-230)', ''],
    ['Cours, TD origine des glaciations et climat du Cénozoïque, TP indices stomatiques et fiche de mémorisation de l\'enseignant de SVT de l\'établissement (2025-2026)', ''],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021) : fiches 31 à 33, schéma de synthèse des variations climatiques (p. 71-75)', ''],
    ['Annabac 2024 SVT (Hatier) : fiche 7 (p. 252-254), sujets 14, 15 (p. 137-155), 26 et 29 (p. 263-295)', ''],
  ],
};

const rechauffement = {
  id: 'svt-rechauffement',
  subject: 'svt',
  title: 'Comprendre les conséquences du réchauffement climatique et les possibilités d\'action',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « Enjeux planétaires contemporains », partie « Les climats de la Terre : comprendre le passé pour agir aujourd\'hui et demain ».',
  duree: 'Environ 3 h',
  intro: `<p>Sur la décennie 2011-2020, la température moyenne à la surface de la Terre a dépassé d'environ 1,1 °C celle de la période 1850-1900 (GIEC, 2021) ; l'année 2025 l'a dépassée d'environ 1,4 °C (Organisation météorologique mondiale). C'est très rapide comparé aux variations naturelles du chapitre précédent, qui s'étalaient sur des milliers d'années.</p>
<p>Ce chapitre explique d'où vient le CO₂ en trop, pourquoi il réchauffe la planète, comment les <b>modèles</b> permettent de prévoir la suite, quelles conséquences sont déjà visibles, et comment agir. Le fil conducteur est un sujet tombé au bac : en brûlant charbon et pétrole, nous utilisons l'énergie solaire du passé.</p>`,
  sections: [
    {
      t: 'L\'énergie solaire piégée dans les combustibles fossiles',
      html: `<p>Charbon, pétrole et gaz naturel viennent de matière organique fabriquée par <b>photosynthèse</b>, il y a des millions d'années :</p>
<p class="def">6 CO₂ + 6 H₂O + énergie lumineuse → C₆H₁₂O₆ + 6 O₂. L'énergie solaire est ainsi convertie en énergie chimique, stockée dans le bois et les tissus des êtres vivants.</p>
<p><b>Exemple du charbon.</b> Au Carbonifère (−360 à −300 millions d'années), d'immenses forêts tropicales humides couvraient les continents. Dans des bassins qui s'affaissaient, le bois mort était rapidement enfoui sous des sédiments, à l'abri du dioxygène : les décomposeurs ne pouvaient pas le dégrader. En s'enfonçant, à température et pression croissantes, il est devenu tourbe, puis lignite, houille et anthracite, de plus en plus riches en carbone.</p>
<p>Pétrole et gaz se forment de la même façon, à partir du plancton accumulé au fond des mers.</p>`,
      autrement: "Le charbon, c'est du soleil en conserve : des forêts d'il y a 300 millions d'années, enterrées avant d'avoir pourri. En le brûlant, on récupère cette énergie… et on relâche leur carbone.",
    },
    {
      t: 'Un cycle du carbone déséquilibré',
      html: `<p>Le <b>cycle du carbone</b> est l'ensemble des échanges de carbone entre quatre réservoirs : atmosphère, océans (hydrosphère), êtres vivants (biosphère) et roches (lithosphère).</p>
<p>Avant l'ère industrielle, la teneur en CO₂ de l'atmosphère était stable, autour de 280 ppm, depuis 10 000 ans : ce qui entrait dans l'atmosphère (respiration, fermentation, volcans) équilibrait ce qui en sortait (photosynthèse, dissolution dans l'océan).</p>
<p class="def">La combustion des combustibles fossiles libère en quelques décennies le carbone stocké pendant des millions d'années : C + O₂ → CO₂ + énergie.</p>
<p>Les émissions humaines ont été multipliées par plus de 30 en 150 ans. Les <b>puits de carbone</b> (forêts, océans) n'en absorbent qu'une partie : la teneur en CO₂ dépasse aujourd'hui 420 ppm et continue d'augmenter. La <b>déforestation</b> y contribue, ainsi que d'autres gaz à effet de serre : le <b>méthane</b> (élevage, rizières, fuites de gaz) et le <b>protoxyde d'azote</b> (engrais azotés des sols cultivés).</p>`,
      autrement: "Pendant 10 000 ans, l'atmosphère avait un compte en carbone équilibré. Depuis 150 ans, on y verse des millions d'années d'économies en quelques décennies : les puits ne suivent plus.",
    },
    {
      t: 'Effet de serre et mécanismes amplificateurs',
      html: `<p>Le <b>bilan radiatif</b> de la Terre compare l'énergie reçue du Soleil à l'énergie renvoyée vers l'espace. Environ 30 % du rayonnement solaire est directement réfléchi (l'<b>albédo</b> moyen de la Terre est d'environ 0,3). Le reste est absorbé, puis la Terre réémet de l'énergie sous forme de rayonnement <b>infrarouge</b>.</p>
<p>Les <b>gaz à effet de serre</b> (vapeur d'eau, CO₂, CH₄, N₂O…) absorbent une partie de ce rayonnement infrarouge et en renvoient une partie vers le sol. Sans effet de serre naturel, la température moyenne serait d'environ −18 °C au lieu de +15 °C.</p>
<p class="def">Le CO₂ ajouté par les humains renforce cet effet : la Terre reçoit plus d'énergie qu'elle n'en perd (<b>forçage radiatif</b>), et sa température augmente. Plus de 90 % de cette chaleur en trop est stockée dans l'<b>océan</b>.</p>
<p>Des <b>rétroactions positives</b> amplifient le réchauffement :</p>
<ul><li>fonte de la banquise et des glaciers → albédo plus faible → plus d'énergie absorbée (l'Arctique se réchauffe plus vite que le reste du globe) ;</li>
<li>océan plus chaud → il dissout moins de CO₂ ;</li>
<li>air plus chaud → plus de vapeur d'eau, elle-même gaz à effet de serre ;</li>
<li>dégel du pergélisol (sols gelés de l'Arctique) → libération de CO₂ et de méthane.</li></ul>`,
      autrement: "L'effet de serre est une couverture : naturelle, elle nous garde au chaud ; épaissie par nos émissions, elle nous fait transpirer. Et plusieurs mécanismes l'épaississent encore, une fois le réchauffement lancé.",
    },
    {
      t: 'Des modèles climatiques robustes',
      html: `<p class="def">Un <b>modèle climatique</b> est un programme informatique qui simule le fonctionnement du climat : il découpe l'atmosphère, l'océan, les surfaces continentales et la glace en millions de cases, et calcule leurs échanges d'énergie, d'eau et de carbone au cours du temps.</p>
<ul><li>Un modèle est jugé <b>robuste</b> s'il reproduit bien les climats passés et l'évolution déjà mesurée depuis 1850. Les modèles ne reproduisent le réchauffement observé <b>que si l'on y inclut les gaz à effet de serre d'origine humaine</b> : c'est une preuve de la cause humaine.</li>
<li>Les modèles de nombreuses équipes du monde, comparés entre eux, aboutissent à la même conclusion : c'est un <b>consensus scientifique</b>, évalué par le <b>GIEC</b> (Groupe d'experts intergouvernemental sur l'évolution du climat), dont le 6<sup>e</sup> rapport date de 2021-2023.</li>
<li>Ils prévoient le climat selon des <b>scénarios</b> d'émissions. Dans le 6<sup>e</sup> rapport du GIEC, le réchauffement en 2100 va d'environ 1,5 °C (émissions très vite réduites) à plus de 4 °C (émissions très fortes) ; un scénario intermédiaire mène à environ 2,7 °C.</li></ul>
<p><b>Éviter les confusions.</b></p>
<ul><li><b>Météorologie et climatologie</b> : la météo décrit le temps d'un jour en un lieu ; le climat est une moyenne sur au moins 30 ans. Un hiver froid à un endroit ne contredit pas le réchauffement global.</li>
<li><b>Corrélation et causalité</b> : deux courbes qui montent ensemble ne prouvent pas, seules, que l'une cause l'autre. Pour le CO₂, la causalité est établie par la physique de l'effet de serre et par les modèles.</li></ul>`,
      autrement: "Un modèle climatique, c'est une Terre virtuelle. S'il sait refaire le passé, on peut lui faire confiance pour l'avenir. Et il ne refait le XXe siècle qu'en ajoutant nos émissions : c'est bien nous.",
    },
    {
      t: 'Des conséquences déjà visibles',
      html: `<p><b>Sur le milieu physique :</b></p>
<ul><li><b>Montée du niveau de la mer</b>, par dilatation de l'eau qui se réchauffe et fonte des glaciers et calottes : selon les scénarios, de l'ordre de 30 cm à 1 m d'ici 2100, et elle continuera pendant des siècles. Les côtes basses et les îles sont menacées.</li>
<li><b>Acidification des océans</b> : l'océan absorbe une partie du CO₂ ; dissous, il forme un acide qui gêne les organismes à squelette ou coquille calcaire (coraux, plancton, coquillages).</li>
<li><b>Événements extrêmes</b> plus fréquents ou plus intenses : vagues de chaleur, sécheresses, pluies diluviennes, incendies. Pour certains phénomènes, comme le nombre de cyclones, il faut rester prudent : leur intensité augmente, mais pas forcément leur nombre.</li></ul>
<p><b>Sur les êtres vivants :</b></p>
<ul><li><b>Populations humaines</b> : migrations forcées (montée des eaux, chaleur), risques pour la santé (canicules, extension des moustiques vecteurs du paludisme ou de la dengue), menaces sur l'eau et l'alimentation.</li>
<li><b>Biodiversité</b> : déplacement d'espèces vers les pôles ou en altitude, décalage des saisons de reproduction, espèces invasives, extinctions (surtout pour celles qui ne peuvent pas migrer), blanchissement des coraux.</li>
<li><b>Agrosystèmes</b> : plus de CO₂ peut favoriser la photosynthèse, mais sécheresses, chaleur, inondations et ravageurs font baisser certains rendements : risques de crises alimentaires.</li></ul>
<p class="def">Ces perturbations menacent les <b>services écosystémiques</b> dont dépendent les sociétés (eau, nourriture, protection des côtes). Les régions tropicales, insulaires, côtières, et les pays aux faibles ressources sont parmi les plus exposés.</p>`,
      autrement: "Le réchauffement n'est pas qu'une question de degrés : la mer monte, l'océan s'acidifie, les extrêmes s'aggravent, les espèces se déplacent. Et ce sont souvent les pays qui ont le moins émis qui sont les plus touchés.",
    },
    {
      t: 'Agir : atténuer et s\'adapter',
      html: `<p class="def">À cause de l'<b>inertie climatique</b> (l'océan met des décennies à se réchauffer, le CO₂ reste des siècles dans l'air), une partie du réchauffement d'ici la fin du siècle est déjà inévitable. Il faut donc à la fois <b>atténuer</b> et <b>s'adapter</b>.</p>
<div class="tbl"><table><thead><tr><th>Atténuation</th><th>Adaptation</th></tr></thead><tbody>
<tr><td>Réduire les émissions de gaz à effet de serre pour limiter le réchauffement.</td><td>Réduire notre vulnérabilité aux changements qui arriveront de toute façon.</td></tr>
<tr><td><b>Énergie</b> : énergies renouvelables, <b>sobriété</b> (consommer moins) et efficacité énergétique. <b>Transports</b> moins émetteurs. <b>Bâtiments</b> mieux isolés. <b>Industrie</b> plus sobre. <b>Agriculture</b> : moins d'engrais azotés, méthanisation. <b>Forêts</b> : lutte contre la déforestation, reboisement. Captage et stockage du carbone, avec leurs limites.</td><td>Digues, recul des constructions sur les côtes, cultures résistantes à la sécheresse, gestion de l'eau, villes et bâtiments adaptés à la chaleur, systèmes d'alerte (cyclones, canicules), protection des écosystèmes qui protègent (mangroves, récifs).</td></tr></tbody></table></div>
<p><b>À toutes les échelles.</b></p>
<ul><li><b>Monde</b> : l'<b>Accord de Paris</b> (COP21, 2015) vise à contenir le réchauffement « nettement en dessous de 2 °C » et à poursuivre les efforts pour le limiter à 1,5 °C. Il prévoit d'atteindre, dans la seconde moitié du siècle, la <b>neutralité carbone</b> : un équilibre entre les émissions humaines et ce que les puits (forêts, sols, océans) absorbent.</li>
<li><b>États</b> : la France vise la neutralité carbone en 2050. Son 3<sup>e</sup> plan national d'adaptation (PNACC-3), publié en mars 2025, prépare le pays à un réchauffement de +4 °C en France d'ici 2100, trajectoire jugée réaliste.</li>
<li><b>Collectivités, entreprises, citoyens</b> : l'<b>empreinte carbone</b> d'une personne (les gaz à effet de serre émis directement ou indirectement par ce qu'elle consomme) varie énormément d'un pays et d'un mode de vie à l'autre. Les choix individuels comptent, mais les choix collectifs (énergie, transports, urbanisme) pèsent le plus.</li></ul>`,
      autrement: "Atténuer, c'est fermer le robinet (moins d'émissions). S'adapter, c'est éponger ce qui a déjà coulé (digues, cultures, alertes). Il faut faire les deux, partout : du pays entier jusqu'à chacun.",
    },
  ],
  chezNous: "Madagascar fait partie des pays très exposés au changement climatique : <b>cyclones</b> intenses, érosion des côtes, sécheresses répétées dans le Sud. Les <b>mangroves</b> de la côte Ouest sont un bon exemple d'action : elles stockent beaucoup de carbone (atténuation) et protègent la côte des vagues et de l'érosion (adaptation).",
  defs: [
    ['Combustible fossile', "Charbon, pétrole ou gaz naturel, formé à partir de matière organique enfouie pendant des millions d'années."],
    ['Combustion', 'Réaction avec le dioxygène qui libère de l\'énergie et du CO₂.'],
    ['Cycle du carbone', 'Ensemble des échanges de carbone entre atmosphère, océans, êtres vivants et roches.'],
    ['Puits de carbone', 'Réservoir qui absorbe du CO₂ atmosphérique : océans, forêts, sols.'],
    ['ppm', 'Partie par million : 420 ppm = 420 molécules de CO₂ pour un million de molécules d\'air.'],
    ['Bilan radiatif', 'Différence entre l\'énergie reçue du Soleil et l\'énergie renvoyée vers l\'espace par la Terre.'],
    ['Albédo', 'Part du rayonnement solaire réfléchi ; environ 0,3 pour la Terre.'],
    ['Effet de serre', 'Absorption par certains gaz d\'une partie du rayonnement infrarouge émis par la Terre, qui réchauffe la surface.'],
    ['Forçage radiatif', 'Perturbation du bilan radiatif (ex. : plus de CO₂), qui fait varier la température.'],
    ['Modèle climatique', 'Programme qui simule le climat (atmosphère, océan, surfaces, glaces), testé sur le passé, qui prévoit son évolution selon des scénarios.'],
    ['Modèle robuste', 'Modèle qui reproduit bien les observations passées et dont les conclusions sont confirmées par d\'autres modèles.'],
    ['GIEC', 'Groupe d\'experts intergouvernemental sur l\'évolution du climat : il évalue l\'état des connaissances scientifiques.'],
    ['Météorologie / climatologie', 'Le temps qu\'il fait à court terme en un lieu / les moyennes sur au moins 30 ans.'],
    ['Acidification des océans', 'Baisse du pH de l\'océan due à la dissolution du CO₂ ; elle menace les organismes calcaires.'],
    ['Services écosystémiques', 'Bénéfices que les sociétés tirent des écosystèmes (eau, nourriture, protection des côtes…).'],
    ['Inertie climatique', 'Délai de réaction du climat : une partie du réchauffement futur est déjà inévitable.'],
    ['Atténuation', 'Actions qui réduisent les émissions de gaz à effet de serre.'],
    ['Adaptation', 'Actions qui limitent les dégâts d\'un climat qui change.'],
    ['Sobriété énergétique', 'Réduction de la consommation d\'énergie par des changements d\'usages.'],
    ['Neutralité carbone', 'Équilibre entre les émissions humaines de gaz à effet de serre et leur absorption par les puits.'],
    ['Empreinte carbone', 'Gaz à effet de serre émis directement ou indirectement par la consommation d\'une personne ou d\'un pays.'],
  ],
  fiche: {
    essentiel: [
      'Réchauffement : environ +1,1 °C en 2011-2020, environ +1,4 °C en 2025, par rapport à 1850-1900.',
      'Combustibles fossiles = énergie solaire stockée par photosynthèse il y a des millions d\'années ; leur combustion relâche ce carbone en quelques décennies.',
      'Cycle du carbone déséquilibré : 280 → plus de 420 ppm de CO₂ ; puits insuffisants ; aussi CH₄ et N₂O.',
      'Effet de serre renforcé → forçage radiatif ; plus de 90 % de la chaleur en trop dans l\'océan. Rétroactions : albédo, océan, vapeur d\'eau, pergélisol.',
      'Modèles robustes : reproduisent le passé seulement avec les émissions humaines ; GIEC ; scénarios de +1,5 à plus de +4 °C en 2100. Météo ≠ climat ; corrélation ≠ causalité.',
      'Conséquences : niveau de la mer, acidification, extrêmes ; santé, migrations, biodiversité, agrosystèmes, services écosystémiques.',
      'Agir : inertie → atténuer (sobriété, renouvelables, forêts…) et s\'adapter (digues, cultures, alertes). Accord de Paris (< 2 °C, 1,5 °C), neutralité carbone ; France : 2050, PNACC-3 (2025).',
    ],
    retenir: 'En brûlant en quelques décennies le carbone stocké pendant des millions d\'années, l\'humanité renforce l\'effet de serre : les modèles, robustes et convergents, le montrent et prévoient la suite selon nos choix ; il faut atténuer et s\'adapter, à toutes les échelles.',
    pieges: [
      'Ne confonds pas météo (un jour, un lieu) et climat (moyenne sur 30 ans).',
      'Atténuation = agir sur les causes ; adaptation = agir sur les conséquences.',
      'La couche d\'ozone n\'a rien à voir avec l\'effet de serre.',
      'Une corrélation ne suffit pas : cite le mécanisme (effet de serre) ou les modèles.',
    ],
  },
  mind: [
    { t: 'Causes', items: ['Combustibles fossiles', 'Déforestation', 'CH₄, N₂O', 'Cycle du carbone déséquilibré'] },
    { t: 'Mécanisme', items: ['Bilan radiatif', 'Effet de serre', 'Rétroactions'] },
    { t: 'Modèles', items: ['Robustes', 'GIEC, scénarios', 'Météo ≠ climat'] },
    { t: 'Conséquences', items: ['Océans', 'Extrêmes', 'Santé, migrations', 'Biodiversité, agrosystèmes'] },
    { t: 'Agir', items: ['Atténuation, sobriété', 'Adaptation, PNACC-3', 'Accord de Paris', 'Neutralité carbone'] },
  ],
  schema: {
    kind: 'flow',
    titre: 'Du soleil du Carbonifère au réchauffement actuel',
    consigne: 'Clique sur chaque étape pour suivre le carbone, de l\'arbre au climat.',
    steps: [
      { t: 'Photosynthèse', sub: '−360 Ma', d: 'Les forêts du Carbonifère captent la lumière et le CO₂ de l\'air pour fabriquer leur bois : l\'énergie solaire devient énergie chimique.' },
      { t: 'Enfouissement', sub: 'sans dioxygène', d: 'Le bois mort est vite recouvert de sédiments dans des bassins qui s\'affaissent : les décomposeurs ne peuvent pas le dégrader.' },
      { t: 'Charbon', sub: 'millions d\'années', d: 'Chaleur et pression transforment la tourbe en lignite, houille puis anthracite, de plus en plus riches en carbone.' },
      { t: 'Combustion', sub: 'depuis 150 ans', d: 'C + O₂ → CO₂ + énergie : le carbone stocké est relâché en quelques décennies.' },
      { t: 'CO₂ ↑', sub: '280 → 420 ppm', d: 'Les puits (forêts, océans) n\'absorbent qu\'une partie des émissions : le CO₂ s\'accumule.' },
      { t: 'Réchauffement', sub: '+1,2 °C', d: 'L\'effet de serre renforcé réchauffe la surface ; la fonte des glaces et l\'océan plus chaud amplifient le phénomène.' },
    ],
  },
  quiz: [
    { q: 'Pourquoi dit-on que le charbon contient « l\'énergie solaire du passé » ?', o: ['Parce qu\'il s\'est formé au soleil', 'Parce qu\'il vient de matière organique fabriquée par photosynthèse', 'Parce qu\'il absorbe la lumière'], a: 1, e: 'Les plantes du Carbonifère ont converti l\'énergie lumineuse en énergie chimique par photosynthèse ; enfouie, cette matière est devenue charbon.', n: 'Origine' },
    { q: 'Quelle condition empêche la matière organique d\'être décomposée avant de devenir charbon ?', o: ['Un milieu sans dioxygène', 'Un climat froid', 'Une forte lumière'], a: 0, e: 'Enfouie rapidement, à l\'abri du dioxygène, la matière organique échappe aux décomposeurs.', n: 'Origine' },
    { q: 'Quelle était la teneur en CO₂ de l\'atmosphère avant l\'ère industrielle ?', o: ['Environ 180 ppm', 'Environ 280 ppm', 'Environ 420 ppm'], a: 1, e: 'Environ 280 ppm, stable pendant 10 000 ans ; plus de 420 ppm aujourd\'hui.', n: 'Cycle du carbone' },
    { q: 'Sans effet de serre naturel, la température moyenne de la Terre serait d\'environ…', o: ['+15 °C', '0 °C', '−18 °C'], a: 2, e: 'L\'effet de serre naturel est indispensable à la vie ; c\'est son renforcement par les activités humaines qui réchauffe le climat.', n: 'Effet de serre' },
    { q: 'La fonte de la banquise arctique accélère le réchauffement parce que…', o: ['elle libère du CO₂', 'l\'océan sombre absorbe plus d\'énergie que la glace', 'elle refroidit l\'océan'], a: 1, e: 'L\'albédo baisse : l\'océan absorbe davantage l\'énergie solaire. C\'est une rétroaction positive.', n: 'Amplificateurs' },
    { q: 'Planter des palétuviers pour reconstituer une mangrove, c\'est…', o: ['de l\'atténuation et de l\'adaptation', 'seulement de l\'adaptation', 'ni l\'un ni l\'autre'], a: 0, e: 'La mangrove stocke du carbone (atténuation) et protège la côte des vagues et de l\'érosion (adaptation).', n: 'Agir' },
    { q: 'Comment vérifie-t-on qu\'un modèle climatique est fiable ?', o: ['On regarde s\'il reproduit les climats passés et l\'évolution mesurée', 'On ne peut pas le vérifier', 'On attend 100 ans'], a: 0, e: 'Un modèle qui reproduit correctement le passé est jugé crédible pour les grandes tendances futures.', n: 'Modèles' },
  ],
  game: {
    kind: 'classify',
    titre: 'Atténuer ou s\'adapter ?',
    consigne: 'Classe chaque action : réduit-elle les émissions (atténuation) ou aide-t-elle à vivre avec le changement (adaptation) ?',
    cats: ['Atténuation', 'Adaptation'],
    items: [
      ['Installer des panneaux solaires à la place d\'un groupe électrogène au gasoil.', 0, 'Moins de combustible fossile brûlé : moins de CO₂.'],
      ['Construire une digue pour protéger un quartier côtier.', 1, 'On se protège de la montée des eaux, sans réduire les émissions.'],
      ['Lutter contre les feux de brousse et la déforestation.', 0, 'Les forêts sont des puits de carbone ; les brûler libère du CO₂.'],
      ['Cultiver des variétés de riz résistantes à la sécheresse.', 1, 'On s\'adapte à des pluies moins régulières.'],
      ['Isoler les bâtiments pour moins climatiser.', 0, 'Moins d\'énergie consommée, moins d\'émissions.'],
      ['Mettre en place un système d\'alerte cyclonique.', 1, 'On limite les dégâts d\'événements extrêmes plus violents.'],
      ['Prendre les transports en commun plutôt que la voiture.', 0, 'Moins de carburant brûlé par personne transportée.'],
      ['Construire des réserves d\'eau de pluie dans le Sud.', 1, 'On se prépare à des sécheresses plus fréquentes.'],
    ],
  },
  bac: {
    titre: 'Exercice 1 type bac : climat et énergie solaire du passé',
    duree: '1 h',
    contexte: `<p>En 150 ans, les émissions de CO<sub>2</sub> dues aux activités humaines ont été multipliées par plus de 30. Une grande partie provient de la combustion du charbon, roche sédimentaire dont les principaux gisements se sont formés à partir des forêts du Carbonifère.</p>
<p><b>Montrer que le réchauffement climatique actuel est en partie lié à l'utilisation par l'être humain de l'énergie solaire du passé.</b> Vous rédigerez un texte argumenté.</p>
<p class="note">Sujet inspiré de l'épreuve de France métropolitaine, mars 2023. Les étapes ci-dessous te guident.</p>`,
    questions: [
      'Introduction : quels mots-clés définir, quelle problématique, quel plan ?',
      'Partie I : comment l\'énergie solaire a-t-elle été piégée dans le charbon ?',
      'Partie II : comment l\'utilisation du charbon réchauffe-t-elle le climat ?',
      'Conclusion : comment répondre au sujet et sur quoi ouvrir ?',
    ],
    corrige: [
      'Définis combustible fossile et énergie solaire du passé. Problématique : comment l\'utilisation des combustibles fossiles, issus de la photosynthèse ancienne, perturbe-t-elle le climat ? Plan : I. Le piégeage de l\'énergie solaire dans les gisements de charbon ; II. La combustion, le CO₂ et l\'effet de serre.',
      'Photosynthèse (écris l\'équation-bilan) dans les chloroplastes : l\'énergie lumineuse devient énergie chimique, stockée dans la cellulose et la lignine du bois. Au Carbonifère, forêts luxuriantes en climat chaud et humide. Le bois mort, enfoui rapidement dans des bassins sédimentaires, échappe aux décomposeurs faute de dioxygène. Avec la profondeur, chaleur et pression : tourbe → lignite → houille → anthracite. Cite en une phrase pétrole et gaz (plancton). Un seul exemple détaillé suffit.',
      'Avant l\'industrie : CO₂ stable vers 280 ppm (équilibre entre sources et puits). La combustion (C + O₂ → CO₂ + énergie) relâche en quelques décennies le carbone stocké pendant des millions d\'années ; les puits (photosynthèse, dissolution océanique) ne compensent qu\'en partie : plus de 420 ppm aujourd\'hui. Le CO₂ absorbe le rayonnement infrarouge terrestre : l\'effet de serre renforcé réchauffe la surface. Amplificateurs : fonte des glaces et baisse de l\'albédo. Un schéma des flux de carbone avant et après l\'ère industrielle est très apprécié.',
      'Résume la chaîne : énergie solaire du passé → charbon → combustion → CO₂ → effet de serre renforcé → réchauffement. Ouvre sur les conséquences (niveau des mers, événements extrêmes) ou sur les solutions (énergies renouvelables, sobriété) : c\'est le lien avec la fin du chapitre.',
    ],
  },
  methode: {
    titre: 'Réussir une synthèse sur le climat',
    etapes: [
      ['Un exemple précis', 'Choisis un exemple (le charbon du Carbonifère) et détaille-le, plutôt que de survoler tous les combustibles.'],
      ['Les deux équations', 'Photosynthèse et combustion : écris-les équilibrées, c\'est attendu en Terminale.'],
      ['Un schéma des flux', 'Dessine les réservoirs de carbone (atmosphère, biomasse, océan, combustibles fossiles) avec des flèches d\'épaisseur différente avant et après l\'ère industrielle.'],
      ['Relie au chapitre 9', 'Les rétroactions (albédo, CO₂ de l\'océan) sont les mêmes que pour les glaciations : montre-le, c\'est de la valeur ajoutée.'],
    ],
  },
  kholle: [
    "Montre que les combustibles fossiles sont de l'énergie solaire du passé.",
    "Pourquoi le cycle du carbone est-il déséquilibré depuis 150 ans ?",
    "Explique le bilan radiatif, l'effet de serre et les rétroactions qui amplifient le réchauffement.",
    "Qu'est-ce qu'un modèle climatique robuste ? Comment montre-t-il la cause humaine du réchauffement ?",
    "Pourquoi ne faut-il pas confondre météo et climat, corrélation et causalité ?",
    "Quelles conséquences du réchauffement sont déjà visibles ? Donne des exemples pour le milieu physique et pour les êtres vivants.",
    "Distingue atténuation et adaptation, avec des exemples à différentes échelles.",
    "Que prévoit l'Accord de Paris ? Qu'est-ce que la neutralité carbone ?",
  ],
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 10 (p. 231-258)', ''],
    ['GIEC, 6e rapport d\'évaluation, groupe de travail 1 (2021) : résumé pour les décideurs en français', 'https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SummaryVolume_French.pdf'],
    ['Organisation météorologique mondiale : état du climat mondial en 2025', 'https://wmo.int/fr/media/press-release/le-climat-de-la-terre-est-de-plus-en-plus-desequilibre'],
    ['Ministère de la Transition écologique : 3e plan national d\'adaptation au changement climatique (PNACC-3, 2025)', 'https://www.ecologie.gouv.fr/dossiers/france-sadapte/3e-plan-national-dadaptation-changement-climatique'],
    ['Annabac 2024 SVT (Hatier) : sujet 26 « Climat et utilisation des combustibles fossiles », corrigé guidé (p. 263-269)', ''],
  ],
};

export default [climatPasse, rechauffement];
