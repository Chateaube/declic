// =====================================================================
// DÉCLIC — schémas interactifs et mini-jeux
// Chaque fonction reçoit (élément, chapitre, onDone) ; onDone() est
// appelé quand l'élève a terminé l'activité (sauvegarde de progression).
// =====================================================================
import { esc } from './util.js';

const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const fr = (x) => (Math.round(x * 1000) / 1000).toString().replace('.', ',').replace('-', '−');

// ---------------------------------------------------------------------
// Schéma « flux » cliquable (droit, mercatique)
// ---------------------------------------------------------------------
export function flow(el, ch, onDone) {
  const S = ch.schema, n = S.steps.length, seen = new Set(); let k = 0;
  el.innerHTML = `<div class="flow" role="list">${S.steps.map((s, i) => `<button class="flow-step" role="listitem" data-i="${i}" aria-pressed="false"><span class="flow-n">${i + 1}</span><b>${esc(s.t)}</b><small>${esc(s.sub)}</small></button>`).join('<span class="flow-arrow" aria-hidden="true"></span>')}</div>
  <div class="flow-detail" id="fd" aria-live="polite"></div>
  <div class="row-btns"><button class="btn ghost" id="fp">← Précédente</button><button class="btn" id="fn">Étape suivante →</button></div>`;
  const B = [...el.querySelectorAll('.flow-step')], va = (i) => {
    k = i; const s = S.steps[i]; B.forEach((x, j) => x.setAttribute('aria-pressed', j === i)); B[i].classList.add('seen'); seen.add(i);
    el.querySelector('#fd').innerHTML = `<h4>${i + 1}. ${esc(s.t)}</h4><p>${esc(s.d)}</p>`; el.querySelector('#fp').disabled = i === 0; el.querySelector('#fn').disabled = i === n - 1;
    if (seen.size === n) onDone();
  };
  B.forEach((b, i) => { b.onclick = () => va(i); }); el.querySelector('#fp').onclick = () => va(k - 1); el.querySelector('#fn').onclick = () => va(k + 1); va(0);
}

// ---------------------------------------------------------------------
// Schéma : explorateur de suite u(n+1) = a u(n) + b
// ---------------------------------------------------------------------
export function suite(el, ch, onDone) {
  el.innerHTML = `<p class="lead">${esc(ch.schema.consigne)}</p>
  <div class="ctrls">
    <label>a = <output id="oa">0,5</output><input type="range" id="a" min="-1.5" max="1.5" step="0.1" value="0.5"></label>
    <label>b = <output id="ob">3</output><input type="range" id="b" min="-5" max="5" step="0.5" value="3"></label>
    <label>u₀ = <output id="ou">2</output><input type="range" id="u0" min="-10" max="10" step="1" value="2"></label>
  </div>
  <div class="presets"><span class="muted small">Exemples :</span>
    <button class="chip" data-p="0.5,3,2">Converge</button><button class="chip" data-p="1,2,0">Arithmétique</button><button class="chip" data-p="1.2,0,1">Explose</button><button class="chip" data-p="-1,4,0">Oscille</button><button class="chip" data-p="-0.8,0,8">Converge en oscillant</button></div>
  <svg id="plot" class="plot" role="img" aria-label="Représentation des 20 premiers termes"></svg>
  <div class="card verdict" id="vd" aria-live="polite"></div>`;
  const $ = (s) => el.querySelector(s);
  let touched = false;
  const draw = () => {
    const a = +$('#a').value, b = +$('#b').value, u0 = +$('#u0').value;
    $('#oa').textContent = fr(a); $('#ob').textContent = fr(b); $('#ou').textContent = fr(u0);
    const U = [u0]; for (let n = 1; n <= 20; n++) U.push(a * U[n - 1] + b);
    const l = a !== 1 ? b / (1 - a) : null;
    const W = Math.max(280, $('#plot').clientWidth || 600), H = 260, P = 34;
    const vals = U.filter((v) => isFinite(v) && Math.abs(v) < 1e9).concat(l !== null && Math.abs(l) < 1e6 ? [l] : []);
    let lo = Math.min(...vals), hi = Math.max(...vals); if (hi - lo < 1) { hi += 1; lo -= 1; }
    const X = (n) => P + (n / 20) * (W - P - 10), Y = (v) => H - P - ((v - lo) / (hi - lo)) * (H - P - 14);
    let g = `<line x1="${P}" y1="${H - P}" x2="${W - 10}" y2="${H - P}" class="axis"/><line x1="${P}" y1="10" x2="${P}" y2="${H - P}" class="axis"/>`;
    [0, 5, 10, 15, 20].forEach((n) => g += `<text x="${X(n)}" y="${H - P + 16}" class="tick" text-anchor="middle">${n}</text>`);
    [lo, (lo + hi) / 2, hi].forEach((v) => g += `<text x="${P - 6}" y="${Y(v) + 4}" class="tick" text-anchor="end">${fr(v < 1e4 && v > -1e4 ? Math.round(v * 10) / 10 : Math.round(v))}</text>`);
    if (l !== null && l >= lo && l <= hi) g += `<line x1="${P}" x2="${W - 10}" y1="${Y(l)}" y2="${Y(l)}" class="lim"/><text x="${W - 12}" y="${Y(l) - 6}" class="tick lim-t" text-anchor="end">ℓ = ${fr(l)}</text>`;
    U.forEach((v, n) => { if (isFinite(v) && v >= lo && v <= hi) g += `<circle cx="${X(n)}" cy="${Y(v)}" r="4.5" class="pt"><title>u${n} = ${fr(v)}</title></circle>`; });
    $('#plot').setAttribute('viewBox', `0 0 ${W} ${H}`); $('#plot').innerHTML = g;
    let v;
    if (a === 1) v = b === 0 ? 'La suite est constante.' : `C'est une suite arithmétique de raison ${fr(b)} : elle tend vers ${b > 0 ? '+∞' : '−∞'}.`;
    else if (Math.abs(u0 - l) < 1e-9) v = `u₀ est égal au point fixe ℓ = ${fr(l)} : la suite est constante.`;
    else if (Math.abs(a) < 1) v = `|a| &lt; 1 : la suite (uₙ − ℓ) est géométrique de raison ${fr(a)}, donc la suite converge vers ℓ = b / (1 − a) = ${fr(l)}${a < 0 ? ', en oscillant autour de ℓ' : ''}.`;
    else if (a > 1) v = `a &gt; 1 et u₀ ${u0 > l ? '&gt;' : '&lt;'} ℓ : l'écart à ℓ est multiplié par ${fr(a)} à chaque étape, la suite tend vers ${u0 > l ? '+∞' : '−∞'}.`;
    else v = `a ≤ −1 : les termes oscillent de part et d'autre de ℓ = ${fr(l)} sans s'en rapprocher : la suite n'a pas de limite.`;
    $('#vd').innerHTML = `<b>Ce qu'on observe :</b> ${v}<br><span class="muted small">u₁ = ${fr(U[1])} · u₂ = ${fr(U[2])} · u₃ = ${fr(U[3])} · u₁₀ ≈ ${fr(U[10])}</span>`;
  };
  el.querySelectorAll('input').forEach((i) => i.oninput = () => { draw(); if (!touched) { touched = true; onDone(); } });
  el.querySelectorAll('[data-p]').forEach((b) => b.onclick = () => { const [a, bb, u] = b.dataset.p.split(','); $('#a').value = a; $('#b').value = bb; $('#u0').value = u; draw(); if (!touched) { touched = true; onDone(); } });
  const ro = new ResizeObserver(draw); ro.observe($('#plot'));
  draw();
}

// ---------------------------------------------------------------------
// Schéma : la méiose pas à pas (2n = 4)
// ---------------------------------------------------------------------
export function meiose(el, ch, onDone) {
  const M = 'var(--coral)', P = 'var(--violet)';
  const ST = [
    ['Cellule diploïde (2n = 4)', 'Deux paires de chromosomes homologues : un exemplaire venu de la mère (corail), un du père (violet).'],
    ['Réplication de l\'ADN', 'Avant la méiose, chaque chromosome est répliqué : il est formé de deux chromatides sœurs identiques.'],
    ['Prophase I : appariement et crossing-over', 'Les homologues s\'apparient. Sur la grande paire, deux chromatides échangent une portion : c\'est le brassage intrachromosomique.'],
    ['Métaphase I', 'Les paires d\'homologues se placent de part et d\'autre de l\'équateur. Leur orientation est due au hasard.'],
    ['Anaphase I', 'Les homologues de chaque paire migrent vers des pôles opposés : c\'est ici que se fait le brassage interchromosomique.'],
    ['Télophase I : 2 cellules haploïdes', 'Chaque cellule n\'a plus qu\'un chromosome de chaque paire (n = 2), encore formé de deux chromatides.'],
    ['Méiose II : 4 gamètes', 'Les chromatides se séparent. On obtient 4 cellules haploïdes, toutes génétiquement différentes.'],
  ];
  let step = 0, flipB = false, seenAll = false;
  const chromatid = (x, y, len, top, bot) => `<rect x="${x}" y="${y}" width="9" height="${len * 0.6}" rx="4.5" fill="${top}"/><rect x="${x}" y="${y + len * 0.6 - 4}" width="9" height="${len * 0.4 + 4}" rx="4.5" fill="${bot}"/>`;
  const chrom = (x, y, len, c, two) => two ? chromatid(x, y, len, c[0].t, c[0].b) + chromatid(x + 11, y, len, c[1].t, c[1].b) : chromatid(x, y, len, c[0].t, c[0].b);
  const draw = () => {
    const co = step >= 2;
    // chromatides de la grande paire (A) et de la petite (B)
    const Am = [{ t: M, b: M }, co ? { t: M, b: P } : { t: M, b: M }], Ap = [co ? { t: P, b: M } : { t: P, b: P }, { t: P, b: P }];
    const Bm = [{ t: M, b: M }, { t: M, b: M }], Bp = [{ t: P, b: P }, { t: P, b: P }];
    const topA = Am, botA = Ap, topB = flipB ? Bp : Bm, botB = flipB ? Bm : Bp;
    let g = '';
    const cell = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="cell"/>`;
    if (step <= 2) {
      g += cell(300, 150, 170, 125);
      const two = step >= 1;
      if (step < 2) g += chrom(215, 95, 100, Am, two) + chrom(255, 95, 100, Ap, two) + chrom(330, 120, 55, Bm, two) + chrom(370, 120, 55, Bp, two);
      else g += chrom(230, 95, 100, Am, true) + chrom(253, 95, 100, Ap, true) + `<path d="M248 150 l10 -8 M248 150 l10 8" class="xo"/>` + chrom(340, 120, 55, Bm, true) + chrom(363, 120, 55, Bp, true);
    } else if (step <= 4) {
      g += cell(300, 150, 170, 130) + `<line x1="140" x2="460" y1="150" y2="150" class="eq"/>`;
      const off = step === 3 ? 0 : 50;
      g += chrom(240, 86 - off, 60, topA, true) + chrom(240, 154 + off, 60, botA, true);
      g += chrom(345, 106 - off, 40, topB, true) + chrom(345, 154 + off, 40, botB, true);
      if (step === 4) g += `<path d="M300 60 v-22 M290 48 l10 -10 l10 10 M300 240 v22 M290 252 l10 10 l10 -10" class="xo"/>`;
    } else if (step === 5) {
      g += cell(300, 70, 150, 60) + cell(300, 230, 150, 60);
      g += chrom(255, 40, 60, topA, true) + chrom(325, 50, 40, topB, true) + chrom(255, 200, 60, botA, true) + chrom(325, 210, 40, botB, true);
    } else {
      const G = [[topA[0], topB[0]], [topA[1], topB[1]], [botA[0], botB[0]], [botA[1], botB[1]]];
      G.forEach((gm, i) => {
        const cx = 85 + i * 143;
        g += cell(cx, 150, 58, 70) + chromatid(cx - 20, 110, 60, gm[0].t, gm[0].b) + chromatid(cx + 8, 120, 40, gm[1].t, gm[1].b) + `<text x="${cx}" y="245" text-anchor="middle" class="tick">Gamète ${i + 1}</text>`;
      });
    }
    el.querySelector('#ms').innerHTML = g;
    el.querySelector('#mt').innerHTML = `<p class="small muted">Étape ${step + 1} sur ${ST.length}</p><h4>${ST[step][0]}</h4><p>${ST[step][1]}</p>`;
    el.querySelector('#prev').disabled = step === 0;
    el.querySelector('#next').disabled = step === ST.length - 1;
    el.querySelector('#flip').hidden = step < 3;
    el.querySelectorAll('.dots span').forEach((d, i) => d.classList.toggle('on', i <= step));
    if (step === ST.length - 1 && !seenAll) { seenAll = true; onDone(); }
  };
  el.innerHTML = `<div class="ix ix-mei"><svg id="ms" class="plot" viewBox="0 0 600 300" role="img" aria-label="Schéma de la méiose"></svg><div>
  <div id="mt" aria-live="polite"></div><div class="dots" aria-hidden="true">${ST.map(() => '<span></span>').join('')}</div>
  <div class="row-btns"><button class="btn ghost" id="prev">← Précédente</button><button class="btn" id="next">Étape suivante →</button><button class="btn ghost" id="flip">Relancer le hasard</button></div>
  <div class="legend"><span><i style="background:var(--coral)"></i>Origine maternelle</span><span><i style="background:var(--violet)"></i>Origine paternelle</span></div></div></div>`;
  el.querySelector('#prev').onclick = () => { step--; draw(); };
  el.querySelector('#next').onclick = () => { step++; draw(); };
  el.querySelector('#flip').onclick = () => { flipB = !flipB; draw(); };
  draw();
}

// ---------------------------------------------------------------------
// Jeu : classer des situations (droit, mercatique)
// ---------------------------------------------------------------------
export function classify(el, ch, onDone) {
  const G = ch.game; let items = shuffle(G.items), i = 0, score = 0, answered = false;
  const draw = () => {
    if (i >= items.length) {
      el.innerHTML = `<div class="end card"><div class="big-score">${score} / ${items.length}</div><p>${score === items.length ? 'Parfait ! Tu maîtrises ces notions.' : score >= items.length * 0.7 ? 'Très bien. Relis les explications des situations ratées.' : 'Relis le cours puis rejoue : tu vas progresser vite.'}</p><button class="btn" id="re">Rejouer</button></div>`;
      el.querySelector('#re').onclick = () => { items = shuffle(G.items); i = 0; score = 0; draw(); };
      onDone(score, items.length); return;
    }
    const it = items[i]; answered = false;
    el.innerHTML = `<p class="lead">${esc(G.consigne)}</p>
    <div class="gbar"><div style="width:${(i / items.length) * 100}%"></div></div>
    <p class="muted small">Situation ${i + 1} / ${items.length} · Score ${score}</p>
    <div class="card situation">${esc(it[0])}</div>
    <div class="choices">${G.cats.map((c, k) => `<button class="choice" data-k="${k}">${esc(c)}</button>`).join('')}</div>
    <div class="feedback" aria-live="polite"></div>`;
    el.querySelectorAll('.choice').forEach((b) => b.onclick = () => {
      if (answered) return; answered = true;
      const k = +b.dataset.k, ok = k === it[1]; if (ok) score++;
      el.querySelectorAll('.choice').forEach((x) => { x.disabled = true; if (+x.dataset.k === it[1]) x.classList.add('good'); else if (x === b) x.classList.add('bad'); });
      el.querySelector('.feedback').innerHTML = `<p class="${ok ? 'ok' : 'ko'}"><b>${ok ? 'Bonne réponse !' : 'Pas tout à fait.'}</b> ${esc(it[2])}</p><button class="btn" id="nx">${i + 1 < items.length ? 'Situation suivante →' : 'Voir mon score'}</button>`;
      el.querySelector('#nx').onclick = () => { i++; draw(); };
      el.querySelector('#nx').focus();
    });
  };
  draw();
}

// ---------------------------------------------------------------------
// Jeu : suite mystère (maths)
// ---------------------------------------------------------------------
function makeSuite() {
  const kind = pick(['arith', 'geo', 'rec']);
  let T = [], next, lim, rule;
  if (kind === 'arith') {
    const u0 = rnd(-10, 10), r = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
    for (let n = 0; n < 5; n++) T.push(u0 + n * r);
    lim = r > 0 ? '+∞' : '−∞'; rule = `suite arithmétique de raison ${fr(r)}`;
  } else if (kind === 'geo') {
    const q = pick([2, 3, -2, 0.5, -0.5]), u0 = Math.abs(q) < 1 ? pick([16, 32, -16, 64]) : pick([1, 2, 3, -1, -2]);
    for (let n = 0; n < 5; n++) T.push(u0 * q ** n);
    lim = Math.abs(q) < 1 ? '0' : q < -1 ? 'pas de limite' : (u0 > 0 ? '+∞' : '−∞');
    rule = `suite géométrique de raison ${fr(q)}`;
  } else {
    const b = rnd(1, 4), u0 = pick([0, 1, 2, 12, 16].filter((x) => x !== 2 * b));
    T.push(u0); for (let n = 1; n < 5; n++) T.push(0.5 * T[n - 1] + b);
    lim = fr(2 * b); rule = `uₙ₊₁ = 0,5 uₙ + ${b} : point fixe ℓ = ${b} / (1 − 0,5) = ${fr(2 * b)}`;
  }
  next = T.pop();
  const last = T[T.length - 1], d = Math.max(1, Math.abs(next - last));
  const opts = shuffle([...new Set([next, next + d, next - d, last * 2, last + 1].map((x) => Math.round(x * 1000) / 1000))].slice(0, 4));
  if (!opts.includes(Math.round(next * 1000) / 1000)) opts[0] = Math.round(next * 1000) / 1000;
  const lims = shuffle([...new Set([lim, '+∞', '−∞', '0', 'pas de limite'])].slice(0, 4));
  if (!lims.includes(lim)) lims[0] = lim;
  return { T, next: Math.round(next * 1000) / 1000, opts, lim, lims, rule };
}
export function suites(el, ch, onDone) {
  const R = 8; let r = 0, score = 0, cur;
  const round = () => {
    if (r >= R) {
      el.innerHTML = `<div class="end card"><div class="big-score">${score} / ${R * 2}</div><p>${score >= R * 2 - 2 ? 'Excellent : tu reconnais les suites au premier coup d\'œil.' : 'Revois le tableau des limites de qⁿ et la méthode du point fixe, puis rejoue.'}</p><button class="btn" id="re">Rejouer</button></div>`;
      el.querySelector('#re').onclick = () => { r = 0; score = 0; round(); };
      onDone(score, R * 2); return;
    }
    cur = makeSuite(); let phase = 0;
    const view = () => {
      el.innerHTML = `<p class="lead">${esc(ch.game.consigne)}</p><div class="gbar"><div style="width:${(r / R) * 100}%"></div></div>
      <p class="muted small">Manche ${r + 1} / ${R} · Score ${score}</p>
      <div class="card terms">${cur.T.map((t, n) => `<span><small>u${n}</small>${fr(t)}</span>`).join('')}<span class="q"><small>u${cur.T.length}</small>?</span></div>
      <h4>${phase === 0 ? 'Quel est le terme suivant ?' : 'Quelle est la limite de la suite ?'}</h4>
      <div class="choices">${(phase === 0 ? cur.opts.map(fr) : cur.lims).map((o) => `<button class="choice">${esc(o)}</button>`).join('')}</div><div class="feedback" aria-live="polite"></div>`;
      el.querySelectorAll('.choice').forEach((b) => b.onclick = () => {
        const good = phase === 0 ? fr(cur.next) : cur.lim, ok = b.textContent === good; if (ok) score++;
        el.querySelectorAll('.choice').forEach((x) => { x.disabled = true; if (x.textContent === good) x.classList.add('good'); else if (x === b) x.classList.add('bad'); });
        el.querySelector('.feedback').innerHTML = `<p class="${ok ? 'ok' : 'ko'}"><b>${ok ? 'Exact !' : 'Raté.'}</b> C'est une ${esc(cur.rule)}.${phase === 0 ? ` Le terme suivant est ${fr(cur.next)}.` : ` Sa limite : ${esc(cur.lim)}.`}</p><button class="btn" id="nx">Continuer →</button>`;
        el.querySelector('#nx').onclick = () => { if (phase === 0) { phase = 1; view(); } else { r++; round(); } };
        el.querySelector('#nx').focus();
      });
    };
    view();
  };
  round();
}

// ---------------------------------------------------------------------
// Jeu : le labo des croisements (SVT)
// ---------------------------------------------------------------------
const TRAITS = [['corps gris', 'corps noir'], ['ailes longues', 'ailes vestigiales'], ['yeux rouges', 'yeux pourpres'], ['soies normales', 'soies réduites']];
function makeCross() {
  const [g1, g2] = shuffle(TRAITS).slice(0, 2), linked = Math.random() < 0.5;
  let counts;
  if (linked) { const rf = 0.06 + Math.random() * 0.24, p = Math.round((1 - rf) * 500), q = 500 - p; counts = [p + rnd(-12, 12), p + rnd(-12, 12), q + rnd(-6, 6), q + rnd(-6, 6)]; }
  else counts = [250 + rnd(-15, 15), 250 + rnd(-15, 15), 250 + rnd(-15, 15), 250 + rnd(-15, 15)];
  const rows = [
    { ph: `[${g1[0]}, ${g2[0]}]`, n: counts[0], rec: false },
    { ph: `[${g1[1]}, ${g2[1]}]`, n: counts[1], rec: false },
    { ph: `[${g1[0]}, ${g2[1]}]`, n: counts[2], rec: true },
    { ph: `[${g1[1]}, ${g2[0]}]`, n: counts[3], rec: true },
  ];
  return { g1, g2, linked, rows: shuffle(rows), total: counts.reduce((a, b) => a + b, 0) };
}
export function testcross(el, ch, onDone) {
  const R = 6; let r = 0, score = 0;
  const round = () => {
    if (r >= R) {
      el.innerHTML = `<div class="end card"><div class="big-score">${score} / ${R * 2}</div><p>${score >= R * 2 - 2 ? 'Bravo, tu lis un test-cross comme un généticien.' : 'Revois la partie « test-cross » du cours puis rejoue.'}</p><button class="btn" id="re">Rejouer</button></div>`;
      el.querySelector('#re').onclick = () => { r = 0; score = 0; round(); };
      onDone(score, R * 2); return;
    }
    const c = makeCross(); let phase = 0; const sel = new Set();
    const pct = (n) => fr(Math.round((n / c.total) * 1000) / 10) + ' %';
    const view = () => {
      el.innerHTML = `<p class="lead">${esc(ch.game.consigne)}</p><div class="gbar"><div style="width:${(r / R) * 100}%"></div></div>
      <p class="muted small">Croisement ${r + 1} / ${R} · Score ${score}</p>
      <div class="card"><p class="small">Une drosophile issue du croisement de deux lignées pures <b>[${esc(c.g1[0])}, ${esc(c.g2[0])}]</b> × <b>[${esc(c.g1[1])}, ${esc(c.g2[1])}]</b> est croisée avec un individu double récessif <b>[${esc(c.g1[1])}, ${esc(c.g2[1])}]</b>. Descendance :</p>
      <div class="tbl"><table><thead><tr><th>Phénotype</th><th>Effectif</th>${phase ? '<th>%</th>' : ''}</tr></thead><tbody>${c.rows.map((x, i) => `<tr class="${phase === 2 ? (x.rec ? 'rec' : '') : ''}">${phase === 1 ? `<td><button class="pickrow ${sel.has(i) ? 'on' : ''}" data-i="${i}" aria-pressed="${sel.has(i)}">${esc(x.ph)}</button></td>` : `<td>${esc(x.ph)}</td>`}<td>${x.n}</td>${phase ? `<td>${pct(x.n)}</td>` : ''}</tr>`).join('')}</tbody></table></div></div>
      ${phase === 0 ? `<h4>Les deux gènes sont-ils indépendants ou liés ?</h4><div class="choices"><button class="choice" data-v="0">Indépendants</button><button class="choice" data-v="1">Liés</button></div>` : ''}
      ${phase === 1 ? `<h4>Sélectionne les deux phénotypes recombinés, puis valide.</h4><button class="btn" id="val" ${sel.size === 2 ? '' : 'disabled'}>Valider</button>` : ''}
      <div class="feedback" aria-live="polite"></div>`;
      if (phase === 0) el.querySelectorAll('.choice').forEach((b) => b.onclick = () => {
        const ok = (+b.dataset.v === 1) === c.linked; if (ok) score++;
        el.querySelectorAll('.choice').forEach((x) => { x.disabled = true; if ((+x.dataset.v === 1) === c.linked) x.classList.add('good'); else if (x === b) x.classList.add('bad'); });
        const par = c.rows.filter((x) => !x.rec).reduce((a, x) => a + x.n, 0);
        el.querySelector('.feedback').innerHTML = `<p class="${ok ? 'ok' : 'ko'}"><b>${ok ? 'Exact !' : 'Non.'}</b> ${c.linked ? `Les phénotypes parentaux représentent ${pct(par)} des descendants : ils sont largement majoritaires, les gènes sont liés.` : 'Les quatre phénotypes sont en proportions proches de 25 % : les gènes sont indépendants.'}</p><button class="btn" id="nx">Continuer →</button>`;
        el.querySelector('#nx').onclick = () => { phase = 1; view(); };
      });
      if (phase === 1) {
        el.querySelectorAll('.pickrow').forEach((b) => b.onclick = () => { const i = +b.dataset.i; if (sel.has(i)) sel.delete(i); else if (sel.size < 2) sel.add(i); view(); });
        el.querySelector('#val').onclick = () => {
          const ok = [...sel].every((i) => c.rows[i].rec); if (ok) score++; phase = 2; view();
          el.querySelector('.feedback').innerHTML = `<p class="${ok ? 'ok' : 'ko'}"><b>${ok ? 'Bien vu !' : 'Pas tout à fait.'}</b> Les recombinés (surlignés) associent des caractères qui étaient séparés chez les lignées pures d'origine : ${c.rows.filter((x) => x.rec).map((x) => esc(x.ph)).join(' et ')}.</p><button class="btn" id="nx">${r + 1 < R ? 'Croisement suivant →' : 'Voir mon score'}</button>`;
          el.querySelector('#nx').onclick = () => { r++; round(); };
        };
      }
    };
    view();
  };
  round();
}

export const SCHEMAS = { flow, suite, meiose };
export const GAMES = { classify, suites, testcross };
