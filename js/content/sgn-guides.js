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
  'sgn1-ajoutee': [{
    titre: "La boulangerie Mofo", duree: 25, points: 5,
    enonce: "<p>Sur un an, la boulangerie Mofo (inventée) vend pour 48 000 000 Ar. Elle achète 18 000 000 Ar de farine, sucre et levure, et dépense 6 000 000 Ar d'électricité, de bois et de transport. Salaires et cotisations : 15 000 000 Ar. Impôts : 2 000 000 Ar. Intérêts : 1 000 000 Ar.</p>",
    notions: ['consommations intermédiaires', 'valeur ajoutée', 'répartition'],
    questions: [
      num("Calcule les consommations intermédiaires. <b>En ariary.</b>", 24000000, 0, ["Ce qui est acheté à d'autres et utilisé pour produire.", "18 000 000 + 6 000 000."], "18 000 000 + 6 000 000 = <b>24 000 000 Ar</b>.", "Les salaires n'en font pas partie."),
      num("Calcule la valeur ajoutée. <b>En ariary.</b>", 24000000, 0, ["Production - consommations intermédiaires.", "48 000 000 - 24 000 000."], "48 000 000 - 24 000 000 = <b>24 000 000 Ar</b>.", "Ne retire pas les salaires : ils sont payés avec la valeur ajoutée."),
      num("Quelle part de la valeur ajoutée va aux salariés ? <b>En %, à 0,1 près.</b>", 62.5, 0.1, ["Part ÷ total × 100.", "15 ÷ 24 × 100."], "15 000 000 ÷ 24 000 000 × 100 = <b>62,5 %</b>.", "Le total est la valeur ajoutée, pas les ventes."),
      num("Combien reste-t-il pour les propriétaires et l'entreprise ? <b>En ariary.</b>", 6000000, 0, ["Retire toutes les autres parts.", "24 - 15 - 2 - 1, en millions."], "24 000 000 - 15 000 000 - 2 000 000 - 1 000 000 = <b>6 000 000 Ar</b>.", "N'oublie ni l'État, ni la banque.", 3),
      qcm("Elle vend aussi des gâteaux décorés, avec presque les mêmes achats. <b>Pourquoi la valeur ajoutée augmente-t-elle ?</b>", ["Le travail ajoute de la valeur aux mêmes matières", "Les impôts diminuent", "Les consommations intermédiaires doublent"], ["Qu'est-ce qui change : les achats ou le prix de vente ?", "Le client paie le savoir-faire."], "Les achats changent peu, mais le produit se vend plus cher : <b>le savoir-faire ajoute de la valeur</b>.", "La VA mesure ce que l'on apporte, pas ce que l'on achète."),
    ] }],
  'sgn1-marge': [{
    titre: "Fixer le prix d'un sac", duree: 25, points: 5,
    enonce: "<p>Un sac demande 12 000 Ar de tissu, 6 000 Ar de travail et 2 000 Ar d'autres charges. L'atelier (inventé) applique un taux de marge de 40 %. TVA : 20 %.</p>",
    notions: ['coût de revient', 'taux de marge', 'taux de marque', 'TVA'],
    questions: [
      num("Calcule le coût de revient d'un sac. <b>En ariary.</b>", 20000, 0, ["Additionne toutes les charges.", "12 000 + 6 000 + 2 000."], "12 000 + 6 000 + 2 000 = <b>20 000 Ar</b>.", "Le travail est une charge : ne l'oublie pas.", 2),
      num("Calcule le prix de vente hors taxes. <b>En ariary.</b>", 28000, 0, ["Marge = 40 % du coût.", "20 000 + 8 000."], "Marge : 20 000 × 40 % = 8 000. Prix HT : <b>28 000 Ar</b>.", "Le taux de marge se calcule sur le coût."),
      num("Calcule le prix TTC. <b>En ariary.</b>", 33600, 0, ["Multiplie par 1,20.", "28 000 × 1,20."], "28 000 × 1,20 = <b>33 600 Ar</b>.", "La TVA s'ajoute au prix HT, pas au coût.", 3),
      num("Calcule le taux de marque. <b>En %, à 0,1 près.</b>", 28.6, 0.1, ["Marge ÷ prix HT × 100.", "8 000 ÷ 28 000 × 100."], "8 000 ÷ 28 000 × 100 = <b>28,6 %</b>.", "Même marge, mais on divise par le prix."),
      num("Un magasin veut le vendre 30 000 Ar TTC. <b>Quelle serait la marge, en ariary ?</b>", 5000, 1, ["Reviens d'abord au prix HT.", "30 000 ÷ 1,20 = 25 000."], "Prix HT : 30 000 ÷ 1,20 = 25 000. Marge : 25 000 - 20 000 = <b>5 000 Ar</b>.", "On divise par 1,20 : enlever 20 % donnerait 24 000, ce qui est faux.", 6),
    ] }],
  'sgn1-performance': [{
    titre: "Un fabricant de savon fait ses comptes", duree: 25, points: 5,
    enonce: "<p>En millions d'ariary (entreprise inventée) : chiffre d'affaires 80 ; ventes totales du marché 400 ; résultat 6 ; capitaux propres 40. L'an dernier : part de marché 18 %. Objectif de résultat : 5. Pour y arriver, l'usine a consommé 30 % d'eau en plus.</p>",
    notions: ['part de marché', 'profitabilité', 'rentabilité', 'performance globale'],
    questions: [
      num("Calcule la part de marché. <b>En %.</b>", 20, 0.05, ["Ventes de l'entreprise ÷ ventes du marché.", "80 ÷ 400 × 100."], "80 ÷ 400 × 100 = <b>20 %</b>, soit 2 points de plus que l'an dernier.", "On dit « 2 points », pas « 2 % »."),
      num("Calcule le taux de profitabilité. <b>En %, à 0,1 près.</b>", 7.5, 0.05, ["Résultat ÷ chiffre d'affaires.", "6 ÷ 80 × 100."], "6 ÷ 80 × 100 = <b>7,5 %</b> : sur 100 Ar de ventes, 7,50 Ar de bénéfice.", "Le diviseur est le chiffre d'affaires."),
      num("Calcule le taux de rentabilité. <b>En %.</b>", 15, 0.05, ["Résultat ÷ capitaux propres.", "6 ÷ 40 × 100."], "6 ÷ 40 × 100 = <b>15 %</b>.", "Le diviseur est l'argent des propriétaires."),
      qcm("<b>L'entreprise a-t-elle été efficace pour son résultat ?</b>", ["Oui : 6 pour un objectif de 5", "Non : elle a consommé trop d'eau", "On ne peut pas savoir"], ["Efficacité : compare à l'objectif.", "L'eau concerne l'efficience et l'environnement."], "6 est supérieur à 5 : <b>l'objectif est atteint, elle est efficace</b>.", "Ne confonds pas efficacité et efficience.", 3),
      qcm("<b>Que conclure sur la performance globale ?</b>", ["Bonne sur le plan économique, fragile sur le plan environnemental", "Excellente partout", "Mauvaise partout"], ["Regarde toutes les dimensions.", "Que penser des 30 % d'eau en plus ?"], "Les chiffres économiques progressent, mais la consommation d'eau augmente fortement : <b>le bilan est contrasté</b>. Il faudrait aussi des données sociales.", "Une bonne conclusion nuance et dit ce qui manque.", 5),
    ] }],
  'sgn1-outils': [{
    titre: "Un stand de jus de fruits", duree: 25, points: 5,
    enonce: "<p>Un verre est vendu 2 000 Ar. Fruits, sucre et gobelet coûtent 800 Ar par verre. L'emplacement, la glacière et l'aide coûtent 900 000 Ar par mois, quoi qu'il arrive. Le stand est ouvert 30 jours (données inventées).</p>",
    notions: ['charges fixes et variables', 'marge sur coût variable', 'seuil de rentabilité'],
    questions: [
      num("Calcule la marge sur coût variable d'un verre. <b>En ariary.</b>", 1200, 0, ["Prix - coût variable.", "2 000 - 800."], "2 000 - 800 = <b>1 200 Ar</b> par verre, pour payer d'abord les charges fixes.", "Ne retire pas les charges fixes ici.", 2),
      num("Calcule le seuil de rentabilité. <b>En verres par mois.</b>", 750, 0, ["Charges fixes ÷ marge unitaire.", "900 000 ÷ 1 200."], "900 000 ÷ 1 200 = <b>750 verres</b>.", "On divise par la marge, pas par le prix."),
      num("À combien de verres par jour cela correspond-il ?", 25, 0, ["Le mois compte 30 jours.", "750 ÷ 30."], "750 ÷ 30 = <b>25 verres par jour</b>. Un objectif par jour est plus facile à suivre.", "Compte seulement les jours d'ouverture.", 2),
      num("Le stand vend 1 000 verres. Calcule le résultat. <b>En ariary.</b>", 300000, 0, ["Marge totale - charges fixes.", "1 000 × 1 200 - 900 000."], "1 000 × 1 200 - 900 000 = <b>300 000 Ar</b> de bénéfice.", "Astuce : 250 verres au-dessus du seuil × 1 200 = 300 000."),
      num("Et si le prix passe à 1 700 Ar, <b>quel est le nouveau seuil, en verres ?</b>", 1000, 0, ["Refais le calcul de la marge.", "1 700 - 800 = 900."], "Marge : 900 Ar. Seuil : 900 000 ÷ 900 = <b>1 000 verres</b>. Une baisse de prix de 15 % oblige à vendre un tiers de verres en plus pour ne rien perdre.", "Une petite baisse de prix peut changer beaucoup le seuil."),
    ] }],
};
