// Terminale générale — Spécialité mathématiques — Combinatoire et géométrie dans l'espace.
// Ordre et pages du manuel Barbazo Terminale spécialité (Hachette, 2020), chapitres 9 et 10 ;
// contenus du programme officiel (BO spécial n° 8 du 25 juillet 2019). Cours reformulé, exemples propres au site.
const EDUSCOL = ['Programmes de mathématiques du lycée (Éduscol)', 'https://eduscol.education.gouv.fr/1723/programmes-et-ressources-en-mathematiques-voie-gt'];
const v = (s) => `<span style="text-decoration:overline">${s}</span>`; // vecteur noté avec une barre au-dessus
const binom = (n, k) => `(<sup>${n}</sup><sub>${k}</sub>)`;

const denombrement = {
  id: 'maths-denombrement',
  subject: 'maths',
  title: 'Combinatoire et dénombrement',
  programme: 'Programme de spécialité mathématiques de Terminale générale, partie « Algèbre et géométrie » : principes additif et multiplicatif, k-uplets, permutations, combinaisons, triangle de Pascal.',
  duree: 'Environ 3 h',
  intro: `<p>Combien de codes possibles pour un cadenas à 4 chiffres ? Combien de façons de choisir 3 délégués dans une classe ? <b>Dénombrer</b>, c'est compter sans tout écrire.</p>
<p>Tout le chapitre tient en deux questions à se poser : <b>l'ordre compte-t-il ?</b> et <b>a-t-on le droit de répéter ?</b> La réponse donne la formule.</p>`,
  sections: [
    {
      t: 'Principes additif et multiplicatif',
      html: `<p class="def">Un ensemble E qui a <i>n</i> éléments est un <b>ensemble fini</b> ; <i>n</i> est son <b>cardinal</b>, noté Card(E). Exemple : E = {a ; e ; i ; o ; u ; y} a pour cardinal 6. L'ensemble vide a pour cardinal 0. Certains ensembles ne sont pas finis : ℕ, l'intervalle [0 ; 1]…</p>
<p class="def"><b>Principe additif (« OU »)</b> : si A<sub>1</sub>, …, A<sub><i>p</i></sub> sont deux à deux <b>disjoints</b> (sans élément commun), Card(A<sub>1</sub> ∪ … ∪ A<sub><i>p</i></sub>) = Card(A<sub>1</sub>) + … + Card(A<sub><i>p</i></sub>).<br>Conséquence : le <b>complémentaire</b> Ā de A dans E vérifie Card(Ā) = Card(E) − Card(A).</p>
<p class="def"><b>Principe multiplicatif (« ET »)</b> : le <b>produit cartésien</b> E × F est l'ensemble des couples (<i>x</i> ; <i>y</i>) avec <i>x</i> ∈ E et <i>y</i> ∈ F, et Card(E × F) = Card(E) × Card(F). Plus généralement, Card(E<sub>1</sub> × … × E<sub><i>k</i></sub>) = Card(E<sub>1</sub>) × … × Card(E<sub><i>k</i></sub>).</p>
<p>Exemple : un menu propose 3 entrées et 4 plats. Un repas « entrée ET plat » : 3 × 4 = 12 possibilités. Attention, E × F et F × E ne contiennent pas les mêmes couples : (entrée ; plat) n'est pas (plat ; entrée).</p>
<p>Vocabulaire : une liste ordonnée de <i>k</i> éléments (<i>x</i><sub>1</sub> ; … ; <i>x</i><sub><i>k</i></sub>) est un <b><i>k</i>-uplet</b> (ou <i>k</i>-liste). Un 2-uplet est un <b>couple</b>, un 3-uplet un <b>triplet</b>.</p>`,
      autrement: "« OU » entre des cas qui ne se chevauchent pas : on ADDITIONNE. « ET » pour des choix successifs : on MULTIPLIE. Et quand compter les cas favorables est long, on compte le contraire et on soustrait du total.",
    },
    {
      t: 'k-uplets, k-uplets distincts et permutations',
      html: `<p class="def">Un <i>k</i>-uplet d'éléments de E est un élément de E<sup><i>k</i></sup> = E × E × … × E (<i>k</i> facteurs) : l'<b>ordre compte</b> et les <b>répétitions sont permises</b>. Si Card(E) = <i>n</i>, il y en a <b><i>n</i><sup><i>k</i></sup></b>.</p>
<p>Exemple : un cadenas à 4 chiffres (de 0 à 9) : chaque code est un 4-uplet de {0 ; … ; 9}, donc 10<sup>4</sup> = 10 000 codes. Ranger 5 jetons dans 3 boîtes (plusieurs jetons par boîte possibles) : 3<sup>5</sup> = 243 rangements.</p>
<p class="def">Si les éléments doivent être <b>deux à deux distincts</b> (ordre qui compte, pas de répétition), avec 1 ≤ <i>k</i> ≤ <i>n</i>, il y en a <b><i>n</i>(<i>n</i> − 1)…(<i>n</i> − <i>k</i> + 1)</b> (<i>k</i> facteurs).</p>
<p>Exemple : un podium (1er, 2e, 3e) parmi 8 coureurs : 8 × 7 × 6 = 336 podiums. On a 8 choix pour l'or, puis 7 pour l'argent, puis 6 pour le bronze.</p>
<p class="def">Une <b>permutation</b> de E (à <i>n</i> éléments) est un <i>n</i>-uplet d'éléments distincts de E : une façon de ranger <b>tous</b> les éléments. Il y en a <b><i>n</i>! = <i>n</i> × (<i>n</i> − 1) × … × 2 × 1</b> (« factorielle <i>n</i> »). Par convention, 0! = 1.</p>
<p>Exemple : les permutations de {a ; b ; c} sont (a;b;c), (a;c;b), (b;a;c), (b;c;a), (c;a;b), (c;b;a) : 3! = 6. Placer 5 élèves sur 5 chaises : 5! = 120.</p>`,
      autrement: "Imagine des cases à remplir l'une après l'autre. Avec répétition : n choix pour chaque case, donc n × n × … Sans répétition : le choix diminue de 1 à chaque case, n × (n − 1) × … Et si on remplit toutes les cases avec tous les éléments, c'est n!.",
    },
    {
      t: 'Parties d\'un ensemble et combinaisons',
      html: `<p class="def">F est une <b>partie</b> (ou sous-ensemble) de E, noté F ⊂ E, si tous les éléments de F sont dans E. Exemple : {a ; c} et ∅ sont des parties de {a ; b ; c}.</p>
<p>⚠️ Une partie n'a <b>pas d'ordre</b> : {1 ; 2} = {2 ; 1} (même partie), alors que (1 ; 2) et (2 ; 1) sont deux couples différents.</p>
<p class="def">Un ensemble à <i>n</i> éléments a <b>2<sup><i>n</i></sup> parties</b>. Raison : pour chaque élément, on répond « dedans » (1) ou « dehors » (0) : une partie correspond à un <i>n</i>-uplet de {0 ; 1}.</p>
<p class="def">Une <b>combinaison</b> de <i>k</i> éléments de E est une partie de E à <i>k</i> éléments : <b>pas d'ordre, pas de répétition</b>. Leur nombre se note ${binom('<i>n</i>', '<i>k</i>')} (« <i>k</i> parmi <i>n</i> ») :
<br><b>${binom('<i>n</i>', '<i>k</i>')} = <i>n</i>(<i>n</i> − 1)…(<i>n</i> − <i>k</i> + 1) / <i>k</i>! = <i>n</i>! / (<i>k</i>!(<i>n</i> − <i>k</i>)!)</b>.</p>
<p>Pourquoi diviser par <i>k</i>! ? On compte d'abord les tirages ordonnés, puis on enlève l'ordre : chaque groupe de <i>k</i> a été compté <i>k</i>! fois.</p>
<p>Exemples : choisir 3 délégués (sans poste particulier) parmi 25 élèves : ${binom(25, 3)} = 25 × 24 × 23 / 6 = 2 300. Mots de 3 lettres avec a et b contenant exactement deux a : on choisit les 2 positions des a parmi 3, ${binom(3, 2)} = 3. Et ${binom(33, 5)} = 237 336 (à la calculatrice).</p>`,
      autrement: "Combinaison = une poignée : on attrape k objets d'un coup, l'ordre n'existe pas. Si on te demande « un groupe », « une équipe », « une main de cartes », « un sous-ensemble », c'est une combinaison.",
    },
    {
      t: 'Propriétés des combinaisons et triangle de Pascal',
      html: `<ul><li>${binom('<i>n</i>', 0)} = 1 (une seule partie vide) et ${binom('<i>n</i>', '<i>n</i>')} = 1 (E lui-même).</li>
<li>${binom('<i>n</i>', 1)} = <i>n</i> et ${binom('<i>n</i>', 2)} = <i>n</i>(<i>n</i> − 1)/2. Exemple : 10 élèves se serrent tous la main : ${binom(10, 2)} = 45 poignées de main.</li>
<li><b>Symétrie</b> : ${binom('<i>n</i>', '<i>k</i>')} = ${binom('<i>n</i>', '<i>n</i> − <i>k</i>')}. Choisir les <i>k</i> qu'on prend revient à choisir les <i>n</i> − <i>k</i> qu'on laisse : ${binom(10, 7)} = ${binom(10, 3)} = 120.</li>
<li><b>Somme</b> : ${binom('<i>n</i>', 0)} + ${binom('<i>n</i>', 1)} + … + ${binom('<i>n</i>', '<i>n</i>')} = 2<sup><i>n</i></sup> (on compte toutes les parties, rangées selon leur taille).</li></ul>
<p class="def"><b>Relation de Pascal</b> : pour <i>n</i> ≥ 2 et 1 ≤ <i>k</i> ≤ <i>n</i> − 1, ${binom('<i>n</i>', '<i>k</i>')} = ${binom('<i>n</i> − 1', '<i>k</i> − 1')} + ${binom('<i>n</i> − 1', '<i>k</i>')}.</p>
<p>Dans le <b>triangle de Pascal</b>, chaque nombre est la somme du nombre juste au-dessus et de celui en haut à gauche :</p>
<pre class="small">n=0 : 1
n=1 : 1  1
n=2 : 1  2  1
n=3 : 1  3  3  1
n=4 : 1  4  6  4  1
n=5 : 1  5 10 10  5  1
n=6 : 1  6 15 20 15  6  1</pre>
<p>Pour aller plus loin : ces nombres sont les <b>coefficients binomiaux</b> de la formule du binôme de Newton (<i>a</i> + <i>b</i>)<sup><i>n</i></sup> = Σ ${binom('<i>n</i>', '<i>k</i>')} <i>a</i><sup><i>n</i>−<i>k</i></sup><i>b</i><sup><i>k</i></sup>. Ex. : (<i>a</i> + <i>b</i>)<sup>3</sup> = <i>a</i><sup>3</sup> + 3<i>a</i><sup>2</sup><i>b</i> + 3<i>ab</i><sup>2</sup> + <i>b</i><sup>3</sup>.</p>`,
      autrement: "Pour justifier une formule sur les combinaisons, pense à une situation concrète (une classe, une équipe) plutôt qu'à un calcul : « choisir k élèves » ou « choisir les n − k qui restent », c'est la même chose.",
    },
    {
      t: 'Choisir la bonne formule',
      html: `<p>Avant toute formule, fais un petit schéma (arbre, tableau, cases à remplir) et pose-toi deux questions :</p>
<table class="tbl"><tr><th></th><th>Répétitions permises</th><th>Pas de répétition</th></tr>
<tr><th>L'ordre compte</th><td><i>k</i>-uplets : <b><i>n</i><sup><i>k</i></sup></b><br><small>codes, mots, tirages avec remise</small></td><td><i>k</i>-uplets distincts : <b><i>n</i>(<i>n</i>−1)…(<i>n</i>−<i>k</i>+1)</b><br><small>podium, postes différents, tirages sans remise ; si <i>k</i> = <i>n</i> : <i>n</i>!</small></td></tr>
<tr><th>L'ordre ne compte pas</th><td><small>hors programme</small></td><td>combinaisons : <b>${binom('<i>n</i>', '<i>k</i>')}</b><br><small>groupe, équipe, main de cartes, tirage simultané</small></td></tr></table>
<p>Mots-clés : « successivement avec remise » → <i>n</i><sup><i>k</i></sup> ; « successivement sans remise » → <i>n</i>(<i>n</i>−1)… ; « simultanément », « une poignée » → ${binom('<i>n</i>', '<i>k</i>')}. « Au moins un » → passe par le complémentaire : total − « aucun ».</p>`,
      autrement: "Le président, le trésorier et le secrétaire d'un club : les postes sont différents, l'ordre compte (8 × 7 × 6). Trois membres d'un comité tous égaux : l'ordre ne compte pas (8 parmi 3 = 56). Même personnes, question différente, réponse différente.",
    },
  ],
  chezNous: "Au lycée, on élit 2 délégués par classe. Dans une classe de 28 élèves, si les deux postes sont équivalents, il y a 28 × 27 / 2 = 378 paires possibles. Si on distingue un titulaire et un suppléant, il y en a deux fois plus : 28 × 27 = 756. Même logique pour les numéros de téléphone malgaches à 7 chiffres après l'indicatif d'opérateur : 10⁷ = 10 millions de numéros par indicatif (calcul théorique, sans tenir compte des numéros réservés).",
  defs: [
    ['Cardinal', 'Nombre d\'éléments d\'un ensemble fini E, noté Card(E).'],
    ['Principe additif', 'Ensembles disjoints : on additionne les cardinaux (« ou »).'],
    ['Principe multiplicatif', 'Card(E × F) = Card(E) × Card(F) (« et »).'],
    ['Produit cartésien', 'E × F : ensemble des couples (x ; y) avec x ∈ E, y ∈ F.'],
    ['k-uplet', 'Liste ordonnée de k éléments, répétitions permises : nᵏ possibilités.'],
    ['k-uplet d\'éléments distincts', 'Ordre qui compte, pas de répétition : n(n − 1)…(n − k + 1).'],
    ['Permutation', 'Rangement de tous les éléments de E : n! possibilités.'],
    ['Factorielle', 'n! = n × (n − 1) × … × 1 ; 0! = 1.'],
    ['Partie', 'F ⊂ E : tous les éléments de F sont dans E. E a 2ⁿ parties.'],
    ['Combinaison', 'Partie à k éléments : (n k) = n! / (k!(n − k)!).'],
    ['Relation de Pascal', '(n k) = (n−1 k−1) + (n−1 k).'],
  ],
  fiche: {
    essentiel: [
      '« Ou » entre cas disjoints : on additionne. « Et » (choix successifs) : on multiplie.',
      'Ordre + répétitions : nᵏ (codes, tirages avec remise).',
      'Ordre, sans répétition : n(n − 1)…(n − k + 1) ; tous les éléments : n!.',
      'Sans ordre, sans répétition : combinaisons (n k) = n! / (k!(n − k)!).',
      'Un ensemble à n éléments a 2ⁿ parties.',
      '(n 0) = (n n) = 1, (n 1) = n, (n 2) = n(n − 1)/2, (n k) = (n n−k), relation de Pascal.',
    ],
    retenir: 'Pour dénombrer, on se pose deux questions : l\'ordre compte-t-il ? les répétitions sont-elles permises ? Avec ordre et répétition : nᵏ. Avec ordre sans répétition : n(n − 1)…(n − k + 1), et n! si on range tout. Sans ordre : (n k).',
    pieges: [
      'Confondre une partie {1 ; 2} (sans ordre) avec un couple (1 ; 2) (ordonné).',
      'Oublier de diviser par k! quand l\'ordre ne compte pas.',
      'Additionner des cas qui se chevauchent : le principe additif exige des ensembles disjoints.',
      '« Au moins un » : passe par le contraire (total − aucun).',
    ],
  },
  mind: [
    { t: 'Cardinal', items: ['Card(∅) = 0', 'Additif : ou', 'Multiplicatif : et', 'Complémentaire'] },
    { t: 'Avec ordre', items: ['nᵏ (répétitions)', 'n(n−1)… (distincts)', 'Permutations n!'] },
    { t: 'Sans ordre', items: ['Parties : 2ⁿ', 'Combinaisons (n k)', 'n!/(k!(n−k)!)'] },
    { t: 'Propriétés', items: ['Symétrie', 'Somme = 2ⁿ', 'Pascal', 'Binôme'] },
  ],
  schema: { kind: 'flow', titre: 'Trouver la bonne formule de dénombrement', consigne: 'Touche chaque étape.', steps: [
    { t: 'Faire un schéma', sub: 'arbre, cases', d: 'Exemple : choisir 3 représentants parmi 10 élèves. On dessine 3 cases.' },
    { t: 'L\'ordre compte-t-il ?', sub: 'postes différents ?', d: 'Si les 3 représentants ont le même rôle, l\'ordre ne compte pas.' },
    { t: 'Répétitions ?', sub: 'avec ou sans remise', d: 'Un élève ne peut pas être choisi deux fois : pas de répétition.' },
    { t: 'Choisir la formule', sub: 'tableau', d: 'Sans ordre, sans répétition : (10 3) = 10 × 9 × 8 / 6 = 120.' },
    { t: 'Vérifier', sub: 'ordre de grandeur', d: 'Avec des postes différents, on aurait 10 × 9 × 8 = 720 = 120 × 3! : cohérent.' },
  ] },
  quiz: [
    { q: 'Combien de codes à 4 chiffres (0 à 9) ?', o: ['10 000', '5 040', '210'], a: 0, e: 'Ordre et répétitions : 10⁴.', n: 'k-uplets' },
    { q: 'Combien de podiums (or, argent, bronze) avec 10 coureurs ?', o: ['720', '120', '1 000'], a: 0, e: '10 × 9 × 8 = 720.', n: 'Distincts' },
    { q: 'Combien de façons de ranger 6 livres sur une étagère ?', o: ['720', '36', '6'], a: 0, e: '6! = 720.', n: 'Permutations' },
    { q: 'Combien d\'équipes de 2 parmi 6 personnes ?', o: ['15', '30', '36'], a: 0, e: '(6 2) = 6 × 5 / 2 = 15.', n: 'Combinaisons' },
    { q: 'Combien de parties a un ensemble à 5 éléments ?', o: ['32', '25', '10'], a: 0, e: '2⁵ = 32.', n: 'Parties' },
    { q: '(12 10) est égal à…', o: ['(12 2) = 66', '12 × 10', '120'], a: 0, e: 'Symétrie : (12 10) = (12 2) = 12 × 11 / 2 = 66.', n: 'Propriétés' },
    { q: 'Que vaut 0! ?', o: ['1', '0', 'n\'existe pas'], a: 0, e: 'Par convention, 0! = 1.', n: 'Permutations' },
    { q: 'Dans le triangle de Pascal, la ligne n = 5 est…', o: ['1 5 10 10 5 1', '1 4 6 4 1', '1 5 15 15 5 1'], a: 0, e: '1+4 = 5, 4+6 = 10, 6+4 = 10…', n: 'Pascal' },
    { q: 'On tire successivement et SANS remise 2 boules parmi 7. Nombre de tirages ?', o: ['42', '49', '21'], a: 0, e: 'Ordre, pas de répétition : 7 × 6 = 42.', n: 'Choisir' },
    { q: 'On tire SIMULTANÉMENT 2 boules parmi 7. Nombre de tirages ?', o: ['21', '42', '49'], a: 0, e: 'Sans ordre : (7 2) = 21.', n: 'Choisir' },
  ],
  game: { kind: 'classify', titre: 'Quelle formule ?', consigne: 'Range chaque situation dans le bon modèle.', cats: ['nᵏ', 'n(n−1)…', 'n!', '(n k)'], items: [
    ['Un code de carte SIM à 4 chiffres', 0, 'Ordre, chiffres répétables : 10⁴.'],
    ['Un président et un vice-président parmi 20', 1, 'Postes différents, pas la même personne : 20 × 19.'],
    ['L\'ordre de passage de 8 élèves à l\'oral', 2, 'On range tout le monde : 8!.'],
    ['Une main de 5 cartes dans un jeu de 32', 3, 'Pas d\'ordre : (32 5).'],
    ['Lancer un dé 3 fois et noter les résultats', 0, 'Ordre, répétitions : 6³.'],
    ['Tirer successivement sans remise 3 boules numérotées', 1, 'Ordre, sans répétition.'],
    ['Choisir 4 joueurs pour une équipe parmi 11', 3, 'Équipe : pas d\'ordre.'],
    ['Placer 5 personnes autour d\'une rangée de 5 sièges', 2, '5!.'],
  ] },
  bac: {
    titre: 'Exercice type bac : un club de théâtre',
    duree: '30 minutes',
    contexte: '<p>Le club de théâtre du lycée compte 12 élèves : 7 filles et 5 garçons.</p>',
    questions: [
      'Combien de façons de choisir un bureau formé d\'un président, d\'un secrétaire et d\'un trésorier ?',
      'Combien de façons de choisir un groupe de 4 élèves pour une saynète ?',
      'Combien de ces groupes de 4 contiennent exactement 2 filles ?',
      'Combien de groupes de 4 contiennent au moins un garçon ?',
      'Un groupe de 4 est choisi au hasard. Quelle est la probabilité qu\'il contienne exactement 2 filles ?',
    ],
    corrige: [
      'Postes différents, pas de répétition : 12 × 11 × 10 = 1 320.',
      'Sans ordre : (12 4) = 12 × 11 × 10 × 9 / 24 = 495.',
      'On choisit 2 filles parmi 7 ET 2 garçons parmi 5 : (7 2) × (5 2) = 21 × 10 = 210.',
      'Contraire : aucun garçon = 4 filles, (7 4) = 35. Donc 495 − 35 = 460.',
      'Équiprobabilité : 210 / 495 = 14/33 ≈ 0,42.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : « au moins un »',
    duree: '15 minutes',
    sujet: '<p>Un QCM a 5 questions, chacune avec 4 réponses possibles. Un élève répond au hasard à toutes les questions. Combien de grilles de réponses contiennent au moins une bonne réponse ?</p>',
    etapes: [
      ['Compter toutes les grilles', '4 min', 'Chaque grille est un 5-uplet de 4 réponses possibles : 4⁵ = 1 024.'],
      ['Repérer « au moins un »', '2 min', 'Compter directement serait long : on passe par le contraire « aucune bonne réponse ».'],
      ['Compter le contraire', '4 min', 'Aucune bonne réponse : 3 mauvaises réponses possibles par question, 3⁵ = 243.'],
      ['Soustraire', '3 min', '1 024 − 243 = 781 grilles contiennent au moins une bonne réponse.'],
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Schéma d\'abord', 'Arbre, grille ou cases : il montre si on compte des parties ou des k-uplets, avec ou sans répétitions.'],
      ['Deux questions', 'Ordre ? Répétitions ? Puis le tableau donne la formule.'],
      ['Découper', '« Et » entre plusieurs choix : on multiplie (ex. 2 filles ET 2 garçons).'],
      ['Contraire', '« Au moins » : total − « aucun ».'],
      ['Calculatrice', 'Les combinaisons se calculent avec la touche binomial ou nCr ; vérifie quand même l\'ordre de grandeur.'],
    ],
  },
  kholle: [
    'Quelle différence entre une partie et un k-uplet ? Donne un exemple.',
    'Pourquoi un ensemble à n éléments a-t-il 2ⁿ parties ?',
    'Explique pourquoi (n k) = (n n−k) avec un exemple concret.',
    'Comment choisis-tu entre nᵏ, n(n − 1)…(n − k + 1) et (n k) ?',
    'Construis les 6 premières lignes du triangle de Pascal et explique la règle.',
  ],
  ressources: [
    ['Barbazo Terminale spécialité (Hachette, 2020), chapitre 9 « Combinatoire et dénombrement » (p. 272-305)', ''],
    EDUSCOL,
  ],
};

const espace = {
  id: 'maths-espace',
  subject: 'maths',
  title: 'Vecteurs, droites et plans de l\'espace',
  programme: 'Programme de spécialité mathématiques de Terminale générale, partie « Géométrie dans l\'espace » : vecteurs de l\'espace, colinéarité, coplanarité, caractérisation vectorielle des droites et plans, positions relatives, bases et repères.',
  duree: 'Environ 4 h',
  intro: `<p>Tout ce que tu sais sur les vecteurs du plan (somme, Chasles, colinéarité, coordonnées) reste vrai dans l'<b>espace</b>. On ajoute simplement une troisième coordonnée, la <b>cote</b>.</p>
<p>La nouveauté : deux droites peuvent ne jamais se couper sans être parallèles (elles ne sont pas dans un même plan). Et pour décrire un plan, il faut un point et <b>deux</b> vecteurs.</p>`,
  sections: [
    {
      t: 'Vecteurs de l\'espace',
      html: `<p class="def">Le vecteur ${v('AB')} est associé à la translation qui envoie A sur B. ${v('AB')} = ${v('CD')} si et seulement si ABDC est un parallélogramme (éventuellement aplati) : même direction, même sens, même norme. Si A = B, c'est le vecteur nul ${v('0')}.</p>
<p>Pour tout vecteur ${v('u')} et tout point A, il existe un unique point M tel que ${v('AM')} = ${v('u')}.</p>
<p class="def"><b>Somme</b> : règle du parallélogramme, ${v('AB')} + ${v('AC')} = ${v('AD')} où ABDC est un parallélogramme. <b>Relation de Chasles</b> : ${v('AB')} + ${v('BC')} = ${v('AC')}.</p>
<p class="def"><b>Produit par un réel</b> <i>k</i> ≠ 0 : <i>k</i>${v('u')} a la même direction que ${v('u')}, le même sens si <i>k</i> > 0, le sens contraire si <i>k</i> < 0, et pour norme |<i>k</i>| × ||${v('u')}||. Règles de calcul habituelles : <i>k</i>(${v('u')} + ${v('v')}) = <i>k</i>${v('u')} + <i>k</i>${v('v')}, (<i>k</i> + <i>k</i>')${v('u')} = <i>k</i>${v('u')} + <i>k</i>'${v('u')}.</p>
<p class="def">${v('u')} et ${v('v')} sont <b>colinéaires</b> s'il existe un réel <i>k</i> tel que ${v('u')} = <i>k</i>${v('v')} ou ${v('v')} = <i>k</i>${v('u')}. Le vecteur nul est colinéaire à tout vecteur.</p>`,
      autrement: "Un vecteur, c'est un déplacement : « 2 pas vers l'est, 1 vers le nord, 3 vers le haut ». Chasles : aller de A à B puis de B à C, c'est aller de A à C.",
    },
    {
      t: 'Droites et plans de l\'espace',
      html: `<p class="def"><b>Droite</b> : la droite (AB) est l'ensemble des points M tels que ${v('AM')} = <i>k</i>${v('AB')}, <i>k</i> réel. ${v('AB')} est un <b>vecteur directeur</b>. Un point et un vecteur non nul suffisent à définir une droite.</p>
<p class="def"><b>Vecteurs coplanaires</b> : si ${v('u')} et ${v('v')} ne sont pas colinéaires, ${v('u')}, ${v('v')}, ${v('w')} sont coplanaires lorsqu'il existe deux réels <i>x</i> et <i>y</i> tels que ${v('w')} = <i>x</i>${v('u')} + <i>y</i>${v('v')} (${v('w')} est une <b>combinaison linéaire</b> de ${v('u')} et ${v('v')}).</p>
<p class="def"><b>Plan</b> : si A, B, C ne sont pas alignés, le plan (ABC) est l'ensemble des points M tels que ${v('AM')} = <i>x</i>${v('AB')} + <i>y</i>${v('AC')}. ${v('AB')} et ${v('AC')} sont des vecteurs directeurs du plan ; (${v('AB')}, ${v('AC')}) en est une base et (A ; ${v('AB')}, ${v('AC')}) un repère.</p>
<ul><li>Trois points sont toujours coplanaires.</li>
<li>Un point et deux vecteurs non colinéaires (ou trois points non alignés) définissent un plan.</li>
<li>Avec ${v('u')} = ${v('AB')}, ${v('v')} = ${v('AC')}, ${v('w')} = ${v('AD')} : les trois vecteurs sont coplanaires si et seulement si A, B, C, D sont coplanaires.</li></ul>
<p>Exemple : dans une pyramide SABCD à base carrée de centre O, ${v('SO')} = ½${v('SA')} + ½${v('SC')}, donc ${v('SO')}, ${v('SA')}, ${v('SC')} sont coplanaires. En revanche ${v('SO')}, ${v('SA')}, ${v('SB')} ne le sont pas.</p>`,
      autrement: "Pour décrire un plan, tu as besoin d'un point de départ et de deux directions différentes (comme « avancer » et « aller à droite » sur une feuille). Tout point du plan s'atteint en combinant ces deux directions.",
    },
    {
      t: 'Positions relatives de droites et de plans',
      html: `<p class="def"><b>Deux droites</b> d et d' (vecteurs directeurs ${v('u')} et ${v('u')}') :</p>
<ul><li><b>parallèles</b> si ${v('u')} et ${v('u')}' sont colinéaires (strictement parallèles ou confondues) ;</li>
<li><b>coplanaires</b> s'il existe un plan qui les contient : elles sont alors <b>sécantes ou parallèles</b> ;</li>
<li><b>non coplanaires</b> sinon : leur intersection est vide, sans qu'elles soient parallèles.</li></ul>
<p>Exemples dans le cube ABCDEFGH : (EF) et (HF) sont sécantes en F ; (EF) et (HG) sont parallèles ; (HB) et (EF) sont non coplanaires.</p>
<p class="def"><b>Droite et plan</b> : la droite est <b>parallèle</b> au plan si un vecteur directeur de la droite est colinéaire à un vecteur du plan (elle est alors incluse dans le plan ou ne le rencontre pas). Sinon, elle le coupe en <b>un seul point</b>. Dans le cube : (HC) coupe (ABC) en C ; (AB) est parallèle à (DCG) ; (HC) est incluse dans (DCG).</p>
<p class="def"><b>Deux plans</b> sont <b>parallèles</b> s'ils ont un même couple de vecteurs directeurs non colinéaires (confondus ou d'intersection vide). Sinon ils sont <b>sécants selon une droite</b>. Si deux plans sont parallèles, un plan qui coupe l'un coupe l'autre, et les deux droites d'intersection sont parallèles.</p>
<p class="def"><b>Théorème du toit</b> : si d ⊂ 𝒫, d' ⊂ 𝒫', d ∥ d', et si 𝒫 et 𝒫' sont sécants selon une droite Δ, alors Δ est parallèle à d et à d'.</p>`,
      autrement: "Dans une salle de classe : deux bords du plafond qui se croisent dans un coin sont sécants ; deux bords opposés sont parallèles ; un bord du plafond et un bord vertical du mur d'en face ne se touchent jamais et ne sont pas parallèles : non coplanaires.",
    },
    {
      t: 'Repères et coordonnées dans l\'espace',
      html: `<p class="def">Une <b>base</b> de l'espace est un triplet (${v('i')}, ${v('j')}, ${v('k')}) de vecteurs <b>non coplanaires</b>. Tout vecteur s'écrit de façon unique ${v('u')} = <i>x</i>${v('i')} + <i>y</i>${v('j')} + <i>z</i>${v('k')} : (<i>x</i> ; <i>y</i> ; <i>z</i>) sont ses <b>coordonnées</b>.</p>
<p class="def">Un <b>repère</b> (O ; ${v('i')}, ${v('j')}, ${v('k')}) est formé d'une origine O et d'une base. Le point M a pour coordonnées (<i>x</i> ; <i>y</i> ; <i>z</i>) si ${v('OM')} = <i>x</i>${v('i')} + <i>y</i>${v('j')} + <i>z</i>${v('k')} : <i>x</i> est l'<b>abscisse</b>, <i>y</i> l'<b>ordonnée</b>, <i>z</i> la <b>cote</b>. Changer l'ordre des vecteurs change le repère.</p>
<ul><li>${v('u')} + ${v('v')} a pour coordonnées (<i>x</i> + <i>x</i>' ; <i>y</i> + <i>y</i>' ; <i>z</i> + <i>z</i>') et <i>k</i>${v('u')} a pour coordonnées (<i>kx</i> ; <i>ky</i> ; <i>kz</i>).</li>
<li>${v('AB')} a pour coordonnées (<i>x</i><sub>B</sub> − <i>x</i><sub>A</sub> ; <i>y</i><sub>B</sub> − <i>y</i><sub>A</sub> ; <i>z</i><sub>B</sub> − <i>z</i><sub>A</sub>).</li>
<li>Milieu de [AB] : ((<i>x</i><sub>A</sub> + <i>x</i><sub>B</sub>)/2 ; (<i>y</i><sub>A</sub> + <i>y</i><sub>B</sub>)/2 ; (<i>z</i><sub>A</sub> + <i>z</i><sub>B</sub>)/2).</li>
<li>${v('u')} et ${v('v')} sont colinéaires si et seulement si leurs coordonnées sont proportionnelles.</li></ul>
<p>Exemple : A(1 ; 2 ; 0), B(3 ; 0 ; 4), C(4 ; −1 ; 6). ${v('AB')}(2 ; −2 ; 4) et ${v('AC')}(3 ; −3 ; 6) = 1,5 × ${v('AB')} : A, B, C sont alignés.</p>
<p>Au bac, on travaille souvent dans un cube ABCDEFGH avec le repère (A ; ${v('AB')}, ${v('AD')}, ${v('AE')}) : A(0;0;0), B(1;0;0), D(0;1;0), E(0;0;1), C(1;1;0), F(1;0;1), H(0;1;1), G(1;1;1).</p>`,
      autrement: "Dans une pièce : l'abscisse, c'est la distance le long d'un mur, l'ordonnée le long de l'autre mur, la cote la hauteur. Trois nombres suffisent pour situer une mouche dans la pièce.",
    },
  ],
  chezNous: "Pour le futur bâtiment de l'école, l'architecte repère chaque point par trois coordonnées : deux au sol et une hauteur. Un poteau vertical et une poutre du plafond qui ne se touchent pas sont deux droites non coplanaires ; le sol et le plafond sont deux plans parallèles, et chaque mur les coupe selon deux droites parallèles (propriété des plans parallèles).",
  defs: [
    ['Vecteur directeur', 'Vecteur non nul qui donne la direction d\'une droite.'],
    ['Colinéaires', 'u = kv ou v = ku : même direction.'],
    ['Coplanaires (vecteurs)', 'w = xu + yv avec u, v non colinéaires.'],
    ['Coplanaires (points)', 'Il existe un plan qui les contient tous.'],
    ['Plan (ABC)', 'Points M tels que AM = xAB + yAC.'],
    ['Non coplanaires (droites)', 'Aucun plan ne les contient : ni sécantes ni parallèles.'],
    ['Théorème du toit', 'd ∥ d\' dans deux plans sécants : leur intersection Δ est parallèle à d et d\'.'],
    ['Base de l\'espace', 'Trois vecteurs non coplanaires (i, j, k).'],
    ['Repère', 'Origine O + base ; coordonnées abscisse, ordonnée, cote.'],
    ['Combinaison linéaire', 'Vecteur de la forme xu + yv.'],
  ],
  fiche: {
    essentiel: [
      'Mêmes règles qu\'en 2D : Chasles, parallélogramme, ku, colinéarité.',
      'Droite : un point + un vecteur directeur ; AM = kAB.',
      'Plan : un point + deux vecteurs non colinéaires ; AM = xAB + yAC.',
      'Deux droites : sécantes, parallèles ou non coplanaires.',
      'Droite et plan : sécants en un point, ou parallèles (dont incluse). Deux plans : sécants selon une droite, ou parallèles.',
      'Coordonnées : AB(xB − xA ; yB − yA ; zB − zA), milieu = moyenne ; colinéaires ⇔ coordonnées proportionnelles.',
    ],
    retenir: 'Dans l\'espace, une droite se décrit avec un point et un vecteur, un plan avec un point et deux vecteurs non colinéaires. On étudie les positions relatives avec la colinéarité et la coplanarité, et on calcule avec des coordonnées à trois nombres (x ; y ; z).',
    pieges: [
      'Deux droites qui ne se coupent pas ne sont pas forcément parallèles : elles peuvent être non coplanaires.',
      'Trois vecteurs non colinéaires deux à deux peuvent quand même être coplanaires.',
      'Ordre des vecteurs dans un repère : (A ; AB, AD, AE) n\'est pas (A ; AD, AB, AE).',
    ],
  },
  mind: [
    { t: 'Vecteurs', items: ['Chasles', 'Parallélogramme', 'Colinéaires'] },
    { t: 'Droites et plans', items: ['AM = kAB', 'AM = xAB + yAC', 'Coplanaires'] },
    { t: 'Positions', items: ['Sécantes / parallèles', 'Non coplanaires', 'Théorème du toit'] },
    { t: 'Repère', items: ['Base (i, j, k)', 'Coordonnées AB', 'Milieu'] },
  ],
  schema: { kind: 'flow', titre: 'Position relative de deux droites', consigne: 'Touche chaque étape.', steps: [
    { t: 'Vecteurs directeurs', sub: 'u et u\'', d: 'Exemple : d dirigée par u(1 ; 2 ; −1), d\' par u\'(2 ; 4 ; −2).' },
    { t: 'Colinéaires ?', sub: 'coordonnées proportionnelles', d: 'u\' = 2u : colinéaires, donc d et d\' sont parallèles.' },
    { t: 'Si parallèles', sub: 'point commun ?', d: 'Un point de d est-il sur d\' ? Si oui : confondues ; sinon : strictement parallèles.' },
    { t: 'Si non colinéaires', sub: 'point commun ?', d: 'On cherche un point d\'intersection (système). S\'il existe : sécantes.' },
    { t: 'Sinon', sub: 'aucune solution', d: 'Pas de point commun et pas parallèles : non coplanaires.' },
  ] },
  quiz: [
    { q: 'Dans le cube ABCDEFGH, (AB) et (HG) sont…', o: ['parallèles', 'sécantes', 'non coplanaires'], a: 0, e: 'ABGH est un rectangle : (AB) ∥ (HG).', n: 'Positions' },
    { q: 'Dans le cube ABCDEFGH, (AB) et (EH) sont…', o: ['non coplanaires', 'sécantes', 'parallèles'], a: 0, e: 'Elles ne se coupent pas et n\'ont pas la même direction.', n: 'Positions' },
    { q: 'Deux droites coplanaires sont…', o: ['sécantes ou parallèles', 'forcément sécantes', 'forcément parallèles'], a: 0, e: 'Dans un plan, deux droites se coupent ou sont parallèles.', n: 'Positions' },
    { q: 'u(2 ; −1 ; 4) et v(−4 ; 2 ; −8) sont…', o: ['colinéaires', 'non colinéaires', 'orthogonaux'], a: 0, e: 'v = −2u.', n: 'Coordonnées' },
    { q: 'A(1 ; 0 ; 3) et B(3 ; 4 ; −1). Milieu de [AB] ?', o: ['(2 ; 2 ; 1)', '(1 ; 2 ; −2)', '(4 ; 4 ; 2)'], a: 0, e: 'Moyenne des coordonnées.', n: 'Coordonnées' },
    { q: 'Pour définir un plan, il faut…', o: ['un point et deux vecteurs non colinéaires', 'deux points', 'un point et un vecteur'], a: 0, e: 'Un point et un vecteur définissent une droite.', n: 'Plans' },
    { q: 'Une droite non parallèle à un plan…', o: ['le coupe en un seul point', 'est incluse dans le plan', 'ne le rencontre pas'], a: 0, e: 'Sinon elle serait parallèle.', n: 'Positions' },
    { q: 'Deux plans non parallèles sont sécants selon…', o: ['une droite', 'un point', 'un plan'], a: 0, e: 'Comme deux murs qui se coupent selon une arête.', n: 'Positions' },
    { q: 'A(0;0;0), B(1;2;3). Coordonnées de AB ?', o: ['(1 ; 2 ; 3)', '(−1 ; −2 ; −3)', '(0 ; 0 ; 0)'], a: 0, e: 'xB − xA, etc.', n: 'Coordonnées' },
    { q: 'Une base de l\'espace est formée de trois vecteurs…', o: ['non coplanaires', 'colinéaires', 'deux à deux non colinéaires seulement'], a: 0, e: 'Non colinéaires deux à deux ne suffit pas : ils peuvent être dans un même plan.', n: 'Repère' },
  ],
  game: { kind: 'classify', titre: 'Dans le cube ABCDEFGH', consigne: 'Classe chaque paire de droites.', cats: ['Sécantes', 'Parallèles', 'Non coplanaires'], items: [
    ['(AB) et (BC)', 0, 'Elles se coupent en B.'],
    ['(AB) et (EF)', 1, 'ABFE est un carré.'],
    ['(AB) et (CG)', 2, 'Ni point commun, ni même direction.'],
    ['(AE) et (CG)', 1, 'Arêtes verticales.'],
    ['(EG) et (FH)', 0, 'Diagonales de la face EFGH : elles se coupent au centre.'],
    ['(AC) et (EG)', 1, 'ACGE est un rectangle.'],
    ['(AD) et (FG)', 1, 'ADGF est un rectangle.'],
    ['(BD) et (EF)', 2, 'Pas dans un même plan.'],
  ] },
  bac: {
    titre: 'Exercice type bac : dans un cube',
    duree: '35 minutes',
    contexte: '<p>ABCDEFGH est un cube. On se place dans le repère (A ; AB, AD, AE). I est le milieu de [EF] et J le milieu de [GC].</p>',
    questions: [
      'Donner les coordonnées de A, C, E, F, G, puis de I et J.',
      'Calculer les coordonnées des vecteurs AI et EJ.',
      'Les droites (AI) et (EJ) sont-elles parallèles ?',
      'Les vecteurs AJ, AI et AD sont-ils coplanaires ? (indication : chercher x et y tels que AJ = x AI + y AD)',
      'Quelle est la position relative de la droite (IJ) et du plan (ABC) ?',
    ],
    corrige: [
      'A(0;0;0), C(1;1;0), E(0;0;1), F(1;0;1), G(1;1;1). I(0,5 ; 0 ; 1), J(1 ; 1 ; 0,5).',
      'AI(0,5 ; 0 ; 1) et EJ(1 ; 1 ; −0,5).',
      'Coordonnées non proportionnelles (0 pour l\'une, 1 pour l\'autre en 2e position) : non parallèles.',
      'AJ(1 ; 1 ; 0,5). x AI + y AD = (0,5x ; y ; x). Il faudrait 0,5x = 1 donc x = 2, puis x = 0,5 : impossible. Les trois vecteurs ne sont pas coplanaires.',
      'IJ(0,5 ; 1 ; −0,5) a une cote non nulle alors que les vecteurs du plan (ABC) ont une cote nulle : IJ n\'est pas un vecteur de ce plan, donc (IJ) coupe (ABC) en un point.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : des points alignés ?',
    duree: '15 minutes',
    sujet: '<p>Dans un repère de l\'espace : A(2 ; −1 ; 0), B(4 ; 3 ; 2), C(5 ; 5 ; 3). Les points A, B, C sont-ils alignés ?</p>',
    etapes: [
      ['Calculer deux vecteurs', '4 min', 'AB(2 ; 4 ; 2) et AC(3 ; 6 ; 3).'],
      ['Chercher un coefficient', '4 min', '3/2 = 1,5 ; 6/4 = 1,5 ; 3/2 = 1,5.'],
      ['Conclure sur la colinéarité', '3 min', 'AC = 1,5 AB : les vecteurs sont colinéaires.'],
      ['Conclure sur les points', '2 min', 'Les droites (AB) et (AC) sont parallèles et ont le point A en commun : A, B, C sont alignés.'],
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Se ramener à un plan', 'Repère une face ou une section du solide où tu peux utiliser la géométrie plane (Thalès, milieux, parallélogramme).'],
      ['Dessiner', 'Refais la figure (cube, pyramide) et repasse en couleur les droites étudiées.'],
      ['Coordonnées', 'Dans un cube, choisis le repère (A ; AB, AD, AE) : tout devient calcul.'],
      ['Colinéaires', 'Compare les quotients des coordonnées (attention aux zéros).'],
      ['Coplanaires', 'Cherche x et y tels que w = xu + yv avec deux coordonnées, puis vérifie la troisième.'],
    ],
  },
  kholle: [
    'Comment définit-on une droite et un plan avec des vecteurs ?',
    'Donne les trois positions relatives possibles de deux droites dans l\'espace, avec un exemple dans un cube.',
    'Comment montre-t-on que trois vecteurs sont coplanaires ?',
    'Énonce le théorème du toit et dessine-le.',
    'Comment calcule-t-on les coordonnées d\'un vecteur et d\'un milieu ?',
  ],
  ressources: [
    ['Barbazo Terminale spécialité (Hachette, 2020), chapitre 10 « Vecteurs, droites et plans de l\'espace » (p. 306-339)', ''],
    EDUSCOL,
  ],
};

export default [denombrement, espace];
