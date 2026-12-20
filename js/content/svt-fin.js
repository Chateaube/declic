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
  duree: 'Environ 2 h',
  intro: `<p>Dans les Alpes, à plus de 3 000 m d'altitude, on trouve des roches qui se sont formées au fond d'un océan. Comment sont-elles arrivées là ?</p>
<p>Les continents gardent la trace d'océans qui se sont ouverts puis refermés, et de chaînes de montagnes aujourd'hui usées. Ce chapitre apprend à lire ces traces pour reconstituer un <b>cycle orogénique</b> : ouverture d'un océan, subduction, collision.</p>
<p>Ce chapitre n'a pas de sujet dans les anciennes annales : il était exclu de l'écrit. <b>En 2027, il peut tomber.</b></p>`,
  sections: [
    {
      t: 'Des chaînes de montagnes d\'âges différents',
      html: `<p>Sur une carte du monde, les continents montrent des <b>ceintures orogéniques</b> (anciennes chaînes de montagnes) d'âges très variés :</p>
<ul><li>des chaînes <b>récentes</b>, aux reliefs élevés : Alpes, Himalaya, Andes ;</li>
<li>des chaînes <b>anciennes</b>, très érodées, dont il ne reste que les racines : la chaîne hercynienne (Massif central, Bretagne, Vosges), formée il y a environ 300 millions d'années.</li></ul>
<p>Les zones les plus anciennes, au cœur des continents, sont des <b>boucliers</b> de plus d'un milliard d'années., comme le bouclier canadien ou une grande partie de l'Afrique.</p>`,
      autrement: 'Les continents sont des puzzles de vieilles montagnes. Les plus jeunes sont encore hautes, les plus vieilles ont été rabotées par l\'érosion pendant des centaines de millions d\'années.',
    },
    {
      t: 'Les traces d\'un océan disparu : les ophiolites',
      html: `<p class="def">Une <b>ophiolite</b> est un morceau de lithosphère océanique qui se retrouve sur un continent, charrié par-dessus lors de la fermeture d'un océan. Ce phénomène s'appelle l'<b>obduction</b>.</p>
<p>On la reconnaît à sa succession de roches, la même que sous les océans actuels, de haut en bas :</p>
<div class="steps four"><div>Sédiments<span>radiolarites, déposés au fond de l'océan</span></div><div>Basaltes en coussins<span>refroidis au contact de l'eau</span></div><div>Gabbros<span>magma refroidi lentement en profondeur</span></div><div>Péridotites<span>manteau</span></div></div>
<p>Le Chenaillet, dans les Alpes, est une ophiolite célèbre : il témoigne d'un océan alpin aujourd'hui disparu. La ligne qui marque la fermeture d'un océan, entre deux anciens continents, est une <b>suture</b>.</p>`,
      autrement: 'Une ophiolite, c\'est un morceau de fond d\'océan resté coincé sur un continent, comme un témoin d\'une mer disparue.',
    },
    {
      t: 'Les traces de l\'ouverture d\'un océan',
      html: `<p>Avant qu'un océan se forme, le continent s'étire et se fracture : c'est un <b>rift</b>, comme le rift est-africain aujourd'hui.</p>
<p>Quand l'océan s'ouvre, les bords du continent deviennent des <b>marges passives</b>. On y reconnaît :</p>
<ul><li>des <b>failles normales</b> qui découpent le continent en blocs basculés ;</li>
<li>des sédiments déposés pendant l'étirement, dont l'épaisseur varie en éventail contre les failles.</li></ul>
<p>Exemple classique : les deux rives de l'océan Atlantique (Europe et Afrique d'un côté, Amériques de l'autre) sont des marges passives, formées quand la Pangée s'est fragmentée.</p>`,
      autrement: 'Avant de se casser en deux, un continent s\'étire comme une pâte : il se fend en blocs qui basculent. Ces cicatrices restent sur les bords des continents.',
    },
    {
      t: 'Le scénario d\'un cycle orogénique',
      html: `<div class="steps four"><div>1. Rifting<span>le continent s'étire et se fracture</span></div><div>2. Océanisation<span>une dorsale crée de la lithosphère océanique</span></div><div>3. Subduction<span>l'océan plonge sous un continent et se referme</span></div><div>4. Collision<span>les deux continents se rencontrent : chaîne de montagnes</span></div></div>
<p>Pendant la subduction et la collision, des roches sont enfouies en profondeur et transformées (<b>métamorphisme</b>), puis certaines remontent. Une fois la chaîne formée, l'érosion l'use lentement.</p>
<p>La chronologie relative et absolue (chapitre 4) permet de dater chaque étape.</p>`,
      autrement: 'Un océan naît, vit et meurt : il s\'ouvre, puis il plonge sous un continent, et quand il a entièrement disparu, deux continents se cognent et une montagne se dresse.',
    },
  ],
  chezNous: "Le socle de Madagascar est très ancien : il garde la trace de chaînes de montagnes de plus de 500 millions d'années. L'île faisait partie du Gondwana ; elle s'est détachée de l'Afrique il y a environ 160 millions d'années, puis de l'Inde vers 90 millions d'années. Le canal du Mozambique et la côte Est sont donc les traces de ces ouvertures océaniques, comme les rives de l'Atlantique.",
  defs: [
    ['Ceinture orogénique', 'Zone d\'un continent correspondant à une ancienne chaîne de montagnes.'],
    ['Ophiolite', 'Fragment de lithosphère océanique charrié sur un continent.'],
    ['Obduction', 'Charriage de lithosphère océanique par-dessus un continent.'],
    ['Suture', 'Zone qui marque l\'emplacement d\'un océan refermé entre deux continents.'],
    ['Rift', 'Zone où un continent s\'étire et se fracture.'],
    ['Marge passive', 'Bord d\'un continent issu de l\'ouverture d\'un océan, découpé par des failles normales.'],
    ['Faille normale', 'Faille liée à un étirement.'],
    ['Cycle orogénique', 'Succession ouverture d\'un océan, subduction, collision, formation d\'une chaîne.'],
  ],
  fiche: {
    essentiel: [
      'Continents = mosaïque de chaînes d\'âges différents ; les anciennes sont érodées.',
      'Ophiolite : sédiments, basaltes en coussins, gabbros, péridotites = ancien océan (obduction).',
      'Suture : trace d\'un océan refermé.',
      'Rift et marges passives (failles normales, blocs basculés) = traces de l\'ouverture d\'un océan.',
      'Cycle : rifting → océanisation → subduction → collision → érosion.',
    ],
    retenir: 'Les roches des continents racontent la vie et la mort d\'océans anciens : ouverture, subduction, collision.',
    pieges: [
      'Obduction (l\'océan passe sur le continent) n\'est pas subduction (il passe dessous).',
      'Failles normales = étirement ; plis et failles inverses = compression.',
    ],
  },
  mind: [
    { t: 'Chaînes', items: ['Récentes : Alpes', 'Anciennes : hercynienne', 'Boucliers'] },
    { t: 'Océan disparu', items: ['Ophiolites', 'Obduction', 'Suture'] },
    { t: 'Ouverture', items: ['Rift', 'Marges passives', 'Failles normales'] },
    { t: 'Cycle', items: ['Rifting', 'Subduction', 'Collision', 'Érosion'] },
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
    { q: 'Une ophiolite est…', o: ['un fragment d\'ancien océan sur un continent', 'un volcan actif', 'un fossile marin'], a: 0, e: 'C\'est de la lithosphère océanique charriée sur un continent : la trace d\'un océan disparu.', n: 'Ophiolites' },
    { q: 'Dans une ophiolite, quelles roches trouve-t-on de haut en bas ?', o: ['Péridotites, gabbros, basaltes', 'Sédiments, basaltes, gabbros, péridotites', 'Granites, basaltes, sédiments'], a: 1, e: 'Même succession que sous les océans actuels : sédiments, basaltes en coussins, gabbros, péridotites.', n: 'Ophiolites' },
    { q: 'Des failles normales et des blocs basculés indiquent…', o: ['une compression', 'un étirement', 'une collision'], a: 1, e: 'Les failles normales traduisent un étirement : rift puis marge passive.', n: 'Ouverture' },
    { q: 'Quel est l\'ordre d\'un cycle orogénique ?', o: ['Collision, subduction, rifting', 'Rifting, océanisation, subduction, collision', 'Subduction, rifting, collision'], a: 1, e: 'Un océan s\'ouvre, puis se referme par subduction, et la collision forme une chaîne.', n: 'Cycle' },
    { q: 'La chaîne hercynienne a des reliefs faibles car…', o: ['elle est très ancienne et érodée', 'elle n\'a jamais été haute', 'elle est en formation'], a: 0, e: 'Formée il y a environ 300 millions d\'années, elle a été rabotée par l\'érosion.', n: 'Chaînes' },
  ],
  game: {
    kind: 'classify',
    titre: 'Ouverture ou fermeture ?',
    consigne: 'Chaque indice témoigne-t-il de l\'ouverture d\'un océan ou de sa fermeture ?',
    cats: ['Ouverture d\'un océan', 'Fermeture d\'un océan'],
    items: [
      ['Des failles normales et des blocs basculés.', 0, 'Étirement : rift puis marge passive.'],
      ['Une ophiolite au sommet d\'une montagne.', 1, 'Lithosphère océanique charriée lors de la fermeture.'],
      ['Un rift comme celui d\'Afrique de l\'Est.', 0, 'Le continent s\'étire et se fracture.'],
      ['Une suture entre deux anciens continents.', 1, 'Elle marque l\'océan refermé.'],
      ['Des sédiments en éventail contre des failles.', 0, 'Dépôts pendant l\'étirement.'],
      ['Des plis et des chevauchements.', 1, 'Compression liée à la collision.'],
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
  methode: {
    titre: 'Lire les traces d\'un cycle orogénique',
    etapes: [
      ['Identifie les roches', 'Péridotites + gabbros + basaltes = océan ; granites et gneiss = continent.'],
      ['Lis les déformations', 'Failles normales = étirement ; plis et chevauchements = compression.'],
      ['Raconte dans l\'ordre', 'Rifting, océanisation, subduction, collision, érosion. Date avec le chapitre 4.'],
    ],
  },
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 5 (p. 105-126) et méthode « Répondre à une problématique » (p. 123)', ''],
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
