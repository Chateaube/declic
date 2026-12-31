// Les fiches méthode en livre à feuilleter : la méthode à gauche, l'exemple à droite, et chaque fiche se télécharge seule.
import { esc, lsGet, lsSet } from './util.js'; import { icon, relief } from './icons.js'; import { livre } from './livre.js';
export const pdfMethode = (id) => `fiches/methode/declic-methode-${id}.pdf`;
const C = { tout: 'violet', francais: 'corail', gestion: 'menthe', eco: 'bleu', droit: 'violet', sciences: 'menthe', anglais: 'bleu' }, IMG = { tout: 'boussole', francais: 'plume', gestion: 'calculatrice', eco: 'pieces', droit: 'balance', sciences: 'fiole', anglais: 'bulles' };
const insec = (h) => h.split(/(<[^>]+>)/).map((x) => (x.startsWith('<') ? x : x.replace(/« /g, '«\u00a0').replace(/ ([»;:!?%€])/g, '\u00a0$1'))).join('');
const parag = (t) => esc(t).split('\n').join('<br>');
// groupes : [[clé, titre, fiches]] déjà choisis pour l'élève ; guides : identifiants qui ont un entraînement pas à pas
export function livreMethode(boite, groupes, { guides = new Set(), qui = 'anon' } = {}) {
  const T = groupes.flatMap(([k, t, L]) => L.map((f) => ({ f, k, t }))), S = [[]]; let n = 0; // sommaire : au plus 19 lignes par page
  groupes.forEach(([k, t, L]) => { let i = 0; while (i < L.length) { if (n > 14) { S.push([]); n = 0; } const p = L.slice(i, i + Math.max(3, 17 - n)); S.at(-1).push([k, i ? `${t} (suite)` : t, p]); n += p.length + 2; i += p.length; } });
  if (S.length % 2) S.push(null); // les fiches commencent toujours à gauche
  const D = 1 + S.length, poids = (f) => (f.ex + (f.texte || '') + f.solide + f.faible + f.pourquoi + f.piege + f.essai.q).length, long = (f) => f.table && (f.table.l.length > 6 || poids(f) > 1050), pages = new Map(); let q = D; T.forEach((x) => { pages.set(x.f, q); q += long(x.f) ? 4 : 2; }); const page = (f) => pages.get(f);
  const ligne = (f) => `<li><a href="#fiches-methode--${f.id}" data-va="${page(f)}">${esc(f.t)}</a><a class="lv-d1" href="${pdfMethode(f.id)}" download aria-label="Télécharger la fiche : ${esc(f.t)}" title="Télécharger cette fiche">${icon('download')}</a></li>`;
  const gauche = ({ f, t, k }) => `<p class="lv-k">${esc(t)}${f.voie ? ` · ${esc(f.voie.split(' (')[0])}` : ''}</p><h3>${esc(f.t)}</h3><p class="lv-ojo">${esc(f.but)}</p><h4>Les étapes</h4><ol class="lv-e">${f.etapes.map(([a, b]) => `<li><b>${esc(a)}.</b> ${esc(b)}</li>`).join('')}</ol>${!f.table || long(f) ? '' : table(f)}`;
  // fiche avec un grand tableau : il a sa page, et l'exemple passe à la double page suivante
  const milieu = ({ f }) => `<h4>À garder sous les yeux</h4>${table(f)}`;
  const table = (f) => `<div class="tbl"><table><thead><tr>${f.table.h.map((x) => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${f.table.l.map((r) => `<tr>${r.map((x, j) => (j ? `<td>${esc(x)}</td>` : `<th scope="row">${esc(x)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
  const exemple = ({ f }) => `<h4>Un exemple corrigé</h4><p>${parag(f.texte ? f.ex.replace('@TEXTE', f.texte) : f.ex)}</p><p class="lv-c1"><b>Copie faible</b> ${parag(f.faible)}</p><p class="lv-c1 ok"><b>Copie solide</b> ${parag(f.solide)}</p><p>${parag(f.pourquoi)}</p>`;
  const suite = ({ f }, serre) => `<h4>Des débuts de phrase</h4>${serre ? `<p>${f.phrases.map(esc).join(' <span aria-hidden="true">/</span> ')}</p>` : `<ul class="lv-ex">${f.phrases.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`}<p class="lv-ojo"><b>Le piège.</b> ${esc(f.piege)}</p>
    <details class="lv-to"><summary><b>À toi.</b> ${esc(f.essai.q)}</summary><p>${parag(f.essai.r)}</p></details>
    <p class="lv-dl"><a class="btn ghost" href="${pdfMethode(f.id)}" download>${icon('download')} Télécharger cette fiche</a> ${guides.has(f.id) ? `<a class="btn ghost" href="#fiches-methode--fr-${f.id}">M'entraîner</a>` : ''}</p>`;
  const P = [{ cls: 'couv methode', html: `<div class="lv-cv"><span class="mot">déclic</span><div><h2>Les fiches méthode</h2><p>Comment répondre, pas à pas</p></div>${relief('boussole')}<button type="button" class="btn" data-va="1">Ouvrir le livre</button></div>` },
    ...S.map((x, i) => ({ html: x ? `${i ? '' : `<p class="lv-k">Mode d'emploi</p><h3>Sommaire</h3><p>La méthode à gauche, un exemple corrigé à droite. La flèche télécharge une seule fiche.</p>`}${x.map(([k, t, L]) => `<h4 class="${C[k]}">${esc(t)}</h4><ul class="lv-s">${L.map(ligne).join('')}</ul>`).join('')}` : `<div class="lv-cv vide">${relief('trousse')}<p>Une méthode, ça se refait : choisis une fiche, refais l'exercice « À toi » demain sans regarder.</p></div>` })),
    ...T.flatMap((x) => [{ cls: C[x.k], html: gauche(x) }, ...(long(x.f) ? [milieu(x), `<p class="lv-k">${esc(x.f.t)}</p>${exemple(x)}`, suite(x)] : [exemple(x) + suite(x, (x.f.ex + (x.f.texte || '') + x.f.solide + x.f.faible + x.f.essai.q).length > 620)]).map((html) => ({ cls: C[x.k], html }))]),
    { cls: 'couv methode', html: `<div class="lv-cv fin"><h2>À toi de jouer</h2><p>Une fiche par semaine, refaite sur un vrai sujet : c'est comme ça que la méthode devient un réflexe.</p>${relief('trophee')}<button type="button" class="btn" data-va="1">Revoir le sommaire</button></div>` }];
  P.forEach((p) => { p.html = insec(p.html); });
  const cle = `livre-methode-${qui}`; boite.innerHTML = '<div class="lv-z"></div>';
  return livre(boite.firstChild, P, { debut: Math.min(+lsGet(cle, 0) || 0, P.length - 1), change: (i) => lsSet(cle, i) });
}
