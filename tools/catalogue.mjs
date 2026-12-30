// Régénère js/content/catalogue.js (titres, durées, nombre de questions) à partir des fichiers de chapitres.
// À lancer après chaque ajout ou modification de chapitre : node tools/catalogue.mjs
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
const DIR = new URL('../js/content/', import.meta.url);
const FILES = ['svt-1re-1.js', 'svt-1re-2.js', 'svt-1re-3.js', 'pc-1re-1.js', 'pc-1re-2.js', 'management-1re.js', 'sgn-1re.js', 'sgn-1re-2.js', 'droit-1re.js', 'economie-1re.js', 'droit-contrat.js', 'droit-tle.js', 'economie-tle.js', 'msgn-tle-1.js', 'msgn-tle-2.js', 'msgn-tle-3.js', 'msgn-tle-4.js', 'msgn-tle-5.js', 'msgn-tle-6.js', 'maths-techno.js', 'maths-techno-2.js', 'mercatique-segmentation.js', 'mercatique-offre.js', 'mercatique-distribution.js', 'mercatique-communication.js', 'maths-suites.js', 'maths-analyse.js', 'maths-analyse-2.js', 'maths-geometrie.js', 'maths-probas.js', 'svt-genetique.js', 'svt-climat.js', 'svt-corps.js', 'svt-vivant.js', 'svt-fin.js', 'es-evolution-humaine.js', 'es-biodiversite.js', 'es-atmosphere.js', 'es-climat.js', 'es-electricite.js', 'es-suite-1.js', 'es-suite-2.js', 'hg-tle.js', 'hg-hist-1.js', 'hg-hist-2.js', 'hg-geo.js', 'hgt-tle.js', 'hg1-techno.js', 'maths-1re-techno.js', 'maths-1re-g.js', 'maths-1re-g-2.js', 'hg1-generale.js', 'hg1-generale-2.js', 'hg1-generale-geo.js', 'es-1re-1.js', 'es-1re-2.js', 'emc-1re.js', 'emc-tle.js', 'pc-tle.js', 'pc-tle-2.js', 'pc-tle-3.js', 'pc-tle-4.js', 'pc-tle-5.js', 'pc-tle-6.js'];
// Dates de mise à jour automatiques : si le contenu d'un chapitre a changé, sa date devient celle du jour (heure de Madagascar).
const DATES = new URL('dates.json', import.meta.url), dates = existsSync(DATES) ? JSON.parse(readFileSync(DATES)) : {};
const JOUR = process.env.JOUR || new Date().toLocaleDateString('sv-SE', { timeZone: 'Indian/Antananarivo' });
const empreinte = (c) => createHash('sha1').update(JSON.stringify(c)).digest('hex').slice(0, 12);
const META = {};
for (const f of FILES) {
  const m = await import(new URL(f, DIR));
  for (const c of [].concat(m.default)) {
    const h = empreinte(c); if (dates[c.id]?.h !== h) dates[c.id] = { h, maj: JOUR };
    META[c.id] = { title: c.title, duree: c.duree, nq: c.quiz.length, file: f, maj: dates[c.id].maj };
  }
}
writeFileSync(new URL('catalogue.js', DIR), `// Fichier généré par tools/catalogue.mjs : ne pas modifier à la main.\n// Le contenu complet d'un chapitre n'est téléchargé que lorsqu'on l'ouvre.\nexport const META = ${JSON.stringify(META, null, 1)};\n`);
writeFileSync(DATES, JSON.stringify(dates, null, 1) + '\n');
console.log(Object.keys(META).length, 'chapitres');
