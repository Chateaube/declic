// =====================================================================
// La feuille : un seul modèle pour toutes les fiches (cours, schéma, mots, méthode, repères).
//   en haut à droite : classe, matière en abrégé, thème et chapitre ; dessous : le titre de la fiche ;
//   en bas : « Déclic 2026 », le code de la fiche et la page.
// À l'impression, la fiche est mise en page ici, en vraies pages A4 : 2 au plus.
// Le nom du fichier PDF vient du code : deux fiches n'ont jamais le même nom.
// =====================================================================
import { esc, strip, norm } from './util.js';
import { relief } from './icons.js';
import { teinte, image } from './cahiers.js';

const ABR = { management1: 'MGT', sgn1: 'SGN', droit1: 'DROIT', economie1: 'ÉCO', hg1: 'HG', maths1: 'MATHS', maths1g: 'MATHS', hg1g: 'HG', es1: 'ENS. SCI.', svt1: 'SVT', pc1: 'PC', emc1: 'EMC', msgn: 'MSGN', droit: 'DROIT', economie: 'ÉCO', mercatique: 'MERCA', mathst: 'MATHS', hgt: 'HG', maths: 'MATHS', pc: 'PC', svt: 'SVT', es: 'ENS. SCI.', hg: 'HG', emc: 'EMC', francais: 'FRANÇAIS', anglais: 'ANGLAIS', methode: 'MÉTHODE', gestion: 'GESTION', sciences: 'SCIENCES' };
const CLS = { stmg1: '1STMG', generale1: '1G', stmg: 'TSTMG', generale: 'TG' };
const plat = (t) => norm(t).toUpperCase().replace(/[^A-Z0-9]+/g, '');
export const abrege = (id) => ABR[id] || String(id).toUpperCase();
export const classeCode = (s) => (s.commune ? (s.filiere.endsWith('1') ? '1RE' : 'TLE') : CLS[s.filiere]);
// « thème 2 », « partie « Dérivation » », histoire ou géographie : lu dans la ligne « programme » du chapitre
export function themeDe(c, s) {
  const p = strip(c.programme || ''), g = s.chapitres.find((x) => x.id === c.id)?.prog?.theme || '';
  const n = /th[èe]mes? (\d)/i.exec(g) || /th[èe]mes? (\d)/i.exec(p), m = /partie (\d)\b/.exec(p), q = /partie « ([^»]+) »/.exec(p) || /thème « ([^»]+) »/.exec(p);
  const hg = /^(hg|hist|geo)/.test(c.id) ? (/géographie/i.test(p) && !/^hist/.test(c.id) && !/, histoire,/i.test(p) ? 'Géo, ' : 'Hist., ') : '';
  if (n) return hg ? hg + 'thème ' + n[1] : 'Thème ' + n[1];
  if (m) return 'Partie ' + m[1];
  return q ? q[1].trim().split(/ ?[;,] /)[0] : hg.replace(', ', '');
}
export const codeDe = (s, bout) => `${classeCode(s)}-${plat(ABR[s.id] || s.id)}-${bout}`;

// Espaces insécables de la ponctuation française, sans toucher aux balises
const insec = (h) => h.split(/(<[^>]+>)/).map((x) => (x.startsWith('<') ? x : x.replace(/« /g, '«\u00a0').replace(/ ([»;:!?%€])/g, '\u00a0$1'))).join('');
// o = { code, ou: [classe, matière, thème], titre, mat (pour la teinte et l'image), corps, extra (classes), max }
export function feuille(o) {
  const [b, d, l] = teinte(o.mat);
  return `<article class="fi fi-ecran ${o.extra || ''}" data-fiche="${esc(o.code)}" data-titre="${esc(o.titre)}" ${o.max ? `data-max="${o.max}"` : ''} style="--fb:${b};--fd:${d};--fl:${l}">
  <header class="fi-h"><div class="fi-haut">${relief(o.img || image(o.mat))}<p class="fi-ou">${o.ou.filter(Boolean).map((x, i) => (i === 1 ? `<b>${esc(x)}</b>` : `<span>${esc(x)}</span>`)).join('')}</p></div><h1>${esc(o.titre)}</h1></header>
  <div class="fi-c">${insec(o.corps)}</div>
  <footer class="fi-f"><span>Déclic ${new Date().getFullYear() < 2026 ? 2026 : new Date().getFullYear()}</span><span>${esc(o.code)}</span></footer></article>`;
}
export const bloc = (h, corps, extra = '', opt = 0) => (corps ? `<section class="fi-b ${extra}" ${opt ? `data-opt="${opt}"` : ''}>${h ? `<h2>${h}</h2>` : ''}${corps}</section>` : '');
export const tableau = ([H, L]) => `<table><thead><tr>${H.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${L.map((r) => `<tr>${r.map((x, j) => (j ? `<td>${x}</td>` : `<th scope="row">${x}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;
export const etapes = (L) => `<ol class="fi-e">${L.map(([t, d]) => `<li><b>${t}</b>${d ? `<span>${d}</span>` : ''}</li>`).join('')}</ol>`;
export const frise = (L) => `<ol class="fi-z">${L.map(([d, t]) => `<li><b>${d}</b><span>${t}</span></li>`).join('')}</ol>`;
export const mots = (L) => `<ul class="fi-m">${L.map(([t, d]) => `<li><b>${t}</b> ${d}</li>`).join('')}</ul>`;
export const liste = (L) => `<ul>${L.map((x) => `<li>${x}</li>`).join('')}</ul>`;
export const corpsRepere = (r) => r.blocs.map((x) => (x.note ? `<section class="fi-b fi-n"><p>${x.note}</p></section>` : bloc(x.h, x.tab ? tableau(x.tab) : x.etapes ? etapes(x.etapes) : x.frise ? frise(x.frise) : liste(x.ul)))).join('');

// ---------- Impression ----------
export const nomFichier = (code, titre) => `DECLIC_${plat2(code)}_${norm(titre).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '')}`;
const plat2 = (c) => norm(c).toUpperCase().replace(/[^A-Z0-9-]+/g, '');
let titrePage = null;
const tient = (c) => c.scrollHeight <= c.clientHeight + 1;
const morceaux = (b) => b.querySelector(':scope > ul, :scope > ol, :scope > table > tbody, :scope > .fi-g');

function composer(T, art, z, retire) {
  T.replaceChildren(); T.style.setProperty('--z', z); const P = [];
  const page = () => {
    const p = document.createElement('section'); p.className = 'a4';
    const h = art.querySelector('.fi-h').cloneNode(true); if (P.length) { h.classList.add('court'); h.querySelector('h1').outerHTML = `<p class="fi-t2">${esc(art.dataset.titre)}</p>`; }
    const c = document.createElement('div'); c.className = 'fi-c'; const f = art.querySelector('.fi-f').cloneNode(true); f.append(document.createElement('span')); p.append(h, c, f); T.append(p); P.push(c); return c;
  };
  page();
  for (const b of art.querySelectorAll('.fi-c > *')) {
    if (b.classList.contains('noprint') || (b.dataset.opt && +b.dataset.opt <= retire)) continue;
    let reste = b;
    for (let garde = 0; reste && garde < 8; garde += 1) {
      const c = P.at(-1), x = reste.cloneNode(true); c.append(x); if (tient(c)) { reste = null; break; }
      const m = morceaux(x);
      if (m && m.children.length > 2) {
        const suite = reste.cloneNode(true), ms = morceaux(suite); let k = m.children.length;
        while (k > 0 && !tient(c)) { m.lastElementChild.remove(); k -= 1; }
        if (k >= 2) { for (let i = 0; i < k; i += 1) ms.firstElementChild.remove(); if (ms.tagName === 'OL') ms.style.counterReset = `fi ${k + (parseInt((reste.querySelector(':scope > ol') || {}).style?.counterReset?.split(' ')[1], 10) || 0)}`; suite.classList.add('suite'); reste = suite; page(); continue; }
      }
      x.remove(); if (!c.children.length) return 99; page();
      const c2 = P.at(-1), y = reste.cloneNode(true); c2.append(y); if (tient(c2)) { reste = null; break; } y.remove(); if (!m || m.children.length < 3 && garde > 2) return 99;
    }
    if (reste) return 99;
  }
  [...T.children].forEach((p, i) => { p.querySelector('.fi-f').lastChild.textContent = P.length > 1 ? `Page ${i + 1} sur ${P.length}` : ''; });
  return P.length;
}
export function monter() {
  const art = document.querySelector('#main [data-fiche]'); document.querySelector('#tirage')?.remove(); document.querySelector('#tirageP')?.remove(); if (!art) return 0;
  const T = document.createElement('div'); T.id = 'tirage'; T.className = art.className.replace('fi-ecran', ''); T.setAttribute('aria-hidden', 'true'); T.style.cssText = art.style.cssText; document.body.append(T);
  const max = +(art.dataset.max || 2); let n = 99, bon = null;
  for (const [z, r] of [[1, 0], [.96, 0], [.92, 0], [.88, 0], [.92, 1], [.88, 1], [.84, 1], [.84, 2], [.8, 2], [.76, 3]]) { n = composer(T, art, z, r); if (n <= max) { bon = [z, r]; break; } }
  // une dernière page presque vide : on resserre un peu pour gagner une feuille
  if (bon && n > 1) { const c = T.lastElementChild.querySelector('.fi-c'), h = [...c.children].reduce((a, x) => a + x.offsetHeight, 0); if (h < c.clientHeight * .24) { let ok = false; for (const z of [.94, .9, .86]) if (z < bon[0] && composer(T, art, z, bon[1]) < n) { ok = true; n -= 1; break; } if (!ok) composer(T, art, ...bon); } }
  const s = document.createElement('style'); s.id = 'tirageP'; s.textContent = '@page{size:A4;margin:0}'; document.head.append(s);
  document.documentElement.classList.add('tire'); return n;
}
const nommer = () => {
  const a = document.querySelector('#main [data-fiche]'); if (titrePage == null) titrePage = document.title;
  document.title = a ? nomFichier(a.dataset.fiche, a.dataset.titre) : nomFichier((location.hash.slice(1) || 'accueil').split('--')[0], (document.querySelector('#main h1')?.textContent || 'page') + ' ' + new Date().toISOString().slice(0, 10));
};
export function imprimer() { nommer(); window.print(); }
addEventListener('beforeprint', () => { nommer(); if (!monter()) document.documentElement.classList.remove('tire'); });
addEventListener('afterprint', () => { setTimeout(() => { if (titrePage != null) { document.title = titrePage; titrePage = null; } document.querySelector('#tirage')?.remove(); document.querySelector('#tirageP')?.remove(); document.documentElement.classList.remove('tire'); }, 800); });
