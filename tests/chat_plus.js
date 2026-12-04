const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(2000);
await p.evaluate(()=>{FRS.setup();FR.md="a";FR.v="home";frEl().hidden=false;chSeed();chOpen()});await p.waitForTimeout(900);
await p.evaluate(()=>{chBack("B58")});await p.waitForTimeout(1200);
const plus=()=>p.evaluate(()=>{const r=document.querySelector('#frm .chp').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});
// senza tastiera: foglio in basso
let c=await plus();await p.mouse.click(...c);await p.waitForTimeout(700);
ok(await p.evaluate(()=>getComputedStyle(document.getElementById('sh')).display!=='none'&&!document.querySelector('.chpop')),'senza tastiera: foglio in basso');
await p.evaluate(()=>{document.getElementById('sh').hidden=true});await p.waitForTimeout(900);
// con tastiera: menu dentro la chat, campo ancora a fuoco
await p.evaluate(()=>document.getElementById('chin').focus());await p.waitForTimeout(300);
c=await plus();await p.mouse.click(...c);await p.waitForTimeout(500);
ok(await p.evaluate(()=>{const s=document.getElementById('sh');return !s.hidden&&s.querySelectorAll('.sb button').length===3&&/Allega una carta/.test(s.textContent)}),'con tastiera: stesso foglio "Allega una carta" con 3 voci');
ok(await p.evaluate(()=>document.activeElement.id==='chin'),'il campo resta a fuoco');
ok(await p.evaluate(()=>{const c=document.querySelector('#sh .sbc').getBoundingClientRect(),v=window.visualViewport,d=document.querySelector('#frm .chdk').getBoundingClientRect(),kb=innerHeight-v.height-v.offsetTop;return Math.abs((innerHeight-kb-8)-c.bottom)<=2&&c.bottom>d.top-1}),'il foglio arriva fino alla tastiera e copre la barra di scrittura');
await p.mouse.click(200,100);await p.waitForTimeout(500);
ok(await p.evaluate(()=>document.getElementById('sh').hidden),'tocco fuori: il foglio si chiude');
await p.evaluate(()=>document.getElementById('chin').focus());await p.waitForTimeout(300);c=await plus();await p.mouse.click(...c);await p.waitForTimeout(600);
await p.evaluate(()=>document.querySelectorAll('#sh .sb button')[0].click());await p.waitForTimeout(500);
ok(await p.evaluate(()=>FR.v==='cp'),'voce scelta: si apre il selettore carte');
ok(!errs.length,'nessun errore '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
