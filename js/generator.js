// =====================================================================
// DÉCLIC — générateur de fiches (sans IA)
// Repère dans un cours collé ou importé : titres, définitions, formules,
// exemples, points importants, et propose des questions d'auto-test.
// Le résultat est une PROPOSITION : l'élève la vérifie et la corrige.
// =====================================================================

const clean = (s) => s.replace(/\s+/g, ' ').trim();
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function splitSentences(text) {
  return text
    .replace(/\r/g, '')
    .split(/\n+/)
    .flatMap((line) => line.split(/(?<=[.!?;])\s+(?=[A-ZÀ-ÖØ-Ý«"(])/))
    .map(clean)
    .filter(Boolean);
}

function isTitle(line) {
  const l = line.trim();
  if (/^#{1,4}\s+/.test(l)) return true;
  if (l.length > 90 || /[.;,:]$/.test(l)) return false;
  if (/^((\d+|[IVX]+|[A-H])[.)\-]|\d+\.\d+)\s+\S/.test(l)) return true;
  const letters = l.replace(/[^A-Za-zÀ-ÿ]/g, '');
  return letters.length >= 4 && letters === letters.toUpperCase();
}

const DEF_PATTERNS = [
  /^on (?:appelle|nomme|désigne par)\s+(.{2,60}?)\s*(?:,\s*)?(?:le fait de|l'ensemble|la|le|les|un|une|ce qui|tout)\s+(.+)$/i,
  /^(.{2,60}?)\s*:\s+(.{10,})$/,
  /^(?:l'|le |la |les |un |une )?(.{2,50}?)\s+(?:est|sont|désigne|désignent|correspond à|correspondent à|se définit comme|se définissent comme|consiste à|consistent à|représente|représentent)\s+(.{10,})$/i,
];

function findDefinition(sentence) {
  if (sentence.length > 320) return null;
  for (const re of DEF_PATTERNS) {
    const m = sentence.match(re);
    if (m) {
      let terme = clean(m[1].replace(/^(la|le|les|l'|un|une)\s*/i, ''));
      const def = clean(m[2]).replace(/\.$/, '');
      if (terme.split(' ').length > 7 || /^(il|elle|ils|elles|cela|ce|ceci|on|c'|attention|remarque|exemple|exemples|note|rappel|conclusion|introduction|important|nb|n\.b\.|ex|définition|méthode|astuce|conseil)$/i.test(terme)) continue;
      return { terme: cap(terme), def: cap(def) + '.' };
    }
  }
  return null;
}

export function generateFiche(raw, titreHint = '') {
  const text = String(raw || '').slice(0, 60000);
  const lines = text.replace(/\r/g, '').split('\n').map((l) => l.trim()).filter(Boolean);
  const plan = [];
  const body = [];
  for (const l of lines) {
    if (isTitle(l)) plan.push(clean(l.replace(/^#{1,4}\s+/, '')));
    else body.push(l);
  }
  const sentences = splitSentences(body.join('\n'));
  const definitions = [];
  const exemples = [];
  const importants = [];
  const formules = [];
  const seen = new Set();
  for (const s of sentences) {
    const low = s.toLowerCase();
    if (/(par exemple|exemple\s*:|ex\s*\.|ex\s*:|c'est le cas de|ainsi,)/i.test(s)) { exemples.push(s); continue; }
    if (/[=≤≥<>]/.test(s) && /[0-9a-zA-Z]\s*[=≤≥]/.test(s) && s.length < 200) { formules.push(s); continue; }
    const d = findDefinition(s);
    if (d && !seen.has(d.terme.toLowerCase())) { seen.add(d.terme.toLowerCase()); definitions.push(d); continue; }
    if (/(important|à retenir|retenir|attention|essentiel|il faut|on retiendra|en résumé|donc|art\.|article)/i.test(low)) importants.push(s);
  }
  const titre = titreHint || plan[0] || (sentences[0] ? sentences[0].slice(0, 60) : 'Ma fiche');
  const questions = definitions.slice(0, 8).map((d) => `Qu'est-ce que : ${d.terme.toLowerCase()} ?`);
  return {
    titre: clean(titre),
    plan: plan.slice(0, 15),
    definitions: definitions.slice(0, 25),
    importants: importants.slice(0, 12),
    formules: formules.slice(0, 12),
    exemples: exemples.slice(0, 10),
    questions,
    stats: { phrases: sentences.length, lignes: lines.length },
  };
}

export function ficheToText(f) {
  const L = [f.titre.toUpperCase(), ''];
  if (f.plan.length) L.push('PLAN', ...f.plan.map((p) => '- ' + p), '');
  if (f.definitions.length) L.push('DÉFINITIONS', ...f.definitions.map((d) => `- ${d.terme} : ${d.def}`), '');
  if (f.importants.length) L.push('À RETENIR', ...f.importants.map((p) => '- ' + p), '');
  if (f.formules.length) L.push('FORMULES ET RÈGLES', ...f.formules.map((p) => '- ' + p), '');
  if (f.exemples.length) L.push('EXEMPLES', ...f.exemples.map((p) => '- ' + p), '');
  if (f.questions.length) L.push('JE ME TESTE', ...f.questions.map((p) => '- ' + p), '');
  return L.join('\n');
}

export const EXEMPLE_COURS = `LA SEGMENTATION
La segmentation consiste à découper un marché en sous-ensembles homogènes de consommateurs.
Un segment est un groupe de consommateurs aux comportements proches.
1. Les critères
On utilise des critères sociodémographiques, géographiques, psychographiques et comportementaux. Par exemple, l'âge est un critère sociodémographique.
2. Le ciblage
La cible désigne le ou les segments que l'entreprise choisit d'atteindre.
Attention : il ne faut pas confondre la cible et le positionnement.`;
