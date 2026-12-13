const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();
for(const env of ["app","dev"]){const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.addInitScript(e=>{localStorage.setItem('carddex_env',e);localStorage.setItem('cd_info_fr','1')},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{frOpen("t");FRS.setup();FR.u="sim-g";FR.v="fr";frDraw()});await p.waitForTimeout(300);
const st=()=>p.evaluate(()=>{const x=document.querySelector('#frm [data-a=prop]');return{off:x.dataset.off||"",t:x.textContent.trim(),left:frPairLeft("sim-g"),me:typeof frMeUsed==="function"?frMeUsed():-1,mx:frMx("sim-g")}});
const act=async k=>{await p.evaluate(k=>FRS.act(k),k);await p.waitForTimeout(150)};
let r=await st();
if(env==="app"){ok(r.left===10&&!r.off,'app: limite coppia 10 invariato ('+r.left+')');ok(!/\/5/.test(r.t),'app: nessun contatore 5');}
else{
 ok(r.left===5&&!r.off,'dev: 5 carte disponibili, tasto attivo ('+r.left+') '+r.t);ok(/0\/5/.test(r.t),'dev: tasto mostra 0/5: '+r.t);
 await act("u4");r=await st();ok(r.left===1&&r.mx===1&&!r.off,'dev: 4 usate -> ne resta 1 ('+r.left+')');
 // invio con 2 carte -> errore
 let e=await p.evaluate(async()=>{try{const g=Object.keys(FR.gv).length?0:0;await frSend("sim-g",["a","b"],["c","d"]);return"ok"}catch(x){return x.message}});
 ok(/al massimo 1 carta/.test(e)||/Oggi puoi scambiare/.test(e),'dev: invio di 2 carte con 1 rimasta rifiutato: '+e);
 await act("u1");r=await st();ok(r.left===0&&/Hai già scambiato 5 carte oggi\nriprova domani/.test(r.off)&&/Limite raggiunto 5\/5/.test(r.t),'dev: finite -> tasto spento: '+r.off);
 let m=await p.evaluate(()=>{let m="";toast=x=>{m=x};document.querySelector('#frm [data-a=prop]').click();return m});ok(/Hai già scambiato 5/.test(m),'dev: tocco -> toast: '+m);
 await act("u0");await act("g5");{await p.evaluate(()=>{FR.tr=FR.tr.filter(t=>t.status!=="pending");const q=FRS.mk("sim-g","sim-me",2,"pending");FR.ex.add(q.id);FR.v="fr";frDraw()});await p.waitForTimeout(150);const a=await p.evaluate(()=>{const x=document.querySelector('#frm [data-a=acc]');let m="";toast=y=>{m=y};x.click();return{off:x.dataset.off||"",op:x.style.opacity,m,st:FR.tr.find(y=>y.status==="pending"||y.status==="accepted").status}});ok(/Giulia oggi ha finito gli scambi\nriprova domani/.test(a.off)&&a.op==="0.4"&&a.m===a.off&&a.st==="pending",'dev: Accetta spento se Giulia ha finito, stesso toast: '+JSON.stringify(a))}r=await st();ok(r.left===0&&/Giulia oggi ha finito gli scambi/.test(r.off),'dev: Giulia finita -> '+r.off);
 await p.evaluate(()=>{FR.u="sim-m";FR.v="fr";frDraw()});await p.waitForTimeout(150);
 r=await p.evaluate(()=>({off:document.querySelector('#frm [data-a=prop]').dataset.off||"",l:frPairLeft("sim-m")}));ok(!r.off&&r.l===5,'dev: Marco non influenzato ('+r.l+')');
 await act("g0");await act("g3");await p.evaluate(()=>{FR.u="sim-g";FR.v="fr";frDraw()});await p.waitForTimeout(150);
 r=await p.evaluate(()=>({t:document.body.innerText.match(/Giulia oggi può scambiare ancora \d+ cart[ae]/)?.[0]||"",l:frPairLeft("sim-g")}));ok(r.l===2&&/ancora 2 carte/.test(r.t),'dev: Giulia ne ha 2 -> '+r.t);
 // accettazione: Giulia propone 3 carte, io ne ho 4 usate -> bloccato
 await act("g0");await act("u4");await p.evaluate(()=>{FR.tr=FR.tr.filter(t=>t.status!=="pending");FRS.mk("sim-g","sim-me",3,"pending")});
 m=await p.evaluate(async()=>{let m="";toast=x=>{m=x};const t=FR.tr.find(x=>x.status==="pending"&&x.to_user==="sim-me");await frAccept(t);return m+"|"+t.status});
 ok(/supera le carte che restano/.test(m)&&/pending$/.test(m),'dev: accetta 3 con 1 rimasta -> bloccato: '+m);
 await act("u0");await act("g3");
 m=await p.evaluate(async()=>{let m="";toast=x=>{m=x};const t=FR.tr.find(x=>x.status==="pending"&&x.to_user==="sim-me");await frAccept(t);return m+"|"+t.status});
 ok(/supera le carte che restano/.test(m),'dev: Giulia ha 2 rimaste, scambio da 3 -> bloccato: '+m);
 await act("g0");
 m=await p.evaluate(async()=>{const t=FR.tr.find(x=>x.status==="pending"&&x.to_user==="sim-me");await frAccept(t);return t.status+"|"+frMeUsed()});
 ok(/^accepted\|3$/.test(m),'dev: accettato con spazio -> conta 3 carte per me: '+m);
}
ok(!errs.length,env+': nessun errore '+errs);await p.close()}
console.log(bad?'FAIL':'OK');process.exitCode=bad?1:0;await b.close()})();
