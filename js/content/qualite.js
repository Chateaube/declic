// =====================================================================
// Qualité des contenus : date de mise à jour et relecture par chapitre.
// Quand un enseignant a relu un chapitre, renseigner « relu » :
//   'svt-genetique': { maj: '2026-12-20', relu: { par: 'M. X, professeur de SVT', le: '2027-01-15' } },
// =====================================================================
const MAJ_SVT = '2026-12-20';
export const QUALITE = {
  default: { maj: '2026-12-20', relu: null },
  'es-evolution-humaine': { maj: '2026-12-20', relu: null },
};
['svt-genetique', 'svt-diversification', 'svt-populations', 'svt-temps-roches', 'svt-passe-mouvemente', 'svt-plantes',
  'svt-reproduction-plantes', 'svt-domestication', 'svt-climats-passes', 'svt-rechauffement', 'svt-systeme-nerveux',
  'svt-muscle-energie', 'svt-stress'].forEach((id) => { QUALITE[id] ||= { maj: MAJ_SVT, relu: null }; });

export const SOURCES_OFFICIELLES = [
  { groupe: 'Programmes', items: [
    ['Programme de SVT, enseignement de spécialité de Terminale générale (BO spécial n° 8 du 25 juillet 2019)', 'https://cache.media.education.gouv.fr/file/SPE8_MENJ_25_7_2019/11/4/spe252_annexe_1159114.pdf'],
  ] },
  { groupe: 'Épreuves, session 2027', items: [
    ['Épreuve de spécialité SVT, note de service du 11 septembre 2026 (BO spécial n° 4 du 17 septembre 2026)', 'https://www.education.gouv.fr/bo/2026/Special4/MENE2622653N'],
    ['Grand oral, note de service du 10 septembre 2026 (BO spécial n° 4 du 17 septembre 2026)', 'https://www.education.gouv.fr/bo/2026/Special4/MENE2622694N'],
    ['Évaluations ponctuelles d\'enseignement scientifique, candidats individuels (BO n° 3 du 15 janvier 2026)', 'https://www.education.gouv.fr/bo/2026/Hebdo3/MENE2534911N'],
    ['Dates des examens 2027 (Éduscol, d\'après le BO spécial n° 2 du 25 août 2026)', 'https://eduscol.education.gouv.fr/5697/dates-des-examens-2027'],
    ['Calendrier 2027 dans les centres ouverts à l\'étranger (BO n° 40 du 22 octobre 2026)', 'https://www.education.gouv.fr/bo/2026/Hebdo40/MENE2625294N'],
  ] },
  { groupe: 'Sujets de bac', items: [
    ['Banque de sujets de bac SVT spécialité, académie de Besançon', 'https://svt.site.ac-besancon.fr/sujets-spe-svt/'],
  ] },
  { groupe: 'Livres utilisés (contenus reformulés, pages citées dans chaque chapitre)', items: [
    ['Planète SVT Terminale spécialité (Hachette, 2020)', ''],
    ['Annabac 2024 SVT Terminale générale, spécialité (Hatier)', ''],
    ['Fiches bac SVT Tle, spécialité (Hatier, Bac 2024)', ''],
    ['Mes années BAC, Les fiches SVT Tle (Bordas, 2021)', ''],
    ['Fiches Spécial Bac SVT Tle (Magnard, 2022)', ''],
    ['Prépabac Enseignement scientifique Tle générale (Hatier, Bac 2025)', ''],
    ['Objectif Bac Management 1re STMG (Hachette, 2025)', ''],
  ] },
];
