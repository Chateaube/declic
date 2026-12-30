// =====================================================================
// D'où vient chaque leçon ? Affiché en bas du cours et de la fiche, et au pied de la fiche imprimée.
// Règle : n'indiquer que ce qui a VRAIMENT servi (voir CONTEXTE.md). Un livre dont on n'a vu que le
// sommaire va dans « plan », jamais dans « livres ».
// =====================================================================
const BO19 = 'BO spécial n° 8 du 25 juillet 2019';
const O = {};
const pose = (ids, o) => ids.split(' ').forEach((id) => { O[id] = o; });
const PC_PLAN = "Physique-Chimie Terminale spécialité (Hachette, 2020), ton livre : ordre des chapitres seulement";
const PC = `Programme de physique-chimie, spécialité de Terminale (${BO19})`;
pose('pc-methodes-physiques pc-titrages pc-mecanismes pc-nucleaire pc-equilibre pc-ka pc-electrolyse pc-synthese pc-newton pc-champ-uniforme pc-gravitation pc-fluides pc-thermo pc-thermique pc-sons pc-ondes pc-lunette pc-photons', { prog: PC, plan: PC_PLAN });
pose('pc-acide-base', { prog: PC, livres: ['Spécial Bac Physique-Chimie Tle (Magnard), extraits'], plan: PC_PLAN });
pose('pc-cinetique pc-rc', { prog: PC, livres: ['Physique-Chimie Terminale spécialité (Hachette, 2020), ton livre : pages du chapitre'], manuel: true });

const MSGN = 'Programme de MSGN, Terminale STMG (2019)', MSGN_PLAN = 'Réflexe MSGN Tle STMG (Nathan, 2026), ton livre : ordre des chapitres seulement';
const ER = (p) => `Enjeux et Repères MSGN Tle STMG (2020) : synthèse p. ${p}`;
pose('msgn-besoins msgn-valeur', { prog: MSGN, livres: ['Objectif Bac MSGN Tle STMG (Hachette, 2023) : p. 30-31', 'Enjeux et Repères MSGN Tle STMG (2020) : p. 32-34', 'En situation MSGN Tle STMG (Hachette, 2020) : p. 32'], plan: MSGN_PLAN });
pose('msgn-travail', { prog: MSGN, livres: ['Réflexe MSGN Tle STMG (Nathan, 2026), ton livre : p. 89 à 102, 249 et 250'], manuel: true });
pose('msgn-financement msgn-rh msgn-production msgn-couts msgn-numerique', { prog: MSGN, livres: [ER('48 à 96')], plan: MSGN_PLAN });
pose('msgn-acteurs msgn-federer msgn-relation msgn-communication', { prog: MSGN, livres: [ER('120 à 150')], plan: MSGN_PLAN });
pose('msgn-ethique msgn-modes-de-vie msgn-donnees msgn-ecosysteme', { prog: MSGN, livres: [ER('168 à 198')], plan: MSGN_PLAN });

const DE = 'Programme de droit et économie, Terminale STMG (2019)';
pose('droit-contrat droit-responsabilite droit-contrat-travail droit-rupture droit-libertes droit-entreprise droit-concurrence droit-partenariats', { prog: DE, livres: ['Objectif Bac Droit Tle STMG (Hachette, 2023) : vocabulaire'], autres: ['Légifrance et Service-Public : règles vérifiées en décembre 2026'], plan: 'Réflexe Droit Tle STMG (Nathan, 2026), ton livre : ordre des chapitres et quelques pages' });
pose('eco-etat eco-defaillances eco-politiques eco-chomage eco-emploi eco-commerce eco-croissance', { prog: DE, livres: ['Objectif Bac Économie Tle STMG (Hachette, 2023) : vocabulaire'], autres: ['Insee, BCE, OMC : chiffres vérifiés en décembre 2026'], plan: 'Réflexe Économie Tle STMG (Nathan, 2026), ton livre : ordre des chapitres et quelques pages' });
O['eco-etat'] = { ...O['eco-etat'], livres: [...O['eco-etat'].livres, 'Économie Tle STMG (Foucher, 2020) : synthèse p. 12'] };
pose('mercatique-composantes mercatique-conception mercatique-experience mercatique-politiques-prix mercatique-fixation-prix mercatique-gratuite mercatique-distribution mercatique-relations mercatique-choix-consommateurs mercatique-digitalisation mercatique-valorisation mercatique-formes-communication mercatique-fidelisation mercatique-numerique-participative mercatique-virale', { prog: 'Programme de mercatique, Terminale STMG (2019)', autres: ['Règles et chiffres de 2026 : Service Public, ministère de l\'Économie, Fevad'], plan: 'Réseaux STMG Mercatique Tle (Delagrave, 2026), ton livre : ordre des chapitres seulement' });
pose('mercatique-segmentation', { prog: 'Programme de mercatique, Terminale STMG (2019)', livres: ['Réseaux STMG Mercatique Tle (Delagrave, 2026), ton livre : chapitre 1'], manuel: true });
pose('matht-suites', { prog: 'Programme de mathématiques, Terminale technologique (2019)', livres: ['Calao Mathématiques Tle tronc commun (2020), ton livre : p. 16-22 et 34-37'], manuel: true });

const HG = `Programme d'histoire-géographie, Terminale générale (${BO19})`, HG_PLAN = 'Histoire-Géographie Terminale (Hachette, 2020), ton livre : ordre des chapitres seulement';
const BORDAS = 'Mes années bac, Les fiches Histoire-Géo Tle (Bordas, 2021) : comparaison, dates corrigées';
pose('hist-totalitarismes hist-seconde-guerre hist-france-monde hist-chocs-petroliers hist-equilibres-politiques hist-france-1974-1988 hist-puissances-1990 hist-construction-europeenne', { prog: HG, plan: HG_PLAN });
pose('hist-republique-francaise', { prog: HG, livres: [BORDAS], autres: ['Vie publique, Légifrance : dates des lois'], plan: HG_PLAN });
pose('hist-bipolarisation', { prog: HG, livres: ['Prépabac Histoire-Géographie Tle générale (Hatier, Bac 2024) : p. 58-80, comparaison, dates corrigées'], plan: HG_PLAN });
pose('hist-crise-1929', { prog: HG, livres: ['Spécial Bac Maxi Compil Tle (Magnard), extrait'], plan: HG_PLAN });
pose('hist-nouvel-ordre', { prog: HG, livres: ['Spécial Bac Maxi Compil Tle (Magnard), extrait', 'Prépabac Histoire-Géographie Tle générale (Hatier, Bac 2024) : p. 56-59 et 73, comparaison'], plan: HG_PLAN });
pose('geo-mers-oceans', { prog: HG, livres: [BORDAS], autres: ['Cnuced et sites des ports : chiffres 2025-2026'], plan: HG_PLAN });
const PREPA = (p) => `Prépabac Histoire-Géographie Tle générale (Hatier, Bac 2024) : p. ${p}, comparaison, chiffres mis à jour`;
pose('geo-dynamiques', { prog: HG, livres: [PREPA('174-196')], autres: ['Sites officiels et organismes statistiques : chiffres 2024-2026'], plan: HG_PLAN });
pose('geo-union-europeenne geo-france-regions', { prog: HG, autres: ['Sites officiels et organismes statistiques : chiffres 2025-2026'], plan: HG_PLAN });
const HGT = `Programme d'histoire-géographie, Terminale technologique (${BO19})`, HGT_PLAN = 'Histoire-Géographie-EMC Tle STMG (Hachette, 2020), ton livre : ordre des chapitres seulement';
pose('hgt-totalitarismes hgt-monde-1945 hgt-france-1945', { prog: HGT, plan: HGT_PLAN });
pose('hgt-mers-oceans hgt-territoires-integres hgt-influence-france', { prog: HGT, autres: ['Sites officiels et organismes statistiques : chiffres 2025-2026'], plan: HGT_PLAN });
pose('hg1-revolution', { prog: "Programme d'histoire-géographie, 1re technologique (2019)", livres: ['Histoire-Géographie-EMC 1re techno, Hachette Technique (2025), ton livre : p. 14-45'], manuel: true });
pose('hg1-metropolisation', { prog: "Programme d'histoire-géographie, 1re technologique (2019)", livres: ['Histoire-Géographie-EMC 1re techno, Hachette Technique (2025), ton livre : p. 142-173'], autres: ['ONU (2025), Insee, Banque des règlements internationaux (2025)'], manuel: true });
pose('hg1-1848-1870 hg1-troisieme-republique hg1-grande-guerre hg1-espaces-productifs hg1-espaces-ruraux hg1-chine', { prog: "Programme d'histoire-géographie, 1re technologique (2019)", autres: ['ONU, Insee, Agreste, Airbus, port de Rotterdam, bureau statistique chinois : chiffres 2020-2025'], plan: 'Histoire-Géographie-EMC 1re techno, Hachette Technique (2025), ton livre : sommaire' });
pose('math1-arith-geo', { prog: 'Programme de mathématiques, 1re technologique (2026, nouveau)', livres: ['Mathématiques 1re techno, Hachette Technique (2025), ton livre : p. 50-61 et 70-71'], manuel: true });
pose('math1-suites math1-fonctions math1-degre-2-3 math1-derivation math1-conditionnelles math1-variables-aleatoires', { prog: 'Programme de mathématiques, 1re technologique (2026, nouveau)', plan: 'Mathématiques 1re techno, Hachette Technique (2025), ton livre : ordre des chapitres' });
pose('math1-ajustement math1-ensembles-logique', { prog: 'Programme de mathématiques, 1re technologique (2026, nouveau)' });
const ES = "Programme d'enseignement scientifique, Terminale (BO n° 25 du 22 juin 2023)";
pose('es-climat-futur', { prog: ES, autres: ['GIEC, sixième rapport (2021-2023)', 'Global Carbon Budget 2026'] });
pose('es-deux-siecles', { prog: ES, autres: ['Banque mondiale : électricité à Madagascar (2026)'] });
pose('es-choix-energie', { prog: ES, autres: ["SDES (2026), RTE (bilan 2025), OMS : chiffres"] });
pose('es-grille-evolution', { prog: ES, autres: ['Institut Pasteur et revue scientifique (2006) : la peste résistante'] });
pose('es-demographie', { prog: ES, autres: ["ONU, World Population Prospects 2024"] });
pose('es-turing-ia', { prog: ES });
pose('es-electricite', { prog: "Programme d'enseignement scientifique, Terminale (BO n° 25 du 22 juin 2023)", livres: ['Spécial Bac Maxi Compil Tle (Magnard), extrait'] });
pose('emc-debat emc-opinion emc-participer emc-majorite emc-loi-europe emc-monde', { prog: "Programme d'EMC, Terminale (BO n° 24 du 13 juin 2024) et format de l'évaluation (BO n° 35 du 17 septembre 2026)", autres: ['Assemblée nationale et Vie publique : exemples de 2026'] });
pose('emc1-solidarite emc1-femmes-hommes emc1-discriminations emc1-laicite emc1-nation-territoires emc1-memoire-defense', { prog: "Programme d'EMC, 1re (BO n° 24 du 13 juin 2024) et format de l'évaluation (BO n° 35 du 17 septembre 2026)", autres: ['Insee, Vie publique et textes officiels : chiffres et lois de 2026'] });
pose('matht-exponentielles matht-log matht-inverse matht-stat2 matht-probas matht-binomiale', { prog: 'Programme de mathématiques, Terminale technologique (2019)', plan: 'Calao Mathématiques Tle tronc commun (2020), ton livre : ordre des chapitres seulement' });

const LIVRET = { mgt1: ['management', 'Management'], sgn1: ['sciences de gestion et numérique', 'SDGN'], dr1: ['droit et économie', 'Droit'], ec1: ['droit et économie', 'Économie'] };
const GROUPE = { svt1: 'Programme de SVT, spécialité de Première (2019)', pc1: 'Programme de physique-chimie, spécialité de Première (2019)', svt: 'Programme de SVT, spécialité de Terminale (' + BO19 + ')', maths: 'Programme de mathématiques, spécialité de Terminale (' + BO19 + ')', es: "Programme d'enseignement scientifique, Terminale (BO n° 25 du 22 juin 2023)" };
const LIVRE = /^(Planète SVT|Barbazo|Annabac|Prépabac|Mes années|Fiches )/i, COURS = /^(Cours|Activités)/, VIDEO = /^Vidéo|quiz de l'éditeur/;

export function origine(c) {
  let o = O[c.id];
  const pre = c.id.split('-')[0];
  if (!o && LIVRET[pre]) o = { prog: `Programme de ${LIVRET[pre][0]}, 1re STMG (2019)`, livres: [`Objectif Bac ${LIVRET[pre][1]} 1re STMG (Hachette, 2025), ton livre : livret de révisions`], manuel: true };
  if (!o) {
    const r = (c.ressources || []).map((x) => x[0]).filter((t) => !VIDEO.test(t));
    const livres = r.filter((t) => LIVRE.test(t)), profs = r.filter((t) => COURS.test(t));
    o = { prog: GROUPE[pre], livres, profs, manuel: livres.some((t) => /^(Planète SVT|Barbazo)/.test(t)), autres: r.filter((t) => /^(GIEC|IPBES|WWF|Organisation météo|Ministère de la Trans|Bhattacharya)/.test(t)) };
  }
  const annabac = (o.livres || []).some((t) => /annabac/i.test(t)), autresLivres = (o.livres || []).some((t) => !/annabac|ton livre|Planète SVT|Barbazo/i.test(t));
  const badge = ['programme officiel', o.profs?.length && 'cours du professeur', o.manuel && 'ton livre', annabac && 'Annabac', autresLivres && (o.manuel || annabac ? 'autres livres de révision' : 'livres de révision')].filter(Boolean);
  return { badge: badge.length === 1 ? 'Programme officiel' : badge.join(' + ').replace(/^p/, 'P'), ...o };
}
