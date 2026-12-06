// banner "N nuovi messaggi in chat" quando si rientra con messaggi non letti; tap -> apre la chat
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const mk=(n,from)=>p.evaluate(({n,from})=>{FRS.setup();FR.md="a";FR.v="home";frEl().hidden=false;chSeed();const base=FRS.chat.reduce((a,m)=>Math.max(a,m.id),0);chSeenSet(base);FR.bnId=0;
 for(let i=1;i<=n;i++)FRS.chat.push({id:base+i,user_id:"sim-g",name:"Giulia",body:"Ciao numero "+i,created_at:new Date().toISOString()});return base},{n,from});
// 3 messaggi non letti, utente fuori dalla chat
await mk(3);await p.evaluate(()=>{FR.v="home";frDraw();return chPoll()});await p.waitForTimeout(500);
ok(await p.evaluate(()=>{const e=document.getElementById('chbn');return !!e&&e.classList.contains('on')&&/3 nuovi messaggi in chat/.test(e.textContent)}),'banner: 3 nuovi messaggi in chat');
await p.screenshot({path:'/tmp/bn3.png'});
// stesso messaggio: non ripete
await p.evaluate(()=>{document.getElementById('chbn').classList.remove('on');return chPoll()});await p.waitForTimeout(300);
ok(await p.evaluate(()=>!document.getElementById('chbn').classList.contains('on')),'non si ripete per gli stessi messaggi');
// tap apre la chat
await p.evaluate(()=>{document.getElementById('chbn').classList.add('on')});await p.click('#chbn');await p.waitForTimeout(900);
ok(await p.evaluate(()=>FR.v==="ch"&&!!document.querySelector('#chl')),'tap sul banner: apre la chat');
ok(await p.evaluate(()=>!document.getElementById('chbn').classList.contains('on')),'banner chiuso dopo apertura');
// 1 solo messaggio: mostra mittente e testo
await mk(1);await p.evaluate(()=>{FR.v="home";frDraw();return chPoll()});await p.waitForTimeout(500);
ok(await p.evaluate(()=>/Giulia: Ciao numero 1/.test(document.getElementById('chbn').textContent)),'1 messaggio: nome e testo');
// nessun non letto: niente banner
await mk(0);await p.evaluate(()=>{document.getElementById('chbn')&&document.getElementById('chbn').classList.remove('on');FR.v="home";frDraw();return chPoll()});await p.waitForTimeout(300);
ok(await p.evaluate(()=>!document.getElementById('chbn')||!document.getElementById('chbn').classList.contains('on')),'0 non letti: nessun banner');
// chiudi con la x
await mk(2);await p.evaluate(()=>{FR.v="home";frDraw();return chPoll()});await p.waitForTimeout(500);
await p.click('#chbn .chbx');await p.waitForTimeout(400);
ok(await p.evaluate(()=>!document.getElementById('chbn').classList.contains('on')&&FR.v!=="ch"),'x: chiude senza aprire la chat');
// chiudi scorrendo verso l'alto
await mk(2);await p.evaluate(()=>{FR.v="home";frDraw();return chPoll()});await p.waitForTimeout(500);
const r=await p.evaluate(()=>{const q=document.getElementById('chbn').getBoundingClientRect();return {x:q.left+q.width/2-30,y:q.top+q.height/2}});
await p.mouse.move(r.x,r.y);await p.mouse.down();await p.mouse.move(r.x,r.y-20,{steps:4});await p.mouse.move(r.x,r.y-60,{steps:4});await p.mouse.up();await p.waitForTimeout(500);
ok(await p.evaluate(()=>!document.getElementById('chbn').classList.contains('on')&&FR.v!=="ch"),'swipe su: chiude senza aprire la chat');
await b.close();process.exit(bad)})();
