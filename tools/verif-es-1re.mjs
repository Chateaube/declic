// Refait les calculs des leçons d'enseignement scientifique de 1re générale. node tools/verif-es-1re.mjs
let n = 0, ko = 0; const eg = (nom, a, b, e = 0.005) => { n++; if (!(Math.abs(a - b) <= Math.abs(b) * e + 1e-300)) { ko++; console.log('FAUX', nom, a, b); } };
const pi = Math.PI, c = 3e8, W = 2.9e-3, sig = 5.67e-8, R = 6.37e6, sind = (x) => Math.sin(x * pi / 180), hor = (h) => Math.sqrt(2 * R * h);
eg('fission A', 235 + 1, 94 + 139 + 3); eg('fission Z', 92, 38 + 54); eg('C14', 2 * 5730, 11460); eg('grotte', 3 * 5730, 17190); eg('iode', 640 / 8, 80); eg('iode6', 640 / 64, 10);
const mm = 4 * 3.82e-23 + 4 * 5.89e-23, v = 5.64e-8 ** 3; eg('maille m', mm, 3.88e-22); eg('maille v', v, 1.79e-22); eg('rho', mm / v, 2.16);
eg('echelle', 5 * 10 / 2, 25); eg('levure', 30000 / 5, 6000); eg('glucose', 6 / 30, .2);
eg('masse Soleil', 3.8e26 / c ** 2, 4.2e9, .01); eg('T Soleil', W / 5e-7, 5800); eg('Stefan', sig * 5800 ** 4, 6.4e7, .01); eg('580', W / 5.8e-7, 5000); eg('290', W / 2.9e-7, 10000); eg('beta', 9e25 / c ** 2, 1e9);
[[3, 967], [4, 725], [5, 580], [6, 483], [8, 363], [10, 290], [12, 242]].forEach(([T, l]) => eg('wien' + T, W / (T * 1000) * 1e9, l));
eg('prop', R ** 2 / (4 * 1.5e11 ** 2), 4.5e-10, .01); eg('moy', 1361 / 4, 340); eg('abs', 340 * .7, 238); eg('IR', W / 288, 1e-5, .01); eg('T sans serre', (238 / sig) ** .25 - 273, -18, .05);
eg('Mainty', 6e6 ** 2 / (4 * 1.5e11 ** 2), 4e-10); eg('interc', 4e26 * 4e-10, 1.6e17); eg('M', 350 * .9, 315); eg('F', 350 * .4, 140);
eg('repas', 155 * 17 + 25 * 37, 3560); eg('depense', 1.5 * 1800 + .5 * 900, 3150); eg('riz', .5 * 15000 / 6e6, .00125); eg('q lip', 20 * 17 + 10 * 37, 710);
eg('foyer', 9 / .15 / 30, 2); eg('foyer2', 9 / .3 / 30, 1); eg('bois', 365 * 8, 2920); eg('rdt', 30 / 128, .23, .03);
eg('Erato', 5000 * 360 / 7.2, 250000); eg('stade', 250000 * .16, 40000); eg('tri', 10 * sind(70) / sind(50), 12.3); eg('R', 40000 / 2 / pi, 6370); eg('h2', hor(2), 5000, .02); eg('h50', hor(50), 25000, .02); eg('h60', hor(60), 2.76e4); eg('Mada', 650 * 360 / 5.85, 40000); eg('ns', 13.6 * 111, 1500, .01); eg('9deg', 40000 * 9 / 360, 1000);
eg('sed', 12e6 / .1, 120e6); eg('sed q', 1.5e6 / .05, 30e6); eg('Volana', 9e6 / .06, 150e6);
eg('exo', .25 / .25, 1); eg('Bao', 1 / .16, 6.25); eg('lac', 500e6 * 8, 4e9); eg('ans', 4e9 / (2e6 * .1 * 365), 55, .01); eg('lac ex', 200e6 * 1.5, 3e8); eg('gouttes (0,05 mL)', 1000 * .025 * .003 / .05, 1.5, .01);
eg('f', 4 / .01, 400); eg('la', 4 / 9.1e-3, 440); eg('valiha', 5 / .02, 250); eg('2x', 10 * Math.log10(2), 3, .01); [-12, -10, -8, -6, -4, -2, 0].forEach((k, i) => { n++; if (Math.round(10 * Math.log10(10 ** k / 1e-12)) !== i * 20) { ko++; console.log('FAUX dB', k); } });
const cd = 44100 * 16 * 180 * 2; eg('CD', cd, 254016000); eg('CD Mo', cd / 8e6, 31.75); eg('mp3', 128000 * 180 / 8e6, 2.88); eg('taux', 2.88 / 31.752, .09, .01); eg('A', 44100 * 16 * 600 * 2 / 8, 105840000); eg('B', 16000 * 16 * 600 / 8e6, 19.2); eg('cle', 90 / 105.84, .85); eg('radio', 10 * 8000 * 8 / 8, 80000); eg('mp3 10', 128000 * 600 / 8e6, 9.6); eg('niveaux', 2 ** 16, 65536);
[[80, 480], [83, 240], [86, 120], [89, 60], [92, 30], [95, 15], [98, 7.5], [101, 3.75]].forEach(([d, m]) => eg('dB' + d, 480 / 2 ** ((d - 80) / 3), m)); eg('dist', 20 * Math.log10(2), 6, .01);
// Structure : 7 questions au moins, bonne réponse distincte, catégories valides
for (const f of ['../js/content/es-1re-1.js', '../js/content/es-1re-2.js']) for (const k of (await import(f)).default) { if (k.quiz.length < 7 || k.sections.length < 5) console.log('court', k.id); k.quiz.forEach((x) => { if (new Set(x.o).size !== x.o.length) console.log('doublon', k.id, x.q); }); k.game.items.forEach((i) => { if (!(i[1] < k.game.cats.length)) console.log('cat', k.id, i[0]); }); if (/undefined|NaN/.test(JSON.stringify(k))) console.log('undefined', k.id); }
console.log(n, 'calculs,', ko, 'faux');
