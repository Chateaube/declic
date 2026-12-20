// Terminale générale — Enseignement scientifique (tronc commun)
// Chapitre « L'évolution humaine », thème « Une histoire du vivant ».
// Rédigé d'après le programme officiel, reformulé à partir du Prépabac Enseignement scientifique
// Tle générale (Hatier, Bac 2025), fiches 29 à 31 (p. 186-203). À relire par l'enseignant.

export default {
  id: 'es-evolution-humaine',
  subject: 'es',
  title: 'L\'évolution humaine',
  programme: 'Programme d\'enseignement scientifique de Terminale générale, thème « Une histoire du vivant » : l\'évolution humaine.',
  duree: 'Environ 1 h 30',
  intro: `<p>L'être humain descend-il du chimpanzé ? Non : ils ont un <b>ancêtre commun</b>, qui n'était ni l'un ni l'autre. Ce chapitre montre comment on établit des liens de parenté entre espèces, ce que les fossiles nous apprennent sur nos origines africaines, et pourquoi l'histoire du genre <i>Homo</i> ressemble à un buisson plutôt qu'à une échelle.</p>`,
  sections: [
    {
      t: 'Construire un arbre de parenté',
      html: `<p>Un <b>arbre phylogénétique</b> représente les liens de parenté entre espèces. Il se construit à partir des caractères qu'elles partagent : les <b>innovations évolutives</b> (absence de queue, ongles, pouce opposable…).</p>
<p class="def">Toutes les espèces qui partagent une innovation évolutive l'ont héritée d'un <b>ancêtre commun</b>, la première espèce chez qui elle est apparue. Sur l'arbre, les ancêtres communs sont aux <b>nœuds</b> ; les innovations sont placées <b>entre les nœuds</b>, sur les branches.</p>
<p>Un arbre répond à la question « qui est plus proche de qui ? », pas « qui descend de qui ? ». L'ancêtre commun est hypothétique : on ne le connaît pas.</p>
<p>Les plus proches parents de l'être humain sont les <b>grands singes</b> : chimpanzé, puis gorille, orang-outan et gibbon. Avec eux, il partage par exemple l'absence de queue.</p>`,
      autrement: 'Un arbre phylogénétique, c\'est un arbre de famille fondé sur les « signes de famille » partagés. Deux cousins ne descendent pas l\'un de l\'autre : ils ont des grands-parents en commun.',
    },
    {
      t: 'Ce que disent les molécules',
      html: `<p>La comparaison des <b>gènes</b> et des <b>protéines</b> a précisé ces parentés :</p>
<ul><li>les génomes de l'être humain et du chimpanzé sont identiques à près de <b>99 %</b> ;</li>
<li>leur dernier ancêtre commun a vécu il y a environ <b>7 millions d'années</b> ;</li>
<li>l'être humain a 23 paires de chromosomes, le chimpanzé 24 : notre <b>chromosome 2</b> correspond à la fusion de deux chromosomes du chimpanzé.</li></ul>
<p>Les grands singes, nos plus proches parents, sont aujourd'hui menacés par la destruction de leurs forêts et le braconnage.</p>`,
      autrement: 'Notre ADN et celui du chimpanzé sont presque identiques. Un de nos chromosomes est même « deux de ses chromosomes soudés ».',
    },
    {
      t: 'Les fossiles de la lignée humaine',
      html: `<p>La <b>lignée humaine</b> regroupe les espèces plus proches de nous que du chimpanzé. Tous ses fossiles les plus anciens viennent d'<b>Afrique</b>.</p>
<div class="tbl"><table><thead><tr><th>Fossile</th><th>Âge</th><th>Ce qu'il montre</th></tr></thead><tbody>
<tr><td>Toumaï (Tchad)</td><td>≈ −7 Ma</td><td>Indices d'une bipédie ; proche de la séparation avec le chimpanzé</td></tr>
<tr><td>Orrorin (Kenya)</td><td>≈ −6 Ma</td><td>Fémur de bipède</td></tr>
<tr><td>Australopithèques (Lucy…)</td><td>−4,2 à −2 Ma</td><td>Bassin court et large comme le nôtre → <b>bipèdes</b> ; mais petit crâne (450-530 cm³), mâchoire projetée en avant, ils grimpaient encore aux arbres</td></tr></tbody></table></div>
<p>Le <b>trou occipital</b>, orifice où la colonne vertébrale entre dans le crâne, renseigne sur la posture : à l'arrière chez le chimpanzé, centré chez <i>Homo sapiens</i>, intermédiaire chez les australopithèques.</p>
<p>Chaque nouvelle découverte peut remettre en cause les liens de parenté proposés.</p>`,
      autrement: 'Avant le genre Homo, il y a eu d\'autres « cousins » qui marchaient déjà debout, comme Lucy, mais qui avaient encore un petit cerveau.',
    },
    {
      t: 'Le genre Homo, un buisson',
      html: `<p>Le genre <i>Homo</i> est caractérisé par une <b>face réduite</b>, une <b>capacité crânienne élevée</b> (800 à 1 500 cm³), une <b>bipédie stricte</b> permettant la course, et des outils variés et perfectionnés.</p>
<ul><li>Premiers représentants vers <b>−2,5 Ma</b> : <i>Homo habilis</i>, <i>Homo rudolfensis</i> ; puis <i>Homo ergaster</i> et <i>Homo erectus</i>, qui sortent d'Afrique.</li>
<li><i>Homo neanderthalensis</i> vers −300 000 ans ; <i>Homo sapiens</i> vers −300 000 ans (fossiles du Maroc, 2017).</li>
<li>L'homme de <b>Denisova</b> (Sibérie), découvert grâce à son ADN en 2010.</li></ul>
<p class="def">Plusieurs espèces d'<i>Homo</i> ont <b>cohabité</b> : l'évolution humaine est <b>buissonnante</b>, pas linéaire. Néandertal a disparu il y a environ 40 000 ans, après avoir côtoyé <i>Homo sapiens</i> ; nous portons 1 à 3 % de son génome. Depuis environ 30 000 ans, <i>Homo sapiens</i> est la seule espèce du genre.</p>
<p>Certains caractères se transmettent <b>sans les gènes</b>, par apprentissage : fabrication d'outils, langage, pratiques culturelles et alimentaires, et même le microbiote.</p>`,
      autrement: 'Ce n\'est pas une file indienne où chaque espèce remplace la précédente : c\'est un buisson, avec plusieurs branches vivantes en même temps. Une seule a survécu : la nôtre.',
    },
  ],
  chezNous: "Les <b>lémuriens</b> de Madagascar sont des primates, comme nous. Ils appartiennent à une branche qui s'est séparée très tôt de celle des singes : sur un arbre phylogénétique des primates, ils sont nos cousins éloignés, plus éloignés que le chimpanzé ou le gorille.",
  defs: [
    ['Arbre phylogénétique', 'Représentation des liens de parenté entre espèces, fondée sur les innovations évolutives partagées.'],
    ['Innovation évolutive', 'Caractère nouveau, apparu chez un ancêtre et hérité par ses descendants.'],
    ['Ancêtre commun', 'Espèce hypothétique, placée à un nœud, dont descendent les espèces qui la suivent.'],
    ['Grands singes', 'Gibbon, orang-outan, gorille, chimpanzé : les plus proches parents de l\'être humain.'],
    ['Lignée humaine', 'Ensemble des espèces plus proches de l\'être humain que du chimpanzé.'],
    ['Bipédie', 'Locomotion sur deux pieds.'],
    ['Trou occipital', 'Orifice à la base du crâne où entre la colonne vertébrale ; sa position renseigne sur la posture.'],
    ['Évolution buissonnante', 'Histoire où plusieurs espèces apparentées ont vécu en même temps.'],
  ],
  fiche: {
    essentiel: [
      'Arbre : ancêtres communs aux nœuds, innovations évolutives entre les nœuds.',
      'Plus proche parent : le chimpanzé ; génomes identiques à ≈ 99 % ; ancêtre commun ≈ −7 Ma.',
      'Chromosome 2 humain = fusion de deux chromosomes du chimpanzé (23 paires contre 24).',
      'Lignée humaine africaine : Toumaï (−7 Ma), Orrorin (−6 Ma), australopithèques (−4,2 à −2 Ma, bipèdes).',
      'Genre Homo dès −2,5 Ma : face réduite, gros cerveau, bipédie stricte, outils.',
      'Évolution buissonnante : Néandertal, Denisova et sapiens ont cohabité ; 1 à 3 % d\'ADN néandertalien en nous.',
    ],
    retenir: 'L\'être humain n\'est pas un descendant du chimpanzé mais son cousin ; son histoire, africaine à l\'origine, est un buisson d\'espèces dont une seule a survécu.',
    pieges: [
      'L\'ancêtre commun de l\'humain et du chimpanzé n\'était ni un humain ni un chimpanzé.',
      'C\'est notre chromosome 2 qui correspond à deux chromosomes du chimpanzé, pas l\'inverse.',
      'Les australopithèques étaient bipèdes mais ne font pas partie du genre Homo.',
    ],
  },
  mind: [
    { t: 'Parenté', items: ['Arbre phylogénétique', 'Innovations évolutives', 'Ancêtre commun'] },
    { t: 'Molécules', items: ['99 % du génome', '−7 Ma', 'Chromosome 2'] },
    { t: 'Fossiles', items: ['Toumaï −7 Ma', 'Orrorin −6 Ma', 'Australopithèques', 'Trou occipital, bassin'] },
    { t: 'Genre Homo', items: ['−2,5 Ma', 'Néandertal, Denisova', 'Sapiens −300 000', 'Buisson'] },
    { t: 'Sans les gènes', items: ['Outils', 'Langage', 'Culture', 'Microbiote'] },
  ],
  interactifs: [{ kind: 'alignement', mode: 'parente', titre: 'Qui est notre plus proche parent ?', consigne: 'Compare une même portion de gène chez l\'humain et quatre autres primates.', consigne2: 'Séquences simplifiées pour l\'entraînement.', seqs: [['Humain', 'ATGCCTGACGTTAAGCGTACCTTGAGCATG'], ['Chimpanzé', 'ATGCCTGACGTTAAGCGTACCTTGAGTATG'], ['Gorille', 'ATGCCTGACGTCAAGCGTACCTTGAGTATG'], ['Orang-outan', 'ATGCCAGACGTCAAGCGTACTTTGAGTATG'], ['Macaque', 'ATGCCAGATGTCAAGCATACTTTGGGTATG']], question: 'Quelle espèce est la plus proche de l\'humain ?', conclusion: 'Le chimpanzé a le moins de différences : c\'est notre plus proche parent, avec qui nous partageons l\'ancêtre commun le plus récent (environ 7 millions d\'années).' }],
  schema: {
    kind: 'flow',
    titre: 'Placer les innovations sur un arbre',
    consigne: 'Clique sur chaque étape pour construire l\'arbre gibbon, orang-outan, gorille, chimpanzé, humain.',
    steps: [
      { t: 'Matrice', sub: 'espèces × caractères', d: 'Fais un tableau : pour chaque espèce, l\'innovation est présente (+) ou absente (−).' },
      { t: 'Partagé par tous', sub: 'à la racine', d: 'L\'absence de queue est présente chez les cinq espèces : place-la avant le premier nœud.' },
      { t: 'Partagé par quatre', sub: 'sinus frontal', d: 'Présent chez orang-outan, gorille, chimpanzé, humain mais pas chez le gibbon : le gibbon se détache en premier.' },
      { t: 'Partagé par trois', sub: 'os du poignet soudés', d: 'Gorille, chimpanzé, humain : l\'orang-outan se détache ensuite.' },
      { t: 'Propre à l\'humain', sub: 'bipédie permanente', d: 'Placée sur la seule branche menant à l\'humain.' },
      { t: 'Lire l\'arbre', sub: 'qui est proche de qui ?', d: 'L\'humain partage plus d\'innovations avec le gorille qu\'avec le gibbon : il en est plus proche.' },
    ],
  },
  quiz: [
    { q: 'Sur un arbre phylogénétique, les innovations évolutives sont placées…', o: ['aux nœuds', 'entre les nœuds, sur les branches', 'au bout des branches'], a: 1, e: 'Les nœuds représentent les ancêtres communs ; les innovations apparaissent sur les branches.', n: 'Parenté' },
    { q: 'L\'ancêtre commun de l\'humain et du chimpanzé était…', o: ['un chimpanzé', 'un humain', 'ni l\'un ni l\'autre'], a: 2, e: 'C\'est une espèce hypothétique dont descendent les deux lignées.', n: 'Parenté' },
    { q: 'Notre chromosome 2 correspond…', o: ['à la fusion de deux chromosomes du chimpanzé', 'à un chromosome perdu', 'au chromosome 2 du gorille'], a: 0, e: 'C\'est pour cela que nous avons 23 paires de chromosomes et le chimpanzé 24.', n: 'Molécules' },
    { q: 'Quel caractère prouve que les australopithèques étaient bipèdes ?', o: ['Un bassin court et large', 'Un grand volume crânien', 'Une mâchoire projetée en avant'], a: 0, e: 'Leur bassin ressemble au nôtre ; leur crâne reste petit, proche de celui du chimpanzé.', n: 'Fossiles' },
    { q: 'Les premiers représentants du genre Homo ont environ…', o: ['7 Ma', '2,5 Ma', '300 000 ans'], a: 1, e: 'Homo habilis et Homo rudolfensis, vers −2,5 Ma.', n: 'Genre Homo' },
    { q: 'Quelle affirmation est vraie ?', o: ['Néandertal a disparu il y a 300 000 ans', 'Homo sapiens a cohabité avec d\'autres espèces du genre Homo', 'Nous ne portons aucun gène de Néandertal'], a: 1, e: 'Sapiens a côtoyé Néandertal et Denisova ; nous portons 1 à 3 % d\'ADN néandertalien. Néandertal a disparu vers −40 000 ans.', n: 'Genre Homo' },
  ],
  game: {
    kind: 'classify',
    titre: 'Qui est qui ?',
    consigne: 'Classe chaque espèce ou fossile.',
    cats: ['Genre Homo', 'Lignée humaine, hors Homo', 'Grand singe actuel'],
    items: [
      ['Homo neanderthalensis', 0, 'Espèce du genre Homo, disparue vers −40 000 ans.'],
      ['Toumaï (Sahelanthropus tchadensis)', 1, 'Lignée humaine, vers −7 Ma, mais pas du genre Homo.'],
      ['Le chimpanzé', 2, 'Notre plus proche parent actuel, hors de la lignée humaine.'],
      ['Lucy (Australopithecus afarensis)', 1, 'Bipède, mais petit crâne : lignée humaine, pas genre Homo.'],
      ['Homo habilis', 0, 'Un des premiers représentants du genre Homo, vers −2,5 Ma.'],
      ['L\'orang-outan', 2, 'Grand singe d\'Asie, menacé par la déforestation.'],
      ['L\'homme de Denisova', 0, 'Espèce du genre Homo identifiée par son ADN.'],
      ['Orrorin tugenensis', 1, 'Lignée humaine, vers −6 Ma.'],
    ],
  },
  bac: {
    titre: 'Exercice type bac : des fossiles sur une île',
    duree: '45 minutes',
    contexte: `<p>Dans une grotte d'une île des Philippines jamais reliée au continent, des chercheurs ont décrit en 2019 des fossiles datés entre 67 000 et 50 000 ans :</p>
<ul><li>prémolaires à trois racines, comme celles des australopithèques ; molaires petites, très semblables à celles d'<i>Homo sapiens</i> ;</li>
<li>phalanges des pieds très courbées, comme chez les australopithèques (capacité à grimper) ;</li>
<li>volume crânien probablement faible (environ 400-450 cm³), estimé à partir de la taille des dents.</li></ul>
<p>Sur une autre île, en Indonésie, une espèce de très petite taille, l'homme de Florès, avait évolué isolée de toutes les autres populations.</p>
<p class="note">Données résumées et simplifiées, d'après la description d'<i>Homo luzonensis</i> publiée dans la revue <i>Nature</i> en 2019.</p>`,
    questions: [
      'Relevez les caractères qui rapprochent ces fossiles des australopithèques, et ceux qui les rapprochent d\'Homo sapiens.',
      'Pourquoi l\'âge des fossiles est-il un argument décisif ?',
      'Comment expliquer qu\'une espèce du genre Homo présente des caractères « primitifs » ?',
      'Concluez sur la place de ces fossiles.',
    ],
    corrige: [
      'Comme les australopithèques : prémolaires à trois racines, phalanges courbées, petit volume crânien. Comme Homo sapiens : molaires petites et de forme semblable.',
      'Les australopithèques ont vécu en Afrique de −4,2 à −2 Ma : ils avaient disparu depuis très longtemps il y a 67 000 à 50 000 ans. Ces fossiles sont contemporains d\'Homo sapiens et ne peuvent pas être des australopithèques.',
      'L\'île n\'a jamais été accessible à pied : une espèce du genre Homo (par exemple issue d\'Homo erectus) a dû y arriver par la mer. Isolée, la population a évolué indépendamment (endémisme insulaire), comme l\'homme de Florès, au point de développer ou de retrouver certains caractères ancestraux.',
      'Ces fossiles présentent une mosaïque de caractères : ils appartiennent probablement au genre Homo, sous forme d\'une espèce à part entière, nommée Homo luzonensis. Ils illustrent l\'évolution buissonnante du genre Homo.',
    ],
  },
  methode: {
    titre: 'Réussir les exercices sur l\'évolution humaine',
    etapes: [
      ['Arbre : partir de la matrice', 'Range les innovations de la plus partagée à la plus rare, puis place-les entre les nœuds.'],
      ['Comparer, caractère par caractère', 'Crâne, mandibule, trou occipital, bassin, dents : fais un tableau.'],
      ['Ne pas oublier l\'âge', 'La date d\'un fossile peut exclure une hypothèse : c\'est souvent l\'argument décisif.'],
    ],
  },
  ressources: [
    ['Prépabac Enseignement scientifique Tle générale (Hatier, Bac 2025) : fiches 29 à 31, mémo visuel et exercices (p. 186-203)', ''],
  ],
};
