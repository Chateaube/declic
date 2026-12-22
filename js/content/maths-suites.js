// Terminale générale — Spécialité mathématiques — Suites : récurrence et limites
const u = (i) => `<i>u</i><sub>${i}</sub>`;
export default {
  id: 'maths-suites',
  subject: 'maths',
  title: 'Les suites : récurrence et limites',
  programme: 'Programme de spécialité mathématiques de Terminale générale, partie « Analyse » : suites, raisonnement par récurrence, limites de suites.',
  duree: 'Environ 3 h',
  intro: `<p>Une population de bactéries qui double toutes les heures, un capital placé à intérêts composés, la quantité de médicament dans le sang après plusieurs prises : tous ces phénomènes évoluent <b>étape par étape</b>. Les suites sont l'outil mathématique pour les décrire et prévoir leur évolution à long terme.</p>
<p>En Terminale, tu apprends deux choses essentielles : <b>démontrer</b> une propriété pour tous les entiers grâce au raisonnement par récurrence, et déterminer la <b>limite</b> d'une suite. Ces compétences reviennent dans presque tous les sujets de bac.</p>`,
  sections: [
    {
      t: 'Rappels : suites arithmétiques et géométriques',
      html: `<p>Une suite peut être définie <b>explicitement</b> (${u('n')} = <i>f</i>(<i>n</i>)) ou <b>par récurrence</b> (${u('n+1')} = <i>f</i>(${u('n')}) et un premier terme).</p>
<div class="tbl"><table><thead><tr><th></th><th>Arithmétique de raison <i>r</i></th><th>Géométrique de raison <i>q</i></th></tr></thead><tbody>
<tr><td>Relation</td><td>${u('n+1')} = ${u('n')} + <i>r</i></td><td>${u('n+1')} = <i>q</i> × ${u('n')}</td></tr>
<tr><td>Terme général</td><td>${u('n')} = ${u(0)} + <i>nr</i></td><td>${u('n')} = ${u(0)} × <i>q</i><sup><i>n</i></sup></td></tr>
<tr><td>Somme</td><td>${u(0)} + … + ${u('n')} = (<i>n</i>+1) × (${u(0)} + ${u('n')}) / 2</td><td>1 + <i>q</i> + … + <i>q</i><sup><i>n</i></sup> = (1 − <i>q</i><sup><i>n</i>+1</sup>) / (1 − <i>q</i>) si <i>q</i> ≠ 1</td></tr></tbody></table></div>
<p><b>Sens de variation</b> : on étudie le signe de ${u('n+1')} − ${u('n')}. S'il est positif pour tout <i>n</i>, la suite est croissante ; s'il est négatif, elle est décroissante.</p>`,
      autrement: 'Arithmétique : on ajoute toujours le même nombre. Géométrique : on multiplie toujours par le même nombre.',
    },
    {
      t: 'Le raisonnement par récurrence',
      html: `<p class="def">Une <b>propriété</b> <i>P</i>(<i>n</i>) est une phrase qui dépend d'un entier naturel <i>n</i> et qui est soit vraie, soit fausse : une égalité (1 + 2 + … + <i>n</i> = <i>n</i>(<i>n</i> + 1)/2), une inégalité ((1 + <i>a</i>)<sup><i>n</i></sup> ≥ 1 + <i>na</i>) ou une phrase (« <i>n</i><sup>3</sup> − <i>n</i> est un multiple de 3 »).</p>
<p class="def"><b>Principe de récurrence</b> : si <i>P</i>(<i>n</i><sub>0</sub>) est vraie, et si, pour tout entier <i>k</i> ≥ <i>n</i><sub>0</sub>, « <i>P</i>(<i>k</i>) vraie » entraîne « <i>P</i>(<i>k</i> + 1) vraie », alors <i>P</i>(<i>n</i>) est vraie pour tout entier <i>n</i> ≥ <i>n</i><sub>0</sub>.</p>
<div class="steps three"><div>Initialisation<span>on vérifie que <i>P</i>(<i>n</i><sub>0</sub>) est vraie (souvent <i>n</i><sub>0</sub> = 0 ou 1)</span></div><div>Hérédité<span>on considère un entier <i>k</i> ≥ <i>n</i><sub>0</sub>, on suppose <i>P</i>(<i>k</i>) vraie (c'est l'<b>hypothèse de récurrence</b>) et on démontre <i>P</i>(<i>k</i> + 1)</span></div><div>Conclusion<span><i>P</i>(<i>n</i>) est vraie pour tout entier <i>n</i> ≥ <i>n</i><sub>0</sub></span></div></div>
<p><b>Exemple.</b> Soit la suite définie par ${u(0)} = 2 et ${u('n+1')} = 0,5 ${u('n')} + 3. Montrons que, pour tout entier <i>n</i>, <i>P</i>(<i>n</i>) : « ${u('n')} ≤ ${u('n+1')} ≤ 6 » est vraie.</p>
<ul><li><b>Initialisation</b> : ${u(0)} = 2 et ${u(1)} = 0,5 × 2 + 3 = 4, donc ${u(0)} ≤ ${u(1)} ≤ 6 : <i>P</i>(0) est vraie.</li>
<li><b>Hérédité</b> : soit <i>k</i> un entier naturel tel que ${u('k')} ≤ ${u('k+1')} ≤ 6 (hypothèse de récurrence). En multipliant par 0,5 &gt; 0 : 0,5 ${u('k')} ≤ 0,5 ${u('k+1')} ≤ 3. En ajoutant 3 : ${u('k+1')} ≤ ${u('k+2')} ≤ 6 : <i>P</i>(<i>k</i> + 1) est vraie.</li>
<li><b>Conclusion</b> : la propriété est vraie au rang 0 et héréditaire ; d'après le principe de récurrence, pour tout entier <i>n</i>, ${u('n')} ≤ ${u('n+1')} ≤ 6.</li></ul>
<p>Autre résultat classique démontré par récurrence, l'<b>inégalité de Bernoulli</b> : pour tout réel <i>a</i> &gt; 0 et tout entier <i>n</i>, (1 + <i>a</i>)<sup><i>n</i></sup> ≥ 1 + <i>na</i>.</p>
<p class="note"><b>Au bac</b>, l'énoncé ne précise pas toujours « par récurrence » : dès qu'on te demande de démontrer une propriété qui dépend d'un entier <i>n</i>, pense à ce raisonnement, et rédige les trois étapes.</p>`,
      autrement: 'C\'est l\'effet domino : on vérifie que le premier domino tombe (initialisation), puis que chaque domino qui tombe fait tomber le suivant (hérédité). Alors tous tombent.',
    },
    {
      t: 'Comportement global : monotonie et bornes',
      html: `<p class="def">Une suite (${u('n')}) est <b>croissante</b> si ${u('n+1')} ≥ ${u('n')} pour tout entier <i>n</i>, <b>décroissante</b> si ${u('n+1')} ≤ ${u('n')} pour tout <i>n</i>. Elle est <b>monotone</b> si elle est croissante ou décroissante.</p>
<div class="tbl"><table><thead><tr><th>Méthode</th><th>Quand l'utiliser</th><th>Comment</th></tr></thead><tbody>
<tr><td><b>Algébrique</b></td><td>toujours possible</td><td>signe de ${u('n+1')} − ${u('n')} ; ou, si tous les termes sont strictement positifs, comparer ${u('n+1')}/${u('n')} à 1</td></tr>
<tr><td><b>Fonctionnelle</b></td><td>${u('n')} = <i>f</i>(<i>n</i>)</td><td>étudier les variations de <i>f</i> sur [0 ; +∞[ : la suite a le même sens de variation</td></tr>
<tr><td><b>Par récurrence</b></td><td>${u('n+1')} = <i>f</i>(${u('n')})</td><td>démontrer « ${u('n+1')} ≥ ${u('n')} » (ou ≤) pour tout <i>n</i></td></tr></tbody></table></div>
<p class="def">(${u('n')}) est <b>majorée</b> s'il existe un réel <i>M</i> (un <b>majorant</b>) tel que ${u('n')} ≤ <i>M</i> pour tout <i>n</i> ; <b>minorée</b> s'il existe un réel <i>m</i> (un <b>minorant</b>) tel que ${u('n')} ≥ <i>m</i> pour tout <i>n</i> ; <b>bornée</b> si elle est à la fois majorée et minorée.</p>
<ul><li>Un majorant n'est pas unique : tout réel plus grand que <i>M</i> est aussi un majorant.</li>
<li>Une suite croissante est minorée par son premier terme ; une suite décroissante est majorée par son premier terme.</li></ul>
<p><b>Exemple.</b> ${u('n')} = 3 + 1/(<i>n</i> + 1). Comme 0 &lt; 1/(<i>n</i> + 1) ≤ 1, on a 3 &lt; ${u('n')} ≤ 4 : la suite est bornée. Et ${u('n+1')} − ${u('n')} = 1/(<i>n</i> + 2) − 1/(<i>n</i> + 1) &lt; 0 : elle est décroissante.</p>`,
      autrement: 'Monotone, c\'est une suite qui va toujours dans le même sens. Bornée, c\'est une suite enfermée entre un plancher et un plafond.',
    },
    {
      t: 'Limite d\'une suite',
      html: `<p class="def">La suite (${u('n')}) a pour <b>limite +∞</b> si tout intervalle ]<i>A</i> ; +∞[ contient tous les termes de la suite à partir d'un certain rang.</p>
<p class="def">La suite (${u('n')}) <b>converge vers le réel ℓ</b> si tout intervalle ouvert contenant ℓ contient tous les termes de la suite à partir d'un certain rang. Autrement dit : pour tout <i>r</i> &gt; 0, il existe un rang <i>N</i> tel que, pour tout <i>n</i> ≥ <i>N</i>, |${u('n')} − ℓ| &lt; <i>r</i> (|${u('n')} − ℓ| est la distance entre ${u('n')} et ℓ). Cette limite est <b>unique</b>.</p>
<p class="def">Une suite qui ne converge pas est <b>divergente</b> : soit elle tend vers +∞ (pour tout réel <i>A</i>, il existe un rang <i>N</i> à partir duquel ${u('n')} ≥ <i>A</i>) ou vers −∞, soit elle n'a pas de limite, comme (−1)<sup><i>n</i></sup>.</p>
<p><b>Limites usuelles</b> (<i>k</i> entier ≥ 1) : <i>n</i><sup><i>k</i></sup> et √<i>n</i> tendent vers +∞ ; 1/<i>n</i><sup><i>k</i></sup> et 1/√<i>n</i> tendent vers 0.</p>
<div class="tbl"><table><thead><tr><th>lim ${u('n')}</th><th>ℓ</th><th>ℓ</th><th>+∞</th><th>−∞</th><th>+∞</th></tr></thead><tbody>
<tr><td>lim <i>v</i><sub><i>n</i></sub></td><td>ℓ'</td><td>±∞</td><td>+∞</td><td>−∞</td><td>−∞</td></tr>
<tr><td><b>somme</b></td><td>ℓ + ℓ'</td><td>±∞</td><td>+∞</td><td>−∞</td><td><b>FI</b></td></tr></tbody></table></div>
<div class="tbl"><table><thead><tr><th>lim ${u('n')}</th><th>ℓ</th><th>ℓ ≠ 0</th><th>∞</th><th>0</th></tr></thead><tbody>
<tr><td>lim <i>v</i><sub><i>n</i></sub></td><td>ℓ'</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td><b>produit</b></td><td>ℓ × ℓ'</td><td>∞</td><td>∞</td><td><b>FI</b></td></tr></tbody></table></div>
<div class="tbl"><table><thead><tr><th>lim ${u('n')}</th><th>ℓ</th><th>ℓ</th><th>∞</th><th>ℓ ≠ 0 ou ∞</th><th>0</th><th>∞</th></tr></thead><tbody>
<tr><td>lim <i>v</i><sub><i>n</i></sub></td><td>ℓ' ≠ 0</td><td>∞</td><td>ℓ'</td><td>0, de signe constant</td><td>0</td><td>∞</td></tr>
<tr><td><b>quotient</b> ${u('n')}/<i>v</i><sub><i>n</i></sub></td><td>ℓ/ℓ'</td><td>0</td><td>∞</td><td>∞</td><td><b>FI</b></td><td><b>FI</b></td></tr></tbody></table></div>
<p class="small">Quand le tableau donne « ∞ », la règle des signes dit si c'est +∞ ou −∞. FI = forme indéterminée.</p>
<p><b>En résumé</b> : on peut additionner, multiplier et diviser les limites, sauf dans quatre <b>formes indéterminées</b> : « ∞ − ∞ », « 0 × ∞ », « ∞ / ∞ » et « 0 / 0 ». Il faut alors transformer l'écriture, souvent en factorisant par le terme dominant.</p>
<p>Exemple : ${u('n')} = (3<i>n</i>² + <i>n</i>) / (<i>n</i>² + 1) = (3 + 1/<i>n</i>) / (1 + 1/<i>n</i>²) après division par <i>n</i>² ; le numérateur tend vers 3 et le dénominateur vers 1, donc ${u('n')} tend vers 3.</p>`,
      autrement: 'Une suite converge vers ℓ si, à partir d\'un moment, tous ses termes restent aussi près de ℓ qu\'on le veut. Elle tend vers +∞ si, à partir d\'un moment, ses termes dépassent n\'importe quel nombre choisi.',
    },
    {
      t: 'Les théorèmes pour trouver une limite',
      html: `<ul><li><b>Comparaison</b> : si ${u('n')} ≥ <i>v</i><sub><i>n</i></sub> à partir d'un certain rang et si <i>v</i><sub><i>n</i></sub> tend vers +∞, alors ${u('n')} tend vers +∞ (de même vers −∞ avec ≤).</li>
<li><b>Théorème des gendarmes</b> : si <i>v</i><sub><i>n</i></sub> ≤ ${u('n')} ≤ <i>w</i><sub><i>n</i></sub> à partir d'un certain rang et si (<i>v</i><sub><i>n</i></sub>) et (<i>w</i><sub><i>n</i></sub>) convergent vers le même réel ℓ, alors (${u('n')}) converge vers ℓ.<br>Exemple : −1/<i>n</i> ≤ sin(<i>n</i>)/<i>n</i> ≤ 1/<i>n</i> pour <i>n</i> ≥ 1, donc sin(<i>n</i>)/<i>n</i> tend vers 0.</li>
<li><b>Passage à la limite dans une inégalité</b> : si ${u('n')} ≤ <i>v</i><sub><i>n</i></sub> à partir d'un certain rang, et si les deux suites convergent vers ℓ et ℓ', alors ℓ ≤ ℓ'.</li>
<li><b>Convergence monotone</b> : toute suite croissante et majorée par <i>M</i> converge vers une limite ℓ ≤ <i>M</i> ; toute suite décroissante et minorée par <i>m</i> converge vers une limite ℓ ≥ <i>m</i>. Attention : le théorème dit que la limite existe, pas qu'elle vaut <i>M</i>.</li>
<li>Une suite croissante qui converge vers ℓ reste en dessous de ℓ : ${u('n')} ≤ ℓ pour tout <i>n</i>. Une suite croissante <b>non majorée</b> tend vers +∞ (décroissante non minorée : vers −∞).</li></ul>
<p class="note"><b>Conjecturer</b> : on te demande souvent de deviner (conjecturer) le comportement d'une suite avec un tableau de valeurs ou un graphique, avant de le démontrer. Une conjecture est un résultat que l'on pense vrai mais qui n'est pas encore prouvé.</p>
<p>Dans l'exemple de la partie 2, la suite est croissante et majorée par 6 : elle converge vers un réel ℓ. Comme la fonction <i>x</i> ↦ 0,5<i>x</i> + 3 est continue, ℓ vérifie ℓ = 0,5ℓ + 3, d'où <b>ℓ = 6</b>.</p>`,
      autrement: 'Quand on ne sait pas calculer directement une limite, on coince la suite : sous une suite qui part à l\'infini, entre deux suites qui vont au même endroit, ou on utilise le fait qu\'elle monte sans pouvoir dépasser un plafond.',
    },
    {
      t: 'Limite d\'une suite géométrique',
      html: `<div class="tbl"><table><thead><tr><th>Valeur de <i>q</i></th><th>Limite de <i>q</i><sup><i>n</i></sup></th></tr></thead><tbody>
<tr><td><i>q</i> &gt; 1</td><td>+∞</td></tr><tr><td><i>q</i> = 1</td><td>1</td></tr><tr><td>−1 &lt; <i>q</i> &lt; 1</td><td>0</td></tr><tr><td><i>q</i> ≤ −1</td><td>pas de limite</td></tr></tbody></table></div>
<p>Méthode classique pour une suite ${u('n+1')} = <i>a</i>${u('n')} + <i>b</i> (avec <i>a</i> ≠ 1) : on pose <i>v</i><sub><i>n</i></sub> = ${u('n')} − ℓ où ℓ = <i>b</i> / (1 − <i>a</i>). La suite (<i>v</i><sub><i>n</i></sub>) est géométrique de raison <i>a</i>, ce qui donne une formule explicite de ${u('n')} et sa limite.</p>
<p>Dans l'exemple : ℓ = 3 / (1 − 0,5) = 6, <i>v</i><sub><i>n</i></sub> = ${u('n')} − 6 est géométrique de raison 0,5 et de premier terme −4, donc ${u('n')} = 6 − 4 × 0,5<sup><i>n</i></sup>, qui tend vers 6 car 0,5<sup><i>n</i></sup> tend vers 0.</p>`,
      autrement: 'Multiplier encore et encore par un nombre plus grand que 1 fait exploser la suite ; par un nombre entre −1 et 1, elle s\'écrase vers 0.',
    },
    {
      t: 'Algorithme de seuil (Python)',
      html: `<p>Le programme cherche le premier rang <i>n</i> où la suite dépasse une valeur. Exemple : u<sub>0</sub> = 2 et u<sub>n+1</sub> = 0,6u<sub>n</sub> + 4 ; à partir de quel rang a-t-on u<sub>n</sub> ≥ 9,9 ?</p>
<pre class="small">u = 2
n = 0
while u < 9.9:
    u = 0.6*u + 4
    n = n + 1
print(n)          # affiche 9</pre>
<p>Au bac, on te demande souvent de <b>compléter</b> un tel programme ou de dire <b>ce qu'il affiche</b>. Trois repères : les valeurs de départ, la condition du <code>while</code> (le <b>contraire</b> de ce qu'on cherche), et les deux lignes de mise à jour.</p>`,
      autrement: "« while » veut dire « tant que ». Tant que l'objectif n'est pas atteint, on calcule le terme suivant et on compte un rang de plus. Quand la boucle s'arrête, n est la réponse.",
    },
  ],
  defs: [
    ['Suite arithmétique', `Suite telle que ${u('n+1')} = ${u('n')} + r ; terme général ${u('n')} = ${u(0)} + nr.`],
    ['Suite géométrique', `Suite telle que ${u('n+1')} = q × ${u('n')} ; terme général ${u('n')} = ${u(0)} × qⁿ.`],
    ['Raisonnement par récurrence', 'Démonstration en trois temps : initialisation, hérédité, conclusion.'],
    ['Hérédité', 'Étape où l\'on montre, pour tout entier k ≥ n₀, que si P(k) est vraie, alors P(k+1) est vraie.'],
    ['Hypothèse de récurrence', 'Dans l\'hérédité, on suppose P(k) vraie pour un entier k ≥ n₀ fixé.'],
    ['Suite monotone', 'Suite croissante (uₙ₊₁ ≥ uₙ) ou décroissante (uₙ₊₁ ≤ uₙ).'],
    ['Suite bornée', 'Suite à la fois majorée et minorée.'],
    ['Suite convergente', 'Suite qui admet une limite finie ℓ.'],
    ['Suite divergente', 'Suite qui ne converge pas : elle tend vers ±∞ ou n\'a pas de limite.'],
    ['Forme indéterminée', 'Situation où les règles d\'opération ne permettent pas de conclure : ∞ − ∞, 0 × ∞, ∞/∞, 0/0.'],
    ['Suite majorée', `Il existe un réel M (un majorant) tel que ${u('n')} ≤ M pour tout n.`],
    ['Suite minorée', `Il existe un réel m (un minorant) tel que ${u('n')} ≥ m pour tout n.`],
    ['Théorème des gendarmes', 'Une suite encadrée par deux suites de même limite ℓ converge vers ℓ.'],
    ['Convergence monotone', 'Une suite croissante et majorée (ou décroissante et minorée) converge.'],
  ],
  fiche: {
    essentiel: [
      `Arithmétique : ${u('n')} = ${u(0)} + nr. Géométrique : ${u('n')} = ${u(0)} × qⁿ.`,
      'Récurrence : initialisation P(n₀) ; hérédité (on suppose P(k) pour un k ≥ n₀, on montre P(k+1)) ; conclusion.',
      'Monotonie : signe de uₙ₊₁ − uₙ, quotient uₙ₊₁/uₙ comparé à 1 (termes > 0), variations de f si uₙ = f(n), ou récurrence.',
      'Converger vers ℓ : à partir d\'un rang, tous les termes sont dans n\'importe quel intervalle ouvert contenant ℓ.',
      'Formes indéterminées : ∞ − ∞, 0 × ∞, ∞/∞, 0/0 → factoriser par le terme dominant.',
      'Comparaison, gendarmes, convergence monotone : les trois théorèmes clés.',
      'qⁿ : +∞ si q > 1 ; 1 si q = 1 ; 0 si −1 < q < 1 ; pas de limite si q ≤ −1.',
    ],
    retenir: 'Pour une suite définie par récurrence : on montre par récurrence qu\'elle est monotone et bornée, on en déduit qu\'elle converge, puis on calcule sa limite.',
    pieges: [
      'Dans l\'hérédité, on ne suppose pas « pour tout n » : on suppose P(k) pour UN entier k fixé.',
      'Le quotient uₙ₊₁/uₙ ne marche que si tous les termes sont strictement positifs.',
      'Croissante ne veut pas dire « tend vers +∞ » : une suite croissante majorée converge.',
      'Multiplier une inégalité par un nombre négatif change son sens.',
    ],
  },
  mind: [
    { t: 'Démontrer par récurrence', items: ['Initialisation P(n₀)', 'Hérédité : P(k) ⇒ P(k+1)', 'Conclusion'] },
    { t: 'Monotonie', items: ['Signe de uₙ₊₁ − uₙ', 'Quotient comparé à 1', 'uₙ = f(n) : variations de f', 'Par récurrence'] },
    { t: 'Bornes', items: ['Majorée, minorée', 'Bornée', 'Majorant pas unique'] },
    { t: 'Limites', items: ['Convergence vers ℓ', 'Vers ±∞', 'Formes indéterminées'] },
    { t: 'Théorèmes', items: ['Comparaison', 'Gendarmes', 'Convergence monotone', 'qⁿ selon q'] },
  ],
  schema: { kind: 'suite', titre: 'Explorer une suite uₙ₊₁ = a·uₙ + b', consigne: 'Fais varier a, b et u₀ et observe les 20 premiers termes. Quand la suite converge-t-elle ? Vers quelle valeur ?' },
  quiz: [
    { q: 'La suite définie par uₙ = 3 + 2n est…', o: ['géométrique de raison 2', 'arithmétique de raison 2', 'arithmétique de raison 3'], a: 1, e: 'uₙ₊₁ − uₙ = 2 pour tout n : arithmétique de raison 2 et de premier terme 3.', n: 'Suites arithmétiques et géométriques' },
    { q: 'Dans un raisonnement par récurrence, l\'hérédité consiste à…', o: ['vérifier la propriété au premier rang', 'montrer que si P(n) est vraie alors P(n+1) est vraie', 'supposer la propriété vraie pour tout n'], a: 1, e: 'On suppose P(n) vraie pour un entier n fixé et on en déduit P(n+1). Supposer « pour tout n » reviendrait à supposer ce qu\'on veut démontrer.', n: 'Récurrence' },
    { q: 'Pour étudier le sens de variation de uₙ = n² − 4n, la méthode la plus directe est…', o: ['étudier les variations de f(x) = x² − 4x sur [0 ; +∞[', 'une récurrence', 'comparer uₙ₊₁/uₙ à 1'], a: 0, e: 'Suite explicite uₙ = f(n) : méthode fonctionnelle. Attention, le quotient est interdit ici car certains termes sont nuls ou négatifs.', n: 'Monotonie' },
    { q: 'La suite uₙ = 5 − 1/(n + 1) est…', o: ['bornée : 4 ≤ uₙ < 5', 'majorée mais pas minorée', 'ni majorée ni minorée'], a: 0, e: '0 < 1/(n + 1) ≤ 1, donc 4 ≤ uₙ < 5.', n: 'Bornes' },
    { q: 'Quelle est la limite de 0,7ⁿ ?', o: ['+∞', '0', '0,7'], a: 1, e: '−1 < 0,7 < 1, donc 0,7ⁿ tend vers 0.', n: 'Limite de qⁿ' },
    { q: 'Quelle est la limite de (2n² − n) / (n² + 5) ?', o: ['2', '+∞', '−1/5'], a: 0, e: 'Forme indéterminée ∞/∞. En divisant par n² : (2 − 1/n) / (1 + 5/n²), qui tend vers 2/1 = 2.', n: 'Formes indéterminées' },
    { q: 'Une suite croissante et majorée…', o: ['tend vers +∞', 'converge', 'n\'a pas de limite'], a: 1, e: 'C\'est le théorème de convergence monotone : elle converge (vers un réel inférieur ou égal au majorant).', n: 'Convergence monotone' },
    { q: 'Si −1/n ≤ uₙ ≤ 1/n pour tout n ≥ 1, alors…', o: ['uₙ tend vers 0', 'uₙ tend vers 1', 'on ne peut pas conclure'], a: 0, e: 'Les deux suites qui encadrent tendent vers 0 : d\'après le théorème des gendarmes, uₙ tend vers 0.', n: 'Théorème des gendarmes' },
    { q: 'Quelle est la limite de (−2)ⁿ ?', o: ['−∞', '+∞', 'pas de limite'], a: 2, e: 'q = −2 ≤ −1 : les termes alternent de signe et grandissent en valeur absolue. La suite n\'a pas de limite.', n: 'Limite de qⁿ' },
    { q: 'u₀ = 1 et uₙ₊₁ = 0,5uₙ + 2. Si la suite converge, sa limite ℓ vérifie…', o: ['ℓ = 0,5ℓ + 2, donc ℓ = 4', 'ℓ = 1', 'ℓ = 2'], a: 0, e: 'La fonction x ↦ 0,5x + 2 est continue : la limite vérifie ℓ = 0,5ℓ + 2, soit 0,5ℓ = 2 et ℓ = 4.', n: 'Limite d\'une suite récurrente' },
  ],
  game: { kind: 'suites', titre: 'Suite mystère', consigne: 'Observe les premiers termes, trouve le suivant, puis la limite de la suite. 8 manches.' },
  bac: {
    titre: 'Exercice type bac : le médicament',
    duree: '40 minutes',
    contexte: `<p>Un patient reçoit une première injection de 2 mg d'un médicament. Chaque heure, l'organisme élimine 20 % de la quantité présente, puis on injecte à nouveau 2 mg.</p>
<p>On note ${u('n')} la quantité de médicament (en mg) présente dans le sang juste après la <i>n</i>-ième réinjection. Ainsi ${u(0)} = 2 et, pour tout entier <i>n</i>, ${u('n+1')} = 0,8 ${u('n')} + 2.</p>
<p class="note">Situation simplifiée, rédigée pour l'entraînement ; elle ne décrit aucun traitement réel.</p>`,
    questions: [
      `Calculer ${u(1)} et ${u(2)}.`,
      `Démontrer par récurrence que, pour tout entier n, 0 ≤ ${u('n')} ≤ ${u('n+1')} ≤ 10.`,
      'En déduire que la suite converge.',
      `On pose vₙ = ${u('n')} − 10. Montrer que (vₙ) est géométrique, puis exprimer ${u('n')} en fonction de n et déterminer la limite de la suite.`,
      `Déterminer le plus petit entier n tel que ${u('n')} ≥ 9,9. Interpréter.`,
    ],
    corrige: [
      `${u(1)} = 0,8 × 2 + 2 = 3,6 et ${u(2)} = 0,8 × 3,6 + 2 = 4,88.`,
      `Initialisation : 0 ≤ ${u(0)} = 2 ≤ ${u(1)} = 3,6 ≤ 10. Hérédité : supposons 0 ≤ ${u('n')} ≤ ${u('n+1')} ≤ 10 pour un entier n. En multipliant par 0,8 &gt; 0 : 0 ≤ 0,8${u('n')} ≤ 0,8${u('n+1')} ≤ 8. En ajoutant 2 : 2 ≤ ${u('n+1')} ≤ ${u('n+2')} ≤ 10, donc a fortiori 0 ≤ ${u('n+1')} ≤ ${u('n+2')} ≤ 10. Conclusion : la propriété est vraie pour tout entier n.`,
      'La suite est croissante et majorée par 10 : d\'après le théorème de convergence monotone, elle converge.',
      `vₙ₊₁ = ${u('n+1')} − 10 = 0,8${u('n')} + 2 − 10 = 0,8${u('n')} − 8 = 0,8(${u('n')} − 10) = 0,8 vₙ. La suite (vₙ) est géométrique de raison 0,8 et de premier terme v₀ = 2 − 10 = −8. Donc vₙ = −8 × 0,8ⁿ et ${u('n')} = 10 − 8 × 0,8ⁿ. Comme −1 &lt; 0,8 &lt; 1, 0,8ⁿ tend vers 0, donc ${u('n')} tend vers 10.`,
      `${u('n')} ≥ 9,9 ⇔ 8 × 0,8ⁿ ≤ 0,1 ⇔ 0,8ⁿ ≤ 0,0125. À la calculatrice (ou avec un algorithme de seuil) : 0,8¹⁹ ≈ 0,0144 &gt; 0,0125 et 0,8²⁰ ≈ 0,0115 ≤ 0,0125. Le plus petit entier est n = 20 : à partir de la 20ᵉ réinjection, la quantité de médicament dépasse 9,9 mg et se stabilise près de 10 mg.`,
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Le squelette d\'une récurrence', 'Écris toujours les trois titres « Initialisation », « Hérédité », « Conclusion » avant de commencer : ils rapportent des points et structurent ta pensée. Même si l\'énoncé ne le dit pas, une propriété qui dépend de n se démontre souvent par récurrence.'],
      ['Choisir la méthode de monotonie', 'uₙ = f(n) → variations de f ; uₙ₊₁ = f(uₙ) → récurrence ; sinon → signe de uₙ₊₁ − uₙ.'],
      ['L\'arbre des limites', 'Suite géométrique ? → tableau des qⁿ. Fraction ou polynôme ? → terme dominant. Encadrement possible ? → gendarmes. Monotone et bornée ? → convergence monotone.'],
      ['La suite auxiliaire', 'Pour uₙ₊₁ = a·uₙ + b : calcule ℓ = b/(1 − a), pose vₙ = uₙ − ℓ, montre que vₙ₊₁ = a·vₙ.'],
      ['Visualise avant de démontrer', 'Utilise le schéma interactif pour deviner le comportement, puis démontre-le.'],
      ['Rejoue les erreurs', 'Refais le quiz deux jours plus tard : les questions ratées sont tes priorités.'],
    ],
  },
  ressources: [
    ['Vidéo Annabac : théorèmes sur les limites de suites (Hatier, 2026)', 'https://hatier-clic.fr/bac_mat_04'],
    ['Barbazo Terminale spécialité (Hachette, 2020), chapitre 1 « Suites numériques et récurrence » (p. 10-39) et chapitre 2 « Limites de suites » (p. 40-73)', ''],
    ['Annales du bac de spécialité avec corrigés (APMEP, depuis 2021)', 'https://www.apmep.fr/Annales-Terminale-Generale'],
    ['Exercices d\'annales classés par thème, avec corrigés (CoopMaths, partenaire de l\'APMEP)', 'https://coopmaths.fr/alea/'],
    ['Programmes du lycée général et technologique (Éduscol)', 'https://eduscol.education.gouv.fr'],
  ],
};
