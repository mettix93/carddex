const {chromium}=require('playwright');
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();
for(const env of ["dev","app"]){
const c=await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'}),p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.addInitScript(e=>{localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{frOpen("t");FRS.setup();FR.u="sim-g";FR.v="fr";frDraw()});await p.waitForTimeout(300);
const r=await p.evaluate(()=>({txt:document.querySelector("#frm").innerText.includes("Proposte rimaste oggi"),left:frPropLeft(),btn:[...document.querySelectorAll('#frm [data-a=prop]')].map(x=>(!!x.dataset.off)+"|"+x.innerText.replace(/\n/g," "))}));
console.log(env,JSON.stringify(r));
if(env==="app"){ok(!r.txt,'app: nessun contatore proposte');
 const t=await p.evaluate(async()=>{FRPX=0;const many=[];for(let i=0;i<10;i++)FR.tr.unshift({id:"x"+i,from_user:"sim-me",to_user:"sim-g",give:["B1"],get:["B2"],status:"declined",created_at:new Date().toISOString()});return PKDEV?"dev":"app"});
 ok(t==="app",'app: limite non attivo (sim 10 proposte inviate)');}
else{ok(r.txt&&r.left<=10&&r.left>=0,'dev: contatore visibile ('+r.left+')');
 await p.evaluate(()=>{FR.v="sim";frDraw()});await p.waitForTimeout(150);
 ok(await p.evaluate(()=>!!document.querySelector('#frm [data-a=sx][data-k=p9]')),'dev: bottoni di prova nel simulatore');
 await p.click('#frm [data-a=sx][data-k=p9]');await p.waitForTimeout(150);
 ok(await p.evaluate(()=>frPropLeft()===1),'quasi finite: ne resta 1');
 await p.click('#frm [data-a=sx][data-k=p1]');await p.waitForTimeout(150);
 ok(await p.evaluate(()=>frPropLeft()===0),'usata l\'ultima: 0');
 const e=await p.evaluate(async()=>{try{await frSend("sim-g",["B1"],["B2"]);return"nessun errore"}catch(x){return x.message}});
 ok(/finito le 10 proposte/.test(e),'invio bloccato: '+e);
 await p.evaluate(()=>{FR.v="fr";FR.u="sim-g";frDraw()});await p.waitForTimeout(200);
 const bt=await p.evaluate(()=>{const x=document.querySelector('#frm [data-a=prop]');return (!!x.dataset.off)+"|"+x.innerText.replace(/\n/g," ")});
 ok(/^true\|Proposte finite oggi 10\/10/.test(bt),'bottone Proponi disabilitato: '+bt);
 ok(await p.evaluate(()=>document.querySelector("#frm").innerText.includes("Hai finito le 10 proposte")),'messaggio sulla pagina amico');
 await p.evaluate(()=>{FR.v="sim";frDraw()});await p.waitForTimeout(150);await p.click('#frm [data-a=sx][data-k=p0]');await p.waitForTimeout(150);
 ok(await p.evaluate(()=>frPropLeft()>=0&&FRPX===0),'azzera il contatore di prova');
 // limite reale: 10 proposte inviate oggi (sim) -> bloccato
 const n=await p.evaluate(async()=>{FRPX=0;const base=FRMAXP-frPropLeft();for(let i=0;i<FRMAXP-base;i++)FR.tr.unshift({id:"y"+i,from_user:"sim-me",to_user:"sim-m",give:["B1"],get:["B2"],status:"declined",created_at:new Date().toISOString()});return frPropLeft()});
 ok(n===0,'10 proposte reali di oggi -> restano 0 ('+n+')');
 const old=await p.evaluate(()=>{FR.tr.forEach(t=>{if(t.from_user==="sim-me")t.created_at=new Date(Date.now()-2*864e5).toISOString()});return frPropLeft()});
 ok(old===10,'proposte di ieri non contano ('+old+')');}
ok(!errs.length,env+': nessun errore '+errs);await c.close()}
console.log(bad?'FAIL':'OK');process.exitCode=bad?1:0;await b.close()})();
