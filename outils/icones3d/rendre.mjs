import { chromium } from 'playwright-core';import fs from 'fs';import http from 'http';import path from 'path';
const srv=http.createServer((q,r)=>{const p='.'+q.url.split('?')[0];try{r.writeHead(200,{'content-type':p.endsWith('js')?'text/javascript':'text/html'});r.end(fs.readFileSync(p))}catch{r.end()}}).listen(8790);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text().slice(0,200)));
await p.goto('http://localhost:8790/scene.html');await p.waitForFunction(()=>window.ok,null,{timeout:60000});fs.mkdirSync('png',{recursive:true});const N=process.argv[2]?process.argv[2].split(','):await p.evaluate(()=>noms);
for(const n of N){try{const d=await p.evaluate(n=>rendre(n),n);fs.writeFileSync(`png/${n}.png`,Buffer.from(d.split(',')[1],'base64'))}catch(e){console.log(n,e.message.slice(0,200))}}
await b.close();srv.close();
