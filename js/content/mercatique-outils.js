// Fabrique commune des chapitres 2 à 16 de mercatique (Terminale STMG). Rédigé pour DÉCLIC le 27 décembre 2026.
export const T = (h, rows) => `<div class="tbl"><table><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export const NOTE = '<p class="note">Entreprise et données inventées pour l\'entraînement.</p>';
const THEME = { 1: "thème 1 (la définition de l'offre)", 2: "thème 2 (la distribution de l'offre)", 3: "thème 3 (la communication de l'offre)" };
const RES = [['Programme de MSGN et de mercatique, Terminale STMG (ministère)', 'https://education.gouv.fr/media/11618/download'], ['Grand oral : questions fréquentes (Éduscol, septembre 2026)', 'https://eduscol.education.gouv.fr/sites/default/files/document/faq-grand-oral-129790.pdf']];
// x.quiz : [question, [bonne réponse, autres…], explication, notion]
export const C = (x) => ({
  id: x.id, subject: 'mercatique', title: x.title, duree: x.duree || 'Environ 1 h',
  programme: `Mercatique, Terminale STMG, ${THEME[x.q[0]]}, question ${x.q} : « ${x.question} »`,
  intro: x.intro,
  sections: x.s.map(([t, html, autrement]) => ({ t, html, autrement })),
  defs: x.defs,
  fiche: { essentiel: x.ess, retenir: x.ret, pieges: x.pie },
  mind: x.mind.map(([t, ...items]) => ({ t, items })),
  schema: { kind: 'flow', titre: x.flow[0], consigne: x.flow[1], steps: x.flow.slice(2).map(([t, sub, d]) => ({ t, sub, d })) },
  quiz: x.quiz.map(([q, o, e, n]) => ({ q, o, a: 0, e, n })),
  game: { kind: 'classify', titre: x.game[0], consigne: x.game[1], cats: x.game[2], items: x.game[3] },
  bac: { titre: x.bac[0], duree: '40 minutes', contexte: x.bac[1] + NOTE, questions: x.bac[2].map((k) => k[0]), corrige: x.bac[2].map((k) => k[1]) },
  methode: { titre: x.meth[0], etapes: x.meth.slice(1) },
  chezNous: x.chez, english: x.en,
  ...(x.ix ? { interactifs: x.ix } : {}),
  ressources: [...(x.res || []), ...RES],
});
export const QP = { '1.1': "La personnalisation de l'offre est-elle incontournable ?", '1.2': "Toute consommation crée-t-elle de l'expérience ?", '1.3': 'Le prix : entre raison et illusion ?', '2.1': "Distribution de l'offre : peut-on se passer d'intermédiaires ?", '2.2': 'Le consommateur dicte-t-il les choix de distribution ?', '2.3': 'Les technologies numériques, une autre manière de penser la distribution ?', '3.1': "Communiquer : quelle visibilité et quels médias pour valoriser l'offre ?", '3.2': 'Comment enrichir la relation client grâce au numérique ?' };
