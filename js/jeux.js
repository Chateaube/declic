// Rubrique « Jouer » : histoires à vivre et parties rapides. Aucune donnée envoyée : records gardés sur l'appareil.
import { esc, strip, lsGet, lsSet } from './util.js';
import { icon, relief } from './icons.js';
import { teinte, etagere, rang } from './cahiers.js';
import { HISTOIRES as BRUT, DATES } from './content/histoires.js';
// Espaces insécables devant la ponctuation française et l'euro
const HISTOIRES = JSON.parse(JSON.stringify(BRUT).replace(/« /g, '«\u00a0').replace(/ ([»:;!?€%])/g, '\u00a0$1'));
let X, H, tick = null, tid = [];
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const later = (f, ms) => tid.push(setTimeout(f, ms));
export function stop() { clearInterval(tick); tick = null; tid.forEach(clearTimeout); tid = []; document.body.classList.remove('jeu-on'); try { speechSynthesis.cancel(); } catch (e) { /* rien */ } }

// Hasard reproductible : la même graine donne les mêmes questions à tout le monde
const rng = (s) => { let h = 1779033703; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19; return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
const mix = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const uk = (k) => `jeux-${X.S.user?.id || 'demo'}-${k}`;
const get = (k, d) => lsGet(uk(k), d) ?? d, set = (k, v) => lsSet(uk(k), v);
const mats = () => X.SUBJECTS.filter((s) => X.deVoie(s, X.S.filiere));
const nomScope = (k) => k === 'tout' ? 'Toutes mes matières' : X.META[k]?.title || X.SUBJECTS.find((s) => s.id === k)?.nom || '';
const idsOf = (k) => k === 'tout' ? mats().flatMap((s) => s.chapitres.map((c) => c.id).filter(Boolean)) : X.META[k] ? [k] : (X.SUBJECTS.find((s) => s.id === k)?.chapitres || []).map((c) => c.id).filter(Boolean);
async function pick(scope, n, r) {
  const ids = mix(idsOf(scope), r).slice(0, X.META[scope] ? 1 : Math.min(n, 4)); await X.loadChapters(ids.filter((i) => !X.CHAPTERS[i]));
  return ids.map((i) => X.CHAPTERS[i]).filter(Boolean);
}
const qOf = (cs, r) => { const L = cs.map((c) => mix(c.quiz.map((q) => ({ q: q.q, o: q.o, a: q.a, e: q.e, t: c.title, id: c.id })), r)), out = []; for (let i = 0; L.some((l) => l[i]); i++) L.forEach((l) => l[i] && out.push(l[i])); return out.map((q) => { const p = mix(q.o.map((_, i) => i), r); return { ...q, o: p.map((i) => q.o[i]), a: p.indexOf(q.a) }; }); };
function gagne(id, score) { const b = get('best', {}), rec = score > (b[id] ?? -1); if (rec) { b[id] = score; set('best', b); } const j = get('joues', { d: '', n: 0 }), d = jour(); if (j.d !== d) { j.d = d; j.n = 0; } if (j.n < 5) { j.n++; set('xp', get('xp', 0) + 10); } set('joues', j); return rec; }
export const xpJeux = (uid) => lsGet(`jeux-${uid || 'demo'}-xp`, 0) || 0;

// ---------- Scène ----------
// jeu : [image en relief, teinte de cahier]
const GR = { jour: ['flamme', 'pc'], defi: ['manette', 'merca'], sur: ['cible', 'philo'], defs: ['eclair', 'maths'], calcul: ['calculatrice', 'sgn'], temps: ['sablier', 'eco'], minutes: ['chrono', 'droit'] };
function scene(titre, [img, t], corps, quit = 'jeux') {
  const [cb, cd] = teinte(t);
  document.body.classList.add('jeu-on');
  H.innerHTML = `<div class="jx" style="--a:${cd};--b:${cb}"><div class="jx-top"><a class="jx-x" href="#${quit}" aria-label="Quitter le jeu">${icon('x')}</a><b>${relief(img)}${esc(titre)}</b><span id="jxI"></span></div><div class="jx-in" id="jxB">${corps}</div></div>`;
  window.scrollTo(0, 0); return $('#jxB');
}
const opts = (o, raw) => `<div class="jx-o">${o.map((t, i) => `<button data-i="${i}">${raw ? t : esc(t)}</button>`).join('')}</div>`;
const flash = (ok) => { const e = $('.jx'); if (!e) return; e.classList.remove('oui', 'non'); void e.offsetWidth; e.classList.add(ok ? 'oui' : 'non'); try { navigator.vibrate?.(ok ? 30 : [40, 40, 40]); } catch (x) { /* rien */ } };
const confetti = () => { const e = $('.jx'); if (!e) return; const d = document.createElement('div'); d.className = 'jx-conf'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = Array.from({ length: 26 }, (_, i) => `<i style="left:${Math.random() * 100}%;animation-delay:${(Math.random() * .7).toFixed(2)}s;background:${['#ffd54f', '#fff', '#80deea', '#ff8a80', '#b9f6ca'][i % 5]}"></i>`).join(''); e.append(d); later(() => d.remove(), 3600); };
function fin({ id, img, t, p, score, max, grand, extra = '', rejouer, lien }) {
  clearInterval(tick); const rec = gagne(id, score), bien = max ? score / max >= .6 : rec;
  $('#jxI').textContent = '';
  $('#jxB').innerHTML = `<div class="jx-fin"><div class="jx-big">${relief(img)}</div><h1>${esc(t)}</h1><p class="jx-sc">${grand}</p>${rec && score > 0 ? '<p class="jx-rec">Nouveau record !</p>' : ''}<p>${p}</p>${extra}<div class="jx-act"><button class="jx-btn" id="jxR">Rejouer</button><a class="jx-btn vide" href="#jeux">Autre jeu</a></div>${lien ? `<p class="small"><a href="#${lien[0]}">${esc(lien[1])} →</a></p>` : ''}</div>`;
  $('#jxR').onclick = rejouer; if (bien) confetti(); window.scrollTo(0, 0);
}

// ---------- Histoires ----------
const dire = (t, lang) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = lang; u.rate = .92; const v = speechSynthesis.getVoices().find((x) => x.lang.replace('_', '-').startsWith(lang.slice(0, 2))); if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) { X.toast('Voix indisponible sur cet appareil.', 'error'); } };
function histoire(id) {
  const h = HISTOIRES.find((x) => x.id === id); if (!h) return hub();
  const V = Object.fromEntries((h.jauges || []).map((j) => [j[0], j[3]])); let n = 0, ok = 0; const rate = [];
  const J = () => h.jauges ? `<div class="jx-j">${h.jauges.map(([k, i, nm]) => `<span data-j="${k}"><small>${icon(i)} ${nm}</small><b>${Math.max(0, V[k])}</b></span>`).join('')}</div>` : `<div class="jx-pts">${h.etapes.map((_, i) => `<i class="${i < n ? (rate.includes(i) ? 'ko' : 'ok') : i === n ? 'ici' : ''}"></i>`).join('')}</div>`;
  const B = scene(h.nom, [h.img, h.t], `<div class="jx-intro"><div class="jx-big">${relief(h.img)}</div><h1>${esc(h.nom)}</h1><p>${esc(h.intro)}</p><button class="jx-btn" id="jxG">C'est parti</button></div>`);
  const end = (mort) => {
    const s = h.jauges ? Math.max(0, Object.values(h.id === 'gargote' ? { a: V.caisse } : V).reduce((a, b) => a + Math.max(0, b), 0)) : ok, f = mort ? [0, 'Partie terminée', `La jauge « ${mort[2]} » est tombée à zéro. Regarde le dernier choix : c'est lui qui t'a coulé, ou un choix d'avant ?`] : h.fins.find((x) => s >= x[0]);
    fin({ id: h.id, img: mort ? h.img : f === h.fins[0] ? 'trophee' : f === h.fins[1] ? 'etoile' : h.img, t: f[1], p: esc(f[2]), score: mort ? 0 : s, max: h.jauges ? h.fins[0][0] : h.etapes.length, grand: h.jauges ? h.jauges.map(([k, i]) => `${icon(i)} ${Math.max(0, V[k])}`).join(' &nbsp; ') : `${ok} / ${h.etapes.length}`, rejouer: () => histoire(id), lien: h.lien });
  };
  const etape = () => {
    const e = h.etapes[n]; if (!e) return end(); const C = mix(e.c); $('#jxI').textContent = `${n + 1}/${h.etapes.length}`;
    B.innerHTML = `${J()}<p class="jx-ou">${esc(e.ou)}</p><div class="jx-bul">${e.qui ? `<small>${esc(e.qui)}</small>` : ''}<p ${h.lang && e.qui ? `lang="${h.lang}"` : ''}>${esc(e.dit)}</p>${h.lang && e.qui ? `<button class="jx-son" id="jxS" aria-label="Écouter">${icon('son')}</button>` : ''}</div>${opts(C.map((c) => c[0]))}<div id="jxF" aria-live="polite"></div>`;
    window.scrollTo(0, 0); if ($('#jxS')) $('#jxS').onclick = () => dire(e.dit, h.lang);
    $$('.jx-o button', B).forEach((b) => b.onclick = () => {
      const c = C[+b.dataset.i], bon = h.jauges ? Object.values(c[1]).reduce((x, y) => x + y, 0) === Math.max(...e.c.map((x) => Object.values(x[1]).reduce((p, q) => p + q, 0))) : c[1] === 1;
      $$('.jx-o button', B).forEach((x) => { x.disabled = true; const cc = C[+x.dataset.i]; if (x === b) x.classList.add(h.jauges ? 'pris' : bon ? 'ok' : 'ko'); else if (!h.jauges && cc[1] === 1) x.classList.add('ok'); else x.classList.add('off'); });
      let mort = null, d = '';
      if (h.jauges) { h.jauges.forEach((j) => { const v = c[1][j[0]] || 0; V[j[0]] += v; if (v) d += `<span class="${v > 0 ? 'plus' : 'moins'}">${icon(j[1])} ${v > 0 ? '+' : '−'}${Math.abs(v)}</span>`; const el = $(`[data-j="${j[0]}"]`); el.querySelector('b').textContent = Math.max(0, V[j[0]]); if (v) el.classList.add(v > 0 ? 'up' : 'dn'); if (V[j[0]] <= 0 && !mort) mort = j; }); } else if (bon) ok++; else rate.push(n);
      flash(bon); n++;
      $('#jxF').innerHTML = `<div class="jx-ret">${d ? `<p class="jx-d">${d}</p>` : `<p><b>${bon ? 'Bien joué !' : 'Raté.'}</b></p>`}<p>${esc(c[2])}</p><button class="jx-btn" id="jxN">${mort ? 'Aïe…' : n < h.etapes.length ? 'La suite' : 'Le verdict'}</button></div>`;
      $('#jxN').onclick = () => mort ? end(mort) : etape(); $('#jxF').scrollIntoView({ block: 'end', behavior: 'smooth' });
    });
  };
  $('#jxG').onclick = etape;
}

// ---------- Questions : défi du jour, défi entre amis, contre la montre, « Sûr de toi ? » ----------
const attente = (t, g) => scene(t, g, '<div class="jx-intro"><div class="jx-big">' + relief(g[0]) + '</div><p>On mélange les cartes…</p></div>');
const NIV = [['doute', 'Je devine', 5], ['idee', 'Je crois', 15], ['target', 'J\'en suis sûr', 30]];
async function questions(o) {
  const B = attente(o.t, o.g), at = location.hash; let Q;
  try { const r = o.graine ? rng(o.graine) : Math.random; Q = qOf(await pick(o.scope, o.n, r), r); } catch (e) { B.innerHTML = '<div class="jx-intro"><p>Impossible de charger les questions. Vérifie ta connexion.</p><a class="jx-btn" href="#jeux">Retour</a></div>'; return; }
  if (location.hash !== at) return; if (!o.sec) Q = Q.slice(0, o.n); if (!Q.length) return hub();
  let i = 0, ok = 0, pts = 0, suite = 0, t = o.sec || 0; const C = [[0, 0], [0, 0], [0, 0]], F = [];
  const bilan = () => { clearInterval(tick); o.bilan({ ok, n: i, pts, C, F }); };
  if (t) { $('#jxI').textContent = mmss(t); clearInterval(tick); tick = setInterval(() => { t--; const e = $('#jxI'); if (!e) return clearInterval(tick); e.textContent = mmss(t); e.classList.toggle('vite', t < 11); if (t <= 0) bilan(); }, 1000); }
  const suivant = async () => {
    if (i >= Q.length) { if (!o.sec) return bilan(); try { Q = Q.concat(qOf(await pick(o.scope, 4, Math.random), Math.random)); } catch (e) { return bilan(); } if (location.hash !== at) return; }
    const q = Q[i]; if (!o.sec) $('#jxI').textContent = `${i + 1}/${Q.length}`; let niv = null;
    B.innerHTML = `<div class="jx-hd"><span>${o.sur ? `${icon('star')} ${pts}` : `${icon('check')} ${ok}`}</span>${suite > 1 ? `<span class="jx-su">${icon('flame')} ${suite} d'affilée</span>` : ''}</div><p class="jx-ou">${esc(q.t)}</p><div class="jx-q">${q.q}</div>${o.sur ? `<div class="jx-niv"><p>D'abord : es-tu sûr de toi ?</p><div>${NIV.map((x, k) => `<button data-k="${k}"><i>${icon(x[0])}</i>${x[1]}<small>± ${x[2]}</small></button>`).join('')}</div></div>` : ''}${opts(q.o, true)}<div id="jxF" aria-live="polite"></div>`;
    window.scrollTo(0, 0); const O = $$('.jx-o button', B);
    if (o.sur) { O.forEach((b) => b.disabled = true); $$('.jx-niv button', B).forEach((b) => b.onclick = () => { niv = +b.dataset.k; $$('.jx-niv button', B).forEach((x) => x.classList.toggle('on', x === b)); O.forEach((x) => x.disabled = false); }); }
    O.forEach((b) => b.onclick = () => {
      const bon = +b.dataset.i === q.a; O.forEach((x) => { x.disabled = true; x.classList.add(+x.dataset.i === q.a ? 'ok' : x === b ? 'ko' : 'off'); }); $$('.jx-niv button', B).forEach((x) => x.disabled = true);
      if (bon) { ok++; suite++; } else { suite = 0; F.push(q); } if (o.sur) { C[niv][1]++; if (bon) C[niv][0]++; pts = Math.max(0, pts + (bon ? 1 : -1) * NIV[niv][2]); }
      flash(bon); i++;
      if (o.sec && bon) return later(suivant, 420);
      $('#jxF').innerHTML = `<div class="jx-ret"><p><b>${bon ? ['Exact !', 'Oui !', 'Bien vu !'][i % 3] : `C'était : ${q.o[q.a]}`}</b>${o.sur ? ` <span class="${bon ? 'plus' : 'moins'}">${bon ? '+' : '−'}${NIV[niv][2]}</span>` : ''}</p>${q.e ? `<p>${q.e}</p>` : ''}<button class="jx-btn" id="jxN">Suite</button></div>`;
      $('#jxN').onclick = suivant; $('#jxF').scrollIntoView({ block: 'end', behavior: 'smooth' });
    });
  };
  suivant();
}
const coeurs = (n) => `<span class="jx-v" role="img" aria-label="${n} vie${n > 1 ? 's' : ''} sur 3">${[1, 2, 3].map((i) => icon('coeur', i <= n ? 'on' : '')).join('')}</span>`;
const mmss = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;
const revoir = (F) => F.length ? `<div class="jx-rev"><b>À revoir</b>${[...new Map(F.map((q) => [q.id, q])).values()].slice(0, 4).map((q) => `<a href="#chapitre-${q.id}--fiche">${esc(q.t)} →</a>`).join('')}</div>` : '';
function duJour() {
  const d = jour(), s = get('serie', { d: '', n: 0 });
  questions({ t: 'Le défi du jour', g: GR.jour, scope: 'tout', graine: d + X.S.filiere, n: 5, bilan: ({ ok, n, F }) => {
    const h = new Date(); h.setDate(h.getDate() - 1); if (s.d !== d) { s.n = s.d === jour(h) ? s.n + 1 : 1; s.d = d; set('serie', s); }
    fin({ id: 'jour', img: 'flamme', t: `${s.n} jour${s.n > 1 ? 's' : ''} de suite`, grand: `${ok} / ${n}`, p: 'Tous les élèves de ta filière ont les mêmes cinq questions aujourd\'hui. Compare avec eux !', score: ok, max: n, extra: revoir(F), rejouer: duJour });
  } });
}
function defi(arg) {
  let [g, scope, sc, qui] = (arg || '').split('~'); const recu = !!qui; if (!g) { g = Math.random().toString(36).slice(2, 7); scope = get('scope', 'tout'); }
  if (scope === 'tout') scope = 'tout-' + X.S.filiere; const vrai = scope.startsWith('tout-') ? 'tout' : scope;
  if (scope.startsWith('tout-') && scope !== 'tout-' + X.S.filiere) { const v = scope.slice(5); if (X.FILIERES[v]) X.S.filiere = v; }
  const nom = (qui || '').replace(/[^\p{L}\p{N} '-]/gu, '').slice(0, 16), sco = Math.max(0, Math.min(5, parseInt(sc, 10) || 0));
  const jouer = () => questions({ t: 'Défie un ami', g: GR.defi, scope: vrai, graine: g, n: 5, bilan: ({ ok, n, F }) => {
    const v = !recu ? '' : ok > sco ? `Tu bats ${esc(nom)}, qui a fait ${sco}.` : ok === sco ? `Égalité avec ${esc(nom)}. Il faut une revanche.` : `${esc(nom)} garde la tête avec ${sco}.`;
    fin({ id: 'defi', img: recu && ok > sco ? 'trophee' : 'manette', t: recu ? (ok > sco ? 'Victoire !' : ok === sco ? 'Égalité' : 'Presque…') : 'À son tour', grand: `${ok} / ${n}`, p: `${v} Envoie les mêmes questions à quelqu'un : qui fera mieux ?`, score: ok, max: n, extra: `<label class="jx-lab">Ton prénom ou surnom<input id="jxP" maxlength="16" autocomplete="off" value="${esc(X.S.profile?.pseudo || '')}"></label><button class="jx-btn wa" id="jxW">Envoyer le défi</button>${revoir(F)}`, rejouer: () => { location.hash = 'jeux--defi'; if (!recu) defi(); } });
    $('#jxW').onclick = async () => {
      const p = ($('#jxP').value.trim() || 'Un ami').replace(/[~#]/g, ''), url = `${location.origin}${location.pathname}#jeux--defi~${g}~${scope}~${ok}~${encodeURIComponent(p)}`, txt = `${p} te défie sur DÉCLIC : ${ok}/${n} en « ${nomScope(vrai)} ». Fais mieux ! ${url}`;
      try { if (navigator.share) return await navigator.share({ text: txt }); } catch (e) { if (e.name === 'AbortError') return; } window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener');
    };
  } });
  if (recu) { const B = scene('Défie un ami', GR.defi, `<div class="jx-intro"><div class="jx-big">${relief('manette')}</div><h1>${esc(nom)} te défie</h1><p>${sco} sur 5 en « ${esc(nomScope(vrai))} ». Tu auras exactement les mêmes questions.</p><button class="jx-btn" id="jxG">Je relève le défi</button></div>`); $('#jxG', B).onclick = jouer; } else jouer();
}
function sur(sc) {
  const scope = sc || get('scope', 'tout');
  questions({ t: 'Sûr de toi ?', g: GR.sur, scope, n: 7, sur: true, bilan: ({ ok, n, pts, C, F }) => {
    const [a, b] = C[2], m = !b ? 'Tu n\'as jamais osé dire « j\'en suis sûr ». Tente-le une fois : tu en sais sans doute plus que tu ne crois.' : a === b ? `Quand tu te dis sûr, tu as raison : ${a} fois sur ${b}. Tu te connais bien.` : `Tu t'es dit sûr ${b} fois, et tu avais raison ${a} fois. Ces erreurs-là comptent double au bac : on ne relit pas ce dont on est sûr.`;
    fin({ id: 'sur', img: 'cible', t: 'Te connais-tu bien ?', grand: `${pts} points`, p: `${ok} bonnes réponses sur ${n}. ${m}`, score: pts, max: 120, extra: revoir(F), rejouer: () => sur(sc) });
  } });
}
function minutes(m) {
  if (!m) { const B = scene('J\'ai un petit moment', GR.minutes, `<div class="jx-intro"><div class="jx-big">${relief('chrono')}</div><h1>Tu as combien de temps ?</h1><div class="jx-min">${[[2, 'Dans le taxi-be'], [5, 'À la récré'], [10, 'Tranquille']].map(([k, l]) => `<button data-m="${k}"><b>${k} min</b><small>${l}</small></button>`).join('')}</div></div>`); return $$('[data-m]', B).forEach((b) => b.onclick = () => minutes(+b.dataset.m)); }
  questions({ t: `${m} minutes`, g: GR.minutes, scope: get('scope', 'tout'), n: 4, sec: m * 60, bilan: ({ ok, n, F }) => fin({ id: 'minutes' + m, img: 'chrono', t: 'Temps écoulé !', grand: `${ok} bonnes réponses`, p: `Sur ${n} question${n > 1 ? 's' : ''} en ${m} minutes. Tu viens de réviser sans y penser.`, score: ok, extra: revoir(F), rejouer: () => minutes(m) }) });
}

// ---------- Le bon mot : 60 secondes ----------
async function defs(sc) {
  const B = attente('Le bon mot', GR.defs), at = location.hash; let L;
  try { L = (await pick(sc || get('scope', 'tout'), 4, Math.random)).flatMap((c) => c.defs.map((d) => ({ m: d[0], d: d[1], c: c.id, t: c.title }))).filter((x) => strip(x.d).length < 190); } catch (e) { return hub(); }
  if (location.hash !== at) return; if (L.length < 3) return hub();
  let t = 60, pts = 0, serie = 0, P = mix(L), i = 0; const F = [];
  const bilan = () => fin({ id: 'defs', img: 'eclair', t: 'Stop !', grand: `${pts} points`, p: 'Un mot trouvé vaut 1 point, et 2 points à partir de trois d\'affilée.', score: pts, extra: revoir(F), rejouer: () => defs(sc) });
  const pose = () => {
    if (i >= P.length) { P = mix(L); i = 0; } const q = P[i++], O = mix([q, ...mix(L.filter((x) => x.m !== q.m && x.c === q.c)).slice(0, 2)]); while (O.length < 3) { const x = mix(L).find((y) => !O.some((z) => z.m === y.m)); if (!x) break; O.push(x); }
    B.innerHTML = `<div class="jx-hd"><span>${icon('eclair')} ${pts}</span>${serie > 1 ? `<span class="jx-su">${icon('flame')} ${serie}</span>` : ''}</div><div class="jx-bar"><i style="width:${t / .6}%"></i></div><div class="jx-q">${q.d}</div>${opts(O.map((x) => x.m), true)}`;
    $$('.jx-o button', B).forEach((b) => b.onclick = () => { const bon = O[+b.dataset.i] === q; $$('.jx-o button', B).forEach((x) => { x.disabled = true; x.classList.add(O[+x.dataset.i] === q ? 'ok' : x === b ? 'ko' : 'off'); }); if (bon) { serie++; pts += serie > 2 ? 2 : 1; } else { serie = 0; F.push({ id: q.c, t: q.t }); } flash(bon); later(() => t > 0 && pose(), bon ? 350 : 1500); });
  };
  clearInterval(tick); tick = setInterval(() => { t--; const e = $('#jxI'); if (!e) return clearInterval(tick); e.textContent = mmss(t); const b = $('.jx-bar i'); if (b) b.style.width = t / .6 + '%'; if (t <= 0) { tid.forEach(clearTimeout); tid = []; bilan(); } }, 1000);
  pose();
}

// ---------- Calcul éclair : des chiffres neufs à chaque partie ----------
const E = (a, b, p = 1) => Math.round((a + Math.random() * (b - a)) / p) * p, nf = (x) => (Math.round(x * 100) / 100).toLocaleString('fr-FR'), eur = (x) => nf(x) + ' €', pc = (x) => nf(x) + ' %';
const CALC = {
  gestion: [
    () => { const c = E(4, 20), m = E(2, 12); return ['Un sac coûte ' + eur(c) + ' et se vend ' + eur(c + m) + ' hors taxes. Marge ?', m, [c + m, c, m + 2], eur, 'Marge = prix de vente − coût']; },
    () => { const c = E(20, 80, 10), k = [10, 20, 25, 40, 50, 60][E(0, 5)]; return [`Coût ${eur(c)}, marge ${eur(c * k / 100)}. Taux de marge ?`, k, [Math.round(k / (100 + k) * 1000) / 10, 100 - k, k + 10], pc, 'Taux de marge = marge ÷ coût × 100']; },
    () => { const p = E(20, 200, 10); return [`Prix hors taxes : ${eur(p)}. Avec une TVA de 20 %, prix payé ?`, p * 1.2, [p + 20, p * 1.1, p * 1.25], eur, 'TTC = HT × 1,20']; },
    () => { const a = E(100, 400, 20), k = [5, 10, 15, 20, 25][E(0, 4)]; return [`Les ventes passent de ${nf(a)} à ${nf(a * (1 + k / 100))}. Évolution ?`, k, [Math.round(k / (100 + k) * 1000) / 10, a * k / 100, k + 5], pc, '(arrivée − départ) ÷ départ × 100']; },
    () => { const f = E(600, 3000, 300), m = [3, 5, 6, 10][E(0, 3)]; return [`Charges fixes ${eur(f)}, marge sur coût variable ${eur(m)} par produit. Combien en vendre pour ne rien perdre ?`, f / m, [f * m / 10, f / m + 50, f - m], nf, 'Seuil = charges fixes ÷ marge sur coût variable unitaire']; },
    () => { const m = E(200, 900, 100), k = [5, 10, 20, 25, 40][E(0, 4)]; return [`Le marché vaut ${nf(m)} millions d'euros, l'entreprise en vend ${nf(m * k / 100)}. Part de marché ?`, k, [k / 2, k + 10, 100 - k], pc, 'Part = ventes de l\'entreprise ÷ ventes du marché × 100']; },
    () => { const v = E(50, 200, 10), c = E(1, 4) * 10; return [`Production ${eur(v * 1000)}, consommations intermédiaires ${eur(c * 1000)}. Valeur ajoutée ?`, (v - c) * 1000, [(v + c) * 1000, c * 1000, (v - c + 10) * 1000], eur, 'Valeur ajoutée = production − consommations intermédiaires']; },
    () => { const a = E(100, 500, 100); return [`Un prix de ${eur(a)} augmente de 10 %, puis baisse de 10 %. Prix final ?`, a * .99, [a, a * 1.01, a * .9], eur, '× 1,10 puis × 0,90 = × 0,99 : on ne revient pas au départ']; }],
  sciences: [
    () => { const [n, M] = [['eau', 18], ['dioxyde de carbone', 44], ['chlorure de sodium', 58.5], ['glucose', 180]][E(0, 3)], k = [.5, 2, .1, .25][E(0, 3)]; return [`Masse de ${nf(k * M)} g de ${n} (M = ${nf(M)} g/mol). Quantité de matière ?`, k, [k * 10, k * M * M / 100, k / 2 + 1], (x) => nf(x) + ' mol', 'n = m ÷ M']; },
    () => { const n = E(1, 9) / 10, v = [.25, .5, 2][E(0, 2)]; return [`${nf(n)} mol dans ${nf(v)} L. Concentration ?`, n / v, [n * v, v / n, n / v + .5], (x) => nf(x) + ' mol/L', 'C = n ÷ V']; },
    () => { const m = E(2, 10), v = E(2, 10, 2); return [`Un objet de ${m} kg va à ${v} m/s. Énergie cinétique ?`, m * v * v / 2, [m * v * v, m * v / 2, m * v], (x) => nf(x) + ' J', 'Ec = ½ m v²']; },
    () => { const a = E(1, 3), b = E(1, 6), c = -E(1, 4); return [`${a > 1 ? a : ''}x² + ${b > 1 ? b : ''}x − ${-c} = 0. Discriminant ?`, b * b - 4 * a * c, [b * b + 4 * a * c, b - 4 * a * c, 4 * a * c - b * b], nf, 'Δ = b² − 4ac : attention au signe de c']; },
    () => { const u = E(1, 5), r = E(2, 9); return [`Suite arithmétique : u₀ = ${u}, r = ${r}. u₁₀ ?`, u + 10 * r, [u + 9 * r, u * 10 + r, u + 11 * r], nf, 'uₙ = u₀ + n r']; },
    () => { const n = E(5, 20, 5), p = [.2, .4, .6][E(0, 2)]; return [`X suit la loi binomiale B(${n} ; ${nf(p)}). Espérance ?`, n * p, [n * p * (1 - p), n + p, n * (1 - p) + 1], nf, 'E(X) = n p']; },
    () => { const x = E(2, 5); return [`f(x) = x³. Nombre dérivé en ${x} ?`, 3 * x * x, [x ** 3, 3 * x, 2 * x * x], nf, 'f′(x) = 3x²']; },
    () => { const c = [3, 5, 6][E(0, 2)]; return [`Un son revient ${c * 2} s après avoir touché une falaise (340 m/s). Distance de la falaise ?`, 340 * c, [680 * c, 340 / c, 170 * c], (x) => nf(x) + ' m', 'Aller-retour : on divise la durée par deux']; }],
};
CALC.maths = CALC.sciences.slice(3, 7); CALC.pc = [0, 1, 2, 7].map((i) => CALC.sciences[i]);
function calcul() {
  const sub = mats().find((m) => m.id === get('scope', 'tout')), G = CALC[(sub && calcDe(sub)) || (X.S.filiere.startsWith('generale') ? 'sciences' : 'gestion')], B = scene('Calcul éclair', GR.calcul, ''); let vies = 3, pts = 0, P = [];
  const pose = () => {
    if (!vies) return fin({ id: 'calcul', img: 'calculatrice', t: pts > 9 ? 'Calculatrice humaine' : 'Plus de vies', grand: `${pts} bonnes réponses`, p: 'Les nombres changent à chaque partie : impossible d\'apprendre les réponses par cœur, seulement les méthodes.', score: pts, rejouer: calcul });
    if (!P.length) P = mix(G); let q, S; do { q = P[P.length - 1](); S = [...new Set([q[1], ...q[2]].map((v) => Math.round(v * 100) / 100))].filter((v) => v !== 0 || q[1] === 0); } while (S.length < 4); P.pop();
    const O = mix(S), bonne = Math.round(q[1] * 100) / 100; $('#jxI').innerHTML = coeurs(vies);
    B.innerHTML = `<div class="jx-hd"><span>${icon('check')} ${pts}</span></div><div class="jx-q">${esc(q[0])}</div>${opts(O.map(q[3]))}<div id="jxF" aria-live="polite"></div>`; window.scrollTo(0, 0);
    $$('.jx-o button', B).forEach((b) => b.onclick = () => { const bon = O[+b.dataset.i] === bonne; $$('.jx-o button', B).forEach((x) => { x.disabled = true; x.classList.add(O[+x.dataset.i] === bonne ? 'ok' : x === b ? 'ko' : 'off'); }); flash(bon); if (bon) { pts++; return later(pose, 450); } vies--; $('#jxI').innerHTML = coeurs(vies); $('#jxF').innerHTML = `<div class="jx-ret"><p><b>La bonne formule :</b> ${esc(q[4])}</p><button class="jx-btn" id="jxN">Suite</button></div>`; $('#jxN').onclick = pose; });
  };
  pose();
}

// ---------- Ligne du temps ----------
function temps() {
  const L = /1$/.test(X.S.filiere) ? DATES.stmg1 : DATES.tle, B = scene('Avant ou après ?', GR.temps, ''); const P = mix(L); let pose = [P.pop()], vies = 3, pts = 0;
  const tour = (msg = '') => {
    const c = P[P.length - 1]; if (!vies || !c) return fin({ id: 'temps', img: 'sablier', t: vies ? 'La frise est complète !' : 'Le fil est cassé', grand: `${pts} événements placés`, p: 'Voici ta frise :', score: pts, max: L.length - 1, extra: `<div class="jx-fri fixe">${pose.map((e) => `<p><b>${esc(e[1])}</b>${esc(e[2])}</p>`).join('')}</div>`, rejouer: temps });
    $('#jxI').innerHTML = coeurs(vies);
    B.innerHTML = `<div class="jx-car"><small>Où placer…</small><b>${esc(c[2])}</b></div><div aria-live="polite">${msg}</div><div class="jx-fri">${pose.map((e, i) => `<button data-p="${i}">＋ ${i ? 'ici' : 'avant tout'}</button><p><b>${esc(e[1])}</b>${esc(e[2])}</p>`).join('')}<button data-p="${pose.length}">＋ après tout</button></div>`;
    $$('[data-p]', B).forEach((b) => b.onclick = () => { const i = +b.dataset.p, bon = (i === 0 || pose[i - 1][0] < c[0]) && (i === pose.length || c[0] < pose[i][0]); P.pop(); pose = [...pose, c].sort((x, y) => x[0] - y[0]); if (bon) pts++; else vies--; flash(bon); tour(`<p class="jx-msg ${bon ? 'oui' : 'non'}">${bon ? 'Bien placé' : 'Raté'} : ${esc(c[2])}, <b>${esc(c[1])}</b></p>`); window.scrollTo(0, 0); });
  };
  tour();
}

// ---------- Accueil des jeux : on choisit d'abord sa matière ----------
const sans = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// Une histoire va avec une matière si son étiquette se retrouve dans le nom de la matière (« Histoire » → Histoire-géographie, « Gestion » → Management, sciences de gestion…)
const vaAvec = (h, s) => { const a = sans(h.mat), b = sans(s.nom); return b.includes(a) || (a === 'gestion' && /management|gestion/.test(b)) || (a === 'svt' && /svt|vie et de la terre/.test(b)); };
const calcDe = (s) => (/math/.test(s.id) ? 'maths' : /^pc/.test(s.id) ? 'pc' : /msgn|sgn|management|mercatique/.test(s.id) ? 'gestion' : null);
function hub() {
  document.body.classList.remove('jeu-on'); const f = X.S.filiere, best = get('best', {}), s = get('serie', { d: '', n: 0 }), fait = s.d === jour(), hier = new Date(); hier.setDate(hier.getDate() - 1); const n = fait || s.d === jour(hier) ? s.n : 0;
  const M = mats(), Hs = HISTOIRES.filter((h) => h.voies.includes(f));
  // matières des histoires sans quiz (anglais, espagnol, philosophie, français) : une pastille pour leur histoire
  const seules = [...new Set(Hs.filter((h) => !M.some((m) => vaAvec(h, m))).map((h) => h.mat))];
  let sc = get('scope', 'tout'); if (sc !== 'tout' && !M.some((m) => m.id === sc) && !seules.includes(sc)) sc = 'tout';
  const sub = M.find((m) => m.id === sc), nom = sc === 'tout' ? 'toutes tes matières' : sub ? (sub.id === 'msgn' ? 'gestion' : sub.nom.replace(' (spécialité)', '')) : sc;
  const hist = sc === 'tout' ? Hs : sub ? Hs.filter((h) => vaAvec(h, sub)) : Hs.filter((h) => h.mat === sc);
  const R = [['sur', 'Sûr de toi ?', 'Dis d\'abord si tu es sûr. Te connais-tu bien ?'], ['defs', 'Le bon mot', '60 secondes, une définition, trois mots.'], ['defi', 'Défie un ami', 'Cinq questions, un lien. Il a les mêmes que toi.'], ['minutes', 'Un petit moment', '2, 5 ou 10 minutes : le jeu s\'adapte.']];
  if (sc === 'tout' || (sub && calcDe(sub))) R.push(['calcul', 'Calcul éclair', sub ? 'Trois vies. Les nombres changent toujours.' : `Trois vies, en ${/generale/.test(f) ? 'maths et physique-chimie' : 'gestion'}.`]);
  if (sc === 'tout' || (sub && /^hg/.test(sub.id))) R.push(['temps', 'Avant ou après ?', 'Construis la frise sans casser le fil.']);
  const jeux = (sub || sc === 'tout' ? R : []).map(([id, t, d]) => ({ href: `#jeux--${id}`, nom: t, dit: d, img: GR[id][0], t: GR[id][1] }));
  const contes = hist.map((h) => ({ href: `#jeux--${h.id}`, nom: h.nom, note: best[h.id] != null ? 'déjà joué' : h.mat, dit: h.acc, img: h.img, t: h.t }));
  const A = contes.length ? etagere(contes.length > 1 ? 'Histoires à vivre' : 'Histoire à vivre', 'Cinq minutes. Tes choix ont des conséquences.', contes) : '', B = jeux.length ? etagere('Jeux rapides', sc === 'tout' ? 'Des questions de toutes tes matières.' : `Des questions de ${nom} seulement.`, jeux) : '';
  const cote = A && B && contes.length + jeux.length < 8;
  H.innerHTML = `<section class="page-head"><h1>Jouer</h1><p class="lead">Rien à lire avant. Tu choisis, tu te trompes, tu comprends.</p></section>
  <a class="jh-jour" href="#jeux--jour">${relief('flamme')}<span><b>${fait ? 'Défi du jour réussi' : 'Le défi du jour'}</b><small>${fait ? 'Reviens demain pour garder ta série.' : n ? 'Ne casse pas ta série : cinq questions, toutes matières.' : 'Cinq questions, toutes matières. Commence une série.'}</small></span>${n ? `<em>${n} jour${n > 1 ? 's' : ''} de suite</em>` : icon('arrow')}</a>
  <div class="jh-f"><h2 id="jhF">Choisis ta matière</h2><p class="muted">Ton choix change les histoires et les questions des jeux.</p>
  <div class="jh-p" role="tablist" aria-labelledby="jhF">${[['tout', 'Tout mélanger'], ...M.map((m) => [m.id, m.id === 'msgn' ? 'Gestion' : m.id === 'sgn1' ? 'Gestion et numérique' : m.id === 'es1' || m.id === 'es' ? 'Ens. scientifique' : m.nom.replace(' (spécialité)', '')]), ...seules.map((x) => [x, x])].map(([k, l]) => `<button role="tab" aria-selected="${k === sc}" data-s="${esc(k)}">${esc(l)}</button>`).join('')}</div></div>
  ${cote ? rang([contes.length, jeux.length], A + B) : (A && rang([1], A)) + (B && rang([1], B))}
  ${A ? '' : `<p class="muted">Pas encore d'histoire en ${esc(nom)}. Les jeux rapides, eux, sont prêts.</p>`}${B ? '' : `<p class="muted">Pas encore de quiz en ${esc(nom)}, donc pas de jeu rapide. Choisis « Tout mélanger » pour les retrouver.</p>`}
  <p class="muted small">Chaque partie rapporte 10 XP, cinq fois par jour. Pas de classement : tu joues contre toi ou contre un ami.</p>`;
  $$('[data-s]').forEach((b) => b.onclick = () => { set('scope', b.dataset.s); hub(); });
}
export function pageJeux(ctx, arg) {
  X = ctx; H = ctx.main; stop(); if (!mats().some((s) => s.id === get('scope', 'tout'))) set('scope', 'tout');
  const [id, ...r] = (arg || '').split('~'), a = r.join('~');
  ({ jour: duJour, defi: () => defi(a), sur: () => sur(X.META[a] ? a : ''), defs: () => defs(X.META[a] ? a : ''), minutes: () => minutes(), calcul, temps }[id] || (() => id ? histoire(id) : hub()))();
}
