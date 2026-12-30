// Met en page toutes les fiches comme à l'impression : 2 pages au plus, nom de fichier unique.
// node tools/verif-fiches.mjs   (demande Playwright et un Chromium)
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const RAC = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const f = path.join(RAC, decodeURIComponent(q.url.split('?')[0])); if (q.url === '/essai') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/css/styles.css><link rel=stylesheet href=/css/cahier.css><main id=main></main>'); } try { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); } catch { r.end(); } }).listen(0);
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox'] } : {}), p = await b.newPage({ viewport: { width: 1200, height: 900 } });
if (process.env.POLICE) { const l = fs.readFileSync(process.env.POLICE).toString('base64'); await p.route(/googleapis/, (r) => r.abort()); p.once('load', () => {}); globalThis.css = `@font-face{font-family:Lexend;font-weight:100 900;src:url(data:font/woff2;base64,${l})}`; }
await p.goto(`http://localhost:${srv.address().port}/essai`); if (globalThis.css) await p.addStyleTag({ content: globalThis.css });
const R = await p.evaluate(async () => {
  const [{ META }, { SUBJECTS }, F, U, { REPERES }] = await Promise.all(['content/catalogue.js', 'content/subjects.js', 'fiche.js', 'feuille.js', 'content/reperes.js'].map((x) => import('/js/' + x)));
  await document.fonts.load('600 16px Lexend'); const C = {};
  for (const f of new Set(Object.values(META).map((m) => m.file))) for (const v of Object.values(await import('/js/content/' + f))) for (const c of [v, ...(v && typeof v === 'object' ? Object.values(v) : [])]) if (c?.id && c.sections && META[c.id]) C[c.id] = c;
  const out = [], noms = new Set(), main = document.querySelector('#main'), stat = {}, vus = new Set();
  const essai = (html, nom) => { if (!html) return; main.innerHTML = html; const a = main.firstElementChild, n = U.monter(), z = +document.querySelector('#tirage').style.getPropertyValue('--z'), f = U.nomFichier(a.dataset.fiche, a.dataset.titre); stat[n + 'p ' + z] = (stat[n + 'p ' + z] || 0) + 1; if (n > 2 || n < 1) out.push(`${nom} : ${n} pages`); if (noms.has(f)) out.push(`${nom} : nom déjà pris ${f}`); noms.add(f); if (/undefined|NaN/.test(main.innerText)) out.push(nom + ' : undefined'); };
  for (const s of SUBJECTS) { for (const x of s.chapitres) { const c = C[x.id]; if (!c || vus.has(x.id)) continue; vus.add(x.id); essai(F.ficheHtml(c, s, 'Tle'), x.id); essai(F.ficheSchema(c, s, 'Tle'), x.id + ' schéma'); essai(F.ficheMots(c, s, 'Tle'), x.id + ' mots'); } REPERES.filter((r) => r.s.includes(s.id)).forEach((r, i) => essai(U.feuille({ mat: s.id, code: U.codeDe(s, 'R' + i), ou: ['a', 'b', r.th], titre: r.t, corps: U.corpsRepere(r) }), r.id + ' ' + s.id)); }
  return { out, n: noms.size, stat };
});
console.log(R.n, 'fiches', JSON.stringify(R.stat)); R.out.forEach((x) => console.log('-', x)); await b.close(); srv.close(); process.exit(R.out.length ? 1 : 0);
