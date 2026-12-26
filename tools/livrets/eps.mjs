import fs from 'fs'; import { chromium } from '/tmp/pwt/node_modules/playwright-core/index.mjs';
const F=(fam,w)=>`@font-face{font-family:${fam};font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${fam.toLowerCase()}/files/${fam.toLowerCase()}-latin-${w}-normal.woff2`).toString('base64')})}`;
const css=[['Fredoka',500],['Fredoka',600],['Nunito',400],['Nunito',700],['Nunito',800]].map(a=>F(...a)).join('')+`
@page{size:297mm 210mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font:400 11pt/1.33 Nunito,sans-serif;color:#22252b;-webkit-print-color-adjust:exact}
.sheet{width:297mm;height:210mm;display:flex;break-after:page;overflow:hidden}.sheet:last-child{break-after:auto}
.pg{width:148.5mm;height:210mm;padding:10mm 11mm 13mm;position:relative;overflow:hidden;--c:#4d3bb0;--s:#efecfb;display:flex;flex-direction:column;gap:2.9mm}
.pg.run{--c:#c2402c;--s:#fdeee9}.pg.tt{--c:#1f63b5;--s:#e9f1fb}
.k{font:600 9.5pt Nunito;color:var(--c);letter-spacing:.02em}
h1{font:600 19pt/1.1 Fredoka;color:var(--c)}h2{font:600 12.5pt/1.2 Fredoka;color:var(--c);margin-bottom:.8mm}
.pg>.hd{border-bottom:.6mm solid var(--c);padding-bottom:2mm}
ul,ol{padding-left:5mm}li{margin:.7mm 0}b{font-weight:800}
.box{background:var(--s);border-radius:3mm;padding:2.8mm 3.6mm}.pi{border:.5mm solid var(--c);border-radius:3mm;padding:2.6mm 3.4mm}.pi>b:first-child{color:var(--c)}
table{border-collapse:collapse;width:100%;font-size:10.5pt;line-height:1.25}th{background:var(--c);color:#fff;font-weight:700;text-align:left}td,th{padding:1.15mm 2mm;border:.25mm solid #b9bcc6;vertical-align:top}
.c td,.c th{text-align:center}.w td{height:8.6mm}
.ft{position:absolute;left:11mm;right:11mm;bottom:5.5mm;display:flex;justify-content:space-between;font-size:9pt;color:#555b68}
.two{display:flex;gap:4mm}.two>*{flex:1}
.bar{display:flex;height:11mm;border-radius:2mm;overflow:hidden;font:700 10.5pt Nunito}.bar span{display:grid;place-items:center;border:.4mm solid #fff;text-align:center;line-height:1.05}
.ck{list-style:none;padding:0}.ck li{padding-left:7mm;position:relative;margin:1.25mm 0}.ck li:before{content:'';position:absolute;left:0;top:.7mm;width:3.8mm;height:3.8mm;border:.4mm solid var(--c);border-radius:.8mm}
.ln{border-bottom:.3mm solid #8a8f9c;height:8mm}.sm{font-size:10pt}.big{font:600 15pt Fredoka;color:var(--c)}
`;
const ft=n=>n===1?'':`<div class="ft"><span>DÉCLIC · Livret EPS</span><span>${n}</span></div>`;
const P=(cls,k,t,body)=>({cls,h:`<div class="hd"><div class="k">${k}</div><h1>${t}</h1></div>${body}`});
const bar=(a)=>`<div class="bar">${a.map(([n,t,c,i])=>`<span style="flex:${n};background:${c};color:${i||'#fff'}">${t}</span>`).join('')}</div>`;
const s2=s=>{s=Math.round(s);return `${Math.floor(s/60)} min ${String(s%60).padStart(2,'0')}`};
const G=[[.5,289,230],[1,283,225],[1.5,277,220],[2,271,215],[2.5,265,210],[3,259,205],[3.5,253,200],[4,247,195],[4.5,241,190],[5,235,185],[5.5,231,181],[6,227,177],[6.5,224,173],[7,221,170],[7.5,218,167],[8,215,164],[8.5,212,161],[9,209,158],[9.5,206,155],[10,203,152]];
const nf=x=>String(x).replace('.',',');
const half=a=>`<table class="c"><tr><th>Note</th><th>Filles</th><th>Garçons</th></tr>${a.map(([n,f,g])=>`<tr><td><b>${nf(n)}</b></td><td>${s2(f)}</td><td>${s2(g)}</td></tr>`).join('')}</table>`;
const piste=`<svg viewBox="0 0 360 150" style="width:100%;height:46mm"><g fill="none"><rect x="10" y="10" width="340" height="130" rx="65" stroke="#c2402c" stroke-width="22" opacity=".22"/><rect x="10" y="10" width="340" height="130" rx="65" stroke="#c2402c" stroke-width="1.5" stroke-dasharray="5 4"/></g><path d="M250 128v24" stroke="#22252b" stroke-width="4"/><path d="M110 -2v24" stroke="#1f63b5" stroke-width="4"/><path d="M268 114q26-6 34-26" stroke="#22252b" stroke-width="2.2" fill="none"/><path d="M297 93l6-5 3 8z" fill="#22252b"/><g font-family="Nunito" font-weight="700" font-size="12" text-anchor="middle"><text x="180" y="112">Départ, 400 m et arrivée</text><text x="135" y="40" fill="#1f63b5">Zone de rabattement (exemple)</text><text x="180" y="72" font-size="15" fill="#c2402c">2 tours de 400 m</text><text x="180" y="90" font-weight="400">sans montre ni téléphone</text></g></svg>`;
const table=`<svg viewBox="0 0 360 118" style="width:100%;height:39mm"><rect x="30" y="66" width="300" height="7" fill="#1f63b5"/><path d="M60 73v36M300 73v36" stroke="#1f63b5" stroke-width="4"/><path d="M180 44v22" stroke="#22252b" stroke-width="3"/><path d="M16 60Q14 14 30 16Q60 22 96 65Q150 6 262 65Q300 34 338 26" fill="none" stroke="#c2402c" stroke-width="2.4" stroke-dasharray="6 4"/><circle cx="96" cy="62" r="4.5" fill="#c2402c"/><circle cx="262" cy="62" r="4.5" fill="#c2402c"/><g font-family="Nunito" font-weight="700" font-size="11.5" text-anchor="middle"><text x="100" y="90">1. mon camp</text><text x="258" y="90">2. son camp</text><text x="180" y="112">filet : 15 cm environ</text></g></svg>`;
const plan=(a)=>`<table class="sm"><tr><th style="width:9mm">S.</th><th>Course 1 : la séance forte</th><th style="width:30mm">Course 2</th><th style="width:34mm">Tennis de table</th></tr>${a.map((r,i)=>`<tr>${r.map((x,j)=>j?`<td>${x}</td>`:`<td style="text-align:center"><b>${x}</b><br>☐☐☐</td>`).join('')}</tr>`).join('')}</table>`;
const pages=[
{cls:'',h:`<div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;border:1mm solid var(--c);border-radius:6mm;padding:12mm 9mm 9mm">
<div><div class="k" style="font-size:12pt">DÉCLIC · Bac 2027 · Terminale</div><div style="font:600 58pt/1 Fredoka;color:var(--c);margin:5mm 0 2mm">EPS</div><div style="font:500 17pt/1.25 Fredoka">Mon livret pour préparer<br>le 800 m et le tennis de table</div></div>
<svg viewBox="-6 0 306 150" style="width:100%"><rect x="8" y="50" width="190" height="86" rx="43" fill="none" stroke="#c2402c" stroke-width="20" opacity=".25"/><rect x="8" y="50" width="190" height="86" rx="43" fill="none" stroke="#c2402c" stroke-width="2" stroke-dasharray="6 5"/><text x="103" y="101" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="24" fill="#c2402c">800 m</text><g transform="rotate(28 245 60)"><circle cx="245" cy="48" r="34" fill="#1f63b5"/><rect x="238" y="80" width="14" height="38" rx="5" fill="#8a5a33"/></g><circle cx="196" cy="22" r="9" fill="#fff" stroke="#22252b" stroke-width="2"/></svg>
<div><div style="display:flex;gap:3mm;align-items:end"><b>Nom</b><div class="ln" style="flex:1"></div></div><div style="display:flex;gap:3mm;align-items:end"><b>Classe</b><div class="ln" style="flex:1"></div></div><div style="display:flex;gap:3mm;align-items:end"><b>Mon objectif au 800 m</b><div class="ln" style="flex:1"></div></div></div></div>`},
P('','Pour commencer','Ce qui t’attend',`
<p>Au bac, tous les élèves de l’école passent <b>deux épreuves de sport</b> : une course de 800 m et du tennis de table. Chacune est notée sur 20. Ta note d’EPS est la <b>moyenne des deux</b>.</p>
<div class="box"><h2>Coefficient 6</h2>C’est plus que la philosophie en STMG (4) et que l’histoire-géographie (3 en terminale). Avec 14 de moyenne, tu gagnes 14 × 6 = <b>84 points</b> pour ton bac.</div>
<div class="pi"><b>Attention à l’absence.</b> Une absence non justifiée vaut zéro. Il n’y a pas de session de remplacement. Si tu es malade ou blessé, préviens l’école tout de suite et demande un certificat médical.</div>
<h2 style="margin:0">Dans ce livret</h2>
<table><tr><td>Où prendre des points</td><td style="width:24mm">p. 3</td></tr><tr><td>Le 800 m : déroulement, notes, allure</td><td>p. 4 à 7</td></tr><tr><td>Mon plan de 10 semaines</td><td>p. 8 et 9</td></tr><tr><td>S’échauffer</td><td>p. 10</td></tr><tr><td>Le tennis de table : notes, règles, jeu, arbitrage</td><td>p. 11 à 14</td></tr><tr><td>Mon carnet de suivi</td><td>p. 15</td></tr><tr><td>Le jour J</td><td>p. 16</td></tr></table>
<p class="sm">La date et le lieu sont écrits sur ta convocation. Compte 10 semaines avant cette date pour commencer le plan.</p>`),
P('','La bonne nouvelle','Où prendre des points',`
<p>Tu n’as pas besoin d’être très sportif pour avoir une bonne note. Beaucoup de points récompensent le <b>sérieux</b> et la <b>préparation</b>.</p>
<div><h2>800 m, sur 20</h2>${bar([[10,'10 · temps','#c2402c'],[4,'4 · allure','#e88a78','#22252b'],[3,'3 · échauf.','#f7cfc6','#22252b'],[3,'3 · estim.','#f7cfc6','#22252b']])}</div>
<div><h2 style="color:#1f63b5">Tennis de table, sur 20</h2>${bar([[8,'8 · technique','#1f63b5'],[6,'6 · choix de jeu','#7facdf','#22252b'],[6,'6 · échauffement, arbitrage','#cfe0f5','#22252b']])}</div>
<div class="box"><h2>16 points sur 40 sans être le plus rapide ni le plus fort</h2><ul><li>L’allure du 800 m : 4 points</li><li>L’échauffement du 800 m : 3 points</li><li>Deviner ton temps : 3 points</li><li>T’échauffer et arbitrer au tennis de table : 6 points</li></ul></div>
<div><h2>Exemple</h2><p>Lina court le 800 m en 4 min 07 : 4 sur 10. Mais elle court ses deux tours à la même vitesse (3), s’échauffe très bien (3) et devine son temps à 2 secondes près (3).</p><p style="margin-top:1mm">Total : 4 + 3 + 3 + 3 = <b>13 sur 20</b>.</p></div>
<div class="pi"><b>Mon plus facile à gagner :</b><div class="ln"></div></div>`),
P('run','800 m · 1','Comment ça se passe',`
${piste}
<ol><li><b>L’appel.</b> Tu montres ta convocation et ta pièce d’identité. Tu annonces un <b>temps de référence</b> : il sert à former les groupes.</li><li><b>L’échauffement.</b> 15 à 20 minutes. Le jury te regarde et te note déjà.</li><li><b>La course.</b> 800 m, soit deux tours de piste. Tu cours sans montre. Le jury te dit ton temps à 400 m.</li><li><b>L’estimation.</b> Juste après l’arrivée, tu annonces le temps que tu penses avoir fait.</li></ol>
<div class="pi"><b>Le couloir.</b> Tu pars dans un couloir. Tu te rabats à la corde seulement dans la zone marquée au sol. Avant ou après : <b>5 secondes de pénalité</b>. Écoute bien la consigne au départ.</div>
<div class="pi"><b>Ne marche jamais.</b> Si tu marches ou t’arrêtes, tu perds les 4 points d’allure. Ralentis si tu en as besoin, mais continue à courir.</div>`),
P('run','800 m · 2','Ton temps, ta note sur 10',`
<div class="two">${half(G.slice(0,10))}${half(G.slice(10))}</div>
<p class="sm">Il faut atteindre le temps, ou faire mieux. Barème national publié au Bulletin officiel le 26 février 2026.</p>
<div class="box"><h2>Ce que le tableau t’apprend</h2><ul><li>Au début, <b>5 ou 6 secondes</b> de mieux rapportent un demi-point.</li><li>Vers le haut, <b>3 secondes</b> suffisent pour un demi-point.</li><li>Donc chaque progrès compte, quel que soit ton niveau.</li></ul></div>
<div class="two"><div class="pi"><b>Mon temps en début de plan</b><div class="ln"></div></div><div class="pi"><b>Mon temps à viser</b><div class="ln"></div></div></div>`),
P('run','800 m · 3','Garder la bonne allure',`
<p>Le jury compare tes <b>deux tours</b>. Le but : courir le deuxième au moins aussi vite que le premier.</p>
<table><tr><th>Ton deuxième tour est…</th><th style="width:24mm">Points / 4</th></tr><tr><td><b>plus rapide</b> que le premier</td><td><b>4</b></td></tr><tr><td>identique, ou plus lent de 1 seconde</td><td>3</td></tr><tr><td>plus lent de 2 à 4 secondes</td><td>2,5</td></tr><tr><td>plus lent de 5 à 7 secondes</td><td>2</td></tr><tr><td>plus lent de 8 ou 9 secondes</td><td>1,5</td></tr><tr><td>plus lent de 10 à 12 secondes</td><td>1</td></tr><tr><td>plus lent de 13 à 15 secondes</td><td>0,5</td></tr><tr><td>plus lent de plus de 15 secondes</td><td>0</td></tr></table>
<div class="box"><b>Même temps, pas la même note.</b> Tom et Sam courent en 3 min 20.<br>Tom : 1 min 35, puis 1 min 45 → <b>1 point</b>.<br>Sam : 1 min 41, puis 1 min 39 → <b>4 points</b>.</div>
<h2 style="margin:0">Deviner ton temps</h2>
<table class="c"><tr><th>Écart</th><td>0 à 3 s</td><td>4 à 6 s</td><td>7 à 9 s</td><td>10 à 12 s</td></tr><tr><th>Points / 3</th><td><b>2,5 à 3</b></td><td>1,75 à 2,25</td><td>1 à 1,5</td><td>0 à 0,75</td></tr></table>
<p><b>L’astuce :</b> retiens le temps annoncé à 400 m et double-le. Si tu as ralenti, ajoute quelques secondes. Si tu as accéléré, enlève-en.</p>`),
P('run','800 m · 4','Tes temps de passage',`
<p>Trouve la ligne de ton objectif. Tu sauras à quel temps passer pour courir <b>toujours à la même vitesse</b>.</p>
<table class="c"><tr><th>800 m en</th><th>200 m</th><th>400 m</th><th>600 m</th></tr>${[270,255,240,225,215,205,195,185,175,165].map(t=>`<tr><td><b>${s2(t)}</b></td><td>${t/4<60?Math.round(t/4)+' s':s2(t/4)}</td><td>${s2(t/2)}</td><td>${s2(t*3/4)}</td></tr>`).join('')}</table>
<p class="sm">Temps arrondis à la seconde.</p>
<div class="box"><h2>Courir juste, en 4 morceaux</h2><ol><li><b>0 à 200 m :</b> retiens-toi. Tu dois te dire « c’est facile ».</li><li><b>200 à 400 m :</b> respire, relâche les épaules, garde le rythme.</li><li><b>400 à 600 m :</b> c’est le passage dur. Accélère un peu les bras.</li><li><b>600 à 800 m :</b> donne tout ce qui te reste.</li></ol></div>
<div class="pi"><b>Mon passage à 400 m :</b><div class="ln"></div></div>`),
P('run','S’entraîner · semaines 1 à 5','Mon plan de 10 semaines',`
<p class="sm">Trois rendez-vous par semaine, de 30 à 45 minutes. Coche une case par séance faite. Commence toujours par 10 minutes de course lente.</p>
${plan([['1','<b>Test : 800 m</b> chronométré. Note tes deux tours p. 15.','15 min lentes','Service régulier : 20 services sans faute'],['2','8 fois : 1 min vite, 1 min lente','20 min lentes','Coup droit : 20 échanges de suite'],['3','6 × 200 m à ton allure. Repos 1 min 30','20 min lentes','Revers : 20 échanges de suite'],['4','4 × 400 m à ton allure. Repos 3 min','20 min + 5 accélérations de 60 m','Se déplacer et se replacer'],['5','<b>Test : 800 m</b>. Devine ton temps avant de le voir.','15 min lentes, semaine légère','2 matchs, et j’arbitre un match']])}
<div class="box"><b>« Ton allure »</b>, c’est la vitesse de ton objectif. Regarde ton temps à 200 m et 400 m page 7.</div>
<div class="pi"><b>Écoute ton corps.</b> Cours tôt le matin ou en fin de journée, et bois avant et après. Douleur dans la poitrine, vertige, malaise : arrête-toi et préviens un adulte. Si tu as un problème de santé, demande l’avis d’un médecin avant de commencer.</div>`),
P('run','S’entraîner · semaines 6 à 10','La suite du plan',`
${plan([['6','8 × 200 m à ton allure. Repos 1 min 15','25 min lentes','Services variés : court, long, à gauche, à droite'],['7','5 × 300 m à ton allure. Repos 2 min','25 min lentes','Attaquer juste après mon service'],['8','600 m, puis 400 m, puis 200 m à ton allure. Repos 4 min','20 min + 6 accélérations de 60 m','Mon plan de jeu (p. 13), 2 matchs'],['9','<b>Bac blanc : 800 m</b> avec échauffement et estimation','20 min lentes','<b>Bac blanc :</b> 2 matchs, 1 arbitrage'],['10','4 × 200 m à ton allure. Repos complet','15 min très faciles, puis 2 jours de repos','Règles à revoir, match tranquille']])}
<div class="box"><h2>Tu as manqué des séances ?</h2>Ne rattrape pas tout d’un coup. Reprends le plan là où tu en es. S’il te reste peu de temps, garde la séance forte de chaque semaine et les bacs blancs de la semaine 9.</div>
<div><h2>Mes jours d’entraînement</h2><table class="w"><tr><th>Séance</th><th>Jour</th><th>Heure</th><th>Avec qui ?</th></tr><tr><td>Course 1</td><td></td><td></td><td></td></tr><tr><td>Course 2</td><td></td><td></td><td></td></tr><tr><td>Tennis de table</td><td></td><td></td><td></td></tr></table></div>`),
P('','3 points au 800 m, et une partie des 6 points au tennis de table','S’échauffer',`
<p>Apprends cet échauffement par cœur. Le jury cherche une préparation <b>adaptée</b> et <b>progressive</b> : du plus doux au plus vif.</p>
<div style="--c:#c2402c;--s:#fdeee9"><h2>Avant le 800 m : 18 minutes</h2><table><tr><td style="width:19mm"><b>7 min</b></td><td>Course lente. Tu dois pouvoir parler.</td></tr><tr><td><b>3 min</b></td><td>Chevilles, genoux, hanches, épaules : fais-les tourner doucement.</td></tr><tr><td><b>4 min</b></td><td>Sur 20 m : montées de genoux, talons-fesses, pas chassés, foulées sautées.</td></tr><tr><td><b>3 min</b></td><td>3 lignes droites de 60 m, de plus en plus vite.</td></tr><tr><td><b>1 min</b></td><td>Marche, respire, pense à ton passage à 400 m.</td></tr></table></div>
<div style="--c:#1f63b5"><h2>Avant le tennis de table : 15 minutes</h2><table><tr><td style="width:19mm"><b>5 min</b></td><td>Trot, pas chassés, petits sauts.</td></tr><tr><td><b>2 min</b></td><td>Poignets, coudes, épaules, cou.</td></tr><tr><td><b>6 min</b></td><td>À la table : coup droit, revers, puis l’un et l’autre.</td></tr><tr><td><b>2 min</b></td><td>Services et attaques.</td></tr></table></div>
<div class="box"><b>Pour gagner plus de points :</b> propose toi-même les exercices à ton partenaire. « On fait 10 coups droits en diagonale ? » Travaille tous les coups que tu sais faire.</div>`),
P('tt','Tennis de table · 1','L’épreuve et les points',`
<p>Tu joues <b>en simple, au moins deux matchs</b>, contre des joueurs de ton niveau. Un match : <b>deux sets de 11 points</b>. Tu as 2 minutes d’échauffement avant chaque match, et un moment pour réfléchir entre les sets.</p>
<table class="sm"><tr><th style="width:23mm"></th><th>Pour avoir la moitié</th><th>Pour avoir le maximum</th></tr>
<tr><td><b>Technique</b><br>8 points</td><td>Un coup fort qui marche. Un service qui empêche l’autre d’attaquer.</td><td>Beaucoup de coups différents, en attaque et en défense. Un service qui prépare le point. Tu te replaces après chaque coup.</td></tr>
<tr><td><b>Choix de jeu</b><br>6 points</td><td>Tu utilises ton point fort, <b>ou</b> tu vises le point faible de l’autre, <b>ou</b> tu gênes son point fort.</td><td>Tu fais <b>deux</b> de ces choses, et tu changes de plan pendant le set si besoin.</td></tr>
<tr><td><b>Échauffement et arbitrage</b><br>6 points</td><td>Tu es sérieux, mais tu hésites un peu en arbitrant.</td><td>Échauffement complet. Arbitrage sans erreur, et tu rappelles les règles si besoin.</td></tr></table>
<div class="box"><b>Et si je perds ?</b> Les matchs gagnés font monter un peu la note, mais ils ne décident pas de tout. Le jury regarde surtout <b>comment</b> tu joues.</div>
<div class="pi"><b>Entre les deux sets, je me demande :</b><ul><li>Sur quels coups ai-je gagné mes points ?</li><li>Où l’autre fait-il des fautes ?</li><li>Qu’est-ce que je change au set suivant ?</li></ul></div>`),
P('tt','Tennis de table · 2','Les règles à connaître',`
<h2 style="margin:0">Le service</h2>${table}
<ul><li>La balle est posée sur ta main ouverte, bien visible, derrière la table.</li><li>Tu la lances vers le haut, d’au moins 16 cm, puis tu la frappes.</li><li>Elle rebondit <b>dans ton camp</b>, puis <b>dans l’autre camp</b>.</li><li>Elle touche le filet et tombe du bon côté ? <b>Balle à remettre.</b></li><li>On change de serveur <b>tous les 2 points</b>.</li></ul>
<div class="two"><div class="pi"><b>Point perdu si…</b><ul style="padding-left:4mm"><li>la balle rebondit deux fois chez toi</li><li>tu la frappes avant son rebond, au-dessus de la table</li><li>ta main libre touche la table</li><li>tu bouges la table</li></ul></div><div class="pi"><b>On continue si…</b><ul style="padding-left:4mm"><li>pendant l’échange, la balle touche le filet et passe</li><li>elle touche le bord du dessus de la table</li></ul></div></div>
<div class="box"><b>À 10 partout.</b> Règle habituelle : on change de serveur à chaque point, et il faut 2 points d’écart. Certains centres d’examen arrêtent à 11. <b>Demande au jury avant le match.</b></div>`),
P('tt','Tennis de table · 3','Mon plan de jeu',`
<p>Un plan de jeu tient en une phrase : <b>« Je fais ceci, parce que mon adversaire… »</b></p>
<table><tr><th style="width:47mm">Ce que je vois</th><th>Ce que je fais</th></tr><tr><td>Son revers est faible</td><td>Je sers et je joue souvent sur son revers.</td></tr><tr><td>Il reste loin de la table</td><td>Je joue court, juste derrière le filet.</td></tr><tr><td>Il est collé à la table</td><td>Je joue long et rapide.</td></tr><tr><td>Il attaque très fort</td><td>Je bloque sans forcer, et je joue loin de son coup fort.</td></tr><tr><td>Il bouge peu</td><td>Une balle à gauche, une balle à droite.</td></tr><tr><td>Il fait vite des fautes</td><td>Je remets tout, sans prendre de risque.</td></tr></table>
<div class="box"><h2>Trois habitudes qui rapportent</h2><ul><li><b>Varie tes services :</b> court, long, à gauche, à droite.</li><li><b>Replace-toi</b> au milieu après chaque coup.</li><li><b>Change de plan</b> si tu perds 3 points de suite.</li></ul></div>
<table class="w"><tr><td style="width:47mm"><b>Mon meilleur coup</b></td><td></td></tr><tr><td><b>Mon meilleur service</b></td><td></td></tr><tr><td><b>Ce que je dois travailler</b></td><td></td></tr></table>`),
P('tt','Tennis de table · 4','Bien arbitrer',`
<ol><li>Je vérifie qui sert en premier.</li><li>J’annonce le score <b>à voix haute</b> après chaque point, en commençant par <b>le serveur</b> : « 4 – 3 ».</li><li>Je dis « <b>changement de service</b> » tous les 2 points.</li><li>Je dis « <b>balle à remettre</b> » si le service touche le filet et passe.</li><li>À la fin du set, j’annonce le gagnant et on change de côté.</li></ol>
<div class="box"><b>L’astuce pour ne pas se tromper de serveur :</b> additionne les deux scores. Le service change quand le total est <b>pair</b> : 2, 4, 6, 8… À 5 – 3, le total est 8 : on change.</div>
<div><h2>Vrai ou faux ?</h2><table><tr><td>1. À 4 – 2, le service change.</td><td style="width:16mm">V · F</td></tr><tr><td>2. Au service, la balle touche d’abord le camp adverse.</td><td>V · F</td></tr><tr><td>3. Pendant l’échange, une balle qui touche le filet et passe est bonne.</td><td>V · F</td></tr><tr><td>4. Je peux poser ma main libre sur la table.</td><td>V · F</td></tr><tr><td>5. J’annonce d’abord le score du serveur.</td><td>V · F</td></tr><tr><td>6. Au 800 m, je peux garder ma montre pendant la course.</td><td>V · F</td></tr></table></div>
<p class="sm"><b>Réponses :</b> 1 V (total 6). 2 F (d’abord ton camp). 3 V. 4 F (point perdu). 5 V. 6 F.</p>
<div class="pi"><b>Je m’entraîne :</b> j’ai arbitré <span style="letter-spacing:2mm">☐☐☐☐☐</span> matchs en entier, sans erreur.</div>`),
P('','Mes progrès','Mon carnet de suivi',`
<div style="--c:#c2402c"><h2>Mes 800 m</h2><table class="w c sm"><tr><th style="width:17mm">Date</th><th>1er tour</th><th>2e tour</th><th>Temps réel</th><th>Temps deviné</th><th>Écart</th></tr>${'<tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>'.repeat(6)}</table></div>
<div style="--c:#1f63b5"><h2>Mes matchs</h2><table class="w c sm"><tr><th style="width:17mm">Date</th><th style="width:28mm">Contre</th><th style="width:22mm">Score</th><th>Ce qui a marché, ce que je change</th></tr>${'<tr><td></td><td></td><td></td><td></td></tr>'.repeat(5)}</table></div>
<div class="pi"><b>Ma note estimée</b><div style="margin-top:2mm">800 m : temps __ + allure __ + échauf. __ + estim. __ = __ / 20</div><div style="margin-top:2.5mm">Tennis de table : technique __ + choix __ + arbitrage __ = __ / 20</div></div>`),
P('','La veille et le matin','Le jour J',`
<div class="two"><div><h2>Dans mon sac</h2><ul class="ck"><li>Convocation</li><li>Pièce d’identité</li><li>Chaussures de sport lacées, propres pour la salle</li><li>Short ou survêtement, tee-shirt uni</li><li>Raquette : une face rouge, une face noire</li><li>Eau, serviette, encas (banane, biscuits)</li></ul></div><div><h2>Ce que je fais</h2><ul class="ck"><li>Je dors bien la veille</li><li>Je mange 3 heures avant de courir</li><li>J’arrive 30 minutes en avance</li><li>Je range montre et téléphone</li><li>J’écoute la consigne du couloir</li><li>Je m’échauffe sérieusement : je suis déjà noté</li></ul></div></div>
<div class="box"><h2>Mes trois phrases</h2><ol><li>« Je pars tranquille, je finis fort. »</li><li>« Je ne marche jamais. »</li><li>« J’arbitre comme je joue : sérieusement. »</li></ol></div>
<div class="two"><div class="pi"><b>Date et heure</b><div class="ln"></div></div><div class="pi"><b>Lieu</b><div class="ln"></div></div></div>
<div class="pi"><b>Un souci ce jour-là ?</b> Retard, maladie, blessure : appelle l’école tout de suite. Numéro :<div class="ln"></div></div>
<p style="font-size:9pt;line-height:1.3;color:#444a56">Rédigé avec une IA à partir des textes officiels : note de service MENE2531948N et référentiel national (Bulletin officiel n° 9 du 26 février 2026) ; livrets des candidats des académies de Clermont-Ferrand (sessions 2026 et 2027) et de Bordeaux (session 2027). Le plan d’entraînement, les conseils et les exemples (prénoms inventés) ont été créés pour DÉCLIC.</p>`)];
if(pages.length!==16)throw pages.length;
const pg=n=>`<section class="pg ${pages[n-1].cls}" data-n="${n}">${pages[n-1].h}${ft(n)}</section>`;
const doc=a=>`<!doctype html><html lang="fr"><meta charset="utf-8"><title>Livret EPS, bac 2027</title><style>${css}</style>${a.map(([l,r])=>`<div class="sheet">${pg(l)}${pg(r)}</div>`).join('')}</html>`;
const imp=[];for(let i=0;i<4;i++){imp.push([16-2*i,1+2*i],[2+2*i,15-2*i]);}
const read=[[16,1]];for(let i=2;i<16;i+=2)read.push([i,i+1]);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [n,a] of [['Livret EPS a imprimer et plier',imp],['Livret EPS a lire',read]]){const p=await b.newPage();await p.setContent(doc(a));await p.evaluate(()=>document.fonts.ready);
if(n.endsWith('lire'))console.log(JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.pg')].map(e=>{const r=e.getBoundingClientRect(),mm=r.height/210;let m=0;[...e.children].forEach(c=>{if(!c.classList.contains('ft'))m=Math.max(m,c.getBoundingClientRect().bottom-r.top)});const wide=[...e.querySelectorAll('*')].some(c=>c.getBoundingClientRect().right>r.right-8*mm);return [+e.dataset.n,Math.round(m/mm),wide]}))));
await p.pdf({path:n+'.pdf',width:'297mm',height:'210mm',printBackground:true});}
await b.close();
