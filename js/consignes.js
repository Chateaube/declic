// Lecteur animé des consignes : défile seul, se touche, se met en pause.
import { esc } from './util.js';
import { SCENES, svg, VERIFIE, TEXTES } from './content/consignes.js';
let to = null, touche = null;
export function stop() { clearTimeout(to); to = null; if (touche) { document.removeEventListener('keydown', touche); touche = null; } document.body.classList.remove('jeu-on'); }
export function pageConsignes(H) {
  stop(); const calme = matchMedia('(prefers-reduced-motion:reduce)').matches; let i = 0, joue = !calme, t0 = 0, reste = 0; const DUR = (s) => 4200 + (s.x.length + s.n.length) * 42;
  const $ = (q) => H.querySelector(q);
  const arme = (ms) => { clearTimeout(to); t0 = Date.now(); reste = ms; if (joue) to = setTimeout(() => va(i + 1), ms); };
  const pause = () => { joue = !joue; if (joue) arme(reste); else { clearTimeout(to); reste = Math.max(600, reste - (Date.now() - t0)); } $('.cs').classList.toggle('stop', !joue); $('#csP').textContent = joue ? '❚❚' : '▶'; $('#csP').setAttribute('aria-label', joue ? 'Pause' : 'Lecture'); };
  const va = (k) => {
    if (k < 0) k = 0; if (k >= SCENES.length) return fin(); i = k; const s = SCENES[i];
    document.body.classList.add('jeu-on');
    H.innerHTML = `<div class="cs ${joue ? '' : 'stop'}" style="--f:${s.f};--t:${DUR(s)}ms"><div class="cs-b" aria-hidden="true">${SCENES.map((_, j) => `<i class="${j < i ? 'ok' : j === i ? 'ici' : ''}"><b></b></i>`).join('')}</div><a class="cs-x" href="#jour-j" aria-label="Fermer">✕</a>
      <button class="cs-g" aria-label="Précédent"></button><button class="cs-d" aria-label="Suivant"></button>
      <div class="cs-i">${svg(s)}</div><div class="cs-t" aria-live="polite"><p class="cs-n">${i + 1} sur ${SCENES.length}</p><h1>${esc(s.t)}</h1><p>${esc(s.x)}</p><p class="cs-c ${s.al ? 'al' : ''}">${esc(s.n)}</p></div>
      <div class="cs-k"><button id="csA" aria-label="Précédent" ${i ? '' : 'disabled'}>←</button><button id="csP" aria-label="${joue ? 'Pause' : 'Lecture'}">${joue ? '❚❚' : '▶'}</button><button id="csS" aria-label="Suivant">→</button></div></div>`;
    $('#csA').onclick = $('.cs-g').onclick = () => va(i - 1); $('#csS').onclick = $('.cs-d').onclick = () => va(i + 1); $('#csP').onclick = pause; window.scrollTo(0, 0); arme(DUR(s));
  };
  const fin = () => {
    stop(); H.innerHTML = `<nav class="crumb"><a href="#jour-j">Le jour J</a> › Les consignes</nav><section class="page-head"><h1>Les consignes, d'un coup d'œil</h1><p class="lead">À relire la veille, une minute suffit.</p><div class="row-btns"><button class="btn" id="csR">Revoir l'animation</button><a class="btn ghost" href="guide-des-candidats.pdf" target="_blank" rel="noopener">Le guide à imprimer (PDF)</a></div></section>
      <div class="cs-l">${SCENES.map((s) => `<article style="--f:${s.f}">${svg(s)}<div><h2>${esc(s.t)}</h2><p>${esc(s.x)}</p><p class="small">${esc(s.n)}</p></div></article>`).join('')}</div>
      <p class="card small"><b>Vérifié le ${VERIFIE}.</b> Ta convocation et les surveillants ont toujours le dernier mot. ${TEXTES.map(([u, n]) => `<a href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join(' · ')}</p>`;
    $('#csR').onclick = () => { joue = !calme; ecoute(); va(0); }; window.scrollTo(0, 0);
  };
  const ecoute = () => { touche = (e) => { if (e.key === 'ArrowRight') va(i + 1); else if (e.key === 'ArrowLeft') va(i - 1); else if (e.key === 'Escape') location.hash = 'jour-j'; }; document.addEventListener('keydown', touche); };
  ecoute(); va(0);
}
