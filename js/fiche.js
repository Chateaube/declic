// =====================================================================
// Fiche de révision : une seule fiche par chapitre, identique à l'écran
// et à l'impression (A4, 2 pages maximum), même code couleur pour toutes
// les matières :
//   bleu   = vocabulaire (définitions, mots-clés)
//   vert   = idées clés, mécanismes, règles, formules
//   orange = exemples, chiffres, dates
//   rouge  = pièges, erreurs fréquentes
//   violet = à retenir
// Construite automatiquement à partir du chapitre (fiche, defs, schema, mind, chezNous, kholle).
// =====================================================================
import { esc, strip } from './util.js';

export const CODE = [
  ['voc', 'Vocabulaire'],
  ['idee', 'Idées clés, règles'],
  ['ex', 'Exemples, chiffres'],
  ['piege', 'Pièges'],
  ['ret', 'À retenir'],
];
export const legendeHtml = () => `<div class="fc-code" aria-label="Code couleur des fiches">${CODE.map(([k, t]) => `<span class="fc-k fc-${k}">${t}</span>`).join('')}</div>`;

const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Colore les mots du vocabulaire (bleu) et, hors maths, les nombres avec leur unité (orange).
// Travaille sur du HTML simple : ne touche pas l'intérieur des balises.
function code(html, terms, nums) {
  const parts = html.split(/(<[^>]+>)/);
  const used = new Set();
  return parts.map((p) => {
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
  }).join('').replace(/\u0001/g, '<b class="fc-t">').replace(/\u0002/g, '</b>').replace(/\u0003/g, '<span class="fc-n">').replace(/\u0004/g, '</span>');
}
const firstSentences = (txt, max) => { const s = strip(txt).replace(/\s+/g, ' ').trim(); if (s.length <= max) return s; const cut = s.slice(0, max); const i = cut.lastIndexOf('. '); return i > 80 ? cut.slice(0, i + 1) : cut.replace(/\s\S*$/, '') + '…'; };

export function ficheHtml(c, { matiere, niveau, num, source, maths }) {
  const F = c.fiche || {}, X = c.revExtra || {};
  const terms = c.defs.map((d) => d[0].split(/\s*[/(]/)[0].trim()).filter(Boolean).sort((a, b) => b.length - a.length);
  const steps = c.schema?.kind === 'flow' && c.schema.steps?.length ? c.schema.steps.map((s) => [s.t, s.sub || ''])
    : c.mind.map((m) => [m.t, '']);
  const mnemo = Object.values(X.sections || {}).map((e) => e.mnemo).filter(Boolean);
  const ex = c.chezNous ? firstSentences(c.chezNous, 340) : '';
  const kh = (c.kholle || []).slice(0, 3);
  const long = c.defs.length + 2 * (F.essentiel || []).length > 48;
  return `<article class="fc${long ? ' fc-long' : ''}">
  <header class="fc-head"><p class="fc-mat">${esc(matiere)} · ${esc(niveau)} · fiche ${num}</p><h1>${esc(c.title)}</h1>${legendeHtml()}</header>
  ${F.retenir ? `<section class="fc-b fc-ret"><h2>En une phrase</h2><p>${esc(F.retenir)}</p></section>` : ''}
  <section class="fc-b fc-fil"><h2>Le fil du chapitre</h2><div class="fc-flow">${steps.map(([t, s], k) => `${k ? '<span class="fc-fl" aria-hidden="true">→</span>' : ''}<span class="fc-step"><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</span>`).join('')}</div></section>
  <section class="fc-b fc-idee"><h2>Les idées clés</h2><ol>${(F.essentiel || []).map((e) => `<li>${code(e, terms, !maths)}</li>`).join('')}</ol></section>
  <section class="fc-b fc-voc"><h2>Vocabulaire</h2><dl>${c.defs.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${strip(d)}</dd></div>`).join('')}</dl></section>
  <div class="fc-duo">
    ${ex ? `<section class="fc-b fc-ex"><h2>Exemple : et chez nous ?</h2><p>${code(esc(ex), [], !maths)}</p></section>` : ''}
    ${F.pieges?.length ? `<section class="fc-b fc-piege"><h2>Pièges</h2><ul>${F.pieges.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
  </div>
  ${mnemo.length ? `<section class="fc-b fc-ret fc-mn"><h2>Pour s'en souvenir</h2><ul>${mnemo.map((m) => `<li>${m}</li>`).join('')}</ul></section>` : ''}
  ${kh.length ? `<section class="fc-b fc-test"><h2>Je sais l'expliquer ?</h2><ul>${kh.map((q) => `<li>${esc(q)}</li>`).join('')}</ul></section>` : ''}
  ${source ? `<p class="fc-src">Manuel : ${esc(source)}</p>` : ''}
</article>`;
}
