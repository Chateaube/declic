// Élèves FICTIFS pour montrer l'espace professeur en mode démo.
import { GUIDES } from './content/maths-guides.js';
import { strip } from './util.js';
let g = 7; const r = () => (g = (g * 16807) % 2147483647) / 2147483647, pick = (a) => a[Math.floor(r() * a.length)];
const NOTIONS = { 'maths-suites': ['Raisonnement par récurrence', 'Suite géométrique', 'Limite d\'une suite'], 'maths-ln': ['Dérivée de ln u', 'Équation avec ln', 'Croissances comparées'], 'maths-binomiale': ['Probabilité conditionnelle', 'Espérance'], 'maths-derivation': ['Convexité', 'Tangente'], 'droit-contrat': ['Vices du consentement', 'Force obligatoire', 'Responsabilité contractuelle'], 'mercatique-segmentation': ['Critères de segmentation', 'Positionnement'] };
export function donneesFictives() {
  g = 7; const now = Date.now(), iso = (j) => new Date(now - j * 864e5 - r() * 3e7).toISOString();
  const profils = [], quiz = [], progress = [], activites = [];
  const TG = [['Miora A.', .85, 1, 14], ['Tahina R.', .3, 1, -2], ['Lucas B.', .55, 0, 22], ['Fara N.', .35, 2, 25], ['Hery T.', .7, 12, 5], ['Inès K.', .9, 0, 4], ['Rado S.', .25, 3, 3], ['Volana M.', .6, 1, 18], ['Kévin L.', .5, 15, -8], ['Sitraka F.', .45, 2, 12], ['Nathan P.', .75, 4, 6], ['Zo R.', null]];
  const TS = [['Aina V.', .4, 1, 18], ['Clara D.', .8, 0, 3], ['Toky J.', .3, 9, 0], ['Mialy H.', .6, 2, 15]];
  [[TG, 'Tle générale', 'generale', ['maths-suites', 'maths-ln', 'maths-binomiale', 'maths-derivation']], [TS, 'Tle STMG', 'stmg', ['droit-contrat', 'mercatique-segmentation']]].forEach(([L, classe, filiere, chaps]) => L.forEach(([nom, niv, abs, evol], i) => {
    const id = filiere + i; profils.push({ id, nom, pseudo: nom, classe, filiere, role: 'eleve', classes_suivies: [], created_at: iso(45) }); if (niv === null) return;
    for (let k = 0; k < 7; k++) {
      const j = abs + (6 - k) * 5, ch = chaps[k % chaps.length], v = Math.max(.05, Math.min(1, niv + (evol / 100) * (k / 6 - .5) + (r() - .5) * .2)), s = Math.round(v * 10);
      quiz.push({ user_id: id, chapter_id: ch, score: s, total: 10, wrong_notions: NOTIONS[ch].filter(() => r() > v), created_at: iso(j) });
      progress.push({ user_id: id, chapter_id: ch, rubrique: pick(['cours', 'fiche', 'quiz']), done_at: iso(j) });
    }
    if (filiere === 'generale') chaps.forEach((ch, c) => { const G = GUIDES[ch][0]; let sc = 0; const stop = r() > .8 ? 2 : 99;
      const detail = G.questions.slice(0, stop).map((q, n) => { const dur = Math.max(0, n * .08), ok = r() < niv + .25 - dur, vu = !ok && r() > .4, nb = ok ? (r() > niv + .1 ? 1 : 0) : 2; if (ok) sc += q.points * (nb ? .75 : 1);
        const faux = q.verif.type === 'qcm' ? q.verif.o.filter((_, x) => x !== q.verif.a) : [String(Math.round(q.verif.rep * -100) / 100).replace('.', ','), String(Math.round(q.verif.rep * 200) / 100).replace('.', ',')];
        return { n: 'Question ' + (n + 1), q: strip(q.q).slice(0, 140), ok, vu, ind: nb, fx: Array.from({ length: nb }, () => faux[(n + i) % faux.length]) }; });
      activites.push({ user_id: id, chapter_id: ch, type: 'guide', exo: 0, score: Math.round(sc * 100) / 100, total: G.points, fini: stop === 99, duree: 900 + Math.round(r() * 1200), detail, updated_at: iso(abs + c * 4) }); });
  }));
  profils.push({ id: 'prof1', nom: 'Prof de maths (fictif)', pseudo: 'Prof', classe: '', filiere: 'generale', role: 'prof', classes_suivies: ['Tle générale'], created_at: iso(45) });
  return { profils, quiz, progress, activites };
}
