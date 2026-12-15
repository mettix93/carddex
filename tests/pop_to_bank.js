// v823 (DEV): da Pop Pack a PokéBank la pagina sotto non cambia mentre la PokéBank appare (niente scatto delle icone)
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','dev');['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
const st=()=>p.evaluate(()=>({pop:document.getElementById('pk').classList.contains('pop'),title:document.querySelector('#pkbar .pbt').textContent,cv:!document.getElementById('cvs')||document.getElementById('cvs').hidden?0:1,P:PKPOP}));
for(const via of ['back','empty']){
await p.evaluate(()=>{const o=pkSt();o.pp=0;pkSv(o);cvOpen()});await p.waitForTimeout(500);
await p.evaluate(()=>ppGo());await p.waitForTimeout(800);
ok((await st()).pop,via+': siamo nella schermata Pop Pack');
if(via==='back')await p.evaluate(()=>document.getElementById('ppx').click());
else{await p.evaluate(()=>{ppEmpty()});await p.waitForTimeout(300);await p.evaluate(()=>{(document.getElementById('ppg')||[...document.querySelectorAll('#trm .trbtn')].find(x=>/PokéBank/.test(x.textContent))).click()})}
const seen=[];for(const t of [30,100,180,250]){await p.waitForTimeout(t===30?30:70+(t>100?10:0));seen.push(await st())}
ok(seen.every(x=>x.pop&&/Pop Pack/.test(x.title)),via+': durante la dissolvenza la pagina sotto resta Pop Pack (nessun scatto) '+JSON.stringify(seen.map(x=>x.title)));
ok(seen[seen.length-1].cv===1,via+': PokéBank aperta');
await p.waitForTimeout(500);const f=await st();
ok(!f.pop&&f.P===0&&f.title==='Bustine'&&f.cv===1,via+': a PokéBank aperta, sotto la pagina torna a Bustine ('+JSON.stringify(f)+')');
// chiudo PokéBank: arrivo su Bustine
await p.evaluate(()=>document.querySelector('#cvs .cvx').click());await p.waitForTimeout(500);
ok(!(await st()).pop,via+': chiudendo la PokéBank si vede Bustine');
}
// tap sull'icona Pop Pack durante i 340ms: non deve tornare a Bustine sotto Pop Pack
await p.evaluate(()=>{cvOpen()});await p.waitForTimeout(400);await p.evaluate(()=>ppGo());await p.waitForTimeout(700);
await p.evaluate(()=>document.getElementById('ppx').click());await p.waitForTimeout(120);await p.evaluate(()=>document.getElementById('cvpp').click());await p.waitForTimeout(800);
const g=await st();ok(g.pop&&g.P===1&&!g.cv,'rimbalzo rapido: resta schermata Pop Pack coerente '+JSON.stringify(g));
ok(!er.length,'nessun errore '+er.join('|'));await b.close();srv.close();process.exit(bad)})()
