// « Réviser avec l'IA sans se faire avoir ». Textes originaux DÉCLIC.
// Règles : cadre d'usage de l'IA en éducation (ministère, juin 2025).
export const IA_TRI = [
  ['Je lui demande ma dissertation et je la rends.', 0, 'C\'est une fraude, et surtout tu n\'as rien appris. Le jour du bac, tu seras seul avec ta copie.'],
  ['Je lui demande de m\'interroger sur mon cours.', 1, 'Excellent usage : c\'est toi qui cherches dans ta mémoire, elle ne fait que poser les questions.'],
  ['Je bloque : je lui demande un indice, pas la réponse.', 1, 'Oui. Dis-le clairement dans ta demande, sinon elle donne tout d\'un coup.'],
  ['Je lui fais résumer le livre que je n\'ai pas lu.', 0, 'Tu te fais avoir : elle peut inventer une scène ou un personnage, et tu ne pourras pas t\'en rendre compte.'],
  ['J\'écris mon paragraphe, puis je lui demande ce qui n\'est pas clair.', 1, 'Oui : l\'effort vient de toi. Corrige ensuite toi-même, sans copier sa version.'],
  ['Je lui raconte mes problèmes avec mon nom et celui de mes amis.', 0, 'Non : ne donne jamais de nom, d\'adresse, de photo ou de détail privé. Et pour un vrai souci, parle à quelqu\'un qui te connaît.'],
];
// [clé, bouton, consigne]
export const IA_BESOINS = [
  ['comprendre', 'Comprendre', (c) => `Explique-moi ${c} simplement, avec un exemple de la vie courante. Fais court. Termine par une question pour vérifier que j'ai compris, et attends ma réponse avant de continuer.`],
  ['interroger', 'M\'interroger', (c) => `Interroge-moi sur ${c}. Pose une seule question à la fois et attends ma réponse. Si je me trompe, ne donne pas la solution tout de suite : donne-moi un indice. Après 8 questions, dis-moi ce que je dois revoir.`],
  ['indice', 'Un indice', (c) => `Je suis bloqué sur un exercice (${c}). Ne me donne PAS la réponse ni la solution complète. Demande-moi d'abord ce que j'ai essayé, puis donne-moi un seul indice à la fois.`],
  ['relire', 'Relire mon texte', (c) => `Voici un texte que j'ai écrit sur ${c}. Ne le réécris pas. Dis-moi les deux points forts, les deux points à améliorer, et montre-moi où sont les fautes sans les corriger à ma place.`],
  ['expliquer', 'Jouer au prof', (c) => `Je vais t'expliquer ${c} comme si tu étais un élève qui ne connaît rien. Pose-moi des questions naïves quand ce n'est pas clair, puis dis-moi ce que j'ai oublié ou mal expliqué.`],
  ['oral', 'M\'entraîner à l\'oral', (c) => `Tu es membre d'un jury du bac. Je viens de présenter un exposé sur ${c}. Pose-moi une question à la fois, d'abord facile puis plus exigeante. À la fin, donne-moi trois conseils précis.`],
];
// Réponses inventées pour l'exercice : une phrase fausse à repérer.
export const IA_ERREURS = [
  { q: '« Rappelle-moi les règles du logarithme. »', p: ['ln(ab) = ln a + ln b.', 'ln(a + b) = ln a × ln b.', 'ln 1 = 0.'], f: 1, e: 'Il n\'existe aucune formule pour ln(a + b). Le logarithme transforme les produits en sommes, pas l\'inverse. Test rapide : avec a = b = 1, ln 2 ≈ 0,69, alors que ln 1 × ln 1 = 0.', pour: 'generale' },
  { q: '« Donne-moi une citation sur la liberté. »', p: ['Sartre écrit que l\'homme est condamné à être libre.', 'Pour Rousseau, obéir à la loi qu\'on s\'est donnée, c\'est la liberté.', 'Dans le Discours de la méthode, Descartes écrit : « la liberté ou la mort ».'], f: 2, e: 'Cette phrase n\'est pas de Descartes : c\'est un cri de l\'époque de la Révolution. Citation, auteur, livre : c\'est ce qu\'une IA invente le plus facilement. Pas de source, pas de citation.', pour: '' },
  { q: '« Que se passe-t-il au rattrapage du bac ? »', p: ['Il concerne les moyennes d\'au moins 8 et de moins de 10.', 'Ce sont des épreuves orales.', 'On y repasse toutes les matières.'], f: 2, e: 'On choisit deux matières, pas toutes. Pour une règle d\'examen, vérifie toujours sur un site officiel : les règles changent, et l\'IA peut réciter les anciennes.', pour: '' },
];
export const IA_VERIF = ['Est-ce que je retrouve cette information dans mon cours, mon manuel ou un site officiel ?', 'Un calcul ? Je le refais avec un nombre simple ou à la calculatrice.', 'Une citation, une date, un livre ? Je cherche la source. Si je ne la trouve pas, je ne l\'utilise pas.', 'Est-ce que je saurais l\'expliquer sans l\'écran ? Sinon, je ne l\'ai pas appris.'];
