// Terminale générale — Spécialité SVT — Génétique et évolution : l'origine du génotype des individus
export default {
  id: 'svt-genetique',
  subject: 'svt',
  title: 'Génétique : méiose, fécondation et brassage',
  programme: 'Programme de spécialité SVT de Terminale générale, thème « La Terre, la vie et l\'organisation du vivant », partie « Génétique et évolution » : l\'origine du génotype des individus.',
  duree: 'Environ 3 h',
  intro: `<p>Pourquoi deux frères ou deux sœurs, nés des mêmes parents, ne se ressemblent-ils pas exactement (sauf les vrais jumeaux) ? Parce que chaque enfant reçoit une combinaison unique d'allèles, fabriquée par deux mécanismes : la <b>méiose</b>, qui produit les gamètes, et la <b>fécondation</b>, qui les réunit.</p>
<p>Comprendre ces mécanismes permet d'expliquer la diversité génétique des individus, d'interpréter des croisements et de comprendre l'origine de certaines anomalies chromosomiques. Au bac, on attend souvent que tu exploites des résultats de croisements et que tu les expliques avec des schémas de chromosomes.</p>`,
  sections: [
    {
      t: 'Le vocabulaire indispensable',
      html: `<div class="tbl"><table><tbody>
<tr><td><b>Gène</b></td><td>Portion d'ADN qui code une information, située à un endroit précis (locus) d'un chromosome.</td></tr>
<tr><td><b>Allèle</b></td><td>Version d'un gène. Un individu diploïde possède deux allèles de chaque gène, un sur chaque chromosome homologue.</td></tr>
<tr><td><b>Génotype / phénotype</b></td><td>Le génotype est l'ensemble des allèles d'un individu ; le phénotype est l'ensemble de ses caractères observables.</td></tr>
<tr><td><b>Homozygote / hétérozygote</b></td><td>Deux allèles identiques / deux allèles différents pour un gène.</td></tr>
<tr><td><b>Dominant / récessif</b></td><td>Un allèle dominant s'exprime même en un seul exemplaire ; un allèle récessif ne s'exprime que chez l'homozygote.</td></tr>
<tr><td><b>Diploïde / haploïde</b></td><td>Cellule à 2n chromosomes (paires d'homologues) / à n chromosomes (un seul exemplaire de chaque). Chez l'être humain, 2n = 46.</td></tr></tbody></table></div>`,
      autrement: 'Le gène, c\'est le « sujet » (par exemple la couleur des yeux) ; l\'allèle, c\'est la « réponse » (bleu, marron). Tu as deux réponses pour chaque sujet, une venant de chaque parent.',
    },
    {
      t: 'Les clones et leur évolution',
      html: `<p>La <b>mitose</b> produit deux cellules filles en principe identiques à la cellule mère. L'ensemble des cellules issues d'une même cellule par mitoses est un <b>clone</b>. Exemples : les cellules de l'épiderme, un lymphocyte B qui se multiplie face à un microbe, une plante obtenue par bouture.</p>
<p>Mais la copie de l'ADN n'est pas parfaite. L'ADN polymérase se trompe environ une fois sur 100 000 nucléotides ; des systèmes de <b>réparation</b> corrigent presque toutes ces erreurs, si bien qu'il reste environ <b>une mutation pour un milliard</b> (10<sup>9</sup>) de nucléotides copiés. Ces mutations sont <b>spontanées</b> et <b>aléatoires</b>, et leur nombre augmente avec la taille du génome copié : avec 6,4 milliards de paires de bases, cela fait <b>quelques mutations à chaque division</b>.</p>
<p>Pour passer d'une cellule-œuf à environ 3 × 10<sup>13</sup> cellules, il faut au moins <b>45 divisions successives</b> (2<sup>n</sup> = 3 × 10<sup>13</sup>, donc n = ln(3 × 10<sup>13</sup>) / ln 2 ≈ 45). Les mutations s'accumulent d'une division à l'autre : un nouveau-né n'est donc pas un clone parfait, mais une <b>mosaïque</b> de sous-clones aux génomes légèrement différents.</p>
<p class="def">Une cellule mutée transmet sa mutation à toutes ses descendantes : elle forme un <b>sous-clone</b>. C'est l'<b>évolution clonale</b>. La plupart des mutations sont sans effet visible (grains de beauté, taches de naissance) ; si elles touchent les gènes qui contrôlent la division, la cellule peut se diviser sans arrêt : c'est le début d'un <b>cancer</b>.</p>
<p>Une mutation n'a pas besoin de toucher la partie codante d'un gène pour agir : une mutation de la <b>séquence régulatrice</b> du gène <i>TERT</i>, en amont de la partie codante, augmente son expression et permet à la cellule de se diviser indéfiniment, ce qu'on observe dans de nombreux cancers.</p>
<ul><li>Mutation dans la <b>lignée somatique</b> (cellules du corps) : un sous-clone se forme dans l'individu, mais la mutation n'est <b>pas transmise</b> aux enfants.</li>
<li>Mutation dans la <b>lignée germinale</b> (cellules à l'origine des gamètes) : si le gamète muté participe à une fécondation, toutes les cellules de l'enfant la portent. C'est un <b>nouvel allèle</b>, source de diversité, sur lequel la sélection naturelle pourra agir.</li></ul>`,
      autrement: 'Un clone, c\'est une famille de cellules issues d\'une même mère. À chaque copie, de petites fautes se glissent ; une cellule qui a une faute la transmet à toutes ses filles, et forme une nouvelle branche de la famille.',
    },
    {
      t: 'Les lois de Mendel et l\'écriture des génotypes',
      html: `<p>En 1865, <b>Gregor Mendel</b> croise des petits pois de <b>lignées pures</b> (homozygotes) et compte les descendants. Il établit que chaque caractère dépend de deux « facteurs » (les allèles), dont un seul passe au hasard dans chaque gamète.</p>
<ul><li>Croisement de deux lignées pures : tous les descendants de première génération (F1) ont le même phénotype ; ils sont hétérozygotes.</li>
<li>Croisement de deux F1 pour un gène : 25 % d'homozygotes dominants, 50 % d'hétérozygotes, 25 % d'homozygotes récessifs (soit 3/4 de phénotype dominant et 1/4 de récessif).</li></ul>
<p><b>Écriture :</b> le génotype s'écrit entre parenthèses, les deux allèles séparés par une double barre : (A//o). Le phénotype s'écrit entre crochets : [A].</p>
<p>Deux allèles peuvent aussi s'exprimer ensemble : ils sont <b>codominants</b>. Exemple : groupes sanguins, les allèles A et B sont codominants, l'allèle o est récessif. Un individu (A//B) est du groupe [AB] ; seul un individu (o//o) est du groupe [O].</p>`,
      autrement: 'Chaque parent donne au hasard une de ses deux versions du gène. Avec deux parents hétérozygotes, c\'est comme tirer à pile ou face deux fois : 1 chance sur 4 d\'avoir deux fois la version récessive.',
    },
    {
      t: 'La méiose : de 2n à n',
      html: `<p class="def"><b>La méiose</b> est une succession de deux divisions cellulaires, précédée d'une seule réplication de l'ADN, qui transforme une cellule diploïde (2n) en quatre cellules haploïdes (n) : les gamètes.</p>
<div class="steps four"><div>Réplication<span>chaque chromosome a 2 chromatides</span></div><div>Méiose I<span>séparation des chromosomes homologues</span></div><div>Méiose II<span>séparation des chromatides sœurs</span></div><div>4 cellules n<span>les gamètes</span></div></div>
<p>La <b>première division</b> est dite réductionnelle : elle sépare les chromosomes homologues et fait passer de 2n à n chromosomes. La <b>seconde division</b> ressemble à une mitose : elle sépare les chromatides de chaque chromosome.</p>`,
      autrement: 'La méiose fabrique les cellules reproductrices en divisant par deux le nombre de chromosomes : chaque gamète ne garde qu\'un chromosome de chaque paire.',
    },
    {
      t: 'Le brassage intrachromosomique',
      html: `<p>Pendant la <b>prophase de la première division</b>, les chromosomes homologues s'apparient. Des échanges de portions de chromatides peuvent alors se produire entre eux : ce sont les <b>crossing-over</b> (ou enjambements).</p>
<p class="def"><b>Le brassage intrachromosomique</b> crée, sur un même chromosome, de nouvelles combinaisons d'allèles qui n'existaient chez aucun des deux parents. Il concerne les gènes situés sur le même chromosome (gènes liés).</p>
<p>Plus deux gènes sont éloignés sur le chromosome, plus un crossing-over a de chances de se produire entre eux.</p>`,
      autrement: 'Les deux chromosomes d\'une paire s\'échangent des morceaux, comme deux élèves qui échangent des cartes : chacun repart avec un mélange.',
    },
    {
      t: 'Le brassage interchromosomique',
      html: `<p>Pendant l'<b>anaphase de la première division</b>, les chromosomes homologues de chaque paire migrent vers des pôles opposés de la cellule. La répartition d'une paire se fait <b>au hasard</b> et indépendamment de celle des autres paires.</p>
<p class="def"><b>Le brassage interchromosomique</b> produit des gamètes qui contiennent des combinaisons variées de chromosomes d'origine paternelle et maternelle. Avec n paires, on obtient 2<sup>n</sup> combinaisons possibles.</p>
<p>Chez l'être humain (n = 23), cela fait 2<sup>23</sup>, soit environ <b>8,4 millions</b> de combinaisons, sans même compter les crossing-over.</p>`,
      autrement: 'Pour chaque paire, c\'est pile ou face : le chromosome venu du père ou celui venu de la mère part dans un gamète donné. Avec 23 paires, le nombre de combinaisons explose.',
    },
    {
      t: 'La fécondation amplifie la diversité',
      html: `<p class="def"><b>La fécondation</b> est la fusion d'un gamète mâle et d'un gamète femelle, tous deux haploïdes. Elle rétablit la diploïdie (2n) dans la cellule-œuf, ou zygote.</p>
<p>La rencontre des gamètes se fait au hasard. Chaque parent pouvant produire environ 8,4 millions de gamètes différents par le seul brassage interchromosomique, un couple peut former plus de 70 000 milliards (8,4 millions × 8,4 millions) de combinaisons. Méiose et fécondation assurent ainsi à la fois la <b>stabilité du caryotype</b> au fil des générations et la <b>diversité génétique</b> des individus.</p>`,
      autrement: 'La méiose fabrique des gamètes tous différents ; la fécondation en tire deux au hasard. Résultat : chaque enfant est une combinaison unique.',
    },
    {
      t: 'Le croisement test (test-cross)',
      html: `<p class="def"><b>Le test-cross</b> consiste à croiser un individu hétérozygote pour les gènes étudiés avec un individu homozygote récessif pour ces gènes. Le parent récessif n'apporte que des allèles récessifs : les phénotypes des descendants révèlent donc directement les gamètes produits par l'hétérozygote.</p>
<div class="tbl"><table><thead><tr><th>Résultat du test-cross (deux gènes)</th><th>Interprétation</th></tr></thead><tbody>
<tr><td>4 phénotypes en proportions égales (environ 25 % chacun)</td><td>Gènes <b>indépendants</b>, situés sur des chromosomes différents : brassage interchromosomique.</td></tr>
<tr><td>2 phénotypes parentaux majoritaires et 2 phénotypes recombinés minoritaires</td><td>Gènes <b>liés</b>, situés sur le même chromosome : les recombinés résultent de crossing-over (brassage intrachromosomique).</td></tr></tbody></table></div>
<p>Exemple : chez la drosophile, un test-cross pour deux gènes liés peut donner environ 41 % et 41 % de phénotypes parentaux, et 9 % et 9 % de phénotypes recombinés.</p>`,
      autrement: 'On croise l\'individu à tester avec un « révélateur » qui n\'a que des allèles récessifs. Les petits montrent alors exactement quels gamètes l\'individu testé a fabriqués.',
    },
    {
      t: 'L\'échiquier de croisement : combien de génotypes ?',
      html: `<p>Pour prévoir les génotypes des enfants d'un couple, on construit un <b>échiquier de croisement</b> : les gamètes possibles de la mère en lignes, ceux du père en colonnes, et dans chaque case le génotype de l'enfant.</p>
<p>Exemple : deux parents hétérozygotes pour deux gènes (a1//a2 et b1//b2), sur des chromosomes différents. Chacun produit 4 types de gamètes : (a1 b1), (a1 b2), (a2 b1), (a2 b2). L'échiquier compte 16 cases mais seulement <b>9 génotypes différents</b>.</p>
<p>Pourquoi 9 ? Pour un gène, l'enfant peut être a1a1, a1a2 ou a2a2 : <b>3 possibilités</b>. Pour 2 gènes : 3 × 3 = 9. Pour n gènes hétérozygotes chez les deux parents : <b>3ⁿ génotypes</b> possibles.</p>
<p class="def">Si l'un des parents est homozygote pour ces gènes (cas du test-cross), il ne produit qu'un type de gamète : on n'obtient que 4 génotypes. La diversité des enfants dépend donc du nombre de gènes à l'état hétérozygote chez les parents.</p>`,
      autrement: 'Chaque parent tire un allèle au hasard pour chaque gène. Pour un seul gène, trois résultats sont possibles chez l\'enfant (deux allèles pareils d\'un côté, de l\'autre, ou un de chaque). On multiplie par 3 à chaque gène ajouté.',
    },
    {
      t: 'Lire un arbre généalogique',
      html: `<p>Un arbre généalogique montre comment une maladie génétique se transmet dans une famille. Carré = homme, rond = femme, symbole colorié = personne malade.</p>
<div class="tbl"><table><thead><tr><th>Question</th><th>Comment répondre</th></tr></thead><tbody>
<tr><td>L'allèle est-il <b>récessif</b> ?</td><td>Oui si un enfant malade a deux parents non malades : ils portaient l'allèle sans l'exprimer.</td></tr>
<tr><td>Est-il <b>dominant</b> ?</td><td>Probable si chaque malade a au moins un parent malade.</td></tr>
<tr><td>Le gène est-il sur un <b>autosome</b> ou sur le chromosome <b>X</b> ?</td><td>Formule les deux hypothèses et teste-les. Hommes et femmes touchés à égalité → autosome. Surtout des hommes, qui tiennent l'allèle de leur mère → X probable.</td></tr></tbody></table></div>
<p><b>Calculer un risque.</b> Les conditions nécessaires sont indépendantes : on <b>multiplie leurs probabilités</b>.</p>
<p>Exemple classique, la <b>mucoviscidose</b> (maladie récessive autosomique ; données simplifiées) : deux parents non malades ont un fils atteint. Leur fille, non malade, attend un enfant avec un conjoint non malade, sans malade dans sa famille. Dans la population, environ 1 personne sur 30 est porteuse saine.</p>
<ul><li>Ses parents sont forcément hétérozygotes. Elle n'est pas malade : elle a 2 chances sur 3 d'être porteuse. Elle transmet l'allèle avec une probabilité 1/2 : 2/3 × 1/2 = <b>1/3</b>.</li>
<li>Le conjoint est porteur avec une probabilité 1/30 et transmet l'allèle avec 1/2 : <b>1/60</b>.</li>
<li>Risque que l'enfant soit malade : 1/3 × 1/60 = <b>1/180</b>.</li></ul>`,
      autrement: 'Pour qu\'un enfant ait une maladie récessive, il faut deux « malchances » en même temps : une venant de la mère, une venant du père. On multiplie les deux probabilités.',
    },
    {
      t: 'Hérédité liée au sexe et analyses génétiques',
      html: `<p>Chez l'humain, les femmes ont deux chromosomes X (XX), les hommes un X et un Y (XY). Un gène porté par le chromosome X n'existe donc qu'en <b>un seul exemplaire</b> chez l'homme.</p>
<p class="def">Indice au bac : si le croisement de deux lignées pures donne une F1 où <b>mâles et femelles n'ont pas le même phénotype</b>, ou si les résultats changent quand on inverse le sexe des parents, le gène est porté par un <b>chromosome sexuel</b>.</p>
<ul><li>Un allèle <b>récessif</b> porté par X s'exprime toujours chez l'homme, qui n'a pas d'autre X pour le masquer : ces maladies (hémophilie, myopathie de Duchenne, daltonisme) touchent surtout les garçons, qui ont reçu l'allèle de leur mère, souvent porteuse saine.</li>
<li>Un gène porté par Y ne touche que les garçons, qui l'ont reçu de leur père.</li>
<li>Écriture : on note le chromosome, par exemple (X<sup>a</sup>//Y) pour un homme et (X<sup>A</sup>//X<sup>a</sup>) pour une femme porteuse.</li></ul>
<p><b>Les analyses génétiques prédictives.</b> Pour connaître le risque qu'un enfant soit atteint, on part de l'<b>arbre généalogique</b> et des lois de la transmission. Le <b>séquençage de l'ADN</b> donne aujourd'hui directement le génotype d'une personne, de ses parents ou d'un enfant à naître. Les <b>bases de données</b> associant génotypes et phénotypes de milliers de personnes permettent de relier certains allèles à certaines maladies.</p>
<p>Exemple, la <b>mucoviscidose</b> : on connaît des centaines d'allèles mutés du même gène. Selon la combinaison des deux allèles d'une personne, les troubles vont de très légers à très sévères. L'analyse génétique éclaire alors les familles sur les risques de transmission.</p>`,
      autrement: "Une fille a deux X : si l'un porte une « faute », l'autre peut la cacher. Un garçon n'a qu'un X : la moindre faute se voit. C'est pour ça que certaines maladies touchent surtout les garçons.",
    },
    {
      t: 'Quand la méiose se passe mal',
      html: `<p>Une <b>anomalie de répartition des chromosomes</b> (non-disjonction) pendant la méiose produit des gamètes possédant un chromosome en trop ou en moins :</p>
<ul><li>en <b>anaphase I</b>, les deux chromosomes homologues d'une paire migrent au même pôle ;</li>
<li>en <b>anaphase II</b>, les deux chromatides d'un chromosome migrent au même pôle.</li></ul>
<p>Après fécondation par un gamète normal, la cellule-œuf a 3 exemplaires d'un chromosome (<b>trisomie</b>) ou un seul (<b>monosomie</b>), et toutes les cellules de l'individu aussi. Exemples :</p>
<div class="tbl"><table><thead><tr><th>Anomalie</th><th>Caryotype</th><th>Remarque</th></tr></thead><tbody>
<tr><td><b>Trisomie 21</b> (syndrome de Down)</td><td>47 chromosomes, trois chromosomes 21</td><td>La plus fréquente des anomalies viables (environ 1 naissance sur 700) ; non-disjonction chez la mère ou le père</td></tr>
<tr><td>Trisomie 18</td><td>47 chromosomes, trois chromosomes 18</td><td>Grave, survie le plus souvent courte</td></tr>
<tr><td>Syndrome de <b>Turner</b></td><td>45 chromosomes, un seul X (X0)</td><td>Femmes, le plus souvent stériles</td></tr>
<tr><td>Syndrome de <b>Klinefelter</b></td><td>47 chromosomes, XXY</td><td>Hommes, souvent stériles</td></tr></tbody></table></div>
<p>Beaucoup d'autres anomalies du nombre de chromosomes ne sont pas viables : l'embryon est éliminé en tout début de grossesse.</p>
<p>Si, lors d'une méiose, <b>tous</b> les chromosomes migrent au même pôle, le gamète reste diploïde (2n) ; fécondé par un gamète normal, il donne un individu à trois lots de chromosomes : c'est la <b>polyploïdie</b>. Rare et le plus souvent non viable chez l'animal, elle est fréquente chez les plantes (blé, fraisier, banane) et a joué un grand rôle dans leur évolution.</p>
<p>Un <b>crossing-over inégal</b> (les chromatides ne s'échangent pas des fragments de même longueur) donne un chromosome avec deux copies d'un gène et un autre sans ce gène. La copie en trop peut muter et devenir un nouveau gène : c'est l'origine des <b>familles multigéniques</b> (par exemple les gènes des globines). Ces accidents sont souvent néfastes, mais ils sont aussi une source de nouveauté pour l'évolution.</p>
<ul><li>Les gènes d'une famille multigénique ont des séquences semblables (plus de 20 % d'identité), signe d'une <b>origine commune</b>.</li>
<li>Plus deux gènes de la famille se ressemblent, plus la duplication qui les sépare est <b>récente</b> (exemple : les gènes des globines α1 et α2, presque identiques). On peut ainsi reconstituer la chronologie des duplications.</li>
<li>En accumulant des mutations différentes, les copies finissent par coder des protéines aux <b>fonctions nouvelles</b> (globines de l'embryon, du fœtus, de l'adulte, myoglobine du muscle).</li>
<li>Un crossing-over entre chromosomes de <b>paires différentes</b> déplace un fragment sur un autre chromosome : c'est une <b>translocation</b>.</li>
<li>Ces changements du caryotype peuvent empêcher la reproduction avec les individus au caryotype d'origine : un <b>isolement reproducteur</b> qui peut amorcer une <b>spéciation</b>.</li></ul>
<p>Des <b>mutations</b>, modifications de la séquence de l'ADN, sont aussi à l'origine de nouveaux allèles. Elles ne sont transmises à la descendance que si elles touchent les cellules de la lignée germinale.</p>`,
      autrement: 'Si une paire de chromosomes ne se sépare pas correctement, un gamète en reçoit un de trop : c\'est l\'origine de la trisomie 21.',
    },
  ],
  chezNous: "La <b>drépanocytose</b> est une maladie génétique récessive autosomique, présente à Madagascar comme dans une grande partie de l'Afrique et de l'océan Indien. Elle est due à une mutation du gène de la bêta-globine (une partie de l'hémoglobine). Deux parents porteurs sains ont, à chaque grossesse, 1 risque sur 4 d'avoir un enfant malade : c'est exactement le raisonnement de l'échiquier et de l'arbre généalogique.",
  defs: [
    ['Clone', 'Ensemble de cellules issues par mitoses d\'une même cellule.'],
    ['Évolution clonale', 'Apparition de sous-clones par accumulation de mutations au fil des mitoses.'],
    ['Codominance', 'Deux allèles différents s\'expriment tous les deux chez l\'hétérozygote (groupe [AB]).'],
    ['Lignée pure', 'Ensemble d\'individus homozygotes pour les caractères étudiés.'],
    ['Allèle', 'Version d\'un gène.'],
    ['Génotype', 'Ensemble des allèles d\'un individu.'],
    ['Phénotype', 'Ensemble des caractères observables d\'un individu.'],
    ['Diploïde', 'Cellule possédant 2n chromosomes, organisés en paires d\'homologues.'],
    ['Haploïde', 'Cellule possédant n chromosomes, un seul de chaque paire.'],
    ['Méiose', 'Deux divisions successives qui donnent quatre cellules haploïdes à partir d\'une cellule diploïde.'],
    ['Crossing-over', 'Échange de portions de chromatides entre chromosomes homologues en prophase I.'],
    ['Brassage intrachromosomique', 'Nouvelles combinaisons d\'allèles sur un même chromosome, dues aux crossing-over.'],
    ['Brassage interchromosomique', 'Répartition aléatoire et indépendante des chromosomes homologues en anaphase I.'],
    ['Fécondation', 'Fusion de deux gamètes haploïdes qui rétablit la diploïdie.'],
    ['Test-cross', 'Croisement d\'un hétérozygote avec un homozygote récessif.'],
    ['Gènes liés', 'Gènes situés sur le même chromosome.'],
    ['Gènes indépendants (non liés)', 'Gènes situés sur des paires de chromosomes différentes.'],
    ['Autosome / gonosome', 'Autosome : chromosome qui ne détermine pas le sexe (22 paires chez l\'humain). Gonosome : chromosome sexuel (X ou Y).'],
    ['Population clonale', 'Ensemble de cellules issues par mitoses d\'une même cellule ; une cellule mutée y fonde une nouvelle population clonale (ex. : une tumeur).'],
    ['Polyploïdie', 'Présence de plus de deux lots de chromosomes, par exemple après une méiose où tous les chromosomes migrent au même pôle.'],
    ['Échiquier de croisement', 'Tableau qui croise les gamètes possibles des deux parents pour prévoir les génotypes des enfants.'],
    ['Chiasma', 'Point où deux chromatides de chromosomes homologues se croisent en prophase I : trace visible d\'un crossing-over.'],
    ['Famille multigénique', 'Ensemble de gènes apparentés issus de duplications d\'un gène ancestral puis de mutations.'],
    ['Arbre généalogique', 'Schéma d\'une famille qui montre qui est atteint d\'un caractère ou d\'une maladie, génération par génération.'],
    ['Mosaïque', 'Individu formé de sous-clones de cellules aux génomes légèrement différents, à cause des mutations accumulées lors des mitoses.'],
    ['Lignée germinale', 'Cellules à l\'origine des gamètes ; seules leurs mutations peuvent être transmises aux descendants.'],
    ['Lignée somatique', 'Ensemble des cellules du corps qui ne donnent pas de gamètes.'],
    ['Hérédité liée au sexe', 'Transmission d\'un caractère dont le gène est porté par un chromosome sexuel (X ou Y).'],
    ['Non-disjonction', 'Mauvaise séparation des chromosomes homologues (anaphase I) ou des chromatides (anaphase II) pendant la méiose.'],
    ['Trisomie / monosomie', 'Présence de trois exemplaires / d\'un seul exemplaire d\'un chromosome au lieu de deux.'],
    ['Translocation', 'Déplacement d\'un fragment de chromosome sur un chromosome d\'une autre paire.'],
  ],
  fiche: {
    essentiel: [
      'Clone : cellules issues d\'une même cellule par mitoses ; mutations → sous-clones (évolution clonale, cancer).',
      'Mendel : lignées pures → F1 homogène ; F1 × F1 → 1/4, 1/2, 1/4. Génotype (A//a), phénotype [A].',
      'La méiose : 1 réplication puis 2 divisions ; une cellule 2n donne 4 cellules n.',
      'Méiose I sépare les homologues (réductionnelle) ; méiose II sépare les chromatides.',
      'Brassage intrachromosomique : crossing-over en prophase I, entre homologues, pour les gènes liés.',
      'Brassage interchromosomique : répartition aléatoire des homologues en anaphase I ; 2ⁿ combinaisons (2²³ ≈ 8,4 millions chez l\'humain).',
      'Fécondation : réunion au hasard de deux gamètes, rétablit 2n et amplifie la diversité.',
      'Test-cross : 4 phénotypes à 25 % → gènes indépendants ; 2 parentaux majoritaires + 2 recombinés minoritaires → gènes liés.',
      'Deux parents hétérozygotes pour n gènes : 3ⁿ génotypes possibles chez les enfants (9 pour 2 gènes).',
      'Arbre : enfant malade de parents sains → allèle récessif ; risque = produit des probabilités indépendantes.',
    ],
    retenir: 'Méiose et fécondation conservent le nombre de chromosomes de l\'espèce tout en produisant des individus génétiquement uniques.',
    pieges: [
      'Intra = à l\'intérieur d\'une paire (crossing-over, prophase I) ; inter = entre les paires (anaphase I).',
      'Un phénotype recombiné n\'existe chez aucun des deux parents de l\'individu testé.',
      'Le test-cross se fait toujours avec un homozygote récessif.',
      'Gamètes : 2ⁿ combinaisons ; génotypes des enfants : 3ⁿ. Ne mélange pas les deux formules.',
      'Un frère ou une sœur non malade de parents porteurs a 2/3 de risque d\'être porteur, pas 1/2 : on sait déjà qu\'il n\'est pas homozygote malade.',
    ],
  },
  mind: [
    { t: 'Clones', items: ['Mitose', 'Mutations', 'Sous-clones', 'Cancer'] },
    { t: 'Vocabulaire', items: ['Gène, allèle', 'Génotype (A//a), phénotype [A]', 'Dominant, récessif, codominant', 'Diploïde, haploïde'] },
    { t: 'Méiose', items: ['Réplication', 'Méiose I réductionnelle', 'Méiose II', '4 gamètes n'] },
    { t: 'Brassages', items: ['Intra : crossing-over', 'Prophase I', 'Inter : anaphase I', '2ⁿ combinaisons'] },
    { t: 'Fécondation', items: ['Rencontre au hasard', 'Retour à 2n', 'Diversité amplifiée'] },
    { t: 'Croisements', items: ['Test-cross', 'Gènes indépendants : 4 × 25 %', 'Gènes liés : parentaux majoritaires', 'Recombinés', 'Échiquier : 3ⁿ génotypes'] },
    { t: 'Arbre généalogique', items: ['Dominant ou récessif ?', 'Autosome ou X ?', 'Produit des probabilités'] },
  ],
  interactifs: [{ kind: 'adn3d', titre: 'L\'ADN en 3D', consigne: 'Fais tourner la molécule, touche une paire de bases, puis provoque une mutation pour voir ce qui change.' }, { kind: 'alignement', titre: 'Trouve la mutation de la drépanocytose', consigne: 'Compare le début du gène de l\'hémoglobine chez une personne saine et chez une personne atteinte de drépanocytose.', consigne2: 'Les deux séquences sont le début du gène de la bêta-globine (brin codant).', seqs: [['Allèle normal (A)', 'ATGGTGCACCTGACTCCTGAGGAGAAG'], ['Allèle drépanocytaire (S)', 'ATGGTGCACCTGACTCCTGTGGAGAAG']], conclusion: 'Le 6e codon GAG devient GTG : l\'acide glutamique est remplacé par une valine dans la protéine. C\'est la mutation de la drépanocytose.' }],
  schema: { kind: 'meiose', titre: 'La méiose pas à pas', consigne: 'Avance étape par étape. À l\'anaphase I, relance le hasard pour voir d\'autres combinaisons de gamètes.' },
  quiz: [
    { q: 'Un clone cellulaire est…', o: ['un ensemble de cellules issues d\'une même cellule par mitoses', 'un ensemble de cellules issues de plusieurs cellules', 'un gamète'], a: 0, e: 'Toutes les cellules d\'un clone descendent d\'une même cellule mère, à quelques mutations près.', n: 'Clones' },
    { q: 'Une cellule mutée transmet sa mutation à toutes ses cellules filles. On obtient…', o: ['un sous-clone', 'un gamète recombiné', 'une trisomie'], a: 0, e: 'C\'est l\'évolution clonale ; si la mutation touche le contrôle des divisions, elle peut mener à un cancer.', n: 'Clones' },
    { q: 'Une personne de groupe (A//B) est du groupe [AB] car les allèles A et B sont…', o: ['récessifs', 'codominants', 'liés'], a: 1, e: 'Les deux allèles s\'expriment ensemble : codominance.', n: 'Mendel' },
    { q: 'On croise deux hétérozygotes (A//a). Proportion attendue de descendants [a] ?', o: ['1/2', '1/4', '3/4'], a: 1, e: 'Seuls les (a//a) ont le phénotype récessif : 1/2 × 1/2 = 1/4.', n: 'Mendel' },
    { q: 'Une cellule humaine diploïde subit une méiose. Combien de chromosomes possède chaque cellule obtenue ?', o: ['46', '23', '92'], a: 1, e: 'La méiose fait passer de 2n = 46 à n = 23 chromosomes.', n: 'Méiose' },
    { q: 'À quel moment se produisent les crossing-over ?', o: ['En prophase de la première division', 'En anaphase de la seconde division', 'Pendant la fécondation'], a: 0, e: 'Les crossing-over ont lieu en prophase I, quand les chromosomes homologues sont appariés.', n: 'Brassage intrachromosomique' },
    { q: 'Le brassage interchromosomique est dû…', o: ['aux échanges entre chromatides', 'à la répartition aléatoire des homologues en anaphase I', 'aux mutations'], a: 1, e: 'Chaque paire d\'homologues se répartit au hasard et indépendamment des autres en anaphase I.', n: 'Brassage interchromosomique' },
    { q: 'Avec 3 paires de chromosomes, combien de combinaisons de gamètes le brassage interchromosomique permet-il ?', o: ['6', '8', '9'], a: 1, e: '2ⁿ avec n = 3 : 2³ = 8 combinaisons.', n: 'Brassage interchromosomique' },
    { q: 'Un test-cross donne 4 phénotypes à environ 25 % chacun. On en déduit que les deux gènes sont…', o: ['liés', 'indépendants', 'dominants'], a: 1, e: 'Des proportions égales indiquent des gènes sur des chromosomes différents : ils sont indépendants.', n: 'Test-cross' },
    { q: 'Dans un test-cross, l\'individu testé est croisé avec…', o: ['un hétérozygote', 'un homozygote dominant', 'un homozygote récessif'], a: 2, e: 'L\'homozygote récessif n\'apporte que des allèles récessifs : les phénotypes des descendants traduisent les gamètes de l\'individu testé.', n: 'Test-cross' },
    { q: 'Des phénotypes recombinés minoritaires dans un test-cross de gènes liés s\'expliquent par…', o: ['des crossing-over', 'la fécondation', 'une non-disjonction'], a: 0, e: 'Les crossing-over entre les deux gènes créent de nouvelles associations d\'allèles sur un même chromosome.', n: 'Gènes liés' },
    { q: 'Deux parents sont hétérozygotes pour 2 gènes indépendants. Combien de génotypes différents peuvent avoir leurs enfants ?', o: ['4', '9', '16'], a: 1, e: 'Pour chaque gène, 3 génotypes possibles (a1a1, a1a2, a2a2) : 3 × 3 = 9. L\'échiquier a 16 cases, mais certaines donnent le même génotype.', n: 'Fécondation' },
    { q: 'Dans un arbre, deux parents non malades ont un enfant malade. L\'allèle de la maladie est…', o: ['dominant', 'récessif', 'forcément sur le chromosome X'], a: 1, e: 'Les parents portaient l\'allèle sans l\'exprimer : il est récessif. Il peut être sur un autosome ou sur X, il faut tester les deux hypothèses.', n: 'Arbre généalogique' },
    { q: 'La sœur non malade d\'un enfant atteint d\'une maladie récessive (parents porteurs) est porteuse avec une probabilité de…', o: ['1/2', '2/3', '1/4'], a: 1, e: 'Sur les 3 génotypes possibles sans maladie (AA, Aa, aA), 2 sont porteurs : 2/3.', n: 'Arbre généalogique' },
    { q: 'Sur une photo de chromosomes en prophase I, les chiasmas montrent…', o: ['des crossing-over entre chromatides de chromosomes homologues', 'la séparation des chromatides sœurs', 'une mutation'], a: 0, e: 'Les chiasmas sont les points de croisement des chromatides non sœurs de deux homologues appariés : la trace des crossing-over.', n: 'Brassage intrachromosomique' },
    { q: 'Dans la famille des Habsbourg, le prognathisme (mâchoire avancée) apparaît à chaque génération, et chaque personne atteinte a un parent atteint. L\'allèle est probablement…', o: ['récessif', 'dominant', 'sur le chromosome Y'], a: 1, e: 'Un caractère présent à chaque génération, chez des personnes qui ont toutes un parent atteint, suggère un allèle dominant. Il faut ensuite vérifier l\'hypothèse sur tout l\'arbre.', n: 'Arbre généalogique' },
    { q: 'Un crossing-over inégal peut être à l\'origine…', o: ['d\'une famille multigénique', 'd\'une trisomie 21', 'du brassage interchromosomique'], a: 0, e: 'Il duplique un gène sur un chromosome ; la copie peut muter et devenir un nouveau gène de la même famille.', n: 'Anomalies' },
    { q: 'La trisomie 21 peut résulter…', o: ['d\'un crossing-over', 'd\'une mauvaise séparation des chromosomes pendant la méiose', 'du brassage interchromosomique normal'], a: 1, e: 'Une non-disjonction produit un gamète avec deux chromosomes 21 ; après fécondation, la cellule-œuf en a trois.', n: 'Anomalies' },
  ],
  game: { kind: 'testcross', titre: 'Le labo des croisements', consigne: 'Pour chaque test-cross, analyse les effectifs : les gènes sont-ils indépendants ou liés ? Puis repère les phénotypes recombinés. 6 croisements.' },
  bac: {
    titre: 'Exercice type bac : deux gènes chez la drosophile',
    duree: '40 minutes',
    contexte: `<p>On étudie deux gènes chez la drosophile : un gène qui contrôle la couleur du corps (allèle <b>g</b>+ « corps gris », dominant, et allèle <b>g</b> « corps noir », récessif) et un gène qui contrôle la longueur des ailes (allèle <b>L</b>+ « ailes longues », dominant, et allèle <b>L</b> « ailes vestigiales », récessif).</p>
<p>Une femelle hétérozygote pour les deux gènes, issue du croisement d'une lignée pure [gris, ailes longues] avec une lignée pure [noir, ailes vestigiales], est croisée avec un mâle [noir, ailes vestigiales]. On obtient 1 000 descendants :</p>
<div class="tbl"><table><thead><tr><th>Phénotype</th><th>Effectif</th></tr></thead><tbody><tr><td>[gris, ailes longues]</td><td>415</td></tr><tr><td>[noir, ailes vestigiales]</td><td>410</td></tr><tr><td>[gris, ailes vestigiales]</td><td>88</td></tr><tr><td>[noir, ailes longues]</td><td>87</td></tr></tbody></table></div>
<p class="note">Notations et effectifs simplifiés, rédigés pour l'entraînement.</p>`,
    questions: [
      'Comment appelle-t-on ce type de croisement ? Pourquoi est-il intéressant ?',
      'Identifiez les phénotypes parentaux et les phénotypes recombinés.',
      'Les deux gènes sont-ils indépendants ou liés ? Justifiez à partir des effectifs.',
      'Expliquez l\'origine des phénotypes recombinés, en précisant le mécanisme et le moment de la méiose concernés.',
    ],
    corrige: [
      'C\'est un test-cross : on croise un individu hétérozygote avec un homozygote récessif. Le mâle ne transmet que des allèles récessifs (g et L), donc le phénotype de chaque descendant traduit directement le gamète fourni par la femelle.',
      'Phénotypes parentaux (ceux des lignées pures d\'origine) : [gris, ailes longues] et [noir, ailes vestigiales]. Phénotypes recombinés : [gris, ailes vestigiales] et [noir, ailes longues].',
      'Les phénotypes parentaux représentent (415 + 410) / 1 000 = 82,5 % des descendants, les recombinés (88 + 87) / 1 000 = 17,5 %. Si les gènes étaient indépendants, on aurait 4 phénotypes à environ 25 %. Ici les parentaux sont largement majoritaires : les gènes sont liés, situés sur le même chromosome.',
      'Chez la femelle, un chromosome porte g+ et L+, l\'homologue porte g et L. En prophase de la première division de méiose, quand les homologues sont appariés, un crossing-over entre les deux gènes échange des portions de chromatides : on obtient des chromatides g+ L et g L+. Après la méiose, une partie des gamètes porte ces combinaisons nouvelles : c\'est le brassage intrachromosomique. Un schéma des chromosomes avant et après crossing-over est attendu.',
    ],
  },
  pasapas: {
    titre: 'Exercice 1 pas à pas : la diversité génétique des enfants d\'un couple',
    duree: '1 h 15',
    sujet: `<p>Les enfants d'un même couple sont génétiquement différents les uns des autres et différents de leurs parents (sauf les vrais jumeaux). Un document montre des chromosomes photographiés en prophase de première division de méiose, avec des chiasmas.</p>
<p><b>Expliquer comment la méiose et la fécondation donnent à chaque enfant d'un couple un génotype unique.</b> Vous rédigerez un texte argumenté, illustré de schémas.</p>
<p class="note">Sujet rédigé pour l'entraînement.</p>`,
    etapes: [
      ['1. Lire et comprendre le sujet', '10 min', 'Au brouillon, définis chaque mot-clé : génotype (ensemble des allèles d\'un individu), méiose, fécondation, diversité. Repère les limites : « enfants d\'un couple » → raisonne sur deux gènes, avec des parents hétérozygotes. Puis écris les questions auxquelles ta copie doit répondre : comment la méiose rend-elle chaque gamète différent ? comment la fécondation combine-t-elle ces gamètes ?'],
      ['2. Exploiter le document', '5 min', 'Décris-le avec les bons mots : chromosomes homologues dupliqués et appariés, qui restent accrochés aux chiasmas. À ces points, des chromatides non sœurs échangent des fragments : ce sont des crossing-over, à l\'origine du brassage intrachromosomique. Le document illustre ton propos : on n\'attend pas que tu l\'analyses en détail.'],
      ['3. Construire le plan', '10 min', 'Une grande idée par partie, avec un titre. I. Le brassage interchromosomique (anaphase I) : schéma de deux méioses possibles, 4 types de gamètes, généralisation à 2ⁿ. II. Le brassage intrachromosomique (prophase I) : schéma d\'un crossing-over entre deux gènes liés, gamètes recombinés. III. La fécondation : échiquier pour deux gènes, 9 génotypes, généralisation à 3ⁿ.'],
      ['4. Rédiger l\'introduction', '10 min', 'Trois temps : définis les termes (diploïde, allèle, génotype, homozygote, hétérozygote ; chaque personne est hétérozygote pour une part importante de ses gènes), pose la problématique sous forme de question (« Comment expliquer que chaque enfant d\'un couple ait un génotype unique ? »), annonce le plan.'],
      ['5. Rédiger le développement', '30 min', 'Suis ton plan et ses titres. Chaque schéma est grand, titré, légendé, avec deux couleurs (chromosome d\'origine maternelle, d\'origine paternelle). Ne raconte pas toute la méiose : vise seulement les moments qui créent de la diversité. Termine chaque partie par une phrase de transition qui résume et annonce la suite.'],
      ['6. Conclure et se relire', '10 min', 'Réponds clairement à la question : brassage intrachromosomique puis interchromosomique pendant la méiose, rencontre au hasard des gamètes à la fécondation → génotype unique. Tu peux ouvrir sur un chapitre voisin, par exemple les mutations ou l\'évolution des fréquences d\'allèles dans les populations (chapitre 3). Garde 5 minutes pour relire l\'orthographe.'],
    ],
  },
  methode: {
    titre: 'Retenir et utiliser le chapitre',
    etapes: [
      ['Inter / intra', 'Inter = entre les paires = anaphase I = hasard de répartition. Intra = dans une paire = prophase I = crossing-over.'],
      ['Lire un test-cross en 3 questions', 'Combien de phénotypes ? Les proportions sont-elles égales ? Lesquels sont majoritaires ? Égales → indépendants ; parentaux majoritaires → liés.'],
      ['Toujours schématiser', 'Dessine les chromosomes avec les allèles écrits dessus, avant et après méiose. Au bac, le schéma est souvent noté.'],
      ['Le calcul 2ⁿ', 'Entraîne-toi : n = 2 → 4 ; n = 3 → 8 ; n = 23 → environ 8,4 millions.'],
      ['Rejoue la méiose', 'Avance le schéma interactif sans regarder les légendes et nomme chaque étape à voix haute.'],
    ],
  },
  kholle: [
    "Qu'est-ce qu'un clone ? Pourquoi un être humain est-il une mosaïque de sous-clones ?",
    "À quelle condition une mutation est-elle transmise à la descendance ?",
    "Schématise la méiose d'une cellule à 2n = 4 et montre le brassage interchromosomique.",
    "Explique le brassage intrachromosomique et les conditions pour qu'il soit visible dans un test-cross.",
    "Comment un test-cross permet-il de savoir si deux gènes sont liés ou indépendants ?",
    "Pourquoi certaines maladies récessives touchent-elles surtout les garçons ?",
    "Comment se forme une trisomie 21 ? Distingue les deux origines possibles.",
    "Comment naît une famille multigénique ? Comment reconstituer son histoire ?",
  ],
  ressources: [
    ['Banque de sujets de bac SVT spécialité classés par thème (académie de Besançon)', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
    ['Cours, TD (Mendel, mucoviscidose, hérédité liée au sexe), TP brassages et familles multigéniques, exercices et fiche de mémorisation de l\'enseignant de SVT de l\'établissement (2025-2026)', ''],
    ['Fiches Spécial Bac SVT Tle (Magnard, 2022) : fiches 1 à 5 (p. 7-16)', ''],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021) : fiches 3 à 6 (p. 9-16), méthode « Interpréter un arbre généalogique » (p. 139)', ''],
    ['Annabac 2024 SVT (Hatier) : sujet 1 corrigé étape par étape (p. 17-31), fiches 1 à 3 (p. 240-244), sujet 27 Mucoviscidose (p. 270)', ''],
    ['Programmes du lycée général et technologique (Éduscol)', 'https://eduscol.education.gouv.fr'],
  ],
};
