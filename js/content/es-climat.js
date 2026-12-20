// Terminale générale — Enseignement scientifique (tronc commun)
// Chapitre « La complexité du système climatique », thème « Science, climat et société ».
// Rédigé d'après le programme officiel (BO n° 25 du 22 juin 2023) et reformulé à partir
// des activités et TP de la classe (2024-2026). Chiffres : GIEC (AR6, 2021-2023).

export default {
  id: 'es-climat',
  subject: 'es',
  title: 'La complexité du système climatique',
  programme: "Programme d'enseignement scientifique de Terminale générale, thème « Science, climat et société » : la complexité du système climatique.",
  duree: 'Environ 2 h 30',
  intro: `<p>Il a fait froid ce matin : est-ce que le climat se refroidit ? Non, c'est la météo. Ce chapitre distingue météo et climat, montre comment on sait que la Terre se réchauffe et comment on reconstitue les climats du passé, puis explique le moteur du climat : le bilan d'énergie de la Terre, l'effet de serre, le cycle du carbone et les rétroactions qui amplifient ou freinent le réchauffement.</p>`,
  sections: [
    {
      t: 'Météo et climat',
      html: `<p>La <b>météorologie</b> étudie le temps qu'il fait sur quelques heures ou quelques jours, à partir de grandeurs mesurées par des stations et des satellites : température, pression, humidité (hygrométrie), précipitations, nébulosité, vent.</p>
<p class="def">Un <b>climat</b> est défini par les <b>moyennes</b> de ces grandeurs atmosphériques dans une région donnée, sur une longue période (au moins <b>30 ans</b>). La <b>climatologie</b> étudie les climats actuels, reconstitue les climats passés et construit des projections pour le futur.</p>
<p>Une journée froide ne contredit donc pas le réchauffement : on ne peut parler de changement climatique qu'en comparant des moyennes sur plusieurs décennies.</p>`,
      autrement: "La météo, c'est ton humeur du jour ; le climat, c'est ton caractère. Une mauvaise journée ne change pas ton caractère.",
    },
    {
      t: 'Des indicateurs sans équivoque',
      html: `<p>Plusieurs indicateurs, mesurés indépendamment, montrent le même réchauffement récent :</p>
<ul><li>la <b>température moyenne</b> à la surface du globe a augmenté d'environ <b>1,1 °C</b> entre 1850-1900 et 2011-2020 (GIEC), et le réchauffement s'accélère ;</li>
<li>le <b>niveau moyen de la mer</b> a monté d'environ <b>20 cm</b> depuis 1901, de plus en plus vite (près de 4 mm par an aujourd'hui) ;</li>
<li>la plupart des <b>glaciers</b> reculent et la banquise arctique diminue ;</li>
<li>des espèces se déplacent vers les pôles ou en altitude : la chenille processionnaire du pin a gagné le nord de la France.</li></ul>
<p>Ce réchauffement est beaucoup plus <b>rapide</b> que les variations naturelles passées : à la sortie de la dernière glaciation, la température a augmenté de quelques degrés en environ 10 000 ans, soit un rythme des dizaines de fois plus lent qu'aujourd'hui.</p>`,
      autrement: "Thermomètres, règles au bord de la mer, photos de glaciers, cartes d'insectes : des méthodes très différentes racontent toutes la même histoire.",
    },
    {
      t: 'Reconstituer les climats passés',
      html: `<p>Avant les thermomètres, on utilise des <b>archives climatiques</b> :</p>
<ul><li>les <b>carottes de glace</b> (Antarctique, Groenland) : la composition isotopique de la glace (δ¹⁸O, deutérium) renseigne sur la température ; les <b>bulles d'air</b> piégées donnent la teneur passée en CO₂ et en méthane, sur 800 000 ans ;</li>
<li>la <b>palynologie</b> : les grains de pollen, très résistants, se conservent dans les tourbières et les lacs. Leur identification et leur comptage dans une carotte révèlent la végétation passée, donc le climat (forêt de chênes : climat tempéré ; steppe à graminées et bouleaux nains : climat froid).</li></ul>
<p>Ces archives montrent une alternance de <b>périodes glaciaires</b> et <b>interglaciaires</b>, environ tous les 100 000 ans au cours du dernier million d'années, et des variations du CO₂ parallèles à celles de la température.</p>`,
      autrement: "La glace est une boîte d'archives : chaque couche est une année, avec un peu d'air de l'époque enfermé dedans. Les pollens sont des photos de la végétation passée.",
    },
    {
      t: "Le bilan radiatif et l'effet de serre",
      html: `<p>La Terre reçoit en moyenne <b>341 W/m²</b> du Soleil. Environ 30 % est réfléchi (<b>albédo</b> ≈ 0,3, soit ≈ 102 W/m²). Le reste (≈ 239 W/m²) est absorbé, puis la Terre réémet de l'énergie sous forme d'<b>infrarouges</b>.</p>
<p class="def">La température moyenne résulte d'un <b>équilibre</b> entre l'énergie absorbée et l'énergie réémise vers l'espace : c'est le <b>bilan radiatif</b>. Un déséquilibre de ce bilan est un <b>forçage radiatif</b> : positif, la Terre se réchauffe ; négatif, elle se refroidit.</p>
<p>Les <b>gaz à effet de serre</b> (vapeur d'eau, CO₂, méthane CH₄, protoxyde d'azote N₂O) absorbent une partie des infrarouges émis par la surface et en renvoient vers le sol : c'est l'<b>effet de serre</b>. Sans lui, la température moyenne serait d'environ −18 °C au lieu de +15 °C.</p>
<p>Depuis la révolution industrielle, les activités humaines ont augmenté la teneur en GES (CO₂ : de 280 à plus de 420 ppm). L'atmosphère retient davantage d'infrarouges : le forçage radiatif est <b>positif</b> et la température augmente jusqu'à un nouvel équilibre.</p>`,
      autrement: "La Terre, c'est comme une baignoire qui se remplit (énergie du Soleil) et se vide (infrarouges). Les gaz à effet de serre bouchent un peu le trou d'évacuation : le niveau monte.",
    },
    {
      t: 'Le cycle du carbone',
      html: `<p>Le carbone circule entre plusieurs <b>réservoirs</b> : atmosphère (CO₂), océans (CO₂ dissous, ions carbonates), biosphère (matière organique des êtres vivants et des sols), et roches (calcaires, combustibles fossiles), de loin le plus grand réservoir.</p>
<ul><li>Échanges <b>rapides</b> : photosynthèse et respiration, dissolution du CO₂ dans les océans et dégazage.</li>
<li>Échanges <b>lents</b> : formation des calcaires et des combustibles fossiles, volcanisme, altération des roches.</li></ul>
<p>En brûlant les combustibles fossiles, l'être humain émet environ <b>37 milliards de tonnes de CO₂ par an</b>, et la déforestation en ajoute. Environ la moitié de ces émissions est absorbée par les océans et la végétation (<b>puits de carbone</b>) ; le reste s'accumule dans l'atmosphère. Le CO₂ dissous rend les océans plus acides (<b>acidification</b>), ce qui gêne les coraux et les coquillages.</p>`,
      autrement: "Le carbone est un voyageur : il passe de l'air aux plantes, des plantes aux sols, de l'eau aux coquillages. Le charbon et le pétrole étaient ses maisons de très longue durée ; nous l'en faisons sortir d'un coup.",
    },
    {
      t: 'Rétroactions : amplifier ou freiner',
      html: `<p>Une <b>rétroaction</b> est l'action en retour d'un effet sur sa propre cause. Elle est <b>positive</b> si elle amplifie le réchauffement, <b>négative</b> si elle le modère.</p>
<ul><li><b>Albédo des glaces</b> (positive) : la glace fond → surfaces plus sombres (mer, sol) → moins d'énergie réfléchie → plus de réchauffement → plus de fonte. La glace a un albédo d'environ 0,6, la mer 0,1 à 0,4 selon l'angle du Soleil.</li>
<li><b>Vapeur d'eau</b> (positive) : un air plus chaud contient plus de vapeur d'eau, qui est un gaz à effet de serre.</li>
<li><b>Permafrost</b> (positive) : ce sol gelé contient environ deux fois plus de carbone que l'atmosphère ; en dégelant, il libère CO₂ et méthane.</li>
<li><b>Océan</b> : il absorbe plus de 90 % de l'excès d'énergie et une partie du CO₂. Il <b>amortit</b> le réchauffement à court terme, mais cette énergie stockée rend le changement durable pour des siècles.</li>
<li><b>Végétation</b> (négative) : la photosynthèse absorbe du CO₂ ; mais la déforestation supprime ce puits et libère du carbone.</li></ul>
<p class="def">Le niveau de la mer monte surtout pour deux raisons : la <b>dilatation thermique</b> de l'eau qui se réchauffe et la fonte des <b>glaces continentales</b> (glaciers, calottes). La fonte de la <b>banquise</b>, déjà flottante, ne fait presque pas monter la mer.</p>`,
      autrement: "Une rétroaction positive, c'est une boule de neige qui grossit en roulant. Une rétroaction négative, c'est un frein. Le climat a les deux, mais aujourd'hui les boules de neige l'emportent.",
    },
  ],
  chezNous: "À Madagascar aussi, le changement climatique se mesure : la mer qui monte et l'érosion menacent les côtes basses, comme à Toamasina, et avec le réchauffement de l'océan Indien, la part des <b>cyclones les plus intenses</b> augmente (GIEC). Les <b>forêts</b> de l'Est sont un puits de carbone : la déforestation par le feu (tavy) supprime ce puits et rejette du CO₂.",
  defs: [
    ['Climat', "Moyennes des grandeurs atmosphériques d'une région sur au moins 30 ans."],
    ['Archive climatique', "Trace naturelle qui enregistre le climat passé : glace, pollens, sédiments."],
    ['Palynologie', "Étude des pollens fossiles pour reconstituer la végétation et le climat passés."],
    ['Albédo', "Part de l'énergie solaire reçue qui est réfléchie (entre 0 et 1)."],
    ['Bilan radiatif', "Différence entre l'énergie absorbée et l'énergie réémise par la Terre."],
    ['Forçage radiatif', "Déséquilibre du bilan radiatif ; positif, il réchauffe la Terre."],
    ['Effet de serre', "Absorption et réémission vers le sol des infrarouges par certains gaz de l'atmosphère."],
    ['Puits de carbone', "Réservoir qui absorbe plus de carbone qu'il n'en rejette (océans, forêts, sols)."],
    ['Rétroaction', "Action en retour d'un effet sur sa cause ; positive : amplifie, négative : modère."],
    ['Dilatation thermique', "Augmentation du volume de l'eau quand sa température augmente."],
  ],
  fiche: {
    essentiel: [
      "Climat = moyennes sur ≥ 30 ans ; météo = quelques jours.",
      "Indicateurs : ≈ +1,1 °C depuis 1850-1900, mer +20 cm depuis 1901, glaciers en recul, espèces qui se déplacent.",
      "Archives : glaces (δ¹⁸O, bulles de CO₂) et pollens (palynologie) ; cycles glaciaires ≈ 100 000 ans.",
      "Bilan : 341 W/m² reçus, ≈ 30 % réfléchis (albédo 0,3), le reste réémis en infrarouges.",
      "Effet de serre : sans lui ≈ −18 °C ; GES : H₂O, CO₂, CH₄, N₂O ; CO₂ : 280 → plus de 420 ppm.",
      "Cycle du carbone : réservoirs atmosphère, océans, biosphère, roches ; ≈ 37 Gt de CO₂/an émis, la moitié absorbée.",
      "Rétroactions positives : albédo des glaces, vapeur d'eau, permafrost ; amortisseurs : océan (à court terme), végétation.",
      "Mer qui monte : dilatation thermique + glaces continentales (pas la banquise).",
    ],
    retenir: "Le climat dépend de l'équilibre entre l'énergie reçue et l'énergie réémise. En ajoutant des gaz à effet de serre, l'être humain déséquilibre ce bilan, et des rétroactions amplifient le réchauffement.",
    pieges: [
      "Une journée froide ne contredit pas le réchauffement : on compare des moyennes sur 30 ans.",
      "La fonte de la banquise ne fait presque pas monter la mer : c'est la glace continentale qui compte.",
      "Rétroaction « positive » ne veut pas dire « bonne » : elle amplifie le phénomène.",
    ],
  },
  mind: [
    { t: 'Climat', items: ['≥ 30 ans', 'Grandeurs atmosphériques', 'Météo ≠ climat'] },
    { t: 'Indicateurs', items: ['+1,1 °C', 'Mer +20 cm', 'Glaciers', 'Espèces'] },
    { t: 'Passé', items: ['Carottes de glace', 'Pollens', 'Glaciaire / interglaciaire'] },
    { t: 'Énergie', items: ['341 W/m²', 'Albédo 0,3', 'Effet de serre', 'Forçage radiatif'] },
    { t: 'Carbone', items: ['Réservoirs', 'Flux rapides et lents', '37 Gt CO₂/an', 'Acidification'] },
    { t: 'Rétroactions', items: ['Albédo', 'Vapeur d\'eau', 'Permafrost', 'Océan, végétation'] },
  ],
  interactifs: [
    { kind: 'graphe', titre: 'Lire un graphique : le CO₂ mesuré à Hawaï', consigne: "Teneur moyenne annuelle en CO₂ de l'atmosphère, mesurée à l'observatoire de Mauna Loa.", xlabel: 'Année', ylabel: 'CO₂ (ppm)', yunit: 'ppm', ymin: 300, ymax: 440, series: [{ nom: 'CO₂ atmosphérique', col: '#2c9a52', pts: [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414], [2024, 424]] }],
      questions: [{ q: 'Quelle était la teneur en CO₂ en 2000 ?', type: 'num', rep: 370, tol: 3, unit: 'ppm', e: 'On lit environ 370 ppm.' }, { q: 'De combien a-t-elle augmenté entre 1960 et 2020 ?', type: 'num', rep: 97, tol: 4, unit: 'ppm', e: '414 − 317 ≈ 97 ppm.' }, { q: 'Compare la hausse entre 1960 et 1970, puis entre 2010 et 2020. Que conclus-tu ?', type: 'qcm', o: ["La hausse s'accélère : environ 9 ppm par décennie au début, 24 ppm à la fin", 'La hausse ralentit', 'La teneur est stable'], a: 0, e: "Les émissions humaines ont augmenté : le CO₂ s'accumule de plus en plus vite." }], source: 'Valeurs arrondies d\'après les mesures de la NOAA (Mauna Loa).' },
    { kind: 'bilan', titre: 'Le thermostat de la Terre', consigne: "Fais varier l'albédo et l'effet de serre, et observe la température d'équilibre." },
  ],
  schema: {
    kind: 'flow',
    titre: "La boucle de rétroaction de l'albédo",
    consigne: "Clique sur chaque étape : la boucle revient à son point de départ.",
    steps: [
      { t: 'Plus de GES', sub: 'forçage positif', d: "Les émissions humaines renforcent l'effet de serre." },
      { t: 'Réchauffement', sub: 'température ↑', d: "La température moyenne augmente." },
      { t: 'Fonte des glaces', sub: 'surface blanche ↓', d: "Banquise et glaciers reculent." },
      { t: 'Albédo ↓', sub: 'surfaces sombres', d: "La mer et le sol, plus sombres, réfléchissent moins l'énergie solaire." },
      { t: 'Énergie absorbée ↑', sub: 'forçage renforcé', d: "La Terre absorbe davantage d'énergie." },
      { t: 'Encore plus chaud', sub: 'la boucle repart', d: "Le réchauffement s'amplifie : c'est une rétroaction positive." },
    ],
  },
  quiz: [
    { q: "Un climat se définit sur une période d'au moins…", o: ['30 ans', '1 an', '10 jours'], a: 0, e: "Ce sont des moyennes sur au moins 30 ans.", n: 'Météo et climat' },
    { q: "Depuis 1850-1900, la température moyenne à la surface du globe a augmenté d'environ…", o: ['1,1 °C', '0,1 °C', '5 °C'], a: 0, e: "Environ 1,1 °C sur 2011-2020 selon le GIEC, et le réchauffement continue.", n: 'Indicateurs' },
    { q: "Les bulles d'air piégées dans la glace renseignent sur…", o: ["la teneur passée en CO₂ et en méthane", "la vitesse des vents", "la végétation passée"], a: 0, e: "C'est de l'air de l'époque, enfermé dans la glace.", n: 'Climats passés' },
    { q: "Dans une carotte de tourbe, une hausse des pollens de chêne indique…", o: ['un climat plus tempéré', 'un climat plus froid', 'une éruption volcanique'], a: 0, e: "Le chêne demande un climat tempéré ; bouleaux nains et graminées indiquent le froid.", n: 'Climats passés' },
    { q: "L'albédo moyen de la Terre est d'environ…", o: ['0,3', '0,9', '0,05'], a: 0, e: "Environ 30 % de l'énergie solaire est réfléchie.", n: 'Bilan radiatif' },
    { q: "Un forçage radiatif positif signifie que…", o: ["la Terre absorbe plus d'énergie qu'elle n'en réémet", "la Terre réémet plus qu'elle n'absorbe", "le Soleil émet moins d'énergie"], a: 0, e: "La température augmente jusqu'à un nouvel équilibre.", n: 'Bilan radiatif' },
    { q: "La fonte de la banquise fait-elle monter le niveau de la mer ?", o: ["Presque pas, car elle flotte déjà", "Oui, autant que les glaciers", "Oui, plus que les glaciers"], a: 0, e: "Ce sont la dilatation thermique et la fonte des glaces continentales qui font monter la mer.", n: 'Niveau marin' },
    { q: "La fonte du permafrost est une rétroaction positive car…", o: ["elle libère du CO₂ et du méthane", "elle augmente l'albédo", "elle refroidit les océans"], a: 0, e: "Ces gaz renforcent l'effet de serre, ce qui accélère encore le dégel.", n: 'Rétroactions' },
  ],
  game: {
    kind: 'classify',
    titre: 'Amplifie ou freine ?',
    consigne: "Classe chaque phénomène selon son effet sur le réchauffement.",
    cats: ['Amplifie le réchauffement', 'Freine le réchauffement'],
    items: [
      ["La banquise arctique fond et laisse place à l'océan sombre.", 0, "Baisse de l'albédo : plus d'énergie absorbée."],
      ["L'air plus chaud contient plus de vapeur d'eau.", 0, "La vapeur d'eau est un gaz à effet de serre."],
      ["Le permafrost dégèle et libère du méthane.", 0, "Le méthane est un puissant gaz à effet de serre."],
      ["Les forêts absorbent du CO₂ par photosynthèse.", 1, "Puits de carbone."],
      ["L'océan dissout une partie du CO₂ émis.", 1, "Puits de carbone, mais au prix de l'acidification."],
      ["Des algues rouges assombrissent la neige des glaciers.", 0, "La neige rouge réfléchit moins : elle fond plus vite."],
      ["Des forêts tropicales sont brûlées pour cultiver.", 0, "Le puits disparaît et le carbone du bois est rejeté."],
      ["Une grande éruption envoie des particules qui réfléchissent la lumière.", 1, "Refroidissement temporaire, sur un à deux ans."],
    ],
  },
  bac: {
    titre: "Exercice type bac : pourquoi la mer monte-t-elle ?",
    duree: '45 minutes',
    contexte: `<p>On chauffe 200 g d'eau dans un récipient fermé surmonté d'un tube gradué.</p>
<div class="tbl"><table><thead><tr><th>Température (°C)</th><th>20</th><th>30</th><th>40</th><th>50</th><th>60</th></tr></thead><tbody>
<tr><td>Volume (mL)</td><td>200,0</td><td>200,5</td><td>201,2</td><td>202,1</td><td>203,1</td></tr></tbody></table></div>
<p>Dans l'océan, seule la couche supérieure, d'environ 1 000 m d'épaisseur, se réchauffe. Son coefficient de dilatation vaut environ 2,6 × 10⁻⁴ par °C : une couche d'épaisseur h qui se réchauffe de ΔT s'épaissit de h × 2,6 × 10⁻⁴ × ΔT.</p>
<p>Dans un deuxième montage, un glaçon posé sur une pierre (glace continentale) et un glaçon flottant (banquise) fondent dans deux récipients identiques.</p>
<p class="note">Données simplifiées pour l'entraînement.</p>`,
    questions: [
      "Calculez la masse volumique de l'eau à 20 °C et à 60 °C (en g/mL). Que constatez-vous ?",
      "Calculez l'élévation du niveau de la mer due à un réchauffement de 0,6 °C de la couche superficielle.",
      "Prévoyez le résultat du deuxième montage et justifiez.",
      "Expliquez pourquoi l'océan amortit le réchauffement à court terme mais le rend durable.",
    ],
    corrige: [
      "À 20 °C : 200 / 200,0 = 1,000 g/mL ; à 60 °C : 200 / 203,1 ≈ 0,985 g/mL. La masse volumique diminue : à masse égale, l'eau chaude occupe plus de volume. C'est la dilatation thermique.",
      "1 000 × 2,6 × 10⁻⁴ × 0,6 ≈ 0,16 m, soit environ 16 cm.",
      "Le niveau monte dans le récipient où le glaçon était posé sur la pierre : cette eau s'ajoute à l'eau liquide. Le glaçon flottant déplaçait déjà un volume d'eau égal à sa masse : sa fonte ne change presque pas le niveau. La fonte des glaces continentales fait monter la mer, pas celle de la banquise.",
      "Grâce à sa grande capacité thermique, l'océan stocke la plus grande partie de l'excès d'énergie : l'atmosphère se réchauffe moins vite. Mais cette énergie restera stockée et sera restituée pendant des siècles, et l'océan continue de se dilater : le changement est durable.",
    ],
  },
  methode: {
    titre: 'Construire une boucle de rétroaction',
    etapes: [
      ['Partir de la cause', "Écris le point de départ : « hausse de la température »."],
      ['Enchaîner les effets', "Relie chaque étape par une flèche avec ↑ ou ↓ : fonte des glaces ↑, albédo ↓, énergie absorbée ↑…"],
      ['Revenir au départ', "La dernière flèche doit revenir sur la température : la boucle est fermée."],
      ['Conclure', "Positive si elle amplifie la cause, négative si elle la freine."],
    ],
  },
  ressources: [
    ['Les « bandes du réchauffement » (show your stripes)', 'https://showyourstripes.info/b/globe'],
    ['Vidéo Lumni : vers un monde sans glaciers', 'https://www.lumni.fr/video/vers-un-monde-sans-glaciers'],
    ["Vidéo proposée en cours : l'acidification des océans", 'https://www.youtube.com/watch?v=QA-tldY0qOQ'],
    ['Vidéo proposée en cours : pollens et paysages anciens', 'https://www.youtube.com/watch?v=J4VCmQjICM0'],
    ["Programme d'enseignement scientifique de Terminale générale (BO n° 25 du 22 juin 2023)", 'https://www.education.gouv.fr/bo/2023/Hebdo25/MENE2312807A'],
    ["GIEC, sixième rapport d'évaluation, résumé pour les décideurs (2021-2023)", 'https://www.ipcc.ch/report/ar6/syr/'],
    ["Activités et TP d'enseignement scientifique de la classe (2024-2026)", ''],
  ],
};
