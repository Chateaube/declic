// Espace professeur et direction : suivi des classes, page d'un élève, comptes.
import { esc } from './util.js';
import { analyser } from './analyse-suivi.js';
import { PHILO_TITRES } from './content/philo.js';
let data = null, C = null;
const F = { classe: '', matiere: '', jours: 0 };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const TYPE = { guide: 'Exercice guidé', essentiel: 'L\'essentiel bac', quiz: 'Quiz' };
const pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;
const titre = (id) => C.META[id]?.title || PHILO_TITRES[id] || id;
const lien = (b) => (PHILO_TITRES[b.chap] ? `#philo--${b.chap}` : `#chapitre-${b.chap}--${b.type === 'quiz' ? 'cours' : b.type}`);
const quand = (e) => (e.absent === null ? 'jamais connecté' : e.absent <= 0 ? 'actif aujourd\'hui' : e.absent === 1 ? 'actif hier' : `actif il y a ${e.absent} jours`);
const badge = (s) => `<span class="sv-b sv-${s[0]}">${esc(s[1])}</span>`;
const evol = (e) => (e.evol === null ? '' : e.evol >= 5 ? `<span class="sv-up">▲ +${e.evol} pts</span>` : e.evol <= -5 ? `<span class="sv-down">▼ ${e.evol} pts</span>` : '<span class="muted">= stable</span>');
const fauxTxt = (fx) => (fx.length ? `<br><span class="small">Réponses fausses : ${fx.map((x) => `<code>${esc(Array.isArray(x) ? x[0] : x)}</code>${Array.isArray(x) && x[1] > 1 ? ' ×' + x[1] : ''}`).join(' ')}</span>` : '');

async function charger(ctx, force) {
  C = ctx; if (data && !force) return true;
  try { data = await C.S.store.suivi(); return true; }
  catch (e) { C.main.innerHTML = `<div class="empty"><h2>Suivi indisponible</h2><p>${esc(e.message)}</p></div>`; return false; }
}
const an = (o = F) => analyser(data, { ...o, subjectOf: C.subjectOf });
const demo = () => (C.S.store.mode === 'supabase' ? '' : '<p class="warn small">Démonstration : tous ces élèves et leurs résultats sont fictifs.</p>');
const onglets = (x) => `<div class="row-btns noprint sv-tabs"><a class="btn sm ${x === 1 ? '' : 'ghost'}" href="#suivi">Suivi</a>${C.S.profile.role === 'direction' ? `<a class="btn sm ${x === 2 ? '' : 'ghost'}" href="#comptes">Comptes</a>` : ''}<a class="btn sm ghost" href="#matieres">Voir les cours</a></div>`;

export async function pageSuivi(ctx) {
  if (!await charger(ctx)) return;
  const classes = [...new Set(data.profils.filter((p) => p.role === 'eleve').map((p) => p.classe).filter(Boolean))].sort();
  const mats = [...new Set([...data.quiz, ...data.activites].map((r) => C.subjectOf(r.chapter_id)).filter(Boolean))];
  const A = an();
  const aider = A.eleves.filter((e) => ['aide', 'absent', 'jamais'].includes(e.statut[0]));
  C.main.innerHTML = `<section class="page-head"><h1>${C.icon('chart')} Suivi des élèves</h1></section>${demo()}${onglets(1)}
  <div class="sv-f noprint">
    <label>Classe<select id="fc"><option value="">Toutes</option>${classes.map((c) => `<option ${c === F.classe ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
    <label>Matière<select id="fm"><option value="">Toutes</option>${mats.map((m) => `<option value="${m.id}" ${m.id === F.matiere ? 'selected' : ''}>${esc(m.nom)}</option>`).join('')}</select></label>
    <label>Période<select id="fj">${[[7, '7 jours'], [30, '30 jours'], [0, 'Depuis le début']].map(([v, l]) => `<option value="${v}" ${v === F.jours ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
  ${!A.eleves.length ? `<section class="card"><p>Aucun élève pour l'instant.${C.S.profile.role === 'direction' ? ' Crée les premiers comptes dans l\'onglet <a href="#comptes">Comptes</a>.' : ''}</p></section>` : `
  <div class="sv-k"><div class="card"><b>${A.actifs} / ${A.eleves.length}</b><span>actifs cette semaine</span></div><div class="card"><b>${A.moyenne === null ? '—' : A.moyenne + ' %'}</b><span>de réussite récente</span></div><div class="card"><b>${aider.length}</b><span>à relancer ou aider</span></div></div>
  <section class="card"><h2>${C.icon('target')} Où ça bloque</h2>
    <p class="small muted">Les points à reprendre en classe : ceux où le plus d'élèves se trompent encore à leur dernier essai.</p>
    ${A.blocages.length ? `<ol class="sv-bl">${A.blocages.slice(0, 12).map((b, i) => `<li class="${i > 5 ? 'plus' : ''}"><div class="sv-bt"><b>${esc(b.label)}</b><span>${b.n} sur ${b.sur}</span></div>
      <span class="bar"><span style="width:${Math.round((b.n / b.sur) * 100)}%"></span></span>
      <p class="small"><a href="${lien(b)}">${esc(titre(b.chap))}</a> · ${TYPE[b.type]}${b.q ? `<br>« ${esc(b.q)}${b.q.length >= 140 ? '…' : ''} »` : ''}${fauxTxt(b.fx)}</p>
      <details><summary>Voir les élèves</summary><p>${[...b.bloques].map((id) => `<a href="#suivi--${id}">${esc(A.eleves.find((e) => e.id === id).nom)}</a>`).join(', ')}</p></details></li>`).join('')}</ol>
      ${A.blocages.length > 6 ? '<button class="btn ghost sm noprint" id="plus">Voir plus de blocages</button>' : ''}` : '<p class="muted">Pas encore assez de réponses.</p>'}</section>
  <section class="card"><h2>${C.icon('user')} Les élèves</h2><p class="small muted">Les plus en difficulté d'abord. Touche un nom pour voir son évolution.</p>
    ${A.eleves.map((e) => `<a class="sv-e" href="#suivi--${e.id}"><span><b>${esc(e.nom)}</b><span class="small muted">${F.classe ? '' : esc(e.classe) + ' · '}${quand(e)}</span></span><span class="sv-r">${badge(e.statut)}<span class="small">${e.recent === null ? '' : `<b>${e.recent} %</b> `}${evol(e)}</span></span></a>`).join('')}</section>`}
  <div class="row-btns noprint"><button class="btn ghost" id="maj">Actualiser</button><button class="btn ghost" id="imp">Imprimer</button></div>
  <details class="card small"><summary><b>Comment c'est calculé</b></summary><p>Réussite récente : moyenne des 3 derniers quiz ou exercices guidés terminés. Évolution : derniers résultats comparés aux premiers, à partir de 4 résultats. « À aider » : moins de 50 % de réussite récente. « Absent » : rien depuis 7 jours. Un blocage est compté quand l'élève a affiché la correction, n'a pas trouvé, ou s'est trompé au moins 2 fois ; il disparaît s'il réussit ensuite.</p></details>`;
  $('#fc').onchange = (e) => { F.classe = e.target.value; pageSuivi(C); };
  $('#fm').onchange = (e) => { F.matiere = e.target.value; pageSuivi(C); };
  $('#fj').onchange = (e) => { F.jours = +e.target.value; pageSuivi(C); };
  $('#maj').onclick = async () => { if (await charger(C, true)) pageSuivi(C); };
  $('#imp').onclick = () => window.print();
  if ($('#plus')) $('#plus').onclick = (e) => { $$('.sv-bl .plus').forEach((l) => l.classList.remove('plus')); e.target.remove(); };
}

function courbe(P) {
  if (P.length < 2) return '<p class="muted">La courbe apparaîtra après deux résultats.</p>';
  const W = 640, H = 210, x = (i) => 66 + (i * (W - 96)) / (P.length - 1), y = (v) => 14 + ((100 - v) * (H - 48)) / 100;
  const j = (t) => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  return `<svg class="sv-c" viewBox="0 0 ${W} ${H}" role="img" aria-label="Résultats successifs : ${P.map((p) => p.v + ' %').join(', ')}">
    ${[0, 50, 100].map((v) => `<line x1="66" x2="${W - 30}" y1="${y(v)}" y2="${y(v)}" class="${v === 50 ? 'mid' : ''}"/><text x="58" y="${y(v) + 5}" text-anchor="end">${v} %</text>`).join('')}
    <polyline points="${P.map((p, i) => `${x(i)},${y(p.v)}`).join(' ')}"/>
    ${P.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.v)}" r="5"><title>${j(p.t)} · ${p.quoi} · ${esc(titre(p.chap))} : ${p.v} %</title></circle>`).join('')}
    <text x="66" y="${H - 8}">${j(P[0].t)}</text><text x="${W - 30}" y="${H - 8}" text-anchor="end">${j(P[P.length - 1].t)}</text>
    <text class="fin" x="${x(P.length - 1) + (P.length > 1 ? 4 : 0)}" y="${y(P[P.length - 1].v) - 10}" text-anchor="end">${P[P.length - 1].v} %</text></svg>`;
}
export async function pageEleve(ctx, id) {
  if (!await charger(ctx)) return;
  const e = an({ classe: '', matiere: '', jours: 0 }).eleves.find((x) => x.id === id);
  if (!e) { C.main.innerHTML = '<div class="empty"><h2>Élève introuvable</h2><a class="btn" href="#suivi">Retour au suivi</a></div>'; return; }
  const chaps = [...new Set([...e.quiz, ...e.act, ...e.prog].map((r) => r.chapter_id))];
  const min = Math.round(e.act.reduce((a, x) => a + (x.duree || 0), 0) / 60);
  const moyC = (ch) => { const v = e.points.filter((p) => p.chap === ch).map((p) => p.v); return v.length ? v[v.length - 1] : null; };
  C.main.innerHTML = `<p class="noprint"><a href="#suivi">← Retour à la classe</a></p>${demo()}
  <section class="page-head"><h1>${esc(e.nom)}</h1><p>${esc(e.classe)} · ${quand(e)} ${badge(e.statut)}</p></section>
  <div class="sv-k"><div class="card"><b>${e.recent === null ? '—' : e.recent + ' %'}</b><span>réussite récente ${evol(e)}</span></div><div class="card"><b>${e.points.length}</b><span>quiz et exercices terminés</span></div><div class="card"><b>${min} min</b><span>sur les exercices</span></div></div>
  <section class="card"><h2>Son évolution</h2>${courbe(e.points.slice(-20))}${e.abandons ? `<p class="small">${pl(e.abandons, 'exercice guidé')} commencé${e.abandons > 1 ? 's' : ''} sans aller au bout.</p>` : ''}</section>
  <section class="card"><h2>Là où ça bloque encore</h2>${e.blocages.length ? `<ul class="sv-bl">${e.blocages.map((b, i) => `<li class="${i > 7 ? 'plus' : ''}"><b>${esc(b.label)}</b> <span class="small muted">${TYPE[b.type]}</span><p class="small"><a href="${lien(b)}">${esc(titre(b.chap))}</a>${b.q ? `<br>« ${esc(b.q)}${b.q.length >= 140 ? '…' : ''} »` : ''}${fauxTxt(b.fx)}${b.type === 'guide' ? `<br>${b.vu ? 'A affiché la correction.' : b.ok ? 'A fini par trouver.' : 'N\'a pas trouvé.'}${b.ind ? ' ' + pl(b.ind, 'indice') + ' utilisé' + (b.ind > 1 ? 's' : '') + '.' : ''}` : ''}</p></li>`).join('')}</ul>${e.blocages.length > 8 ? `<button class="btn ghost sm noprint" id="plus">Voir les ${e.blocages.length} blocages</button>` : ''}` : '<p class="muted">Aucun blocage repéré pour l\'instant.</p>'}</section>
  <section class="card"><h2>Chapitre par chapitre</h2><div class="tbl"><table><thead><tr><th>Chapitre</th><th>Dernier résultat</th><th>Rubriques vues</th></tr></thead><tbody>${chaps.map((c) => `<tr><td>${esc(titre(c))}</td><td>${moyC(c) === null ? '—' : `<b>${moyC(c)} %</b>`}</td><td>${new Set(e.prog.filter((r) => r.chapter_id === c).map((r) => r.rubrique)).size}</td></tr>`).join('') || '<tr><td colspan="3">Rien encore.</td></tr>'}</tbody></table></div></section>
  <div class="row-btns noprint"><button class="btn ghost" id="imp">Imprimer pour un rendez-vous</button></div>`;
  $('#imp').onclick = () => window.print();
  if ($('#plus')) $('#plus').onclick = (ev) => { $$('.sv-bl .plus').forEach((l) => l.classList.remove('plus')); ev.target.remove(); };
}

export async function pageComptes(ctx) {
  if (!await charger(ctx)) return;
  if (C.S.profile.role !== 'direction') { C.main.innerHTML = '<div class="empty"><h2>Page réservée à la direction</h2></div>'; return; }
  const classes = [...new Set(data.profils.map((p) => p.classe).filter(Boolean))].sort();
  const L = data.profils.filter((p) => p.role !== 'direction').sort((a, b) => a.role.localeCompare(b.role) || a.classe.localeCompare(b.classe) || a.nom.localeCompare(b.nom));
  C.main.innerHTML = `<section class="page-head"><h1>${C.icon('user')} Comptes</h1></section>${demo()}${onglets(2)}
  <section class="card noprint"><h2>Créer des comptes</h2><form id="cf" novalidate>
    <fieldset class="field"><legend>Pour</legend><div class="radios"><label><input type="radio" name="r" value="eleve" checked> des élèves</label><label><input type="radio" name="r" value="prof"> des professeurs</label></div></fieldset>
    <label class="field"><span id="cl">Classe</span><input id="cla" list="cls" maxlength="120" placeholder="Ex. : Tle générale"></label><datalist id="cls">${classes.map((c) => `<option>${esc(c)}</option>`).join('')}</datalist>
    <fieldset class="field" id="ff"><legend>Filière</legend><div class="radios">${Object.entries(C.FILIERES).map(([k, f], i) => `<label><input type="radio" name="fi" value="${k}" ${k === 'generale' ? 'checked' : ''}> ${f.nom}</label>`).join('')}</div></fieldset>
    <label class="field"><span>Noms, un par ligne (tu peux coller ta liste)</span><textarea id="no" rows="6" placeholder="Prénom NOM&#10;Prénom NOM"></textarea></label>
    <p class="err" id="cerr" role="alert"></p><button class="btn" id="cgo">Créer les comptes</button></form></section>
  <div id="res"></div>
  <section class="card noprint"><h2>Comptes existants (${L.length})</h2>${L.map((p) => `<div class="sv-e"><span><b>${esc(p.nom || p.pseudo)}</b><span class="small muted">${p.role === 'prof' ? 'Professeur · ' + esc((p.classes_suivies || []).join(', ')) : esc(p.classe)}</span></span><span class="row-btns"><button class="btn ghost sm" data-mdp="${p.id}">Nouveau mot de passe</button><button class="btn ghost sm danger" data-sup="${p.id}">Supprimer</button></span></div>`).join('') || '<p class="muted">Aucun compte.</p>'}</section>`;
  const role = () => $('[name=r]:checked').value;
  $$('[name=r]').forEach((x) => x.onchange = () => { const p = role() === 'prof'; $('#cl').textContent = p ? 'Classes suivies, séparées par des virgules' : 'Classe'; $('#ff').hidden = p; });
  const montrer = (comptes) => {
    $('#res').innerHTML = `<section class="card"><h2>Identifiants à distribuer</h2><p class="warn small noprint">Imprime ou note-les maintenant : les mots de passe ne seront plus affichés ensuite.</p><div class="sv-t">${comptes.map((c) => (c.erreur ? `<div class="ko"><b>${esc(c.nom)}</b><br>Non créé : ${esc(c.erreur)}</div>` : `<div><b>${esc(c.nom)}</b><br>Site : ${esc(location.host + location.pathname)}<br>Identifiant : <code>${esc(c.identifiant)}</code><br>Mot de passe : <code>${esc(c.mdp)}</code></div>`)).join('')}</div><button class="btn noprint" id="imp">Imprimer les étiquettes</button></section>`;
    $('#imp').onclick = () => window.print(); $('#res').scrollIntoView({ behavior: 'smooth' });
  };
  $('#cf').onsubmit = async (e) => {
    e.preventDefault(); const noms = $('#no').value.split('\n').map((x) => x.trim()).filter(Boolean), cl = $('#cla').value.trim(), err = $('#cerr');
    if (!cl) { err.textContent = 'Indique la classe.'; return; } if (!noms.length) { err.textContent = 'Écris au moins un nom.'; return; } if (noms.length > 40) { err.textContent = '40 noms maximum à la fois.'; return; }
    err.textContent = ''; const b = $('#cgo'); b.disabled = true; b.textContent = 'Création en cours…';
    const body = { action: 'creer', role: role(), noms, filiere: $('[name=fi]:checked').value, ...(role() === 'prof' ? { classe: '', classes_suivies: cl.split(',').map((x) => x.trim()).filter(Boolean) } : { classe: cl }) };
    try { const r = await C.S.store.comptes(body); await charger(C, true); await pageComptes(C); montrer(r.comptes); }
    catch (x) { err.textContent = x.message; b.disabled = false; b.textContent = 'Créer les comptes'; }
  };
  const deux = (b, txt, f) => { let s = false; const t0 = b.textContent; b.onclick = async () => { if (!s) { s = true; b.textContent = txt; setTimeout(() => { s = false; b.textContent = t0; }, 5000); return; } b.disabled = true; try { await f(); } catch (x) { C.toast(x.message, 'error'); b.disabled = false; } }; };
  $$('[data-mdp]').forEach((b) => deux(b, 'Confirmer', async () => { montrer((await C.S.store.comptes({ action: 'mdp', id: b.dataset.mdp })).comptes); b.disabled = false; }));
  $$('[data-sup]').forEach((b) => deux(b, 'Confirmer : efface tout', async () => { await C.S.store.comptes({ action: 'supprimer', id: b.dataset.sup }); C.toast('Compte supprimé.', 'success'); await charger(C, true); pageComptes(C); }));
}
