// Calculs du suivi (sans affichage) : où chaque élève bloque, comment il évolue.
export const JOUR = 864e5;
const pct = (s, t) => (t > 0 ? Math.round((s / t) * 100) : 0);
const moy = (a) => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : null);

// Maîtrise d'un chapitre, d'après le dernier quiz : 80 % ou plus, de 50 à 79 %, moins de 50 %
export const NIVEAUX = { ok: 'Maîtrisé', mo: 'Presque', ko: 'À revoir' };
export const niveau = (score, total) => { const p = total > 0 ? score / total : 0; return p >= 0.8 ? 'ok' : p >= 0.5 ? 'mo' : 'ko'; };

// Difficulté : correction affichée, question jamais réussie, ou au moins 2 essais faux avant de réussir.
export const difficile = (d) => !!d.vu || (!d.ok && (d.fx?.length > 0 || d.ind > 0)) || (d.fx?.length || 0) >= 2;

export function analyser(data, { classe = '', matiere = '', jours = 0, subjectOf, now = Date.now() }) {
  const garde = (ch, iso) => (!matiere || subjectOf(ch)?.id === matiere) && (!jours || now - new Date(iso) <= jours * JOUR);
  const eleves = data.profils.filter((p) => p.role === 'eleve' && (!classe || p.classe === classe));
  const E = new Map(eleves.map((p) => [p.id, { ...p, nom: p.nom || p.pseudo, quiz: [], act: [], prog: [], dernier: 0 }]));
  const vu = (e, iso) => { e.dernier = Math.max(e.dernier, +new Date(iso)); };
  const put = (rows, k, date) => rows.forEach((r) => { const e = E.get(r.user_id); if (!e) return; vu(e, r[date]); if (garde(r.chapter_id, r[date])) e[k].push(r); });
  put(data.quiz, 'quiz', 'created_at'); put(data.activites, 'act', 'updated_at'); put(data.progress, 'prog', 'done_at');

  const B = new Map();
  const bloc = (chap, type, label, q) => { const k = [chap, type, label, q].join('|'); if (!B.has(k)) B.set(k, { chap, type, label, q, essais: new Set(), bloques: new Set(), fx: {} }); return B.get(k); };
  E.forEach((e) => {
    e.points = [...e.quiz.map((r) => ({ t: +new Date(r.created_at), v: pct(r.score, r.total), chap: r.chapter_id, quoi: 'Quiz' })),
      ...e.act.filter((a) => a.type === 'guide' && a.fini).map((a) => ({ t: +new Date(a.updated_at), v: pct(a.score, a.total), chap: a.chapter_id, quoi: 'Exercice guidé' }))].sort((a, b) => a.t - b.t);
    e.blocages = [];
    // On ne garde que la dernière tentative : une difficulté surmontée disparaît.
    const derQuiz = {}; [...e.quiz].sort((a, b) => (a.created_at < b.created_at ? 1 : -1)).forEach((r) => { derQuiz[r.chapter_id] ||= r; });
    const derQ = new Map(); [...e.act].sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1)).forEach((a) => (a.detail || []).forEach((d) => { const k = [a.chapter_id, a.type, a.exo, d.q].join('|'); if (!derQ.has(k)) derQ.set(k, { a, d }); }));
    derQ.forEach(({ a, d }) => {
      const b = bloc(a.chapter_id, a.type, a.type === 'guide' ? `Exercice ${a.exo + 1}, ${d.n.toLowerCase()}` : d.n, d.q); b.essais.add(e.id);
      if (difficile(d)) { b.bloques.add(e.id); new Set(d.fx || []).forEach((x) => { b.fx[x] = (b.fx[x] || 0) + 1; }); e.blocages.push({ chap: a.chapter_id, type: a.type, label: b.label, q: d.q, fx: [...new Set(d.fx || [])], vu: d.vu, ok: d.ok, ind: d.ind || 0 }); }
    });
    Object.values(derQuiz).forEach((r) => [...new Set(r.wrong_notions || [])].forEach((n) => { bloc(r.chapter_id, 'quiz', n, '').bloques.add(e.id); e.blocages.push({ chap: r.chapter_id, type: 'quiz', label: n, q: '', fx: [] }); }));
    e.derQuiz = derQuiz;
    const v = e.points.map((p) => p.v), n = Math.min(3, Math.floor(v.length / 2));
    e.recent = moy(v.slice(-3)); e.evol = v.length >= 4 ? moy(v.slice(-n)) - moy(v.slice(0, n)) : null;
    e.abandons = e.act.filter((a) => a.type === 'guide' && !a.fini).length;
    e.absent = e.dernier ? Math.floor((now - e.dernier) / JOUR) : null;
    e.statut = e.dernier === 0 ? ['jamais', 'Jamais connecté'] : e.recent !== null && e.recent < 50 ? ['aide', 'À aider'] : e.absent >= 7 ? ['absent', `Absent depuis ${e.absent} j`] : e.evol >= 10 ? ['progres', 'En progrès'] : e.recent === null ? ['debut', 'Pas encore évalué'] : ['ok', 'Régulier'];
  });
  B.forEach((b) => { if (b.type === 'quiz') E.forEach((e) => { if (e.derQuiz[b.chap]) b.essais.add(e.id); }); });
  const blocages = [...B.values()].filter((b) => b.bloques.size).map((b) => ({ ...b, n: b.bloques.size, sur: b.essais.size, fx: Object.entries(b.fx).sort((x, y) => y[1] - x[1]).slice(0, 3) }))
    .sort((a, b) => b.n - a.n || b.n / b.sur - a.n / a.sur);
  const liste = [...E.values()], ordre = { aide: 0, jamais: 1, absent: 2, debut: 3, ok: 4, progres: 5 };
  liste.sort((a, b) => ordre[a.statut[0]] - ordre[b.statut[0]] || (a.recent ?? 101) - (b.recent ?? 101) || a.nom.localeCompare(b.nom));
  return { eleves: liste, blocages, actifs: liste.filter((e) => e.absent !== null && e.absent < 7).length, moyenne: moy(liste.map((e) => e.recent).filter((x) => x !== null)) };
}
