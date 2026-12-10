// v714: mercatino (solo DEV)
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev');sessionStorage.setItem('cdmode','g')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(2000);
const r=await p.evaluate(async()=>{const o={dev:PKDEV};
  mkDs({f:0,s:0});o.closedOpen=mkOpenNow()||"sat";
  mkDs({f:1,s:1});o.open=mkOpenNow();
  const F=mkFam();o.fam=F.map(f=>f.n+":"+f.L.map(c=>mkRar(c)).join(""));
  o.w1=F.map(f=>f.L.map(c=>c.id).join()).join("|");const F2=mkFam();o.same=F2.map(f=>f.L.map(c=>c.id).join()).join("|")===o.w1;
  mkDs({f:1,s:2});o.diff=mkFam().map(f=>f.L.map(c=>c.id).join()).join("|")!==o.w1;mkDs({f:1,s:1});
  document.getElementById("pk").hidden=false;mkBuild();
  o.items=document.querySelectorAll("#mkp .mkit").length;o.rows=document.querySelectorAll("#mkp .mkrow").length;
  o.price=[...document.querySelectorAll("#mkp .mkpr b")].slice(0,3).map(x=>x.textContent).join();
  return o});
console.log(JSON.stringify(r));
ok(r.dev,"modalità DEV");ok(r.open,"apertura forzata");ok(r.same,"offerta stabile nella stessa settimana");ok(r.diff,"cambia con la nuova settimana");
ok(r.rows>=3&&r.items===r.rows*3,"righe per famiglia, 3 carte ciascuna ("+r.rows+" famiglie)");ok(r.price==="120,60,20","prezzi H/R/U "+r.price);
await p.screenshot({path:'/tmp/mk1.png'});
// acquisto: carte ora, poi dopo
const q=await p.evaluate(async()=>{const el=document.querySelector('#mkp .mkit[data-b="0"][data-i="2"]');const b=0,i=2;const f=mkFam().find(x=>x.b===0),c=f.L[2];
  const s0=trSlot(c.id),q0=s0&&s0.o?s0.q:0;
  window.msReveal=(cc,s,cb)=>cb();window.pkView=()=>{};window.msRecap=(cc,dx,k,nw,qq)=>{window.__rc={id:cc.id,k,nw,qq}};
  mkBuy(0,2);await new Promise(r=>setTimeout(r,300));
  const s1=trSlot(c.id);mkBuild();
  return{q0,q1:s1&&s1.o?s1.q:0,got:document.querySelectorAll('#mkp .mkit.got').length,off:document.querySelectorAll('#mkp .mkit.off').length,rc:window.__rc,st:mkSt().b,bought:c.id}});
console.log(JSON.stringify(q));
ok(q.q1===q.q0+1||(q.q0===0&&q.q1===1),"la carta entra in collezione");
ok(q.got===1&&q.off===2,"una carta a banco: 1 acquistata, 2 ritirate");
ok(q.rc&&q.rc.id===q.bought&&q.rc.k,"riepilogo con la carta e il suo album");
// secondo acquisto stesso banco: bloccato
const z=await p.evaluate(()=>{const f=mkFam().find(x=>x.b===0);const n0=Object.keys(mkSt().b).length;mkBuy(0,0);return{same:mkSt().b[0]===f.L[2].id,n0}});
ok(z.same,"stesso banco: secondo acquisto rifiutato");
// pulsante dev + chiuso
const c=await p.evaluate(()=>{mkDs({f:0,s:0});const real=mkRome().wd===6;mkBuild();return{real,txt:document.querySelector('#mkp .mkst .mko').textContent}});
ok(c.real?c.txt==="Aperto":c.txt==="Chiuso","stato dal calendario: "+c.txt);
await p.screenshot({path:'/tmp/mk2.png'});
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
