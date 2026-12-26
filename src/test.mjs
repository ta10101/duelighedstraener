// Tjekker spørgsmål og beregninger: node src/test.mjs
import {readFileSync as r} from 'node:fs';import vm from 'node:vm';
const f=n=>r(new URL(n,import.meta.url),'utf8');
const app=f('app.js').split('/* ---------- Statistik')[0].replace("app = $('#app')","app = null");
const code=f('illus.js')+f('smal.js')+f('lessons.js')+f('questions.js')+f('motor.js')+f('mquest.js')+f('vedl.js')+f('baad.js').split('/* ---------- Min båd: sider')[0]+f('praksis.js').split('/* ---------- Praksis: sider')[0]+f('sejl.js').split('/* ---------- Sejl: sider')[0]+f('knob.js').split('/* ---------- Knob: sider')[0]+f('pael.js')+app+`
;let bad=[];const cnt={},ids=new Set();
RAW.forEach((x,i)=>{cnt[x[0]]=(cnt[x[0]]||0)+1;if(new Set(x.slice(2,6)).size!==4||!x[6])bad.push(['form',i,x[1]]);if(x[7])try{if(!img(x[7]).startsWith('<svg')||/undefined|NaN/.test(img(x[7])))bad.push(['img',x[7]])}catch(e){bad.push(['img',x[7],e.message])}});
Q.forEach(q=>{if(ids.has(q.id))bad.push(['dup',q.q]);ids.add(q.id)});
TOPALL.forEach((t,i)=>{const h=t.h();if(/undefined|NaN/.test(h))bad.push(['lektion',i+1]);if(cnt[i+1]<t.x*2)bad.push(['få',i+1])});
CARDS.forEach(c=>{if(/undefined|NaN/.test(c.join()))bad.push(['kort',c[1]])});
for(const k in SHIP)for(const v of 'spfa')if(/undefined|NaN/.test(lights(k,v,1)))bad.push(['skib',k,v]);
for(const k in MEET)for(let a=0;a<360;a+=45)if(/undefined|NaN/.test(meet(k,a,true)))bad.push(['møde',k]);
// vigeregler genberegnet uafhængigt af facit
for(const k in MEET){const M=MEET[k],rel=(h,b)=>((b-h)%360+540)%360-180;const [ta,ha,da]=M.a,[tb,hb,db]=M.b;const rank={motor:0,sejl:1,fisk:2,nuc:3};let v;
 if(ha===hb)v='A';else if(rank[ta]!==rank[tb])v=rank[ta]<rank[tb]?'A':'B';
 else if(ta==='sejl'){const sa=rel(ha,M.w)>0,sb=rel(hb,M.w)>0;if(sa!==sb)v=sa?'B':'A';else{const up=(h,d)=>{const q=pol(0,0,h+180,d);return q[0]*Math.sin(rad(M.w))-q[1]*Math.cos(rad(M.w))};v=up(ha,da)>up(hb,db)?'A':'B'}}
 else{const c=rel(ha,hb);v=Math.abs(c)>170?'begge':c<0?'A':'B'}
 if(v!==M.v)bad.push(['vigepligt',k,v,M.v])}
for(let i=0;i<20000;i++){for(const g of [genKurs(),genFtd()])if(new Set(g.a).size!==4||/NaN|undefined/.test(g.q+g.a+g.e))bad.push(['gen',g.q,g.a])}
const lig=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))bad.push([n,a,b])};
lig('tal',['1.250,50','1250.5','1 250','2.500','abc','',' 12 kr.','-5'].map(tal).map(String),['1250.5','1250.5','1250','2500','NaN','null','12','-5']);
lig('plusM',[plusM('2026-01-31',1),plusM('2024-02-29',12),plusM('2026-11-15',3)],['2026-02-28','2025-02-28','2027-02-15']);
const ff=(iv,s,nu)=>forfald(iv,s,nu,'2026-12-26').s;
lig('forfald',[ff([50,12],null,10),ff([50,12],{d:'2026-06-01',h:100},120),ff([50,12],{d:'2026-06-01',h:100},141),ff([50,12],{d:'2026-06-01',h:100},150),ff([50,12],{d:'2025-12-26',h:100},101),ff([0,12],{d:'2026-01-10',h:null},null),ff([200,0],{d:'2020-01-01',h:null},900)],[-1,0,1,2,2,1,0]);
lig('ark',budgetArk([{p:'=1+1',b:1250.5,f:null,n:'a\tb'},{p:'Havn',b:10,f:2,n:''}]),[['Post','Budget','Brugt','Rest','Note'],["'=1+1",'1250,5','','=B2-C2','a b'],['Havn','10','2','=B3-C3',''],['I alt','=SUM(B2:B3)','=SUM(C2:C3)','=B4-C4','']]);
lig('sidste',sidste([{o:'a',d:'2025-01-01'},{o:'a',d:'2026-01-01'},{o:'b',d:'2027-01-01'}],'a').d,'2026-01-01');
lig('rens',[rensBaad(null),rensBaad({app:'x'}),rensBaad({app:'duelighedstraener',baad:{navn:'A',ond:'x',motor:'zz'},bog:{nu:'7',log:[{o:'olie',d:'2026-01-01',h:5,n:3},{o:'zz',d:'2026-01-01'},{o:'olie',d:'"><b>'},null],ud:{blus:'x'}},bud:{l:[{p:'H',b:'5'}]},tjek:{'v0-1':1,'<b>':1}})],[null,null,{baad:{navn:'A'},tjek:{'v0-1':1},bog:{nu:null,iv:{},ud:{},log:[{o:'olie',d:'2026-01-01',h:5,n:''}]},bud:{aar:'',l:[{p:'H',b:null,f:null,n:''}]}}]);
const fr=rensBaad({app:'duelighedstraener',res:{q:{abc:{r:1,w:0,s:1,c:3},'<b>':{r:1,w:0,s:1,c:3},bad:{r:'x'}},read:{'3':1,x:1},exams:[{t:5,ok:50,pass:true},{t:'x'}]}});lig('res',[fr.q,fr.read,fr.exams],[{abc:{r:1,w:0,s:1,c:3}},{'3':1},[{t:5,ok:50,pass:true}]]);
lig('stav',stavOrd('Mågen 7'),['Mike','Alfa','Alfa','Golf','Echo','November','syv']);lig('kald',kaldTekst('mayday',{navn:'A',kald:'XP1',mmsi:'219 1'})[0][1],['MAYDAY, MAYDAY, MAYDAY','Her er A, A, A','Kaldesignal X-ray Papa en','MMSI 2 1 9 1']);
for(const a of [-175,-130,-90,-50,50,90,130,175])if(trimStatus(a,ideal(a))!==3)bad.push(['trim',a]);lig('trim',[trimStatus(0,5),trimStatus(90,80),trimStatus(90,5)],[0,1,2]);
const sl=Q.filter(q=>q.c>34);console.log('sejl',sl.length,'rigtigt svar længst',Math.round(sl.filter(q=>q.a[0].length>Math.max(...q.a.slice(1).map(x=>x.length))).length/sl.length*100)+'%');
const pl=Q.filter(q=>q.c>26&&q.c<35);console.log('praksis',pl.length,'rigtigt svar længst',Math.round(pl.filter(q=>q.a[0].length>Math.max(...q.a.slice(1).map(x=>x.length))).length/pl.length*100)+'%');
const vl=Q.filter(q=>q.c>19&&q.c<27);console.log('vedligehold',vl.length,'rigtigt svar længst',Math.round(vl.filter(q=>q.a[0].length>Math.max(...q.a.slice(1).map(x=>x.length))).length/vl.length*100)+'%');
const ml=Q.filter(q=>q.c>12&&q.c<20),mlen=ml.filter(q=>q.a[0].length>Math.max(...q.a.slice(1).map(x=>x.length))).length;console.log('motor',ml.length,'rigtigt svar længst',Math.round(mlen/ml.length*100)+'%');for(const k in ILL)if(/undefined|NaN/.test(ILL[k]()))bad.push(['ill',k]);
const len=Q.filter(q=>q.a[0].length>Math.max(...q.a.slice(1).map(x=>x.length))).length;
console.log(JSON.stringify(cnt),'i alt',Q.length,'dumpe',Q.filter(q=>q.k).length,'rigtigt svar længst',Math.round(len/Q.length*100)+'%','fejl',bad.length,JSON.stringify(bad.slice(0,10)));`;
vm.runInNewContext(code,{console,document:{querySelector(){}},localStorage:{getItem(){return null}},performance});
