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
