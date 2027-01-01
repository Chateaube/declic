// Contrôle des écrans de DÉCLIC avec un faux serveur et des élèves inventés : node tests/ecrans.cjs
// (demande Playwright). CAPTURES=dossier pour enregistrer des images.
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '..'), T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; try { const b = fs.readFileSync(path.join(R, path.normalize(p))); r.writeHead(200, { 'content-type': T[path.extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } });

// Faux client Supabase : role ('' = visiteur), classe, accès (declic_moi répond ou non), sql (avis et accès installés)
const faux = ({ role, classe = '', acces = true, sql = true }) => `const U={id:'u1',email:'x'};let ses=${role ? '{user:U}' : 'null'};const votes={},coches={};window.APPELS=[];
const ch=(d)=>{const o={};['select','order','eq','limit','upsert','insert','update','delete','single'].forEach(k=>o[k]=()=>o);o.range=()=>o;o.then=(f)=>Promise.resolve({data:d,error:null}).then(f);return o;};
const L=[{id:'e2',prenom:'Sacha',nom:'Exemple',classe:'2de'},{id:'e3',prenom:'Lou',nom:'Modele',classe:'2de'},{id:'e4',prenom:'Noa',nom:'Fictif',classe:''}];
export const createClient=()=>({auth:{getSession:async()=>({data:{session:ses}}),onAuthStateChange(){},signOut:async()=>{ses=null;window.SORTIE=true;return{}},signInWithPassword:async()=>({data:{}})},from:()=>ch([]),
rpc:async(n,a)=>{window.APPELS.push([n,a]);if(/avis|acces/.test(n)&&!${sql})return{data:null,error:{code:'PGRST202',message:'Could not find the function'}};
if(n==='declic_moi')return{data:${acces}?{prenom:'Camille',nom:'Essai',classe:${JSON.stringify(classe)},role:'${role}'}:null};
if(n==='declic_eleves')return{data:[{id:'e1',prenom:'Camille',nom:'Essai',classe:'1re STMG'}]};
if(n==='declic_avis_moi')return{data:{...votes}};if(n==='declic_avis_donner'){votes[a.p_page]=a.p_avis;return{data:true};}
if(n==='declic_avis_resume')return{data:[{page:'chapitre:ec1-intro:cours',utile:7,long:1,difficile:0,ennuyeux:0},{page:'jeux:gargote',utile:1,long:0,difficile:0,ennuyeux:0}]};
if(n==='declic_acces_liste')return{data:L.map((e)=>({...e,autorise:!!coches[e.id]}))};if(n==='declic_acces_donner'){coches[a.p_eleve]=a.p_ok;return{data:a.p_ok};}
return{data:1,error:null};}});`;

const bilan = []; const verifie = (qui, quoi, ok) => { if (!ok) bilan.push(`${qui} : ${quoi}`); };
async function profil(b, nom, opts, mobile, suite) {
  const c = await b.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1200, height: 900 } });
  await c.route(/^https?:\/\/(?!localhost)/, (r) => (r.request().url().includes('supabase-js') ? r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'text/javascript', body: faux(opts) }) : r.abort()));
  const p = await c.newPage(); p.setDefaultTimeout(8000);
  p.on('pageerror', (e) => bilan.push(`${nom} : erreur ${e.message}`));
  const x = {
    p, ok: (quoi, v) => verifie(nom, quoi, v),
    va: async (h) => { await p.goto(`${BASE}/#${h}`); await p.waitForFunction(() => !document.querySelector('#boot, #main .loading')); await p.waitForTimeout(process.env.CI ? 700 : 250); const large = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); verifie(nom, `#${h} déborde de ${large}px`, large <= 2);
      // texte écrasé ou qui dépasse de son lien : il se superpose à la suite
      const serre = await p.evaluate(() => [...document.querySelectorAll('#main a:not(.cah), #main p, #main li')].filter((e) => e.offsetParent && e.innerText.trim().length > 12 && getComputedStyle(e).display !== 'inline' && (e.clientWidth < 40 || (e.matches('a') && e.scrollHeight > e.clientHeight + 8))).map((e) => e.innerText.slice(0, 40)).slice(0, 3)); verifie(nom, `#${h} texte qui se chevauche : ${serre}`, !serre.length);
      return (await p.locator('main').innerText()).replace(/\s+/g, ' '); },
    avis: () => p.locator('#avis').isVisible(),
    photo: async (n) => { if (process.env.CAPTURES) await p.screenshot({ path: path.join(process.env.CAPTURES, `${n}.png`) }); },
  };
  try { await suite(x); } catch (e) { bilan.push(`${nom} : ${e.message.split('\n')[0]}`); }
  await c.close();
}
let BASE = '';
(async () => {
  await new Promise((f) => { srv.listen(0, f); }); BASE = `http://localhost:${srv.address().port}`;
  const b = await chromium.launch();
  await Promise.all([
    profil(b, 'visiteur', { role: '' }, true, async ({ p, va, ok, avis, photo }) => {
      await va('accueil'); ok('icône du site', await p.evaluate(async () => (await Promise.all([...document.querySelectorAll('link[rel*=icon],link[rel=manifest]')].map((l) => fetch(l.href).then((r) => r.ok)))).every(Boolean) && document.querySelectorAll('link[rel*=icon]').length > 2));
      ok('accueil vide', (await va('accueil')).length > 200);
      for (const h of ['matieres', 'chapitre-msgn-besoins--bac', 'suivi', 'acces', 'dossiers']) ok(`#${h} ouvert sans compte`, /réservé/i.test(await va(h)));
      await p.setViewportSize({ width: 1400, height: 900 }); await va('accueil'); await va('connexion'); await photo('connexion'); await va('dossiers'); await p.setViewportSize({ width: 390, height: 844 });
      ok('connexion', /identifiant/i.test(await va('connexion'))); ok('avis sans compte', !await avis());
    }),
    profil(b, 'élève de 1re STMG', { role: 'eleve', classe: '1re STMG' }, true, async ({ p, va, ok, avis, photo }) => {
      ok('livre d\'espagnol', /Las bases/.test(await va('espagnol--bases')) && await p.locator('.lv-p').count() === 1); await p.locator('[data-lv="1"]').click(); ok('sommaire du livre', /Trente leçons/.test(await p.locator('main').innerText()));
      ok('fiches et sons du livre', await p.evaluate(async () => { const m = await import('./js/content/espagnol-bases.js'), u = [...m.LECONS_BASES.map(m.fichePdf), ...m.SONS.map(([f]) => `audio/es/${f}.mp3`)]; return (await Promise.all(u.map((x) => fetch(x).then((y) => y.ok)))).every(Boolean); }));
      await va('espagnol--bases--gustar'); ok('leçon ouverte par son adresse', /me gusta/i.test(await p.locator('.lv-p h3').innerText())); await p.locator('[data-lv="1"]').click(); await p.locator('.lv-r [data-j="0"]').first().click(); ok('réponse juste', await p.locator('.lv-r .ok').count() === 1);
      await va('methode'); await p.locator('#meL .lv-p').first().waitFor({ timeout: 9000 }).catch(() => {}); ok('livre des méthodes', await p.locator('#meL .lv-p').count() > 0); await p.locator('#meL [data-lv="1"]').click(); ok('sommaire des méthodes', /Comprendre la consigne/.test(await p.locator('#meL').innerText())); await p.locator('#meL a[data-va]').first().click(); ok('fiche ouverte dans le livre', /Entoure le verbe/.test(await p.locator('#meL').innerText()));
      ok('PDF et photos en place', await p.evaluate(async () => { const { FM } = await import('./js/content/fiches-methode.js'), { pdfMethode } = await import('./js/livre-methode.js'), { PHOTOS } = await import('./js/content/photos.js'); return (await Promise.all([...FM.map((f) => pdfMethode(f.id)), ...Object.keys(PHOTOS).map((k) => `img/photos/${k}.webp`)].map((u) => fetch(u).then((x) => x.ok)))).every(Boolean); }));
      ok('œuvres de français', /Cahier de Douai/.test(await va('oeuvres')) && await p.locator('.oe').count() === 12); ok('fiche d\'une œuvre', /Trois passages à connaître/.test(await va('oeuvres--corneille'))); await va('oeuvres--musset'); await p.locator('[data-ong=c]').click(); await p.locator('[data-poeme="3"]').click(); ok('scène de théâtre expliquée', /Elle est morte/.test(await p.locator('main').innerText()) && !/poème/i.test(await p.locator('main').innerText()));
      await va('oeuvres--fontenelle'); await p.locator('[data-ong=f]').click(); ok('prolongements d\'une œuvre', /Micromégas/.test(await p.locator('main').innerText()) && await p.locator('.oe-pr:visible').count() === 8);
      ok('dossier d\'une œuvre', /Sa vie en dates/.test(await va('oeuvres--rimbaud'))); await p.locator('[data-ong=c]').click(); ok('poème expliqué', /trou de verdure/.test(await p.locator('main').innerText()) && !/Sa vie en dates/.test(await p.locator('main').innerText())); await p.locator('[data-ong=d]').click(); ok('écrit de l\'œuvre', /par-dessus le toit/.test(await p.locator('main').innerText())); await p.locator('[data-ong=e]').click(); await p.locator('[data-oq="0"] [data-j="0"]').click(); ok('quiz de l\'œuvre', await p.locator('[data-oq] .ok').count() === 1); await va('oeuvres--musset');
      ok('sons des lectures en place', await p.evaluate(async () => { const I = await fetch('audio/index.json').then((r) => r.json()), { texteDe, cleDe, cibleDe } = await import('./js/lecture.js'); return [...document.querySelectorAll('[data-lire]')].every((b) => I[cleDe('fr', texteDe(cibleDe(b)).t)]); }));
      await p.locator('[data-lire]').nth(1).click(); await p.waitForTimeout(700); ok('phrase colorée pendant la lecture', await p.evaluate(() => CSS.highlights.has('lu-phrase')) && await p.locator('.lu-b').count() === 1); await p.locator('.lu-b [data-b=x]').click(); ok('lecture arrêtée', await p.evaluate(() => !CSS.highlights.has('lu-phrase')) && await p.locator('.lu-b').count() === 0);
      ok('accueil', /Tu bloques où/.test(await va('accueil')) && await p.locator('.ev a.cah').count() > 5 && await p.locator('#jourC .gls-c').count() === 1);
      ok('matières', /Management/.test(await va('matieres')));
      ok('trois groupes de cahiers', await p.locator('.etag .etag-g').count() === 3);
      const sansEmoji = async (h) => ok(`emoji ou code visible sur #${h}`, !/\$\{|[\u{1F000}-\u{1FAFF}]/u.test(await va(h)));
      for (const h of ['jeux', 'methode', 'jeux--sur', 'jeux--calcul', 'chapitre-ec1-intro--quiz', 'chapitre-ec1-intro--cours']) await sansEmoji(h);
      await va('jeux'); ok('jeux en cahiers', await p.locator('.etag a.cah').count() > 8); ok('image en relief', await p.locator('.cah img').first().evaluate((i) => i.decode().then(() => i.naturalWidth > 0, () => false)));
      await va('matieres'); await p.locator('a.cah').first().click(); await p.locator('.mat-t').waitFor();
      ok('cas réel de SGN', /Cas réel : Airbus/.test(await va('chapitre-sgn1-outils--cours')));
      ok('cours', (await va('chapitre-ec1-intro--cours')).length > 500); ok('question absente sous un cours', await avis());
      await p.locator('#avis [data-a=utile]').click(); await p.locator('#avis [data-a=utile][aria-pressed=true]').waitFor();
      await va('chapitre-ec1-intro--quiz'); ok('question absente sous un quiz', await avis());
      await va('jeux--gargote'); ok('question pendant le jeu', !await avis());
      for (let k = 0; k < 90 && !await p.locator('.jx-fin').count(); k += 1) { const x = p.locator('.jx-o button:not(:disabled), .jx-ret .jx-btn, .jx-intro .jx-btn'); if (await x.count()) await x.first().click({ timeout: 1500 }).catch(() => {}); await p.waitForTimeout(80); }
      ok('question absente à la fin du jeu', await avis());
      await va('espace'); ok('suivi ouvert à un élève', !/Suivi des élèves/.test(await va('suivi'))); ok('accès ouvert à un élève', !/Accès à DÉCLIC/.test(await va('acces')));
    }),
    profil(b, 'élève de Tle STMG', { role: 'eleve', classe: 'Tle STMG' }, true, async ({ p, va, ok, photo }) => {
      ok('cas réel', /Cas réel/.test(await va('chapitre-mercatique-virale--cours'))); ok('lien du cas gardé', await p.locator('.cas a[data-garde]').count() === 1); await photo('cas');
      await p.locator('.gls [data-v="1"]').click(); await p.locator('.gls-c.ok, .gls-c.ko').waitFor();
    }),
    ...['3e', '2de'].map((classe) => profil(b, `élève de ${classe} (brevet)`, { role: 'eleve', classe }, true, async ({ va, ok, photo }) => {
      for (const h of ['accueil', 'matieres', 'chapitre-ec1-intro', 'philo', 'jeux']) ok(`#${h} montre des cours du bac`, /espace brevet/.test(await va(h)));
      ok('bases d\'espagnol pour la 2de seulement', /Tourne les pages/.test(await va('espagnol--bases')) === (classe === '2de')); await va('accueil');
      await photo(`brevet-${classe}`); ok('mon espace', !/Classe affichée|espace brevet/.test(await va('espace')));
    })),
    profil(b, 'classe sans accès', { role: 'eleve', classe: '6e', acces: false }, true, async ({ p, va, ok }) => {
      ok('page ouverte', /réservé/i.test(await va('matieres'))); ok('session non refermée', await p.evaluate(() => window.SORTIE === true));
    }),
    profil(b, 'Direction', { role: 'direction' }, false, async ({ p, va, ok, avis, photo }) => {
      for (const [h, t] of [['suivi', 'Suivi des élèves'], ['maitrise', 'aîtrise'], ['temps', 'Temps'], ['avis', 'Ce qui plaît'], ['matieres', 'Tes cahiers']]) ok(`#${h}`, (await va(h)).includes(t));
      await va('chapitre-ec1-intro--cours'); ok('question posée à la Direction', !await avis());
      await va('matieres'); await p.locator('#modeBtn').click(); ok('choix du thème', await p.locator('.look-pop [data-t]').count() === 4 && !/Sobre/i.test(await p.locator('.look-pop').innerText())); await p.locator('.look-pop [data-t=dark]').click(); ok('thème sombre', await p.evaluate(() => document.documentElement.dataset.theme === 'dark')); await p.locator('.look-pop [data-t=auto]').click(); await p.locator('h1').first().click();
      // Un objet = un écran ; la carte mentale est cachée au départ
      await p.setViewportSize({ width: 1366, height: 700 }); await va('chapitre-svt-genetique--schema');
      for (const t of ["L'ADN en 3D", 'La méiose pas à pas']) { await p.getByRole('button', { name: t }).click(); const bas = await p.evaluate(() => document.querySelector('#obD .ix').getBoundingClientRect().bottom); ok(`${t} dépasse l'écran (${Math.round(bas)} px)`, bas < 760); }
      // Leçon : le bouton Essentiel / Complet ferme et ouvre les détails ; les sources ne se cliquent pas
      await va('chapitre-pc1-lentilles--cours'); await p.locator('.det').nth(2).waitFor({ state: 'attached', timeout: 9000 }).catch(() => {}); ok('leçon complète', await p.locator('.det[open]').count() === 3); await p.locator('[data-lon=e]').click(); ok('leçon essentielle', await p.locator('.det[open]').count() === 0); await p.locator('[data-lon=c]').click();
      await va('sources'); ok('lien dans les sources', await p.locator('main a').count() === 0);
      await va('chapitre-droit-contrat--carte'); ok('carte cachée au départ', await p.locator('.cm-b[aria-expanded=true]').count() === 0); await p.locator('.cm-b').first().click(); ok('branche gardée ouverte', await p.locator('.cm-b[aria-expanded=true]').count() === 1); await p.locator('#cmT').click(); ok('tout afficher', await p.locator('.cm-b[aria-expanded=false]').count() === 0); await p.setViewportSize({ width: 1200, height: 900 });
      // Fiches : contraste des boutons choisis, impression en 2 pages au plus, nom de fichier propre à la fiche
      ok('fiches', /Repères.*Fiches de cours.*Méthodes/.test(await va('fiches')));
      ok('bouton choisi illisible', await p.locator('.jh-p [aria-pressed=true]').first().evaluate((x) => { const c = getComputedStyle(x); return c.backgroundColor !== c.color && !/^rgba\(255, 255, 255/.test(c.backgroundColor); }));
      await p.evaluate(() => { window.print = () => { window.NOM = document.title; dispatchEvent(new Event('beforeprint')); }; });
      for (const [h, n] of [['fiche-dr1-personne', 'DECLIC_1STMG-DROIT-C06_'], ['fiche-dr1-personne--schema', 'DECLIC_1STMG-DROIT-C06-S_'], ['repere-suites--maths1', 'DECLIC_1STMG-MATHS-R'], ['fiches-methode--grammaire', 'DECLIC_1RE-FRANCAIS-R'], ['fiches-methode--relative-completive', 'DECLIC_1RE-'], ['fiches-methode--phrase-complexe', 'DECLIC_1RE-'], ['fiches-methode--negation', 'DECLIC_1RE-'], ['fiches-methode--valeurs-temps', 'DECLIC_1RE-'], ['fiches-methode--mots-analyse', 'DECLIC_1RE-']]) {
        await va(h); await p.locator('#pr').click(); const [nom, k] = await p.evaluate(() => [window.NOM, document.querySelectorAll('#tirage .a4').length]); ok(`${h} : ${nom}, ${k} pages`, nom.startsWith(n) && k > 0 && k < 3); await p.evaluate(() => dispatchEvent(new Event('afterprint'))); await p.waitForTimeout(900);
      }
      await va('chapitre-dr1-personne--cours'); ok('onglet Vidéos vide', !await p.locator('.tabs a[href$=videos]').count()); ok('vidéos conseillées', /Lumni/.test(await va('methode--videos'))); await va('chapitre-ec1-intro--cours');
      // Vue élève : on voit la classe choisie, et rien ne part vers la base
      await p.evaluate(() => { window.APPELS.length = 0; }); await p.locator('#vueBtn').click(); await p.locator('#vue').waitFor(); await p.waitForTimeout(400);
      ok('vue élève : page gardée', (await p.locator('main').innerText()).length > 500 && await p.locator('.nav-suivi').isHidden());
      await p.locator('#vueC').selectOption('1re générale'); await p.waitForTimeout(400); ok('vue élève : matière fermée', /pas ouverte à ta classe/.test(await p.locator('main').innerText()));
      await p.locator('#vueC').selectOption('Tle STMG'); await p.evaluate(() => { location.hash = 'chapitre-ec1-intro--quiz'; }); await p.waitForTimeout(700);
      await p.locator('#avis [data-a=utile]').click(); await p.waitForTimeout(300);
      await p.evaluate(() => { location.hash = 'suivi'; }); await p.waitForTimeout(400); ok('vue élève : suivi fermé', !/Suivi des élèves/.test(await p.locator('main').innerText()));
      ok('vue élève : rien envoyé', await p.evaluate(() => !window.APPELS.length));
      await p.reload(); await p.locator('#vue').waitFor(); await photo('vue-eleve'); await p.locator('#vueX').click(); await p.getByText('Suivi des élèves').first().waitFor(); ok('vue élève quittée', !await p.locator('#vue').count());
      ok('page accès', /Élèves de 2de.*Classe pas encore connue/.test(await va('acces')));
      await p.locator('.sv-c').first().check(); await p.getByText('1 élève avec accès sur 3').waitFor(); await photo('acces');
      ok('coche non envoyée', await p.evaluate(() => window.APPELS.some(([n, a]) => n === 'declic_acces_donner' && a.p_ok === true)));
    }),
    profil(b, 'Direction, SQL absent', { role: 'direction', sql: false }, true, async ({ va, ok }) => {
      ok('avis', /declic-avis\.sql/.test(await va('avis'))); ok('accès', /declic-acces\.sql/.test(await va('acces')));
    }),
  ]);
  await b.close(); srv.close();
  console.log(bilan.length ? `${bilan.length} problème(s) :\n- ${bilan.join('\n- ')}` : 'Aucun problème.'); process.exit(bilan.length ? 1 : 0);
})();
