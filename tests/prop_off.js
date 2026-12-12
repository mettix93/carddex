const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();
for(const env of ["app","dev"]){const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.addInitScript(e=>{localStorage.setItem('carddex_env',e);localStorage.setItem('cd_info_fr','1')},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{frOpen("t");FRS.setup();FR.u="sim-g";FR.v="fr";frDraw()});await p.waitForTimeout(300);
let r=await p.evaluate(()=>{const x=document.querySelector('#frm [data-a=prop]');return{off:x.dataset.off||"",dis:x.disabled}});
ok(!r.off&&!r.dis,env+': con doppie il tasto è attivo');
// nessuna doppia da offrire: tutte riservate
await p.evaluate(()=>{FR.co["sim-g"]={};frDraw()});await p.waitForTimeout(150);
r=await p.evaluate(()=>{let m="";toast=x=>{m=x};const x=document.querySelector('#frm [data-a=prop]');x.click();return{off:x.dataset.off||"",dis:x.disabled,m,view:FR.v}});
ok(/servono doppie da entrambe/.test(r.m)&&r.view==="fr"&&!r.dis,env+': tap sul tasto spento -> messaggio doppie: '+r.m);
ok(!errs.length,env+': nessun errore '+errs);await p.close()}
console.log(bad?'FAIL':'OK');process.exitCode=bad?1:0;await b.close()})();
