// Outils communs des spécialités SVT et physique-chimie de Première générale (programmes : BO spécial n° 1 du 22 janvier 2019).
// Rédigé depuis le programme officiel. Exemples, données et exercices inventés pour DÉCLIC.
import { T, Q, EQ, D, S, F, M, FL, G, ME, SVG } from './gabarit.js';
import { E, t, V, R, J, VE, BL, fl, rond, GR, num, qcm } from './es-1re-1.js';
export { T, EQ, D, SVG, E, t, V, R, J, VE, BL, fl, rond, GR, num, qcm };
import { DETAIL as DS } from './detail-svt1.js';
export { I } from './spe-outils.js';
const DET = { svt1: DS, pc1: {} };
const RES = { svt1: [['Programme officiel de spécialité SVT, Première (2019)', 'https://www.education.gouv.fr/bo/19/Special1/MENE1901648A.htm']], pc1: [['Programme officiel de spécialité physique-chimie, Première (2019)', 'https://www.education.gouv.fr/bo/19/Special1/MENE1901634A.htm']] };
const NOM = { svt1: 'SVT, spécialité de Première générale', pc1: 'Physique-chimie, spécialité de Première générale' };
// o : i intro, s sections [titre, html, autrement], d mots, e essentiel, r phrase à retenir, p pièges, m carte, f [titre, étapes], g [titre, catégories, éléments], q questions (bonne réponse en premier), b [titre, contexte, [question, corrigé]...], me [titre, étapes], z « chez nous », x interactifs
export const chapitre = (sub) => (id, title, theme, partie, o) => ({
  id: `${sub}-${id}`, subject: sub, title, programme: `${NOM[sub]}, thème ${theme}. Partie « ${partie} ».`, duree: o.t || 'Environ 2 h', intro: `<p>${o.i}</p>`,
  sections: o.s.map((x) => S(...x)), detail: DET[sub][id] || o.s.map((x) => x[3] || ''), defs: o.d, fiche: F(o.e, o.r, o.p), mind: M(o.m), schema: FL(o.f[0], 'Suis les étapes dans l\'ordre, puis refais-les de tête.', o.f[1]),
  game: G(o.g[0], 'Range chaque élément au bon endroit.', o.g[1], o.g[2]),
  quiz: o.q.map(([q, r, e, n]) => Q(q, r, 0, e, n)), bac: { titre: `${o.b[0]} (10 points)`, duree: '1 heure', contexte: `<p>${o.b[1]}</p>`, questions: o.b.slice(2).map((x) => x[0]), corrige: o.b.slice(2).map((x) => x[1]) },
  methode: ME(...o.me), ressources: RES[sub], ...(o.z ? { chezNous: o.z } : {}), ...(o.x ? { interactifs: o.x } : {}) });
