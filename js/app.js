// =====================================================================
// DÉCLIC — application principale
// Navigation par ancre (#accueil, #chapitre-droit-contrat--quiz…),
// rendu des pages, état de l'élève (profil, progression, favoris).
// =====================================================================
import { createStore, RUBRIQUES, filiereDeClasse } from './store.js';
import { suivreTemps } from './temps.js';
import { poserAvis } from './avis.js';
import { deVoie, voieDe, CHAPTERS, META, loadChapters, SUBJECTS, FILIERES, subjectOf } from './content/subjects.js';
import { SCHEMAS, GAMES } from './widgets.js';
import { QUALITE, SOURCES_OFFICIELLES } from './content/qualite.js';
import { origine } from './content/origine.js';
import { ERRATA } from './content/errata.js';
import { GUIDES_FR } from './content/francais-guides.js';
import { SPECIALITES, SGN_CHAMPS } from './dossiers.js';
import { INTERACTIFS } from './interactifs.js';
import { LOGICIELS, OUTILS_CHAPITRE, BOITE } from './content/outils.js';
import { GO } from './content/grand-oral.js';
import { SCENES as CONSIGNES, svg as csSvg } from './content/consignes.js';
import { JOURJ, JJ_DATES, JJ_CONSEILS, JJ_ABSENCE, JJ_CALCUL } from './content/jour-j.js';
import { ETLV } from './content/etlv-stmg.js';
import { ESP } from './content/espagnol.js';
import { photo } from './photo.js'; import { livreMethode } from './livre-methode.js';
import { DOSSIERS } from './content/dossiers-oeuvres.js';
import { OEUVRES, OBJETS } from './content/oeuvres-1re.js';
import { LECONS_BASES } from './content/espagnol-bases.js';
import { pageBases } from './bases-es.js';
import { brancher as brancherLecture, arreter as arreterLecture, lire, suivi } from './lecture.js';
import { ESSENTIEL } from './content/maths-essentiel.js';
import { GUIDES, VRAIS_SUJETS } from './content/maths-guides.js';
import { NOTIONS, REPERES, EPREUVE, RELECTURE, METHODE as PH_METHODE, GUIDES_PHILO } from './content/philo.js';
import { DEPART, LECONS as LECONS_COMMUNES, PLANS, ABC } from './content/philo-lecons.js';
import { RICHE } from './content/riche.js';
import { friseHtml, friseInit, lexiqueHtml, leconPrint, ficheR, ficheRInit } from './frise.js';
import { LECONS_G, DEBATS } from './content/philo-lecons-g.js';
const LECONS = { ...LECONS_COMMUNES, ...LECONS_G };
import { PLUS } from './content/plus.js';
import { AUTOMATISMES } from './content/automatismes.js';
import { FM, FM_GROUPES } from './content/fiches-methode.js';
import { CURIOSITES, CARNET, SOURCES_ACTU, PETIT_PAS } from './content/culture.js';
import { AB_DATES, AB_CAS, AB_PISTES, AB_DOSSIER, AB_LETTRE, AB_CLICHES, AB_SOURCES } from './content/apres-bac.js';
import { GUIDES_MATHS_TECHNO } from './content/maths-techno-guides.js';
import { GUIDES_MSGN } from './content/msgn-guides.js';
import { GUIDES_PC } from './content/pc-guides.js';
import { GUIDES_SGN } from './content/sgn-guides.js';
import { GUIDES_MERCATIQUE } from './content/mercatique-guides.js';
import { GUIDES_DROIT_ECO } from './content/droit-eco-guides.js';
import { LECONS_1RE, ETLV_CHAPITRES } from './content/etlv-lecons-1re.js';
import { IA_TRI, IA_BESOINS, IA_ERREURS, IA_VERIF } from './content/ia.js';
import { MYTHES } from './content/mythes.js';
import { BANQUE } from './content/banque.js';
import { ficheHtml, ficheSchema, ficheMots, filDe } from './fiche.js';
import { feuille, imprimer, bloc, tableau, etapes, liste, corpsRepere, codeDe, themeDe, abrege } from './feuille.js';
import { REPERES as REP } from './content/reperes.js';
import { envoyer, vider } from './envoi.js';
import { CAS as CAS_MERCA } from './content/cas-reels.js';
import { CAS_SGN } from './content/cas-reels-sgn.js';
import { casHtml, swipeInit } from './cas.js';
import { entrer, quitter, barre, enVue, vraiUser, memoire, CLASSES } from './vue-eleve.js';
import { carteMentale } from './carte.js';
import { cahier, pente, teinte, etagere, rang } from './cahiers.js';
import { changerPage, animer, eventail } from './mouvement.js';
import { CARTES } from './content/cartes-accueil.js';
import { EXPERIENCES } from './content/experiences.js';
import { generateFiche, ficheToText, EXEMPLE_COURS } from './generator.js';
import { icon, mascot, relief } from './icons.js';
import { esc, strip, norm, lsGet, lsSet, dateFr } from './util.js';
import { RESERVE_ELEVES, ETABLISSEMENT, AUTEUR, JOUR_J_ELEVES } from './config.js';
import { niveau, NIVEAUX } from './analyse-suivi.js';

Object.assign(GUIDES, { automatismes: AUTOMATISMES }, GUIDES_MERCATIQUE, GUIDES_DROIT_ECO, GUIDES_MSGN, GUIDES_MATHS_TECHNO, GUIDES_PC, GUIDES_SGN);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = () => $('#main');

const RUB = {
  essentiel: ['L\'essentiel bac', 'target'], guide: ['Exercice guidé', 'compass'], cours: ['Cours expliqué', 'book'], fiche: ['Fiche & flashcards', 'file'], carte: ['Carte mentale', 'map'], schema: ['Schéma interactif', 'diagram'],
  quiz: ['Quiz', 'check'], oral: ['Khôlle', 'user'], videos: ['Vidéos', 'video'], bac: ['Type bac', 'pen'], methode: ['Méthode', 'brain'], plus: ['Déclic +', 'sparkle'],
};
const TABS = ['essentiel', 'guide', 'cours', 'schema', 'videos', 'fiche', 'carte', 'quiz', 'oral', 'bac', 'methode', 'plus'];
const LEVELS = [[0, 'Curieux'], [100, 'Explorateur'], [250, 'Stratège'], [500, 'Expert'], [900, 'Virtuose']];

const S = {
  store: null, user: null, profile: null,
  progress: new Map(), quiz: [], fav: new Set(), fiches: [],
  act: [], filiere: lsGet('filiere', 'stmg'), query: '', editFiche: null, guided: null,
};

// ---------------------------------------------------------------------
// Utilitaires d'interface
// ---------------------------------------------------------------------
function toast(msg, kind = 'info') {
  const t = document.createElement('div');
  t.className = 'toast ' + kind; t.setAttribute('role', kind === 'error' ? 'alert' : 'status'); t.textContent = msg;
  $('#toasts').append(t); setTimeout(() => t.classList.add('out'), 3800); setTimeout(() => t.remove(), 4300);
}
const go = (h) => { if (location.hash === '#' + h) route(); else location.hash = h; };
const done = (ch, r) => S.progress.get(ch)?.has(r);
const chapPct = (ch) => Math.round(((S.progress.get(ch)?.size || 0) / RUBRIQUES.length) * 100);
const bestQuiz = (ch) => S.quiz.filter((q) => q.chapter_id === ch).reduce((m, q) => Math.max(m, q.score / q.total), -1);
const isToday = (iso) => { const d = new Date(iso), n = new Date(); return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate(); };

async function markDone(ch, r) {
  if (done(ch, r)) return;
  if (!S.progress.has(ch)) S.progress.set(ch, new Map());
  S.progress.get(ch).set(r, new Date().toISOString());
  refreshProgressUI(ch);
  if (!S.user) { nudge(); return; }
  try { await S.store.markDone(ch, r); } catch (e) { toast(e.message, 'error'); }
}
// Élèves et visiteurs : un lien vers un site officiel ne sert qu'à citer la source, on garde le texte sans le lien.
// Restent cliquables : vidéos, manuel en ligne, annales, outils, Parcoursup. Pages « Sources » et « À propos » : inchangées.
const CAS = { ...CAS_MERCA, ...CAS_SGN };
const LIENS_UTILES = /(^|\.)(youtube\.com|youtu\.be|lumni\.fr|calameo\.com|hatier-clic\.fr|apmep\.fr|geogebra\.org|libmol\.org|anagene\.app|phet\.colorado\.edu|basthon\.fr|numworks\.com|libreoffice\.org|sqliteonline\.com|ganttproject\.biz|coopmaths\.fr|trends\.google\.fr|populationpyramid\.net|gapminder\.org|parcoursup\.gouv\.fr|campusfrance\.org|onisep\.fr|culturetheque\.com|wa\.me|acces\.ens-lyon\.fr|cosphilog\.fr)$/;
function allegerLiens() {
  if (equipe() || /^#(sources|qualite)/.test(location.hash)) return;
  document.querySelectorAll('#main a[href^="http"]:not([data-garde])').forEach((a) => {
    let h = ''; try { h = new URL(a.href).hostname; } catch (e) { return; }
    if (h === location.hostname || LIENS_UTILES.test(h)) return;
    const t = a.textContent.replace(/\s*↗\s*/g, '').trim(), x = document.createElement('span'); x.className = 'src';
    if (!/^(texte officiel|voir|ouvrir|en savoir plus|source)\s*$/i.test(t)) x.textContent = t;
    const P = a.parentElement; a.replaceWith(x);
    if (P && /^(P|LI)$/.test(P.tagName) && !P.textContent.trim() && !P.querySelector('img,svg,input,button')) P.remove();
  });
}
let nudged = false;
function nudge() { if (nudged) return; nudged = true; toast('Connecte-toi pour garder ta progression.', 'info'); }

function applyLook() {
  document.documentElement.dataset.accent = S.profile?.couleur || lsGet('couleur', 'lavande');
  $('#modeBtn .lbl').textContent = 'Apparence';
}

function xpOf() {
  let xp = 0;
  S.progress.forEach((m) => xp += m.size * 10);
  Object.keys(META).forEach((c) => { const b = bestQuiz(c); if (b > 0) xp += Math.round(b * 50); });
  xp += S.fiches.length * 15 + (lsGet(`jeux-${S.user?.id || 'demo'}-xp`, 0) || 0);
  return xp;
}
function levelOf(xp) {
  let i = 0; LEVELS.forEach((l, k) => { if (xp >= l[0]) i = k; });
  const next = LEVELS[i + 1];
  return { name: LEVELS[i][1], n: i + 1, pct: next ? Math.round(((xp - LEVELS[i][0]) / (next[0] - LEVELS[i][0])) * 100) : 100, next: next ? next[0] - xp : 0 };
}
function badges() {
  const started = [...S.progress.values()].filter((m) => m.size).length;
  const total = [...S.progress.values()].reduce((a, m) => a + m.size, 0);
  return [
    ['Premier pas', 'Terminer une première rubrique', total >= 1, 'flame'],
    ['Quiz réussi', 'Obtenir au moins 70 % à un quiz', S.quiz.some((q) => q.score / q.total >= 0.7), 'check'],
    ['Sans faute', 'Obtenir 100 % à un quiz', S.quiz.some((q) => q.score === q.total), 'trophy'],
    ['Explorateur', 'Commencer 4 chapitres', started >= 4, 'compass'],
  ];
}
const ring = (pct, size = 56) => `<span class="ring" style="--p:${pct};width:${size}px;height:${size}px"><b>${pct}%</b></span>`;
const subjColor = (s) => `var(--${s.couleur})`;

// ---------------------------------------------------------------------
// Données de l'élève
// ---------------------------------------------------------------------
async function loadUserData() {
  S.user = S.store.user();
  S.progress = new Map(); S.quiz = []; S.fav = new Set(); S.fiches = []; S.act = []; S.profile = null;
  if (S.user) {
    try {
      await vider(S.store, S.user.id);
      const [act, profile, prog, quiz, fav, fiches] = await Promise.all([S.store.getActivites(), S.store.getProfile(), S.store.getProgress(), S.store.getQuizResults(), S.store.getFavorites(), S.store.listFiches()]);
      // compte connecté mais classe sans accès (la règle est dans la base) : on referme la session
      if (!profile) { await S.store.signOut(); S.user = null; toast('DÉCLIC n\'est pas ouvert à ta classe. Si c\'est une erreur, demande à la Direction.', 'error'); applyLook(); renderAccount(); return; }
      S.profile = profile; S.act = act; S.quiz = quiz; S.fav = new Set(fav); S.fiches = fiches;
      prog.forEach((r) => { if (!S.progress.has(r.chapter_id)) S.progress.set(r.chapter_id, new Map()); S.progress.get(r.chapter_id).set(r.rubrique, r.done_at); });
      if (profile?.filiere) S.filiere = profile.filiere;
      if (!filieresOuvertes().includes(S.filiere)) S.filiere = filieresOuvertes()[0];
    } catch (e) { toast(e.message || 'Impossible de charger tes données.', 'error'); }
  }
  applyLook(); renderAccount();
}
const equipe = () => ['prof', 'direction'].includes(S.profile?.role);
// Filières ouvertes à l'élève : celle de sa classe dans l'ENT ; en Terminale, aussi la 1re de sa série.
// Direction, ou classe inconnue : tout est ouvert.
function filieresOuvertes() {
  const f = S.user && S.profile && S.profile.role !== 'direction' ? filiereDeClasse(S.profile.classe) : null;
  if (!f) return Object.keys(FILIERES);
  return f === 'stmg' ? ['stmg', 'stmg1'] : f === 'generale' ? ['generale', 'generale1'] : [f];
}
// Élève de 3e, ou de 2de qui passe le brevet : les cours du bac ne sont pas pour lui. La 2de a quand même les bases d'espagnol.
const seconde = () => brevet() && /^\s*2/.test(S.profile.classe);
const brevet = () => Boolean(S.user && S.profile?.role === 'eleve' && /^\s*[2-6]/.test(S.profile.classe || ''));
const PAGES_BREVET = ['espace', 'connexion', 'qualite', 'sources', 'ia', 'sans-panique', 'nouveau-mdp', 'mdp-oublie', 'inscription'];
function pageBrevet() {
  main().innerHTML = `<div class="empty">${mascot(110, 'calme')}<h2>Ton espace brevet se prépare</h2><p class="muted">Les cours et exercices pour le brevet arrivent bientôt ici. Ton compte est déjà ouvert : tu n'auras rien à refaire.</p>${seconde() ? '<p>En attendant, tu peux déjà ouvrir le livre des bases d\'espagnol.</p><a class="btn" href="#espagnol--bases">Les bases de l\'espagnol</a> ' : ''}<a class="btn ${seconde() ? 'ghost' : ''}" href="#sans-panique">Apprendre à réviser sans stress</a></div>`;
}
const matiereOuverte = (s) => !s || s.id === 'philo' || filieresOuvertes().some((f) => deVoie(s, f));
function pageVerrou() {
  main().innerHTML = `<div class="empty">${mascot(110, 'calme')}<h2>Cette page n'est pas ouverte à ta classe</h2><p class="muted">DÉCLIC te montre les matières de ta classe${filieresOuvertes().length > 1 ? ' et celles de la 1re de ta série' : ''}. Si ta classe n'est pas la bonne, signale-le à la Direction.</p><a class="btn" href="#matieres">Mes matières</a></div>`;
}
// Suivi d'un exercice : chaque réponse est enregistrée, même si l'élève s'arrête en route.
function suivre(c, type, exo = 0) {
  const a = { id: crypto.randomUUID(), chapter_id: c.id, type, exo, score: 0, total: 0, fini: false, duree: 0, detail: [], created_at: new Date().toISOString() }, t0 = Date.now(); let timer = null;
  return (score, total, fini, detail) => {
    if (!S.user || equipe()) return;
    Object.assign(a, { score, total, fini, detail, duree: Math.min(14400, Math.round((Date.now() - t0) / 1000)), updated_at: new Date().toISOString() });
    if (!S.act.includes(a)) S.act.unshift(a);
    clearTimeout(timer); const uid = S.user.id, go = () => envoyer(S.store, uid, 'act', { ...a });
    if (fini) go(); else timer = setTimeout(go, 1200);
  };
}
const meilleurGuide = (id, k) => S.act.filter((a) => a.type === 'guide' && a.chapter_id === id && a.exo === k && a.fini).reduce((m, a) => Math.max(m, +a.score), -1);
function renderAccount() {
  const nv = $('.nav-suivi'); if (nv) { nv.hidden = !equipe(); $('.nav-extra').hidden = equipe(); $('.nav-fiches').hidden = equipe(); }
  const oe = $('#vueBtn'); if (oe) oe.hidden = S.profile?.role !== 'direction';
  const b = $('#accountBtn');
  if (S.user) { const p = S.profile?.pseudo || 'Mon espace'; b.innerHTML = `<span class="avatar">${esc(p.charAt(0).toUpperCase())}</span><span class="lbl">${esc(p)}</span>`; b.href = '#espace'; }
  else { b.innerHTML = `${icon('user')}<span class="lbl">Connexion</span>`; b.href = '#connexion'; }
}

// ---------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------
function chapterCard(id) {
  const c = META[id], s = subjectOf(id), pct = chapPct(id);
  return `<a class="ccard" href="#chapitre-${id}" style="--c:${subjColor(s)}">
    <span class="ccard-top"><span class="chip-s">${icon(s.icon)}${esc(s.nom)}</span><span class="muted small">${voieDe(s).court}</span></span>
    <b>${esc(c.title)}</b>
    <span class="muted small" style="margin-top:auto">${pct ? 'Déjà vu · ' : ''}${esc(c.duree)}</span></a>`;
}

// Ouverts à tous, sans connexion : un chapitre par classe et un jeu
const EXEMPLES = ['ec1-intro', 'es1-elements', 'droit-contrat', 'svt-genetique'], JEU_EXEMPLE = 'gargote';
const ouvertATous = (page, arg) => (page === 'chapitre' && EXEMPLES.includes(arg?.[0])) || (page === 'jeux' && arg === JEU_EXEMPLE);
const jourJOuvert = () => JOUR_J_ELEVES || equipe();
// Les cahiers d'une classe : les matières du programme, puis philo, français et langues
function cahiersDe(fil) {
  const pre = fil.endsWith('1'), st = fil.startsWith('stmg');
  return [...SUBJECTS.filter((x) => deVoie(x, fil)).map((x) => { const k = x.chapitres.filter((c) => c.id).length; return { id: x.id, nom: x.nom, href: `#matiere-${x.id}`, note: `${k} chapitre${k > 1 ? 's' : ''}` }; }),
    ...(pre ? [{ id: 'francais', nom: 'Français', href: '#oeuvres', note: 'œuvres, méthode, oral' }] : [{ id: 'philo', nom: 'Philosophie', href: '#philo', note: `${st ? 7 : 17} notions` }]),
    ...(st ? [{ id: 'etlv', nom: 'ETLV, anglais', href: '#etlv', note: 'axes et oral' }] : [{ id: 'anglais', nom: 'Anglais', href: '#fiches-methode--anglais-oral', note: "l'oral et ton niveau" }]),
    { id: 'espagnol', nom: 'Espagnol', href: '#espagnol', note: `${ESP.annees[pre ? '1re' : 'Tle'].length} leçons et les bases` }];
}
const eventailHtml = (L) => `<div class="ev" style="--n:${L.length}">${L.map((x, i) => cahier(x).replace('style="', `style="--i:${i};--p:${pente(i)}deg;`)).join('')}</div>`;
// Cinq cartes par jour : les mêmes toute la journée, d'autres demain
function cartesDuJour() {
  const P = S.filiere.startsWith('stmg') ? Object.entries(CAS).filter(([k]) => matiereOuverte(subjectOf(k)) && deVoie(subjectOf(k), S.filiere)).flatMap(([, c]) => c.swipe.filter((x) => !/\b(ici|il lui|la famille|ce choix|elle)\b/i.test(x[0]))) : CARTES[S.filiere] || [];
  const d = Math.floor(Date.now() / 864e5); return P.length ? Array.from({ length: Math.min(5, P.length) }, (_, i) => P[(d * 5 + i * 7) % P.length]).filter((x, i, T) => T.indexOf(x) === i) : [];
}
// La Direction regarde le site comme un élève (js/vue-eleve.js)
async function voirEleve(classe, vers) {
  if (!enVue() && S.profile?.role !== 'direction') return notFound();
  entrer(S, classe, sortirVue); S.guided = null; await loadUserData(); barre(classe, voirEleve, sortirVue);
  if (vers) { history.replaceState(null, '', '#' + vers); } route();
}
async function sortirVue() { quitter(S); S.guided = null; await loadUserData(); if (location.hash === '#suivi') route(); else go('suivi'); }
const classeIci = () => { const m = /^#(?:chapitre|matiere|epreuve|examen|carte|fiche)-(.+?)(?:--.*)?$/.exec(location.hash), s = m && (META[m[1]] ? subjectOf(m[1]) : SUBJECTS.find((x) => x.id === m[1])), f = s?.filiere || S.filiere; return (CLASSES.find((c) => c[1] === f) || CLASSES[0])[0]; };
function pageHome() {
  if (equipe()) return go('suivi');
  const pilots = Object.keys(META);
  if (!S.user) {
    main().innerHTML = `
    <section class="une une-v">
      <div class="une-t"><h1>Comprendre, apprendre, réussir <em>à ta manière</em></h1>
        <p class="lead">Des leçons expliquées, des fiches, des jeux et de vrais sujets, pour réviser là où tu bloques.</p>
        <div class="row-btns center"><a class="btn big" href="#connexion">Me connecter</a><a class="btn ghost big" href="#accueil" id="voirEx">Essayer sans compte</a></div>
        <p class="small muted">Avec ton identifiant et ton code de l'ENT.${AUTEUR ? ' Un site de ' + esc(AUTEUR) + '.' : ''}</p></div>
      <div class="ev ev-v" aria-hidden="true">${['svt', 'hg', 'maths', 'philo', 'mercatique', 'droit'].map((id, i) => cahier({ id, nom: { svt: 'SVT', hg: 'Histoire-géo', maths: 'Maths', philo: 'Philosophie', mercatique: 'Mercatique', droit: 'Droit' }[id] }, 'div').replace('style="', `style="--i:${i};--p:${pente(i) * 2}deg;`)).join('')}</div>
    </section>
    <section class="sec vis" id="exemples"><h2>Essaie tout de suite, sans compte</h2><p class="muted">Un chapitre complet par classe et un jeu, ouverts à tous.</p>
      ${rang([1], etagere('', '', [...EXEMPLES.map((id) => { const x = subjectOf(id); return { id: x.id, nom: x.nom, note: voieDe(x).court, href: `#chapitre-${id}`, dit: META[id].title }; }), { t: 'merca', img: 'marmite', nom: 'Ma gargote', note: 'un jeu', href: `#jeux--${JEU_EXEMPLE}`, dit: 'Un mois, 200 €, une marmite.' }]))}</section>
    <section class="sec vis"><h2>Avec ton compte, tout s'ouvre</h2>
      <div class="ver-g">${Object.entries(FILIERES).map(([k, f]) => { const L = SUBJECTS.filter((x) => deVoie(x, k)); return `<a class="ver" href="#connexion"><span class="ver-i">${icon('lock')}</span><span><b>${f.nom}</b><span class="muted small">${L.length} matières · ${L.reduce((a, x) => a + x.chapitres.filter((c) => c.id).length, 0)} chapitres</span></span></a>`; }).join('')}</div>
      <p class="muted">Cours, fiches, quiz, sujets type bac, jeux et suivi de ta progression.</p><a class="btn big" href="#connexion">${icon('user')} Me connecter</a></section>`;
    eventail($('.ev'));
    $('#voirEx').onclick = (e) => { e.preventDefault(); $('#exemples').scrollIntoView({ behavior: 'smooth' }); };
    return;
  }
  const prog = [...S.progress.entries()].flatMap(([c, m]) => [...m.entries()].map(([r, d]) => ({ c, r, d }))).filter((x) => META[x.c] && matiereOuverte(subjectOf(x.c))).sort((a, b) => b.d.localeCompare(a.d));
  const last = prog[0]?.c, bloque = aRevoir().slice(0, 3), D = fcDue(), cartes = Object.keys(D).filter((k) => META[k]);
  const L = cahiersDe(S.filiere), jour = cartesDuJour();
  main().innerHTML = `<section class="une"><div class="une-t"><p class="une-b">Bonjour ${esc(S.profile?.pseudo || 'toi')}</p><h1>Tu bloques où ?</h1>
    <form id="acS" class="ac-s" role="search">${icon('search')}<input id="acQ" type="search" aria-label="Rechercher une notion ou un chapitre" placeholder="Une notion, une date…"><button class="btn sm">Chercher</button></form>
    ${last ? `<p class="une-r">Tu étais sur <a href="#chapitre-${last}">${esc(META[last].title)}</a></p>` : '<p class="une-r">Rien n\'est obligatoire. Ouvre le cahier dont tu as besoin.</p>'}</div>
    ${eventailHtml(L)}</section>
  ${bloque.length || cartes.length ? `<section class="sec duo"><h2>À revoir en priorité</h2><div class="lgn-g un">${bloque.map(([c, n]) => `<a class="lgn" href="#chapitre-${c}--cours"><small>${esc(subjectOf(c).nom)}</small><b>${esc(n)}</b></a>`).join('')}${cartes.length ? `<a class="lgn" href="#chapitre-${cartes[0]}--fiche"><small>Tes flashcards du jour</small><b>${esc(META[cartes[0]].title)}</b></a>` : ''}</div></section>` : ''}
  ${jour.length ? `<section class="sec duo"><div><h2>Vrai ou faux ?</h2><p class="lead">Cinq cartes aujourd'hui, cinq autres demain. Fais glisser.</p><p><a href="#jeux">Tous les jeux</a></p></div><div class="gls" id="jourC" tabindex="0" style="--cf:var(--accent-soft)" aria-label="Cartes : flèche gauche pour faux, flèche droite pour vrai"></div></section>` : ''}`;
  if (jour.length) swipeInit($('#jourC'), jour);
  eventail($('.ev'));
  $('#acS').onsubmit = (e) => { e.preventDefault(); const v = $('#acQ').value.trim(); if (!v) return $('#acQ').focus(); S.query = v; go('recherche'); };
}


async function chooseFiliere(f) {
  S.filiere = f; lsSet('filiere', f);
  if (S.user && S.profile) { S.profile.filiere = f; try { await S.store.updateProfile({ filiere: f }); } catch (e) { toast(e.message, 'error'); } }
  go('matieres');
}

// Philosophie : une seule page pour les deux voies, filtrée selon la filière
function pagePhilo(arg) {
  if (arg && GUIDES_PHILO[arg]) {
    main().innerHTML = `<nav class="crumb"><a href="#matieres">Matières</a> › <a href="#philo">Philosophie</a> › Entraînement guidé</nav><div id="ph"></div>`;
    return rGuide({ id: arg }, $('#ph'));
  }
  const tech = S.filiere.startsWith('stmg'), V = EPREUVE[tech ? 'techno' : 'generale'], N = NOTIONS.filter((n) => !tech || n.techno);
  const steps = (L) => `<ol class="go-steps">${L.map(([t, d, x]) => `<li><b>${esc(t)}<br><span class="pill small">${esc(d)}</span></b><span>${esc(x)}</span></li>`).join('')}</ol>`;
  const bloque = (L) => `<h3>Je bloque…</h3>${L.map(([t, x, ex]) => `<details class="ph-n"><summary><b>${t}</b></summary><p>${x}</p><p><mark class="ph-m m4">Exemple</mark> ${ex}</p></details>`).join('')}`;
  main().innerHTML = `<nav class="crumb"><a href="#matieres">Matières</a> › Philosophie</nav>
  <section class="page-head"><h1>${icon('brain')} Philosophie</h1><p class="lead">${esc(V.nom)} : ${V.notions} notions, 4 heures, coefficient ${V.coef}. Trois sujets au choix : deux dissertations ou une explication de texte.</p></section>
  <section class="card ph-alerte"><h2>${icon('warn')} Nouveau au bac 2027 : la langue peut te coûter la moyenne</h2><p>Une copie dont l'orthographe, la syntaxe, l'organisation et le vocabulaire sont défaillants <b>ne peut pas obtenir la moyenne</b>, même si les idées sont bonnes. Garde 20 minutes pour relire.</p>
    <details><summary><b>Ma liste de relecture</b></summary><ul>${RELECTURE.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details></section>
  <section class="card"><h2>${icon('sparkle')} Pour commencer : c'est quoi, la philosophie ?</h2><p>${DEPART.intro}</p>
    <details class="ph-n"><summary><b>L'essentiel en deux minutes</b></summary>${DEPART.points.map(([t, x]) => `<p><b>${t}</b><br>${x}</p>`).join('')}<h3>Trois grandes périodes</h3><ul>${DEPART.frise.map(([t, x]) => `<li><b>${t} :</b> ${x}</li>`).join('')}</ul></details></section>
  <section class="card"><h2>${icon('book')} Les ${V.notions} notions</h2><p class="small muted">Lis la question, réponds dans ta tête, puis ouvre. Les idées d'auteurs sont résumées, ce ne sont pas des citations.</p>
    ${N.map((n) => { const L = LECONS[n.k]; return `<details class="ph-n" id="ph-${n.k}" ${arg === n.k ? 'open' : ''}><summary><b>${esc(n.nom)}</b><span>${esc(n.q)}</span></summary>
      <p><mark class="ph-m m1">Définition</mark> ${esc(n.def)}</p><p><mark class="ph-m m2">À distinguer</mark></p><ul>${n.dist.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      ${L ? `<p><mark class="ph-m m3">Le problème</mark> ${L[0]}</p>${L[1].map(([t, x], i) => `<h4 class="ph-e">${i + 1}. ${t}</h4><p>${x}</p>`).join('')}<div class="ph-r"><b>À retenir</b><ul>${L[2].map((x) => `<li>${x}</li>`).join('')}</ul></div>` : `<p><mark class="ph-m m3">Trois idées d'auteurs</mark></p><ul>${n.auteurs.map(([a, i]) => `<li><b>${esc(a)}</b> : ${esc(i)}</li>`).join('')}</ul>`}
      ${(([q, A, B]) => `<p><mark class="ph-m m2">Le débat</mark> <b>${q}</b></p><div class="ph-d"><p><b>${A[0]}</b><br>${A[1]}</p><p><b>${B[0]}</b><br>${B[1]}</p></div>`)(DEBATS[n.k])}
      <p><mark class="ph-m m4">Un exemple à réutiliser</mark> ${esc(n.ex)}</p><p class="small"><b>Déjà tombé :</b><br>${n.sujets.map(esc).join('<br>')}</p></details>`; }).join('')}</section>
  <section class="card"><h2>${icon('pen')} Des sujets avec leur plan complet</h2><p class="small muted">Cherche ton plan cinq minutes avant d'ouvrir. C'est une proposition : un autre plan peut être aussi bon.</p>
    ${PLANS.map(([q, pb, P, c]) => `<details class="ph-n"><summary><b>${q}</b></summary><p><mark class="ph-m m3">Le problème</mark> ${pb}</p>${P.map(([t, x, ex], i) => `<h4 class="ph-e">${i + 1}. ${t}</h4><p>${x}<br><b>Exemple :</b> ${ex}</p>`).join('')}<p><mark class="ph-m m1">Conclusion</mark> ${c}</p></details>`).join('')}</section>
  <section class="card"><h2>${icon('compass')} M'entraîner pas à pas</h2><p class="small muted">Tu construis un vrai sujet de bac, étape par étape, avec des indices et un modèle.</p>
    ${(tech ? ['philo-debattre', 'philo-durkheim', 'philo-heureux'] : ['philo-heureux', 'philo-durkheim', 'philo-debattre']).map((id) => `<a class="sv-e" href="#philo--${id}"><span><b>${esc(GUIDES_PHILO[id][0].titre)}</b><span class="small muted">${esc(GUIDES_PHILO[id][0].source)} · 30 min</span></span>${icon('arrow')}</a>`).join('')}</section>
  <section class="card"><h2>${icon('pen')} Réussir la dissertation</h2>${steps(PH_METHODE.dissertation)}<h3>Les 5 étapes de l'introduction</h3><p>${PH_METHODE.intro.map(([a, b], i) => `<b>${i + 1}. ${esc(a)}</b> : ${esc(b)}`).join('<br>')}</p>${bloque(PH_METHODE.bloqueD)}<h3>À éviter</h3><ul>${PH_METHODE.eviter.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <section class="card"><h2>${icon('eye')} Réussir l'explication de texte</h2><p>${esc(V.texte)} Tu n'as pas besoin de connaître l'auteur : tout est dans le texte.</p>${tech ? `<h3>Ce qu'on attend dans chaque partie</h3><ul>${ABC.map(([t, d, x]) => `<li><b>${t}.</b> ${d} <span class="muted">${x}</span></li>`).join('')}</ul>` : ''}${steps(PH_METHODE.texte)}${bloque(PH_METHODE.bloqueT)}</section>
  <section class="card"><h2>${icon('layers')} Les 31 repères du programme : des mots qui débloquent</h2><p class="small muted">Quand tu ne sais pas quoi dire sur un sujet, cherche lequel de ces couples s'applique : il donne souvent le problème ou la troisième partie.</p>
    ${REPERES.map(([t, d, x]) => `<details class="ph-n"><summary><b>${esc(t)}</b></summary><p>${esc(d)}</p><p><mark class="ph-m m4">Exemple</mark> ${esc(x)}</p></details>`).join('')}</section>
  <section class="card"><h2>${icon('user')} Si tu vas au rattrapage</h2><p>20 minutes de préparation, 10 minutes d'exposé au maximum, 10 minutes d'entretien au maximum. Apporte la liste de ce que tu as étudié${tech ? ' (les textes et les questions associées)' : ', avec l\'œuvre'}. Demande à ton professeur de la vérifier avant le mois de juin.</p></section>`;
  if (arg && $('#ph-' + arg)) setTimeout(() => $('#ph-' + arg).scrollIntoView(), 60);
}
const prem = () => S.filiere === 'stmg1' || S.filiere === 'generale1';
// Trois étagères : spécialités (le plus gros coefficient), enseignement commun, langues
const LANGUES = ['etlv', 'anglais', 'espagnol'], COMMUN = /^(hg|emc|es\d?$|philo|francais)/;
function pageMatieres() {
  const L = cahiersDe(S.filiere), st = S.filiere.startsWith('stmg'), lang = L.filter((x) => LANGUES.includes(x.id)), com = L.filter((x) => COMMUN.test(x.id) || (st && /^maths/.test(x.id))), spe = L.filter((x) => !lang.includes(x) && !com.includes(x));
  const aussi = [...(prem() ? [['automatismes', 'pen', 'Maths : les automatismes', 'Épreuve anticipée du 4 juin 2027']] : []), ...(jourJOuvert() ? [['jour-j', 'target', 'Le jour J', 'Coefficients, déroulé, notation']] : []),
    ['fiches', 'file', 'Toutes les fiches', 'À relire ou à imprimer'], ['methode', 'compass', 'Les méthodes', 'Dissertation, étude de cas, oral']].slice(0, 3);
  main().innerHTML = `<section class="page-head mt-h"><h1>Tes cahiers</h1>
    ${filieresOuvertes().length < 2 ? '' : `<div class="seg" role="tablist">${Object.entries(FILIERES).filter(([k]) => filieresOuvertes().includes(k)).map(([k, f]) => `<button role="tab" aria-selected="${k === S.filiere}" data-f="${k}">${f.nom}</button>`).join('')}</div>`}</section>
  ${rang([spe.length, 6 - spe.length], etagere(st ? 'Gestion, droit et économie' : spe.length > 1 ? 'Spécialités' : 'Spécialité', spe.length > 1 ? 'Le plus gros coefficient' : '', spe)
    + `<section class="etag"><h2>À côté des cours</h2><p class="etag-n">Pour préparer l'examen</p><div class="etag-l">${aussi.map(([h, i, t, d]) => `<a href="#${h}">${icon(i)}<span><b>${t}</b><small>${d}</small></span></a>`).join('')}</div></section>`)}
  ${rang([com.length, lang.length], etagere('Enseignement commun', '', com) + etagere('Langues', '', lang))}`;
  $$('.seg button').forEach((b) => b.onclick = async () => { S.filiere = b.dataset.f; lsSet('filiere', S.filiere); if (S.user && S.profile) { S.profile.filiere = S.filiere; try { await S.store.updateProfile({ filiere: S.filiere }); } catch (e) { /* non bloquant */ } } pageMatieres(); });
}

// L'épreuve d'une matière : règles, méthode de l'écrit, sujets récents, Grand oral
// Fiche « Argumenter » d'une matière (page de l'épreuve)
function argumenterBlock(A) {
  return `<section class="card arg" id="argumenter" style="margin-top:12px"><h2>${icon('pen')} Argumenter : la clé de l'écrit</h2>
  <p class="arg-def"><b>Définition.</b> ${esc(A.intro)}</p>
  <h3>Les 4 types d'arguments</h3>
  <div class="arg-types">${A.types.map((t) => `<div class="arg-type arg-${t.k}"><div class="arg-ico" aria-hidden="true">${icon(t.ico)}</div><h4>${esc(t.t)}</h4><p class="small">${esc(t.d)}</p><p class="arg-ex">${t.ex}</p></div>`).join('')}</div>
  <p class="arg-alert"><b>Attention :</b> ${esc(A.attention)}</p>
  <h3>Rédiger un argument : 3 éléments</h3>
  <ol class="arg-struct">${A.structure.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
  <p class="arg-ex big">${A.structureEx}</p>
  <h3>Les connecteurs logiques, par famille</h3>
  <div class="arg-fam">${A.familles.map((f) => `<div class="cxb cx-${f.k}"><b>${esc(f.t)}</b><span>${esc(f.l)}</span></div>`).join('')}</div>
  <p class="arg-retenir"><b>${icon('warn')} À retenir.</b> ${esc(A.retenir)}</p>
  <h3>Exercice 1 ou exercice 2 : ce qui change</h3>
  <div class="tbl"><table><thead><tr><th></th>${A.consignes.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${A.consignes.rows.map((r) => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div>
  <p class="small muted">${esc(A.consignes.note)}</p>
  <p class="small muted">${esc(A.credit)}</p></section>`;
}

function pageEpreuve(id) {
  const s = SUBJECTS.find((x) => x.id === id); if (!s || !(s.source || s.methodeEcrit)) return notFound();
  main().innerHTML = `<nav class="crumb"><a href="#matieres">Matières</a> › <a href="#matiere-${s.id}">${esc(s.nom)}</a> › L'épreuve</nav>
  <section class="page-head"><h1>${icon('pen')} ${esc(s.nom)} : l'épreuve</h1></section>
  ${s.source ? `<div class="card pg-lien" style="margin-top:12px"><p class="small" style="margin:0"><b>Le bac pour toi :</b> ${esc(s.source.epreuve)}</p></div>` : ''}
  ${s.sujetsBac ? `<section class="pg-sb" style="margin-top:12px"><h2>${icon('target')} Les sujets du bac ${Math.max(...s.sujetsBac.map((x) => x.annee))}</h2>${s.sujetsBac.map((x) => sujetBacCard(s, x, true)).join('')}</section>` : ''}
  ${s.methodeEcrit ? `<section class="card pg-ecrit" style="margin-top:12px"><h2>${icon('target')} Réussir l'écrit de 3 h 30</h2><div class="pg-ecrit-g">${s.methodeEcrit.map((b) => `<div><h3>${esc(b.t)}</h3><ol>${b.etapes.map((e) => `<li>${esc(e)}</li>`).join('')}</ol></div>`).join('')}</div></section>` : ''}
  ${s.argumenter ? argumenterBlock(s.argumenter) : ''}
  ${s.grandOral ? `<section class="card pg-ecrit" style="margin-top:12px"><h2>${icon('target')} Préparer le Grand oral</h2><div class="pg-ecrit-g">${s.grandOral.methode.map((b) => `<div><h3>${esc(b.t)}</h3><ol>${b.etapes.map((e) => `<li>${esc(e)}</li>`).join('')}</ol></div>`).join('')}</div><p class="small" style="margin:8px 0 0"><a href="#grand-oral">Tout sur le Grand oral : déroulé, critères, auto-évaluation →</a></p></section>` : ''}
  <a class="btn ghost" href="#matiere-${s.id}" style="margin-top:16px">← Retour aux chapitres</a>`;
}

function pageMatiere(id) {
  const s = SUBJECTS.find((x) => x.id === id); if (!s) return notFound();
  main().innerHTML = `<nav class="crumb"><a href="#matieres">Matières</a> › ${esc(s.nom)}</nav>
  <section class="mat-t">${cahier({ id: s.id, nom: s.nom }, 'div')}<div><p class="une-b">${voieDe(s).nom}</p><h1>${esc(s.nom)}</h1>${majMatiere(s) ? `<p class="small maj">Mis à jour le ${frDate(majMatiere(s))} · session 2027</p>` : ''}</div></section>
  <div class="row-btns" style="margin:12px 0">${s.chapitres.some((c) => c.id && META[c.id]?.nq) ? `<a class="btn" href="#examen-${s.id}">${icon('target')} Examen blanc chronométré</a>` : ''}${s.chapitres.some((c) => c.prog?.liens) ? `<a class="btn ghost" href="#carte-${s.id}">${icon('compass')} Carte des liens entre chapitres</a>` : ''}${s.filiere.startsWith('stmg') && !s.id.startsWith('hg') && !s.id.startsWith('emc') ? `<a class="btn ghost" href="#etlv">${icon('compass')} ETLV : la gestion en anglais</a>` : ''}${s.source || s.methodeEcrit ? `<a class="btn ghost" href="#epreuve-${s.id}">${icon('pen')} L'épreuve : méthode et sujets</a>` : ''}</div>
  ${s.auBac ? `<div class="card pg-lien" style="margin:0 0 12px"><p class="small" style="margin:0"><b>${esc(s.auBacTitre || 'Au bac 2027 :')}</b> ${esc(s.auBac)}</p></div>` : ''}
  ${s.fiches ? `<div class="card pg-lien" style="margin:0 0 12px"><p class="small" style="margin:0"><b>Les bases à avoir :</b> ${s.fiches.map(([k, t]) => `<a href="#fiches-methode--${k}">${esc(t)}</a>`).join(' · ')}</p></div>` : ''}
  ${errataBlock(s.id)}
  <ol class="chap-list">${s.chapitres.map((c, i) => c.id ? `<li><a href="#chapitre-${c.id}"><span class="num">${i + 1}</span><span class="t"><b>${esc(c.t)}</b><span class="muted small">${s.livre ? `Livre : ${esc(s.livre[i])}` : `${RUBRIQUES.length} rubriques`} · ${esc(META[c.id].duree)}</span></span>${chapPct(c.id) ? '<span class="vu">Déjà vu</span>' : ''}</a></li>`
    : c.prog ? `<li><a href="#programme-${s.id}-${i + 1}"><span class="num">${i + 1}</span><span class="t"><b>${esc(c.t)}</b><span class="muted small">${esc(c.prog.partie)}${c.prog.page ? ` · manuel p. ${c.prog.page}` : ''} · ${c.id ? 'chapitre complet' : 'programme et « Je sais… »'}</span></span>${ring(progPct(s.id, i + 1, c.prog), 46)}</a></li>`
    : `<li class="soon"><span><span class="num">${i + 1}</span><span class="t"><b>${esc(c.t)}</b><span class="muted small">Bientôt disponible</span></span></span></li>`).join('')}</ol>
  ${s.manuelUrl ? `<p><a class="btn ghost" href="${s.manuelUrl}" target="_blank" rel="noopener">${icon('book')} Ouvrir ton manuel numérique</a></p>` : ''}`;
}


// ---------------------------------------------------------------------
// Programme officiel d'un chapitre : ce qu'il faut savoir et savoir faire
// Cases « Je sais… » gardées dans le navigateur de l'élève
// ---------------------------------------------------------------------
const progKey = (sid, n) => `prog-${sid}-${n}`;
function progPct(sid, n, P) { const d = lsGet(progKey(sid, n), {}) || {}; const tot = P.notions.length + P.capacites.length; return tot ? Math.round(100 * Object.values(d).filter(Boolean).length / tot) : 0; }
const ATYPE = { ex1: ['Exercice 1', 'ex1'], ex2: ['Exercice 2', 'ex2'], go: ['Grand oral', 'go'], ece: ['Sujet d\'ECE', 'ece'] };
function annabacBlock(s, n) {
  const A = s.annabac; if (!A) return '';
  const d = A.ch[n];
  if (!d || (!d.fiches.length && !d.sujets.length)) return `<section class="card pg-ann"><h2>${icon('book')} Dans l'Annabac 2024</h2><p>Pas de fiche ni de sujet pour ce chapitre dans cette édition : il était exclu de l'écrit quand le livre a été fait. <b>En 2027, il peut tomber.</b> Révise-le avec ton manuel et les chapitres à relier ci-dessus.</p></section>`;
  return `<section class="card pg-ann"><h2>${icon('book')} Dans l'Annabac ${d.ed || 2024}</h2>
    ${d.fiches.length ? `<h3>Fiches à relire</h3><ul class="pg-ann-l">${d.fiches.map(([k, t, p]) => `<li><span class="pg-ann-n">${d.ed ? 'Mémo' : 'Fiche'} ${k}</span>${esc(t)} <span class="muted">p. ${p}</span></li>`).join('')}</ul>` : ''}
    ${d.sujets.length ? `<h3>Sujets corrigés pour t'entraîner</h3><ul class="pg-ann-l">${d.sujets.map(([k, t, p, ty, o]) => `<li><span class="pg-ann-n">Sujet ${k}</span>${esc(t)} <span class="pg-tag ${ATYPE[ty][1]}">${ATYPE[ty][0]}</span><span class="muted small"> p. ${p}${o ? ' · ' + esc(o) : ''}</span></li>`).join('')}</ul>` : ''}
    <p class="small muted">Fais le sujet en temps limité (1 h 30 pour l'exercice 1, 1 h 45 pour l'exercice 2) avant de lire le corrigé. Barème de 2027 : 6 et 7 points, plus 2 points de langue.${d.sujets.some((x) => x[3] === 'ece') ? ' Le sujet d\'ECE n\'est pas à ton examen, mais il entraîne au raisonnement sur documents.' : ''}</p></section>`;
}
const TAGS = { demo: ['Démo', 'Démonstration au programme : à savoir refaire'], tp: ['TP', 'Travaux pratiques : algorithme, tableur ou logiciel'], ece: ['TP', 'Activité pratique : utile pour l\'exercice 2 de l\'écrit (pas d\'ECE pour les candidats individuels)'], go: ['Grand oral', 'Bonne piste pour une question de Grand oral'], collab: ['Travail de groupe', 'Travail collaboratif'] };
const chapLink = (s, n) => { const c = s.chapitres[n - 1]; return c ? `#programme-${s.id}-${n}` : '#'; };
function pageProgramme(arg) {
  const m = /^(.+)-(\d+)$/.exec(arg || ''), s = m && SUBJECTS.find((x) => x.id === m[1]), n = m ? +m[2] : 0, c = s?.chapitres[n - 1], P = c?.prog;
  if (!P) return notFound();
  const key = progKey(s.id, n), done = lsGet(key, {}) || {}, tot = s.chapitres.length;
  const item = (k, txt) => `<li><label class="pg-item"><input type="checkbox" data-k="${k}" ${done[k] ? 'checked' : ''}><span>${esc(txt)}</span></label></li>`;
  main().innerHTML = `<nav class="crumb"><a href="#matieres">Matières</a> › <a href="#matiere-${s.id}">${esc(s.nom)}</a> › Chapitre ${n}</nav>
  <section class="subj-head" style="--c:${subjColor(s)}"><span class="sicon big">${icon(s.icon)}</span><div><span class="pill">${esc(voieDe(s).nom)} · ${esc(P.theme)}</span><h1>Chapitre ${n} · ${esc(P.t)}</h1><p class="muted" style="margin:4px 0 0">${esc(P.partie)}${P.page ? ` · manuel p. ${P.page}` : ''}</p></div></section>
  ${P.liens?.length ? `<section class="sec"><h2>${icon('compass')} À relier avec</h2><div class="pg-links">${P.liens.map(([k, why]) => { const o = s.chapitres[k - 1]; return o ? `<a class="pg-link" href="${chapLink(s, k)}" style="--c:${subjColor(s)}"><span class="pg-ln">Ch. ${k}</span><b>${esc(o.t)}</b><span>${esc(why)}</span></a>` : ''; }).join('')}</div>
    ${P.ext?.length ? `<p class="small muted" style="margin-top:10px"><b>Avec les autres matières :</b> ${P.ext.map(esc).join(' · ')}</p>` : ''}
    <a class="small" href="#carte-${s.id}">Voir la carte de tous les liens →</a></section>` : ''}
  <div class="pg-wrap">
    <section class="card"><h2>${icon('brain')} Ce que je dois savoir</h2><p class="muted small">Coche quand tu sais l'expliquer sans regarder ton cours.</p><ul class="pg-list">${P.notions.map((x, k) => item('n' + k, x)).join('')}</ul></section>
    <section class="card"><h2>${icon('check')} Ce que je dois savoir faire</h2><p class="muted small">Coche quand tu as réussi un exercice de ce type.</p><ul class="pg-list">${P.capacites.map((x, k) => item('c' + k, x)).join('')}</ul></section>
  </div>
  <p class="pg-bar"><span class="bar big"><span id="pgb" style="width:${progPct(s.id, n, P)}%"></span></span> <b id="pgt">${progPct(s.id, n, P)} %</b> maîtrisé</p>
  ${P.sections?.length ? `<section class="card"><h2>${icon('file')} Dans ton manuel${P.page ? ` (p. ${P.page})` : ''}</h2><ol class="pg-secs">${P.sections.map(([t, tag]) => `<li>${esc(t)}${tag ? ` <span class="pg-tag ${tag}" title="${esc(TAGS[tag][1])}">${TAGS[tag][0]}</span>` : ''}</li>`).join('')}</ol>
    ${P.methode ? `<p class="pg-meth">${icon('target')} <b>Méthode du bac :</b> ${esc(P.methode.t)} (p. ${P.methode.page}), avec le sujet de synthèse de la partie.</p>` : ''}
    <p class="small muted">${P.sections.some((x) => x[1] === 'ece') ? 'TP : activité pratique. Les candidats individuels ne passent pas l\'ECE, mais ces activités entraînent au raisonnement de l\'exercice 2. ' : ''}${P.sections.some((x) => x[1] === 'go') ? 'Grand oral : bonne piste pour une de tes deux questions.' : ''}</p></section>` : ''}
  ${s.sujetsBac?.some((x) => x.ch.includes(n)) ? `<section class="pg-sb"><h2>${icon('target')} Tombé au bac</h2>${s.sujetsBac.filter((x) => x.ch.includes(n)).map((x) => sujetBacCard(s, x, false)).join('')}</section>` : ''}
  ${s.grandOral?.pistes[n] ? `<section class="card pg-go"><h2>${icon('target')} Idées de Grand oral</h2><ul>${s.grandOral.pistes[n].map((q) => `<li>${esc(q)}</li>`).join('')}</ul><p class="small muted">Des pistes à reformuler à ta façon : ta question doit poser un problème et te parler. <a href="#matiere-${s.id}">Méthode du Grand oral →</a></p></section>` : ''}
  <div class="pg-wrap">
    <section class="card pg-lien"><h3>${icon('compass')} À réviser avant</h3><p>${esc(P.avant || '')}</p></section>
    ${P.savoir ? `<section class="card pg-lim"><h3>${icon('sparkle')} Pour bien démarrer</h3><p>${esc(P.savoir)}</p></section>` : `<section class="card pg-lim"><h3>${icon('target')} Limites du programme</h3><p>${esc(P.precisions)}</p><p class="muted small">Ce qui est indiqué ici n'est pas exigé au bac.</p></section>`}
  </div>
  ${c.id ? `<a class="btn" href="#chapitre-${c.id}" style="margin-top:16px">${icon('play')} Ouvrir le chapitre complet</a>` : `<p class="muted small" style="margin-top:16px">Le cours, la fiche, les quiz et les sujets de ce chapitre arrivent bientôt. En attendant, travaille avec ton manuel et coche ce que tu maîtrises.</p>`}
  <nav class="pg-nav">${n > 1 ? `<a class="btn ghost" href="${chapLink(s, n - 1)}">← Chapitre ${n - 1}</a>` : '<span></span>'}${n < tot ? `<a class="btn ghost" href="${chapLink(s, n + 1)}">Chapitre ${n + 1} →</a>` : ''}</nav>`;
  $$('.pg-item input').forEach((b) => b.onchange = () => { done[b.dataset.k] = b.checked; lsSet(key, done); const p = progPct(s.id, n, P); $('#pgb').style.width = p + '%'; $('#pgt').textContent = p + ' %'; });
}



function sujetBacCard(s, x, showCh) {
  return `<details class="card sb"><summary><span class="pill">Bac ${x.annee} · ${esc(x.centre)} · exercice ${x.ex} · ${x.pts} pts</span> <b>${esc(x.titre)}</b>${showCh ? ` <span class="muted small">(${x.ch.map((n) => `ch. ${n}`).join(', ')})</span>` : ''}</summary>
    <p><i>${esc(x.question)}</i></p><p class="small muted">Épreuve du ${esc(x.date)}. Fais le sujet en temps limité avant d'ouvrir les pistes.</p>
    <details class="sb-p"><summary class="btn ghost small">Voir les pistes de correction</summary><ul>${x.pistes.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    <p class="small muted">Barème 2026 : exercice 1 sur 7, exercice 2 sur 8 ; en 2027 : 6 + 7, plus 2 points de maîtrise de la langue.</p></details></details>`;
}


// ---------------------------------------------------------------------
// Mes fiches d'examen (brouillons des fiches du centre d'examen)
// ---------------------------------------------------------------------
function pageDossiers(arg) {
  const fil = S.profile?.filiere || 'generale';
  const key = 'dossiers-' + (S.user?.id || 'anon');
  const D = lsGet(key, {}) || {};
  const save = () => lsSet(key, D);
  const ouv = filieresOuvertes(), tabs = [['go', 'Grand oral', 'Terminale'], ['sgn', 'Fiche d\'étude SGN', '1re STMG']].filter(([k]) => (k === 'go' ? ouv.some((f) => !f.endsWith('1')) : ouv.includes('stmg1')));
  if (!tabs.length) { main().innerHTML = `<div class="empty">${mascot(110, 'calme')}<h2>Pas de fiche d'examen à préparer cette année</h2><p class="muted">En 1re générale, tes épreuves sont écrites, sauf l'oral de français.</p><a class="btn" href="#matieres">Mes matières</a></div>`; return; }
  const cur = tabs.some((t) => t[0] === arg) ? arg : tabs[0][0];
  main().innerHTML = `<section class="page-head noprint"><h1>${icon('file')} Mes fiches d'examen</h1>
    <p class="lead">Prépare ici le brouillon des fiches que le centre d'examen demande avant les oraux. Tout est enregistré au fur et à mesure ; tu peux ensuite imprimer ton brouillon et le recopier sur la fiche officielle.</p>
    <p class="small muted">Modèles des sessions 2025 et 2026 de l'académie de La Réunion. Ils peuvent changer pour 2027 : vérifie toujours le modèle envoyé par ton centre d'examen.</p></section>
  <nav class="dos-tabs noprint">${tabs.map(([k, t, w]) => `<a href="#dossiers-${k}" class="${k === cur ? 'on' : ''}"><b>${t}</b><span>${w}</span></a>`).join('')}</nav>
  <div id="dos"></div>`;
  const el = $('#dos');
  const printBtn = `<div class="row-btns noprint" style="margin-top:14px"><button class="btn" id="dprint">${icon('file')} Imprimer mon brouillon</button></div>`;
  const bindPrint = () => { const b = $('#dprint'); if (b) b.onclick = () => imprimer(); };

  if (cur === 'go') {
    const G = (D.go ||= { spe1: '', spe2: '', q: [{ spe: [], t: '', plan: '' }, { spe: [], t: '', plan: '' }] });
    const techno = fil === 'stmg';
    if (techno) { G.spe1 = G.spe1 || SPECIALITES.stmg[1]; }
    const list = SPECIALITES[fil === 'stmg' ? 'stmg' : 'generale'];
    const opts = (v, autre) => `<option value="">Choisir…</option>${list.filter((x) => x !== autre).map((x) => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('')}`;
    el.innerHTML = `<div class="dos-form noprint">
      ${techno ? `<section class="card"><h2>Ma spécialité et mon étude</h2><p>En STMG, tes deux questions portent sur la spécialité dans laquelle tu as mené ton étude approfondie : <b>${esc(SPECIALITES.stmg[1])}</b>.</p><label class="field"><span>Le thème de mon étude</span><input id="etu" maxlength="160" value="${esc(G.etude || '')}" placeholder="Ex. : la stratégie de communication d'une entreprise locale"></label></section>` : ''}
      <section class="card" ${techno ? 'hidden' : ''}><h2>Mes deux spécialités</h2>
        <div class="grid2"><label class="field"><span>Spécialité n° 1</span><select id="s1">${opts(G.spe1, G.spe2)}</select></label><label class="field"><span>Spécialité n° 2</span><select id="s2">${opts(G.spe2, G.spe1)}</select></label></div>
        <p class="small muted">Tu présentes deux questions : une par spécialité, ou une sur une spécialité et une transversale (les deux spécialités), ou deux transversales. Le jury en choisit une. <a href="#grand-oral">Tout sur le Grand oral →</a></p></section>
      ${[0, 1].map((k) => `<section class="card"><h2>${k + 1}${k ? 'e' : 're'} question</h2>
        <fieldset class="field" ${techno ? 'hidden' : ''}><legend>Spécialité(s) concernée(s)</legend><div class="radios"><label><input type="checkbox" data-q="${k}" data-s="1" ${G.q[k].spe.includes(1) ? 'checked' : ''}> <span class="s1n">${esc(G.spe1 || 'Spécialité 1')}</span></label><label><input type="checkbox" data-q="${k}" data-s="2" ${G.q[k].spe.includes(2) ? 'checked' : ''}> <span class="s2n">${esc(G.spe2 || 'Spécialité 2')}</span></label></div></fieldset>
        <label class="field"><span>Libellé de la question</span><textarea data-qt="${k}" rows="3" maxlength="300" placeholder="Ex. : Pourquoi le stress chronique fragilise-t-il notre organisme ?">${esc(G.q[k].t)}</textarea></label>
        <label class="field"><span>Mon plan en 2 ou 3 parties (pour moi, pas pour la fiche)</span><textarea data-qp="${k}" rows="3" placeholder="I. … II. … III. …">${esc(G.q[k].plan)}</textarea></label></section>`).join('')}
      <section class="card dos-check"><h2>${icon('check')} Vérifications</h2><ul id="gochk"></ul>
        <p class="small muted">La fiche officielle porte aussi la signature des professeurs de spécialité et le cachet de l'établissement. Comme pour les élèves scolaires, tes professeurs et la Direction la signent. Elle doit être présente et conforme le jour de l'épreuve, sinon le candidat est convoqué à la session de remplacement. Suis les consignes de ta convocation.</p></section>
    </div>
    <div class="dos-print"></div>${printBtn}`;
    const check = () => {
      const out = [], q = G.q;
      if (!techno) out.push([!!(G.spe1 && G.spe2 && G.spe1 !== G.spe2), 'Deux spécialités différentes sont choisies.']);
      q.forEach((x, k) => {
        if (!techno) out.push([x.spe.length > 0, `Question ${k + 1} : au moins une spécialité est cochée.`]);
        out.push([x.t.trim().endsWith('?'), `Question ${k + 1} : c'est bien une question (elle finit par « ? »).`]);
        out.push([x.t.trim().length >= 30 && x.t.trim().length <= 200, `Question ${k + 1} : longueur raisonnable (entre 30 et 200 caractères, actuellement ${x.t.trim().length}).`]);
      });
      const same = q[0].spe.length === 1 && q[1].spe.length === 1 && q[0].spe[0] === q[1].spe[0];
      if (!techno) out.push([!same, 'Les deux questions ne portent pas sur la même spécialité seule.']);
      else out.push([!!(G.etude || '').trim(), 'Le thème de ton étude est indiqué.']);
      $('#gochk').innerHTML = out.map(([ok, t]) => `<li class="${ok ? 'ok' : 'ko'}">${ok ? '✓' : '✗'} ${esc(t)}</li>`).join('');
      const nm = (x) => techno ? G.spe1 : (x.spe.map((s) => (s === 1 ? G.spe1 : G.spe2) || `Spécialité ${s}`).join(' et ') || '…');
      $('.dos-print', el).innerHTML = `<h1>Grand oral : questions présentées au jury (brouillon)</h1>
        <table class="dp"><tr><th>Nom, prénom</th><td></td></tr><tr><th>Spécialité n° 1</th><td>${esc(G.spe1)}</td></tr>${techno ? `<tr><th>Étude</th><td>${esc(G.etude || '')}</td></tr>` : `<tr><th>Spécialité n° 2</th><td>${esc(G.spe2)}</td></tr>`}</table>
        ${q.map((x, k) => `<h2>${k + 1}${k ? 'e' : 're'} question</h2><p><b>Spécialité(s) concernée(s) :</b> ${esc(nm(x))}</p><p><b>Libellé :</b> ${esc(x.t)}</p>`).join('')}
        <p class="small">Brouillon préparé sur DÉCLIC. À recopier sur la fiche officielle du centre d'examen (signatures et cachet).</p>`;
    };
    if ($('#etu')) $('#etu').oninput = (e) => { G.etude = e.target.value; save(); check(); };
    const reopts = () => { $('#s1').innerHTML = opts(G.spe1, G.spe2); $('#s2').innerHTML = opts(G.spe2, G.spe1); };
    $('#s1').onchange = (e) => { G.spe1 = e.target.value; reopts(); $$('.s1n', el).forEach((x) => x.textContent = G.spe1 || 'Spécialité 1'); save(); check(); };
    $('#s2').onchange = (e) => { G.spe2 = e.target.value; reopts(); $$('.s2n', el).forEach((x) => x.textContent = G.spe2 || 'Spécialité 2'); save(); check(); };
    $$('input[data-q]', el).forEach((c) => c.onchange = () => { const k = +c.dataset.q, s = +c.dataset.s; const L = G.q[k].spe.filter((x) => x !== s); if (c.checked) L.push(s); G.q[k].spe = L.sort(); save(); check(); });
    $$('textarea[data-qt]', el).forEach((t) => t.oninput = () => { G.q[+t.dataset.qt].t = t.value; save(); check(); });
    $$('textarea[data-qp]', el).forEach((t) => t.oninput = () => { G.q[+t.dataset.qp].plan = t.value; save(); });
    check();
  }

  if (cur === 'sgn') {
    const F = (D.sgn ||= {});
    el.innerHTML = `<div class="dos-form noprint"><section class="card"><h2>Fiche d'étude : Sciences de gestion et numérique</h2>
      <p class="small muted">Pour l'épreuve de la spécialité non poursuivie en Terminale (1re STMG). Remplis chaque rubrique : c'est la base de ton oral.</p>
      ${SGN_CHAMPS.map(([k, t, h]) => `<label class="field"><span>${esc(t)}</span><textarea data-k="${k}" rows="3" placeholder="${esc(h)}">${esc(F[k] || '')}</textarea></label>`).join('')}
      <p id="sgnchk" class="small"></p></section></div><div class="dos-print"></div>${printBtn}`;
    const upd = () => {
      const n = SGN_CHAMPS.filter(([k]) => (F[k] || '').trim().length > 10).length;
      $('#sgnchk').innerHTML = `${n === SGN_CHAMPS.length ? '✓' : '…'} ${n} rubrique${n > 1 ? 's' : ''} sur ${SGN_CHAMPS.length} remplie${n > 1 ? 's' : ''}.`;
      $('.dos-print', el).innerHTML = `<h1>Sciences de gestion et numérique : fiche d'étude (brouillon)</h1><table class="dp"><tr><th>Nom, prénom</th><td></td></tr><tr><th>Numéro candidat</th><td></td></tr></table>
        ${SGN_CHAMPS.map(([k, t]) => `<h2>${esc(t)}</h2><p>${esc(F[k] || '').replace(/\n/g, '<br>')}</p>`).join('')}<p class="small">Brouillon préparé sur DÉCLIC. À reporter sur la fiche officielle, signée par le professeur responsable.</p>`;
    };
    $$('textarea[data-k]', el).forEach((t) => t.oninput = () => { F[t.dataset.k] = t.value; save(); upd(); });
    upd();
  }


  bindPrint();
}


function pageOutils() {
  main().innerHTML = `<section class="page-head"><h1>${icon('compass')} Logiciels et sites utiles</h1><p class="lead">Des outils gratuits pour aller plus loin, matière par matière. Ce sont des <b>bonus</b> : les activités de DÉCLIC suffisent pour réviser.</p></section>
  ${BOITE.map((g) => `<section class="card" style="margin-bottom:14px"><h2>${esc(g.m)}</h2><div class="tbl"><table><thead><tr><th>Outil</th><th>À quoi il sert</th><th>Chapitre ou thème</th><th>Exemple d'activité</th></tr></thead><tbody>
    ${g.rows.map(([n, u, r, ch, ex]) => `<tr><td><a href="${esc(u)}" target="_blank" rel="noopener"><b>${esc(n)}</b> ↗</a></td><td>${esc(r)}</td><td>${esc(ch)}</td><td>${esc(ex)}</td></tr>`).join('')}</tbody></table></div></section>`).join('')}`;
}


// ETLV STMG (anglais) : page commune 1re / Terminale, organisée par axe
function pageEtlv(open) {
  const kb = 'etlv-pres-' + (S.user?.id || 'anon'), pr = lsGet(kb, {}) || {};
  let an = lsGet('etlv-annee', S.filiere === 'stmg' ? 'Tle' : '1re'); const om = /^(1re|Tle)-(\d)$/.exec(open || ''); if (om) { an = om[1]; lsSet('etlv-annee', an); } if (!ETLV.annees[an]) an = '1re';
  const lien = ([t, id]) => id && META[id] ? `<a class="pill small" href="#chapitre-${id}">${esc(t)}</a>` : `<span class="pill small">${esc(t)}</span>`;
  const sp = () => `<button class="listen" data-lire="en" aria-label="Écouter en anglais" title="Écouter en anglais">${icon('son')}</button>`;
  const lecon = (L) => !L ? '' : `<div class="etlv-lecon"><p class="pill">${icon('book')} Lesson</p><h3 lang="en">${esc(L.titre)} ${sp(L.texte.join(' '))}</h3>
    <div lang="en" class="etlv-txt">${L.texte.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    <div class="etlv-focus"><h4 lang="en">${esc(L.focus.t)}</h4><div lang="en">${L.focus.html}</div>${META[L.focus.chap] ? `<p class="small"><a href="#chapitre-${L.focus.chap}">→ Revoir le chapitre en français : ${esc(META[L.focus.chap].title)}</a></p>` : ''}</div>
    <h4>Comprehension questions</h4><ol lang="en" class="etlv-q">${L.questions.map(([q, r]) => `<li>${esc(q)}<details><summary>Answer</summary><p>${esc(r)}</p></details></li>`).join('')}</ol>
    <details class="etlv-mod"><summary><b>${icon('micro')} Exemple de présentation de 5 minutes sur ${esc(L.org)}</b></summary><p class="small muted">Un modèle pour voir ce qu'on attend de toi. Ne l'apprends pas par cœur : fais la même chose avec ton organisation.</p>
      ${L.modele.map(([s, x]) => `<p lang="en"><b>${esc(s)}.</b> ${esc(x)} ${sp(x)}</p>`).join('')}</details></div>`;
  const axe = (a) => `<details class="card etlv-axe" id="ax-${an}-${a.n}" ${om && +om[2] === a.n ? 'open' : ''}><summary><span class="etlv-n">${a.n}</span><span><b>${esc(a.fr)}</b><span class="muted small"> · <i lang="en">${esc(a.en)}</i></span><br><span class="small">${esc(a.sens)}</span></span></summary>
    <p class="small"><b>Chapitres liés :</b> ${a.liens.map(lien).join(' ')}</p>
    ${an === '1re' ? lecon(LECONS_1RE[a.n]) : ''}
    <h3>Vocabulary</h3><div class="tbl"><table class="etlv-voc"><tbody>${a.vocab.map(([e, f]) => `<tr><td lang="en"><b>${esc(e)}</b></td><td>${esc(f)}</td></tr>`).join('')}</tbody></table></div>
    ${an === '1re' && LECONS_1RE[a.n] ? '' : `<h3 lang="en">Case study: ${esc(a.cas.t)} ${sp().replace('data-lire="en"', 'data-lire="fr"').replaceAll('Écouter en anglais', 'Écouter')}</h3><div>${a.cas.html}</div>`}
    <h3>Questions d'oral</h3><ul lang="en">${a.questions.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
    <p class="etlv-mise"><b>${icon('user')} Mise en situation :</b> ${esc(a.mise)} <span class="muted small">(à faire en anglais)</span></p>
    <p class="small"><b>Autres pistes :</b> ${a.pistes.map(esc).join(' · ')}</p></details>`;
  main().innerHTML = `<section class="page-head"><h1>${icon('compass')} ETLV : la gestion en anglais</h1><p class="lead">${esc(ETLV.intro)}</p></section>
  <section class="card"><h2>${icon('target')} L'épreuve orale d'ETLV</h2><ol class="go-steps">${ETLV.epreuve.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol><p class="small muted">${esc(ETLV.epreuveNote)}</p></section>
  <section class="card" style="margin-top:12px"><h2>Les axes, chapitre par chapitre</h2>
    <div class="seg" role="tablist">${Object.keys(ETLV.annees).map((k) => `<button role="tab" aria-selected="${k === an}" data-an="${k}">${k === '1re' ? '1re STMG' : 'Terminale STMG'}</button>`).join('')}</div>
    <p class="small muted">Programme d'anglais en vigueur depuis la rentrée 2026. Les axes changent entre la 1re et la Terminale. Ouvre un axe pour voir le vocabulaire, un cas et des questions.</p>
    <div class="etlv-axes">${ETLV.annees[an].map(axe).join('')}</div></section>
  <section class="card" style="margin-top:12px"><h2>${icon('pen')} Préparer ma présentation d'organisation</h2><p class="small muted">Remplis chaque étape en anglais : tout est enregistré sur cet appareil. Vise 5 minutes à l'oral, sans lire.</p>
    <div class="go-build">${ETLV.presenter.map(([k, t, h, ph]) => `<label class="field"><span><b lang="en">${esc(t)}</b> · <span class="small muted">${esc(h)}</span></span><textarea lang="en" data-ep="${k}" rows="2" placeholder="${esc(ph)}">${esc(pr[k] || '')}</textarea></label>`).join('')}</div>
    <h3>Conseils pour le jour J</h3><ul>${ETLV.conseils.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <section class="card" style="margin-top:12px"><h2>Phrases utiles</h2><div class="etlv-ph">${ETLV.phrases.map((g) => `<div><h3>${esc(g.t)}</h3><ul lang="en">${g.l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>
  <section class="card" style="margin-top:12px"><h2>Méthode : comprendre et écrire en anglais</h2><div class="etlv-ph">${ETLV.methode.map((g) => `<div><h3>${esc(g.t)}</h3><ol>${g.l.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>`).join('')}</div></section>`;
  $$('[data-an]').forEach((b) => b.onclick = () => { lsSet('etlv-annee', b.dataset.an); pageEtlv(); });
  if (om) setTimeout(() => $('#ax-' + om[1] + '-' + om[2])?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  $$('[data-ep]').forEach((t) => t.oninput = () => { pr[t.dataset.ep] = t.value; lsSet(kb, pr); });
}

// Espagnol (LVB) : une page, deux années, une leçon par axe évalué
function pageEspagnol(open) {
  const onglets = (k) => `<div class="seg" role="tablist">${[['bases', 'Les bases'], ['1re', 'Première'], ['Tle', 'Terminale']].map(([x, t]) => `<button role="tab" aria-selected="${x === k}" data-esa="${x}">${t}</button>`).join('')}</div>`;
  const brancher = () => $$('[data-esa]').forEach((b) => b.onclick = () => { if (b.dataset.esa !== 'bases') lsSet('esp-annee', b.dataset.esa); go(b.dataset.esa === 'bases' ? 'espagnol--bases' : 'espagnol'); });
  if (seconde() || /^bases/.test(open || '')) {
    main().innerHTML = `<section class="page-head"><h1>Espagnol</h1><p class="lead">Les bases, pour débuter ou pour se rappeler. Tourne les pages comme dans un vrai livre.</p></section>${seconde() ? '' : onglets('bases')}<div id="esB"></div>`;
    pageBases($('#esB'), { cible: (open || '').split('--')[1] || '', dire: canSpeak() ? (t) => speakEn(t, 'es', 'es-ES') : null, qui: S.user?.id || 'anon' }); brancher(); return;
  }
  const om = /^(1re|Tle)-(\d)$/.exec(open || ''), an = om ? om[1] : lsGet('esp-annee', prem() ? '1re' : 'Tle') === '1re' ? '1re' : 'Tle', E = ESP.epreuve[an];
  const sp = () => `<button class="listen" data-lire="es" aria-label="Écouter en espagnol" title="Écouter en espagnol">${icon('son')}</button>`;
  const axe = (a) => `<details class="card etlv-axe" id="es-${an}-${a.n}" ${om && +om[2] === a.n ? 'open' : ''}><summary><span class="etlv-n">${a.n}</span><span><b>${esc(a.fr)}</b><br><i lang="es" class="small">${esc(a.es)}</i><br><span class="pill small">${esc(a.tag)}</span></span></summary>
    <p lang="es"><b>${esc(a.q)}</b></p>
    <div class="etlv-lecon"><p class="pill">${icon('book')} Lección</p><h3 lang="es">${esc(a.titre)}</h3><div lang="es" class="etlv-txt">${a.texte.map((p) => `<p>${esc(p)} ${sp(p)}</p>`).join('')}</div>
    <h4>¿Has entendido?</h4><ol lang="es" class="etlv-q">${a.qs.map(([q, r]) => `<li>${esc(q)}<details><summary>Ver la respuesta</summary><p>${esc(r)}</p></details></li>`).join('')}</ol></div>
    <h3>Vocabulario</h3><div class="tbl"><table class="etlv-voc"><tbody>${a.voc.map(([e, f]) => `<tr><td lang="es"><b>${esc(e)}</b> ${sp(e.replace(/ \/ /g, ', '))}</td><td>${esc(f)}</td></tr>`).join('')}</tbody></table></div>
    ${a.oral ? `<details class="etlv-mod"><summary><b>${icon('micro')} Un modèle d'oral : comparer deux documents</b></summary><p class="small muted">Documents imaginés. Ne l'apprends pas par cœur : garde la construction.</p>${a.oral.map((x, i) => `<p lang="es"><b>${i + 1}.</b> ${esc(x)} ${sp(x)}</p>`).join('')}</details>` : ''}
    <h3>À toi d'écrire</h3><p lang="es">${esc(a.sujet)}</p><label class="field"><span class="small muted">Écris environ dix lignes avant de regarder le modèle. Ton texte reste sur cet appareil.</span><textarea lang="es" rows="5" data-ese="${an}-${a.n}"></textarea></label>
    <details class="etlv-mod"><summary><b>${icon('pen')} Voir un modèle</b></summary><p lang="es">${esc(a.modele)} ${sp(a.modele)}</p></details>
    <p class="small"><b>D'autres exemples à connaître :</b> <span lang="es">${a.autres.map(esc).join(' · ')}</span></p></details>`;
  main().innerHTML = `<section class="page-head"><h1>${icon('compass')} Espagnol</h1><p class="lead">Un texte court par axe, du vocabulaire, un modèle d'oral et un modèle d'écrit. Choisis un axe et prends vingt minutes.</p></section>
  ${onglets(an)}
  <section class="card" style="margin-top:12px"><h2>${icon('target')} ${esc(E.t)} : ton épreuve</h2><ol class="go-steps">${E.l.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol><p class="small muted">${esc(E.note)}</p></section>
  <section class="card" style="margin-top:12px"><h2>${icon('book')} Les leçons, axe par axe</h2><div class="etlv-axes">${ESP.annees[an].map(axe).join('')}</div></section>
  <section class="card" style="margin-top:12px"><h2>${icon('pen')} La grammaire qui rapporte</h2>${ESP.gram.map(([t, r, x, q, c]) => `<details class="etlv-mod"><summary><b>${esc(t)}</b></summary><p>${esc(r)}</p><p lang="es"><i>${esc(x)}</i> ${sp(x)}</p><p><b>À toi :</b> ${esc(q)}</p><details><summary class="small">Voir la réponse</summary><p>${esc(c)}</p></details></details>`).join('')}</section>
  <section class="card" style="margin-top:12px"><h2>Phrases utiles</h2><div class="etlv-ph">${ESP.phrases.map(([t, l]) => `<div><h3>${esc(t)}</h3><ul lang="es">${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>
  <section class="card" style="margin-top:12px"><h2>${icon('warn')} Les pièges classiques</h2><ul>${ESP.pieges.map(([a, b]) => `<li><b>${esc(a)}</b> : ${esc(b)}</li>`).join('')}</ul></section>`;
  brancher();
  const k = 'esp-textes-' + (S.user?.id || 'anon'), D = lsGet(k, {}) || {};
  $$('[data-ese]').forEach((t) => { t.value = D[t.dataset.ese] || ''; t.oninput = () => { D[t.dataset.ese] = t.value; lsSet(k, D); }; });
  if (om) setTimeout(() => $('#es-' + om[1] + '-' + om[2])?.scrollIntoView({ block: 'start' }), 80);
}

// Le jour J : déroulé, coefficients et notation de chaque épreuve (candidats individuels)
function pageJourJ(cl) {
  const k = JOURJ[cl] ? cl : S.filiere, J = JOURJ[k], prem = k === 'stmg1' || k === 'generale1', D = JJ_DATES[prem ? 'P' : 'T'];
  const ligne = (l) => l.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('');
  main().innerHTML = `<section class="page-head"><h1>${icon('target')} Le jour J</h1><p class="lead">Ce qui t'attend à chaque épreuve : durée, déroulé, coefficient, et ce que regarde celui qui te note. Pour les candidats individuels.</p>
    <nav class="jj-tabs noprint" aria-label="Ma classe">${Object.entries(JOURJ).map(([x, v]) => `<a href="#jour-j--${x}" ${x === k ? 'class="on" aria-current="page"' : ''}>${esc(v.nom)}</a>`).join('')}</nav></section>
  <a class="cs-cta noprint" href="#consignes">${csSvg(CONSIGNES[0])}<span><b>Les consignes en animation ▶</b><span>Deux minutes pour savoir quoi faire, de la veille à la remise de la copie.</span></span></a>
  <section class="card"><h2>${esc(J.nom)} : ${J.total} points de coefficient sur 100</h2>
    <p>${prem ? 'Ces notes sont gardées pour ton bac : un tiers se joue dès cette année.' : 'Les 33 autres ont été passés en fin de 1re.'} ${J.note ? esc(J.note) : ''}</p>
    <div class="jj-bars">${J.ep.map((e, i) => `<a href="#jj-${i}" data-jj="${i}"><span class="jj-n">${esc(e.t)}</span><span class="jj-b"><i style="width:${e.c / 16 * 100}%"></i></span><b>${e.c}</b></a>`).join('')}</div>
    <p class="small muted">Session : ${esc(J.an)}. Touche une ligne pour voir l'épreuve.</p></section>
  <section class="sec"><h2>Chaque épreuve</h2>${J.ep.map((e, i) => `<details class="card jj-e" id="jj-${i}"><summary><span><b>${esc(e.t)}</b><span class="small muted">${esc(e.k)} · ${esc(e.d)}</span></span><span class="pill">coef. ${e.c}</span></summary>
    <h3>Comment ça se passe</h3><ol class="go-steps">${ligne(e.l)}</ol>
    ${e.b ? `<h3>Les points</h3><div class="jj-pts">${e.b.map(([n, t]) => `<span><b>${n}</b>${esc(t)}</span>`).join('')}</div>` : ''}
    <h3>Ce qu'on regarde dans ton travail</h3><ul>${e.g.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    ${e.n ? `<p class="small"><b>Les niveaux du correcteur, sur 20 :</b> ${e.n.map(([a, b]) => `${esc(a)} : ${esc(b.toLowerCase())}`).join(' · ')}</p>` : ''}
    <p class="jj-piege"><b>Le piège :</b> ${esc(e.p)}</p>
    ${e.h ? `<p><a class="btn small" href="${e.h[0]}">${esc(e.h[1])}</a></p>` : ''}
    <p class="small muted">${esc(e.gr)}. Source : ministère de l'Éducation nationale (France).</p></details>`).join('')}</section>
  <section class="sec"><h2>Quand ?</h2><div class="card"><h3>Ton centre d'examen est à Madagascar</h3><ul class="jj-d">${ligne(D)}</ul></div>
    <p class="card small"><b>Seule ta convocation fait foi</b> : date, heure et lieu. Les dates des autres épreuves (oraux, EPS, évaluations de l'année) sont fixées par l'académie. Source : ${JJ_DATES.source}.</p></section>
  <section class="sec"><h2>De la veille à la dernière minute</h2><div class="grid2">${JJ_CONSEILS.map(([t, l]) => `<div class="card"><h3>${esc(t)}</h3><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
    <p class="card small"><b>Et si je suis absent ?</b> ${esc(JJ_ABSENCE)}</p></section>
  <section class="card"><h2>Comment se calcule ta note du bac</h2><p>Chaque note est multipliée par son coefficient. On additionne tout, puis on divise par 100. Exemple : 14 en EPS (coefficient 6) rapporte 84 points.</p><ul class="jj-d">${ligne(JJ_CALCUL)}</ul>
    <p class="small muted">Moyenne sur 20, avant les options. Informations vérifiées le 26 décembre 2026.</p></section>
  <p class="noprint"><button class="btn ghost" id="jjP">${icon('file')} Imprimer cette page</button></p>
  ${feuille({ mat: 'methode', img: 'cible', extra: 'papier-seul', code: `${{ stmg1: '1STMG', generale1: '1G', stmg: 'TSTMG', generale: 'TG' }[k]}-JOURJ`, ou: [J.nom, 'EXAMEN', J.an], titre: 'Le jour J, en deux pages', corps:
    bloc('Mes épreuves', tableau([['Épreuve', 'Coef.', 'Durée', 'Le piège à éviter'], J.ep.map((e) => [esc(e.t), e.c, `${esc(e.k)}, ${esc(e.d)}`, esc(e.p)])]))
    + bloc('Quand ?', tableau([['Date', 'Épreuve'], D.map(([x, y]) => [esc(x), esc(y)])]) + '<p><b>Seule ta convocation fait foi</b> : date, heure et lieu.</p>')
    + JJ_CONSEILS.map(([t, l]) => bloc(esc(t), liste(l.map((x) => esc(x))))).join('') + bloc('Et si je suis absent ?', `<p>${esc(JJ_ABSENCE)}</p>`, 'fi-p') })}`;
  $$('[data-jj]').forEach((a) => a.onclick = (ev) => { ev.preventDefault(); const d = $('#jj-' + a.dataset.jj); d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $('#jjP').onclick = imprimer;
}

function pageGrandOral() {
  const key = 'go-auto-' + (S.user?.id || 'anon'); const auto = lsGet(key, {}) || {};
  const kb = 'go-question-' + (S.user?.id || 'anon'), bq = lsGet(kb, {}) || {};
  const kt = 'go-train-' + (S.user?.id || 'anon'), tr = lsGet(kt, {}) || {};
  main().innerHTML = `<section class="page-head"><h1>${icon('target')} Le Grand oral</h1><p class="lead">Pour toutes les Terminales, voie générale et STMG. Format en vigueur pour la session 2027.</p></section>
  <section class="card"><h2>Comment ça se passe</h2><ol class="go-steps">${GO.deroule.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>
    <p class="small muted">Ce format (10 + 10 minutes, sans temps sur l'orientation) existe depuis 2023. Les livres et vidéos plus anciens parlent encore d'un exposé de 5 minutes et d'un échange sur le projet d'orientation.</p></section>
  <div class="grid2" style="margin-top:12px">${GO.voies.map((v) => `<section class="card"><h2>${esc(v.v)}</h2><p><span class="pill">Coefficient ${v.coef}</span></p><p>${esc(v.q)}</p></section>`).join('')}</div>
  <section class="card" style="margin-top:12px"><h2>Candidats individuels</h2><p>Tu passes l'épreuve dans les mêmes conditions que les élèves des lycées. La différence : tes deux questions ne sont pas validées à l'avance par un établissement. Prépare-les avec soin et apporte-les le jour de l'épreuve, selon les consignes de ta convocation.</p>
    <p class="small"><a href="https://www.lumni.fr/programme/les-petits-tutos-du-grand-oral" target="_blank" rel="noopener">Les petits tutos du Grand oral (Lumni) ↗</a></p></section>
  <section class="card" style="margin-top:12px"><h2>${icon('compass')} Construire ma question pas à pas</h2><p class="small muted">Remplis chaque étape : tout est enregistré. Commence par la carte mentale de ton thème, sur une feuille blanche en format paysage.</p>
    <div class="go-build">${GO.construire.map(([k, t, h, ph]) => `<label class="field"><span><b>${esc(t)}</b> · <span class="small muted">${esc(h)}</span></span><textarea data-gb="${k}" rows="2" placeholder="${esc(ph)}">${esc(bq[k] || '')}</textarea></label>`).join('')}</div>
    <h3>Ma question est-elle une bonne question ?</h3><ul class="go-fia">${GO.bonneQuestion.map((x, i) => `<li><label><input type="checkbox" data-bq="${i}" ${bq['c' + i] ? 'checked' : ''}> ${esc(x)}</label></li>`).join('')}</ul><p id="bqr" class="small"></p></section>
  <section class="card" style="margin-top:12px"><h2>${icon('flame')} Exercice : du thème à la bonne question</h2><p class="small muted">Pour chaque thème, choisis la formulation qui ferait la meilleure question de Grand oral.</p>
    ${GO.formulations.map((f, i) => `<div class="go-form" data-f="${i}"><p><b>Thème : ${esc(f.theme)}</b></p><div class="go-opts">${f.options.map((o, k) => `<button class="btn ghost small" data-k="${k}">${esc(o[0])}</button>`).join('')}</div><p class="go-fb small"></p></div>`).join('')}</section>
  <section class="card" style="margin-top:12px" id="goExpose"><h2>${icon('clock')} Bâtir mon exposé de 10 minutes</h2><ol class="go-steps">${GO.expose.map(([t, d, x, p]) => `<li><b>${esc(t)}<br><span class="pill small">${esc(d)}</span></b><span>${esc(x)}<br><i class="small">« ${esc(p)} »</i></span></li>`).join('')}</ol>
    <details class="es-autre"><summary><b>Voir un exemple complet</b> : ${esc(GO.exemple.question)}</summary><p class="small muted">${esc(GO.exemple.spe)}. Un modèle pour comprendre la construction : ta question doit rester la tienne.</p>${GO.exemple.plan.map(([a, b]) => `<p><b>${esc(a)}.</b> ${esc(b)}</p>`).join('')}<h3>Questions possibles du jury</h3>${GO.exemple.jury.map(([a, b]) => `<p><b>${esc(a)}</b><br>${esc(b)}</p>`).join('')}</details></section>
  <div class="grid2" style="margin-top:12px"><section class="card"><h2>L'échange : quoi dire si…</h2>${GO.echange.map(([a, b]) => `<p><b>${esc(a)}</b><br><i>« ${esc(b)} »</i></p>`).join('')}</section><section class="card"><h2>À éviter</h2><ul>${GO.eviter.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section></div>
  <section class="card" style="margin-top:12px"><h2>${icon('check')} M'auto-évaluer après un entraînement</h2>
    <p class="small muted">Les cinq critères de la grille indicative officielle. Entraîne-toi devant quelqu'un (ou filme-toi), puis place-toi honnêtement sur chaque critère.</p>
    <div class="go-grid">${GO.criteres.map(([c, lv], i) => `<div class="go-c"><b>${esc(c)}</b><div class="go-lv">${lv.map((d, k) => `<label class="${auto[i] === k ? 'on' : ''}"><input type="radio" name="gc${i}" value="${k}" ${auto[i] === k ? 'checked' : ''}><span class="go-n">${esc(GO.niveaux[k])}</span><span class="small">${esc(d)}</span></label>`).join('')}</div></div>`).join('')}</div>
    <p id="gores" class="small"></p></section>
  <section class="card" style="margin-top:12px"><h2>${icon('star')} Ma grille d'entraînement</h2><p class="small muted">Après chaque entraînement à l'oral (devant ta famille, des camarades, ou filmé), note chaque critère : 1 = très insuffisant, 2 = insuffisant, 3 = satisfaisant, 4 = très satisfaisant. Tu vois tes progrès d'un entraînement à l'autre.</p>
    <div class="tbl"><table class="go-tr"><thead><tr><th>Critère</th>${[1, 2, 3, 4].map((n) => `<th>Entr. ${n}</th>`).join('')}</tr></thead><tbody>${GO.grilleEntrainement.map(([g, c], i) => `<tr><td><span class="pill small">${esc(g)}</span> ${esc(c)}</td>${[0, 1, 2, 3].map((e) => `<td><select data-tr="${i}-${e}" aria-label="${esc(c)}, entraînement ${e + 1}"><option value=""></option>${[1, 2, 3, 4].map((v) => `<option ${tr[i + '-' + e] == v ? 'selected' : ''}>${v}</option>`).join('')}</select></td>`).join('')}</tr>`).join('')}
    <tr class="go-tot"><td><b>Moyenne</b></td>${[0, 1, 2, 3].map((e) => `<td id="trm${e}"></td>`).join('')}</tr></tbody></table></div></section>
  <section class="card" style="margin-top:12px"><h2>Ma source est-elle fiable ?</h2><p class="small muted">Pour préparer ta question, vérifie chaque document avec ces cinq questions.</p><ul class="go-fia">${GO.fiabilite.map((x) => `<li><label><input type="checkbox"> ${esc(x)}</label></li>`).join('')}</ul></section>
  <section class="card" style="margin-top:12px"><h2>Des idées de questions qui relient deux matières</h2><p class="small muted">Une question transversale montre que tu sais faire des liens : ce qu'on apprend dans une spécialité sert souvent dans l'autre.</p>
    <ul>${GO.transversales.map(([m, q]) => `<li><span class="pill small">${esc(m)}</span> ${esc(q)}</li>`).join('')}</ul>
    <p class="small">Idées par chapitre : <a href="#matiere-svt">page SVT</a> · Préparer ta fiche : <a href="#dossiers-go">Mes fiches d'examen</a></p></section>`;
  const upd = () => {
    const vals = Object.values(auto); if (vals.length < 5) { $('#gores').textContent = `${vals.length} critère${vals.length > 1 ? 's' : ''} sur 5 évalué${vals.length > 1 ? 's' : ''}.`; return; }
    const weak = GO.criteres.filter((_, i) => auto[i] <= 1).map((c) => c[0]);
    $('#gores').innerHTML = weak.length ? `<b>À travailler en priorité :</b> ${weak.map(esc).join(', ')}.` : '<b>Tous tes critères sont au moins satisfaisants.</b> Continue à t\'entraîner pour gagner en aisance.';
  };
  $$('[data-gb]').forEach((t) => t.oninput = () => { bq[t.dataset.gb] = t.value; lsSet(kb, bq); });
  const bqUpd = () => { const n = GO.bonneQuestion.filter((_, i) => bq['c' + i]).length; $('#bqr').innerHTML = n === GO.bonneQuestion.length ? '<b style="color:#237a42">Ta question coche tous les critères.</b> Fais-la valider par ton professeur.' : `${n} critère${n > 1 ? 's' : ''} sur ${GO.bonneQuestion.length}. Reformule ta question pour cocher les autres.`; };
  $$('[data-bq]').forEach((c) => c.onchange = () => { bq['c' + c.dataset.bq] = c.checked; lsSet(kb, bq); bqUpd(); }); bqUpd();
  $$('.go-form').forEach((box) => { const f = GO.formulations[+box.dataset.f]; box.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => { const k = +b.dataset.k; box.querySelectorAll('[data-k]').forEach((x) => x.classList.toggle('on', x === b)); box.querySelector('.go-fb').innerHTML = `${k === f.best ? '<b style="color:#237a42">Oui !</b>' : '<b style="color:#b23b3b">Pas la meilleure.</b>'} ${esc(f.options[k][1])}${k !== f.best ? ' Essaie encore.' : ''}`; }); });
  const trUpd = () => [0, 1, 2, 3].forEach((e) => { const v = GO.grilleEntrainement.map((_, i) => +tr[i + '-' + e]).filter(Boolean); $('#trm' + e).textContent = v.length ? (v.reduce((x, y) => x + y, 0) / v.length).toFixed(1) + ' / 4' : ''; });
  $$('[data-tr]').forEach((sel) => sel.onchange = () => { tr[sel.dataset.tr] = sel.value; lsSet(kt, tr); trUpd(); }); trUpd();
  $$('.go-lv input').forEach((r) => r.onchange = () => { const i = +r.name.slice(2); auto[i] = +r.value; lsSet(key, auto); $$(`input[name=${r.name}]`).forEach((x) => x.parentElement.classList.toggle('on', x.checked)); upd(); });
  upd();
}

// Qualité des contenus : transparence et signalement d'erreur
const frDate = (d) => { try { return new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } };
// Date d'une matière = son chapitre modifié en dernier ; date du site = le plus récent de tous
const majMax = (ids) => ids.map((i) => META[i]?.maj).filter(Boolean).sort().pop();
const majMatiere = (s) => majMax(s.chapitres.map((c) => c.id).filter(Boolean));
const majSite = () => majMax(Object.keys(META));
function qualiteBlock(id) {
  const Q = { ...QUALITE.default, ...QUALITE[id], ...(META[id]?.maj ? { maj: META[id].maj } : {}) };
  return `<section class="qual small">
    <span>${Q.relu ? `${icon('check')} Relu par ${esc(Q.relu.par)} le ${frDate(Q.relu.le)}` : ''}${Q.relu ? ' · m' : 'M'}is à jour le ${frDate(Q.maj)}</span>
    <details class="qual-rep"><summary>${icon('target')} Signaler une erreur</summary>
      <form id="repf" novalidate><label class="field"><span>Où ?</span><input id="repw" maxlength="120" placeholder="Ex. : Quiz, question 3"></label>
      <label class="field"><span>Qu'est-ce qui ne va pas ?</span><textarea id="repm" maxlength="2000" rows="3" placeholder="L'erreur et, si tu peux, la bonne réponse."></textarea></label>
      <p class="err" id="reperr" role="alert"></p><button class="btn">Envoyer</button></form></details>
  </section>`;
}
// Erreurs et points périmés du manuel de l'élève
function errataBlock(sid) {
  const e = ERRATA[sid]; if (!e) return '';
  return `<details class="card orig errata" id="errata"><summary><b>${icon('warn')} À corriger dans ton livre</b> <span class="small muted">${esc(e.livre)}</span></summary>
    <ul>${e.faux.map(([o, l, j]) => `<li><b>${esc(o)}</b><br><span class="muted">Le livre :</span> ${esc(l)}<br><span class="er-ok">À retenir :</span> ${esc(j)}</li>`).join('')}</ul>
    ${e.depuis ? `<p style="margin:0 0 4px"><b>Ce qui a changé depuis l'impression</b></p><ul>${e.depuis.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    <p class="small muted">Ton livre reste utile : même un bon manuel contient des coquilles, et l'actualité avance plus vite que lui. Tu en trouves une autre ? Signale-la en bas d'un chapitre.</p></details>`;
}
function bindQualite(id, tab) {
  const f = $('#repf'); if (!f) return;
  f.onsubmit = async (e) => {
    e.preventDefault();
    const m = $('#repm').value.trim(), w = $('#repw').value.trim();
    if (m.length < 5) { $('#reperr').textContent = 'Décris l\'erreur en quelques mots.'; return; }
    try { await S.store.report({ chapter_id: id, rubrique: (w || tab).slice(0, 30), message: (w ? w + ' : ' : '') + m });
      if (S.store.mode !== 'supabase') { const txt = `DÉCLIC – erreur signalée\nChapitre : ${META[id]?.title || id}\nOù : ${w || tab}\n${m}`; f.closest('details').insertAdjacentHTML('beforeend', `<p class="small">Pour qu'elle arrive bien à l'équipe : <a class="btn small" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Envoyer par WhatsApp</a></p>`); f.reset(); $('#reperr').textContent = ''; return; }
      f.reset(); f.closest('details').open = false; $('#reperr').textContent = ''; toast('Merci ! Ton signalement a été envoyé à l\'équipe.'); }
    catch (err) { $('#reperr').textContent = err.message || 'Envoi impossible pour le moment.'; }
  };
}
{ const m = document.getElementById('majsite'); if (m) m.textContent = `Dernière mise à jour : ${frDate(majSite())}. `; }
function pageQualite() {
  main().innerHTML = `<section class="page-head"><h1>${icon('check')} À propos de DÉCLIC</h1><p class="lead">Un site de révision pour les collégiens et lycéens${AUTEUR ? `, créé par ${esc(AUTEUR)}` : ''}. Il est indépendant : ce n'est pas un service du ministère de l'Éducation nationale.</p><p class="small muted">Dernière mise à jour du site : ${frDate(majSite())} · Contenus prévus pour la session 2027 du bac</p></section>
  <div class="grid2">
    <section class="card"><h2>Notre méthode</h2><p>Chaque leçon part du programme officiel et des règles de l'examen. Quand nous avons un manuel ou un livre de révision, nous comparons. Tout est écrit avec nos mots et nos exemples : rien n'est recopié.</p><p>Les leçons, fiches et exercices sont préparés avec l'aide d'outils automatiques, puis vérifiés et corrigés. Cela ne veut pas dire que chaque leçon a été validée par un professeur : quand c'est le cas, c'est écrit en bas de la leçon. Les corrigés sont des propositions, pas la seule réponse possible.</p></section>
    <section class="card"><h2>Nos sources</h2><p>Bulletin officiel, Éduscol, Légifrance, Insee, Banque de France, ONU, et des livres cités avec leur éditeur, leur année et leurs pages. La page « Sources » en donne la liste.</p><p>Une loi ou un chiffre peut changer. Chaque matière et chaque leçon portent donc la date de leur dernière modification.</p><p><a href="#sources">Voir la liste des sources ›</a></p></section>
    <section class="card"><h2>Ton livre et le site</h2><p>Quand ton manuel contient une erreur ou une information dépassée, la page de la matière te le dit, avec le numéro de page et ce qu'il faut retenir.</p></section>
    <section class="card"><h2>Signaler une erreur</h2><p>Une erreur reste possible. En bas de chaque leçon, touche « Signaler une erreur », puis indique l'endroit et ce qui ne va pas. Nous corrigeons et nous changeons la date de mise à jour.</p></section>
  </div>`;
}
function pageSources() {
  main().innerHTML = `<section class="page-head"><h1>Sources</h1><p class="lead">Ce qui a servi à écrire Déclic.</p></section><div class="src-l">${SOURCES_OFFICIELLES.map((g) => `<section><h2>${esc(g.groupe)}</h2><ul>${g.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</div>`;
}

// Carte des liens entre chapitres d'une matière
function pageCarte(sid) {
  const s = SUBJECTS.find((x) => x.id === sid); if (!s || !s.chapitres.some((c) => c.prog?.liens)) return notFound();
  const themes = [...new Set(s.chapitres.map((c) => c.prog.theme))];
  main().innerHTML = `<nav class="crumb"><a href="#matieres">Matières</a> › <a href="#matiere-${s.id}">${esc(s.nom)}</a> › Carte des liens</nav>
  <section class="page-head"><h1>${icon('compass')} ${esc(s.nom)} : comment les chapitres se relient</h1><p class="lead">Touche un chapitre pour voir les chapitres à réviser avec lui. Les lignes montrent les liens proposés.</p></section>
  <div class="map" id="map" style="--c:${subjColor(s)}"><svg class="map-svg" id="msvg" aria-hidden="true"></svg>
    ${themes.map((th) => `<div class="map-col"><h3>${esc(th.replace(/^Thème \d · /, ''))}</h3>${s.chapitres.map((c, i) => c.prog.theme === th ? `<button class="map-n" data-n="${i + 1}"><span>${i + 1}</span>${esc(c.t)}</button>` : '').join('')}</div>`).join('')}
  </div>
  <div id="mapinfo" class="card map-info"><p class="muted">Aucun chapitre choisi.</p></div>`;
  const map = $('#map'), svg = $('#msvg'), nodes = {}; $$('.map-n').forEach((b) => nodes[b.dataset.n] = b);
  const pairs = []; s.chapitres.forEach((c, i) => (c.prog.liens || []).forEach(([k]) => { const a = i + 1; if (!pairs.some((p) => (p[0] === k && p[1] === a))) pairs.push([a, k]); }));
  let sel = 0;
  const draw = () => {
    const r = map.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
    svg.innerHTML = pairs.map(([a, b]) => { const A = nodes[a].getBoundingClientRect(), B = nodes[b].getBoundingClientRect(); const x1 = A.left + A.width / 2 - r.left, y1 = A.top + A.height / 2 - r.top, x2 = B.left + B.width / 2 - r.left, y2 = B.top + B.height / 2 - r.top; const on = sel && (a === sel || b === sel); return `<path d="M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}" class="${on ? 'on' : sel ? 'off' : ''}"/>`; }).join('');
  };
  const pick = (n) => {
    sel = n; const c = s.chapitres[n - 1], L = c.prog.liens || [];
    const back = s.chapitres.flatMap((o, i) => (o.prog.liens || []).filter(([k]) => k === n && !L.some(([x]) => x === i + 1)).map(([, why]) => [i + 1, why]));
    $$('.map-n').forEach((b) => { const k = +b.dataset.n; b.classList.toggle('sel', k === n); b.classList.toggle('rel', L.some(([x]) => x === k) || back.some(([x]) => x === k)); });
    $('#mapinfo').innerHTML = `<h3>Chapitre ${n} · ${esc(c.t)}</h3><ul class="links">${[...L, ...back].map(([k, why]) => `<li><a href="${chapLink(s, k)}">Ch. ${k} · ${esc(s.chapitres[k - 1].t)}</a><span class="muted small">${esc(why)}</span></li>`).join('')}</ul><a class="btn" href="${chapLink(s, n)}">Ouvrir le chapitre ${n}</a>`;
    draw();
  };
  $$('.map-n').forEach((b) => b.onclick = () => pick(+b.dataset.n));
  const ro = new ResizeObserver(draw); ro.observe(map); TIMERS.push(setTimeout(draw, 50));
}

// ---------------------------------------------------------------------
// Chapitre
// ---------------------------------------------------------------------
// Les rubriques sont rangées en trois étapes
const STEPS = [
  ['Comprendre', 'book', ['essentiel', 'cours', 'schema', 'videos']],
  ['Mémoriser', 'brain', ['fiche', 'carte']],
  ['S\'entraîner', 'target', ['guide', 'quiz', 'oral', 'bac', 'methode', 'plus']],
];
const ORDER = STEPS.flatMap((x) => x[2]);
const hasTab = (id, t) => t === 'essentiel' ? !!ESSENTIEL[id] : t === 'guide' ? !!GUIDES[id] : t === 'plus' ? !!PLUS[id] : t === 'videos' ? !!CHAPTERS[id]?.videos?.length : true;
const nextTodo = (id) => ORDER.find((t) => RUBRIQUES.includes(t) && !done(id, t));
function nextChapter(id) {
  const s = subjectOf(id), k = s.chapitres.findIndex((x) => x.id === id);
  return s.chapitres.slice(k + 1).find((x) => x.id && META[x.id]);
}
function pageChapter(id, tab) {
  const c = CHAPTERS[id]; if (!c) return notFound();
  const s = subjectOf(id); tab = tab === 'defi' || tab === 'jeu' ? 'quiz' : TABS.includes(tab) && hasTab(id, tab) ? tab : ESSENTIEL[id] ? 'essentiel' : 'cours';
  const fav = S.fav.has(id), pi = s.chapitres.findIndex((x) => x.id === id && x.prog);
  const step = STEPS.findIndex((x) => x[2].includes(tab));
  const ORD = ORDER.filter((t) => hasTab(id, t)), todo = nextTodo(id), k = ORD.indexOf(tab), nxt = ORD[k + 1], prev = ORD[k - 1], nc = nextChapter(id);
  main().innerHTML = `<nav class="crumb"><a href="#matieres">Matières</a> › <a href="#matiere-${s.id}">${esc(s.nom)}</a> › ${esc(c.title)}</nav>
  <section class="chap-head ${['cours', 'essentiel'].includes(tab) ? '' : 'court'}">
    <h1>${esc(c.title)}</h1>
    <div class="ch-meta" id="chProg"></div>
    <div class="row-btns">${todo && todo !== tab ? `<a class="btn" href="#chapitre-${id}--${todo}">${icon('play')} ${done(id, 'cours') ? 'Continuer' : 'Commencer'} : ${RUB[todo][0]}</a>` : ''}
      <button class="btn ghost icon-only ${fav ? 'on' : ''}" id="favBtn" aria-pressed="${fav}" aria-label="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}">${icon('star')}</button>
      <details class="ch-info"><summary class="btn ghost small">${icon('compass')} Programme</summary><div class="card"><p class="small">${esc(c.programme)}</p>${pi >= 0 ? `<a href="#programme-${s.id}-${pi + 1}">Ce que je dois savoir, liens avec les autres chapitres, sujets d'annales →</a>` : ''}</div></details></div>
  </section>
  <div class="steps" role="tablist" aria-label="Étapes du chapitre">${STEPS.map(([n, ic, ts], i) => `<a role="tab" aria-selected="${i === step}" href="#chapitre-${id}--${ts.find((t) => hasTab(id, t))}" data-step="${i}"><span class="st-n">${i + 1}</span>${esc(n)}<small data-cnt="${i}"></small></a>`).join('')}</div>
  <div class="tabs" aria-label="Rubriques">${STEPS[step][2].filter((t) => hasTab(id, t)).map((t) => `<a href="#chapitre-${id}--${t}" aria-current="${t === tab ? 'page' : 'false'}" aria-selected="${t === tab}" class="${done(id, t) ? 'done' : ''}">${icon(RUB[t][1])}<span>${RUB[t][0]}</span></a>`).join('')}</div>
  <section id="panel" class="panel"></section>
  <nav class="next-bar" aria-label="Suite">${prev ? `<a class="btn ghost" href="#chapitre-${id}--${prev}">← ${RUB[prev][0]}</a>` : '<span></span>'}
    ${nxt ? `<a class="btn" href="#chapitre-${id}--${nxt}">${RUB[nxt][0]} →</a>` : nc ? `<a class="btn" href="#chapitre-${nc.id}">Chapitre suivant : ${esc(nc.t)} →</a>` : `<a class="btn" href="#matiere-${s.id}">Retour aux chapitres →</a>`}</nav>
  ${qualiteBlock(id)}`;
  refreshProgressUI(id);
  $('#favBtn').onclick = () => toggleFav(id);
  ({ essentiel: rEssentiel, guide: rGuide, cours: rCours, fiche: rFiche, carte: rCarte, schema: rSchema, quiz: rQuiz, oral: rOral, videos: rVideos, bac: rBac, methode: rMethode, plus: rPlus })[tab](c, $('#panel'));
  bindQualite(id, tab);
}
function refreshProgressUI(id) {
  const box = $('#chProg'); if (!box) return;
  const n = RUBRIQUES.filter((r) => done(id, r)).length;
  box.innerHTML = `<span class="small">${n ? `<b>${n} rubrique${n > 1 ? 's' : ''} vue${n > 1 ? 's' : ''}</b>` : 'Prends seulement ce dont tu as besoin'} · ${esc(META[id]?.duree || '')}</span>`;
  $$('.tabs a').forEach((a) => { const t = a.getAttribute('href').split('--')[1]; a.classList.toggle('done', !!done(id, t)); });
  $$('[data-cnt]').forEach((x) => { const ts = STEPS[+x.dataset.cnt][2].filter((t) => RUBRIQUES.includes(t)); const d = ts.filter((t) => done(id, t)).length; x.textContent = d === ts.length ? '✓' : `${d}/${ts.length}`; x.classList.toggle('ok', d === ts.length); });
}
async function toggleFav(id) {
  if (!S.user) { toast('Connecte-toi pour garder des favoris.', 'info'); return; }
  const on = !S.fav.has(id);
  try { await S.store.toggleFavorite(id, on); if (on) S.fav.add(id); else S.fav.delete(id); const b = $('#favBtn'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Retirer des favoris' : 'Ajouter aux favoris'); toast(on ? 'Ajouté à tes favoris.' : 'Retiré de tes favoris.', 'success'); }
  catch (e) { toast(e.message, 'error'); }
}

// L'essentiel pour le bac : bases, méthodes-recettes, exemple pas à pas, autre façon de faire, exercice
function rEssentiel(c, el) {
  const E = ESSENTIEL[c.id];
  const qHtml = (q, k) => `<div class="es-q" data-k="${k}"><p><b>${esc(q.q)}</b></p>${q.o ? `<div class="es-opts">${q.o.map((o, i) => `<button class="btn ghost small" data-i="${i}">${esc(o)}</button>`).join('')}</div>` : `<div class="row-btns"><input type="text" inputmode="decimal" class="es-in" size="8" aria-label="Ta réponse"><button class="btn small" data-num>Vérifier</button></div>`}<div class="es-fb" aria-live="polite"></div></div>`;
  const Q = [];
  const reg = (q) => { Q.push(q); return Q.length - 1; };
  el.innerHTML = `<div class="es">
  <p class="lead">${esc(E.intro)} Fais-les dans l'ordre. Le cours complet reste dans « Cours expliqué » si tu veux aller plus loin.</p>
  <section class="card es-pre"><h2>${icon('check')} Avant de commencer : vérifie tes bases de 1re</h2><p class="small muted">Si tu te trompes, lis le rappel : c'est souvent là que se cache le blocage.</p>${E.prerequis.map((q) => qHtml(q, reg({ ...q, pre: true }))).join('')}</section>
  ${E.methodes.map((m, i) => `<section class="card es-m"><h2><span class="es-n">${i + 1}</span> ${esc(m.titre)}</h2>
    <p class="es-quand"><b>Quand ?</b> ${esc(m.quand)}</p>
    <ol class="es-steps">${m.etapes.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
    <div class="es-ex"><p><b>Exemple corrigé.</b> ${esc(m.exemple.enonce)}</p><ol class="es-sol">${m.exemple.solution.map((s, j) => `<li ${j ? 'hidden' : ''}>${esc(s)}</li>`).join('')}</ol><button class="btn ghost small" data-next>Étape suivante</button></div>
    <details class="es-autre"><summary><b>${icon('melange')} Autre façon de faire</b> (ton prof ou ton cours de soutien fait peut-être comme ça)</summary><p>${esc(m.autre)}</p></details>
    <div class="es-atoi"><p class="pill">${icon('pen')} À toi</p>${qHtml(m.atoi, reg(m.atoi))}</div></section>`).join('')}
  <p class="small muted">Ton professeur, ton manuel ou ton cours de soutien n'utilisent pas toujours la même méthode : c'est normal. Au bac, toute méthode correcte et bien justifiée rapporte les points. Garde celle que tu comprends le mieux.</p></div>`;
  $$('[data-next]', el).forEach((b) => b.onclick = () => { const h = b.previousElementSibling.querySelector('li[hidden]'); if (h) h.hidden = false; if (!b.previousElementSibling.querySelector('li[hidden]')) b.remove(); });
  const note = suivre(c, 'essentiel'), vus = new Map();
  const fb = (box, ok, q, rep) => { const k = +box.dataset.k, v = vus.get(k) || { n: q.pre ? 'Base de 1re' : 'Méthode', q: q.q.slice(0, 140), ok: false, fx: [] }; v.ok = ok; if (!ok) v.fx = [...v.fx, String(rep).slice(0, 60)].slice(-4); vus.set(k, v); const V = [...vus.values()]; note(V.filter((x) => x.ok).length, Q.length, vus.size === Q.length, V);
    box.querySelector('.es-fb').innerHTML = `<p class="${ok ? 'ok' : 'ko'}">${ok ? icon('check') + ' Bravo !' : icon('x') + ' Pas tout à fait.'} ${esc(q.e)}</p>${!ok && q.rappel ? `<p class="es-rappel">${icon('epingle')} <b>Rappel :</b> ${esc(q.rappel)}</p>` : ''}`; };
  $$('.es-q', el).forEach((box) => { const q = Q[+box.dataset.k];
    box.querySelectorAll('[data-i]').forEach((b) => b.onclick = () => { box.querySelectorAll('[data-i]').forEach((x) => x.disabled = true); b.classList.add(+b.dataset.i === q.a ? 'on' : 'ko'); fb(box, +b.dataset.i === q.a, q, q.o[+b.dataset.i]); });
    const nb = box.querySelector('[data-num]'); if (nb) nb.onclick = () => { const v = parseFloat(box.querySelector('.es-in').value.replace(',', '.').replace('−', '-')); fb(box, Math.abs(v - q.rep) <= (q.tol || 0.01), q, box.querySelector('.es-in').value); };
  });
}
// Exercice guidé type bac : question par question, indices payants, rédaction modèle, score
function rGuide(c, el, k = 0) {
  const all = GUIDES[c.id] || GUIDES_PHILO[c.id] || GUIDES_FR[c.id], G = all[k], key = `guide-${c.id}-${k}`;
  const st = G.questions.map(() => ({ ind: 0, err: 0, ok: false, vu: false, fx: [] })), note = suivre(c, 'guide', k);
  const meil = S.user ? meilleurGuide(c.id, k) : parseFloat(String(lsGet(key, '-1')).replace(',', '.'));
  let t0 = null, timer = null;
  setTimeout(() => $$('blockquote', el).forEach((q, i) => { q.id = `txt-${c.id}-${k}-${i}`; q.insertAdjacentHTML('beforebegin', `<p class="noprint"><button class="listen lu-t" data-lire="fr" data-cible="${q.id}" aria-label="Écouter le texte">${icon('son')}</button> <span class="small muted">Écouter le texte</span></p>`); }));
  const pts = (q, s) => s.ok && !s.vu ? q.points * [1, 0.75, 0.5][s.ind] * (q.verif.o ? Math.max(0, 1 - s.err / (q.verif.o.length - 1)) : 1) : 0;
  const total = () => G.questions.reduce((a, q, i) => a + pts(q, st[i]), 0);
  el.innerHTML = `<div class="gd">
  ${all.length > 1 ? `<div class="row-btns">${all.map((g, i) => `<button class="btn small ${i === k ? '' : 'ghost'}" data-ex="${i}">Exercice ${i + 1}</button>`).join('')}</div>` : ''}
  <section class="card"><h2>${esc(G.titre)}</h2><p class="small muted">${icon('clock')} ${G.duree} min · ${G.points} points${G.philo || G.redige ? ' d\'entraînement' : ' (comme au bac)'} · meilleur score : <b id="gdBest">${meil >= 0 ? String(meil).replace('.', ',') : '—'}</b></p>
  ${G.source ? `<p class="small muted">${esc(G.source)}</p>` : ''}${G.enonce}<p class="small"><b>Notions en jeu :</b> ${G.notions.map(esc).join(' · ')}</p>
  <p class="small">Mode d'emploi : ${(G.philo || G.redige) && G.questions.some((q) => q.verif.o) ? 'écris d\'abord ta réponse au brouillon, puis choisis ou tape ton résultat.' : 'cherche chaque question sur ton brouillon, tape ton résultat.'} Un indice enlève 25 % des points de la question, deux indices 50 %, voir la correction 100 %. ${G.questions.some((q) => q.verif.o) ? 'Dans les questions à choix, une mauvaise réponse coûte aussi des points. ' : ''}Puis compare ta rédaction avec le modèle.</p>
  <div class="row-btns"><button class="btn" id="gdGo">▶ Lancer le chrono</button><span id="gdChrono" class="pill">0:00</span><span class="pill">Score : <b id="gdScore">0</b> / ${G.points}</span></div></section>
  ${G.questions.map((q, i) => `<section class="card gd-q" data-i="${i}"><h3>Question ${i + 1} <small class="muted">· ${q.points} pt · ≈ ${q.temps} min</small></h3><p>${q.q}</p>
    ${q.verif.type === 'qcm' ? `<div class="es-opts">${q.verif.o.map((o, j) => [o, j]).sort(() => (q.verif.o.length > 2 ? Math.random() - .5 : 0)).map(([o, j]) => `<button class="btn ghost small" data-o="${j}">${esc(o)}</button>`).join('')}</div>` : `<div class="row-btns"><input type="text" inputmode="decimal" class="es-in" aria-label="Ton résultat"><button class="btn ghost small" data-sgn aria-label="Changer le signe">±</button><button class="btn small" data-chk>Vérifier</button></div>`}
    <div class="gd-fb" aria-live="polite"></div>
    <div class="row-btns"><button class="btn ghost small" data-ind>${icon('idee')} Indice</button><button class="btn ghost small" data-sol>Voir la rédaction modèle</button></div>
    <div class="gd-ind"></div><div class="gd-sol" hidden><p class="small"><b>${icon('pen')} Rédaction modèle</b></p><div class="gd-red">${q.redaction}</div>${q.piege ? `<p class="es-rappel">${icon('warn')} <b>Piège :</b> ${esc(q.piege)}</p>` : ''}</div></section>`).join('')}
  <section class="card" id="gdFin" hidden></section>
  ${VRAIS_SUJETS[c.id] ? `<section class="card"><h2>${icon('pen')} De vrais sujets de bac sur ce thème</h2><ul>${VRAIS_SUJETS[c.id].map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p class="small">Cherche la date dans les <a href="https://www.apmep.fr/Annales-Terminale-Generale" target="_blank" rel="noopener">annales de l'APMEP</a> : énoncés et corrigés gratuits.</p></section>` : ''}</div>`;
  $$('[data-ex]', el).forEach((b) => b.onclick = () => rGuide(c, el, +b.dataset.ex));
  const trace = () => note(Math.round(total() * 100) / 100, G.points, st.every((x) => x.ok || x.vu), G.questions.map((q, i) => ({ n: 'Question ' + (i + 1), q: strip(q.q).slice(0, 140), ok: st[i].ok && !st[i].vu, vu: st[i].vu, ind: st[i].ind, fx: st[i].fx.slice(-4) })).filter((d) => d.ok || d.vu || d.ind || d.fx.length));
  const upd = () => {
    trace();
    const s = Math.round(total() * 100) / 100; $('#gdScore', el).textContent = String(s).replace('.', ',');
    if (st.every((x) => x.ok || x.vu)) {
      clearInterval(timer); const best = Math.max(0, meil || 0);
      if (s > best) { lsSet(key, String(s).replace('.', ',')); $('#gdBest', el).textContent = String(s).replace('.', ','); }
      const f = $('#gdFin', el); f.hidden = false;
      f.innerHTML = `<h2>Bilan : ${String(s).replace('.', ',')} / ${G.points}</h2><p>${s >= G.points * 0.8 ? G.redige ? 'Très bien : tu maîtrises ces notions.' : 'Très bien : tu es prêt pour ce type d\'exercice au bac.' : s >= G.points / 2 ? 'Bon début. Refais l\'exercice dans quelques jours sans indice.' : G.redige ? 'Relis le cours, puis recommence.' : G.philo ? 'Relis la méthode et les notions, puis recommence.' : 'Revois « L\'essentiel bac » de ce chapitre, puis recommence : la 2e fois va beaucoup plus vite.'}</p>${G.fin ? `<p>${esc(G.fin)}</p>` : G.philo ? '<p>Maintenant, rédige l\'introduction complète sur ta copie, puis relis la langue : c\'est là que se joue la moyenne.</p>' : '<p class="small">Pour t\'entraîner sur de vrais sujets : <a href="https://www.apmep.fr/Annales-Terminale-Generale" target="_blank" rel="noopener">annales corrigées de l\'APMEP</a>.</p>'}`;
    }
  };
  $('#gdGo', el).onclick = () => { if (timer) return; t0 = Date.now(); timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); const ch = $('#gdChrono', el); if (!ch) return clearInterval(timer); ch.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}${s > G.duree * 60 ? ', temps dépassé' : ''}`; }, 1000); };
  $$('.gd-q', el).forEach((box) => {
    const i = +box.dataset.i, q = G.questions[i], s = st[i], fb = $('.gd-fb', box);
    const good = () => { s.ok = true; fb.innerHTML = `<p class="ok">${icon('check')} Juste ! ${s.vu ? '' : `(+${String(pts(q, s)).replace('.', ',')} pt)`} Compare maintenant ta rédaction avec le modèle.</p>`; $('.gd-sol', box).hidden = false; box.querySelectorAll('input,[data-o],[data-chk],[data-ind]').forEach((x) => x.disabled = true); upd(); };
    const bad = (rep) => { s.fx.push(String(rep).slice(0, 60)); trace(); fb.innerHTML = `<p class="ko">${icon('x')} Ce n'est pas ça. ${G.philo || G.redige ? 'Relis la question' : 'Vérifie ton calcul'} ou prends un indice.</p>`; };
    box.querySelectorAll('[data-o]').forEach((b) => b.onclick = () => { if (+b.dataset.o === q.verif.a) { b.classList.add('on'); good(); } else { b.classList.add('ko'); b.disabled = true; s.err++; bad(q.verif.o[+b.dataset.o]); } });
    const sg = $('[data-sgn]', box); if (sg) sg.onclick = () => { const i = $('.es-in', box); if (!i.disabled) i.value = /^[-−]/.test(i.value) ? i.value.slice(1) : '-' + i.value; };
    const chk = $('[data-chk]', box); if (chk) chk.onclick = () => {
      const raw = $('.es-in', box).value.trim().replace(/\s/g, '').replace(/,/g, '.').replace(/−/g, '-');
      const m = raw.match(/^(-?\d*\.?\d+)\/(\d*\.?\d+)$/); const val = m ? parseFloat(m[1]) / parseFloat(m[2]) : parseFloat(raw);
      if (!isNaN(val) && Math.abs(val - q.verif.rep) <= q.verif.tol) good(); else if (raw) bad($('.es-in', box).value.trim());
    };
    $('[data-ind]', box).onclick = () => { if (s.ind >= q.indices.length) return; $('.gd-ind', box).insertAdjacentHTML('beforeend', `<p class="es-rappel">${icon('idee')} ${esc(q.indices[s.ind])}</p>`); s.ind++; trace(); if (s.ind >= q.indices.length) $('[data-ind]', box).disabled = true; };
    $('[data-sol]', box).onclick = () => { if (!s.ok) { s.vu = true; fb.innerHTML = '<p class="small muted">Correction affichée : 0 point pour cette question. Lis-la, puis refais la question seul(e) sur ton brouillon.</p>'; box.querySelectorAll('input,[data-o],[data-chk],[data-ind]').forEach((x) => x.disabled = true); } $('.gd-sol', box).hidden = false; upd(); };
  });
}
function rCours(c, el) {
  const R = RICHE[c.id], complet = lsGet('lecon', 'c') !== 'e';
  el.innerHTML = `${c.detail ? `<div class="lon noprint" role="group" aria-label="Longueur de la leçon"><button data-lon="e" aria-pressed="${!complet}">Essentiel</button><button data-lon="c" aria-pressed="${complet}">Complet</button></div>` : ''}${R ? `<div class="lp-bar noprint"><span>Imprimer la leçon, marge pour écrire :</span>${[['g', 'à gauche'], ['d', 'à droite'], ['0', 'sans marge']].map(([k, t]) => `<button class="btn ghost small" data-lp="${k}">${t}</button>`).join('')}</div>` : ''}<div class="why">${c.intro}</div>
  ${R ? friseHtml(R.frise) : ''}${CAS[c.id] ? casHtml(CAS[c.id]) : ''}
  <div class="toc">${c.sections.map((s, i) => `<a href="#s${i}" data-s="${i}">${i + 1}. ${esc(s.t)}</a>`).join('')}</div>
  ${c.sections.map((s, i) => `<article class="lesson" id="s${i}"><h2><span class="num">${i + 1}</span>${esc(s.t)}<button class="listen" data-lire="fr" aria-label="Écouter cette partie" title="Écouter">${icon('son')}</button></h2>${s.html}${c.detail?.[i] ? `<details class="det"${complet ? ' open' : ''}><summary>En détail</summary><div>${c.detail[i]}</div></details>` : ''}
    <details class="alt"><summary>${icon('sparkle')} Autrement dit</summary><p>${esc(s.autrement)}</p></details></article>`).join('')}
  ${(EXPERIENCES[c.id] || []).map((x) => `<aside class="xp card"><h2>${icon('flask')} À tester toi-même : ${esc(x.titre)}</h2><p><span class="pill">${x.ou === 'maison' ? 'À la maison, avec un adulte' : 'En classe, avec ton professeur'}</span></p>
    <p><b>Matériel :</b> ${esc(x.materiel)}</p><ol>${x.etapes.map((e) => `<li>${esc(e)}</li>`).join('')}</ol>
    <details><summary><b>Ce que tu vas observer, et pourquoi</b></summary><p>${esc(x.observe)}</p><p>${esc(x.explication)}</p></details>
    <p class="small xp-sec">${icon('warn')} ${esc(x.securite)}</p></aside>`).join('')}
  ${/€|euros/.test(JSON.stringify([c.sections, c.bac, c.quiz])) ? `<p class="small muted euro">${icon('euro')} <b>Pourquoi en euros ?</b> Parce que les sujets d'examen sont en euros. Repère simple : <b>1 € = 5 000 Ar</b>. Multiplie par 5 000 pour passer en ariary, divise par 5 000 pour revenir en euros. Exemple : 20 € = 100 000 Ar. Le vrai taux change chaque jour.</p>` : ''}
  ${c.chezNous ? `<aside class="chez"><h2>${icon('globe')} Et chez nous ?</h2><p>${c.chezNous}</p></aside>` : ''}
  ${c.livreLigne ? `<aside class="card"><p><b>${icon('book')} Un manuel conforme au programme, à lire en ligne</b><br>${esc(c.livreLigne[0])}, page ${c.livreLigne[1]}. <a href="${esc(c.livreLigne[2])}" target="_blank" rel="noopener">Ouvrir le manuel ↗</a></p></aside>` : ''}
  ${PLUS[c.id] ? `<a class="card cta lav" href="#chapitre-${c.id}--plus" style="margin-top:14px">${icon('eye')}<div><b>Déclic + : ${esc(PLUS[c.id].cu[0])}</b><span>Une histoire vraie, deux défis de cinq minutes et des idées d'études.</span></div></a>` : ''}
  ${R ? lexiqueHtml(R.lexique, R.expressions) : `<section class="card defs"><h2>${icon('book')} Les définitions à connaître</h2><dl>${c.defs.map((d) => `<div><dt>${esc(d[0])}</dt><dd>${d[1]}</dd></div>`).join('')}</dl></section>`}
  ${c.english ? `<aside class="card etlv-box"><h2>In English</h2><p class="small muted">Les mots clés du chapitre, utiles aussi pour l'ETLV.</p><p class="etlv-mots">${c.english.map(([e, f]) => `<span><b lang="en">${esc(e)}</b> = ${esc(f)}</span>`).join('')}</p></aside>` : ''}
  ${ETLV_CHAPITRES[c.id] ? `<aside class="card etlv-box"><h2>En anglais (ETLV)</h2><p class="etlv-mots">${ETLV_CHAPITRES[c.id].mots.map(([e, f]) => `<span><b lang="en">${esc(e)}</b> = ${esc(f)}</span>`).join('')}</p>
    <p class="small"><b>Pour l'oral d'ETLV :</b> ${ETLV_CHAPITRES[c.id].axes.map((n) => { const A = ETLV.annees['1re'].find((x) => x.n === n), L = LECONS_1RE[n]; return `<a class="pill small" href="#etlv--1re-${n}">${esc(A.fr)}${L ? ' · ' + esc(L.org) : ''}</a>`; }).join(' ')}</p></aside>` : ''}
  <div class="end-row"><button class="btn big ${done(c.id, 'cours') ? 'ghost' : ''}" id="understood">${icon('check')} ${done(c.id, 'cours') ? 'Cours terminé' : 'J\'ai compris ce cours'}</button></div>`;
  $$('[data-lon]', el).forEach((b) => b.onclick = () => { lsSet('lecon', b.dataset.lon); $$('[data-lon]', el).forEach((x) => x.setAttribute('aria-pressed', x === b)); $$('.det', el).forEach((d) => { d.open = b.dataset.lon === 'c'; }); });
  if (CAS[c.id]) swipeInit($('.gls', el), CAS[c.id].swipe);
  if (R) { friseInit(el); $$('[data-lp]', el).forEach((b) => b.onclick = () => { $('.lp', el)?.remove(); const s = subjectOf(c.id), n = s.chapitres.findIndex((x) => x.id === c.id) + 1; el.insertAdjacentHTML('beforeend', feuille({ mat: s.id, code: codeDe(s, `C${String(n).padStart(2, '0')}-L${b.dataset.lp === '0' ? '' : b.dataset.lp}`), ou: [classeDe(s), abrege(s.id), `${themeDe(c, s)}, chap. ${n}`], titre: c.title, extra: `lp lp-${b.dataset.lp}`, corps: leconPrint(c, R, b.dataset.lp) })); imprimer(); }); }
  $$('.toc a').forEach((a) => a.onclick = (e) => { e.preventDefault(); $('#s' + a.dataset.s).scrollIntoView({ behavior: 'smooth' }); });
  if (S.scrollTo != null) { const k = S.scrollTo; S.scrollTo = null; setTimeout(() => { const t = $('#s' + k); if (t) { t.scrollIntoView({ block: 'start' }); t.classList.add('flash-sec'); } }, 60); }
  $('#understood').onclick = () => { markDone(c.id, 'cours'); $('#understood').classList.add('ghost'); $('#understood').innerHTML = icon('check') + ' Cours terminé'; toast('Cours validé : +10 XP', 'success'); };
}

const classeDe = (s) => voieDe(s).court;
const boutonsFiche = (extra = '') => `<div class="row-btns noprint fi-btns"><button class="btn" id="pr">${icon('file')} Imprimer ou enregistrer en PDF</button>${extra}</div>`;
function rFiche(c, el) {
  const s = subjectOf(c.id), F = c.fiche, R = RICHE[c.id], fc = `<section class="noprint" style="margin-top:34px"><h2>Flashcards : révision espacée</h2><div id="fc"></div></section>`;
  const autres = `${filDe(c) ? `<a class="btn ghost" href="#fiche-${c.id}--schema">Le schéma</a>` : ''}<a class="btn ghost" href="#fiche-${c.id}--mots">Tous les mots</a>`;
  if (R) {
    const n = s.chapitres.findIndex((x) => x.id === c.id) + 1;
    el.innerHTML = `${boutonsFiche(`<button class="btn ghost" id="frC" aria-pressed="false">Cacher pour me tester</button>${autres}<span class="small muted" id="frN" aria-live="polite"></span>`)}
    ${feuille({ mat: s.id, code: codeDe(s, `C${String(n).padStart(2, '0')}`), ou: [classeDe(s), abrege(s.id), `${themeDe(c, s)}, chap. ${n}`], titre: c.title, extra: 'fr2', corps: ficheR(R.fiche) })}${fc}`;
    ficheRInit(el);
  } else el.innerHTML = `${boutonsFiche(`${autres}<button class="btn ghost" id="cp">Copier le texte</button>`)}${ficheHtml(c, s, classeDe(s))}${fc}`;
  markDone(c.id, 'fiche'); $('#pr').onclick = imprimer;
  if ($('#cp')) $('#cp').onclick = async () => { try { await navigator.clipboard.writeText([c.title, '', 'En une phrase : ' + F.retenir, '', 'Idées clés :', ...F.essentiel.map((x) => '- ' + strip(x)), '', 'Vocabulaire :', ...c.defs.map(([t, d]) => `${t} : ${strip(d)}`), '', 'Pièges :', ...F.pieges.map((x) => '- ' + x)].join('\n')); toast('Fiche copiée.', 'success'); } catch (e) { toast('Copie impossible : sélectionne le texte à la main.', 'error'); } };
  flashcards($('#fc'), c.defs, c.id);
}
// Flashcards en révision espacée (boîtes de Leitner) : lendemain, 3 jours, 1 semaine, 1 mois
const FC_DAYS = [0, 1, 3, 7, 30], DAY = 864e5;
const fcKey = () => 'fc-' + (S.user?.id || 'anon');
function fcDue() { const st = lsGet(fcKey(), {}) || {}, now = Date.now(), by = {}; Object.entries(st).forEach(([k, v]) => { if (v.n <= now) { const c = k.split('|')[0]; by[c] = (by[c] || 0) + 1; } }); return by; }
function flashcards(el, defs, cid) {
  const st = lsGet(fcKey(), {}) || {}, K = (d) => cid + '|' + d[0], now = Date.now();
  const due = defs.filter((d) => !st[K(d)] || st[K(d)].n <= now);
  const maitr = () => defs.filter((d) => (st[K(d)]?.b || 0) >= 4).length;
  let deck = [...due].sort((x, y) => (st[K(x)] ? 0 : 1) - (st[K(y)] ? 0 : 1)), flip = false, done = 0;
  const save = () => lsSet(fcKey(), st);
  const nextDate = () => { const n = Math.min(...defs.map((d) => st[K(d)]?.n || now)); return n > now ? dateFr(new Date(n).toISOString()) : "aujourd'hui"; };
  const head = () => `<p class="small"><b>${maitr()} / ${defs.length}</b> cartes maîtrisées · révision espacée : une carte sue revient le lendemain, puis après 3 jours, une semaine, un mois.</p>
    <div class="fc-boxes">${[0, 1, 2, 3, 4].map((b) => `<span title="Boîte ${b}">${b === 0 ? 'À apprendre' : b === 4 ? '1 mois' : ['', '1 jour', '3 jours', '1 sem.'][b]} <b>${defs.filter((d) => (st[K(d)]?.b || 0) === b).length}</b></span>`).join('')}</div>`;
  const draw = () => {
    if (!deck.length) {
      el.innerHTML = `${head()}<div class="end card"><p><b>${done ? 'Bravo, révision terminée pour aujourd\'hui !' : 'Rien à revoir aujourd\'hui.'}</b> Prochaine révision : ${nextDate()}.</p><button class="btn ghost" id="re">Réviser quand même toutes les cartes</button></div>`;
      $('#re', el).onclick = () => { deck = defs.slice(); flip = false; draw(); }; return;
    }
    const d = deck[0], b = st[K(d)]?.b || 0;
    el.innerHTML = `${head()}<p class="muted small">${deck.length} carte${deck.length > 1 ? 's' : ''} à revoir aujourd'hui</p>
    <button class="flash ${flip ? 'on' : ''}" id="card" aria-live="polite">${flip ? `<span class="small muted">${esc(d[0])}</span><span>${d[1]}</span>` : `<b>${esc(d[0])}</b><span class="small muted">Dis la réponse dans ta tête, puis touche pour retourner</span>`}</button>
    <div class="row-btns center">${flip ? `<button class="btn ghost" id="again">Je ne savais pas</button><button class="btn" id="ok">Je savais${b < 4 ? ` · revient dans ${['1 jour', '3 jours', '1 semaine', '1 mois'][b]}` : ''}</button>` : '<button class="btn" id="turn">Retourner</button>'}</div>`;
    const t = () => { flip = !flip; draw(); };
    $('#card', el).onclick = t; if ($('#turn', el)) $('#turn', el).onclick = t;
    if (flip) {
      $('#ok', el).onclick = () => { const nb = Math.min(4, b + 1); st[K(d)] = { b: nb, n: Date.now() + FC_DAYS[nb] * DAY - 3 * 36e5 }; save(); deck.shift(); done++; flip = false; draw(); };
      $('#again', el).onclick = () => { st[K(d)] = { b: 0, n: Date.now() }; save(); deck.push(deck.shift()); flip = false; draw(); };
    }
  };
  draw();
}

function rCarte(c, el) { carteMentale(el, c); markDone(c.id, 'carte'); }

// Un objet à la fois, chacun à la taille de l'écran : on passe de l'un à l'autre avec les pastilles
function rSchema(c, el) {
  const jeu = c.game && c.game.kind !== 'classify', O = [
    ...(c.interactifs || []).map((x) => [x.titre, x.consigne, (d) => INTERACTIFS[x.kind](d, x)]),
    [c.schema.titre, c.schema.consigne, (d) => SCHEMAS[c.schema.kind](d, c, () => markDone(c.id, 'schema'))],
    ...(jeu ? [[c.game.titre, '', (d) => GAMES[c.game.kind](d, c, () => {})]] : [])];
  const OT = OUTILS_CHAPITRE[c.id]; let k = 0;
  el.innerHTML = `<div id="obP"></div><section class="ob"><h2></h2><p class="muted"></p><div id="obD"></div></section>${OT ? `<details class="ix-tools card"><summary><b>S'entraîner comme en TP sur un vrai logiciel</b><span class="small muted"> · facultatif</span></summary>
    <div class="tools">${OT.map(([q, d]) => { const L = LOGICIELS[q]; return `<div class="card tool"><b>${esc(L.nom)}</b><span class="small muted">${esc(L.role)}</span><p><b>Activité :</b> ${esc(d)}</p><details><summary class="small">Comment faire ?</summary><ol class="small">${L.etapes.map((e) => `<li>${esc(e)}</li>`).join('')}</ol></details><a class="btn ghost small" href="${esc(L.url)}" target="_blank" rel="noopener">Ouvrir ${esc(L.nom)} ↗</a></div>`; }).join('')}</div>
    <p class="small"><a href="#outils">Tous les logiciels et sites utiles, par matière →</a></p></details>` : ''}`;
  const montre = () => {
    const [t, q, f] = O[k], vieux = $('#obD', el), d = vieux.cloneNode(false); vieux.replaceWith(d);
    $('#obP', el).innerHTML = O.length > 4 ? `<div class="ob-s"><button type="button" class="btn ghost" data-ob="${(k + O.length - 1) % O.length}" aria-label="Objet précédent">←</button><select aria-label="Choisir un objet">${O.map((o, i) => `<option value="${i}" ${i === k ? 'selected' : ''}>${i + 1}. ${esc(o[0])}</option>`).join('')}</select><button type="button" class="btn ghost" data-ob="${(k + 1) % O.length}" aria-label="Objet suivant">→</button><span class="muted">${k + 1} sur ${O.length}</span></div>` : O.length > 1 ? pastilles(O.map((o, i) => [i, o[0]]), k, 'ob') : ''; const sel = $('.ob-s select', el); if (sel) sel.onchange = () => { k = +sel.value; montre(); };
    $('.ob h2', el).textContent = t; $('.ob h2', el).className = O.length > 1 ? 'sr' : ''; $('.ob>p', el).textContent = q || '';
    f(d); ajuster(d); $$('[data-ob]', el).forEach((b) => b.onclick = () => { const x = b.textContent; k = +b.dataset.ob; montre(); $$('[data-ob]', el).find((y) => y.textContent === x)?.focus({ preventScroll: true }); });
  };
  montre();
}
// Figure à la taille de l'écran : la hauteur commande la largeur (les coordonnées de la souris restent justes)
function ajuster(d) {
  $$('svg,canvas', d).forEach((x) => { const v = x.viewBox?.baseVal, w = v?.width || +x.getAttribute('width'), h = v?.height || +x.getAttribute('height'); if (w > 200 && h > 90) { x.style.maxWidth = `calc(${x.closest('.ix-leg') ? 'clamp(390px,calc(100vh - 300px),560px)' : 'clamp(230px,calc(100vh - 400px),460px)'}*${(w / h).toFixed(3)})`; x.style.marginInline = 'auto'; x.style.display = 'block'; } });
}


// ---------------------------------------------------------------------
// Quiz : une banque de questions par chapitre (questions du quiz, banque
// supplémentaire, exemples à classer), un chemin de progression, chrono en option.
// ---------------------------------------------------------------------
const SHAPES = [['A', 'd-a'], ['B', 'd-b'], ['C', 'd-c'], ['D', 'd-d'], ['E', 'd-e']];
const canSpeak = () => { try { return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function'; } catch (e) { return false; } };
// Lecture à voix haute : meilleure voix française disponible, phrase par phrase pour garder l'intonation
const VOICE_PREF = /premium|enhanced|améliorée|natural|neural|online|google|amélie|audrey|aurélie|marie|thomas|denise|henri|eloise|vivienne|remy|daniel/i;
const frVoices = () => { try { return speechSynthesis.getVoices().filter((v) => /^fr/i.test(v.lang)); } catch (e) { return []; } };
function bestVoice() {
  const V = frVoices(), want = lsGet('voix-nom', '');
  if (want) { const w = V.find((v) => v.name === want); if (w) return w; }
  const score = (v) => (/premium|enhanced|améliorée|natural|neural/i.test(v.name) ? 10 : 0) + (/online|google/i.test(v.name) ? 6 : 0) + (VOICE_PREF.test(v.name) ? 3 : 0) + (/fr-FR/i.test(v.lang) ? 2 : 0) + (v.localService ? 0 : 1) - (/compact|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|jacques/i.test(v.name) ? 8 : 0);
  return V.sort((x, y) => score(y) - score(x))[0] || null;
}
try { if (canSpeak()) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; } } catch (e) { /* rien */ }
// Lecture en anglais (ETLV)
const voixDe = (lang) => { if (lang === 'fr') return bestVoice(); try { const loc = lang === 'en' ? 'en-GB' : 'es-ES', V = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang)); return V.find((x) => x.lang.replace('_', '-') === loc && /natural|premium|enhanced|google/i.test(x.name)) || V.find((x) => x.lang.replace('_', '-') === loc) || V[0] || null; } catch (e) { return null; } };
brancherLecture(voixDe);
function speakEn(txt, lg = 'en', loc = 'en-GB') {
  if (!canSpeak()) return;
  try {
    speechSynthesis.cancel();
    const V = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lg)), v = V.find((x) => x.lang.replace('_', '-') === loc && /natural|premium|enhanced|google/i.test(x.name)) || V.find((x) => x.lang.replace('_', '-') === loc) || V[0];
    const u = new SpeechSynthesisUtterance(String(txt)); u.lang = v?.lang || loc; if (v) u.voice = v; u.rate = 0.9; speechSynthesis.speak(u);
  } catch (e) { /* lecture indisponible */ }
}
function speak(txt) {
  if (!canSpeak()) return;
  try {
    speechSynthesis.cancel();
    const v = bestVoice(), rate = +lsGet('voix-vitesse', 0.95) || 0.95;
    const parts = String(txt).replace(/\s+/g, ' ').match(/[^.!?;:]+[.!?;:]*/g) || [txt];
    parts.map((p) => p.trim()).filter(Boolean).forEach((p) => { const u = new SpeechSynthesisUtterance(p); u.lang = v?.lang || 'fr-FR'; if (v) u.voice = v; u.rate = rate; u.pitch = 1; speechSynthesis.speak(u); });
  } catch (e) { /* lecture indisponible */ }
}
function voicePanel() {
  const V = canSpeak() ? frVoices() : [];
  return `<section class="card"><h2>Voix de lecture</h2>
    <label class="field"><span>Pendant la lecture, colorer</span><select id="vxS">${[['phrase', 'la phrase (le plus reposant)'], ['mot', 'la phrase et le mot lu'], ['rien', 'rien']].map(([k, t]) => `<option value="${k}" ${suivi() === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
    <p id="vxP">La lecture à voix haute aide à comprendre et à retenir. Choisis ce qui te repose le plus : suivre la phrase, suivre chaque mot, ou seulement écouter.</p>
    <button class="btn ghost small listen" data-lire="fr" data-cible="vxP" aria-label="Tester">${icon('son')}</button>
    ${V.length ? `<details class="small" style="margin-top:12px"><summary><b>Voix de secours</b> pour les textes pas encore enregistrés</summary>
      <label class="field"><span>Voix de ton appareil</span><select id="vxN"><option value="">Choix automatique</option>${V.map((v) => `<option ${lsGet('voix-nom', '') === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label>
      <label class="field"><span>Vitesse</span><input type="range" id="vxR" min="0.7" max="1.3" step="0.05" value="${lsGet('voix-vitesse', 0.95)}"></label>
      <p>Elle est robotique ? Tu peux installer gratuitement une voix plus naturelle dans les réglages de ton appareil, rubrique Accessibilité, puis la choisir ici.</p></details>` : ''}</section>`;
}
function bindVoicePanel() {
  if ($('#vxS')) $('#vxS').onchange = (e) => lsSet('voix-suivi', e.target.value);
  const n = $('#vxN'); if (!n) return;
  n.onchange = () => lsSet('voix-nom', n.value); $('#vxR').oninput = (e) => lsSet('voix-vitesse', +e.target.value);
}
const hush = () => { arreterLecture(); try { if (canSpeak()) speechSynthesis.cancel(); } catch (e) { /* rien */ } };
const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ROUND = 10, EXAM = 30;
const DUREES = [['recre', 'tasse', 'Récré', 5, '≈ 3 min'], ['dej', 'repas', 'Pause déj', 10, '≈ 7 min'], ['maison', 'home', 'À la maison', 20, '≈ 15 min']];

function bankOf(c) {
  const B = [];
  c.quiz.forEach((q, i) => B.push({ id: 'q' + i, q: q.q, o: q.o, a: [q.a], e: q.e, n: q.n }));
  (BANQUE[c.id] || []).forEach((q, i) => B.push({ id: 'b' + i, q: q.q, o: q.o, a: [].concat(q.a), e: q.e, n: q.n }));
  const G = c.game;
  if (G?.kind === 'classify') {
    G.items.forEach(([t, k, e], i) => B.push({ id: 'g' + i, pre: 'Dans quelle catégorie ranges-tu cet exemple ?', q: t, o: G.cats, a: [k], e: e || '', n: G.cats[k] }));
    if (G.items.length >= 5) G.cats.forEach((cat, k) => {
      const yes = G.items.filter((x) => x[1] === k), no = G.items.filter((x) => x[1] !== k);
      if (yes.length >= 2 && no.length >= 1) B.push({ id: 'm' + k, n: cat, gen: () => {
        const y = mix(yes).slice(0, Math.min(3, yes.length, 2 + Math.floor(Math.random() * 2))), z = mix(no).slice(0, 4 - y.length), all = [...y, ...z];
        return { q: `Quels exemples relèvent de « ${cat} » ?`, o: all.map((x) => x[0]), a: y.map((_, i) => i), e: '' };
      } });
    });
  }
  return B.map((q) => ({ ...q, cid: c.id, key: c.id + ':' + q.id }));
}
// Partie du cours la plus proche d'une question (pour l'indice et « Revoir cette partie »)
function sectionFor(q) {
  const c = CHAPTERS[q.cid]; if (!c?.sections) return -1;
  const W = new Set(norm(`${q.q} ${q.a.map((k) => q.o[k]).join(' ')} ${q.n || ''}`).split(/[^a-z0-9]+/).filter((w) => w.length > 3));
  let best = -1, bs = 0;
  c.sections.forEach((x, i) => { const T = norm(strip(x.t + ' ' + x.html)); let sc = 0; W.forEach((w) => { if (T.includes(w)) sc++; }); if (sc > bs) { bs = sc; best = i; } });
  return best;
}
// Prépare une question : génère, mélange les réponses, fixe le temps.
function ready(q, voix) {
  const b = q.gen ? { ...q, ...q.gen() } : { ...q };
  const order = mix(b.o.map((_, k) => k));
  const r = { ...b, o: order.map((k) => b.o[k]), a: b.a.map((k) => order.indexOf(k)).sort() };
  const mots = strip(`${r.pre || ''} ${r.q} ${r.o.join(' ')}`).split(/\s+/).filter(Boolean).length;
  r.T = (r.a.length > 1 || mots > 28 ? 30 : 20) + (voix ? 10 : 0);
  return r;
}
const qbKey = () => 'qbank-' + (S.user?.id || 'anon');
const qbGet = () => lsGet(qbKey(), {}) || {};
function qbSave(res) { const st = qbGet(); res.forEach(({ key, ok }) => { st[key] = { ok, n: (st[key]?.n || 0) + 1, t: Date.now() }; }); lsSet(qbKey(), st); }
// Ordre de priorité : ratées, puis jamais vues, puis réussies il y a le plus longtemps.
// Sélection variée pour une partie : pas plus de 2 questions sur la même notion, pas deux fois la même bonne réponse,
// au plus 2 questions « dans quelle catégorie » et 1 question « quels exemples » tirées du jeu de tri.
function pickQ(bank, st, n) {
  const out = [], seen = { n: {}, a: new Set(), g: 0, m: 0 }, rest = [];
  for (const q of priority(bank, st)) {
    if (out.length >= n) break;
    const g = q.id[0] === 'g', m = q.id[0] === 'm', ans = q.gen ? '' : norm(q.a.map((k) => q.o[k]).join('|'));
    const nk = q.n ? norm(q.n) : '';
    if ((g && seen.g >= 2) || (m && seen.m >= 1) || (nk && (seen.n[nk] || 0) >= 2) || (ans && !g && seen.a.has(ans))) { rest.push(q); continue; }
    out.push(q); if (g) seen.g++; if (m) seen.m++; if (nk) seen.n[nk] = (seen.n[nk] || 0) + 1; if (ans && !g) seen.a.add(ans);
  }
  // Petite banque : on complète seulement jusqu'à 5 questions
  while (out.length < Math.min(n, 5) && rest.length) out.push(rest.shift());
  return out;
}
function priority(bank, st) {
  const ko = [], neuf = [], ok = [];
  bank.forEach((q) => { const s = st[q.key]; (!s ? neuf : s.ok ? ok : ko).push(q); });
  return [...mix(ko), ...mix(neuf), ...ok.sort((x, y) => st[x.key].t - st[y.key].t)];
}
// Chemin : des pierres reliées par une route, en serpentin.
function chemin(items, cur = -1, per = 10) {
  if (window.innerWidth < 640) per = Math.min(per, 6);
  const W = per * 64, dx = 64, dy = 62, R = 16;
  const pts = items.map((_, i) => { const r = Math.floor(i / per), k = i % per; return [dx / 2 + (r % 2 ? per - 1 - k : k) * dx, 34 + r * dy + (k % 2 ? 7 : -7)]; });
  const H = 34 + (Math.ceil(items.length / per) - 1) * dy + 34;
  const d = pts.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ',' + y).join(' ');
  return `<svg class="chemin" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(items.length + ' étapes')}"><path d="${d}" class="ch-road"/><path d="${d}" class="ch-dash"/>
    ${pts.map(([x, y], i) => `<g class="ch-st ${items[i].cls}${i === cur ? ' cur' : ''}"><title>${esc(items[i].title || '')}</title><circle cx="${x.toFixed(1)}" cy="${y}" r="${R}"/><text x="${x.toFixed(1)}" y="${y + 5}">${esc(String(items[i].label ?? i + 1))}</text></g>`).join('')}</svg>`;
}
const stState = (s) => (!s ? 'new' : s.ok ? 'ok' : 'ko');
const LEGENDE = '<p class="ch-leg small"><span class="lg ok"></span> réussie <span class="lg ko"></span> à revoir <span class="lg new"></span> pas encore vue</p>';

function rQuiz(c, el) {
  const bank = bankOf(c), st = qbGet();
  const nOk = bank.filter((q) => st[q.key]?.ok).length, nKo = bank.filter((q) => st[q.key] && !st[q.key].ok).length;
  const best = lsGet('defi-best-' + c.id, 0), voixPref = !!lsGet('defi-pref', {})?.voix; let dur = lsGet('qz-dur', 1) ?? 1;
  el.innerHTML = `<div class="card qz-start">
    <h2>${icon('check')} Quiz du chapitre</h2>
    <p class="small">Combien de temps as-tu ?</p>
    <div class="qz-dur">${DUREES.map(([k, ic, t, n, m], i) => `<button data-d="${i}" class="${i === dur ? 'on' : ''}"><b>${icon(ic)} ${t}</b><span>${Math.min(n, bank.length)} questions · ${m}</span></button>`).join('')}</div>
    <div class="row-btns"><button class="btn big" id="qzT">${icon('play')} S'entraîner</button><button class="btn big defi-btn" id="qzC">${icon('flame')} Défi chrono</button></div>
    <p class="small muted">Les questions ratées reviennent à la partie suivante ; les autres laissent la place à de nouvelles.</p>
    <div class="qz-bank"><b>Ton chemin : ${nOk} / ${bank.length} questions réussies</b>${nKo ? ` · <span class="ko-t">${nKo} à revoir</span>` : ''}${chemin(bank.map((q, i) => ({ cls: stState(st[q.key]), label: i + 1, title: q.n })))}${LEGENDE}</div>
    ${nOk === bank.length ? '<p class="ok-t"><b>Toutes les questions sont réussies, bravo !</b> Rejoue pour les garder en mémoire.</p>' : ''}
    <div class="qz-jx"><a href="#jeux--sur~${c.id}">${icon('target')} Sûr de toi ?</a><a href="#jeux--defs~${c.id}">${icon('eclair')} Le bon mot</a><a href="#jeux--defi~${Math.random().toString(36).slice(2, 7)}~${c.id}">${icon('gens')} Défier un ami</a></div>
    ${canSpeak() ? `<label class="defi-opt"><input type="checkbox" id="dv" ${voixPref ? 'checked' : ''}> ${icon('play')} Lire les questions à voix haute</label>` : ''}
    ${best ? `<p class="muted small">Record au défi chrono : <b>${best}</b> points.</p>` : ''}</div>`;
  const start = (chrono) => {
    const voix = !!$('#dv', el)?.checked; lsSet('defi-pref', { voix });
    const Q = mix(pickQ(bank, qbGet(), DUREES[dur][3])).map((q) => ready(q, voix));
    runQuiz(el, { Q, chrono, voix, recKey: 'defi-best-' + c.id, best,
      fin: async ({ ok, n, res }) => {
        const notions = [...new Set(res.filter((r) => !r.ok).map((r) => r.n))];
        S.quiz.unshift({ chapter_id: c.id, score: ok, total: n, wrong_notions: notions, created_at: new Date().toISOString() });
        markDone(c.id, 'quiz');
        if (S.user) { if (!equipe()) await envoyer(S.store, S.user.id, 'quiz', [c.id, ok, n, notions, new Date().toISOString()]); }
      },
      again: () => rQuiz(c, el), more: `<a class="btn ghost" href="#chapitre-${c.id}--fiche">Relire la fiche</a>` });
  };
  $$('[data-d]', el).forEach((b) => b.onclick = () => { dur = +b.dataset.d; lsSet('qz-dur', dur); $$('[data-d]', el).forEach((x) => x.classList.toggle('on', x === b)); });
  $('#qzT', el).onclick = () => start(false); $('#qzC', el).onclick = () => start(true);
}

// o : { Q, chrono, voix, recKey, best, tag(q), fin(res), bilan(res) -> html, again(), more }
function runQuiz(el, o) {
  const { Q, chrono, voix } = o;
  let i = 0, pts = 0, ok = 0, serie = 0, bestSerie = 0, timer = null; const res = [];
  const stop = () => { if (timer) { clearInterval(timer); const k = TIMERS.indexOf(timer); if (k >= 0) TIMERS.splice(k, 1); timer = null; } };
  const keys = (e) => {
    if (!el.isConnected) { document.removeEventListener('keydown', keys); hush(); stop(); return; }
    if (/^[1-5]$/.test(e.key)) { const b = $(`.defi-opt-b[data-k="${+e.key - 1}"]`, el); if (b && !b.disabled) b.click(); }
    if (e.key === 'Enter') { const b = $('#dnx', el) || $('#dval:not([disabled])', el); if (b) { e.preventDefault(); b.click(); } }
  };
  document.addEventListener('keydown', keys);
  const path = () => chemin(Q.map((q, k) => ({ cls: k < res.length ? (res[k].ok ? 'ok' : 'ko') : 'new', label: o.tag ? o.tag(q) : k + 1, title: q.n })), i, Q.length > 10 ? 15 : 10);
  const nb = $('.next-bar'); if (nb) nb.hidden = true;
  const show = () => {
    if (i >= Q.length) return end();
    const q = Q[i], T = q.T, multi = q.a.length > 1; let left = T * 10, done = false, hinted = false; const sel = new Set();
    const si = sectionFor(q), secT = si >= 0 ? CHAPTERS[q.cid].sections[si].t : '';
    el.innerHTML = `<div class="defi">
      <div class="qz-path">${path()}</div>
      <div class="defi-top"><span class="pill ${multi ? 'multi' : ''}">${multi ? 'Plusieurs réponses' : 'Une seule réponse'}</span>${chrono ? `<span class="pill">${icon('star')} ${pts} pts</span>${serie >= 2 ? `<span class="pill defi-serie">${icon('flame')} Série × ${serie}</span>` : ''}` : ''}${voix ? `<button class="btn ghost small" id="drep">${icon('play')} Réécouter</button>` : ''}</div>
      ${chrono ? `<div class="defi-time"><div id="dbar"></div><b id="dsec">${T}</b></div>` : ''}
      <div class="card defi-q">${q.pre ? `<span class="small muted">${esc(q.pre)}</span><br>` : ''}${esc(q.q)}</div>
      <div class="defi-grid">${q.o.map((x, k) => `<button class="defi-opt-b ${SHAPES[k][1]}" data-k="${k}" aria-pressed="false"><span class="defi-sh" aria-hidden="true">${SHAPES[k][0]}</span>${esc(x)}</button>`).join('')}</div>
      <div class="row-btns center">${multi ? '<button class="btn big" id="dval" disabled>Valider</button>' : ''}${si >= 0 ? `<button class="btn ghost small" id="dhint">${icon('idee')} Indice${chrono ? ' (moitié des points)' : ''}</button>` : ''}</div>
      <p id="dhintt" class="hint small" hidden></p>
      <div id="dfb" aria-live="polite"></div></div>`;
    if (i === 0 || window.innerWidth < 900) el.scrollIntoView({ block: 'start' });
    const say = () => speak(q.q + '. ' + q.o.map((x, k) => `Réponse ${k + 1} : ${x}`).join('. ') + (multi ? '. Plusieurs réponses possibles.' : ''));
    if (voix) { say(); $('#drep', el).onclick = say; }
    const answer = (timeout) => {
      if (done) return; done = true; stop(); hush();
      const good = !timeout && sel.size === q.a.length && q.a.every((k) => sel.has(k)), frac = left / (T * 10);
      let gain = 0;
      if (good) { serie++; ok++; bestSerie = Math.max(bestSerie, serie); if (chrono) { gain = Math.round((500 + 500 * frac) * (hinted ? 0.5 : 1)) + (serie >= 2 ? 100 * Math.min(serie - 1, 5) : 0); pts += gain; } }
      else serie = 0;
      res.push({ key: q.key, cid: q.cid, n: q.n, ok: good, q });
      $$('.defi-opt-b', el).forEach((b) => { b.disabled = true; const k = +b.dataset.k, right = q.a.includes(k); (right ? (multi && !sel.has(k) ? ['good', 'missed'] : ['good']) : sel.has(k) ? ['bad'] : ['dim']).forEach((x) => b.classList.add(x)); });
      const v = $('#dval', el); if (v) v.remove(); const hb = $('#dhint', el); if (hb) hb.remove();
      const titre = good ? (chrono ? `Bonne réponse ! +${gain} points` : 'Bonne réponse !') : timeout && !sel.size ? 'Temps écoulé.' : multi ? 'Pas tout à fait.' : 'Raté.';
      $('#dfb', el).innerHTML = `<div class="card defi-fb ${good ? 'ok' : 'ko'}"><p><b>${titre}</b> ${multi && !good ? `Il fallait cocher : ${q.a.map((k) => '« ' + esc(q.o[k]) + ' »').join(', ')}. ` : !good ? `La bonne réponse : « ${esc(q.o[q.a[0]])} ». ` : ''}${esc(q.e)}</p>${!good ? '<p class="small">Cette question reviendra à ta prochaine partie.</p>' : ''}<div class="row-btns"><button class="btn" id="dnx">${i + 1 < Q.length ? 'Question suivante →' : 'Voir mon résultat'}</button>${!good && si >= 0 ? `<a class="btn ghost" href="#chapitre-${q.cid}--cours" data-sec="${si}">${icon('book')} Revoir : ${esc(secT)}</a>` : ''}</div></div>`;
      $$('[data-sec]', el).forEach((x) => x.onclick = () => { S.scrollTo = +x.dataset.sec; });
      $('#dnx', el).onclick = () => { i++; show(); }; $('#dnx', el).focus({ preventScroll: true }); $('#dfb', el).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    $$('.defi-opt-b', el).forEach((b) => b.onclick = () => {
      const k = +b.dataset.k;
      if (!multi) { sel.add(k); return answer(false); }
      if (sel.has(k)) sel.delete(k); else sel.add(k);
      b.classList.toggle('sel', sel.has(k)); b.setAttribute('aria-pressed', sel.has(k)); $('#dval', el).disabled = !sel.size;
    });
    if (multi) $('#dval', el).onclick = () => answer(false);
    if ($('#dhint', el)) $('#dhint', el).onclick = () => { hinted = true; const h = $('#dhintt', el); h.hidden = false; h.textContent = `Pense à la partie du cours « ${secT} ».`; $('#dhint', el).remove(); };
    if (chrono) {
      timer = setInterval(() => {
        if (!el.isConnected) { stop(); hush(); return; }
        left--; const bar = $('#dbar', el); if (bar) { bar.style.width = (100 * left / (T * 10)) + '%'; bar.classList.toggle('low', left < T * 3); }
        const sec = $('#dsec', el); if (sec) sec.textContent = Math.ceil(left / 10);
        if (left <= 0) answer(true);
      }, 100);
      TIMERS.push(timer);
    }
  };
  const end = () => {
    document.removeEventListener('keydown', keys); hush(); qbSave(res); if (nb) nb.hidden = false;
    const r = { pts, ok, n: Q.length, res };
    const rec = chrono && pts > (o.best || 0); if (rec) lsSet(o.recKey, pts);
    if (o.fin) o.fin(r);
    const pct = ok / Q.length, miss = res.filter((x) => !x.ok);
    el.innerHTML = `<div class="card defi-end">${mascot(80, pct >= 0.7 ? 'joie' : 'calme')}<div class="big-score">${ok} / ${Q.length}</div>
      <p class="lead">${pct >= 0.9 ? 'Excellent !' : pct >= 0.7 ? 'Très bien !' : pct >= 0.5 ? 'C\'est un bon début.' : 'Pas de panique : les questions ratées reviendront.'}${chrono ? ` · ${pts} points · meilleure série : ${bestSerie}` : ''}</p>
      ${rec ? `<p class="defi-rec">${icon('star')} Nouveau record !</p>` : ''}
      <div class="qz-path">${chemin(res.map((x, k) => ({ cls: x.ok ? 'ok' : 'ko', label: o.tag ? o.tag(x.q) : k + 1, title: x.n })), -1, Q.length > 10 ? 15 : 10)}</div>
      ${o.bilan ? o.bilan(r) : ''}
      ${miss.length ? `<h3>À revoir</h3><ul class="defi-miss">${miss.map(({ q }) => { const si = sectionFor(q); return `<li><b>${esc(q.q)}</b><br>→ ${q.a.map((k) => esc(q.o[k].replace(/\.$/, ''))).join(' ; ')}. ${esc(q.e)}${si >= 0 ? ` <a href="#chapitre-${q.cid}--cours" data-sec="${si}">Revoir la partie →</a>` : ''}</li>`; }).join('')}</ul>` : '<p>Sans faute, bravo !</p>'}
      <div class="row-btns center"><button class="btn" id="dagain">${icon('play')} Nouvelle partie</button>${o.more || ''}</div></div>`;
    $('#dagain', el).onclick = o.again; $$('[data-sec]', el).forEach((x) => x.onclick = () => { S.scrollTo = +x.dataset.sec; });
    el.scrollIntoView({ block: 'start' });
  };
  show();
}

// ---------------------------------------------------------------------
// Khôlle : une question tirée au sort, un chrono, l'enregistrement de sa voix
// ---------------------------------------------------------------------
function kholleQuestions(c) {
  const Q = [...(c.kholle || []), `Présente le chapitre « ${c.title} » : les grandes idées, dans l'ordre, avec un exemple.`];
  c.sections.filter((s) => !/^(Préparer|Comment le sait-on)/.test(s.t)).forEach((s) => Q.push(`Explique au jury : « ${s.t} ». Appuie-toi sur un schéma.`));
  return Q;
}
let REC = null;
function rOral(c, el) {
  const Q = kholleQuestions(c), D = [[3, '3 min', 'récré'], [5, '5 min', 'pause'], [10, '10 min', 'entraînement'], [15, '15 min', 'khôlle complète']];
  let q = Q[Math.floor(Math.random() * Q.length)], d = 1, timer = null, left = 0, chunks = [], rec = null;
  const canRec = (() => { try { return !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder); } catch (e) { return false; } })();
  const checks = c.fiche.essentiel.map((x) => strip(x));
  el.innerHTML = `<div class="card ko-box">
    <h2>${icon('user')} Khôlle : entraîne-toi à l'oral</h2>
    <p>Tire une question, prépare-toi 1 minute au brouillon, puis parle <b>sans tes notes</b>, à voix haute, comme devant un jury. Tu peux t'enregistrer pour te réécouter.</p>
    <div class="ko-q card"><span class="rv-lbl">${icon('de')} Ta question</span><p id="koQ">${esc(q)}</p><button class="btn ghost small" id="koN">Autre question</button></div>
    <p class="small">Durée :</p><div class="qz-dur" style="grid-template-columns:repeat(4,1fr)">${D.map(([m, t, s], i) => `<button data-k="${i}" class="${i === d ? 'on' : ''}"><b>${t}</b><span>${s}</span></button>`).join('')}</div>
    <div class="ko-clock" id="koC">—</div>
    <div class="row-btns center"><button class="btn" id="koP">${icon('sablier')} 1 min de préparation</button><button class="btn big" id="koS">${icon('micro')} Je commence à parler</button><button class="btn ghost" id="koX" hidden>${icon('stop')} J'ai fini</button></div>
    ${canRec ? '<label class="small"><input type="checkbox" id="koR" checked> M\'enregistrer pour me réécouter (l\'enregistrement reste sur ton appareil, il n\'est envoyé nulle part)</label>' : '<p class="small muted">L\'enregistrement n\'est pas disponible sur ce navigateur : demande à quelqu\'un de t\'écouter.</p>'}
    <div id="koA"></div>
    <div id="koE" hidden><h3>As-tu parlé de… ?</h3><p class="small muted">Coche honnêtement ce que tu as expliqué.</p><ul class="go-fia">${checks.map((x, i) => `<li><label><input type="checkbox" data-c="${i}"> ${esc(x)}</label></li>`).join('')}</ul>
      <h3>Et la forme ?</h3><ul class="go-fia">${['J\'ai parlé sans lire mes notes.', 'J\'ai parlé assez fort et lentement.', 'J\'ai annoncé un plan au début.', 'J\'ai utilisé le vocabulaire précis du cours.', 'J\'ai conclu en répondant à la question.'].map((x, i) => `<li><label><input type="checkbox" data-f="${i}"> ${esc(x)}</label></li>`).join('')}</ul>
      <p id="koScore" class="lead"></p><div class="row-btns"><button class="btn" id="koAgain">${icon('play')} Nouvelle khôlle</button><a class="btn ghost" href="#chapitre-${c.id}--fiche">Revoir la fiche</a></div></div></div>`;
  const clock = $('#koC', el), fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const stopT = () => { if (timer) { clearInterval(timer); const k = TIMERS.indexOf(timer); if (k >= 0) TIMERS.splice(k, 1); timer = null; } };
  const count = (s, end) => { stopT(); left = s; clock.textContent = fmt(left); timer = setInterval(() => { if (!el.isConnected) { stopT(); return; } left--; clock.textContent = fmt(Math.max(0, left)); clock.classList.toggle('low', left <= 30); if (left <= 0) { stopT(); end(); } }, 1000); TIMERS.push(timer); };
  const finish = () => {
    stopT(); $('#koX', el).hidden = true; $('#koS', el).hidden = false; clock.textContent = 'Terminé !';
    if (rec && rec.state !== 'inactive') rec.stop();
    $('#koE', el).hidden = false; $('#koE', el).scrollIntoView({ behavior: 'smooth' });
  };
  $('#koN', el).onclick = () => { q = Q[(Q.indexOf(q) + 1 + Math.floor(Math.random() * (Q.length - 1))) % Q.length]; $('#koQ', el).textContent = q; };
  $$('[data-k]', el).forEach((b) => b.onclick = () => { d = +b.dataset.k; $$('[data-k]', el).forEach((x) => x.classList.toggle('on', x === b)); });
  $('#koP', el).onclick = () => count(60, () => { clock.textContent = 'À toi !'; });
  $('#koS', el).onclick = async () => {
    $('#koS', el).hidden = true; $('#koX', el).hidden = false; $('#koE', el).hidden = true; $('#koA', el).innerHTML = '';
    if (canRec && $('#koR', el)?.checked) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); chunks = []; rec = new MediaRecorder(stream); REC = rec;
        rec.ondataavailable = (e) => chunks.push(e.data);
        rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); const url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })); $('#koA', el).innerHTML = `<div class="card"><b>${icon('casque')} Réécoute-toi</b><audio controls src="${url}" style="width:100%;margin-top:8px"></audio><p class="small muted">Écoute : parles-tu clairement ? Trop vite ? Fais-tu des silences trop longs ?</p></div>`; };
        rec.start();
      } catch (e) { $('#koA', el).innerHTML = '<p class="small muted">Micro refusé ou indisponible : la khôlle continue sans enregistrement.</p>'; }
    }
    count(D[d][0] * 60, finish);
  };
  $('#koX', el).onclick = finish;
  const score = () => { const n = $$('[data-c]:checked', el).length, f = $$('[data-f]:checked', el).length, p = Math.round(100 * n / checks.length);
    $('#koScore', el).innerHTML = `Fond : <b>${n} / ${checks.length}</b> idées essentielles · Forme : <b>${f} / 5</b>. ${p >= 80 ? 'Superbe, tu es prêt(e) pour le jury !' : p >= 50 ? 'Bonne base : relis la fiche pour les idées oubliées, puis recommence.' : 'C\'est en s\'entraînant qu\'on progresse : relis la fiche, puis retente une khôlle courte.'}`; };
  $$('#koE input', el).forEach((i) => i.onchange = score);
  $('#koAgain', el).onclick = () => rOral(c, el);
}

// Examen blanc : 30 questions réparties sur tous les chapitres complets
function pageExamen(sid) {
  const s = SUBJECTS.find((x) => x.id === sid); if (!s) return notFound();
  const chs = s.chapitres.map((c, i) => ({ ...c, n: i + 1 })).filter((c) => c.id && META[c.id]?.nq);
  if (!chs.length) return notFound();
  main().innerHTML = `<nav class="crumb"><a href="#matieres">Matières</a> › <a href="#matiere-${s.id}">${esc(s.nom)}</a> › Examen blanc</nav>
  <section class="page-head"><h1>${icon('target')} Examen blanc · ${esc(s.nom)}</h1></section><div id="exw"></div>`;
  const el = $('#exw'), nom = (cid) => chs.find((x) => x.id === cid)?.n ?? '';
  const intro = () => {
    const best = lsGet('exam-best-' + sid, 0), last = lsGet('exam-last-' + sid, null);
    el.innerHTML = `<div class="card qz-start"><h2>${icon('flame')} ${EXAM} questions, chronométrées</h2>
      <p>Les questions sont réparties sur les ${chs.length} chapitres. Le chemin indique le numéro du chapitre de chaque question. Les questions ratées dans les quiz passent en priorité.</p>
      ${last ? `<div class="qz-bank"><b>Ton dernier examen blanc</b>${chemin(last.rows.map((r) => ({ cls: r.p >= 0.8 ? 'ok' : r.p >= 0.5 ? 'mid' : 'ko', label: nom(r.cid), title: `${r.ok}/${r.n}` })), -1, 13)}<p class="small muted">Vert : chapitre réussi · orange : à consolider · rouge : à réviser en priorité.</p></div>` : ''}
      <div class="row-btns"><button class="btn big" id="exgo">${icon('play')} Commencer</button></div>
      ${canSpeak() ? `<label class="defi-opt"><input type="checkbox" id="dv"> ${icon('play')} Lire les questions à voix haute</label>` : ''}
      ${best ? `<p class="muted small">Record : <b>${best}</b> points.</p>` : ''}</div>`;
    $('#exgo', el).onclick = () => {
      const voix = !!$('#dv', el)?.checked, st = qbGet();
      const lists = mix(chs).map((c) => priority(bankOf(CHAPTERS[c.id]), st)); const out = [];
      for (let r = 0; out.length < EXAM && r < 200; r++) { const L = lists[r % lists.length]; if (L.length) out.push(L.shift()); if (lists.every((x) => !x.length)) break; }
      runQuiz(el, { Q: mix(out).map((q) => ready(q, voix)), chrono: true, voix, recKey: 'exam-best-' + sid, best, tag: (q) => nom(q.cid),
        bilan: ({ res }) => {
          const by = {}; res.forEach((r) => { (by[r.cid] ||= { ok: 0, n: 0 }); by[r.cid].n++; if (r.ok) by[r.cid].ok++; });
          const rows = Object.entries(by).map(([cid, v]) => ({ cid, ...v, p: v.ok / v.n })).sort((x, y) => x.p - y.p);
          lsSet('exam-last-' + sid, { date: new Date().toISOString(), rows: [...rows].sort((x, y) => nom(x.cid) - nom(y.cid)) });
          return `<h3>Ton score par chapitre</h3><div class="exam-rows">${rows.map((r) => { const c = chs.find((x) => x.id === r.cid); return `<a class="exam-row ${r.p < 0.5 ? 'weak' : r.p < 0.8 ? 'mid' : 'good'}" href="#chapitre-${r.cid}--fiche"><span>Ch. ${c.n} · ${esc(c.t)}</span><span class="bar"><span style="width:${Math.round(r.p * 100)}%"></span></span><b>${r.ok}/${r.n}</b></a>`; }).join('')}</div>
            <p class="small muted">Touche un chapitre pour ouvrir sa fiche.</p>`;
        }, again: intro });
    };
  };
  intro();
}


// Lumni (audiovisuel public) : points d'entrée vérifiés par matière
const LUMNI_SPE = ['Cours et vidéos Lumni par spécialité', 'https://www.education.gouv.fr/reussir-au-lycee/revisez-vos-specialites-avec-lumni-325415'];
const LUMNI = {
  _: [LUMNI_SPE, ['Lumni', 'https://www.lumni.fr/']],
  droit: [['C\'est ton droit (Lumni)', 'https://www.lumni.fr/programme/c-est-ton-droit'], ['Lumni', 'https://www.lumni.fr/']],
  droit1: [['C\'est ton droit (Lumni)', 'https://www.lumni.fr/programme/c-est-ton-droit'], ['Lumni', 'https://www.lumni.fr/']],
};
// Chaînes fiables pour aller plus loin (recherche directe dans la chaîne)
const CHAINES = {
  inserm: ['Inserm', '@inserm', "La recherche publique française en santé : maladies, corps humain, médicaments.", ''],
  kurz: ['Kurzgesagt', '@kurzgesagt', 'Des animations superbes sur la science et le monde.', 'en'],
  arte: ['ARTE', '@arte', 'Documentaires et reportages : sciences, histoire, société, économie.', ''],
  ted: ['TED', '@TED', "Des conférences de 18 minutes maximum, par les meilleurs spécialistes.", 'en'],
  tedx: ['TEDx', '@TEDx', 'Des conférences dans le même format, organisées partout dans le monde.', 'en'],
};
const CHAINES_MAT = { svt: ['inserm', 'kurz', 'arte', 'ted'], es: ['kurz', 'arte', 'ted', 'inserm'], es1: ['kurz', 'arte', 'ted', 'inserm'], pc: ['kurz', 'arte', 'ted'], svt1: ['inserm', 'kurz', 'arte', 'ted'], pc1: ['kurz', 'arte', 'ted'], maths: ['ted', 'arte'], _: ['ted', 'tedx', 'arte'] };
function rVideos(c, el) {
  el.innerHTML = `<ul class="vids">${(c.videos || []).map(([t, u, l, d]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>${l === 'en' ? ' <span class="small muted">en anglais</span>' : ''}${d ? `<br><span class="small muted">${esc(d)}</span>` : ''}</li>`).join('')}</ul><p><a href="#methode--videos">D'autres chaînes et sites fiables</a></p>`;
}
// Méthode : où trouver de bonnes vidéos (Lumni d'abord), selon la classe
function videosConseil() {
  const L = SUBJECTS.filter((x) => deVoie(x, S.filiere)), lum = [...new Map([LUMNI._[1], ...L.flatMap((x) => LUMNI[x.id] || []), LUMNI_SPE].map((x) => [x[1], x])).values()], ch = [...new Set(L.flatMap((x) => CHAINES_MAT[x.id] || CHAINES_MAT._))];
  const v = (u, sur, t, d = '') => `<a class="li-a" href="${u}" target="_blank" rel="noopener"><span><small>${sur}</small><b>${esc(t)}</b>${d ? `<span>${esc(d)}</span>` : ''}</span><i aria-hidden="true">›</i></a>`;
  return `<div class="li">${lum.map(([t, u]) => v(u, 'Lumni, gratuit et sans publicité', t)).join('')}${ch.map((k) => { const [n, h, d, l] = CHAINES[k]; return v(`https://www.youtube.com/${h}`, `Chaîne YouTube${l === 'en' ? ', en anglais' : ''}`, n, d); }).join('')}</div>
  <p class="muted">Choisis une vidéo de moins de 15 minutes, faite pour ta classe. Regarde-la une fois sans rien noter, puis fais le quiz du chapitre pour vérifier.</p>`;
}

function rBac(c, el) {
  const B = c.bac;
  el.innerHTML = `<div class="card"><div class="bac-head"><span class="pill">${icon('clock')} ${esc(B.duree)}</span><h2>${esc(B.titre)}</h2></div>${B.contexte}</div>
  <p class="muted">Réponds d'abord par écrit (ici ou sur ta copie), puis ouvre le corrigé question par question.</p>
  <ol class="bac-q">${B.questions.map((q, i) => `<li class="card"><p><b>${q}</b></p><textarea aria-label="Ma réponse à la question ${i + 1}" placeholder="Ma réponse…"></textarea><details data-i="${i}"><summary>Voir le corrigé</summary><p>${B.corrige[i]}</p></details></li>`).join('')}</ol>
  ${c.pasapas ? `<section class="pas"><div class="card"><div class="bac-head"><span class="pill">${icon('clock')} ${esc(c.pasapas.duree)}</span><h2>${esc(c.pasapas.titre)}</h2></div>${c.pasapas.sujet}</div>
  <p class="muted">Fais chaque étape sur ton brouillon, puis ouvre la correction de l'étape.</p>
  <ol class="pas-l">${c.pasapas.etapes.map(([t, d, x]) => `<li class="card"><details><summary><b>${esc(t)}</b> <span class="pill small">${icon('clock')} ${esc(d)}</span></summary><p>${esc(x)}</p></details></li>`).join('')}</ol></section>` : ''}`;
  $$('details', el).forEach((d) => d.addEventListener('toggle', () => { if (d.open) markDone(c.id, 'bac'); }));
}

// Déclic + : une histoire vraie, deux mini-cas, une ouverture vers les études
function rPlus(c, el) {
  const P = PLUS[c.id];
  el.innerHTML = `<section class="card pl-cu"><h2>${icon('eye')} Une histoire vraie</h2><h3>${esc(P.cu[0])}</h3><p>${esc(P.cu[1])}</p><p class="es-rappel"><b>À discuter :</b> ${esc(P.cu[2])}</p></section>
  <section class="card pl-cas"><h2>${icon('target')} Deux défis de cinq minutes</h2>${P.cas.map((x, i) => `<div class="pl-c"><p><b>Défi ${i + 1}.</b> ${esc(x[0])}</p><p><b>${esc(x[1])}</b></p><button class="btn ghost small" data-pl="${i}">Voir la réponse</button><div aria-live="polite"></div></div>`).join('')}<p class="small muted">Réponds d'abord dans ta tête ou à voix haute. Situations inventées.</p></section>
  <section class="card pl-sup"><h2>${icon('compass')} Si ce chapitre t'a plu…</h2><ul>${P.sup.map(([f, w]) => `<li><b>${esc(f)}</b> : ${esc(w)}.</li>`).join('')}</ul><p class="small"><a href="#apres-bac">Voir la page « Après le bac » →</a></p></section>`;
  $$('[data-pl]', el).forEach((b) => b.onclick = () => { b.nextElementSibling.innerHTML = `<p class="gd-red">${esc(P.cas[+b.dataset.pl][2])}</p>`; b.remove(); });
}
function rMethode(c, el) {
  el.innerHTML = `<h2>${esc(c.methode.titre)}</h2><ol class="method">${c.methode.etapes.map((e, i) => `<li class="card"><span class="num">${i + 1}</span><div><b>${esc(e[0])}</b><p>${esc(e[1])}</p></div></li>`).join('')}</ol>
  ${subjectOf(c.id)?.argumenter ? `<a class="card cta" href="#epreuve-${subjectOf(c.id).id}">${icon('pen')}<div><b>Argumenter en ${esc(subjectOf(c.id).nom)}</b><span>Les 4 types d'arguments, les connecteurs logiques, exercice 1 et exercice 2.</span></div></a>` : ''}
  <a class="card cta mint" href="#methode">${icon('compass')}<div><b>Toutes les méthodes pour réviser</b><span>Réviser en 3 étapes, puis répondre à l'examen.</span></div></a>`;
  markDone(c.id, 'methode');
}

// ---------------------------------------------------------------------
// Apprendre à réviser
// ---------------------------------------------------------------------
// « Le bac sans panique » : idées reçues à deviner, puis un objectif transformé en plan
const objKey = () => 'objectif-' + (S.user?.id || 'anon');
const jourJ = (v) => { const [y, m, d] = v.split('-').map(Number), n = new Date(); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); };
function pagePanique() {
  const L = MYTHES.filter((m) => !m[3]?.[2] || (m[3][2] === 'tle' ? !prem() : m[3][2] === S.filiere));
  let bons = 0, faits = 0;
  main().innerHTML = `<section class="page-head"><h1>Le bac sans panique</h1><p class="lead">On t'a dit plein de choses sur le bac. Vrai ou faux ? Tamponne !</p></section>
  <div class="my-l">${L.map((m, i) => `<section class="my" data-i="${i}" style="--r:${[-1, .8, -.6, 1][i % 4]}deg"><span class="my-n">${i + 1}</span><p class="my-t">« ${esc(m[0])} »</p><div class="row-btns center"><button class="btn sm ghost" data-v="1">Vrai</button><button class="btn sm ghost" data-v="0">Faux</button></div><div class="my-r" aria-live="polite"></div></section>`).join('')}</div>
  <p class="center" id="myS" aria-live="polite"></p>
  <section class="card" id="objectif"><h2>${icon('target')} Mon objectif, mon plan</h2><p>« Avoir de bonnes notes », c'est un souhait. Une matière, une note et une date, c'est un objectif.</p>
    <form id="of" novalidate><label class="field"><span>Matière</span><input id="om" maxlength="40" placeholder="Ex. : maths"></label>
    <div class="ob-g"><label class="field"><span>Ma note en ce moment</span><input id="oa" type="text" inputmode="decimal"></label><label class="field"><span>Celle que je vise</span><input id="ob" type="text" inputmode="decimal"></label></div>
    <label class="field"><span>Pour quand ?</span><input id="od" type="date"></label>
    <fieldset class="field"><legend>Séances de 30 minutes par semaine</legend><div class="radios">${[2, 3, 4, 5].map((n) => `<label><input type="radio" name="os" value="${n}" ${n === 3 ? 'checked' : ''}> ${n}</label>`).join('')}</div></fieldset>
    <p class="err" id="oe" role="alert"></p><button class="btn">Faire mon plan</button></form><div id="op"></div></section>
  <section class="card"><h2>Et si ça ne va vraiment pas ?</h2><p>Un peu de stress avant un examen, c'est normal. Mais si tu dors mal, si tu ne manges plus comme d'habitude ou si tout te paraît trop lourd depuis plusieurs jours, ne reste pas seul avec ça : parles-en à un parent, à un professeur ou à un autre adulte en qui tu as confiance. Aucune note ne vaut ta santé.</p></section>`;
  $$('.my').forEach((el) => { const m = L[+el.dataset.i]; $$('[data-v]', el).forEach((b) => b.onclick = () => {
    const ok = +b.dataset.v === m[1]; faits++; if (ok) bons++;
    el.querySelector('.row-btns').remove();
    el.insertAdjacentHTML('beforeend', `<span class="my-st ${m[1] ? 'v' : 'f'}">${m[1] ? 'VRAI' : 'FAUX'}</span>`);
    $('.my-r', el).innerHTML = `<p><b>${ok ? 'Bien vu.' : 'Perdu !'}</b> ${esc(m[2])}</p>${m[3] ? `<a href="${m[3][1]}">${esc(m[3][0])} →</a>` : ''}`;
    if (faits === L.length) $('#myS').innerHTML = `<b>${bons} sur ${L.length}.</b> ${bons >= L.length - 1 ? 'On ne te la fait pas !' : 'Tu en sais déjà plus que tout à l\'heure.'} Maintenant, passe à ton objectif.`;
  }); });
  const plan = (o) => {
    const j = jourJ(o.d), sem = Math.max(1, Math.floor(j / 7)), tot = sem * o.s, ec = o.b - o.a;
    const S4 = [['Retrouver les bases', 'quiz sans le cours, puis relire seulement ce qui est faux'], ['Refaire', 'un exercice déjà corrigé en classe, feuille cachée'], ['S\'entraîner', 'un exercice guidé ou type bac, au chrono'], ['Se tester', 'flashcards, puis expliquer la leçon à voix haute'], ['Demander', 'noter une question précise et la poser au professeur']];
    $('#op').innerHTML = `<div class="ob-p"><p class="ob-t">${esc(o.m)} : de ${String(o.a).replace('.', ',')} à ${String(o.b).replace('.', ',')}</p><p><b>${j > 1 ? `Dans ${j} jours` : j === 1 ? 'Demain' : j === 0 ? 'C\'est aujourd\'hui' : 'La date est passée : choisis-en une nouvelle'}</b>${j > 0 ? `, soit environ ${tot} séance${tot > 1 ? 's' : ''} de 30 minutes.` : '.'}</p>
      ${ec > 3 && j < 60 ? `<p class="small">${String(ec).replace('.', ',')} points d'un coup, c'est beaucoup. Vise d'abord ${String(o.a + 2).replace('.', ',')}, puis recommence : un objectif atteint donne envie du suivant.</p>` : ''}
      <p><b>Chaque semaine :</b></p><ol>${S4.slice(0, o.s).map(([t, d]) => `<li><b>${t}</b> : ${d}.</li>`).join('')}</ol><p class="small">Séance manquée ? Ne la rattrape pas la nuit. Reprends à la suivante.</p></div>`;
  };
  const o = lsGet(objKey(), null); if (o) { $('#om').value = o.m; $('#oa').value = String(o.a).replace('.', ','); $('#ob').value = String(o.b).replace('.', ','); $('#od').value = o.d; const x = $(`[name=os][value="${o.s}"]`); if (x) x.checked = true; plan(o); }
  $('#of').onsubmit = (e) => {
    e.preventDefault(); const n = { m: $('#om').value.trim(), a: parseFloat($('#oa').value.replace(',', '.')), b: parseFloat($('#ob').value.replace(',', '.')), d: $('#od').value, s: +$('[name=os]:checked').value };
    const ko = (x) => !(x >= 0 && x <= 20), err = !n.m ? 'Choisis une matière.' : ko(n.a) || ko(n.b) ? 'Indique deux notes entre 0 et 20.' : n.b <= n.a ? 'La note visée doit être plus haute que ta note actuelle.' : !n.d || jourJ(n.d) < 1 ? 'Choisis une date à venir.' : '';
    $('#oe').textContent = err; if (err) return; lsSet(objKey(), n); plan(n); $('#op').scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
}
// « Réviser avec l'IA sans se faire avoir »
function pageIA() {
  const E = IA_ERREURS.filter((x) => !x.pour || x.pour === S.filiere); let bes = 0;
  main().innerHTML = `<section class="page-head"><h1>Réviser avec l'IA sans se faire avoir</h1><p class="lead">Elle peut t'aider à apprendre, ou apprendre à ta place. La différence, c'est ce que tu lui demandes.</p></section>
  <section class="card ph-alerte"><h2>Les 3 règles</h2><ol><li><b>Ton professeur décide.</b> Un devoir fait par une IA sans son accord, c'est une fraude.</li><li><b>Rien de personnel.</b> Ni nom, ni photo, ni adresse, ni note.</li><li><b>Tu vérifies.</b> Une IA peut se tromper avec beaucoup d'assurance.</li></ol><p class="small muted">Source : cadre d'usage de l'IA, par le ministère de l'Éducation nationale (France).</p></section>
  <h2>Bonne idée ou mauvais plan ?</h2>
  <div class="my-l">${IA_TRI.map((m, i) => `<section class="my" data-i="${i}" style="--r:${[-.8, .9, -1, .6][i % 4]}deg"><span class="my-n">${i + 1}</span><p class="my-t">${esc(m[0])}</p><div class="row-btns center"><button class="btn sm ghost" data-v="1">Bonne idée</button><button class="btn sm ghost" data-v="0">Mauvais plan</button></div><div class="my-r" aria-live="polite"></div></section>`).join('')}</div>
  <section class="card"><h2>${icon('sparkle')} Fabrique ta demande</h2><p>Choisis ce dont tu as besoin, écris ton chapitre, puis copie la phrase dans l'IA que tu as le droit d'utiliser.</p>
    <div class="es-opts" id="iaB">${IA_BESOINS.map((b, i) => `<button class="btn sm ${i ? 'ghost' : ''}" data-b="${i}" aria-pressed="${!i}">${esc(b[1])}</button>`).join('')}</div>
    <label class="field" style="margin-top:12px"><span>Mon chapitre ou mon sujet</span><input id="iaC" maxlength="120" placeholder="Ex. : les suites géométriques"></label>
    <label class="field"><span>Ma demande</span><textarea id="iaT" rows="12" readonly></textarea></label><button class="btn" id="iaK">Copier</button></section>
  <section class="card"><h2>${icon('eye')} Trouve l'erreur</h2><p class="small muted">Des réponses comme une IA pourrait t'en donner, inventées pour l'exercice. Dans chacune, une phrase est fausse. Touche-la.</p>
    ${E.map((x, i) => `<div class="ia-e" data-e="${i}"><p><b>${esc(x.q)}</b></p><div class="es-opts">${x.p.map((t, k) => `<button class="btn ghost small" data-k="${k}">${esc(t)}</button>`).join('')}</div><div aria-live="polite"></div></div>`).join('')}</section>
  <section class="card"><h2>${icon('check')} Avant de la croire</h2><ul>${IA_VERIF.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`;
  $$('.my').forEach((el) => { const m = IA_TRI[+el.dataset.i]; $$('[data-v]', el).forEach((b) => b.onclick = () => { const ok = +b.dataset.v === m[1]; el.querySelector('.row-btns').remove(); el.insertAdjacentHTML('beforeend', `<span class="my-st ${m[1] ? 'v' : 'f'}">${m[1] ? 'OUI' : 'NON'}</span>`); $('.my-r', el).innerHTML = `<p><b>${ok ? 'Bien vu.' : 'Perdu !'}</b> ${esc(m[2])}</p>`; }); });
  const maj = () => { const c = $('#iaC').value.trim() || '[mon chapitre]'; $('#iaT').value = `Je suis élève en ${FILIERES[S.filiere].nom} et je révise le bac. ${IA_BESOINS[bes][2](c)} Si tu n'es pas sûr d'une information, dis-le.`; };
  $$('[data-b]').forEach((b) => b.onclick = () => { bes = +b.dataset.b; $$('[data-b]').forEach((x) => { x.classList.toggle('ghost', x !== b); x.setAttribute('aria-pressed', x === b); }); maj(); });
  $('#iaC').oninput = maj; maj();
  $('#iaK').onclick = async () => { if (!$('#iaC').value.trim()) { toast('Écris d\'abord ton chapitre.', 'info'); $('#iaC').focus(); return; } try { await navigator.clipboard.writeText($('#iaT').value); toast('Copié !', 'success'); } catch (e) { $('#iaT').select(); toast('Sélectionne le texte et copie-le.', 'info'); } };
  $$('.ia-e').forEach((el) => { const x = E[+el.dataset.e]; $$('[data-k]', el).forEach((b) => b.onclick = () => { const ok = +b.dataset.k === x.f; $$('[data-k]', el).forEach((y) => { y.disabled = true; if (+y.dataset.k === x.f) y.classList.add('ko'); }); el.lastElementChild.innerHTML = `<p><b>${ok ? 'Trouvée !' : 'Raté : l\'erreur est la phrase en rouge.'}</b> ${esc(x.e)}</p>`; }); });
}
// Après le bac : calendrier Parcoursup, démarches depuis Madagascar, pistes, dossier, lettre
function pageApresBac() {
  const k = 'apresbac-' + (S.user?.id || 'anon'), D = lsGet(k, {}) || {}; D.c ||= {}; D.l ||= {};
  const save = () => lsSet(k, D), jour = new Date(); jour.setHours(0, 0, 0, 0);
  const J = (d) => Math.round((new Date(d + 'T00:00:00') - jour) / 864e5), nx = AB_DATES.findIndex((x) => J(x[0]) >= 0);
  const pr = prem(), P = AB_PISTES[S.filiere.startsWith('generale') ? 'generale' : 'stmg'];
  main().innerHTML = `<section class="page-head"><h1>Après le bac</h1><p class="lead">Choisir, préparer son dossier, ne rater aucune date : tout ce qu'il faut pour Parcoursup, même depuis Madagascar.</p></section>
  ${pr ? `<section class="card pg-lien"><p><b>Tu es en première :</b> tu n'as rien à remplir cette année. Mais tes bulletins de première compteront dans ton dossier. Profites-en pour découvrir les formations.</p></section>` : nx >= 0 ? `<section class="card ph-alerte"><p class="small muted" style="margin:0">Prochaine étape</p><h2 style="margin:4px 0">${esc(AB_DATES[nx][2])}</h2><p style="margin:0"><b>${esc(AB_DATES[nx][1])}</b> · ${J(AB_DATES[nx][0]) ? `dans ${J(AB_DATES[nx][0])} jour${J(AB_DATES[nx][0]) > 1 ? 's' : ''}` : 'c\'est aujourd\'hui'}</p></section>` : `<section class="card pg-lien"><p>Le calendrier 2027 est terminé. Les nouvelles dates paraissent chaque automne sur Parcoursup.</p></section>`}
  <section class="card"><h2>${icon('clock')} Le calendrier 2027</h2><ol class="go-steps">${AB_DATES.map((x, i) => `<li${J(x[0]) < 0 ? ' style="opacity:.6"' : ''}><b>${esc(x[1])} : ${esc(x[2])}${i === nx && !pr ? ' <span class="pill">la prochaine</span>' : ''}</b><span>${esc(x[3])}</span></li>`).join('')}</ol><p class="small muted">Les limites tombent à 23 h 59, heure de Paris.</p></section>
  <section class="card"><h2>${icon('compass')} Quelles démarches pour toi ?</h2><p>Tu passes le bac français. Ensuite, tout dépend de ta nationalité. Touche ta situation : ton choix n'est pas enregistré.</p>
    <div class="es-opts" id="abC">${AB_CAS.map((x) => `<button class="btn sm ghost" data-c="${x[0]}" aria-pressed="false">${esc(x[1])}</button>`).join('')}</div><div id="abR" aria-live="polite"></div>
    <p class="small muted">Ton cas est particulier (double nationalité, candidat individuel, changement de pays) ? Pose la question par écrit à Campus France Madagascar et garde la réponse.</p></section>
  <section class="card"><h2>${icon('target')} ${esc(P.titre)}</h2>${P.l.map((x) => `<details class="etlv-mod" style="margin:8px 0"><summary><b>${esc(x[0])}</b> · ${esc(x[1])}</summary><p>${esc(x[2])}</p><p class="small"><b>Exemples :</b> ${esc(x[3])}</p></details>`).join('')}<p class="small muted">Quelques pistes parmi d'autres. Les noms, les places et les frais changent : la fiche Parcoursup de la formation fait foi.</p></section>
  <section class="card"><h2>${icon('check')} Mon dossier</h2><ul class="pg-list">${AB_DOSSIER.map((t, i) => `<li><label class="pg-item"><input type="checkbox" data-d="${i}" ${D.c[i] ? 'checked' : ''}><span>${esc(t)}</span></label></li>`).join('')}</ul></section>
  <section class="card"><h2>${icon('pen')} Écrire ma lettre de motivation</h2><p>Certaines formations la demandent. Tu as <b>1 500 caractères</b> au maximum dans la plupart des cas : quatre petits paragraphes suffisent. N'écris ni ton nom ni ton prénom.</p>
    ${AB_LETTRE.map(([id, t, h, ph]) => `<label class="field"><span><b>${esc(t)}</b><br><span class="small muted">${esc(h)}</span></span><textarea rows="3" data-l="${id}" maxlength="900" placeholder="${esc(ph)}">${esc(D.l[id] || '')}</textarea></label>`).join('')}
    <p><b id="abN">0</b> / 1 500 caractères</p><div id="abA" aria-live="polite"></div><button class="btn" id="abK">Copier ma lettre</button>
    <p class="small muted">Une lettre par formation : change au moins le premier paragraphe. Fais-la relire par quelqu'un, mais garde tes mots. Le brouillon reste sur cet appareil.</p></section>`;
  $$('[data-c]').forEach((b) => b.onclick = () => { $$('[data-c]').forEach((x) => { x.classList.toggle('ghost', x !== b); x.setAttribute('aria-pressed', x === b); }); $('#abR').innerHTML = `<ol>${AB_CAS.find((x) => x[0] === b.dataset.c)[2].map((t) => `<li>${esc(t)}</li>`).join('')}</ol>`; });
  $$('[data-d]').forEach((b) => b.onchange = () => { D.c[b.dataset.d] = b.checked; save(); });
  const txt = () => AB_LETTRE.map(([id]) => (D.l[id] || '').trim()).filter(Boolean).join('\n\n');
  const maj = () => { const t = txt(), n = t.length, a = AB_CLICHES.filter(([m]) => t.toLowerCase().includes(m)); $('#abN').textContent = n; $('#abN').style.color = n > 1500 ? '#b3261e' : ''; $('#abA').innerHTML = (n > 1500 ? `<p class="es-rappel">${icon('warn')} Il y a ${n - 1500} caractère${n > 1501 ? 's' : ''} de trop.</p>` : '') + a.map(([m, c]) => `<p class="es-rappel">« ${esc(m)} » : ${esc(c)}</p>`).join(''); };
  $$('[data-l]').forEach((x) => x.oninput = () => { D.l[x.dataset.l] = x.value; save(); maj(); }); maj();
  $('#abK').onclick = async () => { if (!txt()) { toast('Écris d\'abord un paragraphe.', 'info'); return; } try { await navigator.clipboard.writeText(txt()); toast('Copié !', 'success'); } catch (e) { toast('La copie n\'a pas marché sur cet appareil.', 'info'); } };
}
// Automatismes de l'épreuve anticipée de maths (1re) : cinq séries sans QCM
function pageAutomatismes() {
  main().innerHTML = `<nav class="crumb"><a href="#matieres">Matières</a> › Automatismes de maths</nav>
  <section class="page-head"><h1>Automatismes de maths, fin de 1re</h1><p class="lead">Pour l'épreuve anticipée : 6 points sur 20, réponses à écrire, sans calculatrice.</p></section>
  <p class="card small"><b>Pour les deux voies, générale et STMG.</b> Depuis cette année, ce n'est plus un QCM : personne ne te propose de réponse. Fais une série par semaine, puis la série mélangée.</p><div id="ph"></div>`;
  rGuide({ id: 'automatismes' }, $('#ph'));
}
// Français 1re : les œuvres du programme national, selon la voie
const gras = (t) => esc(t).replace(/\*([^*]+)\*/g, '<b>$1</b>'), ecoute = `<button class="listen" data-lire="fr" aria-label="Écouter cette partie" title="Écouter">${icon('son')}</button>`;
// Dossier complet : cinq onglets, un seul affiché à la fois
const ONG_OE = [['a', 'Découvrir'], ['b', 'Comprendre'], ['c', 'Expliquer un texte'], ['d', 'L\'écrit'], ['e', 'S\'entraîner'], ['f', 'Prolonger']];
function dossierOeuvre(D, part, P, v) {
  const dates = (L) => `<ol class="oe-fr">${L.map(([d, t]) => `<li><b>${esc(d)}</b> <span>${esc(t)}</span></li>`).join('')}</ol>`, tab = ([H, L]) => `<div class="tbl"><table><thead><tr>${H.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${L.map((l) => `<tr>${l.map((c, j) => (j ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`, N = { mots: 'Les mots pour parler d\'un poème', vers: 'Sept vers à savoir par cœur', jeu: 'À quel poème appartient ce vers ?', preuve: 'un poème', ...D.noms }, S = D.diss, C = D.commentaire, vers = (L) => `<blockquote class="oe-v">${L.map((s) => `<p>${s.split('|').map(esc).join('<br>')}</p>`).join('')}</blockquote>`, plan = (L) => `<ol class="oe-pl">${L.map(([t, l]) => `<li><b>${esc(t)}</b><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('')}</ol>`, qcm = (L, a) => L.map(([q, b, A, w], i) => `<div class="lv-q" data-oq="${a}${i}"><p><b>${i + 1}.</b> ${esc(q)}</p><div class="lv-r">${[b, ...A].map((o, j) => [o, j]).sort(() => Math.random() - .5).map(([o, j]) => `<button type="button" data-j="${j}">${esc(o)}</button>`).join('')}</div><p class="lv-w" role="status" hidden>${esc(w || '')}</p></div>`).join('');
  const V = { a: P.a + part('Sa vie en dates', dates(D.vie)) + part('Ce qui se passe autour de lui', dates(D.monde)) + part('Les mouvements littéraires autour de lui', tab(D.mouvements)) + part('Les gens qui comptent', tab([['Qui ?', 'Son rôle'], D.autour])),
    b: part('Entrer dans le livre', `<p>${esc(D.lire)}</p>${tab(D.livre)}`) + part('Sa façon d\'écrire', D.langue.map(([t, d]) => `<p><b>${esc(t)}.</b> ${gras(d)}</p>`).join('')) + part(N.mots, tab(D.mots)) + part('Comprendre le parcours', D.parcours.map((p) => `<p>${esc(p)}</p>`).join('')) + P.b + part('Des textes voisins, pour le parcours', D.voisins.map(([t, d]) => `<p><b>${esc(t)}.</b> ${esc(d)}</p>`).join('')),
    c: `<p class="muted">C'est l'exercice de l'oral. Choisis un texte, lis-le à voix haute, puis suis les mouvements.</p><div class="jh-p" role="group" aria-label="Choisir un texte">${D.textes.map((T, i) => `<button type="button" data-poeme="${i}" aria-pressed="${!i}">${esc(T.titre)}</button>`).join('')}</div>` + D.textes.map((T, i) => `<div data-vue-po="${i}" ${i ? 'hidden' : ''}>${part(T.titre, vers(T.strophes)) + part('Avant de commencer', `<p>${esc(T.intro)}</p><p><b>La question à poser :</b> ${esc(T.projet)}</p>`) + T.mouv.map(([v, t, L]) => part(`${v} : ${t}`, tab([['Le texte dit', 'Le procédé', 'L\'effet'], L]))).join('') + part('Pour bien le lire', `<p>${esc(T.lecture)}</p>`) + part('Pour conclure', `<p>${esc(T.bilan)}</p><p>${esc(T.lien)}</p>`) + part('La question de grammaire', `<p><b>${esc(T.gram.q)}</b></p><details class="oe-p" data-muet><summary>Voir la réponse</summary><p>${esc(T.gram.r)}</p></details>`)}</div>`).join('') + P.c + part('L\'entretien : cinq questions à préparer', D.entretien.map(([q, a]) => `<p><b>${esc(q)}</b> ${esc(a)}</p>`).join('')),
    d: part('Le commentaire', `<p>${esc(C.consigne)}</p>`) + part(C.texte[0], vers(C.texte[1])) + part('Construire le commentaire', `<p><b>La question à poser :</b> ${esc(C.question)}</p>${plan(C.plan)}`) + part('Un paragraphe rédigé', `<p>${esc(C.paragraphe)}</p><p>Repère les quatre étapes : l'idée, les mots du texte, le procédé, l'effet. Écris le paragraphe suivant de la même façon.</p>`) + (v === 't' ? (D.essai ? part('L\'essai : un sujet', `<p><b>${esc(D.essai.sujet)}</b></p><p>${esc(D.essai.aide)}</p>${plan(D.essai.plan)}<p>${esc(D.essai.fin)}</p>`) : '') : part('La dissertation : un sujet', `<p><b>${esc(S.sujet)}</b></p><p>${esc(S.analyse)}</p>`) + part('Un plan possible', `${plan(S.plan)}<p>${esc(S.ouvre)}</p>`) + part('L\'introduction, rédigée', D.redige.map(([t, d]) => `<p><b>${esc(t)}.</b> ${esc(d)}</p>`).join('')) + part('À toi : deux autres sujets', `<ul>${S.autres.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p>Choisis-en un. Écris seulement trois grandes idées et ${esc(N.preuve)} pour chacune : dix minutes suffisent.</p>`)),
    e: part(N.vers, D.retenir.map(([t, v, p]) => `<p><b>${esc(t)}.</b> « ${esc(v)} » (${esc(p)})</p>`).join('')) + `<article class="lesson"><h2>Cinq questions rapides</h2>${qcm(D.quiz, '')}</article><article class="lesson"><h2>${esc(N.jeu)}</h2>${qcm(D.vers, 'v')}</article>`,
    f: `<p class="muted">Des livres, des films, des tableaux et des choses à créer. Choisis-en un ou deux : ils nourrissent ta copie et ton entretien.</p>` + [...new Set(D.prolonger.map((x) => x[0]))].map((g) => part(g, D.prolonger.filter((x) => x[0] === g).map(([, t, d, c]) => `<div class="oe-pr"><p><b>${esc(t)}</b></p><p>${esc(d)}</p><p><b>À toi.</b> ${esc(c)}</p></div>`).join(''))).join('') + P.d };
  // Espaces insécables : ni guillemet ni « ? » seul en début de ligne (la clé des sons n'en dépend pas)
  return `<div class="seg oe-ong" role="tablist" aria-label="Parties du dossier">${ONG_OE.map(([k, t], i) => `<button role="tab" data-ong="${k}" aria-selected="${!i}">${t}</button>`).join('')}</div>${ONG_OE.map(([k], i) => `<div data-vue-oe="${k}" class="oe-do" ${i ? 'hidden' : ''}>${V[k]}</div>`).join('')}`.replace(/>[^<]+/g, (t) => t.replace(/([«–]) /g, '$1\u00a0').replace(/ ([»;:!?])/g, '\u00a0$1'));
}
function brancherDossier() {
  $$('[data-ong]').forEach((b) => b.onclick = () => { hush(); $$('[data-ong]').forEach((x) => x.setAttribute('aria-selected', x === b)); $$('[data-vue-oe]').forEach((v) => { v.hidden = v.dataset.vueOe !== b.dataset.ong; }); const t = $('.oe-ong'); if (t.getBoundingClientRect().top < 0) t.scrollIntoView(); });
  $$('[data-poeme]').forEach((b) => b.onclick = () => { hush(); $$('[data-poeme]').forEach((x) => x.setAttribute('aria-pressed', x === b)); $$('[data-vue-po]').forEach((v) => { v.hidden = v.dataset.vuePo !== b.dataset.poeme; }); });
  $$('[data-oq] .lv-r button').forEach((o) => o.onclick = () => { const q = o.closest('.lv-q'), w = $('.lv-w', q), bon = o.dataset.j === '0'; o.classList.add(bon ? 'ok' : 'ko'); o.disabled = true; w.dataset.garde ||= w.textContent; w.textContent = bon ? `Oui. ${w.dataset.garde}` : 'Pas encore. Essaie une autre réponse.'; w.hidden = false; if (bon) $$('.lv-r button', q).forEach((x) => { x.disabled = true; }); });
}
const PHOTO_OE = new Set(['rimbaud', 'ponge', 'dorion', 'la-boetie', 'fontenelle', 'graffigny', 'chretien', 'pot-bouille', 'schwarz-bart', 'corneille', 'musset']);
function pageOeuvres(id) {
  const v = S.filiere.startsWith('stmg') ? 't' : 'g', L = OEUVRES.filter((x) => x.v.includes(v)), x = OEUVRES.find((y) => y.id === id), par = (o) => (typeof o.p === 'string' ? o.p : o.p[v] || Object.values(o.p)[0]);
  if (!x) {
    main().innerHTML = `<section class="page-head"><h1>Français</h1><p class="lead">Douze œuvres, quatre genres. Dans chaque genre, ton professeur en choisit une : ouvre celles de ta classe.</p></section>
    ${Object.entries(OBJETS).map(([o, t]) => `<section class="sec"><h2>${esc(t)}</h2><div class="oe-l">${L.filter((y) => y.o === o).map((y) => `<a class="oe ${y.c}" href="#oeuvres--${y.id}">${relief(y.img)}<span><b>${esc(y.t)}</b><span>${esc(y.a)}, ${esc(y.d)}</span><i>${esc(par(y))}</i></span></a>`).join('')}</div></section>`).join('')}
    <section class="sec"><h2>Méthode et langue</h2><p>L'écrit, l'oral, la grammaire, les figures de style et les mouvements littéraires sont dans les fiches.</p><p><a class="btn" href="#fiches-methode">Ouvrir les fiches</a> <a class="btn ghost" href="#fiches-methode--mouvements">Les mouvements littéraires</a></p></section>`; return;
  }
  const i = L.indexOf(x), nx = L[(i + 1) % L.length], dossier = DOSSIERS[x.id], part = (t, h) => `<article class="lesson"><h2>${esc(t)} ${ecoute}</h2>${h}</article>`;
  main().innerHTML = `<nav class="crumb noprint"><a href="#oeuvres">Français</a> › ${esc(OBJETS[x.o].split(',')[0])}</nav>
  <section class="page-head oe-h ${x.c}"><div><h1>${esc(x.t)}</h1><p class="lead">${esc(x.a)}, ${esc(x.d)}</p><p><b>Ton parcours :</b> ${esc(par(x))}</p>${x.note?.[v] ? `<p>${esc(x.note[v])}</p>` : ''}</div>${PHOTO_OE.has(x.id) ? photo(x.id, 'fr', 'oe-ph') : relief(x.img)}</section>
  ${dossier ? dossierOeuvre(dossier, part, { a: `  ${part('En bref', `<p><b>${gras(x.bref)}</b></p><p>${gras(x.auteur)}</p>`)}
  ${part(x.o === 'poesie' || x.o === 'idees' ? 'Le livre' : 'L\'histoire', x.recit.map((p) => `<p>${gras(p)}</p>`).join(''))}
`, b: `  ${part('À repérer', `<div class="tbl"><table><thead><tr>${x.qui[0].map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${x.qui[1].map((l) => `<tr>${l.map((c, j) => (j ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`)}
  ${part('Le lien avec le parcours', x.idees.map(([t, d]) => `<p><b>${esc(t)}.</b> ${esc(d)}</p>`).join(''))}
  ${part('Trois passages à connaître', x.passages.map(([t, d]) => `<p><b>${esc(t)}.</b> ${esc(d)}</p>`).join(''))}
`, c: `  ${part('Si tu la présentes à l\'oral', `<p>${esc(x.oral)}</p>`)}
`, d: `  ${part('Et ailleurs ?', `<p>${esc(x.echo)}</p>`)}
` }, v) : `  ${part('En bref', `<p><b>${gras(x.bref)}</b></p><p>${gras(x.auteur)}</p>`)}
  ${part(x.o === 'poesie' || x.o === 'idees' ? 'Le livre' : 'L\'histoire', x.recit.map((p) => `<p>${gras(p)}</p>`).join(''))}
  ${part('À repérer', `<div class="tbl"><table><thead><tr>${x.qui[0].map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${x.qui[1].map((l) => `<tr>${l.map((c, j) => (j ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`)}
  ${part('Le lien avec le parcours', x.idees.map(([t, d]) => `<p><b>${esc(t)}.</b> ${esc(d)}</p>`).join(''))}
  ${part('Trois passages à connaître', x.passages.map(([t, d]) => `<p><b>${esc(t)}.</b> ${esc(d)}</p>`).join(''))}
  ${x.extrait ? part(x.extrait.titre, `<blockquote>${esc(x.extrait.txt)}</blockquote>`) : ''}
  ${part('Pour réfléchir', `<p><b>${esc(x.sujet)}</b></p><details class="oe-p" data-muet><summary>Voir une piste</summary><p>${esc(x.piste)}</p></details>`)}
  ${part('Si tu la présentes à l\'oral', `<p>${esc(x.oral)}</p>`)}
  ${part('Et ailleurs ?', `<p>${esc(x.echo)}</p>`)}
`}
  <p class="noprint" style="margin-top:26px"><a href="#oeuvres--${nx.id}">Œuvre suivante : ${esc(nx.t)}</a></p>`;
  if (dossier) brancherDossier(dossier);
}
// Fiches méthode : liste, puis une page imprimable par fiche
// Fiches de connaissances rangées avec les méthodes : ce sont des repères, pas des méthodes
const REPERE_FM = ['marges', 'valeur-volume', 'auteurs-gestion', 'auteurs-eco', 'unites', 'figures', 'registres', 'poesie', 'theatre', 'recit', 'mouvements', 'grammaire', 'classes-fonctions', 'relative-completive', 'phrase-complexe', 'negation', 'valeurs-temps', 'mots-analyse'];
function pageFichesMethode(id) {
  if (GUIDES_FR[id]) { main().innerHTML = `<nav class="crumb"><a href="#fiches-methode">Les fiches méthode</a> › <a href="#fiches-methode--${id.slice(3)}">${esc((FM.find((x) => x.id === id.slice(3)) || {}).t || '')}</a> › Entraînement guidé</nav><div id="ph"></div>`; return rGuide({ id }, $('#ph')); }
  const f = FM.find((x) => x.id === id);
  if (!f) {
    pageMethode(true);
    return;
  }
  const i = FM.indexOf(f), nx = FM[(i + 1) % FM.length];
  const pre = f.g === 'francais', rep = REPERE_FM.includes(f.id), mat = { tout: 'methode', eco: 'economie', droit: 'droit', gestion: 'gestion', sciences: 'sciences', anglais: 'anglais', francais: 'francais' }[f.g];
  const num = FM.filter((x) => x.g === f.g).indexOf(f) + 1;
  main().innerHTML = `<nav class="crumb noprint"><a href="#fiches-methode">Méthode</a> › ${esc(f.t)}</nav>${boutonsFiche(GUIDES_FR['fr-' + f.id] ? `<a class="btn ghost" href="#fiches-methode--fr-${f.id}">M'entraîner pas à pas</a>` : '')}
  ${feuille({ mat, code: `${pre ? '1RE' : 'LYCEE'}-${abrege(mat).normalize('NFD').replace(/[^A-Z]/g, '')}-${rep ? 'R' : 'M'}${String(num).padStart(2, '0')}`, ou: [pre ? '1re' : f.g === 'anglais' ? 'Tle' : '1re et Tle', abrege(mat), `${rep ? 'Repères' : 'Méthode'}${f.voie && !/^Les deux/.test(f.voie) ? ', ' + f.voie.split(' (')[0].toLowerCase() : ''}`], titre: f.t, corps:
    `<section class="fi-b fi-r"><p>${esc(f.but)}</p></section>`
    + bloc('Les étapes', etapes(f.etapes.map(([t, d]) => [esc(t), esc(d)])))
    + (f.table ? bloc('À garder sous les yeux', tableau([f.table.h.map((x) => esc(x)), f.table.l.map((r) => r.map((x) => esc(x)))])) : '')
    + bloc('Un exemple corrigé', `<p>${esc(f.texte ? f.ex.replace('@TEXTE', f.texte) : f.ex)}</p><div class="fi-x"><p class="ko"><b>Copie faible</b> ${esc(f.faible)}</p><p class="ok"><b>Copie solide</b> ${esc(f.solide)}</p></div><p><b>Pourquoi ?</b> ${esc(f.pourquoi)}</p>`)
    + bloc('Des débuts de phrase', liste(f.phrases.map((x) => esc(x))))
    + bloc('Le piège', `<p>${esc(f.piege)}</p>`, 'fi-p')
    + bloc('À toi', `<p>${esc(f.essai.q)}</p><div class="fi-lignes"></div>`, 'fi-papier') })}
  <section class="noprint" style="margin-top:34px"><h2>À toi</h2><p>${esc(f.essai.q)}</p><label class="field"><span class="small muted">Écris d'abord ta réponse</span><textarea rows="3" id="fmT"></textarea></label><button class="btn" id="fmB">Comparer avec une réponse possible</button><div id="fmR" aria-live="polite"></div></section>
  <p class="noprint" style="margin-top:26px"><a href="#fiches-methode--${nx.id}">Fiche suivante : ${esc(nx.t)}</a></p>`;
  $('#fmB').onclick = () => { $('#fmR').innerHTML = `<p class="gd-red" style="margin-top:12px">${esc(f.essai.r)}</p>`; };
  $('#pr').onclick = imprimer;
}
// Ouvrir les yeux : une curiosité par semaine, un carnet d'actualité, des sources gratuites
const curioIdx = () => { const d = new Date(), n = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 21)) / 6048e5), L = CURIOSITES.length; return ((n % L) + L) % L; };
function pageCulture() {
  const k = 'culture-' + (S.user?.id || 'anon'), D = lsGet(k, {}) || {}; D.n ||= []; D.p ||= {}; const save = () => lsSet(k, D), w = curioIdx();
  const cu = (c) => `<p>${esc(c[1])}</p><p class="es-rappel"><b>À discuter :</b> ${esc(c[2])}</p><p class="small muted">Utile pour : ${esc(c[3])}. <a href="#${c[4]}">Voir le cours lié</a></p>`;
  main().innerHTML = `<section class="page-head"><h1>Ouvrir les yeux</h1><p class="lead">Pas besoin de prendre l'avion pour découvrir le monde. Dix minutes par semaine et un peu de curiosité suffisent pour commencer.</p></section>
  <section class="card ph-alerte"><p class="small muted" style="margin:0">La curiosité de la semaine</p><h2 style="margin:4px 0 8px">${esc(CURIOSITES[w][0])}</h2>${cu(CURIOSITES[w])}</section>
  <section class="card"><h2>${icon('pen')} Mon carnet d'actualité</h2><p>Une nouvelle par semaine, cinq réponses courtes. En juin, tu auras des dizaines d'exemples pour tes copies et pour le Grand oral.</p>
    ${CARNET.map(([id, t, h]) => `<label class="field"><span><b>${esc(t)}</b> <span class="small muted">${esc(h)}</span></span><textarea rows="2" data-n="${id}" maxlength="400"></textarea></label>`).join('')}
    <div class="row-btns"><button class="btn" id="cuA">Ajouter à mon carnet</button><button class="btn ghost" id="cuC">Tout copier</button></div><div id="cuL"></div><p class="small muted">Ton carnet reste sur cet appareil : copie-le de temps en temps.</p></section>
  <section class="card"><h2>${icon('compass')} Où regarder, écouter, lire ?</h2>${SOURCES_ACTU.map(([t, u, d]) => `<p><a href="${u}" target="_blank" rel="noopener"><b>${esc(t)} ↗</b></a><br>${esc(d)}</p>`).join('')}<p class="small muted">Peu de connexion ? Télécharge l'audio à l'école ou avec un Wi-Fi, puis écoute-le hors ligne. La radio fonctionne aussi très bien.</p></section>
  <section class="card"><h2>${icon('check')} Six petits pas</h2><ul class="pg-list">${PETIT_PAS.map((t, i) => `<li><label class="pg-item"><input type="checkbox" data-p="${i}" ${D.p[i] ? 'checked' : ''}><span>${esc(t)}</span></label></li>`).join('')}</ul></section>
  <section class="card"><h2>${icon('layers')} Toutes les curiosités</h2>${CURIOSITES.map((c) => `<details class="ph-n"><summary><b>${esc(c[0])}</b></summary>${cu(c)}</details>`).join('')}</section>
  <section class="card"><h2>${icon('user')} En classe : le rituel de dix minutes</h2><ol><li><b>2 min :</b> un élève lit la curiosité de la semaine ou présente une nouvelle.</li><li><b>1 min :</b> on situe le lieu sur une carte.</li><li><b>5 min :</b> on discute la question. Chacun doit reprendre l'idée du précédent avant de donner la sienne.</li><li><b>2 min :</b> on note un mot nouveau et le cours auquel on peut relier l'histoire.</li></ol><p class="small muted">L'enseignant n'a pas besoin de connaître la réponse : chercher ensemble fait partie de l'exercice.</p></section>`;
  const liste = () => { $('#cuL').innerHTML = D.n.length ? `<h3 style="margin-top:16px">${D.n.length} nouvelle${D.n.length > 1 ? 's' : ''}</h3>` + D.n.map((x, i) => `<details class="ph-n"><summary><b>${esc((x.quoi || 'Sans titre').slice(0, 70))}</b> <span class="small muted">${esc(x.d)}</span></summary>${CARNET.map(([id, t]) => x[id] ? `<p><b>${esc(t)}</b><br>${esc(x[id])}</p>` : '').join('')}<button class="btn sm ghost" data-x="${i}">Supprimer</button></details>`).join('') : ''; $$('[data-x]').forEach((b) => b.onclick = () => { D.n.splice(+b.dataset.x, 1); save(); liste(); }); };
  $('#cuA').onclick = () => { const x = { d: new Date().toLocaleDateString('fr-FR') }; $$('[data-n]').forEach((t) => { x[t.dataset.n] = t.value.trim(); }); if (!x.quoi) { toast('Écris au moins ce qui s\'est passé.', 'info'); return; } D.n.unshift(x); save(); $$('[data-n]').forEach((t) => { t.value = ''; }); liste(); toast('Ajouté à ton carnet !', 'success'); };
  $('#cuC').onclick = async () => { if (!D.n.length) { toast('Ton carnet est vide pour l\'instant.', 'info'); return; } try { await navigator.clipboard.writeText(D.n.map((x) => x.d + '\n' + CARNET.filter(([id]) => x[id]).map(([id, t]) => `${t} ${x[id]}`).join('\n')).join('\n\n')); toast('Copié !', 'success'); } catch (e) { toast('La copie n\'a pas marché sur cet appareil.', 'info'); } };
  $$('[data-p]').forEach((b) => b.onchange = () => { D.p[b.dataset.p] = b.checked; save(); }); liste();
}
// Méthode : trois parties dans l'ordre (réviser, répondre à l'examen, aller plus loin)
const FM_COURT = { tout: 'Toutes matières', gestion: 'Gestion', eco: 'Économie', droit: 'Droit', sciences: 'Sciences', anglais: 'Anglais', francais: 'Français' };
const fmGroupes = () => (S.filiere === 'generale1' ? ['tout', 'francais', 'sciences', 'anglais'] : S.filiere === 'generale' ? ['tout', 'sciences', 'anglais', 'gestion', 'francais'] : S.filiere === 'stmg1' ? ['tout', 'francais', 'gestion', 'eco', 'droit', 'anglais', 'sciences'] : ['tout', 'gestion', 'eco', 'droit', 'anglais', 'sciences', 'francais']);
const ligne = (href, t, d = '', sur = '') => `<a class="li-a" href="${href}"><span>${sur ? `<small>${sur}</small>` : ''}<b>${t}</b>${d ? `<span>${d}</span>` : ''}</span><i aria-hidden="true">›</i></a>`;
const pastilles = (L, cur, att) => `<div class="jh-p" role="group">${L.map(([k, l]) => `<button type="button" aria-pressed="${k === cur}" data-${att}="${k}">${esc(l)}</button>`).join('')}</div>`;
function pageMethode(versFiches) {
  const gs = fmGroupes(); let g = lsGet('fm-groupe', 'tout'); if (!gs.includes(g)) g = 'tout';
  main().innerHTML = `<section class="page-head"><h1>Méthode</h1><p class="lead">Comment réviser, puis comment répondre à l'examen.</p></section>
  <section class="sec"><h2>1. Réviser en 3 étapes</h2>
  <div class="me-3">${[['Comprendre', 'Lis le cours une fois, calmement. Si un passage bloque, ouvre «\u00a0Autrement dit\u00a0» ou regarde le schéma.'], ['Mémoriser', 'Fais ta fiche avec tes mots, puis entraîne-toi avec les flashcards.'], ['Vérifier', 'Fais le quiz sans le cours. Ce que tu rates devient ta liste de notions à revoir.']].map(([t, d], i) => `<div class="card"><span class="num big">${i + 1}</span><div><b>${t}</b><p>${d}</p></div></div>`).join('')}</div>
  <p class="muted">Pour rester concentré, lance le minuteur ${icon('clock')} en haut de l'écran : il te suit sur toutes les pages.</p></section>
  <section class="sec" id="meV"><h2>2. Comprendre avec une vidéo</h2><p class="muted">Quand le cours ne passe pas, change d'explication.</p>${videosConseil()}</section>
  <section class="sec" id="meF"><h2>3. Répondre à l'examen</h2><p class="muted">Dans chaque fiche : une copie faible, une copie solide, et pourquoi.</p><div id="meL"></div></section>
  <section class="sec"><h2>4. Pour aller plus loin</h2><div class="li">${ligne('#sans-panique', 'Le bac sans panique', 'Les idées reçues sur le bac, puis ton objectif.')}${ligne('#apres-bac', 'Après le bac', 'Parcoursup 2027 et les démarches depuis Madagascar.')}${ligne('#ia', 'Réviser avec l\'IA sans se faire avoir', 'Ce qui aide et ce qui piège.')}${ligne('#culture', 'Ouvrir les yeux', 'Une curiosité par semaine et ton carnet d\'actualité.')}</div></section>`;
  const autre = S.filiere.startsWith('generale') ? /^Voie technologique/ : /^Voie générale/;
  const vue = () => {
    const m = lsGet('fm-vue', 'livre') === 'liste' ? 'liste' : 'livre';
    $('#meL').innerHTML = `<div class="lv-h"><div class="seg" role="tablist" aria-label="Affichage">${[['livre', 'Livre'], ['liste', 'Liste']].map(([k, t]) => `<button role="tab" aria-selected="${k === m}" data-vue="${k}">${t}</button>`).join('')}</div></div><div id="meZ"></div>`;
    $$('[data-vue]').forEach((b) => b.onclick = () => { lsSet('fm-vue', b.dataset.vue); vue(); $(`[data-vue="${b.dataset.vue}"]`).focus({ preventScroll: true }); });
    if (m === 'liste') liste(); else livreMethode($('#meZ'), gs.map((k) => [k, k === 'gestion' && S.filiere.startsWith('generale') ? 'Chiffres et documents' : FM_COURT[k], FM.filter((x) => x.g === k && !autre.test(x.voie || ''))]), { qui: S.user?.id || 'anon', guides: new Set(Object.keys(GUIDES_FR).map((x) => x.slice(3))) });
  };
  const liste = () => {
    $('#meZ').innerHTML = `${pastilles(gs.map((k) => [k, k === 'gestion' && S.filiere.startsWith('generale') ? 'Chiffres et documents' : FM_COURT[k]]), g, 'g')}<div class="li">${FM.filter((x) => x.g === g).map((x) => ligne(`#fiches-methode--${x.id}`, esc(x.t), esc(x.but), x.voie ? esc(x.voie) : '')).join('')}</div>`;
    $$('[data-g]').forEach((b) => b.onclick = () => { g = b.dataset.g; lsSet('fm-groupe', g); liste(); $(`[data-g="${g}"]`).focus({ preventScroll: true }); });
  };
  vue();
  if (versFiches === true || versFiches === 'videos') requestAnimationFrame(() => requestAnimationFrame(() => $(versFiches === true ? '#meF' : '#meV')?.scrollIntoView()));
}
let TIMERS = [];
// Minuteur de concentration : bouton en haut de toutes les pages, durées au choix (25/5 conseillé),
// pastille flottante qui garde son état si on change de page ou recharge.
const minuteur = (() => {
  const MODELES = [[25, 5, 'Conseillé'], [15, 3, 'Court'], [45, 10, 'Long']];
  const st = { on: false, run: false, work: true, left: 1500, fin: 0, t: 25, p: 5, ...(lsGet('mnt', null) || {}) }; let iv = null, son = null;
  const save = () => lsSet('mnt', st), duree = () => (st.work ? st.t : st.p) * 60;
  const reste = () => (st.run ? Math.max(0, Math.ceil((st.fin - Date.now()) / 1000)) : st.left);
  const fmt = (x) => String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0');
  const lancer = () => { try { son ||= new (window.AudioContext || window.webkitAudioContext)(); son.resume(); } catch (e) { /* sans son */ } st.fin = Date.now() + st.left * 1000; st.run = true; };
  const pauser = () => { st.left = reste(); st.run = false; };
  const bip = () => { try { [0, .35, .7].forEach((d) => { const o = son.createOscillator(), g = son.createGain(); o.frequency.value = 740; g.gain.setValueAtTime(.18, son.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, son.currentTime + d + .28); o.connect(g).connect(son.destination); o.start(son.currentTime + d); o.stop(son.currentTime + d + .3); }); } catch (e) { /* sans son */ } try { navigator.vibrate?.(300); } catch (e) { /* rien */ } };
  function dessin() {
    const el = $('#mnt'); if (!el) return;
    el.hidden = !st.on; $('#mntBtn')?.classList.toggle('on', st.on); if (el.hidden) return;
    el.className = 'mnt ' + (st.work ? 'w' : 'p');
    el.innerHTML = `<button class="mnt-t" data-m="reg" aria-label="Régler le minuteur"><b>${fmt(reste())}</b><small>${st.work ? 'Travail' : 'Pause'}${st.run ? '' : ' · arrêté'}</small></button><button class="mnt-b" data-m="go" aria-label="${st.run ? 'Mettre en pause' : 'Reprendre'}">${st.run ? '❚❚' : '▶'}</button><button class="mnt-b" data-m="x" aria-label="Fermer le minuteur">✕</button>`;
    el.querySelectorAll('[data-m]').forEach((b) => b.onclick = () => { const m = b.dataset.m;
      if (m === 'reg') return panneau();
      if (m === 'go') { if (st.run) pauser(); else lancer(); }
      if (m === 'x') { st.on = false; st.run = false; st.work = true; st.left = st.t * 60; }
      save(); dessin(); });
  }
  function panneau() {
    const D = $('#mntP'); let t = st.t, p = st.p;
    const borne = (v, a, b) => Math.min(b, Math.max(a, v));
    const vue = () => {
      const pas = (k, nom, v) => `<div class="mp-pas"><span>${nom}</span><button type="button" data-k="${k}" data-d="-1" aria-label="${nom} : moins">−</button><b aria-live="polite">${v} min</b><button type="button" data-k="${k}" data-d="1" aria-label="${nom} : plus">+</button></div>`;
      D.innerHTML = `<div class="mp-h"><h2>Minuteur</h2><button type="button" class="mnt-b" id="mpX" aria-label="Fermer">✕</button></div>
      <div class="mp-m">${MODELES.map(([a, b, l]) => `<button type="button" data-a="${a}" data-b="${b}" aria-pressed="${a === t && b === p}"><b>${a} / ${b}</b><small>${l}</small></button>`).join('')}</div>
      ${pas('t', 'Travail', t)}${pas('p', 'Pause', p)}
      <p class="small muted">À la fin du travail, la pause démarre toute seule, puis le travail reprend.</p>
      <button type="button" class="btn wide" id="mpG">${st.on ? 'Recommencer avec ces durées' : 'Démarrer'}</button>`;
      $('#mpX').onclick = () => D.close();
      D.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => { t = +b.dataset.a; p = +b.dataset.b; vue(); });
      D.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => { const k = b.dataset.k, d = +b.dataset.d; if (k === 't') t = borne(t + d * 5, 5, 90); else p = borne(p + d, 1, 30); vue(); $(`[data-k="${k}"][data-d="${d}"]`, D).focus(); });
      $('#mpG').onclick = () => { Object.assign(st, { t, p, on: true, work: true, left: t * 60 }); lancer(); save(); D.close(); dessin(); };
    };
    vue(); if (!D.open) D.showModal();
  }
  function tick() {
    if (!st.on) return;
    if (st.run && reste() <= 0) { st.work = !st.work; st.left = duree(); st.fin = Date.now() + st.left * 1000; save(); bip(); toast(st.work ? `C'est reparti pour ${st.t} minutes.` : `Bravo ! Pause de ${st.p} minute${st.p > 1 ? 's' : ''}.`, 'info'); return dessin(); }
    const b = $('#mnt b'); if (b) b.textContent = fmt(reste());
  }
  return { panneau, dessin, start() { if (!iv) iv = setInterval(tick, 1000); $('#mntBtn').onclick = panneau; $('#mntP').onclick = (e) => { if (e.target.id === 'mntP') e.target.close(); }; dessin(); } };
})();

// ---------------------------------------------------------------------
// Recherche, favoris
// ---------------------------------------------------------------------
let INDEX = null;
function buildIndex() {
  INDEX = [];
  Object.values(CHAPTERS).forEach((c) => {
    const s = subjectOf(c.id);
    INDEX.push({ href: `#chapitre-${c.id}`, title: c.title, sub: s.nom, text: strip(c.intro), w: 3 });
    c.sections.forEach((x, i) => INDEX.push({ href: `#chapitre-${c.id}--cours`, title: `${c.title} · ${x.t}`, sub: s.nom, text: strip(x.html + ' ' + (c.detail?.[i] || '')) + ' ' + x.autrement, w: 2 }));
    c.defs.forEach((d) => INDEX.push({ href: `#chapitre-${c.id}--cours`, title: d[0], sub: `Définition · ${s.nom}`, text: strip(d[1]), w: 4 }));
  });
  OEUVRES.filter((x) => x.v.includes(S.filiere.startsWith('stmg') ? 't' : 'g')).forEach((x) => INDEX.push({ href: `#oeuvres--${x.id}`, title: `${x.t}, ${x.a}`, sub: 'Français, œuvre', text: [x.bref, x.auteur, ...x.recit, ...x.idees.flat()].join(' '), w: 4 }));
  LECONS_BASES.forEach((x) => INDEX.push({ href: `#espagnol--bases--${x.id}`, title: x.t, sub: 'Espagnol, les bases', text: [...x.r, x.ojo, ...x.tb.l.flat()].join(' ').replace(/\*/g, ''), w: 3 }));
  FM.forEach((f) => INDEX.push({ href: `#fiches-methode--${f.id}`, title: f.t, sub: 'Fiche méthode', text: f.but + ' ' + f.etapes.flat().join(' '), w: 3 }));
  CURIOSITES.forEach((c) => INDEX.push({ href: '#culture', title: c[0], sub: 'Curiosité', text: c[1], w: 2 }));
  INDEX.push({ href: '#automatismes', title: 'Automatismes de maths (1re)', sub: 'Cinq séries sans QCM, sans calculatrice', text: 'épreuve anticipée mathématiques calcul mental pourcentages fractions fonctions probabilités première', w: 3 });
  if (jourJOuvert()) Object.entries(JOURJ).forEach(([k, J]) => INDEX.push({ href: `#jour-j--${k}`, title: `Le jour J : ${J.nom}`, sub: 'Coefficients, déroulé, notation', text: 'examen épreuve coefficient jury grille convocation bac ' + J.ep.map((e) => e.t + ' ' + e.d).join(' '), w: 3 }));
  NOTIONS.forEach((n) => INDEX.push({ href: `#philo--${n.k}`, title: n.nom, sub: 'Philosophie · Terminale', text: [n.q, n.def, ...n.dist, ...n.auteurs.flat(), ...n.sujets, ...(LECONS[n.k] ? LECONS[n.k][1].flat() : [])].join(' ').replace(/<[^>]+>/g, ''), w: 3 }));
  SUBJECTS.forEach((s) => { INDEX.push({ href: `#matiere-${s.id}`, title: s.nom, sub: voieDe(s).nom, text: s.chapitres.map((c) => c.t).join(' '), w: 3 }); s.chapitres.filter((c) => !c.id).forEach((c) => INDEX.push({ href: `#matiere-${s.id}`, title: c.t, sub: `${s.nom} · bientôt`, text: '', w: 1 })); });
}
function search(q) {
  if (!INDEX) buildIndex();
  const words = norm(q).split(/\s+/).filter((w) => w.length > 1); if (!words.length) return [];
  return INDEX.map((e) => {
    const T = norm(e.title), X = norm(e.text); let sc = 0;
    for (const w of words) { if (T.includes(w)) sc += 5 * e.w; else if (X.includes(w)) sc += e.w; else return null; }
    const pos = X.indexOf(words[0]); const snip = pos >= 0 ? e.text.slice(Math.max(0, pos - 60), pos + 120) : e.text.slice(0, 160);
    return { ...e, sc, snip };
  }).filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 30);
}
function pageRecherche() {
  const q = S.query;
  main().innerHTML = `<section class="page-head"><h1>Recherche</h1>
    <form id="sf" class="search-big" role="search"><label class="sr" for="sq">Rechercher une notion</label><input id="sq" type="search" value="${esc(q)}" placeholder="Une notion, une définition, un chapitre…">${'<button class="btn">Rechercher</button>'}</form></section><div id="res"></div>`;
  const run = () => {
    const v = $('#sq').value.trim(); S.query = v;
    const R = search(v);
    $('#res').innerHTML = !v ? '<p class="muted">Essaie : « dol », « crossing-over », « gendarmes », « ciblage ».</p>'
      : R.length ? `<p class="muted small">${R.length} résultat${R.length > 1 ? 's' : ''}</p><ul class="results">${R.map((r) => `<li><a class="card" href="${r.href}"><span class="muted small">${esc(r.sub)}</span><b>${esc(r.title)}</b>${r.snip ? `<span class="small">…${esc(r.snip)}…</span>` : ''}</a></li>`).join('')}</ul>`
      : `<div class="empty">${mascot(90, 'calme')}<p>Aucun résultat pour « ${esc(v)} ». Vérifie l'orthographe ou essaie un mot plus court.</p></div>`;
  };
  $('#sf').onsubmit = (e) => { e.preventDefault(); run(); };
  $('#sq').oninput = run; run(); $('#sq').focus();
}
function pageFavoris() {
  if (!S.user) return needLogin('tes favoris');
  const F = [...S.fav].filter((id) => META[id]);
  main().innerHTML = `<section class="page-head"><h1>Mes favoris</h1></section>${F.length ? `<div class="grid4">${F.map(chapterCard).join('')}</div>` : `<div class="empty">${mascot(90, 'calme')}<p>Aucun favori pour l'instant. Clique sur l'étoile d'un chapitre pour le retrouver ici.</p><a class="btn" href="#matieres">Parcourir les matières</a></div>`}`;
}

// ---------------------------------------------------------------------

// ---------------------------------------------------------------------
// Fiches de révision prêtes à imprimer (A4, 2 pages maximum)
// ---------------------------------------------------------------------
const POSTIT = ['#fff3a8', '#ffd6e0', '#cdeffd', '#d9f7c8', '#ffe1c2', '#e6dcff'];
// Fiches : la classe de l'élève seulement, une matière à la fois
const voiesFiches = () => filieresOuvertes();
const FM_DE = [[/^(management|sgn|msgn|mercatique)/, 'gestion'], [/^economie/, 'eco'], [/^droit/, 'droit'], [/^(pc|svt|es|maths)/, 'sciences'], [/^francais/, 'francais'], [/^anglais/, 'anglais']];
function pageFiches() {
  const V = voiesFiches(); let v = lsGet('fiches-voie', V[0]); if (!V.includes(v)) v = V[0];
  main().innerHTML = `<section class="page-head mt-h"><div><h1>Fiches</h1><p class="lead">Le cours, les repères à connaître et les méthodes. Deux pages au plus, prêtes à imprimer.</p></div><div id="fiV"></div></section><div id="fiL"></div>
  <details class="card"><summary><b>Faire une bonne fiche soi-même</b></summary><ul>${[['Une page maximum', 'si ça ne tient pas sur une page, c\'est que tu recopies le cours.'], ['Avec tes mots', 'reformuler oblige à comprendre ; recopier, non.'], ['Un titre précis', 'une fiche = une idée : un chapitre, un auteur, une formule, un processus.'], ['Trois questions au dos', 'pour te tester plus tard.']].map(([t, d]) => `<li><b>${t} :</b> ${d}</li>`).join('')}</ul></details>`;
  const affiche = () => {
    const M = [...SUBJECTS.filter((s) => deVoie(s, v) && s.chapitres.some((c) => c.id && META[c.id])), ...(v.endsWith('1') ? [{ id: 'francais', nom: 'Français', chapitres: [] }] : []), { id: 'anglais', nom: 'Anglais', chapitres: [] }, { id: 'methode', nom: 'Toutes matières', chapitres: [] }];
    let m = lsGet('fiches-matiere', ''); if (!M.some((s) => s.id === m)) m = M[0].id;
    const s = M.find((x) => x.id === m), g = m === 'methode' ? 'tout' : (FM_DE.find(([r]) => r.test(m)) || [])[1], F = FM.filter((x) => x.g === g), R = REP.filter((r) => r.s.includes(m));
    const [b, d, l] = teinte(m), cours = s.chapitres.map((c, i, A) => (c.id && META[c.id] && A.findIndex((x) => x.id === c.id) === i ? `<div class="fl"><a class="li-a" href="#fiche-${c.id}"><span><small>Chapitre ${i + 1}</small><b>${esc(META[c.id].title)}</b></span><i aria-hidden="true">›</i></a><p><a href="#fiche-${c.id}--schema">Le schéma</a><a href="#fiche-${c.id}--mots">Les mots</a></p></div>` : '')).join('');
    const rep = R.map((r) => ligne(`#repere-${r.id}--${m}`, esc(r.t), '', r.k)).join('') + F.filter((x) => REPERE_FM.includes(x.id)).map((x) => ligne(`#fiches-methode--${x.id}`, esc(x.t), '', 'À connaître')).join(''), met = F.filter((x) => !REPERE_FM.includes(x.id)).map((x) => ligne(`#fiches-methode--${x.id}`, esc(x.t), esc(x.but))).join('');
    const partie = (t, d2, L) => (L ? `<section class="fi-s"><h2>${t}</h2><p class="muted">${d2}</p><div class="li">${L}</div></section>` : '');
    $('#fiV').innerHTML = V.length > 1 ? `<div class="seg">${V.map((k) => `<button aria-selected="${k === v}" role="tab" data-v="${k}">${FILIERES[k].nom}</button>`).join('')}</div>` : '';
    $('#fiL').innerHTML = `${pastilles(M.map((x) => [x.id, x.id === 'msgn' ? 'Gestion' : x.nom.replace(' (spécialité)', '')]), m, 'm')}<div style="--tb:${b};--td:${d};--tl:${l}">${partie('Repères', 'Formules, frises, comparaisons, processus : à connaître par cœur.', rep)}${partie('Fiches de cours', 'Une par chapitre, avec son schéma et ses mots.', cours)}${partie('Méthodes', 'Une copie faible, une copie solide, et pourquoi.', met)}</div>`;
    $$('[data-v]').forEach((x) => x.onclick = () => { v = x.dataset.v; lsSet('fiches-voie', v); affiche(); });
    $$('[data-m]', $('#fiL')).forEach((x) => x.onclick = () => { const k = x.dataset.m; lsSet('fiches-matiere', k); affiche(); $(`[data-m="${k}"]`)?.focus({ preventScroll: true }); });
  };
  affiche();
}

function pageFicheIllustree(arg) {
  const [id, quoi] = arg.split('--'), c = CHAPTERS[id], s = c && subjectOf(id); if (!c) return notFound();
  if (!quoi && RICHE[id]) return go(`chapitre-${id}--fiche`);
  const cl = classeDe(s), html = quoi === 'schema' ? ficheSchema(c, s, cl) : quoi === 'mots' ? ficheMots(c, s, cl) : ficheHtml(c, s, cl); if (!html) return notFound();
  const lien = (q, t) => ((quoi || '') === q ? '' : `<a class="btn ghost" href="#fiche-${id}${q ? '--' + q : ''}">${t}</a>`);
  main().innerHTML = `<nav class="crumb noprint"><a href="#fiches">Fiches</a> › ${esc(s.nom)}</nav>${boutonsFiche(`${lien('', 'La fiche de cours')}${filDe(c) ? lien('schema', 'Le schéma') : ''}${lien('mots', 'Tous les mots')}<a class="btn ghost" href="#chapitre-${id}">Le chapitre</a>`)}${html}`;
  $('#pr').onclick = imprimer;
}
// Repères : formules, frises, comparaisons, processus (js/content/reperes.js)
const repereCode = (r, s) => codeDe(s, 'R' + String(REP.filter((x) => x.s.includes(s.id)).indexOf(r) + 1).padStart(2, '0'));
function pageRepere(arg) {
  const [id, m] = arg.split('--'), r = REP.find((x) => x.id === id); if (!r) return notFound();
  const ok = r.s.map((k) => SUBJECTS.find((x) => x.id === k)).filter((x) => !S.user || matiereOuverte(x)), s = ok.find((x) => x.id === m) || ok.find((x) => deVoie(x, S.filiere)) || ok[0]; if (!s) return pageVerrou();
  main().innerHTML = `<nav class="crumb noprint"><a href="#fiches">Fiches</a> › ${esc(s.nom)}</nav>${boutonsFiche()}${feuille({ mat: s.id, code: repereCode(r, s), ou: [classeDe(s), abrege(s.id), r.th], titre: r.t, corps: corpsRepere(r) })}`;
  $('#pr').onclick = imprimer;
}

// Générateur de fiches (retiré du menu, conservé pour les fiches déjà enregistrées)
// ---------------------------------------------------------------------
const GEN_SECTIONS = [['plan', 'Plan du cours'], ['definitions', 'Définitions'], ['importants', 'À retenir'], ['formules', 'Formules et règles'], ['exemples', 'Exemples'], ['questions', 'Je me teste']];
function pageGenerateur() {
  if (!S.editFiche) return go('fiches'); // plus de création de fiche : seulement relire une fiche déjà enregistrée
  const editing = S.editFiche;
  main().innerHTML = `<section class="page-head"><h1>${icon('sparkle')} Générateur de fiches</h1><p class="lead">Colle ton cours ou importe un fichier texte. DÉCLIC repère les titres, les définitions, les formules, les exemples et les points importants, puis te propose une fiche que tu vérifies et corriges.</p></section>
  <div class="gen ${editing ? 'has-result' : ''}">
    <section class="card gen-in">
      <label class="field"><span>Titre de la fiche (facultatif)</span><input id="gt" maxlength="150" placeholder="Ex. : La segmentation"></label>
      <label class="field"><span>Matière</span><select id="gm"><option value="">Choisir…</option>${SUBJECTS.map((s) => `<option value="${s.id}">${esc(s.nom)}</option>`).join('')}<option value="autre">Autre</option></select></label>
      <label class="field"><span>Ton cours</span><textarea id="gc" rows="12" placeholder="Colle ici le texte de ton cours…"></textarea></label>
      <div class="row-btns"><label class="btn ghost file-btn">${icon('file')} Importer un fichier .txt ou .md<input type="file" id="gf" accept=".txt,.md,text/plain,text/markdown"></label><button class="btn ghost" id="gex">Essayer avec un exemple</button></div>
      <p class="small muted">Pour un PDF ou un document Word, ouvre-le, sélectionne tout le texte et colle-le ici.</p>
      <p class="err" id="gerr" role="alert"></p>
      <button class="btn big" id="ggo">${icon('sparkle')} Générer ma fiche</button>
    </section>
    <section id="gout"></section>
  </div>`;
  $('#gex').onclick = () => { $('#gc').value = EXEMPLE_COURS; $('#gm').value = 'mercatique'; };
  $('#gf').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 500000) { $('#gerr').textContent = 'Fichier trop lourd (500 Ko maximum).'; return; }
    if (!/\.(txt|md)$/i.test(f.name) && !/^text\//.test(f.type)) { $('#gerr').textContent = 'Format non pris en charge : utilise un fichier .txt ou .md, ou colle ton texte.'; return; }
    $('#gc').value = await f.text(); $('#gerr').textContent = '';
  };
  $('#ggo').onclick = () => {
    const txt = $('#gc').value.trim();
    if (txt.length < 80) { $('#gerr').textContent = 'Colle un cours un peu plus long (au moins quelques phrases).'; return; }
    $('#gerr').textContent = '';
    const f = generateFiche(txt, $('#gt').value.trim());
    const n = f.definitions.length + f.importants.length + f.exemples.length + f.formules.length;
    if (!n) toast('Peu d\'éléments repérés : complète la fiche à la main.', 'info');
    editor({ titre: f.titre, matiere: $('#gm').value, contenu: f });
  };
  if (editing) { editor(editing); S.editFiche = null; }
}
function editor(fiche) {
  const C = fiche.contenu; ['plan', 'definitions', 'importants', 'formules', 'exemples', 'questions'].forEach((k) => C[k] ||= []);
  const out = $('#gout'); $('.gen').classList.add('has-result');
  const draw = () => {
    out.innerHTML = `<div class="card gen-res">
      <div class="warn">${icon('eye')} <span><b>Vérifie chaque ligne.</b> Le générateur repère des formes de phrases, il ne comprend pas le cours : corrige, supprime ou ajoute ce qu'il faut.</span></div>
      <label class="field"><span>Titre</span><input id="et" maxlength="150" value="${esc(fiche.titre)}"></label>
      ${GEN_SECTIONS.map(([k, lab]) => `<fieldset class="eds"><legend>${lab} <span class="muted small">(${C[k].length})</span></legend>
        ${C[k].map((it, i) => k === 'definitions' ? `<div class="erow def"><input data-k="${k}" data-i="${i}" data-f="terme" value="${esc(it.terme)}" aria-label="Terme"><textarea data-k="${k}" data-i="${i}" data-f="def" rows="2" aria-label="Définition">${esc(it.def)}</textarea><button class="icon-only del" data-k="${k}" data-i="${i}" aria-label="Supprimer">${icon('x')}</button></div>`
          : `<div class="erow"><textarea data-k="${k}" data-i="${i}" rows="1" aria-label="${lab}">${esc(it)}</textarea><button class="icon-only del" data-k="${k}" data-i="${i}" aria-label="Supprimer">${icon('x')}</button></div>`).join('')}
        <button class="link add" data-k="${k}">+ Ajouter</button></fieldset>`).join('')}
      <p class="err" id="eerr" role="alert"></p>
      <div class="row-btns"><button class="btn" id="esave">${icon('check')} ${fiche.id ? 'Enregistrer les modifications' : 'Enregistrer dans mon espace'}</button><button class="btn ghost" id="ecopy">Copier</button><button class="btn ghost" id="eprint">Imprimer</button></div></div>`;
    const grow = (t) => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 3 + 'px'; };
    $$('textarea', out).forEach(grow);
    $$('[data-f],textarea[data-k]', out).forEach((x) => x.oninput = () => { if (x.tagName === 'TEXTAREA') grow(x); const k = x.dataset.k, i = +x.dataset.i; if (k === 'definitions') C[k][i][x.dataset.f] = x.value; else C[k][i] = x.value; });
    $('#et', out).oninput = (e) => fiche.titre = e.target.value;
    $$('.del', out).forEach((b) => b.onclick = () => { C[b.dataset.k].splice(+b.dataset.i, 1); draw(); });
    $$('.add', out).forEach((b) => b.onclick = () => { C[b.dataset.k].push(b.dataset.k === 'definitions' ? { terme: '', def: '' } : ''); draw(); const l = $$(`[data-k="${b.dataset.k}"]`, out); l[l.length - 1]?.focus(); });
    $('#ecopy', out).onclick = async () => { try { await navigator.clipboard.writeText(ficheToText({ ...C, titre: fiche.titre })); toast('Fiche copiée.', 'success'); } catch (e) { toast('Copie impossible ici.', 'error'); } };
    $('#eprint', out).onclick = () => { try { imprimer(); } catch (e) { toast('Impression indisponible ici.', 'error'); } };
    $('#esave', out).onclick = async () => {
      if (!S.user) { $('#eerr', out).innerHTML = 'Pour enregistrer ta fiche, <a href="#connexion">connecte-toi</a> ou <a href="#inscription">crée un compte</a>. En attendant, tu peux la copier.'; return; }
      if (!fiche.titre.trim()) { $('#eerr', out).textContent = 'Donne un titre à ta fiche.'; return; }
      const clean = { ...C, definitions: C.definitions.filter((d) => d.terme.trim() || d.def.trim()) };
      ['plan', 'importants', 'formules', 'exemples', 'questions'].forEach((k) => clean[k] = C[k].map((x) => x.trim()).filter(Boolean));
      try { const r = await S.store.saveFiche({ id: fiche.id, titre: fiche.titre.trim().slice(0, 150), matiere: fiche.matiere || '', contenu: clean }); fiche.id = r.id; S.fiches = await S.store.listFiches(); toast('Fiche enregistrée dans ton espace.', 'success'); draw(); }
      catch (e) { $('#eerr', out).textContent = e.message; }
    };
  };
  draw();
}

// ---------------------------------------------------------------------
// Espace élève
// ---------------------------------------------------------------------
function needLogin(what) {
  main().innerHTML = `<div class="empty">${mascot(110, 'calme')}<h2>Connecte-toi pour accéder à ${what}</h2><p class="muted">Ton compte garde tes résultats, ta progression, tes favoris et tes fiches, sur tous tes appareils.</p><div class="row-btns center"><a class="btn" href="#connexion">Me connecter</a></div></div>`;
}
// Notions ratées au dernier quiz de chaque chapitre
function aRevoir() {
  const latest = {}; S.quiz.forEach((q) => { if (!latest[q.chapter_id]) latest[q.chapter_id] = q; });
  return Object.values(latest).filter((q) => META[q.chapter_id]).flatMap((q) => (q.wrong_notions || []).map((n) => [q.chapter_id, n]));
}
// Où j'en suis : les chapitres testés, d'après le dernier quiz. Les autres ne comptent pas contre l'élève.
function maitrise() {
  const der = new Map(); S.quiz.forEach((q) => { if (!der.has(q.chapter_id)) der.set(q.chapter_id, q); });
  const rang = { ko: 0, mo: 1, ok: 2 };
  return [...der.values()].filter((q) => META[q.chapter_id] && q.total > 0 && matiereOuverte(subjectOf(q.chapter_id)))
    .map((q) => ({ id: q.chapter_id, s: subjectOf(q.chapter_id), n: niveau(q.score, q.total), score: q.score, total: q.total, rate: [...new Set(q.wrong_notions || [])] })).sort((a, b) => rang[a.n] - rang[b.n] || a.score / a.total - b.score / b.total);
}
let mtMat = '', mtTout = false;
function maitriseBloc() {
  const L = maitrise();
  if (!L.length) return `<h2>${icon('target')} Où j'en suis</h2><p class="muted">Rien n'est obligatoire. Fais un quiz de 5 minutes sur un chapitre : tu verras ici ce que tu maîtrises et ce qui est à revoir.</p><a class="btn" href="#matieres">Choisir un chapitre</a>`;
  const mats = [...new Map(L.map((x) => [x.s.id, x.s])).values()]; if (!mats.some((m) => m.id === mtMat)) mtMat = '';
  const V = L.filter((x) => !mtMat || x.s.id === mtMat), nb = (n) => V.filter((x) => x.n === n).length;
  return `<h2>${icon('target')} Où j'en suis</h2><p class="muted">D'après ton dernier quiz de chaque chapitre. Refais-le, et ça change tout de suite.</p>
    <div class="mt-k">${[['ok', 'Maîtrisé'], ['mo', 'Presque'], ['ko', 'À revoir']].map(([k, l]) => `<div class="mt-${k}"><b>${nb(k)}</b>${l}${k === 'ok' && nb(k) > 1 ? 's' : ''}</div>`).join('')}</div>
    ${mats.length > 1 ? pastilles([['', 'Toutes'], ...mats.map((m) => [m.id, m.id === 'msgn' ? 'Gestion' : m.nom.replace(' (spécialité)', '')])], mtMat, 'mt') : ''}
    <div class="mt-l">${(mtTout ? V : V.slice(0, 6)).map((x) => `<a href="#chapitre-${x.id}--${x.n === 'ok' ? 'quiz' : 'cours'}"><span><b>${esc(META[x.id].title)}</b><small>${x.rate.length ? 'À revoir : ' + esc(x.rate.slice(0, 3).join(', ')) : `Quiz : ${x.score} sur ${x.total}`}</small></span><span class="mt-t mt-${x.n}">${NIVEAUX[x.n]}</span></a>`).join('')}</div>
    ${V.length > 6 && !mtTout ? '<button class="btn ghost sm" id="mtT">Voir tout</button>' : ''}
    <p class="small muted">Maîtrisé : 80 % ou plus. Presque : de 50 à 79 %. À revoir : moins de 50 %. Un quiz vérifie si tu connais ton cours ; pour l'examen, entraîne-toi aussi à rédiger. Les chapitres sans quiz ne comptent pas contre toi.</p>`;
}
function poserMaitrise() {
  const el = $('#mt'); if (!el) return; el.innerHTML = maitriseBloc();
  $$('[data-mt]', el).forEach((b) => b.onclick = () => { mtMat = b.dataset.mt; mtTout = false; poserMaitrise(); });
  if ($('#mtT')) $('#mtT').onclick = () => { mtTout = true; poserMaitrise(); };
}
function pageEspace() {
  if (!S.user) return needLogin('ton espace');
  const P = S.profile || {}, xp = xpOf(), lv = levelOf(xp);
  main().innerHTML = `<section class="page-head prof"><span class="avatar xl">${esc((P.pseudo || '?').charAt(0).toUpperCase())}</span><div><h1>${esc(P.nom || P.pseudo || 'Mon espace')}</h1><p class="muted">${esc(P.classe || FILIERES[P.filiere || S.filiere].nom)}</p></div></section>
  <div class="row-btns" style="margin-bottom:14px">${['generale', 'stmg', 'stmg1'].includes(filiereDeClasse(P.classe) || P.filiere) ? `<a class="btn" href="#dossiers">${icon('file')} Mes fiches d'examen (${(filiereDeClasse(P.classe) || P.filiere) === 'stmg1' ? 'oral de SGN' : 'Grand oral'})</a>` : ''}</div>
  <section class="card" id="mt"></section>
  <div class="grid2 es-2">
    <section class="card"><h2>${icon('star')} Mes favoris</h2>${S.fav.size ? `<ul class="links">${[...S.fav].filter((id) => META[id]).map((id) => `<li><a href="#chapitre-${id}">${esc(META[id].title)}</a></li>`).join('')}</ul>` : '<p class="muted">Aucun favori.</p>'}</section>
    ${S.fiches.length ? `<section class="card"><h2>${icon('file')} Mes fiches</h2>${S.fiches.length ? `<ul class="flist">${S.fiches.map((f) => `<li><span><b>${esc(f.titre)}</b><span class="muted small">${esc(SUBJECTS.find((s) => s.id === f.matiere)?.nom || f.matiere || 'Sans matière')} · ${dateFr(f.updated_at)}</span></span><span class="row-btns"><button class="btn ghost sm" data-open="${esc(f.id)}">Ouvrir</button><button class="btn ghost sm danger" data-del="${esc(f.id)}">Supprimer</button></span></li>`).join('')}</ul>` : ''}</section>` : ''}
    <section class="card"><h2>${icon('trophy')} Niveau ${lv.n} · ${lv.name}</h2><div class="badges">${badges().map((b) => `<span class="badge ${b[2] ? 'on' : ''}" title="${esc(b[1])}">${icon(b[3])}<small>${b[0]}</small></span>`).join('')}</div></section>
  </div>
  <details class="card es-reg"><summary><b>Réglages</b><span class="muted small">Voix, classe, couleur</span></summary>
    ${voicePanel()}
    <section class="card"><h2>${icon('palette')} Classe et couleur</h2>
      <form id="pf" novalidate>
        ${brevet() || filieresOuvertes().length < 2 ? '' : `<fieldset class="field"><legend>Classe affichée</legend><div class="radios">${Object.entries(FILIERES).filter(([k]) => filieresOuvertes().includes(k)).map(([k, f]) => `<label><input type="radio" name="pfil" value="${k}" ${(P.filiere || S.filiere) === k ? 'checked' : ''}> ${f.nom}</label>`).join('')}</div></fieldset>`}
        <fieldset class="field"><legend>Couleur préférée</legend><div class="swatches">${['lavande', 'corail', 'menthe', 'bleu', 'peche'].map((c) => `<label class="sw" style="--c:var(--${c})"><input type="radio" name="pcol" value="${c}" ${(P.couleur || 'lavande') === c ? 'checked' : ''}><span>${c === 'peche' ? 'Pêche' : c.charAt(0).toUpperCase() + c.slice(1)}</span></label>`).join('')}</div></fieldset>
        <p class="err" id="perr" role="alert"></p><button class="btn">Enregistrer</button></form></section>
  </details>
    <section class="card"><h2>${icon('lock')} Mon compte</h2>
      <p class="small">Tu te connectes avec ton identifiant et ton code de l'<b>ENT</b>. Pour changer ton code, va dans l'ENT ; en cas d'oubli, adresse-toi à la Direction.</p>
      <p class="small muted">DÉCLIC est en version bêta. Pour améliorer le site, tes commentaires, tes avis, le temps passé sur chaque page et tes résultats sont enregistrés. Ils sont visibles uniquement par la Direction.</p>
      <hr><button class="btn ghost" id="logout">${icon('logout')} Me déconnecter</button></section>
  `;
  poserMaitrise();
  $('#pf').onsubmit = async (e) => {
    e.preventDefault();
    const patch = { filiere: $('[name=pfil]:checked')?.value || S.filiere, couleur: $('[name=pcol]:checked').value };
    try { S.profile = await S.store.updateProfile(patch); S.filiere = patch.filiere; lsSet('couleur', patch.couleur); applyLook(); renderAccount(); toast('Profil enregistré.', 'success'); pageEspace(); }
    catch (er) { $('#perr').textContent = er.message; }
  };
  const pwf = $('#pwf'); if (pwf) pwf.onsubmit = async (e) => {
    e.preventDefault(); const a = $('#pw1').value, b = $('#pw2').value, err = pwCheck(a);
    if (err) { $('#pwerr').textContent = err; return; } if (a !== b) { $('#pwerr').textContent = 'Les deux mots de passe ne correspondent pas.'; return; }
    try { await S.store.updatePassword(a); $('#pwerr').textContent = ''; pwf.reset(); toast('Mot de passe modifié.', 'success'); } catch (er) { $('#pwerr').textContent = er.message; }
  };
  $$('[data-open]').forEach((b) => b.onclick = () => { const f = S.fiches.find((x) => x.id === b.dataset.open); S.editFiche = { id: f.id, titre: f.titre, matiere: f.matiere, contenu: JSON.parse(JSON.stringify(f.contenu || {})) }; go('generateur'); });
  $$('[data-del]').forEach((b) => { let sure = false; b.onclick = async () => { if (!sure) { sure = true; b.textContent = 'Confirmer'; return; } try { await S.store.deleteFiche(b.dataset.del); S.fiches = S.fiches.filter((x) => x.id !== b.dataset.del); toast('Fiche supprimée.', 'success'); pageEspace(); } catch (e) { toast(e.message, 'error'); } }; });
  let sureR = false; if ($('#reset')) $('#reset').onclick = async () => { if (!sureR) { sureR = true; $('#reset').textContent = 'Confirmer : tout effacer'; return; } try { await S.store.resetResults(); S.progress = new Map(); S.quiz = []; S.act = []; toast('Résultats effacés.', 'success'); pageEspace(); } catch (e) { toast(e.message, 'error'); } };
  $('#logout').onclick = async () => { await S.store.signOut(); toast('Tu es déconnecté. À bientôt !', 'success'); go('accueil'); };
  bindVoicePanel();
}

// ---------------------------------------------------------------------
// Authentification
// ---------------------------------------------------------------------
const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
function pwCheck(p) { if (p.length < 8) return 'Le mot de passe doit contenir au moins 8 caractères.'; if (!/[A-Za-zÀ-ÿ]/.test(p) || !/\d/.test(p)) return 'Le mot de passe doit contenir au moins une lettre et un chiffre.'; return ''; }
const pwField = (id, label, ac) => `<label class="field"><span>${label}</span><span class="pw"><input id="${id}" type="password" autocomplete="${ac}" required><button type="button" class="icon-only eye" data-for="${id}" aria-label="Afficher le mot de passe">${icon('eye')}</button></span></label>`;
function bindEyes() { $$('.eye').forEach((b) => b.onclick = () => { const i = $('#' + b.dataset.for); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.setAttribute('aria-label', show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'); }); }
function authShell(title, body) { main().innerHTML = `<div class="auth"><div class="auth-art">${mascot(160)}<p>Comprendre, apprendre, réussir à ta manière.</p></div><section class="card auth-card"><h1>${title}</h1>${body}</section></div>`; bindEyes(); }
function busy(btn, on, txt) { btn.disabled = on; if (on) { btn.dataset.t = btn.textContent; btn.textContent = txt || 'Patiente…'; } else btn.textContent = btn.dataset.t; }

function pageInscription() {
  return go(S.user ? 'espace' : 'connexion');
  authShell('Créer mon compte', `<form id="f" novalidate>
    <label class="field"><span>Pseudo</span><input id="ps" maxlength="40" autocomplete="nickname" required></label>
    <label class="field"><span>Code de ma classe</span><input id="cc" autocomplete="off" autocapitalize="characters"></label><p class="small muted">Donné par ton professeur ou la vie scolaire. Laisse vide seulement si la direction a préparé ton compte.</p>
    <label class="field"><span>Adresse e-mail</span><input id="em" type="email" autocomplete="email" required></label>
    ${pwField('pw', 'Mot de passe', 'new-password')}<p class="small muted">8 caractères minimum, avec au moins une lettre et un chiffre.</p>
    ${pwField('pw2', 'Confirmer le mot de passe', 'new-password')}
    <fieldset class="field"><legend>Ma filière</legend><div class="radios">${Object.entries(FILIERES).map(([k, f]) => `<label><input type="radio" name="fil" value="${k}" ${k === S.filiere ? 'checked' : ''}> ${f.nom}</label>`).join('')}</div></fieldset>
    <label class="check"><input type="checkbox" id="ok"> J'accepte que DÉCLIC enregistre mon pseudo, mon adresse e-mail et mes résultats pour suivre ma progression. Mes professeurs et la direction peuvent les voir pour m'aider.</label>
    <p class="err" id="err" role="alert"></p><button class="btn big wide" id="sub">Créer mon compte</button>
    <p class="center small">Déjà inscrit ? <a href="#connexion">Me connecter</a></p></form>`);
  $('#f').onsubmit = async (e) => {
    e.preventDefault();
    const pseudo = $('#ps').value.trim(), email = $('#em').value.trim(), pw = $('#pw').value, pw2 = $('#pw2').value, filiere = $('[name=fil]:checked').value, code = $('#cc').value.trim().toUpperCase();
    const err = !pseudo ? 'Choisis un pseudo.' : !emailOk(email) ? 'Adresse e-mail invalide.' : (S.store.mode === 'supabase' && pwCheck(pw)) || (pw !== pw2 ? 'Les deux mots de passe ne correspondent pas.' : '') || (!$('#ok').checked ? 'Coche la case pour accepter l\'enregistrement de tes résultats.' : '');
    if (err) { $('#err').textContent = err; return; }
    const b = $('#sub'); busy(b, true, 'Création du compte…');
    try {
      const r = await S.store.signUp({ email, password: pw, pseudo, filiere, code });
      if (r.needsConfirmation) authShell('Vérifie ta boîte mail', `<p>Un e-mail de confirmation a été envoyé à <b>${esc(email)}</b>. Clique sur le lien qu'il contient pour activer ton compte, puis reviens te connecter.</p><p class="small muted">Rien reçu ? Regarde dans les courriers indésirables.</p><a class="btn" href="#connexion">J'ai confirmé, me connecter</a>`);
      else { await loadUserData(); toast('Bienvenue sur DÉCLIC !', 'success'); go('accueil'); }
    } catch (er) { $('#err').textContent = er.message; busy(b, false); }
  };
}
function pageConnexion() {
  if (S.user) return go('espace');
  authShell('Me connecter', `<form id="f" novalidate>
    <p class="muted">Avec l'identifiant et le code de l'ENT, remis par l'école.</p>
    <label class="field"><span>Identifiant</span><input id="em" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" required></label>
    ${pwField('pw', 'Code', 'current-password')}
    <p class="err" id="err" role="alert"></p><button class="btn big wide" id="sub">Me connecter</button>
    <p class="center small muted">Code oublié ? Adresse-toi à la Direction.</p>
    <p class="center small muted">Version bêta : pour améliorer le site, tes commentaires, tes avis, ton temps passé et tes résultats sont visibles uniquement par la Direction.</p></form>`);
  $('#f').onsubmit = async (e) => {
    e.preventDefault(); const email = $('#em').value.trim(), pw = $('#pw').value;
    if (!email) { $('#err').textContent = 'Saisis ton identifiant.'; return; }
    if (!pw) { $('#err').textContent = 'Saisis ton code.'; return; }
    const b = $('#sub'); busy(b, true, 'Connexion…');
    try { await S.store.signIn({ email, password: pw }); await loadUserData(); toast('Content de te revoir !', 'success'); go('accueil'); }
    catch (er) { setTimeout(() => { const x = $('#err'); if (x) x.textContent = er.message; else toast(er.message, 'error'); }, 50); busy(b, false); }
  };
}
function pageMdpOublie() {
  authShell('Code oublié', '<p>DÉCLIC utilise ton identifiant et ton code de l\'ENT. Si tu as oublié ton code, adresse-toi à la Direction.</p><a class="btn" href="#connexion">Retour à la connexion</a>'); return;
  authShell('Mot de passe oublié', `<form id="f" novalidate><p class="muted">Si tu te connectes avec un identifiant (sans adresse e-mail), demande un nouveau mot de passe à la direction. Avec une adresse e-mail, tu recevras un lien.</p>
    <label class="field"><span>Adresse e-mail</span><input id="em" type="email" autocomplete="email" required></label>
    <p class="err" id="err" role="alert"></p><button class="btn big wide" id="sub">Recevoir le lien</button><p class="center small"><a href="#connexion">Retour à la connexion</a></p></form>`);
  $('#f').onsubmit = async (e) => {
    e.preventDefault(); const email = $('#em').value.trim();
    if (!emailOk(email)) { $('#err').textContent = 'Adresse e-mail invalide.'; return; }
    const b = $('#sub'); busy(b, true, 'Envoi…');
    try { await S.store.resetPassword(email); authShell('E-mail envoyé', `<p>Si un compte existe pour <b>${esc(email)}</b>, tu vas recevoir un lien pour choisir un nouveau mot de passe.</p><a class="btn" href="#connexion">Retour à la connexion</a>`); }
    catch (er) { $('#err').textContent = er.message; busy(b, false); }
  };
}
function pageNouveauMdp() {
  return pageMdpOublie();
  if (!S.user) { authShell('Lien expiré', '<p>Ce lien n\'est plus valable. Demande un nouveau lien.</p><a class="btn" href="#mdp-oublie">Recevoir un nouveau lien</a>'); return; }
  authShell('Nouveau mot de passe', `<form id="f" novalidate>${pwField('pw', 'Nouveau mot de passe', 'new-password')}${pwField('pw2', 'Confirmation', 'new-password')}<p class="small muted">8 caractères minimum, avec au moins une lettre et un chiffre.</p><p class="err" id="err" role="alert"></p><button class="btn big wide" id="sub">Enregistrer</button></form>`);
  $('#f').onsubmit = async (e) => {
    e.preventDefault(); const a = $('#pw').value, b2 = $('#pw2').value, err = pwCheck(a) || (a !== b2 ? 'Les deux mots de passe ne correspondent pas.' : '');
    if (err) { $('#err').textContent = err; return; }
    const b = $('#sub'); busy(b, true);
    try { await S.store.updatePassword(a); toast('Mot de passe enregistré.', 'success'); go('accueil'); } catch (er) { $('#err').textContent = er.message; busy(b, false); }
  };
}

function notFound() { main().innerHTML = `<div class="empty">${mascot(110, 'calme')}<h2>Page introuvable</h2><p class="muted">Ce lien ne mène nulle part. Reviens à l'accueil.</p><a class="btn" href="#accueil">Accueil</a></div>`; }

// ---------------------------------------------------------------------
// Routeur
// ---------------------------------------------------------------------
function pageReserve() {
  window.scrollTo(0, 0);
  authShell('Espace réservé aux élèves', `<p>Les cours, fiches, quiz et sujets de DÉCLIC sont réservés aux élèves du lycée.</p>
  <div class="row-btns"><a class="btn big" href="#connexion">Me connecter</a><a class="btn ghost big" href="#accueil">Voir les exemples</a></div>
  <p class="small muted">Avec ton identifiant et ton code de l'ENT.</p>`);
}
async function pageJouer(arg) {
  main().innerHTML = `<div class="empty loading">${mascot(80, 'calme')}<p>Chargement…</p></div>`;
  const at = location.hash;
  try { JX = await import('./jeux.js'); } catch (e) { if (location.hash === at) main().innerHTML = '<div class="empty"><p>Les jeux n\'ont pas pu être chargés. Vérifie ta connexion.</p></div>'; return; }
  if (location.hash === at) JX.pageJeux({ S, main: main(), META, SUBJECTS, FILIERES, CHAPTERS, loadChapters, deVoie, toast }, arg);
}
let JX = null, CS = null;
async function pageConsignes() {
  const at = location.hash;
  try { CS = await import('./consignes.js'); } catch (e) { return notFound(); }
  if (location.hash === at) CS.pageConsignes(main(), S.filiere);
}
const ROUTES = { culture: pageCulture, 'fiches-methode': pageFichesMethode, 'apres-bac': pageApresBac, ia: pageIA, 'sans-panique': pagePanique, suivi: () => pageEquipe('pageSuivi'), comptes: () => pageEquipe('pageSuivi'), temps: () => pageEquipe('pageTemps'), maitrise: () => pageEquipe('pageMaitrise'), avis: () => pageEquipe('pageAvis'), acces: () => pageEquipe('pageAcces'), etlv: pageEtlv, espagnol: pageEspagnol, 'grand-oral': pageGrandOral, outils: pageOutils, qualite: pageQualite, sources: pageSources, accueil: pageHome, apercu: () => (enVue() ? go('accueil') : voirEleve(classeIci(), 'accueil')), matieres: pageMatieres, methode: pageMethode, recherche: pageRecherche, favoris: pageFavoris, generateur: pageGenerateur, fiches: pageFiches, espace: pageEspace, connexion: pageConnexion, inscription: pageInscription, 'mdp-oublie': pageMdpOublie, 'nouveau-mdp': pageNouveauMdp };
function route() {
  setTimeout(() => poserAvis(S, toast), 0);
  if (JX) JX.stop();
  if (CS) CS.stop();
  TIMERS.forEach(clearInterval); TIMERS = []; minuteur.dessin(); hush(); try { if (REC && REC.state !== 'inactive') REC.stop(); } catch (e) { /* rien */ }
  let h = decodeURIComponent(location.hash.slice(1));
  if (/^(access_token|error)=/.test(h)) {
    const err = /error_description=([^&]+)/.exec(h);
    history.replaceState(null, '', location.pathname + location.search);
    if (err) toast('Ce lien a expiré ou n\'est plus valable. Demande un nouveau lien.', 'error');
    h = 'accueil';
  }
  h = h || 'accueil';
  let page = h, arg = null;
  if (h.startsWith('chapitre-')) { const [id, tab] = h.slice(9).split('--'); page = 'chapitre'; arg = [id, tab]; }
  else if (h.startsWith('matiere-')) { page = 'matiere'; arg = h.slice(8); }
  else if (h.startsWith('fiche-')) { page = 'fiche'; arg = h.slice(6); }
  else if (h.startsWith('repere-')) { page = 'repere'; arg = h.slice(7); }
  else if (h.startsWith('suivi--')) { page = 'suivi-eleve'; arg = h.slice(7); }
  else if (h.startsWith('fiches-methode--')) { page = 'fiches-methode'; arg = h.slice(16); }
  else if (h === 'jour-j' || h.startsWith('jour-j--')) { page = 'jour-j'; arg = h.slice(8); }
  else if (h === 'methode--videos') { page = 'methode'; arg = 'videos'; }
  else if (h === 'jeux' || h.startsWith('jeux--')) { page = 'jeux'; arg = h.slice(6); }
  else if (h === 'philo' || h.startsWith('philo--')) { page = 'philo'; arg = h.slice(7); }
  else if (h.startsWith('espagnol--')) { page = 'espagnol'; arg = h.slice(10); }
  else if (h === 'oeuvres' || h.startsWith('oeuvres--')) { page = 'oeuvres'; arg = h.slice(9); }
  else if (h.startsWith('etlv--')) { page = 'etlv'; arg = h.slice(6); }
  else if (h.startsWith('programme-')) { page = 'programme'; arg = h.slice(10); }
  else if (h.startsWith('carte-')) { page = 'carte'; arg = h.slice(6); }
  else if (h.startsWith('examen-')) { page = 'examen'; arg = h.slice(7); }
  else if (h.startsWith('epreuve-')) { page = 'epreuve'; arg = h.slice(8); }
  else if (h === 'dossiers' || h.startsWith('dossiers-')) { page = 'dossiers'; arg = h.slice(9); }
  if (page !== 'chapitre' || (S.guided && arg[0] !== S.guided.id)) { if (page !== 'chapitre') S.guided = null; }
  $$('.nav a').forEach((a) => a.toggleAttribute('aria-current', a.dataset.nav === (page === 'chapitre' || page === 'matiere' || page === 'programme' || page === 'carte' || page === 'examen' || page === 'epreuve' || page === 'philo' || page === 'espagnol' ? 'matieres' : page === 'sans-panique' || page === 'apres-bac' || page === 'culture' || page === 'fiches-methode' || page === 'ia' ? 'methode' : page === 'fiche' || page === 'repere' ? 'fiches' : page === 'suivi-eleve' || page === 'comptes' ? 'suivi' : page)));
  const OPEN = ['accueil', 'connexion', 'inscription', 'mdp-oublie', 'nouveau-mdp', 'qualite', 'sources'];
  if (RESERVE_ELEVES && !S.user && !OPEN.includes(page) && !ouvertATous(page, arg)) { pageReserve(); main().focus({ preventScroll: true }); return; }
  if (brevet() && !PAGES_BREVET.includes(page) && !(seconde() && page === 'espagnol')) { pageBrevet(); main().focus({ preventScroll: true }); return; }
  const tid = page === 'chapitre' || page === 'fiche' ? subjectOf(page === 'fiche' ? arg.split('--')[0] : arg[0])?.id : ['matiere', 'examen', 'epreuve', 'carte'].includes(page) ? arg : page === 'programme' ? arg.replace(/-\d+$/, '') : ['philo', 'espagnol', 'etlv'].includes(page) ? page : page === 'repere' ? arg.split('--')[1] || REP.find((x) => x.id === arg)?.s[0] || null : null;
  const T = tid ? teinte(tid) : null, D = document.documentElement; D.toggleAttribute('data-teinte', !!T); if (T) { D.style.setProperty('--tb', T[0]); D.style.setProperty('--td', T[1]); D.style.setProperty('--tl', T[2]); }
  D.dataset.page = page;
  const need = page === 'chapitre' ? [arg[0]] : page === 'fiche' ? [arg.split('--')[0]] : page === 'recherche' ? Object.keys(META)
    : page === 'examen' ? (SUBJECTS.find((x) => x.id === arg)?.chapitres || []).map((c) => c.id).filter(Boolean) : [];
  const missing = need.filter((id) => META[id] && !CHAPTERS[id]);
  if (missing.length) {
    const at = location.hash;
    main().innerHTML = `<div class="empty loading">${mascot(80, 'calme')}<p>Chargement…</p></div>`;
    loadChapters(missing).then(() => { if (location.hash === at) route(); })
      .catch(() => { if (location.hash !== at) return; main().innerHTML = `<div class="empty">${mascot(80, 'calme')}<p>Le chapitre n'a pas pu être chargé. Vérifie ta connexion.</p><button class="btn" id="retry">Réessayer</button></div>`; $('#retry').onclick = route; });
    return;
  }
  const sujet = page === 'chapitre' ? subjectOf(arg[0]) : page === 'fiche' ? subjectOf(arg.split('--')[0]) : ['matiere', 'examen', 'epreuve', 'programme', 'carte'].includes(page) ? SUBJECTS.find((x) => x.id === arg) : null;
  const ouv = filieresOuvertes(), tle = ouv.some((f) => !f.endsWith('1')), pre = ouv.some((f) => f.endsWith('1'));
  if (S.user && ((sujet && !matiereOuverte(sujet)) || (page === 'jour-j' && arg && FILIERES[arg] && !ouv.includes(arg)) || (page === 'philo' && !tle) || (page === 'automatismes' && !pre))) { pageVerrou(); main().focus({ preventScroll: true }); return; }
  if (['jour-j', 'consignes'].includes(page) && !jourJOuvert()) return go('accueil');
  if (page === 'chapitre') pageChapter(arg[0], arg[1]);
  else if (page === 'matiere') pageMatiere(arg);
  else if (page === 'fiche') pageFicheIllustree(arg);
  else if (page === 'repere') pageRepere(arg);
  else if (page === 'programme') pageProgramme(arg);
  else if (page === 'carte') pageCarte(arg);
  else if (page === 'examen') pageExamen(arg);
  else if (page === 'epreuve') pageEpreuve(arg);
  else if (page === 'dossiers') pageDossiers(arg);
  else if (page === 'suivi-eleve') pageEquipe('pageEleve', arg);
  else if (page === 'jeux') pageJouer(arg);
  else if (page === 'consignes') pageConsignes();
  else if (page === 'philo') pagePhilo(arg);
  else if (page === 'jour-j') pageJourJ(arg);
  else if (page === 'automatismes') pageAutomatismes();
  else if (page === 'etlv') pageEtlv(arg);
  else if (page === 'oeuvres') pageOeuvres(arg);
  else if (page === 'espagnol') pageEspagnol(arg);
  else (ROUTES[page] || notFound)(page === 'fiches-methode' || page === 'methode' ? arg || undefined : undefined);
  if (!h.includes('--') || !h.startsWith('chapitre-')) window.scrollTo(0, 0);
  else { const p = $('.tabs'); if (p && p.getBoundingClientRect().top < 0) p.scrollIntoView(); }
  setTimeout(() => { const t = $('#main h1')?.textContent.trim(); document.title = `${t ? t + ' · ' : ''}Déclic`; }, 60);
  main().focus({ preventScroll: true });
}

// ---------------------------------------------------------------------
// Démarrage
// ---------------------------------------------------------------------
async function pageEquipe(quoi, arg) {
  if (!equipe()) return notFound();
  main().innerHTML = `<div class="empty loading">${mascot(80, 'calme')}<p>Chargement du suivi…</p></div>`;
  const at = location.hash, m = await import('./suivi.js');
  if (location.hash === at) m[quoi]({ S, main: main(), META, SUBJECTS, FILIERES, subjectOf, toast, icon }, arg);
}
async function boot() {
  applyLookEarly();
  S.store = await createStore();
  new MutationObserver(allegerLiens).observe($('#main'), { childList: true, subtree: true });
  if (S.store.mode !== 'supabase') { $('#demo').hidden = false; $('#demo').innerHTML = 'Connexion au serveur impossible pour le moment. Vérifie ta connexion internet, puis recharge la page.'; }
  suivreTemps(S);
  setTimeout(() => minuteur.start(), 0);
  S.store.onAuth(async (u) => { const v = vraiUser(S); if ((u && u.id) !== (v && v.id)) { quitter(S); await loadUserData(); route(); } });
  await loadUserData();
  if (memoire() && S.profile?.role === 'direction') { entrer(S, memoire(), sortirVue); await loadUserData(); barre(memoire(), voirEleve, sortirVue); }
  $('#vueBtn').onclick = () => voirEleve(classeIci(), /^#?$|^#(accueil|suivi|maitrise|temps|avis|acces|comptes)/.test(location.hash) ? 'accueil' : '');
  $('#modeBtn').onclick = (e) => {
    e.stopPropagation(); const old = $('.look-pop'); if (old) { old.remove(); return; }
    const T = [['auto', 'tel', 'Comme le téléphone'], ['light', 'soleil', 'Clair'], ['dark', 'lune', 'Sombre'], ['crepuscule', 'aube', 'Crépuscule']];
    const t = lsGet('theme', 'auto');
    document.body.insertAdjacentHTML('beforeend', `<div class="look-pop" role="dialog" aria-label="Apparence"><h3>Apparence</h3><div class="look-grid">${T.map(([k, i, l]) => `<button data-t="${k}" class="${k === t ? 'on' : ''}">${icon(i)} ${l}</button>`).join('')}</div><p class="small muted" style="margin:0">Le mode Crépuscule, aux couleurs chaudes et douces, repose les yeux le soir.</p></div>`);
    const pop = $('.look-pop');
    pop.onclick = (ev) => ev.stopPropagation();
    $$('[data-t]', pop).forEach((b) => b.onclick = () => { lsSet('theme', b.dataset.t); applyTheme(); $$('[data-t]', pop).forEach((x) => x.classList.toggle('on', x === b)); });
    setTimeout(() => document.addEventListener('click', function close() { pop.remove(); document.removeEventListener('click', close); }), 0);
  };
  $('#topSearch').onsubmit = (e) => { e.preventDefault(); S.query = $('#topQ').value.trim(); go('recherche'); };
  addEventListener('hashchange', () => changerPage(route));
  let anim = 0; new MutationObserver(() => { cancelAnimationFrame(anim); anim = requestAnimationFrame(() => animer(main())); }).observe(main(), { childList: true });
  route();
  $('#boot')?.remove();
}
function applyLookEarly() { document.documentElement.dataset.accent = lsGet('couleur', 'lavande'); applyTheme(); }
function applyTheme() { const t = lsGet('theme', 'auto'), r = document.documentElement; if (t === 'auto') delete r.dataset.theme; else r.dataset.theme = t; const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'crepuscule' ? '#1d1611' : t === 'dark' ? '#16121f' : t === 'light' ? '#faf8fc' : ''; }
boot().catch((e) => { console.error(e); const m = $('#main'); if (m) m.innerHTML = '<div class="empty"><h2>DÉCLIC n\'a pas pu démarrer</h2><p>Recharge la page. Si le problème continue, préviens ton enseignant.</p></div>'; });
