// Cartes « Vrai ou faux ? » de l'accueil, voie générale. Pour STMG, elles viennent des cas réels.
// [phrase, vrai ?, explication, chapitre lié ou rien]
export const CARTES = {
  generale: [
    ['Le krach de 1929 est la seule cause de la crise.', false, "Il la déclenche. La surproduction et le crédit facile la préparaient."],
    ['Une hausse de 10 % puis une baisse de 10 % ramènent au départ.', false, '100 devient 110, puis 99.'],
    ["En philosophie, un bon devoir donne un seul avis.", false, "Il fait discuter plusieurs idées avant de conclure."],
    ["La méiose divise le nombre de chromosomes par deux.", true, "D'une cellule à 46 chromosomes, elle fait des cellules à 23."],
    ["Une fonction dérivable en un point est continue en ce point.", true, "L'inverse est faux : la valeur absolue est continue en 0, mais pas dérivable."],
    ["Un catalyseur est consommé par la réaction.", false, "Il accélère la réaction et se retrouve intact à la fin."],
    ["Une plante respire aussi la nuit.", true, "Elle respire jour et nuit. La photosynthèse, elle, a besoin de lumière."],
    ["Si la dérivée est positive, la fonction est positive.", false, "Elle est croissante. x − 5 est croissante, et pourtant négative avant 5."],
    ["Hitler a pris le pouvoir par un coup d'État en 1933.", false, "Il est nommé chancelier légalement, puis il détruit la démocratie de l'intérieur."],
    ["Plus le pH est petit, plus la solution est acide.", true, "Un pH de 2 est bien plus acide qu'un pH de 5."],
  ],
  generale1: [
    ["Un nombre au carré n'est jamais négatif.", true, "Pour un nombre réel, moins fois moins donne plus."],
    ["Un discriminant négatif donne deux solutions réelles.", false, "Aucune solution réelle. Il en faut un positif pour en avoir deux."],
    ["Deux événements incompatibles sont toujours indépendants.", false, "S'ils ont chacun une chance d'arriver, l'un empêche l'autre : ils sont liés."],
    ["Les enzymes sont détruites à chaque réaction.", false, "Une enzyme sert de nombreuses fois."],
    ["Une mutation est toujours dangereuse.", false, "Elle peut aussi n'avoir aucun effet, ou être utile."],
    ["La Terre est plus proche du Soleil en été, donc il fait chaud.", false, "Les saisons viennent de l'inclinaison de la Terre."],
    ["Une mole contient toujours le même nombre d'entités.", true, "Environ 6,02 × 10²³, quel que soit le corps."],
    ["La IIIe République commence en 1870.", true, "Elle est proclamée le 4 septembre 1870."],
    ["Le son se propage dans le vide.", false, "Il a besoin de matière pour vibrer. La lumière, elle, traverse le vide."],
    ["Une suite arithmétique ajoute toujours le même nombre.", true, "La géométrique, elle, multiplie toujours par le même nombre."],
  ],
};
