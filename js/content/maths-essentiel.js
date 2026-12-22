// =====================================================================
// « L'essentiel pour le bac » : pour les élèves en difficulté, le minimum
// qui rapporte des points, chapitre par chapitre.
// - prerequis : 3-4 questions sur les bases de 1re, avec un rappel si l'élève se trompe
// - methodes : 4-5 méthodes qui reviennent au bac. Pour chacune : quand l'utiliser,
//   les étapes, un exemple corrigé pas à pas, une « autre façon de faire »
//   (les profs, le manuel et les cours de soutien n'ont pas tous la même),
//   et un exercice « À toi » corrigé.
// Question : { q, o: [...], a } (QCM) ou { q, rep, tol } (réponse numérique) ; e = explication.
// =====================================================================
export const ESSENTIEL = {
  'maths-suites': {
    intro: 'Les suites tombent presque chaque année au bac. Avec ces 5 méthodes, tu peux traiter la plus grande partie d\'un exercice de suites.',
    prerequis: [
      { q: 'La suite uₙ = 3 × 2ⁿ est…', o: ['géométrique de raison 2', 'arithmétique de raison 2', 'géométrique de raison 3'], a: 0, e: 'Forme u₀ × qⁿ avec u₀ = 3 et q = 2.', rappel: 'Suite géométrique : uₙ = u₀ × qⁿ (on multiplie toujours par q). Suite arithmétique : uₙ = u₀ + n × r (on ajoute toujours r).' },
      { q: 'Résous 0,5x + 3 = x. Combien vaut x ?', rep: 6, tol: 0.01, e: '3 = x − 0,5x = 0,5x, donc x = 6.', rappel: 'Pour résoudre une équation du 1er degré : on regroupe les x d\'un côté, les nombres de l\'autre, puis on divise.' },
      { q: 'Si a ≤ b, alors −2a … −2b', o: ['≥', '≤', 'on ne peut pas savoir'], a: 0, e: 'Multiplier par un nombre négatif change le sens de l\'inégalité.', rappel: 'Multiplier ou diviser une inégalité par un nombre négatif inverse son sens ; par un nombre positif, le sens reste le même.' },
      { q: 'Pour uₙ = n², que vaut uₙ₊₁ − uₙ ?', o: ['2n + 1', '1', 'n + 1'], a: 0, e: '(n + 1)² − n² = n² + 2n + 1 − n² = 2n + 1.', rappel: 'Identité remarquable : (n + 1)² = n² + 2n + 1.' },
    ],
    methodes: [
      {
        titre: 'Démontrer une propriété par récurrence',
        quand: 'L\'énoncé dit « Montrer que pour tout entier n… », souvent avec une suite définie par uₙ₊₁ = f(uₙ).',
        etapes: ['Écrire la propriété P(n) à démontrer.', 'Initialisation : vérifier P(0) (ou P(1)) avec un calcul.', 'Hérédité : supposer P(k) vraie pour un entier k, puis faire les mêmes opérations que dans la formule de récurrence pour arriver à P(k + 1).', 'Conclusion : « P est vraie au rang 0 et héréditaire, donc vraie pour tout entier n. »'],
        exemple: {
          enonce: 'u₀ = 1 et uₙ₊₁ = 0,5uₙ + 2. Montrer que, pour tout n, uₙ ≤ 4.',
          solution: ['P(n) : « uₙ ≤ 4 ».', 'Initialisation : u₀ = 1 ≤ 4, donc P(0) est vraie.', 'Hérédité : supposons uₖ ≤ 4. On multiplie par 0,5 (positif) : 0,5uₖ ≤ 2. On ajoute 2 : 0,5uₖ + 2 ≤ 4, c\'est-à-dire uₖ₊₁ ≤ 4. P(k + 1) est vraie.', 'Conclusion : P est vraie au rang 0 et héréditaire, donc uₙ ≤ 4 pour tout entier n.'],
        },
        autre: 'Certains profs partent directement de uₖ₊₁ : « uₖ₊₁ = 0,5uₖ + 2 ≤ 0,5 × 4 + 2 = 4 ». C\'est le même raisonnement, écrit dans l\'autre sens : les deux rédactions sont acceptées.',
        atoi: { q: 'u₀ = 0 et uₙ₊₁ = 0,5uₙ + 3. Dans l\'hérédité pour montrer uₙ ≤ 6, on suppose uₖ ≤ 6. On obtient alors 0,5uₖ + 3 ≤ …', rep: 6, tol: 0.01, e: '0,5uₖ ≤ 3, puis 0,5uₖ + 3 ≤ 6 : donc uₖ₊₁ ≤ 6.' },
      },
      {
        titre: 'Étudier le sens de variation d\'une suite',
        quand: '« Étudier les variations », « montrer que la suite est croissante (ou décroissante) ».',
        etapes: ['Regarder la forme de la suite.', 'Calculer uₙ₊₁ − uₙ et simplifier.', 'Étudier son signe : positif → croissante, négatif → décroissante.', 'Conclure par une phrase.'],
        exemple: {
          enonce: 'Étudier le sens de variation de uₙ = n² + n.',
          solution: ['uₙ₊₁ − uₙ = (n + 1)² + (n + 1) − n² − n.', '= n² + 2n + 1 + n + 1 − n² − n = 2n + 2.', 'Pour tout entier n ≥ 0, 2n + 2 > 0.', 'Donc uₙ₊₁ − uₙ > 0 : la suite est croissante.'],
        },
        autre: 'Si uₙ = f(n), on peut aussi étudier la fonction f(x) = x² + x sur [0 ; +∞[ avec sa dérivée f\'(x) = 2x + 1 > 0 : f est croissante, donc la suite aussi. Et si la suite est définie par uₙ₊₁ = f(uₙ), on démontre plutôt « uₙ ≤ uₙ₊₁ » par récurrence (méthode 1).',
        atoi: { q: 'Pour uₙ = 5 − 3n, combien vaut uₙ₊₁ − uₙ ?', rep: -3, tol: 0.01, e: '5 − 3(n + 1) − (5 − 3n) = −3 < 0 : la suite est décroissante.' },
      },
      {
        titre: 'Calculer une limite',
        quand: '« Déterminer la limite de la suite ».',
        etapes: ['Remplacer par les limites connues (n → +∞, 1/n → 0, qⁿ selon q).', 'Si on tombe sur une forme indéterminée (∞ − ∞, ∞/∞…) : factoriser par la plus grande puissance de n.', 'Simplifier, puis reprendre les limites.', 'Conclure.'],
        exemple: {
          enonce: 'Limite de uₙ = (2n² + 1)/(n² + 3).',
          solution: ['En haut et en bas : +∞. Forme indéterminée ∞/∞.', 'On factorise par n² : uₙ = n²(2 + 1/n²) / (n²(1 + 3/n²)) = (2 + 1/n²)/(1 + 3/n²).', '1/n² et 3/n² tendent vers 0.', 'Donc uₙ tend vers 2/1 = 2.'],
        },
        autre: 'Beaucoup de profs disent « on divise le numérateur et le dénominateur par n² » : c\'est exactement le même calcul. Pour une suite géométrique qⁿ, on utilise directement le tableau : 0 si −1 < q < 1, +∞ si q > 1.',
        atoi: { q: 'Quelle est la limite de uₙ = 5n − n² ?', o: ['−∞', '+∞', '5'], a: 0, e: 'Forme ∞ − ∞. On factorise : n²(5/n − 1), et 5/n − 1 tend vers −1 : la limite est −∞.' },
      },
      {
        titre: 'La suite uₙ₊₁ = a·uₙ + b (le grand classique du bac)',
        quand: 'La suite est définie par uₙ₊₁ = a·uₙ + b, et l\'énoncé introduit souvent une suite vₙ = uₙ − ℓ.',
        etapes: ['Trouver ℓ en résolvant ℓ = aℓ + b (souvent donné).', 'Montrer que vₙ = uₙ − ℓ est géométrique : calculer vₙ₊₁ et faire apparaître a × vₙ.', 'Écrire vₙ = v₀ × aⁿ, puis uₙ = vₙ + ℓ.', 'Limite : si −1 < a < 1, aⁿ tend vers 0, donc uₙ tend vers ℓ.'],
        exemple: {
          enonce: 'u₀ = 2, uₙ₊₁ = 0,8uₙ + 2 et vₙ = uₙ − 10.',
          solution: ['ℓ = 0,8ℓ + 2 donne 0,2ℓ = 2, ℓ = 10.', 'vₙ₊₁ = uₙ₊₁ − 10 = 0,8uₙ + 2 − 10 = 0,8uₙ − 8 = 0,8(uₙ − 10) = 0,8 vₙ : géométrique de raison 0,8.', 'v₀ = 2 − 10 = −8, donc vₙ = −8 × 0,8ⁿ et uₙ = 10 − 8 × 0,8ⁿ.', '0,8ⁿ tend vers 0, donc uₙ tend vers 10.'],
        },
        autre: 'Autre méthode possible : montrer par récurrence que la suite est croissante et majorée, en déduire qu\'elle converge (convergence monotone), puis trouver la limite avec ℓ = 0,8ℓ + 2. Elle prouve la convergence sans formule explicite ; la méthode de vₙ donne en plus la formule de uₙ.',
        atoi: { q: 'Pour uₙ₊₁ = 0,5uₙ + 3, que vaut ℓ (la limite) ?', rep: 6, tol: 0.01, e: 'ℓ = 0,5ℓ + 3 donne 0,5ℓ = 3, donc ℓ = 6.' },
      },
      {
        titre: 'Trouver un seuil',
        quand: '« À partir de quel rang… », « déterminer le plus petit entier n tel que… ».',
        etapes: ['Écrire l\'inégalité demandée.', 'À la calculatrice : tableau de valeurs de la suite, chercher le premier n qui convient.', 'Vérifier les deux valeurs autour : celle juste avant ne convient pas, celle-ci convient.', 'Conclure en interprétant dans le contexte.'],
        exemple: {
          enonce: 'uₙ = 10 − 8 × 0,8ⁿ. Plus petit n tel que uₙ ≥ 9,9 ?',
          solution: ['On cherche uₙ ≥ 9,9.', 'Tableau de valeurs : u₁₉ ≈ 9,885 et u₂₀ ≈ 9,908.', 'u₁₉ < 9,9 et u₂₀ ≥ 9,9.', 'Le plus petit entier est n = 20.'],
        },
        autre: 'On peut aussi résoudre avec le logarithme (chapitre 6) : 8 × 0,8ⁿ ≤ 0,1 ⇔ n ≥ ln(0,0125)/ln(0,8) ≈ 19,6, donc n = 20. Ou écrire un petit programme Python avec une boucle « while ». Les trois méthodes sont acceptées : choisis celle que tu maîtrises.',
        atoi: { q: 'Pour uₙ = 2ⁿ, quel est le plus petit n tel que uₙ > 1 000 ?', rep: 10, tol: 0.01, e: '2⁹ = 512 et 2¹⁰ = 1 024 : n = 10.' },
      },
    ],
  },
  'maths-ln': {
    intro: 'La fonction ln apparaît dans presque tous les sujets : étude de fonction, seuil d\'une suite, équation. Ces 4 méthodes couvrent l\'essentiel.',
    prerequis: [
      { q: 'e⁰ vaut…', o: ['1', '0', 'e'], a: 0, e: 'Toute puissance 0 vaut 1.', rappel: 'e⁰ = 1, e¹ = e ≈ 2,718, eᵃ × eᵇ = eᵃ⁺ᵇ, eˣ > 0 pour tout x.' },
      { q: 'Dérivée de f(x) = x² − 3x ?', o: ['2x − 3', 'x − 3', '2x'], a: 0, e: '(x²)\' = 2x et (−3x)\' = −3.', rappel: '(xⁿ)\' = nxⁿ⁻¹, (kx)\' = k, la dérivée d\'une constante est 0.' },
      { q: 'Signe de 2x − 4 pour x > 2 ?', o: ['positif', 'négatif', 'nul'], a: 0, e: '2x − 4 > 0 ⇔ x > 2.', rappel: 'Pour le signe de ax + b : on résout ax + b > 0, ou on retient « signe de a à droite de la racine ».' },
    ],
    methodes: [
      {
        titre: 'Résoudre une équation avec ln ou exp',
        quand: '« Résoudre eˣ = a », « résoudre ln x = b », « résoudre 2ⁿ = 100 ».',
        etapes: ['Isoler l\'exponentielle (ou le ln).', 'Appliquer ln (ou exp) des deux côtés : eˣ = a ⇔ x = ln a (si a > 0) ; ln x = b ⇔ x = eᵇ.', 'Pour ln, vérifier que la solution est dans le domaine (x > 0).', 'Donner la valeur exacte, puis une valeur approchée si demandé.'],
        exemple: { enonce: 'Résoudre 3eˣ − 6 = 0.', solution: ['3eˣ = 6, donc eˣ = 2.', 'On applique ln : x = ln 2.', 'ln 2 est bien un réel (2 > 0).', 'S = {ln 2}, avec ln 2 ≈ 0,69.'] },
        autre: 'Certains profs écrivent « eˣ = 2 = e^(ln 2), donc x = ln 2 car exp est strictement croissante ». C\'est la même idée, avec la justification écrite en entier.',
        atoi: { q: 'Résous eˣ = 5. Donne x arrondi à 0,01.', rep: 1.61, tol: 0.01, e: 'x = ln 5 ≈ 1,61.' },
      },
      {
        titre: 'Résoudre une inéquation (seuil)',
        quand: '« À partir de quel n… 0,8ⁿ < 0,01 ? », « résoudre ln x > 2 ».',
        etapes: ['Isoler la puissance qⁿ.', 'Appliquer ln (le sens ne change pas : ln est croissante).', 'Utiliser ln(qⁿ) = n ln q.', 'Diviser par ln q : si q < 1, ln q < 0, donc le sens change !'],
        exemple: { enonce: 'Plus petit entier n tel que 0,8ⁿ < 0,01.', solution: ['ln(0,8ⁿ) < ln 0,01.', 'n × ln 0,8 < ln 0,01.', 'ln 0,8 < 0 : on divise et on change le sens, n > ln 0,01 / ln 0,8 ≈ 20,6.', 'Le plus petit entier est n = 21.'] },
        autre: 'Sans ln : tableau de valeurs à la calculatrice (0,8²⁰ ≈ 0,0115 et 0,8²¹ ≈ 0,0092). Accepté au bac si on donne les deux valeurs encadrantes.',
        atoi: { q: 'Plus petit entier n tel que 2ⁿ > 1 000 (avec ln) ?', rep: 10, tol: 0.01, e: 'n > ln 1 000 / ln 2 ≈ 9,97, donc n = 10.' },
      },
      {
        titre: 'Dériver une fonction avec ln',
        quand: '« Calculer f\'(x) » avec ln x ou ln(u).',
        etapes: ['Repérer la forme : ln x, ln(u), produit u × v, quotient.', 'Formules : (ln x)\' = 1/x ; (ln u)\' = u\'/u.', 'Produit : (uv)\' = u\'v + uv\'.', 'Mettre au même dénominateur pour étudier le signe.'],
        exemple: { enonce: 'f(x) = x ln x sur ]0 ; +∞[.', solution: ['Produit : u = x, v = ln x.', 'u\' = 1, v\' = 1/x.', 'f\'(x) = 1 × ln x + x × 1/x = ln x + 1.', 'f\'(x) > 0 ⇔ ln x > −1 ⇔ x > e⁻¹.'] },
        autre: 'Pour ln(u), certains écrivent la dérivée de la composée v∘u avec v = ln : même résultat u\'/u.',
        atoi: { q: 'Dérivée de f(x) = ln(x² + 1) en x = 1 ?', rep: 1, tol: 0.01, e: 'f\'(x) = 2x/(x² + 1), f\'(1) = 2/2 = 1.' },
      },
      {
        titre: 'Limites avec ln : croissances comparées',
        quand: 'Limite en +∞ ou en 0 avec ln x et une puissance de x.',
        etapes: ['Remplacer : si pas de forme indéterminée, c\'est fini.', 'Sinon, utiliser : ln x / x → 0 en +∞ et x ln x → 0 en 0.', 'Si besoin, factoriser par le terme qui « gagne » (la puissance de x).', 'Conclure.'],
        exemple: { enonce: 'Limite de f(x) = x − ln x en +∞.', solution: ['+∞ − ∞ : forme indéterminée.', 'f(x) = x(1 − ln x / x).', 'ln x / x → 0, donc 1 − ln x / x → 1.', 'x × 1 → +∞ : f(x) → +∞.'] },
        autre: 'Idée à retenir : « x l\'emporte sur ln x ». Certains profs le disent ainsi ; mais au bac, il faut écrire la factorisation.',
        atoi: { q: 'Limite de ln x / x² en +∞ ?', o: ['0', '+∞', '1'], a: 0, e: 'ln x / x² = (ln x / x) × (1/x) → 0 × 0 = 0.' },
      },
    ],
  },
  'maths-derivation': {
    intro: 'L\'étude de fonction est dans chaque sujet. Avec ces 4 méthodes, tu traites les questions les plus fréquentes.',
    prerequis: [
      { q: 'Dérivée de eˣ ?', o: ['eˣ', 'xeˣ⁻¹', '1'], a: 0, e: 'exp est sa propre dérivée.', rappel: '(eˣ)\' = eˣ, (e^(u))\' = u\'e^(u).' },
      { q: 'Signe de x² + 1 ?', o: ['toujours positif', 'toujours négatif', 'ça dépend de x'], a: 0, e: 'x² ≥ 0, donc x² + 1 ≥ 1 > 0.', rappel: 'Un carré est toujours positif ou nul ; eˣ est toujours strictement positif.' },
      { q: 'Équation de la tangente en a : y = …', o: ['f\'(a)(x − a) + f(a)', 'f(a)(x − a) + f\'(a)', 'f\'(x)(x − a)'], a: 0, e: 'Formule de 1re.', rappel: 'Tangente en a : y = f\'(a)(x − a) + f(a). f\'(a) est la pente.' },
    ],
    methodes: [
      {
        titre: 'Étudier les variations d\'une fonction',
        quand: '« Étudier les variations », « dresser le tableau de variations ».',
        etapes: ['Calculer f\'(x).', 'Factoriser pour étudier le signe (eˣ > 0 se « met de côté »).', 'Tableau de signes de f\'(x), puis flèches.', 'Compléter avec les valeurs et les limites.'],
        exemple: { enonce: 'f(x) = (x − 1)eˣ sur ℝ.', solution: ['Produit : f\'(x) = 1 × eˣ + (x − 1)eˣ.', 'f\'(x) = eˣ(1 + x − 1) = xeˣ.', 'eˣ > 0, donc f\'(x) a le signe de x : négatif puis positif.', 'f décroît sur ]−∞ ; 0], croît sur [0 ; +∞[, minimum f(0) = −1.'] },
        autre: 'Si f est un polynôme du 2nd degré, on peut utiliser directement le sommet −b/(2a). Et la calculatrice permet de vérifier l\'allure, mais pas de justifier.',
        atoi: { q: 'f(x) = x² − 6x + 1. Pour quelle valeur de x f\'(x) s\'annule-t-elle ?', rep: 3, tol: 0.01, e: 'f\'(x) = 2x − 6 = 0 ⇔ x = 3.' },
      },
      {
        titre: 'Étudier la convexité',
        quand: '« Étudier la convexité », « point d\'inflexion ».',
        etapes: ['Calculer f\'\'(x) (dériver f\').', 'Étudier le signe de f\'\'.', 'f\'\' ≥ 0 : convexe ; f\'\' ≤ 0 : concave.', 'f\'\' s\'annule en changeant de signe : point d\'inflexion.'],
        exemple: { enonce: 'f(x) = x³ − 3x².', solution: ['f\'(x) = 3x² − 6x.', 'f\'\'(x) = 6x − 6.', '6x − 6 ≥ 0 ⇔ x ≥ 1 : concave sur ]−∞ ; 1], convexe sur [1 ; +∞[.', 'Point d\'inflexion en x = 1, f(1) = −2 : A(1 ; −2).'] },
        autre: 'On peut aussi lire la convexité sur les variations de f\' : f\' croissante ⇔ f convexe. Utile quand on a déjà le tableau de f\'.',
        atoi: { q: 'f(x) = x³. En quelle abscisse est le point d\'inflexion ?', rep: 0, tol: 0.01, e: 'f\'\'(x) = 6x change de signe en 0.' },
      },
      {
        titre: 'Montrer qu\'une équation a une unique solution (TVI)',
        quand: '« Montrer que f(x) = k admet une unique solution α ».',
        etapes: ['Sur l\'intervalle : f continue et strictement monotone (tableau de variations).', 'k est compris entre les valeurs (ou limites) aux bornes.', 'Citer le corollaire du TVI : unique solution α.', 'Encadrer α à la calculatrice si demandé.'],
        exemple: { enonce: 'f(x) = x³ + x − 1 = 0 sur [0 ; 1].', solution: ['f\'(x) = 3x² + 1 > 0 : f continue, strictement croissante.', 'f(0) = −1 < 0 et f(1) = 1 > 0.', 'D\'après le corollaire du TVI, f(x) = 0 a une unique solution α dans [0 ; 1].', 'Calculatrice : 0,68 < α < 0,69.'] },
        autre: 'Pour encadrer α, on peut utiliser le tableau de valeurs (pas de 0,01) ou la dichotomie (programme Python). Les deux sont acceptés.',
        atoi: { q: 'f croissante de f(2) = −3 à f(5) = 4. L\'équation f(x) = 0 a combien de solutions sur [2 ; 5] ?', rep: 1, tol: 0.01, e: 'f continue strictement croissante et 0 entre −3 et 4 : une seule.' },
      },
      {
        titre: 'Équation d\'une tangente',
        quand: '« Déterminer une équation de la tangente au point d\'abscisse a ».',
        etapes: ['Calculer f(a).', 'Calculer f\'(x) puis f\'(a).', 'Remplacer dans y = f\'(a)(x − a) + f(a).', 'Développer.'],
        exemple: { enonce: 'f(x) = x² + 3, tangente en a = 1.', solution: ['f(1) = 4.', 'f\'(x) = 2x, f\'(1) = 2.', 'y = 2(x − 1) + 4.', 'y = 2x + 2.'] },
        autre: 'Autre façon : la tangente est y = mx + p avec m = f\'(a), puis on trouve p en écrivant que le point (a ; f(a)) est dessus.',
        atoi: { q: 'f(x) = x², tangente en a = 3 : y = 6x + p. Que vaut p ?', rep: -9, tol: 0.01, e: 'y = 6(x − 3) + 9 = 6x − 9.' },
      },
    ],
  },
  'maths-integrale': {
    intro: 'L\'intégrale tombe souvent en fin d\'exercice d\'analyse. Ces 3 méthodes rapportent l\'essentiel des points.',
    prerequis: [
      { q: 'Une primitive de 2x est…', o: ['x²', '2', '2x²'], a: 0, e: '(x²)\' = 2x.', rappel: 'Primitive de xⁿ : xⁿ⁺¹/(n + 1). Primitive de eˣ : eˣ. Primitive de 1/x : ln x.' },
      { q: 'Dérivée de −(x + 1)e⁻ˣ ?', o: ['xe⁻ˣ', '−e⁻ˣ', '(x + 1)e⁻ˣ'], a: 0, e: '−e⁻ˣ + (x + 1)e⁻ˣ = xe⁻ˣ.', rappel: 'Pour vérifier qu\'une fonction F est une primitive de f : on dérive F et on doit retrouver f.' },
    ],
    methodes: [
      {
        titre: 'Calculer une intégrale avec une primitive',
        quand: '« Calculer ∫ de a à b de f(x) dx ».',
        etapes: ['Trouver une primitive F (ou vérifier celle donnée en la dérivant).', 'Écrire [F(x)] de a à b.', 'Calculer F(b) − F(a), avec des parenthèses.', 'Valeur exacte puis approchée.'],
        exemple: { enonce: '∫ de 1 à 3 de (2x + 1) dx.', solution: ['Primitive : F(x) = x² + x.', '[x² + x] de 1 à 3.', 'F(3) − F(1) = (9 + 3) − (1 + 1).', '= 12 − 2 = 10.'] },
        autre: 'Pour vérifier : la calculatrice calcule l\'intégrale directement (fonction int). Pas suffisant comme justification, mais parfait pour contrôler ton résultat.',
        atoi: { q: '∫ de 0 à 2 de 3x² dx ?', rep: 8, tol: 0.01, e: '[x³] de 0 à 2 = 8.' },
      },
      {
        titre: 'Calculer une aire',
        quand: '« Aire du domaine limité par la courbe, l\'axe et les droites x = a, x = b » ou entre deux courbes.',
        etapes: ['Étudier le signe de f (ou de f − g).', 'f ≥ 0 : aire = ∫f ; f ≤ 0 : aire = ∫(−f) ; entre courbes : ∫(haut − bas).', 'Calculer avec une primitive.', 'Convertir en cm² si l\'énoncé donne les unités.'],
        exemple: { enonce: 'Aire entre la courbe de f(x) = x² et l\'axe sur [0 ; 3], avec 1 unité = 2 cm.', solution: ['x² ≥ 0 sur [0 ; 3].', 'Aire = ∫ de 0 à 3 de x² dx = [x³/3] = 9 u.a.', '1 u.a. = 2 × 2 = 4 cm².', 'Aire = 36 cm².'] },
        autre: 'Si f change de signe, découpe avec Chasles en deux intégrales et additionne les aires (en valeur positive).',
        atoi: { q: 'Aire (u.a.) entre y = x et y = x² sur [0 ; 1], arrondie à 0,01 ?', rep: 0.17, tol: 0.01, e: '∫(x − x²) = 1/2 − 1/3 = 1/6.' },
      },
      {
        titre: 'Valeur moyenne',
        quand: '« Calculer la valeur moyenne de f sur [a ; b] ».',
        etapes: ['Écrire la formule μ = 1/(b − a) × ∫ de a à b de f.', 'Calculer l\'intégrale.', 'Diviser par la longueur b − a.', 'Interpréter (température moyenne, vitesse moyenne…).'],
        exemple: { enonce: 'f(x) = 2x² − 5 sur [3 ; 5].', solution: ['μ = 1/2 × ∫ de 3 à 5 de (2x² − 5) dx.', 'Primitive : 2x³/3 − 5x.', 'F(5) − F(3) = (250/3 − 25) − (18 − 15) = 166/3.', 'μ = 166/6 = 83/3 ≈ 27,7.'] },
        autre: 'Interprétation graphique : μ est la hauteur du rectangle de base [a ; b] qui a la même aire que le domaine sous la courbe.',
        atoi: { q: 'Valeur moyenne de f(x) = 2x sur [0 ; 4] ?', rep: 4, tol: 0.01, e: '1/4 × [x²] de 0 à 4 = 16/4 = 4.' },
      },
    ],
  },
  'maths-denombrement': {
    intro: 'Le dénombrement sert surtout dans les probabilités (loi binomiale). L\'essentiel : savoir quelle formule choisir.',
    prerequis: [
      { q: '5 × 4 × 3 = ?', rep: 60, tol: 0.01, e: '5 × 4 = 20, 20 × 3 = 60.', rappel: 'Calcule de gauche à droite et simplifie les fractions avant de multiplier.' },
      { q: 'Avec 3 pantalons et 4 t-shirts, combien de tenues ?', rep: 12, tol: 0.01, e: '3 × 4 = 12 (arbre).', rappel: 'Arbre de choix : on multiplie les nombres de branches à chaque niveau.' },
    ],
    methodes: [
      {
        titre: 'Choisir la bonne formule',
        quand: 'Toute question « combien de… ».',
        etapes: ['Faire un schéma (cases à remplir).', 'L\'ordre compte-t-il ? (postes différents, tirages successifs)', 'Répétitions permises ? (avec remise)', 'Ordre + répétitions : nᵏ ; ordre sans répétition : n(n−1)… ; sans ordre : (n k).'],
        exemple: { enonce: 'Combien de façons de choisir un capitaine et un vice-capitaine parmi 11 joueurs ?', solution: ['Deux cases : capitaine, vice-capitaine.', 'Postes différents : l\'ordre compte.', 'La même personne ne peut pas avoir les deux postes : pas de répétition.', '11 × 10 = 110.'] },
        autre: 'Tu peux aussi raisonner avec un arbre : 11 branches pour le capitaine, puis 10 pour le vice-capitaine. C\'est le principe multiplicatif.',
        atoi: { q: 'Combien de groupes de 3 élèves parmi 6 ?', rep: 20, tol: 0.01, e: 'Sans ordre : (6 3) = 6 × 5 × 4 / 6 = 20.' },
      },
      {
        titre: 'Compter avec « et » / « au moins »',
        quand: '« exactement 2 filles et 2 garçons », « au moins un ».',
        etapes: ['« Exactement » : découper en choix indépendants.', 'Multiplier les nombres de choix (principe multiplicatif).', '« Au moins un » : calculer le total puis le contraire « aucun ».', 'Total − aucun.'],
        exemple: { enonce: 'Groupe de 3 parmi 5 filles et 4 garçons, avec au moins un garçon.', solution: ['Total : (9 3) = 84.', 'Aucun garçon = 3 filles : (5 3) = 10.', 'Au moins un garçon : 84 − 10.', '= 74.'] },
        autre: 'On peut aussi additionner les cas 1, 2 ou 3 garçons : (4 1)(5 2) + (4 2)(5 1) + (4 3) = 40 + 30 + 4 = 74. Plus long, même résultat.',
        atoi: { q: '2 filles parmi 5 ET 1 garçon parmi 4 : combien de groupes ?', rep: 40, tol: 0.01, e: '(5 2) × 4 = 10 × 4 = 40.' },
      },
    ],
  },
  'maths-espace': {
    intro: 'La géométrie dans l\'espace est un exercice entier du bac. Commence presque toujours par des coordonnées dans un cube.',
    prerequis: [
      { q: 'A(1 ; 3) et B(4 ; 7) dans le plan. Coordonnées de AB ?', o: ['(3 ; 4)', '(5 ; 10)', '(−3 ; −4)'], a: 0, e: 'xB − xA = 3 et yB − yA = 4.', rappel: 'AB a pour coordonnées (xB − xA ; yB − yA) : « arrivée moins départ ».' },
      { q: 'u(2 ; 6) et v(1 ; 3) sont-ils colinéaires ?', o: ['oui', 'non'], a: 0, e: 'u = 2v.', rappel: 'Colinéaires : coordonnées proportionnelles (en 2D : xy\' − x\'y = 0).' },
    ],
    methodes: [
      {
        titre: 'Placer des coordonnées dans un cube',
        quand: '« On se place dans le repère (A ; AB, AD, AE) ».',
        etapes: ['A est l\'origine (0 ; 0 ; 0).', 'B, D, E ont un seul 1 : B(1;0;0), D(0;1;0), E(0;0;1).', 'Les autres s\'additionnent : C = B + D (1;1;0), F(1;0;1), H(0;1;1), G(1;1;1).', 'Milieux : moyenne des coordonnées.'],
        exemple: { enonce: 'Coordonnées du milieu I de [FG].', solution: ['F(1 ; 0 ; 1).', 'G(1 ; 1 ; 1).', 'I = ((1+1)/2 ; (0+1)/2 ; (1+1)/2).', 'I(1 ; 0,5 ; 1).'] },
        autre: 'Tu peux aussi écrire AI = AB + ½AD + AE en suivant les arêtes : les coefficients donnent directement les coordonnées.',
        atoi: { q: 'Cote du point G dans le repère (A ; AB, AD, AE) ?', rep: 1, tol: 0.01, e: 'G(1 ; 1 ; 1).' },
      },
      {
        titre: 'Montrer que des points sont alignés',
        quand: '« A, B, C sont-ils alignés ? », « (AB) et (CD) sont-elles parallèles ? ».',
        etapes: ['Calculer AB et AC (ou AB et CD).', 'Chercher k tel que AC = k × AB coordonnée par coordonnée.', 'Même k pour les 3 coordonnées : colinéaires.', 'Conclure : alignés (point commun A) ou parallèles.'],
        exemple: { enonce: 'A(1;0;2), B(2;1;0), C(4;3;−4).', solution: ['AB(1 ; 1 ; −2), AC(3 ; 3 ; −6).', '3/1 = 3, 3/1 = 3, −6/−2 = 3.', 'AC = 3AB : colinéaires.', 'A, B, C alignés.'] },
        autre: 'Si une coordonnée vaut 0 dans un vecteur, elle doit valoir 0 dans l\'autre : vérifie-le avant de diviser.',
        atoi: { q: 'u(2 ; −1 ; 3), v(6 ; −3 ; k). Pour quelle valeur de k sont-ils colinéaires ?', rep: 9, tol: 0.01, e: 'v = 3u, donc k = 9.' },
      },
      {
        titre: 'Montrer que trois vecteurs sont coplanaires',
        quand: '« Les vecteurs u, v, w sont-ils coplanaires ? », « A, B, C, D sont-ils coplanaires ? ».',
        etapes: ['Vérifier que u et v ne sont pas colinéaires.', 'Écrire w = xu + yv coordonnée par coordonnée (3 équations).', 'Résoudre avec 2 équations (trouver x et y).', 'Vérifier la 3e : si elle marche, coplanaires ; sinon, non.'],
        exemple: { enonce: 'u(1;0;1), v(0;1;1), w(2;3;5).', solution: ['u, v non colinéaires (0 en face de 1).', '1re coordonnée : 2 = x ; 2e : 3 = y.', '3e : x + y = 5 ? 2 + 3 = 5. Oui.', 'w = 2u + 3v : coplanaires.'] },
        autre: 'Plus tard (chapitre 11), tu pourras aussi utiliser un vecteur normal au plan : w est coplanaire si son produit scalaire avec ce vecteur est nul.',
        atoi: { q: 'u(1;0;0), v(0;1;0), w(2;5;c). Pour quelle valeur de c sont-ils coplanaires ?', rep: 0, tol: 0.01, e: 'xu + yv a une cote nulle : c = 0.' },
      },
    ],
  },
  'maths-orthogonalite': {
    intro: 'Dans l\'exercice de géométrie du bac, presque tout passe par le produit scalaire en coordonnées. Ces 3 méthodes reviennent chaque année.',
    prerequis: [
      { q: '√(4 + 4 + 1) = ?', rep: 3, tol: 0.01, e: '√9 = 3.', rappel: 'Une longueur : on additionne les carrés des écarts, puis on prend la racine.' },
      { q: '2 × (−1) + 3 × 2 = ?', rep: 4, tol: 0.01, e: '−2 + 6 = 4.', rappel: 'Attention aux signes : moins par plus donne moins.' },
    ],
    methodes: [
      {
        titre: 'Montrer que deux vecteurs (ou droites) sont orthogonaux',
        quand: '« Montrer que (AB) et (CD) sont orthogonales », « le triangle est-il rectangle ? ».',
        etapes: ['Calculer les coordonnées des deux vecteurs.', 'Calculer xx\' + yy\' + zz\' (repère orthonormé).', 'Résultat 0 : orthogonaux.', 'Conclure avec les bons mots (orthogonales ; perpendiculaires seulement si sécantes).'],
        exemple: { enonce: 'A(1;0;0), B(0;1;0), C(0;0;1), D(1;1;1). (AB) et (CD) orthogonales ?', solution: ['AB(−1 ; 1 ; 0), CD(1 ; 1 ; 0).', 'AB · CD = −1 + 1 + 0.', '= 0.', 'Les droites (AB) et (CD) sont orthogonales.'] },
        autre: 'Sans coordonnées : on peut utiliser une figure (cube) et le théorème « orthogonale à un plan ⇒ orthogonale à toutes ses droites ».',
        atoi: { q: 'u(2 ; −1 ; 3) et v(1 ; 5 ; k) sont orthogonaux pour k = ?', rep: 1, tol: 0.01, e: '2 − 5 + 3k = 0, donc k = 1.' },
      },
      {
        titre: 'Montrer qu\'un vecteur est normal à un plan',
        quand: '« Montrer que n est un vecteur normal au plan (ABC) ».',
        etapes: ['Calculer AB et AC.', 'Vérifier qu\'ils ne sont pas colinéaires.', 'Calculer n · AB et n · AC : les deux doivent être nuls.', 'Conclure : n non nul, orthogonal à deux vecteurs non colinéaires du plan.'],
        exemple: { enonce: 'A(1;0;0), B(0;2;0), C(0;0;2), n(2;1;1).', solution: ['AB(−1 ; 2 ; 0), AC(−1 ; 0 ; 2).', 'Non colinéaires (2 face à 0).', 'n · AB = −2 + 2 = 0 ; n · AC = −2 + 2 = 0.', 'n est normal au plan (ABC).'] },
        autre: 'Si le vecteur normal n\'est pas donné, on pose n(a ; b ; c), on écrit les deux produits scalaires nuls et on fixe une valeur (par exemple c = 1).',
        atoi: { q: 'n(1 ; 1 ; c) est orthogonal à AB(1 ; −2 ; 1). Que vaut c ?', rep: 1, tol: 0.01, e: '1 − 2 + c = 0.' },
      },
      {
        titre: 'Distance d\'un point à un plan',
        quand: '« Calculer la distance du point D au plan 𝒫 ».',
        etapes: ['Prendre un point B du plan et un vecteur normal n.', 'Calculer DB · n.', 'Calculer ||n||.', 'Distance = |DB · n| / ||n||.'],
        exemple: { enonce: 'Distance de O(0;0;0) au plan (ABC) ci-dessus.', solution: ['B = A(1 ; 0 ; 0), n(2 ; 1 ; 1).', 'OA · n = 2.', '||n|| = √6.', 'Distance = 2/√6 = √6/3 ≈ 0,82.'] },
        autre: 'Méthode souvent demandée au bac : trouver le projeté H (chapitre 12 : droite passant par le point et dirigée par n, intersection avec le plan), puis calculer la longueur DH. Les deux donnent le même résultat.',
        atoi: { q: 'DB · n = −12 et ||n|| = 4 : distance ?', rep: 3, tol: 0.01, e: '|−12| / 4 = 3.' },
      },
    ],
  },
  'maths-plans': {
    intro: 'C\'est la suite de questions la plus fréquente en géométrie au bac : équation de plan, droite paramétrique, intersection, distance.',
    prerequis: [
      { q: 'Résous 22 + 11t = 0. t = ?', rep: -2, tol: 0.01, e: '11t = −22.', rappel: 'Équation du 1er degré : on isole t.' },
      { q: 'Si x = 4 + t et t = −2, x = ?', rep: 2, tol: 0.01, e: '4 − 2 = 2.', rappel: 'On remplace t par sa valeur, avec des parenthèses si t est négatif.' },
    ],
    methodes: [
      {
        titre: 'Équation cartésienne d\'un plan',
        quand: '« En déduire une équation cartésienne du plan ».',
        etapes: ['Prendre le vecteur normal n(a ; b ; c).', 'Écrire ax + by + cz + d = 0.', 'Remplacer par un point du plan pour trouver d.', 'Vérifier avec un autre point du plan.'],
        exemple: { enonce: 'Plan par A(1;2;0) de vecteur normal n(1;1;3).', solution: ['x + y + 3z + d = 0.', 'A : 1 + 2 + 0 + d = 0.', 'd = −3.', 'x + y + 3z − 3 = 0 ; avec C(0;0;1) : 0 + 0 + 3 − 3 = 0, ça marche.'] },
        autre: 'Autre façon : écrire AM · n = 0 avec M(x ; y ; z) : (x − 1) + (y − 2) + 3z = 0, puis développer. Même résultat.',
        atoi: { q: 'Plan de normal n(2 ; −1 ; 1) passant par (1 ; 1 ; 1) : d = ?', rep: -2, tol: 0.01, e: '2 − 1 + 1 + d = 0.' },
      },
      {
        titre: 'Représentation paramétrique d\'une droite',
        quand: '« Donner une représentation paramétrique de la droite passant par D et orthogonale au plan ».',
        etapes: ['Un point : D(xD ; yD ; zD).', 'Un vecteur directeur : ici le vecteur normal n du plan.', 'Écrire x = xD + at, y = yD + bt, z = zD + ct.', 'Préciser « t réel ».'],
        exemple: { enonce: 'Droite par D(4;3;6) orthogonale au plan x + y + 3z − 3 = 0.', solution: ['Point D(4 ; 3 ; 6).', 'Vecteur directeur n(1 ; 1 ; 3).', 'x = 4 + t, y = 3 + t, z = 6 + 3t.', 't réel.'] },
        autre: 'Pour la droite (AB), le vecteur directeur est AB et le point est A (ou B : on obtient une autre représentation, tout aussi juste).',
        atoi: { q: 'Droite par (1 ; 0 ; 2) dirigée par (3 ; −1 ; 1) : pour t = 1, z = ?', rep: 3, tol: 0.01, e: 'z = 2 + t = 3.' },
      },
      {
        titre: 'Intersection d\'une droite et d\'un plan (projeté orthogonal)',
        quand: '« Déterminer les coordonnées du point d\'intersection », « du projeté orthogonal H ».',
        etapes: ['Remplacer x, y, z de la droite dans l\'équation du plan.', 'Résoudre l\'équation en t.', 'Remplacer t dans la représentation paramétrique.', 'Vérifier que le point vérifie l\'équation du plan.'],
        exemple: { enonce: 'x = 4 + t, y = 3 + t, z = 6 + 3t et x + y + 3z − 3 = 0.', solution: ['(4 + t) + (3 + t) + 3(6 + 3t) − 3 = 0.', '22 + 11t = 0, t = −2.', 'H(2 ; 1 ; 0).', '2 + 1 + 0 − 3 = 0 : H est bien dans le plan.'] },
        autre: 'On peut vérifier à la calculatrice ou avec GeoGebra 3D (commande Intersection). Au bac, seul le calcul compte, mais la vérification évite les erreurs de signe.',
        atoi: { q: 'x = t, y = t, z = t et x + y + z − 6 = 0 : t = ?', rep: 2, tol: 0.01, e: '3t = 6.' },
      },
    ],
  },
  'maths-binomiale': {
    intro: 'La loi binomiale tombe presque à chaque bac. Ces 3 méthodes rapportent l\'essentiel des points de l\'exercice de probabilités.',
    prerequis: [
      { q: 'Dans un arbre, P(A) = 0,4 puis P(B) = 0,5 sur la branche suivante. Probabilité du chemin A puis B ?', rep: 0.2, tol: 0.001, e: '0,4 × 0,5.', rappel: 'On multiplie les probabilités le long d\'un chemin, on additionne les chemins.' },
      { q: 'P(A) = 0,3. P(Ā) = ?', rep: 0.7, tol: 0.001, e: '1 − 0,3.', rappel: 'Événement contraire : P(Ā) = 1 − P(A).' },
    ],
    methodes: [
      {
        titre: 'Justifier une loi binomiale',
        quand: '« Justifier que X suit une loi binomiale dont on précisera les paramètres ».',
        etapes: ['Nommer le succès et donner p.', 'Dire que l\'épreuve n\'a que deux issues.', 'Dire qu\'elle est répétée n fois de façon identique et indépendante (avec remise, ou population très grande).', 'X compte les succès : X ~ ℬ(n ; p).'],
        exemple: { enonce: 'On interroge 40 élèves au hasard ; 15 % font du sport en club. X = nombre de sportifs.', solution: ['Succès : « l\'élève fait du sport en club », p = 0,15.', 'Deux issues : oui ou non.', '40 répétitions identiques et indépendantes (choix au hasard dans une grande population).', 'X compte les succès : X ~ ℬ(40 ; 0,15).'] },
        autre: 'Certains profs font écrire « schéma de Bernoulli de paramètres n et p » puis « X suit la loi binomiale associée ». C\'est la même justification, en deux phrases.',
        atoi: { q: 'Pour X ~ ℬ(40 ; 0,15), E(X) = ?', rep: 6, tol: 0.01, e: '40 × 0,15 = 6.' },
      },
      {
        titre: 'Calculer P(X = k), P(X ≤ k), P(X ≥ k)',
        quand: '« Calculer la probabilité qu\'exactement / au plus / au moins… ».',
        etapes: ['Traduire en X : exactement 3 → X = 3, au plus 3 → X ≤ 3, au moins 3 → X ≥ 3.', 'X = k : formule (n k)pᵏ(1 − p)ⁿ⁻ᵏ ou binomFdp.', 'X ≤ k : fonction cumulée (binomFRép, binomcdf).', 'X ≥ k : 1 − P(X ≤ k − 1).'],
        exemple: { enonce: 'X ~ ℬ(30 ; 0,2). P(X ≥ 9) ?', solution: ['Au moins 9 : X ≥ 9.', 'X ≥ 9 est le contraire de X ≤ 8.', 'P(X ≤ 8) ≈ 0,871 (calculatrice).', 'P(X ≥ 9) ≈ 1 − 0,871 = 0,129.'] },
        autre: 'Pour P(X = k), la formule à la main est attendue si n est petit ; sinon, la calculatrice suffit, à condition d\'écrire ce qu\'on calcule.',
        atoi: { q: 'X ~ ℬ(3 ; 0,5). P(X = 3) = ?', rep: 0.125, tol: 0.001, e: '0,5³ = 0,125.' },
      },
      {
        titre: 'Au moins un succès et seuil',
        quand: '« Combien faut-il de répétitions pour que la probabilité d\'au moins un succès dépasse 0,99 ? ».',
        etapes: ['P(X ≥ 1) = 1 − (1 − p)ⁿ.', 'Écrire l\'inégalité 1 − (1 − p)ⁿ ≥ seuil.', 'Isoler (1 − p)ⁿ puis appliquer ln.', 'Diviser par ln(1 − p) < 0 : on change le sens. Arrondir à l\'entier supérieur.'],
        exemple: { enonce: 'p = 0,1. Plus petit n tel que P(X ≥ 1) ≥ 0,9 ?', solution: ['1 − 0,9ⁿ ≥ 0,9.', '0,9ⁿ ≤ 0,1.', 'n ln 0,9 ≤ ln 0,1, donc n ≥ ln 0,1 / ln 0,9 ≈ 21,9.', 'n = 22.'] },
        autre: 'Sans ln : tableau de valeurs de 1 − 0,9ⁿ à la calculatrice (n = 21 : 0,891 ; n = 22 : 0,902).',
        atoi: { q: 'p = 0,5. Plus petit n tel que P(X ≥ 1) ≥ 0,99 ?', rep: 7, tol: 0.01, e: '0,5ⁿ ≤ 0,01 : n ≥ 6,64, donc 7.' },
      },
    ],
  },
  'maths-lgn': {
    intro: 'Les questions les plus fréquentes : espérance et variance de aX + b et de sommes, puis une taille d\'échantillon avec l\'inégalité de concentration.',
    prerequis: [
      { q: 'Si V(X) = 3, que vaut (−2)² × 3 ?', rep: 12, tol: 0.01, e: '4 × 3.', rappel: 'Un carré est toujours positif : (−2)² = 4.' },
      { q: 'Résous 0,25 / (0,01n) ≤ 0,05. Plus petit n ?', rep: 500, tol: 0.5, e: '25/n ≤ 0,05, donc n ≥ 500.', rappel: 'Avec n > 0, on peut multiplier par n sans changer le sens.' },
    ],
    methodes: [
      {
        titre: 'Espérance et variance de aX + b',
        quand: '« Le gain est G = aX + b. Calculer E(G) et V(G) ».',
        etapes: ['Écrire G en fonction de X.', 'E(G) = aE(X) + b.', 'V(G) = a²V(X) (le b disparaît).', 'Interpréter (jeu favorable si E(G) > 0).'],
        exemple: { enonce: 'X ~ ℬ(10 ; 0,4), G = 3X − 10.', solution: ['E(X) = 4, V(X) = 2,4.', 'E(G) = 3 × 4 − 10 = 2.', 'V(G) = 9 × 2,4 = 21,6.', 'Gain moyen de 2 : jeu favorable.'] },
        autre: 'On peut aussi faire le tableau de la loi de G et calculer E(G) directement : plus long, même résultat.',
        atoi: { q: 'E(X) = 5. E(−2X + 1) = ?', rep: -9, tol: 0.01, e: '−10 + 1.' },
      },
      {
        titre: 'Somme de variables et échantillon',
        quand: '« Calculer l\'espérance et la variance de S = X₁ + … + Xₙ ou de la moyenne Mₙ ».',
        etapes: ['E(S) = somme des espérances (toujours).', 'V(S) = somme des variances si les variables sont indépendantes (le dire !).', 'Échantillon : E(Sₙ) = nE(X), V(Sₙ) = nV(X).', 'Moyenne : E(Mₙ) = E(X), V(Mₙ) = V(X)/n.'],
        exemple: { enonce: '50 variables indépendantes, chacune d\'espérance 2 et de variance 0,5.', solution: ['E(S) = 50 × 2 = 100.', 'Indépendantes : V(S) = 50 × 0,5 = 25.', 'M = S/50 : E(M) = 2.', 'V(M) = 0,5/50 = 0,01.'] },
        autre: 'Pour la loi binomiale, on retrouve np et np(1 − p) en voyant X comme une somme de n variables de Bernoulli.',
        atoi: { q: 'V(X) = 4, échantillon de taille 100. V(Mₙ) = ?', rep: 0.04, tol: 0.001, e: '4/100.' },
      },
      {
        titre: 'Taille d\'échantillon (inégalité de concentration)',
        quand: '« Déterminer n pour que P(|Mₙ − μ| ≥ t) ≤ α ».',
        etapes: ['Écrire P(|Mₙ − μ| ≥ t) ≤ V/(nt²).', 'Imposer V/(nt²) ≤ α.', 'Résoudre : n ≥ V/(αt²).', 'Prendre le premier entier qui convient.'],
        exemple: { enonce: 'V = 0,25, t = 0,1, α = 0,05.', solution: ['P(|Mₙ − μ| ≥ 0,1) ≤ 0,25/(0,01n) = 25/n.', '25/n ≤ 0,05.', 'n ≥ 500.', 'Au moins 500 répétitions.'] },
        autre: 'Si p est inconnu dans un cas binomial, on utilise p(1 − p) ≤ 1/4 : c\'est le cas le plus défavorable.',
        atoi: { q: 'V = 1, t = 0,5, α = 0,1 : n minimal ?', rep: 40, tol: 0.01, e: '1/(0,1 × 0,25) = 40.' },
      },
    ],
  },
};
