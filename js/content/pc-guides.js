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
};
