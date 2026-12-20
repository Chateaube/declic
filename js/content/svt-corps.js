// Terminale générale — Spécialité SVT — Thème 3 : Corps humain et santé
// Chapitres 11, 12 et 13 de Planète SVT. Rédigé d'après le programme officiel,
// le cours, les TP et la fiche de mémorisation de l'enseignant de SVT (2025-2026) et l'Annabac 2024 SVT (Hatier).
// Données des exercices simplifiées pour l'entraînement. À relire par l'enseignant de SVT.

const nerveux = {
  id: 'svt-systeme-nerveux',
  subject: 'svt',
  title: 'Comportements, mouvement et système nerveux',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « Corps humain et santé », partie « Comportements, mouvement et système nerveux ».',
  duree: 'Environ 4 h',
  intro: `<p>Le médecin frappe ton tendon d'Achille avec un petit marteau : ton pied s'étend tout seul. Tu décides de lever le bras : il se lève. Dans les deux cas, un muscle se contracte sur ordre du système nerveux, mais le trajet du message n'est pas le même.</p>
<p>Ce chapitre suit le message nerveux du capteur au muscle : le <b>réflexe</b> et ses structures, la nature <b>électrique</b> du message, la <b>synapse</b> chimique, puis le <b>mouvement volontaire</b> commandé par le cerveau, l'<b>intégration</b> par le motoneurone, la <b>plasticité</b> du cerveau et ce qui peut l'abîmer.</p>
<p class="small muted">Suite logique : le chapitre « Produire le mouvement » reprend là où celui-ci s'arrête, quand le calcium déclenche la contraction de la fibre musculaire.</p>`,
  sections: [
    {
      t: 'Le réflexe myotatique, une réponse automatique',
      html: `<p class="def">Un <b>réflexe</b> est une réponse motrice <b>rapide</b>, <b>involontaire</b> et <b>stéréotypée</b> (toujours la même) à une stimulation. Le <b>réflexe myotatique</b> est la contraction d'un muscle en réponse à son <b>propre étirement</b>.</p>
<p>Le plus étudié est le <b>réflexe achilléen</b> : un coup sur le tendon d'Achille étire le muscle extenseur du pied (le mollet), qui se contracte en retour : le pied s'étend. Le réflexe rotulien (sous le genou) fonctionne de la même façon. Plus le coup est fort, plus la réponse est intense.</p>
<p><b>Comment sait-on que le centre nerveux est la moelle épinière ?</b> Des électrodes posées sur la peau enregistrent l'activité électrique du muscle : c'est l'<b>électromyogramme</b> (EMG). Le muscle répond environ <b>30 ms</b> après le coup de marteau. Connaissant la vitesse du message nerveux (environ 60 à 100 m/s pour ces fibres), on calcule la distance aller-retour parcourue : elle correspond au trajet jambe → <b>moelle épinière</b> → jambe. Le cerveau est trop loin pour intervenir.</p>
<p>À quoi sert ce réflexe ? Debout, la pesanteur étire sans cesse certains muscles ; leur contraction réflexe maintient le <b>tonus musculaire</b> (légère tension permanente) et donc la <b>posture</b> et l'équilibre. Pendant ce temps, le muscle <b>antagoniste</b> (celui qui a l'effet inverse sur l'articulation, comme biceps et triceps) est relâché.</p>`,
      autrement: "Le muscle s'étire, son capteur prévient la moelle épinière, qui renvoie aussitôt l'ordre de se contracter. Le cerveau n'est même pas consulté : c'est un circuit court, automatique, qui te tient debout sans que tu y penses.",
    },
    {
      t: "Les structures de l'arc réflexe",
      html: `<p>Le message part du muscle, va à la moelle épinière et revient au muscle : c'est un <b>arc réflexe</b>. Il comporte cinq éléments :</p>
<div class="steps four"><div>Récepteur<span>fuseau neuromusculaire, dans le muscle</span></div><div>Neurone sensoriel<span>afférent ; corps cellulaire dans le ganglion rachidien</span></div><div>Centre nerveux<span>moelle épinière : une synapse</span></div><div>Motoneurone<span>efférent ; corps cellulaire dans la substance grise</span></div></div>
<p>Le cinquième élément est l'<b>effecteur</b> : le muscle lui-même. Le muscle est donc à la fois <b>capteur et effecteur</b>.</p>
<ul><li>Le <b>fuseau neuromusculaire</b> est un <b>mécanorécepteur</b> : quelques cellules musculaires entourées par les terminaisons d'un neurone sensoriel. Il transforme l'étirement en message nerveux.</li>
<li>La <b>moelle épinière</b>, dans le canal des vertèbres, montre en coupe une <b>substance grise</b> centrale (en forme de papillon, avec les corps cellulaires des neurones) entourée de <b>substance blanche</b> (les fibres nerveuses, entourées de myéline, qui montent et descendent).</li>
<li>Le <b>neurone sensoriel</b> a son corps cellulaire dans le <b>ganglion rachidien</b>, sur la <b>racine dorsale</b> du nerf rachidien (neurone « en T »). Il entre dans la moelle par cette racine.</li>
<li>Le <b>motoneurone</b> a son corps cellulaire dans la <b>corne ventrale</b> de la substance grise ; son axone sort par la <b>racine ventrale</b>.</li>
<li>Entre les deux, une <b>seule synapse</b>, dans la substance grise : le réflexe myotatique est <b>monosynaptique</b>, d'où sa rapidité.</li>
<li>Le motoneurone se termine sur les fibres musculaires par une synapse neuromusculaire, la <b>plaque motrice</b>. Chaque fibre musculaire est commandée par <b>un seul</b> motoneurone.</li></ul>
<p><b>Comment le sait-on ? Les expériences de Magendie (1822).</b> Chez l'animal, on sectionne une racine du nerf rachidien : section de la <b>racine dorsale</b> → la région innervée perd sa <b>sensibilité</b> mais reste mobile ; section de la <b>racine ventrale</b> → elle perd sa <b>motricité</b> mais reste sensible. Le message sensoriel entre donc par la racine dorsale et le message moteur sort par la racine ventrale. Les expériences de <b>Waller</b> (1850) complètent : la partie d'une fibre séparée de son corps cellulaire dégénère, ce qui permet de localiser les corps cellulaires.</p>`,
      autrement: "Retiens « dorsal = entrée sensorielle, ventral = sortie motrice ». Le neurone sensoriel range son corps cellulaire dehors, dans le ganglion ; le motoneurone garde le sien dedans, dans la substance grise.",
    },
    {
      t: 'Le message nerveux : un signal électrique',
      html: `<p>Au repos, l'intérieur d'un neurone est négatif par rapport à l'extérieur : c'est le <b>potentiel de repos</b>, environ <b>−70 mV</b>, dû à une répartition inégale des ions de part et d'autre de la membrane.</p>
<p class="def">Si une stimulation atteint une valeur <b>seuil</b>, la membrane répond par un <b>potentiel d'action</b> (PA) : une inversion brève et locale de la polarité, qui se propage le long de l'axone <b>sans s'affaiblir</b>. C'est l'unité du message nerveux.</p>
<p>Un PA dure environ 1 à 2 ms et comprend trois phases : <b>dépolarisation</b> (de −70 mV jusqu'à environ +30 mV), <b>repolarisation</b>, puis <b>hyperpolarisation</b> brève avant le retour au repos.</p>
<ul><li><b>Loi du tout ou rien</b> : sous le seuil, aucun PA ; au-dessus, un PA d'amplitude maximale. L'amplitude ne dépend pas de l'intensité de la stimulation.</li>
<li><b>Codage en fréquence</b> : une stimulation plus intense déclenche des PA plus <b>rapprochés</b>. Le message nerveux est donc codé par la <b>fréquence</b> des PA, pas par leur taille.</li>
<li>Un <b>nerf</b> est un faisceau de centaines de fibres. Plus la stimulation est forte, plus il y a de fibres activées (<b>recrutement</b>) : la réponse globale du nerf grandit, contrairement à celle d'une fibre isolée.</li></ul>`,
      autrement: "Le PA, c'est un « bip » toujours de la même taille. Pour dire « fort », le neurone ne crie pas plus fort : il bipe plus souvent. Dans un nerf, c'est différent : un coup plus fort fait biper plus de fils à la fois.",
    },
    {
      t: 'La synapse : un relais chimique',
      html: `<p>Une <b>synapse</b> relie un neurone <b>présynaptique</b> à une cellule <b>postsynaptique</b> (un autre neurone ou une fibre musculaire), séparés par la <b>fente synaptique</b>. Le signal électrique ne peut pas la franchir : il est relayé par une molécule, le <b>neurotransmetteur</b>, toujours dans le même sens.</p>
<ol><li>Les PA arrivent au bouton synaptique.</li><li>Des <b>vésicules</b> fusionnent avec la membrane et libèrent le neurotransmetteur dans la fente : c'est l'<b>exocytose</b>.</li><li>Le neurotransmetteur se fixe sur des <b>récepteurs spécifiques</b> de la membrane postsynaptique, ce qui modifie sa polarisation : si le seuil est atteint, de nouveaux PA naissent.</li><li>Le neurotransmetteur est ensuite dégradé ou recapté : la transmission s'arrête.</li></ol>
<p class="def">Le message est codé en <b>fréquence de PA</b> dans le neurone, puis en <b>concentration de neurotransmetteur</b> dans la synapse : plus les PA sont fréquents, plus de vésicules libèrent leur contenu.</p>
<p><b>À la plaque motrice</b>, le neurotransmetteur est l'<b>acétylcholine</b>. Sa fixation déclenche un <b>PA musculaire</b> qui se propage dans la fibre, provoque la sortie des ions <b>calcium</b> du <b>réticulum sarcoplasmique</b> et donc la <b>contraction</b> (voir le chapitre « Produire le mouvement »).</p>
<p><b>Agonistes et antagonistes.</b> Une molécule qui se fixe sur un récepteur et l'active comme le neurotransmetteur est un <b>agoniste</b> ; une molécule qui le bloque est un <b>antagoniste</b>. Le <b>curare</b>, utilisé en chirurgie pour relâcher les muscles, est un antagoniste du récepteur à l'acétylcholine : le modèle moléculaire montre qu'il maintient le récepteur fermé. Le motoneurone émet toujours des PA, mais le muscle ne se contracte plus.</p>`,
      autrement: "La synapse est un fossé : l'électricité ne passe pas, alors le neurone y jette des messagers chimiques. Plus il reçoit de bips, plus il en jette. De l'autre côté, des serrures (récepteurs) reconnaissent ces messagers. Le curare bouche les serrures.",
    },
    {
      t: 'Le cerveau commande le mouvement volontaire',
      html: `<p>Un mouvement volontaire est commandé par le <b>cortex moteur</b>, une région de la surface du cerveau (substance grise) située dans le <b>lobe frontal</b> de chaque hémisphère. L'<b>aire motrice primaire</b> commande directement les mouvements ; l'aire prémotrice les prépare.</p>
<p><b>Comment le sait-on ?</b> L'<b>IRM fonctionnelle</b> (IRMf) montre les zones du cerveau actives pendant une tâche. Quand une personne bouge la main gauche, une zone du cortex moteur de l'hémisphère <b>droit</b> s'active. (L'IRM simple, elle, montre seulement la structure du cerveau.)</p>
<p class="def">Chaque région de l'aire motrice primaire commande une partie précise du corps : c'est la <b>somatotopie</b>. On la représente par une <b>carte motrice</b> ou un <b>homoncule moteur</b>, où les mains, le visage et la langue sont énormes : ce sont les parties aux mouvements les plus fins, qui mobilisent le plus de neurones.</p>
<ul><li>Les <b>neurones pyramidaux</b> du cortex moteur envoient le message par de longs axones qui descendent vers la moelle épinière.</li>
<li>Ces fibres <b>changent de côté</b> dans le <b>bulbe rachidien</b> (tronc cérébral) : l'hémisphère gauche commande la moitié droite du corps. La commande est <b>controlatérale</b>.</li>
<li>Dans la moelle, elles font synapse avec les <b>motoneurones</b>, qui commandent les muscles. Le motoneurone est la <b>voie finale commune</b> du réflexe et du mouvement volontaire.</li></ul>
<p>Le cerveau ne contient pas que des neurones : les <b>cellules gliales</b> assurent leur bon fonctionnement. Parmi elles, les <b>oligodendrocytes</b> forment la <b>gaine de myéline</b> autour des axones, qui accélère la conduction des messages. Dans la <b>sclérose en plaques</b>, cette myéline est détruite : les messages passent mal.</p>`,
      autrement: "Le cerveau a une « carte » du corps, et chaque côté du cerveau pilote le côté opposé du corps, car les câbles se croisent dans le tronc cérébral. Plus une partie du corps fait des gestes fins, plus sa place sur la carte est grande.",
    },
    {
      t: "Le motoneurone, un intégrateur",
      html: `<p>Un motoneurone reçoit des milliers de synapses : des neurones sensoriels (réflexe), des neurones pyramidaux (mouvement volontaire), des interneurones…</p>
<ul><li>Une <b>synapse excitatrice</b> (par exemple à acétylcholine) <b>dépolarise</b> la membrane du motoneurone : elle le rapproche du seuil.</li>
<li>Une <b>synapse inhibitrice</b> (par exemple à <b>GABA</b>) l'<b>hyperpolarise</b> : elle l'éloigne du seuil.</li></ul>
<p>Ces petites variations, les <b>potentiels postsynaptiques</b>, s'additionnent sur le corps cellulaire :</p>
<ul><li><b>Sommation spatiale</b> : des messages venus de <b>plusieurs synapses différentes</b> au même moment s'additionnent.</li>
<li><b>Sommation temporelle</b> : des PA <b>rapprochés</b> arrivant par une <b>même synapse</b> s'additionnent avant que l'effet du précédent ne s'efface.</li></ul>
<p class="def">C'est l'<b>intégration</b> : à chaque instant, le motoneurone fait la somme de tous ces messages et élabore <b>un seul message moteur</b>, codé en fréquence de PA, qui part vers le muscle. Si la somme n'atteint pas le seuil, aucun PA ne part.</p>`,
      autrement: "Le motoneurone est un chef d'équipe qui écoute tout le monde : certains lui disent « vas-y », d'autres « stop ». Il fait le compte (qui parle, et combien de fois de suite) et ne donne qu'un seul ordre au muscle.",
    },
    {
      t: 'La plasticité cérébrale',
      html: `<p>Les cartes motrices de deux personnes ne sont pas identiques : elles dépendent de leur histoire, et surtout de leurs <b>apprentissages</b>. Chez un pianiste ou un violoniste, la zone qui commande les doigts est plus étendue. Même chez l'adulte, quelques semaines d'entraînement à un geste améliorent la performance et étendent la zone motrice correspondante : chez une adulte qui apprend le piano, l'IRMf montre une zone activée plus étendue après cinq mois de pratique. Les cartes motrices font donc partie du <b>phénotype individuel</b>, construit au cours de la vie.</p>
<p class="def">La <b>plasticité cérébrale</b> est la capacité du cerveau à se remanier tout au long de la vie, en créant, renforçant ou supprimant des connexions entre neurones. Elle est à la base de l'<b>apprentissage</b>.</p>
<p>Elle explique aussi la <b>récupération</b> après un accident vasculaire cérébral (AVC) touchant le cortex moteur : avec la <b>rééducation</b>, des régions voisines de la zone détruite sont recrutées pour commander à nouveau les mouvements perdus. Chez des singes amputés d'un doigt, la zone du cortex qui le commandait est peu à peu occupée par les doigts voisins : les cartes se réorganisent pour compenser la perte. Ces remaniements sont possibles toute la vie, mais <b>moins importants avec l'âge</b>. Quelques <b>nouveaux neurones</b> peuvent aussi se former et s'intégrer aux réseaux, mais en faible nombre : c'est une piste de recherche contre les maladies neurodégénératives.</p>`,
      autrement: "Ton cerveau n'est pas câblé une fois pour toutes : chaque fois que tu répètes un geste, tu renforces et tu élargis le circuit qui le commande. C'est pour ça que l'entraînement paie, et que la rééducation marche.",
    },
    {
      t: 'Un système nerveux fragile',
      html: `<p>Les centres nerveux sont des tissus fragiles, protégés par le crâne et la colonne vertébrale. Les neurones détruits ne se renouvellent presque pas. Plusieurs atteintes entraînent une perte de motricité, et chacune nous renseigne sur le fonctionnement normal :</p>
<div class="tbl"><table><thead><tr><th>Atteinte</th><th>Ce qui se passe</th><th>Conséquence</th><th>Ce qu'on en déduit</th></tr></thead><tbody>
<tr><td><b>AVC</b></td><td>Un vaisseau du cerveau est bouché ou rompu : les neurones d'une zone meurent</td><td>Si l'aire motrice est touchée : paralysie d'un côté du corps (<b>hémiplégie</b>), du côté opposé à la lésion</td><td>Le cortex moteur commande le mouvement volontaire ; la commande est controlatérale</td></tr>
<tr><td><b>Lésion de la moelle épinière</b></td><td>Section accidentelle des voies motrices</td><td>Paralysie sous la lésion : <b>paraplégie</b> (membres inférieurs) ou <b>tétraplégie</b> (quatre membres et tronc)</td><td>Les messages moteurs volontaires descendent par la moelle</td></tr>
<tr><td><b>Maladie de Parkinson</b></td><td>Disparition progressive de neurones à <b>dopamine</b> situés en profondeur dans l'encéphale (substance noire)</td><td>Tremblements au repos, lenteur et raideur des mouvements</td><td>D'autres régions du cerveau participent au contrôle du mouvement</td></tr>
<tr><td><b>Sclérose en plaques</b></td><td>Destruction de la gaine de myéline</td><td>Messages ralentis : troubles moteurs et sensitifs</td><td>La myéline est indispensable à une conduction rapide</td></tr>
<tr><td><b>Myasthénie</b></td><td>Maladie auto-immune : des anticorps bloquent les récepteurs à acétylcholine de la plaque motrice</td><td>Fatigue et faiblesse musculaire croissantes</td><td>Le message moteur passe au muscle par la plaque motrice</td></tr></tbody></table></div>
<p>Le système nerveux peut aussi être la cible d'<b>infections</b> virales ou bactériennes (méningite, poliomyélite…).</p>`,
      autrement: "Chaque maladie « coupe » le circuit à un endroit différent : le cortex (AVC), le câble de la moelle (accident), la gaine du câble (sclérose en plaques), la prise entre nerf et muscle (myasthénie). Savoir où ça coupe, c'est comprendre où passe le message.",
    },
    {
      t: 'Substances, récompense et addiction',
      html: `<p>Les neurotransmetteurs sont fabriqués par l'organisme : ce sont des molécules <b>endogènes</b>. D'autres molécules, <b>exogènes</b> (apportées de l'extérieur), agissent aussi sur les synapses du cerveau : alcool, nicotine, cannabis, cocaïne, caféine, certains médicaments. Elles peuvent <b>imiter</b> un neurotransmetteur, le <b>bloquer</b> ou <b>prolonger</b> son action.</p>
<p class="def">Beaucoup agissent sur le <b>circuit de la récompense</b>, un ensemble de neurones dont l'activité, par la libération de <b>dopamine</b>, procure du plaisir. En augmentant cette libération, ces substances donnent envie de recommencer : c'est le mécanisme de l'<b>addiction</b>.</p>
<p><b>Exemple : le THC du cannabis.</b> Normalement, des neurones à <b>GABA</b> freinent les neurones à dopamine du circuit de la récompense. Le THC se fixe sur des récepteurs (récepteurs aux cannabinoïdes) des neurones à GABA et diminue leur activité : le frein est levé, plus de dopamine est libérée, d'où la sensation de plaisir.</p>
<p>Ces substances modifient le comportement et diminuent les capacités cognitives (attention, mémoire), d'autant plus que le cerveau est encore en maturation à l'adolescence. La santé du cerveau dépend aussi de nos <b>comportements</b> : port du casque, sommeil suffisant, pas d'alcool ni de drogue.</p>`,
      autrement: "Le circuit de la récompense dit « c'était bien, recommence ». Les drogues piratent ce circuit : elles font couler la dopamine sans raison. Le cerveau en redemande, puis s'y habitue : c'est l'addiction.",
    },
  ],
  chezNous: "Le <b>khat</b> (mirà), mâché dans le Nord de Madagascar, contient une substance proche des amphétamines. Elle agit sur les synapses du circuit de la récompense en augmentant l'effet de la dopamine : excitation, perte d'appétit, puis fatigue et risque de dépendance. C'est un exemple concret de la fragilité du cerveau face aux substances. Autre exemple proche de nous : les <b>accidents de deux-roues sans casque</b>, une cause fréquente de lésions du cerveau et de la moelle épinière.",
  defs: [
    ['Réflexe', 'Réponse motrice rapide, involontaire et stéréotypée à une stimulation.'],
    ['Réflexe myotatique', 'Contraction involontaire d\'un muscle en réponse à son propre étirement (ex. : réflexe achilléen).'],
    ['Tonus musculaire', 'Légère contraction permanente des muscles, entretenue par le réflexe myotatique, qui maintient la posture.'],
    ['Muscles antagonistes', 'Paire de muscles de part et d\'autre d\'une articulation, aux effets opposés (ex. : biceps et triceps).'],
    ['Fuseau neuromusculaire', 'Récepteur sensible à l\'étirement (mécanorécepteur), situé dans le muscle.'],
    ['Ganglion rachidien', 'Renflement de la racine dorsale du nerf rachidien, qui contient les corps cellulaires des neurones sensoriels.'],
    ['Neurone afférent', 'Neurone sensoriel qui conduit le message du récepteur vers la moelle épinière, par la racine dorsale.'],
    ['Motoneurone', 'Neurone efférent qui conduit le message de la moelle épinière vers le muscle, par la racine ventrale.'],
    ['Réflexe monosynaptique', 'Réflexe dont l\'arc ne comporte qu\'une synapse, entre le neurone sensoriel et le motoneurone.'],
    ['Potentiel de repos', 'Différence de potentiel de part et d\'autre de la membrane d\'un neurone au repos, environ −70 mV.'],
    ['Potentiel d\'action', 'Brève inversion locale de la polarité de la membrane, d\'amplitude constante, qui se propage le long de l\'axone ; unité du message nerveux.'],
    ['Loi du tout ou rien', 'Sous le seuil, pas de potentiel d\'action ; au-dessus, un potentiel d\'action d\'amplitude maximale.'],
    ['Synapse', 'Zone de transmission du message entre un neurone et une autre cellule, par un neurotransmetteur.'],
    ['Neurotransmetteur', 'Molécule libérée par le neurone présynaptique, qui se fixe sur les récepteurs de la cellule postsynaptique.'],
    ['Plaque motrice', 'Synapse entre un motoneurone et une fibre musculaire ; neurotransmetteur : l\'acétylcholine.'],
    ['Antagoniste', 'Molécule qui se fixe sur un récepteur sans l\'activer et l\'empêche de fonctionner (ex. : le curare).'],
    ['Cortex moteur', 'Région de la surface du cerveau, dans le lobe frontal, qui commande les mouvements volontaires.'],
    ['Somatotopie', 'Correspondance entre une zone du cortex moteur et une partie du corps (homoncule moteur).'],
    ['Commande controlatérale', 'Chaque hémisphère commande la moitié opposée du corps, car les voies motrices se croisent dans le bulbe rachidien.'],
    ['Cellules gliales', 'Cellules du tissu nerveux, autres que les neurones, qui assurent leur fonctionnement (ex. : oligodendrocytes, qui forment la myéline).'],
    ['Intégration', 'Élaboration par un neurone d\'un message unique à partir de tous les messages excitateurs et inhibiteurs qu\'il reçoit.'],
    ['Sommation spatiale', 'Addition des effets de messages arrivant au même moment par plusieurs synapses différentes.'],
    ['Sommation temporelle', 'Addition des effets de potentiels d\'action rapprochés arrivant par une même synapse.'],
    ['Plasticité cérébrale', 'Capacité du cerveau à remanier ses connexions tout au long de la vie, avec l\'apprentissage ou après une lésion.'],
    ['Circuit de la récompense', 'Réseau de neurones dont l\'activité, par la libération de dopamine, procure du plaisir.'],
    ['Molécule exogène', 'Molécule apportée de l\'extérieur (drogue, médicament) qui peut agir sur les synapses.'],
  ],
  fiche: {
    essentiel: [
      'Réflexe myotatique : réponse rapide, involontaire, stéréotypée d\'un muscle à son propre étirement (ex. : achilléen). Délai ≈ 30 ms → centre = moelle épinière. Rôle : tonus et posture.',
      'Arc réflexe : fuseau neuromusculaire → neurone afférent (ganglion rachidien, racine dorsale) → moelle (1 synapse) → motoneurone (corne ventrale, racine ventrale) → muscle. Magendie : dorsale = sensibilité, ventrale = motricité.',
      'Message nerveux : potentiel de repos −70 mV ; PA au-delà d\'un seuil, tout ou rien, amplitude constante ; intensité codée en fréquence de PA. Nerf : recrutement de fibres.',
      'Synapse : PA → exocytose du neurotransmetteur → fixation sur des récepteurs spécifiques → réponse postsynaptique. Codage en concentration de neurotransmetteur.',
      'Plaque motrice : acétylcholine → PA musculaire → Ca²⁺ du réticulum sarcoplasmique → contraction. Curare = antagoniste du récepteur.',
      'Mouvement volontaire : aire motrice primaire (lobe frontal, somatotopie, homoncule ; IRMf) → neurones pyramidaux → croisement dans le bulbe (controlatéral) → motoneurone, voie finale commune.',
      'Intégration : synapses excitatrices (dépolarisation) et inhibitrices (GABA, hyperpolarisation) ; sommations spatiale et temporelle → un seul message moteur.',
      'Plasticité cérébrale : cartes motrices remaniées par l\'apprentissage ; récupération après AVC avec la rééducation.',
      'Fragilité : AVC (hémiplégie), lésion de moelle (paraplégie, tétraplégie), Parkinson, sclérose en plaques, myasthénie. Drogues : circuit de la récompense, dopamine, addiction.',
    ],
    retenir: 'Réflexe ou volontaire, tout mouvement passe par le motoneurone : le réflexe part de la moelle épinière, le mouvement volontaire du cortex moteur. Le message est électrique dans les neurones (fréquence de PA) et chimique dans les synapses (concentration de neurotransmetteur).',
    pieges: [
      'Le corps cellulaire du neurone sensoriel est dans le ganglion rachidien, pas dans la moelle épinière.',
      'L\'amplitude d\'un potentiel d\'action ne change pas : c\'est la fréquence qui code l\'intensité (ne pas confondre avec la réponse d\'un nerf entier, qui grandit par recrutement).',
      'Racine dorsale = sensorielle ; racine ventrale = motrice.',
      'Le cortex moteur droit commande la moitié gauche du corps.',
      'Sommation spatiale = plusieurs synapses en même temps ; temporelle = une même synapse, plusieurs PA rapprochés.',
      'Avec du curare, le motoneurone émet toujours des PA : c\'est la plaque motrice qui est bloquée.',
    ],
  },
  mind: [
    { t: 'Réflexe myotatique', items: ['Rapide, involontaire, stéréotypé', 'EMG : 30 ms → moelle', 'Tonus, posture'] },
    { t: 'Arc réflexe', items: ['Fuseau neuromusculaire', 'Neurone afférent, ganglion, racine dorsale', 'Moelle : 1 synapse', 'Motoneurone, racine ventrale', 'Muscle'] },
    { t: 'Message nerveux', items: ['Repos −70 mV', 'PA, seuil, tout ou rien', 'Codage en fréquence'] },
    { t: 'Synapse', items: ['Exocytose', 'Récepteurs', 'Codage en concentration', 'Acétylcholine, curare'] },
    { t: 'Mouvement volontaire', items: ['Cortex moteur, somatotopie', 'Croisement dans le bulbe', 'Myéline, cellules gliales'] },
    { t: 'Intégration', items: ['Excitatrice / inhibitrice (GABA)', 'Sommation spatiale', 'Sommation temporelle'] },
    { t: 'Plasticité', items: ['Apprentissage', 'Récupération après AVC'] },
    { t: 'Cerveau fragile', items: ['AVC, moelle, Parkinson', 'SEP, myasthénie', 'Récompense, dopamine, addiction'] },
  ],
  interactifs: [
    { kind: 'fibre', titre: 'Stimule une fibre nerveuse', consigne: 'Règle l\'intensité de la stimulation et observe les potentiels d\'action : trouve le seuil, puis regarde ce qui change (et ce qui ne change pas) quand tu augmentes l\'intensité.' },
    { kind: 'sommation', titre: 'Le motoneurone fait ses comptes', consigne: 'Active un ou plusieurs neurones qui font synapse avec le motoneurone, choisis le nombre de PA qu\'ils envoient, puis stimule. Le muscle se contracte-t-il ?' },
    { kind: 'legende', titre: 'Complète le schéma de l\'arc réflexe achilléen', consigne: 'Place chaque étiquette dans la bonne case. Ce schéma bilan est à savoir refaire par cœur.', w: 560, h: 440, titreSchema: 'Arc réflexe du réflexe achilléen',
      zones: [{ x: 8, y: 8, w: 250, h: 424, c: '#2e86ab', t: 'Jambe' }, { x: 300, y: 8, w: 252, h: 424, c: '#6c4ce0', t: 'Nerf rachidien et moelle épinière' }],
      nodes: [
        { id: 'st', x: 133, y: 60, w: 220, label: 'Étirement du muscle', fixe: true },
        { id: 'fu', x: 133, y: 140, w: 220, label: 'Fuseau neuromusculaire' },
        { id: 'na', x: 426, y: 140, w: 230, label: 'Neurone afférent' },
        { id: 'ga', x: 426, y: 210, w: 230, label: 'Ganglion rachidien' },
        { id: 'sy', x: 426, y: 280, w: 230, label: 'Synapse (substance grise)' },
        { id: 'mn', x: 426, y: 350, w: 230, label: 'Motoneurone' },
        { id: 'pm', x: 133, y: 350, w: 220, label: 'Plaque motrice' },
        { id: 'mu', x: 133, y: 410, w: 220, label: 'Contraction du muscle extenseur' },
      ],
      edges: [['st', 'fu', 'nerf'], ['fu', 'na', 'nerf'], ['na', 'ga', 'nerf'], ['ga', 'sy', 'nerf'], ['sy', 'mn', 'nerf'], ['mn', 'pm', 'nerf'], ['pm', 'mu', 'nerf']],
      conclusion: "Le message sensoriel entre dans la moelle par la racine dorsale (corps cellulaire dans le ganglion rachidien), passe une seule synapse dans la substance grise, et ressort par la racine ventrale jusqu'à la plaque motrice : le muscle étiré se contracte." },
    { kind: 'cerveau', titre: 'Explore le cerveau', consigne: 'Touche chaque zone pour découvrir son rôle, puis relève le défi : retrouve les zones demandées.' },
  ],
  schema: {
    kind: 'flow',
    titre: 'Le trajet du message dans le réflexe achilléen',
    consigne: 'Clique sur chaque étape pour suivre le message, de l\'étirement à la contraction.',
    steps: [
      { t: 'Étirement', sub: 'stimulus', d: 'Le coup de marteau sur le tendon d\'Achille étire le muscle extenseur du pied (mollet).' },
      { t: 'Fuseau neuromusculaire', sub: 'récepteur', d: 'Le fuseau, sensible à l\'étirement, déclenche des potentiels d\'action d\'autant plus fréquents que l\'étirement est fort.' },
      { t: 'Neurone afférent', sub: 'racine dorsale', d: 'Le message monte vers la moelle épinière par la racine dorsale. Le corps cellulaire de ce neurone est dans le ganglion rachidien.' },
      { t: 'Moelle épinière', sub: 'centre nerveux', d: 'Dans la substance grise, une seule synapse relie le neurone afférent au motoneurone : réflexe monosynaptique. Le message y devient chimique.' },
      { t: 'Motoneurone', sub: 'racine ventrale', d: 'Corps cellulaire dans la corne ventrale. Le message ressort par la racine ventrale jusqu\'au muscle.' },
      { t: 'Plaque motrice', sub: 'synapse neuromusculaire', d: 'L\'acétylcholine libérée se fixe sur ses récepteurs : un potentiel d\'action musculaire naît et libère le calcium du réticulum sarcoplasmique.' },
      { t: 'Contraction', sub: 'réponse', d: 'Le muscle étiré se raccourcit : le pied s\'étend, environ 30 ms après le coup. Le muscle antagoniste, lui, est relâché.' },
    ],
  },
  quiz: [
    { q: 'Dans le réflexe myotatique, le récepteur est…', o: ['la peau', 'le fuseau neuromusculaire', 'la moelle épinière'], a: 1, e: 'Le fuseau neuromusculaire, dans le muscle, est sensible à l\'étirement.', n: 'Arc réflexe' },
    { q: 'Où se trouve le corps cellulaire du neurone sensoriel ?', o: ['Dans le ganglion rachidien', 'Dans la corne ventrale de la moelle', 'Dans le cortex moteur'], a: 0, e: 'Le corps cellulaire du neurone afférent est dans le ganglion rachidien ; celui du motoneurone est dans la corne ventrale.', n: 'Arc réflexe' },
    { q: 'Le réflexe myotatique est dit monosynaptique parce que…', o: ['il ne fait intervenir qu\'un muscle', 'une seule synapse relie le neurone sensoriel au motoneurone', 'il n\'y a qu\'un neurone'], a: 1, e: 'Une seule synapse dans la moelle épinière : c\'est ce qui le rend très rapide.', n: 'Arc réflexe' },
    { q: 'Après section de la racine ventrale d\'un nerf rachidien, la région innervée…', o: ['perd sa motricité mais reste sensible', 'perd sa sensibilité mais reste mobile', 'perd les deux'], a: 0, e: 'Expérience de Magendie : la racine ventrale contient les fibres motrices ; la racine dorsale, les fibres sensorielles.', n: 'Arc réflexe' },
    { q: 'Comment l\'intensité d\'un message nerveux est-elle codée dans un neurone ?', o: ['Par l\'amplitude des potentiels d\'action', 'Par leur fréquence', 'Par leur durée'], a: 1, e: 'Les potentiels d\'action ont tous la même amplitude (tout ou rien) ; c\'est leur fréquence qui varie.', n: 'Message nerveux' },
    { q: 'Une stimulation d\'intensité inférieure au seuil…', o: ['déclenche un petit potentiel d\'action', 'ne déclenche aucun potentiel d\'action', 'déclenche un potentiel d\'action retardé'], a: 1, e: 'Loi du tout ou rien : sous le seuil, rien ; au-dessus, un PA complet.', n: 'Message nerveux' },
    { q: 'Le neurotransmetteur de la plaque motrice est…', o: ['l\'adrénaline', 'l\'acétylcholine', 'le GABA'], a: 1, e: 'L\'acétylcholine, libérée par le motoneurone, se fixe sur les récepteurs de la fibre musculaire.', n: 'Synapse' },
    { q: 'Sous curare, on enregistre des potentiels d\'action dans le motoneurone, mais le muscle ne se contracte pas. Le curare…', o: ['bloque les récepteurs à acétylcholine', 'empêche la naissance des PA', 'détruit le muscle'], a: 0, e: 'Le curare est un antagoniste : il se fixe sur le récepteur et le maintient fermé.', n: 'Synapse' },
    { q: 'Un AVC dans le cortex moteur de l\'hémisphère gauche provoque une paralysie…', o: ['du côté gauche du corps', 'du côté droit du corps', 'des deux jambes'], a: 1, e: 'Les voies motrices se croisent dans le bulbe rachidien : commande controlatérale.', n: 'Mouvement volontaire' },
    { q: 'Un motoneurone reçoit à la fois des messages excitateurs et inhibiteurs. Il émet des potentiels d\'action si…', o: ['il reçoit au moins un message excitateur', 'la somme des messages dépasse un seuil', 'il ne reçoit aucun message inhibiteur'], a: 1, e: 'C\'est l\'intégration : le motoneurone fait la somme et ne répond qu\'au-dessus du seuil.', n: 'Intégration' },
    { q: 'Plusieurs PA très rapprochés arrivent par la même synapse et finissent par déclencher une réponse. C\'est une sommation…', o: ['spatiale', 'temporelle', 'controlatérale'], a: 1, e: 'Temporelle : une même synapse, des messages rapprochés dans le temps.', n: 'Intégration' },
    { q: 'Le cortex d\'un violoniste consacre plus de neurones aux doigts de la main gauche. C\'est un exemple de…', o: ['réflexe', 'plasticité cérébrale', 'somatotopie fixe dès la naissance'], a: 1, e: 'L\'entraînement modifie les connexions et la taille des zones du cortex : plasticité cérébrale.', n: 'Plasticité' },
    { q: 'Le THC du cannabis procure du plaisir car il…', o: ['lève le frein exercé par les neurones à GABA sur les neurones à dopamine', 'détruit les neurones à dopamine', 'bloque l\'acétylcholine'], a: 0, e: 'En diminuant l\'activité des neurones à GABA, il augmente la libération de dopamine dans le circuit de la récompense.', n: 'Addiction' },
  ],
  game: {
    kind: 'classify',
    titre: 'Qui fait quoi dans l\'arc réflexe ?',
    consigne: 'Pour chaque description, retrouve l\'élément de l\'arc réflexe concerné.',
    cats: ['Récepteur', 'Neurone afférent', 'Centre nerveux', 'Motoneurone', 'Effecteur'],
    items: [
      ['Il est sensible à l\'étirement du muscle.', 0, 'Le fuseau neuromusculaire est le récepteur.'],
      ['Son corps cellulaire est dans le ganglion rachidien.', 1, 'C\'est le neurone sensoriel (afférent).'],
      ['C\'est là que se trouve l\'unique synapse du réflexe.', 2, 'La moelle épinière, centre nerveux du réflexe.'],
      ['Son corps cellulaire est dans la corne ventrale de la moelle.', 3, 'Le motoneurone (fibre efférente).'],
      ['Il libère de l\'acétylcholine au contact des fibres musculaires.', 3, 'La terminaison du motoneurone forme la plaque motrice.'],
      ['Il se raccourcit en réponse.', 4, 'Le muscle est l\'effecteur.'],
      ['Il passe par la racine dorsale du nerf rachidien.', 1, 'Racine dorsale = entrée du message sensoriel.'],
      ['Il passe par la racine ventrale du nerf rachidien.', 3, 'Racine ventrale = sortie du message moteur.'],
      ['Il reçoit aussi les ordres venus du cortex moteur.', 3, 'Le motoneurone est la voie finale commune du réflexe et du mouvement volontaire.'],
      ['Il est constitué de cellules musculaires entourées de terminaisons nerveuses.', 0, 'C\'est la structure du fuseau neuromusculaire.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : un réflexe qui disparaît',
    duree: '40 minutes',
    contexte: `<p>Monsieur R. consulte car son pied droit ne réagit plus au coup de marteau sur le tendon d'Achille. Son pied gauche réagit normalement. Il peut pourtant étendre volontairement son pied droit.</p>
<p>On enregistre l'activité de deux fibres nerveuses de la jambe droite lors de l'étirement du muscle extenseur du pied :</p>
<div class="tbl"><table><thead><tr><th>Fibre</th><th>Activité lors de l'étirement</th></tr></thead><tbody>
<tr><td>Fibre afférente (neurone sensoriel)</td><td>Aucun potentiel d'action</td></tr>
<tr><td>Motoneurone</td><td>Aucun potentiel d'action pendant l'étirement ; potentiels d'action quand le patient étend volontairement le pied</td></tr></tbody></table></div>
<p>Chez un sujet sain, le muscle répond 30 ms après le coup de marteau ; on admet une vitesse de conduction de 70 m/s dans ces fibres.</p>
<p class="note">Cas rédigé pour l'entraînement.</p>`,
    questions: [
      'Nommez les cinq éléments de l\'arc réflexe myotatique et réalisez un schéma légendé.',
      'Chez le sujet sain, calculez la distance parcourue par le message pendant les 30 ms. Montrez que le centre nerveux ne peut pas être le cerveau.',
      'Pourquoi le motoneurone n\'émet-il pas de potentiels d\'action lors de l\'étirement chez Monsieur R. ?',
      'Localisez l\'élément atteint chez Monsieur R. Justifiez avec toutes les données.',
      'Expliquez pourquoi le mouvement volontaire est conservé.',
    ],
    corrige: [
      'Fuseau neuromusculaire (récepteur) → neurone afférent (corps cellulaire dans le ganglion rachidien, racine dorsale) → moelle épinière (centre nerveux, une synapse dans la substance grise) → motoneurone (corps cellulaire dans la corne ventrale, racine ventrale) → muscle (effecteur, par la plaque motrice). Le schéma montre le muscle, la moelle en coupe, les deux neurones et des flèches dans le sens du message.',
      'd = v × t = 70 m/s × 0,030 s = 2,1 m pour l\'aller-retour, soit environ 1 m dans chaque sens (on néglige le délai de la synapse et de la contraction, ce qui surestime un peu la distance). C\'est la distance entre le mollet et la moelle épinière lombaire. Un aller-retour jusqu\'au cerveau serait nettement plus long : le centre nerveux est la moelle épinière.',
      'Le motoneurone n\'est activé, dans le réflexe, que par le neurone afférent. Celui-ci n\'émet aucun potentiel d\'action : aucun neurotransmetteur n\'est libéré sur le motoneurone, qui reste silencieux.',
      'Le neurone afférent ne transmet rien, alors que le muscle est étiré : l\'atteinte touche le fuseau neuromusculaire ou la fibre afférente (ou la racine dorsale). Le motoneurone et le muscle fonctionnent (ils répondent lors du mouvement volontaire) : ils ne sont pas en cause.',
      'Le mouvement volontaire part du cortex moteur ; le message descend par la moelle épinière jusqu\'au même motoneurone, sans passer par le neurone afférent. Comme le motoneurone et le muscle sont intacts, le mouvement volontaire est possible.',
    ],
  },
  pasapas: {
    titre: 'Exercice pas à pas : l\'origine des symptômes de la maladie de Parkinson',
    duree: '45 minutes',
    sujet: `<p>La maladie de Parkinson touche surtout des personnes de plus de 50 ans. On la reconnaît à trois symptômes moteurs, souvent d'un seul côté du corps au début : <b>lenteur</b> des mouvements, <b>raideur</b> des muscles et <b>tremblements au repos</b>.</p>
<p><b>Document 1.</b> Dans la profondeur de l'encéphale, une petite région appelée <b>substance noire</b> contient des neurones qui fabriquent de la <b>dopamine</b> grâce à une enzyme (la tyrosine hydroxylase). Leurs axones se projettent vers des régions qui contrôlent le cortex moteur et facilitent le démarrage des mouvements.</p>
<p><b>Document 2.</b> Sur des coupes de cerveau observées après la mort, l'enzyme qui fabrique la dopamine est abondante chez une personne non malade, plus rare chez un malade atteint depuis 5 ans, presque absente chez un malade atteint depuis 15 ans.</p>
<p><b>Document 3.</b> Un traitement par la <b>L-dopa</b>, molécule que les neurones transforment en dopamine, diminue fortement les symptômes pendant plusieurs années.</p>
<p><b>Expliquer l'origine des symptômes de la maladie de Parkinson.</b></p>
<p class="note">Données simplifiées, rédigées pour l'entraînement d'après un exercice de la classe.</p>`,
    etapes: [
      ['1. Poser le problème', '5 min', 'On cherche quelle anomalie du système nerveux explique des troubles du mouvement (lenteur, raideur, tremblements). Hypothèse : une atteinte d\'une région du cerveau qui participe au contrôle du mouvement, autre que le cortex moteur.'],
      ['2. Exploiter le document 1', '10 min', 'Je vois que les neurones de la substance noire fabriquent de la dopamine et agissent sur des régions qui contrôlent le cortex moteur. Je sais que le cortex moteur commande le mouvement volontaire. J\'en déduis que ces neurones à dopamine participent au bon déroulement des mouvements.'],
      ['3. Exploiter le document 2', '10 min', 'Je vois que l\'enzyme de fabrication de la dopamine diminue avec l\'ancienneté de la maladie. J\'en déduis que les neurones à dopamine de la substance noire disparaissent progressivement : la dopamine libérée diminue, et les symptômes s\'aggravent avec le temps.'],
      ['4. Exploiter le document 3', '10 min', 'Apporter un précurseur de la dopamine réduit les symptômes : c\'est donc bien le manque de dopamine qui en est la cause. Limite : la L-dopa ne remplace pas les neurones perdus ; la maladie continue de progresser.'],
      ['5. Conclure', '10 min', 'La maladie de Parkinson est une maladie neurodégénérative : la mort progressive des neurones à dopamine de la substance noire prive les circuits de contrôle du mouvement de ce neurotransmetteur. Le cortex moteur est mal piloté : mouvements lents, raides, tremblements. Schéma conseillé : substance noire → dopamine → circuits de contrôle → cortex moteur → motoneurones → muscles, en barrant l\'étape déficiente.'],
    ],
  },
  methode: {
    titre: 'Réussir le schéma de l\'arc réflexe et analyser une expérience',
    etapes: [
      ['Les cinq éléments', 'Récepteur, neurone afférent, centre nerveux, motoneurone, effecteur : vérifie qu\'aucun ne manque.'],
      ['Les corps cellulaires et les racines', 'Ganglion rachidien et racine dorsale pour le neurone sensoriel ; corne ventrale et racine ventrale pour le motoneurone : c\'est souvent noté.'],
      ['Le sens du message', 'Flèches du muscle vers la moelle, puis de la moelle vers le muscle. Un titre et une légende complète.'],
      ['Analyser une expérience historique', 'Trois temps : « Je vois que… » (le résultat), « Je sais que… » (une connaissance), « J\'en déduis que… » (la conclusion). Exemple : Magendie et les racines du nerf.'],
      ['Localiser une atteinte', 'Remonte l\'arc élément par élément : où le message s\'arrête-t-il ? Utilise le mouvement volontaire pour tester le motoneurone et le muscle.'],
    ],
  },
  revExtra: {
    sous: "Réflexe : muscle → moelle → muscle, une synapse. Message : électrique (fréquence de PA) puis chimique (concentration de neurotransmetteur). Volontaire : cortex moteur → bulbe (croisement) → motoneurone, qui intègre tout.",
    sections: {
      0: { mnemo: "<b>R</b>apide, <b>I</b>nvolontaire, <b>S</b>téréotypé : un réflexe, c'est <b>RIS</b>.",
        vf: [["Le réflexe myotatique fait intervenir le cerveau.", false, "Le délai de 30 ms ne permet qu'un aller-retour jusqu'à la moelle épinière."], ["Le réflexe myotatique participe au maintien de la posture.", true, "Il entretient le tonus musculaire."]] },
      1: { mnemo: "<b>D</b>orsale = <b>D</b>étecter (sensoriel, entrée) ; <b>V</b>entrale = <b>V</b>ers le muscle (moteur, sortie).",
        intrus: [[['Fuseau neuromusculaire', 'Ganglion rachidien', 'Racine ventrale', 'Cortex moteur'], 3, "Le cortex moteur ne fait pas partie de l'arc réflexe : il commande le mouvement volontaire."]] },
      2: { mnemo: "Un PA, c'est un <b>interrupteur</b> : allumé ou éteint, jamais à moitié (tout ou rien). Pour dire « plus fort », on <b>clignote plus vite</b>." },
      3: { mnemo: "Dans le neurone on parle en <b>fréquence</b>, dans la synapse en <b>concentration</b>. Le curare <b>bouche la serrure</b> de l'acétylcholine." },
      4: { mnemo: "Les câbles moteurs font un <b>X</b> dans le bulbe : cerveau <b>gauche</b> → corps <b>droit</b>." },
      5: { mnemo: "<b>Spatiale</b> = plusieurs <b>endroits</b> (synapses) en même temps ; <b>temporelle</b> = un endroit, plusieurs fois <b>de suite</b>.",
        vf: [["Une synapse inhibitrice hyperpolarise le motoneurone.", true, "Elle l'éloigne du seuil (ex. : GABA)."], ["Le motoneurone envoie un message différent à chaque synapse qu'il reçoit.", false, "Il élabore un seul message moteur, codé en fréquence de PA."]] },
      6: { mnemo: "Le cerveau, c'est de la <b>pâte à modeler</b> : il garde la forme de ce que tu répètes." },
      7: { mnemo: "Où ça coupe ? <b>Cortex</b> (AVC) · <b>câble</b> (moelle) · <b>gaine</b> (sclérose en plaques) · <b>prise</b> nerf-muscle (myasthénie) · <b>dopamine</b> (Parkinson)." },
      8: { mnemo: "Endo = <b>dedans</b> (fabriqué par le corps) ; exo = <b>dehors</b> (drogue, médicament). Les drogues <b>piratent</b> la dopamine du circuit de la récompense." },
    },
  },
  kholle: [
    "Décris le réflexe achilléen et montre, avec un calcul, que son centre nerveux est la moelle épinière.",
    "Schématise l'arc réflexe myotatique en situant les corps cellulaires et les racines du nerf rachidien. Comment Magendie a-t-il établi le rôle des racines ?",
    "Qu'est-ce qu'un potentiel d'action ? Explique la loi du tout ou rien et le codage du message nerveux.",
    "Explique le fonctionnement de la plaque motrice et le mode d'action du curare.",
    "Comment un mouvement volontaire de la main droite est-il commandé ? Quels arguments le montrent ?",
    "Explique l'intégration par le motoneurone : synapses excitatrices et inhibitrices, sommations spatiale et temporelle.",
    "Qu'est-ce que la plasticité cérébrale ? Donne deux situations où elle intervient.",
    "Comment une drogue comme le cannabis peut-elle conduire à une addiction ?",
  ],
  videos: [
    ['Corpus : Au cœur des organes. Le système nerveux', 'https://www.youtube.com/watch?v=oK3esXMQxaI', 'fr', 'Inserm : les neurones (corps cellulaire, dendrites, axone) et la transmission du message nerveux.'],
    ['How Are Memories Stored Inside Your Brain?', 'https://www.youtube.com/watch?v=PqtggjVAi8M&t=91s', 'en', 'Kurzgesagt : comment le cerveau stocke un souvenir, et pourquoi chaque rappel peut le modifier. Pour aller plus loin que la partie « plasticité cérébrale ».'],
  ],
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Logiciel en ligne Somspat : simuler la sommation spatiale', 'http://philippe.cosentino.free.fr/productions/somspat/'],
    ['Logiciel en ligne Somtemp : simuler la sommation temporelle (académie de Nice)', 'https://www.pedagogie.ac-nice.fr/svt/productions/somtemp/'],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 11 (p. 259-282)', ''],
    ['Cours, TP 5 à 8, exercices et fiche de mémorisation de l\'enseignant de SVT de l\'établissement (2025-2026)', ''],
    ['Annabac 2024 SVT (Hatier) : fiche 8 « L\'arc réflexe myotatique » (p. 255)', ''],
  ],
};

const muscle = {
  id: 'svt-muscle-energie',
  subject: 'svt',
  title: 'Produire le mouvement : contraction musculaire et apport d\'énergie',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « Corps humain et santé », partie « Produire le mouvement : contraction musculaire et apport d\'énergie ».',
  duree: 'Environ 2 h 30',
  intro: `<p>Courir, porter un sac, respirer : chaque mouvement est produit par des cellules musculaires qui se raccourcissent. Pour cela, elles consomment de l'<b>ATP</b>, une molécule qui fournit l'énergie.</p>
<p>Ce chapitre répond à trois questions : comment la cellule musculaire se contracte-t-elle ? Comment fabrique-t-elle son ATP ? Et comment l'organisme lui assure-t-il un apport constant de glucose, son carburant, grâce à la <b>régulation de la glycémie</b> ?</p>`,
  revExtra: {
    sous: "Le sarcomère raccourcit grâce à l'ATP et au Ca²⁺ ; l'ATP vient de 3 voies ; le glucose est tenu à 1 g/L par l'insuline et le glucagon.",
    sections: {
      0: { mnemo: "Un muscle, c'est une <b>corde</b> : il tire, il ne pousse jamais. D'où les paires <b>biceps / triceps</b>.",
        intrus: [[['Os', 'Ligament', 'Tendon', 'Neurone'], 3, "Une articulation réunit os, ligaments, tendons et muscles ; le neurone commande le muscle mais ne fait pas partie de l'articulation."]] },
      1: { mnemo: "Des <b>poupées russes</b> : muscle ⊃ fibre ⊃ myofibrille ⊃ sarcomère ⊃ actine et myosine." },
      2: { mnemo: "Les têtes de myosine sont des <b>rameurs</b> : le <b>Ca²⁺</b> donne le départ, l'<b>ATP</b> fait lâcher la rame et la réarme.",
        vf: [["Pendant la contraction, les filaments d'actine et de myosine raccourcissent.", false, "Ils glissent les uns sur les autres : c'est le sarcomère qui raccourcit."], ["Sans ATP, les têtes de myosine restent accrochées à l'actine.", true, "C'est la rigidité cadavérique."]] },
      4: { mnemo: "<b>Poche, distributeur, banque</b> : phosphocréatine (immédiat, minuscule), fermentation (rapide, 2 ATP), respiration (lente à démarrer, ≈ 36 ATP)." },
      5: { mnemo: "Ordre et lieux : <b>G</b>lycolyse dans le <b>C</b>ytoplasme → <b>K</b>rebs dans la <b>M</b>atrice → <b>C</b>haîne sur les <b>C</b>rêtes. Le CO₂ sort de Krebs, l'eau sort de la chaîne.",
        intrus: [[['Glycolyse', 'Cycle de Krebs', 'Chaîne respiratoire', 'Photosynthèse'], 3, "La photosynthèse n'est pas une étape de la respiration."]] },
      7: { mnemo: "Fibres <b>rouges</b> = <b>diesel</b> (endurance) ; fibres <b>blanches</b> = <b>turbo</b> (sprint)." },
      9: { mnemo: "<b>Insuline</b> = « <b>in</b> » : fait <b>entrer</b> le glucose dans les cellules. <b>Glucagon</b> = « <b>glucose gone</b> » : fait sortir le glucose du foie." },
      10: { mnemo: "Type <b>1</b> : <b>1</b> clé perdue (plus d'insuline). Type <b>2</b> : serrure abîmée (insuline peu efficace)." },
    },
  },
  kholle: ["Explique comment un muscle se contracte, de l'arrivée du message nerveux au glissement des filaments.", "Comment une cellule musculaire régénère-t-elle son ATP selon le type d'effort ?", "Présente les trois étapes de la respiration cellulaire et leur localisation.", "Comment la glycémie est-elle maintenue proche de 1 g/L ? Quelles différences entre les diabètes de type 1 et 2 ?"],
  sections: [
    {
      t: 'Du muscle au mouvement',
      html: `<p>Une <b>articulation</b> réunit des <b>os</b>, reliés entre eux par des <b>ligaments</b>, et des <b>muscles</b>, reliés aux os par des <b>tendons</b>.</p>
<p>Un <b>muscle strié squelettique</b> comporte un tendon à chaque extrémité et une partie centrale épaisse, élastique et contractile. Quand il se <b>contracte</b>, il se <b>raccourcit</b> et s'<b>épaissit</b> : il tire sur le tendon, qui déplace l'os autour de l'articulation.</p>
<p class="def">Un muscle ne peut que <b>tirer</b>, jamais pousser. C'est pourquoi les muscles fonctionnent par paires de <b>muscles antagonistes</b> : quand l'un se contracte, l'autre se relâche. Exemple : le biceps fléchit l'avant-bras, le triceps l'étend.</p>`,
      autrement: "Le muscle, c'est une corde qu'on raccourcit. Pour plier le bras, le biceps tire ; pour le tendre, c'est le triceps qui tire de l'autre côté.",
    },
    {
      t: 'La fibre musculaire, une cellule spécialisée',
      html: `<p>Un muscle est formé de faisceaux de <b>fibres musculaires</b>. Chaque fibre est une <b>cellule géante</b>, longue de plusieurs centimètres, qui contient <b>plusieurs noyaux</b>.</p>
<p>Son cytoplasme contient des réserves de <b>glycogène</b>, de nombreuses <b>mitochondries</b>, et surtout des <b>myofibrilles</b>, d'aspect strié. Chaque myofibrille est formée de <b>myofilaments</b>, faits de protéines :</p>
<ul><li>des filaments <b>fins</b> d'<b>actine</b> ;</li><li>des filaments <b>épais</b> de <b>myosine</b>, munis de « têtes » capables de se fixer sur l'actine.</li></ul>
<p class="def">Actine et myosine sont assemblées régulièrement en unités répétées, les <b>sarcomères</b>. Le sarcomère est l'unité de structure et de contraction du muscle strié.</p>
<p>Lors de la contraction, chaque sarcomère raccourcit d'environ un quart de sa longueur : les filaments d'actine <b>glissent</b> le long des filaments de myosine vers le centre du sarcomère. Les filaments eux-mêmes ne raccourcissent pas.</p>
<p>Les myofibrilles sont reliées à la membrane de la fibre par d'autres protéines, comme la <b>dystrophine</b>.</p>
<div class="steps four"><div>Muscle<span>faisceaux de fibres</span></div><div>Fibre<span>cellule géante, plusieurs noyaux</span></div><div>Myofibrille<span>suite de sarcomères</span></div><div>Myofilaments<span>actine (fins), myosine (épais)</span></div></div>`,
      autrement: "Un muscle, c'est comme un câble fait de fils, eux-mêmes faits de fils plus fins. Tout au bout, des millions de petites unités, les sarcomères, raccourcissent en même temps.",
    },
    {
      t: 'Le mécanisme moléculaire de la contraction',
      html: `<p><b>Expérience :</b> on mesure la tension de fibres musculaires dont la membrane a été rendue perméable, placées dans différents milieux. Avec de l'ATP seul, la fibre ne se contracte pas. Avec de l'ATP et des ions <b>calcium</b> (Ca²⁺), elle se contracte. La contraction nécessite donc <b>ATP et Ca²⁺</b>.</p>
<p>À l'arrivée d'un message nerveux moteur, le potentiel d'action musculaire né à la plaque motrice parcourt la membrane de la fibre et s'enfonce dans la cellule par des replis, les <b>tubules T</b>, accolés au <b>réticulum sarcoplasmique</b>, réseau de membranes qui entoure les myofibrilles. Celui-ci libère alors du Ca²⁺ dans le cytoplasme. Le calcium <b>libère les sites de fixation</b> de la myosine sur l'actine. Le cycle se déroule alors ainsi :</p>
<ol><li>la tête de myosine, « armée » par l'hydrolyse d'un ATP, se fixe sur l'actine : un <b>pont</b> actine-myosine se forme ;</li>
<li>la tête <b>bascule</b> : elle tire le filament d'actine vers le centre du sarcomère ;</li>
<li>la fixation d'un <b>nouvel ATP</b> provoque la <b>rupture du pont</b> : la tête se détache ;</li>
<li>l'<b>hydrolyse</b> de cet ATP (ATP + H₂O → ADP + Pi + énergie) redresse la tête, qui peut se fixer un peu plus loin.</li></ol>
<p>Ce cycle se répète plusieurs fois par seconde, sur la plupart des têtes de myosine, tant qu'il y a de l'ATP et assez de Ca²⁺. Quand le Ca²⁺ est repompé dans le réticulum, le muscle se relâche.</p>
<p class="small"><b>Pour aller plus loin :</b> au repos, une protéine allongée, la tropomyosine, masque les sites de fixation de l'actine. Le Ca²⁺ se fixe sur une autre protéine, la troponine, qui déplace la tropomyosine et dégage les sites.</p>
<p class="def">L'<b>ATP</b> (adénosine triphosphate) est un nucléotide : adénine, ribose et trois groupements phosphate. Son <b>hydrolyse</b> libère l'énergie utilisée par la cellule. La fibre en consomme énormément et n'en a presque pas en réserve : elle doit le <b>régénérer en permanence</b>.</p>
<p>Après la mort, il n'y a plus d'ATP : les ponts actine-myosine ne peuvent plus se rompre, et les muscles restent bloqués. C'est la rigidité cadavérique.</p>`,
      autrement: "Les têtes de myosine rament le long de l'actine, comme des rameurs dans une barque. Le calcium donne le signal de départ ; l'ATP fournit l'énergie de chaque coup de rame et permet de lâcher prise.",
    },
    {
      t: 'Un trouble musculaire : la myopathie de Duchenne',
      html: `<p>La <b>myopathie de Duchenne</b> est une maladie génétique qui touche tous les muscles. Elle provoque un affaiblissement progressif des muscles des membres et du tronc, qui conduit à une grave incapacité motrice, puis cardiaque et respiratoire.</p>
<p>Elle est due à des <b>mutations</b> du gène de la <b>dystrophine</b>, situé sur le <b>chromosome X</b>. Elle touche surtout les garçons (environ 1 naissance de garçon sur 3 500), qui n'ont qu'un chromosome X.</p>
<p class="def">La dystrophine relie les filaments d'actine, à travers la membrane, à la matrice qui entoure la fibre. Elle donne à la fibre la solidité nécessaire pour supporter des contractions répétées. Sans dystrophine, les fibres s'abîment à chaque contraction et <b>dégénèrent</b>.</p>`,
      autrement: "La dystrophine, ce sont les amarres qui attachent la machinerie de contraction à la paroi de la cellule. Sans amarres, chaque contraction déchire un peu plus la fibre.",
    },
    {
      t: "Régénérer l'ATP : trois voies",
      html: `<p>L'hydrolyse de l'ATP libère de l'énergie ; à l'inverse, sa synthèse en consomme : <b>ADP + Pi + énergie → ATP + H₂O</b>. Comme l'ATP n'est presque pas stocké, la fibre doit en régénérer aussi vite qu'elle en utilise. Selon la durée et l'intensité de l'effort, elle utilise trois voies :</p>
<div class="tbl"><table><thead><tr><th></th><th>Phosphocréatine</th><th>Fermentation lactique</th><th>Respiration cellulaire</th></tr></thead><tbody>
<tr><td>Dioxygène</td><td>Non</td><td>Non (anaérobie)</td><td>Oui (aérobie)</td></tr>
<tr><td>Lieu</td><td>Cytoplasme</td><td>Cytoplasme (hyaloplasme)</td><td>Cytoplasme puis mitochondrie</td></tr>
<tr><td>Oxydation du glucose</td><td>—</td><td>Incomplète</td><td>Complète</td></tr>
<tr><td>Rendement</td><td>1 ATP par phosphocréatine</td><td>2 ATP par glucose</td><td>≈ 36 ATP par glucose</td></tr>
<tr><td>Produits</td><td>Créatine</td><td>Lactate</td><td>CO₂ + H₂O</td></tr>
<tr><td>Effort</td><td>Quelques secondes (départ d'un sprint)</td><td>Intense, quelques dizaines de secondes à quelques minutes</td><td>Long et modéré (endurance)</td></tr></tbody></table></div>
<p><b>Phosphocréatine :</b> son hydrolyse libère de l'énergie, aussitôt utilisée pour transformer l'ADP en ATP ; les deux réactions sont <b>couplées</b> par la même enzyme. La réserve est épuisée en quelques secondes.</p>`,
      autrement: "La phosphocréatine, c'est la petite monnaie dans la poche : immédiate mais vite épuisée. La fermentation, c'est le distributeur d'à côté : rapide mais il donne peu. La respiration, c'est la banque : plus lente à démarrer, mais elle donne beaucoup.",
    },
    {
      t: 'La respiration cellulaire en trois étapes',
      html: `<p>La respiration est une suite d'<b>oxydoréductions</b>. Le transporteur d'électrons <b>NAD⁺</b> (oxydé) capte des électrons et des protons arrachés aux molécules organiques et devient <b>NADH,H⁺</b> (réduit) ; il les cède plus tard à la chaîne respiratoire.</p>
<div class="tbl"><table><thead><tr><th>Étape</th><th>Lieu</th><th>Bilan pour 1 glucose</th><th>ATP</th></tr></thead><tbody>
<tr><td><b>1. Glycolyse</b> : oxydation partielle du glucose</td><td>Hyaloplasme</td><td>C₆H₁₂O₆ + 2 NAD⁺ → 2 pyruvates + 2 NADH,H⁺</td><td>2</td></tr>
<tr><td><b>2. Cycle de Krebs</b> : oxydation complète du pyruvate</td><td>Matrice de la mitochondrie</td><td>2 pyruvates + 10 NAD⁺ + 6 H₂O → 6 CO₂ + 10 NADH,H⁺</td><td>2</td></tr>
<tr><td><b>3. Chaîne respiratoire</b> : réoxydation des composés réduits</td><td>Crêtes de la membrane interne</td><td>12 NADH,H⁺ + 6 O₂ → 12 NAD⁺ + 12 H₂O</td><td>32</td></tr></tbody></table></div>
<p>La <b>chaîne respiratoire</b> est une série de transporteurs d'électrons enchâssés dans la membrane interne. Les électrons des NADH,H⁺ y circulent jusqu'au <b>dioxygène</b>, accepteur final, réduit en <b>eau</b>. Ce transport fait passer des protons H⁺ de la matrice vers l'espace intermembranaire : le <b>gradient de protons</b> obtenu alimente des enzymes de la membrane interne, les <b>ATP synthases</b>, qui produisent l'ATP.</p>
<p class="def">Bilan : C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O, couplé à la synthèse d'environ <b>36 ATP</b> (2 + 2 + 32). Le CO₂ vient du cycle de Krebs ; l'eau, de la chaîne respiratoire.</p>
<p><b>Fermentation lactique :</b> sans dioxygène, les NADH,H⁺ de la glycolyse ne peuvent pas être réoxydés par la chaîne respiratoire. Le pyruvate est alors réduit en <b>lactate</b>, ce qui régénère le NAD⁺ et permet à la glycolyse de continuer. Bilan : glucose → 2 lactates, avec <b>2 ATP</b> seulement. Plus rapide que la respiration, elle soutient les efforts intenses et brefs.</p>`,
      autrement: "Le glucose est démonté en trois ateliers : on le coupe en deux dans le cytoplasme, on le brûle complètement dans la mitochondrie, puis les électrons récupérés font tourner une turbine, l'ATP synthase, qui fabrique l'essentiel de l'ATP.",
    },
    {
      t: 'Comment le sait-on ? Les expériences',
      html: `<ul><li><b>Cellules de navet et bleu de méthylène.</b> Ce colorant bleu devient incolore quand il est réduit. Avec des cellules de navet vivantes et du glucose, il se décolore ; avec du navet ébouillanté, dont les enzymes sont détruites, il reste bleu. Conclusion : les cellules réalisent une <b>oxydoréduction</b> catalysée par des enzymes : le glucose est oxydé.</li>
<li><b>Levures et dioxygène.</b> En mesurant le dioxygène dans une cuve, on observe qu'après ajout de glucose, des levures riches en mitochondries consomment du dioxygène (respiration). Des levures mutantes, aux mitochondries rares, n'en consomment presque pas et produisent de l'éthanol (fermentation).</li>
<li><b>Mitochondries isolées.</b> Placées dans un milieu oxygéné avec de l'ADP et du Pi, des mitochondries isolées consomment du dioxygène quand on leur fournit du pyruvate, mais pas du glucose : la glycolyse a lieu hors de la mitochondrie.</li>
<li><b>Fractions de mitochondries.</b> Seuls les fragments de <b>membrane interne</b> oxydent les NADH,H⁺ en présence de dioxygène et produisent de l'ATP : ils contiennent la chaîne respiratoire et les ATP synthases (80 % de protéines). La <b>matrice</b> contient les enzymes qui dégradent le pyruvate.</li></ul>`,
      autrement: "Chaque expérience répond à une question : y a-t-il une oxydation ? Faut-il des mitochondries ? Où, dans la mitochondrie, se fabrique l'ATP ? Mises bout à bout, elles reconstituent tout le mécanisme.",
    },
    {
      t: 'Fibres lentes, fibres rapides, entraînement',
      html: `<p>Un muscle contient deux grands types de fibres :</p>
<div class="tbl"><table><thead><tr><th></th><th>Fibres lentes (type 1, rouges)</th><th>Fibres rapides (type 2, blanches)</th></tr></thead><tbody>
<tr><td>Mitochondries</td><td>Nombreuses</td><td>Peu nombreuses</td></tr>
<tr><td>Voie principale</td><td>Respiration</td><td>Fermentation lactique</td></tr>
<tr><td>Caractéristiques</td><td>Résistantes à la fatigue, peu puissantes</td><td>Très puissantes, vite fatiguées</td></tr>
<tr><td>Efforts</td><td>Endurance (marathon)</td><td>Courts et intenses (sprint, saut)</td></tr></tbody></table></div>
<p>L'<b>entraînement</b> modifie les fibres : en endurance, une partie des fibres rapides adopte un fonctionnement plus oxydatif, et le nombre de mitochondries augmente ; la musculation augmente le volume des fibres.</p>
<p>Le <b>dopage</b> par des <b>stéroïdes anabolisants</b>, molécules de synthèse dérivées de la testostérone, agit sur les récepteurs à la testostérone des fibres musculaires : il augmente la masse et la force musculaires. Ces substances sont <b>interdites</b> et dangereuses : lésions musculaires et tendineuses, troubles cardiaques et du foie, cancers, stérilité, masculinisation du corps.</p>`,
      autrement: "Le marathonien et le sprinteur n'ont pas les mêmes muscles : l'un a surtout des fibres « diesel » endurantes, l'autre des fibres « turbo » puissantes mais vite essoufflées.",
    },
    {
      t: 'La glycémie, une valeur régulée',
      html: `<p class="def">La <b>glycémie</b> est la concentration de glucose dans le plasma sanguin. Elle reste proche de <b>1 g/L</b> (environ 0,7 à 1,1 g/L à jeun).</p>
<p>Le glucose du sang provient de l'<b>alimentation</b> après la digestion, ou des <b>réserves</b> de l'organisme. Il est consommé en permanence, en particulier par les neurones et, pendant l'effort, par les muscles. Une <b>hypoglycémie</b> menace rapidement le cerveau ; une <b>hyperglycémie</b> durable abîme les vaisseaux et les organes.</p>
<ul><li><b>Glycogénogenèse</b> : synthèse de <b>glycogène</b> à partir du glucose, dans le foie et les muscles, quand la glycémie est élevée.</li>
<li><b>Glycogénolyse</b> : dégradation du glycogène en glucose.</li>
<li><b>Néoglucogenèse</b> : fabrication de glucose par le foie à partir de molécules non glucidiques.</li>
<li>Le tissu adipeux stocke aussi de l'énergie sous forme de <b>triglycérides</b>.</li></ul>
<p class="def">Le muscle utilise son glycogène pour lui-même. Seul le <b>foie</b> peut <b>libérer du glucose dans le sang</b>.</p>
<div class="tbl"><table><thead><tr><th></th><th>Après un repas</th><th>À jeun</th><th>Pendant un effort</th></tr></thead><tbody>
<tr><td>Glycémie</td><td>Monte un peu, puis revient vers 1 g/L</td><td>Stable, proche de 1 g/L</td><td>Stable, proche de 1 g/L</td></tr>
<tr><td>Organe source</td><td>L'<b>intestin</b> (glucose de la digestion)</td><td>Le <b>foie</b> (glycogénolyse, néoglucogenèse)</td><td>Le <b>foie</b></td></tr>
<tr><td>Organes qui prélèvent</td><td>Foie, muscles, tissu adipeux (stockage)</td><td>Cerveau, muscles au repos</td><td>Surtout les <b>muscles</b>, gros consommateurs</td></tr></tbody></table></div>
<p><b>Comment le sait-on ?</b></p>
<ul><li><b>Glucose radioactif</b> : après un repas contenant du glucose marqué, la radioactivité se retrouve dans le <b>foie</b> et les <b>muscles</b> (glycogène) et dans le <b>tissu adipeux</b> (triglycérides) : ce sont les organes de stockage.</li>
<li><b>Colorer le glycogène</b> (TP, ECE) : l'eau iodée colore le glycogène en brun-rouge (l'amidon des végétaux, en bleu-noir). Sur des coupes, le glycogène apparaît dans les cellules du foie et des muscles ; dans un muscle, il est bien moins abondant après un effort : il a servi de carburant.</li>
<li><b>Le foie lavé de Claude Bernard</b> (1855) : un foie lavé à l'eau jusqu'à ce qu'il n'y ait plus de glucose en libère de nouveau quelques heures plus tard ; un muscle lavé, non. Le foie fabrique donc du glucose à partir de ses réserves (glycogène) et le libère.</li>
<li><b>Une enzyme qui fait la différence</b> : foie et muscle possèdent les enzymes de synthèse et de dégradation du glycogène, mais seul le foie possède la <b>glucose-6-phosphatase</b>, indispensable pour faire sortir le glucose de la cellule vers le sang.</li></ul>`,
      autrement: "Le foie est le banquier du glucose : il range quand il y en a trop et redonne quand il en manque. Le muscle, lui, garde ses réserves pour son propre usage.",
    },
    {
      t: 'Insuline et glucagon : un système de régulation',
      html: `<p>Le <b>pancréas</b> contient des îlots de cellules qui mesurent la glycémie en permanence et sécrètent deux hormones :</p>
<div class="tbl"><table><thead><tr><th></th><th>Glycémie ↑ (après un repas)</th><th>Glycémie ↓ (à jeun, à l'effort)</th></tr></thead><tbody>
<tr><td>Capteurs</td><td>Cellules <b>β</b> : sécrètent l'<b>insuline</b>, hormone hypoglycémiante</td><td>Cellules <b>α</b> : sécrètent le <b>glucagon</b>, hormone hyperglycémiante</td></tr>
<tr><td>Action</td><td>Fixée sur ses récepteurs, l'insuline fait entrer le glucose dans les cellules du foie, des muscles et du tissu adipeux (transporteurs) et favorise son stockage (glycogénogenèse)</td><td>Fixé sur les récepteurs des cellules du foie, le glucagon déclenche la glycogénolyse et la sortie du glucose dans le sang</td></tr>
<tr><td>Résultat</td><td>La glycémie redescend vers 1 g/L</td><td>La glycémie remonte vers 1 g/L</td></tr></tbody></table></div>
<p>C'est une <b>boucle de régulation</b> : capteurs, messagers (hormones) et effecteurs ramènent la glycémie vers sa valeur de référence.</p>
<p><b>Comment le sait-on ?</b> L'<b>ablation du pancréas</b> chez l'animal provoque une forte hyperglycémie, mortelle ; une greffe de pancréas, n'importe où dans le corps pourvu qu'elle soit reliée à la circulation sanguine, rétablit une glycémie normale. Le pancréas agit donc par le <b>sang</b> : il a une fonction <b>endocrine</b>, assurée par les <b>îlots de Langerhans</b> (cellules α et β), dispersés au milieu du tissu qui fabrique les sucs digestifs.</p>
<ul><li>Le message hormonal est codé par la <b>concentration</b> des hormones dans le sang. C'est le <b>rapport insuline / glucagon</b> qui décide si le foie stocke ou libère du glucose.</li>
<li>Les cellules du <b>foie</b> ont des récepteurs à l'insuline et au glucagon. Les cellules des <b>muscles</b> et du <b>tissu adipeux</b> ont des récepteurs à l'insuline, mais pas au glucagon.</li>
<li>Dans les muscles et le tissu adipeux, l'insuline fait monter vers la membrane des <b>transporteurs de glucose</b> (GLUT4), stockés dans des vésicules : le glucose entre davantage dans la cellule, où il est stocké (glycogène, triglycérides).</li></ul>`,
      autrement: "L'insuline ouvre les portes des cellules pour ranger le sucre ; le glucagon ouvre le coffre du foie pour le ressortir. Les deux ensemble tiennent la glycémie autour de 1 g/L.",
    },
    {
      t: 'Les diabètes',
      html: `<p class="def">Le <b>diabète</b> est une <b>hyperglycémie chronique</b> : glycémie à jeun supérieure ou égale à <b>1,26 g/L</b> (à deux reprises), ou supérieure ou égale à <b>2 g/L</b> à n'importe quel moment de la journée.</p>
<div class="tbl"><table><thead><tr><th></th><th>Diabète de type 1</th><th>Diabète de type 2</th></tr></thead><tbody>
<tr><td>Cause</td><td><b>Maladie auto-immune</b> : des lymphocytes T détruisent les cellules β ; l'insuline n'est presque plus produite</td><td><b>Insulinorésistance</b> : les cellules cibles répondent mal à l'insuline ; le pancréas en produit d'abord plus, puis les cellules β s'épuisent</td></tr>
<tr><td>Qui ?</td><td>Souvent l'enfant ou l'adulte jeune</td><td>Le plus fréquent ; favorisé par le surpoids, la sédentarité et des facteurs génétiques</td></tr>
<tr><td>Traitement</td><td>Injections d'insuline, à vie</td><td>Alimentation équilibrée et activité physique, puis médicaments, parfois insuline</td></tr></tbody></table></div>
<p>Symptômes : urines abondantes contenant du glucose, soif intense, amaigrissement (surtout dans le type 1). Complications à long terme : atteintes des yeux (risque de cécité), des reins, des nerfs, du cœur et des vaisseaux.</p>
<p><b>Des maladies multifactorielles</b> : dans les deux cas, des facteurs <b>génétiques</b> et des facteurs <b>environnementaux</b> interagissent.</p>
<ul><li><b>Type 1</b> : certains allèles (dits <b>de susceptibilité</b>, notamment des gènes du système immunitaire HLA) augmentent le risque. Exemple de données d'études familiales : risque d'environ 0,4 % dans la population générale, environ 5 % si un parent est atteint, environ 50 % pour le vrai jumeau d'un malade. Comme ce risque n'est pas de 100 % entre vrais jumeaux, l'environnement compte aussi : certaines infections virales (virus Coxsackie B4), l'alimentation précoce… Des <b>anticorps dirigés contre les îlots</b> apparaissent dans le sang des années avant les symptômes ; ils servent au diagnostic.</li>
<li><b>Type 2</b> : il touche surtout les adultes de plus de 40 ans ; la grande majorité des malades sont en surpoids ou obèses. Le risque est très élevé quand un vrai jumeau est atteint, élevé quand un parent l'est. Dans environ 5 % des cas, un seul gène est en cause (diabète <b>monogénique</b>) ; dans la plupart des cas, de nombreux gènes ont chacun un petit effet (<b>polygénique</b>). Sa forte progression dans le monde s'explique surtout par le <b>mode de vie</b> : alimentation trop riche en sucres et en graisses, <b>sédentarité</b>.</li>
<li><b>Évolution du type 2</b> : au début, les cellules β compensent l'insulinorésistance en augmentant leur nombre et leur activité (masse fonctionnelle) : la glycémie reste presque normale. Puis elles s'épuisent : la sécrétion d'insuline chute et l'hyperglycémie s'installe.</li></ul>`,
      autrement: "Type 1 : la clé (insuline) a disparu. Type 2 : la clé existe, mais la serrure fonctionne mal, et à force de forcer, le fabricant de clés s'épuise.",
    },
  ],
  chezNous: "Le <b>riz</b>, base de l'alimentation à Madagascar, est riche en amidon : après un grand plat de riz, la glycémie monte et l'insuline est sécrétée pour stocker ce glucose. Le <b>diabète de type 2</b> progresse dans les villes malgaches avec la sédentarité et les boissons sucrées : bouger chaque jour et limiter le sucre sont les meilleures préventions.",
  defs: [
    ['Ligament', "Tissu qui relie les os entre eux."],
    ['Tendon', "Tissu qui relie un muscle à un os."],
    ['Muscles antagonistes', "Muscles aux actions opposées : l'un se contracte quand l'autre se relâche."],
    ['Fibre musculaire', "Cellule musculaire géante, à plusieurs noyaux."],
    ['Myofibrille', "Assemblage de myofilaments d'actine et de myosine, d'aspect strié."],
    ['Sarcomère', "Unité de structure et de contraction de la myofibrille."],
    ['Actine / myosine', "Protéines des filaments fins (actine) et épais (myosine, à têtes mobiles)."],
    ['Réticulum sarcoplasmique', "Réserve de Ca²⁺ de la fibre, libéré à l'arrivée du message nerveux."],
    ['ATP', "Adénosine triphosphate : nucléotide dont l'hydrolyse (ATP → ADP + Pi) fournit l'énergie de la cellule."],
    ['Dystrophine', "Protéine qui relie l'actine à la matrice autour de la fibre ; absente dans la myopathie de Duchenne."],
    ['Phosphocréatine', "Réserve qui régénère très vite l'ATP, pendant quelques secondes."],
    ['NAD⁺ / NADH,H⁺', "Transporteur d'électrons : NAD⁺ (oxydé) capte électrons et protons, NADH,H⁺ (réduit) les cède à la chaîne respiratoire."],
    ['Glycolyse', "Oxydation partielle du glucose en 2 pyruvates, dans le cytoplasme (2 ATP)."],
    ['ATP synthase', "Enzyme de la membrane interne de la mitochondrie qui produit l'ATP grâce au gradient de protons."],
    ['Fermentation lactique', "Voie sans O₂ : pyruvate → lactate ; 2 ATP par glucose."],
    ['Cycle de Krebs', "Oxydation complète du pyruvate dans la matrice mitochondriale ; libère du CO₂."],
    ['Chaîne respiratoire', "Sur les crêtes mitochondriales, réoxyde les composés réduits ; O₂ réduit en H₂O ; produit la majorité de l'ATP."],
    ['Respiration cellulaire', "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O ; ≈ 36 ATP par glucose."],
    ['Fibres lentes / rapides', "Type 1 : nombreuses mitochondries, endurance. Type 2 : fermentation, efforts courts et intenses."],
    ['Glycémie', "Concentration de glucose dans le plasma, proche de 1 g/L."],
    ['Glycogénogenèse / glycogénolyse', "Synthèse / dégradation du glycogène."],
    ['Insuline', "Hormone hypoglycémiante, sécrétée par les cellules β du pancréas."],
    ['Glucagon', "Hormone hyperglycémiante, sécrétée par les cellules α du pancréas."],
    ['Diabète', "Hyperglycémie chronique : ≥ 1,26 g/L à jeun ou ≥ 2 g/L à tout moment."],
    ['Îlots de Langerhans', "Amas de cellules endocrines du pancréas (cellules α et β) qui sécrètent glucagon et insuline dans le sang."],
    ['Glucose-6-phosphatase', "Enzyme présente dans le foie (pas dans le muscle) qui permet de libérer du glucose dans le sang."],
    ['Insulinorésistance', "Mauvaise réponse des cellules cibles (foie, muscles, tissu adipeux) à l'insuline ; à l'origine du diabète de type 2."],
    ['Maladie auto-immune', "Maladie où le système immunitaire attaque les cellules de l'organisme (ex. : diabète de type 1, myasthénie)."],
  ],
  fiche: {
    essentiel: [
      "Articulation : os + ligaments (os-os) + muscles + tendons (muscle-os). Muscles <b>antagonistes</b> : l'un se contracte, l'autre se relâche.",
      "Muscle → fibres (cellules géantes, plusieurs noyaux) → myofibrilles → sarcomères → actine (fins) et myosine (épais).",
      "Contraction : les filaments <b>glissent</b>, le sarcomère raccourcit (≈ ¼) ; besoin de <b>Ca²⁺</b> (réticulum sarcoplasmique) et d'<b>ATP</b>.",
      "Cycle : pont actine-myosine → bascule de la tête → fixation d'ATP = rupture du pont → hydrolyse de l'ATP = tête réarmée.",
      "ATP + H₂O → ADP + Pi + énergie ; pas de réserve d'ATP : régénération permanente.",
      "Myopathie de Duchenne : mutation du gène de la <b>dystrophine</b> (chromosome X) → fibres qui dégénèrent.",
      "Phosphocréatine (quelques s) ; fermentation lactique (sans O₂, cytoplasme, 2 ATP, lactate) ; respiration (O₂, ≈ 36 ATP).",
      "Respiration : glycolyse (hyaloplasme, 2 ATP, NADH,H⁺) → cycle de Krebs (matrice, CO₂, 2 ATP) → chaîne respiratoire (crêtes, O₂ → H₂O, gradient de H⁺, ATP synthases, 32 ATP).",
      "Fermentation : pyruvate réduit en lactate pour régénérer le NAD⁺ ; oxydation incomplète, 2 ATP.",
      "Fibres lentes (type 1, mitochondries, endurance) / rapides (type 2, fermentation, sprint) ; l'entraînement les modifie.",
      "Glycémie ≈ 1 g/L ; réserves : glycogène (foie, muscles), triglycérides ; <b>seul le foie</b> libère du glucose dans le sang.",
      "Glycémie ↑ → cellules β → <b>insuline</b> → entrée et stockage du glucose. Glycémie ↓ → cellules α → <b>glucagon</b> → glycogénolyse hépatique.",
      "Diabète : ≥ 1,26 g/L à jeun. Type 1 : auto-immun, plus d'insuline → injections. Type 2 : insulinorésistance → hygiène de vie, médicaments.",
    ],
    retenir: "Le muscle convertit l'énergie de l'ATP en mouvement grâce au glissement actine-myosine ; il régénère cet ATP par trois voies selon l'effort, et l'organisme lui garantit du glucose grâce à la régulation de la glycémie par l'insuline et le glucagon.",
    pieges: [
      "Les filaments ne raccourcissent pas : ils glissent les uns sur les autres.",
      "La fixation de l'ATP détache la tête ; son hydrolyse la réarme. Sans ATP, les ponts restent bloqués (rigidité cadavérique).",
      "Le CO₂ est produit par le cycle de Krebs ; l'eau, par la chaîne respiratoire (O₂ réduit).",
      "Le glycogène des muscles ne remonte pas la glycémie : seul le foie le peut.",
      "Diabète de type 1 = plus d'insuline ; type 2 = insuline peu efficace.",
    ],
  },
  mind: [
    { t: 'Mouvement', items: ['Articulation', 'Tendons, ligaments', 'Muscles antagonistes'] },
    { t: 'Structure', items: ['Fibre multinucléée', 'Myofibrilles', 'Sarcomère', 'Actine, myosine', 'Dystrophine'] },
    { t: 'Contraction', items: ['Ca²⁺ du réticulum', 'Pont actine-myosine', 'Bascule', 'ATP : détachement'] },
    { t: 'ATP', items: ['Phosphocréatine', 'Fermentation : 2 ATP', 'Respiration : 36 ATP', 'Krebs, chaîne respiratoire'] },
    { t: 'Fibres', items: ['Lentes type 1', 'Rapides type 2', 'Entraînement', 'Dopage'] },
    { t: 'Glycémie', items: ['1 g/L', 'Foie', 'Insuline (β)', 'Glucagon (α)', 'Diabètes 1 et 2'] },
  ],
  interactifs: [
    { kind: 'graphe', titre: 'Lire un graphique : des levures qui respirent ?', consigne: "Deux souches de levures reçoivent du glucose à t = 2 min. Lis le graphique, puis réponds.", xlabel: 'Temps (min)', ylabel: 'O₂ dans le milieu (mg/L)', yunit: 'mg/L', ymin: 0, ymax: 9, series: [{ nom: 'Levures G (mitochondries abondantes)', col: '#2e86ab', pts: [[0, 8], [1, 7.9], [2, 7.8], [3, 7], [4, 6], [5, 5], [6, 4], [7, 3], [8, 2.1]] }, { nom: 'Levures P (mitochondries rares)', col: '#e4572e', pts: [[0, 8], [1, 7.98], [2, 7.95], [3, 7.9], [4, 7.85], [5, 7.8], [6, 7.75], [7, 7.7], [8, 7.65]] }],
      questions: [{ q: 'Quelle est la concentration en O₂ du milieu des levures G à 8 min ?', type: 'num', rep: 2.1, tol: 0.25, unit: 'mg/L', e: "On lit 2,1 mg/L sur la courbe bleue à t = 8 min." }, { q: 'Calcule la vitesse moyenne de consommation d\'O₂ des levures G entre 2 et 8 min.', type: 'num', rep: 0.95, tol: 0.1, unit: 'mg/L par min', e: '(7,8 − 2,1) / (8 − 2) = 5,7 / 6 ≈ 0,95 mg/L par minute.' }, { q: 'Quelle conclusion peux-tu tirer ?', type: 'qcm', o: ['Les levures G respirent grâce à leurs mitochondries ; les levures P presque pas', 'Les deux souches respirent autant', 'Les levures P consomment plus de glucose'], a: 0, e: "Seules les levures riches en mitochondries consomment beaucoup d'O₂ après l'ajout de glucose : la respiration a lieu dans les mitochondries." }], source: 'Données simplifiées pour l\'entraînement.' },
    { kind: 'contraction', titre: 'Animation : le cycle de la contraction', consigne: "Regarde le cycle, mets en pause, avance étape par étape. Puis retire l'ATP ou le calcium pour voir ce qui se passe." },
    { kind: 'sarcomere', titre: 'Contracte un sarcomère', consigne: "Fais glisser le curseur pour contracter le sarcomère, puis retire l'ATP ou le calcium pour voir ce qui se passe." },
    { kind: 'legende', titre: 'Complète le schéma de la respiration cellulaire', consigne: 'Place chaque étiquette dans la bonne case.', w: 560, h: 380, titreSchema: 'Les étapes de la respiration cellulaire',
      zones: [{ x: 8, y: 60, w: 544, h: 90, c: '#c98a00', t: 'Cytoplasme' }, { x: 8, y: 170, w: 544, h: 200, c: '#2c9a52', t: 'Mitochondrie' }],
      nodes: [
        { id: 'gl', x: 280, y: 24, w: 200, label: 'Glucose', fixe: true },
        { id: 'gy', x: 150, y: 110, w: 220, label: 'Glycolyse' },
        { id: 'py', x: 420, y: 110, w: 200, label: '2 pyruvates' },
        { id: 'kr', x: 150, y: 220, w: 220, label: 'Cycle de Krebs' },
        { id: 'co', x: 420, y: 220, w: 200, label: 'CO₂ libéré' },
        { id: 'ch', x: 150, y: 300, w: 240, label: 'Chaîne respiratoire' },
        { id: 'o2', x: 420, y: 300, w: 200, label: 'O₂ réduit en H₂O' },
        { id: 'at', x: 280, y: 352, w: 260, label: '≈ 36 ATP par glucose', fixe: true },
      ],
      edges: [['gl', 'gy', 'etape'], ['gy', 'py', 'etape'], ['py', 'kr', 'etape'], ['kr', 'co', 'etape'], ['kr', 'ch', 'etape'], ['ch', 'o2', 'etape'], ['ch', 'at', 'etape']],
      conclusion: "Glycolyse dans le cytoplasme ; cycle de Krebs dans la matrice (CO₂) ; chaîne respiratoire sur les crêtes (O₂ → H₂O), qui produit l'essentiel de l'ATP." },
    { kind: 'legende', titre: 'Complète la boucle de régulation de la glycémie', consigne: 'Place chaque étiquette dans la bonne case.', w: 560, h: 330, titreSchema: 'Régulation de la glycémie',
      zones: [{ x: 8, y: 70, w: 266, h: 250, c: '#d64545', t: 'Glycémie ↑' }, { x: 286, y: 70, w: 266, h: 250, c: '#2e86ab', t: 'Glycémie ↓' }],
      nodes: [
        { id: 'r', x: 280, y: 26, w: 300, label: 'Glycémie de référence ≈ 1 g/L', fixe: true },
        { id: 'b', x: 140, y: 120, w: 230, label: 'Cellules β du pancréas' },
        { id: 'a', x: 420, y: 120, w: 230, label: 'Cellules α du pancréas' },
        { id: 'i', x: 140, y: 200, w: 200, label: 'Insuline' },
        { id: 'g', x: 420, y: 200, w: 200, label: 'Glucagon' },
        { id: 's', x: 140, y: 280, w: 240, label: 'Glycogénogenèse' },
        { id: 'l', x: 420, y: 280, w: 240, label: 'Glycogénolyse (foie)' },
      ],
      edges: [['b', 'i', 'sang'], ['i', 's', 'sang'], ['a', 'g', 'sang'], ['g', 'l', 'sang']],
      conclusion: "Glycémie élevée : insuline, stockage du glucose. Glycémie basse : glucagon, le foie libère du glucose. Dans les deux cas, retour vers 1 g/L." },
  ],
  schema: {
    kind: 'flow',
    titre: 'Du repas au muscle : le trajet du glucose',
    consigne: 'Clique sur chaque étape pour suivre le glucose et les hormones qui le contrôlent.',
    steps: [
      { t: 'Repas', sub: 'glycémie ↑', d: 'Le glucose absorbé par l\'intestin fait monter la glycémie au-dessus de 1 g/L.' },
      { t: 'Cellules β', sub: 'pancréas', d: 'Elles détectent la hausse et sécrètent plus d\'insuline ; les cellules α sécrètent moins de glucagon.' },
      { t: 'Stockage', sub: 'foie, muscles, tissu adipeux', d: 'Sous l\'effet de l\'insuline, ces organes absorbent le glucose et le stockent : glycogène, triglycérides. La glycémie redescend.' },
      { t: 'Jeûne ou effort', sub: 'glycémie ↓', d: 'Entre les repas ou pendant l\'effort, la consommation fait baisser la glycémie.' },
      { t: 'Cellules α', sub: 'glucagon', d: 'Elles sécrètent plus de glucagon ; le foie dégrade son glycogène et fabrique du glucose, qu\'il libère dans le sang.' },
      { t: 'Muscle', sub: 'ATP', d: 'Le glucose entre dans la fibre musculaire, où respiration (ou fermentation) produit l\'ATP de la contraction.' },
    ],
  },
  quiz: [
    { q: 'Lors de la contraction, les filaments d\'actine et de myosine…', o: ['raccourcissent', 'glissent les uns sur les autres', 'se dissolvent'], a: 1, e: 'Les filaments gardent leur longueur ; c\'est le sarcomère qui raccourcit.', n: 'Contraction' },
    { q: 'Quelles sont les deux conditions de la contraction ?', o: ['Ca²⁺ et ATP', 'Insuline et glucose', 'O₂ et lactate'], a: 0, e: 'Le calcium libéré dans la cellule permet l\'accrochage de la myosine ; l\'ATP fournit l\'énergie du pivotement.', n: 'Contraction' },
    { q: 'La fermentation lactique produit, par molécule de glucose…', o: ['environ 36 ATP', '2 ATP', 'aucun ATP'], a: 1, e: '2 ATP seulement, contre environ 36 pour la respiration.', n: 'ATP' },
    { q: 'Où se déroulent le cycle de Krebs et la chaîne respiratoire ?', o: ['Dans le noyau', 'Dans la mitochondrie', 'Dans le cytoplasme'], a: 1, e: 'Dans la mitochondrie ; seule la glycolyse a lieu dans le cytoplasme.', n: 'ATP' },
    { q: 'Quel organe peut libérer du glucose dans le sang ?', o: ['Le muscle', 'Le foie', 'Le tissu adipeux'], a: 1, e: 'Seul le foie possède l\'enzyme qui libère le glucose dans le sang ; le glycogène musculaire reste au muscle.', n: 'Glycémie' },
    { q: 'Après un repas, quelle hormone est sécrétée en plus grande quantité ?', o: ['Le glucagon', 'L\'insuline', 'L\'adrénaline'], a: 1, e: 'Les cellules β détectent la hausse de la glycémie et sécrètent de l\'insuline, qui favorise le stockage.', n: 'Régulation' },
    { q: 'Le diabète de type 1 est dû…', o: ['à la destruction des cellules β par le système immunitaire', 'à un excès d\'insuline', 'à une mauvaise réponse des cellules à l\'insuline'], a: 0, e: 'Type 1 : maladie auto-immune, plus d\'insuline. La mauvaise réponse à l\'insuline correspond au type 2.', n: 'Diabètes' },
    { q: 'Pendant un sprint de 10 secondes, l\'ATP est surtout régénéré par…', o: ['la respiration', 'la phosphocréatine et la fermentation', 'la néoglucogenèse'], a: 1, e: 'Pour un effort bref et intense, la cellule utilise les voies rapides : phosphocréatine puis fermentation lactique.', n: 'ATP' },
  ],
  game: {
    kind: 'classify',
    titre: 'Insuline ou glucagon ?',
    consigne: 'Pour chaque situation ou effet, décide quelle hormone est en jeu.',
    cats: ['Insuline', 'Glucagon'],
    items: [
      ['Sécrétée par les cellules β du pancréas.', 0, 'Les cellules β produisent l\'insuline.'],
      ['Sa sécrétion augmente pendant une nuit de jeûne.', 1, 'La glycémie baisse : le glucagon fait libérer du glucose par le foie.'],
      ['Elle favorise le stockage du glucose en glycogène.', 0, 'L\'insuline fait baisser la glycémie en faisant stocker le glucose.'],
      ['Elle stimule la glycogénolyse dans le foie.', 1, 'Le glucagon fait dégrader le glycogène du foie en glucose.'],
      ['Sa sécrétion augmente une heure après un plat de riz.', 0, 'La glycémie monte après le repas : sécrétion d\'insuline.'],
      ['Sécrétée par les cellules α du pancréas.', 1, 'Les cellules α produisent le glucagon.'],
      ['Elle manque dans le diabète de type 1.', 0, 'Les cellules β sont détruites : plus d\'insuline.'],
      ['Elle stimule la néoglucogenèse.', 1, 'Le glucagon pousse le foie à fabriquer du glucose.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : glycémie et effort',
    duree: '40 minutes',
    contexte: `<p>On mesure chez un coureur la glycémie et les concentrations d'insuline et de glucagon au repos, puis après 1 h et 2 h de course à allure modérée, sans boire ni manger.</p>
<div class="tbl"><table><thead><tr><th></th><th>Repos</th><th>1 h de course</th><th>2 h de course</th></tr></thead><tbody>
<tr><td>Glycémie (g/L)</td><td>1,00</td><td>0,95</td><td>0,85</td></tr>
<tr><td>Insuline (unités arbitraires)</td><td>10</td><td>6</td><td>4</td></tr>
<tr><td>Glucagon (unités arbitraires)</td><td>50</td><td>90</td><td>140</td></tr>
<tr><td>Glycogène du foie (% de la valeur au repos)</td><td>100</td><td>55</td><td>20</td></tr></tbody></table></div>
<p class="note">Valeurs simplifiées pour l'entraînement.</p>`,
    questions: [
      'Décrivez l\'évolution de la glycémie pendant la course. Pourquoi baisse-t-elle ?',
      'Mettez en relation les variations d\'insuline et de glucagon avec celle de la glycémie.',
      'Expliquez l\'évolution du glycogène du foie.',
      'Pourquoi conseille-t-on aux coureurs de longue distance de manger des glucides pendant l\'effort ?',
    ],
    corrige: [
      'La glycémie baisse de 1,00 à 0,85 g/L en 2 h. Les muscles consomment beaucoup de glucose pour produire l\'ATP de la contraction (respiration), et aucun apport alimentaire ne compense.',
      'Quand la glycémie baisse, les cellules β sécrètent moins d\'insuline (10 → 4) et les cellules α plus de glucagon (50 → 140). Moins d\'insuline : moins de stockage. Plus de glucagon : le foie libère du glucose. Ces réponses limitent la baisse de la glycémie.',
      'Le glycogène du foie passe de 100 % à 20 % : sous l\'effet du glucagon, le foie dégrade son glycogène (glycogénolyse) et libère le glucose dans le sang pour approvisionner les muscles et le cerveau.',
      'Après 2 h, les réserves du foie sont presque épuisées ; la néoglucogenèse ne suffit pas toujours. Si la glycémie chute trop, le cerveau manque de glucose (malaise, « coup de barre ») et les muscles faiblissent. Des glucides pendant l\'effort maintiennent la glycémie et épargnent les réserves.',
    ],
  },
  methode: {
    titre: 'Réussir les exercices sur le muscle et la glycémie',
    etapes: [
      ['Capteur, message, effecteur', 'Pour toute régulation, nomme le capteur (cellules α ou β), le message (hormone) et l\'effecteur (foie, muscles, tissu adipeux).'],
      ['Lis les sens de variation', 'Glycémie ↓ → insuline ↓ et glucagon ↑. Fais un petit tableau de flèches au brouillon.'],
      ['Respiration ou fermentation ?', 'Regarde la présence de dioxygène, la durée et l\'intensité de l\'effort, la production de lactate.'],
      ['Un schéma du sarcomère', 'Dessine-le relâché puis contracté : filaments de même longueur, zone de recouvrement plus grande.'],
    ],
  },
  ressources: [
    ['Vidéo proposée en cours : la myopathie de Duchenne', 'https://www.youtube.com/watch?v=qdZcWnwLl8A'],
    ["Vidéo proposée en cours : dissection d'une patte de grenouille", 'https://www.youtube.com/watch?v=3htO21yOMmU'],
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Annabac 2024 SVT (Hatier) : fiche 9 « La régulation de la glycémie » (p. 256-258), sujets 19 à 22 (p. 180-213)', ''],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 12 (p. 283-310)', ''],
  ],
};

const stress = {
  id: 'svt-stress',
  subject: 'svt',
  title: 'Les réponses de l\'organisme face au stress',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « Corps humain et santé », partie « Comportements et stress : vers une vision intégrée de l\'organisme ».',
  duree: 'Environ 2 h',
  intro: `<p>Un chien surgit en aboyant : ton cœur s'accélère, ta respiration aussi, tu es prêt à fuir. Le jour d'un examen, même chose. C'est la <b>réponse de stress</b> : une réaction de l'organisme pour faire face à une menace.</p>
<p>Ce chapitre montre comment <b>système nerveux et hormones</b> travaillent ensemble dans cette réponse, comment elle s'arrête, et ce qui se passe quand le stress dure trop longtemps.</p>`,
  revExtra: {
    sous: "Alarme (adrénaline) → résistance (cortisol) → résilience (rétrocontrôle) ; et quand ça déborde : le stress chronique.",
    sections: {
      0: { mnemo: "<b>A-R-R</b> comme une course : <b>A</b>larme = le départ en sprint, <b>R</b>ésistance = l'endurance, <b>R</b>ésilience = la récupération après la ligne d'arrivée.",
        intrus: [[['Le froid', 'Un examen', 'La peur d\'un chien', 'Une glycémie normale'], 3, "Une glycémie normale ne menace pas l'équilibre : ce n'est pas un agent stresseur."]] },
      1: { mnemo: "<b>M</b>édullo = <b>M</b>ilieu de la surrénale = adrénaline, la réponse <b>M</b>inute (rapide).",
        intrus: [[['Cœur plus rapide', 'Pupilles dilatées', 'Glycémie qui monte', 'Digestion accélérée'], 3, "L'adrénaline met la digestion en pause : l'énergie va aux muscles et au cerveau."]] },
      2: { mnemo: "<b>C</b>ortico = <b>C</b>ontour de la surrénale = <b>C</b>ortisol, la réponse qui <b>C</b>ontinue. Et l'ordre : « <b>C</b>RH <b>A</b>vant <b>C</b>ortisol » : CRH → ACTH → cortisol.",
        vf: [["La CRH circule dans tout le sang avant d'atteindre l'hypophyse.", false, "Elle passe directement de l'hypothalamus à l'hypophyse par un petit réseau de capillaires."]] },
      3: { mnemo: "Le cortisol est un <b>thermostat</b> : quand la pièce est assez chaude, il coupe le chauffage (CRH et ACTH)." },
      4: { mnemo: "Stress chronique : les <b>freins</b> (hippocampe, cortex préfrontal) rétrécissent, l'<b>accélérateur</b> (amygdale) grossit." },
      6: { mnemo: "La benzodiazépine ne remplace pas le frein (GABA) : elle <b>appuie plus fort dessus</b>.",
        vf: [["Une benzodiazépine seule, sans GABA, ouvre le canal à chlorure.", false, "Elle renforce l'effet du GABA mais ne l'ouvre pas seule."]] },
      7: { intrus: [[['Activité physique', 'Respiration lente', 'Méditation', 'Café toute la journée'], 3, "La caféine stimule l'organisme : elle n'aide pas à gérer le stress."]] },
    },
  },
  kholle: ["Qu'est-ce que le stress aigu ? Présente les différentes phases de son installation et de sa sortie, avec un schéma.", "Comment le cortisol permet-il le retour à l'équilibre ?", "Pourquoi le stress chronique est-il un dérèglement du système de réponse au stress ?", "Comment agissent les benzodiazépines ? Quelles sont leurs limites ?"],
  sections: [
    {
      t: 'Le stress aigu, une réponse adaptative',
      html: `<p class="def">Le <b>stress aigu</b> est l'ensemble des réponses <b>adaptatives</b> de l'organisme face à un <b>agent stresseur</b>, c'est-à-dire un facteur qui menace son équilibre physique ou psychique.</p>
<p>On distingue trois catégories d'agents stresseurs :</p>
<ul><li><b>physiques</b> : le froid, une douleur, une blessure, une <b>hypoglycémie</b> (menace pour les neurones, qui utilisent surtout du glucose) ;</li>
<li><b>cognitifs</b> : un examen, une tâche difficile à réaliser vite ;</li>
<li><b>émotionnels</b> : la peur face à un danger, une dispute.</li></ul>
<p>Quel que soit l'agent stresseur, la réponse est <b>stéréotypée</b> (toujours la même) et se déroule en <b>trois phases</b> :</p>
<div class="steps"><div>1. Alarme<span>quelques secondes : adrénaline</span></div><div>2. Résistance<span>minutes à heures : cortisol</span></div><div>3. Résilience<span>retour à l'équilibre</span></div></div>
<p>Ces réponses mobilisent le <b>système nerveux</b> et des <b>hormones</b>. Elles permettent à l'individu d'adopter un comportement approprié : fuir, combattre, ou s'immobiliser. Si l'équilibre ne revient pas, une phase d'<b>épuisement</b> s'installe : c'est le stress chronique.</p>
<p class="def">Une <b>hormone</b> est une molécule sécrétée par une glande dans le sang, qui agit à distance et à faible concentration sur des cellules cibles possédant des récepteurs spécifiques.</p>`,
      autrement: "Le stress aigu, c'est le mode « alerte » de ton corps : il démarre au quart de tour (alarme), tient la distance (résistance), puis s'éteint (résilience). Il est fait pour t'aider, pas pour te nuire.",
    },
    {
      t: "La phase d'alarme : l'adrénaline en quelques secondes",
      html: `<p>Les informations des organes des sens arrivent au <b>système limbique</b>, en partie directement par le thalamus, avant même d'être analysées par le cortex. Le système limbique regroupe plusieurs structures :</p>
<ul><li>l'<b>amygdale</b>, impliquée dans les émotions, en particulier la peur ;</li>
<li>l'<b>hippocampe</b>, impliqué dans la mémoire et les apprentissages ;</li>
<li>l'<b>hypothalamus</b>, à la base de l'encéphale, dont certains neurones sécrètent des hormones ;</li>
<li>le <b>cortex préfrontal</b>, qui adapte le comportement aux situations nouvelles.</li></ul>
<p><b>Comment le sait-on ?</b> Par <b>IRM fonctionnelle</b> : chez une personne qui écoute une musique terrifiante, deux petites zones à la base de chaque hémisphère, les amygdales, s'activent ; elles ne s'activent pas avec une musique neutre. L'amygdale intervient donc dans la réponse au stress.</p>
<p>L'hypothalamus active le <b>système nerveux sympathique</b> : un message nerveux descend par la moelle épinière jusqu'aux <b>médullosurrénales</b>, au centre des glandes surrénales, situées au-dessus des reins. Elles libèrent de l'<b>adrénaline</b> dans le sang, d'autant plus que la fréquence des potentiels d'action est élevée.</p>
<p class="def">Le message <b>nerveux</b> (fréquence de potentiels d'action) est converti en message <b>hormonal</b> (concentration d'adrénaline dans le sang).</p>
<p>Effets de l'adrénaline : <b>fréquences cardiaque et respiratoire</b> augmentées, bronches dilatées, <b>glycémie</b> augmentée par libération du glucose stocké dans le foie (<b>glycogénolyse</b>), pupilles dilatées, chair de poule. Muscles et cerveau reçoivent plus de glucose et de dioxygène.</p>`,
      autrement: "Avant même que tu aies compris ce qui se passe, ton amygdale a sonné l'alarme. L'hypothalamus « appuie sur un bouton » des glandes au-dessus des reins, qui lâchent de l'adrénaline : cœur qui bat fort, souffle rapide, sucre dans le sang.",
    },
    {
      t: 'La phase de résistance : le cortisol prend le relais',
      html: `<p>Pendant l'alarme, une réponse plus lente se met en place et prend le relais de l'adrénaline : l'<b>axe hypothalamo-hypophyso-corticosurrénalien</b> (axe HHC).</p>
<div class="steps four"><div>Hypothalamus<span>libère la CRH</span></div><div>Hypophyse<span>libère l'ACTH dans le sang</span></div><div>Corticosurrénales<span>libèrent le cortisol</span></div><div>Organes cibles<span>glucose ↑, adaptation</span></div></div>
<ul><li>Des neurones de l'hypothalamus sécrètent une <b>neurohormone</b>, la <b>CRH</b>. Elle passe directement à l'hypophyse par un petit réseau de <b>capillaires</b>, sans être diluée dans tout le sang.</li>
<li>L'<b>hypophyse</b>, petite glande sous le cerveau, libère alors l'<b>ACTH</b>, qui circule dans le sang.</li>
<li>L'ACTH agit sur la partie périphérique des glandes surrénales, les <b>corticosurrénales</b>, qui sécrètent le <b>cortisol</b>.</li></ul>
<p>On le sait notamment parce qu'une hypophyse cultivée seule ne produit ses hormones qu'en présence de fragments d'hypothalamus : un lien chimique, la CRH, relie les deux organes. Les dosages sanguins montrent des <b>pics successifs</b> : chaque pic de CRH est suivi d'un pic d'ACTH, puis de cortisol.</p>
<p>Effets du <b>cortisol</b> :</p>
<ul><li>il augmente la glycémie par <b>néoglucogenèse</b> : le foie fabrique du glucose à partir de molécules non glucidiques (acides aminés, glycérol, lactate) ;</li>
<li>il <b>freine</b> les fonctions non urgentes, comme la digestion et le système immunitaire (effet <b>anti-inflammatoire</b>), pour concentrer l'énergie sur la réponse au stress.</li></ul>`,
      autrement: "L'adrénaline, c'est le sprint ; le cortisol, c'est le fond. Il garde du sucre dans le sang pour tenir la distance, et met en pause ce qui peut attendre, comme la digestion.",
    },
    {
      t: 'La phase de résilience : le retour à l\'équilibre',
      html: `<p>Le cortisol agit aussi sur le cerveau : les neurones de l'<b>hypothalamus</b> et de l'<b>hippocampe</b>, ainsi que les cellules de l'<b>hypophyse</b>, possèdent des <b>récepteurs au cortisol</b>.</p>
<p class="def">Le cortisol exerce un <b>rétrocontrôle négatif</b> : il freine la sécrétion de CRH par l'hypothalamus et d'ACTH par l'hypophyse, donc sa propre production.</p>
<p><b>Expérience :</b> si l'on injecte du cortisol à une personne en bonne santé, les concentrations sanguines de CRH et d'ACTH s'effondrent en quelques minutes.</p>
<p>Quand l'agent stresseur disparaît, les concentrations d'adrénaline et de cortisol reviennent à leur valeur normale, ainsi que les fréquences cardiaque et respiratoire et la glycémie. Ce retour à l'état initial après une perturbation exceptionnelle s'appelle la <b>résilience</b>.</p>
<p>La réponse est stéréotypée, mais son intensité et la qualité de la résilience varient d'une personne à l'autre : facteurs <b>psychologiques</b>, <b>sociaux</b>, <b>émotionnels</b> et <b>génétiques</b>. Si la résilience ne se fait pas, le stress devient <b>chronique</b>.</p>
<p class="def">Bilan : les voies <b>nerveuses</b> (rapides) et <b>hormonales</b> (plus lentes et durables) agissent de façon complémentaire. Coordonnées dans un système complexe, elles assurent l'<b>adaptabilité</b> de l'organisme face aux changements de son environnement.</p>`,
      autrement: "Le cortisol fonctionne comme un thermostat : quand il y en a assez, il dit au cerveau d'arrêter d'en commander. Tout revient au calme : c'est la résilience.",
    },
    {
      t: "Le stress chronique : un organisme débordé",
      html: `<p>Si les agents stresseurs sont <b>trop intenses</b> ou <b>durent</b> (harcèlement, surcharge de travail, situation de vie difficile), les mécanismes du stress aigu sont débordés : la résilience ne se fait plus. C'est le <b>stress chronique</b>, qui correspond à la phase d'<b>épuisement</b>.</p>
<p>L'axe hypothalamus-hypophyse-corticosurrénales reste suractivé : <b>CRH, ACTH, cortisol</b> et <b>adrénaline</b> sont sécrétés en excès. L'IRM et les études post mortem montrent que le cerveau se modifie :</p>
<div class="tbl"><table><thead><tr><th>Région</th><th>Rôle</th><th>En cas de stress chronique</th></tr></thead><tbody>
<tr><td><b>Hippocampe</b></td><td>Mémoire, apprentissages ; freine l'axe du stress</td><td>Volume ↓ : moins de nouveaux neurones (neurogenèse) et moins de dendrites, donc moins de connexions</td></tr>
<tr><td><b>Cortex préfrontal</b></td><td>Flexibilité mentale ; freine aussi l'axe du stress</td><td>Volume ↓</td></tr>
<tr><td><b>Amygdale</b></td><td>Émotions, anxiété, comportements routiniers</td><td>Volume ↑ : plus de dendrites et de connexions</td></tr></tbody></table></div>
<p>Les neurones de l'hypothalamus expriment aussi moins de <b>récepteurs au cortisol</b> et au <b>GABA</b> : le rétrocontrôle négatif et les « freins » sur l'axe du stress s'affaiblissent.</p>
<p class="def">On parle de <b>plasticité cérébrale mal-adaptative</b> : le cerveau se modifie, mais d'une façon qui empêche le retour à l'équilibre et entretient le stress.</p>`,
      autrement: "Normalement, l'hippocampe et le cortex préfrontal servent de freins, et l'amygdale d'accélérateur. Avec un stress qui dure, les freins s'usent et l'accélérateur grossit : le système reste bloqué en mode alerte.",
    },
    {
      t: 'Les conséquences sur la santé',
      html: `<p>Ces modifications cérébrales et l'excès d'hormones surrénaliennes favorisent de nombreuses pathologies :</p>
<ul><li><b>cerveau et comportement</b> : anxiété, <b>dépression</b>, troubles du sommeil, addictions ; baisse de l'attention, de la mémoire et des performances intellectuelles ;</li>
<li><b>métabolisme et cœur</b> : obésité, diabète, hypertension artérielle, donc risque cardiovasculaire accru ;</li>
<li><b>immunité</b> : défenses affaiblies, risque accru d'infections et de certains cancers ; inflammation entretenue, même dans le cerveau ;</li>
<li><b>digestion</b> : ulcère de l'estomac, intestin irritable, microbiote intestinal perturbé.</li></ul>
<p class="def">Un <b>cercle vicieux</b> s'installe : la dépression diminue le rétrocontrôle négatif, ce qui augmente encore le cortisol et entretient le stress chronique.</p>
<p>On diagnostique un stress chronique par l'examen clinique, des questionnaires et le dosage du <b>cortisol</b> sanguin (cortisolémie). Exemples de situations proches : la <b>maladie de Cushing</b> (excès de cortisol dû à une tumeur) et le <b>trouble de stress post-traumatique</b> (TSPT), après un événement violent.</p>`,
      autrement: "Le cortisol en excès, c'est comme un moteur qui tourne en surrégime jour et nuit : au bout d'un moment, tout s'use, du cerveau au cœur en passant par les défenses immunitaires.",
    },
    {
      t: 'Traiter par les médicaments : les benzodiazépines',
      html: `<p>Dans l'hypothalamus, des synapses utilisent un neurotransmetteur <b>inhibiteur</b>, le <b>GABA</b>. En se fixant sur son récepteur, le GABA ouvre un canal qui laisse entrer des <b>ions chlorure</b> (Cl⁻) : le neurone postsynaptique s'<b>hyperpolarise</b>, il est freiné.</p>
<ul><li>Si l'on bloque ce récepteur avec un antagoniste (la picrotoxine), le frein disparaît : chez l'animal, l'anxiété augmente, comme dans un stress chronique.</li>
<li>Les <b>benzodiazépines</b> se fixent sur un <b>site spécifique</b> du récepteur au GABA, différent de celui du GABA. Elles modifient sa forme : le canal s'ouvre plus largement (environ 5,2 nm contre 4,2 nm dans les modèles moléculaires), plus d'ions Cl⁻ entrent et l'hyperpolarisation est plus forte.</li></ul>
<p class="def">Les benzodiazépines <b>potentialisent</b> l'effet inhibiteur du GABA : l'hypothalamus est davantage freiné, la production d'adrénaline et de cortisol diminue, l'anxiété aussi (effet <b>anxiolytique</b> et myorelaxant).</p>
<p>Elles ont des effets indésirables importants : <b>dépendance</b>, somnolence, troubles de l'attention, oublis. Elles sont donc prescrites par un médecin, pour une courte durée.</p>`,
      autrement: "Le GABA est un frein naturel du cerveau. La benzodiazépine ne freine pas toute seule : elle rend le frein plus efficace. Mais on s'habitue vite à ce frein renforcé, d'où le risque de dépendance.",
    },
    {
      t: 'Les pratiques non médicamenteuses et la variabilité individuelle',
      html: `<p>Plusieurs pratiques diminuent les symptômes du stress chronique, avec un niveau de preuve variable :</p>
<ul><li>l'<b>activité physique</b> régulière, dont les effets bénéfiques, y compris sur le cerveau, sont bien établis ;</li>
<li>les pratiques de <b>relaxation</b> : respiration lente et contrôlée, méditation de pleine conscience, yoga, sophrologie ;</li>
<li>l'<b>hypnose</b>, utilisée dans certaines pratiques médicales ;</li>
<li>pour un stress post-traumatique, des psychothérapies comme l'<b>EMDR</b>.</li></ul>
<p>Pour juger une pratique, il faut des études <b>rigoureuses</b> : un groupe témoin, un tirage au sort des participants, un <b>double aveugle</b> quand c'est possible, et une comparaison avec un <b>placebo</b>.</p>
<p class="def">Nous ne sommes pas tous égaux face au stress : des facteurs <b>psychologiques</b>, <b>sociaux</b>, <b>émotionnels</b> et <b>génétiques</b> interviennent. Face au même agent stresseur, certaines souris sont résilientes et d'autres développent un stress chronique ; chez l'être humain, certains allèles modifient le risque de dépression après des événements stressants.</p>`,
      autrement: "Il n'y a pas de remède unique : bouger, bien dormir, respirer lentement, parler à quelqu'un… Et chacun réagit différemment, à cause de son histoire comme de ses gènes.",
    },
    {
      t: "Préparer un exposé : une pratique non médicamenteuse est-elle efficace ?",
      html: `<p>Pour un exposé de 3 à 4 minutes, réponds à une question : <b>cette pratique a-t-elle un effet démontré sur le stress chronique ?</b> Voici l'essentiel pour chaque sujet.</p>
<details class="card"><summary><b>Méditation de pleine conscience</b> · preuves modérées</summary><p>Principe : porter son attention sur le moment présent (respiration, sensations), sans jugement, souvent dans un programme de 8 semaines. Les synthèses d'essais contrôlés montrent une baisse modérée du stress et de l'anxiété ; certaines études observent une baisse du cortisol et des modifications de l'activité de l'amygdale. Limite : l'effet est proche de celui d'autres activités actives (sport, relaxation), et il faut pratiquer régulièrement.</p></details>
<details class="card"><summary><b>Yoga</b> · preuves modérées</summary><p>Principe : postures, respiration et relaxation. Les essais montrent une diminution du stress perçu et de l'anxiété, parfois du cortisol et de la fréquence cardiaque. Limites : études souvent petites, difficile de faire un « faux yoga » en groupe témoin, et on ne sait pas toujours quel élément agit (exercice physique, respiration, groupe).</p></details>
<details class="card"><summary><b>Respiration contrôlée</b> (cohérence cardiaque) · effet rapide, preuves modérées</summary><p>Principe : respirer lentement, environ 6 fois par minute, quelques minutes plusieurs fois par jour. Cela active le système nerveux parasympathique, qui ralentit le cœur : effet calmant rapide et mesurable sur la fréquence cardiaque. Limite : effet surtout à court terme ; l'effet durable sur le stress chronique est moins solide.</p></details>
<details class="card"><summary><b>Activité physique</b> · preuves solides</summary><p>Principe : activité régulière, par exemple 30 minutes, plusieurs fois par semaine. Effets bien démontrés sur l'anxiété, la dépression et le sommeil ; chez l'animal, elle favorise la formation de nouveaux neurones dans l'hippocampe. Limite : difficile à maintenir quand on est épuisé.</p></details>
<details class="card"><summary><b>EMDR</b> · efficace pour le stress post-traumatique</summary><p>Principe : psychothérapie où le patient se remémore un souvenir traumatique pendant des mouvements des yeux guidés par le thérapeute. Elle est reconnue efficace pour le trouble de stress post-traumatique (rapport de l'Inserm, 2015 ; recommandation de l'OMS, 2013). Limites : réservée à des thérapeutes formés ; le rôle exact des mouvements oculaires reste discuté ; preuves moins nombreuses pour la dépression.</p></details>
<details class="card"><summary><b>ASMR</b> · preuves faibles</summary><p>Principe : vidéos de chuchotements ou de sons doux qui déclenchent chez certaines personnes des picotements agréables. Une étude (Poerio et al., 2018) a mesuré une baisse de la fréquence cardiaque chez les personnes sensibles à l'ASMR. Limites : peu d'études, effet seulement chez une partie de la population, pas de preuve d'effet sur le stress chronique.</p></details>
<details class="card"><summary><b>Fleurs de Bach</b> · pas d'effet démontré au-delà du placebo</summary><p>Principe : gouttes d'eau dans lesquelles des fleurs ont macéré, vendues sans ordonnance. Dans un essai randomisé en double aveugle sur 61 étudiants anxieux avant des examens, l'anxiété a diminué autant avec le placebo qu'avec les fleurs de Bach. Les synthèses d'études ne trouvent pas d'effet propre. Une bonne occasion de parler de l'<b>effet placebo</b> et de la méthode scientifique.</p></details>
<details class="card"><summary><b>Hypnose</b> · preuves variables selon l'usage</summary><p>Principe : état de conscience modifié, guidé par un praticien. Le rapport de l'Inserm (2015) trouve des preuves intéressantes pour certains usages médicaux (anesthésie, intestin irritable), mais insuffisantes pour conclure sur l'anxiété et le stress.</p></details>
<p class="def">Plan conseillé : 1) la pratique en une phrase ; 2) ce que mesure l'étude (cortisol, fréquence cardiaque, questionnaire d'anxiété, IRM) ; 3) les résultats, chiffrés ; 4) la qualité de l'étude (taille, groupe témoin, placebo, double aveugle) ; 5) ta conclusion : efficace, prometteur ou non démontré.</p>`,
      autrement: "L'important n'est pas de dire « j'aime » ou « je n'aime pas », mais « qu'est-ce que les études montrent, et sont-elles fiables ? ». Une pratique peut faire du bien sans avoir d'effet prouvé au-delà du placebo.",
    },
  ],
  chezNous: "Un <b>cyclone</b> qui approche, une alerte rouge, ou le matin du bac : ce sont des agents stresseurs. Ton cœur s'accélère (adrénaline), puis ton organisme tient la distance grâce au cortisol. Après l'événement, la rétroaction négative du cortisol permet de revenir au calme. Si la situation dure (reconstruction après un cyclone), le stress peut devenir chronique.",
  defs: [
    ['Agent stresseur', "Facteur physique, cognitif ou émotionnel qui menace l'équilibre de l'organisme."],
    ['Stress aigu', "Ensemble des réponses adaptatives, de courte durée, de l'organisme face à un agent stresseur."],
    ['Phases du stress aigu', "Alarme (adrénaline), résistance (cortisol), résilience (retour à l'équilibre)."],
    ['Hormone', "Molécule sécrétée dans le sang par une glande, qui agit à distance et à faible concentration sur des cellules cibles."],
    ['Système limbique', "Structures du cerveau (amygdale, hippocampe, hypothalamus, cortex préfrontal) qui traitent émotions, mémoire et adaptation."],
    ['Amygdale', "Structure du système limbique impliquée dans les émotions, en particulier la peur."],
    ['IRM fonctionnelle', "Technique d'imagerie qui montre les zones du cerveau activées pendant une tâche."],
    ['Médullosurrénale', "Partie centrale de la glande surrénale, qui sécrète l'adrénaline."],
    ['Adrénaline', "Hormone de la phase d'alarme : fréquences cardiaque et respiratoire ↑, glycémie ↑ (glycogénolyse)."],
    ['Glycogénolyse', "Libération de glucose par dégradation du glycogène stocké dans le foie."],
    ['Axe HHC', "Hypothalamus (CRH) → hypophyse (ACTH) → corticosurrénales (cortisol)."],
    ['Corticosurrénale', "Partie périphérique de la glande surrénale, qui sécrète le cortisol."],
    ['Cortisol', "Hormone de la phase de résistance : néoglucogenèse, freine immunité et digestion."],
    ['Néoglucogenèse', "Fabrication de glucose par le foie à partir de molécules non glucidiques."],
    ['Rétrocontrôle négatif', "Le cortisol freine la sécrétion de CRH et d'ACTH, donc sa propre production."],
    ['Résilience', "Retour à l'état d'équilibre après une perturbation exceptionnelle."],
    ['Stress chronique', "Stress prolongé, sans résilience, qui épuise et dérègle l'organisme."],
    ['Plasticité mal-adaptative', "Modifications du cerveau (hippocampe et cortex préfrontal ↓, amygdale ↑) qui empêchent le retour à l'équilibre."],
    ['GABA', "Neurotransmetteur inhibiteur : il ouvre des canaux à Cl⁻ et hyperpolarise le neurone."],
    ['Benzodiazépine', "Anxiolytique qui se fixe sur le récepteur au GABA et renforce son effet inhibiteur ; risque de dépendance."],
    ['Effet placebo', "Amélioration due au fait de croire recevoir un traitement, sans substance active."],
    ['Double aveugle', "Ni les participants ni les chercheurs ne savent qui reçoit le traitement ou le placebo."],
  ],
  fiche: {
    essentiel: [
      "Agents stresseurs : physiques (froid, hypoglycémie), cognitifs (examen), émotionnels (peur).",
      "Réponse stéréotypée en 3 phases : <b>alarme</b> → <b>résistance</b> → <b>résilience</b> (ou épuisement).",
      "Alarme : système limbique (amygdale, IRMf) → hypothalamus → système sympathique, moelle → <b>médullosurrénales</b> → <b>adrénaline</b>.",
      "Adrénaline : cœur et respiration ↑, glycémie ↑ par <b>glycogénolyse</b>, pupilles dilatées.",
      "Résistance : hypothalamus → <b>CRH</b> → hypophyse → <b>ACTH</b> → <b>corticosurrénales</b> → <b>cortisol</b>.",
      "Cortisol : glycémie ↑ par <b>néoglucogenèse</b> ; freine digestion et immunité (anti-inflammatoire).",
      "Résilience : <b>rétrocontrôle négatif</b> du cortisol sur hypothalamus et hypophyse (récepteurs au cortisol).",
      "Stress chronique : axe suractivé ; hippocampe et préfrontal ↓, amygdale ↑ = <b>plasticité mal-adaptative</b>, freins affaiblis.",
      "Conséquences : dépression (cercle vicieux), sommeil, mémoire ; obésité, diabète, hypertension ; immunité ↓.",
      "Benzodiazépines : se fixent sur le récepteur au GABA, <b>potentialisent</b> l'inhibition (plus de Cl⁻) → moins de cortisol ; dépendance.",
      "Non médicamenteux : sport (preuves solides), respiration, méditation, yoga ; juger avec groupe témoin, placebo, double aveugle.",
    ],
    retenir: "Face à un agent stresseur, le système nerveux déclenche une réponse rapide (adrénaline), relayée par une réponse hormonale plus durable (cortisol), qui s'arrête d'elle-même par rétrocontrôle négatif : c'est l'adaptabilité de l'organisme.",
    pieges: [
      "Adrénaline = médullosurrénale (centre) ; cortisol = corticosurrénale (périphérie).",
      "Adrénaline : glycogénolyse (glucose stocké) ; cortisol : néoglucogenèse (glucose fabriqué).",
      "La CRH passe directement à l'hypophyse ; l'ACTH circule dans tout le sang.",
      "Rétrocontrôle négatif = le cortisol freine, il n'amplifie pas.",
      "La benzodiazépine ne remplace pas le GABA : sans GABA, elle n'ouvre pas le canal.",
    ],
  },
  mind: [
    { t: 'Déclenchement', items: ['Agents physiques, cognitifs, émotionnels', 'Système limbique', 'Amygdale (IRMf)', 'Hypothalamus'] },
    { t: 'Alarme', items: ['Système sympathique', 'Médullosurrénales', 'Adrénaline', 'Glycogénolyse'] },
    { t: 'Résistance', items: ['CRH', 'ACTH', 'Corticosurrénales', 'Cortisol', 'Néoglucogenèse'] },
    { t: 'Résilience', items: ['Récepteurs au cortisol', 'Rétrocontrôle négatif', 'Retour à l\'équilibre'] },
    { t: 'Stress chronique', items: ['Épuisement', 'Plasticité mal-adaptative', 'Pathologies', 'Benzodiazépines et GABA', 'Sport, relaxation'] },
  ],
  interactifs: [
    { kind: 'graphe', titre: "Lire un graphique : le cortisol un jour d'examen", consigne: "On dose le cortisol sanguin d'un élève un jour normal et un jour d'examen (l'épreuve commence à 8 h).", xlabel: 'Heure de la journée (h)', ylabel: 'Cortisol (µg/dL)', yunit: 'µg/dL', ymin: 0, ymax: 25, series: [{ nom: "Jour d'examen", col: '#d64545', pts: [[6, 10], [8, 18], [9, 22], [10, 20], [12, 14], [14, 11], [16, 9], [18, 7]] }, { nom: 'Jour normal', col: '#2e86ab', pts: [[6, 10], [8, 15], [9, 13], [10, 11], [12, 9], [14, 8], [16, 7], [18, 6]] }],
      questions: [{ q: "Quelle est la cortisolémie à 9 h le jour de l'examen ?", type: 'num', rep: 22, tol: 1, unit: 'µg/dL', e: 'On lit 22 µg/dL sur la courbe rouge.' }, { q: 'De combien dépasse-t-elle celle du jour normal à la même heure ?', type: 'num', rep: 9, tol: 1, unit: 'µg/dL', e: '22 − 13 = 9 µg/dL de plus.' }, { q: 'Le soir, les deux courbes se rejoignent presque. Que montre ce retour ?', type: 'qcm', o: ['La résilience, grâce au rétrocontrôle négatif du cortisol', 'Un stress chronique', 'Une absence de réponse au stress'], a: 0, e: "Une fois l'agent stresseur passé, le cortisol freine sa propre sécrétion : retour à l'équilibre. Le pic du matin existe aussi un jour normal : c'est le rythme naturel du cortisol." }], source: 'Données fictives, simplifiées pour l\'entraînement.' },
    { kind: 'legende', titre: 'Complète le schéma bilan du stress aigu', consigne: "Place chaque étiquette dans la bonne case.", w: 560, h: 450, titreSchema: 'Schéma bilan du stress aigu',
      zones: [{ x: 8, y: 160, w: 250, h: 270, c: '#d64545', t: "Phase d'alarme" }, { x: 290, y: 160, w: 262, h: 270, c: '#2e86ab', t: 'Phase de résistance' }],
      nodes: [
        { id: 'st', x: 280, y: 26, w: 230, label: 'Agent stresseur', fixe: true },
        { id: 'sl', x: 280, y: 90, w: 230, label: 'Système limbique' },
        { id: 'mo', x: 130, y: 200, w: 210, label: 'Moelle épinière', fixe: true },
        { id: 'ht', x: 420, y: 200, w: 200, label: 'Hypothalamus' },
        { id: 'ms', x: 130, y: 290, w: 210, label: 'Médullosurrénale' },
        { id: 'hp', x: 420, y: 290, w: 200, label: 'Hypophyse' },
        { id: 'ad', x: 130, y: 380, w: 210, label: 'Adrénaline' },
        { id: 'cs', x: 420, y: 380, w: 200, label: 'Corticosurrénale' },
        { id: 'co', x: 420, y: 430, w: 140, label: 'Cortisol' },
      ],
      edges: [['st', 'sl', 'nerf'], ['sl', 'mo', 'nerf'], ['sl', 'ht', 'nerf'], ['mo', 'ms', 'nerf'], ['ms', 'ad', 'sang'], ['ht', 'hp', 'sang'], ['hp', 'cs', 'sang'], ['cs', 'co', 'sang'], ['co', 'ht', 'inhib']],
      conclusion: "Alarme : voie nerveuse puis adrénaline. Résistance : CRH, ACTH puis cortisol par voie sanguine. Le cortisol freine l'hypothalamus : rétrocontrôle négatif, puis résilience." },
    { kind: 'retro', titre: 'Le rétrocontrôle du cortisol', consigne: "Observe les pics de CRH, d'ACTH et de cortisol, puis injecte du cortisol." },
    { kind: 'cerveau', mode: 'stress', titre: 'Les structures du stress dans le cerveau', consigne: 'Repère les structures cachées sous le cortex qui déclenchent la réponse au stress, puis relève le défi.' },
    { kind: 'legende', titre: 'Complète le schéma bilan du stress chronique', consigne: 'Place chaque étiquette dans la bonne case.', w: 560, h: 400, titreSchema: 'Schéma bilan du stress chronique',
      nodes: [
        { id: 'st', x: 280, y: 26, w: 300, label: 'Agents stresseurs intenses ou durables', fixe: true },
        { id: 'ax', x: 280, y: 96, w: 300, label: 'Axe du stress suractivé' },
        { id: 'co', x: 280, y: 166, w: 300, label: 'Cortisol et adrénaline en excès' },
        { id: 'hi', x: 100, y: 246, w: 180, label: 'Hippocampe ↓' },
        { id: 'pf', x: 280, y: 246, w: 160, label: 'Cortex préfrontal ↓' },
        { id: 'am', x: 460, y: 246, w: 170, label: 'Amygdale ↑' },
        { id: 'fr', x: 190, y: 316, w: 300, label: 'Rétrocontrôle négatif affaibli' },
        { id: 'pa', x: 280, y: 380, w: 380, label: 'Dépression, troubles cardiovasculaires, infections', fixe: true },
      ],
      edges: [['st', 'ax', 'nerf'], ['ax', 'co', 'sang'], ['co', 'hi', 'sang'], ['co', 'pf', 'sang'], ['co', 'am', 'sang'], ['hi', 'fr', 'nerf'], ['pf', 'fr', 'nerf'], ['fr', 'pa', 'nerf']],
      conclusion: "Freins affaiblis (hippocampe, cortex préfrontal) et accélérateur renforcé (amygdale) : la plasticité mal-adaptative entretient le stress, qui favorise de nombreuses pathologies." },
    { kind: 'gaba', titre: 'Comment agissent les benzodiazépines ?', consigne: "Compare l'effet du GABA seul, avec une benzodiazépine ou avec un antagoniste, sur un neurone de l'hypothalamus." },
  ],
  schema: {
    kind: 'flow',
    titre: 'Les deux axes de la réponse au stress',
    consigne: 'Clique sur chaque étape pour suivre les deux réponses, rapide puis durable.',
    steps: [
      { t: 'Agent stresseur', sub: 'ex. : hypoglycémie', d: 'Des récepteurs (ici des glucorécepteurs de l\'hypothalamus) détectent la menace.' },
      { t: 'Hypothalamus', sub: 'centre de commande', d: 'Avec le système limbique, il déclenche les deux réponses.' },
      { t: 'Adrénaline', sub: 'en quelques secondes', d: 'Message nerveux par la moelle épinière jusqu\'aux médullosurrénales, qui libèrent de l\'adrénaline : cœur plus rapide, glucose libéré par le foie.' },
      { t: 'CRH → ACTH', sub: 'en quelques minutes', d: 'L\'hypothalamus libère la CRH, qui fait sécréter l\'ACTH par l\'hypophyse ; l\'ACTH circule dans le sang.' },
      { t: 'Cortisol', sub: 'corticosurrénales', d: 'Le cortisol stimule la néoglucogenèse : le foie reconstitue ses réserves et maintient la glycémie.' },
      { t: 'Rétroaction négative', sub: 'retour au calme', d: 'Le cortisol freine l\'hypothalamus et l\'hypophyse : la réponse s\'arrête quand le stresseur disparaît.' },
    ],
  },
  quiz: [
    { q: 'Quelle glande libère l\'adrénaline ?', o: ['La corticosurrénale', 'La médullosurrénale', 'L\'hypophyse'], a: 1, e: 'La médullosurrénale, stimulée par un message nerveux venu de l\'hypothalamus par la moelle épinière.', n: 'Réponse rapide' },
    { q: 'Dans la réponse rapide au stress, le message nerveux est converti en…', o: ['message hormonal (adrénaline)', 'message électrique plus fort', 'contraction musculaire'], a: 0, e: 'La fréquence des potentiels d\'action règle la quantité d\'adrénaline libérée.', n: 'Réponse rapide' },
    { q: 'Quel est l\'ordre de l\'axe du cortisol ?', o: ['Hypophyse → hypothalamus → corticosurrénales', 'Hypothalamus → hypophyse → corticosurrénales', 'Corticosurrénales → hypophyse → hypothalamus'], a: 1, e: 'Hypothalamus (CRH) → hypophyse (ACTH) → corticosurrénales (cortisol).', n: 'Axe HHC' },
    { q: 'Le cortisol fait remonter la glycémie en stimulant…', o: ['la néoglucogenèse dans le foie', 'la sécrétion d\'insuline', 'la contraction musculaire'], a: 0, e: 'Il fait fabriquer du glucose par le foie à partir d\'acides aminés, de glycérol ou de lactate.', n: 'Cortisol' },
    { q: 'La rétroaction négative du cortisol permet…', o: ['d\'amplifier la réponse', 'd\'arrêter la réponse et de revenir à l\'état initial', 'de produire de l\'adrénaline'], a: 1, e: 'Le cortisol freine la sécrétion de CRH et d\'ACTH.', n: 'Rétroaction' },
    { q: 'Le système limbique est…', o: ['une paire de glandes au-dessus des reins', 'un groupe de structures cérébrales impliquées dans les émotions et le stress', 'un organe qui sécrète l\'adrénaline'], a: 1, e: 'Amygdale et hippocampe font partie du système limbique, qui traite les émotions.', n: 'Déclenchement' },
    { q: 'Les benzodiazépines sont…', o: ['produites par l\'organisme en cas de stress', 'des anxiolytiques de synthèse', 'sans effet de sédation'], a: 1, e: 'Ce sont des médicaments qui réduisent l\'anxiété ; ils provoquent une somnolence et peuvent entraîner une dépendance.', n: 'Stress chronique' },
    { q: 'Comment peut-on diagnostiquer un stress chronique ?', o: ['Par le dosage du cortisol dans le sang', 'Par la mesure de la glycémie seule', 'Par une radiographie'], a: 0, e: 'Un cortisol durablement élevé (cortisolémie) est un indicateur du stress chronique.', n: 'Stress chronique' },
    { q: 'Quelle structure cérébrale, liée à la mémoire, est sensible à un excès durable de cortisol ?', o: ['L\'hippocampe', 'Le cervelet', 'La moelle épinière'], a: 0, e: 'L\'hippocampe fait partie du système limbique ; le stress chronique peut altérer la mémoire.', n: 'Stress chronique' },
  ],
  game: {
    kind: 'classify',
    titre: 'Réponse rapide ou durable ?',
    consigne: 'Pour chaque élément, décide s\'il appartient à la réponse rapide (adrénaline) ou à la réponse durable (cortisol).',
    cats: ['Réponse rapide (adrénaline)', 'Réponse durable (cortisol)'],
    items: [
      ['Les médullosurrénales.', 0, 'Elles libèrent l\'adrénaline.'],
      ['L\'ACTH sécrétée par l\'hypophyse.', 1, 'L\'ACTH stimule les corticosurrénales.'],
      ['Un message nerveux passe par la moelle épinière.', 0, 'La réponse rapide est déclenchée par voie nerveuse.'],
      ['La néoglucogenèse dans le foie.', 1, 'C\'est l\'effet principal du cortisol sur la glycémie.'],
      ['Le cœur s\'accélère en quelques secondes.', 0, 'Effet immédiat de l\'adrénaline.'],
      ['La CRH libérée par l\'hypothalamus.', 1, 'Premier relais de l\'axe HHC.'],
      ['Une rétroaction négative sur l\'hypothalamus et l\'hypophyse.', 1, 'C\'est le cortisol qui freine sa propre production.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : des poissons stressés',
    duree: '40 minutes',
    contexte: `<p>On mesure les concentrations plasmatiques de cortisol et de glucose chez des tilapias, des poissons d'eau douce, dans trois situations.</p>
<div class="tbl"><table><thead><tr><th>Situation</th><th>Cortisol (ng/mL)</th><th>Glucose (mmol/L)</th></tr></thead><tbody>
<tr><td>Libres dans un grand bassin</td><td>20</td><td>3</td></tr>
<tr><td>Confinés dans un filet depuis 2 h</td><td>115</td><td>11</td></tr>
<tr><td>Confinés dans un filet depuis 24 h</td><td>80</td><td>12</td></tr></tbody></table></div>
<p class="note">Valeurs arrondies, inspirées d'une étude scientifique sur le stress des tilapias.</p>`,
    questions: [
      'Montrez que le confinement est un agent stresseur pour les tilapias.',
      'Expliquez le lien entre l\'augmentation du cortisol et celle du glucose.',
      'Proposez une explication à la baisse du cortisol entre 2 h et 24 h.',
      'Schématisez l\'axe hormonal responsable de la sécrétion de cortisol, avec sa rétroaction.',
    ],
    corrige: [
      'Confinés, les poissons ont un cortisol multiplié par près de 6 (20 → 115 ng/mL) et une glycémie près de 4 fois plus élevée (3 → 11 mmol/L) : une réponse de stress est déclenchée, le confinement est donc un agent stresseur.',
      'Le cortisol stimule la néoglucogenèse dans le foie : celui-ci fabrique du glucose et le libère dans le sang. L\'augmentation du cortisol entraîne donc celle de la glycémie, qui fournit de l\'énergie pour faire face au stress.',
      'Après 24 h, le cortisol baisse (80 ng/mL) alors que le confinement continue : les poissons « s\'habituent ». La rétroaction négative du cortisol sur l\'hypothalamus et l\'hypophyse réduit la sécrétion de CRH et d\'ACTH. La glycémie reste élevée, car le glucose produit n\'a pas encore été consommé.',
      'Hypothalamus → CRH → hypophyse → ACTH (sang) → corticosurrénales → cortisol → foie (néoglucogenèse, glucose ↑). Flèches de rétroaction négative (signe −) du cortisol vers l\'hypothalamus et l\'hypophyse.',
    ],
  },
  methode: {
    titre: 'Réussir le schéma fonctionnel du stress',
    etapes: [
      ['Deux axes, deux couleurs', 'Une couleur pour l\'axe adrénaline (nerveux puis hormonal), une autre pour l\'axe cortisol (hormonal).'],
      ['Organes en boîtes, hormones sur les flèches', 'Hypothalamus, hypophyse, surrénales dans des cadres ; CRH, ACTH, cortisol, adrénaline écrits sur les flèches.'],
      ['N\'oublie pas les signes', 'Un « + » pour les stimulations, un « − » pour la rétroaction négative du cortisol.'],
      ['Termine par la réponse', 'Livraison de glucose et de dioxygène au cerveau et aux muscles : c\'est le sens adaptatif.'],
    ],
  },
  ressources: [
    ['Vidéo proposée en cours : comprendre le stress', 'https://www.youtube.com/watch?v=uQTiKjAPWb4'],
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021) : fiches 52 à 57 et « Je me teste » (p. 119-131)', ''],
    ['Annabac 2024 SVT (Hatier) : fiches 10 et 11 « Mécanismes neuroendocriniens du stress aigu » (p. 259-262), sujets 23, 24, 25 (p. 214-235), Grand oral 32 (p. 326)', ''],
    ['Planète SVT Terminale spécialité (Hachette, 2020), chapitre 13 (p. 311-336)', ''],
  ],
};

export default [nerveux, muscle, stress];
