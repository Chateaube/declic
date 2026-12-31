// Relève les textes des boutons « Écouter », tels qu'ils s'affichent, pour tools/voix.py. Demande Playwright.
// node tools/voix-textes.cjs sortie.json etlv--1re-1 espagnol--1re-3 chapitre-ec1-intro--cours …   (ou « tout » pour toutes les leçons)
const fs = require('fs'), path = require('path'), R = path.resolve(__dirname, '..'), src = fs.readFileSync(path.join(R, 'tests/ecrans.cjs'), 'utf8');
const { srv, faux, chromium } = new Function('require', '__dirname', src.slice(0, src.indexOf('const bilan = []')) + ';return { srv, faux, chromium };')(require, path.join(R, 'tests'));
(async () => {
  await new Promise((f) => { srv.listen(0, f); }); const B = `http://localhost:${srv.address().port}`, b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
  await p.route(/^https?:\/\/(?!localhost)/, (r) => (r.request().url().includes('supabase-js') ? r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'text/javascript', body: faux({ role: 'direction' }) }) : r.abort()));
  let [out, ...pages] = process.argv.slice(2); if (pages[0] === 'tout') pages = Object.keys((await import(path.join(R, 'js/content/catalogue.js'))).META).map((id) => `chapitre-${id}--cours`);
  // FILIERE=generale1 : relever une page telle que la voit une autre voie (parties propres à une voie)
  if (process.env.FILIERE) await p.addInitScript((f) => localStorage.setItem('declic:filiere', JSON.stringify(f)), process.env.FILIERE);
  const M = new Map(); await p.goto(`${B}/#accueil`); await p.waitForTimeout(800);
  for (const h of pages) {
    await p.evaluate((x) => { document.querySelector('#main').innerHTML = ''; location.hash = x; }, h); await p.waitForSelector('#main [data-lire]', { timeout: 6000 }).catch(() => {}); await p.waitForTimeout(250);
    const L = await p.evaluate(async () => { const { texteDe, cleDe, phrasesDe, cibleDe } = await import('./js/lecture.js'); document.querySelectorAll('#main details').forEach((d) => { d.open = true; }); const S = []; const met = (z, lang) => { if (!z) return; const { t, pos } = texteDe(z); if (t.length < 2) return;
      // e : exposants et indices de la page [début, fin, 1 ou -1], pour ne pas lire « 10³ » comme « 103 »
      const e = []; pos.forEach((q, i) => { const n = q && q[0].parentElement?.closest('sup,sub'); if (!n) return; const v = n.tagName === 'SUP' ? 1 : -1, d = e.at(-1); if (d && d[1] === i && d[2] === v && d.n === n) d[1] = i + 1; else { const x = [i, i + 1, v]; x.n = n; e.push(x); } });
      S.push({ lang, k: cleDe(lang, t), t, p: phrasesDe(t), ...(e.length ? { e: e.map((x) => [x[0], x[1], x[2]]) } : {}) }); };
      document.querySelectorAll('#main [data-lire]').forEach((b) => { met(cibleDe(b), b.dataset.lire); const d = b.closest('.lesson')?.querySelector('.det > div'); if (d) met(d, 'fr'); }); return S; });
    L.forEach((x) => M.set(x.k, { ...x, page: h })); if (!L.length) console.log('rien sur', h);
  }
  fs.writeFileSync(out, JSON.stringify([...M.values()])); await b.close(); srv.close(); const n = [...M.values()].reduce((a, x) => a + x.t.length, 0); console.log(M.size, 'textes,', n, 'signes, environ', Math.round(n / 15 / 60), 'minutes');
})();
