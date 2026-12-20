// Terminale générale — Spécialité SVT — Thème 2 : les climats de la Terre
// Chapitres 9 et 10 de Planète SVT. Contenu rédigé d'après le programme officiel,
// reformulé à partir de l'Annabac 2024 SVT (Hatier) (fiche 7 p. 252-254, sujet 26 p. 263-269).
// Données des exercices simplifiées pour l'entraînement. À relire par l'enseignant de SVT.

const climatPasse = {
  id: 'svt-climats-passes',
  subject: 'svt',
  title: 'Reconstituer et comprendre les variations climatiques passées',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « Enjeux planétaires contemporains », partie « Les climats de la Terre : comprendre le passé pour agir aujourd\'hui et demain ».',
  duree: 'Environ 2 h',
  intro: `<p>Il y a 20 000 ans, une calotte de glace recouvrait le nord de l'Europe et le niveau de la mer était 120 m plus bas qu'aujourd'hui. Comment le sait-on, alors que personne n'était là pour mesurer la température ?</p>
<p>Les scientifiques lisent le climat passé dans des <b>archives naturelles</b> : glaces, sédiments, pollens, fossiles, roches. En croisant plusieurs indices, ils reconstituent les variations du climat et cherchent leurs causes. Ce chapitre prépare le suivant : comprendre le passé aide à prévoir le réchauffement actuel.</p>`,
  sections: [
    {
      t: 'Les glaces, archives du climat récent',
      html: `<p>Les calottes de l'Antarctique et du Groenland accumulent de la neige depuis des centaines de milliers d'années. Une carotte de glace de 3 km de long remonte jusqu'à environ <b>800 000 ans</b>.</p>
<p>L'oxygène existe sous deux formes stables : <sup>16</sup>O, léger, et <sup>18</sup>O, lourd. On compare le rapport <sup>18</sup>O/<sup>16</sup>O de la glace à celui de l'eau de mer : c'est le <b>δ<sup>18</sup>O</b> (delta O 18), exprimé en ‰.</p>
<p class="def">Dans la glace, le δ<sup>18</sup>O est toujours négatif, et <b>d'autant plus négatif que la température était basse</b> au moment où la neige est tombée. C'est un <b>thermomètre isotopique</b>.</p>
<p>Les <b>bulles d'air</b> piégées dans la glace donnent en plus la composition de l'atmosphère passée : teneurs en CO<sub>2</sub> et en méthane (CH<sub>4</sub>).</p>`,
      autrement: 'Plus il fait froid, moins la neige contient d\'oxygène « lourd ». En mesurant cet oxygène couche par couche, on lit la température d\'il y a des milliers d\'années, comme on lirait un vieux carnet météo.',
    },
    {
      t: 'Glaciations et interglaciaires au Quaternaire',
      html: `<p>Les carottes de glace montrent une <b>alternance</b> de périodes froides, les <b>glaciations</b>, et de périodes plus chaudes, les <b>interglaciaires</b>, environ tous les <b>100 000 ans</b> au cours des derniers 800 000 ans. En Antarctique, la température a varié d'environ −10 °C à +2 °C par rapport à aujourd'hui.</p>
<p>Le <b>dernier maximum glaciaire</b> date d'environ <b>20 000 ans</b>. Nous vivons dans un interglaciaire.</p>
<p>D'autres indices confirment ces variations : les <b>pollens</b> conservés dans les sédiments des lacs (une flore de toundra indique un climat froid), les <b>moraines</b> et blocs erratiques laissés par les glaciers, le δ<sup>18</sup>O des coquilles de foraminifères marins. C'est la <b>convergence des indices</b> qui rend la reconstitution solide.</p>`,
      autrement: 'Le climat de la Terre a fait du « yo-yo » : de longues périodes glaciaires, puis des périodes chaudes plus courtes. Plusieurs témoins indépendants racontent la même histoire, c\'est pour cela qu\'on y croit.',
    },
    {
      t: 'Pourquoi ces cycles ? L\'orbite de la Terre et les amplificateurs',
      html: `<p>Le déclencheur est astronomique. La forme de l'orbite terrestre, l'inclinaison de l'axe de rotation et la direction de cet axe varient lentement selon des cycles : ce sont les <b>cycles de Milankovitch</b>. Ils modifient l'<b>insolation</b> reçue, surtout aux hautes latitudes de l'hémisphère nord.</p>
<p>Ces variations d'insolation sont faibles. Elles sont <b>amplifiées</b> par deux rétroactions positives :</p>
<ul><li><b>L'albédo</b> : si la température baisse, les glaces s'étendent ; la glace blanche renvoie plus de lumière vers l'espace ; la Terre se refroidit davantage.</li>
<li><b>Le CO<sub>2</sub></b> : un océan froid dissout plus de CO<sub>2</sub> ; l'effet de serre diminue ; la Terre se refroidit davantage.</li></ul>
<p class="def">Températures, CO<sub>2</sub> et CH<sub>4</sub> varient ensemble : c'est une <b>corrélation</b>. Elle ne dit pas à elle seule qui est la cause de quoi, car les gaz à effet de serre réchauffent, mais la température modifie aussi leur teneur.</p>`,
      autrement: 'L\'orbite donne une petite pichenette au climat. Ensuite la glace et le CO₂ font « boule de neige » : un peu plus froid, donc plus de glace, donc encore plus froid.',
    },
    {
      t: 'Les climats plus anciens (Cénozoïque, Mésozoïque, Paléozoïque)',
      html: `<p>Sur des millions d'années, d'autres facteurs pèsent sur le climat, en particulier la <b>tectonique des plaques</b> :</p>
<ul><li>la position des continents (une calotte ne peut se former que sur un continent proche d'un pôle) ;</li>
<li>la formation des chaînes de montagnes, dont l'<b>altération des roches</b> consomme du CO<sub>2</sub> atmosphérique ;</li>
<li>le volcanisme, qui en libère.</li></ul>
<p>Exemples : au <b>Crétacé</b>, climat chaud et CO<sub>2</sub> élevé, sans calottes polaires ; à la fin du <b>Carbonifère-Permien</b>, une grande glaciation, quand d'immenses forêts ont stocké du carbone (futur charbon) et que la Pangée était proche du pôle Sud.</p>
<p>Depuis la fin du Crétacé (−66 Ma), le climat s'est <b>refroidi</b> au cours du Cénozoïque : la calotte de l'Antarctique s'est installée il y a environ 34 millions d'années, puis les glaciations du Quaternaire ont commencé.</p>
<p>Indices utilisés : roches sédimentaires typiques d'un climat (évaporites pour un climat chaud et sec, tillites pour d'anciens glaciers, charbons), fossiles, δ<sup>18</sup>O des carbonates.</p>`,
      autrement: 'Sur des millions d\'années, ce sont les continents qui bougent et les montagnes qui s\'usent qui « règlent le thermostat » en changeant la quantité de CO₂ dans l\'air.',
    },
  ],
  chezNous: "Les lacs des Hautes Terres malgaches accumulent depuis des dizaines de milliers d'années des sédiments riches en <b>pollens</b>. En les étudiant couche par couche, des chercheurs ont montré que la végétation des Hautes Terres a changé pendant la dernière glaciation, signe d'un climat plus froid et plus sec : la même méthode que les pollens des lacs européens.",
  defs: [
    ['Paléoclimat', 'Climat d\'une période passée de l\'histoire de la Terre.'],
    ['Carotte de glace', 'Cylindre de glace prélevé dans une calotte, dont chaque couche correspond à une époque.'],
    ['δ¹⁸O', 'Écart du rapport ¹⁸O/¹⁶O d\'un échantillon par rapport à l\'eau de mer ; dans la glace, plus il est négatif, plus il faisait froid.'],
    ['Glaciation', 'Période froide pendant laquelle les calottes de glace s\'étendent.'],
    ['Interglaciaire', 'Période plus chaude entre deux glaciations ; nous vivons dans l\'une d\'elles.'],
    ['Cycles de Milankovitch', 'Variations régulières de l\'orbite et de l\'axe de la Terre qui modifient l\'insolation.'],
    ['Albédo', 'Part de l\'énergie solaire renvoyée vers l\'espace ; forte pour la glace, faible pour l\'océan.'],
    ['Rétroaction positive', 'Mécanisme qui amplifie la variation qui l\'a déclenché.'],
    ['Convergence d\'indices', 'Accord entre plusieurs méthodes indépendantes, qui rend une conclusion solide.'],
  ],
  fiche: {
    essentiel: [
      'Archives : glaces (δ¹⁸O et bulles d\'air), sédiments (pollens, foraminifères), roches et fossiles.',
      'δ¹⁸O de la glace : plus il est négatif, plus il faisait froid (thermomètre isotopique).',
      'Quaternaire : alternance glaciations / interglaciaires, environ tous les 100 000 ans ; dernier maximum glaciaire il y a 20 000 ans.',
      'Déclencheur : cycles de Milankovitch (variations de l\'orbite → insolation).',
      'Amplificateurs : albédo des glaces et CO₂ (rétroactions positives).',
      'Temps longs : tectonique (position des continents, altération des montagnes, volcanisme).',
    ],
    retenir: 'Le climat passé se reconstitue par la convergence de plusieurs indices ; ses variations ont une cause astronomique, amplifiée par la glace et les gaz à effet de serre.',
    pieges: [
      'Le δ¹⁸O de la glace et celui des carbonates marins varient en sens inverse : lis bien de quel archive parle le document.',
      'Corrélation n\'est pas causalité : CO₂ et température varient ensemble et s\'influencent mutuellement.',
      'L\'insolation seule ne suffit pas à expliquer l\'ampleur des glaciations : cite toujours les rétroactions.',
    ],
  },
  mind: [
    { t: 'Archives', items: ['Glaces : δ¹⁸O, bulles d\'air', 'Pollens', 'Foraminifères', 'Roches : tillites, évaporites, charbon'] },
    { t: 'Quaternaire', items: ['Glaciations / interglaciaires', 'Cycle ≈ 100 000 ans', 'Dernier maximum : 20 000 ans'] },
    { t: 'Causes', items: ['Milankovitch → insolation', 'Albédo', 'CO₂ et CH₄', 'Rétroactions positives'] },
    { t: 'Temps longs', items: ['Position des continents', 'Altération des montagnes', 'Volcanisme', 'Crétacé chaud, Permo-Carbonifère froid'] },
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
    { q: 'Dans une carotte de glace, le δ¹⁸O devient plus négatif. On en déduit que…', o: ['la température était plus basse', 'la température était plus haute', 'le CO₂ était plus abondant'], a: 0, e: 'Dans la glace, plus le δ¹⁸O est négatif, plus il faisait froid quand la neige est tombée.', n: 'Thermomètre isotopique' },
    { q: 'Comment connaît-on la teneur en CO₂ de l\'atmosphère il y a 400 000 ans ?', o: ['Par les bulles d\'air piégées dans la glace', 'Par le δ¹⁸O de la glace', 'Par les pollens'], a: 0, e: 'L\'air emprisonné dans la glace a gardé la composition de l\'atmosphère de l\'époque.', n: 'Archives' },
    { q: 'Le dernier maximum glaciaire date d\'environ…', o: ['2 000 ans', '20 000 ans', '2 millions d\'années'], a: 1, e: 'Il y a environ 20 000 ans ; depuis, nous sommes passés dans un interglaciaire.', n: 'Quaternaire' },
    { q: 'Quel est le déclencheur des cycles glaciaires du Quaternaire ?', o: ['Les éruptions volcaniques', 'Les variations de l\'orbite terrestre', 'Les activités humaines'], a: 1, e: 'Les cycles de Milankovitch modifient l\'insolation ; albédo et CO₂ amplifient ensuite la variation.', n: 'Causes' },
    { q: 'Pourquoi l\'extension des glaces accentue-t-elle le refroidissement ?', o: ['La glace produit du froid', 'La glace augmente l\'albédo', 'La glace libère du CO₂'], a: 1, e: 'Blanche, la glace renvoie davantage d\'énergie solaire vers l\'espace : c\'est une rétroaction positive.', n: 'Albédo' },
    { q: 'Sur les données des glaces, CO₂ et température varient ensemble. On peut dire que…', o: ['le CO₂ est la seule cause des variations', 'il y a une corrélation, et les deux s\'influencent', 'la température n\'a aucun effet sur le CO₂'], a: 1, e: 'C\'est une corrélation : le CO₂ réchauffe par effet de serre, mais un océan plus froid dissout aussi plus de CO₂.', n: 'Corrélation' },
    { q: 'Une tillite trouvée dans une roche ancienne indique…', o: ['un ancien glacier', 'un ancien désert chaud', 'une ancienne forêt'], a: 0, e: 'La tillite est une moraine fossile : elle témoigne d\'une glaciation.', n: 'Temps longs' },
    { q: 'Sur des millions d\'années, la formation d\'une grande chaîne de montagnes tend à…', o: ['augmenter le CO₂ atmosphérique', 'diminuer le CO₂ atmosphérique par altération des roches', 'ne rien changer au climat'], a: 1, e: 'L\'altération des roches des reliefs consomme du CO₂ : l\'effet de serre baisse, le climat se refroidit.', n: 'Temps longs' },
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
  methode: {
    titre: 'Réussir les exercices sur les paléoclimats',
    etapes: [
      ['Vérifie l\'archive', 'Glace ou carbonate marin ? Le δ¹⁸O ne se lit pas dans le même sens. Lis la légende avant de conclure.'],
      ['Cite des valeurs', 'Écris « δ¹⁸O = −62 ‰ à 20 000 ans » plutôt que « il baisse » : le correcteur attend des données chiffrées.'],
      ['Corrélation ≠ causalité', 'Quand deux courbes varient ensemble, dis-le, puis explique le mécanisme avec tes connaissances.'],
      ['Déclencheur puis amplificateurs', 'Milankovitch d\'abord, puis albédo et CO₂ : c\'est l\'ordre attendu dans une synthèse.'],
    ],
  },
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021) : fiches 31 à 33, schéma de synthèse des variations climatiques (p. 71-75)', ''],
    ['Annabac 2024 SVT (Hatier) : fiche 7 (p. 252-254), sujets 14, 15 (p. 137-155), 26 et 29 (p. 263-295)', ''],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 9 (p. 205-230)', ''],
  ],
};

const rechauffement = {
  id: 'svt-rechauffement',
  subject: 'svt',
  title: 'Comprendre les conséquences du réchauffement climatique et les possibilités d\'action',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « Enjeux planétaires contemporains », partie « Les climats de la Terre : comprendre le passé pour agir aujourd\'hui et demain ».',
  duree: 'Environ 2 h',
  intro: `<p>Depuis 150 ans, la température moyenne de la Terre a augmenté d'environ 1,2 °C. C'est très rapide comparé aux variations naturelles du chapitre précédent, qui s'étalaient sur des milliers d'années.</p>
<p>Ce chapitre explique d'où vient le CO<sub>2</sub> en trop, pourquoi il réchauffe la planète, quelles en sont les conséquences et comment agir. Le fil conducteur est un sujet tombé au bac : <b>en brûlant charbon et pétrole, nous utilisons l'énergie solaire du passé</b>.</p>`,
  sections: [
    {
      t: 'L\'énergie solaire piégée dans les combustibles fossiles',
      html: `<p>Charbon, pétrole et gaz naturel viennent de <b>matière organique fabriquée par photosynthèse</b>, il y a des millions d'années :</p>
<p class="def">6 CO<sub>2</sub> + 6 H<sub>2</sub>O + énergie lumineuse → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub></p>
<p>L'énergie solaire est ainsi convertie en <b>énergie chimique</b>, stockée dans le bois et les tissus des êtres vivants.</p>
<p><b>Exemple du charbon.</b> Au Carbonifère (−360 à −300 millions d'années), d'immenses forêts tropicales humides couvraient les continents. Dans des bassins qui s'affaissaient, le bois mort était rapidement <b>enfoui</b> sous des sédiments, à l'abri du dioxygène : les décomposeurs ne pouvaient pas le dégrader. En s'enfonçant, à température et pression croissantes, il est devenu tourbe, puis lignite, houille et anthracite, de plus en plus riches en carbone.</p>
<p>Pétrole et gaz se forment de la même façon, à partir du plancton accumulé au fond des mers.</p>`,
      autrement: 'Il y a 300 millions d\'années, des forêts ont capté la lumière du Soleil pour fabriquer leur bois. Ce bois a été enterré avant de pourrir. Quand on brûle du charbon, on libère cette vieille énergie solaire… et le CO₂ que les arbres avaient retiré de l\'air.',
    },
    {
      t: 'Un cycle du carbone déséquilibré',
      html: `<p>Avant l'ère industrielle, la teneur en CO<sub>2</sub> de l'atmosphère était stable, autour de <b>280 ppm</b>, depuis 10 000 ans : ce qui entrait dans l'atmosphère (respiration, fermentation, volcans) équilibrait ce qui en sortait (photosynthèse, dissolution dans l'océan).</p>
<p>La <b>combustion</b> des combustibles fossiles libère en quelques décennies le carbone stocké pendant des millions d'années :</p>
<p class="def">C + O<sub>2</sub> → CO<sub>2</sub> + énergie</p>
<p>Les émissions humaines ont été multipliées par plus de 30 en 150 ans. Les <b>puits de carbone</b> (forêts, océans) n'en absorbent qu'une partie : la teneur en CO<sub>2</sub> dépasse aujourd'hui <b>420 ppm</b> et continue d'augmenter. La <b>déforestation</b> y contribue aussi.</p>`,
      autrement: 'Imagine une baignoire où le robinet et l\'évacuation s\'équilibrent. En brûlant du charbon et du pétrole, on ouvre un deuxième robinet bien plus gros : l\'évacuation ne suit plus, le niveau monte.',
    },
    {
      t: 'Effet de serre et mécanismes amplificateurs',
      html: `<p>La Terre réémet vers l'espace de l'énergie sous forme de rayonnement infrarouge. Les <b>gaz à effet de serre</b> (vapeur d'eau, CO<sub>2</sub>, CH<sub>4</sub>…) absorbent une partie de ce rayonnement et en renvoient une partie vers le sol. Sans effet de serre naturel, la température moyenne serait d'environ <b>−18 °C</b>.</p>
<p>Le CO<sub>2</sub> ajouté par les humains <b>renforce</b> cet effet : la température de surface augmente. Des <b>rétroactions positives</b> amplifient le réchauffement :</p>
<ul><li>fonte de la banquise et des glaciers → albédo plus faible → plus d'énergie absorbée (l'Arctique se réchauffe plus vite que le reste du globe) ;</li>
<li>océan plus chaud → il dissout moins de CO<sub>2</sub> ;</li>
<li>air plus chaud → plus de vapeur d'eau, elle-même gaz à effet de serre.</li></ul>`,
      autrement: 'Les gaz à effet de serre sont comme une couverture autour de la Terre. On épaissit la couverture, et en plus la fonte des glaces assombrit la planète, qui absorbe encore plus de chaleur.',
    },
    {
      t: 'Les conséquences et les modèles',
      html: `<p>Les <b>modèles climatiques</b> simulent le climat futur selon différents scénarios d'émissions. Ils sont validés en vérifiant qu'ils reproduisent bien les climats passés et l'évolution déjà mesurée.</p>
<p>Conséquences observées ou attendues :</p>
<ul><li>hausse du niveau des mers (dilatation de l'eau qui se réchauffe, fonte des glaces continentales) ;</li>
<li>événements extrêmes plus fréquents : vagues de chaleur, sécheresses, pluies intenses, cyclones plus violents ;</li>
<li>acidification des océans, qui menace coraux et organismes à coquille ;</li>
<li>déplacement ou disparition d'espèces, baisse de certains rendements agricoles, migrations humaines.</li></ul>
<p>Les régions tropicales, insulaires et côtières, ainsi que les pays aux faibles ressources, sont parmi les plus exposés.</p>`,
      autrement: 'Les modèles sont des « simulateurs de climat ». On les teste sur le passé ; s\'ils le reproduisent, on leur fait confiance pour prévoir les grandes tendances du futur.',
    },
    {
      t: 'Agir : atténuer et s\'adapter',
      html: `<div class="tbl"><table><thead><tr><th>Atténuation</th><th>Adaptation</th></tr></thead><tbody>
<tr><td>Réduire les émissions pour limiter le réchauffement.</td><td>Se préparer aux changements qui arriveront de toute façon.</td></tr>
<tr><td>Énergies renouvelables, sobriété et efficacité énergétique, transports moins émetteurs, lutte contre la déforestation, reboisement, protection des sols et des mangroves (puits de carbone).</td><td>Digues et recul des constructions sur les côtes, cultures résistantes à la sécheresse, gestion de l'eau, bâtiments adaptés à la chaleur, alerte cyclonique.</td></tr></tbody></table></div>
<p>Ces actions se décident à toutes les échelles : accords internationaux, États, collectivités, entreprises, citoyens.</p>`,
      autrement: 'Atténuer, c\'est fermer le robinet de CO₂. S\'adapter, c\'est éponger ce qui déborde déjà. Il faut faire les deux.',
    },
  ],
  chezNous: "Madagascar fait partie des pays très exposés au changement climatique : <b>cyclones</b> intenses, érosion des côtes, sécheresses répétées dans le Sud. Les <b>mangroves</b> de la côte Ouest sont un bon exemple d'action : elles stockent beaucoup de carbone (atténuation) et protègent la côte des vagues et de l'érosion (adaptation).",
  defs: [
    ['Combustible fossile', 'Charbon, pétrole ou gaz naturel, formé à partir de matière organique enfouie pendant des millions d\'années.'],
    ['Photosynthèse', 'Fabrication de matière organique à partir de CO₂ et d\'eau grâce à l\'énergie lumineuse.'],
    ['Combustion', 'Réaction avec le dioxygène qui libère de l\'énergie et du CO₂.'],
    ['Effet de serre', 'Absorption par certains gaz d\'une partie du rayonnement infrarouge émis par la Terre, qui réchauffe la surface.'],
    ['Puits de carbone', 'Réservoir qui absorbe du CO₂ atmosphérique : océans, forêts, sols.'],
    ['ppm', 'Partie par million : 420 ppm = 420 molécules de CO₂ pour un million de molécules d\'air.'],
    ['Modèle climatique', 'Simulation informatique du climat, testée sur le passé, qui prévoit son évolution selon des scénarios.'],
    ['Atténuation', 'Actions qui réduisent les émissions de gaz à effet de serre.'],
    ['Adaptation', 'Actions qui limitent les dégâts d\'un climat qui change.'],
  ],
  fiche: {
    essentiel: [
      'Combustibles fossiles = énergie solaire du passé, captée par photosynthèse et enfouie à l\'abri du dioxygène.',
      'Charbon : forêts du Carbonifère → tourbe → lignite → houille → anthracite (de plus en plus de carbone).',
      'CO₂ : 280 ppm avant l\'ère industrielle, plus de 420 ppm aujourd\'hui ; les puits n\'absorbent qu\'une partie des émissions.',
      'Le CO₂ renforce l\'effet de serre ; albédo, océan et vapeur d\'eau amplifient le réchauffement.',
      'Conséquences : mers qui montent, extrêmes climatiques, acidification, biodiversité menacée.',
      'Agir : atténuer (réduire les émissions) et s\'adapter.',
    ],
    retenir: 'En brûlant en quelques décennies le carbone stocké pendant des millions d\'années, l\'humanité renforce l\'effet de serre et réchauffe le climat.',
    pieges: [
      'Ne détaille pas tous les combustibles fossiles : un exemple précis (le charbon) vaut mieux qu\'une liste.',
      'L\'effet de serre naturel est indispensable à la vie : c\'est son renforcement qui pose problème.',
      'Le trou dans la couche d\'ozone n\'est pas la cause du réchauffement : ne mélange pas les deux.',
    ],
  },
  mind: [
    { t: 'Origine', items: ['Photosynthèse du passé', 'Enfouissement sans O₂', 'Tourbe → anthracite', 'Pétrole : plancton'] },
    { t: 'Cycle du carbone', items: ['280 → 420 ppm', 'Combustion', 'Déforestation', 'Puits saturés'] },
    { t: 'Mécanismes', items: ['Effet de serre renforcé', 'Albédo ↓', 'Océan chaud : CO₂ moins dissous', 'Vapeur d\'eau'] },
    { t: 'Conséquences', items: ['Niveau des mers', 'Extrêmes', 'Acidification', 'Biodiversité'] },
    { t: 'Agir', items: ['Atténuer', 'S\'adapter', 'Toutes les échelles'] },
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
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Annabac 2024 SVT (Hatier) : sujet 26 « Climat et utilisation des combustibles fossiles », corrigé guidé (p. 263-269)', ''],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 10 (p. 231-258)', ''],
  ],
};

export default [climatPasse, rechauffement];
