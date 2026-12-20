// Terminale générale — Enseignement scientifique (tronc commun)
// Chapitre « La biodiversité et son évolution », thème « Une histoire du vivant ».
// Rédigé d'après le programme officiel (BO n° 25 du 22 juin 2023) et reformulé à partir des activités
// et exercices de la classe (2024-2025). Données : IPBES (2019), WWF Indice Planète vivante (2024), UICN.

export default {
  id: 'es-biodiversite',
  subject: 'es',
  title: 'La biodiversité et son évolution',
  programme: "Programme d'enseignement scientifique de Terminale générale, thème « Une histoire du vivant » : la biodiversité et son évolution.",
  duree: 'Environ 2 h',
  intro: `<p>Des espèces disparaissent chaque année, d'autres apparaissent depuis des milliards d'années. Vivons-nous une crise exceptionnelle ? Pour répondre, il faut savoir <b>compter le vivant</b> : on ne peut pas recenser tous les poissons d'un lagon ou tous les crapauds d'une forêt. Ce chapitre montre comment la biodiversité a changé au cours du temps, et comment on estime l'effectif d'une population ou la fréquence d'un caractère à partir d'un échantillon.</p>`,
  sections: [
    {
      t: 'La biodiversité change au cours du temps',
      html: `<p>La <b>biodiversité</b> se décrit à trois niveaux : la diversité des <b>écosystèmes</b>, celle des <b>espèces</b>, et la diversité <b>génétique</b> au sein d'une espèce.</p>
<p>Toutes les espèces actuelles descendent d'un ancêtre commun, <b>LUCA</b>, qui aurait vécu il y a 3,3 à 4,2 milliards d'années. Depuis, le nombre d'espèces a globalement augmenté, mais pas de façon régulière : il a chuté brutalement à plusieurs reprises.</p>
<p class="def">Une <b>crise biologique</b> (extinction de masse) est une disparition <b>rapide</b> (quelques millions d'années au plus), <b>mondiale</b> et <b>massive</b> d'espèces.</p>
<div class="tbl"><table><thead><tr><th>Crise</th><th>Âge</th><th>Ce qu'il faut retenir</th></tr></thead><tbody>
<tr><td>Fin de l'Ordovicien</td><td>≈ −445 Ma</td><td>Grande partie de la faune marine</td></tr>
<tr><td>Fin du Dévonien</td><td>≈ −372 Ma</td><td>Disparition de nombreux récifs</td></tr>
<tr><td>Permien-Trias</td><td>≈ −252 Ma</td><td>La plus grave : environ 95 % des espèces marines ; volcanisme géant en Sibérie</td></tr>
<tr><td>Trias-Jurassique</td><td>≈ −201 Ma</td><td>Volcanisme lié à l'ouverture de l'Atlantique</td></tr>
<tr><td>Crétacé-Paléogène</td><td>≈ −66 Ma</td><td>Environ 75 % des espèces, dont les dinosaures non aviens ; météorite et volcanisme</td></tr></tbody></table></div>
<p>Après chaque crise, les groupes survivants se <b>diversifient</b> rapidement en occupant les milieux libérés : par exemple les mammifères après −66 Ma.</p>`,
      autrement: "La biodiversité, c'est comme une forêt qui pousse depuis des milliards d'années, avec cinq grands incendies. Après chaque incendie, de nouvelles espèces repoussent et occupent la place libre.",
    },
    {
      t: 'Une sixième crise en cours ?',
      html: `<p>Plusieurs indicateurs montrent un déclin actuel rapide de la biodiversité :</p>
<ul><li>environ <b>1 million d'espèces</b> animales et végétales sont menacées d'extinction (IPBES, 2019) ;</li>
<li>les populations de vertébrés suivies ont diminué en moyenne de <b>73 %</b> depuis 1970 (WWF, Indice Planète vivante, 2024) ;</li>
<li>le rythme actuel des extinctions est <b>des dizaines à des centaines de fois</b> plus élevé que le rythme moyen des derniers millions d'années.</li></ul>
<p>Les causes sont surtout humaines : <b>destruction des habitats</b> (déforestation, urbanisation, monocultures), <b>surexploitation</b> (chasse, pêche), <b>changement climatique</b>, <b>pollutions</b> et <b>espèces invasives</b>. Le dodo de l'île Maurice, chassé et privé de ses œufs par les rats et les animaux introduits, a disparu en moins d'un siècle, à la fin du XVII<sup>e</sup> siècle.</p>
<p>Le pourcentage d'espèces déjà éteintes reste bien inférieur à celui des cinq grandes crises, mais la <b>vitesse</b> du déclin est comparable ou supérieure : c'est pourquoi de nombreux scientifiques parlent d'une <b>sixième crise</b> en cours.</p>`,
      autrement: "Ce qui inquiète, ce n'est pas seulement le nombre d'espèces disparues, mais la vitesse : la chute est aussi rapide que lors des grandes crises, et c'est l'être humain qui en est la cause principale.",
    },
    {
      t: "Estimer l'effectif d'une population : la capture-marquage-recapture",
      html: `<p>On ne peut pas compter tous les individus d'une population. On les <b>estime</b> à partir d'<b>échantillons</b>. La méthode de <b>capture-marquage-recapture (CMR)</b> se déroule en trois temps :</p>
<ol><li>on capture <b>n₁</b> individus, on les <b>marque</b> sans leur nuire, puis on les relâche ;</li>
<li>quelque temps plus tard, on capture un deuxième échantillon de <b>n</b> individus, dont <b>m</b> sont marqués ;</li>
<li>on suppose que la proportion d'individus marqués est la même dans l'échantillon et dans toute la population.</li></ol>
<p class="def">m / n = n₁ / N, donc <b>N = n₁ × n / m</b> (N : effectif estimé de la population).</p>
<p><b>Exemple :</b> 548 crapauds sont marqués ; plus tard, 554 sont recapturés, dont 133 marqués. N = 548 × 554 / 133 ≈ <b>2 283 crapauds</b>.</p>
<p>La méthode repose sur des <b>hypothèses</b> : population fermée (ni naissances, ni morts, ni migrations entre les deux captures), marques qui ne se perdent pas et ne changent pas le comportement, individus marqués bien mélangés aux autres. Refaire plusieurs recaptures et calculer la <b>moyenne</b> rend l'estimation plus fiable.</p>`,
      autrement: "Tu marques 50 billes rouges et tu les mélanges dans un sac. Si, en piochant 100 billes, tu en trouves 10 rouges, c'est que les rouges font un dixième du sac : il y a environ 500 billes.",
    },
    {
      t: "Estimer une proportion : l'intervalle de confiance",
      html: `<p>Deux échantillons d'une même population ne donnent jamais exactement le même résultat : c'est la <b>fluctuation d'échantillonnage</b>. Une fréquence observée <b>f</b> dans un échantillon de taille <b>n</b> n'est donc qu'une estimation de la proportion réelle <b>p</b> dans la population.</p>
<p class="def">Intervalle de confiance au niveau 95 % : <b>[ f − 1/√n ; f + 1/√n ]</b>. Dans 95 % des cas, cet intervalle contient la proportion réelle p (à condition que l'échantillon soit assez grand).</p>
<p><b>Exemple :</b> dans les eaux de surface d'un récif, sur 848 éperviers striés (un poisson), 538 sont sombres. f = 538 / 848 ≈ 0,63 ; 1/√848 ≈ 0,03. La proportion de poissons sombres est comprise entre <b>0,60 et 0,67</b>, avec un niveau de confiance de 95 %.</p>
<p>Plus l'échantillon est <b>grand</b>, plus l'intervalle est <b>étroit</b> : l'estimation est plus précise. Pour gagner deux fois en précision, il faut un échantillon quatre fois plus grand.</p>
<p>On peut combiner les deux méthodes : pour les crapauds, f = 133/554 ≈ 0,24, intervalle [0,20 ; 0,28] ; donc N est compris entre 548/0,28 ≈ 1 940 et 548/0,20 ≈ 2 770 crapauds.</p>`,
      autrement: "Un sondage sur 100 élèves ne donne pas le résultat exact de toute l'école, mais une fourchette. Plus tu interroges d'élèves, plus la fourchette est étroite.",
    },
    {
      t: "Le modèle de Hardy-Weinberg et les forces évolutives",
      html: `<p>Pour un gène à deux allèles A et a, de fréquences <b>p</b> et <b>q</b> (p + q = 1), le modèle de <b>Hardy-Weinberg</b> prévoit que, dans une population idéale, les fréquences restent <b>stables</b> de génération en génération, avec :</p>
<p class="def">fréquence de AA = <b>p²</b> ; de Aa = <b>2pq</b> ; de aa = <b>q²</b>.</p>
<p>Ce modèle suppose une population de très grande taille, des unions au hasard, et l'absence de mutation, de sélection et de migration. Dans la réalité, des <b>écarts</b> au modèle révèlent les <b>forces évolutives</b> :</p>
<ul><li>la <b>sélection naturelle</b> favorise les allèles avantageux dans un milieu donné ;</li>
<li>la <b>dérive génétique</b> fait varier les fréquences au hasard, surtout dans les <b>petites populations</b> ;</li>
<li>les <b>mutations</b> créent de nouveaux allèles ;</li>
<li>les <b>migrations</b> apportent ou retirent des allèles.</li></ul>`,
      autrement: "Hardy-Weinberg, c'est la situation « où il ne se passe rien ». Si les fréquences observées s'en écartent, c'est qu'une force évolutive est à l'œuvre : il faut trouver laquelle.",
    },
    {
      t: 'Préserver la biodiversité',
      html: `<p>Routes, champs et villes <b>fragmentent</b> les habitats : une grande population est découpée en petites populations isolées. Dans ces petites populations, la <b>dérive génétique</b> fait perdre de la diversité génétique, et le risque d'extinction augmente.</p>
<p>Les mesures de protection s'appuient sur ces connaissances :</p>
<ul><li>créer des <b>aires protégées</b> et restaurer les milieux ;</li>
<li>relier les populations par des <b>corridors écologiques</b> (haies, passages sous les routes, bandes de forêt) ;</li>
<li>lutter contre les espèces invasives et la surexploitation ;</li>
<li>suivre les populations dans le temps (CMR, comptages) pour mesurer l'efficacité des actions.</li></ul>`,
      autrement: "Une population coupée en petits morceaux, c'est comme des villages isolés qui ne se marient qu'entre eux : la diversité se perd. Les corridors, ce sont les routes qui les relient.",
    },
  ],
  chezNous: "Madagascar est l'un des pays les plus riches en espèces <b>endémiques</b> : la grande majorité de ses lémuriens, caméléons et plantes n'existe nulle part ailleurs. Mais près de 95 % des espèces de lémuriens sont menacées d'extinction (UICN), surtout à cause de la déforestation et de la chasse. Et à <b>Toamasina</b>, le <b>crapaud masqué asiatique</b>, espèce invasive repérée en 2014, se répand : sa peau est toxique pour les serpents et les oiseaux qui le mangent. Pour suivre son expansion, les scientifiques doivent estimer l'effectif de ses populations, avec des méthodes comme la CMR.",
  defs: [
    ['Biodiversité', "Diversité du vivant à trois niveaux : écosystèmes, espèces, gènes."],
    ['Crise biologique', "Disparition rapide, mondiale et massive d'espèces (extinction de masse)."],
    ['Abondance', "Nombre d'individus d'une population."],
    ['Capture-marquage-recapture', "Méthode d'estimation de l'effectif : N = n₁ × n / m."],
    ["Fluctuation d'échantillonnage", "Variation des résultats d'un échantillon à l'autre."],
    ['Intervalle de confiance à 95 %', "[f − 1/√n ; f + 1/√n] : contient la proportion réelle dans 95 % des cas."],
    ['Modèle de Hardy-Weinberg', "Prévoit des fréquences d'allèles stables et des génotypes en p², 2pq, q² dans une population idéale."],
    ['Dérive génétique', "Variation aléatoire des fréquences des allèles, forte dans les petites populations."],
    ['Corridor écologique', "Milieu qui relie des populations isolées et permet les échanges d'individus."],
  ],
  fiche: {
    essentiel: [
      "Biodiversité : écosystèmes, espèces, gènes ; elle change au cours du temps.",
      "Crise biologique : rapide, mondiale, massive. Cinq grandes crises, la plus grave à −252 Ma ; −66 Ma : fin des dinosaures non aviens.",
      "Après une crise : diversification des survivants (mammifères après −66 Ma).",
      "Sixième crise ? ≈ 1 million d'espèces menacées, vertébrés −73 % depuis 1970 ; causes humaines (habitats, surexploitation, climat, pollution, invasives).",
      "CMR : <b>N = n₁ × n / m</b> ; hypothèse : population fermée et bien mélangée.",
      "Intervalle de confiance à 95 % : <b>[f − 1/√n ; f + 1/√n]</b> ; plus n est grand, plus il est étroit.",
      "Hardy-Weinberg : p² + 2pq + q² = 1 ; les écarts révèlent sélection, dérive, mutations, migrations.",
      "Fragmentation → petites populations → dérive et perte de diversité ; corridors écologiques.",
    ],
    retenir: "La biodiversité a déjà traversé cinq crises ; la crise actuelle se distingue par sa vitesse et sa cause humaine. Pour la mesurer, on estime effectifs et proportions à partir d'échantillons, avec une marge d'incertitude.",
    pieges: [
      "Dans N = n₁ × n / m, m est le nombre de marqués dans la recapture, pas le nombre marqué au départ.",
      "L'intervalle de confiance porte sur la proportion : pour l'effectif, il faut ensuite diviser n₁ par les bornes.",
      "Une seule estimation ne suffit pas : on refait l'échantillonnage et on fait la moyenne.",
    ],
  },
  mind: [
    { t: 'Au cours du temps', items: ['LUCA', '5 crises biologiques', 'Diversification après une crise'] },
    { t: 'Crise actuelle', items: ['1 million d\'espèces menacées', 'Vitesse du déclin', 'Causes humaines'] },
    { t: 'Compter le vivant', items: ['Échantillon', 'CMR : N = n₁n/m', 'Hypothèses'] },
    { t: 'Incertitude', items: ["Fluctuation d'échantillonnage", 'f ± 1/√n', 'Taille de l\'échantillon'] },
    { t: 'Évolution et protection', items: ['Hardy-Weinberg', 'Dérive, sélection', 'Fragmentation', 'Corridors'] },
  ],
  interactifs: [
    { kind: 'cmr', titre: "Estime l'effectif d'une population", consigne: "Une population inconnue vit dans la mare. Marque des individus, recapture, calcule, puis compare avec la vraie taille." },
    { kind: 'intervalle', p: 0.3, titre: "La taille de l'échantillon change tout", consigne: "Prélève 20 échantillons et observe les intervalles de confiance.", texte: "Dans une population, 30 % des poissons sont sombres. Chaque trait est l'intervalle de confiance calculé sur un échantillon." },
    { kind: 'derive', titre: 'Petites populations et dérive génétique', consigne: "Compare l'évolution d'un allèle dans des petites et des grandes populations." },
  ],
  schema: {
    kind: 'flow',
    titre: 'Les étapes de la capture-marquage-recapture',
    consigne: "Clique sur chaque étape.",
    steps: [
      { t: 'Capturer', sub: 'n₁ individus', d: "On capture un premier groupe d'individus de la population étudiée." },
      { t: 'Marquer', sub: 'sans nuire', d: "Bague, peinture, poudre colorée, mèche de fourrure coupée : la marque doit durer et ne pas gêner l'animal." },
      { t: 'Relâcher', sub: 'et attendre', d: "Les marqués se mélangent au reste de la population." },
      { t: 'Recapturer', sub: 'n individus', d: "On capture un deuxième échantillon et on compte les marqués : m." },
      { t: 'Calculer', sub: 'N = n₁ × n / m', d: "On suppose que la proportion de marqués est la même dans l'échantillon et dans la population." },
      { t: 'Encadrer', sub: 'intervalle de confiance', d: "On encadre la proportion m/n avec f ± 1/√n, puis on en déduit un encadrement de N." },
    ],
  },
  quiz: [
    { q: "Une crise biologique se caractérise par une disparition d'espèces…", o: ['lente et locale', 'rapide, mondiale et massive', 'limitée aux animaux marins'], a: 1, e: "Trois critères : brève à l'échelle géologique, mondiale, très importante.", n: 'Crises biologiques' },
    { q: 'La crise biologique la plus importante a eu lieu…', o: ['à la fin du Crétacé, vers −66 Ma', 'à la limite Permien-Trias, vers −252 Ma', "à la fin de l'Ordovicien, vers −445 Ma"], a: 1, e: "Environ 95 % des espèces marines ont disparu.", n: 'Crises biologiques' },
    { q: "On marque 120 poissons. Plus tard, sur 200 poissons pêchés, 30 sont marqués. L'effectif estimé est…", o: ['800', '720', '400'], a: 0, e: "N = 120 × 200 / 30 = 800 poissons.", n: 'CMR' },
    { q: 'La méthode CMR suppose notamment que…', o: ['la population ne change pas entre les deux captures', 'tous les individus sont capturés', 'les individus marqués restent à part'], a: 0, e: "Pas de naissances, de morts ni de migrations entre les captures, et un bon mélange des marqués.", n: 'CMR' },
    { q: "Dans un échantillon de 400 individus, 100 portent un caractère. L'intervalle de confiance à 95 % de la proportion est…", o: ['[0,20 ; 0,30]', '[0,24 ; 0,26]', '[0,15 ; 0,35]'], a: 0, e: "f = 0,25 ; 1/√400 = 0,05 ; donc [0,20 ; 0,30].", n: 'Intervalle de confiance' },
    { q: "Si on multiplie par 4 la taille de l'échantillon, l'intervalle de confiance est…", o: ['deux fois plus étroit', 'quatre fois plus étroit', 'inchangé'], a: 0, e: "Sa demi-largeur vaut 1/√n : avec 4n, elle vaut 1/(2√n).", n: 'Intervalle de confiance' },
    { q: "Selon le modèle de Hardy-Weinberg, si p = 0,8, la fréquence des hétérozygotes est…", o: ['0,32', '0,16', '0,64'], a: 0, e: "2pq = 2 × 0,8 × 0,2 = 0,32.", n: 'Hardy-Weinberg' },
    { q: "Pourquoi la fragmentation des habitats menace-t-elle les populations ?", o: ['Elle crée de petites populations isolées où la dérive fait perdre de la diversité génétique', 'Elle augmente les migrations', 'Elle supprime les mutations'], a: 0, e: "Les corridors écologiques permettent de reconnecter ces populations.", n: 'Préserver la biodiversité' },
  ],
  game: {
    kind: 'classify',
    titre: 'Quelle cause du déclin ?',
    consigne: 'Classe chaque situation selon la cause principale du déclin de la biodiversité.',
    cats: ['Destruction des habitats', 'Surexploitation', 'Espèces invasives', 'Changement climatique'],
    items: [
      ["Une forêt humide est brûlée pour faire des cultures (tavy).", 0, "Les espèces forestières perdent leur milieu de vie."],
      ["Des lémuriens sont chassés pour leur viande.", 1, "La chasse prélève plus d'individus que la population n'en produit."],
      ["Le crapaud masqué asiatique se répand autour de Toamasina.", 2, "Introduit par l'être humain, il empoisonne les prédateurs locaux."],
      ["Des coraux blanchissent lors de vagues de chaleur marine.", 3, "L'eau trop chaude rompt l'association entre le corail et ses algues."],
      ["Une mangrove est remplacée par des bassins d'élevage de crevettes.", 0, "Le milieu naturel disparaît."],
      ["Le dodo de l'île Maurice est chassé et ses œufs mangés par les rats introduits.", 1, "Chasse intense, aggravée par des espèces introduites."],
      ["Des rats arrivés par bateau dévorent les œufs d'oiseaux d'une île.", 2, "Sans prédateurs naturels, les rats pullulent."],
      ["L'aire du chêne vert remonte vers le nord en France.", 3, "Les espèces se déplacent avec le réchauffement."],
    ],
  },
  bac: {
    titre: 'Exercice type bac : le crapaud masqué à Toamasina',
    duree: '45 minutes',
    contexte: `<p>Le crapaud masqué asiatique (<i>Duttaphrynus melanostictus</i>) est une espèce invasive repérée à Toamasina en 2014. Sa peau produit des toxines mortelles pour de nombreux prédateurs de l'île qui n'ont jamais rencontré cette espèce.</p>
<p>Pour suivre une population dans un quartier, une équipe réalise une capture-marquage-recapture :</p>
<ul><li>première capture : <b>300</b> crapauds marqués puis relâchés ;</li>
<li>recapture deux semaines plus tard : <b>400</b> crapauds capturés, dont <b>100</b> marqués.</li></ul>
<p>Dans le même quartier, sur <b>250</b> serpents trouvés morts, <b>90</b> avaient consommé un crapaud masqué.</p>
<p class="note">Données fictives, simplifiées pour l'entraînement.</p>`,
    questions: [
      "Estimez l'effectif de la population de crapauds dans le quartier.",
      "Déterminez l'intervalle de confiance à 95 % de la proportion de crapauds marqués dans la recapture, puis déduisez-en un encadrement de l'effectif.",
      "Estimez, avec un intervalle de confiance à 95 %, la proportion de serpents morts ayant consommé un crapaud.",
      "Citez deux hypothèses nécessaires à la méthode CMR et expliquez pourquoi elles pourraient ne pas être respectées ici.",
      "En vous appuyant sur vos connaissances, expliquez pourquoi les espèces invasives sont une des causes de la crise actuelle de la biodiversité.",
    ],
    corrige: [
      "N = n₁ × n / m = 300 × 400 / 100 = 1 200 crapauds.",
      "f = 100 / 400 = 0,25 ; 1/√400 = 0,05 ; intervalle [0,20 ; 0,30]. N = 300 / f, donc N est compris entre 300 / 0,30 = 1 000 et 300 / 0,20 = 1 500 crapauds.",
      "f = 90 / 250 = 0,36 ; 1/√250 ≈ 0,063 ; la proportion est comprise entre environ 0,30 et 0,42 (niveau de confiance 95 %).",
      "Population fermée : une espèce invasive se reproduit vite et arrive de quartiers voisins (naissances, migrations). Marques sans effet : une marque peut rendre le crapaud plus visible pour un prédateur ou se perdre lors de la mue.",
      "Introduite par l'être humain, l'espèce n'a pas de prédateur adapté et prolifère ; elle tue ou concurrence les espèces locales, souvent endémiques à Madagascar. Avec la destruction des habitats, la surexploitation, le changement climatique et les pollutions, elle contribue à un déclin rapide de la biodiversité.",
    ],
  },
  methode: {
    titre: 'Réussir les calculs de ce chapitre',
    etapes: [
      ['Identifier n₁, n et m', "Écris-les avant de calculer : n₁ marqués au départ, n recapturés, m marqués parmi eux."],
      ['Calculer N', "N = n₁ × n / m, arrondi à l'unité. Vérifie l'ordre de grandeur : N doit être plus grand que n₁ et que n."],
      ["Calculer l'intervalle", "f = m / n puis f ± 1/√n, arrondis à 0,01 ; pour encadrer N, divise n₁ par chaque borne (la plus grande borne donne le plus petit N)."],
      ['Conclure avec des mots', "« Avec un niveau de confiance de 95 %, la proportion est comprise entre … et … »."],
    ],
  },
  ressources: [
    ["Programme d'enseignement scientifique de Terminale générale (BO n° 25 du 22 juin 2023)", 'https://www.education.gouv.fr/bo/2023/Hebdo25/MENE2312807A'],
    ["IPBES, rapport d'évaluation mondiale de la biodiversité (2019)", 'https://www.ipbes.net/global-assessment'],
    ["Activités et exercices d'enseignement scientifique de la classe (2024-2025)", ''],
    ['WWF, Indice Planète vivante (2024)', ''],
  ],
};
