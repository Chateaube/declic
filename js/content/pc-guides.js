// Exercices guidés de physique-chimie (originaux, valeurs inventées et réalistes).
const num = (q, rep, tol, indices, redaction, piege, temps = 5, points = 1) => ({ q, temps, points, verif: { type: 'num', rep, tol }, indices, redaction, piege });
const qcm = (q, o, indices, redaction, piege, temps = 4, points = 1) => ({ q, temps, points, verif: { type: 'qcm', o, a: 0 }, indices, redaction, piege });
export const GUIDES_PC = {
  'pc-cinetique': [{
    titre: 'Un médicament qui se dégrade en solution', duree: 30, points: 5,
    enonce: '<p>Une solution contient un principe actif M qui se dégrade lentement. À 25 °C, sa concentration vaut 400 mg/L au départ, 200 mg/L au bout de 6,0 jours et 100 mg/L au bout de 12 jours. La réaction est totale (valeurs inventées).</p>',
    notions: ['temps de demi-réaction', 'ordre 1', 'exponentielle', 'facteurs cinétiques'],
    questions: [
      num('Détermine le temps de demi-réaction. <b>Combien de jours ?</b>', 6, 0.05, ['Cherche quand la moitié de M a disparu.', 'La moitié de 400 est 200.'], '[M] passe de 400 à 200 mg/L en 6,0 jours. La réaction est totale, donc <b>t½ = 6,0 jours</b>.', 'Ce n\'est pas la moitié de la durée totale de l\'expérience.', 3),
      qcm('Ces mesures sont compatibles avec une loi d\'ordre 1. <b>Pourquoi ?</b>', ['La concentration est divisée par deux à chaque durée de 6 jours', 'La concentration perd 200 mg/L tous les 6 jours', 'La concentration augmente'], ['Compare la première période de 6 jours et la deuxième.', 'De 400 à 200, puis de 200 à 100.'], 'De 0 à 6 jours, puis de 6 à 12 jours, la concentration est divisée par deux. La durée est la même pour deux concentrations de départ différentes : <b>c\'est compatible avec une loi d\'ordre 1</b>.', 'Perdre toujours la même quantité donnerait une droite, pas une exponentielle.'),
      num('Calcule la constante de vitesse k. <b>Donne sa valeur en jour⁻¹, avec trois décimales.</b>', 0.1155, 0.002, ['Pour l\'ordre 1 : t½ = ln 2 ÷ k.', 'k = 0,693 ÷ 6,0.'], 'k = ln 2 ÷ t½ = 0,693 ÷ 6,0 ≈ <b>0,116 jour⁻¹</b>.', 'L\'unité est l\'inverse d\'un temps.'),
      num('Quelle est la concentration au bout de 10 jours ? <b>En mg/L, à l\'unité près.</b>', 126, 2, ['[M] = [M]₀ × e^(-kt).', '400 × e^(-0,1155 × 10).'], '[M] = 400 × e^(-0,1155 × 10) = 400 × 0,315 ≈ <b>126 mg/L</b>. C\'est cohérent : entre 200 (6 jours) et 100 (12 jours).', 'Garde k avec assez de chiffres pendant le calcul.'),
      num('Le produit n\'est plus utilisable sous 360 mg/L (90 % du départ). <b>Au bout de combien de jours, à 0,1 près ?</b>', 0.91, 0.06, ['Résous 0,90 = e^(-kt).', 't = -ln(0,90) ÷ k.'], '360 = 400 × e^(-kt), donc e^(-kt) = 0,90 et t = -ln(0,90) ÷ k = 0,105 ÷ 0,1155 ≈ <b>0,9 jour</b>.<br>Au réfrigérateur, la dégradation serait plus lente : la température est un facteur cinétique.', 'ln(0,90) est négatif : n\'oublie pas le signe moins.', 8),
    ] }],
  'pc-rc': [{
    titre: 'Un détecteur de niveau d\'eau', duree: 35, points: 5,
    enonce: '<p>Un capteur est un condensateur dont la capacité augmente quand l\'eau monte entre ses armatures. On le charge à travers R = 1,0 MΩ avec une source E = 5,0 V. Réservoir vide, on mesure un temps caractéristique τ = 0,20 ms (valeurs inventées).</p>',
    notions: ['loi des mailles', 'temps caractéristique', 'capacité', 'capteur capacitif'],
    questions: [
      qcm('<b>Quelle équation vérifie uC pendant la charge ?</b>', ['R × C × duC/dt + uC = E', 'R × C × duC/dt + uC = 0', 'R × duC/dt = C × E'], ['Commence par la loi des mailles : uR + uC = E.', 'uR = R × i et i = C × duC/dt.'], 'uR + uC = E, avec uR = R × i = R × C × duC/dt. Donc <b>R × C × duC/dt + uC = E</b>.', 'Avec 0 à droite, c\'est une décharge.'),
      num('Quelle est la tension uC à t = τ ? <b>En volts, à 0,1 près.</b>', 3.16, 0.06, ['À t = τ, uC = E × (1 - e⁻¹).', '5,0 × 0,63.'], 'uC(τ) = 5,0 × (1 - e⁻¹) = 5,0 × 0,632 ≈ <b>3,2 V</b>.', 'En charge : 63 %. En décharge : 37 %.', 3),
      num('Calcule la capacité du capteur vide. <b>En picofarads.</b>', 200, 2, ['τ = R × C, donc C = τ ÷ R.', '0,20 ms = 2,0 × 10⁻⁴ s et 1,0 MΩ = 1,0 × 10⁶ Ω.'], 'C = τ ÷ R = 2,0 × 10⁻⁴ ÷ 1,0 × 10⁶ = 2,0 × 10⁻¹⁰ F = <b>200 pF</b>.', 'Convertis les millisecondes et les mégaohms.'),
      num('L\'eau monte et la capacité passe à 500 pF. Calcule le nouveau τ. <b>En millisecondes.</b>', 0.5, 0.01, ['τ = R × C.', '1,0 × 10⁶ × 500 × 10⁻¹².'], 'τ = 1,0 × 10⁶ × 5,00 × 10⁻¹⁰ = 5,0 × 10⁻⁴ s = <b>0,50 ms</b>.', '1 pF = 10⁻¹² F.'),
      qcm('<b>Comment l\'appareil sait-il que l\'eau monte ?</b>', ['La charge dure plus longtemps', 'La tension finale est plus grande', 'La résistance diminue'], ['Qu\'est-ce qui a changé : E, R ou C ?', 'Compare 0,20 ms et 0,50 ms.'], 'Quand l\'eau monte, C augmente, donc τ = R × C augmente : <b>la charge est plus lente</b>. En mesurant τ, on retrouve le niveau. La tension finale reste E = 5,0 V.', 'La tension finale ne dépend que de E.'),
    ] }],
  'pc-acide-base': [{
    titre: 'Le lait qui tourne', duree: 25, points: 5,
    enonce: '<p>Le lait frais a un pH de 6,6. À température ambiante, des bactéries transforment son sucre en acide lactique C₃H₆O₃. Le lait caille quand son pH atteint environ 4,6 (ordres de grandeur réalistes).</p>',
    notions: ['couple acide-base', 'pH', 'puissances de 10', 'transfert de H⁺'],
    questions: [
      qcm('<b>Quel est le couple de l\'acide lactique ?</b>', ['C₃H₆O₃ / C₃H₅O₃⁻', 'C₃H₅O₃⁻ / C₃H₆O₃', 'C₃H₇O₃⁺ / C₃H₆O₃'], ['L\'acide cède un H⁺.', 'Enlève un H et une charge positive. Écris l\'acide en premier.'], 'L\'acide cède un H⁺ : C₃H₆O₃ = C₃H₅O₃⁻ + H⁺. Le couple est <b>C₃H₆O₃ / C₃H₅O₃⁻</b>.', 'L\'acide s\'écrit toujours à gauche.', 3),
      num('Calcule [H₃O⁺] dans le lait frais. <b>En micromoles par litre, à 0,01 près.</b>', 0.25, 0.012, ['[H₃O⁺] = c° × 10^(-pH).', '10^(-6,6) = 2,5 × 10⁻⁷ mol/L. Et 1 µmol = 10⁻⁶ mol.'], '[H₃O⁺] = 10^(-6,6) = 2,5 × 10⁻⁷ mol/L = <b>0,25 µmol/L</b>.', 'N\'oublie pas le signe moins dans la puissance.'),
      num('Dans un autre lait, [H₃O⁺] = 2,5 × 10⁻⁵ mol/L. <b>Quel est son pH, à 0,1 près ?</b>', 4.6, 0.05, ['pH = - log([H₃O⁺] ÷ c°).', '- log(2,5 × 10⁻⁵).'], 'pH = - log(2,5 × 10⁻⁵) = <b>4,6</b>. Ce lait commence à cailler.', 'Un pH négatif ici signale un signe moins oublié.'),
      num('<b>Par combien [H₃O⁺] a-t-elle été multipliée</b> entre le lait frais (6,6) et le lait caillé (4,6) ?', 100, 2, ['Combien d\'unités de pH de différence ?', 'Chaque unité correspond à un facteur 10.'], 'L\'écart est de 2 unités : 10^(6,6 - 4,6) = 10² = <b>100 fois</b>.', 'Ce n\'est pas « 2 fois plus acide ».', 4),
      qcm('Pour doser l\'acide lactique, on ajoute des ions HO⁻. <b>Quelle est l\'équation ?</b>', ['C₃H₆O₃ + HO⁻ → C₃H₅O₃⁻ + H₂O', 'C₃H₆O₃ + HO⁻ → C₃H₇O₃⁺ + O²⁻', 'C₃H₅O₃⁻ + HO⁻ → C₃H₆O₃ + H₂O'], ['HO⁻ est la base du couple H₂O / HO⁻.', 'L\'acide donne son H⁺ à HO⁻, qui devient H₂O.'], 'L\'acide lactique cède H⁺, HO⁻ le capte : <b>C₃H₆O₃ + HO⁻ → C₃H₅O₃⁻ + H₂O</b>.<br>C\'est ainsi qu\'on contrôle la fraîcheur d\'un lait.', 'Vérifie les atomes et les charges de chaque côté.'),
    ],
  }, {
    titre: 'L\'océan devient moins basique', duree: 30, points: 5,
    enonce: '<p>Une partie du CO₂ que nous rejetons se dissout dans l\'océan. Le pH moyen de l\'eau de surface est passé d\'environ 8,2 avant l\'ère industrielle à environ 8,1 aujourd\'hui. Les coraux fabriquent leur squelette avec des ions carbonate CO₃²⁻.</p>',
    notions: ['couple acide-base', 'pH', 'logarithme', 'transfert de H⁺'],
    questions: [
      qcm('Dans l\'eau, le CO₂ se comporte comme un acide. <b>Quel est son couple ?</b>', ['CO₂, H₂O / HCO₃⁻', 'HCO₃⁻ / CO₂, H₂O', 'CO₂ / C'], ['L\'acide s\'écrit en premier.', 'CO₂ + H₂O = HCO₃⁻ + H⁺.'], 'CO₂ + H₂O = HCO₃⁻ + H⁺ : le couple est <b>CO₂, H₂O / HCO₃⁻</b>.', 'CO₂ n\'a pas de H : c\'est avec l\'eau qu\'il en cède un.', 3),
      num('Calcule [H₃O⁺] pour un pH de 8,1. <b>En nanomoles par litre, à 0,1 près.</b>', 7.94, 0.07, ['[H₃O⁺] = 10^(-8,1) mol/L.', '1 nmol = 10⁻⁹ mol.'], '10^(-8,1) = 7,9 × 10⁻⁹ mol/L = <b>7,9 nmol/L</b>.', 'Une solution basique contient quand même des ions H₃O⁺.'),
      num('De combien [H₃O⁺] a-t-elle augmenté quand le pH est passé de 8,2 à 8,1 ? <b>En %, à l\'unité près.</b>', 26, 1, ['Calcule le rapport des deux concentrations.', '10^(-8,1) ÷ 10^(-8,2) = 10^0,1.'], '10^(-8,1) ÷ 10^(-8,2) = 10^0,1 = 1,26. La concentration a été multipliée par 1,26 : <b>+ 26 %</b>.', 'Une petite baisse de pH cache une forte hausse de [H₃O⁺].'),
      qcm('Le CO₂ dissous réagit avec les ions carbonate. <b>Quelle est l\'équation ?</b>', ['CO₂ + H₂O + CO₃²⁻ → 2 HCO₃⁻', 'CO₂ + CO₃²⁻ → 2 CO₂ + O²⁻', 'HCO₃⁻ + CO₃²⁻ → CO₂ + H₂O'], ['Additionne : CO₂ + H₂O = HCO₃⁻ + H⁺ et CO₃²⁻ + H⁺ = HCO₃⁻.', 'Vérifie les charges : 2- à gauche et à droite.'], 'L\'acide CO₂, H₂O cède un H⁺ à la base CO₃²⁻ : <b>CO₂ + H₂O + CO₃²⁻ → 2 HCO₃⁻</b>.<br>Il reste moins d\'ions carbonate : les coraux et les coquillages construisent plus difficilement leur squelette.', 'Les deux couples donnent la même espèce, HCO₃⁻ : on écrit 2.'),
      num('Si [H₃O⁺] doublait à partir d\'aujourd\'hui, <b>quel serait le pH, à 0,1 près ?</b>', 7.8, 0.05, ['pH = - log(2 × 10^(-8,1)).', 'log(a × b) = log a + log b, et log 2 = 0,30.'], 'pH = - log 2 + 8,1 = 8,1 - 0,3 = <b>7,8</b>. L\'eau resterait basique (plus de 7) : on parle d\'acidification parce que le pH baisse.', 'Doubler la concentration ne divise pas le pH par deux.'),
    ] }],
  'pc-equilibre': [{
    titre: 'Deux acides, deux bases : qui l\'emporte ?', duree: 35, points: 5,
    enonce: '<p>On étudie, à 25 °C, la réaction HCOOH + CH₃COO⁻ ⇌ HCOO⁻ + CH₃COOH, de constante K = 10. Mélange 1, juste après le mélange : [HCOOH] = [CH₃COO⁻] = 0,010 mol/L ; [HCOO⁻] = 0,050 mol/L ; [CH₃COOH] = 0,040 mol/L (valeurs inventées).</p>',
    notions: ['quotient de réaction', 'sens d\'évolution', 'constante d\'équilibre', 'taux d\'avancement'],
    questions: [
      num('<b>Calcule le quotient de réaction initial du mélange 1.</b>', 20, 0.3, ['Produits en haut, réactifs en bas.', '(0,050 × 0,040) ÷ (0,010 × 0,010).'], 'Qr,i = ([HCOO⁻] × [CH₃COOH]) ÷ ([HCOOH] × [CH₃COO⁻]) = 2,0 × 10⁻³ ÷ 1,0 × 10⁻⁴ = <b>20</b>.', 'Qr n\'a pas d\'unité.'),
      qcm('<b>Dans quel sens évolue le mélange 1 ?</b>', ['Dans le sens inverse', 'Dans le sens direct', 'Il est à l\'équilibre'], ['Compare Qr,i et K.', 'Qr doit passer de 20 à 10 : il y a trop de produits.'], 'Qr,i = 20 est plus grand que K = 10. Le système évolue <b>dans le sens inverse</b> : HCOOH et CH₃COO⁻ se reforment.', 'Rédige toujours la comparaison avant de conclure.', 3),
      num('Mélange 2 : seulement HCOOH et CH₃COO⁻, à 10 mmol/L chacun. <b>Quelle est la concentration finale en HCOO⁻ ? En mmol/L, à 0,1 près.</b>', 7.6, 0.1, ['À l\'équilibre : x² ÷ (10 - x)² = 10.', 'Prends la racine carrée : x ÷ (10 - x) = 3,16.'], 'x² ÷ (10 - x)² = 10, donc x ÷ (10 - x) = √10 = 3,16. Alors x = 31,6 - 3,16 x, soit x = 31,6 ÷ 4,16 = <b>7,6 mmol/L</b>.', 'Tout est positif : on garde la racine positive.', 10),
      num('<b>Calcule le taux d\'avancement final du mélange 2, en %.</b>', 76, 1, ['τ = xf ÷ xmax.', 'Si tout réagissait, on aurait 10 mmol/L.'], 'τ = 7,6 ÷ 10 = <b>76 %</b>. La transformation n\'est pas totale.', 'Un taux ne peut pas dépasser 100 %.', 3),
      qcm('À l\'équilibre, on ajoute du HCOOH, sans changer la température. <b>Que se passe-t-il ?</b>', ['Qr diminue, puis le système repart dans le sens direct', 'K augmente', 'Rien : l\'équilibre est définitif'], ['Où est HCOOH dans l\'expression de Qr ?', 'K ne dépend que de la température.'], 'HCOOH est au dénominateur : Qr diminue et devient plus petit que K. Le système <b>repart dans le sens direct</b> jusqu\'à ce que Qr = K à nouveau.', 'On déplace l\'équilibre, pas sa constante.'),
    ] }],
};
