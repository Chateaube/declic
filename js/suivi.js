// Espace professeur et direction : suivi des classes, page d'un élève, comptes.
import { imprimer } from './feuille.js';
import { esc } from './util.js';
import { analyser, niveau, NIVEAUX } from './analyse-suivi.js';
import { PHILO_TITRES } from './content/philo.js';
import { AVIS } from './avis.js';
import { HISTOIRES } from './content/histoires.js';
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
const demo = () => '';
const onglets = (x) => `<div class="row-btns noprint sv-tabs"><a class="btn sm ${x === 1 ? '' : 'ghost'}" href="#suivi">Suivi</a><a class="btn sm ${x === 5 ? '' : 'ghost'}" href="#maitrise">Maîtrise</a><a class="btn sm ${x === 3 ? '' : 'ghost'}" href="#temps">Temps passé</a><a class="btn sm ${x === 4 ? '' : 'ghost'}" href="#avis">Avis</a><a class="btn sm ${x === 6 ? '' : 'ghost'}" href="#acces">Accès</a><a class="btn sm ghost" href="#matieres">Voir les cours</a><a class="btn sm" href="#apercu">${C.icon('eye')} Voir comme un élève</a></div>`;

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
  ${!A.eleves.length ? `<section class="card"><p>Aucun élève pour l'instant.${C.S.profile.role === 'direction' ? ' Les élèves apparaissent ici après leur première connexion avec leur compte de l\'ENT.' : ''}</p></section>` : `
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
  $('#imp').onclick = () => imprimer();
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
  const moyC = (ch) => { const v = e.points.filter((p) => p.chap === ch).map((p) => p.v); return v.length ? v[v.length - 1] : null; };
  C.main.innerHTML = `<p class="noprint"><a href="#suivi">← Retour à la classe</a></p>${demo()}
  <section class="page-head"><h1>${esc(e.nom)}</h1><p>${esc(e.classe)} · ${quand(e)} ${badge(e.statut)}</p></section>
  <div class="sv-k"><div class="card"><b>${e.recent === null ? '—' : e.recent + ' %'}</b><span>réussite récente ${evol(e)}</span></div><div class="card"><b>${e.points.length}</b><span>quiz et exercices terminés</span></div><div class="card"><b>${duree(tempsFiltre('', 0, id).reduce((a, r) => a + r.secondes, 0))}</b><span>de révision en tout</span></div></div>
  <section class="card"><h2>Son évolution</h2>${courbe(e.points.slice(-20))}${e.abandons ? `<p class="small">${pl(e.abandons, 'exercice guidé')} commencé${e.abandons > 1 ? 's' : ''} sans aller au bout.</p>` : ''}</section>
  <section class="card"><h2>Là où ça bloque encore</h2>${e.blocages.length ? `<ul class="sv-bl">${e.blocages.map((b, i) => `<li class="${i > 7 ? 'plus' : ''}"><b>${esc(b.label)}</b> <span class="small muted">${TYPE[b.type]}</span><p class="small"><a href="${lien(b)}">${esc(titre(b.chap))}</a>${b.q ? `<br>« ${esc(b.q)}${b.q.length >= 140 ? '…' : ''} »` : ''}${fauxTxt(b.fx)}${b.type === 'guide' ? `<br>${b.vu ? 'A affiché la correction.' : b.ok ? 'A fini par trouver.' : 'N\'a pas trouvé.'}${b.ind ? ' ' + pl(b.ind, 'indice') + ' utilisé' + (b.ind > 1 ? 's' : '') + '.' : ''}` : ''}</p></li>`).join('')}</ul>${e.blocages.length > 8 ? `<button class="btn ghost sm noprint" id="plus">Voir les ${e.blocages.length} blocages</button>` : ''}` : '<p class="muted">Aucun blocage repéré pour l\'instant.</p>'}</section>
  <details class="card"><summary><b>Ce qu'il a regardé (temps passé, 30 derniers jours)</b></summary>${blocTemps(tempsFiltre('', 30, id), false)}</details>
  <section class="card"><h2>Chapitre par chapitre</h2><div class="tbl"><table><thead><tr><th>Chapitre</th><th>Dernier résultat</th><th>Rubriques vues</th></tr></thead><tbody>${chaps.map((c) => `<tr><td>${esc(titre(c))}</td><td>${moyC(c) === null ? '—' : `<b>${moyC(c)} %</b>`}</td><td>${new Set(e.prog.filter((r) => r.chapter_id === c).map((r) => r.rubrique)).size}</td></tr>`).join('') || '<tr><td colspan="3">Rien encore.</td></tr>'}</tbody></table></div></section>
  <div class="row-btns noprint"><button class="btn ghost" id="imp">Imprimer pour un rendez-vous</button></div>`;
  $('#imp').onclick = () => imprimer();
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
    $('#imp').onclick = () => imprimer(); $('#res').scrollIntoView({ behavior: 'smooth' });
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

// ---------------------------------------------------------------------
// Temps passé : ce que les élèves regardent le plus, en minutes réelles de lecture
// ---------------------------------------------------------------------
const T = { classe: '', jours: 30 };
const RUB = { cours: 'Cours', fiche: 'Fiche', carte: 'Carte mentale', schema: 'Schéma', quiz: 'Quiz', sujet: 'Sujet type bac', methode: 'Méthode', guide: 'Exercice guidé', essentiel: 'L\'essentiel bac', plus: 'Pour aller plus loin' };
const PAGES = { accueil: 'Accueil', matieres: 'Liste des matières', jeux: 'Jouer', 'jour-j': 'Le jour J', philo: 'Philosophie', 'fiches-methode': 'Fiches méthode', oeuvres: 'Œuvres de français', espagnol: 'Espagnol', etlv: 'ETLV', dossiers: 'Mes fiches d\'examen', recherche: 'Recherche', espace: 'Mon espace', favoris: 'Favoris', culture: 'Culture générale', 'apres-bac': 'Après le bac', 'sans-panique': 'Sans panique', automatismes: 'Automatismes de maths', 'grand-oral': 'Grand oral', outils: 'Logiciels utiles', ia: 'Bien utiliser l\'IA' };
const JEUX = { jour: 'Le défi du jour', sur: 'Sûr de toi ?', defs: 'Le bon mot', defi: 'Défie un ami', minutes: 'J\'ai un petit moment', calcul: 'Calcul éclair', temps: 'Avant ou après ?', ...Object.fromEntries(HISTOIRES.map((h) => [h.id, h.nom])) };
export const duree = (s) => { const m = Math.round(s / 60); return m < 1 ? (s > 0 ? '< 1 min' : '0 min') : m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; };
function lirePage(page) {
  const [type, a, b] = page.split(':');
  if (type === 'chapitre') { const m = C.subjectOf(a); return { mat: m?.nom || 'Autre', chap: a, rub: RUB[b] || b }; }
  if (['matiere', 'examen', 'epreuve', 'programme', 'carte'].includes(type)) { const m = C.SUBJECTS?.find((x) => x.id === a); return { mat: m?.nom || a, autre: { matiere: 'Page de la matière', examen: 'Révision d\'examen', epreuve: 'L\'épreuve', programme: 'Programme', carte: 'Carte de la matière' }[type] }; }
  if (type === 'jeux' && JEUX[a]) return { autre: 'Jeu › ' + JEUX[a] };
  if (type === 'philo') return { mat: 'Philosophie', autre: a ? 'Notion : ' + (PHILO_TITRES[a] || a) : 'Philosophie' };
  if (type === 'espagnol') return { mat: 'Espagnol', autre: 'Espagnol' };
  if (type === 'etlv') return { mat: 'Anglais (ETLV)', autre: 'ETLV' };
  return { autre: (PAGES[type] || type) + (a ? ' › ' + a.replace(/-/g, ' ') : '') };
}
function tempsFiltre(classe, jours, id) {
  const ids = new Set(data.profils.filter((p) => !classe || p.classe === classe).map((p) => p.id));
  const depuis = jours ? new Date(Date.now() + 3 * 3600e3 - jours * 864e5).toISOString().slice(0, 10) : '';
  return (data.temps || []).filter((r) => (id ? r.user_id === id : ids.has(r.user_id)) && (!depuis || r.jour > depuis));
}
const somme = (L, cle) => { const m = new Map(); L.forEach((r) => { const k = cle(r); if (k) m.set(k, (m.get(k) || 0) + r.secondes); }); return [...m.entries()].sort((a, b) => b[1] - a[1]); };
const barres = (L, max, lab) => (L.length ? `<ol class="sv-bl">${L.map(([k, v]) => `<li><div class="sv-bt"><b>${lab(k)}</b><span>${duree(v)}</span></div><span class="bar"><span style="width:${Math.max(2, Math.round((v / max) * 100))}%"></span></span></li>`).join('')}</ol>` : '<p class="muted">Rien pour cette période.</p>');
function blocTemps(L, avecEleves) {
  const P = L.map((r) => ({ ...r, ...lirePage(r.page) }));
  const tot = P.reduce((a, r) => a + r.secondes, 0);
  const mats = somme(P, (r) => r.mat), chaps = somme(P, (r) => r.chap), autres = somme(P, (r) => (r.chap ? null : r.autre));
  const rubs = (ch) => somme(P.filter((r) => r.chap === ch), (r) => r.rub).map(([k, v]) => `${esc(k)} ${duree(v)}`).join(' · ');
  const nb = (ch) => new Set(P.filter((r) => r.chap === ch).map((r) => r.user_id)).size;
  const parE = somme(P, (r) => r.user_id), nomE = (id) => data.profils.find((p) => p.id === id);
  return `${avecEleves ? `<div class="sv-k"><div class="card"><b>${duree(tot)}</b><span>de révision au total</span></div><div class="card"><b>${parE.length}</b><span>élève${parE.length > 1 ? 's' : ''} actif${parE.length > 1 ? 's' : ''}</span></div><div class="card"><b>${parE.length ? duree(tot / parE.length) : '—'}</b><span>en moyenne par élève</span></div></div>` : ''}
  <section class="card"><h2>${C.icon('book')} Par matière</h2>${barres(mats.slice(0, 15), mats[0]?.[1], esc)}</section>
  <section class="card"><h2>${C.icon('star')} Les chapitres les plus regardés</h2><p class="small muted">Classés par temps de lecture, pas par nombre de clics.</p>
    ${chaps.length ? `<ol class="sv-bl">${chaps.slice(0, 20).map(([ch, v]) => `<li><div class="sv-bt"><b><a href="#chapitre-${esc(ch)}">${esc(titre(ch))}</a></b><span>${duree(v)}</span></div><span class="bar"><span style="width:${Math.max(2, Math.round((v / chaps[0][1]) * 100))}%"></span></span><p class="small muted">${esc(C.subjectOf(ch)?.nom || '')}${avecEleves ? ` · ${pl(nb(ch), 'élève')}` : ''} · ${rubs(ch)}</p></li>`).join('')}</ol>` : '<p class="muted">Aucun chapitre ouvert pour cette période.</p>'}</section>
  <section class="card"><h2>${C.icon('compass')} Les autres pages</h2>${barres(autres.slice(0, 12), autres[0]?.[1], esc)}</section>
  ${avecEleves ? `<section class="card"><h2>${C.icon('user')} Par élève</h2>${parE.length ? parE.map(([id, v]) => `<a class="sv-e" href="#suivi--${id}"><span><b>${esc(nomE(id)?.nom || 'Élève')}</b><span class="small muted">${esc(nomE(id)?.classe || '')}</span></span><span class="sv-r"><b>${duree(v)}</b></span></a>`).join('') : '<p class="muted">Aucun élève actif pour cette période.</p>'}</section>` : ''}`;
}
export async function pageTemps(ctx) {
  if (!await charger(ctx)) return;
  const classes = [...new Set(data.profils.map((p) => p.classe).filter(Boolean))].sort();
  C.main.innerHTML = `<section class="page-head"><h1>${C.icon('clock')} Temps passé</h1><p class="lead">Ce que les élèves regardent le plus. Seul le temps où l'élève est vraiment sur la page compte : sans action pendant une minute, ou l'onglet caché, le compteur s'arrête.</p></section>${onglets(3)}
  <div class="sv-f noprint">
    <label>Classe<select id="tc"><option value="">Toutes</option>${classes.map((c) => `<option ${c === T.classe ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
    <label>Période<select id="tj">${[[1, 'Aujourd\'hui'], [7, '7 jours'], [30, '30 jours'], [0, 'Depuis le début']].map(([v, l]) => `<option value="${v}" ${v === T.jours ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
  ${blocTemps(tempsFiltre(T.classe, T.jours), true)}
  <div class="row-btns noprint"><button class="btn ghost" id="maj">Actualiser</button><button class="btn ghost" id="imp">Imprimer</button></div>`;
  $('#tc').onchange = (e) => { T.classe = e.target.value; pageTemps(C); };
  $('#tj').onchange = (e) => { T.jours = +e.target.value; pageTemps(C); };
  $('#maj').onclick = async () => { if (await charger(C, true)) pageTemps(C); };
  $('#imp').onclick = () => imprimer();
}

// ---------------------------------------------------------------------
// Avis des élèves : ce qui plaît, ce qui est à revoir, les erreurs signalées (sans les noms)
// ---------------------------------------------------------------------
const MINI = 3; // en dessous de 3 avis, on ne classe pas encore une page
export async function pageAvis(ctx) {
  if (!await charger(ctx)) return;
  const at = location.hash, tete = `<section class="page-head"><h1>${C.icon('star')} Avis des élèves</h1><p class="lead">Un avis par élève et par page. Les noms ne sont pas affichés.</p></section>${onglets(4)}`;
  let r; try { r = await C.S.store.avisRecus(); } catch (e) { if (location.hash === at) C.main.innerHTML = `${tete}<section class="card"><p>${esc(e.message)}</p></section>`; return; }
  if (location.hash !== at) return;
  const sec = new Map(); (data.temps || []).forEach((t) => sec.set(t.page, [...(sec.get(t.page) || []), t]));
  const L = r.avis.map((a) => {
    const p = lirePage(a.page), t = sec.get(a.page) || [], n = AVIS.reduce((s, [k]) => s + a[k], 0), eleves = new Set(t.map((x) => x.user_id)).size;
    return { ...a, n, part: a.utile / n, nom: p.chap ? `${titre(p.chap)} › ${p.rub}` : p.autre, mat: p.mat || '', href: a.page.startsWith('chapitre:') ? `#chapitre-${a.page.slice(9).replace(':', '--')}` : `#${a.page.replace(':', '--')}`, moyen: eleves ? t.reduce((s, x) => s + x.secondes, 0) / eleves : 0 };
  });
  const li = (a) => `<li><div class="sv-bt"><b><a href="${esc(a.href)}">${esc(a.nom)}</a></b><span>${pl(a.n, 'réponse')}</span></div>
    <p class="small">${AVIS.filter(([k]) => a[k]).map(([k, i, l]) => `${i} ${l} : <b>${a[k]}</b>`).join(' · ')}</p><p class="small muted">${[a.mat && esc(a.mat), a.moyen && `${duree(a.moyen)} en moyenne par élève`].filter(Boolean).join(' · ')}</p></li>`;
  const bloc = (ic, t, sous, X) => `<section class="card"><h2>${C.icon(ic)} ${t}</h2><p class="small muted">${sous}</p>${X.length ? `<ol class="sv-bl">${X.slice(0, 20).map(li).join('')}</ol>` : '<p class="muted">Rien pour l\'instant.</p>'}</section>`;
  const sur = L.filter((a) => a.n >= MINI);
  C.main.innerHTML = `${tete}
  ${bloc('star', 'Ce qui plaît', `Au moins 6 élèves sur 10 répondent « Utile » (à partir de ${MINI} réponses).`, sur.filter((a) => a.part >= 0.6).sort((a, b) => b.part - a.part || b.n - a.n))}
  ${bloc('target', 'À revoir', 'Trop long, trop difficile ou ennuyeux pour beaucoup d\'élèves.', sur.filter((a) => a.part < 0.6).sort((a, b) => a.part - b.part || b.n - a.n))}
  ${bloc('clock', 'Pas encore assez de réponses', `Moins de ${MINI} réponses : trop tôt pour conclure.`, L.filter((a) => a.n < MINI).sort((a, b) => b.n - a.n))}
  <section class="card"><h2>${C.icon('file')} Erreurs signalées</h2>${r.signalements.length ? `<ol class="sv-bl">${r.signalements.slice(0, 50).map((s) => `<li><div class="sv-bt"><b><a href="#chapitre-${esc(s.chapter_id)}">${esc(titre(s.chapter_id))}</a></b><span>${new Date(s.created_at).toLocaleDateString('fr-FR')}</span></div><p>${esc(s.message)}</p></li>`).join('')}</ol>` : '<p class="muted">Aucune erreur signalée.</p>'}</section>
  <div class="row-btns noprint"><button class="btn ghost" id="maj">Actualiser</button><button class="btn ghost" id="imp">Imprimer</button></div>`;
  $('#maj').onclick = async () => { if (await charger(C, true)) pageAvis(C); };
  $('#imp').onclick = () => imprimer();
}

// ---------------------------------------------------------------------
// Maîtrise : par chapitre et par élève, d'après le dernier quiz de chacun
// ---------------------------------------------------------------------
export async function pageMaitrise(ctx) {
  if (!await charger(ctx)) return;
  const classes = [...new Set(data.profils.map((p) => p.classe).filter(Boolean))].sort();
  const mats = [...new Map(data.quiz.map((r) => C.subjectOf(r.chapter_id)).filter(Boolean).map((m) => [m.id, m])).values()];
  if (F.matiere && !mats.some((m) => m.id === F.matiere)) F.matiere = '';
  const A = an(), T0 = tempsFiltre(F.classe, F.jours), M = new Map();
  const tps = (L) => L.reduce((a, r) => a + r.secondes, 0), deMat = (r) => { const [t, id] = r.page.split(':'); return !F.matiere || (t === 'chapitre' ? C.subjectOf(id)?.id : id) === F.matiere; };
  A.eleves.forEach((e) => { e.niv = { ok: 0, mo: 0, ko: 0 }; Object.values(e.derQuiz).forEach((q) => {
    if (!(q.total > 0)) return; const n = niveau(q.score, q.total); e.niv[n]++;
    if (!M.has(q.chapter_id)) M.set(q.chapter_id, { id: q.chapter_id, ok: 0, mo: 0, ko: 0, not: new Map() });
    const m = M.get(q.chapter_id); m[n]++; new Set(q.wrong_notions || []).forEach((x) => m.not.set(x, (m.not.get(x) || 0) + 1)); }); });
  const L = [...M.values()].map((m) => ({ ...m, n: m.ok + m.mo + m.ko, top: [...m.not.entries()].sort((a, b) => b[1] - a[1])[0], t: tps(T0.filter((r) => r.page.startsWith(`chapitre:${m.id}:`))) })).sort((a, b) => b.ko - a.ko || b.mo - a.mo || b.n - a.n);
  const E = A.eleves.map((e) => ({ ...e, t: tps(T0.filter((r) => r.user_id === e.id && deMat(r))) })).sort((a, b) => b.niv.ko - a.niv.ko || b.niv.mo - a.niv.mo || a.nom.localeCompare(b.nom));
  const bar = (m) => `<span class="mt-b" aria-hidden="true">${['ok', 'mo', 'ko'].map((k) => (m[k] ? `<i class="mtb-${k}" style="flex:${m[k]}"></i>` : '')).join('')}</span>`;
  C.main.innerHTML = `<section class="page-head"><h1>${C.icon('target')} Maîtrise</h1><p class="lead">Ce que les élèves savent et ce qui est à revoir, d'après le dernier quiz de chacun.</p></section>${onglets(5)}
  <div class="sv-f noprint">
    <label>Classe<select id="mc"><option value="">Toutes</option>${classes.map((c) => `<option ${c === F.classe ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
    <label>Matière<select id="mm"><option value="">Toutes</option>${mats.map((m) => `<option value="${m.id}" ${m.id === F.matiere ? 'selected' : ''}>${esc(m.nom)} (${esc(C.FILIERES[m.filiere]?.nom || 'toutes')})</option>`).join('')}</select></label>
    <label>Période<select id="mj">${[[7, '7 jours'], [30, '30 jours'], [0, 'Depuis le début']].map(([v, l]) => `<option value="${v}" ${v === F.jours ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
  <section class="card"><h2>Par chapitre</h2>${L.length ? `<ul class="sv-bl">${L.map((m, i) => `<li class="${i > 14 ? 'plus' : ''}"><b><a href="#chapitre-${esc(m.id)}">${esc(titre(m.id))}</a></b> <span class="small muted">${esc(C.subjectOf(m.id)?.nom || '')}</span>${bar(m)}<p class="small">${m.ok} maîtrise${m.ok > 1 ? 'nt' : ''} · ${m.mo} presque · <b>${m.ko} à revoir</b>${m.top ? `<br>Bloque le plus : ${esc(m.top[0])} (${pl(m.top[1], 'élève')})` : ''}<br>Temps passé : ${duree(m.t)}</p></li>`).join('')}</ul>${L.length > 15 ? '<button class="btn ghost sm noprint" id="plus">Voir plus</button>' : ''}` : '<p class="muted">Aucun quiz pour ce choix. Le tableau se remplit dès qu\'un élève termine un quiz.</p>'}</section>
  <section class="card"><h2>Par élève</h2>${E.length ? E.map((e) => `<a class="sv-e" href="#suivi--${e.id}"><span><b>${esc(e.nom)}</b><span class="small muted">${F.classe ? '' : esc(e.classe) + ' · '}${duree(e.t)} · ${quand(e)}</span></span><span class="mt-n">${['ok', 'mo', 'ko'].map((k) => `<span class="mt-t mt-${k}" title="${NIVEAUX[k]}" aria-label="${NIVEAUX[k]} : ${e.niv[k]}">${e.niv[k]}</span>`).join('')}</span></a>`).join('') : '<p class="muted">Aucun élève.</p>'}</section>
  <p class="small muted">Vert : maîtrisé, 80 % ou plus. Orange : presque, de 50 à 79 %. Rouge : à revoir, moins de 50 %. Un quiz vérifie la connaissance du cours, pas la rédaction.</p>
  <div class="row-btns noprint"><button class="btn ghost" id="maj">Actualiser</button><button class="btn ghost" id="imp">Imprimer</button></div>`;
  $('#mc').onchange = (e) => { F.classe = e.target.value; pageMaitrise(C); };
  $('#mm').onchange = (e) => { F.matiere = e.target.value; pageMaitrise(C); };
  $('#mj').onchange = (e) => { F.jours = +e.target.value; pageMaitrise(C); };
  $('#maj').onclick = async () => { if (await charger(C, true)) pageMaitrise(C); };
  $('#imp').onclick = () => imprimer();
  if ($('#plus')) $('#plus').onclick = (e) => { $$('.sv-bl .plus').forEach((l) => l.classList.remove('plus')); e.target.remove(); };
}

// ---------------------------------------------------------------------
// Accès : la Direction coche les élèves de 2de qui passent ou repassent le brevet
// ---------------------------------------------------------------------
export async function pageAcces(ctx) {
  C = ctx; const at = location.hash;
  const tete = `<section class="page-head"><h1>${C.icon('user')} Accès à DÉCLIC</h1><p class="lead">Les élèves de 3e, de 1re et de Terminale entrent d'office. Coche ici les élèves de 2de qui passent ou repassent le brevet.</p></section>${onglets(6)}`;
  let L; try { L = await C.S.store.accesListe(); } catch (e) { if (location.hash === at) C.main.innerHTML = `${tete}<section class="card"><p>${esc(e.message)}</p></section>`; return; }
  if (location.hash !== at) return;
  L.sort((a, b) => a.classe.localeCompare(b.classe, 'fr') || a.nom.localeCompare(b.nom, 'fr') || a.prenom.localeCompare(b.prenom, 'fr'));
  const bloc = (t, sous, X) => (X.length ? `<section class="card"><h2>${t}</h2>${sous ? `<p class="small muted">${sous}</p>` : ''}${X.map((e) => `<label class="sv-e"><span><b>${esc(e.nom)} ${esc(e.prenom)}</b><span class="small muted">${esc(e.classe)}</span></span><input type="checkbox" class="sv-c" data-id="${esc(e.id)}" ${e.autorise ? 'checked' : ''}></label>`).join('')}</section>` : '');
  C.main.innerHTML = `${tete}<p id="acn" role="status"></p>
  ${bloc('Élèves de 2de', '', L.filter((e) => e.classe))}
  ${bloc('Classe pas encore connue', 'La fiche de ces élèves n\'est pas encore publiée dans l\'ENT. Publie-la, ou coche l\'élève pour lui ouvrir l\'accès.', L.filter((e) => !e.classe))}
  ${L.length ? '' : '<section class="card"><p>Aucun élève de 2de n\'a encore de compte dans l\'ENT.</p></section>'}`;
  const compte = () => { $('#acn').textContent = `${pl(L.filter((e) => e.autorise).length, 'élève')} avec accès sur ${L.length}. Chaque coche est enregistrée tout de suite.`; };
  compte();
  $$('.sv-c').forEach((c) => c.onchange = async () => {
    const e = L.find((x) => x.id === c.dataset.id); c.disabled = true;
    try { await C.S.store.accesDonner(e.id, c.checked); e.autorise = c.checked; data = null; compte(); } catch (x) { c.checked = e.autorise; C.toast(x.message, 'error'); }
    c.disabled = false;
  });
}
