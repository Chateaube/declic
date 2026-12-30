// Carte mentale : le mot au centre, les branches autour, les notions cachées au départ.
// Souris : passer sur une branche la montre. Clic ou toucher : elle reste ouverte. Tout tient sur un écran d'ordinateur.
import { esc } from './util.js';
const TEINTES = ['lavande', 'corail', 'menthe', 'bleu', 'peche'];
export function carteMentale(el, c) {
  // deux côtés de hauteur proche : on coupe là où la moitié du texte est passée
  const P = c.mind.map((b) => 2 + b.items.join(' ').length / 38), tot = P.reduce((a, x) => a + x, 0); let G = 0, som = 0; while (G < P.length - 1 && som + P[G] / 2 < tot / 2) { som += P[G]; G += 1; }
  const br = (b, i) => `<button type="button" class="cm-b" aria-expanded="false" data-i="${i}" style="--c:var(--${TEINTES[i % 5]})"><b>${esc(b.t)}</b><span class="cm-n">${b.items.map((x) => `<span>${esc(x)}</span>`).join(' ')}</span></button>`;
  el.innerHTML = `<div class="cm-t"><p>Retrouve les notions de tête, puis vérifie : <span class="cm-s">passe sur une branche, clique pour la garder ouverte.</span><span class="cm-d">touche une branche.</span></p><button type="button" class="btn ghost" id="cmT" aria-pressed="false">Tout afficher</button></div>
  <div class="cm"><svg class="cm-l" aria-hidden="true"></svg><div class="cm-c cm-g">${c.mind.slice(0, G).map((b, i) => br(b, i)).join('')}</div><div class="cm-m"><b>${esc(c.title)}</b></div><div class="cm-c cm-r">${c.mind.slice(G).map((b, i) => br(b, i + G)).join('')}</div></div>`;
  const cm = el.querySelector('.cm'), B = [...el.querySelectorAll('.cm-b')], T = el.querySelector('#cmT'), svg = el.querySelector('.cm-l'), m = el.querySelector('.cm-m');
  const etat = () => { const tout = B.every((b) => b.getAttribute('aria-expanded') === 'true'); T.textContent = tout ? 'Tout cacher' : 'Tout afficher'; T.setAttribute('aria-pressed', tout); };
  B.forEach((b) => { b.onclick = () => { b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); etat(); }; });
  T.onclick = () => { const o = T.getAttribute('aria-pressed') !== 'true'; B.forEach((b) => b.setAttribute('aria-expanded', o)); etat(); };
  // les traits, du centre vers chaque branche
  const traits = () => {
    const R = cm.getBoundingClientRect(), M = m.getBoundingClientRect(); if (!R.width) return; svg.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`);
    svg.innerHTML = B.map((b) => { const r = b.getBoundingClientRect(), g = r.right <= M.left + 2, y = r.top + r.height / 2 - R.top, x = (g ? r.right : r.left) - R.left, x0 = (g ? M.left + 8 : M.right - 8) - R.left, y0 = M.top + M.height / 2 - R.top, k = (x + x0) / 2; return `<path d="M${x0} ${y0}C${k} ${y0} ${k} ${y} ${x} ${y}" style="stroke:${b.style.getPropertyValue('--c')}"/>`; }).join('');
  };
  new ResizeObserver(traits).observe(cm); traits();
}
