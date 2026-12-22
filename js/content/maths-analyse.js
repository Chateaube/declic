// Terminale générale — Spécialité mathématiques — Analyse : limites de fonctions,
// dérivation-convexité-continuité, fonction logarithme népérien.
// Ordre et pages du manuel Barbazo Terminale spécialité (Hachette, 2020), chapitres 3, 4 et 6 ;
// contenus du programme officiel (BO spécial n° 8 du 25 juillet 2019).
const x = '<i>x</i>', fx = '<i>f</i>(<i>x</i>)', ex = (p) => `e<sup>${p}</sup>`, lim = (a) => `lim<sub>${a}</sub>`;

const limites = {
  id: 'maths-limites-fonctions',
  subject: 'maths',
  title: 'Limites de fonctions',
  programme: 'Programme de spécialité mathématiques de Terminale générale, partie « Analyse » : limites de fonctions, asymptotes, opérations, composition, comparaison, croissances comparées.',
  duree: 'Environ 3 h',
  intro: `<p>Que devient un coût moyen quand on produit de plus en plus ? Que se passe-t-il quand on s'approche d'une valeur interdite ? Les <b>limites</b> décrivent le comportement d'une fonction « aux bords » : quand ${x} devient très grand, ou quand ${x} s'approche d'un nombre.</p>
<p>Ce chapitre prolonge les limites de suites : les règles de calcul sont les mêmes. Il sert ensuite dans toute l'étude de fonction (tableau de variations complet, asymptotes, théorème des valeurs intermédiaires).</p>`,
  sections: [
    {
      t: 'Limites en +∞ et en −∞',
      html: `<p class="def">${fx} tend vers <b>+∞</b> quand ${x} tend vers +∞ si ${fx} finit par dépasser n'importe quel nombre, aussi grand soit-il. ${fx} tend vers le <b>réel ℓ</b> si ${fx} finit par être aussi proche de ℓ que l'on veut.</p>
<p>Si ${lim('x→+∞')} ${fx} = ℓ, la droite d'équation <i>y</i> = ℓ est <b>asymptote horizontale</b> à la courbe en +∞ (de même en −∞).</p>
<div class="tbl"><table><thead><tr><th>Fonction</th><th>en +∞</th><th>en −∞</th></tr></thead><tbody>
<tr><td>${x}<sup>2</sup>, ${x}<sup>4</sup>…(puissance paire)</td><td>+∞</td><td>+∞</td></tr>
<tr><td>${x}, ${x}<sup>3</sup>…(puissance impaire)</td><td>+∞</td><td>−∞</td></tr>
<tr><td>√${x}</td><td>+∞</td><td>non définie</td></tr>
<tr><td>1/${x}, 1/${x}<sup>2</sup></td><td>0</td><td>0</td></tr>
<tr><td>${ex(x)}</td><td>+∞</td><td>0</td></tr></tbody></table></div>`,
      autrement: "Une limite en +∞, c'est regarder la courbe tout au bout, à droite : monte-t-elle sans fin, ou se colle-t-elle à une droite horizontale ?",
    },
    {
      t: 'Limite en un réel a',
      html: `<p class="def">${fx} tend vers +∞ quand ${x} tend vers <i>a</i> si ${fx} devient aussi grand que l'on veut dès que ${x} est assez proche de <i>a</i>. La droite d'équation ${x} = <i>a</i> est alors <b>asymptote verticale</b> à la courbe.</p>
<p>Souvent, il faut distinguer la <b>limite à gauche</b> (${x} &lt; <i>a</i>) et la <b>limite à droite</b> (${x} &gt; <i>a</i>). Exemple : 1/${x} tend vers −∞ quand ${x} tend vers 0 par valeurs négatives, et vers +∞ par valeurs positives.</p>
<p>Exemples de référence : 1/${x} tend vers +∞ quand ${x} → 0 avec ${x} &gt; 0, et vers −∞ avec ${x} &lt; 0 ; 1/${x}<sup>2</sup> tend vers +∞ en 0 des deux côtés.</p>
<p><b>Méthode pour un quotient « nombre / 0 »</b> : le numérateur tend vers un nombre non nul ; on étudie le <b>signe du dénominateur</b> près de <i>a</i>. Exemple : (2${x} + 1)/(${x} − 1) quand ${x} → 1 par valeurs supérieures : le numérateur tend vers 3, le dénominateur tend vers 0 en restant positif, donc la limite est +∞.</p>`,
      autrement: "Une asymptote verticale, c'est un mur : plus on s'en approche, plus la courbe s'envole vers le haut ou plonge vers le bas, sans jamais le toucher.",
    },
    {
      t: 'Opérations et formes indéterminées',
      html: `<p>On additionne, multiplie et divise les limites avec les <b>mêmes tableaux que pour les suites</b> (en +∞, en −∞ ou en un réel <i>a</i>), sauf dans les quatre <b>formes indéterminées</b> : « ∞ − ∞ », « 0 × ∞ », « ∞/∞ » et « 0/0 ». Il faut alors transformer l'écriture.</p>
<ul><li><b>Polynôme en ±∞</b> : il a la même limite que son terme de plus haut degré. Exemple : ${x}<sup>3</sup> − 5${x}<sup>2</sup> + 1 = ${x}<sup>3</sup>(1 − 5/${x} + 1/${x}<sup>3</sup>) tend vers +∞ en +∞.</li>
<li><b>Quotient de polynômes en ±∞</b> : on factorise en haut et en bas par le terme de plus haut degré. Exemple : (2${x}<sup>2</sup> − 3)/(${x}<sup>2</sup> + 1) = (2 − 3/${x}<sup>2</sup>)/(1 + 1/${x}<sup>2</sup>) tend vers 2 : asymptote <i>y</i> = 2.</li>
<li><b>Racines</b> : on multiplie par l'expression conjuguée. Exemple : √(${x} + 1) − √${x} = 1/(√(${x} + 1) + √${x}) tend vers 0.</li></ul>`,
      autrement: "Une forme indéterminée, c'est un match nul apparent : deux forces s'opposent et on ne sait pas qui gagne. En factorisant, on découvre le terme le plus fort.",
    },
    {
      t: 'Composition, comparaison et croissances comparées',
      html: `<p><b>Composition</b> : pour trouver la limite de <i>g</i>(<i>u</i>(${x})), on cherche d'abord la limite de <i>u</i>(${x}), puis la limite de <i>g</i> en ce point. Exemple : ${ex('−x²')} en +∞ : −${x}<sup>2</sup> tend vers −∞ et ${ex('X')} tend vers 0 quand X → −∞, donc ${ex('−x²')} tend vers 0.</p>
<p><b>Comparaison</b> : si ${fx} ≥ <i>g</i>(${x}) et <i>g</i> tend vers +∞, alors <i>f</i> tend vers +∞. <b>Gendarmes</b> : si <i>g</i> ≤ <i>f</i> ≤ <i>h</i> et si <i>g</i> et <i>h</i> ont la même limite ℓ, alors <i>f</i> tend vers ℓ. Exemple : −1/${x} ≤ sin(${x})/${x} ≤ 1/${x} pour ${x} &gt; 0, donc sin(${x})/${x} tend vers 0 en +∞.</p>
<p><b>Fonctions et suites</b> : si <i>u</i><sub><i>n</i></sub> = <i>f</i>(<i>n</i>) et si <i>f</i> tend vers ℓ en +∞, alors (<i>u</i><sub><i>n</i></sub>) tend aussi vers ℓ. Et si <i>u</i><sub><i>n</i></sub> tend vers <i>a</i> et <i>f</i> tend vers <i>b</i> en <i>a</i>, alors <i>f</i>(<i>u</i><sub><i>n</i></sub>) tend vers <i>b</i>.</p>
<p class="def"><b>Croissances comparées</b> : en +∞, l'exponentielle l'emporte sur toute puissance de ${x} : ${ex(x)}/${x}<sup><i>n</i></sup> tend vers +∞ ; en −∞, ${x}<sup><i>n</i></sup>${ex(x)} tend vers 0.</p>`,
      autrement: "Dans la course vers l'infini, l'exponentielle est toujours la plus rapide : elle finit par écraser n'importe quelle puissance de x.",
    },
  ],
  chezNous: "Une coopérative de vanille de la SAVA a des frais fixes (local, transport) et un coût pour chaque kilo préparé. Son coût moyen par kilo s'écrit C(x) = 2 000/x + 15 (en milliers d'ariary, valeurs inventées). Quand la production x augmente, 2 000/x tend vers 0 : le coût moyen se rapproche de 15 sans jamais l'atteindre. La droite y = 15 est une asymptote horizontale : produire plus fait baisser le coût moyen, mais de moins en moins.",
  defs: [
    ['Limite infinie', "f(x) devient aussi grand (ou aussi négatif) que l'on veut."],
    ['Limite finie ℓ', "f(x) devient aussi proche de ℓ que l'on veut."],
    ['Asymptote horizontale', 'Droite y = ℓ quand f tend vers ℓ en +∞ ou en −∞.'],
    ['Asymptote verticale', 'Droite x = a quand f tend vers ±∞ quand x tend vers a.'],
    ['Limite à gauche / à droite', 'Limite quand x tend vers a en restant inférieur / supérieur à a.'],
    ['Forme indéterminée', '∞ − ∞, 0 × ∞, ∞/∞ ou 0/0 : il faut transformer l\'écriture.'],
    ['Terme dominant', 'Terme de plus haut degré d\'un polynôme, qui donne sa limite en ±∞.'],
    ['Composition', 'Limite de g(u(x)) : limite de u, puis limite de g en ce point.'],
    ['Théorème des gendarmes', 'Une fonction encadrée par deux fonctions de même limite ℓ tend vers ℓ.'],
    ['Croissances comparées', 'eˣ/xⁿ → +∞ en +∞ ; xⁿeˣ → 0 en −∞.'],
  ],
  fiche: {
    essentiel: [
      'Limite en +∞ finie ℓ : asymptote horizontale y = ℓ. Limite infinie en a : asymptote verticale x = a.',
      'Limites de référence : xⁿ, √x, 1/x, eˣ (en +∞ : +∞ sauf 1/x → 0 ; eˣ → 0 en −∞).',
      'Formes indéterminées : ∞ − ∞, 0 × ∞, ∞/∞, 0/0 → factoriser par le terme dominant ou utiliser le conjugué.',
      '« Nombre / 0 » : étudier le signe du dénominateur (limite à gauche, à droite).',
      'Composition : limite de u, puis de g en ce point. Comparaison et gendarmes comme pour les suites.',
      'Croissances comparées : eˣ l\'emporte sur toute puissance de x.',
    ],
    retenir: 'Calculer une limite, c\'est d\'abord essayer directement ; si on tombe sur une forme indéterminée, on transforme l\'écriture (terme dominant, conjugué, croissances comparées), puis on interprète graphiquement (asymptote).',
    pieges: [
      '« ∞ − ∞ » ne vaut pas 0 et « ∞/∞ » ne vaut pas 1 : ce sont des formes indéterminées.',
      'En un réel a, pense à séparer limite à gauche et limite à droite.',
      'Une limite finie en +∞ ne veut pas dire que la courbe ne coupe jamais son asymptote.',
    ],
  },
  mind: [
    { t: 'En ±∞', items: ['Limite finie ℓ', 'Asymptote y = ℓ', 'Limite infinie'] },
    { t: 'En un réel a', items: ['Asymptote x = a', 'À gauche / à droite', 'Signe du dénominateur'] },
    { t: 'Opérations', items: ['Somme, produit, quotient', '4 formes indéterminées', 'Terme dominant', 'Conjugué'] },
    { t: 'Théorèmes', items: ['Composition', 'Comparaison', 'Gendarmes'] },
    { t: 'Croissances comparées', items: ['eˣ/xⁿ → +∞', 'xⁿeˣ → 0 en −∞'] },
  ],
  schema: { kind: 'flow', titre: 'Calculer une limite : la marche à suivre', consigne: 'Touche chaque étape pour voir comment on avance.', steps: [
    { t: 'Essayer directement', sub: 'limites de référence', d: 'On remplace par les limites connues et on applique les règles d\'opération.' },
    { t: 'Forme indéterminée ?', sub: '∞ − ∞, 0 × ∞, ∞/∞, 0/0', d: 'Si oui, les règles ne suffisent pas : il faut transformer l\'écriture.' },
    { t: 'Transformer', sub: 'terme dominant, conjugué', d: 'On factorise par le terme le plus fort, ou on multiplie par l\'expression conjuguée.' },
    { t: 'Composer ou comparer', sub: 'g(u(x)), gendarmes', d: 'Pour une composée, on enchaîne les limites ; pour une fonction qui oscille, on l\'encadre.' },
    { t: 'Croissances comparées', sub: 'eˣ gagne', d: 'Quand une exponentielle affronte une puissance de x, l\'exponentielle impose sa limite.' },
    { t: 'Interpréter', sub: 'asymptote', d: 'Limite finie en ±∞ : asymptote horizontale. Limite infinie en a : asymptote verticale.' },
  ] },
  interactifs: [
    { kind: 'graphe', titre: 'Lire une limite sur une courbe', consigne: 'Courbe de f(x) = (2x + 1)/(x − 1) pour x > 1.', xlabel: 'x', ylabel: 'f(x)', ymin: 0, ymax: 18, xmin: 1, xmax: 15,
      series: [{ nom: 'f(x) = (2x + 1)/(x − 1)', col: '#2e86ab', pts: [1.2, 1.3, 1.5, 1.75, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15].map((t) => [t, Math.round((2 * t + 1) / (t - 1) * 100) / 100]) }],
      questions: [
        { q: 'Vers quelle valeur f(x) semble-t-elle tendre quand x devient très grand ?', type: 'num', rep: 2, tol: 0.3, unit: '', e: 'En factorisant par x : (2 + 1/x)/(1 − 1/x) tend vers 2. La droite y = 2 est asymptote horizontale.' },
        { q: 'Que se passe-t-il quand x se rapproche de 1 (en restant supérieur à 1) ?', type: 'qcm', o: ['f(x) tend vers +∞ : asymptote verticale x = 1', 'f(x) tend vers 3', 'f(x) tend vers 0'], a: 0, e: 'Le numérateur tend vers 3 et le dénominateur tend vers 0 en restant positif : la limite est +∞.' },
      ] },
  ],
  quiz: [
    { q: 'Quelle est la limite de x³ en −∞ ?', o: ['+∞', '−∞', '0'], a: 1, e: 'Puissance impaire : elle garde le signe de x.', n: 'Limites de référence' },
    { q: 'Quelle est la limite de eˣ en −∞ ?', o: ['−∞', '0', '1'], a: 1, e: 'L\'exponentielle tend vers 0 en −∞ : l\'axe des abscisses est asymptote.', n: 'Limites de référence' },
    { q: 'Laquelle n\'est PAS une forme indéterminée ?', o: ['∞ − ∞', '0 × ∞', '∞ + ∞'], a: 2, e: '∞ + ∞ = ∞ : pas d\'indétermination.', n: 'Formes indéterminées' },
    { q: 'Limite en +∞ de (3x² − x)/(x² + 4) ?', o: ['3', '+∞', '−1/4'], a: 0, e: 'Factorisation par x² : (3 − 1/x)/(1 + 4/x²) tend vers 3.', n: 'Terme dominant' },
    { q: 'Limite en +∞ de x² − 10x ?', o: ['−∞', '+∞', '0'], a: 1, e: 'Le terme dominant est x², qui tend vers +∞.', n: 'Terme dominant' },
    { q: 'Si f tend vers 4 en +∞, alors…', o: ['la droite y = 4 est asymptote horizontale', 'la droite x = 4 est asymptote verticale', 'f(4) = 0'], a: 0, e: 'Limite finie en l\'infini : asymptote horizontale.', n: 'Asymptotes' },
    { q: 'Limite de 1/(x − 2) quand x → 2 avec x < 2 ?', o: ['+∞', '−∞', '0'], a: 1, e: 'x − 2 tend vers 0 en restant négatif : 1/(x − 2) tend vers −∞.', n: 'Limite en un réel' },
    { q: 'Limite de e^(−x) en +∞ ?', o: ['+∞', '0', '−∞'], a: 1, e: '−x tend vers −∞ et eˣ tend vers 0 en −∞ : composition.', n: 'Composition' },
    { q: 'Limite de eˣ/x³ en +∞ ?', o: ['0', '+∞', '1'], a: 1, e: 'Croissances comparées : l\'exponentielle l\'emporte.', n: 'Croissances comparées' },
    { q: 'Limite de x²eˣ en −∞ ?', o: ['+∞', '0', '−∞'], a: 1, e: 'Croissances comparées en −∞ : xⁿeˣ tend vers 0.', n: 'Croissances comparées' },
  ],
  game: { kind: 'classify', titre: 'Indéterminée ou pas ?', consigne: 'Pour chaque calcul de limite, décide si l\'on tombe sur une forme indéterminée.', cats: ['Forme indéterminée', 'Pas de forme indéterminée'], items: [
    ['x² − x en +∞', 0, '« +∞ − ∞ » : il faut factoriser.'],
    ['x² + x en +∞', 1, '+∞ + ∞ = +∞.'],
    ['(x + 1)/x en +∞', 0, '« ∞/∞ ».'],
    ['eˣ/x en +∞', 0, '« ∞/∞ », levée par les croissances comparées.'],
    ['x·eˣ en +∞', 1, '+∞ × +∞ = +∞.'],
    ['x·eˣ en −∞', 0, '« ∞ × 0 », levée par les croissances comparées.'],
    ['3/x² en 0', 1, '3 / 0⁺ = +∞.'],
    ['(x² − 1)/(x − 1) en 1', 0, '« 0/0 » : on factorise x² − 1 = (x − 1)(x + 1).'],
  ] },
  bac: {
    titre: 'Exercice type bac : comparer eˣ et x',
    duree: '35 minutes',
    contexte: `<p>On considère la fonction <i>f</i> définie sur ℝ par ${fx} = ${ex(x)} − ${x}.</p>`,
    questions: [
      'Déterminer la limite de f en −∞.',
      'Montrer que, pour x ≠ 0, f(x) = x(eˣ/x − 1). En déduire la limite de f en +∞.',
      'Calculer f\'(x), étudier son signe et dresser le tableau de variations de f.',
      'En déduire que, pour tout réel x, eˣ > x.',
    ],
    corrige: [
      'En −∞, eˣ tend vers 0 et −x tend vers +∞ : f tend vers +∞.',
      'x(eˣ/x − 1) = eˣ − x. En +∞, eˣ/x tend vers +∞ (croissances comparées), donc eˣ/x − 1 tend vers +∞ et f tend vers +∞ (produit de deux limites +∞).',
      'f\'(x) = eˣ − 1, négatif si x < 0, nul en 0, positif si x > 0. f est décroissante sur ]−∞ ; 0], croissante sur [0 ; +∞[, de minimum f(0) = 1.',
      'Le minimum de f est 1 > 0, donc f(x) > 0 pour tout x, c\'est-à-dire eˣ > x.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : trouver les asymptotes d\'une courbe',
    duree: '25 minutes',
    sujet: '<p>Soit g définie sur ℝ \\ {2} par g(x) = (3x + 1)/(x − 2). Déterminer les asymptotes à sa courbe.</p>',
    etapes: [
      ['Repérer les bords du domaine', '5 min', 'Il faut étudier g en −∞, en +∞, et en 2 à gauche et à droite.'],
      ['Limites en ±∞', '7 min', 'Forme ∞/∞. En factorisant par x : g(x) = (3 + 1/x)/(1 − 2/x), qui tend vers 3. Asymptote horizontale y = 3 en −∞ et en +∞.'],
      ['Limites en 2', '8 min', 'Le numérateur tend vers 7 > 0. Si x > 2, x − 2 tend vers 0 en restant positif : g tend vers +∞. Si x < 2 : g tend vers −∞. Asymptote verticale x = 2.'],
      ['Vérifier et conclure', '5 min', 'Trace la courbe à la calculatrice : elle a bien deux branches de part et d\'autre de x = 2, collées à y = 3 aux extrémités.'],
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Le réflexe « remplacer d\'abord »', 'Commence toujours par tester les limites connues : souvent, il n\'y a rien à transformer.'],
      ['Reconnaître les 4 formes indéterminées', 'Apprends-les par cœur : ∞ − ∞, 0 × ∞, ∞/∞, 0/0.'],
      ['Terme dominant', 'Polynômes et fractions de polynômes : factorise par la plus haute puissance.'],
      ['Tableau de variations complet', 'Mets toujours les limites aux bornes, et justifie-les même si l\'énoncé ne le demande pas.'],
      ['Toujours interpréter', 'Une limite finie en ±∞ ou infinie en a donne une asymptote : écris-le, cela rapporte des points.'],
    ],
  },
  kholle: [
    'Quelles sont les quatre formes indéterminées ? Donne un exemple de chacune.',
    'Comment trouve-t-on la limite d\'un polynôme en +∞ ?',
    'Explique ce qu\'est une asymptote horizontale, puis une asymptote verticale.',
    'Que disent les croissances comparées ? Donne un exemple.',
    'Comment calcule-t-on la limite d\'une fonction composée ?',
    'Pourquoi faut-il parfois distinguer limite à gauche et limite à droite ?',
  ],
  ressources: [
    ['Vidéo Annabac : asymptotes (Hatier, 2026)', 'https://hatier-clic.fr/bac_mat_06'],
    ['Barbazo Terminale spécialité (Hachette, 2020), chapitre 3 « Limites de fonctions » (p. 74-107)', ''],
    ['Annales du bac de spécialité avec corrigés (APMEP, depuis 2021)', 'https://www.apmep.fr/Annales-Terminale-Generale'],
    ['Exercices d\'annales classés par thème, avec corrigés (CoopMaths, partenaire de l\'APMEP)', 'https://coopmaths.fr/alea/'],
    ['Programmes de mathématiques du lycée (Éduscol)', 'https://eduscol.education.gouv.fr/1723/programmes-et-ressources-en-mathematiques-voie-gt'],
  ],
};

const derivation = {
  id: 'maths-derivation',
  subject: 'maths',
  title: 'Dérivation, convexité et continuité',
  programme: 'Programme de spécialité mathématiques de Terminale générale, partie « Analyse » : dérivée d\'une composée, dérivée seconde, convexité, continuité, théorème des valeurs intermédiaires.',
  duree: 'Environ 4 h',
  intro: `<p>En 1re, la dérivée t'a appris si une fonction monte ou descend. En Terminale, on va plus loin : la <b>dérivée seconde</b> dit si la courbe se courbe vers le haut ou vers le bas (<b>convexité</b>), et le <b>théorème des valeurs intermédiaires</b> permet de prouver qu'une équation a une solution, même quand on ne sait pas la calculer.</p>
<p>Ces outils reviennent dans presque tous les sujets de bac, souvent dans le même exercice que les limites et l'exponentielle.</p>`,
  sections: [
    {
      t: 'Compléments de dérivation',
      html: `<p>Rappels de 1re : (<i>u</i> + <i>v</i>)' = <i>u</i>' + <i>v</i>' ; (<i>uv</i>)' = <i>u</i>'<i>v</i> + <i>uv</i>' ; (<i>u</i>/<i>v</i>)' = (<i>u</i>'<i>v</i> − <i>uv</i>')/<i>v</i><sup>2</sup> ; (${ex(x)})' = ${ex(x)}.</p>
<p class="def">La <b>composée de <i>u</i> par <i>v</i></b>, notée <i>v</i> ∘ <i>u</i>, est la fonction ${x} ↦ <i>v</i>(<i>u</i>(${x})). Elle est définie pour les ${x} du domaine de <i>u</i> dont l'image <i>u</i>(${x}) est dans le domaine de <i>v</i>.</p>
<p>Exemple : <i>u</i>(${x}) = 3${x} − 6 et <i>v</i>(${x}) = √${x}. Alors <i>v</i> ∘ <i>u</i>(${x}) = √(3${x} − 6), définie pour 3${x} − 6 ≥ 0, soit ${x} ≥ 2 ; et <i>u</i> ∘ <i>v</i>(${x}) = 3√${x} − 6, définie sur [0 ; +∞[. En général, <i>v</i> ∘ <i>u</i> ≠ <i>u</i> ∘ <i>v</i>.</p>
<p class="def"><b>Dérivée d'une composée</b> : (<i>v</i> ∘ <i>u</i>)' = (<i>v</i>' ∘ <i>u</i>) × <i>u</i>', c'est-à-dire (<i>v</i>(<i>u</i>(${x})))' = <i>v</i>'(<i>u</i>(${x})) × <i>u</i>'(${x}).</p>
<div class="tbl"><table><thead><tr><th>Fonction</th><th>Dérivée</th></tr></thead><tbody>
<tr><td><i>g</i>(<i>ax</i> + <i>b</i>)</td><td><i>a</i> × <i>g</i>'(<i>ax</i> + <i>b</i>)</td></tr>
<tr><td>${ex('u')}</td><td><i>u</i>' ${ex('u')}</td></tr>
<tr><td><i>u</i><sup><i>n</i></sup> (<i>n</i> entier relatif non nul ; si <i>n</i> ≤ −1, <i>u</i> ne s'annule pas)</td><td><i>n</i> <i>u</i>' <i>u</i><sup><i>n</i>−1</sup></td></tr>
<tr><td>√<i>u</i> (avec <i>u</i> &gt; 0)</td><td><i>u</i>' / (2√<i>u</i>)</td></tr></tbody></table></div>
<p>Exemple : <i>f</i>(${x}) = ${ex('−2x')} : <i>f</i>'(${x}) = −2${ex('−2x')}. La fonction <i>f</i> est <b>deux fois dérivable</b> si <i>f</i>' est elle-même dérivable ; la <b>dérivée seconde</b> <i>f</i>'' est la dérivée de <i>f</i>' : ici <i>f</i>''(${x}) = 4${ex('−2x')}.</p>`,
      autrement: "Pour dériver une fonction « emboîtée », on dérive la boîte extérieure en gardant l'intérieur, puis on multiplie par la dérivée de l'intérieur.",
    },
    {
      t: 'Convexité : approche graphique',
      html: `<p class="def">Une fonction est <b>convexe</b> sur un intervalle I si, pour tous points A et B de sa courbe d'abscisses dans I, la portion de courbe entre A et B est <b>en dessous de la sécante (AB)</b>. Elle est <b>concave</b> si cette portion est <b>au-dessus</b> de la sécante.</p>
<p>Exemples : ${x}<sup>2</sup> et ${ex(x)} sont convexes sur ℝ ; √${x} est concave sur [0 ; +∞[ ; 1/${x} est concave sur ]−∞ ; 0[ et convexe sur ]0 ; +∞[ ; ${x}<sup>3</sup> est concave sur ]−∞ ; 0] et convexe sur [0 ; +∞[. Étudier la convexité, c'est trouver les intervalles où la fonction est convexe et ceux où elle est concave.</p>
<p class="def">Un <b>point d'inflexion</b> est un point A où la courbe admet une tangente et <b>traverse</b> cette tangente : la fonction passe de concave à convexe, ou l'inverse. Exemple : l'origine pour ${x}<sup>3</sup>.</p>`,
      autrement: "Convexe, c'est une courbe en forme de bol qui retient l'eau ; concave, c'est un parapluie qui la laisse couler. Le point d'inflexion, c'est là où le bol se retourne.",
    },
    {
      t: 'Convexité et dérivées',
      html: `<p class="def">Si <i>f</i> est deux fois dérivable sur I : <i>f</i> convexe ⇔ <i>f</i>' croissante ⇔ <i>f</i>'' ≥ 0 sur I. Et <i>f</i> concave ⇔ <i>f</i>' décroissante ⇔ <i>f</i>'' ≤ 0 sur I.</p>
<p class="def"><b>Convexité et tangentes</b> : <i>f</i> est convexe sur I si et seulement si sa courbe est <b>au-dessus de toutes ses tangentes</b> ; concave si et seulement si elle est en dessous.</p>
<p>La courbe a un point d'inflexion d'abscisse <i>a</i> si <b><i>f</i>' change de sens de variation en <i>a</i></b>, ou, ce qui revient au même, si <b><i>f</i>'' s'annule en changeant de signe en <i>a</i></b>.</p>
<p>Interprétation : une fonction croissante et convexe croît « de plus en plus vite » (les pentes des tangentes augmentent) ; croissante et concave, elle croît « de moins en moins vite ».</p>
<p><b>Application : prouver une inégalité.</b> ${ex(x)} est convexe, donc sa courbe est au-dessus de sa tangente en 0, d'équation <i>y</i> = ${x} + 1. Ainsi, pour tout réel ${x}, ${ex(x)} ≥ ${x} + 1.</p>
<p>Exemple : <i>f</i>(${x}) = ${x}<sup>3</sup> − 3${x}<sup>2</sup> : <i>f</i>''(${x}) = 6${x} − 6, négatif avant 1 et positif après : <i>f</i> est concave sur ]−∞ ; 1], convexe sur [1 ; +∞[, et la courbe a un point d'inflexion d'abscisse 1.</p>`,
      autrement: "f' dit si on monte ou on descend ; f'' dit si on accélère ou on freine. Quand f'' est positive, la pente augmente : la courbe se relève, elle est convexe.",
    },
    {
      t: 'Continuité',
      html: `<p class="def">Une fonction <i>f</i> est <b>continue en <i>a</i></b> si ${lim('x→a')} ${fx} = <i>f</i>(<i>a</i>). Elle est continue sur un intervalle si on peut tracer sa courbe <b>sans lever le crayon</b>.</p>
<ul><li>Les fonctions usuelles (affines, polynômes, exponentielle, racine carrée) sont continues sur leur ensemble de définition ; les sommes, produits, quotients et composées de fonctions continues sont continues sur chaque intervalle où elles sont définies. Exemple : (${x}<sup>2</sup> + 1)/(${x} − 2) est continue sur ]−∞ ; 2[ et sur ]2 ; +∞[.</li>
<li>Une fonction définie « par morceaux » peut faire un saut à la jonction : elle n'y est alors pas continue.</li>
<li>Toute fonction <b>dérivable</b> est continue (la réciproque est fausse : |${x}| est continue mais pas dérivable en 0).</li>
<li>Contre-exemple : la fonction « partie entière » fait des sauts à chaque entier.</li></ul>
<p><b>Continuité et suites</b> : si <i>f</i> est continue en <i>a</i> et si (<i>u</i><sub><i>n</i></sub>) converge vers <i>a</i>, alors (<i>f</i>(<i>u</i><sub><i>n</i></sub>)) converge vers <i>f</i>(<i>a</i>). Conséquence : si <i>u</i><sub><i>n</i>+1</sub> = <i>f</i>(<i>u</i><sub><i>n</i></sub>) converge vers ℓ et si <i>f</i> est continue en ℓ, alors ℓ = <i>f</i>(ℓ).</p>`,
      autrement: "Une fonction continue, c'est un chemin sans trou ni marche : on peut le parcourir du doigt sans jamais décoller.",
    },
    {
      t: 'Théorème des valeurs intermédiaires',
      html: `<p class="def"><b>TVI</b> : si <i>f</i> est continue sur [<i>a</i> ; <i>b</i>], alors pour tout réel <i>k</i> compris entre <i>f</i>(<i>a</i>) et <i>f</i>(<i>b</i>), l'équation <i>f</i>(${x}) = <i>k</i> a <b>au moins une solution</b> dans [<i>a</i> ; <i>b</i>].</p>
<p class="def"><b>Corollaire</b> : si de plus <i>f</i> est <b>strictement monotone</b>, cette solution est <b>unique</b>.</p>
<p>Exemple : <i>f</i>(${x}) = ${x}<sup>3</sup> + ${x} − 1 est continue et strictement croissante (<i>f</i>'(${x}) = 3${x}<sup>2</sup> + 1 &gt; 0), avec <i>f</i>(0) = −1 et <i>f</i>(1) = 1. Donc <i>f</i>(${x}) = 0 a une unique solution α dans [0 ; 1].</p>
<p><b>Convention</b> : dans un tableau de variations, une flèche oblique signifie que la fonction est continue et strictement monotone sur l'intervalle.</p>
<p><b>Intervalles ouverts</b> : si <i>f</i> est continue et strictement monotone sur ]<i>a</i> ; <i>b</i>[ (<i>a</i> et <i>b</i> réels ou infinis), tout <i>k</i> strictement compris entre les limites de <i>f</i> en <i>a</i> et en <i>b</i> a un unique antécédent dans ]<i>a</i> ; <i>b</i>[.</p>
<p>Pour l'encadrer, on utilise la calculatrice (tableau de valeurs) ou la <b>dichotomie</b> : on coupe l'intervalle en deux et on garde la moitié où <i>f</i> change de signe. On trouve 0,68 &lt; α &lt; 0,69.</p>`,
      autrement: "Si tu montes de 0 m à 100 m sans sauter, tu passes forcément par 50 m. Et si tu ne fais que monter, tu y passes une seule fois.",
    },
    {
      t: 'Balayage et dichotomie (Python)',
      html: `<p>Le corollaire du TVI prouve que la solution α existe ; ces deux algorithmes en donnent un encadrement. Exemple : f(x) = x³ + x − 1, strictement croissante, avec f(0) < 0 < f(1).</p>
<p><b>Balayage</b> : on avance pas à pas jusqu'au changement de signe.</p>
<pre class="small">def f(x):
    return x**3 + x - 1

k = 0
while f(k/100) < 0:
    k = k + 1
print((k-1)/100, k/100)     # 0.68 0.69</pre>
<p><b>Dichotomie</b> : on coupe l'intervalle en deux et on garde la moitié où f change de signe.</p>
<pre class="small">a, b = 0, 1
while b - a > 0.01:
    m = (a + b)/2
    if f(a)*f(m) <= 0:
        b = m
    else:
        a = m
print(a, b)                 # 0.6796875 0.6875</pre>
<p>La dichotomie est bien plus rapide : 7 étapes ici, contre 69 pour le balayage.</p>`,
      autrement: "Balayage : tu cherches une page en tournant les feuilles une par une. Dichotomie : tu ouvres le livre au milieu, tu choisis la bonne moitié, et tu recommences.",
    },
  ],
  chezNous: "Le nombre d'utilisateurs d'un nouveau service, comme le paiement par mobile à Madagascar, suit souvent une courbe en S : d'abord la croissance accélère (courbe convexe), puis elle ralentit quand presque tout le monde est équipé (courbe concave). Le point d'inflexion marque le moment où la croissance est la plus rapide : après lui, chaque mois apporte moins de nouveaux utilisateurs que le précédent.",
  defs: [
    ['Dérivée d\'une composée', '(g(u(x)))\' = u\'(x) × g\'(u(x)).'],
    ['Dérivée seconde', 'Dérivée de la dérivée, notée f\'\'.'],
    ['Fonction convexe', 'Courbe au-dessus de ses tangentes ; f\' croissante ; f\'\' ≥ 0.'],
    ['Fonction concave', 'Courbe en dessous de ses tangentes ; f\' décroissante ; f\'\' ≤ 0.'],
    ['Point d\'inflexion', 'Point où la courbe traverse sa tangente ; f\'\' s\'y annule en changeant de signe.'],
    ['Corde', 'Segment qui relie deux points de la courbe.'],
    ['Fonction continue', 'Limite en a égale à f(a) ; courbe tracée sans lever le crayon.'],
    ['TVI', 'f continue sur [a ; b] : f(x) = k a au moins une solution pour k entre f(a) et f(b).'],
    ['Corollaire du TVI', 'Si f est en plus strictement monotone, la solution est unique.'],
    ['Dichotomie', 'Méthode d\'encadrement qui coupe l\'intervalle en deux à chaque étape.'],
  ],
  fiche: {
    essentiel: [
      'Composée : (g(u))\' = u\' × g\'(u). Cas utiles : (eᵘ)\' = u\'eᵘ, (uⁿ)\' = nu\'uⁿ⁻¹, (√u)\' = u\'/(2√u).',
      'Convexe : courbe au-dessus des tangentes ⇔ f\' croissante ⇔ f\'\' ≥ 0. Concave : l\'inverse.',
      'Point d\'inflexion : f\'\' s\'annule en changeant de signe ; la courbe traverse sa tangente.',
      'Convexité ⇒ inégalités : eˣ ≥ x + 1 pour tout x (tangente en 0).',
      'Dérivable ⇒ continue. Si uₙ₊₁ = f(uₙ) converge vers ℓ et f continue, alors f(ℓ) = ℓ.',
      'TVI : f continue sur [a ; b], k entre f(a) et f(b) ⇒ au moins une solution ; strictement monotone ⇒ une seule.',
    ],
    retenir: 'La dérivée donne le sens de variation, la dérivée seconde donne la forme (convexe ou concave) ; la continuité et la monotonie permettent, avec le TVI, de prouver qu\'une équation a une unique solution et de l\'encadrer.',
    pieges: [
      'Ne confonds pas le signe de f\' (variations) et le signe de f\'\' (convexité).',
      'Pour le TVI, n\'oublie pas d\'écrire « f est continue » : c\'est une condition obligatoire.',
      'Le TVI seul donne « au moins une » solution ; il faut la stricte monotonie pour « une seule ».',
    ],
  },
  mind: [
    { t: 'Dérivée d\'une composée', items: ['v ∘ u(x) = v(u(x))', '(v ∘ u)\' = (v\' ∘ u) × u\'', 'eᵘ, √u, uⁿ'] },
    { t: 'Convexité', items: ['Sous les sécantes', 'Au-dessus des tangentes', 'f\' croissante ⇔ f\'\' ≥ 0'] },
    { t: 'Point d\'inflexion', items: ['Courbe traverse sa tangente', 'f\'\' change de signe'] },
    { t: 'Continuité', items: ['lim en a = f(a)', 'Dérivable ⇒ continue', 'f(uₙ) → f(a)'] },
    { t: 'TVI', items: ['Au moins une solution', 'Unique si strictement monotone', 'Intervalles ouverts'] },
  ],
  schema: { kind: 'flow', titre: 'Étudier une fonction de A à Z', consigne: 'Touche chaque étape : c\'est le plan de la plupart des exercices de bac.', steps: [
    { t: 'Domaine et limites', sub: 'aux bords', d: 'On calcule les limites aux bornes du domaine et on repère les asymptotes.' },
    { t: 'Dérivée f\'', sub: 'composée, produit', d: 'On dérive, puis on factorise pour étudier facilement le signe.' },
    { t: 'Variations', sub: 'signe de f\'', d: 'On dresse le tableau de variations complet, avec les limites et les extremums.' },
    { t: 'Dérivée seconde f\'\'', sub: 'convexité', d: 'Le signe de f\'\' donne les intervalles où f est convexe ou concave, et les points d\'inflexion.' },
    { t: 'TVI', sub: 'solution unique', d: 'Sur un intervalle où f est continue et strictement monotone, on prouve qu\'une équation f(x) = k a une unique solution.' },
    { t: 'Encadrer', sub: 'calculatrice', d: 'On encadre la solution par balayage ou dichotomie, à la précision demandée.' },
  ] },
  interactifs: [
    { kind: 'graphe', titre: 'Repérer un point d\'inflexion', consigne: 'Courbe de f(x) = x³ − 3x² + 2.', xlabel: 'x', ylabel: 'f(x)', ymin: -3, ymax: 3, xmin: -1, xmax: 3,
      series: [{ nom: 'f(x) = x³ − 3x² + 2', col: '#2c9a52', pts: Array.from({ length: 21 }, (_, k) => { const t = -1 + k * 0.2; return [Math.round(t * 10) / 10, Math.round((t ** 3 - 3 * t * t + 2) * 100) / 100]; }) }],
      questions: [
        { q: 'À quelle abscisse la courbe change-t-elle de courbure (point d\'inflexion) ?', type: 'num', rep: 1, tol: 0.15, unit: '', e: 'f\'\'(x) = 6x − 6 s\'annule en 1 en changeant de signe : point d\'inflexion d\'abscisse 1, de coordonnées (1 ; 0).' },
        { q: 'Sur [1 ; 3], la fonction est…', type: 'qcm', o: ['convexe : la courbe est au-dessus de ses tangentes', 'concave', 'ni l\'un ni l\'autre'], a: 0, e: 'f\'\'(x) = 6x − 6 ≥ 0 sur [1 ; 3].' },
      ] },
  ],
  quiz: [
    { q: 'La dérivée de e^(3x) est…', o: ['e^(3x)', '3e^(3x)', '3x·e^(3x−1)'], a: 1, e: '(eᵘ)\' = u\'eᵘ avec u = 3x, u\' = 3.', n: 'Composée' },
    { q: 'La dérivée de (2x + 1)⁵ est…', o: ['5(2x + 1)⁴', '10(2x + 1)⁴', '(2x + 1)⁴'], a: 1, e: '(uⁿ)\' = n·u\'·uⁿ⁻¹ = 5 × 2 × (2x + 1)⁴.', n: 'Composée' },
    { q: 'La dérivée de √(x² + 1) est…', o: ['x/√(x² + 1)', '1/(2√(x² + 1))', '2x√(x² + 1)'], a: 0, e: 'u\'/(2√u) = 2x/(2√(x² + 1)).', n: 'Composée' },
    { q: 'Si f\'\'(x) ≥ 0 sur un intervalle, f y est…', o: ['croissante', 'convexe', 'positive'], a: 1, e: 'Le signe de f\'\' donne la convexité, pas les variations.', n: 'Convexité' },
    { q: 'Une fonction convexe a sa courbe…', o: ['au-dessus de ses tangentes', 'en dessous de ses tangentes', 'toujours au-dessus de l\'axe des abscisses'], a: 0, e: 'Définition graphique de la convexité.', n: 'Convexité' },
    { q: 'f(x) = x³ a un point d\'inflexion en…', o: ['x = 0', 'x = 1', 'aucun point'], a: 0, e: 'f\'\'(x) = 6x change de signe en 0.', n: 'Inflexion' },
    { q: 'Pour tout réel x, on a…', o: ['eˣ ≥ x + 1', 'eˣ ≤ x + 1', 'eˣ ≥ 2x'], a: 0, e: 'eˣ est convexe : sa courbe est au-dessus de sa tangente en 0, y = x + 1.', n: 'Inégalité de convexité' },
    { q: 'Une fonction dérivable sur un intervalle est…', o: ['toujours continue', 'jamais continue', 'continue seulement si elle est croissante'], a: 0, e: 'Dérivable ⇒ continue (la réciproque est fausse).', n: 'Continuité' },
    { q: 'f est continue sur [0 ; 2], f(0) = −3 et f(2) = 5. Alors…', o: ['f(x) = 0 a au moins une solution dans [0 ; 2]', 'f(x) = 0 a exactement une solution', 'f est croissante'], a: 0, e: 'TVI : 0 est entre −3 et 5. Sans monotonie, on ne sait pas si la solution est unique.', n: 'TVI' },
    { q: 'Pour avoir une solution UNIQUE avec le TVI, il faut en plus que f soit…', o: ['strictement monotone', 'positive', 'convexe'], a: 0, e: 'C\'est le corollaire du TVI.', n: 'TVI' },
  ],
  game: { kind: 'classify', titre: 'Convexe ou concave ?', consigne: 'Range chaque fonction selon sa convexité sur l\'intervalle indiqué.', cats: ['Convexe', 'Concave'], items: [
    ['x ↦ x² sur ℝ', 0, 'f\'\'(x) = 2 > 0.'],
    ['x ↦ eˣ sur ℝ', 0, 'f\'\'(x) = eˣ > 0.'],
    ['x ↦ √x sur ]0 ; +∞[', 1, 'Sa courbe est en dessous de ses tangentes.'],
    ['x ↦ −x² sur ℝ', 1, 'f\'\'(x) = −2 < 0.'],
    ['x ↦ 1/x sur ]0 ; +∞[', 0, 'f\'\'(x) = 2/x³ > 0.'],
    ['x ↦ x³ sur ]−∞ ; 0]', 1, 'f\'\'(x) = 6x ≤ 0.'],
    ['x ↦ x³ sur [0 ; +∞[', 0, 'f\'\'(x) = 6x ≥ 0.'],
    ['une fonction dont la dérivée est décroissante', 1, 'f\' décroissante ⇔ f concave.'],
  ] },
  bac: {
    titre: 'Exercice type bac : étude complète d\'une fonction',
    duree: '50 minutes',
    contexte: `<p>On considère la fonction <i>f</i> définie sur ℝ par ${fx} = (${x} + 1)${ex('−x')}. On admet que <i>f</i> tend vers 0 en +∞ et vers −∞ en −∞.</p>`,
    questions: [
      'Montrer que f\'(x) = −x e^(−x), puis dresser le tableau de variations de f.',
      'Montrer que f\'\'(x) = (x − 1)e^(−x). Étudier la convexité de f et donner les coordonnées du point d\'inflexion.',
      'Déterminer l\'équation de la tangente à la courbe au point d\'abscisse 0. Quelle est la position de la courbe par rapport à cette tangente sur [−1 ; 1] ?',
      'Montrer que l\'équation f(x) = 0,5 a une unique solution α dans [0 ; +∞[ et en donner un encadrement à 10⁻² près.',
    ],
    corrige: [
      'f = uv avec u = x + 1, v = e^(−x), v\' = −e^(−x) : f\'(x) = e^(−x) − (x + 1)e^(−x) = −x e^(−x). Comme e^(−x) > 0, f\'(x) a le signe de −x : f croissante sur ]−∞ ; 0], décroissante sur [0 ; +∞[, maximum f(0) = 1.',
      'f\'\'(x) = −e^(−x) + x e^(−x) = (x − 1)e^(−x), du signe de x − 1. f est concave sur ]−∞ ; 1], convexe sur [1 ; +∞[. Point d\'inflexion : (1 ; 2/e), soit environ (1 ; 0,74).',
      'f(0) = 1 et f\'(0) = 0 : tangente y = 1. Sur [−1 ; 1], f est concave, donc la courbe est en dessous de sa tangente (on le voit aussi : 1 est le maximum de f).',
      'Sur [0 ; +∞[, f est continue et strictement décroissante, de f(0) = 1 vers 0 en +∞ ; 0,5 est compris entre ces valeurs : d\'après le corollaire du TVI, il existe une unique solution α. À la calculatrice : f(1,67) ≈ 0,502 et f(1,68) ≈ 0,499, donc 1,67 < α < 1,68.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : encadrer une solution par dichotomie',
    duree: '25 minutes',
    sujet: '<p>Soit f(x) = x³ + x − 1. Montrer que l\'équation f(x) = 0 a une unique solution α dans [0 ; 1], puis l\'encadrer à 10⁻² près.</p>',
    etapes: [
      ['Vérifier les hypothèses', '5 min', 'f est un polynôme, donc continue. f\'(x) = 3x² + 1 > 0 : f est strictement croissante.'],
      ['Appliquer le corollaire du TVI', '5 min', 'f(0) = −1 < 0 et f(1) = 1 > 0 : 0 est entre f(0) et f(1), donc l\'équation a une unique solution α dans [0 ; 1].'],
      ['Dichotomie', '10 min', 'f(0,5) = −0,375 < 0 : α ∈ [0,5 ; 1]. f(0,75) ≈ 0,17 > 0 : α ∈ [0,5 ; 0,75]. On continue jusqu\'à un intervalle de longueur 0,01, ou on utilise le tableau de valeurs.'],
      ['Conclure', '5 min', 'f(0,68) ≈ −0,006 < 0 et f(0,69) ≈ 0,019 > 0, donc 0,68 < α < 0,69.'],
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Deux étages', 'f\' → variations ; f\'\' → convexité. Écris toujours lequel tu étudies.'],
      ['Factoriser avant d\'étudier un signe', 'Avec une exponentielle, mets-la en facteur : elle est toujours positive.'],
      ['La phrase type du TVI', '« f est continue et strictement monotone sur [a ; b], k est compris entre f(a) et f(b), donc d\'après le corollaire du TVI, l\'équation f(x) = k a une unique solution. »'],
      ['Tangente et convexité', 'Convexe : courbe au-dessus de ses tangentes ; c\'est la clé de beaucoup d\'inégalités.'],
      ['Lectures graphiques', 'Au bac, on te donne souvent la courbe de f, de f\' ou de f\'\' : repère d\'abord laquelle. Sur la courbe de f\', là où elle monte, f est convexe ; là où elle change de sens, il y a un point d\'inflexion.'],
    ],
  },
  kholle: [
    'Comment dérive-t-on une fonction composée ? Donne un exemple avec une exponentielle.',
    'Quel est le lien entre convexité, dérivée et dérivée seconde ?',
    'Qu\'est-ce qu\'un point d\'inflexion et comment le trouve-t-on ?',
    'Énonce le théorème des valeurs intermédiaires et son corollaire.',
    'Pourquoi une fonction dérivable est-elle continue ? Donne une fonction continue non dérivable.',
    'Montre que eˣ ≥ x + 1 pour tout réel x.',
  ],
  ressources: [
    ['Vidéo Annabac : composée de deux fonctions (Hatier, 2026)', 'https://hatier-clic.fr/bac_mat_05'],
    ['Vidéo Annabac : solutions de f(x) = k (Hatier, 2026)', 'https://hatier-clic.fr/bac_mat_07'],
    ['Barbazo Terminale spécialité (Hachette, 2020), chapitre 4 « Dérivation, convexité et continuité » (p. 108-143)', ''],
    ['Annales du bac de spécialité avec corrigés (APMEP, depuis 2021)', 'https://www.apmep.fr/Annales-Terminale-Generale'],
    ['Exercices d\'annales classés par thème, avec corrigés (CoopMaths, partenaire de l\'APMEP)', 'https://coopmaths.fr/alea/'],
    ['Programmes de mathématiques du lycée (Éduscol)', 'https://eduscol.education.gouv.fr/1723/programmes-et-ressources-en-mathematiques-voie-gt'],
  ],
};

const ln = {
  id: 'maths-ln',
  subject: 'maths',
  title: 'Fonction logarithme népérien',
  programme: 'Programme de spécialité mathématiques de Terminale générale, partie « Analyse » : fonction logarithme népérien, propriétés algébriques, équations et inéquations, étude de la fonction, croissances comparées.',
  duree: 'Environ 3 h',
  intro: `<p>Combien d'années faut-il pour qu'un placement double ? Combien de couches de filtre pour diviser un bruit par mille ? Ces questions demandent de trouver un <b>exposant inconnu</b>. Le <b>logarithme népérien</b>, noté ln, est l'outil qui « fait descendre » les exposants.</p>
<p>C'est la fonction réciproque de l'exponentielle : tout ce que tu sais sur ${ex(x)} se retrouve, à l'envers, sur ln.</p>`,
  sections: [
    {
      t: 'Définition : la réciproque de l\'exponentielle',
      html: `<p class="def">Pour tout réel <i>a</i> &gt; 0, l'équation ${ex(x)} = <i>a</i> a une unique solution : on la note <b>ln <i>a</i></b>. La fonction ln, définie sur ]0 ; +∞[, est la <b>réciproque</b> de l'exponentielle : <i>y</i> = ln ${x} ⇔ ${x} = ${ex('y')}.</p>
<ul><li>ln 1 = 0 et ln e = 1 (avec e ≈ 2,718).</li>
<li>Pour tout ${x} &gt; 0 : ${ex('ln x')} = ${x}. Pour tout réel ${x} : ln(${ex(x)}) = ${x}.</li>
<li>Les courbes de exp et de ln sont <b>symétriques</b> par rapport à la droite <i>y</i> = ${x}.</li></ul>
<p>Attention : ln ${x} n'existe que pour <b>${x} &gt; 0</b>.</p>`,
      autrement: "L'exponentielle répond à « combien vaut e puissance y ? » ; le logarithme répond à la question inverse : « à quelle puissance faut-il élever e pour obtenir x ? »",
    },
    {
      t: 'Propriétés algébriques',
      html: `<p class="def">Pour tous réels <i>a</i> &gt; 0 et <i>b</i> &gt; 0 : ln(<i>ab</i>) = ln <i>a</i> + ln <i>b</i> (relation fonctionnelle). Et pour tout entier relatif <i>n</i> :</p>
<div class="tbl"><table><tbody>
<tr><td>ln(1/<i>a</i>) = −ln <i>a</i></td><td>ln(<i>a</i>/<i>b</i>) = ln <i>a</i> − ln <i>b</i></td></tr>
<tr><td>ln(<i>a</i><sup><i>n</i></sup>) = <i>n</i> ln <i>a</i></td><td>ln(√<i>a</i>) = ½ ln <i>a</i></td></tr></tbody></table></div>
<p>Exemple : ln 8 − ln 2 = ln 4 = 2 ln 2 ; ln(${ex('3')}) + ln(1/e) = 3 − 1 = 2.</p>
<p>Ces propriétés transforment les <b>produits en sommes</b> : c'est pour cela que les logarithmes ont été inventés, au XVII<sup>e</sup> siècle, pour simplifier les calculs des astronomes.</p>`,
      autrement: "Le logarithme transforme les multiplications en additions, et les puissances en multiplications : il rend les grands calculs plus simples.",
    },
    {
      t: 'Équations, inéquations et seuils',
      html: `<p class="def">ln est strictement croissante sur ]0 ; +∞[ : pour <i>a</i> &gt; 0 et <i>b</i> &gt; 0, ln <i>a</i> = ln <i>b</i> ⇔ <i>a</i> = <i>b</i>, et ln <i>a</i> &lt; ln <i>b</i> ⇔ <i>a</i> &lt; <i>b</i>.</p>
<ul><li>${ex(x)} = 5 ⇔ ${x} = ln 5. ln ${x} = 2 ⇔ ${x} = ${ex('2')}.</li>
<li>Toujours commencer par le <b>domaine</b> : ln(${x} − 3) n'existe que si ${x} &gt; 3.</li></ul>
<p><b>Seuil d'une suite géométrique.</b> Plus petit entier <i>n</i> tel que 2<sup><i>n</i></sup> &gt; 1 000 : <i>n</i> ln 2 &gt; ln 1 000, donc <i>n</i> &gt; ln 1 000 / ln 2 ≈ 9,97. Réponse : <i>n</i> = 10.</p>
<p>Si la base est entre 0 et 1, son logarithme est <b>négatif</b> : diviser par lui <b>change le sens</b> de l'inégalité. Exemple : 0,8<sup><i>n</i></sup> ≤ 0,0125 ⇔ <i>n</i> ≥ ln 0,0125 / ln 0,8 ≈ 19,6, donc <i>n</i> ≥ 20.</p>`,
      autrement: "Pour faire descendre un exposant inconnu, on prend le logarithme des deux côtés : l'exposant passe devant, et on peut le calculer.",
    },
    {
      t: 'Étude de la fonction ln',
      html: `<p class="def">ln est dérivable sur ]0 ; +∞[ et <b>ln'(${x}) = 1/${x}</b>. Elle est donc strictement croissante. Sa dérivée seconde −1/${x}<sup>2</sup> est négative : ln est <b>concave</b>.</p>
<ul><li>Limites : ln ${x} tend vers +∞ en +∞, et vers −∞ en 0 (asymptote verticale ${x} = 0).</li>
<li>Signe : ln <i>a</i> ≤ 0 ⇔ <i>a</i> ∈ ]0 ; 1] ; ln <i>a</i> ≥ 0 ⇔ <i>a</i> ∈ [1 ; +∞[.</li>
<li><b>Croissances comparées</b> : ln ${x} / ${x} tend vers 0 en +∞ (${x} l'emporte sur ln ${x}) ; ${x} ln ${x} tend vers 0 en 0 ; plus généralement ln ${x} / ${x}<sup><i>n</i></sup> → 0 en +∞ et ${x}<sup><i>n</i></sup> ln ${x} → 0 en 0 (<i>n</i> ≥ 1).</li>
<li>Composée : (ln <i>u</i>)' = <i>u</i>'/<i>u</i> si <i>u</i> &gt; 0.</li>
<li>Tangente en 1 : <i>y</i> = ${x} − 1. Comme ln est concave, ln ${x} ≤ ${x} − 1 pour tout ${x} &gt; 0.</li></ul>`,
      autrement: "ln monte toujours, mais de plus en plus lentement : pour passer de 10 à 11, il faut multiplier x par e, encore et encore. Elle finit par dépasser n'importe quel nombre, mais très tard.",
    },
    {
      t: 'Le logarithme décimal, utile dans les autres matières',
      html: `<p>Le <b>logarithme décimal</b> est log ${x} = ln ${x} / ln 10. Il vérifie log 10<sup><i>n</i></sup> = <i>n</i> : il compte « le nombre de zéros ».</p>
<ul><li><b>Chimie</b> : pH = −log [H<sub>3</sub>O<sup>+</sup>]. Une solution de pH 3 est 10 fois plus acide qu'une solution de pH 4.</li>
<li><b>Son</b> : le niveau sonore en décibels utilise un logarithme : multiplier l'intensité par 10 ajoute 10 dB.</li>
<li><b>Séismes</b> : la magnitude est aussi une échelle logarithmique ; un degré de plus correspond à une énergie environ 30 fois plus grande.</li></ul>`,
      autrement: "Une échelle logarithmique range les très petits et les très grands nombres sur une même règle : chaque graduation multiplie par 10 au lieu d'ajouter 1.",
    },
  ],
  chezNous: "Supposons qu'une ville comme Toamasina voie sa population augmenter de 3 % par an (hypothèse de calcul). En combien d'années double-t-elle ? Il faut 1,03ⁿ ≥ 2, soit n ≥ ln 2 / ln 1,03 ≈ 23,4 : en 24 ans environ. C'est le même calcul que pour savoir quand un capital placé double : le logarithme sert à planifier écoles, logements et réseaux d'eau.",
  defs: [
    ['Logarithme népérien', 'Pour x > 0, ln x est l\'unique réel y tel que eʸ = x.'],
    ['Fonction réciproque', 'ln et exp se « défont » : e^(ln x) = x et ln(eˣ) = x.'],
    ['Nombre e', 'Réel tel que ln e = 1, e ≈ 2,718.'],
    ['Relation fonctionnelle', 'ln(ab) = ln a + ln b pour a > 0 et b > 0.'],
    ['Logarithme d\'une puissance', 'ln(aⁿ) = n ln a.'],
    ['Seuil', 'Plus petit entier n à partir duquel une suite dépasse une valeur.'],
    ['Croissances comparées', 'ln x / x → 0 en +∞ ; x ln x → 0 en 0.'],
    ['Dérivée de ln u', '(ln u)\' = u\'/u, pour u > 0.'],
    ['Logarithme décimal', 'log x = ln x / ln 10 ; log 10ⁿ = n.'],
  ],
  fiche: {
    essentiel: [
      'y = ln x ⇔ x = eʸ (x > 0). ln 1 = 0, ln e = 1, e^(ln x) = x, ln(eˣ) = x.',
      'ln(ab) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(aⁿ) = n ln a ; ln √a = ½ ln a.',
      'ln a < ln b ⇔ a < b (a, b > 0) : on peut « prendre le ln » des deux côtés d\'une inégalité.',
      'Seuil : qⁿ > A ⇔ n ln q > ln A ; si 0 < q < 1, ln q < 0 et l\'inégalité change de sens.',
      'ln\'(x) = 1/x : croissante, concave ; limites −∞ en 0 et +∞ en +∞ ; ln x / x → 0.',
      'log x = ln x / ln 10 : pH, décibels, magnitude des séismes.',
    ],
    retenir: 'Le logarithme est la réciproque de l\'exponentielle : il transforme les produits en sommes et fait descendre les exposants, ce qui permet de résoudre des équations comme qⁿ = A.',
    pieges: [
      'ln(a + b) n\'est PAS égal à ln a + ln b.',
      'Toujours vérifier le domaine : ln n\'existe que pour des nombres strictement positifs.',
      'Diviser par ln q avec 0 < q < 1, c\'est diviser par un négatif : l\'inégalité change de sens.',
    ],
  },
  mind: [
    { t: 'Définition', items: ['y = ln x ⇔ x = eʸ', 'x > 0 seulement', 'ln 1 = 0, ln e = 1'] },
    { t: 'Propriétés', items: ['ln(ab) = ln a + ln b', 'ln(aⁿ) = n ln a', 'ln(a/b)'] },
    { t: 'Résoudre', items: ['Domaine d\'abord', 'ln a < ln b ⇔ a < b', 'Seuils de suites'] },
    { t: 'Étude', items: ['ln\' = 1/x', 'Concave', 'Limites', 'ln x / x → 0'] },
    { t: 'Applications', items: ['log décimal', 'pH, décibels', 'Doublement'] },
  ],
  schema: { kind: 'flow', titre: 'Résoudre qⁿ ≥ A : trouver un seuil', consigne: 'La méthode qui revient dans presque tous les exercices de suites.', steps: [
    { t: 'Isoler la puissance', sub: 'qⁿ seul d\'un côté', d: 'Exemple : 10 − 8 × 0,8ⁿ ≥ 9,9 devient 0,8ⁿ ≤ 0,0125.' },
    { t: 'Prendre le ln', sub: 'ln est croissante', d: 'Les deux membres sont positifs : l\'inégalité garde son sens. n ln 0,8 ≤ ln 0,0125.' },
    { t: 'Diviser par ln q', sub: 'attention au signe', d: 'ln 0,8 < 0 : diviser par un négatif change le sens. n ≥ ln 0,0125 / ln 0,8.' },
    { t: 'Calculer', sub: 'calculatrice', d: 'ln 0,0125 / ln 0,8 ≈ 19,6.' },
    { t: 'Conclure', sub: 'entier suivant', d: 'n est un entier : le plus petit qui convient est n = 20.' },
  ] },
  interactifs: [
    { kind: 'graphe', titre: 'Lire la courbe de ln', consigne: 'Courbe de la fonction logarithme népérien.', xlabel: 'x', ylabel: 'ln x', ymin: -2, ymax: 2.5, xmin: 0, xmax: 8,
      series: [{ nom: 'ln x', col: '#8d5a3b', pts: [0.15, 0.25, 0.4, 0.6, 0.8, 1, 1.5, 2, 2.72, 3.5, 4.5, 5.5, 6.5, 8].map((t) => [t, Math.round(Math.log(t) * 100) / 100]) }],
      questions: [
        { q: 'Pour quelle valeur de x a-t-on ln x = 1 ?', type: 'num', rep: 2.72, tol: 0.15, unit: '', e: 'ln x = 1 ⇔ x = e ≈ 2,72.' },
        { q: 'Pour quelles valeurs de x a-t-on ln x < 0 ?', type: 'qcm', o: ['Pour 0 < x < 1', 'Pour x > 1', 'Jamais'], a: 0, e: 'ln 1 = 0 et ln est croissante : ln x < 0 sur ]0 ; 1[.' },
      ] },
  ],
  quiz: [
    { q: 'ln(e³) vaut…', o: ['3', 'e³', '3e'], a: 0, e: 'ln(eˣ) = x.', n: 'Définition' },
    { q: 'L\'équation eˣ = 7 a pour solution…', o: ['x = ln 7', 'x = 7/e', 'x = e⁷'], a: 0, e: 'eˣ = 7 ⇔ x = ln 7.', n: 'Équations' },
    { q: 'ln 12 est égal à…', o: ['ln 3 + ln 4', 'ln 3 × ln 4', 'ln 10 + ln 2'], a: 0, e: 'ln(ab) = ln a + ln b avec 12 = 3 × 4.', n: 'Propriétés' },
    { q: 'ln(2⁵) est égal à…', o: ['5 ln 2', '(ln 2)⁵', '2 ln 5'], a: 0, e: 'ln(aⁿ) = n ln a.', n: 'Propriétés' },
    { q: 'ln x existe pour…', o: ['x > 0', 'x ≥ 0', 'tout réel x'], a: 0, e: 'ln est définie sur ]0 ; +∞[.', n: 'Domaine' },
    { q: 'La dérivée de ln x est…', o: ['1/x', 'ln x', 'eˣ'], a: 0, e: 'ln\'(x) = 1/x.', n: 'Dérivée' },
    { q: 'La dérivée de ln(x² + 1) est…', o: ['2x/(x² + 1)', '1/(x² + 1)', '2x ln(x² + 1)'], a: 0, e: '(ln u)\' = u\'/u.', n: 'Dérivée' },
    { q: 'Limite de ln x quand x tend vers 0 (x > 0) ?', o: ['0', '−∞', '1'], a: 1, e: 'Asymptote verticale x = 0.', n: 'Limites' },
    { q: 'Limite de ln x / x en +∞ ?', o: ['+∞', '0', '1'], a: 1, e: 'Croissances comparées : x l\'emporte sur ln x.', n: 'Croissances comparées' },
    { q: 'Plus petit entier n tel que 1,5ⁿ > 100 ?', o: ['n = 11', 'n = 12', 'n = 67'], a: 1, e: 'n > ln 100 / ln 1,5 ≈ 11,36 : le plus petit entier est 12.', n: 'Seuils' },
  ],
  game: { kind: 'classify', titre: 'Vrai ou faux en général ?', consigne: 'Pour a > 0 et b > 0, l\'égalité est-elle toujours vraie ?', cats: ['Toujours vraie', 'Fausse en général'], items: [
    ['ln(ab) = ln a + ln b', 0, 'C\'est la relation fondamentale.'],
    ['ln(a + b) = ln a + ln b', 1, 'Contre-exemple : ln 2 ≠ ln 1 + ln 1 = 0.'],
    ['ln(a²) = 2 ln a', 0, 'ln(aⁿ) = n ln a.'],
    ['(ln a)² = 2 ln a', 1, 'Avec a = e : 1 ≠ 2.'],
    ['ln(a/b) = ln a − ln b', 0, 'Quotient → différence.'],
    ['ln a / ln b = ln(a − b)', 1, 'Aucune règle de ce type.'],
    ['ln(1/a) = −ln a', 0, 'ln(1/a) = ln 1 − ln a = −ln a.'],
    ['ln √a = ½ ln a', 0, '√a = a^(1/2).'],
  ] },
  bac: {
    titre: 'Exercice type bac : la fonction ln x / x',
    duree: '45 minutes',
    contexte: `<p>On considère la fonction <i>f</i> définie sur ]0 ; +∞[ par ${fx} = ln ${x} / ${x}.</p>`,
    questions: [
      'Déterminer les limites de f en 0 et en +∞. Interpréter graphiquement.',
      'Montrer que f\'(x) = (1 − ln x)/x² et dresser le tableau de variations de f.',
      'Résoudre l\'équation f(x) = 0.',
      'En déduire que, pour tout x > 0, ln x ≤ x/e.',
    ],
    corrige: [
      'En 0 : ln x tend vers −∞ et 1/x vers +∞, donc f tend vers −∞ : asymptote verticale x = 0. En +∞ : croissances comparées, f tend vers 0 : asymptote horizontale y = 0.',
      'Quotient u/v avec u = ln x, v = x : f\'(x) = (1/x × x − ln x × 1)/x² = (1 − ln x)/x². x² > 0, donc f\' a le signe de 1 − ln x : positif si x < e, négatif si x > e. f est croissante sur ]0 ; e], décroissante sur [e ; +∞[, maximum f(e) = 1/e.',
      'f(x) = 0 ⇔ ln x = 0 ⇔ x = 1.',
      'Le maximum de f est 1/e, donc ln x / x ≤ 1/e pour tout x > 0 ; en multipliant par x > 0 : ln x ≤ x/e.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : quand le capital double-t-il ?',
    duree: '20 minutes',
    sujet: '<p>On place 1 000 € à intérêts composés de 4 % par an. Le capital après n années est Cₙ = 1 000 × 1,04ⁿ. Au bout de combien d\'années aura-t-il doublé ?</p>',
    etapes: [
      ['Traduire la question', '4 min', 'On cherche le plus petit entier n tel que 1 000 × 1,04ⁿ ≥ 2 000, soit 1,04ⁿ ≥ 2.'],
      ['Prendre le ln', '5 min', 'ln est croissante : n ln 1,04 ≥ ln 2.'],
      ['Diviser', '5 min', 'ln 1,04 > 0 (car 1,04 > 1) : l\'inégalité garde son sens. n ≥ ln 2 / ln 1,04 ≈ 17,7.'],
      ['Conclure', '6 min', 'Le plus petit entier est n = 18 : le capital double au bout de 18 ans. Vérification : 1,04¹⁷ ≈ 1,95 et 1,04¹⁸ ≈ 2,03.'],
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Domaine d\'abord', 'Avant toute équation avec ln, écris la condition : ce qui est dans le ln doit être strictement positif.'],
      ['ln et exp se défont', 'eˣ = A ⇔ x = ln A ; ln x = B ⇔ x = eᴮ.'],
      ['Le piège du signe', 'Pour un seuil avec 0 < q < 1, ln q est négatif : le sens de l\'inégalité change.'],
      ['Trouver des paramètres', 'Si f(x) = a·x + b·ln x avec a et b inconnus, chaque information de l\'énoncé (f(1), f\'(1), un point de la courbe…) donne une équation : il faut autant d\'équations que d\'inconnues.'],
      ['Penser aux autres matières', 'pH, décibels, magnitude : de bons exemples pour un Grand oral.'],
    ],
  },
  kholle: [
    'Définis ln x à partir de l\'exponentielle.',
    'Quelles sont les propriétés algébriques du logarithme ?',
    'Comment trouve-t-on un seuil pour une suite géométrique ? Attention à quel piège ?',
    'Donne la dérivée, les limites et la convexité de ln.',
    'Que disent les croissances comparées pour ln ?',
    'Pourquoi le pH et les décibels utilisent-ils un logarithme ?',
  ],
  ressources: [
    ['Vidéo Annabac : propriétés du logarithme (Hatier, 2026)', 'https://hatier-clic.fr/bac_mat_08'],
    ['Barbazo Terminale spécialité (Hachette, 2020), chapitre 6 « Fonction logarithme » (p. 178-207)', ''],
    ['Annales du bac de spécialité avec corrigés (APMEP, depuis 2021)', 'https://www.apmep.fr/Annales-Terminale-Generale'],
    ['Exercices d\'annales classés par thème, avec corrigés (CoopMaths, partenaire de l\'APMEP)', 'https://coopmaths.fr/alea/'],
    ['Programmes de mathématiques du lycée (Éduscol)', 'https://eduscol.education.gouv.fr/1723/programmes-et-ressources-en-mathematiques-voie-gt'],
  ],
};

export default [limites, derivation, ln];
