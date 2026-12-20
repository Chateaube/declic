// =====================================================================
// Fiche de révision interactive : sections numérotées et colorées, cartes
// d'identité, idées directrices, cartes retournables, mini-jeux avec retour
// immédiat, frise, pièges, et quiz final. Construite automatiquement à partir
// du chapitre, enrichie par c.revExtra quand il existe.
// =====================================================================
import { esc, strip, norm, lsGet, lsSet } from './util.js';

const COLS = ['#6c4ce0', '#e4572e', '#2c9a52', '#2e86ab', '#c98a00', '#d64587', '#0f7a7a', '#7a4cc9', '#b0581d', '#3b6fd0', '#5b8c2a'];
const BRAVO = ['Bien vu ! 🎯', 'Exact ! 👏', 'Bravo !', 'Tu gères ! 💪', 'Parfait !', 'Oui ! 🙌', 'Excellent !'];
const bravo = () => BRAVO[Math.floor(Math.random() * BRAVO.length)];
const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const words = (s) => new Set(norm(strip(s)).split(/[^a-z0-9]+/).filter((w) => w.length > 3));
const overlap = (A, B) => { let n = 0; A.forEach((w) => { if (B.has(w)) n++; }); return n; };
const bestSection = (secW, txt) => { const W = words(txt); let best = 0, bs = -1; secW.forEach((S, i) => { const o = overlap(W, S); if (o > bs) { bs = o; best = i; } }); return best; };

// Construit la fiche à partir des données du chapitre
export function buildRev(c) {
  const X = c.revExtra || {};
  const secW = c.sections.map((s) => words(s.t + ' ' + s.html + ' ' + (s.autrement || '')));
  const S = c.sections.map((s, i) => {
    const def = (s.html.match(/<p class="def">([\s\S]*?)<\/p>/) || [])[1];
    const lis = [...s.html.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1]).filter((x) => strip(x).length < 260).slice(0, 7);
    const table = (s.html.match(/<div class="tbl">[\s\S]*?<\/table><\/div>/) || [])[0] || '';
    const steps = (s.html.match(/<div class="steps[^"]*">[\s\S]*?<\/div><\/div>/) || [])[0] || '';
    return { t: s.t, idee: def || '', points: lis, table, steps, enClair: s.autrement || '', cartes: [], pieges: [], jeux: [], col: COLS[i % COLS.length] };
  });
  // Définitions : la carte d'identité et les cartes retournables de chaque section
  c.defs.forEach(([t, d]) => { const i = bestSection(secW, t + ' ' + t + ' ' + d); S[i].cartes.push([t, d]); });
  S.forEach((s) => { if (s.cartes.length) s.id = s.cartes.shift(); });
  (c.fiche?.pieges || []).forEach((p) => S[bestSection(secW, p)].pieges.push(p));
  // Vrai ou faux à partir des questions du quiz
  const vf = S.map(() => []);
  c.quiz.forEach((q) => {
    const i = bestSection(secW, q.q + ' ' + q.o[q.a] + ' ' + (q.n || ''));
    const wrong = q.o.map((_, k) => k).filter((k) => k !== q.a);
    const stem = q.q.replace(/[…?]\s*$/, '').replace(/\.\.\.$/, '');
    const fill = (o) => (/…|\.\.\.$/.test(q.q) ? `${stem} ${o.charAt(0).toLowerCase() + o.slice(1)}` : `${stem} ? → ${o}`);
    if (Math.random() < 0.5 || !wrong.length) vf[i].push([fill(q.o[q.a]), true, q.e]);
    else vf[i].push([fill(q.o[wrong[0]]), false, `Non : ${q.o[q.a]}. ${q.e}`]);
  });
  // Jeu de tri (le mini-jeu du chapitre)
  const triIdx = c.game?.kind === 'classify' ? bestSection(secW, c.game.titre + ' ' + c.game.items.map((x) => x[0]).join(' ') + ' ' + c.game.cats.join(' ')) : -1;
  S.forEach((s, i) => {
    const E = (X.sections || {})[i] || {};
    if (E.mnemo) s.mnemo = E.mnemo;
    if (E.piege) s.pieges.unshift(E.piege);
    if (E.idee) s.idee = E.idee;
    if (E.cartes) s.cartes.push(...E.cartes);
    if (E.frise) s.frise = E.frise;
    // texte à trous à partir des mots en gras de l'idée directrice
    const bolds = [...(s.idee || '').matchAll(/<b>([^<]{2,40})<\/b>/g)].map((m) => m[1]);
    if (E.trous) s.jeux.push({ type: 'trous', ...E.trous });
    else if (bolds.length >= 2) s.jeux.push({ type: 'trous', html: s.idee, mots: [...new Set(bolds)].slice(0, 5) });
    if (s.cartes.length + (s.id ? 1 : 0) >= 3) s.jeux.push({ type: 'assoc', paires: [s.id, ...s.cartes].filter(Boolean).slice(0, 4) });
    if (E.intrus) s.jeux.push({ type: 'intrus', items: E.intrus });
    const v = [...(E.vf || []), ...vf[i]].slice(0, 4); if (v.length) s.jeux.push({ type: 'vf', items: v });
    if (i === triIdx) s.jeux.push({ type: 'tri', titre: c.game.titre, cats: c.game.cats, items: c.game.items.slice(0, 6) });
  });
  // Au moins un jeu par section
  const pool = c.quiz.map((q) => [q.q.replace(/[…?]\s*$/, '') + ' : ' + q.o[q.a], true, q.e]);
  S.forEach((s, i) => { if (!s.jeux.length && pool.length) s.jeux.push({ type: 'vf', items: [pool[i % pool.length]] }); });
  return { sous: X.sous || c.mind.map((b) => b.t).join(' · '), legende: X.legende || null, sections: S, retenir: c.fiche?.retenir || '' };
}

// ---------------------------------------------------------------------
// Rendu
// ---------------------------------------------------------------------
export function renderRev(el, c, ctx) {
  const R = buildRev(c), uid = ctx.uid, key = `rev-${uid}-${c.id}`, st = lsGet(key, {}) || {};
  const save = () => lsSet(key, st);
  let gid = 0;
  const G = (g) => `<div class="rv-game" data-g="${gid++}" data-type="${g.type}">${gameHtml(g)}</div>`;
  el.innerHTML = `<div class="rv">
    <header class="rv-head"><span class="pill">Fiche ${ctx.num} · ${esc(ctx.matiere)}</span><h2>Fiche ${ctx.num} – ${esc(c.title)}</h2><p class="rv-sous">${esc(R.sous)}</p>
      ${R.legende ? `<p class="small muted">${esc(R.legende)}</p>` : ''}</header>
    <nav class="rv-nav noprint" aria-label="Sections de la fiche"><div class="rv-bar"><div id="rvBar"></div></div><span class="small" id="rvPct"></span>
      <ol>${R.sections.map((s, i) => `<li><a href="#" data-go="${i}" style="--sc:${s.col}"><span>${i + 1}</span>${esc(s.t)}</a></li>`).join('')}<li><a href="#" data-go="q" style="--sc:#222"><span>★</span>Quiz final</a></li></ol></nav>
    ${R.sections.map((s, i) => `<section class="rv-sec" id="rv${i}" style="--sc:${s.col}">
      <h3><span class="rv-n">${i + 1}</span>${esc(s.t)}</h3>
      ${s.id ? `<div class="rv-id"><span class="rv-lbl">🪪 Carte d'identité</span><b>${esc(s.id[0])}</b><p>${s.id[1]}</p></div>` : ''}
      ${s.idee ? `<div class="rv-idee"><span class="rv-lbl">💡 L'idée clé</span><p>${s.idee}</p></div>` : ''}
      ${s.points.length ? `<ul class="rv-pts">${s.points.map((p) => `<li>${p}</li>`).join('')}</ul>` : ''}
      ${s.steps}${s.table}
      ${s.frise ? `<div class="rv-frise noprint">${s.frise.map(([d, t, x], k) => `<button class="rv-fr" data-k="${k}"><b>${esc(d)}</b><span>${esc(t)}</span></button>`).join('')}</div><p class="rv-frd small"></p>` : ''}
      ${s.enClair ? `<div class="rv-clair"><span class="rv-lbl">🗣️ En clair</span><p>${esc(s.enClair)}</p></div>` : ''}
      ${s.mnemo ? `<div class="rv-mnemo"><span class="rv-lbl">🧠 Pour s'en souvenir</span><p>${s.mnemo}</p></div>` : ''}
      ${s.cartes.length ? `<div class="rv-cards">${s.cartes.map(([q, a]) => `<button class="rv-card"><span class="f">${esc(q)}<small>touche pour retourner</small></span><span class="b">${a}</span></button>`).join('')}</div>` : ''}
      ${s.pieges.map((p) => `<div class="rv-piege"><span class="rv-lbl">⚠️ Piège classique</span><p>${esc(p)}</p></div>`).join('')}
      <div class="rv-games noprint"><p class="rv-lbl">🎮 À toi de jouer</p>${s.jeux.map(G).join('')}</div>
    </section>`).join('')}
    ${R.retenir ? `<div class="rv-retenir"><span class="rv-lbl">⭐ Si tu ne retiens qu'une phrase</span><p>${esc(R.retenir)}</p></div>` : ''}
    <section class="rv-sec noprint" id="rvq" style="--sc:#222"><h3><span class="rv-n">★</span>Quiz final : 20 questions</h3><p>Correction immédiate, score et notions à revoir à la fin.</p><div id="rvQuiz"><button class="btn big" id="rvGo">▶ Lancer le quiz final</button></div></section>
  </div>`;
  // Jeux
  const all = [...el.querySelectorAll('.rv-game')];
  const flat = []; R.sections.forEach((s, i) => s.jeux.forEach((g) => flat.push([i, g])));
  all.forEach((box, k) => bindGame(box, flat[k][1], () => { st['g' + k] = 1; save(); prog(); }));
  // Cartes et frise
  el.querySelectorAll('.rv-card').forEach((b) => b.onclick = () => b.classList.toggle('on'));
  R.sections.forEach((s, i) => { if (!s.frise) return; const sec = el.querySelector('#rv' + i); sec.querySelectorAll('.rv-fr').forEach((b) => b.onclick = () => { sec.querySelectorAll('.rv-fr').forEach((x) => x.classList.toggle('on', x === b)); sec.querySelector('.rv-frd').innerHTML = s.frise[+b.dataset.k][2]; }); });
  // Navigation et progression
  const seen = new Set(Object.keys(st).filter((k) => k.startsWith('s')).map((k) => +k.slice(1)));
  const prog = () => {
    const games = all.length, gd = all.filter((_, k) => st['g' + k]).length, total = R.sections.length + games;
    const p = Math.round(100 * (seen.size + gd) / total); el.querySelector('#rvBar').style.width = p + '%'; el.querySelector('#rvPct').textContent = `${p} % de la fiche parcourue`;
    R.sections.forEach((s, i) => { const ks = flat.map((f, k) => (f[0] === i ? k : -1)).filter((k) => k >= 0); const ok = seen.has(i) && ks.every((k) => st['g' + k]); const a = el.querySelector(`[data-go="${i}"]`); if (a) a.classList.toggle('ok', ok); });
    if (p >= 100) ctx.onDone();
  };
  el.querySelectorAll('[data-go]').forEach((a) => a.onclick = (e) => { e.preventDefault(); const t = el.querySelector(a.dataset.go === 'q' ? '#rvq' : '#rv' + a.dataset.go); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  try {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const i = +e.target.id.slice(2); if (!seen.has(i)) { seen.add(i); st['s' + i] = 1; save(); prog(); } } }), { threshold: 0.35 });
    el.querySelectorAll('.rv-sec[id^="rv"]:not(#rvq)').forEach((s) => io.observe(s));
  } catch (e) { /* ancien navigateur */ }
  prog();
  el.querySelector('#rvGo').onclick = () => ctx.finalQuiz(el.querySelector('#rvQuiz'));
}

function gameHtml(g) {
  if (g.type === 'vf') return `<p class="rv-gt">Vrai ou faux ?</p>${g.items.map(([a], k) => `<div class="rv-vf" data-k="${k}"><p>${esc(a)}</p><div class="row-btns"><button class="btn ghost small" data-v="1">Vrai</button><button class="btn ghost small" data-v="0">Faux</button></div><p class="rv-fb small"></p></div>`).join('')}`;
  if (g.type === 'assoc') { const L = g.paires.map((p, i) => [i, p[0]]), Rr = mix(g.paires.map((p, i) => [i, strip(p[1])])); return `<p class="rv-gt">Associe chaque mot à sa définition : touche un mot, puis sa définition.</p><div class="rv-assoc"><div>${L.map(([i, t]) => `<button class="rv-a" data-l="${i}">${esc(t)}</button>`).join('')}</div><div>${Rr.map(([i, t]) => `<button class="rv-a r" data-r="${i}">${esc(t)}</button>`).join('')}</div></div><p class="rv-fb small"></p>`; }
  if (g.type === 'trous') { let n = 0; const opts = mix(g.mots); const html = g.html.replace(/<b>([^<]{2,40})<\/b>/g, (m, w) => (g.mots.includes(w) ? `<select data-w="${esc(w)}" aria-label="mot manquant ${++n}"><option value="">…</option>${opts.map((o) => `<option>${esc(o)}</option>`).join('')}</select>` : m)); return `<p class="rv-gt">Complète le texte à trous.</p><p class="rv-trous">${html}</p><p class="rv-fb small"></p>`; }
  if (g.type === 'intrus') return `<p class="rv-gt">Trouve l'intrus.</p>${g.items.map(([opts], k) => `<div class="rv-in" data-k="${k}"><div class="row-btns">${opts.map((o, j) => `<button class="btn ghost small" data-j="${j}">${esc(o)}</button>`).join('')}</div><p class="rv-fb small"></p></div>`).join('')}`;
  if (g.type === 'tri') return `<p class="rv-gt">${esc(g.titre)} : range chaque élément.</p>${g.items.map(([t], k) => `<div class="rv-tri" data-k="${k}"><p>${esc(t)}</p><div class="row-btns">${g.cats.map((cat, j) => `<button class="btn ghost small" data-j="${j}">${esc(cat)}</button>`).join('')}</div><p class="rv-fb small"></p></div>`).join('')}`;
  return '';
}
const ok = (p, txt) => { p.className = 'rv-fb small good'; p.innerHTML = `<b>${bravo()}</b> ${txt || ''}`; };
const ko = (p, txt) => { p.className = 'rv-fb small bad'; p.innerHTML = `<b>Pas tout à fait.</b> ${txt || ''}`; };
function bindGame(box, g, done) {
  let left = 0; const finish = () => { if (--left <= 0) { box.classList.add('done'); done(); } };
  if (g.type === 'vf') { left = g.items.length; box.querySelectorAll('.rv-vf').forEach((row) => { const [, v, e] = g.items[+row.dataset.k]; row.querySelectorAll('[data-v]').forEach((b) => b.onclick = () => { if (row.dataset.ans) return; row.dataset.ans = 1; const good = (b.dataset.v === '1') === v; b.classList.add(good ? 'good' : 'bad'); (good ? ok : ko)(row.querySelector('.rv-fb'), (good ? '' : `C'est ${v ? 'vrai' : 'faux'}. `) + esc(e || '')); finish(); }); }); }
  if (g.type === 'assoc') { left = g.paires.length; let sel = null; const fb = box.querySelector('.rv-fb');
    box.querySelectorAll('[data-l]').forEach((b) => b.onclick = () => { if (b.classList.contains('good')) return; sel = b; box.querySelectorAll('[data-l]').forEach((x) => x.classList.toggle('on', x === b)); });
    box.querySelectorAll('[data-r]').forEach((b) => b.onclick = () => { if (!sel || b.classList.contains('good')) return; if (sel.dataset.l === b.dataset.r) { sel.classList.add('good'); b.classList.add('good'); sel.classList.remove('on'); ok(fb, ''); sel = null; finish(); } else { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); ko(fb, `« ${esc(sel.textContent)} » : ${esc(strip(g.paires[+sel.dataset.l][1]))}`); } }); }
  if (g.type === 'trous') { const ss = [...box.querySelectorAll('select')]; left = 1; const fb = box.querySelector('.rv-fb');
    ss.forEach((s) => s.onchange = () => { const good = s.value === s.dataset.w; s.classList.toggle('good', good); s.classList.toggle('bad', !good && !!s.value); if (ss.every((x) => x.value === x.dataset.w)) { ok(fb, 'Texte complet.'); if (!box.classList.contains('done')) finish(); } else if (!good && s.value) ko(fb, `Ce n'est pas « ${esc(s.value)} » ici : relis la phrase.`); }); }
  if (g.type === 'intrus') { left = g.items.length; box.querySelectorAll('.rv-in').forEach((row) => { const [, j, e] = g.items[+row.dataset.k]; row.querySelectorAll('[data-j]').forEach((b) => b.onclick = () => { if (row.dataset.ans) return; const good = +b.dataset.j === j; if (good) { row.dataset.ans = 1; b.classList.add('good'); ok(row.querySelector('.rv-fb'), esc(e)); finish(); } else { b.classList.add('bad'); ko(row.querySelector('.rv-fb'), 'Celui-ci a bien sa place. Cherche encore !'); } }); }); }
  if (g.type === 'tri') { left = g.items.length; box.querySelectorAll('.rv-tri').forEach((row) => { const [, j, e] = g.items[+row.dataset.k]; row.querySelectorAll('[data-j]').forEach((b) => b.onclick = () => { if (row.dataset.ans) return; row.dataset.ans = 1; const good = +b.dataset.j === j; b.classList.add(good ? 'good' : 'bad'); if (!good) row.querySelector(`[data-j="${j}"]`).classList.add('good'); (good ? ok : ko)(row.querySelector('.rv-fb'), (good ? '' : `C'était « ${esc(g.cats[j])} ». `) + esc(e || '')); finish(); }); }); }
}
