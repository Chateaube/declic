// Fabrique de livrets DÉCLIC : 16 pages A5 sur 4 feuilles A4 paysage (recto verso, bord court). Dépendances : @fontsource/fredoka, @fontsource/nunito, playwright-core.
import fs from 'fs'; import { chromium } from '/tmp/pwt/node_modules/playwright-core/index.mjs';
const F=(fam,w)=>`@font-face{font-family:${fam};font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${fam.toLowerCase()}/files/${fam.toLowerCase()}-latin-${w}-normal.woff2`).toString('base64')})}`;
const css=[['Fredoka',500],['Fredoka',600],['Nunito',400],['Nunito',700],['Nunito',800]].map(a=>F(...a)).join('')+`
@page{size:297mm 210mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font:400 11pt/1.32 Nunito,sans-serif;color:#22252b;-webkit-print-color-adjust:exact}
.sheet{width:297mm;height:210mm;display:flex;break-after:page;overflow:hidden}.sheet:last-child{break-after:auto}
.pg{width:148.5mm;height:210mm;padding:9mm 11mm 13mm;position:relative;overflow:hidden;--c:#4d3bb0;--s:#efecfb;display:flex;flex-direction:column;gap:2.6mm}
.pg.a{--c:#1b7a54;--s:#e6f5ee}.pg.b{--c:#1f63b5;--s:#e9f1fb}.pg.m{--c:#b4501a;--s:#fdf0e6}
.k{font:700 9.5pt Nunito;color:var(--c)}h1{font:600 18pt/1.1 Fredoka;color:var(--c)}h2{font:600 12.5pt/1.2 Fredoka;color:var(--c);margin-bottom:.6mm}
.pg>.hd{border-bottom:.6mm solid var(--c);padding-bottom:1.8mm}ul,ol{padding-left:5mm}li{margin:.5mm 0}b{font-weight:800}
.box{background:var(--s);border-radius:3mm;padding:2.4mm 3.4mm}.pi{border:.5mm solid var(--c);border-radius:3mm;padding:2.2mm 3.2mm}.pi>b:first-child{color:var(--c)}
table{border-collapse:collapse;width:100%;font-size:10.5pt;line-height:1.24}th{background:var(--c);color:#fff;font-weight:700;text-align:left}td,th{padding:1mm 2mm;border:.25mm solid #b9bcc6;vertical-align:top}
.ft{position:absolute;left:11mm;right:11mm;bottom:5.5mm;display:flex;justify-content:space-between;font-size:9pt;color:#555b68}
.two{display:flex;gap:4mm}.two>*{flex:1}.sm{font-size:10pt}
.ck{list-style:none;padding:0}.ck li{padding-left:7mm;position:relative;margin:1mm 0}.ck li:before{content:'';position:absolute;left:0;top:.7mm;width:3.8mm;height:3.8mm;border:.4mm solid var(--c);border-radius:.8mm}
.ln{border-bottom:.3mm solid #8a8f9c;height:8mm}.lines{flex:1;background:repeating-linear-gradient(#fff 0 7.7mm,#9aa0ad 7.7mm 8mm)}
.bar{flex-shrink:0;display:flex;height:12mm;border-radius:2mm;overflow:hidden;font:700 10pt/1.1 Nunito}.bar span{display:grid;place-items:center;text-align:center;border:.4mm solid #fff}
.copie p{margin-bottom:1.6mm}.tag{font:700 9pt Nunito;color:#fff;background:var(--c);border-radius:1.5mm;padding:.2mm 1.6mm;white-space:nowrap}
`;
export const P=(cls,k,t,body)=>({cls,h:`<div class="hd"><div class="k">${k}</div><h1>${t}</h1></div>${body}`});
export const T=(h,rows,w)=>`<table>${h?`<tr>${h.map((x,i)=>`<th${w&&w[i]?` style="width:${w[i]}mm"`:''}>${x}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map((x,i)=>`<td${!h&&w&&w[i]?` style="width:${w[i]}mm"`:''}>${x}</td>`).join('')}</tr>`).join('')}</table>`;
export const U=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
// Page de leçon : une idée, un tableau, des mots, un exemple, un piège, une question
export const LEC=(cls,k,t,o)=>P(cls,k,t,`<div class="box"><b>L’idée :</b> ${o.idee}</div>${o.corps}<div><h2>Les mots</h2><p>${o.mots.map(([a,b])=>`<b>${a}</b> : ${b}`).join(' ')}</p></div><div class="pi"><b>Un exemple d’ici.</b> ${o.ici}</div><div class="pi"><b>Le piège.</b> ${o.piege}</div><div class="box"><b>Question d’entraînement :</b> ${o.q}</div>`);
export async function build(nom,pied,pages){
 if(pages.length!==16)throw 'pages '+pages.length;
 const ft=n=>n===1?'':`<div class="ft"><span>DÉCLIC · ${pied}</span><span>${n}</span></div>`;
 const pg=n=>`<section class="pg ${pages[n-1].cls}" data-n="${n}">${pages[n-1].h.replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0')}${ft(n)}</section>`;
 const doc=a=>`<!doctype html><html lang="fr"><meta charset="utf-8"><title>${pied}</title><style>${css}</style>${a.map(([l,r])=>`<div class="sheet">${pg(l)}${pg(r)}</div>`).join('')}</html>`;
 const imp=[];for(let i=0;i<4;i++)imp.push([16-2*i,1+2*i],[2+2*i,15-2*i]);
 const read=[[16,1]];for(let i=2;i<16;i+=2)read.push([i,i+1]);
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 for(const [n,a] of [[nom+' a imprimer et plier',imp],[nom+' a lire',read]]){const p=await b.newPage();await p.setContent(doc(a));await p.evaluate(()=>document.fonts.ready);
 if(n.endsWith('lire'))console.log(nom,JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.pg')].map(e=>{const r=e.getBoundingClientRect(),mm=r.height/210;let m=0;[...e.children].forEach(c=>{if(!c.classList.contains('ft'))m=Math.max(m,c.getBoundingClientRect().bottom-r.top)});const wide=[...e.querySelectorAll('*')].some(c=>c.getBoundingClientRect().right>r.right-8*mm);return e.dataset.n+':'+Math.round(m/mm)+(m/mm>198?' TROP HAUT':'')+(wide?' LARGE':'')}))));
 await p.pdf({path:n+'.pdf',width:'297mm',height:'210mm',printBackground:true});}
 await b.close();}
export const COUV=(classe,sous,svg)=>({cls:'',h:`<div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;border:1mm solid var(--c);border-radius:6mm;padding:12mm 9mm 9mm"><div><div class="k" style="font-size:12pt">DÉCLIC · ${classe}</div><div style="font:600 58pt/1 Fredoka;color:var(--c);margin:5mm 0 2mm">EMC</div><div style="font:500 17pt/1.25 Fredoka">${sous}</div></div>${svg}<div>${['Nom','Classe','Ma leçon la plus sûre'].map(x=>`<div style="display:flex;gap:3mm;align-items:end"><b>${x}</b><div class="ln" style="flex:1"></div></div>`).join('')}</div></div>`});
export const EPREUVE=(an,lecons)=>P('','Pour commencer','Ton épreuve d’EMC',`
<p>À la fin de l’année de ${an}, tu passes une évaluation <b>écrite d’une heure</b>. Elle est notée sur 20, coefficient 1.</p>
<div class="box"><h2>Une seule question</h2>Il n’y a pas de document et pas de choix. La question porte sur le programme de ${an}. Tu réponds par un texte rédigé.</div>
<div><h2>Ce qu’il faut mettre dans ta copie</h2><ol><li><b>Un exemple</b> précis, qui correspond à la question.</li><li><b>Les valeurs et les principes</b> en jeu.</li><li><b>Plusieurs positions</b> possibles.</li><li><b>Ton avis</b>, avec des arguments.</li></ol></div>
<div class="pi"><b>Ce que le correcteur regarde :</b> tes connaissances, les valeurs démocratiques, ton esprit critique, et la qualité de ton français. Ton opinion n’est pas notée : c’est ta façon de la défendre qui compte.</div>
<div><h2>Dans ce livret</h2>${T(null,[['La méthode, minute par minute','p. 3'],['Les valeurs et les principes','p. 4'],...lecons,['Des exemples prêts à raconter','p. 11'],['Une copie modèle','p. 12'],['Dix questions et des phrases utiles','p. 13'],['À toi d’écrire','p. 14 et 15'],['Vrai ou faux, et relecture','p. 16']],[0,26])}</div>`);
export const METHODE=(ex)=>P('m','La méthode','Une heure, minute par minute',`
<div class="bar"><span style="flex:5;background:#f3c9a6">5</span><span style="flex:10;background:#e9a66f">10<br>chercher</span><span style="flex:38;background:#b4501a;color:#fff">40 · rédiger</span><span style="flex:6;background:#f3c9a6">5</span></div>
<ol><li><b>Lire (5 min).</b> Entoure les mots importants. Réécris la question avec tes mots.</li><li><b>Chercher (10 min).</b> Au brouillon, remplis quatre cases : exemple, valeurs, positions, avis.</li><li><b>Rédiger (40 min).</b> Un paragraphe par case. Saute une ligne entre les paragraphes.</li><li><b>Relire (5 min).</b> Accords, ponctuation, noms propres, dates.</li></ol>
<div><h2>Mon brouillon en quatre cases</h2>${T(['Case','Ce que j’écris','Exemple'],ex,[24,46,0])}</div>
<div class="box"><b>La phrase qui fait la différence.</b> « On pourrait me répondre que… Pourtant… » Elle montre que tu as écouté l’avis contraire.</div>
<div class="pi"><b>Tu ne sais rien sur le sujet ?</b> Pars d’une situation que tu connais : la classe, le quartier, une élection, un réseau social. Un petit exemple bien expliqué vaut mieux qu’une grande phrase vide.</div>`);
export const ECRIRE=(q)=>[P('m','À toi d’écrire','Mon sujet, mon brouillon',`<div class="box"><b>Question :</b> ${q}</div><table>${['Mon exemple (qui, quand, où, quoi)','Les valeurs et principes','Certains pensent que… car…','D’autres répondent que… car…','Mon avis, avec deux arguments'].map(x=>`<tr><td style="width:38mm;height:25mm"><b>${x}</b></td><td></td></tr>`).join('')}</table><div class="pi"><b>Ma première phrase :</b><div class="ln"></div><div class="ln"></div></div>`),
P('m','40 minutes','Ma copie','<div class="lines"></div>')];
export const FIN=(vf,rep,src)=>P('','Avant de rendre ma copie','Vrai ou faux, et relecture',`${T(null,vf.map((x,i)=>[(i+1)+'. '+x,'V · F']),[0,16])}<p class="sm"><b>Réponses :</b> ${rep}</p><div class="two"><div><h2>Ma copie contient…</h2><ul class="ck"><li>un exemple avec une date ou un lieu</li><li>au moins deux valeurs nommées</li><li>deux positions différentes</li><li>mon avis et deux « parce que »</li><li>une réponse à l’avis contraire</li></ul></div><div><h2>J’ai vérifié…</h2><ul class="ck"><li>les accords du verbe</li><li>les pluriels</li><li>a / à, ou / où, et / est</li><li>les majuscules et les points</li><li>que je respecte tout le monde</li></ul></div></div><div class="pi"><b>Le jour J.</b> Convocation, pièce d’identité, stylos, montre sans connexion. Téléphone éteint et rangé.</div><p style="font-size:9pt;line-height:1.3;color:#444a56">${src}</p>`);
export const BANQUE=(qs)=>P('m','S’entraîner','Dix questions et des phrases utiles',`<ol>${qs.map(x=>`<li>${x}</li>`).join('')}</ol><p class="sm">Questions créées pour DÉCLIC, dans l’esprit de l’épreuve. Choisis-en une par semaine et remplis au moins les quatre cases.</p><div><h2>Mes phrases utiles</h2>${T(null,[['<b>Commencer</b>','« Cette question oppose deux idées : … et … »'],['<b>Exemple</b>','« En [année], à [lieu], … »'],['<b>Valeurs</b>','« Deux principes se heurtent ici : … et … »'],['<b>Position 1</b>','« Certains estiment que…, car… »'],['<b>Position 2</b>','« D’autres répondent que…, car… »'],['<b>Mon avis</b>','« Pour ma part, je pense que…, parce que… »'],['<b>Nuancer</b>','« Cela dépend de… » « À condition que… »'],['<b>Finir</b>','« La règle est donc utile, si… »']],[25,0])}</div>`);
