// Exercices guidés de sciences de gestion et numérique, 1re STMG (originaux, entreprises et chiffres inventés).
const num = (q, rep, tol, indices, redaction, piege, temps = 5, points = 1) => ({ q, temps, points, verif: { type: 'num', rep, tol }, indices, redaction, piege });
const qcm = (q, o, indices, redaction, piege, temps = 4, points = 1) => ({ q, temps, points, verif: { type: 'qcm', o, a: 0 }, indices, redaction, piege });
export const GUIDES_SGN = {
  'sgn1-activite': [{
    titre: "Le centre d'appels Miantso", duree: 25, points: 5,
    enonce: "<p>Miantso emploie 20 téléconseillers. En octobre, chacun devait travailler 22 jours. On compte 33 jours d'absence. L'an dernier, le taux d'absentéisme était de 4 %. Dans l'année, 5 personnes sont arrivées et 7 sont parties (effectif de départ : 20). Les salariés se plaignent du bruit et du temps de pause trop court. Chaque jour d'absence coûte 40 000 Ar de remplacement.</p>",
    notions: ["taux d'absentéisme", 'taux de rotation', 'conditions de travail'],
    questions: [
      num("Calcule le nombre total de jours de travail prévus en octobre.", 440, 0, ["Combien de salariés ? Combien de jours chacun ?", "20 × 22."], "20 × 22 = <b>440 jours</b>.", "Ne garde pas 22 : c'est le nombre de jours d'une seule personne.", 2),
      num("Calcule le taux d'absentéisme. <b>En %, à 0,1 près.</b>", 7.5, 0.05, ["Jours d'absence ÷ jours prévus × 100.", "33 ÷ 440 × 100."], "33 ÷ 440 × 100 = <b>7,5 %</b>. Le taux a augmenté de 3,5 points en un an.", "Un écart entre deux pourcentages se dit en points."),
      num("Calcule le taux de rotation. <b>En %.</b>", 30, 0.1, ["Fais la moyenne des arrivées et des départs.", "((5 + 7) ÷ 2) ÷ 20 × 100."], "((5 + 7) ÷ 2) ÷ 20 × 100 = 6 ÷ 20 × 100 = <b>30 %</b>.", "N'oublie pas de diviser par 2."),
      num("Combien ont coûté les remplacements en octobre ? <b>En ariary.</b>", 1320000, 0, ["Un coût par jour, et un nombre de jours.", "33 × 40 000."], "33 × 40 000 = <b>1 320 000 Ar</b>. Les mauvaises conditions de travail ont un coût, même s'il ne se voit pas tout de suite.", "Relis l'unité demandée.", 3),
      qcm("<b>Quelle action s'attaque à la cause ?</b>", ["Isoler les postes du bruit et allonger les pauses", "Retirer une journée de salaire en plus à chaque absent", "Ne plus calculer le taux"], ["Que disent les salariés ?", "Une bonne action répond au problème, pas seulement au chiffre."], "Le bruit (condition matérielle) et les pauses (condition organisationnelle) sont les causes citées : <b>il faut agir sur elles</b>, puis mesurer de nouveau le taux.", "Punir peut faire baisser le chiffre un moment, sans régler le problème."),
    ] }],
  'sgn1-retribution': [{
    titre: "L'atelier de sacs en raphia", duree: 30, points: 5,
    enonce: "<p>Un atelier emploie 5 personnes, payées 600 000 Ar brut par mois. Taux pour l'exercice : cotisations patronales 18 %. S'y ajoutent 160 000 Ar par mois de formation et de tenues pour toute l'équipe. L'atelier produit 1 850 sacs par mois.</p>",
    notions: ['salaire brut', 'coût du travail', 'productivité', 'incitation'],
    questions: [
      num("Calcule le coût mensuel d'un salarié, sans les autres frais. <b>En ariary.</b>", 708000, 0, ["Coût = brut + cotisations patronales.", "600 000 + 18 % de 600 000."], "600 000 × 18 % = 108 000. Coût : 600 000 + 108 000 = <b>708 000 Ar</b>.", "Les cotisations patronales s'ajoutent au brut."),
      num("Calcule le coût total du travail pour l'atelier, avec les autres frais. <b>En ariary.</b>", 3700000, 0, ["Multiplie par le nombre de salariés.", "5 × 708 000, puis ajoute 160 000."], "5 × 708 000 = 3 540 000. Avec les autres frais : 3 540 000 + 160 000 = <b>3 700 000 Ar</b>.", "Les 160 000 Ar concernent toute l'équipe : on ne les multiplie pas."),
      num("Calcule la productivité par salarié. <b>En sacs par mois.</b>", 370, 0, ["Production ÷ nombre de salariés.", "1 850 ÷ 5."], "1 850 ÷ 5 = <b>370 sacs par salarié et par mois</b>.", "Donne toujours l'unité et la période.", 3),
      num("Calcule le coût du travail par sac. <b>En ariary.</b>", 2000, 1, ["Coût total ÷ production.", "3 700 000 ÷ 1 850."], "3 700 000 ÷ 1 850 = <b>2 000 Ar par sac</b>.", "Ce n'est pas le coût complet du sac : il manque le raphia, l'électricité…"),
      qcm("Une prime fait passer le coût total à 4 054 000 Ar et la production à 2 200 sacs. <b>Que devient le coût du travail par sac ?</b>", ["Il baisse, à environ 1 843 Ar", "Il augmente, à environ 2 200 Ar", "Il ne change pas"], ["Refais le même calcul avec les nouveaux chiffres.", "4 054 000 ÷ 2 200."], "4 054 000 ÷ 2 200 ≈ 1 843 Ar : <b>le coût par sac baisse</b>, alors que l'équipe gagne plus. La production a augmenté plus vite que le coût (+ 19 % contre + 10 %).", "Un salaire plus élevé n'augmente pas toujours le coût par produit : tout dépend de la productivité. Il faut aussi vérifier que la qualité reste bonne.", 6),
    ] }],
};
