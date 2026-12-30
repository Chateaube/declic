// Les cahiers : une couverture par matière (et par jeu). Utilisés sur l'accueil, Matières, Jouer et en tête d'une matière.
import { esc } from './util.js';
import { relief } from './icons.js';
// clé : [base, foncé, clair, image en relief]
const C = {
  hist: ['#D79A7E', '#7A3F2A', '#F3D9C9', 'globe'],
  philo: ['#BFA6DB', '#4E3678', '#E9DFF5', 'bulles'],
  maths: ['#8FA9D3', '#2C4678', '#DCE6F6', 'equerre'],
  svt: ['#92BA9C', '#2C5A40', '#DCEDDF', 'plante'],
  pc: ['#E2C27C', '#6E4E12', '#F8EBC9', 'fiole'],
  es: ['#84B7BA', '#1F5458', '#D8ECEC', 'montagne'],
  esp: ['#E0A3A0', '#7C3338', '#F8DFDC', 'eventail'],
  emc: ['#B3B78A', '#4C5226', '#E9EBD5', 'urne'],
  droit: ['#B4A3C9', '#43345E', '#E8E0F1', 'balance'],
  eco: ['#D9B48F', '#694321', '#F4E4D3', 'pieces'],
  mgt: ['#8FBBAE', '#235446', '#DAEDE7', 'boussole'],
  sgn: ['#96AFC9', '#294563', '#DEE8F2', 'ecran'],
  merca: ['#E3A78F', '#7C3B25', '#F8DFD4', 'sac'],
  fr: ['#D8A6B8', '#6F2F49', '#F5DFE7', 'livre'],
  ang: ['#9DA6D0', '#333C72', '#E1E4F3', 'bus'],
};
const CLE = (id) => (/^(hg|hist)/.test(id) ? 'hist' : /^maths/.test(id) ? 'maths' : /^svt/.test(id) ? 'svt' : /^pc/.test(id) ? 'pc' : /^es\d?$/.test(id) ? 'es' : /^emc/.test(id) ? 'emc' : /^droit/.test(id) ? 'droit' : /^eco/.test(id) ? 'eco' : /^merca/.test(id) ? 'merca' : /^management|^msgn/.test(id) ? 'mgt' : /^sgn/.test(id) ? 'sgn' : /^esp/.test(id) ? 'esp' : /^philo/.test(id) ? 'philo' : /^fran/.test(id) ? 'fr' : /^methode/.test(id) ? 'philo' : /^gestion/.test(id) ? 'sgn' : /^sciences/.test(id) ? 'pc' : 'ang');
const de = (x) => C[x.t] || C[CLE(x.id)];
export const teinte = (id) => (C[id] || C[CLE(id)]).slice(0, 3);
export const image = (id) => (C[id] || C[CLE(id)])[3];
const COURT = { 'Management, sciences de gestion et numérique': 'MSGN', 'Sciences de gestion et numérique': 'Sciences de gestion', 'Mathématiques (spécialité)': 'Maths, spécialité', Mathématiques: 'Maths', 'Histoire-géographie': 'Histoire-géo' };
export const nomCourt = (t) => COURT[t] || t;
// Une couverture. x = { id, nom, href, note } ; pour un jeu, t = la teinte et img = l'image
export function cahier(x, tag = 'a') {
  const [b, d, , img] = de(x);
  return `<${tag} class="cah" ${tag === 'a' ? `href="${x.href}"` : 'aria-hidden="true"'} style="--cb:${b};--cd:${d}"><span class="cah-c">${relief(x.img || img)}<span class="cah-e"><b>${esc(nomCourt(x.nom))}</b>${x.note ? `<small>${esc(x.note)}</small>` : ''}</span></span></${tag}>`;
}
// Une étagère en verre : un titre et ses cahiers sur une même rangée. x.dit = une phrase sous la couverture
export const etagere = (titre, note, L) => `<section class="etag" style="--n:${L.length}">${titre ? `<h2>${esc(titre)}</h2>` : ''}${note ? `<p class="etag-n">${esc(note)}</p>` : ''}<div class="etag-g${L.length < 5 ? ' peu' : ''}">${L.map((x) => (x.dit ? `<div>${cahier(x)}<p>${esc(x.dit)}</p></div>` : cahier(x))).join('')}</div></section>`;
export const rang = (P, html) => `<div class="rang" style="--g:${P.map((n) => `minmax(0,${n}fr)`).join(' ')}">${html}</div>`;
// Inclinaisons fixes, pour un rangement vivant mais stable
const PENTE = [-5, 3, -2, 4, -4, 2, 5, -3];
export const pente = (i) => PENTE[i % PENTE.length];
