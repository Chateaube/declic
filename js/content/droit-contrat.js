// Terminale STMG — Droit — Thème 5 : Quel est le rôle du contrat ?
// Références : Code civil (articles cités), Code de la consommation.
export default {
  id: 'droit-contrat',
  subject: 'droit',
  title: 'Le contrat : formation et exécution',
  programme: 'Programme de droit de Terminale STMG, thème 5 « Quel est le rôle du contrat ? » : la formation du contrat ; l\'exécution du contrat. Dans ton livre : chapitres 1 et 2.',
  duree: 'Environ 2 h',
  intro: `<p>Acheter un ticket de bus, s'abonner à une plateforme de musique, signer un forfait téléphonique ou un contrat de travail d'été : tu conclus des contrats presque tous les jours, souvent sans t'en rendre compte. Le contrat est l'outil qui organise les échanges entre les personnes et les entreprises.</p>
<p>Comprendre <b>quand un contrat est valable</b> et <b>ce qu'on peut faire s'il n'est pas respecté</b>, c'est savoir se défendre comme consommateur, comme salarié et plus tard comme professionnel. Au bac, ce thème revient très souvent dans l'épreuve de droit et économie.</p>`,
  sections: [
    {
      t: 'Qu\'est-ce qu\'un contrat ?',
      html: `<p class="def"><b>Le contrat</b> est un accord de volontés entre deux ou plusieurs personnes destiné à créer, modifier, transmettre ou éteindre des obligations (article 1101 du Code civil).</p>
<p>Le droit des contrats repose sur la <b>liberté contractuelle</b> (art. 1102) : chacun est libre de contracter ou non, de choisir son cocontractant et de déterminer le contenu et la forme du contrat, dans les limites fixées par la loi. On ne peut pas déroger aux règles qui intéressent l'<b>ordre public</b>.</p>
<div class="tbl"><table><thead><tr><th>Contrat de gré à gré</th><th>Contrat d'adhésion</th></tr></thead><tbody><tr><td>Les clauses sont librement négociées entre les parties (art. 1110).</td><td>Il comporte un ensemble de clauses non négociables, déterminées à l'avance par l'une des parties (art. 1110). Ex. : abonnement téléphonique, conditions générales d'un site.</td></tr></tbody></table></div>`,
      autrement: 'Un contrat, c\'est une promesse que le droit rend obligatoire. Tu es libre de la faire ou non, et d\'en choisir le contenu, tant que tu respectes la loi.',
    },
    {
      t: 'La négociation et la rencontre des volontés',
      html: `<p>Avant de conclure, les parties peuvent <b>négocier</b> librement. Mais elles doivent le faire de <b>bonne foi</b> (art. 1104 et 1112) : rompre brutalement des négociations très avancées, sans raison, peut engager la responsabilité de celui qui rompt.</p>
<p class="def"><b>L'obligation précontractuelle d'information</b> (art. 1112-1) : celle des parties qui connaît une information dont l'importance est déterminante pour le consentement de l'autre doit l'en informer, dès lors que, légitimement, cette dernière ignore cette information ou fait confiance à son cocontractant.</p>
<p>Le contrat est formé par la <b>rencontre d'une offre et d'une acceptation</b> (art. 1113). L'offre doit contenir les éléments essentiels du contrat envisagé et exprimer la volonté d'être lié en cas d'acceptation (art. 1114).</p>
<p><b>En ligne</b>, le contrat n'est valablement conclu que si le destinataire de l'offre a pu vérifier le détail de sa commande et son prix total, et corriger d'éventuelles erreurs, avant de confirmer (art. 1127-2). Pour la plupart des achats à distance, le consommateur dispose en plus d'un <b>délai de rétractation de 14 jours</b> (Code de la consommation, art. L221-18). Depuis le <b>19 juin 2026</b>, un site qui vend à des consommateurs doit proposer une fonction gratuite pour se rétracter en ligne, tant que le délai court (art. L221-21).</p>`,
      autrement: 'Pour qu\'il y ait contrat, il faut qu\'une personne propose clairement quelque chose (l\'offre) et que l\'autre dise oui sans rien changer (l\'acceptation). Et pendant la discussion, on doit jouer franc jeu.',
    },
    {
      t: 'Les conditions de validité',
      html: `<p>Selon l'article 1128 du Code civil, trois conditions sont nécessaires à la validité d'un contrat :</p>
<div class="steps three"><div>Le consentement<span>des parties</span></div><div>La capacité<span>de contracter</span></div><div>Un contenu<span>licite et certain</span></div></div>
<h4>1. Un consentement libre et éclairé</h4>
<p>Le consentement ne doit pas être affecté par un <b>vice du consentement</b> (art. 1130) :</p>
<ul><li><b>L'erreur</b> : se tromper sur les qualités essentielles de la prestation ou du cocontractant (art. 1132 et 1133). Ex. : acheter un tableau présenté comme un original alors que c'est une copie.</li>
<li><b>Le dol</b> : obtenir le consentement de l'autre par des manœuvres ou des mensonges, ou par la dissimulation intentionnelle d'une information déterminante (art. 1137). Ex. : un vendeur cache volontairement qu'une voiture a été accidentée.</li>
<li><b>La violence</b> : contraindre l'autre à contracter sous la pression d'une menace qui lui fait craindre un mal considérable (art. 1140). L'abus de l'état de dépendance est aussi une violence (art. 1143).</li></ul>
<h4>2. La capacité</h4>
<p>Toute personne peut contracter, sauf en cas d'incapacité prévue par la loi (art. 1145). Sont incapables de contracter les <b>mineurs non émancipés</b> et les <b>majeurs protégés</b> (art. 1146). Un mineur peut toutefois accomplir seul les <b>actes courants</b> autorisés par la loi ou l'usage, conclus à des conditions normales (art. 1148) : acheter un sandwich, un livre, un ticket de cinéma.</p>
<h4>3. Un contenu licite et certain</h4>
<p>Le contrat ne peut déroger à l'ordre public, ni par ses stipulations, ni par son but (art. 1162). La prestation doit être possible et déterminée ou déterminable (art. 1163). Dans un contrat à titre onéreux, la contrepartie ne doit être ni <b>illusoire</b> ni <b>dérisoire</b> (art. 1169) : vendre une maison 1 € n'est pas, en principe, une vraie vente.</p>
<p><b>La forme</b> : en principe, le contrat est valable par le seul échange des consentements (<b>consensualisme</b>, art. 1172). Certains contrats exigent cependant une forme particulière (contrats solennels, comme la donation, qui doit être faite devant notaire). Attention à la <b>preuve</b> : pour un acte juridique portant sur une somme supérieure à 1 500 €, un écrit est en principe exigé (art. 1359).</p>`,
      autrement: 'Pour qu\'un contrat tienne, retiens les 3 « C » : un Consentement sans vice (pas d\'erreur, pas de tromperie, pas de menace), la Capacité de contracter et un Contenu légal et précis.',
    },
    {
      t: 'Quand une condition manque : la nullité',
      html: `<p class="def"><b>La nullité</b> sanctionne un contrat qui ne remplit pas les conditions de validité. Le contrat annulé est censé n'avoir jamais existé (art. 1178) : les prestations déjà exécutées donnent lieu à <b>restitution</b>.</p>
<div class="tbl"><table><thead><tr><th></th><th>Nullité relative</th><th>Nullité absolue</th></tr></thead><tbody>
<tr><td>Ce qui est protégé</td><td>Un intérêt privé (art. 1179)</td><td>L'intérêt général (art. 1179)</td></tr>
<tr><td>Exemples</td><td>Vice du consentement, incapacité</td><td>Contenu contraire à l'ordre public</td></tr>
<tr><td>Qui peut agir ?</td><td>Seule la partie que la loi entend protéger (art. 1181)</td><td>Toute personne justifiant d'un intérêt, et le ministère public (art. 1180)</td></tr></tbody></table></div>
<p>L'action en nullité se prescrit en principe par <b>5 ans</b> (art. 2224) ; en cas d'erreur ou de dol, le délai court du jour où ils ont été découverts (art. 1144).</p>
<p>Dans un <b>contrat d'adhésion</b>, une clause qui crée un déséquilibre significatif entre les droits et obligations des parties est <b>réputée non écrite</b> (art. 1171) : elle disparaît, mais le reste du contrat continue de s'appliquer.</p>`,
      autrement: 'Si une condition manque, le juge peut effacer le contrat comme s\'il n\'avait jamais existé : chacun rend ce qu\'il a reçu. Nullité relative quand on protège une personne, absolue quand on protège la société.',
    },
    {
      t: 'Lire un contrat : les clauses à repérer',
      html: `<p>Un <b>contrat type</b> est un modèle rédigé d'avance, prêt à être rempli : bail d'habitation, contrat de location de voiture. C'est souvent un contrat d'adhésion : lis les clauses avant de signer.</p>
<div class="tbl"><table><thead><tr><th>Clause</th><th>À quoi sert-elle ?</th><th>Quelle limite ?</th></tr></thead><tbody>
<tr><td><b>Clause pénale</b></td><td>Fixer d'avance la somme due si le contrat n'est pas exécuté. Ex. : 50 € par jour de retard.</td><td>Le juge peut la réduire si elle est manifestement excessive, ou l'augmenter si elle est dérisoire (art. 1231-5).</td></tr>
<tr><td><b>Clause résolutoire</b></td><td>Prévoir que le contrat prendra fin si une obligation précise n'est pas respectée.</td><td>Elle doit nommer ces obligations ; une mise en demeure est en principe nécessaire (art. 1225).</td></tr>
<tr><td><b>Clause limitative de responsabilité</b></td><td>Plafonner la somme due en cas de problème.</td><td>Elle est écartée si elle vide de son sens l'obligation essentielle (art. 1170).</td></tr>
<tr><td><b>Clause de réserve de propriété</b></td><td>Le vendeur reste propriétaire jusqu'au paiement complet.</td><td>Elle doit être convenue par écrit (art. 2368).</td></tr></tbody></table></div>
<p>Entre un professionnel et un consommateur, une clause qui crée un déséquilibre significatif au détriment du consommateur est <b>abusive</b> et réputée non écrite (Code de la consommation, art. L212-1 et L241-1).</p>`,
      autrement: 'Les clauses sont les petites règles du jeu. Avant de signer, pose trois questions : que se passe-t-il si je suis en retard ? comment en sortir ? qui paie en cas de problème ?',
    },
    {
      t: 'L\'exécution du contrat',
      html: `<p class="def"><b>La force obligatoire</b> : « Les contrats légalement formés tiennent lieu de loi à ceux qui les ont faits » (art. 1103). Les parties doivent exécuter ce qu'elles ont promis, et le faire de <b>bonne foi</b> (art. 1104).</p>
<p><b>L'effet relatif</b> : le contrat ne crée d'obligations qu'entre les parties (art. 1199). Un tiers ne peut pas être obligé par un contrat qu'il n'a pas conclu.</p>
<p><b>L'imprévision</b> (art. 1195) : si un changement de circonstances imprévisible lors de la conclusion rend l'exécution excessivement onéreuse pour une partie qui n'avait pas accepté d'en assumer le risque, celle-ci peut demander une renégociation. En cas de refus ou d'échec, les parties peuvent demander au juge l'adaptation du contrat ; à défaut d'accord dans un délai raisonnable, le juge peut, à la demande d'une partie, le réviser ou y mettre fin.</p>
<p><b>La force majeure</b> (art. 1218) : un événement échappant au contrôle du débiteur, qui ne pouvait être raisonnablement prévu lors de la conclusion et dont les effets ne peuvent être évités. Si l'empêchement est temporaire, l'exécution est suspendue ; s'il est définitif, le contrat est résolu de plein droit et le débiteur ne doit pas de dommages et intérêts.</p>`,
      autrement: 'Une fois signé, le contrat est la « loi » des parties : on doit faire ce qu\'on a promis. Seules des situations exceptionnelles (imprévision, force majeure) permettent de l\'adapter ou d\'y échapper.',
    },
    {
      t: 'Les sanctions de l\'inexécution',
      html: `<p>Si l'une des parties n'exécute pas son obligation, ou l'exécute mal, l'autre peut choisir parmi les sanctions de l'article 1217 du Code civil :</p>
<div class="steps five"><div>Suspendre<span>sa propre prestation (exception d'inexécution)</span></div><div>Forcer<span>l'exécution en nature</span></div><div>Réduire<span>le prix</span></div><div>Résoudre<span>le contrat</span></div><div>Réparer<span>les conséquences (dommages et intérêts)</span></div></div>
<p>Les sanctions qui ne sont pas incompatibles peuvent être <b>cumulées</b> ; des dommages et intérêts peuvent toujours s'y ajouter. Le plus souvent, il faut d'abord adresser une <b>mise en demeure</b> au débiteur, c'est-à-dire une demande officielle d'exécuter (art. 1221, 1223, 1226). Exception : pour <b>suspendre sa propre prestation</b>, elle n'est pas obligatoire, même si elle reste une bonne preuve (art. 1219 ; Cour de cassation, 3e chambre civile, 18 septembre 2025). Mais l'inexécution doit être suffisamment grave.</p>
<p>La résolution peut résulter d'une <b>clause résolutoire</b> prévue au contrat (art. 1225), d'une notification du créancier en cas d'inexécution suffisamment grave (art. 1226) ou d'une décision du juge (art. 1227).</p>`,
      autrement: 'Si l\'autre ne tient pas sa promesse, tu as 5 réponses possibles : arrêter toi aussi, l\'obliger à faire, payer moins, mettre fin au contrat, ou demander de l\'argent pour réparer ton préjudice.',
    },
    {
      t: 'Comment un contrat prend fin',
      html: `<p>Le plus simple : chacun a fait ce qu'il devait, ou la date prévue est arrivée. Sinon, quatre mots se ressemblent. Pose-toi une question : <b>que devient le passé ?</b></p>
<table><thead><tr><th>Mot</th><th>Quand ?</th><th>Le passé</th></tr></thead><tbody>
<tr><td><b>Nullité</b></td><td>Le contrat était mal formé dès le départ (art. 1178).</td><td>Effacé : chacun rend ce qu'il a reçu.</td></tr>
<tr><td><b>Rétractation</b></td><td>La loi laisse un délai pour changer d'avis, sans donner de raison. Ex. : 14 jours après un achat en ligne, sauf exceptions.</td><td>Effacé : retour du produit, remboursement.</td></tr>
<tr><td><b>Résolution</b></td><td>Une partie n'a pas exécuté, et c'est assez grave (art. 1224).</td><td>Le plus souvent, on rend ce qui n'a servi à rien (art. 1229).</td></tr>
<tr><td><b>Résiliation</b></td><td>Le contrat dure dans le temps : téléphone, loyer, abonnement.</td><td>Conservé : on s'arrête pour l'avenir. Les mois utilisés restent dus.</td></tr>
</tbody></table>
<p>Un contrat <b>à durée indéterminée</b> peut toujours être résilié, avec un délai de préavis (art. 1211). Un contrat <b>à durée déterminée</b> va en principe jusqu'à son terme (art. 1212).</p>`,
      autrement: 'Nullité : le gâteau était raté dès la recette. Rétractation : tu rends le gâteau, tu as changé d\'avis. Résolution : le pâtissier n\'a pas livré. Résiliation : tu arrêtes l\'abonnement, mais les gâteaux déjà mangés sont à payer.',
    },
  ],
  defs: [
    ['Contrat', 'Accord de volontés entre deux ou plusieurs personnes destiné à créer, modifier, transmettre ou éteindre des obligations (art. 1101).'],
    ['Liberté contractuelle', 'Liberté de contracter ou non, de choisir son cocontractant, le contenu et la forme du contrat, dans les limites de la loi (art. 1102).'],
    ['Contrat d\'adhésion', 'Contrat dont les clauses non négociables sont fixées à l\'avance par une partie (art. 1110).'],
    ['Offre', 'Proposition qui contient les éléments essentiels du contrat et la volonté d\'être lié en cas d\'acceptation (art. 1114).'],
    ['Vice du consentement', 'Erreur, dol ou violence qui altère le consentement et peut entraîner la nullité (art. 1130).'],
    ['Dol', 'Fait d\'obtenir le consentement par des manœuvres, des mensonges ou la dissimulation intentionnelle d\'une information déterminante (art. 1137).'],
    ['Capacité', 'Aptitude à conclure un contrat ; les mineurs non émancipés et les majeurs protégés sont incapables, sauf actes courants (art. 1146 et 1148).'],
    ['Nullité', 'Sanction d\'un contrat mal formé : il est censé n\'avoir jamais existé (art. 1178).'],
    ['Force obligatoire', 'Le contrat légalement formé s\'impose aux parties comme une loi (art. 1103).'],
    ['Effet relatif', 'Le contrat ne crée d\'obligations qu\'entre les parties (art. 1199).'],
    ['Force majeure', 'Événement échappant au contrôle du débiteur, imprévisible et irrésistible, qui l\'empêche d\'exécuter (art. 1218).'],
    ['Résiliation', 'Fin d\'un contrat pour l\'avenir seulement : ce qui a déjà été exécuté est conservé.'],
    ['Résolution', 'Fin du contrat à cause d\'une inexécution suffisamment grave (art. 1224).'],
    ['Rétractation', 'Droit de changer d\'avis pendant un délai fixé par la loi, sans donner de raison.'],
    ['Mise en demeure', 'Demande officielle adressée au débiteur pour qu\'il exécute son obligation.'],
  ],
  fiche: {
    essentiel: [
      'Le contrat est un accord de volontés qui crée des obligations (art. 1101), fondé sur la liberté contractuelle (art. 1102).',
      'Il se forme par la rencontre d\'une offre et d\'une acceptation (art. 1113), après une négociation de bonne foi et une information loyale (art. 1112-1).',
      'Validité (art. 1128) : consentement sans vice (erreur, dol, violence), capacité, contenu licite et certain.',
      'Sanction d\'une condition manquante : nullité relative (intérêt privé) ou absolue (intérêt général) ; clause abusive d\'un contrat d\'adhésion réputée non écrite (art. 1171).',
      'Exécution : force obligatoire (art. 1103), bonne foi (art. 1104), effet relatif (art. 1199) ; imprévision (art. 1195) et force majeure (art. 1218).',
      'Inexécution (art. 1217) : suspendre, forcer, réduire le prix, résoudre, réparer.',
    ],
    retenir: 'Un contrat valablement formé s\'impose aux parties comme une loi ; s\'il est mal formé, il peut être annulé ; s\'il est mal exécuté, le créancier dispose de cinq sanctions.',
    pieges: [
      'Ne confonds pas nullité (problème à la formation) et résolution (problème à l\'exécution).',
      'Résiliation : pour l\'avenir seulement. Nullité : le contrat est effacé.',
      'Le dol suppose une intention de tromper ; l\'erreur, non.',
      'Un mineur peut conclure seul des actes courants : tous ses contrats ne sont pas nuls.',
    ],
  },
  mind: [
    { t: 'Formation', items: ['Négociation de bonne foi', 'Information précontractuelle', 'Offre + acceptation', 'Contrat en ligne : double clic'] },
    { t: 'Validité', items: ['Consentement sans vice', 'Erreur, dol, violence', 'Capacité', 'Contenu licite et certain'] },
    { t: 'Sanctions de la formation', items: ['Nullité relative', 'Nullité absolue', 'Restitutions', 'Clause réputée non écrite'] },
    { t: 'Exécution', items: ['Force obligatoire', 'Bonne foi', 'Effet relatif', 'Imprévision', 'Force majeure'] },
    { t: 'Inexécution', items: ['Exception d\'inexécution', 'Exécution forcée', 'Réduction du prix', 'Résolution', 'Dommages et intérêts'] },
  ],
  schema: {
    kind: 'flow',
    titre: 'La vie d\'un contrat, de la négociation aux sanctions',
    consigne: 'Clique sur chaque étape pour voir ce qu\'il faut vérifier et les articles à citer.',
    steps: [
      { t: 'Négociation', sub: 'libre mais loyale', d: 'Liberté de négocier et de rompre, mais de bonne foi (art. 1104, 1112). Obligation d\'informer sur ce qui est déterminant (art. 1112-1).' },
      { t: 'Offre + acceptation', sub: 'le contrat est formé', d: 'Offre précise et ferme (art. 1114) + acceptation pure et simple = rencontre des volontés (art. 1113). En ligne : récapitulatif avant confirmation (art. 1127-2).' },
      { t: 'Contrat valable ?', sub: '3 conditions', d: 'Consentement sans vice, capacité, contenu licite et certain (art. 1128). Sinon : nullité relative ou absolue (art. 1178 à 1181).' },
      { t: 'Exécution', sub: 'force obligatoire', d: 'Le contrat tient lieu de loi aux parties (art. 1103), exécution de bonne foi (art. 1104). Exceptions : imprévision (art. 1195), force majeure (art. 1218).' },
      { t: 'Inexécution ?', sub: 'mise en demeure', d: 'Le créancier met d\'abord en demeure le débiteur défaillant, puis choisit une ou plusieurs sanctions compatibles.' },
      { t: 'Sanctions', sub: 'art. 1217', d: 'Exception d\'inexécution, exécution forcée en nature, réduction du prix, résolution, dommages et intérêts.' },
    ],
  },
  quiz: [
    { q: 'Quelles sont les trois conditions de validité d\'un contrat selon l\'article 1128 du Code civil ?', o: ['Consentement, capacité, contenu licite et certain', 'Écrit, signature, date', 'Offre, acceptation, paiement'], a: 0, e: 'L\'article 1128 exige le consentement des parties, leur capacité de contracter et un contenu licite et certain. L\'écrit n\'est en principe pas une condition de validité (consensualisme).', n: 'Conditions de validité' },
    { q: 'Un vendeur cache volontairement qu\'un scooter a été accidenté. L\'acheteur peut invoquer…', o: ['l\'erreur', 'le dol', 'la violence'], a: 1, e: 'La dissimulation intentionnelle d\'une information déterminante est un dol (art. 1137). L\'intention de tromper le distingue de l\'erreur.', n: 'Vices du consentement' },
    { q: 'Une élève de 16 ans achète seule un livre de poche. Ce contrat est…', o: ['nul car elle est mineure', 'valable car c\'est un acte courant', 'valable seulement si ses parents signent'], a: 1, e: 'Un mineur peut accomplir seul les actes courants conclus à des conditions normales (art. 1148).', n: 'Capacité' },
    { q: 'Un contrat dont le contenu est contraire à l\'ordre public est sanctionné par…', o: ['une nullité relative', 'une nullité absolue', 'une réduction du prix'], a: 1, e: 'La règle violée protège l\'intérêt général : la nullité est absolue (art. 1179) et toute personne justifiant d\'un intérêt peut agir (art. 1180).', n: 'Nullité' },
    { q: 'Que signifie la force obligatoire du contrat ?', o: ['Le contrat s\'impose aux parties comme une loi', 'Le contrat oblige aussi les tiers', 'Le juge peut toujours modifier le contrat'], a: 0, e: 'Art. 1103 : les contrats légalement formés tiennent lieu de loi à ceux qui les ont faits. Le contrat n\'oblige pas les tiers (effet relatif, art. 1199).', n: 'Force obligatoire' },
    { q: 'Ton client ne te paie pas. Tu arrêtes de lui livrer la marchandise prévue. Quelle sanction utilises-tu ?', o: ['La résolution', 'L\'exception d\'inexécution', 'La nullité'], a: 1, e: 'Suspendre sa propre prestation tant que l\'autre n\'exécute pas la sienne, c\'est l\'exception d\'inexécution (art. 1217 et 1219).', n: 'Sanctions de l\'inexécution' },
    { q: 'Dans un contrat d\'adhésion, une clause crée un déséquilibre significatif. Elle est…', o: ['réputée non écrite', 'sans effet sur le contrat', 'la cause de la nullité de tout le contrat'], a: 0, e: 'Art. 1171 : la clause est réputée non écrite. Elle disparaît, mais le reste du contrat s\'applique.', n: 'Clauses abusives' },
    { q: 'Tu arrêtes ton forfait de téléphone après huit mois. Les huit mois payés ne sont pas remboursés. C\'est…', o: ['une résiliation', 'une nullité', 'une rétractation'], a: 0, e: 'Le contrat s\'arrête pour l\'avenir ; ce qui a servi reste dû.', n: 'Fin du contrat' },
    { q: 'Un événement imprévisible, irrésistible et extérieur au débiteur l\'empêche définitivement d\'exécuter. C\'est…', o: ['l\'imprévision', 'la force majeure', 'un dol'], a: 1, e: 'C\'est la force majeure (art. 1218) : le contrat est résolu de plein droit et le débiteur ne doit pas de dommages et intérêts. L\'imprévision concerne une exécution devenue excessivement onéreuse, pas impossible.', n: 'Force majeure et imprévision' },
  ],
  game: {
    kind: 'classify',
    titre: 'Valable ou pas ?',
    consigne: 'Pour chaque situation, décide si le contrat est valable ou s\'il encourt une nullité. Lis bien l\'explication après chaque réponse.',
    cats: ['Valable', 'Nullité relative', 'Nullité absolue'],
    items: [
      ['Lina, 16 ans, achète un sandwich à la boulangerie.', 0, 'Acte courant conclu à des conditions normales : un mineur peut le faire seul (art. 1148).'],
      ['Un garagiste cache volontairement qu\'une voiture a eu un grave accident.', 1, 'Dol (art. 1137) : vice du consentement, qui protège un intérêt privé, donc nullité relative.'],
      ['Un client signe un contrat sous la menace de représailles contre sa famille.', 1, 'Violence (art. 1140) : vice du consentement, nullité relative.'],
      ['Deux personnes concluent un contrat de vente de produits stupéfiants.', 2, 'Contenu contraire à l\'ordre public (art. 1162) : nullité absolue.'],
      ['Un collectionneur achète un tableau présenté comme un original ; c\'est une copie, et le vendeur l\'ignorait aussi.', 1, 'Erreur sur une qualité essentielle (art. 1132-1133), sans intention de tromper : nullité relative.'],
      ['Après avoir vérifié son récapitulatif et le prix total, Hugo confirme sa commande en ligne.', 0, 'Les exigences du contrat électronique sont respectées (art. 1127-2) : contrat valable.'],
      ['Un majeur placé sous tutelle vend seul son appartement.', 1, 'Incapacité (art. 1146) : la nullité protège la personne vulnérable, elle est relative.'],
      ['Un électeur accepte de l\'argent en échange de son vote à une élection.', 2, 'Le but est contraire à l\'ordre public (art. 1162) : nullité absolue.'],
    ],
  },
  bac: {
    titre: 'Cas pratique : l\'ordinateur « comme neuf »',
    duree: '30 minutes',
    contexte: `<p>Tom, 19 ans, achète sur le site d'une entreprise un ordinateur portable reconditionné à 650 €. L'annonce indique : « état comme neuf, batterie neuve ». Avant de payer, le site lui a affiché le détail de sa commande et le prix total, puis il a confirmé.</p>
<p>À réception, Tom constate que la batterie tient moins d'une heure. Un technicien lui confirme qu'il s'agit de la batterie d'origine, très usée. Le service client lui répond : « Nos conditions générales précisent que nous ne répondons d'aucun défaut, quel qu'il soit. » Tom a payé intégralement ; il veut récupérer son argent.</p>
<p class="note">Cas fictif, rédigé pour l'entraînement.</p>`,
    questions: [
      'Le contrat entre Tom et l\'entreprise a-t-il été valablement formé en ligne ? Justifiez.',
      'Tom peut-il obtenir l\'annulation du contrat ? Présentez votre raisonnement juridique (faits, problème, règles, application, solution).',
      'Que penser de la clause des conditions générales invoquée par le service client ?',
      'Si Tom préfère conserver l\'ordinateur, quelle(s) autre(s) solution(s) peut-il demander ?',
    ],
    corrige: [
      'Oui. Le contrat est formé par la rencontre d\'une offre et d\'une acceptation (art. 1113). En ligne, le destinataire doit avoir pu vérifier le détail de sa commande et son prix total avant de confirmer (art. 1127-2) : c\'est le cas ici.',
      'Faits : l\'annonce promettait une batterie neuve, la batterie livrée est d\'origine et usée. Problème : un acheteur trompé sur une qualité annoncée peut-il obtenir l\'annulation du contrat ? Règles : le consentement doit être exempt de vices (art. 1128 et 1130) ; l\'erreur sur les qualités essentielles (art. 1132-1133) et le dol (art. 1137) entraînent une nullité relative. Application : l\'état de la batterie était une qualité essentielle, mise en avant dans l\'annonce ; Tom s\'est trompé. Si l\'entreprise savait que la batterie était d\'origine, il y a dol, ce qu\'il faudra prouver. Solution : Tom peut demander la nullité relative pour erreur, voire pour dol ; le contrat sera anéanti et chacun restituera ce qu\'il a reçu (art. 1178) : l\'ordinateur contre les 650 €.',
      'Les conditions générales d\'un site constituent un contrat d\'adhésion (art. 1110). Une clause qui écarte toute responsabilité du vendeur crée un déséquilibre significatif : elle est réputée non écrite (art. 1171). Pour un consommateur, le Code de la consommation interdit aussi les clauses abusives. Elle ne peut donc pas être opposée à Tom.',
      'Il peut invoquer l\'inexécution : la chose livrée n\'est pas conforme à ce qui était promis. Après mise en demeure, il peut demander l\'exécution forcée en nature (remplacement de la batterie), ou une réduction du prix, et des dommages et intérêts s\'il subit un préjudice (art. 1217).',
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Les 3 C de la validité', 'Consentement, Capacité, Contenu. Pour chaque cas pratique, vérifie-les dans cet ordre.'],
      ['Les 5 verbes de l\'inexécution', 'Suspendre, Forcer, Réduire, Résoudre, Réparer : récite-les en comptant sur tes doigts.'],
      ['Le syllogisme juridique', 'Faits qualifiés juridiquement → problème de droit sous forme de question → règle avec l\'article → application aux faits → solution.'],
      ['Formation ou exécution ?', 'Avant de répondre, demande-toi quand le problème est apparu : à la formation (nullité) ou après (inexécution).'],
      ['Révise en te testant', 'Fais le quiz, puis le jeu « Valable ou pas ? » sans regarder la fiche. Reviens sur le cours seulement pour les notions ratées.'],
    ],
  },
  ressources: [
    ['Code civil sur Légifrance (articles 1101 à 1231-7)', 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070721'],
    ['Programmes et ressources en série STMG (Éduscol)', 'https://eduscol.education.gouv.fr/5862/programmes-et-ressources-en-serie-stmg'],
  ],
};
