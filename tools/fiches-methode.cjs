// Fabrique le PDF de chaque fiche méthode (fiches/methode/) à partir de la page du site. À relancer si une fiche change. Demande Playwright.
// NODE_PATH=$(npm root -g) node tools/fiches-methode.cjs [identifiant…]
const fs = require('fs'), path = require('path'), R = path.resolve(__dirname, '..'), src = fs.readFileSync(path.join(R, 'tests/ecrans.cjs'), 'utf8');
const { srv, faux, chromium } = new Function('require', '__dirname', src.slice(0, src.indexOf('const bilan = []')) + ';return { srv, faux, chromium };')(require, path.join(R, 'tests'));
(async () => {
  await new Promise((f) => { srv.listen(0, f); }); const B = `http://localhost:${srv.address().port}`, b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
  await p.route(/^https?:\/\/(?!localhost)/, (r) => (r.request().url().includes('supabase-js') ? r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'text/javascript', body: faux({ role: 'direction' }) }) : process.env.LEXEND && /woff2/.test(r.request().url()) ? r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(process.env.LEXEND) }) : r.abort()));
  const { FM } = await import(path.join(R, 'js/content/fiches-methode.js')); const T = process.argv.slice(2), L = FM.map((f) => f.id).filter((x) => !T.length || T.includes(x));
  fs.mkdirSync(path.join(R, 'fiches/methode'), { recursive: true }); await p.goto(`${B}/#accueil`); await p.waitForTimeout(800);
  if (process.env.LEXEND) await p.addStyleTag({ content: `@font-face{font-family:Lexend;font-weight:100 900;src:url(data:font/woff2;base64,${fs.readFileSync(process.env.LEXEND).toString('base64')})}` });
  for (const id of L) { await p.evaluate((x) => { document.querySelector('#main').innerHTML = ''; location.hash = x; }, `fiches-methode--${id}`); await p.waitForSelector('.fi'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    const f = path.join(R, `fiches/methode/declic-methode-${id}.pdf`), d = await p.pdf({ path: f, preferCSSPageSize: true, printBackground: true }), n = (d.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length; if (n > 2) console.log(id, n, 'pages'); await p.waitForTimeout(850); }
  await b.close(); srv.close(); console.log(L.length, 'fiches');
})();
