// Terminale générale — Spécialité mathématiques — Analyse (suite) : fonctions trigonométriques,
// primitives et équations différentielles, calcul intégral.
// Ordre et pages du manuel Barbazo Terminale spécialité (Hachette, 2020), chapitres 5, 7 et 8 ;
// contenus du programme officiel (BO spécial n° 8 du 25 juillet 2019).
const x = '<i>x</i>', ex = (p) => `e<sup>${p}</sup>`, int = (a, b) => `∫<sub>${a}</sub><sup>${b}</sup>`;
const EDUSCOL = ['Programmes de mathématiques du lycée (Éduscol)', 'https://eduscol.education.gouv.fr/1723/programmes-et-ressources-en-mathematiques-voie-gt'];

const trigo = {
  id: 'maths-trigo',
  subject: 'maths',
  title: 'Fonctions trigonométriques',
  programme: 'Programme de spécialité mathématiques de Terminale générale, partie « Analyse » : fonctions cosinus et sinus, parité, périodicité, dérivées, équations et inéquations sur [−π ; π].',
  duree: 'Environ 3 h',
  intro: `<p>Les marées, les saisons, le courant électrique, les sons : tous ces phénomènes se répètent régulièrement. Pour les décrire, on utilise les fonctions <b>cosinus</b> et <b>sinus</b>, dont les courbes sont des vagues régulières appelées <b>sinusoïdes</b>.</p>
<p>En 1re, tu as défini cos et sin avec le cercle trigonométrique. En Terminale, tu les étudies comme des fonctions : dérivées, variations, et résolution d'équations.</p>`,
  sections: [
    {
      t: 'Rappels : le cercle trigonométrique',
      html: `<p>Sur le cercle de centre O et de rayon 1, le point associé au réel ${x} a pour coordonnées (cos ${x} ; sin ${x}). Les angles se mesurent en <b>radians</b> : un tour complet vaut 2π.</p>
<ul><li>Pour tout réel ${x} : −1 ≤ cos ${x} ≤ 1, −1 ≤ sin ${x} ≤ 1 et <b>cos<sup>2</sup>${x} + sin<sup>2</sup>${x} = 1</b>.</li>
<li>cos(−${x}) = cos ${x} ; sin(−${x}) = −sin ${x} ; cos(π − ${x}) = −cos ${x} ; sin(π − ${x}) = sin ${x}.</li></ul>
<div class="tbl"><table><thead><tr><th>${x}</th><th>0</th><th>π/6</th><th>π/4</th><th>π/3</th><th>π/2</th><th>π</th></tr></thead><tbody>
<tr><td>cos ${x}</td><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td><td>−1</td></tr>
<tr><td>sin ${x}</td><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td><td>0</td></tr></tbody></table></div>`,
      autrement: "Le cosinus, c'est l'ombre du point sur l'axe horizontal ; le sinus, son ombre sur l'axe vertical. Quand le point fait le tour du cercle, ces ombres font des allers-retours entre −1 et 1.",
    },
    {
      t: 'Parité et périodicité',
      html: `<p class="def">cos et sin sont définies sur ℝ et <b>2π-périodiques</b> : cos(${x} + 2π) = cos ${x} et sin(${x} + 2π) = sin ${x}. Leur courbe se répète tous les 2π.</p>
<p class="def"><b>cos est paire</b> (cos(−${x}) = cos ${x}) : sa courbe est symétrique par rapport à l'axe des ordonnées. <b>sin est impaire</b> (sin(−${x}) = −sin ${x}) : sa courbe est symétrique par rapport à l'origine.</p>
<p>Conséquence : il suffit d'étudier ces fonctions sur [0 ; π], puis de compléter par symétrie sur [−π ; π] et par périodicité sur ℝ.</p>`,
      autrement: "Une fonction périodique, c'est un motif de papier peint : on en étudie un seul morceau, et on le recopie à l'infini.",
    },
    {
      t: 'Dérivées et variations',
      html: `<p class="def">cos et sin sont dérivables sur ℝ : <b>cos' = −sin</b> et <b>sin' = cos</b>. Plus généralement : (cos(<i>ax</i> + <i>b</i>))' = −<i>a</i> sin(<i>ax</i> + <i>b</i>) et (sin(<i>ax</i> + <i>b</i>))' = <i>a</i> cos(<i>ax</i> + <i>b</i>).</p>
<div class="tbl"><table><thead><tr><th>Sur [−π ; π]</th><th>Variations</th></tr></thead><tbody>
<tr><td>cos</td><td>croissante sur [−π ; 0], décroissante sur [0 ; π] ; maximum 1 en 0</td></tr>
<tr><td>sin</td><td>décroissante sur [−π ; −π/2], croissante sur [−π/2 ; π/2], décroissante sur [π/2 ; π]</td></tr></tbody></table></div>
<p>Plus généralement, si <i>u</i> est dérivable : (cos <i>u</i>)' = −<i>u</i>' sin <i>u</i> et (sin <i>u</i>)' = <i>u</i>' cos <i>u</i>. Exemple : (${x} − 3 cos ${x})' = 1 + 3 sin ${x}.</p>
<p><b>Limites à connaître</b> : sin ${x} / ${x} tend vers 1 et (cos ${x} − 1)/${x} tend vers 0 quand ${x} tend vers 0 (ce sont les nombres dérivés de sin et cos en 0). En revanche, cos et sin <b>n'ont pas de limite</b> en +∞ ni en −∞ : elles oscillent sans fin.</p>`,
      autrement: "Dériver sin, c'est décaler la vague d'un quart de tour : on obtient cos. Dériver encore donne −sin, puis −cos, puis on retombe sur sin : un cycle de quatre.",
    },
    {
      t: 'Équations et inéquations sur [−π ; π]',
      html: `<p>On s'aide toujours du <b>cercle trigonométrique</b> : on trace la droite verticale (pour cos) ou horizontale (pour sin) et on lit les points d'intersection.</p>
<ul><li><b>cos ${x} = <i>a</i></b> : aucune solution si <i>a</i> &gt; 1 ou <i>a</i> &lt; −1 ; si −1 &lt; <i>a</i> &lt; 1, deux solutions opposées θ et −θ, où θ ∈ ]0 ; π[ vérifie cos θ = <i>a</i>. Exemple : cos ${x} = 1/2 ⇔ ${x} = π/3 ou ${x} = −π/3. Si <i>a</i> n'est pas une valeur remarquable, la calculatrice (en radians, touche cos⁻¹ ou acos) donne θ : cos θ = 0,3 donne θ ≈ 1,27.</li>
<li><b>sin ${x} = <i>a</i></b> : si 0 &lt; <i>a</i> &lt; 1, solutions θ et π − θ ; si −1 &lt; <i>a</i> &lt; 0, solutions θ et −π − θ (θ est la solution entre −π/2 et π/2). Exemple : sin ${x} = 1/2 ⇔ ${x} = π/6 ou ${x} = 5π/6.</li>
<li><b>Inéquations</b> : on lit l'arc du cercle qui convient. Exemples : cos ${x} ≤ 1/2 ⇔ ${x} ∈ [−π ; −π/3] ∪ [π/3 ; π] ; sin ${x} ≤ 1/2 ⇔ ${x} ∈ [−π ; π/6] ∪ [5π/6 ; π] ; sin ${x} &lt; 0 ⇔ ${x} ∈ ]−π ; 0[.</li></ul>
<p class="note"><b>Au bac</b> : repère d'abord l'intervalle de travail, place les points sur le cercle et colorie l'arc des solutions. Et connais par cœur les valeurs remarquables.</p>`,
      autrement: "Résoudre cos x = 1/2, c'est chercher sur le cercle les points dont l'ombre horizontale tombe à 1/2 : il y en a deux, un en haut et un en bas, symétriques.",
    },
  ],
  chezNous: "Sur la côte est, à Toamasina, la mer monte et descend environ deux fois par jour : la période d'une marée est d'environ 12 h 25 min. La hauteur d'eau peut se modéliser par une fonction du type h(t) = m + A cos(ωt), où m est le niveau moyen et A l'amplitude (valeurs à mesurer sur place). Les pêcheurs et les ports utilisent ce genre de modèle pour prévoir les heures de marée haute.",
  defs: [
    ['Radian', 'Unité d\'angle : un tour complet vaut 2π radians.'],
    ['Cercle trigonométrique', 'Cercle de centre O et de rayon 1, parcouru dans le sens inverse des aiguilles d\'une montre.'],
    ['Fonction périodique', 'f(x + T) = f(x) pour tout x : la courbe se répète tous les T.'],
    ['Fonction paire', 'f(−x) = f(x) : courbe symétrique par rapport à l\'axe des ordonnées (cos).'],
    ['Fonction impaire', 'f(−x) = −f(x) : courbe symétrique par rapport à l\'origine (sin).'],
    ['Sinusoïde', 'Courbe des fonctions cos et sin, en forme de vague régulière.'],
    ['Dérivées de cos et sin', 'cos\' = −sin ; sin\' = cos.'],
    ['Relation fondamentale', 'cos²x + sin²x = 1.'],
  ],
  fiche: {
    essentiel: [
      'cos²x + sin²x = 1 ; valeurs remarquables en 0, π/6, π/4, π/3, π/2, π.',
      'cos et sin sont 2π-périodiques ; cos est paire, sin est impaire : on étudie sur [0 ; π].',
      'cos\' = −sin ; sin\' = cos ; (cos(ax + b))\' = −a sin(ax + b) ; (sin(ax + b))\' = a cos(ax + b).',
      'Sur [−π ; π] : cos est maximale en 0 ; sin est croissante sur [−π/2 ; π/2].',
      'sin x / x → 1 et (cos x − 1)/x → 0 en 0 ; pas de limite en ±∞.',
      'cos x = a : x = ±α ; sin x = a : x = α ou π − α ; inéquations : lire l\'arc sur le cercle.',
    ],
    retenir: 'cos et sin sont des fonctions périodiques, l\'une paire et l\'autre impaire, qui se dérivent l\'une en l\'autre ; pour résoudre une équation ou une inéquation, on lit les solutions sur le cercle trigonométrique.',
    pieges: [
      'Ta calculatrice doit être en mode radians, pas en degrés.',
      'cos x = 1/2 a deux solutions dans [−π ; π] : n\'en oublie pas une.',
      'La dérivée de cos est −sin (avec le signe moins), pas sin.',
    ],
  },
  mind: [
    { t: 'Cercle', items: ['Radians', 'cos² + sin² = 1', 'Valeurs remarquables'] },
    { t: 'Symétries', items: ['2π-périodiques', 'cos paire', 'sin impaire'] },
    { t: 'Dériver', items: ['cos\' = −sin', 'sin\' = cos', 'cos(ax + b)'] },
    { t: 'Variations', items: ['Sur [−π ; π]', 'sin x / x → 1'] },
    { t: 'Résoudre', items: ['cos x = a : ±α', 'sin x = a : α, π − α', 'Lire un arc'] },
  ],
  schema: { kind: 'flow', titre: 'Résoudre une équation trigonométrique sur [−π ; π]', consigne: 'Touche chaque étape.', steps: [
    { t: 'Isoler cos x ou sin x', sub: 'cos x = a', d: 'Exemple : 2 cos x − 1 = 0 devient cos x = 1/2.' },
    { t: 'Chercher une valeur connue', sub: 'tableau', d: 'Dans le tableau des valeurs remarquables : cos(π/3) = 1/2.' },
    { t: 'Dessiner le cercle', sub: 'droite verticale', d: 'On trace la droite x = 1/2 : elle coupe le cercle en deux points.' },
    { t: 'Lire les solutions', sub: '±α ou α, π − α', d: 'Pour cos : π/3 et −π/3. Pour sin : α et π − α.' },
    { t: 'Vérifier l\'intervalle', sub: '[−π ; π]', d: 'On garde seulement les solutions comprises entre −π et π.' },
  ] },
  interactifs: [
    { kind: 'graphe', titre: 'Lire la courbe du cosinus', consigne: 'Courbe de la fonction cosinus sur [−π ; π] (π ≈ 3,14).', xlabel: 'x', ylabel: 'cos x', ymin: -1.2, ymax: 1.2, xmin: -3.2, xmax: 3.2,
      series: [{ nom: 'cos x', col: '#2e86ab', pts: Array.from({ length: 33 }, (_, k) => { const t = -Math.PI + k * Math.PI / 16; return [Math.round(t * 100) / 100, Math.round(Math.cos(t) * 100) / 100]; }) }],
      questions: [
        { q: 'Quelle est la solution positive de cos x = 0,5 ? (donne une valeur décimale)', type: 'num', rep: 1.05, tol: 0.08, unit: '', e: 'C\'est π/3 ≈ 1,05. L\'autre solution est −π/3.' },
        { q: 'Sur quel intervalle la fonction cosinus est-elle décroissante ?', type: 'qcm', o: ['[0 ; π]', '[−π ; 0]', '[−π/2 ; π/2]'], a: 0, e: 'cos\' = −sin, négative sur [0 ; π].' },
      ] },
  ],
  quiz: [
    { q: 'cos(π/3) vaut…', o: ['1/2', '√3/2', '√2/2'], a: 0, e: 'Valeur remarquable : cos(π/3) = 1/2.', n: 'Valeurs remarquables' },
    { q: 'sin(π/6) vaut…', o: ['√3/2', '1/2', '0'], a: 1, e: 'sin(π/6) = 1/2.', n: 'Valeurs remarquables' },
    { q: 'Pour tout x, cos²x + sin²x vaut…', o: ['0', '1', '2'], a: 1, e: 'Relation fondamentale, qui vient du théorème de Pythagore.', n: 'Relation fondamentale' },
    { q: 'La fonction sinus est…', o: ['paire', 'impaire', 'ni paire ni impaire'], a: 1, e: 'sin(−x) = −sin x.', n: 'Parité' },
    { q: 'La dérivée de cos x est…', o: ['sin x', '−sin x', '−cos x'], a: 1, e: 'cos\' = −sin.', n: 'Dérivées' },
    { q: 'La dérivée de sin(3x) est…', o: ['3 cos(3x)', 'cos(3x)', '−3 cos(3x)'], a: 0, e: '(sin(ax + b))\' = a cos(ax + b).', n: 'Dérivées' },
    { q: 'Limite de sin x / x quand x tend vers 0 ?', o: ['0', '1', '+∞'], a: 1, e: 'C\'est le nombre dérivé de sin en 0 : cos 0 = 1.', n: 'Limite' },
    { q: 'Les solutions de cos x = 1/2 dans [−π ; π] sont…', o: ['π/3 et −π/3', 'π/3 et 2π/3', 'π/6 et 5π/6'], a: 0, e: 'cos est paire : deux solutions opposées.', n: 'Équations' },
    { q: 'Les solutions de sin x = 1/2 dans [−π ; π] sont…', o: ['π/6 et 5π/6', 'π/6 et −π/6', 'π/3 et 2π/3'], a: 0, e: 'α = π/6 et π − α = 5π/6.', n: 'Équations' },
    { q: 'L\'ensemble des solutions de sin x > 0 dans [−π ; π] est…', o: [']0 ; π[', ']−π ; 0[', '[−π/2 ; π/2]'], a: 0, e: 'Le sinus est positif sur la moitié haute du cercle.', n: 'Inéquations' },
  ],
  game: { kind: 'classify', titre: 'Paire ou impaire ?', consigne: 'Range chaque fonction définie sur ℝ.', cats: ['Paire', 'Impaire'], items: [
    ['x ↦ cos x', 0, 'cos(−x) = cos x.'],
    ['x ↦ sin x', 1, 'sin(−x) = −sin x.'],
    ['x ↦ cos(3x)', 0, 'cos(−3x) = cos(3x).'],
    ['x ↦ sin(2x)', 1, 'sin(−2x) = −sin(2x).'],
    ['x ↦ x sin x', 0, 'Produit de deux fonctions impaires : paire.'],
    ['x ↦ x cos x', 1, 'Impaire × paire = impaire.'],
    ['x ↦ sin²x', 0, '(−sin x)² = sin²x.'],
    ['x ↦ sin x cos x', 1, 'Impaire × paire = impaire.'],
  ] },
  bac: {
    titre: 'Exercice type bac : encadrer sin x et cos x',
    duree: '40 minutes',
    contexte: `<p>On considère les fonctions <i>f</i> et <i>g</i> définies sur [0 ; +∞[ par <i>f</i>(${x}) = ${x} − sin ${x} et <i>g</i>(${x}) = cos ${x} − 1 + ${x}<sup>2</sup>/2.</p>`,
    questions: [
      'Calculer f\'(x) et montrer que f est croissante sur [0 ; +∞[. En déduire que sin x ≤ x pour tout x ≥ 0.',
      'Montrer que g\'(x) = f(x). En déduire le sens de variation de g, puis que cos x ≥ 1 − x²/2 pour tout x ≥ 0.',
      'Résoudre dans [−π ; π] l\'équation 2 cos x − 1 = 0.',
    ],
    corrige: [
      'f\'(x) = 1 − cos x ≥ 0 car cos x ≤ 1 : f est croissante. Donc pour x ≥ 0, f(x) ≥ f(0) = 0, soit sin x ≤ x.',
      'g\'(x) = −sin x + x = f(x) ≥ 0 d\'après la question 1 : g est croissante sur [0 ; +∞[. Donc g(x) ≥ g(0) = 1 − 1 + 0 = 0, soit cos x ≥ 1 − x²/2.',
      '2 cos x − 1 = 0 ⇔ cos x = 1/2 ⇔ x = π/3 ou x = −π/3.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : résoudre une inéquation avec le cercle',
    duree: '20 minutes',
    sujet: '<p>Résoudre dans [−π ; π] l\'inéquation cos x ≤ √2/2.</p>',
    etapes: [
      ['Résoudre l\'équation associée', '5 min', 'cos x = √2/2 ⇔ x = π/4 ou x = −π/4.'],
      ['Dessiner', '5 min', 'Sur le cercle, trace la droite verticale d\'abscisse √2/2 ≈ 0,71. Les points dont l\'abscisse est inférieure ou égale sont à gauche de cette droite.'],
      ['Lire l\'arc', '5 min', 'L\'arc de gauche va de π/4 à π (en haut) et de −π à −π/4 (en bas).'],
      ['Conclure', '5 min', 'S = [−π ; −π/4] ∪ [π/4 ; π]. Vérifie avec x = π : cos π = −1 ≤ √2/2.'],
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Le tableau des valeurs', 'Apprends le tableau 0, π/6, π/4, π/3, π/2 : il sert dans tous les exercices.'],
      ['Toujours un cercle', 'Pour une équation ou une inéquation, dessine le cercle : c\'est plus sûr que la mémoire.'],
      ['Mode radians', 'Vérifie le réglage de ta calculatrice avant le bac ; pour une valeur non remarquable, utilise cos⁻¹ (acos) ou sin⁻¹.'],
      ['Dérivées en boucle', 'sin → cos → −sin → −cos → sin.'],
    ],
  },
  kholle: [
    'Pourquoi cos²x + sin²x = 1 ?',
    'Explique ce que veulent dire « 2π-périodique », « paire » et « impaire » pour cos et sin.',
    'Donne les dérivées de cos(ax + b) et sin(ax + b).',
    'Comment résous-tu cos x = a sur [−π ; π] ? Et sin x = a ?',
    'Quelle est la limite de sin x / x en 0, et pourquoi ?',
  ],
  ressources: [
    ['Barbazo Terminale spécialité (Hachette, 2020), chapitre 5 « Fonctions trigonométriques » (p. 144-177)', ''],
    ['Annales du bac de spécialité avec corrigés (APMEP, depuis 2021)', 'https://www.apmep.fr/Annales-Terminale-Generale'],
    ['Exercices d\'annales classés par thème, avec corrigés (CoopMaths, partenaire de l\'APMEP)', 'https://coopmaths.fr/alea/'],
    EDUSCOL,
  ],
};

const primitives = {
  id: 'maths-primitives',
  subject: 'maths',
  title: 'Primitives et équations différentielles',
  programme: 'Programme de spécialité mathématiques de Terminale générale, partie « Analyse » : primitives, équations différentielles y\' = f, y\' = ay, y\' = ay + b, y\' = ay + f.',
  duree: 'Environ 4 h',
  intro: `<p>Jusqu'ici, on connaissait une fonction et on calculait sa dérivée. Ici, on fait le chemin inverse : connaissant la <b>vitesse</b> à laquelle une grandeur change, retrouver la grandeur elle-même.</p>
<p>Une <b>équation différentielle</b> relie une fonction et sa dérivée. Elle décrit le refroidissement d'un plat, la désintégration d'un élément radioactif ou l'évolution d'une population. Ce chapitre prépare aussi le calcul intégral.</p>`,
  sections: [
    {
      t: 'Équation y\' = f et primitives',
      html: `<p class="def">Une <b>primitive</b> de <i>f</i> sur un intervalle I est une fonction <i>F</i> dérivable sur I telle que <b><i>F</i>' = <i>f</i></b>. Autrement dit, <i>F</i> est une solution de l'équation différentielle <i>y</i>' = <i>f</i>.</p>
<ul><li>Toute fonction <b>continue</b> sur un intervalle admet des primitives (admis).</li>
<li>Si <i>F</i> est une primitive de <i>f</i>, toutes les primitives sont les fonctions <i>F</i> + <i>C</i>, où <i>C</i> est une constante.</li>
<li>Avec une condition (par exemple <i>F</i>(0) = 2), la primitive est <b>unique</b>.</li></ul>
<p>Exemple : les primitives de 2${x} sont ${x}<sup>2</sup> + <i>C</i> ; celle qui vaut 5 en 0 est ${x}<sup>2</sup> + 5.</p>`,
      autrement: "Dériver, c'est passer de la position à la vitesse. Chercher une primitive, c'est le contraire : retrouver la position à partir de la vitesse. Il manque juste le point de départ : c'est la constante C.",
    },
    {
      t: 'Calculer des primitives',
      html: `<div class="tbl"><table><thead><tr><th>Fonction</th><th>Une primitive</th><th>Fonction</th><th>Une primitive</th></tr></thead><tbody>
<tr><td><i>a</i> (constante)</td><td><i>ax</i></td><td>${ex(x)}</td><td>${ex(x)}</td></tr>
<tr><td>${x}<sup><i>n</i></sup> (<i>n</i> entier relatif, <i>n</i> ≠ 0 et −1)</td><td>${x}<sup><i>n</i>+1</sup>/(<i>n</i> + 1)</td><td><i>u</i>'/<i>u</i><sup>2</sup> (<i>u</i> ≠ 0)</td><td>−1/<i>u</i></td></tr>
<tr><td>1/${x} (${x} &gt; 0)</td><td>ln ${x}</td><td>1/${x}<sup>2</sup></td><td>−1/${x}</td></tr>
<tr><td>1/√${x}</td><td>2√${x}</td><td>cos ${x} ; sin ${x}</td><td>sin ${x} ; −cos ${x}</td></tr>
<tr><td><i>u</i>' ${ex('u')}</td><td>${ex('u')}</td><td><i>u</i>'/<i>u</i> (<i>u</i> &gt; 0)</td><td>ln <i>u</i></td></tr>
<tr><td><i>u</i>' <i>u</i><sup><i>n</i></sup></td><td><i>u</i><sup><i>n</i>+1</sup>/(<i>n</i> + 1)</td><td><i>u</i>'/√<i>u</i> (<i>u</i> &gt; 0)</td><td>2√<i>u</i></td></tr>
<tr><td colspan="2">(<i>v</i>' ∘ <i>u</i>) × <i>u</i>' (cas général)</td><td colspan="2"><i>v</i> ∘ <i>u</i></td></tr></tbody></table></div>
<p><b>Opérations</b> : si <i>F</i> et <i>G</i> sont des primitives de <i>f</i> et <i>g</i>, alors <i>F</i> + <i>G</i> est une primitive de <i>f</i> + <i>g</i>, et <i>kF</i> une primitive de <i>kf</i>. Attention : il n'existe <b>aucune formule</b> pour la primitive d'un produit ou d'un quotient ; il faut reconnaître une forme du tableau.</p>
<p><b>Méthode</b> : on reconnaît une forme du tableau, quitte à ajuster une constante. Exemple : ${x}${ex('x²')} = ½ × 2${x}${ex('x²')}, de la forme ½ <i>u</i>'${ex('u')} : une primitive est ½ ${ex('x²')}. On vérifie toujours en dérivant.</p>`,
      autrement: "Trouver une primitive, c'est jouer aux devinettes : « quelle fonction, une fois dérivée, donne celle-ci ? ». Le tableau est ta liste de réponses, et la dérivée te sert de vérification.",
    },
    {
      t: 'L\'équation y\' = ay',
      html: `<p class="def">Les solutions sur ℝ de l'équation <b><i>y</i>' = <i>ay</i></b> (<i>a</i> réel) sont les fonctions ${x} ↦ <i>C</i>${ex('ax')}, où <i>C</i> est une constante réelle.</p>
<p>Avec la condition <i>y</i>(0) = <i>y</i><sub>0</sub>, l'unique solution est ${x} ↦ <i>y</i><sub>0</sub>${ex('ax')}.</p>
<p>Si <i>f</i> et <i>g</i> sont solutions de <i>y</i>' = <i>ay</i>, alors <i>f</i> + <i>g</i> et <i>kf</i> le sont aussi.</p>
<p>Exemple : la désintégration radioactive. Le nombre de noyaux <i>N</i>(<i>t</i>) vérifie <i>N</i>' = −λ<i>N</i> : la vitesse de disparition est proportionnelle au nombre de noyaux présents. Donc <i>N</i>(<i>t</i>) = <i>N</i><sub>0</sub>${ex('−λt')}.</p>`,
      autrement: "y' = ay veut dire : plus il y en a, plus ça change vite. C'est la loi des intérêts composés, des bactéries qui se divisent, ou des noyaux radioactifs qui disparaissent : la solution est toujours une exponentielle.",
    },
    {
      t: 'Les équations y\' = ay + b et y\' = ay + f',
      html: `<p class="def">Pour <i>a</i> ≠ 0, les solutions de <b><i>y</i>' = <i>ay</i> + <i>b</i></b> sont les fonctions ${x} ↦ <i>C</i>${ex('ax')} − <i>b</i>/<i>a</i>. La fonction constante −<i>b</i>/<i>a</i> est la <b>solution d'équilibre</b>.</p>
<p>Exemple simple : <i>y</i>' = <i>y</i> + 1 a pour solutions ${x} ↦ <i>C</i>${ex(x)} − 1 ; celle qui vérifie <i>g</i>(0) = 1 donne <i>C</i> − 1 = 1, donc <i>g</i>(${x}) = 2${ex(x)} − 1.</p>
<p><b>Exemple : refroidissement.</b> Un plat à 90 °C refroidit dans une pièce à 20 °C : <i>T</i>' = −0,1(<i>T</i> − 20), soit <i>T</i>' = −0,1<i>T</i> + 2. Les solutions sont <i>T</i>(<i>t</i>) = 20 + <i>C</i>${ex('−0,1t')}. Avec <i>T</i>(0) = 90 : <i>C</i> = 70, donc <i>T</i>(<i>t</i>) = 20 + 70${ex('−0,1t')}, qui tend vers 20 °C.</p>
<p class="def">Pour <b><i>y</i>' = <i>ay</i> + <i>f</i></b> : si <i>g</i> est une solution particulière (elle est donnée dans l'énoncé), les solutions sont les fonctions <i>g</i> + <i>C</i>${ex('ax')}.</p>
<p>Exemple : <i>y</i>' = −<i>y</i> + 2${x}. On vérifie que <i>g</i>(${x}) = 2${x} − 2 est solution : <i>g</i>' = 2 et −<i>g</i> + 2${x} = 2. Les solutions sont ${x} ↦ 2${x} − 2 + <i>C</i>${ex('−x')}.</p>`,
      autrement: "La solution générale, c'est toujours « un équilibre + un écart qui s'efface (ou qui explose) de façon exponentielle ». Le plat finit à la température de la pièce : c'est l'équilibre.",
    },
  ],
  chezNous: "Une bouteille d'eau sortie du réfrigérateur à 5 °C se réchauffe dans une pièce à 28 °C, comme souvent à Toamasina. Sa température vérifie T' = −k(T − 28), avec une constante k qui dépend de la bouteille (valeurs à mesurer). La solution T(t) = 28 − 23e^(−kt) montre qu'elle se réchauffe vite au début, puis de plus en plus lentement : c'est pour cela qu'une boisson fraîche « tient » un moment, puis finit à la température de la pièce. Pendant une coupure de courant, le même modèle décrit le réfrigérateur qui se réchauffe.",
  defs: [
    ['Primitive', 'F est une primitive de f si F\' = f.'],
    ['Constante d\'intégration', 'Deux primitives de f diffèrent d\'une constante C.'],
    ['Équation différentielle', 'Équation dont l\'inconnue est une fonction, reliée à sa dérivée.'],
    ['Condition initiale', 'Valeur imposée, comme y(0) = y₀, qui rend la solution unique.'],
    ['Solutions de y\' = ay', 'x ↦ Ce^(ax), C réel.'],
    ['Solutions de y\' = ay + b', 'x ↦ Ce^(ax) − b/a (a ≠ 0).'],
    ['Solution d\'équilibre', 'Solution constante, ici −b/a.'],
    ['Solution particulière', 'Une solution donnée de y\' = ay + f ; on lui ajoute Ce^(ax).'],
  ],
  fiche: {
    essentiel: [
      'F primitive de f ⇔ F\' = f. Toutes les primitives : F + C. Une condition initiale donne une seule primitive.',
      'Primitives usuelles : xⁿ → xⁿ⁺¹/(n+1) ; 1/x → ln x ; eˣ → eˣ ; cos → sin ; sin → −cos.',
      'Formes composées : u\'eᵘ → eᵘ ; u\'/u → ln u ; u\'uⁿ → uⁿ⁺¹/(n+1) ; u\'/√u → 2√u.',
      'y\' = ay : solutions Ce^(ax) ; avec y(0) = y₀ : y₀e^(ax).',
      'y\' = ay + b (a ≠ 0) : Ce^(ax) − b/a ; −b/a est la solution d\'équilibre.',
      'y\' = ay + f : solution particulière g donnée, puis g + Ce^(ax).',
    ],
    retenir: 'Une primitive défait une dérivée, à une constante près ; les équations différentielles linéaires ont toujours des solutions de la forme « équilibre + Ce^(ax) », et la condition initiale fixe C.',
    pieges: [
      'N\'oublie pas la constante C dans « toutes les primitives ».',
      'Pour y\' = ay + b, la constante est −b/a, pas b/a : vérifie en remplaçant.',
      'Vérifie toujours une primitive en la dérivant.',
    ],
  },
  mind: [
    { t: 'Primitives', items: ['F\' = f', 'F + C', 'Condition initiale'] },
    { t: 'Tableau', items: ['xⁿ, 1/x, eˣ', 'cos, sin', 'u\'eᵘ, u\'/u'] },
    { t: 'y\' = ay', items: ['Ce^(ax)', 'Radioactivité', 'Croissance'] },
    { t: 'y\' = ay + b', items: ['Ce^(ax) − b/a', 'Équilibre', 'Refroidissement'] },
    { t: 'y\' = ay + f', items: ['Solution particulière', '+ Ce^(ax)'] },
  ],
  schema: { kind: 'flow', titre: 'Résoudre y\' = ay + b avec une condition initiale', consigne: 'Touche chaque étape.', steps: [
    { t: 'Identifier a et b', sub: 'forme y\' = ay + b', d: 'Exemple : T\' = −0,1T + 2, donc a = −0,1 et b = 2.' },
    { t: 'Solution d\'équilibre', sub: '−b/a', d: '−b/a = −2/(−0,1) = 20 : la fonction constante 20 est solution.' },
    { t: 'Solution générale', sub: 'Ce^(ax) − b/a', d: 'T(t) = Ce^(−0,1t) + 20.' },
    { t: 'Condition initiale', sub: 'trouver C', d: 'T(0) = 90 donne C + 20 = 90, donc C = 70.' },
    { t: 'Conclure et interpréter', sub: 'limite', d: 'T(t) = 20 + 70e^(−0,1t) tend vers 20 : le plat finit à la température de la pièce.' },
  ] },
  interactifs: [
    { kind: 'graphe', titre: 'Le plat qui refroidit', consigne: 'Courbe de T(t) = 20 + 70e^(−0,1t), température du plat en °C, t en minutes.', xlabel: 't (min)', ylabel: 'T (°C)', yunit: '°C', ymin: 0, ymax: 100, xmin: 0, xmax: 40,
      series: [{ nom: 'T(t)', col: '#c0392b', pts: Array.from({ length: 21 }, (_, k) => [k * 2, Math.round((20 + 70 * Math.exp(-0.2 * k)) * 10) / 10]) }],
      questions: [
        { q: 'Quelle est la température au bout de 10 minutes ?', type: 'num', rep: 45.8, tol: 2, unit: '°C', e: 'T(10) = 20 + 70e^(−1) ≈ 45,8 °C.' },
        { q: 'Vers quelle température le plat tend-il ?', type: 'qcm', o: ['20 °C, la température de la pièce', '0 °C', '90 °C'], a: 0, e: 'e^(−0,1t) tend vers 0 : T tend vers 20, la solution d\'équilibre.' },
      ] },
  ],
  quiz: [
    { q: 'Une primitive de 3x² est…', o: ['x³', '6x', '3x³'], a: 0, e: '(x³)\' = 3x².', n: 'Primitives usuelles' },
    { q: 'Une primitive de 1/x sur ]0 ; +∞[ est…', o: ['ln x', '−1/x²', '1/x²'], a: 0, e: 'ln\'(x) = 1/x.', n: 'Primitives usuelles' },
    { q: 'Une primitive de cos x est…', o: ['−sin x', 'sin x', '−cos x'], a: 1, e: 'sin\' = cos.', n: 'Primitives usuelles' },
    { q: 'Une primitive de 2x·e^(x²) est…', o: ['e^(x²)', '2e^(x²)', 'x²e^(x²)'], a: 0, e: 'Forme u\'eᵘ avec u = x².', n: 'Formes composées' },
    { q: 'Une primitive de 2x/(x² + 1) est…', o: ['ln(x² + 1)', '1/(x² + 1)', '2 ln x'], a: 0, e: 'Forme u\'/u avec u = x² + 1 > 0.', n: 'Formes composées' },
    { q: 'Deux primitives d\'une même fonction…', o: ['sont égales', 'diffèrent d\'une constante', 'diffèrent d\'un facteur'], a: 1, e: 'Leur différence a une dérivée nulle : c\'est une constante.', n: 'Primitives' },
    { q: 'Les solutions de y\' = 3y sont…', o: ['Ce^(3x)', 'e^(3x) + C', '3Ce^x'], a: 0, e: 'y\' = ay : Ce^(ax).', n: 'y\' = ay' },
    { q: 'La solution de y\' = −2y avec y(0) = 5 est…', o: ['5e^(−2x)', '−2e^(5x)', 'e^(−2x) + 5'], a: 0, e: 'y₀e^(ax) = 5e^(−2x).', n: 'y\' = ay' },
    { q: 'La solution d\'équilibre de y\' = 2y − 6 est…', o: ['y = 3', 'y = −3', 'y = 6'], a: 0, e: '−b/a = −(−6)/2 = 3. Vérification : 2 × 3 − 6 = 0.', n: 'y\' = ay + b' },
    { q: 'Les solutions de y\' = −y + 4 sont…', o: ['Ce^(−x) + 4', 'Ce^(−x) − 4', 'Ce^x + 4'], a: 0, e: 'Ce^(ax) − b/a avec a = −1, b = 4 : −b/a = 4.', n: 'y\' = ay + b' },
  ],
  game: { kind: 'classify', titre: 'Solution de y\' = 2y ou pas ?', consigne: 'Pour chaque fonction, vérifie si elle est solution de l\'équation y\' = 2y.', cats: ['Solution', 'Pas solution'], items: [
    ['x ↦ 3e^(2x)', 0, 'C = 3.'],
    ['x ↦ e^(2x) + 1', 1, 'y\' = 2e^(2x) mais 2y = 2e^(2x) + 2.'],
    ['x ↦ −e^(2x)', 0, 'C = −1.'],
    ['x ↦ 0', 0, 'C = 0 : la fonction nulle est solution.'],
    ['x ↦ 2eˣ', 1, 'y\' = 2eˣ mais 2y = 4eˣ.'],
    ['x ↦ e^(2x + 3)', 0, 'e^(2x + 3) = e³ × e^(2x) : C = e³.'],
    ['x ↦ x·e^(2x)', 1, 'y\' = e^(2x) + 2x·e^(2x) ≠ 2y.'],
    ['x ↦ (eˣ)²', 0, '(eˣ)² = e^(2x).'],
  ] },
  bac: {
    titre: 'Exercice type bac : une perfusion',
    duree: '40 minutes',
    contexte: `<p>Un patient reçoit un médicament par perfusion. La quantité de médicament dans le sang, en mg, au temps <i>t</i> en minutes, est une fonction <i>q</i> qui vérifie <i>q</i>(0) = 0 et l'équation (E) : <i>q</i>' = −0,2<i>q</i> + 1.</p><p class="note">Situation simplifiée, rédigée pour l'entraînement ; elle ne décrit aucun traitement réel.</p>`,
    questions: [
      'Déterminer la solution constante de (E).',
      'En déduire les solutions de (E), puis la fonction q.',
      'Déterminer la limite de q en +∞ et l\'interpréter.',
      'À partir de quel instant la quantité de médicament dépasse-t-elle 4,5 mg ?',
    ],
    corrige: [
      'Une constante k vérifie 0 = −0,2k + 1, donc k = 5.',
      'Les solutions sont t ↦ Ce^(−0,2t) + 5. q(0) = 0 donne C + 5 = 0, C = −5 : q(t) = 5 − 5e^(−0,2t) = 5(1 − e^(−0,2t)).',
      'e^(−0,2t) tend vers 0, donc q tend vers 5 : la quantité se stabilise à 5 mg.',
      'q(t) ≥ 4,5 ⇔ 1 − e^(−0,2t) ≥ 0,9 ⇔ e^(−0,2t) ≤ 0,1 ⇔ −0,2t ≤ ln 0,1 ⇔ t ≥ ln 10 / 0,2 ≈ 11,5. La quantité dépasse 4,5 mg au bout d\'environ 11,5 minutes.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : trouver LA primitive qui convient',
    duree: '20 minutes',
    sujet: '<p>Soit f(x) = (2x + 1)/(x² + x + 1). Déterminer la primitive F de f sur ℝ telle que F(0) = 2.</p>',
    etapes: [
      ['Reconnaître une forme', '5 min', 'Le numérateur 2x + 1 est la dérivée du dénominateur u(x) = x² + x + 1 : f est de la forme u\'/u.'],
      ['Vérifier le signe de u', '5 min', 'Le discriminant de x² + x + 1 est 1 − 4 = −3 < 0 : u(x) > 0 pour tout x. On peut écrire ln u.'],
      ['Toutes les primitives', '5 min', 'F(x) = ln(x² + x + 1) + C.'],
      ['Utiliser la condition', '5 min', 'F(0) = ln 1 + C = C = 2. Donc F(x) = ln(x² + x + 1) + 2. Vérifie en dérivant.'],
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Dériver pour vérifier', 'Une primitive se vérifie en 10 secondes : dérive-la.'],
      ['Ajuster la constante', 'Si la forme u\'eᵘ ou u\'/u est « presque » là, multiplie et divise par le nombre qui manque.'],
      ['Réciter les solutions', 'y\' = ay → Ce^(ax) ; y\' = ay + b → Ce^(ax) − b/a.'],
      ['Revoir la 1re', 'Les exercices de ce chapitre utilisent beaucoup l\'exponentielle et la trigonométrie de 1re : révise leurs dérivées.'],
      ['Interpréter', 'Dans un problème concret, termine par la limite : vers quel équilibre la grandeur se stabilise-t-elle ?'],
    ],
  },
  kholle: [
    'Qu\'est-ce qu\'une primitive ? Pourquoi y en a-t-il une infinité ?',
    'Donne cinq primitives usuelles et trois formes composées.',
    'Quelles sont les solutions de y\' = ay ? Donne un exemple concret.',
    'Comment résous-tu y\' = ay + b avec une condition initiale ?',
    'Pourquoi un plat chaud finit-il à la température de la pièce ? Explique avec une équation différentielle.',
  ],
  ressources: [
    ['Vidéo Annabac : déterminer une primitive (Hatier, 2026)', 'https://hatier-clic.fr/bac_mat_09'],
    ['Barbazo Terminale spécialité (Hachette, 2020), chapitre 7 « Primitives, équations différentielles » (p. 208-239)', ''],
    ['Annales du bac de spécialité avec corrigés (APMEP, depuis 2021)', 'https://www.apmep.fr/Annales-Terminale-Generale'],
    ['Exercices d\'annales classés par thème, avec corrigés (CoopMaths, partenaire de l\'APMEP)', 'https://coopmaths.fr/alea/'],
    EDUSCOL,
  ],
};

const integrale = {
  id: 'maths-integrale',
  subject: 'maths',
  title: 'Calcul intégral',
  programme: 'Programme de spécialité mathématiques de Terminale générale, partie « Analyse » : intégrale d\'une fonction continue, lien avec les primitives, propriétés, valeur moyenne, intégration par parties, aire entre deux courbes.',
  duree: 'Environ 4 h',
  intro: `<p>Comment calculer l'aire d'une forme courbe ? Ou l'énergie produite par un panneau solaire dont la puissance change toute la journée ? L'<b>intégrale</b> additionne une infinité de petits morceaux pour obtenir un total.</p>
<p>Le résultat central du chapitre relie deux idées qui semblaient sans rapport : calculer une <b>aire</b> revient à chercher une <b>primitive</b>.</p>`,
  sections: [
    {
      t: 'Intégrale d\'une fonction continue et positive',
      html: `<p class="def">Soit <i>f</i> continue et positive sur [<i>a</i> ; <i>b</i>]. L'<b>intégrale</b> de <i>a</i> à <i>b</i> de <i>f</i>, notée ${int('<i>a</i>', '<i>b</i>')} <i>f</i>(${x}) d${x}, est l'<b>aire</b> du domaine compris entre la courbe, l'axe des abscisses et les droites ${x} = <i>a</i> et ${x} = <i>b</i>, en <b>unités d'aire</b> (u.a.).</p>
<p>L'unité d'aire est l'aire du rectangle construit sur les unités des axes (le rectangle OIKJ). Les unités ne sont pas forcément les mêmes sur les deux axes : si OI = 3 cm et OJ = 2 cm, alors <b>1 u.a. = 3 × 2 = 6 cm²</b>.</p>
<p>Exemple : ${int(0, 1)} ${x} d${x} est l'aire d'un triangle rectangle de côtés 1 et 1 : elle vaut 1/2.</p>
<p><b>Variable muette</b> : la lettre ${x} n'a aucune importance, ${int('<i>a</i>', '<i>b</i>')} <i>f</i>(${x}) d${x} = ${int('<i>a</i>', '<i>b</i>')} <i>f</i>(<i>t</i>) d<i>t</i>. Et ${int('<i>a</i>', '<i>a</i>')} <i>f</i>(${x}) d${x} = 0 (le domaine est un simple segment).</p>
<p><b>Méthode des rectangles</b> : on découpe [<i>a</i> ; <i>b</i>] en <i>n</i> morceaux de largeur (<i>b</i> − <i>a</i>)/<i>n</i>. Si <i>f</i> est croissante, les rectangles « sous » la courbe donnent une somme <i>s</i><sub><i>n</i></sub> et ceux « au-dessus » une somme <i>S</i><sub><i>n</i></sub>, avec <i>s</i><sub><i>n</i></sub> ≤ ${int('<i>a</i>', '<i>b</i>')} <i>f</i> ≤ <i>S</i><sub><i>n</i></sub>. Plus <i>n</i> est grand, plus l'encadrement est précis : les deux sommes tendent vers l'intégrale.</p>`,
      autrement: "L'intégrale, c'est la surface « coloriée » sous la courbe. On peut l'imaginer découpée en une infinité de bandes très fines, dont on additionne les aires.",
    },
    {
      t: 'Intégrale et primitive',
      html: `<p class="def"><b>Théorème fondamental.</b> Si <i>f</i> est continue et positive sur [<i>a</i> ; <i>b</i>], la fonction <i>F</i> : ${x} ↦ ${int('<i>a</i>', x)} <i>f</i>(<i>t</i>) d<i>t</i> est dérivable sur [<i>a</i> ; <i>b</i>] et <i>F</i>' = <i>f</i> : c'est la primitive de <i>f</i> qui s'annule en <i>a</i>.</p>
<p>Conséquence importante : <b>toute fonction continue sur un intervalle admet des primitives</b>, même quand on ne sait pas les écrire avec les fonctions usuelles.</p>
<p class="def">Conséquence : pour toute primitive <i>F</i> de <i>f</i>, <b>${int('<i>a</i>', '<i>b</i>')} <i>f</i>(${x}) d${x} = <i>F</i>(<i>b</i>) − <i>F</i>(<i>a</i>)</b>, que l'on note [<i>F</i>(${x})]<sub><i>a</i></sub><sup><i>b</i></sup>.</p>
<ul><li>${int(0, 2)} ${x}<sup>2</sup> d${x} = [${x}<sup>3</sup>/3]<sub>0</sub><sup>2</sup> = 8/3 − 0 = 8/3.</li>
<li>${int(0, 1)} ${ex(x)} d${x} = [${ex(x)}]<sub>0</sub><sup>1</sup> = e − 1.</li></ul>
<p>Cette formule sert de <b>définition</b> de l'intégrale pour toute fonction continue, même quand elle n'est pas positive.</p>`,
      autrement: "Pour mesurer une aire, inutile de découper : on prend une primitive, on calcule sa valeur à l'arrivée moins sa valeur au départ. Comme un compteur kilométrique : la distance parcourue, c'est la lecture finale moins la lecture initiale.",
    },
    {
      t: 'Fonctions de signe quelconque et propriétés',
      html: `<p>Si <i>f</i> est <b>négative</b> sur [<i>a</i> ; <i>b</i>], l'aire du domaine vaut ${int('<i>a</i>', '<i>b</i>')} (−<i>f</i>(${x})) d${x} : l'intégrale de <i>f</i> est l'<b>opposé de l'aire</b>. Exemple : ${int(0, 'π')} sin ${x} d${x} = 2, mais ${int('π', '2π')} sin ${x} d${x} = −2. L'intégrale est une « aire algébrique ».</p>
<p>Si <i>f</i> <b>change de signe</b>, l'intégrale n'est plus l'aire : on découpe aux points où <i>f</i> s'annule. Sur [0 ; 2π], ${int(0, '2π')} sin ${x} d${x} = 2 − 2 = 0, alors que l'aire coloriée vaut 2 + 2 = 4 u.a.</p>
<p><b>Symétries</b> (sur [−<i>a</i> ; <i>a</i>]) : si <i>f</i> est <b>paire</b> (courbe symétrique par rapport à l'axe des ordonnées), ${int('−<i>a</i>', '<i>a</i>')} <i>f</i> = 2${int(0, '<i>a</i>')} <i>f</i> ; si <i>f</i> est <b>impaire</b> (symétrique par rapport à l'origine), ${int('−<i>a</i>', '<i>a</i>')} <i>f</i> = 0. Exemple : ${int(-1, 1)} ${x}<sup>3</sup> d${x} = 0 sans aucun calcul.</p>
<ul><li><b>Linéarité</b> : ∫(<i>f</i> + <i>g</i>) = ∫<i>f</i> + ∫<i>g</i> et ∫<i>kf</i> = <i>k</i>∫<i>f</i>.</li>
<li><b>Relation de Chasles</b> : ${int('<i>a</i>', '<i>b</i>')} <i>f</i> + ${int('<i>b</i>', '<i>c</i>')} <i>f</i> = ${int('<i>a</i>', '<i>c</i>')} <i>f</i>.</li>
<li><b>Positivité</b> : si <i>f</i> ≥ 0 et <i>a</i> ≤ <i>b</i>, alors ${int('<i>a</i>', '<i>b</i>')} <i>f</i> ≥ 0. <b>Comparaison</b> : si <i>f</i> ≤ <i>g</i>, alors ∫<i>f</i> ≤ ∫<i>g</i>.</li>
<li>Inverser les bornes change le signe : ${int('<i>b</i>', '<i>a</i>')} <i>f</i> = −${int('<i>a</i>', '<i>b</i>')} <i>f</i>.</li></ul>`,
      autrement: "Au-dessus de l'axe, l'aire compte en positif ; en dessous, elle compte en négatif, comme des gains et des pertes sur un compte. Le total peut donc être nul même si les surfaces ne le sont pas.",
    },
    {
      t: 'Applications : aires, valeur moyenne, intégration par parties',
      html: `<p class="def"><b>Aire entre deux courbes</b> : si <i>f</i> ≥ <i>g</i> sur [<i>a</i> ; <i>b</i>], l'aire entre les courbes vaut ${int('<i>a</i>', '<i>b</i>')} (<i>f</i>(${x}) − <i>g</i>(${x})) d${x}.</p>
<p class="def"><b>Valeur moyenne</b> de <i>f</i> sur [<i>a</i> ; <i>b</i>] : μ = 1/(<i>b</i> − <i>a</i>) × ${int('<i>a</i>', '<i>b</i>')} <i>f</i>(${x}) d${x}. C'est la hauteur du rectangle de même aire.<br>Exemple : pour <i>f</i>(${x}) = 2${x}<sup>2</sup> − 5 sur [3 ; 5], μ = (1/2) × [2${x}<sup>3</sup>/3 − 5${x}]<sub>3</sub><sup>5</sup> = (1/2) × (175/3 − 3) = 83/3 ≈ 27,7.</p>
<p class="def"><b>Intégration par parties</b> : ${int('<i>a</i>', '<i>b</i>')} <i>u</i>(${x})<i>v</i>'(${x}) d${x} = [<i>u</i>(${x})<i>v</i>(${x})]<sub><i>a</i></sub><sup><i>b</i></sup> − ${int('<i>a</i>', '<i>b</i>')} <i>u</i>'(${x})<i>v</i>(${x}) d${x}.</p>
<p>Exemple : ${int(0, 1)} ${x}${ex(x)} d${x}. On pose <i>u</i> = ${x} (<i>u</i>' = 1) et <i>v</i>' = ${ex(x)} (<i>v</i> = ${ex(x)}) : [${x}${ex(x)}]<sub>0</sub><sup>1</sup> − ${int(0, 1)} ${ex(x)} d${x} = e − (e − 1) = 1.</p>
<p>Quand on ne trouve pas de primitive, on <b>encadre</b> l'intégrale par la <b>méthode des rectangles</b> (souvent avec un algorithme en Python).</p>`,
      autrement: "L'intégration par parties, c'est échanger un calcul difficile contre un plus facile : on dérive le morceau qui se simplifie (souvent x) et on intègre l'autre.",
    },
  ],
  chezNous: "Avec les coupures d'électricité, beaucoup de familles et d'écoles installent des panneaux solaires. Leur puissance P(t), en kW, monte le matin, est maximale vers midi et retombe le soir. L'énergie produite dans la journée, en kWh, est l'intégrale de P(t) entre le lever et le coucher du soleil : c'est l'aire sous la courbe de puissance. C'est ce calcul qui permet de choisir la taille de la batterie.",
  defs: [
    ['Intégrale', '∫ de a à b de f(x) dx : aire sous la courbe (f ≥ 0), et en général F(b) − F(a).'],
    ['Unité d\'aire', 'Aire du rectangle construit sur les unités des deux axes.'],
    ['Crochet', '[F(x)] de a à b = F(b) − F(a).'],
    ['Aire algébrique', 'Les parties sous l\'axe comptent négativement.'],
    ['Relation de Chasles', '∫ de a à b + ∫ de b à c = ∫ de a à c.'],
    ['Linéarité', '∫(f + g) = ∫f + ∫g et ∫kf = k∫f.'],
    ['Valeur moyenne', 'μ = 1/(b − a) × ∫ de a à b de f.'],
    ['Intégration par parties', '∫uv\' = [uv] − ∫u\'v.'],
    ['Méthode des rectangles', 'Encadrement d\'une aire par des sommes d\'aires de rectangles : sₙ ≤ I ≤ Sₙ.'],
    ['Variable muette', 'La lettre utilisée dans l\'intégrale ne change rien : ∫f(x)dx = ∫f(t)dt.'],
    ['Théorème fondamental', 'x ↦ ∫ de a à x de f(t) dt est la primitive de f qui s\'annule en a.'],
  ],
  fiche: {
    essentiel: [
      'f continue et positive : ∫ de a à b de f(x) dx = aire sous la courbe, en unités d\'aire.',
      '∫ de a à b de f(x) dx = F(b) − F(a) pour toute primitive F de f.',
      'Sous l\'axe, l\'intégrale compte négativement ; inverser les bornes change le signe.',
      'Linéarité, Chasles, positivité, comparaison.',
      'Aire entre deux courbes (f ≥ g) : ∫(f − g). Valeur moyenne : μ = 1/(b − a) ∫ f.',
      'Intégration par parties : ∫uv\' = [uv] − ∫u\'v ; on dérive le morceau qui se simplifie.',
    ],
    retenir: 'Calculer une intégrale, c\'est mesurer une aire algébrique grâce à une primitive : F(b) − F(a). Avec les propriétés, la valeur moyenne et l\'intégration par parties, on calcule des aires, des moyennes et des totaux (énergie, distance, quantité).',
    pieges: [
      'Une intégrale peut être négative : ce n\'est une aire que si f ≥ 0.',
      'Pour l\'aire entre deux courbes, vérifie laquelle est au-dessus.',
      'Si f change de signe, aire ≠ intégrale : découpe avec Chasles.',
      'N\'oublie pas de convertir les unités d\'aire en cm² si l\'énoncé le demande.',
    ],
  },
  mind: [
    { t: 'Définition', items: ['Aire sous la courbe', 'Unité d\'aire', 'f continue'] },
    { t: 'Calcul', items: ['F(b) − F(a)', 'Crochet', 'Primitives'] },
    { t: 'Propriétés', items: ['Linéarité', 'Chasles', 'Positivité'] },
    { t: 'Applications', items: ['Aire entre courbes', 'Valeur moyenne', 'Énergie, distance'] },
    { t: 'Techniques', items: ['Par parties', 'Rectangles', 'Python'] },
  ],
  schema: { kind: 'flow', titre: 'Calculer l\'aire entre deux courbes', consigne: 'Touche chaque étape.', steps: [
    { t: 'Repérer les bornes', sub: 'intersections', d: 'Exemple : f(x) = x et g(x) = x² se coupent en 0 et 1.' },
    { t: 'Qui est au-dessus ?', sub: 'signe de f − g', d: 'Sur [0 ; 1], x − x² = x(1 − x) ≥ 0 : f est au-dessus.' },
    { t: 'Écrire l\'intégrale', sub: '∫(f − g)', d: 'Aire = ∫ de 0 à 1 de (x − x²) dx.' },
    { t: 'Primitive', sub: 'F(b) − F(a)', d: '[x²/2 − x³/3] de 0 à 1 = 1/2 − 1/3 = 1/6.' },
    { t: 'Unités', sub: 'u.a. → cm²', d: 'Aire = 1/6 u.a. Si 1 unité = 2 cm, 1 u.a. = 4 cm², donc l\'aire vaut 2/3 cm².' },
  ] },
  interactifs: [
    { kind: 'graphe', titre: 'Une aire sous une courbe', consigne: 'Courbe de f(x) = x² sur [0 ; 2].', xlabel: 'x', ylabel: 'f(x)', ymin: 0, ymax: 4.5, xmin: 0, xmax: 2,
      series: [{ nom: 'f(x) = x²', col: '#7a4fb3', pts: Array.from({ length: 21 }, (_, k) => [k / 10, Math.round((k / 10) ** 2 * 100) / 100]) }],
      questions: [
        { q: 'Calcule l\'aire sous la courbe entre 0 et 2 (en unités d\'aire, valeur décimale).', type: 'num', rep: 2.67, tol: 0.05, unit: 'u.a.', e: '∫ de 0 à 2 de x² dx = [x³/3] = 8/3 ≈ 2,67 u.a.' },
        { q: 'Quelle est la valeur moyenne de f sur [0 ; 2] ?', type: 'qcm', o: ['4/3', '2', '8/3'], a: 0, e: 'μ = (1/2) × 8/3 = 4/3.' },
      ] },
  ],
  quiz: [
    { q: '∫ de 0 à 1 de 2x dx vaut…', o: ['1', '2', '1/2'], a: 0, e: '[x²] de 0 à 1 = 1.', n: 'Calcul' },
    { q: '∫ de 0 à 1 de eˣ dx vaut…', o: ['e', 'e − 1', '1'], a: 1, e: '[eˣ] de 0 à 1 = e − 1.', n: 'Calcul' },
    { q: '∫ de 1 à e de 1/x dx vaut…', o: ['1', 'e', '0'], a: 0, e: '[ln x] de 1 à e = 1 − 0.', n: 'Calcul' },
    { q: '∫ de 0 à π de sin x dx vaut…', o: ['0', '2', '−2'], a: 1, e: '[−cos x] de 0 à π = 1 − (−1) = 2.', n: 'Calcul' },
    { q: 'Si f est négative sur [a ; b] (a < b), son intégrale est…', o: ['positive', 'négative ou nulle', 'toujours nulle'], a: 1, e: 'C\'est l\'opposé de l\'aire.', n: 'Signe' },
    { q: '∫ de 2 à 0 de f est égale à…', o: ['∫ de 0 à 2 de f', '−∫ de 0 à 2 de f', '0'], a: 1, e: 'Inverser les bornes change le signe.', n: 'Propriétés' },
    { q: '∫ de 0 à 1 de f + ∫ de 1 à 3 de f est égale à…', o: ['∫ de 0 à 3 de f', '∫ de 1 à 3 de f', '∫ de 0 à 4 de f'], a: 0, e: 'Relation de Chasles.', n: 'Propriétés' },
    { q: 'La valeur moyenne de f sur [0 ; 4] est…', o: ['(1/4)∫ de 0 à 4 de f', '4∫ de 0 à 4 de f', '(f(0) + f(4))/2'], a: 0, e: 'μ = 1/(b − a) × ∫ f.', n: 'Valeur moyenne' },
    { q: 'Pour calculer ∫ x·eˣ dx par parties, on pose en général…', o: ['u = x et v\' = eˣ', 'u = eˣ et v\' = x', 'u = x·eˣ et v\' = 1'], a: 0, e: 'On dérive x (qui devient 1) et on intègre eˣ.', n: 'Par parties' },
    { q: 'Si OI = 3 cm et OJ = 2 cm, 1 u.a. vaut…', o: ['5 cm²', '6 cm²', '9 cm²'], a: 1, e: '3 cm × 2 cm = 6 cm².', n: 'Unités' },
    { q: '∫ de −2 à 2 de x³ dx vaut…', o: ['0', '8', '16'], a: 0, e: 'x³ est impaire : sur un intervalle symétrique, l\'intégrale est nulle.', n: 'Symétries' },
    { q: 'Si 1 unité = 3 cm sur chaque axe, 1 u.a. vaut…', o: ['3 cm²', '6 cm²', '9 cm²'], a: 2, e: '3 cm × 3 cm = 9 cm².', n: 'Unités' },
  ],
  game: { kind: 'classify', titre: 'Positive ou négative ?', consigne: 'Sans tout calculer, décide du signe de chaque intégrale.', cats: ['Positive', 'Négative'], items: [
    ['∫ de 0 à 1 de x² dx', 0, 'x² ≥ 0 et 0 < 1.'],
    ['∫ de −1 à 0 de x³ dx', 1, 'x³ ≤ 0 sur [−1 ; 0] : elle vaut −1/4.'],
    ['∫ de 0 à π de sin x dx', 0, 'Elle vaut 2.'],
    ['∫ de π à 2π de sin x dx', 1, 'sin ≤ 0 sur [π ; 2π] : elle vaut −2.'],
    ['∫ de 1 à 2 de −eˣ dx', 1, '−eˣ < 0.'],
    ['∫ de 0 à 1 de (x − 2) dx', 1, 'x − 2 < 0 sur [0 ; 1] : elle vaut −3/2.'],
    ['∫ de 2 à 0 de x dx', 1, 'Bornes inversées : −∫ de 0 à 2 de x dx = −2.'],
    ['∫ de −1 à 1 de x² dx', 0, 'x² ≥ 0 : elle vaut 2/3.'],
  ] },
  bac: {
    titre: 'Exercice type bac : aire sous la courbe de x·e^(−x)',
    duree: '40 minutes',
    contexte: `<p>On considère la fonction <i>f</i> définie sur [0 ; +∞[ par <i>f</i>(${x}) = ${x}${ex('−x')}, et le domaine D compris entre sa courbe, l'axe des abscisses et les droites ${x} = 0 et ${x} = 1.</p>`,
    questions: [
      'Justifier que f est positive sur [0 ; 1].',
      'Montrer que F(x) = −(x + 1)e^(−x) est une primitive de f.',
      'Calculer l\'aire de D en unités d\'aire, puis en donner une valeur approchée à 10⁻² près.',
      'Retrouver ce résultat par une intégration par parties.',
      'Quelle est la valeur moyenne de f sur [0 ; 1] ?',
    ],
    corrige: [
      'x ≥ 0 et e^(−x) > 0, donc f(x) ≥ 0.',
      'F\'(x) = −e^(−x) + (x + 1)e^(−x) = x·e^(−x) = f(x).',
      'Aire = F(1) − F(0) = −2e^(−1) + 1 = 1 − 2/e ≈ 0,26 u.a.',
      'u = x, v\' = e^(−x), donc u\' = 1, v = −e^(−x) : ∫ = [−x·e^(−x)] de 0 à 1 + ∫ de 0 à 1 de e^(−x) dx = −1/e + [−e^(−x)] de 0 à 1 = −1/e + 1 − 1/e = 1 − 2/e.',
      'μ = 1/(1 − 0) × (1 − 2/e) = 1 − 2/e ≈ 0,26.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : l\'aire entre deux courbes',
    duree: '25 minutes',
    sujet: '<p>Calculer l\'aire du domaine compris entre les courbes de f(x) = x et g(x) = x², sur [0 ; 1]. Sur le graphique, 1 unité vaut 2 cm sur chaque axe.</p>',
    etapes: [
      ['Comparer les deux fonctions', '6 min', 'f(x) − g(x) = x − x² = x(1 − x), positif sur [0 ; 1] : la droite est au-dessus de la parabole.'],
      ['Écrire l\'intégrale', '4 min', 'Aire = ∫ de 0 à 1 de (x − x²) dx.'],
      ['Calculer', '8 min', 'Une primitive de x − x² est x²/2 − x³/3. Aire = (1/2 − 1/3) − 0 = 1/6 u.a.'],
      ['Convertir', '7 min', '1 u.a. = 2 cm × 2 cm = 4 cm². Aire = 4/6 = 2/3 cm², soit environ 0,67 cm².'],
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Primitive d\'abord', 'Le calcul d\'une intégrale commence toujours par une primitive : relis le chapitre précédent.'],
      ['Le crochet', 'Écris [F(x)] de a à b avant de remplacer : moins d\'erreurs de signe.'],
      ['Aire ou intégrale ?', 'Si la fonction change de signe, découpe avec Chasles.'],
      ['Par parties', 'Pose u = le morceau qui se simplifie en le dérivant (souvent x), v\' = l\'autre.'],
      ['QCM du bac', 'Lis la consigne : faut-il justifier ? Une mauvaise réponse enlève-t-elle des points ? Si non, réponds à toutes les questions. Teste les propositions (dériver une primitive proposée, calculer à la calculatrice) au lieu de tout refaire.'],
    ],
  },
  kholle: [
    'Que représente l\'intégrale d\'une fonction positive ?',
    'Comment calcule-t-on une intégrale avec une primitive ?',
    'Pourquoi une intégrale peut-elle être négative ?',
    'Comment calcule-t-on l\'aire entre deux courbes ? Et une valeur moyenne ?',
    'Explique l\'intégration par parties sur l\'exemple de ∫ x·eˣ dx.',
    'Donne un exemple concret où une intégrale calcule un total (énergie, distance…).',
  ],
  ressources: [
    ['Barbazo Terminale spécialité (Hachette, 2020), chapitre 8 « Calcul intégral » (p. 240-271)', ''],
    ['Annales du bac de spécialité avec corrigés (APMEP, depuis 2021)', 'https://www.apmep.fr/Annales-Terminale-Generale'],
    ['Exercices d\'annales classés par thème, avec corrigés (CoopMaths, partenaire de l\'APMEP)', 'https://coopmaths.fr/alea/'],
    EDUSCOL,
  ],
};

export default [trigo, primitives, integrale];
