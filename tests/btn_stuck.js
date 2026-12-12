const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();
for(const env of ["app","dev"]){const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.addInitScript(e=>{localStorage.setItem('carddex_env',e);localStorage.setItem('cd_info_fr','1')},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{frOpen("t");FRS.setup();FR.u="sim-g";FR.gv={};FR.gt={};FR.tab="give";FR.v="pr";frDraw()});await p.waitForTimeout(300);
// forzo un errore all'invio: nessuna carta -> frSend lancia "Le rarità non coincidono"; tengo il bottone attivo
const r=await p.evaluate(async()=>{const e=$("#frm");const btn=document.createElement("button");btn.dataset.a="send";btn.className="frb2 p";btn.textContent="x";e.appendChild(btn);btn.click();await new Promise(r=>setTimeout(r,300));return{dis:btn.disabled,conn:btn.isConnected}});
ok(!r.conn||!r.dis,env+': dopo un invio fallito il bottone non resta spento ('+JSON.stringify(r)+')');
ok(!errs.length,env+': nessun errore '+errs);await p.close()}
console.log(bad?'FAIL':'OK');process.exitCode=bad?1:0;await b.close()})();
