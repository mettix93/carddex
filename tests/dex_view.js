// v705: Pokedex, tasto Vista (3 / 5 colonne) prima del filtro
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13'],serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','app')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>goTab('d'));await p.waitForTimeout(1200);
const cols=()=>p.evaluate(()=>getComputedStyle(document.querySelector('#set .dxg')).gridTemplateColumns.split(' ').length);
const vis=id=>p.evaluate(i=>{const e=document.getElementById(i),r=e.getBoundingClientRect();return getComputedStyle(e).display!=='none'&&r.width>20},id);
ok(await vis('vg'),'tasto Vista visibile nel Pokédex');
ok(await p.evaluate(()=>document.getElementById('vg').getBoundingClientRect().x<document.getElementById('ft').getBoundingClientRect().x),'Vista è prima del filtro');
ok(await cols()===3,'default 3 colonne');
await p.click('#vg');await p.waitForTimeout(400);
ok(await p.evaluate(()=>/3 colonne/.test(document.body.innerText)&&/5 colonne/.test(document.body.innerText)),'menu Vista con 3 e 5 colonne');
await p.screenshot({path:'/tmp/dv_menu.png'});
await p.evaluate(()=>{const t=[...document.querySelectorAll('button,.row,div')].filter(x=>x.children.length===0&&/^5 colonne$/.test(x.textContent.trim()));t[t.length-1].click()});await p.waitForTimeout(600);
ok(await cols()===5,'5 colonne');
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('#set .dxn')).display==='none'),'a 5 colonne il nome è nascosto, resta il numero');
ok(await p.evaluate(()=>localStorage.getItem('carddex_dxv')==='5'&&document.getElementById('vg').classList.contains('on')),'scelta salvata, tasto evidenziato');
await p.screenshot({path:'/tmp/dv5.png'});
await p.reload();await p.waitForTimeout(1500);await p.evaluate(()=>goTab('d'));await p.waitForTimeout(1200);
ok(await cols()===5,'dopo riavvio resta a 5');
await p.evaluate(()=>goTab('c'));await p.waitForTimeout(600);
ok(!(await vis('vg')),'fuori dal Pokédex il tasto non c\'è');
ok(!errs.length,'nessun errore JS '+errs.join('|'));
await b.close();srv.close();process.exit(bad)})()
