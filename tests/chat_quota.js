const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(2000);
await p.evaluate(()=>{FRS.setup();FR.md="a";FR.v="home";frEl().hidden=false;chSeed();chOpen()});await p.waitForTimeout(900);
await p.evaluate(()=>{chBack("B58")});await p.waitForTimeout(1200);
const item=async i=>{await p.evaluate(()=>{document.getElementById('sh').hidden=true;chMenu()});await p.waitForTimeout(500);await p.evaluate(i=>document.querySelectorAll('#sh .sb button')[i].click(),i);await p.waitForTimeout(500)};
// quota libera: Offri apre il selettore
await item(1);ok(await p.evaluate(()=>FR.v==='cp'),'quota libera: Offri apre il selettore');
await p.evaluate(()=>{FR.v="ch";frDraw()});await p.waitForTimeout(400);
// quota esaurita
await p.evaluate(()=>{FRPX=FRMAXU;FR.v="ch";frDraw()});await p.waitForTimeout(400);
for(const [i,n] of [[0,'Cerca'],[1,'Offri']]){await item(i);
 ok(await p.evaluate(()=>FR.v==='ch'&&!BCK),n+': bloccata a quota esaurita');
 ok(await p.evaluate(()=>/già proposto 5 carte/.test((document.getElementById('tst')||{}).textContent||'')),n+': messaggio limite');}
// Esibisci resta libera
await item(2);ok(await p.evaluate(()=>!!BCK&&!BCK.cerco),'Esibisci resta libera');
ok(!errs.length,'nessun errore '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
