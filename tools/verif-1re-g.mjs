// Refait les calculs des chapitres de maths de 1re générale. node tools/verif-1re-g.mjs
import A from '../js/content/maths-1re-g.js';
import B from '../js/content/maths-1re-g-2.js';
let n = 0, ko = 0;
const eg = (nom, a, b, e = 1e-9) => { n++; if (!(Math.abs(a - b) <= e)) { ko++; console.log('FAUX', nom, a, b); } };
const der = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const rec = (u, f, k) => { for (let i = 0; i < k; i++) u = f(u); return u; };
const som = (a, b, f) => { let s = 0; for (let i = a; i <= b; i++) s += f(i); return s; };
// 1. Suites
const lac = (u) => .8 * u + 300; [1100, 1180, 1244].forEach((v, i) => eg('lac', rec(1000, lac, i + 1), v, 1e-6));
eg('seuil 7', rec(1000, lac, 7), 1395, .5); eg('seuil 8', rec(1000, lac, 8), 1416, .5); eg('limite', lac(1500), 1500);
[5, 14, 41].forEach((v, i) => eg('3u-1', rec(2, (u) => 3 * u - 1, i + 1), v)); [500, 550, 575].forEach((v, i) => eg('media', rec(400, (u) => .5 * u + 300, i + 1), v));
eg('quiz', rec(4, (u) => 2 * u - 3, 2), 7); eg('ruches', rec(50, (u) => .9 * u + 10, 2), 59.5);
// 2. Arithmétiques et géométriques
eg('S100', som(1, 100, (i) => i), 5050); eg('2^k', som(0, 9, (i) => 2 ** i), 1023); eg('epargne', som(0, 11, (i) => 200 + 10 * i), 3060); eg('3..96', som(0, 5, (i) => 3 * 2 ** i), 189);
eg('1+3..81', som(0, 4, (i) => 3 ** i), 121); eg('pompes', som(1, 7, (i) => 4 * i + 6), 154); eg('rumeur', som(0, 5, (i) => 3 ** i), 364); eg('b6>a6', +(2 ** 5 > 30 && 2 ** 4 < 26), 1);
// 3. Second degré
const rac = (a, b, c) => { const d = b * b - 4 * a * c; return [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)].sort((x, y) => x - y); };
[[3, 5, -2, -2, 1 / 3], [2, -8, 6, 1, 3], [1, 4, -5, -5, 1], [1, -3, -10, -2, 5], [-5, 10, 15, -1, 3], [2, 3, -5, -2.5, 1], [1, -5, 6, 2, 3]].forEach(([a, b, c, x, y]) => { const s = rac(a, b, c); eg('rac', s[0], x); eg('rac', s[1], y); });
eg('canon', (1 + 3) ** 2 - 8, 1 + 6 + 1); eg('h(1)', -5 + 10 + 15, 20);
// 4. Nombre dérivé
eg("f'(2)", der((x) => x * x + 3 * x, 2), 7, 1e-6); eg('1/x', der((x) => 1 / x, 2), -.25, 1e-6); eg('1/2,04', 1 / 2.04, .49, .001); eg('pirogue', der((x) => x * x + 2 * x, 3), 8, 1e-6);
// 5. Dérivées
for (const x of [-1.3, .4, 2.7]) { eg('uv', der((x) => (2 * x + 1) * (x * x - 3), x), 6 * x * x + 2 * x - 6, 1e-5); eg('u/v', der((x) => (x - 1) / (x + 2), x), 3 / (x + 2) ** 2, 1e-5); eg('(x-2)e', der((x) => (x - 2) * Math.exp(x), x), (x - 1) * Math.exp(x), 1e-5); eg('(3-x)e', der((x) => (3 - x) * Math.exp(x), x), (2 - x) * Math.exp(x), 1e-5); eg('C', der((t) => 4 * t * Math.exp(-t), x), 4 * (1 - x) * Math.exp(-x), 1e-5); eg('boite', der((x) => x * (12 - 2 * x) ** 2, x), 12 * (x - 2) * (x - 6), 1e-4); }
const f = (x) => x ** 3 - 6 * x * x + 9 * x + 2; eg('f1', f(1), 6); eg('f3', f(3), 2); const g = (x) => x ** 3 - 12 * x + 1; eg('g', g(-2), 17); eg('g', g(2), -15); eg('V2', 2 * 64, 2 * (12 - 4) ** 2); eg('enclos', 15 * 30, 450);
// 7. Trigonométrie
const pi = Math.PI, s3 = Math.sqrt(3) / 2; eg('cos', Math.cos(2 * pi / 3), -.5); eg('sin', Math.sin(2 * pi / 3), s3); eg('sin5', Math.sin(5 * pi / 6), .5); eg('150', 150 * pi / 180, 5 * pi / 6); eg('roue', 12 + 10 * Math.sin(3 * pi / 2), 2); eg('15pi', 15 * pi, 47, .2); eg('tropique', 6400 * 23 * pi / 180, 2600, 60); eg('cos', Math.sqrt(1 - 9 / 25), .8);
// 8 et 9. Produit scalaire, géométrie repérée
eg('ps', 3 * 4 - 2 * 5, 2); eg('kashi', 25 + 64 - 80 * .5, 49); eg('macon', Math.acos((25 - 5.2 ** 2) / 24) * 180 / pi, 95, .2); eg('cosDI', 8 / (Math.hypot(2, -4) * 4), Math.sqrt(5) / 5);
const proj = (a, b, c, x, y) => { const k = -(a * x + b * y + c) / (a * a + b * b); return [x + k * a, y + k * b]; }; eg('H', proj(2, 3, -12, 5, 5)[0], 3); eg('H', proj(2, 3, -12, 5, 5)[1], 2); eg('H2', proj(3, 4, -36, 1, 2)[0], 4); eg('H2', proj(3, 4, -36, 1, 2)[1], 6);
eg('diam', (0 - 1) * (0 - 5) + (0 - 2) * (0 - 4), 9 + 9 - 5);
// 10. Probabilités
eg('tot', .3 * .8 + .7 * .1, .31); eg('3 tirs', 3 * .8 ** 2 * .2, .384); eg('1-', 1 - .2 ** 3, .992); eg('des', 1 - (5 / 6) ** 2, 11 / 36); eg('test', .01 * .9 + .99 * .05, .0585); eg('test', .009 / .0585, .15, .005); eg('maki', .4 * .5 + .6 * .25, .35); eg('maki', .2 / .35, 4 / 7); eg('taxi', .5 * .7 + .5 * .4, .55);
// 11. Variables aléatoires
const E = (L) => L.reduce((s, [x, p]) => s + x * p, 0), Va = (L) => E(L.map(([x, p]) => [x * x, p])) - E(L) ** 2; const de = [[-2, .5], [0, 1 / 3], [8, 1 / 6]]; eg('E', E(de), 1 / 3); eg('V', Va(de), 113 / 9); const k = [[6, .1], [1, .3], [-2, .6]]; eg('E', E(k), -.3); eg('V', Va(k), 6.21); eg('pieces', Va([[0, .25], [1, .5], [2, .25]]), .5); eg('samosa', .7 * 20 - .3 * 5, 12.5);
// Structure
for (const c of [...A, ...B]) { const t = JSON.stringify(c); if (/undefined|NaN/.test(t)) { ko++; console.log(c.id, 'undefined'); } if (c.quiz.length < 7 || c.quiz.some((x) => new Set(x.o).size !== x.o.length)) { ko++; console.log(c.id, 'quiz'); } c.game.items.forEach((i) => { if (!(i[1] < c.game.cats.length)) { ko++; console.log(c.id, i); } }); }
console.log(`${n} calculs refaits, ${ko} erreur(s), ${A.length + B.length} chapitres.`);
