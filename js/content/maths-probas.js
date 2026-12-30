// Terminale générale — Spécialité mathématiques — Probabilités.
// Ordre et pages du manuel Barbazo Terminale spécialité (Hachette, 2020), chapitres 13 et 14 ;
// contenus du programme officiel (BO spécial n° 8 du 25 juillet 2019). Cours reformulé, exemples propres au site.
// Bac 2027 : l'épreuve porte sur tout le programme de Terminale (note de service du 11-9-2026),
// y compris concentration et loi des grands nombres (le « Zoom » du manuel date de l'époque des épreuves de mars).
const EDUSCOL = ['Programmes de mathématiques du lycée (Éduscol)', 'https://eduscol.education.gouv.fr/1723/programmes-et-ressources-en-mathematiques-voie-gt'];
const APMEP = ['Annales du bac de spécialité avec corrigés (APMEP, depuis 2021)', 'https://www.apmep.fr/Annales-Terminale-Generale'];
const COOP = ['Exercices d\'annales classés par thème, avec corrigés (CoopMaths, partenaire de l\'APMEP)', 'https://coopmaths.fr/alea/'];
const binom = (n, k) => `(<sup>${n}</sup><sub>${k}</sub>)`;
const B = (n, p) => `ℬ(${n} ; ${p})`;

const binomiale = {
  id: 'maths-binomiale',
  subject: 'maths',
  title: 'Loi binomiale',
  programme: 'Programme de spécialité mathématiques de Terminale générale, partie « Probabilités » : succession d\'épreuves indépendantes, épreuve et schéma de Bernoulli, loi binomiale, espérance, variance, écart-type.',
  duree: 'Environ 3 h',
  intro: `<p>On lance 10 fois une pièce, on interroge 50 clients, on teste 20 pièces fabriquées : à chaque fois, on répète la <b>même expérience à deux issues</b>, de façon indépendante, et on <b>compte les succès</b>.</p>
<p>La <b>loi binomiale</b> donne directement la probabilité d'obtenir <i>k</i> succès, sans dessiner un arbre gigantesque. C'est un exercice presque assuré au bac.</p>`,
  sections: [
    {
      t: 'Rappel de 1re indispensable : probabilités conditionnelles',
      html: `<p>L'exercice de probabilités du bac commence très souvent par un <b>arbre pondéré</b>, avant la loi binomiale. Ces formules de 1re sont donc à savoir par cœur.</p>
<p class="def"><b>Probabilité de B sachant A</b> (avec P(A) ≠ 0) : <b>P<sub>A</sub>(B) = P(A ∩ B) / P(A)</b>. Donc P(A ∩ B) = P(A) × P<sub>A</sub>(B) : on multiplie le long du chemin.</p>
<p class="def"><b>Formule des probabilités totales</b> : si A et Ā sont les deux premières branches, <b>P(B) = P(A ∩ B) + P(Ā ∩ B)</b> : on additionne tous les chemins qui mènent à B.</p>
<p class="def"><b>Indépendance</b> : A et B sont indépendants si et seulement si <b>P(A ∩ B) = P(A) × P(B)</b>.</p>
<p>Exemple : 30 % des élèves viennent en bus, et parmi eux 10 % arrivent en retard ; parmi les autres, 4 %. P(R) = 0,3 × 0,1 + 0,7 × 0,04 = 0,03 + 0,028 = <b>0,058</b>. Un élève est en retard : la probabilité qu'il soit venu en bus est P<sub>R</sub>(Bus) = 0,03/0,058 ≈ <b>0,52</b>.</p>
<p><b>Attention.</b> P<sub>A</sub>(B) et P<sub>B</sub>(A) sont deux nombres différents. Repère le mot « sachant », « parmi » ou « il est… » : il donne ce qu'on sait déjà, donc l'indice.</p>`,
      autrement: "« Parmi les élèves du bus, combien sont en retard ? » et « Parmi les retardataires, combien viennent en bus ? » : ce n'est pas la même question. Tout dépend du groupe qu'on regarde au départ.",
    },
    {
      t: 'Succession d\'épreuves indépendantes',
      html: `<p class="def">Quand une expérience enchaîne <i>n</i> épreuves <b>indépendantes</b> E<sub>1</sub>, …, E<sub><i>n</i></sub> d'univers Ω<sub>1</sub>, …, Ω<sub><i>n</i></sub>, l'univers est le produit cartésien Ω<sub>1</sub> × … × Ω<sub><i>n</i></sub> : une issue est un <i>n</i>-uplet (<i>i</i><sub>1</sub> ; … ; <i>i</i><sub><i>n</i></sub>). On la représente par un <b>arbre</b> : un chemin = une issue.</p>
<p>Exemple : on lance un dé à 6 faces puis une pièce. Ω = {1 ; … ; 6} × {P ; F} a 6 × 2 = 12 issues, comme (3 ; F).</p>
<p class="def">La <b>probabilité d'une issue</b> est le <b>produit</b> des probabilités de chacune de ses composantes (on multiplie le long du chemin).</p>
<p>Exemple : une urne contient 2 boules rouges et 3 bleues ; on tire une boule, puis on lance une pièce équilibrée. P((R ; P)) = 2/5 × 1/2 = 1/5. Pour un événement formé de plusieurs chemins, on <b>additionne</b> : P(P) = P((R ; P)) + P((B ; P)) = 1/5 + 3/10 = 1/2.</p>`,
      autrement: "Dans l'arbre : on MULTIPLIE en suivant un chemin, on ADDITIONNE les chemins qui mènent au même résultat. C'est exactement le « et » et le « ou » du dénombrement.",
    },
    {
      t: 'Épreuve et schéma de Bernoulli',
      html: `<p class="def">Une <b>épreuve de Bernoulli de paramètre <i>p</i></b> (0 ≤ <i>p</i> ≤ 1) a deux issues : le <b>succès</b> S, de probabilité <i>p</i>, et l'<b>échec</b> S̄, de probabilité 1 − <i>p</i>.</p>
<table class="tbl"><tr><th>Issue</th><td>S</td><td>S̄</td></tr><tr><th>Probabilité</th><td><i>p</i></td><td>1 − <i>p</i></td></tr></table>
<p class="def">Un <b>schéma de Bernoulli de paramètres <i>n</i> et <i>p</i></b> : on répète <i>n</i> fois, de façon <b>identique et indépendante</b>, cette épreuve. Le nombre de succès X prend ses valeurs dans {0 ; 1 ; … ; <i>n</i>}.</p>
<p><b>Pour justifier une loi binomiale au bac</b>, il faut écrire les trois points :</p>
<ul><li>l'expérience n'a que <b>deux issues</b> ; le succès (à nommer !) a la probabilité <i>p</i> ;</li>
<li>elle est <b>répétée <i>n</i> fois</b>, de façon identique et indépendante ;</li>
<li>X <b>compte le nombre de succès</b>.</li></ul>
<p><b>Attention.</b> Tirages <b>sans remise</b> : les épreuves ne sont pas indépendantes, ce n'est pas une loi binomiale (sauf si l'énoncé dit qu'on assimile à des tirages avec remise, pour une très grande population).</p>`,
      autrement: "Un schéma de Bernoulli, c'est la même question posée n fois, chacun répondant sans regarder les autres : « oui » (succès) ou « non » (échec). On compte les « oui ».",
    },
    {
      t: 'La loi binomiale',
      html: `<p class="def">Le nombre X de succès d'un schéma de Bernoulli de paramètres <i>n</i> et <i>p</i> suit la <b>loi binomiale</b> ${B('<i>n</i>', '<i>p</i>')}. Pour tout entier <i>k</i> de 0 à <i>n</i> :</p>
<p class="def" style="text-align:center"><b>P(X = <i>k</i>) = ${binom('<i>n</i>', '<i>k</i>')} <i>p</i><sup><i>k</i></sup> (1 − <i>p</i>)<sup><i>n</i> − <i>k</i></sup></b></p>
<p>Pourquoi ? Chaque chemin avec <i>k</i> succès et <i>n</i> − <i>k</i> échecs a la probabilité <i>p</i><sup><i>k</i></sup>(1 − <i>p</i>)<sup><i>n</i>−<i>k</i></sup>, et il y a ${binom('<i>n</i>', '<i>k</i>')} façons de placer les <i>k</i> succès parmi les <i>n</i> épreuves (chapitre 9).</p>
<p class="def"><b>Espérance</b> E(X) = <i>np</i> ; <b>variance</b> V(X) = <i>np</i>(1 − <i>p</i>) ; <b>écart-type</b> σ(X) = √(<i>np</i>(1 − <i>p</i>)).</p>
<p>Exemple : un QCM de 10 questions, 3 réponses possibles dont une juste, un élève répond au hasard. X ~ ${B(10, '1/3')}. P(X = 2) = ${binom(10, 2)} × (1/3)<sup>2</sup> × (2/3)<sup>8</sup> = 45 × 1/9 × 256/6 561 ≈ 0,195. E(X) = 10/3 ≈ 3,3 bonnes réponses en moyenne.</p>
<p>On représente la loi par un <b>diagramme en bâtons</b> : la plus haute barre est près de <i>np</i>.</p>`,
      autrement: "La formule a trois morceaux : (n k) = « combien de chemins », pᵏ = « les k succès », (1 − p)ⁿ⁻ᵏ = « les échecs restants ». Si tu sais d'où vient chaque morceau, tu ne l'oublies plus.",
    },
    {
      t: 'Calculer avec la calculatrice et les questions types',
      html: `<ul><li><b>P(X = <i>k</i>)</b> : formule, ou calculatrice (binomPdf / BinomFdp / « Binomiale » dans Probabilités sur NumWorks).</li>
<li><b>P(X ≤ <i>k</i>)</b> : fonction cumulée (binomCdf / BinomFRép).</li>
<li><b>P(X ≥ <i>k</i>)</b> = 1 − P(X ≤ <i>k</i> − 1).</li>
<li><b>« Au moins un succès »</b> : P(X ≥ 1) = 1 − P(X = 0) = 1 − (1 − <i>p</i>)<sup><i>n</i></sup>.</li>
<li><b>P(<i>a</i> ≤ X ≤ <i>b</i>)</b> = P(X ≤ <i>b</i>) − P(X ≤ <i>a</i> − 1).</li></ul>
<p><b>Question de seuil</b> (très fréquente) : « Combien d'épreuves faut-il pour que la probabilité d'au moins un succès dépasse 0,99 ? »</p>
<p>Avec <i>p</i> = 0,3 : 1 − 0,7<sup><i>n</i></sup> ≥ 0,99 ⇔ 0,7<sup><i>n</i></sup> ≤ 0,01 ⇔ <i>n</i> ln 0,7 ≤ ln 0,01 ⇔ <i>n</i> ≥ ln 0,01 / ln 0,7 ≈ 12,9 (on change le sens : ln 0,7 < 0). Il faut <b>au moins 13 épreuves</b>.</p>`,
      autrement: "Avant de calculer, traduis la phrase en inégalité sur X : « au plus 3 » = X ≤ 3, « au moins 3 » = X ≥ 3, « plus de 3 » = X ≥ 4. La moitié des erreurs viennent de là.",
    },
  ],
  chezNous: "Dans une classe de 30 élèves, chaque élève a, disons, une probabilité de 0,1 d'être absent un jour donné, indépendamment des autres (hypothèse simplifiée). Le nombre d'absents X suit ℬ(30 ; 0,1) : en moyenne 3 absents, et P(X = 0) = 0,9³⁰ ≈ 0,04. Une journée sans aucun absent est donc rare : environ 1 jour sur 25 (chiffres hypothétiques).",
  defs: [
    ['Probabilité conditionnelle', 'P_A(B) = P(A ∩ B) / P(A) : probabilité de B sachant A.'],
    ['Probabilités totales', 'P(B) = P(A ∩ B) + P(Ā ∩ B) : on additionne les chemins.'],
    ['Épreuves indépendantes', 'Le résultat de l\'une n\'influence pas les autres.'],
    ['Épreuve de Bernoulli', 'Deux issues : succès (p) et échec (1 − p).'],
    ['Schéma de Bernoulli', 'n répétitions identiques et indépendantes d\'une épreuve de Bernoulli.'],
    ['Loi binomiale ℬ(n ; p)', 'Loi du nombre de succès : P(X = k) = (n k) pᵏ (1 − p)ⁿ⁻ᵏ.'],
    ['Espérance', 'E(X) = np : nombre moyen de succès.'],
    ['Variance', 'V(X) = np(1 − p).'],
    ['Écart-type', 'σ(X) = √(np(1 − p)).'],
    ['Diagramme en bâtons', 'Représentation de la loi : k en abscisse, P(X = k) en ordonnée.'],
  ],
  fiche: {
    essentiel: [
      'Arbre : on multiplie le long d\'un chemin, on additionne les chemins.',
      'Bernoulli : deux issues, succès de probabilité p.',
      'Justifier ℬ(n ; p) : deux issues, n répétitions identiques et indépendantes, X compte les succès.',
      'P(X = k) = (n k) pᵏ (1 − p)ⁿ⁻ᵏ.',
      'E(X) = np, V(X) = np(1 − p), σ(X) = √(np(1 − p)).',
      'Au moins un : 1 − (1 − p)ⁿ ; seuil avec ln (attention au sens).',
    ],
    retenir: 'Quand on répète n fois, de façon indépendante, une expérience à deux issues et qu\'on compte les succès, le nombre de succès suit la loi binomiale ℬ(n ; p) : P(X = k) = (n k) pᵏ(1 − p)ⁿ⁻ᵏ, avec une moyenne de np succès.',
    pieges: [
      'Tirages sans remise : pas de loi binomiale (épreuves non indépendantes).',
      '« Au moins 3 » = X ≥ 3 = 1 − P(X ≤ 2), pas 1 − P(X ≤ 3).',
      'Diviser par ln(1 − p) < 0 change le sens de l\'inégalité.',
      'Oublier de nommer le succès et de justifier l\'indépendance.',
    ],
  },
  mind: [
    { t: 'Épreuves', items: ['Arbre', 'Produit sur un chemin', 'Somme des chemins'] },
    { t: 'Bernoulli', items: ['S : p, S̄ : 1 − p', 'n répétitions', 'Indépendance'] },
    { t: 'Loi ℬ(n ; p)', items: ['(n k)pᵏ(1−p)ⁿ⁻ᵏ', 'E = np', 'V = np(1 − p)'] },
    { t: 'Questions types', items: ['Au moins un', 'X ≤ k (calculatrice)', 'Seuil avec ln'] },
  ],
  schema: { kind: 'flow', titre: 'Traiter un exercice de loi binomiale', consigne: 'Touche chaque étape.', steps: [
    { t: 'Nommer le succès', sub: 'probabilité p', d: 'Exemple : « l\'ampoule est défectueuse », p = 0,05.' },
    { t: 'Justifier ℬ(n ; p)', sub: '3 points', d: '20 ampoules choisies au hasard dans un stock très grand (assimilé à des tirages avec remise) ; X compte les défectueuses : X ~ ℬ(20 ; 0,05).' },
    { t: 'Traduire la question', sub: 'X = k, X ≤ k, X ≥ k', d: '« Au moins une défectueuse » : X ≥ 1.' },
    { t: 'Calculer', sub: 'formule ou calculatrice', d: 'P(X ≥ 1) = 1 − 0,95²⁰ ≈ 0,642.' },
    { t: 'Interpréter', sub: 'phrase', d: 'Dans environ 64 % des lots de 20, il y a au moins une ampoule défectueuse.' },
  ] },
  quiz: [
    { q: 'P(A ∩ B) = 0,12 et P(A) = 0,4. P_A(B) = ?', o: ['0,3', '0,048', '0,52'], a: 0, e: '0,12 / 0,4 = 0,3.', n: 'Conditionnelle' },
    { q: 'P(A) = 0,5, P(B) = 0,2, P(A ∩ B) = 0,1. A et B sont…', o: ['indépendants', 'incompatibles', 'ni l\'un ni l\'autre'], a: 0, e: '0,5 × 0,2 = 0,1 = P(A ∩ B).', n: 'Indépendance' },
    { q: 'X ~ ℬ(20 ; 0,4). E(X) = ?', o: ['8', '0,4', '4,8'], a: 0, e: 'np = 20 × 0,4.', n: 'Espérance' },
    { q: 'X ~ ℬ(20 ; 0,4). V(X) = ?', o: ['4,8', '8', '12'], a: 0, e: '20 × 0,4 × 0,6 = 4,8.', n: 'Variance' },
    { q: 'X ~ ℬ(5 ; 0,5). P(X = 5) = ?', o: ['1/32', '1/5', '5/32'], a: 0, e: '0,5⁵ = 1/32.', n: 'Formule' },
    { q: 'X ~ ℬ(n ; p). P(X ≥ 1) = ?', o: ['1 − (1 − p)ⁿ', '1 − pⁿ', 'np'], a: 0, e: 'Contraire de « aucun succès ».', n: 'Au moins un' },
    { q: 'On tire 3 cartes SANS remise dans un jeu de 32 et on compte les as. Loi binomiale ?', o: ['Non', 'Oui, ℬ(3 ; 4/32)', 'Oui, ℬ(32 ; 3)'], a: 0, e: 'Sans remise : épreuves non indépendantes.', n: 'Reconnaître' },
    { q: '« Au moins 4 succès » s\'écrit…', o: ['1 − P(X ≤ 3)', '1 − P(X ≤ 4)', 'P(X ≤ 4)'], a: 0, e: 'X ≥ 4 est le contraire de X ≤ 3.', n: 'Traduire' },
    { q: 'P((R ; P)) dans un arbre avec P(R) = 2/5 et P(P) = 1/2 ?', o: ['1/5', '9/10', '1/10'], a: 0, e: 'On multiplie le long du chemin.', n: 'Arbre' },
    { q: 'Le coefficient (n k) dans la formule compte…', o: ['les chemins avec k succès', 'les succès', 'les échecs'], a: 0, e: 'Placer k succès parmi n épreuves.', n: 'Formule' },
  ],
  game: { kind: 'classify', titre: 'Loi binomiale ou pas ?', consigne: 'Le nombre compté suit-il une loi binomiale ?', cats: ['Binomiale', 'Pas binomiale'], items: [
    ['On lance 10 fois un dé et on compte les 6', 0, 'ℬ(10 ; 1/6).'],
    ['On tire 5 boules sans remise d\'une urne de 10 et on compte les rouges', 1, 'Sans remise : pas indépendant.'],
    ['On interroge 100 personnes au hasard dans un pays et on compte les droitiers', 0, 'Grande population : assimilé à des tirages avec remise.'],
    ['On lance une pièce jusqu\'au premier Pile et on compte les lancers', 1, 'Le nombre de répétitions n\'est pas fixé.'],
    ['On lance 3 dés et on additionne les résultats', 1, 'On ne compte pas des succès.'],
    ['20 tirs au but indépendants, réussite 0,7 ; on compte les buts', 0, 'ℬ(20 ; 0,7).'],
  ] },
  bac: {
    titre: 'Exercice type bac : un test de dépistage en usine',
    duree: '35 minutes',
    contexte: '<p>Une usine fabrique des composants. 4 % sont défectueux. On prélève au hasard 50 composants dans un très grand stock (tirages assimilés à des tirages avec remise). X est le nombre de composants défectueux.</p>',
    questions: [
      'Justifier que X suit une loi binomiale ; préciser ses paramètres.',
      'Calculer P(X = 0), arrondie à 10⁻³.',
      'Calculer la probabilité d\'avoir au moins 2 composants défectueux.',
      'Calculer E(X) et interpréter.',
      'Combien faut-il prélever de composants, au minimum, pour que la probabilité d\'en avoir au moins un défectueux dépasse 0,95 ?',
    ],
    corrige: [
      'Épreuve à deux issues (succès : « défectueux », p = 0,04), répétée 50 fois de façon identique et indépendante ; X compte les succès : X ~ ℬ(50 ; 0,04).',
      'P(X = 0) = 0,96⁵⁰ ≈ 0,130.',
      'P(X ≥ 2) = 1 − P(X = 0) − P(X = 1) = 1 − 0,96⁵⁰ − 50 × 0,04 × 0,96⁴⁹ ≈ 1 − 0,130 − 0,271 = 0,599.',
      'E(X) = 50 × 0,04 = 2 : en moyenne 2 composants défectueux par lot de 50.',
      '1 − 0,96ⁿ ≥ 0,95 ⇔ 0,96ⁿ ≤ 0,05 ⇔ n ≥ ln 0,05 / ln 0,96 ≈ 73,4. Il faut au moins 74 composants.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : calculer P(X = k) à la main',
    duree: '10 minutes',
    sujet: '<p>X ~ ℬ(4 ; 0,2). Calculer P(X = 1).</p>',
    etapes: [
      ['Écrire la formule', '2 min', 'P(X = 1) = (4 1) × 0,2¹ × 0,8³.'],
      ['Coefficient', '2 min', '(4 1) = 4.'],
      ['Puissances', '3 min', '0,8³ = 0,512.'],
      ['Résultat', '2 min', '4 × 0,2 × 0,512 = 0,4096.'],
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Les 3 points', 'Deux issues (succès nommé, p), n répétitions identiques et indépendantes, X compte les succès.'],
      ['Traduire', 'Écris l\'événement avec X avant de calculer (≤, ≥, =).'],
      ['Calculatrice', 'Écris toujours ce que tu calcules : « P(X ≤ 5) ≈ 0,62 (calculatrice) ».'],
      ['Seuil', '« Au moins un » + ln, ou tableau de valeurs de 1 − (1 − p)ⁿ.'],
    ],
  },
  kholle: [
    'Qu\'est-ce qu\'une épreuve de Bernoulli ? un schéma de Bernoulli ?',
    'Quels sont les trois points à justifier pour une loi binomiale ?',
    'Explique d\'où vient chaque morceau de la formule P(X = k).',
    'Donne l\'espérance et la variance de ℬ(n ; p).',
    'Comment calcule-t-on la probabilité d\'au moins un succès ?',
  ],
  ressources: [
    ['Vidéo Annabac : montrer qu\'une variable suit une loi binomiale (Hatier, 2026)', 'https://hatier-clic.fr/bac_mat_10'],
    ['Barbazo Terminale spécialité (Hachette, 2020), chapitre 13 « Loi binomiale » (p. 404-433)', ''],
    APMEP, COOP, EDUSCOL,
  ],
};

const lgn = {
  id: 'maths-lgn',
  subject: 'maths',
  title: 'Sommes de variables aléatoires et loi des grands nombres',
  programme: 'Programme de spécialité mathématiques de Terminale générale, partie « Probabilités » : transformation affine, somme de variables aléatoires, linéarité de l\'espérance, inégalités de Markov et de Bienaymé-Tchebychev, loi des grands nombres.',
  duree: 'Environ 4 h',
  intro: `<p>Si on lance une pièce 10 fois, on peut obtenir 7 Pile. Si on la lance 10 000 fois, on obtient presque toujours une fréquence proche de 0,5. La <b>loi des grands nombres</b> explique pourquoi la moyenne se stabilise quand on répète une expérience.</p>
<p>Pour y arriver, on apprend d'abord à calculer l'espérance et la variance de <i>aX</i> + <i>b</i> et de X + Y, puis à <b>majorer</b> la probabilité de s'éloigner de la moyenne (inégalités de concentration). Au bac 2027, tout ce chapitre peut être évalué.</p>`,
  sections: [
    {
      t: 'Transformation affine d\'une variable aléatoire',
      html: `<p class="def">Si X prend les valeurs <i>x</i><sub>1</sub>, …, <i>x</i><sub><i>n</i></sub>, la variable Y = <i>a</i>X + <i>b</i> prend les valeurs <i>ax</i><sub><i>i</i></sub> + <i>b</i>, avec les mêmes probabilités. Alors :</p>
<p class="def" style="text-align:center"><b>E(<i>a</i>X + <i>b</i>) = <i>a</i>E(X) + <i>b</i></b> et <b>V(<i>a</i>X + <i>b</i>) = <i>a</i><sup>2</sup>V(X)</b> (donc σ(<i>a</i>X + <i>b</i>) = |<i>a</i>|σ(X)).</p>
<p>Le <i>b</i> disparaît dans la variance : décaler toutes les valeurs ne change pas leur dispersion.</p>
<p>Exemple : un jeu coûte 2 € ; on gagne 5 € par Pile sur 3 lancers. X ~ ${B(3, '0,5')} (nombre de Pile), gain G = 5X − 2. E(X) = 1,5 et V(X) = 0,75. E(G) = 5 × 1,5 − 2 = 5,5 € ; V(G) = 25 × 0,75 = 18,75.</p>`,
      autrement: "Multiplier toutes les notes d'un contrôle par 2 double la moyenne et multiplie la variance par 4. Ajouter 1 point à tout le monde augmente la moyenne de 1 sans changer la dispersion.",
    },
    {
      t: 'Somme de deux variables aléatoires',
      html: `<p class="def">X + Y prend pour valeurs les sommes des valeurs de X et de Y. On a toujours <b>E(X + Y) = E(X) + E(Y)</b> (avec E(<i>a</i>X) = <i>a</i>E(X) : c'est la <b>linéarité de l'espérance</b>).</p>
<p class="def">Si X et Y sont associées à deux expériences <b>indépendantes</b> : <b>V(X + Y) = V(X) + V(Y)</b>. Sans indépendance, cette égalité peut être fausse.</p>
<p>Exemple : X ~ ${B(100, '0,3')} et Y ~ ${B(50, '0,6')}, indépendantes. E(X + Y) = 30 + 30 = 60 ; V(X + Y) = 21 + 12 = 33.</p>
<p class="def"><b>Application clé</b> : dans un schéma de Bernoulli, notons X<sub><i>i</i></sub> = 1 si la <i>i</i>-ème épreuve est un succès, 0 sinon (loi de Bernoulli : E(X<sub><i>i</i></sub>) = <i>p</i>, V(X<sub><i>i</i></sub>) = <i>p</i>(1 − <i>p</i>)). Alors S<sub><i>n</i></sub> = X<sub>1</sub> + … + X<sub><i>n</i></sub> compte les succès et suit ${B('<i>n</i>', '<i>p</i>')} : on retrouve E(S<sub><i>n</i></sub>) = <i>np</i> et V(S<sub><i>n</i></sub>) = <i>np</i>(1 − <i>p</i>).</p>
<p>Plus généralement, pour <i>n</i> variables indépendantes de même loi que X : E(S<sub><i>n</i></sub>) = <i>n</i>E(X), V(S<sub><i>n</i></sub>) = <i>n</i>V(X), et pour la <b>moyenne</b> M<sub><i>n</i></sub> = S<sub><i>n</i></sub>/<i>n</i> : E(M<sub><i>n</i></sub>) = E(X) et <b>V(M<sub><i>n</i></sub>) = V(X)/<i>n</i></b>.</p>`,
      autrement: "Les moyennes s'additionnent toujours. Les « incertitudes » (variances) s'additionnent seulement si les expériences n'ont aucun lien entre elles.",
    },
    {
      t: 'Inégalités de concentration',
      html: `<p class="def"><b>Inégalité de Markov</b> : si X est à valeurs <b>positives</b> et <i>a</i> > 0, P(X ≥ <i>a</i>) ≤ E(X)/<i>a</i>.</p>
<p>Exemple : un temps d'attente moyen de 5 minutes. P(attente ≥ 20 min) ≤ 5/20 = 0,25. Si <i>a</i> ≤ E(X), la borne dépasse 1 : l'inégalité ne dit rien d'utile.</p>
<p class="def"><b>Inégalité de Bienaymé-Tchebychev</b> : pour tout <i>t</i> > 0, P(|X − E(X)| ≥ <i>t</i>) ≤ V(X)/<i>t</i><sup>2</sup>.</p>
<p>Elle majore la probabilité de s'écarter d'au moins <i>t</i> de la moyenne. Par l'événement contraire : P(E(X) − <i>t</i> < X < E(X) + <i>t</i>) ≥ 1 − V(X)/<i>t</i><sup>2</sup>. L'intervalle ]E(X) − <i>t</i> ; E(X) + <i>t</i>[ est un <b>intervalle de fluctuation</b>.</p>
<p>Exemple : avec <i>t</i> = 2σ(X), P(|X − E(X)| ≥ 2σ) ≤ 1/4 : une variable s'éloigne de sa moyenne de deux écarts-types au plus une fois sur quatre (souvent beaucoup moins : la borne est prudente).</p>
<p>Exemple chiffré : X ~ ${B(100, '0,5')}, E(X) = 50, V(X) = 25. P(|X − 50| ≥ 10) ≤ 25/100 = 0,25, donc P(40 < X < 60) ≥ 0,75.</p>`,
      autrement: "Ces inégalités sont des « garde-fous » : sans connaître la loi exacte, rien qu'avec la moyenne (Markov) ou la variance (Tchebychev), on garantit que les valeurs extrêmes sont rares.",
    },
    {
      t: 'Loi des grands nombres',
      html: `<p class="def">On répète <i>n</i> fois, de façon indépendante, une expérience associée à X (espérance E(X), variance V(X)). On obtient un <b>échantillon</b> X<sub>1</sub>, …, X<sub><i>n</i></sub> de même loi que X, et la <b>moyenne empirique</b> M<sub><i>n</i></sub> = (X<sub>1</sub> + … + X<sub><i>n</i></sub>)/<i>n</i>.</p>
<p class="def"><b>Inégalité de concentration</b> : pour tout <i>t</i> > 0, P(|M<sub><i>n</i></sub> − E(X)| ≥ <i>t</i>) ≤ V(X)/(<i>nt</i><sup>2</sup>).</p>
<p class="def"><b>Loi des grands nombres</b> : pour tout <i>t</i> > 0, lim<sub><i>n</i>→+∞</sub> P(|M<sub><i>n</i></sub> − E(X)| ≥ <i>t</i>) = 0. On dit que M<sub><i>n</i></sub> <b>converge en probabilité</b> vers E(X).</p>
<p><b>Cas binomial</b> : M<sub><i>n</i></sub> = S<sub><i>n</i></sub>/<i>n</i> est la <b>fréquence</b> de succès, et P(|M<sub><i>n</i></sub> − <i>p</i>| ≥ <i>t</i>) ≤ <i>p</i>(1 − <i>p</i>)/(<i>nt</i><sup>2</sup>).</p>
<p><b>Question type : taille d'échantillon</b>. Combien de lancers d'une pièce pour que la fréquence de Pile soit à moins de 0,05 de 0,5 avec une probabilité d'au moins 0,95 ? On veut 0,25/(<i>n</i> × 0,05<sup>2</sup>) ≤ 0,05, soit 0,25 ≤ 0,000125<i>n</i>, donc <i>n</i> ≥ 2 000. (C'est une garantie prudente : en réalité, moins de lancers suffiraient.)</p>
<p>Conséquence pratique : pour <b>estimer une espérance</b> (ou une probabilité), on répète l'expérience un grand nombre de fois et on calcule la moyenne (ou la fréquence) observée. C'est le principe des simulations et des sondages.</p>`,
      autrement: "Une seule personne au hasard peut être très grande ou très petite ; la taille moyenne de 1 000 personnes au hasard, elle, est presque toujours proche de la vraie moyenne. Plus l'échantillon est grand, moins la moyenne bouge.",
    },
  ],
  chezNous: "Pour estimer la proportion de familles de l'école qui souhaitent une cantine, on peut interroger un échantillon au hasard. Avec l'inégalité de concentration, interroger 400 familles garantit, avec une probabilité d'au moins 0,75, une fréquence observée à moins de 0,05 de la vraie proportion : 0,25 / (400 × 0,05²) = 0,25 (calcul théorique pour une très grande population).",
  defs: [
    ['Transformation affine', 'Y = aX + b : E(Y) = aE(X) + b, V(Y) = a²V(X).'],
    ['Linéarité de l\'espérance', 'E(X + Y) = E(X) + E(Y) et E(aX) = aE(X).'],
    ['Variance d\'une somme', 'V(X + Y) = V(X) + V(Y) si X et Y sont indépendantes.'],
    ['Échantillon', 'n variables indépendantes de même loi.'],
    ['Moyenne empirique', 'Mₙ = (X₁ + … + Xₙ)/n ; E(Mₙ) = E(X), V(Mₙ) = V(X)/n.'],
    ['Inégalité de Markov', 'X ≥ 0 : P(X ≥ a) ≤ E(X)/a.'],
    ['Inégalité de Bienaymé-Tchebychev', 'P(|X − E(X)| ≥ t) ≤ V(X)/t².'],
    ['Loi des grands nombres', 'P(|Mₙ − E(X)| ≥ t) tend vers 0 quand n → +∞.'],
    ['Intervalle de fluctuation', ']E(X) − t ; E(X) + t[, où X tombe avec une forte probabilité.'],
  ],
  fiche: {
    essentiel: [
      'E(aX + b) = aE(X) + b ; V(aX + b) = a²V(X).',
      'E(X + Y) = E(X) + E(Y) toujours ; V(X + Y) = V(X) + V(Y) si indépendantes.',
      'Moyenne d\'un échantillon : E(Mₙ) = E(X), V(Mₙ) = V(X)/n.',
      'Markov (X ≥ 0) : P(X ≥ a) ≤ E(X)/a.',
      'Bienaymé-Tchebychev : P(|X − E(X)| ≥ t) ≤ V(X)/t².',
      'Concentration : P(|Mₙ − E(X)| ≥ t) ≤ V(X)/(nt²) → 0 : loi des grands nombres.',
    ],
    retenir: 'L\'espérance se comporte comme une moyenne (linéaire), la variance se multiplie par a² et s\'additionne pour des variables indépendantes. En répétant une expérience n fois, la variance de la moyenne est divisée par n : la moyenne observée se concentre autour de l\'espérance (loi des grands nombres).',
    pieges: [
      'V(aX + b) = a²V(X), pas aV(X) + b.',
      'V(X + Y) = V(X) + V(Y) seulement pour des variables indépendantes.',
      'Markov exige une variable positive.',
      'Ce sont des majorations : la vraie probabilité est souvent bien plus petite.',
    ],
  },
  mind: [
    { t: 'Transformations', items: ['aE(X) + b', 'a²V(X)', 'E(X + Y)'] },
    { t: 'Indépendance', items: ['V(X + Y) = V(X) + V(Y)', 'Échantillon', 'V(Mₙ) = V(X)/n'] },
    { t: 'Concentration', items: ['Markov', 'Bienaymé-Tchebychev', 'Intervalle de fluctuation'] },
    { t: 'Grands nombres', items: ['Mₙ → E(X)', 'Fréquence → p', 'Taille d\'échantillon'] },
  ],
  schema: { kind: 'flow', titre: 'Trouver une taille d\'échantillon', consigne: 'Touche chaque étape.', steps: [
    { t: 'Identifier', sub: 'p, t, risque', d: 'Fréquence de succès, p = 0,2, écart t = 0,1, risque au plus 0,05.' },
    { t: 'Écrire l\'inégalité', sub: 'concentration', d: 'P(|Mₙ − 0,2| ≥ 0,1) ≤ 0,2 × 0,8 / (n × 0,01) = 16/n.' },
    { t: 'Imposer le risque', sub: '≤ 0,05', d: '16/n ≤ 0,05.' },
    { t: 'Résoudre', sub: 'n ≥ …', d: 'n ≥ 16/0,05 = 320.' },
    { t: 'Conclure', sub: 'phrase', d: 'Avec au moins 320 répétitions, la fréquence est à moins de 0,1 de 0,2 avec une probabilité d\'au moins 0,95.' },
  ] },
  quiz: [
    { q: 'E(X) = 4. E(3X − 2) = ?', o: ['10', '12', '4'], a: 0, e: '3 × 4 − 2.', n: 'Affine' },
    { q: 'V(X) = 2. V(3X − 2) = ?', o: ['18', '4', '6'], a: 0, e: '3² × 2 = 18 : le −2 disparaît.', n: 'Affine' },
    { q: 'E(X) = 3, E(Y) = 5. E(X + Y) = ?', o: ['8', '15', 'on ne peut pas savoir sans indépendance'], a: 0, e: 'La linéarité de l\'espérance est toujours vraie.', n: 'Somme' },
    { q: 'V(X + Y) = V(X) + V(Y) est vrai…', o: ['si X et Y sont indépendantes', 'toujours', 'jamais'], a: 0, e: 'Il faut l\'indépendance.', n: 'Somme' },
    { q: 'X ≥ 0, E(X) = 2. Markov donne P(X ≥ 10) ≤ …', o: ['0,2', '5', '0,02'], a: 0, e: '2/10.', n: 'Markov' },
    { q: 'V(X) = 4. Tchebychev : P(|X − E(X)| ≥ 4) ≤ …', o: ['0,25', '1', '0,5'], a: 0, e: '4/4² = 0,25.', n: 'Tchebychev' },
    { q: 'Variance de la moyenne de 100 variables indépendantes de variance 9 ?', o: ['0,09', '9', '900'], a: 0, e: 'V(X)/n = 9/100.', n: 'Échantillon' },
    { q: 'La loi des grands nombres dit que la moyenne empirique…', o: ['se rapproche de l\'espérance quand n grandit', 'est égale à l\'espérance', 'diverge'], a: 0, e: 'Convergence en probabilité.', n: 'Grands nombres' },
  ],
  game: { kind: 'classify', titre: 'Toujours vrai ou seulement si indépendantes ?', consigne: 'Classe chaque égalité.', cats: ['Toujours vrai', 'Si indépendantes', 'Faux'], items: [
    ['E(X + Y) = E(X) + E(Y)', 0, 'Linéarité de l\'espérance.'],
    ['V(X + Y) = V(X) + V(Y)', 1, 'Il faut l\'indépendance.'],
    ['E(2X + 1) = 2E(X) + 1', 0, 'Transformation affine.'],
    ['V(2X + 1) = 2V(X) + 1', 2, 'C\'est 4V(X).'],
    ['V(X₁ + … + Xₙ) = nV(X) pour un échantillon', 1, 'Un échantillon est formé de variables indépendantes.'],
    ['V(−X) = −V(X)', 2, 'V(−X) = (−1)²V(X) = V(X).'],
  ] },
  bac: {
    titre: 'Exercice type bac : un jeu et un sondage',
    duree: '40 minutes',
    contexte: '<p>Partie A. Un joueur lance 4 fois une pièce équilibrée. X est le nombre de Pile. Il paie 3 € pour jouer et reçoit 2 € par Pile ; son gain algébrique est G.</p><p>Partie B. On répète n fois de façon indépendante une expérience dont la probabilité de succès vaut p = 0,3. Mₙ est la fréquence de succès.</p>',
    questions: [
      'A. Quelle est la loi de X ? Donner E(X) et V(X).',
      'A. Exprimer G en fonction de X, puis calculer E(G) et V(G). Le jeu est-il favorable au joueur ?',
      'B. Donner E(Mₙ) et V(Mₙ).',
      'B. Montrer que P(|Mₙ − 0,3| ≥ 0,1) ≤ 21/n.',
      'B. À partir de quelle valeur de n cette probabilité est-elle inférieure ou égale à 0,01 d\'après cette inégalité ?',
    ],
    corrige: [
      'X ~ ℬ(4 ; 0,5) ; E(X) = 2, V(X) = 1.',
      'G = 2X − 3. E(G) = 2 × 2 − 3 = 1 € ; V(G) = 4 × 1 = 4. Espérance positive : jeu favorable au joueur.',
      'E(Mₙ) = 0,3 et V(Mₙ) = 0,3 × 0,7 / n = 0,21/n.',
      'Inégalité de concentration : P(|Mₙ − 0,3| ≥ 0,1) ≤ 0,21/(n × 0,1²) = 0,21/(0,01n) = 21/n.',
      '21/n ≤ 0,01 ⇔ n ≥ 2 100.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : appliquer Bienaymé-Tchebychev',
    duree: '15 minutes',
    sujet: '<p>X ~ ℬ(200 ; 0,5). Minorer P(85 < X < 115).</p>',
    etapes: [
      ['Espérance et variance', '3 min', 'E(X) = 100, V(X) = 200 × 0,5 × 0,5 = 50.'],
      ['Faire apparaître |X − E(X)|', '4 min', '85 < X < 115 ⇔ |X − 100| < 15.'],
      ['Tchebychev', '4 min', 'P(|X − 100| ≥ 15) ≤ 50/15² = 50/225 ≈ 0,22.'],
      ['Événement contraire', '3 min', 'P(85 < X < 115) ≥ 1 − 0,22 = 0,78.'],
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Centrer', 'Pour Tchebychev, réécris l\'intervalle sous la forme |X − E(X)| < t (il doit être centré sur E(X)).'],
      ['Contraire', '« ≥ » donne une majoration ; pour « < », passe par 1 − …'],
      ['Indépendance', 'Avant d\'additionner des variances, écris « X et Y sont indépendantes ».'],
      ['p(1 − p) ≤ 1/4', 'Si p est inconnu, majore p(1 − p) par 1/4 pour la taille d\'échantillon.'],
    ],
  },
  kholle: [
    'Comment se transforment l\'espérance et la variance quand on passe de X à aX + b ?',
    'Quand peut-on additionner les variances ?',
    'Énonce l\'inégalité de Bienaymé-Tchebychev et interprète-la.',
    'Pourquoi la variance de la moyenne d\'un échantillon est-elle V(X)/n ? Que signifie-t-elle ?',
    'Énonce la loi des grands nombres avec tes mots, avec un exemple.',
  ],
  ressources: [
    ['Barbazo Terminale spécialité (Hachette, 2020), chapitre 14 « Loi des grands nombres » (p. 434-465)', ''],
    APMEP, COOP, EDUSCOL,
  ],
};

export default [binomiale, lgn];
