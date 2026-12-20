// Terminale générale — Spécialité SVT — chapitres 5, 7 et 8 de Planète SVT. Enrichi le 20/12/2026 avec les cours, TP et fiches de l'enseignant de SVT.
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
  duree: 'Environ 3 h',
  intro: `<p>Une plante est fixée : comment peut-elle se reproduire avec un partenaire qu'elle ne rencontrera jamais, et coloniser de nouveaux milieux ?</p>
<p>Ce chapitre présente ses <b>deux modes de reproduction</b>, et montre que la plante, immobile, confie sa phase mobile au <b>pollen</b> puis aux <b>graines</b>, souvent grâce à des animaux avec lesquels elle a <b>coévolué</b>.</p>`,
  sections: [
    {
      t: 'La reproduction asexuée : des clones',
      html: `<div class="tbl"><table><thead><tr><th>Reproduction asexuée</th><th>Reproduction sexuée</th></tr></thead><tbody>
<tr><td>Un fragment de la plante (tige, tubercule, bouture) donne un nouvel individu, sans gamètes ni fécondation.</td><td>Fécondation entre un gamète mâle (apporté par le pollen) et un gamète femelle (dans l'ovule).</td></tr>
<tr><td>Descendants génétiquement identiques à la plante mère : un <b>clone</b>.</td><td>Descendants génétiquement différents : diversité.</td></tr>
<tr><td>Rapide, colonise vite un milieu favorable.</td><td>Permet de s'adapter à un milieu qui change.</td></tr></tbody></table></div>
<p>Exemples de <b>multiplication végétative</b> :</p>
<ul><li>le <b>tubercule</b> de pomme de terre est une tige souterraine gorgée de réserves ; ses « yeux » sont des bourgeons, qui donnent de nouvelles tiges ;</li>
<li>les <b>stolons</b> du fraisier, tiges rampantes qui s'enracinent ; les <b>rhizomes</b> (tiges souterraines), les <b>bulbes</b>, les <b>drageons</b> (pousses nées des racines) ;</li>
<li>l'humain l'utilise : <b>bouturage</b> (un fragment de tige de pélargonium, de misère ou de manioc s'enracine), <b>marcottage</b> (une tige enracinée avant d'être séparée), <b>culture in vitro</b> (une plante entière à partir de quelques cellules).</li></ul>
<p class="def">C'est possible car les cellules végétales sont <b>totipotentes</b> : des cellules peu différenciées (dans les bourgeons, les méristèmes) peuvent se multiplier sans limite et donner tous les types de cellules (racine, tige, feuille), donc une plante entière.</p>`,
      autrement: "Une plante peut se « photocopier » : un bout de tige ou un tubercule suffit à refaire une plante entière, identique à la première. C'est rapide, mais toutes les copies ont les mêmes forces… et les mêmes faiblesses.",
    },
    {
      t: 'La fleur, organe de la reproduction sexuée',
      html: `<p>La fleur porte ses pièces sur quatre cercles concentriques, les <b>verticilles</b>. De l'extérieur vers l'intérieur :</p>
<div class="steps four"><div>Sépales<span>protègent le bouton floral</span></div><div>Pétales<span>souvent colorés, attirent les pollinisateurs</span></div><div>Étamines<span>organes mâles : les anthères produisent le pollen</span></div><div>Pistil<span>organe femelle : stigmate, style, ovaire contenant les ovules</span></div></div>
<p>Le gamète femelle est dans l'<b>ovule</b>, lui-même dans l'<b>ovaire</b>. Le gamète mâle est apporté par le <b>grain de pollen</b>. Le <b>diagramme floral</b> résume l'organisation d'une fleur (nombre et position des pièces), comme on le trace après une dissection.</p>
<p>La plupart des fleurs portent à la fois étamines et pistil. Pourtant, la fécondation se fait le plus souvent entre plantes différentes de la même espèce : c'est la <b>fécondation croisée</b> (allogamie).</p>`,
      autrement: "Une fleur, c'est quatre cercles : deux de « décor » (sépales, pétales) et deux de « reproduction » (étamines mâles, pistil femelle). Le pollen doit voyager d'une fleur à une autre plante : c'est là que la plante a besoin d'aide.",
    },
    {
      t: 'La pollinisation : par le vent ou par les animaux',
      html: `<p class="def">La <b>pollinisation</b> est le transport du pollen des étamines jusqu'au stigmate d'une fleur de la même espèce. La plante étant fixée, elle dépend d'un agent extérieur.</p>
<div class="tbl"><table><thead><tr><th></th><th>Par le vent (anémogamie)</th><th>Par les insectes (entomogamie)</th></tr></thead><tbody>
<tr><td>Fleurs</td><td>Discrètes, sans odeur ni nectar ; étamines et stigmates pendants ou plumeux, bien exposés</td><td>Colorées, parfumées, avec du <b>nectar</b> : signaux visuels, olfactifs et nourriture</td></tr>
<tr><td>Pollen</td><td>Très abondant, petit, léger, lisse</td><td>Moins abondant, plus gros, souvent ornementé et collant</td></tr>
<tr><td>Exemples</td><td>Graminées (blé, maïs, riz), noisetier</td><td>La majorité des plantes à fleurs</td></tr></tbody></table></div>
<p>En TP, on mesure les grains de pollen au microscope (avec une échelle) : la taille et la forme du pollen renseignent sur le mode de pollinisation.</p>
<p>La pollinisation par les insectes est un <b>mutualisme</b> : l'insecte se nourrit (nectar, pollen), la plante est fécondée. Au fil du temps, ces relations se sont spécialisées : c'est la <b>coévolution</b>, l'évolution de deux espèces sous l'effet de leurs influences réciproques et de la sélection naturelle.</p>
<ul><li>L'<b>orchidée de Darwin</b>, à Madagascar, cache son nectar au fond d'un éperon de 30 cm. Darwin a prédit en 1862 l'existence d'un papillon à trompe aussi longue ; il a été découvert en 1903.</li>
<li>Les fleurs d'<b>Ophrys</b> imitent la forme et l'odeur d'une abeille femelle : les mâles tentent de s'accoupler et emportent le pollen.</li></ul>`,
      autrement: "Deux stratégies : la loterie (le vent, avec des tonnes de pollen léger lancé au hasard) ou le livreur (l'insecte, attiré par la couleur, l'odeur et le nectar, qui transporte peu de pollen mais va droit à une autre fleur de la même espèce).",
    },
    {
      t: 'La fécondation et les barrières à l\'autofécondation',
      html: `<p>Sur le stigmate, le grain de pollen germe : un <b>tube pollinique</b> descend dans le style jusqu'à l'ovule et y apporte les cellules reproductrices mâles. La fécondation a lieu dans l'ovule.</p>
<p>L'<b>autofécondation</b> (pollen et ovule de la même plante) est sûre, mais elle augmente l'homozygotie, donc l'expression d'allèles récessifs défavorables, et réduit la diversité. Beaucoup de plantes ont des mécanismes qui l'empêchent :</p>
<ul><li><b>barrières physiques</b> : la forme de la fleur éloigne le stigmate des anthères ;</li>
<li><b>maturités décalées</b> : les étamines et le pistil d'une même fleur ne sont pas mûrs en même temps ;</li>
<li><b>auto-incompatibilité génétique</b> : si le pollen porte un allèle du gène <b>S</b> identique à l'un de ceux du pistil, le tube pollinique ne se développe pas.</li></ul>
<p class="def">Ces mécanismes imposent la <b>fécondation croisée</b>, qui brasse les allèles et maintient la diversité génétique des populations.</p>`,
      autrement: "Se féconder soi-même, c'est facile mais c'est comme mélanger toujours les mêmes cartes. Beaucoup de fleurs l'interdisent : par leur forme, par leur calendrier, ou par une « serrure génétique » qui refuse leur propre pollen.",
    },
    {
      t: 'Des fruits et des graines',
      html: `<p>Après la fécondation :</p>
<ul><li>l'<b>ovule</b> devient la <b>graine</b> : elle contient l'<b>embryon</b>, des <b>réserves</b> et une enveloppe protectrice (tégument) ;</li>
<li>l'<b>ovaire</b> devient le <b>fruit</b>, qui contient les graines et aide à les disperser.</li></ul>
<p>La graine est une forme de <b>vie ralentie</b> : déshydratée, elle peut attendre des mois ou des années des conditions favorables.</p>
<p class="def">À la <b>germination</b>, la graine se réhydrate. L'embryon libère une hormone, l'<b>acide gibbérellique</b>, qui déclenche la production d'enzymes (amylase) : elles digèrent les réserves (amidon) en sucres qui nourrissent la plantule, jusqu'à ce que ses premières feuilles fassent la photosynthèse.</p>
<p>Les réserves sont variées : amidon (céréales, haricot), lipides (noix, arachide), protéines (soja).</p>`,
      autrement: "Une graine, c'est un bébé plante en hibernation, avec sa boîte à goûter. Quand l'eau revient, une hormone donne le signal : on ouvre la boîte (les réserves) et la plantule démarre.",
    },
    {
      t: 'Disperser les graines : la phase mobile',
      html: `<p>La plante est fixée, mais ses graines voyagent. La <b>dispersion</b> permet de coloniser de nouveaux milieux et limite la concurrence entre la plante mère et ses descendants. La forme des fruits et des graines est adaptée au mode de dispersion :</p>
<ul><li><b>le vent</b> : graines légères, munies d'ailes (érable), d'aigrettes (pissenlit) ;</li>
<li><b>l'eau</b> : fruits qui flottent, comme la noix de coco, d'une île à l'autre ;</li>
<li><b>les animaux</b> : fruits charnus et sucrés mangés, graines rejetées plus loin dans les excréments ; fruits à crochets accrochés aux poils ; graines riches en réserves cachées par des animaux qui en oublient une partie (écureuils et noisettes).</li></ul>
<p>La dispersion par les animaux est elle aussi souvent le fruit d'une <b>coévolution</b> : le fruit nourrit l'animal, l'animal transporte la graine.</p>`,
      autrement: "Ne pouvant pas marcher, la plante fait voyager ses enfants : en parachute, en bateau, ou en « taxi » animal qu'elle paie avec des fruits sucrés.",
    },
  ],
  chezNous: "La <b>vanille</b>, dont Madagascar est le premier producteur mondial, est une orchidée originaire du Mexique. Loin de ses pollinisateurs naturels, elle est pollinisée <b>à la main</b>, fleur par fleur, grâce à une technique mise au point en 1841 à La Réunion par Edmond Albius, un jeune esclave de 12 ans. Et l'orchidée de Darwin, l'exemple célèbre de coévolution, est une orchidée de Madagascar.",
  defs: [
    ['Reproduction asexuée', 'Production d\'un nouvel individu à partir d\'un fragment, sans gamètes ni fécondation : un clone.'],
    ['Totipotence', 'Capacité de cellules végétales à se multiplier et à donner tous les types de cellules, donc une plante entière.'],
    ['Tubercule', 'Organe de réserve souterrain (tige chez la pomme de terre), dont les bourgeons redonnent des plantes.'],
    ['Bouturage', 'Obtention d\'une plante entière à partir d\'un fragment de tige ou de feuille mis à raciner.'],
    ['Verticille', 'Cercle sur lequel sont disposées les pièces de même type d\'une fleur.'],
    ['Étamine', 'Organe mâle de la fleur, dont l\'anthère produit le pollen.'],
    ['Pistil', 'Organe femelle : stigmate, style et ovaire contenant les ovules.'],
    ['Pollinisation', 'Transport du pollen des étamines jusqu\'au stigmate d\'une fleur de la même espèce.'],
    ['Anémogamie / entomogamie', 'Pollinisation par le vent / par les insectes.'],
    ['Allogamie', 'Fécondation croisée, entre individus différents de la même espèce.'],
    ['Auto-incompatibilité', 'Rejet du pollen qui porte un allèle du gène S identique à l\'un de ceux du pistil.'],
    ['Coévolution', 'Évolution conjointe de deux espèces en interaction, sous l\'effet de leurs influences réciproques.'],
    ['Mutualisme', 'Relation à bénéfice réciproque entre deux espèces (ex. : fleur et pollinisateur).'],
    ['Tube pollinique', 'Tube formé par le grain de pollen, qui conduit les cellules reproductrices mâles jusqu\'à l\'ovule.'],
    ['Graine', 'Ovule fécondé, contenant un embryon, des réserves et un tégument.'],
    ['Fruit', 'Ovaire transformé après la fécondation, qui contient les graines.'],
    ['Dissémination', 'Dispersion des graines loin de la plante mère (vent, eau, animaux).'],
  ],
  fiche: {
    essentiel: [
      'Reproduction asexuée : clone ; tubercules, stolons, rhizomes, bulbes, bouturage ; possible grâce à la totipotence et à la croissance indéfinie.',
      'Fleur : 4 verticilles (sépales, pétales, étamines, pistil) ; diagramme floral.',
      'Pollinisation par le vent (pollen petit, abondant, lisse) ou par les insectes (pollen gros, ornementé ; fleurs colorées, odeur, nectar).',
      'Mutualisme et coévolution : orchidée de Darwin et son papillon, Ophrys.',
      'Fécondation croisée imposée par barrières physiques, maturités décalées, auto-incompatibilité (gène S) : diversité.',
      'Ovule → graine (embryon, réserves, tégument) ; ovaire → fruit. Germination : acide gibbérellique, amylase, mobilisation de l\'amidon.',
      'Dispersion des graines par le vent, l\'eau, les animaux : colonisation, phase mobile.',
    ],
    retenir: 'Fixée, la plante se reproduit en clones pour coloniser vite, et en sexué pour se diversifier ; sa phase mobile (pollen, graines) repose sur le vent, l\'eau et des animaux avec lesquels elle a coévolué.',
    pieges: [
      'La pollinisation (transport du pollen) n\'est pas la fécondation (fusion des gamètes).',
      'L\'ovule devient la graine, l\'ovaire devient le fruit : ne les inverse pas.',
      'Ne dis pas que la fleur « veut » attirer les insectes : les fleurs attractives ont été sélectionnées.',
    ],
  },
  mind: [
    { t: 'Asexuée', items: ['Clone', 'Tubercule, stolon, bouture', 'Totipotence'] },
    { t: 'Fleur', items: ['Sépales, pétales', 'Étamines, pollen', 'Pistil, ovules'] },
    { t: 'Pollinisation', items: ['Vent', 'Insectes, nectar', 'Coévolution'] },
    { t: 'Fécondation', items: ['Tube pollinique', 'Barrières à l\'autofécondation', 'Gène S'] },
    { t: 'Graines et fruits', items: ['Embryon, réserves', 'Germination, gibbérelline', 'Dispersion'] },
  ],
  interactifs: [
    { kind: 'legende', titre: 'Du pollen à la nouvelle plante', consigne: 'Place chaque étiquette dans la bonne case pour reconstituer le cycle.', w: 560, h: 330, titreSchema: 'La reproduction sexuée d\'une plante à fleurs',
      zones: [{ x: 8, y: 50, w: 266, h: 270, c: '#d64587', t: 'Dans la fleur' }, { x: 286, y: 50, w: 266, h: 270, c: '#2c9a52', t: 'Après la fécondation' }],
      nodes: [
        { id: 'et', x: 140, y: 100, w: 220, label: 'Étamines : pollen', fixe: true },
        { id: 'po', x: 140, y: 170, w: 220, label: 'Pollinisation' },
        { id: 'tu', x: 140, y: 240, w: 220, label: 'Tube pollinique' },
        { id: 'fe', x: 140, y: 300, w: 220, label: 'Fécondation dans l\'ovule' },
        { id: 'gr', x: 420, y: 100, w: 220, label: 'Ovule → graine' },
        { id: 'fr', x: 420, y: 170, w: 220, label: 'Ovaire → fruit' },
        { id: 'di', x: 420, y: 240, w: 220, label: 'Dispersion' },
        { id: 'ge', x: 420, y: 300, w: 220, label: 'Germination' },
      ],
      edges: [['et', 'po', 'etape'], ['po', 'tu', 'etape'], ['tu', 'fe', 'etape'], ['fe', 'gr', 'etape'], ['gr', 'fr', 'etape'], ['fr', 'di', 'etape'], ['di', 'ge', 'etape']],
      conclusion: "Le pollen est transporté jusqu'au stigmate (pollinisation), germe en tube pollinique, et la fécondation a lieu dans l'ovule. L'ovule devient graine, l'ovaire devient fruit ; les graines sont dispersées puis germent." },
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
    { q: 'Des pommes de terre issues des tubercules d\'une même plante sont…', o: ['génétiquement identiques entre elles', 'toutes différentes', 'des hybrides'], a: 0, e: 'Reproduction asexuée : elles forment un clone.', n: 'Asexuée' },
    { q: 'La reproduction asexuée des plantes repose sur…', o: ['la totipotence des cellules végétales', 'la méiose', 'la pollinisation'], a: 0, e: 'Des cellules peu différenciées peuvent redonner tous les types de cellules.', n: 'Asexuée' },
    { q: 'De l\'extérieur vers l\'intérieur, une fleur porte…', o: ['sépales, pétales, étamines, pistil', 'pétales, sépales, pistil, étamines', 'pistil, étamines, pétales, sépales'], a: 0, e: 'Quatre verticilles, le pistil au centre.', n: 'Fleur' },
    { q: 'Un pollen très abondant, petit et lisse, d\'une fleur sans pétales colorés, est probablement transporté par…', o: ['le vent', 'les abeilles', 'les oiseaux'], a: 0, e: 'Anémogamie : beaucoup de pollen léger, lancé au hasard.', n: 'Pollinisation' },
    { q: 'L\'orchidée de Darwin et le papillon à très longue trompe sont un exemple de…', o: ['coévolution', 'reproduction asexuée', 'auto-incompatibilité'], a: 0, e: 'Les deux espèces ont évolué sous l\'effet de leurs influences réciproques.', n: 'Pollinisation' },
    { q: 'L\'auto-incompatibilité empêche la fécondation quand…', o: ['le pollen porte un allèle S identique à l\'un de ceux du pistil', 'le pollen vient d\'une autre plante', 'il pleut'], a: 0, e: 'Le tube pollinique ne se développe pas : la fécondation croisée est imposée.', n: 'Fécondation' },
    { q: 'Après la fécondation, l\'ovaire devient…', o: ['le fruit', 'la graine', 'le pollen'], a: 0, e: 'L\'ovule devient la graine, l\'ovaire le fruit.', n: 'Graines et fruits' },
    { q: 'À la germination, l\'acide gibbérellique déclenche…', o: ['la digestion des réserves de la graine', 'la pollinisation', 'la photosynthèse'], a: 0, e: 'Il provoque la production d\'amylase, qui digère l\'amidon en sucres pour la plantule.', n: 'Graines et fruits' },
    { q: 'Un fruit à crochets est dispersé…', o: ['en s\'accrochant au pelage des animaux', 'par le vent', 'par l\'eau'], a: 0, e: 'Les crochets s\'accrochent aux poils : l\'animal transporte la graine.', n: 'Dispersion' },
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
  pasapas: {
    titre: 'Exercice pas à pas : par quoi est pollinisée cette fleur ?',
    duree: '30 minutes',
    sujet: `<p>On étudie deux plantes de la même région. Pour chacune, on a disséqué une fleur et mesuré 20 grains de pollen au microscope (après étalonnage de l'échelle).</p>
<div class="tbl"><table><thead><tr><th></th><th>Plante A</th><th>Plante B</th></tr></thead><tbody>
<tr><td>Fleur</td><td>Pétales absents ou minuscules, verts ; étamines pendantes hors de la fleur ; stigmates plumeux</td><td>Pétales jaunes vifs, odeur sucrée, nectar à la base des pétales ; étamines cachées dans la fleur</td></tr>
<tr><td>Diamètre moyen du pollen</td><td>25 µm</td><td>60 µm</td></tr>
<tr><td>Surface du pollen</td><td>Lisse et sèche</td><td>Hérissée de pointes, collante</td></tr>
<tr><td>Quantité de pollen par fleur</td><td>Très grande</td><td>Moyenne</td></tr></tbody></table></div>
<p><b>Déterminer le mode de pollinisation de chaque plante, et montrer que les caractères de la plante B traduisent une relation mutualiste.</b></p>
<p class="note">Données simplifiées, rédigées pour l'entraînement d'après le TP de la classe sur le pollen.</p>`,
    etapes: [
      ['1. Relever les caractères de la fleur', '7 min', 'Plante A : fleur discrète, sans attraction, étamines et stigmates exposés. Plante B : signaux visuels (couleur), olfactifs (odeur) et nourriture (nectar).'],
      ['2. Exploiter les mesures de pollen', '8 min', 'Plante A : pollen petit, lisse, très abondant, facile à emporter par le vent. Plante B : pollen gros, collant, à pointes, qui s\'accroche aux poils d\'un insecte.'],
      ['3. Conclure sur le mode de pollinisation', '5 min', 'Plante A : anémogamie (vent). Plante B : entomogamie (insectes).'],
      ['4. Le mutualisme', '10 min', 'L\'insecte attiré par la couleur et l\'odeur se nourrit de nectar (et de pollen) : il y gagne de la nourriture. En passant de fleur en fleur, il transporte le pollen : la plante y gagne une fécondation croisée efficace. Bénéfice réciproque : mutualisme, résultat d\'une coévolution. Attention au finalisme : ces caractères ont été sélectionnés, la plante ne les a pas « choisis ».'],
    ],
  },
  methode: {
    titre: 'Relier les caractères d\'une fleur à son mode de reproduction',
    etapes: [
      ['Disséquer et schématiser', 'Compte les pièces de chaque verticille et trace le diagramme floral.'],
      ['Mesurer avec une échelle', 'Étalonne la mesure au microscope (graduation connue) avant de mesurer le pollen ; fais une moyenne.'],
      ['Comparer', 'Vent : fleur discrète, pollen petit et abondant. Insectes : signaux d\'attraction, nectar, pollen gros et collant.'],
      ['Éviter le finalisme', 'Dis « ces caractères favorisent… » et non « la plante fait cela pour… ».'],
    ],
  },
  kholle: [
    "Compare reproduction asexuée et sexuée chez les plantes. Sur quelle propriété repose la reproduction asexuée ?",
    "Décris l'organisation d'une fleur.",
    "Compare pollinisation par le vent et par les insectes.",
    "Qu'est-ce que la coévolution ? Donne un exemple.",
    "Quels mécanismes empêchent l'autofécondation ? Quel est leur intérêt ?",
    "Que deviennent l'ovule et l'ovaire après la fécondation ? Comment la graine germe-t-elle ?",
    "Comment une plante fixée colonise-t-elle de nouveaux milieux ?",
  ],
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 7 (p. 155-176)', ''],
    ['Cours du chapitre 3, TP18 pollen et reproduction, protocoles de dissection florale et de mesure du pollen, fiche de mémorisation de l\'enseignant de SVT de l\'établissement (2025-2026)', ''],
    ['Annabac 2024 SVT (Hatier) : sujets 11, 12, 13 (p. 116-131)', ''],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021) : fiches 25 à 27 (p. 57-62)', ''],
  ],
};

const domestication = {
  id: 'svt-domestication',
  subject: 'svt',
  title: 'La domestication des plantes',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « Enjeux planétaires contemporains », partie « De la plante sauvage à la plante domestiquée » : la domestication des plantes.',
  duree: 'Environ 3 h',
  intro: `<p>Le maïs, le blé, le riz, la tomate ou le chou que nous mangeons ne poussent pas tels quels dans la nature : ils descendent de plantes sauvages, transformées par des milliers d'années de sélection humaine.</p>
<p>Ce chapitre montre comment l'humain a <b>domestiqué</b> les plantes, des premiers agriculteurs à l'édition du génome, quelles en sont les conséquences, et comment plantes et humains ont <b>évolué ensemble</b>.</p>`,
  sections: [
    {
      t: 'De la plante sauvage à la plante cultivée',
      html: `<p class="def">La <b>domestication</b> est la sélection par l'humain, génération après génération, de plantes porteuses de caractères qui lui sont utiles. L'ensemble des caractères qui distinguent une plante cultivée de son plus proche parent sauvage est le <b>syndrome de domestication</b>.</p>
<div class="tbl"><table><thead><tr><th>Caractère (céréales)</th><th>Plante sauvage</th><th>Plante domestiquée</th></tr></thead><tbody>
<tr><td>Égrenage</td><td>Spontané : les grains tombent à maturité</td><td>Les grains restent sur l'épi jusqu'à la récolte</td></tr>
<tr><td>Grains</td><td>Entourés d'une enveloppe dure</td><td>Nus, faciles à récupérer</td></tr>
<tr><td>Taille et nombre de grains</td><td>Petits, peu nombreux</td><td>Gros, nombreux</td></tr>
<tr><td>Germination</td><td>Étalée dans le temps</td><td>Rapide et simultanée après le semis</td></tr>
<tr><td>Défenses</td><td>Toxines, épines, goût amer</td><td>Atténuées</td></tr></tbody></table></div>
<p>L'agriculture est apparue il y a environ <b>10 000 ans</b>, indépendamment dans plusieurs régions du monde (Croissant fertile pour le blé, Chine pour le riz, Mexique pour le maïs). Elle a accompagné la <b>sédentarisation</b> des populations humaines.</p>
<p>Plusieurs de ces caractères seraient défavorables dans la nature : une plante qui ne disperse plus ses graines dépend de l'humain pour se reproduire.</p>`,
      autrement: "Les premiers agriculteurs gardaient pour semer les graines des plus beaux épis, ceux qui ne s'égrenaient pas avant la récolte. Génération après génération, la plante sauvage est devenue une plante « faite pour être cultivée ».",
    },
    {
      t: 'Un exemple : du téosinte au maïs',
      html: `<p>Le maïs a été domestiqué au <b>Mexique</b>, il y a environ 9 000 ans, à partir d'une graminée sauvage, le <b>téosinte</b>. Les plus anciens épis de maïs fossiles datent d'environ 6 000 ans avant notre ère.</p>
<div class="tbl"><table><thead><tr><th></th><th>Téosinte</th><th>Maïs</th></tr></thead><tbody>
<tr><td>Tige</td><td>Très ramifiée, nombreux petits épis</td><td>Une tige principale, peu d'épis, gros</td></tr>
<tr><td>Grains par épi</td><td>Une dizaine</td><td>Plusieurs centaines</td></tr>
<tr><td>Grains</td><td>Enfermés dans une enveloppe dure (glume) ; l'épi se désarticule à maturité</td><td>Nus ; ils restent sur l'épi</td></tr>
<tr><td>Amidon (en % de la masse sèche du grain)</td><td>Environ 60 %</td><td>Environ 75 %</td></tr></tbody></table></div>
<p class="def">Ces grandes différences reposent sur un <b>petit nombre de gènes majeurs</b>. Le gène <i>tga1</i> en est un : chez le maïs, une <b>mutation</b> qui change un seul acide aminé de la protéine réduit la glume, ce qui libère le grain. Un épi de maïs dans lequel on fait s'exprimer l'allèle du téosinte retrouve de grandes glumes. Un autre gène, <i>tb1</i>, explique la tige peu ramifiée.</p>
<p>En semant de préférence les grains des plantes porteuses de ces allèles, les humains ont augmenté leur <b>fréquence</b> au fil des générations : c'est une <b>sélection artificielle</b>, comme la sélection naturelle du chapitre sur les populations, mais orientée par l'humain.</p>`,
      autrement: "Le téosinte ressemble plus à une mauvaise herbe qu'à du maïs. Pourtant, quelques mutations dans quelques gènes, triées par les agriculteurs pendant des milliers d'années, ont suffi à le transformer.",
    },
    {
      t: 'Sélectionner et croiser : de l\'empirisme à la science',
      html: `<p><b>La sélection empirique (massale).</b> Pendant des millénaires, les agriculteurs choisissent, à la récolte ou au semis, les plantes aux caractères intéressants (taille des grains, nombre de grains, goût…). Ils croisent aussi des parents choisis pour cumuler leurs qualités. On obtient des <b>variétés paysannes</b> (variétés anciennes), adaptées à leur région et génétiquement <b>hétérogènes</b>. Les critères changent selon les lieux et les époques.</p>
<p><b>La sélection scientifique (XX<sup>e</sup> siècle).</b> Avec la génétique, on crée des <b>lignées pures</b> (individus homozygotes, tous identiques), puis on les croise :</p>
<ul><li>les <b>hybrides F1</b> de deux lignées pures sont homogènes et souvent très productifs (vigueur hybride), mais <b>hétérozygotes</b> : leurs descendants ne sont pas tous identiques, il faut racheter des semences chaque année ;</li>
<li>pour transférer un caractère (une résistance) dans une variété « élite », on fait des <b>rétrocroisements</b> successifs avec cette variété, pendant une dizaine de générations.</li></ul>
<p class="def">La <b>sélection assistée par marqueurs</b> (SAM) accélère ce travail : on repère dans l'ADN des <b>marqueurs moléculaires</b> situés près du gène recherché. On garde, dès le stade de la plantule et sans attendre que le caractère se voie, les seuls individus qui portent le bon fragment de chromosome.</p>`,
      autrement: "D'abord, on choisissait « à l'œil » les plus belles plantes. Puis on a appris la génétique : fabriquer des lignées pures, les croiser, et aujourd'hui lire directement dans l'ADN quelles jeunes plantes garder.",
    },
    {
      t: 'Transgenèse et édition du génome',
      html: `<p class="def">La <b>transgenèse</b> consiste à introduire dans le génome d'une plante un gène venu d'un autre organisme, parfois d'une autre espèce. La plante obtenue est un <b>organisme génétiquement modifié</b> (OGM).</p>
<p>Étapes : identifier un gène intéressant chez un organisme donneur, l'isoler, l'intégrer dans une construction génétique (souvent portée par une bactérie), la transférer dans des cellules de la plante, sélectionner les cellules transformées, régénérer des plantes entières (grâce à la totipotence), puis les croiser pour obtenir des variétés commerciales.</p>
<p>Exemples : un maïs qui produit une protéine insecticide d'origine bactérienne ; des plantes résistantes à un herbicide ou à une maladie. On utilise ici, volontairement, le même principe qu'un <b>transfert horizontal</b> naturel.</p>
<p><b>L'édition du génome (XXI<sup>e</sup> siècle) : CRISPR-Cas9.</b> Un <b>ARN guide</b>, complémentaire d'une séquence précise de l'ADN, conduit l'enzyme <b>Cas9</b> à cet endroit, où elle coupe l'ADN. En réparant la coupure, la cellule peut inactiver un gène, créer un nouvel allèle, ou intégrer une séquence fournie. La modification est <b>ciblée</b> et beaucoup plus rapide que les croisements.</p>`,
      autrement: "La transgenèse, c'est coller dans la plante une « page » venue d'un autre livre. CRISPR, ce sont des ciseaux guidés qui vont corriger un mot précis dans le livre de la plante elle-même.",
    },
    {
      t: 'Les conséquences de la domestication',
      html: `<ul><li><b>Des rendements plus élevés</b>, mais des variétés très productives qui ont des besoins accrus (eau, engrais, traitements) : la sélection s'est accompagnée d'une <b>intensification</b> de l'agriculture.</li>
<li><b>Un appauvrissement de la diversité génétique</b> : l'étude des génomes montre que les plantes cultivées ont perdu une grande partie des allèles de leurs ancêtres sauvages, et que l'on cultive peu de variétés, très semblables. Elles s'adaptent moins bien aux changements du milieu et sont plus vulnérables aux ravageurs et aux maladies : une maladie peut détruire toute une récolte.</li>
<li><b>Une dépendance</b> : beaucoup de plantes cultivées ne survivent plus sans l'humain (le maïs ne disperse plus ses graines seul).</li>
<li><b>Des débats sur les OGM</b> : risques de dissémination de transgènes vers des plantes sauvages, apparition d'insectes ou d'herbes résistants, dépendance des agriculteurs aux semenciers ; mais aussi rendements et résistances.</li></ul>
<p class="def">D'où l'importance de <b>conserver les ressources génétiques</b> : variétés anciennes, espèces sauvages apparentées, banques de graines. Elles sont des réservoirs d'allèles pour créer les variétés de demain (résistance à la sécheresse, aux maladies).</p>
<p>La domestication a aussi créé une forme de diversité : des centaines de variétés de choux, de tomates ou de riz descendent d'une même espèce sauvage.</p>`,
      autrement: "On a gagné en quantité, mais perdu en variété : des champs entiers de plantes presque identiques sont fragiles. Les variétés anciennes et les plantes sauvages sont l'« assurance » de l'agriculture.",
    },
    {
      t: 'Humains et plantes : une relation mutualiste',
      html: `<p class="def">Humains et plantes domestiquées entretiennent une relation <b>mutualiste</b> : l'humanité dépend des plantes cultivées pour son alimentation ; les plantes cultivées dépendent des humains pour leur survie, leur reproduction et la conquête de nouveaux milieux (le maïs est aujourd'hui cultivé sur tous les continents).</p>
<p>Cette relation a aussi fait évoluer le <b>génome humain</b> : c'est une <b>coévolution</b>.</p>
<ul><li>Le gène <i>AMY1</i> code l'<b>amylase salivaire</b>, qui digère l'amidon. Les populations dont l'alimentation est riche en amidon (céréales, tubercules) portent en moyenne <b>plus de copies</b> de ce gène : elles digèrent mieux l'amidon. Une alimentation riche en amidon a favorisé les individus porteurs de nombreuses copies.</li>
<li>Les gènes <i>FADS1</i> et <i>FADS2</i> codent des enzymes qui transforment les acides gras (oméga-3, oméga-6) apportés par les végétaux. Certains allèles sont devenus fréquents dans des populations à l'alimentation surtout végétale.</li></ul>`,
      autrement: "Nous avons transformé le maïs et le blé… et eux nous ont transformés en retour : les peuples qui mangent beaucoup d'amidon ont plus de copies du gène qui le digère. Chacun dépend de l'autre.",
    },
  ],
  chezNous: "Madagascar abrite plusieurs dizaines d'espèces de <b>caféiers sauvages</b> et un très grand nombre de variétés locales de <b>riz</b>. Ces plantes sont un réservoir d'allèles précieux pour créer des variétés résistantes aux maladies ou à la sécheresse : c'est pourquoi on cherche à les conserver.",
  defs: [
    ['Domestication', 'Sélection par l\'humain, sur de nombreuses générations, de plantes aux caractères utiles.'],
    ['Syndrome de domestication', 'Ensemble des caractères qui distinguent une plante cultivée de son plus proche parent sauvage.'],
    ['Sélection artificielle', 'Choix par l\'humain des individus qui se reproduisent ; augmente la fréquence des allèles recherchés.'],
    ['Téosinte', 'Graminée sauvage du Mexique, ancêtre du maïs.'],
    ['Variété paysanne (ancienne)', 'Variété locale issue de la sélection empirique, génétiquement hétérogène.'],
    ['Lignée pure', 'Ensemble d\'individus homozygotes, génétiquement identiques, qui donnent des descendants identiques.'],
    ['Hybride F1', 'Descendant du croisement de deux lignées pures : homogène, hétérozygote, souvent très productif.'],
    ['Rétrocroisement', 'Croisement répété d\'un hybride avec une lignée parentale pour y transférer un caractère.'],
    ['Sélection assistée par marqueurs', 'Sélection des individus d\'après des marqueurs d\'ADN proches du gène recherché, sans attendre le phénotype.'],
    ['Transgenèse', 'Introduction d\'un gène d\'un organisme dans le génome d\'un autre.'],
    ['OGM', 'Organisme dont le génome a été modifié par une technique de génie génétique.'],
    ['CRISPR-Cas9', 'Outil d\'édition du génome : un ARN guide conduit l\'enzyme Cas9 couper l\'ADN à un endroit précis.'],
    ['Ressources génétiques', 'Variétés anciennes, espèces sauvages apparentées, banques de graines : réservoirs d\'allèles.'],
    ['Coévolution humain-plantes', 'Évolution réciproque des génomes des humains et des plantes cultivées (ex. : copies du gène AMY1).'],
  ],
  fiche: {
    essentiel: [
      'Domestication depuis environ 10 000 ans, dans plusieurs régions ; syndrome de domestication : grains qui restent sur l\'épi, nus, gros, nombreux ; germination simultanée ; défenses atténuées.',
      'Maïs : téosinte du Mexique ; quelques gènes majeurs ; tga1 (une mutation, un acide aminé, glume réduite), tb1 (tige peu ramifiée).',
      'Sélection empirique → variétés paysannes hétérogènes ; sélection scientifique → lignées pures, hybrides F1, rétrocroisements ; SAM.',
      'Transgenèse (OGM) et édition du génome (CRISPR-Cas9, ARN guide, coupure ciblée).',
      'Conséquences : rendements, intensification, appauvrissement allélique, vulnérabilité ; conserver les ressources génétiques.',
      'Mutualisme humain-plantes et coévolution : AMY1 (amylase, copies), FADS1/2.',
    ],
    retenir: 'En sélectionnant pendant 10 000 ans quelques allèles utiles, l\'humain a transformé les plantes sauvages en plantes cultivées dépendantes de lui ; les plantes, en retour, ont modifié le génome humain.',
    pieges: [
      'Les hybrides F1 sont hétérozygotes : semer leurs graines ne redonne pas des plantes identiques.',
      'La sélection artificielle ne crée pas les mutations : elle trie celles qui existent.',
      'Transgenèse = gène d\'un autre organisme ; édition du génome = modification ciblée du génome de la plante elle-même (pas forcément d\'ADN étranger).',
    ],
  },
  mind: [
    { t: 'Domestication', items: ['10 000 ans', 'Syndrome de domestication', 'Sélection artificielle'] },
    { t: 'Maïs', items: ['Téosinte', 'tga1 : glume', 'tb1 : ramification'] },
    { t: 'Sélection', items: ['Empirique, variétés paysannes', 'Lignées pures, hybrides F1', 'Rétrocroisements, SAM'] },
    { t: 'Biotechnologies', items: ['Transgenèse, OGM', 'CRISPR-Cas9'] },
    { t: 'Conséquences', items: ['Rendements', 'Perte de diversité', 'Ressources génétiques'] },
    { t: 'Mutualisme', items: ['Dépendance réciproque', 'AMY1, FADS'] },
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
    { q: 'Le syndrome de domestication désigne…', o: ['l\'ensemble des caractères qui distinguent une plante cultivée de son ancêtre sauvage', 'une maladie des plantes cultivées', 'la perte de toutes les défenses'], a: 0, e: 'Grains qui restent sur l\'épi, nus, gros, germination simultanée…', n: 'Domestication' },
    { q: 'Chez une céréale sauvage, à maturité, les grains…', o: ['tombent spontanément', 'restent sur l\'épi', 'germent sur l\'épi'], a: 0, e: 'L\'égrenage spontané disperse les graines ; chez la plante domestiquée, ils restent jusqu\'à la récolte.', n: 'Domestication' },
    { q: 'L\'ancêtre sauvage du maïs est…', o: ['le téosinte', 'le blé', 'le sorgho'], a: 0, e: 'Une graminée du Mexique.', n: 'Maïs' },
    { q: 'Chez le maïs, une mutation du gène tga1 a pour effet…', o: ['une glume réduite, qui libère le grain', 'une tige très ramifiée', 'une floraison plus tardive'], a: 0, e: 'Un seul acide aminé change ; le grain devient accessible.', n: 'Maïs' },
    { q: 'Pourquoi faut-il racheter chaque année des semences d\'hybrides F1 ?', o: ['Ils sont hétérozygotes : leurs descendants ne sont pas homogènes', 'Leurs graines ne germent jamais', 'La loi l\'impose pour toutes les plantes'], a: 0, e: 'En F2, les allèles se séparent : les plantes sont différentes entre elles.', n: 'Sélection' },
    { q: 'La sélection assistée par marqueurs permet…', o: ['de garder les bons individus dès la plantule, d\'après leur ADN', 'de créer de nouveaux gènes', 'de se passer de croisements'], a: 0, e: 'On repère des marqueurs proches du gène recherché sans attendre le phénotype.', n: 'Sélection' },
    { q: 'Dans la technique CRISPR-Cas9, l\'ARN guide sert à…', o: ['conduire Cas9 à une séquence précise de l\'ADN', 'fabriquer une protéine', 'remplacer la méiose'], a: 0, e: 'Il est complémentaire de la séquence cible, où Cas9 coupe.', n: 'Biotechnologies' },
    { q: 'Une conséquence de la domestication est…', o: ['un appauvrissement de la diversité allélique', 'une augmentation de la diversité de chaque variété', 'la disparition des maladies'], a: 0, e: 'Peu de variétés, très semblables : plus vulnérables.', n: 'Conséquences' },
    { q: 'Les populations à l\'alimentation riche en amidon ont en moyenne…', o: ['plus de copies du gène AMY1', 'moins de copies du gène AMY1', 'pas de gène AMY1'], a: 0, e: 'Plus de copies, plus d\'amylase : un exemple de coévolution humain-plantes.', n: 'Mutualisme' },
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
  pasapas: {
    titre: 'Exercice pas à pas : comment le téosinte est-il devenu le maïs ?',
    duree: '45 minutes',
    sujet: `<p><b>Document 1.</b> Comparaison du téosinte et du maïs : tige très ramifiée contre une tige principale ; une dizaine de grains par épi contre plusieurs centaines ; grains enfermés dans une glume dure et épi qui se désarticule à maturité, contre grains nus restant sur l'épi ; amidon : 60 % contre 75 % de la masse sèche du grain.</p>
<p><b>Document 2.</b> Le gène <i>tga1</i>, sur le chromosome 4, est impliqué dans la formation de la glume. La comparaison de ses séquences (logiciel de traitement de séquences) montre que les allèles du maïs et du téosinte diffèrent par un nucléotide, qui change un seul acide aminé de la protéine.</p>
<p><b>Document 3.</b> Un maïs dans lequel on fait s'exprimer l'allèle <i>tga1</i> du téosinte produit des grains entourés de grandes glumes.</p>
<p><b>Expliquer comment la domestication a pu transformer le téosinte en maïs.</b></p>
<p class="note">Données simplifiées, d'après le TP19 de la classe.</p>`,
    etapes: [
      ['1. Document 1 : les caractères sélectionnés', '10 min', 'Je relève ce qui est utile à l\'humain : grains plus nombreux, plus riches en amidon, nus (pas de coque à casser), qui restent sur l\'épi jusqu\'à la récolte, sur une plante peu ramifiée plus facile à récolter. C\'est le syndrome de domestication.'],
      ['2. Document 2 : l\'origine génétique', '10 min', 'Je vois que les deux allèles de tga1 diffèrent par une mutation ponctuelle qui modifie un acide aminé. J\'en déduis qu\'une simple mutation de ce gène peut modifier la protéine et donc la formation de la glume.'],
      ['3. Document 3 : la preuve', '8 min', 'Avec l\'allèle du téosinte, le maïs retrouve de grandes glumes : c\'est bien l\'allèle du maïs qui est responsable des grains nus. Lien gène → caractère établi.'],
      ['4. Le rôle de l\'humain', '10 min', 'La mutation est apparue au hasard chez quelques plantes. Les agriculteurs ont semé de préférence les grains de ces plantes, plus faciles à récolter et à consommer : la fréquence de l\'allèle a augmenté au fil des générations. C\'est une sélection artificielle, répétée sur d\'autres gènes (ex. tb1 pour la ramification).'],
      ['5. Conclure', '7 min', 'Le maïs résulte de la sélection, pendant des milliers d\'années, d\'allèles de quelques gènes majeurs apparus par mutation chez le téosinte. Ouverture : cette sélection a réduit la diversité génétique, d\'où l\'intérêt de conserver le téosinte et les variétés anciennes.'],
    ],
  },
  methode: {
    titre: 'Expliquer la domestication d\'une plante',
    etapes: [
      ['Comparer', 'Tableau sauvage / cultivée : repère les caractères utiles à l\'humain (syndrome de domestication).'],
      ['Relier au génome', 'Une différence de séquence (mutation) → protéine modifiée → caractère modifié.'],
      ['Expliquer la sélection', 'La mutation apparaît au hasard ; l\'humain choisit les plantes porteuses ; la fréquence de l\'allèle augmente.'],
      ['Nuancer', 'Rendements contre perte de diversité ; intérêt des ressources génétiques.'],
    ],
  },
  kholle: [
    "Qu'est-ce que le syndrome de domestication ? Donne des exemples chez les céréales.",
    "Comment le téosinte est-il devenu le maïs ? Appuie-toi sur le gène tga1.",
    "Compare sélection empirique et sélection scientifique.",
    "Pourquoi les hybrides F1 sont-ils si utilisés, et quelle est leur limite ?",
    "Explique le principe de la transgenèse et celui de CRISPR-Cas9.",
    "Quelles sont les conséquences de la domestication sur la diversité génétique ? Comment y remédier ?",
    "En quoi la relation entre humains et plantes cultivées est-elle mutualiste et coévolutive ?",
  ],
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 8 (p. 177-204) et méthode « Répondre à une problématique » (p. 201)', ''],
    ['Cours du chapitre 4, TP19 domestication du maïs et fiche de mémorisation de l\'enseignant de SVT de l\'établissement (2025-2026)', ''],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021) : fiches 28 à 30 (p. 63-68)', ''],
  ],
};

export default [orogenese, reproduction, domestication];
