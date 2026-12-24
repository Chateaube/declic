// Petits outils communs pour écrire un chapitre (tableau, définition, quiz, fiche, carte, schéma, jeu, cas).
export const T = (h, rows) => `<div class="tbl"><table><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export const Q = (q, o, a, e, n) => ({ q, o, a, e, n });
export const EQ = (x) => `<p class="formule"><b>${x}</b></p>`;
export const D = (x) => `<p class="def">${x}</p>`;
export const S = (t, html, autrement) => ({ t, html, autrement });
export const F = (essentiel, retenir, pieges) => ({ essentiel, retenir, pieges });
export const M = (o) => Object.entries(o).map(([t, items]) => ({ t, items }));
export const FL = (titre, consigne, st) => ({ kind: 'flow', titre, consigne, steps: st.map(([t, sub, d]) => ({ t, sub, d })) });
export const G = (titre, consigne, cats, items) => ({ kind: 'classify', titre, consigne, cats, items });
export const B = (titre, contexte, qr) => ({ titre, duree: '35 minutes', contexte: `<p>${contexte}</p>`, questions: qr.map((x) => x[0]), corrige: qr.map((x) => x[1]) });
export const ME = (titre, etapes) => ({ titre, etapes });
export const SVG = (vb, alt, body) => `<svg viewBox="0,0,${vb}" role="img" aria-label="${alt}" style="display:block;width:100%;max-width:440px;margin:10px auto" font-size="12" text-anchor="middle">${body}</svg>`;
const FLECHE = (c) => (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)},${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`; return `<path d="M${x1},${y1}L${x2},${y2}" fill="none" stroke="${c}" stroke-width="2.4"/><path d="M${x2},${y2}L${p(.45)}L${p(-.45)}z" fill="${c}"/>`; };
export const flecheRouge = FLECHE('#c2553f'), flecheViolette = FLECHE('#6a4fd8'), flecheOrange = FLECHE('#d9822b');
const RES_PC = [["Programme de spécialité, Terminale (2019)", "https://www.education.gouv.fr/bo/19/Special8/MENE1921249A.htm"], ["L'épreuve à partir de 2027", "https://www.education.gouv.fr/bo/2026/Special4/MENE2622644N"]];
export const chapitrePC = (id, n, page, theme, title, o) => ({ id: 'pc-' + id, subject: 'pc', title, programme: `Physique-chimie, spécialité de Terminale, ${theme}. Manuel : chapitre ${n}, p. ${page}.`, duree: 'Environ 2 h', ressources: RES_PC, ...o });
