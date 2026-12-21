// =====================================================================
// ETLV 1re STMG (anglais) : une leçon par axe du programme d'anglais.
// Chaque leçon : un texte sur une organisation réelle, la notion de gestion
// expliquée en anglais (lien vers le chapitre de management), des questions
// avec corrigé, un modèle de présentation orale de 5 minutes.
// Faits vérifiés en décembre 2026 (sites des entreprises, presse économique).
// + ETLV_CHAPITRES : encadré « En anglais » de chaque chapitre de management de 1re.
// =====================================================================
export const LECONS_1RE = {
  1: {
    titre: 'Shopify: from a snowboard shop to a global platform',
    org: 'Shopify',
    texte: [
      "In 2002, Tobias Lütke, a young German programmer, moved to Canada. Two years later, he and a friend opened an online shop to sell snowboards, called Snowdevil. The software available at the time was too complicated, so Lütke wrote his own.",
      "Soon, other shop owners wanted to use it. In 2006, the founders stopped selling snowboards and launched Shopify, a platform that lets anyone create an online shop. The company is based in Ottawa, the capital of Canada.",
      "Today, millions of businesses in more than 175 countries sell their products with Shopify, from small craft shops to famous brands. The company went public in 2015, in New York and Toronto.",
      "In 2020, Shopify announced that it would become \"digital by default\": most employees can work from anywhere, and the company recruits talent all over the world.",
    ],
    focus: {
      t: 'Management focus: organising collective action',
      chap: 'mgt1-action-collective',
      html: "<p>An <b>organisation</b> is a group of people who work together to reach a common goal, with resources (money, people, technology). Shopify started as two friends with an idea; it became an organisation when it needed rules, roles and a <b>structure</b> to coordinate thousands of employees.</p><p>Its story also shows the role of <b>international exchanges</b>: an immigrant founder, customers in many countries, and employees recruited worldwide thanks to <b>remote work</b>.</p>",
    },
    questions: [
      ['Why did Tobias Lütke write his own software?', 'Because the software available at the time was too complicated for his online snowboard shop.'],
      ['What does Shopify sell?', 'A service: a platform that lets businesses create and run their own online shop.'],
      ['What does "digital by default" mean for employees?', 'Most of them can work from anywhere, remotely, instead of going to an office.'],
      ['How does this story illustrate the axis "Identities and exchanges"?', 'The founder is an immigrant, the company is Canadian but serves businesses all over the world, and it recruits employees in many countries.'],
    ],
    modele: [
      ['Introduction', "Today I am going to present Shopify, a Canadian technology company. I chose it because its story shows how an idea can become a global organisation."],
      ['Identity card', "Shopify was launched in 2006 in Ottawa by Tobias Lütke, a German immigrant, and his partner. It is a for-profit company, listed on the stock exchange since 2015. It provides a platform for online shops."],
      ['My question', "My question is: how can a small project become a global organisation?"],
      ['Analysis', "First, Shopify solved a real problem: creating an online shop was too difficult. Then, the founders turned their own tool into a service for others. Finally, they organised the company to grow fast, with remote work and international recruitment."],
      ['Intercultural differences', "Unlike many French companies, Shopify chose to work mostly remotely. In Madagascar, many small shops now sell on social networks: a platform like Shopify could help them."],
      ['Conclusion', "To conclude, Shopify became global thanks to a good idea, international talent and a flexible organisation. In my opinion, remote work is a strength, but it can make team spirit harder to build."],
    ],
  },
  2: {
    titre: 'Mary Barra: breaking the glass ceiling at General Motors',
    org: 'General Motors',
    texte: [
      "General Motors (GM) is one of the largest car manufacturers in the world. It was founded in 1908 in Michigan and its headquarters are in Detroit.",
      "Mary Barra joined GM in 1980, when she was only 18, as a student working in a factory. She studied electrical engineering, then held many different jobs in the company: engineering, human resources, product development. In 2014, she became Chief Executive Officer (CEO). She was the first woman to lead one of the big American car makers.",
      "Her case is still unusual: women run only about one in ten of the 500 largest American companies. This invisible barrier that stops women from reaching top jobs is called the glass ceiling.",
      "Some countries use the law to fight inequality. In the United Kingdom, since 2017, every employer with at least 250 employees must publish its gender pay gap every year: the difference between the average pay of men and women.",
    ],
    focus: {
      t: 'Management focus: the diversity of organisations and their goals',
      chap: 'mgt1-diversite',
      html: "<p>Every organisation has a <b>purpose</b>. A company like GM wants to make a <b>profit</b>, but it also has social responsibilities towards its employees: this is part of <b>Corporate Social Responsibility (CSR)</b>.</p><p>Promoting equal opportunities and diversity can also improve <b>performance</b>: teams with different profiles make better decisions and understand customers better.</p>",
    },
    questions: [
      ['When and how did Mary Barra start working at GM?', 'In 1980, at the age of 18, as a student working in a factory.'],
      ['Why is her appointment as CEO important?', 'She was the first woman to lead one of the big American car makers.'],
      ['What is the glass ceiling?', 'An invisible barrier that stops women from reaching top positions in organisations.'],
      ['What must large British employers do since 2017?', 'Publish their gender pay gap every year.'],
    ],
    modele: [
      ['Introduction', "Today I am going to present General Motors through the career of its CEO, Mary Barra. I chose this example because it is about equality between women and men at work."],
      ['Identity card', "GM is an American car manufacturer, founded in 1908, based in Detroit. It is a for-profit company and one of the largest car makers in the world."],
      ['My question', "My question is: can women break the glass ceiling in large companies?"],
      ['Analysis', "First, Mary Barra's career shows that it is possible: she started in a factory and became CEO in 2014. However, her case is rare: only about one in ten big American companies is run by a woman. That is why some countries, like the UK, force companies to publish their gender pay gap."],
      ['Intercultural differences', "In France, large companies must also publish an index on equality between women and men. So the two countries use transparency to change things."],
      ['Conclusion', "To conclude, the glass ceiling can be broken, but it needs role models and laws. In my opinion, publishing figures is a good idea because companies do not want a bad image."],
    ],
  },
  3: {
    titre: 'Sponsorship and patronage: when brands meet sport and art',
    org: 'Nike',
    texte: [
      "Nike was founded in 1964 by Phil Knight, a student, and Bill Bowerman, his athletics coach, under the name Blue Ribbon Sports. It became Nike in 1971, the year its famous \"swoosh\" logo was designed by a student for only 35 dollars.",
      "In 1985, Nike launched the Air Jordan shoe with a young basketball player, Michael Jordan. This endorsement deal changed sports marketing: the player became the face of the brand, and the brand became a symbol of success.",
      "Brands also use art to build their image. This is called patronage when a company gives money to culture. But it can be controversial. For 26 years, the oil company BP sponsored the Tate, a famous group of museums in London. After many protests by artists and climate activists, the partnership ended in 2017.",
      "Critics call this \"art-washing\": using art to make people forget the negative impact of an activity.",
    ],
    focus: {
      t: 'Management focus: strategic options and competitive advantage',
      chap: 'mgt1-options',
      html: "<p>To beat competitors, a company can choose a <b>differentiation strategy</b>: its products are seen as unique, so customers accept to pay more. Nike does not only sell shoes; it sells an <b>image</b> built with famous athletes.</p><p><b>Sponsorship</b> (money in exchange for visibility) and <b>patronage</b> (support for culture or a cause) are tools to build this image, but they must be consistent with what the company really does, or they damage its <b>reputation</b>.</p>",
    },
    questions: [
      ['Who founded Nike, and what was its first name?', 'Phil Knight and Bill Bowerman, in 1964, under the name Blue Ribbon Sports.'],
      ['Why was the Air Jordan deal important?', 'It changed sports marketing: the athlete became the face of the brand.'],
      ['Why did the partnership between BP and the Tate end?', 'Because of protests by artists and climate activists against an oil company sponsoring museums.'],
      ['What is "art-washing"?', 'Using art to make people forget the negative impact of an activity.'],
    ],
    modele: [
      ['Introduction', "Today I am going to present Nike. I chose it because it is the best example of a brand that uses famous people to build its power."],
      ['Identity card', "Nike is an American sportswear company, founded in 1964 in Oregon. It is a for-profit company, and one of the most valuable brands in the world."],
      ['My question', "My question is: how do sponsorship and patronage give power to a brand?"],
      ['Analysis', "First, Nike chose a differentiation strategy: thanks to Michael Jordan, its shoes became a symbol. Then, sponsorship creates an emotional link with customers. However, the BP example shows that patronage can backfire when people think it hides a negative activity."],
      ['Intercultural differences', "In France, companies that support culture get a tax reduction. In the UK and the USA, museums depend even more on private money."],
      ['Conclusion', "To conclude, sponsorship gives brands a lot of power, but only if it is sincere. In my opinion, a brand should choose ambassadors who share its values."],
    ],
  },
  4: {
    titre: 'Amazon: is it the end of bricks-and-mortar shops?',
    org: 'Amazon',
    texte: [
      "Amazon was founded in 1994 by Jeff Bezos in Seattle, in the United States. It started as an online bookshop and now sells almost everything, from clothes to cloud computing services.",
      "For years, people said that online shopping would kill physical shops. But in 2017, Amazon itself bought Whole Foods, a chain of organic supermarkets, for about 13.7 billion dollars. In 2018, it opened Amazon Go, a shop without cashiers: cameras and sensors record what customers take, and they are charged automatically when they leave.",
      "This technology, called \"Just Walk Out\", was impressive but expensive. In 2024, Amazon removed it from its large Amazon Fresh supermarkets in the United States and replaced it with smart shopping trolleys.",
      "Innovation also raises questions of responsibility: what happens to cashiers' jobs, and to customers' personal data?",
    ],
    focus: {
      t: 'Management focus: development choices and the digital economy',
      chap: 'mgt1-developpement',
      html: "<p>A company can grow by <b>internal growth</b> (opening its own shops) or <b>external growth</b> (buying another company, like Whole Foods). External growth is faster, but it is expensive.</p><p>The <b>digital transformation</b> of the economy creates opportunities, but a new technology is not always profitable: the company must evaluate the results and adapt its strategy.</p>",
    },
    questions: [
      ['How did Amazon start?', 'As an online bookshop, founded in 1994 in Seattle by Jeff Bezos.'],
      ['Why is the purchase of Whole Foods an example of external growth?', 'Because Amazon bought an existing company instead of opening its own supermarkets.'],
      ['How does a cashierless shop work?', 'Cameras and sensors record what customers take and they are charged automatically when they leave.'],
      ['What did Amazon do in 2024, and why?', 'It removed this technology from its Amazon Fresh supermarkets in the US, because it was expensive; it replaced it with smart trolleys.'],
    ],
    modele: [
      ['Introduction', "Today I am going to present Amazon. I chose it because everybody knows the website, but few people know its physical shops."],
      ['Identity card', "Amazon is an American company founded in 1994 in Seattle by Jeff Bezos. It is a for-profit company and the biggest online retailer in the world."],
      ['My question', "My question is: is it the end of bricks-and-mortar shops?"],
      ['Analysis', "First, online shopping grew very fast. However, Amazon bought Whole Foods in 2017: this shows that physical shops are still useful. Then, it tried cashierless shops, but in 2024 it removed this technology from its big supermarkets because it was too expensive."],
      ['Intercultural differences', "In France, people still like going to markets and small shops. In Madagascar, most shopping is done in physical markets, and online shopping is only starting."],
      ['Conclusion', "To conclude, it is not the end of physical shops: the future is a mix of online and offline. In my opinion, technology must stay useful for customers and not only replace jobs."],
    ],
  },
  5: {
    titre: 'Patagonia: "Earth is now our only shareholder"',
    org: 'Patagonia',
    texte: [
      "Patagonia is an American company that makes outdoor clothing. It was founded in 1973 in California by Yvon Chouinard, a climber who first made equipment for climbing.",
      "Since 1985, Patagonia has given 1% of its sales to environmental organisations. In 2011, it published a surprising advertisement in The New York Times on Black Friday: \"Don't buy this jacket\". The message was to buy less and to repair clothes. Its Worn Wear programme repairs and resells used Patagonia clothes.",
      "In 2022, Yvon Chouinard decided to give away the company. He transferred it to a trust, which protects the company's values, and to a non-profit organisation that fights climate change. The profits that are not reinvested in the company now go to protecting the planet. As he said: \"Earth is now our only shareholder.\"",
      "Some critics say that the best way to protect the planet is still to produce fewer clothes.",
    ],
    focus: {
      t: 'Management focus: setting objectives and CSR',
      chap: 'mgt1-objectifs',
      html: "<p>Objectives come from the <b>purpose</b> of the organisation. Most companies aim at <b>profit</b> for their shareholders; Patagonia adds <b>environmental objectives</b>, which can be <b>quantitative</b> (1% of sales) or <b>qualitative</b> (repairing instead of buying).</p><p>This is <b>Corporate Social Responsibility</b>. Companies must avoid <b>greenwashing</b>: pretending to be green in their communication without real actions.</p>",
    },
    questions: [
      ['Who founded Patagonia, and when?', 'Yvon Chouinard, a climber, in 1973, in California.'],
      ['What was surprising about the 2011 advertisement?', 'A clothing company asked people not to buy its jacket, to encourage them to consume less.'],
      ['What happened in 2022?', 'The founder transferred the company to a trust and to a non-profit organisation; profits not reinvested now go to protecting the planet.'],
      ['Give a quantitative and a qualitative environmental objective of Patagonia.', 'Quantitative: giving 1% of its sales. Qualitative: encouraging customers to repair their clothes.'],
    ],
    modele: [
      ['Introduction', "Today I am going to present Patagonia. I chose it because it is a company that says the planet is its only shareholder."],
      ['Identity card', "Patagonia is an American outdoor clothing company, founded in 1973 in California by Yvon Chouinard. It is a for-profit company, but its profits now go to the environment."],
      ['My question', "My question is: can a company make a profit and protect the planet at the same time?"],
      ['Analysis', "First, Patagonia set environmental objectives very early: 1% of its sales since 1985. Then, it encourages customers to repair and buy less. Finally, in 2022, the founder gave the company away so that profits protect the planet."],
      ['Intercultural differences', "In France, the law allows a company to become an \"entreprise à mission\", with social or environmental goals written in its statutes. Patagonia chose a different legal solution."],
      ['Conclusion', "To conclude, Patagonia shows that profit and the environment can go together. However, in my opinion, the best solution for the planet is still to consume less."],
    ],
  },
  6: {
    titre: 'Working in the USA: the Costco model',
    org: 'Costco',
    texte: [
      "In the United States, most employment contracts are \"at will\": in almost every state, an employer can dismiss an employee without giving a reason. There is no federal law that gives workers paid holidays, and health insurance is usually provided by the employer. Losing your job can mean losing your health insurance.",
      "In this context, Costco is often given as an example. Costco is a chain of warehouse stores, founded in 1983 near Seattle. Customers pay an annual membership fee to shop there, and products are sold in large quantities at low prices.",
      "The company is known for paying its employees more than most retailers and for offering health insurance to most of them, including many part-time workers. As a result, few employees leave the company: they are loyal and experienced.",
      "Some investors criticised these choices because they increase costs. Costco answers that happy employees work better and serve customers better.",
    ],
    focus: {
      t: 'Management focus: management styles and human resources',
      chap: 'mgt1-management',
      html: "<p><b>Management</b> means organising people and resources to reach goals. Managers make choices about <b>human resources</b>: pay, training, working conditions.</p><p>Costco's choice is a long-term strategy: higher wages cost money, but they reduce <b>staff turnover</b> (people leaving) and improve <b>motivation</b> and customer service. The legal framework of a country (here, at-will employment) also influences these choices.</p>",
    },
    questions: [
      ['What does "at-will employment" mean?', 'An employer can dismiss an employee without giving a reason.'],
      ['Why can losing a job be serious in the USA?', 'Because health insurance is usually provided by the employer.'],
      ['How does Costco work?', 'Customers pay an annual membership fee and buy products in large quantities at low prices.'],
      ['What are the consequences of Costco\'s human resources choices?', 'Higher costs, but few employees leave: they are loyal, experienced and serve customers better.'],
    ],
    modele: [
      ['Introduction', "Today I am going to present Costco. I chose it because it treats its employees differently from many American companies."],
      ['Identity card', "Costco is an American chain of warehouse stores, founded in 1983 near Seattle. It is a for-profit company, and customers pay a membership fee to shop there."],
      ['My question', "My question is: can a company be profitable while treating its employees well?"],
      ['Analysis', "First, the American context is hard for workers: at-will employment and no legal paid holidays. Then, Costco pays more and offers health insurance to most employees. As a result, they stay in the company and serve customers better."],
      ['Intercultural differences', "In France, the law protects employees more: a dismissal needs a real reason, and everyone has five weeks of paid holidays. Health insurance does not depend on the employer."],
      ['Conclusion', "To conclude, Costco shows that treating employees well can be a strategy, not only a cost. In my opinion, other American companies should follow this model."],
    ],
  },
};

// Encadré « En anglais (ETLV) » de chaque chapitre de management de 1re : mots-clés et leçons liées
export const ETLV_CHAPITRES = {
  'mgt1-action-collective': { mots: [['collective action', 'action collective'], ['organisation', 'organisation'], ['common goal', 'but commun'], ['resources', 'ressources'], ['individual interest', 'intérêt individuel']], axes: [1, 3] },
  'mgt1-diversite': { mots: [['purpose', 'finalité'], ['for-profit / non-profit', 'à but lucratif / non lucratif'], ['public body', 'organisation publique'], ['civil society', 'société civile'], ['goods and services', 'biens et services']], axes: [2, 5] },
  'mgt1-management': { mots: [['management', 'management'], ['manager', 'manager, dirigeant'], ['effectiveness', 'efficacité'], ['efficiency', 'efficience'], ['staff turnover', 'rotation du personnel']], axes: [6, 2] },
  'mgt1-environnement': { mots: [['stakeholder', 'partie prenante'], ['Corporate Social Responsibility (CSR)', 'RSE'], ['digital transformation', 'transformation numérique'], ['environment', 'environnement'], ['to adapt', 's\'adapter']], axes: [4, 5] },
  'mgt1-strategie': { mots: [['strategy', 'stratégie'], ['strategic decision', 'décision stratégique'], ['disruptive innovation', 'innovation de rupture'], ['blue ocean', 'océan bleu'], ['long term', 'long terme']], axes: [4, 3] },
  'mgt1-diagnostic': { mots: [['SWOT analysis', 'diagnostic FFOM'], ['strengths / weaknesses', 'forces / faiblesses'], ['opportunities / threats', 'opportunités / menaces'], ['key success factor', 'facteur clé de succès'], ['business intelligence', 'veille stratégique']], axes: [6, 4] },
  'mgt1-objectifs': { mots: [['objective', 'objectif'], ['quantitative / qualitative', 'quantitatif / qualitatif'], ['conflict', 'conflit'], ['consensus', 'consensus'], ['shareholder', 'actionnaire']], axes: [5, 2] },
  'mgt1-evaluer': { mots: [['performance', 'performance'], ['indicator', 'indicateur'], ['dashboard', 'tableau de bord'], ['corrective action', 'mesure correctrice'], ['gender pay gap', 'écart de salaire femmes-hommes']], axes: [2, 5] },
  'mgt1-options': { mots: [['competitive advantage', 'avantage concurrentiel'], ['differentiation', 'différenciation'], ['cost leadership', 'domination par les coûts'], ['outsourcing', 'externalisation'], ['value chain', 'chaîne de valeur']], axes: [3, 4] },
  'mgt1-developpement': { mots: [['internal growth', 'croissance interne'], ['external growth', 'croissance externe'], ['acquisition', 'rachat'], ['partnership', 'partenariat'], ['to go international', 's\'internationaliser']], axes: [4, 1] },
  'mgt1-public': { mots: [['public interest', 'intérêt général'], ['public service', 'service public'], ['pressure group / lobby', 'groupe de pression'], ['conflict of interest', 'conflit d\'intérêts'], ['immigration policy', 'politique d\'immigration']], axes: [1, 6] },
  'mgt1-societe-civile': { mots: [['charity / non-profit', 'association'], ['volunteer', 'bénévole'], ['grant / subsidy', 'subvention'], ['donation', 'don'], ['annual general meeting', 'assemblée générale']], axes: [5, 3] },
};
