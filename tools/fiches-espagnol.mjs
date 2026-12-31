// Fabrique une fiche PDF (A4, une page) par leçon des bases d'espagnol : node tools/fiches-espagnol.mjs [police Lexend .woff2]
// À relancer après une modification de js/content/espagnol-bases.js. Demande Playwright.
import fs from 'fs'; import { createRequire } from 'module';
import { LECONS_BASES as L, fichePdf } from '../js/content/espagnol-bases.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), R = (t) => esc(t).replace(/\*([^*]+)\*/g, '<b>$1</b>');
const nb = (h) => h.split(/(<[^>]+>)/).map((x) => (x.startsWith('<') ? x : x.replace(/« /g, '«\u00a0').replace(/ ([»;:!?])/g, '\u00a0$1'))).join('');
const police = process.argv[2] ? `@font-face{font-family:Lexend;font-weight:100 900;src:url(data:font/woff2;base64,${fs.readFileSync(process.argv[2]).toString('base64')})}` : '';
const C = { violet: ['#5e4590', '#efe7f8'], menthe: ['#2c6a48', '#e2f0e6'], bleu: ['#2f5597', '#e4ecf9'], corail: ['#a24630', '#fbe9e2'] };
const page = (x, n) => { const [c, s] = C[x.c], ordre = (q) => [q[1], ...q[2]].sort((a, b) => a.localeCompare(b, 'es'));
  return `<!doctype html><html lang="fr"><meta charset="utf-8"><title>${esc(x.t)}</title><style>${police}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font:350 var(--z,11pt)/1.42 Lexend,sans-serif;color:#2f2340;-webkit-print-color-adjust:exact}
main{width:210mm;height:297mm;padding:14mm 16mm 15mm;position:relative;overflow:hidden}header{display:flex;justify-content:space-between;color:${c};font-size:.9em;font-weight:500}header b{color:#2f2340;font-size:1.25em;letter-spacing:-.03em}
h1{font-size:2.1em;line-height:1.12;letter-spacing:-.03em;font-weight:600;margin:4mm 0 3mm}h2{font-size:1.15em;font-weight:600;color:${c};margin:4.5mm 0 1.5mm}p{margin:0 0 2mm}b{font-weight:600}
table{width:100%;border-collapse:collapse;margin:2mm 0 3.5mm;font-size:.96em}td,th{text-align:left;padding:1.25mm 2.4mm;border-bottom:.25mm solid #d5cede;vertical-align:top;font-weight:350}thead th{background:${s};color:${c};font-weight:600}tbody th{font-weight:600}
.o{background:${s};border-radius:3mm;padding:2.6mm 3.6mm}.o>b:first-child{color:${c}}ul{list-style:none}li{padding:1.1mm 0;border-bottom:.25mm solid #e2dce9}li span{color:#5e5070}.q{margin:0 0 2.2mm}.q span{white-space:nowrap;margin-right:6mm}.q i{display:inline-block;width:3mm;height:3mm;border:.3mm solid ${c};border-radius:.7mm;margin-right:1.6mm;vertical-align:-.3mm}
.r{font-size:.86em;color:#5e5070;border-top:.25mm dashed #b9b1c6;padding-top:2mm;margin-top:3mm}footer{position:absolute;left:16mm;right:16mm;bottom:8mm;display:flex;justify-content:space-between;font-size:8pt;color:#5e5070}</style>
<main><div id="c"><header><b>déclic</b><span>Espagnol, les bases · ${esc(x.etape)} · leçon ${n + 1}</span></header><h1>${esc(x.t)}</h1>${nb(x.r.map((p) => `<p>${R(p)}</p>`).join(''))}
<table>${x.tb.h.some(Boolean) ? `<thead><tr>${x.tb.h.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${x.tb.l.map((l) => `<tr>${l.map((d, j) => (j ? `<td>${esc(d)}</td>` : `<th>${esc(d)}</th>`)).join('')}</tr>`).join('')}</tbody></table>
<p class="o"><b>¡Ojo!</b> ${nb(R(x.ojo))}</p><h2>Des phrases à réutiliser</h2><ul>${x.ex.map(([e, f]) => `<li><b>${esc(e)}</b><br><span>${nb(esc(f))}</span></li>`).join('')}</ul>
<h2>À toi</h2>${x.qs.map((q, i) => `<div class="q"><b>${i + 1}.</b> ${nb(esc(q[0]))}<br>${ordre(q).map((o) => `<span><i></i>${esc(o)}</span> `).join('')}</div>`).join('')}
<p class="r"><b>Réponses, à cacher :</b> ${nb(x.qs.map((q, i) => `${i + 1}. <b>${esc(q[1])}</b> ${esc(q[3])}`).join(' '))}</p></div><footer><span>Déclic 2026</span><span>ESPAGNOL-B${String(n + 1).padStart(2, '0')}</span></footer></main></html>`; };
fs.mkdirSync('fiches/espagnol', { recursive: true }); const b = await chromium.launch(), p = await b.newPage();
for (const [n, x] of L.entries()) {
  await p.setContent(page(x, n)); await p.evaluate(() => document.fonts.ready);
  const z = await p.evaluate(() => { const c = document.querySelector('#c'), max = document.querySelector('main').clientHeight - 100; let t = 11.6; const bas = () => c.getBoundingClientRect().bottom; do { t -= .1; document.body.style.setProperty('--z', t + 'pt'); } while (bas() > max + 10 && t > 8.5); return [t.toFixed(1), Math.round(bas()), max]; });
  if (+z[0] < 9.5) console.log('petit texte :', x.id, z.join(' ')); await p.pdf({ path: fichePdf(x), printBackground: true, preferCSSPageSize: true });
}
await b.close(); console.log(L.length, 'fiches');
