// Lecteur animé des consignes : défile seul, se touche, se met en pause.
import { esc } from './util.js';
import { SCENES, svg, VERIFIE, TEXTES } from './content/consignes.js';
import { CLASSES, REPERES_COPIE } from './content/copie.js';
let to = null, touche = null;
// Copie à toucher : chaque ligne explique quoi écrire
const COPIE = (k) => {
  const [, ex, se, sp, ep] = CLASSES[k], b = (i, l, v) => `<button data-c="${i}"><span>${l}</span><b>${v || '<i>vide</i>'}</b></button>`;
  return `<div class="cp-p"><button class="cp-m" data-c="10">Ne rien écrire</button><div><div class="cp-h">${b(0, 'Académie', 'LA RÉUNION')}${b(1, 'Session', '2027')}${b(2, 'Examen', ex)}${b(3, 'Série', se)}${b(4, 'Spécialité', sp)}${b(5, 'Repère', '<i>code du sujet</i>')}${b(6, 'Épreuve', ep)}${b(7, 'Nom, prénoms, né(e) le', 'TON NOM<br>Tes prénoms<br>jour / mois / année')}${b(8, 'N° de candidat', '0274816')}</div><p class="cp-s">✂ retiré avant la correction</p><button class="cp-b" data-c="9"><span>Deuxième cadre</span><b>${ex}<br>${se}${sp ? '<br>' + sp : ''}<br>${ep}</b><span>Et pas de nom !</span></button></div></div>`;
};
function copie(el, f) {
  let k = { stmg1: 'premieret', generale1: 'premiereg', stmg: 'tlet', generale: 'tleg' }[f] || 'premieret';
  const pose = () => { el.querySelector('.cp-z').innerHTML = COPIE(k); el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === k)); el.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => { el.querySelectorAll('[data-c]').forEach((x) => x.classList.toggle('on', x === b)); const [t, x] = REPERES_COPIE[+b.dataset.c]; el.querySelector('.cp-e').innerHTML = `<b>${esc(t)}</b> ${esc(x)}`; }); };
  el.innerHTML = `<h2>Remplir l'en-tête sans se tromper</h2><p>Choisis ta classe, puis touche une ligne. (Écris ton vrai nom et ton vrai numéro. Modèle papier : sur une copie numérisée, on écrit une lettre par case, mais les informations se ressemblent.)</p><div class="cp-k">${Object.entries(CLASSES).map(([i, c]) => `<button data-k="${i}">${c[0]}</button>`).join('')}</div><p class="cp-e" aria-live="polite"><b>Touche une ligne</b> pour savoir quoi y écrire.</p><div class="cp-z"></div>`;
  el.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => { k = b.dataset.k; pose(); }); pose();
}
export function stop() { clearTimeout(to); to = null; if (touche) { document.removeEventListener('keydown', touche); touche = null; } document.body.classList.remove('jeu-on'); }
export function pageConsignes(H, f) {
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
      <section class="card cp" id="csC"></section>
      <p class="card small"><b>Vérifié le ${VERIFIE}.</b> Ta convocation et les surveillants ont toujours le dernier mot. ${TEXTES.map(([u, n]) => `<a href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join(' · ')}</p>`;
    copie($('#csC'), f); $('#csR').onclick = () => { joue = !calme; ecoute(); va(0); }; window.scrollTo(0, 0);
  };
  const ecoute = () => { touche = (e) => { if (e.key === 'ArrowRight') va(i + 1); else if (e.key === 'ArrowLeft') va(i - 1); else if (e.key === 'Escape') location.hash = 'jour-j'; }; document.addEventListener('keydown', touche); };
  ecoute(); va(0);
}
