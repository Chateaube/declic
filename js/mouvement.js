// Mouvement du site : passage fluide d'une page à l'autre, cahier qui s'ouvre, surligneur, apparitions, éventail.
// Tout est facultatif : sans prise en charge, ou si l'élève a réduit les animations, le site marche pareil.
const calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
let avant = location.hash, pris = null;
// Le cahier touché devient l'en-tête de la matière (même nom de transition des deux côtés)
export function changerPage(route) {
  const ici = avant; avant = location.hash;
  if (!document.startViewTransition || calme() || document.hidden) { route(); return; }
  const t = document.startViewTransition(() => {
    pris?.classList.remove('vt'); try { route(); } catch (e) { window.reportError?.(e); } // sinon l'erreur passe sous silence
    const m = /^#matiere-(.+)$/.exec(ici); if (m) { const c = $$('.cah').find((a) => a.getAttribute('href') === ici); if (c && !document.querySelector('.mat-t .cah')) { c.classList.add('vt'); pris = c; } }
  });
  [t.ready, t.updateCallbackDone, t.finished].forEach((p) => p.catch(() => {}));
  t.finished.then(() => { pris?.classList.remove('vt'); pris = null; }).catch(() => {});
}
document.addEventListener('click', (e) => { const c = e.target.closest?.('a.cah'); if (c && /^#matiere-/.test(c.getAttribute('href'))) { pris = c; c.classList.add('vt'); } }, true);
// Apparition douce de ce qui est sous l'écran, et surligneur sur les mots importants d'une leçon
let vue = null;
export function animer(racine) {
  vue?.disconnect(); if (calme() || !('IntersectionObserver' in window)) return;
  vue = new IntersectionObserver((L) => L.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('vu-i'); vue.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
  const H = innerHeight;
  $$('.ap, .lesson, .cas, .chap-list > li, .etag, .sec, .defs, .chez, .xp', racine).forEach((x) => { if (x.getBoundingClientRect().top > H * 0.96) { x.classList.add('ap-a'); vue.observe(x); } });
  $$('.lesson p b, .lesson li b, .why p b, .cas-c > p b', racine).forEach((x) => { x.classList.add('sl'); vue.observe(x); });
}
// Éventail de l'accueil : suit doucement la souris ; sur téléphone, on fait défiler du doigt
export function eventail(box) {
  if (!box) return;
  if (box.scrollWidth > box.clientWidth + 40 && !box.classList.contains('ev-v')) { const k = box.children[1]; box.scrollLeft = k.offsetLeft - (box.clientWidth - k.offsetWidth) / 2; }
  if (calme()) return;
  const K = $$('.cah', box); let x = 0, y = 0, cx = 0, cy = 0, on = false;
  const pas = () => { cx += (x - cx) * 0.08; cy += (y - cy) * 0.08; K.forEach((k, i) => { const p = 6 + (i % 3) * 7; k.style.setProperty('--dx', (cx * p).toFixed(1) + 'px'); k.style.setProperty('--dy', (cy * p).toFixed(1) + 'px'); }); if (box.isConnected && (Math.abs(x - cx) > 0.004 || Math.abs(y - cy) > 0.004)) requestAnimationFrame(pas); else on = false; };
  if (matchMedia('(hover:hover)').matches) { const z = box.closest('.une') || box; z.addEventListener('pointermove', (e) => { x = e.clientX / innerWidth - 0.5; y = e.clientY / innerHeight - 0.5; if (!on) { on = true; requestAnimationFrame(pas); } }); }
}
