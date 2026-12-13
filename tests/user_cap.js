const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();
for(const env of ["app","dev"]){const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.addInitScript(e=>{localStorage.setItem('carddex_env',e);localStorage.setItem('cd_info_fr','1')},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{frOpen("t");FRS.setup();FR.u="sim-g";FR.v="fr";frDraw()});await p.waitForTimeout(300);
const st=()=>p.evaluate(()=>{const x=document.querySelector('#frm [data-a=prop]');return{off:x.dataset.off||"",t:x.textContent.trim(),pl:frPairLeft("sim-g"),q:typeof frQLeft==="function"?frQLeft():-1,mx:frMx("sim-g")}});
const act=async k=>{await p.evaluate(k=>FRS.act(k),k);await p.waitForTimeout(150)};
const redraw=u=>p.evaluate(u=>{FR.u=u;FR.v="fr";frDraw()},"sim-g").then(()=>p.waitForTimeout(150));
let r=await st();
if(env==="app"){ok(r.pl===10&&!r.off,'app: limite coppia 10 invariato ('+r.pl+')');ok(!/\/5/.test(r.t),'app: nessun tetto proposte: '+r.t);}
else{
 ok(r.pl===5&&r.mx===4&&!r.off&&r.t==="Proponi uno scambio",'dev: coppia 5, proposte 1/5 (una di prova a Marco): '+r.t+' mx '+r.mx);
 await act("u4");r=await st();ok(r.q===1&&r.mx===1&&!r.off&&r.t==="Proponi uno scambio",'dev: ne resta 1 carta proposta ('+r.q+') '+r.t);
 let e=await p.evaluate(async()=>{try{await frSend("sim-g",["a","b"],["c","d"]);return"ok"}catch(x){return x.message}});
 ok(/Oggi puoi proporre al massimo 1 carta/.test(e),'dev: invio di 2 con 1 rimasta rifiutato: '+e);
 await act("u1");r=await st();ok(r.t==="Proponi uno scambio"&&r.off==="Hai già proposto 5 carte oggi\nriprova domani",'dev: tetto proposte -> "'+r.t+'" | '+JSON.stringify(r.off));
 let m=await p.evaluate(()=>{let m="";toast=x=>{m=x};document.querySelector('#frm [data-a=prop]').click();return m});ok(m==="Hai già proposto 5 carte oggi\nriprova domani",'dev: tocco -> toast uguale');
 // accettare non e limitato dal mio tetto proposte
 await p.evaluate(()=>{FR.tr=FR.tr.filter(t=>t.status!=="pending");const q=FRS.mk("sim-g","sim-me",2,"pending");FR.ex.add(q.id)});await redraw();
 let a=await p.evaluate(()=>{const x=document.querySelector('#frm [data-a=acc]');return{off:x.dataset.off||""}});ok(!a.off,'dev: tetto proposte finito ma Accetta resta attivo');
 await act("u0");
 await act("g5");r=await st();ok(r.t==="Proponi uno scambio"&&r.off==="Con Giulia hai già scambiato 5 carte oggi\nriprova domani",'dev: tetto con Giulia -> "'+r.t+'" | '+JSON.stringify(r.off));
 a=await p.evaluate(()=>{const x=document.querySelector('#frm [data-a=acc]');let m="";toast=y=>{m=y};x.click();return{off:x.dataset.off||"",op:x.style.opacity,m,st:FR.tr.find(y=>y.to_user==="sim-me").status}});
 ok(a.off===a.m&&/Con Giulia hai già scambiato 5 carte oggi\nriprova domani/.test(a.off)&&a.op==="0.4"&&a.st==="pending",'dev: Accetta spento con Giulia piena, stesso toast: '+JSON.stringify(a.off));
 await redraw();
 await p.evaluate(()=>{FR.u="sim-m";FR.v="fr";frDraw()});await p.waitForTimeout(150);
 r=await p.evaluate(()=>({off:document.querySelector('#frm [data-a=prop]').dataset.off||"",l:frPairLeft("sim-m")}));ok(!r.off&&r.l===5,'dev: Marco non influenzato ('+r.l+')');
 await act("g0");await act("g3");await redraw();r=await st();
 const cap=await p.evaluate(()=>[...document.querySelectorAll('#frm .frlm b')].map(x=>x.textContent+(x.classList.contains("full")?"*":"")).join(" "));ok(r.pl===2&&cap==="0/5 3/5",'dev: riga Proposte totali / Scambi con Giulia -> '+cap);
 a=await p.evaluate(()=>{const x=document.querySelector('#frm [data-a=acc]');return{off:x.dataset.off||""}});ok(!a.off,'dev: proposta da 2 con 2 rimaste: Accetta attivo');
 // la proposta da 2 entra ancora (2<=2): accetto e conta
 await p.evaluate(()=>{FR.tr=FR.tr.filter(t=>t.status!=="pending");const q=FRS.mk("sim-g","sim-me",3,"pending");FR.ex.add(q.id)});await redraw();
 a=await p.evaluate(()=>{const x=document.querySelector('#frm [data-a=acc]');return x.dataset.off||""});ok(/supera/.test(a),'dev: proposta da 3 con 2 rimaste -> spento');
 await act("g0");await redraw();
 m=await p.evaluate(async()=>{const t=FR.tr.find(x=>x.status==="pending"&&x.to_user==="sim-me");await frAccept(t);return t.status+"|"+frPairLeft("sim-g")});ok(m==="accepted|2",'dev: accettato -> restano 2 con Giulia: '+m);
 // proposte non rimborsate: rifiutata conta ancora
 await p.evaluate(()=>{FR.tr=[];FRPX=0;const t=FRS.mk("sim-me","sim-g",3,"pending");t.status="declined"});
 ok(await p.evaluate(()=>frQUsed())===3,'dev: proposta rifiutata non rimborsata (3)');
}
ok(!errs.length,env+': nessun errore '+errs);await p.close()}
console.log(bad?'FAIL':'OK');process.exitCode=bad?1:0;await b.close()})();
