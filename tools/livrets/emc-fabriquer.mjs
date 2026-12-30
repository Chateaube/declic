import {build} from './lib2.mjs'; import {pages as a} from './emc1.mjs'; import {pages as b} from './emct.mjs'; import {pages as c} from './emc1-prof.mjs'; import {pages as d} from './emct-prof.mjs';
await build('EMC 1re eleve','EMC, 1re',a); await build('EMC Tle eleve','EMC, Terminale',b);
await build('EMC 1re professeur','EMC 1re, professeur',c,{filigrane:true}); await build('EMC Tle professeur','EMC Terminale, professeur',d,{filigrane:true});
