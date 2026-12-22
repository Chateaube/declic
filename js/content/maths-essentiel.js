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
};
