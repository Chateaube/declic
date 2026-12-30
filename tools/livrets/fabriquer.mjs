// node fabriquer.mjs [début du nom] : refait tous les livrets, ou seulement ceux dont le nom commence ainsi
import {build} from './lib2.mjs';
const L=[['EMC 1re eleve','emc1','EMC, 1re'],['EMC Tle eleve','emct','EMC, Terminale'],['EMC 1re professeur','emc1-prof','EMC 1re, professeur'],['EMC Tle professeur','emct-prof','EMC Terminale, professeur'],
['SGN etude de gestion eleve','csgn','Étude de gestion, SGN'],['SGN etude de gestion professeur','csgn-prof','Étude de gestion, professeur'],
['Grand oral methode eleve','go','Grand oral, la méthode'],['Grand oral generale eleve','cgo-gen','Grand oral, voie générale'],['Grand oral STMG eleve','cgo-stmg','Grand oral, STMG'],['Grand oral generale professeur','cgo-gen-prof','Grand oral générale, professeur'],['Grand oral STMG professeur','cgo-stmg-prof','Grand oral STMG, professeur'],
['EPS eleve','eps','EPS'],['EPS professeur','eps-prof','EPS, professeur'],['ETLV eleve','etlv','ETLV'],['ETLV professeur','etlv-prof','ETLV, professeur']];
for(const [nom,f,pied] of L.filter(l=>!process.argv[2]||l[0].includes(process.argv[2]))){const {pages}=await import(`./${f}.mjs`);await build(nom,pied,pages,{filigrane:nom.includes('professeur')});}
