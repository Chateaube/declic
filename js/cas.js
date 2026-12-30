// Affichage d'un cas réel (données : content/cas-reels.js) et cartes à glisser « Faux / Vrai ».
import { esc } from './util.js';
import { DESSINS_SGN } from './cas-dessins.js';
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
// Dessins originaux. a = couleur forte.
const DESSINS = {
  ...DESSINS_SGN,
  moisi: (a) => `<path d="M70 104C70 52 118 30 170 30s100 22 100 74z" fill="#D9A35B"/><path d="M62 118q18-14 36 0t36 0 36 0 36 0 36 0 36 0v14H62z" fill="#8FAE6A"/><rect x="66" y="132" width="208" height="22" rx="11" fill="#7A4A32"/><path d="M74 158h192c0 22-18 30-34 30H108c-16 0-34-8-34-30z" fill="#D9A35B"/><g fill="#F1F4EA" stroke="${a}" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"><circle cx="128" cy="66" r="21"/><circle cx="206" cy="58" r="15"/><circle cx="232" cy="92" r="19"/><circle cx="98" cy="142" r="14"/><circle cx="214" cy="164" r="17"/></g><g fill="${a}" opacity=".55"><circle cx="124" cy="62" r="7"/><circle cx="136" cy="72" r="4"/><circle cx="208" cy="56" r="5"/><circle cx="230" cy="94" r="7"/><circle cx="98" cy="142" r="5"/><circle cx="216" cy="162" r="6"/></g>`,
  bobs: (a) => rep(3, (r) => rep(5 - (r % 2), (i) => { const x = 20 + i * 62 + (r % 2) * 31, y = 58 + r * 54, c = ['#7FA6CF', '#E9B9A6', '#A9CDB7', '#F0D9A0'][(i + r * 2) % 4]; return `<circle cx="${x + 24}" cy="${y + 16}" r="17" fill="${['#8A5A3C', '#C98E66', '#5E3B28', '#E3B48F'][(i * 3 + r) % 4]}"/><path d="M${x} ${y + 40}q24-16 48 0v26H${x}z" fill="#fff"/><path d="M${x + 6} ${y + 8}q2-22 18-22t18 22l10 8q-28 8-56 0z" fill="${c}" stroke="${a}" stroke-width="2" stroke-linejoin="round"/>`; })),
  marches: (a) => `<g stroke="${a}" stroke-width="2.5" stroke-linejoin="round"><path d="M40 190v-46h80v46z" fill="#C99567"/><path d="M130 190v-84h80v84z" fill="#D3D3D8"/><path d="M220 190V64h80v126z" fill="#E6C766"/></g><g fill="${a}" font-weight="600" font-size="15" text-anchor="middle"><text x="80" y="172">0</text><text x="170" y="172">200</text><text x="260" y="172">1 000</text></g><path d="M66 124c40-6 60-40 92-46s60-34 84-42" fill="none" stroke="${a}" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/><path d="M260 16l7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#fff" stroke="${a}" stroke-width="2.5" stroke-linejoin="round"/>`,
  blocs: (a) => [['100', 1], ['1 000', 2], ['5 000', 3], ['10 000', 4]].map(([t, n], i) => rep(n, (k) => `<rect x="${24 + i * 76}" y="${162 - k * 34}" width="68" height="30" rx="4" fill="${['#D98A6C', '#E7BE5A', '#8DB3A0', '#8CA9CF'][(i + k) % 4]}" stroke="${a}" stroke-width="2"/>`) + `<text x="${58 + i * 76}" y="${150 - (n - 1) * 34}" text-anchor="middle" font-size="16" font-weight="600" fill="${a}">${t}</text>`).join(''),
  notifs: (a) => `<rect x="112" y="10" width="112" height="186" rx="18" fill="#fff" stroke="${a}" stroke-width="3"/>${rep(4, (i) => `<rect x="126" y="${34 + i * 36}" width="84" height="26" rx="9" fill="${['#CFE5C8', '#F3D9CB', '#DCD3EE', '#F2E3B8'][i]}"/><path d="M136 ${44 + i * 36}h${[50, 38, 56, 30][i]}M136 ${52 + i * 36}h${[30, 48, 24, 44][i]}" stroke="${a}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`)}<g fill="#fff" stroke="${a}" stroke-width="2.5" stroke-linejoin="round"><path d="M30 60h58a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10H56l-14 14v-14H30a10 10 0 0 1-10-10V70a10 10 0 0 1 10-10z"/><path d="M250 100h58a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10h-12v14l-14-14h-32a10 10 0 0 1-10-10v-22a10 10 0 0 1 10-10z"/></g><g fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"><path d="M46 78v6M70 78v6M46 92q12-9 24 0"/><path d="M266 118v6M292 118v6M266 130q13 9 26 0"/></g>`,
};
export function casHtml(x) {
  return `<section class="cas" style="--cf:${x.fond};--ca:${x.fort}"><header class="cas-h"><div><p class="cas-m">Cas réel : ${esc(x.marque)}</p><h2>${esc(x.titre)}</h2><p>${esc(x.quand)}</p></div><svg viewBox="0 0 340 200" aria-hidden="true">${DESSINS[x.dessin](x.fort)}</svg></header>
  <div class="cas-c">${x.recit.map((r) => `<p>${esc(r)}</p>`).join('')}
  <ul class="cas-n">${x.chiffres.map(([n, t]) => `<li><b>${esc(n)}</b> ${esc(t)}</li>`).join('')}</ul>
  <h3>Où est le cours là-dedans ?</h3><dl>${x.relie.map(([m, t]) => `<div><dt>${esc(m)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>
  <div class="noprint"><h3>Vrai ou faux ? Fais glisser</h3><div class="gls" tabindex="0" aria-label="Cartes : flèche gauche pour faux, flèche droite pour vrai"></div></div>
  <h3>À toi</h3><p>${esc(x.question)}</p><details class="cas-p"><summary>Voir une réponse possible</summary><p>${esc(x.piste)}</p></details>
  <p><b>Garde l'esprit critique.</b> ${esc(x.doute)}</p>
  <p class="noprint">${x.liens.map(([t, u]) => `<a data-garde href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('<br>')}<br>Pour chercher les articles et les publications : <b>${esc(x.cherche)}</b></p>
  <p class="small">DÉCLIC n'est pas lié à cette organisation : elle sert d'exemple.</p></div></section>`;
}
// Une carte à la fois ; à la fin, bilan et cartes ratées à revoir. Pas de défilement sans fin.
export function swipeInit(box, cartes) {
  if (!box) return;
  let pile = cartes.slice(), i = 0, bon = 0, rate = [], fini = false;
  const suite = () => { i += 1; if (i < pile.length) carte(); else bilan(); };
  const bilan = () => {
    box.innerHTML = `<div class="gls-c gls-fin"><p><b>${bon} sur ${pile.length}</b></p><p>${rate.length ? 'Les cartes ratées reviennent si tu veux.' : 'Tout est juste. Tu peux continuer la leçon.'}</p><button class="btn" type="button">${rate.length ? 'Revoir mes erreurs' : 'Recommencer'}</button></div>`;
    box.querySelector('button').onclick = () => { pile = rate.length ? rate : cartes.slice(); i = 0; bon = 0; rate = []; carte(); };
  };
  const juge = (v) => {
    if (fini) return; fini = true; const c = pile[i], ok = v === c[1]; if (ok) bon += 1; else rate.push(c);
    const k = box.querySelector('.gls-c'); k.style.transition = 'transform .25s,opacity .25s'; k.style.transform = `translateX(${v ? 130 : -130}%) rotate(${v ? 14 : -14}deg)`; k.style.opacity = 0;
    setTimeout(() => { box.innerHTML = `<div class="gls-c ${ok ? 'ok' : 'ko'}" role="status"><p><b>${ok ? 'Oui.' : 'Non.'} C'est ${c[1] ? 'vrai' : 'faux'}.</b></p><p>${esc(c[2])}</p><button class="btn" type="button">${i + 1 < pile.length ? 'Carte suivante' : 'Voir mon bilan'}</button></div>`; const b = box.querySelector('button'); b.onclick = suite; b.focus({ preventScroll: true }); }, 230);
  };
  const carte = () => {
    fini = false;
    box.innerHTML = `<p class="gls-k">${i + 1} sur ${pile.length}</p><div class="gls-c"><span class="gls-t f">Faux</span><span class="gls-t v">Vrai</span><p class="gls-q">${esc(pile[i][0])}</p></div><div class="gls-b"><button type="button" data-v="0">← Faux</button><button type="button" data-v="1">Vrai →</button></div>`;
    box.querySelectorAll('[data-v]').forEach((b) => b.onclick = () => juge(b.dataset.v === '1'));
    const k = box.querySelector('.gls-c'); let x0 = null, dx = 0;
    const pose = () => { k.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; k.querySelector('.v').style.opacity = Math.max(0, Math.min(1, dx / 80)); k.querySelector('.f').style.opacity = Math.max(0, Math.min(1, -dx / 80)); };
    k.onpointerdown = (e) => { if (fini) return; x0 = e.clientX; k.style.transition = 'none'; k.setPointerCapture(e.pointerId); };
    k.onpointermove = (e) => { if (x0 === null || fini) return; dx = e.clientX - x0; pose(); };
    k.onpointerup = k.onpointercancel = (e) => { if (x0 === null || fini) return; x0 = null; if (e.type === 'pointerup' && Math.abs(dx) > 80) { juge(dx > 0); return; } dx = 0; k.style.transition = 'transform .2s'; pose(); };
  };
  box.onkeydown = (e) => { if (!box.querySelector('[data-v]') || !/^Arrow(Left|Right)$/.test(e.key)) return; e.preventDefault(); juge(e.key === 'ArrowRight'); };
  carte();
}
