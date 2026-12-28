// Modèle d'en-tête de copie d'examen, redessiné. D'après la fiche de Sheena (2025-2026), mise à jour pour 2027. Élève inventée.
export const CLASSES = {
  troisieme: ['3e', 'DIPLÔME NATIONAL DU BREVET', 'GÉNÉRALE', '', 'FRANÇAIS'],
  premiereg: ['1re générale', 'BACCALAURÉAT', 'GÉNÉRAL', '', 'FRANÇAIS'],
  premieret: ['1re STMG', 'BACCALAURÉAT', 'TECHNOLOGIQUE', '', 'FRANÇAIS'],
  tleg: ['Tle générale', 'BACCALAURÉAT', 'GÉNÉRAL', 'MATHÉMATIQUES', 'MATHÉMATIQUES'],
  tlet: ['Tle STMG', 'BACCALAURÉAT', 'TECHNOLOGIQUE', 'DROIT ET ÉCONOMIE', 'DROIT ET ÉCONOMIE'],
};
export const REPERES_COPIE = [
  ['Académie', 'La Réunion. Même si tu composes à Madagascar : c\'est elle qui organise ton examen.'],
  ['Session', 'L\'année de l\'épreuve, écrite aussi sur le sujet : 2027.'],
  ['Examen', 'En toutes lettres : Baccalauréat, ou Diplôme national du brevet. Pas « Bac » ni « DNB ».'],
  ['Série', '« Général » et pas « G ». « Technologique » et pas « Techno » ni « STMG ».'],
  ['Spécialité', 'Seulement pour les Terminales, aux épreuves de spécialité. Les autres laissent vide.'],
  ['Repère de l\'épreuve', 'Le code imprimé sur le sujet. Tu ne le trouves pas ? Le surveillant te l\'indique.'],
  ['Épreuve', 'La matière du jour, comme sur le sujet.'],
  ['Nom, prénoms, naissance', 'Nom en MAJUSCULES, tous tes prénoms, date de naissance : comme sur ta convocation.'],
  ['Numéro de candidat', 'Recopie-le de ta convocation, très lisiblement. C\'est lui qui permet de te retrouver après la correction.'],
  ['Le deuxième cadre', 'Recopie l\'examen, la série, la spécialité, le repère et l\'épreuve. Pas ton nom ! Le cadre du haut est retiré avant la correction : la copie devient anonyme.'],
  ['La marge', 'N\'écris rien ici, jamais.'],
];
const I = '#2b2350', E = '#2456c7';
// Dessin large, pour l'impression
export function modele(k) {
  const [, ex, se, sp, ep] = CLASSES[k], n = (x, y, i) => `<circle cx="${x}" cy="${y}" r="15" fill="#d8402f"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="700" fill="#fff" text-anchor="middle">${i}</text>`;
  const L = (x, y, w, l, v, i, d) => `<path d="M${x} ${y + 7}H${x + w}" stroke="#8c84ab" stroke-width="1.500"/><text x="${x + 2}" y="${y}" font-size="17" fill="${I}">${l}</text><text x="${x + d}" y="${y}" font-size="19" font-weight="700" fill="${E}">${v}</text>${i ? n(x - 22, y - 6, i) : ''}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 640" font-family="Lexend,Arial,sans-serif"><rect x="2" y="2" width="996" height="636" rx="10" fill="#fff" stroke="${I}" stroke-width="3"/><path d="M4 12a8 8 0 0 1 8-8H130V636H12a8 8 0 0 1-8-8z" fill="#ffe3e0"/><path d="M130 4V636" stroke="${I}" stroke-width="3"/><text transform="translate(76 320) rotate(-90)" font-size="24" font-weight="700" fill="#b32c1d" text-anchor="middle" letter-spacing="2">NE RIEN ÉCRIRE DANS CE CADRE</text>${n(66, 40, 11)}
  ${L(180, 52, 400, 'Académie :', 'LA RÉUNION', 1, 105)}${L(660, 52, 310, 'Session :', '2027', 2, 90)}
  ${L(180, 98, 440, 'Examen :', ex, 3, 90)}${L(660, 98, 310, 'Série :', se, 4, 68)}
  ${L(180, 144, 440, 'Spécialité :', sp || '<tspan font-weight="400" font-size="16" fill="#6b6388">(vide)</tspan>', 5, 105)}${L(660, 144, 310, 'Repère :', '<tspan font-weight="400" font-size="16">code du sujet</tspan>', 6, 85)}
  ${L(180, 190, 790, 'Épreuve :', ep, 7, 90)}
  ${L(180, 240, 400, 'NOM :', 'CHATEAUBRIAND', 8, 62)}${L(180, 284, 400, 'Prénoms :', 'François-René', '', 95)}${L(180, 328, 400, 'Né(e) le :', '04/09/1768', '', 90)}
  <text x="662" y="250" font-size="17" fill="${I}">N° du candidat</text><rect x="660" y="262" width="310" height="58" rx="6" fill="#efeaff" stroke="${I}" stroke-width="2.500"/><text x="815" y="300" font-size="28" font-weight="700" fill="${E}" text-anchor="middle" letter-spacing="5">0274816</text>${n(638, 291, 9)}
  <path d="M132 360H996" stroke="${I}" stroke-width="3" stroke-dasharray="12 9"/>
  <rect x="146" y="376" width="838" height="172" rx="10" fill="#e8f7f0" stroke="#147a52" stroke-width="3"/>${n(146, 462, 10)}
  ${L(180, 408, 440, 'Examen :', ex, '', 90)}${L(660, 408, 300, 'Série :', se, '', 68)}${L(180, 450, 780, 'Spécialité :', sp, '', 105)}${L(180, 492, 780, 'Repère :', '<tspan font-weight="400" font-size="16">code du sujet</tspan>', '', 85)}${L(180, 534, 780, 'Épreuve :', ep, '', 90)}
  <rect x="160" y="566" width="120" height="58" rx="6" fill="none" stroke="${I}" stroke-width="2"/><text x="172" y="588" font-size="16" fill="${I}">Note :</text><path d="M222 624L280 566" stroke="${I}" stroke-width="2"/><text x="252" y="616" font-size="15" fill="${I}">/20</text><text x="300" y="590" font-size="16" fill="${I}" font-style="italic">Appréciation : partie réservée au correcteur.</text></svg>`;
}
