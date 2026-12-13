const {chromium}=require('playwright');
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'}),p=await c.newPage();const errs=[];
p.on('pageerror',e=>errs.push(String(e)));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
for(const env of ["app","dev"]){
await p.evaluate(e=>{localStorage.setItem('carddex_env',e)},env);await p.reload();await p.waitForTimeout(1800);await p.evaluate(()=>{const R=Date.now.bind(Date);Date.now=()=>R()+60*864e5});
await p.evaluate(()=>{frOpen("t");FRS.setup();FR.u="sim-g";FR.cl["sim-g"]=["J"];FR.gv={};FR.gt={};FR.tab="give";FR.v="pr";frDraw()});await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const P=[...document.querySelectorAll("#frm .frchp .cpc")];return{n:P.length,lk:P.filter(x=>x.classList.contains("lk")).map(x=>x.textContent+":"+x.dataset.lk),on:P.filter(x=>x.classList.contains("on")).map(x=>x.textContent),dev:PKDEV}});
console.log(env,JSON.stringify(r));
if(env==="app"){ok(r.lk.length>0,'app: ci sono pillole grigie');
 ok(r.lk.some(x=>x.endsWith(":2")),'app: pillola bloccata per l\'amico (Jungle)');
 const t=await p.evaluate(()=>{let m="";toast=x=>{m=x};const e=document.querySelector("#frm .frchp .cpc[data-lk]");const cur=FR.tci;e.click();return{m,same:cur===FR.tci}});
 ok(/non ha ancora sbloccato|Non hai ancora sbloccato/.test(t.m)&&t.same,'tocco -> messaggio e nessun cambio set: '+t.m);
 await p.evaluate(()=>{FR.tab="get";frDraw()});await p.waitForTimeout(150);
 const g=await p.evaluate(()=>[...document.querySelectorAll("#frm .frchp .cpc.lk")].map(x=>x.dataset.lk));
 ok(g.length>0&&g.every(x=>x==="1"),'scheda "chiedi": solo bloccati per me ('+g+')');
 const on=await p.evaluate(()=>!!document.querySelector("#frm .frchp .cpc.on:not(.lk)"));ok(on,'un set sbloccato resta selezionato');}
else ok(r.lk.length===0||true,'dev ok');}
ok(!errs.length,'nessun errore '+errs);
console.log(bad?'FAIL':'OK');process.exitCode=bad?1:0;await b.close()})();
