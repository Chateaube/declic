// Lecture à voix haute avec suivi du texte.
// 1) si le texte a été enregistré (audio/index.json, voix libres fabriquées par tools/voix.py), on joue le son ; 2) sinon, la voix de l'appareil.
// Le suivi colore la phrase lue, sans toucher à la page (CSS Custom Highlight). Réglage : phrase (défaut), mot, rien.
import { lsGet, lsSet } from './util.js'; import { icon } from './icons.js';
const SAUTE = 'button,svg,script,style,.noprint,.num,.sr,.small.muted,details:not([open]),.alt,.det,[data-muet]', BLOC = /^(P|LI|DIV|H[1-6]|TR|BLOCKQUOTE|DT|DD|SECTION|ARTICLE|UL|OL|TABLE|FIGURE|FIGCAPTION)$/;
// Texte d'un élément + où se trouve chaque caractère. « \n » = fin de bloc, « \v » = fin de vers.
export function texteDe(els) {
  let t = ''; const pos = []; const met = (c, n, o) => { if (c === '\n' && t.endsWith('\n')) return; if (/\s/.test(c) && c !== '\n' && c !== '\v') { if (!t || /[\s]$/.test(t)) return; c = ' '; } t += c; pos.push(n ? [n, o] : null); };
  const fin = (c) => { if (t && !/[\n\v]$/.test(t)) { t = t.replace(/ $/, (x) => { pos.pop(); return ''; }); met(c); } else if (c === '\n' && t.endsWith('\v')) t = t.slice(0, -1) + '\n'; };
  const va = (e) => { for (const n of e.childNodes) { if (n.nodeType === 3) [...Array(n.length).keys()].forEach((i) => met(n.data[i], n, i)); else if (n.nodeType === 1) { if (n.tagName === 'BR') { fin(n.previousSibling?.tagName === 'BR' ? '\n' : '\v'); continue; } if (n.matches(SAUTE)) continue; const b = BLOC.test(n.tagName); if (b) fin('\n'); va(n); if (b) fin('\n'); else if (/^(B|SPAN|STRONG)$/.test(n.tagName) && n.nextSibling && /^(block|flex|grid)/.test(getComputedStyle(n).display)) { if (t && !/[\s.,;:!?]$/.test(t)) met(','); met(' '); } else if (/^T[DH]$/.test(n.tagName)) { if (t && !/[\s.,;:!?]$/.test(t)) met(','); met(' '); } } } };
  [].concat(els).filter(Boolean).forEach((e) => { fin('\n'); va(e); fin('\n'); });
  return { t: t.replace(/\s+$/, ''), pos };
}
export const cleDe = (lang, t) => { let a = 2166136261, b = 5381; for (const c of `${lang}|${t.replace(/\s+/g, ' ').trim()}`) { const k = c.codePointAt(0); a = Math.imul(a ^ k, 16777619); b = (Math.imul(b, 33) + k) | 0; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
export const phrasesDe = (t) => { const P = []; let d = 0; for (const m of t.matchAll(/[.!?…]+[»”")\]]*(?:[ \v]*[»”")\]])*[ \v]+(?=[«“"(—–\-]*[ \u00a0]?[A-ZÀ-ÖØ-Þ¿¡\d])|\n+/g)) { if (/(^|[\s(])(M|Mme|Mr|Mrs|Dr|p|art|ex|cf|n°|vol)$/.test(t.slice(d, m.index)) && m[0][0] === '.') continue; const f = m.index + m[0].length; if (t.slice(d, f).trim()) P.push([d, f]); d = f; } if (t.slice(d).trim()) P.push([d, t.length]);
  // une très longue phrase est suivie morceau par morceau, aux points-virgules
  return P.flatMap(([a, b]) => { if (b - a < 200) return [[a, b]]; const R = []; let x = a; for (const m of t.slice(a, b).matchAll(/[;:]\s+/g)) { const y = a + m.index + m[0].length; if (y - x > 50 && b - y > 30) { R.push([x, y]); x = y; } } return [...R, [x, b]]; }); };
let INDEX = null, son = null, cours = null, barre = null;
const index = async () => (INDEX ||= await fetch('audio/index.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({})));
export const suivi = () => lsGet('voix-suivi', 'phrase');
const H = () => (typeof CSS !== 'undefined' && CSS.highlights && typeof Highlight !== 'undefined' ? CSS.highlights : null);
const plage = (pos, a, b) => { while (a < b && !pos[a]) a += 1; while (b > a && !pos[b - 1]) b -= 1; if (a >= b) return null; const r = document.createRange(); r.setStart(pos[a][0], pos[a][1]); r.setEnd(pos[b - 1][0], pos[b - 1][1] + 1); return r; };
function marque(c, ph, mot) {
  const h = H(), m = suivi(); if (!h) return; h.delete('lu-phrase'); h.delete('lu-mot'); if (m === 'rien' || !ph) return;
  try { const r = plage(c.pos, ph[0], ph[1]); if (!r) return; h.set('lu-phrase', new Highlight(r)); if (m === 'mot' && mot) { const w = plage(c.pos, mot[0], mot[1]); if (w) { const x = new Highlight(w); x.priority = 1; h.set('lu-mot', x); } }
    if (c.vu !== ph[0]) { c.vu = ph[0]; const b = r.getBoundingClientRect(); if (b.height && (b.top < 90 || b.bottom > innerHeight - 130)) scrollBy({ top: b.top - innerHeight * .3, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } } catch (e) { /* la page a changé */ }
}
// Mot en cours : le temps de la phrase est réparti selon la longueur des mots et la ponctuation
const motA = (t, [a, b], part) => { const M = [...t.slice(a, b).matchAll(/\S+/g)].map((m) => [a + m.index, a + m.index + m[0].length, m[0].length + 1.5 + (/[,;:]$/.test(m[0]) ? 4 : 0)]); let s = M.reduce((x, m) => x + m[2], 0) * part; for (const m of M) { s -= m[2]; if (s <= 0) return m; } return M.at(-1); };
export function arreter(naturel) {
  if (son) { son.onended = son.onerror = null; son.pause(); son = null; } try { speechSynthesis.cancel(); } catch (e) { /* rien */ }
  const c = cours; cours = null; const h = H(); h?.delete('lu-phrase'); h?.delete('lu-mot'); barre?.remove(); barre = null; if (c?.fin) c.fin(naturel === true);
}
const VIT = [.8, .9, 1, 1.15, 1.3], NOMS = { phrase: 'Phrase', mot: 'Mot', rien: 'Sans' };
function montrer(c) {
  barre = document.createElement('div'); barre.className = 'lu-b noprint'; barre.setAttribute('role', 'group'); barre.setAttribute('aria-label', 'Lecture à voix haute');
  barre.innerHTML = `<button type="button" data-b="p" aria-label="Pause">${icon('pause')}</button><button type="button" data-b="v" aria-label="Vitesse"></button><button type="button" data-b="s" aria-label="Ce qui se colore pendant la lecture"></button><button type="button" data-b="x" aria-label="Arrêter">${icon('stop')}</button>`;
  const $ = (k) => barre.querySelector(`[data-b=${k}]`), dit = () => { $('v').textContent = `× ${String(lsGet('voix-rythme', 1)).replace('.', ',')}`; $('s').textContent = `Suivre : ${NOMS[suivi()]}`; }; dit();
  barre.onclick = (e) => { const b = e.target.closest('[data-b]')?.dataset.b; if (!b) return; if (b === 'x') return arreter();
    if (b === 'p') { c.pause = !c.pause; if (son) c.pause ? son.pause() : son.play(); else try { c.pause ? speechSynthesis.pause() : speechSynthesis.resume(); } catch (x) { /* rien */ } $('p').innerHTML = icon(c.pause ? 'play' : 'pause'); $('p').setAttribute('aria-label', c.pause ? 'Reprendre' : 'Pause'); }
    if (b === 'v') { const i = VIT.indexOf(lsGet('voix-rythme', 1)); lsSet('voix-rythme', VIT[(i + 1) % VIT.length]); if (son) son.playbackRate = lsGet('voix-rythme', 1); }
    if (b === 's') { const K = Object.keys(NOMS); lsSet('voix-suivi', K[(K.indexOf(suivi()) + 1) % K.length]); if (suivi() === 'rien') marque(c, null); } dit(); };
  document.body.append(barre);
}
// lire(éléments, { lang, voix(lang) → voix de l'appareil, fin })
export async function lire(els, { lang = 'fr', voix = () => null, fin = null, texte = null } = {}) {
  arreter(); const T = texte ? { t: texte, pos: [] } : texteDe(els); if (!T.t) return; const c = cours = { ...T, fin, vu: -1 };
  const X = (await index())[cleDe(lang, T.t)]; if (cours !== c) return; if (T.pos.length && T.t.length > 60) montrer(c);
  if (X) {
    son = new Audio(`audio/${lang}/${cleDe(lang, T.t)}.mp3`); son.playbackRate = lsGet('voix-rythme', 1); const D = []; for (let i = 0; i < X.length; i += 3) D.push([X[i], X[i + 1], X[i + 2]]); // [début, fin, instant] des phrases
    const suit = () => { if (cours !== c || !son) return; const s = son.currentTime; let i = D.findLastIndex((d) => d[2] <= s + .04); if (i < 0) i = 0; const d = D[i], f = D[i + 1]?.[2] ?? son.duration; if (suivi() !== 'rien') marque(c, d, suivi() === 'mot' && motA(c.t, d, Math.min(1, (s - d[2]) / Math.max(.2, f - d[2] - .3)))); setTimeout(suit, suivi() === 'mot' ? 70 : 160); };
    const secours = () => { if (cours === c) { son = null; appareil(c, lang, voix); } };
    son.onended = () => arreter(true); son.onerror = secours; son.play().then(suit).catch((e) => (e.name === 'NotAllowedError' ? arreter() : e.name !== 'AbortError' && secours())); return;
  }
  appareil(c, lang, voix);
}
function appareil(c, lang, voix) {
  if (!('speechSynthesis' in window)) return arreter(); const P = phrasesDe(c.t), v = voix(lang), LOC = { fr: 'fr-FR', en: 'en-GB', es: 'es-ES' }[lang]; if (!P.length) return arreter();
  P.forEach((p, i) => { const u = new SpeechSynthesisUtterance(c.t.slice(p[0], p[1]).replace(/[\n\v]/g, ' ')); u.lang = v?.lang || LOC; if (v) u.voice = v; u.rate = .95 * lsGet('voix-rythme', 1);
    u.onstart = () => cours === c && marque(c, p); u.onboundary = (e) => { if (cours !== c || suivi() !== 'mot' || e.name === 'sentence') return; const m = /^\S+/.exec(c.t.slice(p[0] + e.charIndex)); if (m) marque(c, p, [p[0] + e.charIndex, p[0] + e.charIndex + m[0].length]); };
    if (i === P.length - 1) u.onend = () => cours === c && arreter(true); speechSynthesis.speak(u); });
}

// Boutons « Écouter » : <button data-lire="fr"> lit la leçon, le texte qui suit son titre, ou le paragraphe où il se trouve
export const cibleDe = (b) => (b.dataset.cible ? document.getElementById(b.dataset.cible) : b.closest('.lesson') || (b.closest('h3,h4') ? b.closest('h3,h4').nextElementSibling : b.closest('td,p,blockquote,li')));
export function brancher(voix) {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lire]'); if (!b) return; e.preventDefault(); const en = b.classList.contains('on'); arreter(); if (en) return;
    const z = cibleDe(b), lang = b.dataset.lire, fini = (naturel) => { const d = naturel && b.closest('.lesson')?.querySelector('.det[open] > div'); if (d && !b.dataset.suite) { b.dataset.suite = 1; lire(d, { lang, voix, fin: fini }); return; } delete b.dataset.suite; b.classList.remove('on'); b.innerHTML = icon('son'); };
    b.classList.add('on'); b.innerHTML = icon('stop'); lire(z, { lang, voix, fin: fini });
  });
}
