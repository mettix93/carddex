const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
const p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.addInitScript(()=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','app')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(2200);
const env=await p.evaluate(()=>[ENV,PKDEV,PKTH,PKCOST,POPHM]);console.log(JSON.stringify(env));
ok(env[2]===.85&&env[3]===50&&env[4]===1.5,'soglia 85%, Pop Pack 50, moltiplicatore 1,5');
// lock logic: data non raggiunta -> bloccato anche se copertura piena
const r=await p.evaluate(()=>{const o={};const cv=pkCov;const real=Date.now;o.dev=PKDEV;
 pkCov=()=>1;Date.now=()=>Date.parse("2027-01-14T23:00:00+01:00");o.before=pkLk("R");
 Date.now=()=>Date.parse("2027-01-15T00:30:00+01:00");o.after=pkLk("R");
 pkCov=()=>0.84;o.low=pkLk("R");Date.now=real;pkCov=cv;return o});
console.log(JSON.stringify(r));
if(!r.dev){ok(r.before===1,'14 gennaio: Rocket/Gym ancora bloccati anche al 100%');ok(r.after===0,'15 gennaio con 100%: sbloccati');ok(r.low===1,'15 gennaio ma 84%: bloccati')}
// foglio set bloccati
await p.evaluate(()=>{pkCov=()=>0.62;ulLock(1)});await p.waitForTimeout(300);
const t=await p.evaluate(()=>{const e=document.getElementById("cvi2");return {h:e.hidden,t:e.innerText.replace(/\s+/g," "),ok:e.querySelectorAll("i.ok").length,no:e.querySelectorAll("i.no").length}});
console.log(JSON.stringify(t));
ok(!t.h&&/Team Rocket e Gym/.test(t.t)&&/85% di Base, Jungle e Fossil/.test(t.t)&&/62%/.test(t.t)&&/Disponibile dal 15 gennaio/.test(t.t),'testo del foglio');
await p.evaluate(()=>{pkCov=()=>0.9;ulLock(1)});
const t2=await p.evaluate(()=>{const e=document.getElementById("cvi2");return {t:e.innerText.replace(/\s+/g," "),ok:e.querySelectorAll("i.ok").length,no:e.querySelectorAll("i.no").length}});
ok(/Disponibile dal 15 gennaio/.test(t2.t)&&t2.ok>=1,'testo uguale, cambia la spunta ('+t2.ok+' ok, '+t2.no+' no)');
// Pop Pack: frequenza holo ~1/2
const f=await p.evaluate(()=>{let h=0,n=3000;for(let i=0;i<n;i++){const c=pkDrawPop("B");if(c[4].h)h++}return h/n});
ok(Math.abs(f-.5)<.05,'Pop Pack: holo ~1/2 ('+f.toFixed(2)+')');
const g=await p.evaluate(()=>{let h=0,n=3000;for(let i=0;i<n;i++){const c=pkDraw("B");if(c[c.length-1].h)h++}return h/n});
ok(Math.abs(g-1/3)<.05,'bustina normale: holo ~1/3 ('+g.toFixed(2)+')');
// Missioni: divisore
await p.evaluate(()=>{try{msBuild()}catch(e){}});
ok(errs.length===0,'nessun errore JS '+errs.join('|'));
await b.close();process.exit(bad)})();
