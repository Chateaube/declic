// Espagnol, les bases : le même contenu en livre à feuilleter ou en liste. Données : js/content/espagnol-bases.js
import { esc, lsGet, lsSet } from './util.js'; import { icon, relief } from './icons.js';
import { BASES, LECONS_BASES, PHOTOS, SONS, fichePdf } from './content/espagnol-bases.js'; import { livre } from './livre.js';
const R = (t) => esc(t).replace(/\*([^*]+)\*/g, '<b>$1</b>');
const FAIT = new Set(SONS.map(([f]) => f));
let lecteur = null;
// photo libre : le crédit est obligatoire ; sans réseau, elle disparaît sans laisser de trou
const photo = (x) => { const p = PHOTOS[x.id]; return p ? `<figure class="lv-ph"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p[0])}?width=960" alt="${esc(p[1])}" loading="lazy" referrerpolicy="no-referrer"><figcaption><span lang="es">${esc(p[1])}</span> <a data-garde href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p[0])}" target="_blank" rel="noopener">Photo : ${esc(p[2])}, ${esc(p[3])}</a></figcaption></figure>` : ''; };
const insec = (h) => h.split(/(<[^>]+>)/).map((x) => (x.startsWith('<') ? x : x.replace(/« /g, '«\u00a0').replace(/ ([»;:!?])/g, '\u00a0$1'))).join('');
const aDroite = (x) => x.r.length > 1; // textes longs : la photo passe sur la page de droite
const PREMIERE = 3; // couverture, puis deux pages de sommaire
export function pageBases(boite, { cible = '', dire = null, qui = 'anon' } = {}) {
  const k = `esp-bases-${qui}`, F = lsGet(k, {}) || {}, son = (t, f) => (FAIT.has(f) || dire ? `<button type="button" class="lv-son" data-son="${f}" data-dit="${esc(t)}" aria-label="Écouter" title="Écouter">${icon('son')}</button>` : '');
  const fini = (x) => (F[x.id] || []).filter(Boolean).length === x.qs.length;
  const regle = (x, n) => `<p class="lv-k">${esc(x.etape)} · leçon ${n + 1}</p><h3>${esc(x.t)}</h3>${aDroite(x) ? '' : photo(x)}${x.r.map((p, i) => `<p>${R(p)} ${FAIT.has(`${x.id}-r${i}`) ? son(p.replace(/\*/g, ''), `${x.id}-r${i}`) : ''}</p>`).join('')}
    <div class="tbl"><table>${x.tb.h.some(Boolean) ? `<thead><tr>${x.tb.h.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${x.tb.l.map((l) => `<tr>${l.map((c, j) => (j ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="lv-ojo"><b>¡Ojo!</b> ${R(x.ojo)}</p>`;
  const pratique = (x) => `${aDroite(x) ? photo(x) : ''}<h4>Des phrases à réutiliser</h4><ul class="lv-ex">${x.ex.map(([e, f], i) => `<li><span lang="es"><b>${esc(e)}</b> ${son(e, `${x.id}-${i}`)}</span><br><span class="muted">${esc(f)}</span></li>`).join('')}</ul>
    <h4>À toi</h4>${x.qs.map(([q, b, a, w], i) => `<div class="lv-q" data-q="${x.id}:${i}"><p><b>${i + 1}.</b> ${esc(q)}</p><div class="lv-r">${[b, ...a].map((o, j) => [o, j]).sort(() => Math.random() - .5).map(([o, j]) => `<button type="button" data-j="${j}">${esc(o)}</button>`).join('')}</div><p class="lv-w" role="status" hidden>${esc(w)}</p></div>`).join('')}
    <p class="lv-dl"><a class="btn ghost" href="${fichePdf(x)}" download>${icon('download')} Télécharger cette fiche</a></p>`;
  const ligne = (x) => { const n = LECONS_BASES.findIndex((y) => y.id === x.id); return `<li><a href="#espagnol--bases--${x.id}" data-va="${PREMIERE + 2 * n}">${esc(x.t)}</a><span class="lv-ok" data-fini="${x.id}" ${fini(x) ? '' : 'hidden'}>${icon('check')}</span><a class="lv-d1" href="${fichePdf(x)}" download aria-label="Télécharger la fiche : ${esc(x.t)}" title="Télécharger cette fiche">${icon('download')}</a></li>`; };
  const som = (a, b) => BASES.slice(a, b).map((e) => `<h4 class="${e.c}">${esc(e.t)}</h4><ol class="lv-s" start="${LECONS_BASES.findIndex((x) => x.id === e.l[0].id) + 1}">${e.l.map(ligne).join('')}</ol>`).join('');
  const N = [];
  const mode = lsGet('esp-bases-mode', 'livre') === 'liste' ? 'liste' : 'livre', idx = LECONS_BASES.findIndex((x) => x.id === cible);
  boite.innerHTML = `<div class="lv-h"><div class="seg" role="tablist" aria-label="Affichage">${[['livre', 'Livre'], ['liste', 'Liste']].map(([m, t]) => `<button role="tab" aria-selected="${m === mode}" data-mode="${m}">${t}</button>`).join('')}</div></div><div class="lv-z"></div>`;
  const z = boite.querySelector('.lv-z');
  if (mode === 'liste') z.innerHTML = BASES.map((e) => `<h2>${esc(e.t)}</h2>${LECONS_BASES.filter((x) => x.etape === e.t).map((x) => `<details class="card lv-li ${x.c}" id="esb-${x.id}" ${x.id === cible ? 'open' : ''}><summary><b>${esc(x.t)}</b></summary><div class="lv-2"><div>${regle(x, LECONS_BASES.indexOf(x))}</div><div>${pratique(x)}</div></div></details>`).join('')}`).join('');
  else {
    const P = [{ cls: 'couv', html: `<div class="lv-cv"><span class="mot">déclic</span><div><h2 lang="es">Las bases<br>del español</h2><p>Pour débuter, ou pour se rappeler</p></div>${relief('eventail')}<button type="button" class="btn" data-va="1">Ouvrir le livre</button></div>` },
      { html: `<p class="lv-k">Mode d'emploi</p><h3>Sommaire</h3><p>Trente leçons courtes : la règle à gauche, la pratique à droite. Tu débutes ? Suis l'ordre. Tu révises ? Va droit à ce que tu as oublié. La flèche télécharge une seule fiche.</p>${som(0, 3)}` }, { html: som(3, 6) },
      ...LECONS_BASES.flatMap((x, n) => [{ cls: x.c, html: regle(x, n) }, { cls: x.c, html: pratique(x) }]),
      { cls: 'couv', html: `<div class="lv-cv fin"><h2 lang="es">¡Enhorabuena!</h2><p>Bravo, tu es au bout du livre. Relis une leçon ce soir et une autre demain : c'est ce qui fait tenir les mots.</p>${relief('trophee')}<button type="button" class="btn" data-va="1">Revoir le sommaire</button></div>` }];
    P.forEach((p) => { p.html = insec(p.html); });
    const lieu = lsGet('esp-bases-page', 0), L = livre(z, P, { debut: idx >= 0 ? PREMIERE + 2 * idx : +lieu || 0, change: (i) => lsSet('esp-bases-page', i) }); N.push(...L.pages);
  }
  boite.onclick = (e) => {
    const m = e.target.closest('[data-mode]'), s = e.target.closest('[data-dit]'), o = e.target.closest('.lv-r button');
    if (m) { lsSet('esp-bases-mode', m.dataset.mode); pageBases(boite, { cible, dire, qui }); return; }
    if (s) { lecteur?.pause(); if (!FAIT.has(s.dataset.son)) { dire?.(s.dataset.dit); return; } lecteur = new Audio(`audio/es/${s.dataset.son}.mp3`); lecteur.onerror = () => dire?.(s.dataset.dit); lecteur.play().catch(() => {}); return; }
    if (!o) return;
    const q = o.closest('.lv-q'), [id, i] = q.dataset.q.split(':'), bon = o.dataset.j === '0', w = q.querySelector('.lv-w');
    o.classList.add(bon ? 'ok' : 'ko'); o.disabled = true;
    if (!bon) { w.hidden = false; w.dataset.garde ||= w.textContent; w.textContent = 'Pas encore. Relis la règle et essaie une autre réponse.'; return; }
    w.textContent = `Oui. ${w.dataset.garde || w.textContent}`; w.hidden = false; q.querySelectorAll('.lv-r button').forEach((x) => { x.disabled = true; });
    (F[id] ||= [])[+i] = 1; lsSet(k, F); const x = LECONS_BASES.find((y) => y.id === id); if (fini(x)) N.forEach((n) => n.querySelector(`[data-fini="${id}"]`)?.removeAttribute('hidden'));
  };
  boite.querySelectorAll('.lv-ph img').forEach((i) => { i.onerror = () => i.closest('figure').remove(); });
  N.forEach((n) => n.querySelectorAll('.lv-ph img').forEach((i) => { i.onerror = () => i.closest('figure').remove(); }));
  if (mode === 'liste' && idx >= 0) setTimeout(() => boite.querySelector(`#esb-${cible}`)?.scrollIntoView({ block: 'start' }), 80);
}
