// =====================================================================
// Exercices guidés « type bac » : l'élève résout un vrai exercice question par question.
// Pour chaque question : il cherche, tape son résultat (vérifié tout de suite), peut
// demander jusqu'à 2 indices (qui coûtent des points), puis voit une rédaction modèle.
// Exercices originaux (inspirés du format des annales, pas recopiés).
// Champs : titre, theme, duree (min), points, enonce (html), notions[],
// questions[{ q (html), temps, points, verif:{type:'num', rep, tol} | {type:'qcm', o, a},
//             indices:[..2], redaction (html), piege? }]
// =====================================================================
const v = (s) => `<span style="text-decoration:overline">${s}</span>`;

export const GUIDES = {
  'maths-plans': [{
    titre: 'Dans un cube : plan, droite orthogonale et distance',
    duree: 50, points: 5,
    enonce: `<p>ABCDEFGH est un cube d'arête 1. K est le milieu de [BC]. On se place dans le repère orthonormé (A ; ${v('AB')}, ${v('AD')}, ${v('AE')}).</p>`,
    notions: ['coordonnées dans un cube', 'produit scalaire', 'vecteur normal', 'équation cartésienne', 'représentation paramétrique', 'distance point-plan'],
    questions: [
      { q: 'Donner les coordonnées de E, G et K. <b>Quelle est l\'ordonnée de K ?</b>', temps: 5, points: 0.5,
        verif: { type: 'num', rep: 0.5, tol: 0.001 },
        indices: ['B(1 ; 0 ; 0) et C(1 ; 1 ; 0). K est le milieu de [BC].', 'Milieu : on fait la moyenne des coordonnées, ((1+1)/2 ; (0+1)/2 ; (0+0)/2).'],
        redaction: 'E(0 ; 0 ; 1), G(1 ; 1 ; 1). K milieu de [BC] avec B(1 ; 0 ; 0) et C(1 ; 1 ; 0) : <b>K(1 ; 0,5 ; 0)</b>.' },
      { q: 'Montrer que n(2 ; −2 ; 1) est normal au plan (EGK). <b>Combien vaut n · EK ?</b>', temps: 10, points: 1,
        verif: { type: 'num', rep: 0, tol: 0.001 },
        indices: ['Calcule d\'abord EG et EK (arrivée moins départ).', 'EK(1 ; 0,5 ; −1). n · EK = 2 × 1 + (−2) × 0,5 + 1 × (−1).'],
        redaction: `${v('EG')}(1 ; 1 ; 0) et ${v('EK')}(1 ; 0,5 ; −1) ne sont pas colinéaires (0 face à −1).<br>n · ${v('EG')} = 2 − 2 + 0 = 0 et n · ${v('EK')} = 2 − 1 − 1 = 0.<br>n est non nul et orthogonal à deux vecteurs non colinéaires du plan : <b>n est normal à (EGK)</b>.`,
        piege: 'Ne pas oublier de dire que les deux vecteurs ne sont pas colinéaires.' },
      { q: 'En déduire une équation cartésienne du plan (EGK) sous la forme 2x − 2y + z + d = 0. <b>Que vaut d ?</b>', temps: 7, points: 1,
        verif: { type: 'num', rep: -1, tol: 0.001 },
        indices: ['Le plan passe par E : ses coordonnées vérifient l\'équation.', 'E(0 ; 0 ; 1) : 2 × 0 − 2 × 0 + 1 + d = 0.'],
        redaction: 'Le plan a une équation 2x − 2y + z + d = 0. E ∈ (EGK) : 0 − 0 + 1 + d = 0, donc d = −1.<br><b>(EGK) : 2x − 2y + z − 1 = 0.</b> (Vérification avec G : 2 − 2 + 1 − 1 = 0.)' },
      { q: 'Donner une représentation paramétrique de la droite Δ passant par A et orthogonale à (EGK). <b>Pour t = 1, quelle est la cote z du point obtenu ?</b>', temps: 6, points: 0.5,
        verif: { type: 'num', rep: 1, tol: 0.001 },
        indices: ['Δ est orthogonale au plan : elle est dirigée par le vecteur normal n.', 'A(0 ; 0 ; 0) et n(2 ; −2 ; 1) : x = 2t, y = −2t, z = t.'],
        redaction: 'Δ est orthogonale à (EGK), donc dirigée par n(2 ; −2 ; 1). Elle passe par A(0 ; 0 ; 0) :<br><b>x = 2t, y = −2t, z = t (t ∈ ℝ).</b>' },
      { q: 'Déterminer les coordonnées du point H, intersection de Δ et de (EGK). <b>Quelle est la valeur de t ? (fraction acceptée en décimal, ex. 0,111)</b>', temps: 12, points: 1,
        verif: { type: 'num', rep: 1 / 9, tol: 0.002 },
        indices: ['Remplace x, y, z de Δ dans l\'équation du plan.', '2(2t) − 2(−2t) + t − 1 = 0, soit 9t − 1 = 0.'],
        redaction: 'On remplace : 2(2t) − 2(−2t) + t − 1 = 0, soit 9t = 1, t = 1/9.<br><b>H(2/9 ; −2/9 ; 1/9)</b>. (Vérification : 4/9 + 4/9 + 1/9 − 1 = 0.)',
        piege: 'Attention au signe : −2 × (−2t) = +4t.' },
      { q: 'En déduire la distance du point A au plan (EGK). <b>Valeur décimale ?</b>', temps: 10, points: 1,
        verif: { type: 'num', rep: 1 / 3, tol: 0.005 },
        indices: ['H est le projeté orthogonal de A sur le plan : la distance est AH.', 'AH = √((2/9)² + (2/9)² + (1/9)²) = √(9/81).'],
        redaction: `H est le projeté orthogonal de A sur (EGK) (Δ est orthogonale au plan et passe par A).<br>AH = √(4/81 + 4/81 + 1/81) = √(9/81) = <b>1/3</b>.<br>(Autre méthode : |${v('AE')} · n| / ||n|| = 1/3.)` },
    ],
  }],
  'maths-ln': [{
    titre: 'Étude d\'une fonction avec le logarithme',
    duree: 55, points: 5,
    enonce: '<p>On considère la fonction f définie sur ]0 ; +∞[ par f(x) = (1 + ln x) / x, et 𝒞 sa courbe représentative dans un repère orthonormé.</p>',
    notions: ['propriétés de ln', 'limites et croissances comparées', 'dérivée d\'un quotient', 'tableau de variations', 'tangente'],
    questions: [
      { q: 'Résoudre f(x) = 0. <b>Valeur décimale de la solution (à 0,001 près) ?</b>', temps: 6, points: 0.5,
        verif: { type: 'num', rep: Math.exp(-1), tol: 0.002 },
        indices: ['x > 0, donc f(x) = 0 ⇔ 1 + ln x = 0.', 'ln x = −1 ⇔ x = e⁻¹.'],
        redaction: 'Pour x > 0, f(x) = 0 ⇔ 1 + ln x = 0 ⇔ ln x = −1 ⇔ <b>x = e⁻¹ = 1/e ≈ 0,368</b>. 𝒞 coupe l\'axe des abscisses au point (1/e ; 0).' },
      { q: 'Déterminer la limite de f en 0 (par valeurs supérieures).', temps: 6, points: 0.5,
        verif: { type: 'qcm', o: ['−∞', '+∞', '0', '1'], a: 0 },
        indices: ['Que deviennent 1 + ln x et 1/x quand x tend vers 0 ?', '1 + ln x → −∞ et 1/x → +∞ : produit d\'un « −∞ » par un « +∞ ».'],
        redaction: 'lim (1 + ln x) = −∞ en 0 et lim 1/x = +∞ en 0⁺. Par produit, <b>lim f(x) = −∞</b> : la droite x = 0 est asymptote verticale.' },
      { q: 'Déterminer la limite de f en +∞.', temps: 6, points: 0.5,
        verif: { type: 'qcm', o: ['0', '+∞', '1', '−∞'], a: 0 },
        indices: ['Sépare : f(x) = 1/x + ln x / x.', 'Croissances comparées : ln x / x → 0 en +∞.'],
        redaction: 'f(x) = 1/x + ln(x)/x. lim 1/x = 0 et, par croissances comparées, lim ln(x)/x = 0. <b>lim f(x) = 0</b> : l\'axe des abscisses est asymptote en +∞.',
        piege: 'Forme ∞/∞ : il ne faut pas conclure directement, on découpe la fraction.' },
      { q: 'Montrer que f\'(x) = −ln(x) / x². <b>Combien vaut f\'(e) ? (décimal à 0,001 près)</b>', temps: 12, points: 1.5,
        verif: { type: 'num', rep: -1 / (Math.E * Math.E), tol: 0.002 },
        indices: ['Quotient u/v avec u = 1 + ln x (u\' = 1/x) et v = x (v\' = 1).', '(u\'v − uv\')/v² = ((1/x) × x − (1 + ln x)) / x² = (1 − 1 − ln x)/x².'],
        redaction: 'u(x) = 1 + ln x, u\'(x) = 1/x ; v(x) = x, v\'(x) = 1.<br>f\'(x) = ((1/x) × x − (1 + ln x) × 1) / x² = (1 − 1 − ln x)/x² = <b>−ln(x)/x²</b>.<br>f\'(e) = −1/e² ≈ −0,135.' },
      { q: 'Dresser le tableau de variations de f. <b>Quel est le maximum de f ?</b>', temps: 12, points: 1.5,
        verif: { type: 'num', rep: 1, tol: 0.001 },
        indices: ['x² > 0 : f\'(x) a le signe de −ln x.', '−ln x > 0 ⇔ ln x < 0 ⇔ x < 1. Calcule f(1).'],
        redaction: 'x² > 0, donc f\'(x) a le signe de −ln x : positif sur ]0 ; 1], négatif sur [1 ; +∞[.<br>f est croissante sur ]0 ; 1] (de −∞ à 1), puis décroissante sur [1 ; +∞[ (de 1 vers 0).<br><b>Maximum f(1) = (1 + 0)/1 = 1.</b>' },
    ],
  }],
};
