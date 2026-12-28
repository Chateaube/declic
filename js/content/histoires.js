// Jouer : les histoires à vivre. Personnages, situations et messages inventés (DÉCLIC).
// etapes : { ou, qui, dit, c: [[choix, effets | 1/0, ce qui se passe]] } ; jauges : [clé, icône, nom, départ]
// Sans jauges : une seule bonne réponse par étape (1), les autres 0. Avec jauges : une jauge à zéro arrête la partie.
const T = ['stmg1', 'generale1', 'stmg', 'generale'], G = ['stmg1', 'stmg'];
export const HISTOIRES = [
  { id: 'gargote', nom: 'Ma gargote', ico: '🍛', mat: 'Gestion', voies: G, fond: ['#ff7a3d', '#c2185b'], acc: 'Un mois, 200 €, une marmite. Tiens jusqu\'au bout.',
    intro: 'Ta tante te prête 200 € et une marmite. Tu ouvres une petite gargote près du lycée. Si la caisse ou la clientèle tombe à zéro, tu fermes.',
    jauges: [['caisse', '💶', 'Caisse (€)', 200], ['clients', '🙂', 'Clients', 50]],
    etapes: [
      { ou: 'Jour 1. Le prix', dit: 'Un plat te coûte 1 € d\'ingrédients. Ta voisine vend le sien 2 €. Et toi ?', c: [
        ['1 €. Tout le monde viendra !', { caisse: -50, clients: 20 }, 'Tu es plein à craquer, et tu ne gagnes rien. Prix de vente = coût, donc marge zéro. Et le charbon n\'est même pas payé.'],
        ['2 €, avec une portion bien servie', { caisse: 80, clients: 8 }, 'Marge de 1 € par plat. Elle paie le charbon, ton transport, et un peu toi. Le prix tient compte du coût ET du concurrent.'],
        ['5 €. C\'est du haut de gamme', { caisse: -20, clients: -20 }, 'Devant un lycée, la demande est très sensible au prix. On regarde ton panneau, on rit, on va chez la voisine.']] },
      { ou: 'Jour 5. Le fournisseur', dit: '« Je te fais 20 % sur le riz. Mais tu achètes six mois d\'un coup : 230 €. »', c: [
        ['Banco, une affaire pareille !', { caisse: -230, clients: 0 }, 'L\'affaire est bonne, mais tout ton argent dort dans des sacs. On ne paie pas les légumes de demain avec du riz : c\'est un problème de trésorerie.'],
        ['« Dix pour cent sur un mois, payé comptant ? »', { caisse: -30, clients: 3 }, 'Il accepte. Tu as négocié sans bloquer ta trésorerie.'],
        ['Non merci, je me débrouille', { caisse: -45, clients: 0 }, 'Prudent. Mais tu paies plein tarif, et tu n\'as même pas essayé de négocier.']] },
      { ou: 'Jour 9. Trop de monde', dit: 'Tu ne t\'en sors plus seul. Fara, excellente cuisinière, cherche du travail.', c: [
        ['Je l\'embauche, salaire et horaires écrits', { caisse: -50, clients: 18 }, 'Un coût, oui, mais le service va deux fois plus vite. Et tout est clair entre vous.'],
        ['« Travaille deux semaines gratuitement, on verra »', { caisse: 0, clients: -18 }, 'Elle s\'en va, et elle le raconte. Un travail, même à l\'essai, se paie. Ta réputation vient de prendre un coup.'],
        ['Non, je dors moins et je tiens', { caisse: 10, clients: -15 }, 'Tu brûles deux marmites et tu oublies des commandes. La productivité a des limites : toi.']] },
      { ou: 'Jour 14. Une étoile', qui: 'Avis en ligne', dit: '« Un cheveu dans mon plat. Honteux. ⭐ »', c: [
        ['Répondre : « Désolée. Votre prochain repas est offert, et nous portons maintenant une charlotte. »', { caisse: -5, clients: 14 }, 'Elle revient et met quatre étoiles. Les autres lisent surtout ta réponse : c\'est ta e-réputation.'],
        ['Répondre : « Menteuse, c\'est sûrement le tien. »', { caisse: 0, clients: -22 }, 'Capture d\'écran, partages, moqueries. Tu voulais gagner un débat, tu as perdu vingt clients.'],
        ['Ne rien dire, ça passera', { caisse: 0, clients: -9 }, 'Le silence ressemble à un aveu.']] },
      { ou: 'Jour 20. Une rivale en face', dit: 'Une nouvelle gargote ouvre en face, à 1,50 € le plat.', c: [
        ['Je descends à 0,90 €, je vais la couler', { caisse: -130, clients: 10 }, 'Tu vends moins cher que ton coût : plus tu vends, plus tu perds. Et elle tient mieux que toi.'],
        ['Un plat que personne d\'autre ne fait, et une carte : dix repas, un offert', { caisse: 40, clients: 15 }, 'Différenciation et fidélisation. On ne vient plus pour le prix, on vient pour toi.'],
        ['Je raconte partout que sa cuisine est sale', { caisse: 0, clients: -20 }, 'C\'est du dénigrement, une forme de concurrence déloyale. En plus, c\'est faux, et tout le quartier le sait.']] },
      { ou: 'Jour 30. Ça marche !', dit: 'Il te reste un joli bénéfice. Qu\'en fais-tu ?', c: [
        ['Une part pour moi, une réserve, et un deuxième réchaud', { caisse: 60, clients: 12 }, 'Tu te paies, tu te protèges et tu investis. L\'argent gardé dans l\'entreprise s\'appelle l\'autofinancement.'],
        ['Tout pour moi, je l\'ai mérité', { caisse: -110, clients: 0 }, 'Le lendemain, le réchaud tombe en panne. Pas de réserve, pas de repas.'],
        ['Une enseigne lumineuse géante', { caisse: -90, clients: 5 }, 'Très belle. Mais tout le monde te connaissait déjà, et la nuit, tu es fermé.']] }],
    fins: [[330, '👑 Reine du quartier', 'Tu as fixé un prix, protégé ta trésorerie et gardé tes clients. C\'est tout un cours de gestion, sans tableau.'], [200, '🍲 Ça tourne', 'Tu tiens, mais il y a eu des fuites. Rejoue : quel choix t\'a coûté le plus cher ?'], [0, '😮‍💨 De justesse', 'La gargote est ouverte, ta tante est inquiète. Rejoue en surveillant la caisse.']],
    lien: ['fiches-methode--marges', 'La fiche sur les marges'] },

  { id: 'ministre', nom: 'Ministre pour un an', ico: '🏛️', mat: 'Économie', voies: G, fond: ['#3f51b5', '#00897b'], acc: 'Six décisions. Zéro solution parfaite.',
    intro: 'Te voilà ministre de l\'Économie d\'un pays imaginaire. Aucune décision n\'est parfaite : chacune aide quelqu\'un et coûte à quelqu\'un. Garde les trois jauges en vie.',
    jauges: [['emploi', '👷', 'Emploi', 50], ['budget', '💰', 'Budget', 50], ['opinion', '📣', 'Opinion', 50]],
    etapes: [
      { ou: 'Janvier', dit: 'Le chômage grimpe. Les usines tournent à moitié.', c: [
        ['Lancer un grand chantier de routes', { emploi: 16, budget: -18, opinion: 8 }, 'Politique de relance : salaires, donc achats, donc production. Mais la dette monte.'],
        ['Baisser les charges des entreprises', { emploi: 9, budget: -12, opinion: -3 }, 'Politique d\'offre. L\'effet arrive plus tard : une entreprise sans clients n\'embauche pas, même si ça coûte moins cher.'],
        ['Attendre que ça passe', { emploi: -14, budget: -4, opinion: -12 }, 'La récession se nourrit elle-même : moins de salaires, moins d\'achats. Et moins d\'impôts qui rentrent.']] },
      { ou: 'Mars', dit: 'Une usine jette ses déchets dans la rivière. Les pêcheurs manifestent.', c: [
        ['Une taxe sur chaque tonne rejetée', { emploi: -5, budget: 12, opinion: 8 }, 'Le pollueur paie ce qu\'il coûtait aux autres : on corrige une externalité négative.'],
        ['Fermer l\'usine demain matin', { emploi: -18, budget: -6, opinion: 2 }, 'La rivière respire. Quatre cents familles, beaucoup moins.'],
        ['Demander gentiment', { emploi: 0, budget: 0, opinion: -14 }, 'L\'usine promet. La rivière est toujours verte.']] },
      { ou: 'Mai', dit: 'Les prix flambent. « On ne peut plus acheter d\'huile ! »', c: [
        ['Une aide ciblée pour les plus modestes', { emploi: 2, budget: -9, opinion: 9 }, 'Redistribution verticale. Moins cher qu\'une aide pour tous, et ça va où il faut.'],
        ['Bloquer tous les prix', { emploi: -8, budget: 0, opinion: 6 }, 'Applaudissements, puis rayons vides : à ce prix, certains producteurs ne vendent plus.'],
        ['Donner de l\'argent à tout le monde', { emploi: 5, budget: -22, opinion: 8 }, 'Plus d\'argent pour la même quantité d\'huile : les prix montent encore.']] },
      { ou: 'Juillet', dit: 'Un pays voisin inonde le marché de chaussures très bon marché.', c: [
        ['Droit de douane de 50 %', { emploi: 6, budget: 5, opinion: -8 }, 'Les fabricants locaux soufflent. Les familles paient leurs chaussures plus cher, et le voisin taxe tes letchis en retour.'],
        ['Aider les fabricants à monter en qualité', { emploi: 7, budget: -9, opinion: 4 }, 'Compétitivité hors prix : on ne gagne pas la course au moins cher, on en court une autre.'],
        ['Ne rien faire', { emploi: -10, budget: 0, opinion: 3 }, 'Des chaussures moins chères pour tous, trois ateliers fermés.']] },
      { ou: 'Septembre', dit: 'La dette a gonflé. Les prêteurs demandent un taux plus élevé.', c: [
        ['Réduire les dépenses peu à peu, en gardant l\'école', { emploi: -5, budget: 16, opinion: -5 }, 'Personne n\'est ravi, mais tu protèges la croissance de demain.'],
        ['Couper partout, tout de suite', { emploi: -18, budget: 24, opinion: -18 }, 'Le budget va mieux sur le papier. Mais moins d\'activité, c\'est aussi moins d\'impôts.'],
        ['Emprunter encore', { emploi: 5, budget: -20, opinion: 5 }, 'Les intérêts mangent maintenant l\'argent des hôpitaux.']] },
      { ou: 'Décembre', dit: 'Il te reste de quoi financer un seul projet.', c: [
        ['Former 10 000 jeunes à des métiers qui recrutent', { emploi: 14, budget: -9, opinion: 6 }, 'Politique active de l\'emploi. Tu soignes le chômage structurel : des postes vides en face de chômeurs sans la bonne formation.'],
        ['Augmenter les allocations chômage', { emploi: -2, budget: -10, opinion: 10 }, 'Politique passive : elle protège les gens et leurs achats, sans créer d\'emploi directement.'],
        ['Un feu d\'artifice historique', { emploi: 1, budget: -14, opinion: 3 }, 'Quinze minutes de bonheur.']] }],
    fins: [[165, '🎖️ Reconduit !', 'Tu as équilibré emploi, budget et opinion. Peu de vrais ministres peuvent en dire autant.'], [115, '🤝 Tu termines ton mandat', 'Ni héros ni catastrophe. Rejoue : quelle jauge as-tu sacrifiée ?'], [0, '📦 Fais tes cartons', 'Le pays tient debout, à peine. Retente avec moins de décisions brutales.']],
    lien: ['fiches-methode--mecanisme', 'Expliquer un mécanisme'] },

  { id: 'juge', nom: 'Silence dans la salle !', ico: '⚖️', mat: 'Droit', voies: G, fond: ['#5b3cc4', '#1b1036'], acc: 'Six affaires. C\'est toi qui tranches.',
    intro: 'Tu enfiles la robe. Six affaires arrivent, et tu tranches selon le droit français. Ton instinct ne suffit pas toujours.',
    etapes: [
      { ou: 'Affaire n° 1', qui: 'Tojo, serveur', dit: '« J\'ai reçu un SMS de mon patron : “T\'es viré, reviens pas demain.” Rien d\'autre. »', c: [
        ['Licenciement injustifié : l\'employeur devra indemniser', 1, 'Il fallait un entretien préalable, puis une lettre avec un motif. Sans motif écrit, pas de cause réelle et sérieuse.'],
        ['C\'est valable : c\'est écrit, et daté', 0, 'Un SMS est un écrit, mais il manque l\'essentiel : la procédure et le motif.'],
        ['Tojo n\'avait qu\'à répondre au SMS', 0, 'Répondre ne rend pas le licenciement régulier. L\'employeur doit suivre une procédure et donner un motif.']] },
      { ou: 'Affaire n° 2', qui: 'Une mère', dit: '« Mon fils de 15 ans a acheté seul un scooter à 1 200 €. Je veux annuler ! »', c: [
        ['Le contrat peut être annulé', 1, 'Un mineur est incapable juridiquement, sauf pour les actes courants à prix normal. Une baguette, oui. Un scooter, non.'],
        ['Trop tard, il a signé', 0, 'Sa signature ne suffit pas : à 15 ans, il lui manque la capacité.'],
        ['Seul le vendeur peut annuler', 0, 'C\'est l\'inverse : la nullité protège le mineur, pas le vendeur.']] },
      { ou: 'Affaire n° 3', qui: 'Hery', dit: '« J\'ai acheté un casque en ligne. Dix jours après l\'avoir reçu, je n\'en veux plus. La boutique refuse : il marche très bien. »', c: [
        ['La boutique doit reprendre le casque', 1, 'Achat à distance : 14 jours pour se rétracter, sans donner de raison.'],
        ['Hery garde le casque : il n\'a aucun défaut', 0, 'La rétractation n\'a rien à voir avec un défaut. Il a le droit de changer d\'avis.'],
        ['Il fallait se décider en 7 jours', 0, 'Le délai est de 14 jours après la réception.']] },
      { ou: 'Affaire n° 4', qui: 'Le voisin', dit: '« Son chien s\'est échappé et m\'a mordu. Elle dit qu\'elle n\'y est pour rien : elle dormait ! »', c: [
        ['La propriétaire doit réparer', 1, 'Article 1243 du Code civil : on répond de son animal, même échappé. Aucune faute à prouver.'],
        ['Elle dormait, donc pas de faute, donc rien', 0, 'Ici, la loi ne demande pas de faute. Il suffit que le chien soit le sien.'],
        ['C\'est le chien qui est responsable', 0, 'Belle idée. Mais un chien n\'a ni personnalité juridique, ni compte en banque.']] },
      { ou: 'Affaire n° 5', qui: 'Lina', dit: '« Une boutique utilise ma photo sur son affiche. Je ne leur ai rien autorisé. Ils disent que je suis flattée. »', c: [
        ['La boutique a porté atteinte à son droit à l\'image', 1, 'Il fallait son accord. Le droit à l\'image est un droit extrapatrimonial : il protège la personne.'],
        ['La photo était sur Instagram, donc libre', 0, 'Visible ne veut pas dire libre de droits.'],
        ['Il n\'y a pas d\'insulte, donc pas de problème', 0, 'Pas besoin d\'insulte : utiliser l\'image sans accord suffit.']] },
      { ou: 'Affaire n° 6', qui: 'Une ancienne vendeuse', dit: '« Mon contrat m\'interdit de travailler chez un concurrent pendant un an après mon départ. Rien n\'est prévu en échange. »', c: [
        ['La clause est nulle', 1, 'Une clause de non-concurrence doit être limitée et donner droit à une contrepartie financière. Ici, rien : elle ne tient pas.'],
        ['Elle a signé, elle respecte', 0, 'On ne peut pas tout signer : cette clause limite une liberté, donc elle a des conditions.'],
        ['Elle doit quitter la région', 0, 'Trop sévère, et inutile : la clause ne vaut rien sans contrepartie.']] }],
    fins: [[6, '⚖️ Juge implacable', 'Six sur six. On se lève quand tu entres.'], [4, '📜 Solide', 'Tu connais la règle. Relis les affaires ratées : ce sont des classiques de l\'examen.'], [0, '😅 La cour d\'appel va t\'appeler', 'L\'instinct ne suffit pas en droit. Rejoue, tu verras : les réponses restent.']],
    lien: ['fiches-methode--cas-droit', 'Résoudre un cas de droit'] },

  { id: 'capetown', nom: 'First day in Cape Town', ico: '🌊', mat: 'Anglais', voies: T, lang: 'en-GB', fond: ['#0288d1', '#00bfa5'], acc: 'Ton stage commence dans cinq minutes. En anglais.',
    intro: 'Tu commences un stage dans un hôtel du Cap, en Afrique du Sud. Tout se passe en anglais. Choisis la réponse correcte ET polie. Touche 🔊 pour écouter.',
    etapes: [
      { ou: 'À la réception', qui: 'Thandi', dit: 'Hi! You must be the new intern. How was your flight?', c: [
        ['It was long, but fine, thank you. Nice to meet you!', 1, 'Naturel et chaleureux. « Nice to meet you » se dit à la première rencontre.'],
        ['I am agree, the flight was yesterday.', 0, '« Agree » est un verbe : « I agree », jamais « I am agree ». Et ce n\'était pas la question !'],
        ['Fine. Where is my room?', 0, 'La grammaire est bonne, le ton est sec. En anglais, on rend la politesse avant de demander.']] },
      { ou: 'Chambre 12', qui: 'Un client en serviette', dit: 'The shower is freezing!', c: [
        ['I\'m so sorry about that. I\'ll send someone up right away.', 1, 'Excuses + action. C\'est la réponse idéale dans un hôtel.'],
        ['Actually, it will work.', 0, 'Faux ami ! « Actually » veut dire « en fait ». « Actuellement », c\'est « currently ».'],
        ['It is not my fault.', 0, 'Vrai, sans doute. Mais lui a toujours froid.']] },
      { ou: 'Pause', qui: 'Ta responsable', dit: 'Could you do the night shift tonight?', c: [
        ['I\'m afraid I can\'t tonight, but I could do tomorrow.', 1, '« I\'m afraid » adoucit un refus. Et tu proposes autre chose : malin.'],
        ['I can\'t to come tonight.', 0, 'Après « can », pas de « to » : « I can\'t come ».'],
        ['No, I don\'t want.', 0, 'Très brusque, et incomplet : « I don\'t want to ».']] },
      { ou: 'Dans le hall', qui: 'Une touriste', dit: 'I\'d like to buy a book for the beach. Where can I go?', c: [
        ['There\'s a bookshop across the street.', 1, '« Bookshop » : on achète. « Across the street » : de l\'autre côté de la rue.'],
        ['There\'s a library across the street.', 0, 'Faux ami ! « Library » = bibliothèque. Elle peut emprunter, pas acheter.'],
        ['You can assist to the book market.', 0, 'Faux ami ! « Assist » = aider. Aller à un événement, c\'est « attend ».']] },
      { ou: 'Ton téléphone vibre', qui: 'Sipho, un collègue', dit: 'hey r u free l8r? gonna grab smth 2 eat w/ the team', c: [
        ['Sure! What time?', 1, 'Il écrivait : « Hey, are you free later? We\'re going to grab something to eat with the team. »'],
        ['Yes, I am free, you can call the police.', 0, 'Tu as lu « free » comme « libéré ». Il te demande juste si tu es disponible plus tard.'],
        ['No thank you, I don\'t need a grab.', 0, '« Grab something to eat » = aller manger un morceau.']] },
      { ou: 'Fin de journée', qui: 'La directrice', dit: 'So, what would you improve in this hotel?', c: [
        ['The breakfast queue is quite long. We could open ten minutes earlier.', 1, 'Un fait, puis une proposition avec « could ». Exactement ce qu\'on attend aussi à l\'oral du bac.'],
        ['Everything is perfect!', 0, 'Gentil, mais elle voulait ton avis. À l\'oral aussi, une réponse vide n\'aide pas.'],
        ['The breakfast is terrible.', 0, 'Peut-être. Mais adoucis (« a bit slow ») et propose une solution.']] }],
    fins: [[6, '🌟 They want to keep you!', 'Sans faute. Thandi demande déjà si tu reviens l\'été prochain.'], [4, '👍 Well done!', 'On te comprend et on t\'apprécie. Note les pièges ratés dans ton carnet.'], [0, '🫣 Long day…', 'Personne n\'est né bilingue. Rejoue en lisant les réponses à voix haute.']],
    lien: ['fiches-methode--anglais-oral', 'Réussir l\'oral d\'anglais'] },

  { id: 'sevilla', nom: 'Una noche en Sevilla', ico: '💃', mat: 'Espagnol', voies: T, lang: 'es-ES', fond: ['#e53935', '#ff9800'], acc: '60 € et une nuit. Chaque malentendu se paie.',
    intro: 'Séville, 20 h. Tu as 60 € pour la soirée. Chaque malentendu te coûte de l\'argent. Touche 🔊 pour écouter.',
    jauges: [['e', '💶', 'Euros', 60]],
    etapes: [
      { ou: 'Le taxi', qui: 'El taxista', dit: '¡Buenas! ¿Adónde vamos?', c: [
        ['Al centro, por favor. ¿Cuánto cuesta, más o menos?', { e: -10 }, 'Tu demandes le prix avant : 10 €, sans surprise.'],
        ['Soy al centro.', { e: -18 }, 'Pour un lieu, c\'est « estoy ». Et tu voulais dire « voy al centro ». Il fait le grand tour.'],
        ['Donde tú quieras.', { e: -25 }, 'Tu viens de lui dire « où tu veux ». Il a voulu. Longtemps.']] },
      { ou: 'Le bar', qui: 'La camarera', dit: '¿Qué te pongo?', c: [
        ['Un bocadillo de jamón y un agua, por favor.', { e: -6 }, '« ¿Qué te pongo? » = « Qu\'est-ce que je te sers ? ». Parfait.'],
        ['Una chaqueta, hace frío.', { e: -9 }, 'Tu as pensé à « poner » comme mettre un vêtement. Elle rit, et te sert le menu du jour.'],
        ['Todo.', { e: -20 }, 'Elle t\'a pris au mot. La table est couverte de tapas.']] },
      { ou: 'L\'addition', dit: 'Le ticket compte deux bouteilles d\'eau. Tu en as bu une.', c: [
        ['Perdone, me han cobrado dos aguas, pero solo he bebido una.', { e: 0 }, 'Poli et précis, au passé composé : « he bebido ». On te rembourse.'],
        ['Bebo una agua mañana.', { e: -3 }, 'Tu viens d\'annoncer que tu boiras une eau demain. Tu paies les deux.'],
        ['(Payer sans rien dire)', { e: -3 }, 'Ça arrive à tout le monde. La prochaine fois : « Perdone, hay un error. »']] },
      { ou: 'La piste de danse', dit: 'Tu renverses le verre d\'une inconnue. Tout le monde regarde.', c: [
        ['¡Qué vergüenza! Perdona, te invito a otro.', { e: -3 }, '« Vergüenza » = la honte. Tu offres un autre verre, elle t\'apprend à danser.'],
        ['¡Estoy muy embarazada!', { e: -8 }, 'Le plus célèbre des faux amis : tu viens de dire que tu es enceinte. On t\'apporte une chaise, et une camomille payante.'],
        ['No es grave para mí.', { e: -10 }, '« Ce n\'est pas grave pour moi. » Pour elle, si. Tu paies le pressing.']] },
      { ou: 'Minuit', dit: 'Ton téléphone a disparu ! Tu cours au bar.', c: [
        ['He perdido el móvil. ¿Lo ha visto?', { e: 0 }, 'Passé composé avec « haber » : « he perdido ». Il était sous la serviette.'],
        ['Soy perdido el móvil.', { e: -5 }, 'Le passé composé se fait avec « haber », jamais avec « ser ». Le temps qu\'on te comprenne, tu as repris un café.'],
        ['¿Dónde está mi portátil?', { e: -5 }, '« Portátil » = ordinateur portable. Tout le bar cherche un ordinateur.']] }],
    fins: [[38, '🌹 ¡Olé!', 'Il te reste de quoi prendre des churros. Séville t\'adore.'], [18, '🙂 No está mal', 'Tu rentres avec un peu d\'argent et de bons souvenirs.'], [0, '🚶 À pied', 'Tu rentres à pied, mais tu n\'oublieras plus jamais « embarazada ».']],
    lien: ['espagnol', 'Les leçons d\'espagnol'] },

  { id: 'une1', nom: 'Bouclage à minuit', ico: '🗞️', mat: 'Histoire', voies: ['stmg1'], fond: ['#6d4c41', '#263238'], acc: 'Une date, trois titres. Un seul est possible.',
    intro: 'Tu diriges un journal. On te donne une date et trois titres. Un seul peut paraître ce jour-là : les autres parlent de l\'avenir, ou se trompent.',
    etapes: [
      { ou: '15 juillet 1789', dit: 'Quel titre pour la une ?', c: [['LA BASTILLE EST TOMBÉE', 1, 'Prise la veille, le 14 juillet 1789.'], ['VIVE LA RÉPUBLIQUE !', 0, 'La République attendra le 21-22 septembre 1792. En 1789, le roi est toujours là.'], ['LE ROI GUILLOTINÉ', 0, 'Louis XVI est exécuté le 21 janvier 1793.']] },
      { ou: '11 août 1792', dit: 'La nuit a été longue à Paris.', c: [['LES TUILERIES PRISES, LE ROI SUSPENDU', 1, 'C\'est la journée du 10 août 1792.'], ['BONAPARTE PREND LE POUVOIR', 0, 'Coup d\'État du 18 Brumaire : 9 novembre 1799.'], ['LES PRIVILÈGES ABOLIS CETTE NUIT', 0, 'C\'était la nuit du 4 août 1789, trois ans plus tôt.']] },
      { ou: '28 avril 1848', dit: 'Un décret vient d\'être signé.', c: [['L\'ESCLAVAGE ABOLI DANS LES COLONIES', 1, 'Décret du 27 avril 1848, porté par Victor Schœlcher.'], ['LES FEMMES VOTERONT DIMANCHE', 0, 'En 1848, le suffrage « universel » est réservé aux hommes. Les Françaises votent pour la première fois en 1945.'], ['L\'EMPEREUR SALUE LA FOULE', 0, 'Le Second Empire commence en décembre 1852.']] },
      { ou: '14 janvier 1898', dit: 'Tout Paris s\'arrache un journal.', c: [['ZOLA ACCUSE L\'ARMÉE', 1, '« J\'accuse… ! » est paru la veille, le 13 janvier 1898, pendant l\'affaire Dreyfus.'], ['DREYFUS INNOCENTÉ', 0, 'Il ne sera réhabilité qu\'en 1906.'], ['ÉGLISES ET ÉTAT SÉPARÉS', 0, 'La loi date du 9 décembre 1905.']] },
      { ou: '29 juin 1914', dit: 'Une dépêche arrive de Sarajevo.', c: [['L\'HÉRITIER D\'AUTRICHE-HONGRIE ASSASSINÉ', 1, 'Attentat du 28 juin 1914. Personne n\'imagine encore la suite.'], ['LA GUERRE EST DÉCLARÉE', 0, 'Un mois trop tôt : l\'Autriche-Hongrie déclare la guerre à la Serbie le 28 juillet.'], ['LES AMÉRICAINS DÉBARQUENT', 0, 'Les États-Unis entrent en guerre en avril 1917.']] },
      { ou: '12 novembre 1918', dit: 'Les cloches sonnent partout.', c: [['L\'ARMISTICE EST SIGNÉ', 1, 'Le 11 novembre 1918. Les combats s\'arrêtent.'], ['LA PAIX SIGNÉE À VERSAILLES', 0, 'Armistice n\'est pas paix : le traité de Versailles date du 28 juin 1919.'], ['L\'AUTRICHE-HONGRIE SORT RENFORCÉE', 0, 'Elle est justement en train de disparaître.']] }],
    fins: [[6, '🏆 Prix du meilleur journal', 'Aucune erreur. Tu as une frise dans la tête.'], [4, '🖋️ Bon rédacteur', 'Un ou deux correctifs demain en page 2. Note les dates ratées.'], [0, '🔥 On réimprime tout', 'Rejoue : à la deuxième partie, les dates commencent à rester.']],
    lien: ['matiere-hg1', 'Les chapitres d\'histoire-géo'] },

  { id: 'une2', nom: 'Bouclage à minuit', ico: '🗞️', mat: 'Histoire', voies: ['stmg', 'generale'], fond: ['#6d4c41', '#263238'], acc: 'Une date, trois titres. Un seul est possible.',
    intro: 'Tu diriges un journal. On te donne une date et trois titres. Un seul peut paraître ce jour-là : les autres parlent de l\'avenir, ou se trompent.',
    etapes: [
      { ou: '19 juin 1940', dit: 'Un ami a capté la radio de Londres.', c: [['UN GÉNÉRAL APPELLE À RÉSISTER', 1, 'Appel du 18 juin 1940. Presque personne ne connaît de Gaulle.'], ['LA FRANCE LIBÉRÉE', 0, 'Paris est libéré le 25 août 1944.'], ['LE JAPON ATTAQUE LES ÉTATS-UNIS', 0, 'Pearl Harbor : 7 décembre 1941.']] },
      { ou: '9 mai 1945', dit: 'Foule immense dans les rues de Paris.', c: [['L\'ALLEMAGNE A CAPITULÉ', 1, 'Le 8 mai 1945. La guerre continue pourtant en Asie.'], ['LA GUERRE EST FINIE PARTOUT', 0, 'Le Japon signe sa capitulation le 2 septembre 1945.'], ['LE MUR COUPE BERLIN EN DEUX', 0, 'Le mur est construit en août 1961.']] },
      { ou: '6 juin 1947', dit: 'Un discours fait du bruit aux États-Unis.', c: [['WASHINGTON VEUT AIDER L\'EUROPE À SE RECONSTRUIRE', 1, 'Discours du général Marshall, le 5 juin 1947.'], ['L\'EURO DANS NOS POCHES', 0, 'Pièces et billets arrivent le 1er janvier 2002.'], ['MOSCOU ACCEPTE L\'AIDE AMÉRICAINE', 0, 'L\'URSS refuse, et fait refuser les pays qu\'elle contrôle.']] },
      { ou: '29 octobre 1962', dit: 'Le monde a retenu son souffle pendant treize jours.', c: [['MOSCOU RETIRE SES MISSILES DE CUBA', 1, 'Khrouchtchev l\'annonce le 28 octobre 1962.'], ['LA GUERRE FROIDE EST TERMINÉE', 0, 'Il reste presque trente ans : la fin de l\'URSS date de décembre 1991.'], ['UN AMÉRICAIN SUR LA LUNE', 0, 'Juillet 1969.']] },
      { ou: '10 novembre 1989', dit: 'Des images incroyables arrivent de Berlin.', c: [['LE MUR EST OUVERT !', 1, 'Dans la nuit du 9 au 10 novembre 1989.'], ['L\'ALLEMAGNE EST RÉUNIFIÉE', 0, 'Officiellement, le 3 octobre 1990.'], ['L\'URSS N\'EXISTE PLUS', 0, 'Elle disparaît en décembre 1991.']] },
      { ou: '8 février 1992', dit: 'Des ministres européens se quittent en souriant.', c: [['TRAITÉ SIGNÉ À MAASTRICHT', 1, 'Signé le 7 février 1992 : il crée l\'Union européenne et prépare la monnaie unique.'], ['LE ROYAUME-UNI QUITTE L\'UNION', 0, 'Le Brexit : vote en 2016, départ le 31 janvier 2020.'], ['NAISSANCE DU MARCHÉ COMMUN', 0, 'Traités de Rome : 25 mars 1957.']] }],
    fins: [[6, '🏆 Prix du meilleur journal', 'Aucune erreur. Tu as une frise dans la tête.'], [4, '🖋️ Bon rédacteur', 'Un ou deux correctifs demain en page 2. Note les dates ratées.'], [0, '🔥 On réimprime tout', 'Rejoue : à la deuxième partie, les dates commencent à rester.']],
    lien: ['matieres', 'Les chapitres d\'histoire-géo'] },

  { id: 'auteurs', nom: 'Le groupe des écrivains', ico: '🪶', mat: 'Français', voies: ['stmg1', 'generale1'], fond: ['#ad1457', '#4a148c'], acc: 'Ils sont dans le même groupe de discussion. Qui parle ?',
    intro: 'Et si les écrivains avaient un groupe de discussion ? Les noms ont disparu. Devine qui parle. (Messages inventés, mais les détails de leur vie et de leurs livres sont vrais.)',
    etapes: [
      { ou: '08:02', qui: 'Inconnu', dit: 'J\'ai passé une semaine chez les mineurs du Nord, carnet à la main. Et vous, vous décrivez la misère depuis votre fauteuil ?', c: [['Émile Zola', 1, 'Il a enquêté à Anzin avant d\'écrire Germinal (1885). Observer le milieu : c\'est le naturalisme.'], ['Jean Racine', 0, 'Racine écrit des tragédies en vers, au XVIIe siècle, avec des rois et des princesses.'], ['André Breton', 0, 'Le chef des surréalistes préfère raconter ses rêves.']] },
      { ou: '09:15', qui: 'Inconnu', dit: 'Je tousse sur scène, et le public rit : il croit que c\'est mon rôle.', c: [['Molière', 1, 'Pris d\'un malaise en jouant Le Malade imaginaire, il meurt quelques heures après, le 17 février 1673.'], ['Voltaire', 0, 'Il écrivait aussi du théâtre, mais il est surtout connu pour ses contes et ses combats.'], ['Charles Baudelaire', 0, 'Un poète, pas un comédien.']] },
      { ou: '10:40', qui: 'Inconnu', dit: 'L\'Empereur m\'a chassé de France. Tant mieux : sur mon île, j\'ai le temps d\'écrire. Beaucoup.', c: [['Victor Hugo', 1, 'En exil sous Napoléon III, à Jersey puis Guernesey. Il y termine Les Misérables (1862).'], ['Jean de La Fontaine', 0, 'Il vit au XVIIe siècle, sous Louis XIV. Pas d\'empereur !'], ['Émile Zola', 0, 'Il s\'est exilé aussi, mais à Londres, en 1898, après « J\'accuse… ! ».']] },
      { ou: '12:30', qui: 'Inconnu', dit: 'Je ne critique personne. Je parle de lions, d\'ânes et de renards. Si le roi se reconnaît, c\'est son problème.', c: [['Jean de La Fontaine', 1, 'La fable, un apologue : une petite histoire qui fait passer une critique. C\'est l\'argumentation indirecte.'], ['Honoré de Balzac', 0, 'Lui peint la société avec des milliers de personnages… humains.'], ['Paul Verlaine', 0, 'Ses poèmes suggèrent des sentiments, pas des leçons.']] },
      { ou: '15:07', qui: 'Inconnu', dit: 'Dans ma pièce, un couple parle pendant une heure et découvre… qu\'il est un couple. J\'ai eu l\'idée en apprenant l\'anglais.', c: [['Eugène Ionesco', 1, 'La Cantatrice chauve (1950), inspirée d\'une méthode d\'anglais. Théâtre de l\'absurde.'], ['Pierre Corneille', 0, 'Chez Corneille, au XVIIe siècle, les héros savent très bien à qui ils parlent.'], ['Marivaux', 0, 'Il aime les déguisements et les surprises de l\'amour, au XVIIIe siècle.']] },
      { ou: '18:22', qui: 'Inconnu', dit: 'Dans mon conte, un jeune homme répète que tout va pour le mieux. Pendant ce temps, tout brûle autour de lui.', c: [['Voltaire', 1, 'Candide (1759). Il se moque de l\'optimisme avec son arme préférée : l\'ironie.'], ['Alphonse de Lamartine', 0, 'Un romantique : il pleure au bord d\'un lac, il ne ricane pas.'], ['Molière', 0, 'Il se moque aussi, mais au théâtre, et un siècle plus tôt.']] }],
    fins: [[6, '🎓 Membre de l\'Académie', 'Tu les reconnais à leur voix. C\'est exactement ce que demande un commentaire.'], [4, '📚 Bon lecteur', 'Relis la frise des mouvements : les dates évitent la moitié des erreurs.'], [0, '👻 Tu as été retiré du groupe', 'Rejoue après avoir ouvert la fiche des mouvements.']],
    lien: ['fiches-methode--mouvements', 'Les mouvements littéraires'] },

  { id: 'troll', nom: 'Le troll du groupe', ico: '🧌', mat: 'Philosophie', voies: ['stmg', 'generale'], fond: ['#2e7d32', '#004d40'], acc: 'Il a toujours raison. Prouve-lui le contraire, sans t\'énerver.',
    intro: 'Rajo adore avoir raison dans le groupe de la classe. Trouve la réponse qui démonte son raisonnement, pas celle qui l\'insulte.',
    etapes: [
      { ou: '20:14', qui: 'Rajo', dit: 'Mon oncle n\'a pas le bac et il est riche. Donc le bac ne sert à rien 😎', c: [['Un exemple n\'est pas une preuve. Que se passe-t-il pour la plupart des gens ?', 1, 'Généralisation abusive : un cas ne donne pas une loi. C\'est le repère exemple / preuve.'], ['Ton oncle a eu de la chance, c\'est tout', 0, 'Peut-être, mais tu n\'en sais rien. Attaque le raisonnement, pas l\'oncle.'], ['N\'importe quoi, le mien a le bac et il est riche', 0, 'Tu fais la même erreur que lui, dans l\'autre sens.']] },
      { ou: '20:16', qui: 'Rajo', dit: 'Tout le monde le fait, donc c\'est bien.', c: [['Le nombre ne prouve pas que c\'est juste. Pense à l\'esclavage, longtemps accepté', 1, 'Argument de la majorité. Ce qui se fait n\'est pas forcément ce qui doit se faire : en fait / en droit.'], ['Non, pas tout le monde. Pas moi', 0, 'Tu corriges le nombre, mais tu acceptes son idée : que le nombre décide du bien.'], ['Alors si tout le monde saute d\'un pont…', 0, 'Bonne intuition ! Mais la phrase est usée et n\'explique pas pourquoi il a tort.']] },
      { ou: '20:21', qui: 'Rajo', dit: 'C\'est naturel, donc c\'est bon pour la santé 🌿', c: [['Le venin aussi est naturel', 1, 'Un seul contre-exemple suffit contre « tout ce qui est naturel est bon ».'], ['Rien n\'est naturel aujourd\'hui', 0, 'Exagéré, et cela ne répond pas à son « donc ».'], ['Les médecins ne sont pas d\'accord', 0, 'Lesquels ? À propos de quoi ? L\'argument d\'autorité est trop vague.']] },
      { ou: '20:25', qui: 'Rajo', dit: 'De toute façon tu as eu 6 en philo, donc tu as tort.', c: [['Ma note ne dit rien sur mon argument. Réponds à l\'argument', 1, 'Attaque personnelle (ad hominem) : on vise la personne pour éviter l\'idée.'], ['Et toi tu as eu 4', 0, 'Drôle, mais tu entres dans son jeu.'], ['C\'était un 7', 0, 'Précis. Inutile.']] },
      { ou: '20:31', qui: 'Rajo', dit: 'À chacun sa vérité. Il n\'y a pas de vérité.', c: [['Et cette phrase-là, elle est vraie ?', 1, 'Elle se détruit toute seule : s\'il est vrai qu\'il n\'y a pas de vérité, il y en a au moins une.'], ['Oui, chacun pense ce qu\'il veut', 0, 'Chacun a le droit d\'avoir une opinion. Cela ne la rend pas vraie.'], ['Si, il y a MA vérité', 0, 'Tu viens de lui donner raison.']] },
      { ou: '20:38', qui: 'Rajo', dit: 'Soit on interdit les téléphones, soit personne n\'apprendra plus jamais rien.', c: [['Il y a d\'autres possibilités, par exemple fixer des moments', 1, 'Faux dilemme : il ne laisse que deux portes alors qu\'il y en a dix.'], ['Alors on interdit', 0, 'Tu as choisi une de ses deux portes. C\'était le piège.'], ['On n\'apprend déjà plus rien', 0, 'C\'est peut-être une blague, mais elle lui donne raison.']] }],
    fins: [[6, '🦉 Socrate serait fier', 'Tu réponds aux raisons, pas aux personnes. C\'est tout l\'art de la dissertation.'], [4, '💡 Bien vu', 'Rajo hésite. Pour lui, c\'est énorme.'], [0, '🌀 Il t\'a eu', 'Rejoue en te demandant : quel est son « donc » ? Est-ce qu\'il tient ?']],
    lien: ['philo', 'Les notions et les repères'] },

  { id: 'dispensaire', nom: 'Garde de nuit', ico: '🩺', mat: 'SVT', voies: ['generale'], fond: ['#00695c', '#1a237e'], acc: 'Le médecin arrive dans une heure. En attendant, raisonne.',
    intro: 'Tu observes une nuit dans un dispensaire. Le médecin te pose des questions : à toi de raisonner avec ton cours. (Un jeu de SVT, pas un conseil médical.)',
    etapes: [
      { ou: '21 h 10', qui: 'Le médecin', dit: '« Je tape sous le genou, la jambe part toute seule. Par où passe le message ? »', c: [['Neurone sensitif, moelle épinière, neurone moteur, muscle', 1, 'Réflexe myotatique : une seule synapse, dans la moelle épinière. Le cerveau est prévenu après.'], ['Muscle, cerveau, muscle', 0, 'Trop lent ! Le réflexe se règle dans la moelle épinière, sans attendre le cerveau.'], ['Le marteau stimule directement le neurone moteur', 0, 'Il étire le muscle. Un récepteur, le fuseau neuromusculaire, détecte cet étirement.']] },
      { ou: '22 h 05', qui: 'Une épouse inquiète', dit: '« Son bras gauche ne bouge plus d\'un coup, et son visage tombe. »', c: [['On appelle une urgence : l\'hémisphère droit est peut-être touché', 1, 'Un accident vasculaire cérébral se joue en minutes. Les commandes se croisent : le cortex moteur droit commande le côté gauche.'], ['L\'hémisphère gauche est touché', 0, 'Non : les voies motrices se croisent. Bras gauche, hémisphère droit.'], ['C\'est le muscle du bras qui est fatigué', 0, 'Un muscle fatigué ne fait pas tomber le visage. Les deux signes ensemble pointent vers le cerveau.']] },
      { ou: '23 h 30', qui: 'Une coureuse', dit: '« J\'ai fait un sprint de 200 m. Mes muscles avaient-ils assez d\'oxygène ? »', c: [['Pas tout de suite : ils ont aussi produit de l\'ATP sans oxygène', 1, 'Lors d\'un effort bref et intense, la fermentation lactique et la phosphocréatine fournissent vite de l\'ATP.'], ['Sans oxygène, un muscle ne peut rien faire', 0, 'Il peut, mais peu de temps : la fermentation produit beaucoup moins d\'ATP que la respiration.'], ['Le muscle stocke de l\'ATP pour une heure', 0, 'Les réserves d\'ATP durent quelques secondes. Il faut le régénérer en permanence.']] },
      { ou: '1 h 15', qui: 'Un jeune couple', dit: '« Nous sommes tous deux porteurs sains de la drépanocytose. Quel risque pour notre enfant ? »', c: [['Un risque sur quatre d\'être malade', 1, 'Maladie récessive : il faut recevoir l\'allèle muté des deux parents. ½ × ½ = ¼, à chaque grossesse.'], ['Un sur deux', 0, 'Un sur deux, c\'est la probabilité d\'être porteur sain.'], ['Aucun : vous êtes en bonne santé', 0, 'Les porteurs sains ne sont pas malades, mais ils transmettent l\'allèle.']] },
      { ou: '3 h 40', qui: 'Un étudiant', dit: '« J\'ai un examen demain. Mon cœur s\'emballe, j\'ai les mains moites. »', c: [['C\'est l\'adrénaline : ton corps se prépare', 1, 'Stress aigu : le système limbique, puis les médullosurrénales libèrent de l\'adrénaline. Le cortisol prend ensuite le relais.'], ['C\'est l\'insuline', 0, 'L\'insuline fait baisser la glycémie. Ici, le corps cherche au contraire à mobiliser de l\'énergie.'], ['Tu es malade, rentre chez toi', 0, 'Cette réponse est normale et passagère. C\'est le stress chronique qui abîme.']] },
      { ou: '5 h 20', qui: 'Le médecin', dit: '« Dernière question. Pourquoi le tremblement de terre d\'hier a-t-il eu lieu si loin d\'un volcan ? »', c: [['Séismes et volcans n\'ont pas toujours la même cause', 1, 'Un séisme vient d\'une rupture de roches le long d\'une faille, avec ou sans magma.'], ['Il y a forcément un volcan caché', 0, 'Non : une collision ou un coulissage de plaques produit des séismes sans volcan.'], ['La Terre s\'est refroidie d\'un coup', 0, 'Elle se refroidit, mais très lentement, depuis des milliards d\'années.']] }],
    fins: [[6, '🌅 Le jour se lève', 'Garde sans faute. Le médecin veut ton numéro pour dans dix ans.'], [4, '☕ Belle nuit', 'Tu raisonnes bien. Reprends les réponses ratées dans tes fiches.'], [0, '🥱 Nuit difficile', 'Un café, une fiche, et on recommence.']],
    lien: ['matiere-svt', 'Les chapitres de SVT'] },
];

// Ligne du temps : [année pour trier, date affichée, événement]
export const DATES = {
  stmg1: [[1789.5, '14 juillet 1789', 'Prise de la Bastille'], [1789.65, '26 août 1789', 'Déclaration des droits de l\'homme'], [1792.6, '10 août 1792', 'Prise des Tuileries'], [1793.05, '21 janvier 1793', 'Exécution de Louis XVI'], [1804.9, '2 décembre 1804', 'Sacre de Napoléon Ier'], [1815.5, '18 juin 1815', 'Bataille de Waterloo'], [1848.3, '27 avril 1848', 'Abolition de l\'esclavage'], [1851.9, '2 décembre 1851', 'Coup d\'État de Louis-Napoléon Bonaparte'], [1870.7, '4 septembre 1870', 'Naissance de la Troisième République'], [1884, '1884', 'Les syndicats autorisés'], [1898, '13 janvier 1898', '« J\'accuse… ! » de Zola'], [1905.9, '9 décembre 1905', 'Séparation des Églises et de l\'État'], [1914.5, '28 juin 1914', 'Attentat de Sarajevo'], [1916.5, '1er juillet 1916', 'Début de la bataille de la Somme'], [1918.9, '11 novembre 1918', 'Armistice'], [1919.5, '28 juin 1919', 'Traité de Versailles']],
  tle: [[1929.8, 'Octobre 1929', 'Krach de Wall Street'], [1933.1, '30 janvier 1933', 'Hitler devient chancelier'], [1936.4, 'Mai 1936', 'Victoire du Front populaire'], [1939.7, '1er septembre 1939', 'Invasion de la Pologne'], [1940.5, '18 juin 1940', 'Appel du général de Gaulle'], [1944.4, '6 juin 1944', 'Débarquement en Normandie'], [1945.4, '8 mai 1945', 'Capitulation de l\'Allemagne'], [1947.4, '5 juin 1947', 'Annonce du plan Marshall'], [1955.3, 'Avril 1955', 'Conférence de Bandung'], [1957.2, '25 mars 1957', 'Traités de Rome'], [1958.8, '4 octobre 1958', 'Constitution de la Ve République'], [1961.6, '13 août 1961', 'Construction du mur de Berlin'], [1962.8, 'Octobre 1962', 'Crise de Cuba'], [1969.5, '21 juillet 1969', 'Premiers pas sur la Lune'], [1975, '17 janvier 1975', 'Loi Veil'], [1989.9, '9 novembre 1989', 'Ouverture du mur de Berlin'], [1991.99, 'Décembre 1991', 'Fin de l\'URSS'], [1992.1, '7 février 1992', 'Traité de Maastricht'], [2001.7, '11 septembre 2001', 'Attentats aux États-Unis'], [2022.2, '24 février 2022', 'Invasion de l\'Ukraine']],
};
