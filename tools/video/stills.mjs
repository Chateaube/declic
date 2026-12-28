import {page,DUR,N_} from './scenes.mjs';import {ouvre,prep} from './outil.mjs';
const b=await ouvre(),p=await b.newPage({viewport:{width:1080,height:1920}}),only=process.argv.slice(2).map(Number);
for(let i=0;i<N_;i++){if(only.length&&!only.includes(i))continue;await prep(p,page(i,''));for(const [k,f] of [['a',.45],['b',.999]]){await p.evaluate(t=>va(t),DUR[i]*1000*f);await p.screenshot({path:`/tmp/film/s${String(i).padStart(2,'0')}${k}.jpg`,type:'jpeg',quality:92})}}
console.log(DUR,DUR.reduce((a,c)=>a+c));await b.close();
