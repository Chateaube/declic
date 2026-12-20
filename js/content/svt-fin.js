// Terminale générale — Spécialité SVT — chapitres 5, 7 et 8 de Planète SVT.
// Rédigé d'après le programme officiel ; chapitre 8 reformulé à partir de
// Mes années BAC, Les fiches SVT Tle (Bordas, 2021, fiches 28-29). Les chapitres 5, 7 et 8
// n'ont pas de sujet dans l'Annabac 2024 (ils étaient exclus de l'écrit) : en 2027, ils peuvent tomber.
// Données des exercices rédigées pour l'entraînement. À relire par l'enseignant de SVT.

const orogenese = {
  id: 'svt-passe-mouvemente',
  subject: 'svt',
  title: 'Les traces du passé mouvementé de la Terre',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « La Terre, la vie et l\'organisation du vivant », partie « À la recherche du passé géologique de notre planète » : les traces du passé mouvementé de la Terre.',
  duree: 'Environ 3 h',
  intro: `<p>Dans les Alpes, à plus de 2 500 m d'altitude, on trouve des roches qui se sont formées au fond d'un océan. Comment sont-elles arrivées là ?</p>
<p>Les continents gardent la trace d'océans qui se sont ouverts puis refermés, et de chaînes de montagnes aujourd'hui usées. Ce chapitre apprend à lire ces traces pour reconstituer un <b>cycle orogénique</b> : ouverture d'un océan, subduction, collision.</p>
<p class="small muted">Ce chapitre n'a pas de sujet dans les anciennes annales : il était exclu de l'écrit. En 2027, il peut tomber. Il réutilise les outils du chapitre « Le temps et les roches » et les connaissances de 1re sur la lithosphère.</p>`,
  sections: [
    {
      t: 'Rappels de 1re : deux lithosphères différentes',
      html: `<div class="tbl"><table><thead><tr><th></th><th>Lithosphère océanique</th><th>Lithosphère continentale</th></tr></thead><tbody>
<tr><td>Croûte</td><td>Basalte (en surface) et gabbro (en profondeur), environ 7 km</td><td>Granite surtout, environ 30 km (jusqu'à 70 km sous les montagnes)</td></tr>
<tr><td>Densité de la croûte</td><td>Environ 2,9 à 3</td><td>Environ 2,7</td></tr>
<tr><td>Âge</td><td>De 0 (à la dorsale) à environ 200 Ma au maximum</td><td>Très variable, jusqu'à 4 milliards d'années et plus</td></tr>
<tr><td>Relief</td><td>Fonds à environ 4 000 m de profondeur en moyenne</td><td>Altitude moyenne d'environ 800 m</td></tr></tbody></table></div>
<p class="def">La lithosphère océanique, plus dense en vieillissant, finit par plonger dans le manteau (<b>subduction</b>) : aucun fond océanique n'a plus de 200 millions d'années. La lithosphère continentale, plus légère, <b>reste en surface</b> : elle accumule les traces de toute l'histoire de la Terre.</p>`,
      autrement: "Les océans sont « jetables » : leur fond est recyclé dans le manteau en moins de 200 millions d'années. Les continents, trop légers pour couler, gardent la mémoire de milliards d'années.",
    },
    {
      t: 'Des chaînes de montagnes d\'âges différents',
      html: `<p class="def">L'<b>orogenèse</b> est la formation d'une chaîne de montagnes, le plus souvent par <b>collision</b> de deux continents après la fermeture d'un océan. Les chaînes formées au cours d'une même orogenèse dessinent une <b>ceinture orogénique</b>.</p>
<p>Sur la carte géologique de la France, on repère <b>deux orogenèses</b> :</p>
<div class="tbl"><table><thead><tr><th></th><th>Orogenèse hercynienne (varisque)</th><th>Orogenèse alpine</th></tr></thead><tbody>
<tr><td>Chaînes</td><td>Massif armoricain, Massif central, Vosges</td><td>Alpes, Pyrénées, Jura</td></tr>
<tr><td>Âge</td><td>Fin du Paléozoïque (environ 380 à 300 Ma)</td><td>Cénozoïque (depuis environ 60 Ma, encore active)</td></tr>
<tr><td>Relief</td><td>Faible, arrondi : chaîne très érodée, il n'en reste que les racines</td><td>Élevé, pointu : chaîne jeune</td></tr>
<tr><td>Roches</td><td>Granites, gneiss, schistes, restes d'ophiolites</td><td>Roches sédimentaires plissées, roches métamorphiques, ophiolites</td></tr></tbody></table></div>
<p><b>Les Vosges</b> : au nord d'une grande faille, des roches sédimentaires du Paléozoïque et des roches magmatiques de type subduction ; au sud, des roches de croûte continentale profonde, des restes de lithosphère océanique (péridotites, sédiments marins), des roches métamorphiques et des failles inverses : les traces d'une ancienne chaîne de collision.</p>
<p>La ceinture alpine ne se limite pas aux Alpes : elle comprend aussi l'Atlas, les Balkans, le Caucase et l'Himalaya. Au cœur des continents affleurent des <b>boucliers</b> de plus d'un milliard d'années (bouclier canadien, une grande partie de l'Afrique).</p>`,
      autrement: "Les continents sont des puzzles de vieilles montagnes. Les plus jeunes (Alpes) sont encore hautes et pointues ; les plus vieilles (Massif central) ont été rabotées par l'érosion pendant des centaines de millions d'années.",
    },
    {
      t: 'Les ophiolites, témoins d\'océans disparus',
      html: `<p class="def">Une <b>ophiolite</b> est un fragment d'une ancienne lithosphère océanique qui se retrouve au sein d'une chaîne de montagnes. Sa présence témoigne d'un <b>océan disparu</b>.</p>
<p>On la reconnaît à sa succession de roches, la même que sous les océans actuels, de haut en bas :</p>
<div class="steps four"><div>Sédiments<span>radiolarites, déposés au fond de l'océan</span></div><div>Basaltes en coussins<span>laves refroidies au contact de l'eau</span></div><div>Gabbros<span>magma refroidi lentement en profondeur</span></div><div>Péridotites<span>manteau, souvent transformées (serpentinisées)</span></div></div>
<p>Dans les Alpes, les ophiolites s'alignent le long d'une ligne interprétée comme une <b>suture</b> : la cicatrice de l'océan alpin (océan liguro-piémontais), refermé entre les plaques européenne et africaine.</p>
<p>Deux façons d'arriver en surface :</p>
<ul><li>par <b>obduction</b> : un morceau de lithosphère océanique est charrié <b>par-dessus</b> le continent, sans avoir été enfoui. Ses roches ne montrent qu'un métamorphisme de dorsale, à basse pression (hydrothermal, faciès schiste vert : hornblende, chlorite). Exemple : le <b>Chenaillet</b>.</li>
<li>par <b>subduction puis exhumation</b> : la lithosphère océanique a plongé en profondeur, puis certaines roches sont remontées lors de la collision. Exemple : le <b>Mont Viso</b>.</li></ul>`,
      autrement: "Une ophiolite, c'est un morceau de fond d'océan resté coincé dans une montagne, comme un témoin d'une mer disparue. Soit il a été poussé par-dessus le continent (Chenaillet), soit il est descendu puis remonté (Viso).",
    },
    {
      t: 'La subduction et la collision : lire les roches métamorphiques',
      html: `<p>En s'enfonçant dans une zone de subduction, le gabbro océanique subit une pression de plus en plus forte, alors que la température augmente peu : <b>haute pression, basse température</b> (HP-BT). Ses minéraux se transforment : c'est le <b>métamorphisme</b>.</p>
<div class="tbl"><table><thead><tr><th>Lieu (Alpes)</th><th>Roche</th><th>Minéraux repères</th><th>Ce qu'elle raconte</th></tr></thead><tbody>
<tr><td>Chenaillet</td><td>Métagabbro faciès schiste vert</td><td>Hornblende, chlorite</td><td>Hydratation près de la dorsale, sans enfouissement</td></tr>
<tr><td>Queyras</td><td>Métagabbro faciès <b>schiste bleu</b></td><td><b>Glaucophane</b></td><td>Enfouissement à environ 20-30 km : subduction</td></tr>
<tr><td>Mont Viso</td><td>Métagabbro faciès <b>éclogite</b></td><td><b>Jadéite et grenat</b></td><td>Enfouissement plus profond (plus de 40 km)</td></tr>
<tr><td>(certaines éclogites)</td><td>Éclogite à <b>coésite</b></td><td>Coésite</td><td>Plus de 100 km : métamorphisme d'ultra haute pression</td></tr></tbody></table></div>
<p class="def">Les roches à glaucophane, jadéite et grenat, nées en subduction, sont la preuve que l'océan a disparu en s'enfonçant sous un continent. On n'en voit en surface que des vestiges, <b>exhumés</b> (remontés) par les mouvements tectoniques et l'érosion.</p>
<p><b>La collision.</b> Quand l'océan est entièrement refermé, les deux continents se rencontrent. La croûte se raccourcit et s'épaissit : <b>plis</b>, <b>failles inverses</b>, <b>chevauchements</b>, <b>nappes de charriage</b>. Au col du Lautaret, des terrains anciens reposent sur des terrains plus récents : un chevauchement a superposé les couches à l'envers de l'ordre normal. Sur la carte, un chevauchement est figuré par un trait surmonté de triangles.</p>`,
      autrement: "Chaque minéral est un baromètre : la glaucophane dit « j'ai été enfoui », la jadéite et le grenat « encore plus profond », la coésite « au-delà de 100 km ». En lisant les roches, on suit le fond de l'océan dans sa descente.",
    },
    {
      t: 'La naissance d\'un océan : rifts et marges passives',
      html: `<p>Avant qu'un océan se forme, un continent s'étire et se fracture : c'est un <b>rift</b>.</p>
<p><b>Un rift actuel : le rift est-africain.</b> Les mesures GPS montrent que la région s'écarte. Des <b>failles normales</b> parallèles découpent un <b>fossé d'effondrement</b> en marches d'escalier. La lithosphère s'amincit, l'asthénosphère chaude remonte, d'où de nombreux <b>volcans</b> (Kilimandjaro, Erta Ale). Dans la région de l'Afar, le fond du rift passe sous le niveau de la mer (lac Assal, à Djibouti) : on y voit les premiers stades d'un océan.</p>
<p><b>Les marges passives</b> sont les bords d'un océan formé par rifting, comme les deux rives de l'Atlantique. Sans séismes ni volcans, elles montrent le passage progressif de la croûte continentale, amincie, à la croûte océanique, avec :</p>
<ul><li>des <b>failles normales</b> courbes (<b>failles listriques</b>) qui délimitent des <b>blocs basculés</b> ;</li>
<li>des sédiments <b>anté-rift</b> (déposés avant, en couches parallèles au socle, basculées avec lui), <b>syn-rift</b> (déposés pendant le basculement, en <b>éventail</b> contre les failles) et <b>post-rift</b> (déposés après, horizontaux, avec des fossiles marins).</li></ul>
<p class="def">Failles normales, blocs basculés et sédiments en éventail sont les traces d'une <b>ancienne marge passive</b>, donc de l'ouverture d'un océan. L'âge des sédiments syn-rift donne l'<b>âge du rifting</b>. Les deux marges d'un même océan sont dites <b>conjuguées</b> : elles proviennent de la déchirure d'un même continent.</p>
<p>Dans les Alpes (vers Bourg-d'Oisans), on retrouve des blocs basculés du Jurassique : la marge de l'océan alpin, ouvert entre −200 et −155 Ma environ.</p>`,
      autrement: "Avant de se casser en deux, un continent s'étire comme une pâte : il se fend en blocs qui basculent, et les sédiments qui se déposent pendant ce temps s'étalent en éventail. Ces cicatrices restent sur les bords des continents.",
    },
    {
      t: 'Le cycle orogénique alpin et les cycles de Wilson',
      html: `<div class="steps four"><div>1. Rifting<span>le continent s'étire : failles normales, blocs basculés (vers −240 à −155 Ma)</span></div><div>2. Océanisation<span>une dorsale fabrique la lithosphère de l'océan alpin (vers −155 à −65 Ma)</span></div><div>3. Subduction<span>l'océan plonge et se referme : schistes bleus, éclogites (vers −80 à −40 Ma)</span></div><div>4. Collision<span>raccourcissement et épaississement : chaîne alpine (depuis −40 Ma)</span></div></div>
<p class="def">Un <b>cycle orogénique</b> est la succession : rifting continental → accrétion océanique → subduction (et parfois obduction) → collision → érosion de la chaîne. On peut dater chaque étape avec la chronologie relative et absolue.</p>
<p><b>Les cycles de Wilson.</b> Le géologue Tuzo Wilson a proposé que la Terre alterne des phases de <b>regroupement</b> des continents en un <b>supercontinent</b> (par subductions puis collisions) et des phases de <b>dislocation</b> (rifts puis nouveaux océans). La reconstitution des anciennes ceintures orogéniques, la <b>paléogéographie</b>, montre que plusieurs cycles se sont succédé : la Pangée (vers 300 Ma), et avant elle Rodinia (vers 1 milliard d'années) et d'autres plus anciens.</p>`,
      autrement: "Un océan naît, vit et meurt : il s'ouvre, puis il plonge sous un continent, et quand il a entièrement disparu, deux continents se cognent et une montagne se dresse. Puis tout recommence ailleurs : c'est le cycle de Wilson.",
    },
  ],
  chezNous: "Le socle de Madagascar est très ancien : il garde la trace de chaînes de montagnes de plus de 500 millions d'années. L'île faisait partie du Gondwana ; elle s'est détachée de l'Afrique il y a environ 160 millions d'années, puis de l'Inde vers 90 millions d'années. Le canal du Mozambique et la côte Est sont donc les traces de ces ouvertures océaniques, comme les rives de l'Atlantique.",
  defs: [
    ['Orogenèse', 'Formation d\'une chaîne de montagnes, le plus souvent par collision après la fermeture d\'un océan.'],
    ['Ceinture orogénique', 'Alignement de chaînes de montagnes formées au cours d\'une même orogenèse.'],
    ['Ophiolite', 'Fragment d\'ancienne lithosphère océanique (péridotites, gabbros, basaltes en coussins, sédiments) au sein d\'une chaîne.'],
    ['Obduction', 'Charriage d\'un morceau de lithosphère océanique par-dessus une marge continentale.'],
    ['Suture', 'Zone qui marque l\'emplacement d\'un océan refermé entre deux continents.'],
    ['Subduction', 'Enfoncement de la lithosphère océanique dans le manteau, sous une autre plaque.'],
    ['Exhumation', 'Remontée vers la surface de roches enfouies, par les mouvements tectoniques et l\'érosion.'],
    ['Métamorphisme', 'Transformation à l\'état solide des minéraux d\'une roche sous l\'effet de la pression et de la température.'],
    ['Faciès schiste bleu', 'Roche métamorphique de haute pression et basse température, à glaucophane : témoin de subduction.'],
    ['Faciès éclogite', 'Roche métamorphique de très haute pression, à jadéite et grenat : témoin d\'une subduction profonde.'],
    ['Rift', 'Zone où un continent s\'étire et se fracture, bordée de failles normales.'],
    ['Faille normale', 'Faille liée à un étirement ; courbée en profondeur, c\'est une faille listrique.'],
    ['Bloc basculé', 'Compartiment de croûte continentale incliné entre deux failles normales lors du rifting.'],
    ['Marge passive', 'Bordure d\'un continent issue de l\'ouverture d\'un océan, sans séismes ni volcans, découpée en blocs basculés.'],
    ['Sédiments syn-rift', 'Sédiments déposés pendant le basculement des blocs, en éventail ; ils datent le rifting.'],
    ['Chevauchement', 'Faille inverse à faible pendage qui fait passer des terrains par-dessus d\'autres, en compression.'],
    ['Cycle orogénique', 'Succession rifting, accrétion océanique, subduction, collision, érosion.'],
    ['Supercontinent', 'Continent réunissant la plupart des terres émergées, formé par subductions puis collisions (ex. : Pangée).'],
  ],
  fiche: {
    essentiel: [
      'Lithosphère océanique ≤ 200 Ma (recyclée par subduction) ; continentale légère, très ancienne : elle garde les traces.',
      'France : orogenèse hercynienne (fin du Paléozoïque : Massif central, Armorique, Vosges) et alpine (Cénozoïque : Alpes, Pyrénées).',
      'Ophiolite = péridotites + gabbros + basaltes en coussins + radiolarites → océan disparu. Obduction (Chenaillet) ou subduction puis exhumation (Viso). Suture.',
      'Métamorphisme HP-BT de subduction : schiste bleu (glaucophane, Queyras), éclogite (jadéite, grenat, Viso), coésite (> 100 km).',
      'Collision : plis, failles inverses, chevauchements, nappes de charriage (Lautaret).',
      'Rift (est-africain) puis marges passives : failles normales listriques, blocs basculés, sédiments anté-, syn- (éventail) et post-rift. Syn-rift = âge du rifting.',
      'Cycle orogénique alpin : rifting (Trias-Jurassique) → océan (−155 à −65 Ma) → subduction (−80 à −40 Ma) → collision (depuis −40 Ma).',
      'Cycles de Wilson : supercontinents et dislocations alternent (Pangée vers 300 Ma).',
    ],
    retenir: 'Les continents gardent la mémoire des océans disparus : ophiolites et roches de subduction pour leur fermeture, blocs basculés pour leur ouverture, plis et chevauchements pour la collision.',
    pieges: [
      'Failles normales = étirement (ouverture) ; failles inverses et chevauchements = compression (collision).',
      'Une ophiolite à métamorphisme de dorsale seulement (Chenaillet) a été obductée ; une ophiolite à glaucophane ou jadéite est passée par la subduction.',
      'Une marge passive ne porte ni volcans ni séismes : ne la confonds pas avec une marge active (subduction).',
    ],
  },
  mind: [
    { t: 'Deux lithosphères', items: ['Océanique ≤ 200 Ma', 'Continentale ancienne et légère'] },
    { t: 'Chaînes', items: ['Hercynienne, ancienne', 'Alpine, récente', 'Ceintures orogéniques'] },
    { t: 'Océan disparu', items: ['Ophiolites', 'Obduction / exhumation', 'Suture'] },
    { t: 'Subduction', items: ['Schiste bleu : glaucophane', 'Éclogite : jadéite, grenat', 'Coésite'] },
    { t: 'Ouverture', items: ['Rift est-africain', 'Failles normales, blocs basculés', 'Sédiments en éventail'] },
    { t: 'Cycle', items: ['Rifting, océan, subduction, collision', 'Cycles de Wilson', 'Supercontinents'] },
  ],
  interactifs: [
    { kind: 'legende', titre: 'Complète le cycle orogénique et ses indices', consigne: 'Place chaque étiquette dans la bonne case : une étape du cycle, et l\'indice qu\'on en retrouve dans une chaîne de montagnes.', w: 560, h: 360, titreSchema: 'Le cycle orogénique et ses traces',
      zones: [{ x: 8, y: 50, w: 266, h: 300, c: '#2e86ab', t: 'Étapes' }, { x: 286, y: 50, w: 266, h: 300, c: '#c98a00', t: 'Indices dans la chaîne' }],
      nodes: [
        { id: 't', x: 280, y: 22, w: 320, label: 'De l\'ouverture à la collision', fixe: true },
        { id: 'r', x: 140, y: 100, w: 230, label: 'Rifting' },
        { id: 'o', x: 140, y: 170, w: 230, label: 'Océanisation' },
        { id: 's', x: 140, y: 240, w: 230, label: 'Subduction' },
        { id: 'c', x: 140, y: 310, w: 230, label: 'Collision' },
        { id: 'ri', x: 420, y: 100, w: 240, label: 'Blocs basculés, failles normales' },
        { id: 'oi', x: 420, y: 170, w: 240, label: 'Ophiolites' },
        { id: 'si', x: 420, y: 240, w: 240, label: 'Schistes bleus, éclogites' },
        { id: 'ci', x: 420, y: 310, w: 240, label: 'Plis, chevauchements' },
      ],
      edges: [['r', 'o', 'etape'], ['o', 's', 'etape'], ['s', 'c', 'etape'], ['r', 'ri', 'etape'], ['o', 'oi', 'etape'], ['s', 'si', 'etape'], ['c', 'ci', 'etape']],
      conclusion: "Rifting : failles normales et blocs basculés (marges passives). Océanisation : lithosphère océanique, retrouvée en ophiolites. Subduction : métamorphisme HP-BT (schistes bleus, éclogites). Collision : plis, failles inverses, chevauchements." },
  ],
  schema: {
    kind: 'flow',
    titre: 'La vie et la mort d\'un océan',
    consigne: 'Clique sur chaque étape du cycle orogénique.',
    steps: [
      { t: 'Rifting', sub: 'étirement', d: 'Le continent s\'étire, des failles normales le découpent en blocs basculés.' },
      { t: 'Océanisation', sub: 'dorsale', d: 'Une dorsale produit de la lithosphère océanique ; les bords du continent deviennent des marges passives.' },
      { t: 'Subduction', sub: 'fermeture', d: 'La lithosphère océanique plonge sous un continent : l\'océan se referme.' },
      { t: 'Obduction', sub: 'parfois', d: 'Un morceau de lithosphère océanique est charrié sur le continent : il deviendra une ophiolite.' },
      { t: 'Collision', sub: 'chaîne de montagnes', d: 'Les deux continents se rencontrent ; une suture marque l\'ancien océan.' },
      { t: 'Érosion', sub: 'des millions d\'années', d: 'La chaîne est usée ; il ne restera que ses racines, comme la chaîne hercynienne.' },
    ],
  },
  quiz: [
    { q: 'Pourquoi ne trouve-t-on pas de fond océanique de plus de 200 millions d\'années ?', o: ['La lithosphère océanique disparaît par subduction', 'Les océans sont tous récents par hasard', 'Elle fond à la dorsale'], a: 0, e: 'Plus dense en vieillissant, elle plonge dans le manteau ; la lithosphère continentale, légère, reste en surface.', n: 'Lithosphères' },
    { q: 'Une ophiolite est…', o: ['un fragment d\'ancien océan dans une chaîne de montagnes', 'un volcan actif', 'un fossile marin'], a: 0, e: 'C\'est de la lithosphère océanique : la trace d\'un océan disparu.', n: 'Ophiolites' },
    { q: 'Dans une ophiolite, quelles roches trouve-t-on de haut en bas ?', o: ['Péridotites, gabbros, basaltes', 'Sédiments, basaltes, gabbros, péridotites', 'Granites, basaltes, sédiments'], a: 1, e: 'Même succession que sous les océans actuels.', n: 'Ophiolites' },
    { q: 'Un métagabbro à glaucophane (faciès schiste bleu) témoigne…', o: ['d\'une subduction', 'd\'un rift', 'd\'une simple érosion'], a: 0, e: 'Haute pression, basse température : la roche a été enfouie dans une zone de subduction.', n: 'Subduction' },
    { q: 'Les ophiolites du Chenaillet ne montrent qu\'un métamorphisme de dorsale. Elles sont arrivées en surface par…', o: ['obduction', 'subduction profonde puis exhumation', 'volcanisme'], a: 0, e: 'Elles n\'ont pas été enfouies : elles ont été charriées sur le continent.', n: 'Ophiolites' },
    { q: 'Des failles normales et des blocs basculés indiquent…', o: ['une compression', 'un étirement', 'une collision'], a: 1, e: 'Les failles normales traduisent un étirement : rift puis marge passive.', n: 'Ouverture' },
    { q: 'Quels sédiments permettent de dater le rifting ?', o: ['Les sédiments syn-rift, en éventail', 'Les sédiments post-rift', 'Les radiolarites'], a: 0, e: 'Ils se sont déposés pendant le basculement des blocs, donc pendant le rifting.', n: 'Ouverture' },
    { q: 'Au col du Lautaret, des terrains anciens reposent sur des terrains récents. On en déduit…', o: ['un chevauchement lié à la collision', 'une erreur de datation', 'un rift'], a: 0, e: 'La compression a fait passer des terrains par-dessus d\'autres : chevauchement.', n: 'Collision' },
    { q: 'Quel est l\'ordre d\'un cycle orogénique ?', o: ['Collision, subduction, rifting', 'Rifting, océanisation, subduction, collision', 'Subduction, rifting, collision'], a: 1, e: 'Un océan s\'ouvre, puis se referme par subduction, et la collision forme la chaîne.', n: 'Cycle' },
    { q: 'La chaîne hercynienne a des reliefs faibles car…', o: ['elle est très ancienne et érodée', 'elle n\'a jamais été haute', 'elle est en formation'], a: 0, e: 'Formée il y a environ 300 millions d\'années, elle a été rabotée par l\'érosion.', n: 'Chaînes' },
  ],
  game: {
    kind: 'classify',
    titre: 'Quelle étape du cycle orogénique ?',
    consigne: 'Chaque indice témoigne d\'une étape du cycle : à toi de la retrouver.',
    cats: ['Rifting, ouverture', 'Océan', 'Subduction', 'Collision'],
    items: [
      ['Des failles normales et des blocs basculés.', 0, 'Étirement : rift puis marge passive.'],
      ['Des sédiments en éventail contre des failles.', 0, 'Dépôts syn-rift, pendant le basculement.'],
      ['Des basaltes en coussins surmontés de radiolarites.', 1, 'Lithosphère et sédiments océaniques : ophiolite.'],
      ['Un métagabbro à glaucophane.', 2, 'Faciès schiste bleu : enfouissement en subduction.'],
      ['Une éclogite à grenat et jadéite.', 2, 'Haute pression : subduction profonde.'],
      ['Des plis et des chevauchements.', 3, 'Compression liée à la collision.'],
      ['Un rift comme celui d\'Afrique de l\'Est.', 0, 'Le continent s\'étire et se fracture.'],
      ['Des terrains anciens posés sur des terrains plus récents.', 3, 'Chevauchement, nappe de charriage.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : un océan dans la montagne',
    duree: '30 minutes',
    contexte: `<p>Au sommet d'un massif alpin, on observe de bas en haut : des péridotites, des gabbros, des basaltes en forme de coussins, puis des radiolarites (roches formées par l'accumulation de squelettes d'organismes marins). Le tout repose sur des roches continentales.</p>
<p class="note">Affleurement rédigé pour l'entraînement.</p>`,
    questions: [
      'Montrez que cet ensemble de roches provient d\'un ancien océan.',
      'Comment s\'est-il retrouvé sur des roches continentales ?',
      'Replacez cet événement dans un cycle orogénique.',
    ],
    corrige: [
      'La succession péridotites, gabbros, basaltes, sédiments est celle de la lithosphère océanique actuelle. Les basaltes en coussins se forment au contact de l\'eau ; les radiolarites sont des sédiments marins profonds. C\'est une ophiolite.',
      'Lors de la fermeture de l\'océan, un fragment de lithosphère océanique a été charrié par-dessus le continent : c\'est l\'obduction.',
      'Un rift a ouvert un océan (océanisation par une dorsale) ; l\'océan s\'est refermé par subduction, un fragment a été obducté ; puis la collision a formé la chaîne de montagnes, où l\'ophiolite se trouve aujourd\'hui.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : reconstituer l\'histoire des Alpes',
    duree: '50 minutes',
    sujet: `<p>On dispose d'observations faites dans les Alpes françaises et italiennes :</p>
<div class="tbl"><table><thead><tr><th>Lieu</th><th>Observation</th><th>Âge des roches</th></tr></thead><tbody>
<tr><td>Bourg-d'Oisans</td><td>Blocs de socle basculés entre des failles normales ; sédiments en éventail contre les failles</td><td>Sédiments syn-rift du Jurassique inférieur (vers −200 à −180 Ma)</td></tr>
<tr><td>Chenaillet</td><td>Péridotites, gabbros, basaltes en coussins, radiolarites ; gabbros à hornblende et chlorite</td><td>Environ −160 Ma</td></tr>
<tr><td>Queyras</td><td>Métagabbros à glaucophane</td><td>Métamorphisme vers −60 Ma</td></tr>
<tr><td>Mont Viso</td><td>Métagabbros à jadéite et grenat</td><td>Métamorphisme vers −50 à −45 Ma</td></tr>
<tr><td>Col du Lautaret</td><td>Terrains anciens chevauchant des terrains plus récents ; plis</td><td>Déformation depuis environ −40 Ma</td></tr></tbody></table></div>
<p><b>Reconstituer les grandes étapes de la formation des Alpes, en argumentant chacune avec les observations.</b></p>
<p class="note">Données simplifiées, rédigées pour l'entraînement d'après le TP de la classe sur l'origine des chaînes de montagnes de France.</p>`,
    etapes: [
      ['1. Classer les indices', '10 min', 'Pour chaque lieu, demande-toi : étirement, océan, subduction ou collision ? Bourg-d\'Oisans = étirement ; Chenaillet = océan ; Queyras et Viso = subduction ; Lautaret = collision.'],
      ['2. Le rifting', '8 min', 'Failles normales, blocs basculés et sédiments en éventail : marge passive, donc ouverture d\'un océan. Les sédiments syn-rift datent le rifting vers −200 à −180 Ma.'],
      ['3. L\'océan alpin', '8 min', 'La succession du Chenaillet est celle d\'une lithosphère océanique : c\'est une ophiolite. Son métamorphisme de dorsale (hornblende, chlorite) montre qu\'elle n\'a pas été enfouie : elle a été obductée. L\'océan existait vers −160 Ma.'],
      ['4. La subduction', '10 min', 'Glaucophane (schiste bleu) puis jadéite et grenat (éclogite) : métamorphisme de haute pression et basse température, de plus en plus profond. Une partie de l\'océan a plongé en subduction vers −60 à −45 Ma, puis ces roches ont été exhumées.'],
      ['5. La collision et la conclusion', '14 min', 'Plis et chevauchements du Lautaret : compression, raccourcissement de la croûte après la fermeture de l\'océan, depuis −40 Ma. Conclusion : les Alpes sont le résultat d\'un cycle orogénique complet (rifting, océanisation, subduction, collision), daté grâce à la chronologie relative et absolue. Un schéma en 4 étapes est très apprécié.'],
    ],
  },
  methode: {
    titre: 'Lire les traces d\'un cycle orogénique',
    etapes: [
      ['Identifie les roches', 'Péridotites + gabbros + basaltes + radiolarites = océan ; granites et gneiss = continent.'],
      ['Lis les minéraux', 'Hornblende, chlorite = dorsale ; glaucophane = schiste bleu ; jadéite, grenat = éclogite ; coésite = ultra haute pression.'],
      ['Lis les déformations', 'Failles normales, blocs basculés = étirement ; plis, failles inverses, chevauchements = compression.'],
      ['Raconte dans l\'ordre', 'Rifting, océanisation, subduction, collision, érosion. Date avec le chapitre « Le temps et les roches ».'],
    ],
  },
  kholle: [
    "Pourquoi la lithosphère continentale garde-t-elle des traces beaucoup plus anciennes que la lithosphère océanique ?",
    "Compare les deux orogenèses visibles en France.",
    "Qu'est-ce qu'une ophiolite ? Explique les deux façons dont elle peut se retrouver dans une chaîne.",
    "Comment les roches métamorphiques des Alpes témoignent-elles d'une subduction ?",
    "Décris une marge passive et explique comment dater le rifting.",
    "Le rift est-africain est-il un océan en formation ? Argumente.",
    "Présente le cycle orogénique alpin avec ses indices et ses âges.",
    "Qu'est-ce qu'un cycle de Wilson ?",
  ],
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 5 (p. 105-126) et méthode « Répondre à une problématique » (p. 123)', ''],
    ['Cours, TP4 rifts continentaux, TP12 chaînes de montagnes de France, révisions de 1re et fiche de mémorisation de l\'enseignant de SVT de l\'établissement (2025-2026)', ''],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021) : fiches 17 à 19 (p. 39-44)', ''],
  ],
};

const reproduction = {
  id: 'svt-reproduction-plantes',
  subject: 'svt',
  title: 'Reproduction des plantes, entre vie fixée et mobilité',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « Enjeux planétaires contemporains », partie « De la plante sauvage à la plante domestiquée » : reproduction de la plante entre vie fixée et mobilité.',
  duree: 'Environ 1 h 30',
  intro: `<p>Une plante ne peut pas aller à la rencontre d'un partenaire. Pourtant, la plupart se reproduisent de façon sexuée, en échangeant du pollen avec d'autres individus parfois éloignés. Elles utilisent pour cela le vent, l'eau et surtout les <b>animaux</b>.</p>
<p>Ce chapitre explique la reproduction asexuée et sexuée des plantes à fleurs, la pollinisation, et comment la graine et le fruit permettent de coloniser de nouveaux milieux.</p>`,
  sections: [
    {
      t: 'Deux modes de reproduction',
      html: `<div class="tbl"><table><thead><tr><th>Reproduction asexuée</th><th>Reproduction sexuée</th></tr></thead><tbody>
<tr><td>Un fragment de la plante (tige, tubercule, bouture) donne un nouvel individu.</td><td>Fécondation entre un gamète mâle (dans le pollen) et un gamète femelle (dans l'ovule).</td></tr>
<tr><td>Descendants génétiquement identiques : un <b>clone</b>.</td><td>Descendants génétiquement différents : diversité.</td></tr>
<tr><td>Rapide, colonise vite un milieu favorable. Exemples : pomme de terre (tubercules), fraisier (stolons), bouturage du rosier ou du manioc.</td><td>Permet de s'adapter à un milieu qui change.</td></tr></tbody></table></div>`,
      autrement: 'La reproduction asexuée fait des photocopies de la plante ; la reproduction sexuée mélange les gènes de deux parents.',
    },
    {
      t: 'La fleur et la pollinisation',
      html: `<p>La fleur porte, de l'extérieur vers l'intérieur : des <b>sépales</b> et des <b>pétales</b> (stériles, ils attirent les pollinisateurs), des <b>étamines</b> (qui produisent le pollen) et le <b>pistil</b> (stigmate, style, ovaire contenant les ovules). Le <b>diagramme floral</b> résume cette organisation.</p>
<p class="def">La <b>pollinisation</b> est le transport du pollen des étamines jusqu'au stigmate d'une fleur de même espèce.</p>
<ul><li><b>Par les animaux</b> (insectes comme l'abeille, oiseaux, chauves-souris) : la fleur les attire par sa couleur, son odeur, son nectar. C'est une <b>coévolution</b> : formes des fleurs et des pollinisateurs se sont ajustées au fil du temps.</li>
<li><b>Par le vent</b> : fleurs discrètes, pollen léger et très abondant (graminées comme le riz et le maïs).</li></ul>
<p>Beaucoup de plantes favorisent la pollinisation croisée entre individus différents (<b>allogamie</b>), ce qui augmente la diversité génétique.</p>
<p>Les pollinisateurs sont essentiels à l'agriculture : une grande partie des cultures fruitières dépend des insectes, d'où l'inquiétude face au déclin des abeilles.</p>`,
      autrement: 'Les fleurs « paient » les insectes avec du nectar pour qu\'ils transportent leur pollen. Sans pollinisateur, il faut le faire à la main.',
    },
    {
      t: 'De la fleur à la graine et au fruit',
      html: `<p>Sur le stigmate, le grain de pollen germe : un <b>tube pollinique</b> descend dans le style jusqu'à l'ovule et y apporte le gamète mâle. Après la fécondation :</p>
<ul><li>l'<b>ovule</b> devient la <b>graine</b>, qui contient l'embryon et des réserves ;</li>
<li>l'<b>ovaire</b> devient le <b>fruit</b>, qui protège et aide à disperser les graines.</li></ul>
<p>La graine est une forme de <b>vie ralentie</b> : déshydratée, elle peut attendre des mois ou des années des conditions favorables pour germer.</p>`,
      autrement: 'Après la fécondation, l\'ovule devient la graine (le bébé plante avec son casse-croûte) et l\'ovaire devient le fruit (l\'emballage).',
    },
    {
      t: 'Disperser les graines',
      html: `<p>La plante est fixée, mais ses graines voyagent :</p>
<ul><li><b>par le vent</b> : graines légères ou munies d'ailes, d'aigrettes ;</li>
<li><b>par les animaux</b> : fruits charnus mangés, graines rejetées plus loin ; fruits à crochets accrochés aux poils ;</li>
<li><b>par l'eau</b> : noix de coco qui flottent d'une île à l'autre.</li></ul>
<p>La dispersion permet de <b>coloniser</b> de nouveaux milieux et limite la concurrence entre la plante mère et ses descendants.</p>`,
      autrement: 'La plante ne bouge pas, mais elle envoie ses graines en voyage avec le vent, l\'eau ou les animaux.',
    },
  ],
  chezNous: "La <b>vanille</b>, dont Madagascar est le premier producteur mondial, est une orchidée originaire du Mexique. Loin de ses pollinisateurs naturels, elle est pollinisée <b>à la main</b>, fleur par fleur, grâce à une technique mise au point en 1841 à La Réunion par Edmond Albius, un jeune esclave de 12 ans. Et l'orchidée de Darwin, l'exemple célèbre de coévolution, est une orchidée de Madagascar.",
  defs: [
    ['Reproduction asexuée', 'Production d\'un nouvel individu à partir d\'un fragment, sans fécondation : un clone.'],
    ['Étamine', 'Organe mâle de la fleur, qui produit le pollen.'],
    ['Pistil', 'Organe femelle : stigmate, style et ovaire contenant les ovules.'],
    ['Pollinisation', 'Transport du pollen des étamines jusqu\'au stigmate.'],
    ['Allogamie', 'Pollinisation entre individus différents de la même espèce.'],
    ['Coévolution', 'Évolution conjointe de deux espèces en interaction, comme une fleur et son pollinisateur.'],
    ['Tube pollinique', 'Tube formé par le grain de pollen, qui conduit le gamète mâle jusqu\'à l\'ovule.'],
    ['Graine', 'Ovule fécondé, contenant un embryon et des réserves.'],
    ['Fruit', 'Ovaire transformé après la fécondation, qui contient les graines.'],
  ],
  fiche: {
    essentiel: [
      'Asexuée : clone, rapide (tubercules, stolons, boutures). Sexuée : diversité génétique.',
      'Fleur : sépales, pétales, étamines (pollen), pistil (stigmate, style, ovaire).',
      'Pollinisation par les animaux (coévolution) ou le vent ; allogamie = diversité.',
      'Tube pollinique → fécondation ; ovule → graine ; ovaire → fruit.',
      'Graine = vie ralentie ; dispersion par vent, animaux, eau = colonisation.',
    ],
    retenir: 'Fixée, la plante confie sa mobilité aux autres : le pollen et les graines voyagent grâce au vent, à l\'eau et aux animaux.',
    pieges: [
      'Pollinisation (transport du pollen) n\'est pas fécondation (fusion des gamètes).',
      'Le fruit vient de l\'ovaire, la graine de l\'ovule.',
      'Pas de finalisme : la fleur n\'« essaie » pas d\'attirer, ses caractères ont été sélectionnés.',
    ],
  },
  mind: [
    { t: 'Asexuée', items: ['Boutures, tubercules', 'Clone', 'Colonisation rapide'] },
    { t: 'Fleur', items: ['Sépales, pétales', 'Étamines', 'Pistil'] },
    { t: 'Pollinisation', items: ['Animaux : coévolution', 'Vent', 'Allogamie'] },
    { t: 'Après la fécondation', items: ['Ovule → graine', 'Ovaire → fruit', 'Vie ralentie'] },
    { t: 'Dispersion', items: ['Vent', 'Animaux', 'Eau'] },
  ],
  schema: {
    kind: 'flow',
    titre: 'De la fleur à la nouvelle plante',
    consigne: 'Clique sur chaque étape de la reproduction sexuée.',
    steps: [
      { t: 'Fleur', sub: 'attire', d: 'Couleur, odeur et nectar attirent les pollinisateurs.' },
      { t: 'Pollinisation', sub: 'transport du pollen', d: 'Un insecte transporte le pollen des étamines d\'une fleur au stigmate d\'une autre.' },
      { t: 'Tube pollinique', sub: 'dans le style', d: 'Le pollen germe et son tube descend jusqu\'à l\'ovule.' },
      { t: 'Fécondation', sub: 'dans l\'ovule', d: 'Le gamète mâle fusionne avec le gamète femelle.' },
      { t: 'Graine et fruit', sub: 'ovule et ovaire', d: 'L\'ovule devient graine, l\'ovaire devient fruit.' },
      { t: 'Dispersion et germination', sub: 'colonisation', d: 'Les graines voyagent, puis germent quand les conditions sont favorables.' },
    ],
  },
  quiz: [
    { q: 'Les tubercules d\'un plant de pomme de terre donnent des plants…', o: ['génétiquement identiques à la plante mère', 'tous différents', 'stériles'], a: 0, e: 'Reproduction asexuée : on obtient un clone.', n: 'Asexuée' },
    { q: 'Quel organe de la fleur produit le pollen ?', o: ['Le pistil', 'L\'étamine', 'Le pétale'], a: 1, e: 'Les étamines produisent le pollen ; le pistil contient les ovules.', n: 'Fleur' },
    { q: 'Après la fécondation, l\'ovaire devient…', o: ['la graine', 'le fruit', 'le pollen'], a: 1, e: 'L\'ovaire devient le fruit, l\'ovule devient la graine.', n: 'Graine et fruit' },
    { q: 'Pourquoi le déclin des abeilles inquiète-t-il les agriculteurs ?', o: ['Beaucoup de cultures dépendent des insectes pour leur pollinisation', 'Les abeilles fabriquent le pollen', 'Les abeilles dispersent les graines par le vent'], a: 0, e: 'Sans pollinisateurs, moins de fleurs sont fécondées : moins de fruits et de graines.', n: 'Pollinisation' },
    { q: 'Un pollen léger, très abondant, avec des fleurs sans couleur vive, indique une pollinisation…', o: ['par les insectes', 'par le vent', 'par les oiseaux'], a: 1, e: 'Les plantes pollinisées par le vent, comme le riz ou le maïs, ont des fleurs discrètes et beaucoup de pollen.', n: 'Pollinisation' },
  ],
  game: {
    kind: 'classify',
    titre: 'Comment voyage-t-elle ?',
    consigne: 'Pour chaque description, retrouve l\'agent de pollinisation ou de dispersion.',
    cats: ['Animaux', 'Vent', 'Eau'],
    items: [
      ['Une fleur rouge vif, riche en nectar, visitée par des colibris.', 0, 'Couleur et nectar attirent les oiseaux.'],
      ['Des graines munies d\'aigrettes légères.', 1, 'Elles planent loin de la plante.'],
      ['Une noix de coco qui flotte jusqu\'à une autre île.', 2, 'Dispersion par l\'eau.'],
      ['Une cerise mangée par un merle.', 0, 'Les graines sont rejetées plus loin.'],
      ['Les épis de riz libèrent un pollen fin et abondant.', 1, 'Pollinisation par le vent.'],
      ['Des fruits de bardane qui s\'accrochent au pelage des moutons.', 0, 'Dispersion par les animaux.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : une fleur et son pollinisateur',
    duree: '30 minutes',
    contexte: `<p>Une orchidée de Madagascar possède un éperon (tube contenant le nectar) de près de 30 cm. En 1862, Darwin prédit l'existence d'un papillon à trompe aussi longue. Ce papillon de nuit, au corps lourd, à trompe de plus de 20 cm, a été découvert en 1903.</p>
<p class="note">Exemple historique, résumé pour l'entraînement.</p>`,
    questions: [
      'Pourquoi Darwin a-t-il prédit l\'existence d\'un tel papillon ?',
      'Expliquez comment le pollen est transporté.',
      'Expliquez la longueur de l\'éperon et de la trompe par la coévolution.',
    ],
    corrige: [
      'Le nectar est au fond d\'un éperon de 30 cm : seul un animal à trompe très longue peut l\'atteindre et polliniser la fleur.',
      'En enfonçant sa trompe pour boire le nectar, le papillon se frotte aux étamines ; le pollen collé sur sa tête est déposé sur le stigmate de la fleur suivante.',
      'Les orchidées à éperon un peu plus long forcent le papillon à s\'enfoncer davantage et sont mieux pollinisées : elles laissent plus de descendants. Les papillons à trompe plus longue boivent mieux. Les deux caractères ont été sélectionnés ensemble au fil des générations : coévolution.',
    ],
  },
  methode: {
    titre: 'Réussir les exercices sur la reproduction des plantes',
    etapes: [
      ['Schéma de la fleur', 'Coupe longitudinale avec sépales, pétales, étamines, stigmate, style, ovaire, ovule.'],
      ['Distingue les étapes', 'Pollinisation ≠ fécondation ; ovule → graine, ovaire → fruit.'],
      ['Raisonne en sélection', 'Évite « pour attirer » : explique que les caractères avantageux ont été sélectionnés.'],
    ],
  },
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 7 (p. 155-176)', ''],
    ['Annabac 2024 SVT (Hatier) : sujets 11, 12, 13 (p. 116-131)', ''],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021) : fiches 25 à 27 (p. 57-62)', ''],
  ],
};

const domestication = {
  id: 'svt-domestication',
  subject: 'svt',
  title: 'La domestication des plantes',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « Enjeux planétaires contemporains », partie « De la plante sauvage à la plante domestiquée » : la domestication des plantes.',
  duree: 'Environ 1 h 30',
  intro: `<p>Le riz, le maïs, le manioc que nous mangeons ne ressemblent plus à leurs ancêtres sauvages. Depuis environ 10 000 ans, l'humanité a sélectionné les plantes qui l'intéressaient, et leurs génomes ont changé.</p>
<p>Ce chapitre explique comment on est passé de la plante sauvage à la plante cultivée, des champs aux laboratoires, et quels en sont les enjeux pour la biodiversité.</p>`,
  sections: [
    {
      t: 'De la plante sauvage à la plante cultivée',
      html: `<p class="def">La <b>domestication</b> est la sélection, génération après génération, de plantes porteuses de caractères utiles à l'humain.</p>
<p>Depuis le début de l'agriculture, environ 10 000 ans avant notre ère, les agriculteurs ont gardé les graines des plants les plus intéressants : grains plus gros, épis qui ne se cassent pas à maturité (les graines restent sur la plante jusqu'à la récolte), meilleur goût, moins de toxines.</p>
<p>Le <b>maïs</b> descend d'une petite graminée du Mexique, la téosinte, aux épis minuscules. Le <b>manioc</b> cultivé contient moins de composés toxiques que ses parents sauvages.</p>
<p>C'est une <b>sélection artificielle</b> : elle fonctionne comme la sélection naturelle (chapitre 3), mais c'est l'humain qui choisit.</p>`,
      autrement: 'Pendant des milliers d\'années, les paysans ont gardé les graines des meilleurs plants pour les ressemer. Petit à petit, les plantes ont changé.',
    },
    {
      t: 'Croiser pour améliorer',
      html: `<p>Pour combiner les qualités de plusieurs variétés, on réalise des <b>croisements</b> entre lignées, puis on sélectionne les descendants : on obtient des <b>hybrides</b>, par exemple un riz à la fois productif et résistant à une maladie.</p>
<p>Ces techniques demandent beaucoup de générations. Aujourd'hui, l'étude du <b>génome</b> des plantes permet de repérer directement les plants porteurs des allèles intéressants, sans attendre plusieurs générations.</p>`,
      autrement: 'On marie deux variétés qui ont chacune une qualité, puis on garde les enfants qui ont les deux.',
    },
    {
      t: 'La transgenèse et les OGM',
      html: `<p class="def">La <b>transgenèse</b> consiste à introduire dans le génome d'une plante un gène venu d'un autre organisme. La plante obtenue est un <b>organisme génétiquement modifié</b> (OGM).</p>
<p>Étapes : identifier un gène intéressant chez un organisme donneur, l'isoler, l'intégrer dans une construction génétique (souvent portée par une bactérie), la multiplier, la transférer dans des cellules de la plante, sélectionner les cellules transformées, régénérer des plantes entières, puis les croiser pour obtenir des variétés commerciales.</p>
<p>Exemple : un maïs qui produit une protéine insecticide d'origine bactérienne.</p>
<p>On utilise ici, volontairement, le même mécanisme qu'un <b>transfert horizontal</b> naturel (chapitre 2).</p>`,
      autrement: 'La transgenèse, c\'est « copier-coller » un gène d\'une espèce dans une autre, au laboratoire.',
    },
    {
      t: 'Les conséquences de la domestication',
      html: `<ul><li><b>Perte de diversité génétique</b> : on cultive peu de variétés, très semblables. Une maladie peut alors détruire toute une récolte.</li>
<li><b>Dépendance</b> : beaucoup de plantes cultivées ne survivent plus sans l'humain (le maïs ne disperse plus ses graines seul).</li>
<li><b>Débats sur les OGM</b> : risques de dissémination de gènes vers des plantes sauvages, apparition d'insectes résistants, dépendance des agriculteurs aux semenciers ; mais aussi rendements et résistances.</li></ul>
<p>D'où l'importance de <b>conserver</b> les variétés anciennes et les espèces sauvages apparentées, réservoirs d'allèles pour l'avenir : banques de graines, cultures locales.</p>`,
      autrement: 'En ne cultivant que quelques variétés, on met « tous ses œufs dans le même panier ». Les variétés anciennes sont une réserve de gènes pour s\'adapter demain.',
    },
  ],
  chezNous: "Madagascar abrite plusieurs dizaines d'espèces de <b>caféiers sauvages</b> et un très grand nombre de variétés locales de <b>riz</b>. Ces plantes sont un réservoir d'allèles précieux pour créer des variétés résistantes aux maladies ou à la sécheresse : c'est pourquoi on cherche à les conserver.",
  defs: [
    ['Domestication', 'Sélection par l\'humain, sur de nombreuses générations, de plantes aux caractères utiles.'],
    ['Sélection artificielle', 'Choix par l\'humain des individus qui se reproduisent.'],
    ['Hybride', 'Descendant d\'un croisement entre deux variétés ou lignées différentes.'],
    ['Transgenèse', 'Introduction d\'un gène d\'un organisme dans le génome d\'un autre.'],
    ['OGM', 'Organisme dont le génome a été modifié par une technique de génie génétique.'],
    ['Variété ancienne', 'Variété locale, cultivée traditionnellement, souvent riche en diversité génétique.'],
  ],
  fiche: {
    essentiel: [
      'Domestication : sélection artificielle depuis environ 10 000 ans ; génomes modifiés.',
      'Caractères sélectionnés : gros grains, épis qui ne se cassent pas, moins de toxines.',
      'Croisements et hybrides ; aujourd\'hui sélection guidée par l\'étude du génome.',
      'Transgenèse : identifier, isoler, intégrer, multiplier, transférer, sélectionner, régénérer, croiser → OGM.',
      'Conséquences : perte de diversité, dépendance à l\'humain, débats sur les OGM ; conserver les variétés anciennes.',
    ],
    retenir: 'En choisissant les plantes qui le nourrissent, l\'humain a modifié leurs génomes, mais il a aussi réduit leur diversité, qu\'il faut aujourd\'hui préserver.',
    pieges: [
      'Toute plante cultivée n\'est pas un OGM : la sélection et les croisements ne sont pas de la transgenèse.',
      'Sélection artificielle et sélection naturelle reposent sur le même mécanisme : seul le « choix » diffère.',
    ],
  },
  mind: [
    { t: 'Domestication', items: ['10 000 ans', 'Sélection artificielle', 'Maïs, blé, riz'] },
    { t: 'Croisements', items: ['Hybrides', 'Étude du génome'] },
    { t: 'Transgenèse', items: ['Gène d\'intérêt', 'Bactérie vecteur', 'OGM'] },
    { t: 'Enjeux', items: ['Perte de diversité', 'Dépendance', 'Variétés anciennes', 'Banques de graines'] },
  ],
  schema: {
    kind: 'flow',
    titre: 'Obtenir une plante transgénique',
    consigne: 'Clique sur chaque étape de la transgenèse.',
    steps: [
      { t: 'Identifier', sub: 'le gène d\'intérêt', d: 'On repère chez un organisme donneur un gène utile (résistance à un insecte, à la sécheresse…).' },
      { t: 'Isoler et intégrer', sub: 'construction génétique', d: 'Le gène est isolé puis intégré dans une construction génétique, souvent portée par une bactérie.' },
      { t: 'Multiplier', sub: 'en bactéries', d: 'Les bactéries se divisent et multiplient la construction.' },
      { t: 'Transférer', sub: 'dans la plante', d: 'La construction est transférée dans des cellules de la plante.' },
      { t: 'Sélectionner et régénérer', sub: 'plantes entières', d: 'On garde les cellules transformées et on régénère des plantes entières.' },
      { t: 'Croiser', sub: 'variétés commerciales', d: 'Les plantes transgéniques sont croisées avec des variétés cultivées pour obtenir les variétés OGM vendues.' },
    ],
  },
  quiz: [
    { q: 'La domestication des plantes a commencé il y a environ…', o: ['100 ans', '10 000 ans', '1 million d\'années'], a: 1, e: 'Avec le début de l\'agriculture, environ 10 000 ans avant notre ère.', n: 'Domestication' },
    { q: 'Un épi qui ne se casse pas à maturité est intéressant car…', o: ['les graines restent sur la plante jusqu\'à la récolte', 'il pousse plus vite', 'il résiste aux insectes'], a: 0, e: 'Chez les plantes sauvages, l\'épi se brise pour disperser les graines ; les agriculteurs ont sélectionné l\'inverse.', n: 'Domestication' },
    { q: 'Un OGM est obtenu par…', o: ['sélection des meilleures graines', 'croisement de deux variétés', 'transgenèse'], a: 2, e: 'Seule la transgenèse (ou une autre technique de génie génétique) produit un OGM.', n: 'Transgenèse' },
    { q: 'Pourquoi conserver les variétés anciennes ?', o: ['Elles sont plus jolies', 'Elles sont un réservoir de diversité génétique', 'Elles poussent sans eau'], a: 1, e: 'Leurs allèles pourront servir à créer des variétés adaptées aux maladies ou au climat de demain.', n: 'Enjeux' },
    { q: 'La sélection artificielle ressemble à la sélection naturelle car…', o: ['dans les deux cas, certains individus se reproduisent plus que d\'autres', 'elles ont le même but', 'elles sont aussi rapides'], a: 0, e: 'Le mécanisme est le même ; dans la sélection artificielle, c\'est l\'humain qui choisit.', n: 'Domestication' },
  ],
  game: {
    kind: 'classify',
    titre: 'Sélection, croisement ou transgenèse ?',
    consigne: 'Retrouve la technique utilisée dans chaque situation.',
    cats: ['Sélection', 'Croisement', 'Transgenèse'],
    items: [
      ['Un paysan garde chaque année les graines des plus beaux plants de riz.', 0, 'Sélection artificielle, génération après génération.'],
      ['On croise une variété productive et une variété résistante, puis on garde les descendants qui ont les deux qualités.', 1, 'Croisement suivi de sélection : un hybride.'],
      ['On introduit dans le maïs un gène de bactérie qui produit un insecticide.', 2, 'Gène venu d\'une autre espèce : transgenèse.'],
      ['Les premiers agriculteurs gardent les épis qui ne se cassent pas.', 0, 'Sélection du caractère « épi solide ».'],
      ['On marie deux lignées de blé pour combiner qualité et rendement.', 1, 'Croisement.'],
      ['Une plante reçoit, au laboratoire, un gène de résistance à la sécheresse venu d\'une autre espèce.', 2, 'Transgenèse : la plante devient un OGM.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : du téosinte au maïs',
    duree: '30 minutes',
    contexte: `<div class="tbl"><table><thead><tr><th>Caractère</th><th>Téosinte (sauvage)</th><th>Maïs cultivé</th></tr></thead><tbody>
<tr><td>Nombre de grains par épi</td><td>5 à 12</td><td>300 à 1 000</td></tr>
<tr><td>Enveloppe des grains</td><td>Dure</td><td>Absente</td></tr>
<tr><td>Épi à maturité</td><td>Se casse, les grains tombent</td><td>Reste entier</td></tr>
<tr><td>Diversité génétique (indice)</td><td>100</td><td>≈ 60</td></tr></tbody></table></div>
<p class="note">Valeurs approximatives, pour l'entraînement.</p>`,
    questions: [
      'Comparez la téosinte et le maïs cultivé.',
      'Expliquez comment ces différences sont apparues.',
      'Pourquoi la diversité génétique du maïs est-elle plus faible ? Quel risque cela présente-t-il ?',
    ],
    corrige: [
      'Le maïs a beaucoup plus de grains, sans enveloppe dure, et son épi ne se casse pas. Sa diversité génétique est plus faible.',
      'Pendant des milliers d\'années, les agriculteurs ont ressemé les graines des plants aux caractères les plus utiles (plus de grains, grains faciles à manger, épis qui restent entiers). Les allèles responsables sont devenus fréquents : c\'est la sélection artificielle, ou domestication.',
      'En ne gardant que quelques plants à chaque génération, on a éliminé une partie des allèles. Une variété peu diverse est vulnérable : une maladie ou un changement de climat peut toucher tous les plants. Conserver la téosinte et les variétés anciennes garde un réservoir d\'allèles.',
    ],
  },
  methode: {
    titre: 'Réussir les exercices sur la domestication',
    etapes: [
      ['Compare caractère par caractère', 'Plante sauvage et cultivée, dans un tableau.'],
      ['Nomme la technique', 'Sélection, croisement ou transgenèse : ne les confonds pas.'],
      ['Pense aux deux faces', 'Gains (rendement) et risques (diversité, dépendance) : un bon exposé présente les deux.'],
    ],
  },
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 8 (p. 177-204) et méthode « Répondre à une problématique » (p. 201)', ''],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021) : fiches 28 à 30 (p. 63-68)', ''],
  ],
};

export default [orogenese, reproduction, domestication];
