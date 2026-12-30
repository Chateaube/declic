// Frise à parcourir : vraie échelle de temps, plusieurs lignes en parallèle, bulle au survol, au toucher ou au clavier.
import { esc } from './util.js';
const K = { cause: 'Causes', crise: 'La crise', politique: 'Politique', reponse: 'Réponses' };
export function friseHtml(F) {
  const PX = 61, W = (F.a - F.de) * PX + 40, X = (t) => 20 + (t - F.de) * PX, H = 196;
  const ans = Array.from({ length: F.a - F.de + 1 }, (_, i) => F.de + i);
  const ligne = (L) => { let prec = -99;
    return `<div class="fz-l"><span class="fz-nom">${esc(L.nom)}</span><i class="fz-axe"></i>${ans.map((a) => `<i class="fz-g" style="left:${X(a)}px"></i>`).join('')}
    ${L.bandes.map(([d, f, t, c, x]) => `<button class="fz-b k-${c}" style="left:${X(d)}px;width:${(f - d) * PX}px" data-d="${Math.floor(d)}-${Math.floor(f)}" data-t="${esc(t)}" data-x="${esc(x)}" data-c="${c}">${esc(t)}</button>`).join('')}
    ${L.ev.map(([t, d, n, c, x, r], i) => { let p = X(t); if (p - prec < 26) p = prec + 26; prec = p; return `<button class="fz-e k-${c} ${i % 2 ? 'bas' : 'haut'}" style="left:${p}px" data-d="${esc(d)}" data-t="${esc(n)}" data-x="${esc(x)}" data-r="${esc(r || '')}" data-c="${c}"><i></i><span><b>${esc(d)}</b><em>${esc(n)}</em></span></button>`; }).join('')}</div>`; };
  const cs = [...new Set(F.lignes.flatMap((L) => [...L.bandes.map((b) => b[3]), ...L.ev.map((e) => e[3])]))];
  return `<section class="fz noprint" aria-label="Frise : ${esc(F.titre)}"><h2>${esc(F.titre)}</h2><p class="small muted">Passe sur une date, ou touche-la. Sur téléphone, fais glisser la frise.</p>
    <div class="fz-leg">${Object.keys(K).filter((k) => cs.includes(k)).map((k) => `<span class="k-${k}"><i></i>${K[k]}</span>`).join('')}<label><input type="checkbox" class="fz-test"> Cacher les titres pour me tester</label></div>
    <div class="fz-w"><div class="fz-s" tabindex="-1"><div class="fz-c" style="width:${W}px;--h:${H}px"><div class="fz-a">${ans.map((a) => `<span style="left:${X(a)}px">${a}</span>`).join('')}</div>${F.lignes.map(ligne).join('')}</div></div>
    <div class="fz-p" role="tooltip" id="fzP" hidden></div></div></section>`;
}
export const frisePrint = (F) => `<h2>Les dates</h2><table class="lp-d">${F.lignes.flatMap((L) => L.ev.map((e) => [e[0], e[1], e[2], L.nom])).sort((a, b) => a[0] - b[0]).map((e) => `<tr><th>${esc(e[1])}</th><td>${esc(e[2])}</td><td>${esc(e[3])}</td></tr>`).join('')}</table>`;
export function friseInit(el) {
  const z = el.querySelector('.fz'); if (!z) return;
  const w = z.querySelector('.fz-w'), s = z.querySelector('.fz-s'), p = z.querySelector('.fz-p'); let on = null;
  const ferme = () => { p.hidden = true; if (on) { on.classList.remove('on'); on.removeAttribute('aria-describedby'); } on = null; };
  const ouvre = (b) => {
    if (on === b) return; ferme(); on = b; b.classList.add('on', 'vu'); b.setAttribute('aria-describedby', 'fzP');
    const d = b.dataset; p.className = 'fz-p k-' + d.c; p.innerHTML = `<small>${esc(d.d)}</small><b>${esc(d.t)}</b><span>${esc(d.x)}</span>${d.r ? `<em>À retenir : ${esc(d.r)}</em>` : ''}`; p.hidden = false;
    const W = w.getBoundingClientRect(), r = (b.querySelector('i') || b).getBoundingClientRect(), pw = p.offsetWidth, ph = p.offsetHeight;
    const cx = Math.min(Math.max(r.left, W.left) + Math.min(r.width, W.width) / 2, W.right - 20) - W.left;
    p.style.left = Math.max(4, Math.min(cx - pw / 2, W.width - pw - 4)) + 'px';
    const sous = r.bottom - W.top + 10, sur = r.top - W.top - ph - 10; p.style.top = (sous + ph <= W.height || sur < 0 ? sous : sur) + 'px';
  };
  z.querySelectorAll('.fz-e,.fz-b').forEach((b) => {
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') ouvre(b); });
    b.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && document.activeElement !== b) ferme(); });
    b.addEventListener('focus', () => { if (b.matches(':focus-visible')) ouvre(b); }); b.addEventListener('blur', ferme);
    b.addEventListener('click', () => ouvre(b));
  });
  s.addEventListener('scroll', ferme, { passive: true });
  z.addEventListener('keydown', (e) => { if (e.key === 'Escape') ferme(); });
  z.addEventListener('click', (e) => { if (!e.target.closest('.fz-e,.fz-b,.fz-p')) ferme(); });
  z.querySelector('.fz-test').onchange = (e) => { z.classList.toggle('test', e.target.checked); z.querySelectorAll('.vu').forEach((x) => x.classList.remove('vu')); ferme(); };
  const prem = z.querySelector('.fz-e'); if (prem) s.scrollLeft = Math.max(0, prem.offsetLeft - 130);
}
// Lexique complet : la définition se lit tout de suite, le reste s'ouvre
const LX = [['o', 'Origine'], ['s', 'Mots proches'], ['c', 'À ne pas confondre'], ['x', 'Exemple'], ['p', 'Dans ta copie']];
export const lexiqueHtml = (L, E) => `<section class="card lx"><h2>Les mots du chapitre</h2>${L.map((w) => `<details><summary><b>${esc(w.m)}</b><span>${w.d}</span></summary><dl>${LX.filter(([k]) => w[k]).map(([k, t]) => `<div class="lx-${k}"><dt>${t}</dt><dd>${k === 'p' ? `« ${w[k]} »` : w[k]}</dd></div>`).join('')}</dl></details>`).join('')}</section>
  ${E ? `<section class="card lx"><h2>Des expressions utiles</h2><h3>Pour ta copie</h3>${exp(E.copie)}<h3>Pour l'oral, plus imagées</h3>${exp(E.oral)}</section>` : ''}`;
const exp = (L) => `<ul class="lx-e">${L.map(([e, s, x]) => `<li><b>${esc(e)}</b> : ${esc(s)}.<br><i>${esc(x)}</i></li>`).join('')}</ul>`;
// Leçon imprimée, avec une marge pour écrire
export const leconPrint = (c, R, cote) => `<div class="lp lp-${cote}"><header class="lp-s"><h1>${esc(c.title)}</h1><p>Nom : ……………………………… &nbsp; Classe : ……………</p></header>
  ${c.sections.map((s, i) => `<section class="lp-s"><h2>${i + 1}. ${esc(s.t)}</h2>${s.html}<p><i>Autrement dit : ${esc(s.autrement)}</i></p><p class="lp-x">Mon exemple : ………………………………………………………………………</p></section>`).join('')}
  <section class="lp-s">${frisePrint(R.frise)}</section>
  <section class="lp-s"><h2>Les mots</h2>${R.lexique.map((w) => `<p><b>${esc(w.m)}</b> : ${w.d}${w.o ? ` <i>${w.o}</i>` : ''}${w.c ? ` <br>À ne pas confondre : ${w.c}` : ''}</p>`).join('')}</section>
  <section class="lp-s"><h2>Des expressions</h2>${[...R.expressions.copie, ...R.expressions.oral].map(([e, s]) => `<p><b>${esc(e)}</b> : ${esc(s)}.</p>`).join('')}<p class="lp-x">Une expression à moi : …………………………………………………………</p></section></div>`;
// Fiche d'une page, à trous
const trou = (t) => esc(t).replace(/\[\[(.+?)\]\]/g, '<button class="tr" type="button" aria-label="Réponse cachée, touche pour voir"><span>$1</span></button>');
export const ficheR = (c, F) => `<article class="fr2"><header><small>Fiche de révision</small><h2>${esc(c.title)}</h2><p>${trou(F.phrase)}</p></header>
  <div class="fr2-g">${F.blocs.map(([t, L]) => `<section><h3>${esc(t)}</h3><ul>${L.map((x) => `<li>${trou(x)}</li>`).join('')}</ul></section>`).join('')}
  <section><h3>Les dates</h3><table>${F.dates.map(([d, t]) => `<tr><th>${trou(d)}</th><td>${esc(t)}</td></tr>`).join('')}</table></section></div>
  <div class="fr2-b"><p class="fr2-n"><b>${trou(F.chiffre[0])}</b><span>${esc(F.chiffre[1])}</span></p><p class="fr2-p"><b>Le piège.</b> ${esc(F.piege)}</p></div>
  <section class="fr2-q"><h3>La question type bac</h3><p><b>${esc(F.question[0])}</b></p><p>${trou(F.question[1])}</p></section></article>`;
export function ficheRInit(el) {
  const a = el.querySelector('.fr2'), T = [...a.querySelectorAll('.tr')], n = el.querySelector('#frN');
  const maj = () => { const v = T.filter((x) => x.classList.contains('vu')).length; T.forEach((x) => x.setAttribute('aria-label', !a.classList.contains('cache') || x.classList.contains('vu') ? x.textContent : 'Réponse cachée, touche pour voir')); if (n) n.textContent = a.classList.contains('cache') ? `${v} réponse${v > 1 ? 's' : ''} vue${v > 1 ? 's' : ''} sur ${T.length}` : ''; };
  T.forEach((b) => b.onclick = () => { if (a.classList.contains('cache')) { b.classList.toggle('vu'); maj(); } });
  el.querySelector('#frC').onclick = (e) => { const on = a.classList.toggle('cache'); T.forEach((x) => x.classList.remove('vu')); e.currentTarget.textContent = on ? 'Tout montrer' : 'Cacher pour me tester'; e.currentTarget.setAttribute('aria-pressed', on); maj(); };
  maj();
}
