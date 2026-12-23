// Terminale STMG, MSGN (enseignement commun) : chapitres 3 (financement) et 6 (coûts).
// Plan : Réflexe MSGN Tle STMG, Nathan, éd. 2026 (sommaire). Notions : programme officiel (2019).
// Textes, exemples, chiffres et cas rédigés pour DÉCLIC ; entreprises inventées. À faire relire par l'enseignant.
const RES = [["Programme de MSGN, Terminale STMG (ministère de l'Éducation nationale)", "https://education.gouv.fr/media/11618/download"], ["Programmes et ressources en série STMG (Éduscol)", "https://eduscol.education.gouv.fr/5862/programmes-et-ressources-en-serie-stmg"]];
const CAS = `<p class="note">Entreprise et données inventées pour l'entraînement.</p>`;

const finance = {
  id: "msgn-financement", subject: "msgn", title: "Quelles ressources financières pour produire ?",
  programme: "MSGN, Terminale STMG, enseignement commun, thème 1, question 1.2 « Quelles ressources pour produire ? » (ressources financières). Manuel : chapitre 3, p. 29 ; fiche méthode 12, p. 251.",
  duree: "Environ 1 h 30",
  intro: `<p>Une couturière reçoit une grosse commande : 100 uniformes, payés à la livraison. Elle doit d'abord acheter une machine, du tissu, et payer son aide. L'argent sort aujourd'hui et ne rentrera que dans deux mois. Son atelier est rentable, et pourtant il peut se retrouver <b>sans argent</b>.</p>
<p>Ce chapitre explique d'où vient l'argent, à quoi il sert et comment vérifier que l'équilibre tient.</p>`,
  sections: [
    { t: "Les ressources pour produire", html: `<div class="tbl"><table><thead><tr><th>Ressources</th><th>On peut les…</th><th>Exemples</th></tr></thead><tbody>
<tr><td><b>Tangibles</b></td><td>voir, toucher ou compter</td><td>Machines, locaux, stocks, argent, salariés</td></tr>
<tr><td><b>Intangibles</b></td><td>constater, mais pas toucher</td><td>Marque, savoir-faire, réputation, brevet, licence, informations</td></tr></tbody></table></div>
<p>Les salariés illustrent bien la différence : leur <b>nombre</b> se compte (tangible), leurs <b>compétences</b> s'évaluent plus difficilement (intangible).</p>
<p>Les ressources intangibles sont souvent les plus difficiles à copier : on peut acheter le même four que le voisin, pas sa réputation.</p>`, autrement: "Tangible : le four. Intangible : la recette de grand-mère et les clients qui te font confiance." },
    { t: "Deux besoins d'argent différents", html: `<div class="tbl"><table><thead><tr><th></th><th>Investissement</th><th>Exploitation</th></tr></thead><tbody>
<tr><td><b>Pour quoi ?</b></td><td>Un bien utilisé plusieurs années</td><td>L'activité de tous les jours</td></tr>
<tr><td><b>Exemples</b></td><td>Machine, camion, logiciel, local</td><td>Matières, salaires, électricité</td></tr>
<tr><td><b>Durée</b></td><td>Long terme</td><td>Court terme</td></tr></tbody></table></div>
<p class="def"><b>La règle d'équilibre :</b> ce qui dure longtemps se finance avec de l'argent qui reste longtemps.</p>
<p>Payer un camion avec un découvert bancaire est dangereux : la banque peut demander son argent bien avant que le camion ait rapporté le sien.</p>`, autrement: "On n'achète pas une maison avec l'argent des courses de la semaine." },
    { t: "Les moyens de financement", html: `<p>On distingue l'argent des <b>propriétaires</b> (fonds propres : autofinancement, apport en capital) et l'argent venu d'<b>ailleurs</b> (financement externe : emprunt, crédit-bail, subvention, financement participatif).</p>
<div class="tbl"><table><thead><tr><th>Moyen</th><th>Principe</th><th>Atout</th><th>Limite</th></tr></thead><tbody>
<tr><td><b>Autofinancement</b></td><td>L'argent gagné et gardé</td><td>Pas d'intérêts, indépendance</td><td>Montant limité</td></tr>
<tr><td><b>Apport en capital</b></td><td>Les associés apportent de l'argent</td><td>Rien à rembourser</td><td>Pouvoir et bénéfices à partager</td></tr>
<tr><td><b>Emprunt</b></td><td>La banque prête</td><td>Grosse somme, on garde le pouvoir</td><td>Intérêts, garanties, dette</td></tr>
<tr><td><b>Crédit-bail</b></td><td>On loue le bien, avec possibilité de l'acheter à la fin</td><td>Pas de grosse dépense au départ</td><td>Souvent plus cher au total</td></tr>
<tr><td><b>Financement participatif</b></td><td>Beaucoup de personnes donnent ou prêtent un peu</td><td>Fait connaître le projet</td><td>Succès incertain</td></tr>
<tr><td><b>Subvention</b></td><td>L'État, une collectivité ou une organisation donne une aide</td><td>Rien à rembourser en général</td><td>Conditions, dossier, délai</td></tr></tbody></table></div>
<p>Pour l'<b>exploitation</b>, on utilise surtout le <b>crédit fournisseur</b> (payer plus tard), le <b>découvert</b> bancaire ou l'<b>affacturage</b> (une société avance l'argent des factures contre une commission).</p>`, autrement: "Mon argent, l'argent des associés, l'argent de la banque, ou la location : quatre portes, quatre prix à payer." },
    { t: "Lire l'équilibre dans le bilan fonctionnel", html: `<p>Le <b>bilan fonctionnel</b> range le bilan selon la durée : ce qui est stable en haut, ce qui tourne en bas.</p>
<div class="tbl"><table><thead><tr><th>Emplois (à quoi sert l'argent)</th><th>Ressources (d'où il vient)</th></tr></thead><tbody>
<tr><td>Emplois stables : <b>60</b></td><td>Ressources stables : <b>80</b></td></tr>
<tr><td>Actif circulant (stocks, clients) : <b>40</b></td><td>Dettes circulantes (fournisseurs) : <b>28</b></td></tr>
<tr><td>Trésorerie : <b>8</b></td><td></td></tr>
<tr><td>Total : <b>108</b></td><td>Total : <b>108</b></td></tr></tbody></table></div>
<p class="formule"><b>FRNG = ressources stables − emplois stables</b> = 80 − 60 = 20</p>
<p class="formule"><b>BFR = actif circulant − dettes circulantes</b> = 40 − 28 = 12</p>
<p class="formule"><b>Trésorerie nette = FRNG − BFR</b> = 20 − 12 = 8</p>
<ul><li>Le <b>fonds de roulement net global (FRNG)</b> est la réserve stable qui reste une fois les investissements payés.</li>
<li>Le <b>besoin en fonds de roulement (BFR)</b> est l'argent bloqué en attendant que les clients paient.</li>
<li>La <b>trésorerie nette</b> est ce qui reste vraiment disponible.</li></ul>
<p class="small">Pour vérifier : la trésorerie nette est aussi égale à la trésorerie de l'actif moins les découverts. Exemple inventé, en millions d'ariary.</p>`, autrement: "FRNG : ma réserve. BFR : l'argent coincé. Trésorerie : ce qu'il y a vraiment dans la caisse." },
    { t: "Corriger un déséquilibre", html: `<p>Si la trésorerie nette est <b>négative</b>, la réserve ne couvre pas le besoin. On agit sur l'un des deux côtés.</p>
<div class="tbl"><table><thead><tr><th>Augmenter le FRNG</th><th>Réduire le BFR</th></tr></thead><tbody>
<tr><td>Apport des associés</td><td>Se faire payer plus vite (acompte)</td></tr>
<tr><td>Emprunt à long terme</td><td>Réduire les stocks</td></tr>
<tr><td>Garder les bénéfices, vendre un bien inutile</td><td>Négocier un délai avec les fournisseurs</td></tr></tbody></table></div>
<p>Une trésorerie négative ne veut pas dire que l'entreprise perd de l'argent. Une entreprise bénéficiaire qui grandit trop vite peut en manquer.</p>
<p><b>Répondre à la question du chapitre.</b> Il faut choisir un financement adapté à la <b>durée</b> du besoin, comparer son <b>coût</b> et son effet sur l'<b>indépendance</b>, puis vérifier l'équilibre avec le FRNG, le BFR et la trésorerie.</p>`, autrement: "Deux solutions : mettre plus d'argent dans la réserve, ou en bloquer moins." },
  ],
  defs: [["Ressource tangible", "Ressource que l'on peut voir, toucher ou compter."], ["Ressource intangible", "Ressource immatérielle : marque, savoir-faire, réputation."], ["Investissement", "Dépense pour un bien utilisé plusieurs années."], ["Exploitation", "Activité courante de l'organisation."], ["Autofinancement", "Financement par l'argent gagné et conservé."], ["Crédit-bail", "Location d'un bien avec possibilité de l'acheter à la fin."], ["Fonds propres", "Argent apporté par les propriétaires ou gagné et conservé."], ["Subvention", "Aide versée par l'État, une collectivité ou une organisation."], ["Affacturage", "Avance de l'argent des factures par une société, contre une commission."], ["FRNG", "Ressources stables − emplois stables."], ["BFR", "Actif circulant − dettes circulantes."], ["Trésorerie nette", "FRNG − BFR : argent réellement disponible."]],
  fiche: {
    essentiel: ["Ressources tangibles (machine, argent) ou intangibles (marque, savoir-faire).", "Investissement : long terme. Exploitation : court terme.", "Un bien durable se finance avec une ressource stable.", "Fonds propres : autofinancement, capital. Externe : emprunt, crédit-bail, subvention, financement participatif.", "FRNG = ressources stables − emplois stables.", "BFR = actif circulant − dettes circulantes.", "Trésorerie nette = FRNG − BFR."],
    retenir: "Pour choisir un financement : la durée, le coût, l'indépendance. Pour vérifier l'équilibre : FRNG, BFR, trésorerie nette.",
    pieges: ["Rentable ne veut pas dire « riche en trésorerie ».", "Un BFR élevé n'est pas une réserve : c'est de l'argent bloqué.", "Emprunter augmente le FRNG, mais crée une dette et des intérêts.", "Un signe moins oublié change toute la conclusion : relis tes calculs."],
  },
  mind: [{ t: "Ressources", items: ["Tangibles", "Intangibles"] }, { t: "Besoins", items: ["Investissement (long)", "Exploitation (court)"] }, { t: "Financer longtemps", items: ["Autofinancement", "Capital", "Emprunt", "Crédit-bail"] }, { t: "Financer le quotidien", items: ["Crédit fournisseur", "Découvert", "Affacturage"] }, { t: "Équilibre", items: ["FRNG", "BFR", "Trésorerie nette"] }],
  schema: { kind: "flow", titre: "Vérifier l'équilibre financier", consigne: "Clique sur chaque étape. L'exemple est inventé, en millions d'ariary.", steps: [
    { t: "Ressources stables", sub: "80", d: "Capital, bénéfices gardés, emprunts à long terme : 80 millions." },
    { t: "− Emplois stables", sub: "60", d: "Machines, local, véhicule : 60 millions." },
    { t: "= FRNG", sub: "20", d: "80 − 60 = 20 millions de réserve stable." },
    { t: "− BFR", sub: "12", d: "Stocks et clients (40) moins fournisseurs (28) : 12 millions bloqués." },
    { t: "= Trésorerie nette", sub: "8", d: "20 − 12 = 8 millions disponibles : l'entreprise peut payer ses factures." }] },
  quiz: [
    { q: "Laquelle est une ressource intangible ?", o: ["un camion", "la réputation d'une marque", "un stock de tissu"], a: 1, e: "On la constate, mais on ne peut pas la toucher.", n: "Ressources" },
    { q: "Acheter un four utilisé pendant huit ans est une dépense…", o: ["d'investissement", "d'exploitation", "de trésorerie nette"], a: 0, e: "Le bien sert plusieurs années.", n: "Investissement et exploitation" },
    { q: "Quel moyen convient le mieux pour financer un camion ?", o: ["un découvert bancaire", "un emprunt sur cinq ans", "un crédit fournisseur de 30 jours"], a: 1, e: "Un bien durable demande une ressource qui reste longtemps.", n: "Moyens de financement" },
    { q: "Quel moyen évite les intérêts mais oblige à partager le pouvoir ?", o: ["l'emprunt", "l'autofinancement", "l'apport de nouveaux associés"], a: 2, e: "Les nouveaux associés ont un droit de vote et une part des bénéfices.", n: "Moyens de financement" },
    { q: "Ressources stables : 50. Emplois stables : 38. FRNG ?", o: ["88", "12", "−12"], a: 1, e: "50 − 38 = 12.", n: "Équilibre financier" },
    { q: "Stocks : 10. Clients : 14. Dettes circulantes : 18. BFR ?", o: ["6", "42", "14"], a: 0, e: "(10 + 14) − 18 = 6.", n: "Équilibre financier" },
    { q: "FRNG : 9. BFR : 13. La trésorerie nette est…", o: ["22", "4", "−4"], a: 2, e: "9 − 13 = −4 : la réserve ne couvre pas le besoin.", n: "Équilibre financier" },
    { q: "Demander un acompte aux clients permet surtout de…", o: ["réduire le BFR", "réduire le FRNG", "augmenter les stocks"], a: 0, e: "Moins d'argent reste bloqué chez les clients.", n: "Corriger un déséquilibre" },
    { q: "Une entreprise bénéficiaire peut-elle manquer de trésorerie ?", o: ["non, jamais", "oui, si ses clients paient tard", "seulement si elle n'a pas de stock"], a: 1, e: "Le bénéfice est calculé même si l'argent n'est pas encore rentré.", n: "Corriger un déséquilibre" },
    { q: "Louer une machine avec la possibilité de l'acheter à la fin s'appelle…", o: ["l'affacturage", "le crédit-bail", "le financement participatif"], a: 1, e: "C'est la définition du crédit-bail.", n: "Moyens de financement" },
  ],
  game: { kind: "classify", titre: "Stable ou circulant ?", consigne: "Range chaque élément du bilan fonctionnel.", cats: ["Emploi stable", "Ressource stable", "Actif circulant", "Dette circulante"], items: [
    ["Un four professionnel", 0, "Il sert plusieurs années."], ["Le capital apporté par les associés", 1, "Il reste durablement dans l'entreprise."], ["Un stock de farine", 2, "Il est consommé et renouvelé."], ["Une facture fournisseur à payer dans 30 jours", 3, "C'est une dette de court terme liée à l'activité."], ["Un emprunt sur sept ans", 1, "L'argent reste longtemps."], ["Une facture que le client n'a pas encore payée", 2, "C'est une créance : l'argent va rentrer."], ["Le local de l'atelier", 0, "C'est un bien durable."], ["Les bénéfices gardés en réserve", 1, "Ils financent l'entreprise durablement."]] },
  bac: { titre: "Étude de cas : Gilasy Tsiro, financer une chambre froide", duree: "45 minutes",
    contexte: `<p><b>Gilasy Tsiro</b> fabrique des glaces à Toamasina. Pour livrer les hôtels, elle veut acheter une chambre froide à <b>40 millions d'ariary</b>, qui servira huit ans. Le gérant tient à rester seul maître à bord.</p>
<p><b>Document 1. Bilan fonctionnel, en millions d'ariary</b></p>
<div class="tbl"><table><tbody><tr><td>Emplois stables</td><td>70</td><td>Ressources stables</td><td>84</td></tr><tr><td>Stocks</td><td>12</td><td>Dettes circulantes</td><td>22</td></tr><tr><td>Créances clients</td><td>18</td><td></td><td></td></tr><tr><td>Trésorerie</td><td>6</td><td></td><td></td></tr><tr><td><b>Total</b></td><td><b>106</b></td><td><b>Total</b></td><td><b>106</b></td></tr></tbody></table></div>
<p><b>Document 2. Trois solutions</b></p>
<ul><li>A : emprunt de 40 millions sur quatre ans, au taux de 14 % par an ;</li><li>B : crédit-bail, quatre loyers annuels de 13 millions, puis achat pour 2 millions ;</li><li>C : un nouvel associé apporte 40 millions et reçoit 45 % des parts.</li></ul>${CAS}`,
    questions: ["La chambre froide est-elle un investissement ou une dépense d'exploitation ? Justifiez.", "Calculez le FRNG, le BFR et la trésorerie nette. Vérifiez votre résultat avec le bilan.", "L'entreprise peut-elle s'autofinancer ? Justifiez.", "Calculez les intérêts de la première année pour A et le coût total de B.", "Donnez un avantage et une limite de la solution C pour le gérant.", "En une dizaine de lignes, conseillez une solution."],
    corrige: ["Un investissement : elle coûte cher et servira huit ans. Il faut donc une ressource stable pour la financer.", "FRNG = 84 − 70 = 14 millions. BFR = (12 + 18) − 22 = 8 millions. Trésorerie nette = 14 − 8 = 6 millions, ce qui correspond bien à la trésorerie du bilan.", "Non : la trésorerie disponible est de 6 millions, très loin des 40 millions nécessaires. La vider mettrait aussi en danger le paiement des factures.", "A : 40 × 14 % = 5,6 millions d'intérêts la première année ; ils diminuent ensuite avec les remboursements. B : 4 × 13 + 2 = 54 millions au total, soit 14 millions de plus que le prix de la chambre froide.", "Avantage : aucun remboursement ni intérêt, et un FRNG plus élevé. Limite : le nouvel associé, avec 45 % des parts, partage les décisions et les bénéfices, alors que le gérant veut rester maître à bord.", "Réponse possible. Je conseille l'emprunt (A). La chambre froide servira huit ans : une ressource stable est nécessaire, et le gérant garde seul le pouvoir. Si l'on rembourse 10 millions par an, les intérêts seraient de 5,6 puis 4,2, 2,8 et 1,4 millions, soit 14 millions : le même coût total que le crédit-bail (54 millions), mais l'entreprise est tout de suite propriétaire. La solution C ne coûte pas d'intérêts, mais elle oblige à partager le pouvoir. Le gérant doit cependant vérifier que les ventes aux hôtels permettront de payer environ 15,6 millions la première année. Si ce n'est pas sûr, le crédit-bail, avec un loyer fixe de 13 millions, est plus prudent."] },
  methode: { titre: "Réussir les questions de financement", etapes: [["Repérer la durée", "Un an ou moins : exploitation. Plusieurs années : investissement."], ["Calculer dans l'ordre", "FRNG, puis BFR, puis trésorerie nette. Vérifie avec la trésorerie du bilan."], ["Interpréter le signe", "Positif : il reste de l'argent. Négatif : dis qui comble le manque (souvent la banque)."], ["Comparer les solutions", "Trois critères : coût, durée, indépendance. Un petit tableau au brouillon suffit."], ["Conseiller", "Choisis une solution, justifie-la, puis cite un risque à surveiller."]] },
  chezNous: "Le producteur de litchis paie la cueillette et le transport en quelques semaines, juste avant de vendre. Pendant ces semaines, son argent est <b>bloqué</b> : son besoin en fonds de roulement grimpe d'un coup. Beaucoup d'activités saisonnières de la côte est connaissent ce pic.",
  ressources: RES,
};

const couts = {
  id: "msgn-couts", subject: "msgn", title: "Pourquoi contrôler les coûts ?",
  programme: "MSGN, Terminale STMG, enseignement commun, thème 1, question 1.3 (contrôle des coûts et cycle de vie du produit). Manuel : chapitre 6, p. 65.",
  duree: "Environ 1 h 30",
  intro: `<p>Un atelier fabrique des sacs et des casquettes. Le comptable annonce : « Les casquettes perdent de l'argent, arrêtons-les ! » Le patron les supprime… et l'année suivante, tout le bénéfice de l'atelier a disparu.</p>
<p>Le calcul était juste, mais la conclusion était fausse. À la fin de ce chapitre, tu sauras expliquer pourquoi.</p>`,
  sections: [
    { t: "Trier les charges", html: `<p>Une même charge se regarde de deux façons.</p>
<div class="tbl"><table><thead><tr><th>Question</th><th>Oui</th><th>Non</th></tr></thead><tbody>
<tr><td>Concerne-t-elle <b>un seul produit</b> ?</td><td><b>Directe</b> : le tissu du sac</td><td><b>Indirecte</b> : le loyer de l'atelier</td></tr>
<tr><td>Change-t-elle avec la <b>quantité produite</b> ?</td><td><b>Variable</b> : les fermetures éclair</td><td><b>Fixe</b> : le salaire du gardien</td></tr></tbody></table></div>
<p>Les deux classements sont indépendants. Une machine louée uniquement pour les sacs est une charge <b>directe et fixe</b>.</p>`, autrement: "Directe ou indirecte : pour qui ? Variable ou fixe : est-ce que ça bouge si je produis plus ?" },
    { t: "Le coût complet", html: `<p class="def"><b>Le coût complet</b> d'un produit réunit ses charges directes et une part des charges indirectes.</p>
<p>Il faut donc <b>répartir</b> les charges communes avec une clé : heures de travail, surface, quantités…</p>
<p><b>Exemple inventé</b>, en millions d'ariary. Les charges communes sont de 12, réparties selon les heures : 60 % pour les sacs, 40 % pour les casquettes.</p>
<div class="tbl"><table><thead><tr><th></th><th>Sacs</th><th>Casquettes</th><th>Total</th></tr></thead><tbody>
<tr><td>Chiffre d'affaires</td><td>30</td><td>20</td><td>50</td></tr>
<tr><td>Charges directes</td><td>18</td><td>16</td><td>34</td></tr>
<tr><td>Part des charges communes</td><td>7,2</td><td>4,8</td><td>12</td></tr>
<tr><td><b>Coût complet</b></td><td><b>25,2</b></td><td><b>20,8</b></td><td><b>46</b></td></tr>
<tr><td><b>Résultat</b></td><td><b>4,8</b></td><td><b>−0,8</b></td><td><b>4</b></td></tr></tbody></table></div>
<p>Atout : on sait à quel prix un produit couvre toutes les charges. Limite : le résultat dépend de la <b>clé de répartition</b>, qui est un choix.</p>`, autrement: "Tu partages le loyer entre les produits, comme des colocataires. Change la règle de partage, et le « perdant » peut changer aussi." },
    { t: "Le coût spécifique", html: `<p class="def"><b>Le coût spécifique</b> réunit seulement les charges propres au produit : ses charges variables et ses charges fixes directes. On ne répartit pas les charges communes.</p>
<p class="formule"><b>Marge sur coût spécifique = chiffre d'affaires − coût spécifique</b></p>
<p>Cette marge dit combien le produit apporte pour payer les charges communes.</p>
<ul><li>Casquettes : 20 − 16 = <b>4 millions</b>. Elles apportent 4 millions pour payer le loyer et le gardien.</li>
<li>Si on les supprime : 30 − 18 − 12 = <b>0</b>. Le bénéfice de 4 millions disparaît, car les charges communes restent à payer.</li></ul>
<p>Voilà l'erreur du patron : il avait oublié que le loyer ne partait pas avec les casquettes.</p>`, autrement: "Un colocataire qui paie seulement une partie de sa part du loyer t'aide encore. S'il part, tu paies tout." },
    { t: "Quelle méthode pour quelle décision ?", html: `<div class="tbl"><table><thead><tr><th>Je veux…</th><th>Méthode</th><th>Règle</th></tr></thead><tbody>
<tr><td>Fixer un prix qui couvre tout</td><td>Coût complet</td><td>Prix supérieur au coût complet</td></tr>
<tr><td>Garder ou arrêter un produit</td><td>Coût spécifique</td><td>Marge positive : il aide. Marge négative : il coûte.</td></tr></tbody></table></div>
<p>Le chiffre ne décide pas seul. Pense aussi aux clients qui achètent les deux produits, à l'image, aux emplois et à ce que l'on pourrait produire à la place.</p>`, autrement: "Avant de supprimer un produit, demande : « Si je l'arrête, quelles charges disparaissent vraiment ? »" },
    { t: "Suivre le produit pendant toute sa vie (PLM)", html: `<p class="def"><b>La gestion du cycle de vie du produit</b> (PLM, <i>Product Lifecycle Management</i>) suit un produit de sa conception à son recyclage, en partageant les informations entre tous les services.</p>
<p>Pourquoi en parler ici ? Parce qu'une grande partie des coûts se décide <b>dès la conception</b> : choisir une pièce facile à monter ou à réparer évite des dépenses pendant des années.</p>
<p>Cette vue d'ensemble aide aussi à produire de façon plus <b>durable</b> :</p>
<ul><li><b>écoconception</b> : penser dès le dessin à consommer moins et à réparer ;</li>
<li><b>économie de la fonctionnalité</b> : vendre l'usage plutôt que l'objet (louer une perceuse) ;</li>
<li><b>économie circulaire</b> : réparer, réutiliser et recycler pour jeter le moins possible.</li></ul>
<p>À ne pas confondre avec la <b>courbe de vie commerciale</b> : lancement, croissance, maturité, déclin. Elle décrit les ventes, pas la gestion des informations.</p>
<p><b>Répondre à la question du chapitre.</b> On contrôle les coûts pour fixer un prix, choisir ses produits et repérer les gaspillages. Mais baisser un coût en abîmant la qualité peut faire perdre les clients.</p>`, autrement: "Un dossier unique qui suit le produit partout : l'ingénieur, l'atelier, le vendeur et le réparateur lisent la même page." },
  ],
  defs: [["Charge directe", "Charge qui concerne un seul produit."], ["Charge indirecte", "Charge commune à plusieurs produits."], ["Charge variable", "Charge qui change avec la quantité produite."], ["Charge fixe", "Charge qui ne change pas quand la production varie un peu."], ["Clé de répartition", "Règle choisie pour partager les charges communes."], ["Coût complet", "Charges directes + part des charges indirectes."], ["Coût spécifique", "Charges variables + charges fixes directes du produit."], ["Marge sur coût spécifique", "Chiffre d'affaires − coût spécifique."], ["Écoconception", "Conception qui réduit l'effet du produit sur l'environnement pendant toute sa vie."], ["Économie circulaire", "Réparer, réutiliser et recycler pour limiter le gaspillage."], ["PLM", "Suivi du produit et de ses informations, de la conception au recyclage."]],
  fiche: {
    essentiel: ["Directe : un seul produit. Indirecte : plusieurs produits.", "Variable : suit la quantité. Fixe : ne bouge pas.", "Coût complet = charges directes + part des charges indirectes.", "Résultat du produit = chiffre d'affaires − coût complet.", "Coût spécifique = charges variables + charges fixes directes du produit.", "Marge sur coût spécifique = chiffre d'affaires − coût spécifique.", "PLM : suivre le produit de la conception au recyclage."],
    retenir: "Coût complet pour fixer un prix, coût spécifique pour garder ou arrêter un produit.",
    pieges: ["Un résultat négatif en coût complet ne suffit pas pour supprimer un produit.", "Les charges communes restent, même si un produit s'arrête.", "Directe ne veut pas dire variable : fais les deux classements.", "PLM n'est pas la courbe lancement, croissance, maturité, déclin."],
  },
  mind: [{ t: "Charges", items: ["Directes", "Indirectes", "Variables", "Fixes"] }, { t: "Coût complet", items: ["Tout compter", "Clé de répartition", "Fixer un prix"] }, { t: "Coût spécifique", items: ["Charges propres", "Marge", "Garder ou arrêter"] }, { t: "Décider", items: ["Marge", "Clients", "Emplois", "Image"] }, { t: "PLM", items: ["Conception", "Production", "Vente", "Réparation", "Recyclage"] }],
  schema: { kind: "flow", titre: "Garder ou arrêter un produit ?", consigne: "Clique sur chaque étape. L'exemple reprend les casquettes du cours, en millions d'ariary.", steps: [
    { t: "Ses ventes", sub: "20", d: "Les casquettes rapportent 20 millions de chiffre d'affaires." },
    { t: "− Ses charges", sub: "16", d: "Tissu, visières, machine réservée aux casquettes : 16 millions qui disparaîtraient avec elles." },
    { t: "= Sa marge", sub: "4", d: "20 − 16 = 4 millions. La marge est positive." },
    { t: "Les charges communes", sub: "elles restent", d: "Loyer, gardien, comptable : 12 millions à payer avec ou sans casquettes." },
    { t: "Décision", sub: "on garde", d: "Sans les casquettes, le résultat passe de 4 à 0. On les garde, et on cherche à réduire leur coût." }] },
  quiz: [
    { q: "Le loyer d'un atelier qui fabrique trois produits est une charge…", o: ["directe", "indirecte", "variable"], a: 1, e: "Il concerne plusieurs produits à la fois.", n: "Types de charges" },
    { q: "La farine d'une boulangerie est une charge…", o: ["variable", "fixe", "commune fixe"], a: 0, e: "Plus on produit de pain, plus on utilise de farine.", n: "Types de charges" },
    { q: "Une machine louée 2 millions par mois, réservée à un seul produit, est une charge…", o: ["directe et fixe", "indirecte et fixe", "directe et variable"], a: 0, e: "Elle concerne un seul produit, et son loyer ne dépend pas de la quantité.", n: "Types de charges" },
    { q: "Charges directes : 40. Part des charges communes : 15. Coût complet ?", o: ["25", "55", "40"], a: 1, e: "40 + 15 = 55.", n: "Coût complet" },
    { q: "Charges communes : 20, réparties selon les heures. Le produit A utilise 300 heures sur 1 000. Sa part ?", o: ["6", "3", "20"], a: 0, e: "20 × 300 ÷ 1 000 = 6.", n: "Coût complet" },
    { q: "La principale limite du coût complet est…", o: ["qu'il oublie les charges directes", "qu'il dépend de la clé de répartition choisie", "qu'il ne sert jamais à fixer un prix"], a: 1, e: "Une autre clé donnerait un autre résultat par produit.", n: "Coût complet" },
    { q: "Chiffre d'affaires : 50. Coût spécifique : 42. Marge sur coût spécifique ?", o: ["92", "−8", "8"], a: 2, e: "50 − 42 = 8.", n: "Coût spécifique" },
    { q: "Un produit a un résultat de −2 en coût complet et une marge sur coût spécifique de +5. L'arrêter…", o: ["améliorerait le résultat total de 2", "ferait baisser le résultat total de 5", "ne changerait rien"], a: 1, e: "On perdrait sa marge de 5, alors que les charges communes resteraient.", n: "Décision" },
    { q: "Pour décider de garder ou d'arrêter un produit, on regarde surtout…", o: ["la marge sur coût spécifique", "le coût complet", "le chiffre d'affaires seul"], a: 0, e: "Elle montre ce que le produit apporte vraiment aux charges communes.", n: "Décision" },
    { q: "Le PLM consiste à…", o: ["calculer un prix de vente", "gérer les informations du produit de sa conception à son recyclage", "répartir les charges communes"], a: 1, e: "Tous les services partagent les mêmes informations sur le produit.", n: "PLM" },
  ],
  game: { kind: "classify", titre: "Trie les charges", consigne: "L'atelier fabrique des sacs et des casquettes. Où ranger chaque charge ?", cats: ["Directe et variable", "Directe et fixe", "Indirecte et fixe"], items: [
    ["Le tissu des sacs", 0, "Il concerne les sacs et augmente avec la production."], ["Le loyer de l'atelier", 2, "Il est commun et ne change pas."], ["La location d'une presse réservée aux casquettes", 1, "Un seul produit, un montant fixe."], ["Les visières des casquettes", 0, "Une par casquette fabriquée."], ["Le salaire mensuel du gardien", 2, "Il protège tout l'atelier."], ["La publicité annuelle consacrée aux sacs", 1, "Un seul produit, une somme décidée d'avance."], ["Les honoraires du comptable", 2, "Il travaille pour toute l'entreprise."], ["Les fermetures éclair des sacs", 0, "Leur nombre suit celui des sacs."]] },
  bac: { titre: "Étude de cas : Lakana Mora, trois excursions à comparer", duree: "45 minutes",
    contexte: `<p><b>Lakana Mora</b> organise trois excursions en pirogue près de Toamasina. Les charges communes (bureau, assurance, site internet) sont de <b>18 millions d'ariary</b>. Elles sont réparties selon le nombre de jours de sortie. La gérante veut supprimer une excursion.</p>
<div class="tbl"><table><thead><tr><th>En millions d'ariary</th><th>Canal</th><th>Île</th><th>Nuit</th></tr></thead><tbody>
<tr><td>Chiffre d'affaires</td><td>48</td><td>36</td><td>12</td></tr><tr><td>Charges spécifiques (guides, repas, matériel)</td><td>26</td><td>24</td><td>13</td></tr><tr><td>Nombre de jours</td><td>90</td><td>70</td><td>20</td></tr></tbody></table></div>
<p>L'excursion de nuit reçoit les meilleurs avis en ligne. Son guide est payé à la soirée, même s'il n'y a que deux clients.</p>${CAS}`,
    questions: ["Donnez un exemple de charge directe et un exemple de charge indirecte.", "Calculez la part des charges communes de chaque excursion.", "Calculez le coût complet et le résultat de chaque excursion.", "Calculez la marge sur coût spécifique de chaque excursion.", "Quel serait le résultat total sans l'excursion de nuit ?", "En une dizaine de lignes, conseillez la gérante."],
    corrige: ["Directe : le guide ou les repas d'une excursion. Indirecte : le bureau, l'assurance ou le site internet, communs aux trois.", "Total des jours : 180. Coût par jour : 18 ÷ 180 = 0,1 million. Canal : 9 ; Île : 7 ; Nuit : 2.", "Canal : 26 + 9 = 35, résultat 48 − 35 = 13. Île : 24 + 7 = 31, résultat 36 − 31 = 5. Nuit : 13 + 2 = 15, résultat 12 − 15 = −3. Résultat total : 13 + 5 − 3 = 15 millions.", "Canal : 48 − 26 = 22. Île : 36 − 24 = 12. Nuit : 12 − 13 = −1.", "(48 + 36) − (26 + 24) − 18 = 16 millions, soit 1 million de plus qu'aujourd'hui.", "Réponse possible. L'excursion de nuit a une marge sur coût spécifique négative (−1 million) : elle ne paie même pas ses propres charges. La supprimer ferait passer le résultat de 15 à 16 millions. Mais le gain est faible et cette excursion reçoit les meilleurs avis, ce qui attire peut-être des clients vers les deux autres. Je conseille donc de la modifier avant de l'arrêter : fixer un nombre minimum de clients, puisque le guide est payé même pour deux personnes, ou augmenter un peu le prix. Si la marge reste négative après une saison, il faudra la supprimer."] },
  methode: { titre: "Réussir les calculs de coûts", etapes: [["Trier d'abord", "Marque D ou I, puis V ou F, à côté de chaque charge."], ["Répartir", "Charges communes ÷ total de la clé × part du produit. Vérifie que la somme des parts redonne le total."], ["Présenter en tableau", "Une colonne par produit et une colonne Total : les erreurs se voient tout de suite."], ["Décider avec la bonne marge", "Garder ou arrêter : marge sur coût spécifique, jamais le coût complet seul."], ["Nuancer", "Ajoute un argument qui n'est pas un chiffre : clients, emplois, image."]] },
  chezNous: "Une gargote paie le même loyer et le même charbon, qu'elle serve du riz, de la soupe ou des beignets. Si les beignets du matin rapportent plus que leur farine et leur huile, ils <b>aident à payer</b> le reste, même si le bénéfice semble petit. C'est exactement la marge sur coût spécifique.",
  ressources: RES,
};
export default [finance, couts];
