// Terminale générale — Enseignement scientifique (tronc commun)
// Chapitre « L'atmosphère terrestre et la vie », thème « Science, climat et société ».
// Rédigé d'après le programme officiel (BO n° 25 du 22 juin 2023) et reformulé à partir
// des activités de la classe (2025-2026). Valeurs des spectres simplifiées.

export default {
  id: 'es-atmosphere',
  subject: 'es',
  title: "L'atmosphère terrestre et la vie",
  programme: "Programme d'enseignement scientifique de Terminale générale, thème « Science, climat et société » : l'atmosphère terrestre et la vie.",
  duree: 'Environ 2 h',
  intro: `<p>L'air que tu respires contient 21 % de dioxygène. Il n'en a pas toujours été ainsi : l'atmosphère de la jeune Terre n'en contenait pas du tout. Ce chapitre raconte comment l'atmosphère et les océans se sont formés, comment des êtres vivants microscopiques ont rempli l'air de dioxygène, et pourquoi la couche d'ozone a permis à la vie de sortir de l'eau.</p>`,
  sections: [
    {
      t: "L'atmosphère primitive et la naissance des océans",
      html: `<p>La Terre s'est formée il y a environ <b>4,55 milliards d'années</b> (Ga). Son atmosphère primitive provient du <b>dégazage</b> du manteau et des apports de météorites. D'après l'étude de certaines météorites, elle était composée surtout de <b>vapeur d'eau</b>, de <b>dioxyde de carbone</b> (CO₂) et de <b>diazote</b> (N₂), <b>sans dioxygène</b>.</p>
<p>La surface était alors trop chaude pour que l'eau soit liquide. En <b>refroidissant</b>, la Terre a franchi la courbe de changement d'état de l'eau : la vapeur s'est <b>condensée</b> et des pluies ont formé les premiers <b>océans</b>, il y a plus de 4 milliards d'années.</p>
<p class="def">Le <b>diagramme d'état de l'eau</b> indique, selon la température et la pression, si l'eau est solide, liquide ou gazeuse. Sous une forte pression, l'eau peut rester liquide bien au-dessus de 100 °C.</p>
<p>L'eau de la Terre a une <b>double origine</b> : le dégazage du manteau et les apports de météorites (et peut-être de comètes).</p>`,
      autrement: "Imagine une marmite brûlante pleine de vapeur. Quand elle refroidit, la vapeur retombe en gouttes : c'est ce qui s'est passé à l'échelle de la planète, et ces pluies ont rempli les océans.",
    },
    {
      t: "D'où vient le dioxygène ?",
      html: `<p>Le dioxygène est produit par la <b>photosynthèse</b> : 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ (grâce à la lumière).</p>
<p>Les plus anciennes traces de vie sont des <b>stromatolithes</b>, roches calcaires construites par des <b>cyanobactéries</b> photosynthétiques, datées d'au moins <b>3,5 Ga</b>. Le dioxygène qu'elles produisent est d'abord consommé dans les océans : il oxyde le fer dissous, qui précipite en couches rouges, les <b>fers rubanés</b> (formés surtout entre 3,8 et 1,8 Ga).</p>
<p>Une fois le fer des océans oxydé, le dioxygène s'accumule dans l'atmosphère : c'est la <b>Grande oxydation</b>, vers <b>−2,4 Ga</b>. Elle est attestée par les <b>paléosols rouges</b>, sols anciens dont le fer a été oxydé à l'air libre (à partir de 2,3 Ga environ).</p>
<p>La teneur actuelle en dioxygène (21 %) est atteinte il y a quelques centaines de millions d'années. Elle reste stable grâce à un équilibre entre les <b>sources</b> (photosynthèse) et les <b>puits</b> (respiration, décomposition, oxydation des roches, combustions).</p>`,
      autrement: "Les cyanobactéries ont « rouillé » les océans avant de remplir l'air. Les roches rouges sont les traces de cette rouille, d'abord dans la mer, puis sur les continents.",
    },
    {
      t: "La couche d'ozone, bouclier du vivant",
      html: `<p>Les <b>ultraviolets</b> (UV) du Soleil abîment l'ADN : ils provoquent des <b>mutations</b>. On distingue :</p>
<ul><li><b>UV-C</b> (200-280 nm) : les plus énergétiques et les plus nocifs ;</li>
<li><b>UV-B</b> (280-315 nm) : coups de soleil, vieillissement de la peau, certains cancers ;</li>
<li><b>UV-A</b> (315-400 nm) : moins énergétiques, ils pénètrent plus profondément la peau.</li></ul>
<p>L'ADN absorbe surtout vers <b>260 nm</b>, dans les UV-C. Dans la stratosphère, vers <b>30 km</b> d'altitude, une partie du dioxygène est transformée en <b>ozone</b> (O₃) sous l'effet des UV. L'ozone absorbe surtout entre 220 et 290 nm : il arrête la <b>totalité des UV-C</b> et la <b>majorité des UV-B</b>.</p>
<p class="def">Les premiers êtres vivants se sont développés dans l'eau, qui les protégeait des UV. La mise en place de la couche d'ozone a permis la <b>colonisation des continents</b>, d'abord par les végétaux, puis par les animaux (il y a environ 470 millions d'années pour les premières plantes terrestres).</p>`,
      autrement: "L'ozone fonctionne comme une crème solaire géante : il arrête les UV les plus dangereux avant qu'ils n'atteignent le sol. Sans elle, impossible de vivre hors de l'eau.",
    },
    {
      t: "Le carbone de l'atmosphère primitive",
      html: `<p>L'atmosphère primitive contenait beaucoup de CO₂ ; il n'en reste que <b>0,04 %</b>. Ce carbone a été <b>piégé</b> dans d'autres réservoirs :</p>
<ul><li>il s'est dissous dans les océans, puis a été stocké dans les <b>roches carbonatées</b> (calcaires), en partie grâce aux coquilles et squelettes des êtres vivants ;</li>
<li>la matière organique enfouie sans être décomposée a formé les <b>combustibles fossiles</b> (charbon, pétrole, gaz naturel), sur des millions d'années.</li></ul>
<p>En brûlant ces combustibles, l'être humain renvoie en quelques siècles dans l'atmosphère un carbone stocké pendant des millions d'années.</p>`,
      autrement: "Le CO₂ de la jeune Terre n'a pas disparu : il est rangé dans les calcaires et dans le charbon. En brûlant le charbon, on le ressort du placard.",
    },
  ],
  chezNous: "Les plages et les récifs de <b>Toliara</b> et d'<b>Ifaty</b> sont formés de calcaire produit par des coraux et des coquillages : c'est du carbone de l'atmosphère piégé par les êtres vivants. À Madagascar, sous les tropiques, l'indice UV dépasse souvent 11 (extrême) en milieu de journée : la couche d'ozone filtre beaucoup d'UV, mais pas tous. Chapeau et ombre entre 11 h et 15 h !",
  defs: [
    ['Atmosphère primitive', "Première atmosphère de la Terre : vapeur d'eau, CO₂, N₂, sans dioxygène."],
    ['Hydrosphère', "Ensemble de l'eau de la Terre (océans, eaux continentales, glaces)."],
    ['Stromatolithe', "Roche calcaire construite par des cyanobactéries ; plus anciennes traces de vie (≥ 3,5 Ga)."],
    ['Cyanobactérie', "Bactérie photosynthétique, productrice de dioxygène."],
    ['Fers rubanés', "Roches à couches riches en fer oxydé, formées dans les océans lorsque le dioxygène y est apparu."],
    ['Grande oxydation', "Accumulation de dioxygène dans l'atmosphère, vers −2,4 Ga."],
    ['Paléosols rouges', "Sols anciens dont le fer a été oxydé à l'air libre : preuve d'O₂ atmosphérique."],
    ['Couche d\'ozone', "Zone de la stratosphère (≈ 30 km) riche en O₃, qui absorbe les UV-C et la plupart des UV-B."],
  ],
  fiche: {
    essentiel: [
      "Terre formée il y a 4,55 Ga ; atmosphère primitive : vapeur d'eau, CO₂, N₂, <b>sans O₂</b>.",
      "Refroidissement → condensation de la vapeur → océans (plus de 4 Ga) ; eau d'origine double : manteau et météorites.",
      "Photosynthèse des cyanobactéries (stromatolithes ≥ 3,5 Ga) → O₂ d'abord dans les océans (fers rubanés).",
      "Grande oxydation vers −2,4 Ga → paléosols rouges ; 21 % d'O₂ aujourd'hui, équilibre sources / puits.",
      "O₂ + UV → ozone (≈ 30 km) : absorbe tous les UV-C et la plupart des UV-B ; l'ADN absorbe surtout vers 260 nm.",
      "Couche d'ozone → colonisation des continents (premières plantes terrestres ≈ −470 Ma).",
      "CO₂ primitif piégé dans les calcaires et les combustibles fossiles.",
    ],
    retenir: "L'atmosphère et la vie ont évolué ensemble : la vie a produit le dioxygène, et le dioxygène, transformé en ozone, a protégé la vie et lui a permis de conquérir les continents.",
    pieges: [
      "Les premiers êtres vivants ne respiraient pas de dioxygène : il n'y en avait pas.",
      "L'O₂ ne s'accumule pas tout de suite dans l'air : il est d'abord consommé par le fer des océans.",
      "L'ozone arrête les UV-C et la plupart des UV-B, pas les UV-A.",
    ],
  },
  mind: [
    { t: 'Atmosphère primitive', items: ['4,55 Ga', 'H₂O, CO₂, N₂', 'Pas d\'O₂', 'Dégazage, météorites'] },
    { t: 'Océans', items: ['Refroidissement', 'Diagramme d\'état de l\'eau', 'Plus de 4 Ga'] },
    { t: 'Dioxygène', items: ['Cyanobactéries', 'Stromatolithes 3,5 Ga', 'Fers rubanés', 'Grande oxydation 2,4 Ga', 'Paléosols rouges'] },
    { t: 'Ozone', items: ['O₂ + UV → O₃', 'UV-C, UV-B arrêtés', 'ADN 260 nm', 'Sortie des eaux'] },
    { t: 'Carbone', items: ['Calcaires', 'Combustibles fossiles', '0,04 % de CO₂'] },
  ],
  interactifs: [
    { kind: 'phases', titre: "Quand l'eau est-elle devenue liquide ?", consigne: "Déplace le point sur le diagramme d'état de l'eau, ou choisis une situation.", presets: [['Terre actuelle', 15, 1, "Aujourd'hui, à la surface : eau liquide."], ['Jeune Terre très chaude', 450, 100, "Exemple illustratif : au-delà de 374 °C, l'eau ne peut pas être liquide, quelle que soit la pression."], ['Jeune Terre refroidie', 250, 100, "Exemple illustratif : sous une forte pression, l'eau devient liquide bien au-dessus de 100 °C. Les océans se forment."]] },
    { kind: 'spectre', titre: "Ozone et ADN face aux UV", consigne: "Déplace la longueur d'onde et compare ce qu'absorbent l'ADN et l'ozone." },
  ],
  schema: {
    kind: 'flow',
    titre: "Frise : de l'atmosphère primitive à l'atmosphère actuelle",
    consigne: "Clique sur chaque étape, de la plus ancienne à la plus récente.",
    steps: [
      { t: '4,55 Ga', sub: 'Formation de la Terre', d: "Dégazage du manteau et bombardement météoritique : atmosphère de vapeur d'eau, CO₂ et N₂." },
      { t: '> 4 Ga', sub: 'Premiers océans', d: "La Terre refroidit : la vapeur d'eau se condense en pluies." },
      { t: '3,5 Ga', sub: 'Stromatolithes', d: "Cyanobactéries photosynthétiques : le dioxygène apparaît dans les océans." },
      { t: '3,8 à 1,8 Ga', sub: 'Fers rubanés', d: "Le dioxygène oxyde le fer dissous des océans." },
      { t: '2,4 Ga', sub: 'Grande oxydation', d: "Le dioxygène s'accumule dans l'atmosphère ; paléosols rouges." },
      { t: '≈ 470 Ma', sub: 'Sortie des eaux', d: "La couche d'ozone protège des UV : les plantes colonisent les continents." },
    ],
  },
  quiz: [
    { q: "L'atmosphère primitive de la Terre contenait surtout…", o: ["de la vapeur d'eau, du CO₂ et du diazote", "du dioxygène et du diazote", "de l'ozone et de la vapeur d'eau"], a: 0, e: "Il n'y avait pas de dioxygène : il a été produit plus tard par la photosynthèse.", n: 'Atmosphère primitive' },
    { q: "Les océans se sont formés lorsque…", o: ["la Terre a refroidi et la vapeur d'eau s'est condensée", "les glaciers ont fondu", "les cyanobactéries ont produit de l'eau"], a: 0, e: "La baisse de température a fait passer l'eau de l'état gazeux à l'état liquide.", n: 'Océans' },
    { q: "Les stromatolithes sont…", o: ["des roches construites par des cyanobactéries", "des météorites", "des fossiles de dinosaures"], a: 0, e: "Ce sont les plus anciennes traces de vie, datées d'au moins 3,5 Ga.", n: 'Origine du dioxygène' },
    { q: "Les fers rubanés montrent que…", o: ["du dioxygène était présent dans les océans", "l'atmosphère contenait déjà 21 % d'O₂", "les océans étaient gelés"], a: 0, e: "Le dioxygène a oxydé le fer dissous, qui a précipité en couches.", n: 'Origine du dioxygène' },
    { q: "Les paléosols rouges indiquent…", o: ["la présence de dioxygène dans l'atmosphère", "une grande glaciation", "l'absence de vie"], a: 0, e: "Leur fer a été oxydé à l'air libre, à partir de 2,3 Ga environ.", n: 'Grande oxydation' },
    { q: "L'ADN absorbe le plus les UV de longueur d'onde voisine de…", o: ["260 nm", "350 nm", "400 nm"], a: 0, e: "260 nm, dans le domaine des UV-C.", n: "Ozone et UV" },
    { q: "La couche d'ozone arrête…", o: ["tous les UV-C et la plupart des UV-B", "tous les UV-A", "uniquement la lumière visible"], a: 0, e: "Les UV-A la traversent en grande partie.", n: "Ozone et UV" },
    { q: "Où est piégé une grande partie du CO₂ de l'atmosphère primitive ?", o: ["Dans les roches carbonatées et les combustibles fossiles", "Dans la couche d'ozone", "Dans le noyau terrestre"], a: 0, e: "Calcaires et charbon, pétrole, gaz naturel.", n: 'Carbone' },
  ],
  game: {
    kind: 'classify',
    titre: 'Indice géologique ou biologique ?',
    consigne: "Classe chaque indice de l'histoire du dioxygène.",
    cats: ['Indice biologique', 'Indice géologique'],
    items: [
      ["Des stromatolithes datés de 3,5 Ga.", 0, "Construits par des êtres vivants, les cyanobactéries."],
      ["Des fers rubanés dans des roches de 2,5 Ga.", 1, "Roches sédimentaires : témoins d'O₂ dans les océans."],
      ["Des paléosols rouges datés de 2,2 Ga.", 1, "Sols oxydés à l'air libre."],
      ["Des cyanobactéries actuelles qui dégagent des bulles de dioxygène.", 0, "Elles font la photosynthèse."],
      ["Des fossiles des premières plantes terrestres.", 0, "Ils datent la sortie des eaux."],
      ["Des cristaux de pyrite (sulfure de fer) non oxydés dans des galets de plus de 2,4 Ga.", 1, "Ils montrent que l'air ne contenait pas encore assez d'O₂ pour les oxyder."],
    ],
  },
  bac: {
    titre: "Exercice type bac : pourquoi la vie est-elle sortie de l'eau si tard ?",
    duree: '45 minutes',
    contexte: `<p>Les premières traces de vie datent d'au moins 3,5 milliards d'années, mais les premières plantes terrestres n'apparaissent que vers −470 millions d'années.</p>
<div class="tbl"><table><thead><tr><th>Longueur d'onde (nm)</th><th>220</th><th>240</th><th>260</th><th>280</th><th>300</th><th>320</th></tr></thead><tbody>
<tr><td>Absorption par l'ADN (%)</td><td>55</td><td>70</td><td>100</td><td>58</td><td>8</td><td>0,5</td></tr>
<tr><td>Absorption par l'ozone (%)</td><td>25</td><td>85</td><td>98</td><td>42</td><td>3,5</td><td>0,1</td></tr></tbody></table></div>
<p>Une lampe de désinfection émet des UV de 254 nm. Une minuterie laisse dix secondes à l'opérateur pour quitter la pièce avant l'allumage.</p>
<p class="note">Valeurs simplifiées.</p>`,
    questions: [
      "À quel domaine d'UV appartient la longueur d'onde la plus absorbée par l'ADN ?",
      "Justifiez le choix de 254 nm pour la lampe, puis expliquez pourquoi l'opérateur doit sortir.",
      "Comparez les deux spectres et expliquez le rôle protecteur de l'ozone.",
      "En vous appuyant sur vos connaissances, expliquez pourquoi la vie n'a colonisé les continents que tardivement.",
    ],
    corrige: [
      "260 nm, dans les UV-C (200 à 280 nm).",
      "254 nm est très proche du maximum d'absorption de l'ADN : ces UV endommagent fortement l'ADN des micro-organismes et les tuent. Ils abîmeraient de la même façon l'ADN des cellules de la peau et des yeux de l'opérateur.",
      "L'ozone absorbe fortement entre 220 et 290 nm, là où l'ADN absorbe le plus : il arrête les UV les plus dangereux pour l'ADN avant qu'ils n'atteignent le sol.",
      "Les premiers êtres vivants vivaient dans l'eau, qui les protégeait des UV. Le dioxygène, produit par la photosynthèse des cyanobactéries, s'est d'abord accumulé dans les océans puis dans l'atmosphère (vers −2,4 Ga). Sous l'effet des UV, une partie de cet O₂ a formé la couche d'ozone, qui filtre les UV-C et la plupart des UV-B. Ce n'est qu'une fois cette protection en place que les végétaux, puis les animaux, ont pu vivre hors de l'eau sans subir trop de mutations.",
    ],
  },
  methode: {
    titre: 'Lire un spectre et un diagramme',
    etapes: [
      ['Lire les axes', "Note la grandeur et l'unité de chaque axe avant de lire une valeur."],
      ['Repérer le maximum', "Donne la longueur d'onde du maximum et le domaine (UV-C, UV-B, UV-A)."],
      ['Comparer deux courbes', "Cherche les zones où elles se recouvrent : c'est là que l'une protège de l'autre."],
      ['Diagramme d\'état', "Place le point (température, pression), lis la zone : solide, liquide ou gaz."],
    ],
  },
  ressources: [
    ['Vidéo proposée en cours : la formation de la Terre', 'https://www.youtube.com/watch?v=h5SH1h1jxNo'],
    ['Vidéo proposée en cours : la première goutte de pluie', 'https://youtu.be/Jkq_EtT35WM'],
    ["Vidéo proposée en cours : le cycle de l'oxygène", 'https://youtu.be/47HBFrXKhWs'],
    ["Vidéo proposée en cours : la couche d'ozone, son rôle, son trou", 'https://www.youtube.com/watch?v=tFXlWCRSQgU'],
    ['Vidéo proposée en cours : à la découverte des stromatolithes', 'https://youtu.be/_RS2y34JTAo'],
    ["Programme d'enseignement scientifique de Terminale générale (BO n° 25 du 22 juin 2023)", 'https://www.education.gouv.fr/bo/2023/Hebdo25/MENE2312807A'],
    ["Activités d'enseignement scientifique de la classe (2025-2026)", ''],
  ],
};
