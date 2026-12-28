import { chromium } from '/tmp/pwt/node_modules/playwright-core/index.mjs';
export const ouvre=async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu']});return b};
export const prep=async(p,h)=>{await p.setContent(h);await p.evaluate(async()=>{await document.fonts.load('800 20px B');await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));window.A=document.getAnimations({subtree:true});A.forEach(a=>a.pause());window.va=t=>{A.forEach(a=>a.currentTime=t)}})};
