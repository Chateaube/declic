// Livre à feuilleter : deux pages côte à côte sur grand écran, une seule sur téléphone. Sans bibliothèque extérieure.
// livre(boîte, [{ html, cls }], { debut, change }) ; la page 1 est la couverture, seule à droite.
const calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
export function livre(box, pages, { debut = 0, sommaire = 1, change = () => {} } = {}) {
  const N = pages.map((p, i) => { const d = document.createElement('section'); d.className = `lv-p ${p.cls || ''}`; d.setAttribute('aria-label', `Page ${i + 1}`); d.innerHTML = `<div class="lv-in">${p.html}</div>${i && i < pages.length - 1 ? `<span class="lv-n">${i + 1}</span>` : ''}`; return d; });
  box.innerHTML = `<div class="lv" tabindex="0" role="group" aria-label="Livre à feuilleter"><div class="lv-b"><div class="lv-g"></div><div class="lv-d"></div><div class="lv-f" hidden><div class="lv-a"></div><div class="lv-v"></div></div></div>
  <div class="lv-o"><button type="button" class="btn ghost" data-lv="-1" aria-label="Page précédente">← <span>Précédent</span></button><button type="button" class="btn ghost" data-lv="s">Sommaire</button><span class="lv-c" role="status"></span><button type="button" class="btn ghost" data-lv="p">Plein écran</button><button type="button" class="btn" data-lv="1" aria-label="Page suivante"><span>Suivant</span> →</button></div></div>`;
  const $ = (s) => box.querySelector(s), lv = $('.lv'), b = $('.lv-b'), G = $('.lv-g'), D = $('.lv-d'), F = $('.lv-f'), A = $('.lv-a'), V = $('.lv-v');
  let i = Math.max(0, Math.min(debut, N.length - 1)), anim = null, seul = false;
  const met = (z, n) => z.replaceChildren(...(n ? [n] : []));
  // une page trop pleine : le texte rapetisse un peu, puis la page défile
  const ajuste = (n) => { if (!n) return; n.style.fontSize = ''; if (seul) return; const x = n.querySelector('.lv-in'); for (let t = 1; t > .76 && x.scrollHeight > x.clientHeight + 1; t -= .03) n.style.fontSize = `${t}em`; };
  const gauche = (k) => (k % 2 ? k : k - 1), paire = (k) => [N[gauche(k)], N[gauche(k) + 1]];
  const pose = () => {
    F.hidden = true; if (seul) { met(G, null); met(D, N[i]); } else { const [g, d] = paire(i); met(G, g); met(D, d); ajuste(g); ajuste(d); }
    b.classList.toggle('couv', !seul && i === 0); b.classList.toggle('dos', !seul && gauche(i) === N.length - 1);
    const g = gauche(i); $('.lv-c').textContent = seul || i === 0 || g === N.length - 1 ? `${i + 1} / ${N.length}` : `${g + 1}-${g + 2} / ${N.length}`;
    $('[data-lv="-1"]').disabled = seul ? i === 0 : g < 0; $('[data-lv="1"]').disabled = seul ? i === N.length - 1 : g + 1 >= N.length - 1; change(i);
  };
  const va = (k) => {
    k = Math.max(0, Math.min(k, N.length - 1)); if (anim) { anim.finish(); anim = null; }
    const av = k > i; if (k === i || (!seul && gauche(k) === gauche(i))) { i = k; return; }
    if (seul) { i = k; pose(); if (!calme()) N[i].animate([{ transform: `perspective(1200px) rotateY(${av ? 34 : -34}deg)`, transformOrigin: av ? 'left' : 'right', opacity: .2 }, { transform: 'none', transformOrigin: av ? 'left' : 'right', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' }); if (lv.getBoundingClientRect().top < 0) lv.scrollIntoView({ block: 'start' }); return; }
    if (calme()) { i = k; pose(); return; }
    cadre(); const [g0, d0] = paire(i), [g1, d1] = paire(k); i = k; b.classList.remove('couv', 'dos'); F.hidden = false;
    if (av) { met(A, d0); met(V, g1); met(D, d1); met(G, g0); } else { met(A, d1); met(V, g0); met(G, g1); met(D, d0); }
    ajuste(g1); ajuste(d1);
    const T = ['rotateY(0deg)', 'rotateY(-180deg)'].map((t) => ({ transform: t })); anim = F.animate(av ? T : T.reverse(), { duration: 650, easing: 'cubic-bezier(.45,.05,.3,1)' });
    anim.onfinish = () => { anim = null; pose(); };
  };
  const cadre = () => { const r = lv.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight + 8) lv.scrollIntoView({ block: 'start', behavior: calme() ? 'auto' : 'smooth' }); };
  const pas = (n) => va(seul ? i + n : n > 0 ? gauche(i) + 2 : Math.max(0, gauche(i) - 2));
  box.addEventListener('click', (e) => { const x = e.target.closest('[data-lv]'), v = e.target.closest('[data-va]'); if (v) { e.preventDefault(); va(+v.dataset.va); return; } if (!x) return; const a = x.dataset.lv; if (a === 's') va(sommaire); else if (a === 'p') { if (document.fullscreenElement) document.exitFullscreen(); else lv.requestFullscreen?.().catch(() => {}); } else pas(+a); });
  lv.addEventListener('keydown', (e) => { if (e.target.closest('input,textarea') || !/^Arrow(Left|Right)$/.test(e.key)) return; e.preventDefault(); pas(e.key === 'ArrowRight' ? 1 : -1); });
  let x0 = 0, y0 = 0, ok = false;
  b.addEventListener('touchstart', (e) => { const t = e.target.closest('.tbl'); ok = e.touches.length === 1 && !(t && t.scrollWidth > t.clientWidth + 2); x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  b.addEventListener('touchend', (e) => { if (!ok) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 60 && Math.abs(dy) < 50) pas(dx < 0 ? 1 : -1); }, { passive: true });
  if (!lv.requestFullscreen) $('[data-lv=p]').hidden = true;
  let l0 = 0; new ResizeObserver(() => { if (!lv.isConnected || anim) return; const l = lv.clientWidth + ':' + b.clientHeight; if (l === l0) return; l0 = l; seul = lv.clientWidth < 820; lv.classList.toggle('seul', seul); pose(); l0 = lv.clientWidth + ':' + b.clientHeight; }).observe(lv);
  return { va, pages: N };
}
