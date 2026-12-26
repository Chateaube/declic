// Automatismes pour l'épreuve anticipée de maths (fin de 1re, voies générale et technologique), juin 2027 :
// réponses courtes, sans QCM et sans calculatrice. Rubriques du programme de 1re (BO n° 14 du 2 avril 2026).
// Questions et corrigés inventés pour DÉCLIC, résultats vérifiés.
import { SVG } from './gabarit.js';
// [question, réponse, indice 1, indice 2, corrigé, piège]
const serie = (titre, duree, notions, enonce, L) => ({ titre, source: 'Questions inventées pour DÉCLIC, sur le modèle de la partie 1 de l\'épreuve anticipée de maths (juin 2027 : réponses courtes, sans QCM)', duree, points: L.length, redige: true, notions,
  fin: 'Refais cette série dans trois jours, puis dans une semaine. Vise tout juste, puis plus vite.',
  enonce: `<p><b>Range ta calculatrice.</b> Prends un brouillon. Tu peux taper une fraction (3/4) ou un nombre à virgule (0,75).</p>${enonce || ''}`,
  questions: L.map(([q, rep, a, b, c, piege]) => ({ q, temps: 2, points: 1, verif: { type: 'num', rep, tol: 0.0011 }, indices: [a, b], redaction: `<p>${c}</p>`, piege })) });
const X = (x) => 130 + x * 32, Y = (y) => 118 - y * 22;
let grille = ''; for (let i = -3; i <= 5; i++) grille += `<path d="M${X(i)},${Y(5)}L${X(i)},${Y(-5)}" stroke="currentColor" stroke-width=".6" opacity=".25"/>`;
for (let j = -5; j <= 5; j++) grille += `<path d="M${X(-3)},${Y(j)}L${X(5)},${Y(j)}" stroke="currentColor" stroke-width=".6" opacity=".25"/>`;
let par = ''; for (let i = 0; i <= 50; i++) { const t = -1.95 + 5.9 * i / 50; par += `${i ? 'L' : 'M'}${X(t).toFixed(1)},${Y(t * t - 2 * t - 3).toFixed(1)}`; }
const txt = (x, y, t, c) => `<text x="${x}" y="${y}" fill="${c || 'currentColor'}" font-weight="700">${t}</text>`;
const GRAPHE = SVG('330,240', 'Repère quadrillé avec une droite d qui descend, passant par (0 ; 3) et (1 ; 1), et une parabole C qui coupe l’axe des abscisses en −1 et 3, avec un sommet en (1 ; −4)', grille
  + `<path d="M${X(-3)},${Y(0)}L${X(5)},${Y(0)}M${X(0)},${Y(5)}L${X(0)},${Y(-5)}" stroke="currentColor" stroke-width="1.8"/>`
  + `<path d="M${X(-1)},${Y(5)}L${X(4)},${Y(-5)}" stroke="#c2553f" stroke-width="2.6"/><path d="${par}" fill="none" stroke="#6a4fd8" stroke-width="2.6"/>`
  + txt(X(-1) - 14, Y(4.3), 'd', '#c2553f') + txt(X(3.75), Y(4.3), 'C', '#6a4fd8') + txt(X(1) - 3, Y(0) + 14, '1') + txt(X(0) - 12, Y(1) + 4, '1') + txt(X(0) - 12, Y(0) + 14, '0'));
export const AUTOMATISMES = [
  serie('Pourcentages et évolutions', 20, ['Pourcentages', 'Coefficient multiplicateur', 'Évolutions successives', 'Taux réciproque'], '', [
    ['Calcule <b>30 % de 250</b>.', 75, 'Commence par 10 %.', '25 × 3', '10 % de 250 = 25, donc 30 % = 3 × 25 = 75.', 'Passe toujours par 10 %.'],
    ['Une <b>baisse de 8 %</b> revient à multiplier par combien ?', 0.92, '1 − t ÷ 100', '1 − 0,08', '1 − 0,08 = 0,92.', 'Multiplier par 0,08 donne la baisse, pas le nouveau prix.'],
    ['Multiplier par <b>1,035</b>, c\'est augmenter de combien de <b>%</b> ?', 3.5, '1,035 = 1 + 0,035', '0,035 = 3,5 ÷ 100', '1,035 = 1 + 0,035 : hausse de 3,5 %.', 'Ce n\'est ni 35 %, ni 0,35 %.'],
    ['Un article à 60 € augmente de 20 %. Quel est le <b>nouveau prix</b>, en euros ?', 72, '10 % de 60, puis 20 %.', '60 + 12', '60 × 1,2 = 72. Le nouveau prix est 72 €.', '12 € est la hausse, pas le prix final.'],
    ['Après une baisse de 20 %, un article coûte 48 €. Quel était le <b>prix de départ</b>, en euros ?', 60, 'Prix de départ × 0,8 = 48', '48 ÷ 0,8 = 480 ÷ 8', '48 ÷ 0,8 = 60. Il coûtait 60 €.', 'Ajouter 20 % à 48 € donne 57,60 € : c\'est faux.'],
    ['Un prix augmente de 10 %, puis baisse de 10 %. Quelle est l\'<b>évolution globale</b>, en % ? (Mets un signe moins si c\'est une baisse.)', -1, 'Multiplie les deux coefficients.', '1,1 × 0,9', '1,1 × 0,9 = 0,99 : baisse globale de 1 %.', 'Les deux évolutions ne s\'annulent pas.'],
    ['Une hausse de 50 % suivie d\'une hausse de 20 % : quelle est la <b>hausse globale</b>, en % ?', 80, '1,5 × 1,2', '1,8 = 1 + 0,8', '1,5 × 1,2 = 1,8 : hausse globale de 80 %.', 'On n\'additionne pas 50 et 20.'],
    ['Un prix baisse de 20 %. De quel <b>pourcentage</b> doit-il augmenter pour revenir au départ ?', 25, 'Essaie avec un prix de 100.', 'De 80 à 100 : 20 ÷ 80', '1 ÷ 0,8 = 1,25 : il faut une hausse de 25 %.', 'Le taux réciproque n\'est pas 20 %.'],
    ['Une quantité passe de 40 à 34. Quel est le <b>taux d\'évolution</b>, en % ?', -15, '(arrivée − départ) ÷ départ', '−6 ÷ 40', '(34 − 40) ÷ 40 = −0,15 : baisse de 15 %.', 'N\'oublie pas le signe moins.'],
    ['35 % d\'un nombre vaut 70. Quel est ce <b>nombre</b> ?', 200, '0,35 × ? = 70', '70 ÷ 0,35', '70 ÷ 0,35 = 200.', 'Si 35 % vaut 70, le nombre est forcément plus grand que 70.']]),
  serie('Calcul numérique et algébrique', 20, ['Fractions', 'Puissances', 'Équations', 'Développer', 'Formules'], '', [
    ['Calcule <b>2/3 + 1/4</b>. (Tape une fraction.)', 11 / 12, 'Dénominateur commun : 12.', '8/12 + 3/12', '2/3 + 1/4 = 8/12 + 3/12 = 11/12.', 'On n\'additionne jamais les dénominateurs.'],
    ['Calcule <b>3/5 ÷ 9/10</b>. (Tape une fraction.)', 2 / 3, 'Diviser, c\'est multiplier par l\'inverse.', '3/5 × 10/9 = 30/45', '3/5 × 10/9 = 30/45 = 2/3.', 'On inverse la deuxième fraction, pas la première.'],
    ['Calcule <b>10<sup>5</sup> × 10<sup>−2</sup></b>.', 1000, 'On additionne les exposants.', '10³', '10<sup>5 − 2</sup> = 10<sup>3</sup> = 1 000.', 'On ne multiplie pas les exposants.'],
    ['0,00042 = 4,2 × 10<sup><i>n</i></sup>. Combien vaut <b><i>n</i></b> ?', -4, 'De combien de rangs déplaces-tu la virgule ?', '4 rangs, et le nombre est petit.', '0,00042 = 4,2 × 10<sup>−4</sup>, donc <i>n</i> = −4.', 'Nombre plus petit que 1 : exposant négatif.'],
    ['Calcule <b>(−3)² − 2 × 5</b>.', -1, 'Le carré d\'abord.', '9 − 10', '(−3)² = 9 et 2 × 5 = 10. Donc 9 − 10 = −1.', '(−3)² vaut 9, pas −9.'],
    ['Résous : <b>5<i>x</i> − 7 = 2<i>x</i> + 8</b>.', 5, 'Regroupe les x à gauche.', '3x = 15', '5<i>x</i> − 2<i>x</i> = 8 + 7, donc 3<i>x</i> = 15 et <i>x</i> = 5.', 'Vérifie : 25 − 7 = 18 et 10 + 8 = 18.'],
    ['On développe <b>(<i>x</i> + 5)²</b>. Quel nombre se trouve devant <i>x</i> ?', 10, '(a + b)² = a² + 2ab + b²', '2 × x × 5', '(<i>x</i> + 5)² = <i>x</i>² + 10<i>x</i> + 25. Le nombre est 10.', 'N\'oublie pas le double produit : ce n\'est pas x² + 25.'],
    ['Quelle est la <b>plus grande</b> solution de (2<i>x</i> − 6)(<i>x</i> + 1) = 0 ?', 3, 'Un produit est nul si l\'un des facteurs est nul.', '2x − 6 = 0 ou x + 1 = 0', '<i>x</i> = 3 ou <i>x</i> = −1. La plus grande est 3.', 'Ne développe pas : c\'est plus long.'],
    ['Un taxi-brousse roule 150 km en 2 h 30. Quelle est sa <b>vitesse moyenne</b>, en km/h ?', 60, '2 h 30 = 2,5 h', '150 ÷ 2,5', '150 ÷ 2,5 = 60. Il roule à 60 km/h de moyenne.', '2 h 30 n\'est pas 2,3 h.'],
    ['<i>E</i> = ½ × <i>m</i> × <i>v</i>². Calcule <b><i>E</i></b> pour <i>m</i> = 4 et <i>v</i> = 5.', 50, 'Seul v est au carré.', '½ × 4 × 25', '½ × 4 × 25 = 2 × 25 = 50.', 'Le carré porte sur v seulement, pas sur toute la formule.']]),
  serie('Fonctions et lectures graphiques', 20, ['Droites', 'Images et antécédents', 'Lecture graphique', 'Signe'], `<p>Un carreau vaut 1 sur chaque axe. <i>d</i> est une droite, <i>C</i> est la courbe d'une fonction <i>f</i>.</p>${GRAPHE}`, [
    ['Quelle est l\'<b>ordonnée à l\'origine</b> de la droite <i>d</i> ?', 3, 'Regarde où d coupe l\'axe vertical.', 'Le point (0 ; 3).', '<i>d</i> passe par (0 ; 3) : l\'ordonnée à l\'origine est 3.', 'On lit sur l\'axe vertical, pas horizontal.'],
    ['Quel est le <b>coefficient directeur</b> de <i>d</i> ?', -2, 'Avance d\'un carreau vers la droite.', 'Tu descends de combien ?', 'De (0 ; 3) à (1 ; 1), on avance de 1 et on descend de 2. Le coefficient directeur est −2.', 'La droite descend : le nombre est négatif.'],
    ['Lis l\'<b>image de 0</b> par <i>f</i>.', -3, 'Pars de 0 sur l\'axe horizontal.', 'Où C coupe-t-elle l\'axe vertical ?', '<i>C</i> passe par (0 ; −3), donc <i>f</i>(0) = −3.', 'Image : on part de l\'axe horizontal.'],
    ['Quelle est la solution <b>négative</b> de <i>f</i>(<i>x</i>) = 0 ?', -1, 'Où C coupe-t-elle l\'axe horizontal ?', 'À gauche de 0.', '<i>C</i> coupe l\'axe horizontal en −1 et en 3. La solution négative est −1.', 'f(x) = 0 : on lit les abscisses.'],
    ['Quel est le <b>minimum</b> de <i>f</i> ?', -4, 'Cherche le point le plus bas.', 'Lis son ordonnée.', 'Le point le plus bas est (1 ; −4). Le minimum est −4, atteint en 1.', 'Le minimum est −4, pas 1.'],
    ['<b>Combien</b> de solutions a l\'équation <i>f</i>(<i>x</i>) = −3 ?', 2, 'Trace la ligne horizontale à la hauteur −3.', 'Compte les points communs avec C.', 'La ligne à la hauteur −3 coupe <i>C</i> en 0 et en 2 : il y a deux solutions.', 'On demande combien, pas lesquelles.'],
    ['Les solutions de <i>f</i>(<i>x</i>) ≤ 0 forment l\'intervalle [−1 ; <i>b</i>]. Combien vaut <b><i>b</i></b> ?', 3, 'Quand C est-elle sous l\'axe horizontal ?', 'Entre −1 et…', '<i>C</i> est sous l\'axe entre −1 et 3, donc <i>b</i> = 3.', '≤ 0 veut dire « sous l\'axe ou dessus exactement ».'],
    ['<i>g</i>(<i>x</i>) = 2<i>x</i>² − 3<i>x</i> + 1. Calcule <b><i>g</i>(−2)</b>.', 15, 'Mets −2 entre parenthèses.', '2 × 4 + 6 + 1', '2 × (−2)² − 3 × (−2) + 1 = 8 + 6 + 1 = 15.', '−3 × (−2) donne + 6.'],
    ['Une droite passe par A(1 ; 4) et B(3 ; 10). Quel est son <b>coefficient directeur</b> ?', 3, '(y de B − y de A) ÷ (x de B − x de A)', '6 ÷ 2', '(10 − 4) ÷ (3 − 1) = 6 ÷ 2 = 3.', 'Les y en haut, les x en bas.'],
    ['<i>h</i>(<i>x</i>) = −4<i>x</i> + 20 est positive tant que <i>x</i> est plus petit que… <b>combien</b> ?', 5, 'Cherche où h s\'annule.', '−4x + 20 = 0', '−4<i>x</i> + 20 = 0 pour <i>x</i> = 5. Comme −4 est négatif, <i>h</i> est positive avant 5.', 'Avec un coefficient négatif : positif avant, négatif après.']]),
  serie('Statistiques et probabilités', 20, ['Moyenne', 'Médiane et quartile', 'Probabilités', 'Arbres'], '', [
    ['Quelle est la <b>moyenne</b> de 8, 12, 13 et 15 ?', 12, 'Additionne, puis divise par 4.', '48 ÷ 4', '(8 + 12 + 13 + 15) ÷ 4 = 48 ÷ 4 = 12.', 'On divise par le nombre de valeurs.'],
    ['Quelle est la <b>médiane</b> de 3 ; 9 ; 4 ; 7 ; 12 ?', 7, 'Range d\'abord dans l\'ordre.', '3 ; 4 ; 7 ; 9 ; 12', 'Dans l\'ordre : 3 ; 4 ; 7 ; 9 ; 12. La valeur du milieu est 7.', 'Sans ranger, tu lirais 4 : c\'est faux.'],
    ['Notes : 10 (coefficient 3) et 16 (coefficient 1). Quelle est la <b>moyenne</b> ?', 11.5, '(10 × 3 + 16 × 1) ÷ total des coefficients', '46 ÷ 4', '(30 + 16) ÷ 4 = 11,5.', '13 serait la moyenne sans coefficients.'],
    ['Quel est le <b>premier quartile</b> de 2 ; 5 ; 5 ; 6 ; 8 ; 9 ; 11 ; 14 ?', 5, 'Il y a 8 valeurs : 8 ÷ 4 = 2.', 'Prends la 2e valeur.', '8 ÷ 4 = 2 : le premier quartile est la 2<sup>e</sup> valeur, soit 5.', 'Q1 est une valeur de la série.'],
    ['Un diagramme circulaire a une part de <b>108°</b>. Quel <b>pourcentage</b> représente-t-elle ?', 30, 'Le disque entier fait 360°.', '108 ÷ 360', '108 ÷ 360 = 0,3 : 30 %.', '10 % correspondent à 36°.'],
    ['On lance un dé équilibré. Probabilité d\'obtenir un <b>multiple de 3</b> ? (Tape une fraction.)', 1 / 3, 'Lesquels parmi 1 à 6 ?', '3 et 6', 'Deux faces sur six : 2/6 = 1/3.', '6 est aussi un multiple de 3.'],
    ['<i>P</i>(A) = 0,35. Quelle est la probabilité de l\'événement <b>contraire</b> ?', 0.65, 'La somme fait 1.', '1 − 0,35', '1 − 0,35 = 0,65.', 'Une probabilité reste entre 0 et 1.'],
    ['Une classe a 40 élèves, dont 24 filles. 6 filles font du théâtre. On choisit une <b>fille</b> au hasard. Probabilité qu\'elle fasse du théâtre ?', 0.25, 'On connaît déjà le groupe : les filles.', '6 ÷ 24', '6 ÷ 24 = 1/4 = 0,25.', 'On divise par 24, pas par 40.'],
    ['Dans un arbre, un chemin porte 0,4 puis 0,5. Quelle est la <b>probabilité du chemin</b> ?', 0.2, 'Le long d\'un chemin, on multiplie.', '0,4 × 0,5', '0,4 × 0,5 = 0,2.', 'On n\'additionne pas le long d\'un chemin.'],
    ['Deux chemins mènent à B : 0,4 × 0,5 et 0,6 × 0,1. Calcule <b><i>P</i>(B)</b>.', 0.26, 'Calcule chaque chemin, puis additionne.', '0,2 + 0,06', '0,2 + 0,06 = 0,26.', '0,6 × 0,1 = 0,06, pas 0,6.']]),
  serie('Série mélangée, comme le jour J', 25, ['Toutes les rubriques'], '<p>Douze questions dans le désordre, comme à l\'examen. Ne reste pas bloqué : passe et reviens.</p>', [
    ['Calcule <b>12 % de 50</b>.', 6, '12 % de 50 = 50 % de 12', '12 ÷ 2', '12 % de 50 = 50 % de 12 = 6.', 'L\'astuce marche toujours : on peut échanger les deux nombres.'],
    ['Une <b>hausse de 0,8 %</b> revient à multiplier par combien ?', 1.008, '0,8 ÷ 100 = 0,008', '1 + 0,008', '1 + 0,008 = 1,008.', '1,08 serait une hausse de 8 %.'],
    ['Une quantité passe de 80 à 92. Quel est le <b>taux d\'évolution</b>, en % ?', 15, '12 ÷ 80', '0,15', '(92 − 80) ÷ 80 = 0,15 : hausse de 15 %.', 'On divise par la valeur de départ.'],
    ['Calcule <b>3/4 − 1/6</b>. (Tape une fraction.)', 7 / 12, 'Dénominateur commun : 12.', '9/12 − 2/12', '9/12 − 2/12 = 7/12.', 'Mets au même dénominateur avant de soustraire.'],
    ['Calcule <b>2<sup>3</sup> × 2<sup>−5</sup></b>.', 0.25, 'On additionne les exposants.', '2⁻² = 1 ÷ 2²', '2<sup>3 − 5</sup> = 2<sup>−2</sup> = 1/4.', 'Un exposant négatif ne donne pas un nombre négatif.'],
    ['<i>x</i>² − 49 = (<i>x</i> − 7)(<i>x</i> + <i>a</i>). Combien vaut <b><i>a</i></b> ?', 7, 'a² − b² = (a − b)(a + b)', '49 = 7²', '<i>x</i>² − 7² = (<i>x</i> − 7)(<i>x</i> + 7), donc <i>a</i> = 7.', 'x² − 49 n\'est pas (x − 7)².'],
    ['Résous : <b>4 − 3<i>x</i> = 19</b>.', -5, 'Enlève 4 des deux côtés.', '−3x = 15', '−3<i>x</i> = 15, donc <i>x</i> = −5.', 'Tu divises par −3 : attention au signe.'],
    ['Convertis <b>72 km/h</b> en m/s.', 20, '72 000 m en 3 600 s', '72 ÷ 3,6', '72 ÷ 3,6 = 20. La vitesse est de 20 m/s.', 'De km/h vers m/s, on divise par 3,6.'],
    ['La droite <i>y</i> = 0,5<i>x</i> − 2 coupe l\'axe horizontal. Quelle est l\'<b>abscisse</b> de ce point ?', 4, 'Sur l\'axe horizontal, y = 0.', '0,5x = 2', '0,5<i>x</i> − 2 = 0 donne <i>x</i> = 4.', '−2 est l\'ordonnée à l\'origine.'],
    ['Quel est le <b>minimum</b> de <i>f</i>(<i>x</i>) = (<i>x</i> − 2)² + 5 ?', 5, 'Un carré est toujours positif ou nul.', 'Le carré vaut 0 quand x = 2.', 'Le plus petit carré est 0, pour <i>x</i> = 2. Le minimum est 5.', '2 est l\'endroit, 5 est la valeur.'],
    ['Une urne contient 3 boules rouges et 5 bleues. Probabilité de tirer une <b>rouge</b> ?', 0.375, 'Combien de boules en tout ?', '3 ÷ 8', '3/8 = 0,375.', 'On divise par 8, pas par 5.'],
    ['La moyenne de quatre notes est 12. Trois notes sont 10, 11 et 14. Quelle est la <b>quatrième</b> ?', 13, 'Quel est le total des quatre notes ?', '48 − 35', 'Total : 4 × 12 = 48. 48 − (10 + 11 + 14) = 48 − 35 = 13.', 'Passe par le total.']]),
];
