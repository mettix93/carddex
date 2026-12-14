// v811 (DEV): Pop Pack raggiungibili anche a 0; popup dedicato al tocco. In App resta il vecchio comportamento
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{const o=pkSt();o.pp=0;pkSv(o);cvOpen()});await p.waitForTimeout(500);
await p.evaluate(()=>{document.getElementById('cvpp').click()});await p.waitForTimeout(900);
const r=await p.evaluate(()=>({pop:!!PKPOP,none:document.getElementById('pkp').classList.contains('none'),txt:(document.querySelector('#pkp .pkpt')||{}).textContent}));
console.log(env,JSON.stringify(r));
if(env==='dev'){ok(r.pop&&r.none,'entro nei Pop Pack anche a 0, carosello spento');ok(/Nessun Pop Pack/.test(r.txt),'testo: '+r.txt);
 await p.evaluate(()=>pkSelect(0));await p.waitForTimeout(400);
 const t=await p.evaluate(()=>{const e=document.getElementById('trm');return e&&!e.hidden?e.innerText:''});ok(/Non hai Pop Pack da aprire/.test(t)&&/Ottienili convertendo i Pokédollari/.test(t),'popup dedicato: '+t.replace(/\n/g,' | '));
 ok(await p.evaluate(()=>!document.getElementById('bks')||document.getElementById('bks').hidden),'non si apre il popup bustine normale');
 await p.evaluate(()=>{[...document.querySelectorAll('#trm .trbtn')].find(x=>/PokéBank/.test(x.textContent)).click()});await p.waitForTimeout(500);const q=await p.evaluate(()=>[!document.getElementById('cvs').hidden,PKPOP]);ok(q[0]&&q[1]===0,'vai alla PokéBank: PokéBank già aperta subito, Pop Pack chiuso dietro');}
else ok(!r.pop,'App: nessun ingresso senza Pop Pack');
ok(!er.length,env+': nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
