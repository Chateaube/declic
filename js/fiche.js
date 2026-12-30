// =====================================================================
// Fiche de cours d'un chapitre : la même à l'écran et sur papier (gabarit : feuille.js).
// Dessins : la carte mentale (c.mind), le schéma à refaire (interactif « legende »), le fil (c.schema).
// data-opt : ce qui saute en premier si la fiche dépasse deux pages (1, puis 2, puis 3).
// =====================================================================
import { esc, strip } from './util.js';
import { feuille, bloc, etapes, mots, liste, codeDe, themeDe, abrege } from './feuille.js';

const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Surligne les mots à savoir (bleu) et, hors maths, les nombres avec leur unité (orange).
function code(html, terms, nums) {
  const used = new Set();
  return html.split(/(<[^>]+>)/).map((p) => {
    if (p.startsWith('<')) return p;
    let out = p;
    for (const t of terms) {
      if (used.has(t) || t.length < 3) continue;
      const re = new RegExp(`(^|[^\\p{L}])(${reEsc(t)})(?=[^\\p{L}]|$)`, 'iu');
      if (re.test(out)) { out = out.replace(re, '$1\u0001$2\u0002'); used.add(t); }
    }
    if (nums) out = out.replace(/(^|[^\p{L}\d₀-₉#&])([+−-]?\d[\d  ]*(?:[,.]\d+)?\s?(?:%|°C|°|ppm|Ma|Ga|ans|an|millions? d'années|milliards?|millions?|€|\$|cm|km|m|kg|ms|mV|h|min)?)(?![\p{L}\d])/gu,
      (m, a, n) => (/\d{2}|%|°|ppm|Ma|Ga|ans|an\b|milli|€|\$|cm|km|kg|ms|mV/.test(n) ? `${a}\u0003${n}\u0004` : m));
    return out;
  }).join('').replace(/\u0001/g, '<mark class="fc-mv">').replace(/\u0002/g, '</mark>').replace(/\u0003/g, '<span class="fc-n">').replace(/\u0004/g, '</span>');
}
const firstSentences = (txt, max) => { const s = strip(txt).replace(/\s+/g, ' ').trim(); if (s.length <= max) return s; const cut = s.slice(0, max); const i = cut.lastIndexOf('. '); return i > 80 ? cut.slice(0, i + 1) : cut.replace(/\s\S*$/, '') + '…'; };
// Coupe un texte en lignes d'au plus n caractères (pour le SVG)
const wrap = (t, n) => { const out = []; let l = ''; String(t).split(/\s+/).forEach((w) => { if ((l + ' ' + w).trim().length > n && l) { out.push(l); l = w; } else l = (l + ' ' + w).trim(); }); if (l) out.push(l); return out; };
const tspans = (lines, x, y, lh) => lines.map((l, i) => `<tspan x="${x}" y="${y + i * lh}">${esc(l)}</tspan>`).join('');
// Petit tremblement pour un trait « à la main »
const wob = (k) => [0.8, -0.6, 0.5, -0.9, 0.7, -0.4][k % 6];

// Carte mentale dessinée : le titre au centre, une bulle par branche autour
function carteMentale(c) {
  const B = c.mind.slice(0, 8), n = B.length, W = 760, bw = 210;
  const rows = Math.ceil(n / 2), H = Math.max(300, rows * 118 + 40);
  const cx = W / 2, cy = H / 2;
  const left = B.filter((_, i) => i % 2 === 0), right = B.filter((_, i) => i % 2 === 1);
  const pos = [];
  [[left, 14], [right, W - 14 - bw]].forEach(([col, x]) => col.forEach((b, k) => { const step = H / col.length; pos.push({ b, x, y: step * k + step / 2 }); }));
  const tl = wrap(c.title, 24).slice(0, 4);
  const box = ({ b, x, y }, k) => {
    const items = b.items.slice(0, 4), lines = items.flatMap((it) => wrap('• ' + it, 30)).slice(0, 5);
    const h = 30 + lines.length * 17, top = y - h / 2;
    const ex = x < cx ? x + bw : x, ey = y;
    return `<path d="M${cx + (x < cx ? -112 : 112)},${cy + wob(k) * 8} Q${(cx + ex) / 2},${(cy + ey) / 2 + wob(k + 2) * 14} ${ex},${ey}" class="mm-l"/>
      <rect x="${x}" y="${top}" width="${bw}" height="${h}" rx="${12 + wob(k) * 4}" class="mm-b" transform="rotate(${wob(k)} ${x + bw / 2} ${y})"/>
      <text class="mm-t" x="${x + bw / 2}" y="${top + 21}" text-anchor="middle">${esc(b.t)}</text>
      <text class="mm-i">${tspans(lines, x + 10, top + 40, 17)}</text>`;
  };
  return `<svg class="fc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Carte mentale : ${esc(c.title)}">
    ${pos.map(box).join('')}
    <ellipse cx="${cx}" cy="${cy}" rx="118" ry="${22 + tl.length * 11}" class="mm-c" transform="rotate(-2 ${cx} ${cy})"/>
    <text class="mm-ct" text-anchor="middle">${tspans(tl, cx, cy - (tl.length - 1) * 10 + 6, 20)}</text></svg>`;
}

// Schéma à savoir refaire : un interactif « legende », dessiné avec ses étiquettes
function schemaLegende(o) {
  const N = o.nodes, E = o.edges || [], W = o.w || 560, H = o.h || 420;
  const edge = ([f, t, k], i) => {
    const A = N.find((n) => n.id === f), B = N.find((n) => n.id === t); if (!A || !B) return '';
    let x1 = A.x, y1 = A.y + (B.y > A.y ? 19 : -19), x2 = B.x, y2 = B.y + (B.y > A.y ? -21 : 21);
    if (Math.abs(A.y - B.y) < 5) { const d = B.x > A.x ? 1 : -1; x1 = A.x + d * A.w / 2; y1 = A.y; x2 = B.x - d * (B.w / 2 + 3); y2 = B.y; }
    const cls = k === 'sang' ? 'sg-sang' : k === 'inhib' ? 'sg-inh' : 'sg-fl';
    return `<path d="M${x1},${y1} Q${(x1 + x2) / 2 + wob(i) * 6},${(y1 + y2) / 2 + wob(i + 1) * 6} ${x2},${y2}" class="${cls}" marker-end="url(#fa-${k === 'sang' ? 's' : k === 'inhib' ? 'i' : 'n'})"/>`;
  };
  const node = (n, i) => { const lines = wrap(n.label, Math.max(10, Math.floor(n.w / 8.2))).slice(0, 2), h = lines.length > 1 ? 44 : 34;
    return `<rect x="${n.x - n.w / 2}" y="${n.y - h / 2}" width="${n.w}" height="${h}" rx="${9 + wob(i) * 3}" class="sg-b${n.fixe ? ' fixe' : ''}" transform="rotate(${wob(i) * 0.8} ${n.x} ${n.y})"/>
    <text class="sg-t" text-anchor="middle">${tspans(lines, n.x, n.y + (lines.length > 1 ? -2 : 5), 17)}</text>`; };
  return `<svg class="fc-svg" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="${esc(o.titreSchema || 'Schéma')}">
    <defs>${[['n', '#1f8a4c'], ['s', '#c0392b'], ['i', '#c62828']].map(([k, col]) => `<marker id="fa-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L10,5 L0,9" fill="none" stroke="${col}" stroke-width="2"/></marker>`).join('')}</defs>
    ${(o.zones || []).map((z, i) => `<rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="14" class="sg-z" transform="rotate(${wob(i) * 0.5} ${z.x + z.w / 2} ${z.y + z.h / 2})"/><text x="${z.x + 10}" y="${z.y + 18}" class="sg-zt">${esc(z.t)}</text>`).join('')}
    ${E.map(edge).join('')}${N.map(node).join('')}</svg>`;
}

const couper = (t) => t.length > 1 ? t.charAt(0).toUpperCase() + t.slice(1) : t;
const infos = (c, s, classe) => { const n = s.chapitres.findIndex((x) => x.id === c.id) + 1, th = themeDe(c, s); return { mat: s.id, n, ou: [classe, abrege(s.id), `${th ? th + ', ' : ''}chap. ${n}`] }; };
export const filDe = (c) => (c.schema?.kind === 'flow' && c.schema.steps?.length ? c.schema.steps : null);
const legende = (c) => (c.interactifs || []).find((i) => i.kind === 'legende' && i.nodes);

export function ficheHtml(c, s, classe) {
  const F = c.fiche || {}, X = c.revExtra || {}, ess = F.essentiel || [], maths = /^maths/.test(s.id), I = infos(c, s, classe);
  const essTxt = strip(ess.join(' ')).toLowerCase();
  const terms = c.defs.map((d) => d[0].split(/\s*[/(]/)[0].trim()).filter(Boolean).sort((a, b) => b.length - a.length);
  // Mots à savoir : ceux qui reviennent dans l'essentiel d'abord, 8 au plus (tous les mots ont leur propre fiche)
  const cle = (d) => (essTxt.includes(d[0].split(/\s*[/(]/)[0].toLowerCase()) ? 1 : 0);
  const M = [...c.defs].sort((a, b) => cle(b) - cle(a)).slice(0, 8), flow = filDe(c), leg = legende(c);
  const au = c.sections.map((x) => [x.t, x.autrement]).filter((x) => x[1]), pick = au.length <= 4 ? au : [0, 1, 2, 3].map((k) => au[Math.round(k * (au.length - 1) / 3)]);
  const ex = c.chezNous ? firstSentences(c.chezNous, 340) : '', mnemo = Object.values(X.sections || {}).map((e) => e.mnemo).filter(Boolean).slice(0, 5), kh = (c.kholle || []).slice(0, 2);
  return feuille({ mat: I.mat, ou: I.ou, code: codeDe(s, 'C' + String(I.n).padStart(2, '0')), titre: c.title, corps:
    (F.retenir ? `<section class="fi-b fi-r"><p>${esc(F.retenir)}</p></section>` : '')
    + bloc('L\'essentiel', liste(ess.map((e) => code(e, terms, !maths))))
    + bloc('En un dessin', carteMentale(c), 'fi-d', 2)
    + (leg ? bloc(`À savoir refaire${leg.titreSchema ? ` : ${esc(leg.titreSchema)}` : ''}`, schemaLegende(leg), 'fi-d') : '')
    + (flow ? bloc('Le fil', `<ol class="fi-fil">${flow.map((x) => `<li><b>${esc(x.t)}</b>${x.sub ? `<span>${esc(x.sub)}</span>` : ''}</li>`).join('')}</ol>`, '', 3) : '')
    + bloc('Les mots à savoir', mots(M.map(([t, d]) => [esc(t), esc(strip(d))])))
    + (F.pieges?.length ? bloc('Les pièges', liste(F.pieges.map((x) => esc(x))), 'fi-p') : '')
    + (pick.length ? bloc('Autrement dit', `<div class="fi-g">${pick.map(([t, a]) => `<div><b>${esc(t)}</b><p>${esc(a)}</p></div>`).join('')}</div>`, '', 1) : '')
    + (ex ? bloc('Un exemple à citer', `<p>${code(esc(ex), [], !maths)}</p>`, '', 2) : '')
    + (mnemo.length ? bloc('Pour s\'en souvenir', liste(mnemo)) : '')
    + (kh.length ? bloc('Je sais l\'expliquer ?', liste(kh.map((q) => esc(q))), '', 1) : '') });
}
// Fiche « schéma » : le mécanisme ou le processus du chapitre, avec son propre titre
export function ficheSchema(c, s, classe) {
  const flow = filDe(c), leg = legende(c), I = infos(c, s, classe); if (!flow && !leg) return '';
  return feuille({ mat: I.mat, ou: I.ou, code: codeDe(s, `C${String(I.n).padStart(2, '0')}-S`), titre: flow ? c.schema.titre || c.title : leg.titreSchema || c.title, corps:
    (flow ? bloc('Étape par étape', etapes(flow.map((x) => [`${esc(x.t)}${x.sub ? ` <small>${esc(x.sub)}</small>` : ''}`, esc(strip(x.d || ''))]))) : '')
    + (leg ? bloc(esc(leg.titreSchema || 'Le schéma à savoir refaire'), schemaLegende(leg), 'fi-d') : '')
    + (flow ? bloc('À toi : refais-le de mémoire', `<ol class="fi-vide">${flow.map(() => '<li></li>').join('')}</ol>`, 'fi-seul', 1) : '') });
}
// Fiche « mots » : tout le vocabulaire du chapitre
export function ficheMots(c, s, classe) {
  const I = infos(c, s, classe);
  return feuille({ mat: I.mat, ou: I.ou, code: codeDe(s, `C${String(I.n).padStart(2, '0')}-V`), titre: `Les mots de « ${couper(c.title)} »`, corps: bloc('', tableau2(c.defs)) + bloc('Pour les apprendre', liste(['Cache la colonne de droite et réponds à voix haute.', 'Écris une phrase à toi avec les trois mots les plus durs.', 'Recommence demain, puis dans une semaine.']), '', 1) });
}
const tableau2 = (D) => `<table><tbody>${[...D].sort((a, b) => a[0].localeCompare(b[0], 'fr')).map(([t, d]) => `<tr><th scope="row">${esc(t)}</th><td>${esc(strip(d))}</td></tr>`).join('')}</tbody></table>`;
