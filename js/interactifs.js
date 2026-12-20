// =====================================================================
// Objets interactifs : modèles à manipuler (3D, curseurs, glisser-déposer).
// Chaque fonction reçoit (el, opts) et dessine dans el. Aucune bibliothèque externe.
// =====================================================================
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const css = (v, d) => { try { return getComputedStyle(document.documentElement).getPropertyValue(v).trim() || d; } catch (e) { return d; } };

// ---------------------------------------------------------------------
// 1. ADN en 3D : faire pivoter, toucher une paire de bases, provoquer une mutation
// ---------------------------------------------------------------------
const BASES = { A: '#e4572e', T: '#f3a712', G: '#2e86ab', C: '#6a4c93' };
const COMP = { A: 'T', T: 'A', G: 'C', C: 'G' };
function adn3d(el) {
  let seq = 'ATGGCTTCAGGACTGAACGT'.split('');
  const ref = seq.slice();
  let rotY = 0.4, rotX = -0.25, auto = true, sel = -1, mut = -1, drag = null;
  el.innerHTML = `<div class="ix ix-adn">
    <canvas width="640" height="420" aria-label="Modèle 3D d'une molécule d'ADN : fais-la pivoter avec la souris ou le doigt"></canvas>
    <div class="ix-side">
      <p class="small muted">Fais glisser pour tourner la molécule. Touche une paire de bases pour l'examiner.</p>
      <div class="ix-info" aria-live="polite"><b>Double hélice d'ADN</b><br>Deux brins enroulés, reliés par des paires de bases complémentaires : A avec T, G avec C.</div>
      <div class="ix-seq"></div>
      <div class="row-btns"><button class="btn small" data-a="mut">Provoquer une mutation</button><button class="btn ghost small" data-a="reset">Revenir à l'ADN d'origine</button><button class="btn ghost small" data-a="auto">Pause</button></div>
      <p class="ix-leg">${Object.entries(BASES).map(([b, c]) => `<span><i style="background:${c}"></i>${b}</span>`).join('')}</p>
    </div></div>`;
  const cv = el.querySelector('canvas'), cx = cv.getContext('2d'), info = el.querySelector('.ix-info'), seqEl = el.querySelector('.ix-seq');
  const N = seq.length, R = 70, step = 17, twist = (2 * Math.PI) / 10;
  let pts = [];
  const proj = (x, y, z) => {
    const cy = Math.cos(rotY), sy = Math.sin(rotY), cxr = Math.cos(rotX), sxr = Math.sin(rotX);
    let X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y * cxr - Z * sxr; Z = y * sxr + Z * cxr;
    const f = 520 / (520 + Z);
    return { x: cv.width / 2 + X * f, y: cv.height / 2 + Y * f, z: Z, f };
  };
  const showSeq = () => {
    seqEl.innerHTML = `<div class="ix-strand"><span class="muted small">Brin codant</span> ${seq.map((b, i) => `<b class="${i === mut ? 'mut' : ''}" style="color:${BASES[b]}">${b}</b>`).join('')}</div>`;
  };
  const draw = () => {
    cx.clearRect(0, 0, cv.width, cv.height);
    pts = [];
    const items = [];
    for (let i = 0; i < N; i++) {
      const a = i * twist, y = (i - (N - 1) / 2) * step;
      const p1 = proj(R * Math.cos(a), y, R * Math.sin(a)), p2 = proj(R * Math.cos(a + Math.PI * 0.82), y, R * Math.sin(a + Math.PI * 0.82));
      pts.push({ i, x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2, p1, p2 });
      items.push({ z: (p1.z + p2.z) / 2, i, p1, p2 });
    }
    // squelettes
    const strand = (k, col) => { cx.beginPath(); for (let i = 0; i < N; i++) { const p = pts[i][k]; i ? cx.lineTo(p.x, p.y) : cx.moveTo(p.x, p.y); } cx.strokeStyle = col; cx.lineWidth = 6; cx.lineCap = 'round'; cx.stroke(); };
    strand('p1', '#8a8fa3'); strand('p2', '#b7bccb');
    items.sort((a, b) => b.z - a.z).forEach(({ i, p1, p2 }) => {
      const b = seq[i], c = COMP[b], mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2, w = 7 * (p1.f + p2.f) / 2;
      cx.lineWidth = w; cx.lineCap = 'round';
      cx.strokeStyle = BASES[b]; cx.beginPath(); cx.moveTo(p1.x, p1.y); cx.lineTo(mx, my); cx.stroke();
      cx.strokeStyle = BASES[c]; cx.beginPath(); cx.moveTo(mx, my); cx.lineTo(p2.x, p2.y); cx.stroke();
      if (i === sel || i === mut) { cx.lineWidth = 2; cx.strokeStyle = i === mut ? '#d64545' : '#222'; cx.beginPath(); cx.arc(mx, my, 14, 0, 7); cx.stroke(); }
      [p1, p2].forEach((p) => { cx.fillStyle = '#5b6072'; cx.beginPath(); cx.arc(p.x, p.y, 4.5 * p.f, 0, 7); cx.fill(); });
    });
  };
  let raf = 0;
  const loop = () => { if (!el.isConnected) return cancelAnimationFrame(raf); if (auto && !drag) rotY += 0.008; draw(); raf = requestAnimationFrame(loop); };
  const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height }; };
  cv.addEventListener('pointerdown', (e) => { drag = { ...pos(e), x0: pos(e).x, y0: pos(e).y, moved: false }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => { if (!drag) return; const p = pos(e); rotY += (p.x - drag.x) * 0.01; rotX = Math.max(-1.2, Math.min(1.2, rotX + (p.y - drag.y) * 0.01)); if (Math.abs(p.x - drag.x0) + Math.abs(p.y - drag.y0) > 6) drag.moved = true; drag.x = p.x; drag.y = p.y; });
  cv.addEventListener('pointerup', (e) => {
    const was = drag; drag = null; if (!was || was.moved) return;
    const p = pos(e); let best = -1, d = 22;
    pts.forEach((q) => { const dd = Math.hypot(q.x - p.x, q.y - p.y); if (dd < d) { d = dd; best = q.i; } });
    if (best >= 0) { sel = best; const b = seq[best]; info.innerHTML = `<b>Paire n° ${best + 1} : ${b} – ${COMP[b]}</b><br>${b === 'A' || b === 'T' ? 'Adénine et thymine' : 'Guanine et cytosine'} sont complémentaires : c'est ce qui permet de copier l'ADN à l'identique lors de la réplication.${best === mut ? `<br><b style="color:#d64545">Cette paire a muté</b> : à l'origine ${ref[best]} – ${COMP[ref[best]]}.` : ''}`; }
  });
  el.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => {
    const a = b.dataset.a;
    if (a === 'auto') { auto = !auto; b.textContent = auto ? 'Pause' : 'Faire tourner'; }
    if (a === 'reset') { seq = ref.slice(); mut = -1; sel = -1; info.innerHTML = '<b>ADN d\'origine</b><br>Toutes les paires sont celles de départ.'; showSeq(); }
    if (a === 'mut') {
      seq = ref.slice(); const i = 3 + Math.floor(Math.random() * (N - 6)); const old = seq[i]; const choices = 'ATGC'.split('').filter((x) => x !== old); seq[i] = choices[Math.floor(Math.random() * 3)]; mut = i; sel = i;
      info.innerHTML = `<b>Mutation par substitution</b><br>La paire n° ${i + 1} était ${old} – ${COMP[old]}, elle devient ${seq[i]} – ${COMP[seq[i]]}. Si la cellule touchée se divise, toutes ses descendantes porteront cette mutation : c'est l'origine d'un sous-clone (ou d'un nouvel allèle si elle touche une cellule germinale).`;
      showSeq();
    }
  });
  showSeq(); loop();
}

// ---------------------------------------------------------------------
// 2. Isochrone rubidium-strontium : faire avancer le temps, lire l'âge
// ---------------------------------------------------------------------
function isochrone(el) {
  const L = 1.42e-11, y0 = 0.7040;
  const minerals = [['Plagioclase', 0.15], ['Orthose', 0.9], ['Biotite', 2.2], ['Muscovite', 3.4]];
  let t = 0, mystery = null;
  el.innerHTML = `<div class="ix ix-iso">
    <svg viewBox="0 0 520 340" role="img" aria-label="Graphique de l'isochrone : rapport strontium 87 sur 86 en fonction du rapport rubidium 87 sur strontium 86"></svg>
    <div class="ix-side">
      <label class="field"><span>Temps écoulé depuis la cristallisation : <b id="it">0</b> millions d'années</span><input type="range" id="ir" min="0" max="4500" step="10" value="0"></label>
      <div class="ix-info" aria-live="polite"></div>
      <div class="row-btns"><button class="btn small" id="imys">Défi : date une roche mystère</button></div>
      <div id="imq"></div>
    </div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const X = (v) => 60 + v / 4 * 430, Y = (v) => 300 - (v - 0.70) / 0.25 * 270;
  const render = (tt, hide) => {
    const k = Math.exp(L * tt * 1e6) - 1;
    const pts = minerals.map(([n, x0]) => { const x = x0 * Math.exp(-L * tt * 1e6); return { n, x, y: y0 + x * k }; });
    const slope = k;
    let g = `<rect x="60" y="30" width="430" height="270" fill="none" stroke="#999"/>`;
    for (let v = 0; v <= 4; v++) g += `<line x1="${X(v)}" y1="300" x2="${X(v)}" y2="305" stroke="#666"/><text x="${X(v)}" y="320" text-anchor="middle" font-size="12">${v}</text>`;
    for (let v = 0.70; v <= 0.951; v += 0.05) g += `<line x1="55" y1="${Y(v)}" x2="60" y2="${Y(v)}" stroke="#666"/><text x="52" y="${Y(v) + 4}" text-anchor="end" font-size="12">${v.toFixed(2)}</text>`;
    g += `<text x="275" y="338" text-anchor="middle" font-size="12">⁸⁷Rb/⁸⁶Sr</text><text x="16" y="165" font-size="12" transform="rotate(-90 16 165)" text-anchor="middle">⁸⁷Sr/⁸⁶Sr</text>`;
    g += `<line x1="${X(0)}" y1="${Y(y0)}" x2="${X(4)}" y2="${Y(y0)}" stroke="#bbb" stroke-dasharray="4 4"/>`;
    g += `<line x1="${X(0)}" y1="${Y(y0)}" x2="${X(4)}" y2="${Y(Math.min(0.95, y0 + 4 * slope))}" stroke="${css('--menthe', '#2c9a52')}" stroke-width="3"/>`;
    pts.forEach((p) => { g += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="7" fill="#2f6fd0"><title>${p.n}</title></circle><text x="${X(p.x) + 9}" y="${Y(p.y) - 8}" font-size="11">${p.n}</text>`; });
    svg.innerHTML = g;
    if (!hide) info.innerHTML = `<b>Pente de l'isochrone : ${slope.toFixed(4)}</b><br>Âge calculé : t = ln(1 + pente) / λ = <b>${Math.round(Math.log(1 + slope) / L / 1e6)} Ma</b> (λ = 1,42 × 10⁻¹¹ an⁻¹).<br><span class="small muted">Au départ, tous les minéraux ont le même ⁸⁷Sr/⁸⁶Sr : la droite est horizontale. Plus un minéral est riche en rubidium, plus il produit de ⁸⁷Sr : la droite se redresse avec le temps.</span>`;
    return slope;
  };
  const r = el.querySelector('#ir');
  r.oninput = () => { t = +r.value; el.querySelector('#it').textContent = t; mystery = null; el.querySelector('#imq').innerHTML = ''; render(t); };
  el.querySelector('#imys').onclick = () => {
    mystery = 300 + Math.round(Math.random() * 30) * 100;
    const s = render(mystery, true);
    info.innerHTML = `<b>Roche mystère</b> : lis la pente de la droite, puis calcule l'âge.<br>Pente mesurée : <b>${s.toFixed(4)}</b>. Rappel : t = ln(1 + pente) / λ, avec λ = 1,42 × 10⁻¹¹ an⁻¹.`;
    el.querySelector('#imq').innerHTML = `<label class="field"><span>Ton estimation (en millions d'années)</span><input id="ima" type="number" inputmode="numeric"></label><button class="btn small" id="imok">Vérifier</button><p id="imr" aria-live="polite"></p>`;
    el.querySelector('#imok').onclick = () => {
      const v = +el.querySelector('#ima').value, ok = Math.abs(v - mystery) <= mystery * 0.05;
      el.querySelector('#imr').innerHTML = ok ? `<b style="color:#237a42">Bravo !</b> La roche a ${mystery} millions d'années.` : `<b style="color:#b23b3b">Pas tout à fait.</b> Réponse : ${mystery} Ma. Vérifie ton calcul avec la formule.`;
    };
  };
  render(0);
}

// ---------------------------------------------------------------------
// 3. Carte de positionnement (mercatique) : placer sa marque par glisser-déposer
// ---------------------------------------------------------------------
function positionnement(el, o = {}) {
  const conc = o.concurrents || [
    { n: 'Kafé Prestige', x: 0.82, y: 0.85, d: 'Café haut de gamme, vendu en épicerie fine, emballage luxueux.' },
    { n: 'Kafé Matin', x: 0.25, y: 0.3, d: 'Café premier prix vendu en grande surface, qualité standard.' },
    { n: 'Kafé Bio', x: 0.7, y: 0.65, d: 'Café biologique, prix élevé, image engagée.' },
    { n: 'Kafé Express', x: 0.45, y: 0.45, d: 'Marque de milieu de gamme, très présente en publicité.' },
  ];
  const me = { x: 0.5, y: 0.1 };
  el.innerHTML = `<div class="ix ix-pos">
    <svg viewBox="0 0 440 440" role="img" aria-label="Carte de positionnement : prix en abscisse, qualité perçue en ordonnée"></svg>
    <div class="ix-side">
      <p>Tu lances une nouvelle marque de café, <b>« Ta marque »</b>. <b>Fais-la glisser</b> sur la carte pour choisir son positionnement. Touche une marque concurrente pour la découvrir.</p>
      <div class="ix-info" aria-live="polite"></div>
      <p class="small muted">Marques fictives, pour l'entraînement.</p>
    </div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const P = (v) => 40 + v * 360, Q = (v) => 400 - v * 360;
  const verdict = () => {
    const near = conc.map((c) => ({ c, d: Math.hypot(c.x - me.x, c.y - me.y) })).sort((a, b) => a.d - b.d)[0];
    const zone = me.y > me.x + 0.25 ? 'Très bon rapport qualité-prix perçu : attention, il faudra le prouver aux clients (et rester rentable).' : me.x > me.y + 0.25 ? 'Prix élevé pour une qualité perçue faible : positionnement risqué, peu crédible.' : 'Prix et qualité cohérents.';
    info.innerHTML = near.d < 0.15 ? `<b>Concurrence frontale avec ${esc(near.c.n)}.</b> Tu es positionné presque au même endroit : il faudra un autre avantage (goût, distribution, communication) pour te différencier.<br>${zone}` : `<b>Positionnement différenciant.</b> La marque la plus proche est ${esc(near.c.n)}, assez loin : tu occupes un espace libre sur le marché.<br>${zone}`;
  };
  const render = () => {
    let g = `<rect x="40" y="40" width="360" height="360" fill="none" stroke="#999"/><line x1="220" y1="40" x2="220" y2="400" stroke="#ccc"/><line x1="40" y1="220" x2="400" y2="220" stroke="#ccc"/>`;
    g += `<text x="220" y="430" text-anchor="middle" font-size="13">Prix →</text><text x="16" y="220" font-size="13" text-anchor="middle" transform="rotate(-90 16 220)">Qualité perçue →</text>`;
    conc.forEach((c, i) => { g += `<g class="pc" data-i="${i}" tabindex="0" style="cursor:pointer"><circle cx="${P(c.x)}" cy="${Q(c.y)}" r="16" fill="#2f6fd0" opacity=".85"/><text x="${P(c.x)}" y="${Q(c.y) - 22}" text-anchor="middle" font-size="12">${esc(c.n)}</text></g>`; });
    g += `<g id="me" style="cursor:grab"><circle cx="${P(me.x)}" cy="${Q(me.y)}" r="18" fill="#d64545"/><text x="${P(me.x)}" y="${Q(me.y) + 4}" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">TOI</text></g>`;
    svg.innerHTML = g;
    svg.querySelectorAll('.pc').forEach((n) => n.onclick = () => { const c = conc[+n.dataset.i]; info.innerHTML = `<b>${esc(c.n)}</b><br>${esc(c.d)}`; });
  };
  let drag = false;
  const toV = (e) => { const r = svg.getBoundingClientRect(); const sx = (e.clientX - r.left) * 440 / r.width, sy = (e.clientY - r.top) * 440 / r.height; return { x: Math.max(0, Math.min(1, (sx - 40) / 360)), y: Math.max(0, Math.min(1, (400 - sy) / 360)) }; };
  svg.addEventListener('pointerdown', (e) => { if (e.target.closest('#me')) { e.preventDefault(); drag = true; svg.setPointerCapture(e.pointerId); } });
  svg.addEventListener('pointermove', (e) => { if (!drag) return; Object.assign(me, toV(e)); render(); });
  svg.addEventListener('pointerup', () => { if (drag) { drag = false; verdict(); } });
  render(); info.innerHTML = 'Fais glisser le point rouge « TOI ».';
}


// ---------------------------------------------------------------------
// 4. Sarcomère : contracter avec un curseur, tester sans ATP ou sans calcium
// ---------------------------------------------------------------------
function sarcomere(el) {
  let k = 0, atp = true, ca = true;
  el.innerHTML = `<div class="ix ix-sarc">
    <svg viewBox="0 0 560 240" role="img" aria-label="Schéma d'un sarcomère avec filaments d'actine et de myosine"></svg>
    <div class="ix-side">
      <label class="field"><span>Contraction : <b id="sk">0</b> %</span><input type="range" id="sr" min="0" max="100" value="0"></label>
      <div class="radios"><label><input type="checkbox" id="satp" checked> ATP disponible</label><label><input type="checkbox" id="sca" checked> Ions calcium libérés</label></div>
      <div class="ix-info" aria-live="polite"></div>
    </div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const render = () => {
    const can = atp && ca, kk = can ? k : 0;
    const Ls = 460 - kk * 150, x0 = 280 - Ls / 2, x1 = 280 + Ls / 2, act = 170, myo = 220;
    let g = `<text x="280" y="22" text-anchor="middle" font-size="13">Longueur du sarcomère : ${(2.8 - kk * 0.9).toFixed(1)} µm</text>`;
    [x0, x1].forEach((x) => { g += `<line x1="${x}" y1="40" x2="${x}" y2="200" stroke="#444" stroke-width="5"/><text x="${x}" y="222" text-anchor="middle" font-size="12">strie Z</text>`; });
    [70, 100, 130, 160].forEach((y) => {
      g += `<line x1="${x0}" y1="${y - 8}" x2="${x0 + act}" y2="${y - 8}" stroke="#e4572e" stroke-width="4"/><line x1="${x1}" y1="${y - 8}" x2="${x1 - act}" y2="${y - 8}" stroke="#e4572e" stroke-width="4"/>`;
      g += `<line x1="${280 - myo / 2}" y1="${y + 6}" x2="${280 + myo / 2}" y2="${y + 6}" stroke="#2e86ab" stroke-width="9" stroke-linecap="round"/>`;
      for (let t = -100; t <= 100; t += 20) { if (Math.abs(t) < 15) continue; g += `<line x1="${280 + t}" y1="${y + 2}" x2="${280 + t + (t < 0 ? -6 : 6)}" y2="${y - 6}" stroke="#2e86ab" stroke-width="2"/>`; }
    });
    const over = Math.max(0, act - (Ls / 2 - myo / 2));
    g += `<text x="140" y="236" font-size="12" fill="#e4572e">actine (fin)</text><text x="360" y="236" font-size="12" fill="#2e86ab">myosine (épais)</text>`;
    svg.innerHTML = g;
    info.innerHTML = !atp ? '<b>Sans ATP</b>, les têtes de myosine ne peuvent ni pivoter ni se détacher de l\'actine : pas de contraction (c\'est la rigidité qui s\'installe après la mort).'
      : !ca ? '<b>Sans ions calcium</b>, les sites de fixation de l\'actine restent masqués : la myosine ne peut pas s\'accrocher, le muscle reste relâché.'
      : `Les têtes de myosine tirent l'actine vers le centre : les filaments <b>glissent</b>, la zone de recouvrement augmente (${Math.round(over)} unités) et le sarcomère raccourcit. <b>Les filaments, eux, gardent la même longueur.</b>`;
    el.querySelector('#sk').textContent = Math.round(kk * 100);
  };
  el.querySelector('#sr').oninput = (e) => { k = +e.target.value / 100; render(); };
  el.querySelector('#satp').onchange = (e) => { atp = e.target.checked; render(); };
  el.querySelector('#sca').onchange = (e) => { ca = e.target.checked; render(); };
  render();
}

// ---------------------------------------------------------------------
// 5. Dérive génétique : simuler des populations de taille différente
// ---------------------------------------------------------------------
function derive(el) {
  el.innerHTML = `<div class="ix ix-der">
    <svg viewBox="0 0 520 300" role="img" aria-label="Évolution de la fréquence d'un allèle au fil des générations dans plusieurs populations"></svg>
    <div class="ix-side">
      <label class="field"><span>Effectif de chaque population : <b id="dn">20</b> individus</span><input type="range" id="dN" min="0" max="3" step="1" value="0"></label>
      <label class="field"><span>Avantage sélectif de l'allèle A : <b id="ds">0</b> %</span><input type="range" id="dS" min="0" max="10" step="1" value="0"></label>
      <div class="row-btns"><button class="btn small" id="dgo2">Lancer 6 populations</button></div>
      <div class="ix-info" aria-live="polite">Au départ, l'allèle A a une fréquence de 0,5 dans chaque population. Lance la simulation sur 100 générations.</div>
    </div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const sizes = [20, 100, 500, 2000], cols = ['#e4572e', '#2e86ab', '#2c9a52', '#6a4c93', '#c98a00', '#d64545'];
  const X = (g) => 50 + g * 4.5, Y = (p) => 260 - p * 230;
  const axes = () => { let g = `<rect x="50" y="30" width="450" height="230" fill="none" stroke="#999"/>`; [0, 0.5, 1].forEach((p) => { g += `<text x="44" y="${Y(p) + 4}" text-anchor="end" font-size="12">${p}</text><line x1="50" y1="${Y(p)}" x2="500" y2="${Y(p)}" stroke="#eee"/>`; }); [0, 50, 100].forEach((v) => { g += `<text x="${X(v)}" y="278" text-anchor="middle" font-size="12">${v}</text>`; }); return g + `<text x="275" y="296" text-anchor="middle" font-size="12">Générations</text><text x="14" y="145" font-size="12" transform="rotate(-90 14 145)" text-anchor="middle">Fréquence de A</text>`; };
  const binom = (n, p) => { let c = 0; for (let i = 0; i < n; i++) if (Math.random() < p) c++; return c; };
  const run = () => {
    const N = sizes[+el.querySelector('#dN').value], sel = +el.querySelector('#dS').value / 100;
    let g = axes(), fixed = 0, lost = 0;
    for (let r = 0; r < 6; r++) {
      let p = 0.5; const pts = [[0, p]];
      for (let t = 1; t <= 100; t++) { const pp = p * (1 + sel) / (p * (1 + sel) + (1 - p)); p = binom(2 * N, pp) / (2 * N); pts.push([t, p]); }
      if (p === 1) fixed++; if (p === 0) lost++;
      g += `<polyline fill="none" stroke="${cols[r]}" stroke-width="2" points="${pts.map(([t, q]) => `${X(t)},${Y(q)}`).join(' ')}"/>`;
    }
    svg.innerHTML = g;
    info.innerHTML = `<b>${N} individus${sel ? `, avantage de ${Math.round(sel * 100)} %` : ', allèle neutre'}.</b> Après 100 générations : A est fixé (fréquence 1) dans ${fixed} population${fixed > 1 ? 's' : ''} et a disparu dans ${lost}.<br>` +
      (sel ? 'Avec un avantage, A tend à augmenter partout : c\'est la sélection naturelle. Dans une petite population, le hasard peut quand même l\'éliminer.' : N <= 100 ? 'Petite population : le hasard fait beaucoup varier les fréquences, et un allèle peut disparaître ou se fixer sans aucun avantage. C\'est la <b>dérive génétique</b>.' : 'Grande population : les fréquences restent proches de 0,5. On se rapproche de l\'équilibre de Hardy-Weinberg.');
  };
  el.querySelector('#dN').oninput = (e) => { el.querySelector('#dn').textContent = sizes[+e.target.value]; };
  el.querySelector('#dS').oninput = (e) => { el.querySelector('#ds').textContent = e.target.value; };
  el.querySelector('#dgo2').onclick = run;
  svg.innerHTML = axes();
}

// ---------------------------------------------------------------------
// 6. Comparer des séquences (façon GenieGen) : trouver une mutation ou une parenté
// ---------------------------------------------------------------------
function alignement(el, o) {
  const S = o.seqs, ref = S[0][1];
  const diff = (a) => a.split('').filter((c, i) => c !== ref[i]).length;
  el.innerHTML = `<div class="ix ix-ali" style="grid-template-columns:1fr">
    <p>${esc(o.consigne2 || '')}</p>
    <div class="ali" role="table">${S.map(([n, q], r) => `<div class="ali-r" role="row"><span class="ali-n">${esc(n)}</span><span class="ali-s">${q.split('').map((c, i) => `<b data-r="${r}" data-i="${i}" class="b-${c}">${c}</b>`).join('')}</span></div>`).join('')}
      <div class="ali-r"><span class="ali-n muted small">Position</span><span class="ali-s ali-pos">${ref.split('').map((_, i) => `<i>${(i + 1) % 5 === 0 ? i + 1 : ''}</i>`).join('')}</span></div></div>
    <div class="row-btns"><button class="btn small" data-a="cmp">Comparer à « ${esc(S[0][0])} »</button>${o.mode === 'parente' ? '' : '<span class="small muted">ou touche directement la lettre qui a changé</span>'}</div>
    <div class="ix-info" aria-live="polite">${o.mode === 'parente' ? 'Observe les séquences, puis compare-les à la première.' : 'Une des lettres a changé dans la deuxième séquence. Trouve-la.'}</div>
    <div class="ali-q"></div></div>`;
  const info = el.querySelector('.ix-info'), q = el.querySelector('.ali-q');
  const reveal = () => {
    el.querySelectorAll('.ali-s b').forEach((b) => { const r = +b.dataset.r, i = +b.dataset.i; if (r > 0 && S[r][1][i] !== ref[i]) b.classList.add('dif'); else if (r > 0) b.classList.add('same'); });
    if (o.mode === 'parente') {
      const rows = S.slice(1).map(([n, x]) => ({ n, d: diff(x), p: Math.round(100 * (1 - diff(x) / ref.length)) }));
      info.innerHTML = `<b>Différences avec ${esc(S[0][0])} :</b><br>${rows.map((r) => `${esc(r.n)} : ${r.d} différence${r.d > 1 ? 's' : ''} sur ${ref.length} (${r.p} % d'identité)`).join('<br>')}`;
      const best = rows.slice().sort((a, b) => a.d - b.d)[0];
      q.innerHTML = `<p><b>${esc(o.question || 'Quelle espèce est la plus proche ?')}</b></p><div class="row-btns">${rows.map((r) => `<button class="btn ghost small" data-n="${esc(r.n)}">${esc(r.n)}</button>`).join('')}</div><p class="ali-fb"></p>`;
      q.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => { const ok = b.dataset.n === best.n; q.querySelector('.ali-fb').innerHTML = ok ? `<b style="color:#237a42">Oui.</b> ${esc(o.conclusion || '')}` : `<b style="color:#b23b3b">Non :</b> c'est la séquence qui a le moins de différences qui indique la plus proche parenté.`; });
    } else {
      const i = S[1][1].split('').findIndex((c, k) => c !== ref[k]);
      info.innerHTML = `<b>Mutation en position ${i + 1} :</b> ${ref[i]} devient ${S[1][1][i]}. C'est une <b>substitution</b>. ${esc(o.conclusion || '')}`;
    }
  };
  el.querySelector('[data-a=cmp]').onclick = reveal;
  if (o.mode !== 'parente') el.querySelectorAll('.ali-s b[data-r="1"]').forEach((b) => b.onclick = () => {
    const i = +b.dataset.i, ok = S[1][1][i] !== ref[i];
    if (ok) reveal(); else { b.classList.add('wrong'); info.innerHTML = 'Pas celle-ci : compare lettre par lettre avec la séquence du dessus.'; }
  });
}

// ---------------------------------------------------------------------
// 7. Compter des stomates (façon Mesurim) et calculer une densité
// ---------------------------------------------------------------------
function stomates(el) {
  const faces = { inf: { n: 17, lab: 'Face inférieure' }, sup: { n: 3, lab: 'Face supérieure' } };
  let face = 'inf', marks = [], st = [], res = {};
  el.innerHTML = `<div class="ix ix-sto">
    <canvas width="600" height="400" aria-label="Photo simulée d'un épiderme de feuille : touche chaque stomate pour le compter"></canvas>
    <div class="ix-side">
      <div class="row-btns"><button class="btn small" data-f="inf">Face inférieure</button><button class="btn ghost small" data-f="sup">Face supérieure</button></div>
      <p>Touche chaque <b>stomate</b> (deux cellules en forme de haricot autour d'un orifice) pour le marquer. Le champ observé mesure <b>0,25 mm²</b>.</p>
      <p>Stomates marqués : <b id="sc">0</b></p>
      <div class="row-btns"><button class="btn small" id="sv">Vérifier et calculer</button><button class="btn ghost small" id="sz">Effacer</button></div>
      <div class="ix-info" aria-live="polite"></div>
    </div></div>`;
  const cv = el.querySelector('canvas'), cx = cv.getContext('2d'), info = el.querySelector('.ix-info');
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const gen = () => { seed = face === 'inf' ? 11 : 29; st = []; let tries = 0; while (st.length < faces[face].n && tries++ < 2000) { const x = 40 + rnd() * 520, y = 40 + rnd() * 320; if (st.every((s) => Math.hypot(s.x - x, s.y - y) > 60)) st.push({ x, y, a: rnd() * Math.PI }); } };
  const draw = () => {
    cx.fillStyle = '#eef3e2'; cx.fillRect(0, 0, 600, 400);
    seed = 99; cx.strokeStyle = '#b9c79c'; cx.lineWidth = 1.5;
    for (let y = 0; y < 400; y += 38) for (let x = (y / 38) % 2 ? -30 : 0; x < 620; x += 64) { cx.beginPath(); cx.ellipse(x + rnd() * 8, y + rnd() * 6, 34, 20, 0, 0, 7); cx.stroke(); }
    st.forEach((s) => { cx.save(); cx.translate(s.x, s.y); cx.rotate(s.a); cx.fillStyle = '#7fae5c'; cx.strokeStyle = '#4f7a38'; [-1, 1].forEach((d) => { cx.beginPath(); cx.ellipse(d * 7, 0, 7, 15, 0, 0, 7); cx.fill(); cx.stroke(); }); cx.fillStyle = '#2f3d22'; cx.beginPath(); cx.ellipse(0, 0, 2, 9, 0, 0, 7); cx.fill(); cx.restore(); });
    marks.forEach((m) => { cx.strokeStyle = '#d64545'; cx.lineWidth = 3; cx.beginPath(); cx.arc(m.x, m.y, 22, 0, 7); cx.stroke(); });
    el.querySelector('#sc').textContent = marks.length;
  };
  const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * 600 / r.width, y: (e.clientY - r.top) * 400 / r.height }; };
  cv.onclick = (e) => { const p = pos(e); const k = marks.findIndex((m) => Math.hypot(m.x - p.x, m.y - p.y) < 22); if (k >= 0) marks.splice(k, 1); else marks.push(p); draw(); };
  el.querySelector('#sz').onclick = () => { marks = []; draw(); info.innerHTML = ''; };
  el.querySelector('#sv').onclick = () => {
    const ok = st.filter((s) => marks.some((m) => Math.hypot(m.x - s.x, m.y - s.y) < 24)).length, fauxP = marks.length - ok, n = st.length, dens = Math.round(n / 0.25);
    res[face] = dens;
    info.innerHTML = `${ok === n && !fauxP ? '<b style="color:#237a42">Comptage parfait !</b>' : `<b>Tu as trouvé ${ok} stomate${ok > 1 ? 's' : ''} sur ${n}</b>${fauxP ? ` et marqué ${fauxP} cellule${fauxP > 1 ? 's' : ''} qui n'en ${fauxP > 1 ? 'sont' : 'est'} pas` : ''}.`}<br>Densité = ${n} ÷ 0,25 mm² = <b>${dens} stomates par mm²</b>.` +
      (res.inf && res.sup ? `<br><br><b>Comparaison :</b> ${res.inf} /mm² dessous contre ${res.sup} /mm² dessus. La face inférieure, moins exposée au soleil, porte la plupart des stomates : cela limite la perte d'eau tout en permettant les échanges de gaz.` : `<br>Passe maintenant à l'autre face pour comparer.`);
  };
  el.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => { face = b.dataset.f; marks = []; el.querySelectorAll('[data-f]').forEach((x) => x.classList.toggle('ghost', x !== b)); gen(); draw(); info.innerHTML = ''; });
  gen(); draw();
}

// ---------------------------------------------------------------------
// 8. Cerveau cliquable (façon EduAnat) : explorer puis retrouver les zones
// ---------------------------------------------------------------------
const ZONES = {
  frontal: ['Cortex préfrontal', 'Décision, planification, contrôle des émotions. Il peut freiner la réponse de stress.', 'M95,150 C90,95 140,60 200,58 L214,150 C180,152 140,170 110,185 Z'],
  moteur: ['Cortex moteur', 'Commande les mouvements volontaires. Chaque zone correspond à une partie du corps (somatotopie). Un AVC ici peut paralyser le côté opposé du corps.', 'M200,58 C215,56 228,56 240,58 L250,150 L214,150 Z'],
  sensitif: ['Cortex somatosensoriel', 'Reçoit les informations du toucher et de la position du corps.', 'M240,58 C255,58 268,60 280,63 L288,152 L250,150 Z'],
  parietal: ['Lobe pariétal', 'Intègre les informations des sens, repère le corps dans l\'espace.', 'M280,63 C330,72 360,100 368,140 L292,160 Z'],
  occipital: ['Lobe occipital', 'Traite les informations visuelles.', 'M368,140 C385,170 380,205 360,225 L300,205 L292,160 Z'],
  temporal: ['Lobe temporal', 'Audition, langage, mémoire. Il contient l\'hippocampe et l\'amygdale.', 'M110,185 C140,170 180,152 214,150 L250,150 L288,152 L292,160 L300,205 C260,240 180,250 140,232 Z'],
  cervelet: ['Cervelet', 'Coordination et précision des mouvements, équilibre.', 'M300,215 C330,215 365,228 360,252 C340,272 300,270 285,252 Z'],
  tronc: ['Tronc cérébral et moelle épinière', 'Relaient les messages entre le cerveau et le corps. Les motoneurones de la moelle commandent les muscles.', 'M232,236 L262,236 L268,300 L240,300 Z'],
};
const PROFONDES = {
  hypothalamus: ['Hypothalamus', 'Déclenche la réponse au stress : message nerveux vers les médullosurrénales (adrénaline) et CRH vers l\'hypophyse.', 208, 172],
  hypophyse: ['Hypophyse', 'Glande qui libère l\'ACTH dans le sang, qui stimule la sécrétion de cortisol.', 196, 204],
  amygdale: ['Amygdale', 'Détecte le danger et déclenche la peur ; partie du système limbique.', 240, 208],
  hippocampe: ['Hippocampe', 'Mémoire ; partie du système limbique, sensible à un excès durable de cortisol.', 274, 186],
};
function cerveau(el, o = {}) {
  const deep = o.mode === 'stress';
  const keys = deep ? Object.keys(PROFONDES) : Object.keys(ZONES);
  el.innerHTML = `<div class="ix ix-brain">
    <svg viewBox="60 40 340 270" role="img" aria-label="Cerveau vu de profil, zones cliquables"></svg>
    <div class="ix-side"><p>${deep ? 'Les points montrent des structures profondes, cachées sous le cortex. Touche-les pour les découvrir.' : 'Touche une zone du cerveau pour la découvrir.'}</p>
      <div class="ix-info" aria-live="polite"></div>
      <div class="row-btns"><button class="btn small" id="bq">Défi : retrouve les zones</button></div><p id="bqq"></p></div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  let g = Object.entries(ZONES).map(([k, [n, , d]]) => `<path data-z="${k}" d="${d}" class="bz ${deep ? 'dim' : ''}"><title>${n}</title></path>`).join('');
  g += `<text x="120" y="80" font-size="11" fill="#666">avant</text><text x="360" y="80" font-size="11" fill="#666">arrière</text>`;
  if (deep) g += Object.entries(PROFONDES).map(([k, [n, , x, y]]) => `<g data-z="${k}" class="bp" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="9"/><title>${n}</title></g>`).join('');
  svg.innerHTML = g;
  const data = (k) => ZONES[k] || PROFONDES[k];
  let target = null, score = 0, turn = 0, order = [];
  svg.querySelectorAll('[data-z]').forEach((n) => n.onclick = () => {
    const k = n.dataset.z; if (deep && ZONES[k]) return;
    svg.querySelectorAll('.on').forEach((x) => x.classList.remove('on')); n.classList.add('on');
    if (target) { const ok = k === target; if (ok) score++; el.querySelector('#bqq').innerHTML = `${ok ? '<b style="color:#237a42">Bien !</b>' : `<b style="color:#b23b3b">Non</b>, c'était : ${data(target)[0]}.`}`; turn++; return setTimeout(next, 900); }
    info.innerHTML = `<b>${data(k)[0]}</b><br>${data(k)[1]}`;
  });
  const next = () => { if (turn >= order.length) { el.querySelector('#bqq').innerHTML = `<b>Score : ${score} / ${order.length}</b>`; target = null; return; } target = order[turn]; el.querySelector('#bqq').innerHTML = `Touche : <b>${data(target)[0]}</b> (${turn + 1}/${order.length})`; };
  el.querySelector('#bq').onclick = () => { order = keys.slice().sort(() => Math.random() - 0.5).slice(0, Math.min(5, keys.length)); score = 0; turn = 0; info.innerHTML = ''; next(); };
}


// ---------------------------------------------------------------------
// Capture-marquage-recapture : estimer l'effectif d'une population inconnue
// ---------------------------------------------------------------------
function cmr(el, o = {}) {
  const fr = (x, d = 0) => x.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d });
  let N = 0, pts = [], marked = new Set(), n1 = 0, tries = [];
  el.innerHTML = `<div class="ix ix-cmr">
    <canvas width="560" height="340" aria-label="Une mare vue de dessus : chaque point est un individu de la population"></canvas>
    <div class="ix-side">
      <p class="small"><b>1.</b> Capture des individus, marque-les et relâche-les. <b>2.</b> Recapture un échantillon : compte les individus marqués. <b>3.</b> Estime l'effectif.</p>
      <label class="field"><span>Individus capturés et marqués : <b id="cn1">60</b></span><input type="range" id="cN1" min="20" max="150" step="10" value="60"></label>
      <div class="row-btns"><button class="btn small" id="cmk">1. Capturer et marquer</button></div>
      <label class="field"><span>Taille de l'échantillon recapturé : <b id="cn2">100</b></span><input type="range" id="cN2" min="30" max="300" step="10" value="100"></label>
      <div class="row-btns"><button class="btn small" id="crc" disabled>2. Recapturer</button><button class="btn ghost small" id="crv" disabled>Révéler la vraie taille</button><button class="btn ghost small" id="cnw">Nouvelle population</button></div>
      <div class="ix-info" aria-live="polite"></div>
    </div></div>`;
  const cv = el.querySelector('canvas'), ctx = cv.getContext('2d'), info = el.querySelector('.ix-info');
  const draw = (hl = new Set()) => {
    ctx.fillStyle = '#d9eef7'; ctx.fillRect(0, 0, 560, 340);
    ctx.fillStyle = '#b9dcea'; ctx.beginPath(); ctx.ellipse(280, 170, 262, 158, 0, 0, Math.PI * 2); ctx.fill();
    pts.forEach(([x, y], i) => { ctx.beginPath(); ctx.arc(x, y, hl.has(i) ? 4.5 : 2.6, 0, Math.PI * 2); ctx.fillStyle = marked.has(i) ? '#d64545' : hl.has(i) ? '#1f2a44' : '#5b7f95'; ctx.fill(); if (hl.has(i)) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.stroke(); } });
  };
  const pick = (k, pool) => { const a = pool.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, k); };
  const fresh = () => {
    N = 300 + Math.floor(Math.random() * 90) * 10; marked = new Set(); tries = []; n1 = 0;
    pts = Array.from({ length: N }, () => { let x, y; do { x = 20 + Math.random() * 520; y = 14 + Math.random() * 312; } while (((x - 280) / 255) ** 2 + ((y - 170) / 150) ** 2 > 1); return [x, y]; });
    el.querySelector('#crc').disabled = true; el.querySelector('#crv').disabled = true; el.querySelector('#cmk').disabled = false;
    info.innerHTML = `Une population vit dans cette mare. Combien d'individus ? Impossible de tous les compter : estime-le.`; draw();
  };
  el.querySelector('#cN1').oninput = (e) => { el.querySelector('#cn1').textContent = e.target.value; };
  el.querySelector('#cN2').oninput = (e) => { el.querySelector('#cn2').textContent = e.target.value; };
  el.querySelector('#cmk').onclick = () => {
    n1 = +el.querySelector('#cN1').value; marked = new Set(pick(n1, pts.map((_, i) => i))); draw();
    el.querySelector('#cmk').disabled = true; el.querySelector('#crc').disabled = false; el.querySelector('#crv').disabled = false;
    info.innerHTML = `<b>${n1} individus marqués</b> (en rouge) et relâchés. Ils se mélangent au reste de la population. Recapture maintenant un échantillon.`;
  };
  el.querySelector('#crc').onclick = () => {
    const n = +el.querySelector('#cN2').value, s = pick(n, pts.map((_, i) => i)), m = s.filter((i) => marked.has(i)).length;
    draw(new Set(s));
    if (!m) { info.innerHTML = `Échantillon de ${n} : <b>aucun individu marqué</b>. Impossible d'estimer : recapture un échantillon plus grand.`; return; }
    const f = m / n, Nh = n1 / f, e = 1 / Math.sqrt(n), lo = n1 / Math.min(1, f + e), hi = f - e > 0 ? n1 / (f - e) : Infinity;
    tries.push(Nh);
    const moy = tries.reduce((x, y) => x + y, 0) / tries.length;
    info.innerHTML = `Échantillon : <b>n = ${n}</b>, dont <b>m = ${m}</b> marqués.<br>Proportion de marqués : f = ${m}/${n} = ${fr(f, 3)}.<br>
      Estimation : N ≈ n₁ / f = ${n1} / ${fr(f, 3)} ≈ <b>${fr(Nh)}</b> individus.<br>
      Intervalle de confiance à 95 % de la proportion : [${fr(Math.max(0, f - e), 3)} ; ${fr(Math.min(1, f + e), 3)}], donc N entre <b>${fr(lo)}</b> et <b>${hi === Infinity ? 'une valeur non bornée' : fr(hi)}</b>.
      ${tries.length > 1 ? `<br>Moyenne de tes ${tries.length} recaptures : <b>${fr(moy)}</b>.` : '<br>Recapture plusieurs fois : la moyenne des estimations est plus fiable.'}`;
  };
  el.querySelector('#crv').onclick = () => { info.innerHTML += `<br><span class="ok-t"><b>Vraie taille : ${N} individus.</b></span> ${tries.length ? 'Compare avec tes estimations. Plus l\'échantillon est grand, plus l\'intervalle est étroit.' : ''}`; el.querySelector('#crv').disabled = true; };
  el.querySelector('#cnw').onclick = fresh;
  fresh();
}

// ---------------------------------------------------------------------
// Intervalle de confiance : effet de la taille de l'échantillon
// ---------------------------------------------------------------------
function intervalle(el, o = {}) {
  const p = o.p ?? 0.3, fr = (x, d = 2) => x.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d });
  el.innerHTML = `<div class="ix ix-ic">
    <svg viewBox="0 0 520 330" role="img" aria-label="Vingt intervalles de confiance calculés sur vingt échantillons"></svg>
    <div class="ix-side">
      <p class="small">${esc(o.texte || '')}</p>
      <label class="field"><span>Taille de chaque échantillon : <b id="icn">50</b></span><input type="range" id="icN" min="0" max="4" step="1" value="1"></label>
      <div class="row-btns"><button class="btn small" id="icgo">Prélever 20 échantillons</button></div>
      <div class="ix-info" aria-live="polite"></div>
    </div></div>`;
  const sizes = [30, 50, 100, 400, 1000], svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const X = (v) => 40 + v * 460;
  const run = () => {
    const n = sizes[+el.querySelector('#icN').value], e = 1 / Math.sqrt(n); let g = '', ins = 0, w = 0;
    [0, 0.25, 0.5, 0.75, 1].forEach((v) => { g += `<line x1="${X(v)}" y1="20" x2="${X(v)}" y2="300" stroke="#eee"/><text x="${X(v)}" y="318" text-anchor="middle" font-size="12">${fr(v)}</text>`; });
    g += `<line x1="${X(p)}" y1="14" x2="${X(p)}" y2="302" stroke="#d64545" stroke-width="2" stroke-dasharray="5 4"/><text x="${X(p) + 6}" y="14" font-size="12" fill="#d64545">vraie proportion ${fr(p)}</text>`;
    for (let k = 0; k < 20; k++) {
      let c = 0; for (let i = 0; i < n; i++) if (Math.random() < p) c++;
      const f = c / n, lo = Math.max(0, f - e), hi = Math.min(1, f + e), ok = lo <= p && p <= hi; if (ok) ins++; w = hi - lo;
      const y = 28 + k * 13.6;
      g += `<line x1="${X(lo)}" y1="${y}" x2="${X(hi)}" y2="${y}" stroke="${ok ? '#2c9a52' : '#c98a00'}" stroke-width="4" stroke-linecap="round"/><circle cx="${X(f)}" cy="${y}" r="3.5" fill="#1f2a44"/>`;
    }
    svg.innerHTML = g;
    info.innerHTML = `Échantillons de <b>${n}</b> : intervalle f ± 1/√${n} = f ± ${fr(e, 3)}.<br><b>${ins} intervalles sur 20</b> contiennent la vraie proportion (en vert). En moyenne, 95 % des intervalles la contiennent.<br>${n >= 400 ? 'Grand échantillon : intervalles étroits, estimation précise.' : 'Petit échantillon : intervalles larges, estimation peu précise.'}`;
  };
  el.querySelector('#icN').oninput = (e) => { el.querySelector('#icn').textContent = sizes[+e.target.value]; };
  el.querySelector('#icgo').onclick = run; run();
}

// ---------------------------------------------------------------------
// Diagramme d'état de l'eau : placer un point (température, pression)
// ---------------------------------------------------------------------
function phases(el, o = {}) {
  // Courbes simplifiées : vaporisation (jusqu'au point critique), fusion quasi verticale, sublimation
  const Tc = 374, Pc = 22.1e6, Tt = 0.01, Pt = 611;
  const pv = (t) => Math.exp(Math.log(Pt) + (Math.log(Pc) - Math.log(Pt)) * (1 - (1 / (t + 273.15) - 1 / (Tc + 273.15)) / (1 / (Tt + 273.15) - 1 / (Tc + 273.15))));
  const etat = (t, P) => { if (t > Tc && P > Pc) return 'fluide supercritique'; if (t <= 0) return P > Pt * Math.exp(0.08 * t) ? 'solide (glace)' : 'gaz (vapeur)'; if (t > Tc) return 'gaz (vapeur)'; return P > pv(t) ? 'liquide' : 'gaz (vapeur)'; };
  const W = 520, H = 320, X = (t) => 50 + (t + 50) / 550 * 450, Y = (P) => 290 - (Math.log10(P) - 2) / 7 * 270;
  const presets = o.presets || [];
  el.innerHTML = `<div class="ix ix-ph"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagramme d'état de l'eau : pression en fonction de la température"></svg>
    <div class="ix-side">
      <label class="field"><span>Température : <b id="pt">15</b> °C</span><input type="range" id="pT" min="-50" max="500" step="5" value="15"></label>
      <label class="field"><span>Pression : <b id="pp">1</b> bar</span><input type="range" id="pP" min="2" max="9" step="0.05" value="5"></label>
      <div class="row-btns">${presets.map((x, i) => `<button class="btn ghost small" data-pr="${i}">${esc(x[0])}</button>`).join('')}</div>
      <div class="ix-info" aria-live="polite"></div></div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  let base = `<rect x="50" y="20" width="450" height="270" fill="none" stroke="#999"/>`;
  [2, 3, 4, 5, 6, 7, 8, 9].forEach((k) => { base += `<line x1="50" y1="${Y(10 ** k)}" x2="500" y2="${Y(10 ** k)}" stroke="#eee"/><text x="44" y="${Y(10 ** k) + 4}" text-anchor="end" font-size="11">10${['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'][k]}</text>`; });
  [-50, 0, 100, 200, 300, 400, 500].forEach((t) => { base += `<text x="${X(t)}" y="305" text-anchor="middle" font-size="11">${t}</text>`; });
  let d = ''; for (let t = 0.01; t <= Tc; t += 4) d += `${d ? 'L' : 'M'}${X(t).toFixed(1)},${Y(pv(t)).toFixed(1)}`;
  base += `<path d="${d}" fill="none" stroke="#2e86ab" stroke-width="2.5"/><line x1="${X(0)}" y1="${Y(Pt)}" x2="${X(-2)}" y2="20" stroke="#2e86ab" stroke-width="2.5"/>`;
  base += `<text x="${X(-30)}" y="${Y(1e7)}" font-size="13" fill="#6a4c93">solide</text><text x="${X(150)}" y="${Y(3e7)}" font-size="13" fill="#2e86ab">liquide</text><text x="${X(250)}" y="${Y(1e4)}" font-size="13" fill="#c98a00">gaz</text>`;
  base += `<text x="275" y="318" text-anchor="middle" font-size="11">Température (°C)</text><text x="12" y="155" font-size="11" transform="rotate(-90 12 155)" text-anchor="middle">Pression (Pa)</text><line x1="50" y1="${Y(101325)}" x2="500" y2="${Y(101325)}" stroke="#d64545" stroke-dasharray="4 4"/><text x="496" y="${Y(101325) - 4}" text-anchor="end" font-size="10" fill="#d64545">pression actuelle au niveau de la mer</text>`;
  const upd = () => {
    const t = +el.querySelector('#pT').value, P = 10 ** +el.querySelector('#pP').value;
    el.querySelector('#pt').textContent = t; el.querySelector('#pp').textContent = (P / 1e5).toLocaleString('fr-FR', { maximumSignificantDigits: 2 });
    svg.innerHTML = base + `<circle cx="${X(t)}" cy="${Y(P)}" r="8" fill="#d64545" stroke="#fff" stroke-width="2"/>`;
    info.innerHTML = `À ${t} °C et ${(P / 1e5).toLocaleString('fr-FR', { maximumSignificantDigits: 2 })} bar, l'eau est à l'état <b>${etat(t, P)}</b>.`;
  };
  el.querySelector('#pT').oninput = upd; el.querySelector('#pP').oninput = upd;
  el.querySelectorAll('[data-pr]').forEach((b) => b.onclick = () => { const [, t, bar, txt] = presets[+b.dataset.pr]; el.querySelector('#pT').value = t; el.querySelector('#pP').value = Math.log10(bar * 1e5); upd(); info.innerHTML += `<br>${esc(txt)}`; });
  upd();
}

// ---------------------------------------------------------------------
// Spectres d'absorption : ADN et ozone face aux UV
// ---------------------------------------------------------------------
function spectre(el, o = {}) {
  const ADN = [[200, 70], [220, 55], [240, 70], [250, 92], [260, 100], [270, 88], [280, 58], [290, 25], [300, 8], [310, 2], [320, 0.5], [340, 0], [400, 0]];
  const O3 = [[200, 4], [220, 25], [240, 85], [255, 100], [260, 98], [270, 78], [280, 42], [290, 14], [300, 3.5], [310, 0.7], [320, 0.1], [340, 0], [400, 0]];
  const at = (S, l) => { for (let i = 1; i < S.length; i++) if (l <= S[i][0]) { const [a, b] = S[i - 1], [c, d] = S[i]; return b + (d - b) * (l - a) / (c - a); } return 0; };
  const X = (l) => 50 + (l - 200) / 200 * 450, Y = (v) => 270 - v * 2.4;
  const dom = (l) => (l < 280 ? 'UV-C' : l < 315 ? 'UV-B' : 'UV-A');
  el.innerHTML = `<div class="ix ix-sp"><svg viewBox="0 0 520 310" role="img" aria-label="Spectres d'absorption de l'ADN et de l'ozone"></svg>
    <div class="ix-side"><label class="field"><span>Longueur d'onde : <b id="sl">260</b> nm</span><input type="range" id="sL" min="200" max="400" step="1" value="260"></label>
    <div class="ix-info" aria-live="polite"></div><p class="small muted">Valeurs simplifiées.</p></div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const path = (S) => S.map(([l, v], i) => `${i ? 'L' : 'M'}${X(l)},${Y(v)}`).join('');
  let base = `<rect x="${X(200)}" y="30" width="${X(280) - X(200)}" height="240" fill="#6a4c93" opacity=".08"/><rect x="${X(280)}" y="30" width="${X(315) - X(280)}" height="240" fill="#d64545" opacity=".08"/><rect x="${X(315)}" y="30" width="${X(400) - X(315)}" height="240" fill="#c98a00" opacity=".08"/>`;
  base += `<text x="${X(240)}" y="24" text-anchor="middle" font-size="12">UV-C</text><text x="${X(297)}" y="24" text-anchor="middle" font-size="12">UV-B</text><text x="${X(357)}" y="24" text-anchor="middle" font-size="12">UV-A</text>`;
  [0, 50, 100].forEach((v) => { base += `<text x="44" y="${Y(v) + 4}" text-anchor="end" font-size="11">${v} %</text><line x1="50" y1="${Y(v)}" x2="500" y2="${Y(v)}" stroke="#eee"/>`; });
  [200, 250, 300, 350, 400].forEach((l) => { base += `<text x="${X(l)}" y="288" text-anchor="middle" font-size="11">${l}</text>`; });
  base += `<text x="275" y="306" text-anchor="middle" font-size="11">Longueur d'onde (nm)</text><path d="${path(ADN)}" fill="none" stroke="#2e86ab" stroke-width="3"/><path d="${path(O3)}" fill="none" stroke="#2c9a52" stroke-width="3" stroke-dasharray="7 4"/>
    <text x="${X(330)}" y="${Y(85)}" font-size="12" fill="#2e86ab">— ADN</text><text x="${X(330)}" y="${Y(72)}" font-size="12" fill="#2c9a52">- - Ozone</text>`;
  const upd = () => {
    const l = +el.querySelector('#sL').value, a = at(ADN, l), z = at(O3, l);
    el.querySelector('#sl').textContent = l;
    svg.innerHTML = base + `<line x1="${X(l)}" y1="30" x2="${X(l)}" y2="270" stroke="#222" stroke-width="1.5"/><circle cx="${X(l)}" cy="${Y(a)}" r="5" fill="#2e86ab"/><circle cx="${X(l)}" cy="${Y(z)}" r="5" fill="#2c9a52"/>`;
    info.innerHTML = `<b>${l} nm (${dom(l)})</b><br>Absorption par l'ADN : ${Math.round(a)} %<br>Absorption par l'ozone : ${Math.round(z)} %<br>${a > 30 && z > 50 ? 'Ces UV abîment l\'ADN, mais l\'ozone les arrête en grande partie : la couche d\'ozone protège le vivant.' : a > 20 ? 'Ces UV abîment l\'ADN et l\'ozone les filtre peu : ils atteignent en partie le sol (coups de soleil, cancers de la peau).' : 'L\'ADN absorbe peu ces UV : ils sont moins dangereux pour lui, mais pénètrent profondément la peau.'}`;
  };
  el.querySelector('#sL').oninput = upd; upd();
}

// ---------------------------------------------------------------------
// Bilan radiatif : albédo, effet de serre et température d'équilibre
// ---------------------------------------------------------------------
function bilan(el) {
  const S = 1361, sig = 5.67e-8;
  el.innerHTML = `<div class="ix ix-bil"><svg viewBox="0 0 520 300" role="img" aria-label="Schéma du bilan radiatif de la Terre"></svg>
    <div class="ix-side">
      <label class="field"><span>Albédo de la Terre : <b id="ba">0,30</b></span><input type="range" id="bA" min="0.10" max="0.60" step="0.01" value="0.30"></label>
      <label class="field"><span>Effet de serre (part des infrarouges retenus) : <b id="be">78</b> %</span><input type="range" id="bE" min="0" max="95" step="1" value="78"></label>
      <div class="row-btns"><button class="btn ghost small" data-p="0">Terre actuelle</button><button class="btn ghost small" data-p="1">Sans effet de serre</button><button class="btn ghost small" data-p="2">Plus de glaces</button><button class="btn ghost small" data-p="3">Plus de GES</button></div>
      <div class="ix-info" aria-live="polite"></div><p class="small muted">Modèle simplifié à une couche d'atmosphère.</p></div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const P = [[0.30, 78], [0.30, 0], [0.45, 78], [0.30, 85]];
  const upd = () => {
    const al = +el.querySelector('#bA').value, e = +el.querySelector('#bE').value / 100;
    const recu = S / 4, refl = recu * al, abs = recu - refl, T = Math.pow(abs / (sig * (1 - e / 2)), 0.25), tc = T - 273.15;
    el.querySelector('#ba').textContent = al.toFixed(2).replace('.', ','); el.querySelector('#be').textContent = Math.round(e * 100);
    const w = (v) => Math.max(2, v / 12);
    svg.innerHTML = `<rect x="0" y="210" width="520" height="90" fill="${tc > 20 ? '#e8b37a' : tc < 0 ? '#e8f2f7' : '#9fcf8f'}"/><rect x="0" y="60" width="520" height="150" fill="#cfe6f5" opacity="${0.25 + e * 0.6}"/>
      <text x="10" y="80" font-size="12">Atmosphère</text><text x="10" y="232" font-size="12">Surface</text>
      <line x1="120" y1="0" x2="160" y2="205" stroke="#f2b705" stroke-width="${w(recu)}"/><text x="60" y="30" font-size="12">Reçu : ${Math.round(recu)} W/m²</text>
      <line x1="170" y1="205" x2="230" y2="10" stroke="#ffe48a" stroke-width="${w(refl)}"/><text x="236" y="22" font-size="12">Réfléchi : ${Math.round(refl)} W/m²</text>
      <line x1="360" y1="205" x2="380" y2="10" stroke="#d64545" stroke-width="${w(abs)}" stroke-dasharray="6 4"/><text x="392" y="22" font-size="12">IR vers l'espace :</text><text x="392" y="38" font-size="12">${Math.round(abs)} W/m²</text>
      <path d="M420 200 Q450 120 420 70" fill="none" stroke="#d64545" stroke-width="${2 + e * 8}" opacity=".7"/><text x="430" y="150" font-size="11">IR renvoyés</text><text x="430" y="164" font-size="11">vers le sol</text>
      <text x="260" y="270" text-anchor="middle" font-size="22" font-weight="700">${tc.toFixed(0)} °C</text>`;
    info.innerHTML = `Température moyenne d'équilibre de la surface : <b>${tc.toFixed(0)} °C</b>.<br>À l'équilibre, la Terre émet vers l'espace autant d'énergie qu'elle en absorbe (${Math.round(abs)} W/m²). ${e === 0 ? 'Sans effet de serre, la Terre serait gelée (environ −18 °C).' : al > 0.35 ? 'Plus de surfaces claires (glaces) : plus d\'énergie réfléchie, la Terre se refroidit.' : e > 0.8 ? 'Plus de gaz à effet de serre : plus d\'infrarouges retenus, la surface se réchauffe jusqu\'à un nouvel équilibre.' : ''}`;
  };
  el.querySelector('#bA').oninput = upd; el.querySelector('#bE').oninput = upd;
  el.querySelectorAll('[data-p]').forEach((b) => b.onclick = () => { const [al, e] = P[+b.dataset.p]; el.querySelector('#bA').value = al; el.querySelector('#bE').value = e; upd(); });
  upd();
}

// ---------------------------------------------------------------------
// Schéma bilan à compléter : toucher une étiquette, puis une case
// ---------------------------------------------------------------------
function legende(el, o) {
  const N = o.nodes, E = o.edges || [], W = o.w || 560, H = o.h || 420;
  const ans = {}; let pick = null;
  const bank = N.filter((n) => !n.fixe).map((n) => n.label).sort(() => Math.random() - 0.5);
  el.innerHTML = `<div class="ix ix-leg" style="grid-template-columns:1fr">
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.titreSchema || 'Schéma à compléter')}"></svg>
    <div class="leg-bank" role="list">${bank.map((l, i) => `<button class="btn ghost small" role="listitem" data-l="${i}">${esc(l)}</button>`).join('')}</div>
    <div class="row-btns"><button class="btn small" id="lgv">Vérifier</button><button class="btn ghost small" id="lgr">Recommencer</button><button class="btn ghost small" id="lgs">Voir la solution</button><button class="btn ghost small" id="lgm">🧠 De mémoire sur papier</button></div>
    <div class="lg-mem" hidden></div>
    <div class="ix-info" aria-live="polite">Touche une étiquette, puis la case où elle va.</div>
    <p class="small muted">${E.some((e) => e[2] === 'nerf') ? '— message nerveux ' : E.some((e) => e[2] === 'etape') ? '→ étapes successives ' : ''}${E.some((e) => e[2] === 'sang') ? ' · - - - transport par le sang ' : ''}${E.some((e) => e[2] === 'inhib') ? ' · <span style="color:#d64545">⊖ rétrocontrôle négatif</span>' : ''}</p></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const box = (n) => [n.x - n.w / 2, n.y - 19, n.w, 38];
  const edge = ([f, t, k]) => {
    const A = N.find((n) => n.id === f), B = N.find((n) => n.id === t);
    let x1 = A.x, y1 = A.y + (B.y > A.y ? 19 : -19), x2 = B.x, y2 = B.y + (B.y > A.y ? -21 : 21);
    if (Math.abs(A.y - B.y) < 5) { const d = B.x > A.x ? 1 : -1; x1 = A.x + d * A.w / 2; y1 = A.y; x2 = B.x - d * (B.w / 2 + 3); y2 = B.y; }
    if (k === 'inhib') { const cx = Math.min(W - 14, Math.max(A.x + A.w / 2, B.x + B.w / 2) + 34); return `<path d="M${A.x + A.w / 2},${A.y} C${cx},${A.y} ${cx},${B.y} ${B.x + B.w / 2 + 4},${B.y}" fill="none" stroke="#d64545" stroke-width="2" marker-end="url(#ah-r)"/><text x="${cx - 6}" y="${(A.y + B.y) / 2}" font-size="16" fill="#d64545">⊖</text>`; }
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${k === 'sang' ? '#c0392b' : '#2e86ab'}" stroke-width="2" ${k === 'sang' ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah-${k === 'sang' ? 's' : 'n'})"/>`;
  };
  const draw = (check = false) => {
    svg.innerHTML = `<defs>${[['n', '#2e86ab'], ['s', '#c0392b'], ['r', '#d64545']].map(([k, c]) => `<marker id="ah-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join('')}</defs>` +
      (o.zones || []).map((z) => `<rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="10" fill="${z.c}" opacity=".18"/><text x="${z.x + 8}" y="${z.y + 16}" font-size="12" font-weight="700" fill="${z.c}">${esc(z.t)}</text>`).join('') +
      E.map(edge).join('') +
      N.map((n) => { const [x, y, w, h] = box(n), v = n.fixe ? n.label : ans[n.id]; const st = check && !n.fixe ? (v === n.label ? '#2c9a52' : '#d64545') : n.fixe ? '#888' : '#6c4ce0';
        return `<g class="leg-slot" data-n="${n.id}" style="cursor:${n.fixe ? 'default' : 'pointer'}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${n.fixe ? '#f4f1ea' : v ? '#efeaff' : '#fff'}" stroke="${st}" stroke-width="${n.fixe ? 1 : 2}" ${!v && !n.fixe ? 'stroke-dasharray="5 4"' : ''}/><text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-size="${(v || '').length > 24 ? 13 : 16}" font-weight="${n.fixe ? 400 : 600}">${esc(v || '?')}</text></g>`; }).join('');
    svg.querySelectorAll('.leg-slot').forEach((g) => g.onclick = () => {
      const n = N.find((x) => x.id === g.dataset.n); if (n.fixe) return;
      if (pick == null) { if (ans[n.id]) { delete ans[n.id]; draw(); } return; }
      Object.keys(ans).forEach((k) => { if (ans[k] === bank[pick]) delete ans[k]; });
      ans[n.id] = bank[pick]; pick = null; el.querySelectorAll('[data-l]').forEach((b) => b.classList.remove('on')); draw(); used();
    });
  };
  const used = () => el.querySelectorAll('[data-l]').forEach((b) => b.classList.toggle('used', Object.values(ans).includes(bank[+b.dataset.l])));
  el.querySelectorAll('[data-l]').forEach((b) => b.onclick = () => { pick = +b.dataset.l; el.querySelectorAll('[data-l]').forEach((x) => x.classList.toggle('on', x === b)); info.textContent = `« ${bank[pick]} » : touche maintenant la bonne case.`; });
  el.querySelector('#lgv').onclick = () => { const S = N.filter((n) => !n.fixe), ok = S.filter((n) => ans[n.id] === n.label).length; draw(true); info.innerHTML = ok === S.length ? `<b class="ok-t">Schéma complet et juste !</b> ${esc(o.conclusion || '')}` : `<b>${ok} / ${S.length}</b> cases justes. Les cases en rouge sont à corriger : touche-les pour les vider.`; };
  el.querySelector('#lgr').onclick = () => { Object.keys(ans).forEach((k) => delete ans[k]); pick = null; used(); draw(); info.textContent = 'Touche une étiquette, puis la case où elle va.'; };
  el.querySelector('#lgm').onclick = () => {
    const box = el.querySelector('.lg-mem'), S = N.filter((n) => !n.fixe);
    svg.style.display = 'none'; el.querySelector('.leg-bank').style.display = 'none'; box.hidden = false;
    box.innerHTML = `<div class="card"><p><b>Défi mémoire :</b> prends une feuille et refais ce schéma <b>sans regarder</b> : ${S.length} cases à retrouver, avec les flèches. Quand tu as fini, corrige-toi.</p><button class="btn small" id="lgc">J'ai fini, je corrige</button></div>`;
    box.querySelector('#lgc').onclick = () => { N.forEach((n) => { if (!n.fixe) ans[n.id] = n.label; }); svg.style.display = ''; draw(); box.innerHTML = `<div class="card"><p><b>Coche ce que tu avais juste sur ta feuille :</b></p><ul class="go-fia">${S.map((n) => `<li><label><input type="checkbox"> ${esc(n.label)}</label></li>`).join('')}</ul><p class="small" id="lgsc"></p></div>`;
      const upd = () => { const k = box.querySelectorAll('input:checked').length; box.querySelector('#lgsc').innerHTML = `<b>${k} / ${S.length}</b>. ${k === S.length ? 'Schéma maîtrisé, bravo ! 🎉' : k >= S.length / 2 ? 'Presque : refais-le demain pour le fixer.' : 'Relis-le, puis réessaie : c\'est en le refaisant qu\'on le retient.'}`; };
      box.querySelectorAll('input').forEach((i) => i.onchange = upd); upd(); };
  };
  el.querySelector('#lgs').onclick = () => { N.forEach((n) => { if (!n.fixe) ans[n.id] = n.label; }); used(); draw(true); info.innerHTML = esc(o.conclusion || ''); };
  draw();
}

// ---------------------------------------------------------------------
// Rétrocontrôle : sécrétions pulsatiles de CRH, ACTH et cortisol, injection de cortisol
// ---------------------------------------------------------------------
function retro(el) {
  const T = 175, X = (t) => 50 + t / T * 450, Y = (v) => 260 - v * 21;
  el.innerHTML = `<div class="ix ix-ret"><svg viewBox="0 0 520 300" role="img" aria-label="Concentrations sanguines de CRH, ACTH et cortisol au cours du temps"></svg>
    <div class="ix-side"><label class="field"><span>Moment de l'injection de cortisol : <b id="rt">100</b> min</span><input type="range" id="rT" min="20" max="150" step="5" value="100"></label>
    <div class="row-btns"><button class="btn small" id="rgo">Injecter du cortisol</button><button class="btn ghost small" id="r0">Sans injection</button></div>
    <div class="ix-info" aria-live="polite"></div><p class="small muted">Courbes modélisées, valeurs simplifiées (pmol/L).</p></div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const draw = (inj) => {
    const c = { CRH: [], ACTH: [], cortisol: [] };
    for (let t = 0; t <= T; t += 1) {
      const ph = Math.sin((t / 21) * 2 * Math.PI - 1.2), after = inj != null && t >= inj, k = after ? Math.exp(-(t - inj) / 4) : 1;
      c.CRH.push([t, (3.5 + 2 * ph) * k + (after ? 0.1 * (1 - k) : 0)]);
      c.ACTH.push([t, (6.2 + 3.8 * ph) * k + (after ? 0.3 * (1 - k) : 0)]);
      c.cortisol.push([t, after ? 0.9 + 1.9 * (1 - Math.exp(-(t - inj) / 2)) : 0.9 + 0.3 * Math.sin((t / 21) * 2 * Math.PI - 2)]);
    }
    const col = { CRH: '#8d5a3b', ACTH: '#2c9a52', cortisol: '#d64545' };
    let g = `<rect x="50" y="20" width="450" height="240" fill="none" stroke="#999"/>`;
    [0, 5, 10].forEach((v) => { g += `<text x="44" y="${Y(v) + 4}" text-anchor="end" font-size="11">${v}</text><line x1="50" y1="${Y(v)}" x2="500" y2="${Y(v)}" stroke="#eee"/>`; });
    [0, 50, 100, 150].forEach((t) => { g += `<text x="${X(t)}" y="276" text-anchor="middle" font-size="11">${t}</text>`; });
    g += `<text x="275" y="294" text-anchor="middle" font-size="11">Temps (min)</text>`;
    if (inj != null) g += `<line x1="${X(inj)}" y1="20" x2="${X(inj)}" y2="260" stroke="#222" stroke-dasharray="4 4"/><text x="${X(inj) + 4}" y="32" font-size="11">injection</text>`;
    Object.entries(c).forEach(([k, pts], i) => { g += `<polyline fill="none" stroke="${col[k]}" stroke-width="2.5" points="${pts.map(([t, v]) => `${X(t)},${Y(v)}`).join(' ')}"/><text x="430" y="${48 + i * 16}" font-size="12" fill="${col[k]}">${k}</text>`; });
    svg.innerHTML = g;
    info.innerHTML = inj == null ? "Sans injection : les trois hormones sont sécrétées par pics réguliers. Chaque pic de CRH est suivi d'un pic d'ACTH, puis de cortisol." : `Après l'injection à ${inj} min, le cortisol sanguin augmente et les sécrétions de <b>CRH</b> et d'<b>ACTH</b> s'effondrent : le cortisol <b>freine</b> l'hypothalamus et l'hypophyse. C'est un <b>rétrocontrôle négatif</b>, possible car ces cellules possèdent des récepteurs au cortisol.`;
  };
  el.querySelector('#rT').oninput = (e) => { el.querySelector('#rt').textContent = e.target.value; };
  el.querySelector('#rgo').onclick = () => draw(+el.querySelector('#rT').value);
  el.querySelector('#r0').onclick = () => draw(null);
  draw(null);
}

// ---------------------------------------------------------------------
// Synapse à GABA : hyperpolarisation, benzodiazépine, antagoniste
// ---------------------------------------------------------------------
function gaba(el) {
  const C = { gaba: ['GABA seul', 6, 'Le GABA ouvre les canaux à ions chlorure (Cl⁻) : ils entrent dans le neurone, qui s\'hyperpolarise. Le neurone de l\'hypothalamus est freiné.'],
    benzo: ['GABA + benzodiazépine', 12, 'La benzodiazépine se fixe sur un site du récepteur différent de celui du GABA : le canal s\'ouvre plus largement, plus d\'ions Cl⁻ entrent, l\'hyperpolarisation est plus forte. L\'hypothalamus est davantage freiné : moins de CRH, donc moins de cortisol.'],
    picro: ['GABA + picrotoxine', 0.8, 'La picrotoxine bloque le récepteur au GABA : presque plus d\'hyperpolarisation. Le frein disparaît : l\'axe du stress s\'emballe, comme dans un stress chronique.'],
    benzoSeul: ['Benzodiazépine sans GABA', 0, 'Sans GABA, la benzodiazépine seule n\'ouvre pas le canal : elle renforce l\'effet du GABA, elle ne le remplace pas.'] };
  el.innerHTML = `<div class="ix ix-gaba"><svg viewBox="0 0 520 280" role="img" aria-label="Potentiel de membrane d'un neurone de l'hypothalamus"></svg>
    <div class="ix-side"><p class="small">Un neurone de l'hypothalamus reçoit du GABA, neurotransmetteur <b>inhibiteur</b>. Choisis une situation.</p>
    <div class="row-btns" style="flex-direction:column;align-items:stretch">${Object.entries(C).map(([k, v]) => `<button class="btn ghost small" data-g="${k}">${esc(v[0])}</button>`).join('')}</div>
    <div class="ix-info" aria-live="polite"></div><p class="small muted">Tracés modélisés.</p></div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const X = (t) => 60 + t * 4.4, Y = (v) => 60 + (v + 60) * -7 + 40;
  const draw = (k) => {
    let g = `<rect x="60" y="30" width="440" height="210" fill="none" stroke="#999"/>`;
    [-60, -70, -80].forEach((v) => { g += `<text x="54" y="${Y(v) + 4}" text-anchor="end" font-size="11">${v} mV</text><line x1="60" y1="${Y(v)}" x2="500" y2="${Y(v)}" stroke="#eee"/>`; });
    g += `<text x="280" y="262" text-anchor="middle" font-size="11">Temps</text><line x1="${X(20)}" y1="30" x2="${X(20)}" y2="240" stroke="#2c9a52" stroke-dasharray="4 4"/><text x="${X(20) + 4}" y="44" font-size="11" fill="#2c9a52">arrivée du GABA</text>`;
    const amp = k ? C[k][1] : 6, pts = [];
    for (let t = 0; t <= 100; t++) { const d = t < 20 ? 0 : amp * ((t - 20) / 6) * Math.exp(1 - (t - 20) / 6); pts.push(`${X(t)},${Y(-60 - d)}`); }
    g += `<polyline fill="none" stroke="#6c4ce0" stroke-width="3" points="${pts.join(' ')}"/>`;
    svg.innerHTML = g; if (k) info.innerHTML = `<b>${esc(C[k][0])}</b> : hyperpolarisation de ${C[k][1]} mV.<br>${esc(C[k][2])}`;
    el.querySelectorAll('[data-g]').forEach((b) => b.classList.toggle('on', b.dataset.g === k));
  };
  el.querySelectorAll('[data-g]').forEach((b) => b.onclick = () => draw(b.dataset.g));
  draw('gaba');
}

// ---------------------------------------------------------------------
// Animation : le cycle actine-myosine (lecture, pause, étape par étape, sous-titres)
// ---------------------------------------------------------------------
function contraction(el) {
  const PH = [
    ['Repos', 1.6, "Muscle au repos : pas de Ca²⁺ dans le cytoplasme. Les sites de fixation de la myosine sur l'actine sont masqués."],
    ['Arrivée du calcium', 1.6, "Un message nerveux arrive : le réticulum sarcoplasmique libère du Ca²⁺. Les sites de fixation de l'actine sont dégagés (points jaunes)."],
    ['Formation du pont', 1.2, "La tête de myosine, armée par l'hydrolyse d'un ATP (elle porte ADP + Pi), se fixe sur l'actine : c'est le pont actine-myosine."],
    ['Bascule', 1.8, "La tête bascule en libérant ADP et Pi : elle tire le filament d'actine vers le centre du sarcomère. C'est le « coup de rame »."],
    ['Fixation d\'un ATP', 1.2, "Un nouvel ATP se fixe sur la tête : le pont se rompt, la tête se détache de l'actine."],
    ['Hydrolyse de l\'ATP', 1.5, "L'ATP est hydrolysé (ATP → ADP + Pi) : l'énergie libérée redresse la tête, prête pour un nouveau cycle un peu plus loin."],
  ];
  el.innerHTML = `<div class="ix ix-anim" style="display:block">
    <canvas width="640" height="300" aria-label="Animation du cycle de contraction : têtes de myosine et filament d'actine"></canvas>
    <div class="anim-cap" aria-live="polite"><b id="acT"></b> <span id="acD"></span></div>
    <div class="row-btns"><button class="btn small" id="acP">⏸ Pause</button><button class="btn ghost small" id="acN">Étape suivante →</button>
      <label class="small anim-v">Vitesse <input type="range" id="acV" min="0.4" max="2" step="0.1" value="1"></label></div>
    <div class="row-btns"><label class="small"><input type="checkbox" id="acA" checked> ATP présent</label><label class="small"><input type="checkbox" id="acC" checked> Ca²⁺ présent</label></div>
    <div class="anim-steps">${PH.map((p, i) => `<span data-i="${i}">${i + 1}. ${esc(p[0])}</span>`).join('')}</div></div>`;
  const cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
  const L = 112, BY = 222, HX = [180, 320, 460], STEP = 2 * L * Math.sin(25 * Math.PI / 180), AY = 92;
  let ph = 0, t = 0, run = true, off = 0, last = 0, speed = 1, raf = 0;
  const atp = () => el.querySelector('#acA').checked, ca = () => el.querySelector('#acC').checked;
  const ease = (x) => x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
  const head = (bx, ang, att, cargo) => {
    const r = ang * Math.PI / 180, tx = bx + L * Math.sin(r), ty = att ? AY + 12 : BY - L * Math.cos(r) + 26;
    ctx.strokeStyle = '#6a4c93'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx, BY - 12); ctx.lineTo(tx, ty + 14); ctx.stroke();
    ctx.fillStyle = '#8e6bd1'; ctx.beginPath(); ctx.ellipse(tx, ty, 17, 13, r, 0, Math.PI * 2); ctx.fill();
    if (cargo) { ctx.fillStyle = cargo === 'ATP' ? '#e4572e' : '#f3a712'; ctx.beginPath(); ctx.roundRect(tx + 12, ty - 8, cargo === 'ATP' ? 34 : 54, 18, 8); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '700 11px system-ui'; ctx.fillText(cargo, tx + 17, ty + 5); }
  };
  const draw = () => {
    const k = PH[ph][1] ? Math.min(1, t / PH[ph][1]) : 1, e = ease(k);
    ctx.clearRect(0, 0, 640, 300); ctx.fillStyle = '#fbf6ff'; ctx.fillRect(0, 0, 640, 300);
    // actine (décalage pendant la bascule)
    const shift = off + (ph === 3 ? -STEP * e : 0), sitesOn = ph >= 1 && ca();
    for (let x = ((shift % 19.4) + 19.4) % 19.4 - 20; x < 660; x += 19.4) { ctx.fillStyle = '#e07a5f'; ctx.beginPath(); ctx.arc(x, AY - 6, 9, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x + 9.7, AY + 6, 9, 0, 7); ctx.fill(); }
    for (let x = ((shift % STEP) + STEP) % STEP + HX[0] % STEP + 18 - STEP; x < 660; x += STEP) { ctx.fillStyle = sitesOn ? '#ffd23f' : 'rgba(0,0,0,0)'; ctx.beginPath(); ctx.arc(x, AY + 14, 5, 0, 7); ctx.fill(); }
    ctx.strokeStyle = '#2e86ab'; ctx.lineWidth = 4; ctx.globalAlpha = sitesOn ? 0.25 : 0.9; ctx.beginPath(); ctx.moveTo(0, AY + (sitesOn ? -2 : 14)); ctx.lineTo(640, AY + (sitesOn ? -2 : 14)); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.fillStyle = '#333'; ctx.font = '12px system-ui'; ctx.fillText('Filament fin d\'actine', 10, 20); ctx.fillText('Filament épais de myosine', 10, 290);
    ctx.fillStyle = '#d64545'; ctx.fillText('← vers le centre du sarcomère', 440, 20); ctx.fillStyle = '#2e86ab'; ctx.fillText(sitesOn ? 'tropomyosine déplacée' : 'tropomyosine (masque les sites)', 10, AY + 38);
    // ions calcium
    if (ph >= 1 && ca()) for (let i = 0; i < 9; i++) { const x = 40 + i * 68, y = 40 + ((i * 37) % 30) + (ph === 1 ? (1 - e) * -30 : 0); ctx.fillStyle = '#2c9a52'; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '700 7px system-ui'; ctx.fillText('Ca', x - 5, y + 3); }
    // myosine
    ctx.fillStyle = '#4b3a78'; ctx.fillRect(90, BY - 12, 460, 24);
    let ang = 25, att = false, cargo = 'ADP + Pi';
    if (ph === 2) { att = e > 0.5; } if (ph === 3) { ang = 25 - 50 * e; att = true; cargo = e < 0.3 ? 'ADP + Pi' : ''; }
    if (ph === 4) { ang = -25; att = e < 0.4; cargo = 'ATP'; } if (ph === 5) { ang = -25 + 50 * e; cargo = e < 0.5 ? 'ATP' : 'ADP + Pi'; }
    HX.forEach((x) => head(x, ang, att, x === HX[1] ? cargo : ''));
    el.querySelectorAll('.anim-steps span').forEach((s) => s.classList.toggle('on', +s.dataset.i === ph));
    el.querySelector('#acT').textContent = `${ph + 1}. ${PH[ph][0]} :`; el.querySelector('#acD').textContent = PH[ph][2];
  };
  const next = () => {
    if (ph === 0) ph = 1;
    else if (ph === 1) { if (!ca()) { t = 0; return; } ph = 2; }
    else if (ph === 3) { if (!atp()) { t = PH[3][1]; return; } off -= STEP; ph = 4; }
    else ph = ph === 5 ? (ca() ? 2 : 0) : ph + 1;
    t = 0;
  };
  const loop = (ts) => {
    if (!el.isConnected) return;
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
    if (run) { t += dt * speed; if (t >= PH[ph][1] + 0.4) next(); }
    draw();
    if (ph === 3 && !atp() && t >= PH[3][1]) el.querySelector('#acD').textContent = 'Sans ATP, la tête ne peut pas se détacher : les ponts restent bloqués. C\'est la rigidité cadavérique.';
    if (ph === 1 && !ca()) el.querySelector('#acD').textContent = 'Sans Ca²⁺, les sites restent masqués : aucun pont ne se forme, le muscle reste relâché.';
    raf = requestAnimationFrame(loop);
  };
  el.querySelector('#acP').onclick = (ev) => { run = !run; ev.target.textContent = run ? '⏸ Pause' : '▶ Lecture'; };
  el.querySelector('#acN').onclick = () => { run = false; el.querySelector('#acP').textContent = '▶ Lecture'; t = PH[ph][1]; draw(); next(); t = PH[ph][1]; draw(); };
  el.querySelector('#acV').oninput = (ev) => { speed = +ev.target.value; };
  el.querySelectorAll('#acA,#acC').forEach((c) => c.onchange = () => { ph = 0; t = 0; });
  raf = requestAnimationFrame(loop);
}

// ---------------------------------------------------------------------
// Lire un graphique : relever, comparer, conclure (avec curseur de lecture)
// ---------------------------------------------------------------------
function graphe(el, o) {
  const S = o.series, xs = S.flatMap((s) => s.pts.map((p) => p[0])), ys = S.flatMap((s) => s.pts.map((p) => p[1]));
  const x0 = o.xmin ?? Math.min(...xs), x1 = o.xmax ?? Math.max(...xs), y0 = o.ymin ?? Math.min(0, ...ys), y1 = o.ymax ?? Math.max(...ys) * 1.1;
  const X = (x) => 60 + (x - x0) / (x1 - x0) * 440, Y = (y) => 250 - (y - y0) / (y1 - y0) * (S.length > 1 ? 210 : 220);
  const fr = (v) => (+v).toLocaleString('fr-FR', { maximumFractionDigits: 2 });
  el.innerHTML = `<div class="ix ix-gr" style="display:block"><svg viewBox="0 0 520 300" role="img" aria-label="${esc(o.titreGraphe || 'Graphique')}"></svg>
    <p class="small muted" id="grRead">Touche ou survole le graphique pour lire les valeurs.</p>
    <ol class="gr-q">${o.questions.map((q, i) => `<li data-i="${i}"><p>${esc(q.q)}</p>${q.type === 'num' ? `<div class="row-btns"><input type="text" inputmode="decimal" class="gr-in" size="7" aria-label="Ta réponse"> <span class="small">${esc(q.unit || '')}</span><button class="btn small">Vérifier</button></div>` : `<div class="row-btns">${q.o.map((x, k) => `<button class="btn ghost small" data-k="${k}">${esc(x)}</button>`).join('')}</div>`}<p class="rv-fb small"></p></li>`).join('')}</ol>
    ${o.source ? `<p class="small muted">${esc(o.source)}</p>` : ''}</div>`;
  const svg = el.querySelector('svg');
  let g = `<rect x="60" y="30" width="440" height="220" fill="none" stroke="#999"/>`;
  const ticks = (a, b, n) => { const st = (b - a) / n; return Array.from({ length: n + 1 }, (_, i) => a + i * st); };
  ticks(y0, y1, 5).forEach((v) => { g += `<line x1="60" y1="${Y(v)}" x2="500" y2="${Y(v)}" stroke="#eee"/><text x="54" y="${Y(v) + 4}" text-anchor="end" font-size="11">${fr(Math.round(v * 10) / 10)}</text>`; });
  ticks(x0, x1, 6).forEach((v) => { g += `<line x1="${X(v)}" y1="30" x2="${X(v)}" y2="250" stroke="#f2f2f2"/><text x="${X(v)}" y="266" text-anchor="middle" font-size="11">${fr(Math.round(v))}</text>`; });
  g += `<text x="280" y="290" text-anchor="middle" font-size="12">${esc(o.xlabel)}</text><text x="14" y="140" font-size="12" transform="rotate(-90 14 140)" text-anchor="middle">${esc(o.ylabel)}</text>`;
  S.forEach((s, i) => { g += `<polyline fill="none" stroke="${s.col}" stroke-width="3" points="${s.pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}"/>${s.pts.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.5" fill="${s.col}"/>`).join('')}<text x="64" y="${12 + i * 14}" font-size="12" fill="${s.col}" font-weight="700">— ${esc(s.nom)}</text>`; });
  svg.innerHTML = g + '<g id="grCur"></g>';
  const cur = svg.querySelector('#grCur'), read = el.querySelector('#grRead');
  const move = (ev) => { const r = svg.getBoundingClientRect(), px = ((ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left) / r.width * 520, x = x0 + (px - 60) / 440 * (x1 - x0); if (x < x0 || x > x1) return;
    const vals = S.map((s) => { let best = s.pts[0]; s.pts.forEach((p) => { if (Math.abs(p[0] - x) < Math.abs(best[0] - x)) best = p; }); return [s, best]; });
    cur.innerHTML = `<line x1="${X(vals[0][1][0])}" y1="30" x2="${X(vals[0][1][0])}" y2="250" stroke="#222" stroke-dasharray="3 3"/>` + vals.map(([s, p]) => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="none" stroke="${s.col}" stroke-width="2"/>`).join('');
    read.innerHTML = vals.map(([s, p]) => `<b style="color:${s.col}">${esc(s.nom)}</b> : ${esc(o.xlabel.split('(')[0].trim())} = ${fr(p[0])} → ${fr(p[1])} ${esc(o.yunit || '')}`).join(' · '); };
  svg.addEventListener('mousemove', move); svg.addEventListener('touchstart', move, { passive: true }); svg.addEventListener('touchmove', move, { passive: true });
  el.querySelectorAll('.gr-q li').forEach((li) => { const q = o.questions[+li.dataset.i], fb = li.querySelector('.rv-fb');
    const res = (good, extra) => { fb.className = 'rv-fb small ' + (good ? 'good' : 'bad'); fb.innerHTML = `<b>${good ? 'Bien lu ! 🎯' : 'Pas tout à fait.'}</b> ${esc(extra)}`; };
    if (q.type === 'num') li.querySelector('button').onclick = () => { const v = parseFloat(String(li.querySelector('input').value).replace(',', '.')); if (isNaN(v)) return; res(Math.abs(v - q.rep) <= (q.tol ?? Math.abs(q.rep) * 0.05), `${Math.abs(v - q.rep) <= (q.tol ?? Math.abs(q.rep) * 0.05) ? '' : `Réponse attendue : environ ${fr(q.rep)} ${q.unit || ''}. `}${q.e}`); };
    else li.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => { const good = +b.dataset.k === q.a; b.classList.add(good ? 'good' : 'bad'); res(good, q.e); }); });
}

// ---------------------------------------------------------------------
// Fibre nerveuse : seuil, loi du tout ou rien, codage en fréquence, recrutement dans un nerf
// ---------------------------------------------------------------------
function fibre(el) {
  let I = 2, mode = 'fibre';
  const SEUIL = 3;
  el.innerHTML = `<div class="ix ix-fibre"><svg viewBox="0 0 520 280" role="img" aria-label="Enregistrement de l'activité électrique d'une fibre nerveuse"></svg>
    <div class="ix-side">
      <div class="row-btns"><button class="btn ghost small" data-m="fibre">Une fibre isolée</button><button class="btn ghost small" data-m="nerf">Un nerf entier</button></div>
      <label class="field"><span>Intensité de la stimulation : <b id="fbI"></b></span><input type="range" min="0" max="10" step="0.5" value="2" id="fbR"></label>
      <div class="ix-info" aria-live="polite"></div>
      <p class="small muted">Tracés modélisés, comme dans le logiciel « Nerf ».</p></div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const X = (t) => 60 + t * 8.6, Y = (v) => 150 - (v + 20) * 1.15;
  const axes = (lab, ticks, bref) => `<rect x="60" y="20" width="440" height="220" fill="none" stroke="#999"/>` + ticks.map((v) => `<text x="54" y="${Y(v) + 4}" text-anchor="end" font-size="11">${v} ${lab}</text><line x1="60" y1="${Y(v)}" x2="500" y2="${Y(v)}" stroke="#eee"/>`).join('') +
    `<text x="280" y="262" text-anchor="middle" font-size="11">Temps (ms)</text>${[0, 10, 20, 30, 40, 50].map((t) => `<text x="${X(t)}" y="252" text-anchor="middle" font-size="10">${t}</text>`).join('')}${bref ? `<line x1="${X(3)}" y1="226" x2="${X(3)}" y2="240" stroke="#2c9a52" stroke-width="3"/><text x="${X(3) + 6}" y="234" font-size="10" fill="#2c9a52">choc électrique bref</text>` : `<rect x="${X(0)}" y="236" width="${X(50) - X(0)}" height="4" fill="#2c9a52"/>`}`;
  const draw = () => {
    el.querySelector('#fbI').textContent = I;
    el.querySelectorAll('[data-m]').forEach((b) => b.classList.toggle('on', b.dataset.m === mode));
    if (mode === 'fibre') {
      const pts = []; let n = 0;
      const f = I >= SEUIL ? 40 + (I - SEUIL) * 30 : 0; // fréquence en Hz
      const T = f ? 1000 / f : 1e9, starts = [];
      for (let s = 1; s < 50; s += T) starts.push(s);
      n = f ? starts.length : 0;
      for (let t = 0; t <= 50; t += 0.1) {
        let v = -70;
        if (!f && I > 0 && t > 0.5) v += I * 4 * Math.exp(-(t - 0.5) / 1.5) * (t < 2 ? (t - 0.5) / 1.5 : 1);
        if (f) starts.forEach((s) => { const u = t - s; if (u >= 0 && u < 0.5) v = -70 + 100 * (u / 0.5); else if (u >= 0.5 && u < 1.2) v = 30 - 110 * ((u - 0.5) / 0.7); else if (u >= 1.2 && u < 3) v = -80 + 10 * ((u - 1.2) / 1.8); });
        pts.push(`${X(t)},${Y(v)}`);
      }
      svg.innerHTML = axes('mV', [30, 0, -70]) + `<line x1="60" y1="${Y(-55)}" x2="500" y2="${Y(-55)}" stroke="#d64545" stroke-dasharray="4 4"/><text x="496" y="${Y(-55) - 4}" text-anchor="end" font-size="10" fill="#d64545">seuil</text><polyline fill="none" stroke="#6c4ce0" stroke-width="2" points="${pts.join(' ')}"/>`;
      info.innerHTML = I === 0 ? 'Aucune stimulation : la fibre reste au <b>potentiel de repos</b>, −70 mV.'
        : I < SEUIL ? `Stimulation <b>sous le seuil</b> : une petite dépolarisation locale qui s'efface, <b>aucun potentiel d'action</b>. C'est le « rien » de la loi du tout ou rien.`
        : `<b>${n} potentiels d'action</b> en 50 ms (≈ ${Math.round(f)} par seconde). Chacun monte à <b>+30 mV</b>, quelle que soit l'intensité : c'est le « tout ». ${I > SEUIL ? 'Augmenter l\'intensité ne grandit pas les PA : elle les <b>rapproche</b>. Codage en fréquence.' : 'Tu es juste au seuil. Augmente encore l\'intensité et compte les PA.'}`;
    } else {
      const seuils = [1, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8], rec = seuils.filter((s) => I >= s).length, A = rec * 3;
      const pts = [];
      for (let t = 0; t <= 50; t += 0.2) { const u = t - 3; const v = u < 0 ? 0 : A * (u / 1.5) * Math.exp(1 - u / 1.5); pts.push(`${X(t)},${Y(v * 3.3 - 20)}`); }
      svg.innerHTML = axes('', [], true) + `<text x="54" y="${Y(-20) + 4}" text-anchor="end" font-size="11">0</text><text x="66" y="34" font-size="11">Potentiel global du nerf (unités arbitraires)</text><polyline fill="none" stroke="#2e86ab" stroke-width="2.5" points="${pts.join(' ')}"/>`;
      info.innerHTML = rec === 0 ? 'Aucune fibre du nerf n\'atteint son seuil : pas de réponse.'
        : `<b>${rec} fibre${rec > 1 ? 's' : ''} sur 10</b> activée${rec > 1 ? 's' : ''}. Les fibres d'un nerf n'ont pas toutes le même seuil : plus la stimulation est forte, plus on en <b>recrute</b>, et plus la réponse globale est grande. ${rec === 10 ? 'Toutes les fibres répondent : la réponse est maximale.' : ''} Ce n'est pas contradictoire avec le tout ou rien : chaque fibre, elle, répond toujours pareil.`;
    }
  };
  el.querySelector('#fbR').oninput = (e) => { I = +e.target.value; draw(); };
  el.querySelectorAll('[data-m]').forEach((b) => b.onclick = () => { mode = b.dataset.m; draw(); });
  draw();
}

// ---------------------------------------------------------------------
// Intégration par le motoneurone : sommations spatiale et temporelle
// ---------------------------------------------------------------------
function sommation(el) {
  const N = [
    { id: 'e1', nom: 'Neurone sensoriel', type: 'excitateur', a: 9, c: '#2c9a52' },
    { id: 'e2', nom: 'Neurone pyramidal (cortex)', type: 'excitateur', a: 12, c: '#2e86ab' },
    { id: 'i1', nom: 'Interneurone à GABA', type: 'inhibiteur', a: -10, c: '#d64545' },
  ];
  const st = { e1: 1, e2: 0, i1: 0 };
  const SEUIL = 20, tau = 5, d = 3;
  el.innerHTML = `<div class="ix ix-somm"><svg viewBox="0 0 520 330" role="img" aria-label="Potentiel du corps cellulaire et de l'axone du motoneurone"></svg>
    <div class="ix-side">
      ${N.map((n) => `<div class="sm-row"><b style="color:${n.c}">${esc(n.nom)}</b> <span class="small muted">(${n.type})</span><div class="row-btns">${[0, 1, 2, 3].map((k) => `<button class="btn ghost small" data-n="${n.id}" data-k="${k}">${k ? k + ' PA' : 'inactif'}</button>`).join('')}</div></div>`).join('')}
      <div class="row-btns"><button class="btn small" id="smGo">Stimuler</button></div>
      <div class="ix-info" aria-live="polite">Choisis l'activité de chaque neurone, puis stimule.</div>
      <p class="small muted">Les PA d'un même neurone arrivent à 3 ms d'intervalle. Tracés modélisés.</p></div></div>`;
  const svg = el.querySelector('svg'), info = el.querySelector('.ix-info');
  const alpha = (t) => (t < 0 ? 0 : (t / tau) * Math.exp(1 - t / tau));
  const X = (t) => 60 + t * 7.3, Y1 = (v) => 160 - (v + 70) * 3, Y2 = (v) => 300 - (v + 70) * 0.75;
  const sim = () => {
    const ev = []; N.forEach((n) => { for (let k = 0; k < st[n.id]; k++) ev.push([n.a, 8 + k * d]); });
    const raw = []; for (let t = 0; t <= 60; t += 0.2) raw.push([t, ev.reduce((s, [a, t0]) => s + a * alpha(t - t0), 0)]);
    const peak = Math.max(0, ...raw.map((r) => r[1]));
    let pa = []; if (peak >= SEUIL) { const tc = raw.find((r) => r[1] >= SEUIL)[0]; const n = 1 + Math.floor((peak - SEUIL) / 7); for (let k = 0; k < n; k++) pa.push(tc + k * 5); }
    return { ev, raw, peak, pa };
  };
  const draw = (go) => {
    el.querySelectorAll('[data-n]').forEach((b) => b.classList.toggle('on', st[b.dataset.n] === +b.dataset.k));
    const { raw, peak, pa } = go ? sim() : { raw: [], peak: 0, pa: [] };
    let g = `<text x="66" y="22" font-size="12" font-weight="700">Corps cellulaire du motoneurone</text><rect x="60" y="28" width="440" height="150" fill="none" stroke="#999"/>`;
    [-50, -60, -70].forEach((v) => { g += `<text x="54" y="${Y1(v) + 4}" text-anchor="end" font-size="10">${v}</text><line x1="60" y1="${Y1(v)}" x2="500" y2="${Y1(v)}" stroke="#eee"/>`; });
    g += `<line x1="60" y1="${Y1(-50)}" x2="500" y2="${Y1(-50)}" stroke="#d64545" stroke-dasharray="4 4"/><text x="496" y="${Y1(-50) - 4}" text-anchor="end" font-size="10" fill="#d64545">seuil</text>`;
    if (go) g += `<polyline fill="none" stroke="#6c4ce0" stroke-width="2.5" points="${raw.map(([t, v]) => `${X(t)},${Y1(Math.max(-76, Math.min(-35, -70 + v)))}`).join(' ')}"/>`;
    g += `<text x="66" y="208" font-size="12" font-weight="700">Axone du motoneurone</text><rect x="60" y="214" width="440" height="100" fill="none" stroke="#999"/>`;
    const p2 = []; for (let t = 0; t <= 60; t += 0.1) { let v = -70; pa.forEach((s) => { const u = t - s - 1; if (u >= 0 && u < 0.5) v = -70 + 100 * u / 0.5; else if (u >= 0.5 && u < 1.2) v = 30 - 110 * (u - 0.5) / 0.7; else if (u >= 1.2 && u < 3) v = -80 + 10 * (u - 1.2) / 1.8; }); p2.push(`${X(t)},${Y2(v)}`); }
    g += `<polyline fill="none" stroke="#c98a00" stroke-width="2" points="${p2.join(' ')}"/><text x="280" y="326" text-anchor="middle" font-size="10">Temps (60 ms)</text>`;
    svg.innerHTML = g;
    if (!go) return;
    const on = N.filter((n) => st[n.id]), exc = on.filter((n) => n.a > 0), inh = on.filter((n) => n.a < 0);
    let txt = !on.length ? 'Aucun neurone actif : le motoneurone reste au repos.'
      : `Le corps cellulaire monte au plus à <b>${Math.round(-70 + peak)} mV</b>. ` + (pa.length ? `Le seuil (−50 mV) est atteint : <b>${pa.length} PA</b> ${pa.length > 1 ? 'partent' : 'part'} dans l'axone, le muscle <b>se contracte</b> 💪.` : 'Le seuil (−50 mV) n\'est pas atteint : <b>aucun PA</b> dans l\'axone, le muscle reste relâché.');
    if (exc.length === 1 && !inh.length && st[exc[0].id] > 1 && pa.length) txt += ' Un seul neurone, mais des PA rapprochés qui s\'additionnent : <b>sommation temporelle</b>.';
    if (exc.length >= 2 && pa.length) txt += ' Deux synapses actives en même temps additionnent leurs effets : <b>sommation spatiale</b>.';
    if (inh.length && exc.length) txt += ' La synapse inhibitrice (GABA) <b>hyperpolarise</b> le motoneurone et retire de la somme.';
    if (inh.length && !exc.length) txt += ' Seule la synapse inhibitrice agit : le motoneurone est hyperpolarisé, encore plus loin du seuil.';
    info.innerHTML = txt + ' <br><span class="small">Défis : déclenche une contraction avec le seul neurone sensoriel ; puis avec deux neurones à 1 PA ; puis empêche-la avec le GABA.</span>';
  };
  el.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => { st[b.dataset.n] = +b.dataset.k; draw(false); info.textContent = 'Stimule pour voir la réponse.'; });
  el.querySelector('#smGo').onclick = () => draw(true);
  draw(false);
}

export const INTERACTIFS = { adn3d, isochrone, positionnement, sarcomere, derive, alignement, stomates, cerveau, cmr, intervalle, phases, spectre, bilan, legende, retro, gaba, contraction, graphe, fibre, sommation };
