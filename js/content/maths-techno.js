// Mathématiques, Terminale technologique (tronc commun, STMG) : chapitre 1, les suites.
// Programme officiel 2019 (en vigueur en 2026-2027). Textes, exemples et exercices rédigés pour DÉCLIC, données inventées.
const u = (i) => `<i>u</i><sub>${i}</sub>`, v = (i) => `<i>v</i><sub>${i}</sub>`, n = '<i>n</i>', pw = (a, b) => `${a}<sup>${b}</sup>`;
export default [{
  id: 'matht-suites', subject: 'mathst', title: 'Les suites arithmétiques et géométriques',
  programme: 'Mathématiques, tronc commun de Terminale technologique, partie « Analyse » : suites numériques.',
  duree: 'Environ 1 h 30',
  intro: `<p>Deux emplois te sont proposés au même salaire de départ. Le premier augmente de 40 000 Ar chaque année, le second de 6 % chaque année. Lequel choisir ? Tout dépend du temps que tu comptes y rester.</p>
<p>Dans ce chapitre, tu n'as qu'<b>une seule question</b> à te poser : est-ce que j'<b>ajoute</b> toujours le même nombre, ou est-ce que je <b>multiplie</b> toujours par le même nombre ?</p>`,
  sections: [
    { t: 'Ajouter ou multiplier ?', html: `<p>Une <b>suite</b> est une liste de nombres rangés : ${u(0)}, ${u(1)}, ${u(2)}… Le petit nombre en bas est le <b>rang</b>.</p>
<div class="tbl"><table><thead><tr><th></th><th>Arithmétique</th><th>Géométrique</th></tr></thead><tbody>
<tr><td><b>D'un terme au suivant</b></td><td>On ajoute la raison <i>r</i></td><td>On multiplie par la raison <i>q</i></td></tr>
<tr><td><b>Relation</b></td><td>${u(n + '+1')} = ${u(n)} + <i>r</i></td><td>${u(n + '+1')} = ${u(n)} × <i>q</i></td></tr>
<tr><td><b>Dans la vie</b></td><td>+ 15 000 Ar par mois</td><td>+ 8 % par mois</td></tr>
<tr><td><b>Croissance</b></td><td>Linéaire</td><td>Exponentielle</td></tr></tbody></table></div>
<p><b>Le réflexe des pourcentages.</b> Une hausse de 8 % se calcule en multipliant par 1 + 0,08 = <b>1,08</b>. Une baisse de 10 % : par 1 − 0,10 = <b>0,90</b>. Un pourcentage constant donne donc toujours une suite <b>géométrique</b>.</p>`, autrement: 'Un montant fixe chaque mois : arithmétique. Un pourcentage fixe chaque mois : géométrique.' },
    { t: 'Aller directement au terme que l\'on veut', html: `<div class="tbl"><table><thead><tr><th></th><th>Arithmétique</th><th>Géométrique</th></tr></thead><tbody>
<tr><td><b>En partant de ${u(0)}</b></td><td>${u(n)} = ${u(0)} + ${n} × <i>r</i></td><td>${u(n)} = ${u(0)} × ${pw('<i>q</i>', n)}</td></tr>
<tr><td><b>En partant de ${u(1)}</b></td><td>${u(n)} = ${u(1)} + (${n} − 1) × <i>r</i></td><td>${u(n)} = ${u(1)} × ${pw('<i>q</i>', n + '−1')}</td></tr></tbody></table></div>
<p><b>Exemple 1.</b> Tu as 20 000 Ar et tu mets 15 000 Ar de côté chaque mois. ${u(n)} = 20 000 + 15 000 ${n}. Après un an : ${u(12)} = 20 000 + 15 000 × 12 = <b>200 000 Ar</b>.</p>
<p><b>Exemple 2.</b> Une page a 500 abonnés et gagne 8 % par mois. ${v(n)} = 500 × ${pw('1,08', n)}. Après six mois : ${v(6)} = 500 × ${pw('1,08', 6)} ≈ <b>793 abonnés</b>.</p>
<p class="note"><b>À la calculatrice :</b> tape 500 × 1,08 ^ 6. La puissance est calculée avant la multiplication, sans parenthèses à ajouter.</p>`, autrement: 'Arithmétique : départ + (nombre d\'étapes × ce que j\'ajoute). Géométrique : départ × (le coefficient multiplié par lui-même à chaque étape).' },
    { t: 'Trois nombres sont-ils des termes consécutifs ?', html: `<p>On range les trois nombres dans l'ordre, puis on teste celui du <b>milieu</b>.</p>
<div class="tbl"><table><thead><tr><th>Suite</th><th>Le nombre du milieu doit être</th><th>Exemple</th></tr></thead><tbody>
<tr><td><b>Arithmétique</b></td><td>la moyenne arithmétique (<i>x</i> + <i>z</i>) ÷ 2</td><td>7, 11, 15 : (7 + 15) ÷ 2 = 11 ✓</td></tr>
<tr><td><b>Géométrique</b> (nombres positifs)</td><td>la moyenne géométrique √(<i>x</i> × <i>z</i>)</td><td>4, 6, 9 : √(4 × 9) = 6 ✓</td></tr></tbody></table></div>
<p><b>Autre façon de faire :</b> comparer les écarts (11 − 7 = 4 et 15 − 11 = 4) ou les quotients (6 ÷ 4 = 1,5 et 9 ÷ 6 = 1,5). Tu trouves la raison en même temps.</p>
<p class="small"><b>Dans ton manuel, p. 19 :</b> pour 23, 35 et 47, la raison est 12 (35 − 23 = 12), et non 8 comme c'est imprimé.</p>`, autrement: 'Même écart des deux côtés : arithmétique. Même quotient des deux côtés : géométrique.' },
    { t: 'Additionner les termes', html: `<p>Le symbole <b>Σ</b> veut simplement dire « fais la somme ». Par exemple, Σ ${u('k')} pour <i>k</i> allant de 0 à 5 signifie ${u(0)} + ${u(1)} + … + ${u(5)} : il y a <b>six</b> termes.</p>
<div class="tbl"><table><thead><tr><th>Suite</th><th>Somme</th></tr></thead><tbody>
<tr><td><b>Arithmétique</b></td><td>nombre de termes × (premier + dernier) ÷ 2</td></tr>
<tr><td><b>Géométrique</b> (<i>q</i> ≠ 1)</td><td>premier terme × (1 − ${pw('<i>q</i>', 'nombre de termes')}) ÷ (1 − <i>q</i>)</td></tr></tbody></table></div>
<p><b>Exemple 1.</b> Tu rembourses 10 000 Ar le premier mois, puis 2 000 Ar de plus chaque mois. Le douzième versement est de 10 000 + 11 × 2 000 = 32 000 Ar. Total : 12 × (10 000 + 32 000) ÷ 2 = <b>252 000 Ar</b>.</p>
<p><b>Exemple 2.</b> Une boutique vend 1 000 articles en janvier, puis 10 % de moins chaque mois. Total sur six mois : 1 000 × (1 − ${pw('0,9', 6)}) ÷ (1 − 0,9) ≈ <b>4 686 articles</b>.</p>
<p>Cas particulier utile : 1 + 2 + 3 + … + ${n} = ${n}(${n} + 1) ÷ 2. De 1 à 100, on trouve 100 × 101 ÷ 2 = 5 050.</p>`, autrement: 'Pour l\'arithmétique, on fait comme si tous les termes valaient la moyenne du premier et du dernier.' },
    { t: 'Trouver un seuil avec le tableur ou Python', html: `<p>Question fréquente : <b>à partir de quel rang</b> dépasse-t-on une valeur ? On peut essayer à la calculatrice, utiliser un tableur ou un petit programme.</p>
<p><b>Tableur.</b> Le premier terme est en B2. Dans B3, on écrit <b>=B2*1,08</b> pour une hausse de 8 %, ou <b>=B2+15000</b> pour un ajout fixe, puis on étire vers le bas.</p>
<pre>v = 500
n = 0
while v &lt; 1000:
    v = v * 1.08
    n = n + 1
print(n)</pre>
<p>Tant que l'on n'a pas atteint 1 000, on multiplie par 1,08 et on compte un mois de plus. Le programme affiche <b>10</b> : la page dépasse 1 000 abonnés au bout de dix mois.</p>
<p><b>À retenir.</b> Au début, une croissance linéaire peut être devant. Mais une croissance exponentielle, avec <i>q</i> &gt; 1, finit toujours par la dépasser.</p>`, autrement: 'while veut dire « tant que ». Lis la ligne à voix haute : tant que v est plus petit que 1 000, je continue.' },
  ],
  defs: [['Suite', 'Liste de nombres rangés, repérés par leur rang.'], ['Suite arithmétique', 'On passe d\'un terme au suivant en ajoutant toujours le même nombre r.'], ['Suite géométrique', 'On passe d\'un terme au suivant en multipliant toujours par le même nombre q.'], ['Raison', 'Le nombre r que l\'on ajoute, ou q par lequel on multiplie.'], ['Terme général', 'Formule qui donne u(n) directement à partir de n.'], ['Croissance linéaire', 'Évolution modélisée par une suite arithmétique.'], ['Croissance exponentielle', 'Évolution modélisée par une suite géométrique avec q > 1.'], ['Moyenne arithmétique', '(a + b) ÷ 2.'], ['Moyenne géométrique', 'Racine carrée de a × b, pour deux nombres positifs.'], ['Symbole Σ', 'Il indique que l\'on additionne des termes.']],
  fiche: {
    essentiel: ['Arithmétique : on ajoute r. u(n) = u(0) + n × r.', 'Géométrique : on multiplie par q. u(n) = u(0) × q^n.', 'Hausse de t % : q = 1 + t ÷ 100. Baisse de t % : q = 1 − t ÷ 100.', 'Milieu arithmétique : (x + z) ÷ 2. Milieu géométrique : √(x × z).', 'Somme arithmétique : nombre de termes × (premier + dernier) ÷ 2.', 'Somme géométrique : premier × (1 − q^nombre de termes) ÷ (1 − q).', 'De u(0) à u(n), il y a n + 1 termes.'],
    retenir: 'J\'ajoute toujours pareil : arithmétique. Je multiplie toujours pareil : géométrique. Un pourcentage constant, c\'est une multiplication.',
    pieges: ['+ 6 % : on multiplie par 1,06, pas par 0,06 ni par 1,6.', 'De u(0) à u(5), il y a 6 termes, pas 5.', 'Vérifie le premier rang : u(0) ou u(1) ? La formule change.', 'Deux hausses de 10 % ne font pas 20 %, mais 21 % (1,1 × 1,1 = 1,21).'],
  },
  mind: [{ t: 'Arithmétique', items: ['On ajoute r', 'u(0) + n × r', 'Croissance linéaire'] }, { t: 'Géométrique', items: ['On multiplie par q', 'u(0) × q^n', 'Croissance exponentielle'] }, { t: 'Pourcentages', items: ['Hausse : 1 + t/100', 'Baisse : 1 − t/100'] }, { t: 'Trois termes', items: ['(x + z) ÷ 2', '√(x × z)'] }, { t: 'Sommes', items: ['Compter les termes', 'Premier et dernier', 'Symbole Σ'] }, { t: 'Seuil', items: ['Calculatrice', 'Tableur', 'Python : while'] }],
  schema: { kind: 'flow', titre: 'Quelle suite, quelle formule ?', consigne: 'Clique sur chaque étape pour voir comment réagir devant un énoncé.', steps: [
    { t: 'Lire l\'évolution', sub: 'montant ou %', d: '« 15 000 Ar de plus » : j\'ajoute. « 8 % de plus » : je multiplie par 1,08.' },
    { t: 'Nommer la suite', sub: 'et sa raison', d: 'Arithmétique de raison r, ou géométrique de raison q. Écris la phrase en entier : elle rapporte des points.' },
    { t: 'Repérer le départ', sub: 'u(0) ou u(1)', d: 'À quelle date correspond le premier terme ? Note-le : 2026 correspond à n = 0, par exemple.' },
    { t: 'Écrire la formule', sub: 'en fonction de n', d: 'u(n) = u(0) + n × r, ou u(n) = u(0) × q^n.' },
    { t: 'Calculer et conclure', sub: 'avec une phrase', d: 'Remplace n, arrondis comme demandé, puis réponds à la question avec l\'unité.' }] },
  quiz: [
    { q: 'Le prix d\'un abonnement augmente de 500 Ar chaque année. La suite des prix est…', o: ['arithmétique', 'géométrique', 'ni l\'une ni l\'autre'], a: 0, e: 'On ajoute toujours 500.', n: 'Reconnaître une suite' },
    { q: 'Une population baisse de 3 % par an. La suite est géométrique de raison…', o: ['0,03', '0,97', '1,03'], a: 1, e: '1 − 0,03 = 0,97.', n: 'Pourcentages' },
    { q: 'u(0) = 7 et r = 4. Combien vaut u(10) ?', o: ['47', '44', '110'], a: 0, e: '7 + 10 × 4 = 47.', n: 'Terme général' },
    { q: 'v(0) = 3 et q = 2. Combien vaut v(5) ?', o: ['30', '96', '13'], a: 1, e: '3 × 2⁵ = 3 × 32 = 96.', n: 'Terme général' },
    { q: '5, 9 et 13 sont trois termes consécutifs d\'une suite…', o: ['géométrique', 'arithmétique de raison 4', 'arithmétique de raison 8'], a: 1, e: '(5 + 13) ÷ 2 = 9, et l\'écart est de 4.', n: 'Trois termes' },
    { q: 'La moyenne géométrique de 4 et 25 est…', o: ['14,5', '10', '100'], a: 1, e: '√(4 × 25) = √100 = 10.', n: 'Trois termes' },
    { q: 'De u(0) à u(20), combien y a-t-il de termes ?', o: ['19', '20', '21'], a: 2, e: 'On compte aussi u(0).', n: 'Sommes' },
    { q: '1 + 2 + 3 + … + 50 = ?', o: ['1 275', '2 550', '1 250'], a: 0, e: '50 × 51 ÷ 2 = 1 275.', n: 'Sommes' },
    { q: 'Un prix augmente deux fois de 10 %. La hausse totale est de…', o: ['20 %', '21 %', '100 %'], a: 1, e: '1,1 × 1,1 = 1,21, soit + 21 %.', n: 'Pourcentages' },
    { q: 'Dans un tableur, B2 contient 800. Quelle formule écrire en B3 pour une hausse de 5 % ?', o: ['=B2*1,05', '=B2+5', '=B2*0,05'], a: 0, e: 'Augmenter de 5 % revient à multiplier par 1,05.', n: 'Tableur et Python' },
  ],
  game: { kind: 'classify', titre: 'J\'ajoute ou je multiplie ?', consigne: 'Range chaque situation.', cats: ['Arithmétique', 'Géométrique', 'Ni l\'une ni l\'autre'], items: [
    ['Le loyer augmente de 2 % chaque année', 1, 'Pourcentage constant : on multiplie par 1,02.'], ['Tu économises 5 000 Ar chaque semaine', 0, 'On ajoute toujours 5 000.'], ['2, 4, 8, 16', 1, 'On multiplie par 2.'], ['1, 4, 9, 16', 2, 'Écarts : 3, 5, 7. Quotients : 4 ; 2,25… Rien n\'est constant.'], ['20, 17, 14, 11', 0, 'On ajoute −3 à chaque fois.'], ['La moitié du stock est vendue chaque mois', 1, 'On multiplie par 0,5.'], ['Un taxi facture 1 000 Ar de plus par kilomètre', 0, 'Chaque kilomètre ajoute la même somme.'], ['+ 10 % une année, + 4 % la suivante', 2, 'Le pourcentage change : la raison n\'est pas constante.']] },
  bac: { titre: 'Exercice complet : l\'agence de voyages', duree: '35 minutes',
    contexte: `<p>En 2026, une agence de voyages compte <b>2 000 clients</b>. La directrice compare deux prévisions :</p>
<ul><li><b>Prévision A :</b> 150 clients de plus chaque année ;</li><li><b>Prévision B :</b> 6 % de clients de plus chaque année.</li></ul>
<p>On note ${u(n)} et ${v(n)} le nombre de clients prévu l'année 2026 + ${n}, avec les prévisions A et B.</p><p class="note">Données inventées pour l'entraînement.</p>`,
    questions: ['Calculez u(1), u(2), v(1) et v(2). Arrondissez à l\'unité si nécessaire.', 'Donnez la nature et la raison de chaque suite.', 'Exprimez u(n) et v(n) en fonction de n.', 'Calculez le nombre de clients prévu en 2032 avec chaque prévision.', 'À partir de quelle année la prévision B dépasse-t-elle la prévision A ?', 'Avec la prévision A, combien de clients l\'agence aurait-elle accueillis en tout de 2026 à 2032 ?'],
    corrige: ['u(1) = 2 000 + 150 = 2 150 ; u(2) = 2 300. v(1) = 2 000 × 1,06 = 2 120 ; v(2) = 2 120 × 1,06 = 2 247,2, soit environ 2 247.', 'La suite u est arithmétique de raison 150, car on ajoute 150 chaque année. La suite v est géométrique de raison 1,06, car une hausse de 6 % revient à multiplier par 1,06.', 'u(n) = 2 000 + 150n et v(n) = 2 000 × 1,06ⁿ.', '2032 correspond à n = 6. u(6) = 2 000 + 150 × 6 = 2 900 clients. v(6) = 2 000 × 1,06⁶ ≈ 2 837 clients.', 'Avec la calculatrice : n = 8, u(8) = 3 200 et v(8) ≈ 3 188 ; n = 9, u(9) = 3 350 et v(9) ≈ 3 379. La prévision B passe devant pour n = 9, donc en 2035.', 'De u(0) à u(6), il y a 7 termes. Somme : 7 × (2 000 + 2 900) ÷ 2 = 17 150 clients (en comptant à nouveau un client chaque année où il revient).'] },
  methode: { titre: 'Réussir l\'évaluation de maths', etapes: [['Première partie : sans calculatrice', '20 minutes d\'automatismes : pourcentages, fractions, lecture de graphiques. Entraîne-toi cinq minutes par jour.'], ['Écrire la phrase qui justifie', '« On multiplie chaque année par 1,06, donc la suite est géométrique de raison 1,06. »'], ['Compter les termes', 'Dernier rang − premier rang + 1. C\'est l\'erreur la plus fréquente dans les sommes.'], ['Garder les valeurs exactes', 'Arrondis seulement à la fin, sinon les erreurs grossissent.'], ['Vérifier l\'ordre de grandeur', 'Une hausse de 6 % sur 2 000 clients, c\'est environ 100 clients de plus, pas 12 000.']] },
  chezNous: 'Une association d\'épargne, où chacun verse la même somme tous les mois, suit une suite <b>arithmétique</b>. Un prêt avec un intérêt de 10 % <b>par mois</b> qui s\'ajoute à la dette suit une suite <b>géométrique</b> : au bout d\'un an, on doit plus de trois fois la somme de départ (1,10<sup>12</sup> ≈ 3,14). Savoir faire ce calcul peut éviter de gros ennuis.',
  ressources: [['Programme de mathématiques de Terminale technologique (ministère de l\'Éducation nationale)', 'https://www.education.gouv.fr/sites/default/files/document/Programme%20de%20math%C3%A9matiques%20de%20terminale%20technologique-250809.pdf']],
}];
