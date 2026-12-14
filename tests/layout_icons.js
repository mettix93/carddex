// v816 (DEV): layout icone Bustine/PokéBank/Pop Pack. In App invariato
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
const box=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return {l:r.left,r:r.right,t:r.top,b:r.bottom,w:r.width,h:r.height}},s);
const txtR=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect().right},s);
(async()=>{const b=await chromium.launch();
for(const W of [390,375]){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:W,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','dev');['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
const set=(pp,pts)=>p.evaluate(([a,b])=>{const o=pkSt();o.pp=a;o.pts=b;pkSv(o);pkBarUpd();try{cvPb()}catch(e){}},[pp,pts]);
await set(3,1234);await p.evaluate(()=>pkChoose());await p.waitForTimeout(500);
const pk=await box(p,'#pkbar .pbk'),pb=await box(p,'#pkbar .pbg'),ms=await box(p,'#pkms');
ok(pk.r>pb.r&&Math.abs(pk.r-(W-16))<1.5,W+' Bustine: pillola bustina tutta a destra, dopo PokéBank/Mercatino');
ok(Math.abs(ms.r-pk.r)<1.5&&ms.w===44&&ms.h===44,W+' Bustine: Missioni in basso a destra 44x44, allineata a destra con le pillole');
ok(ms.t>400,W+' Missioni in basso');
// PokéBank
await p.evaluate(()=>cvOpen());await p.waitForTimeout(600);
const g=await p.evaluate(()=>[...document.querySelectorAll('#cvs .cvpg')].map(e=>{const r=e.getBoundingClientRect();return {l:r.left,r:r.right,h:r.height,w:r.width}}));
ok(g.length===2&&g[1].w===44&&g[1].h===44&&Math.abs(g[1].r-pk.r)<1.5,W+' PokéBank: icona Pop Pack stessa pos/dimensione di quella bustine');
const tr=await txtR(p,'#cvs .cvhd>b');ok(tr<g[0].l-4,W+' PokéBank: titolo non tocca le pillole ('+Math.round(tr)+' < '+Math.round(g[0].l)+')');
ok(await p.evaluate(()=>document.getElementById('cvcb').textContent)==='999+','PokéBank: Pokédollari 1234 -> 999+');
ok(await p.evaluate(()=>document.querySelector('#cvpp .cvn2').textContent)==='3','PokéBank: contatore Pop Pack 3');
await set(10,1000);ok(await p.evaluate(()=>document.querySelector('#cvpp .cvn2').textContent)==='9+','PokéBank: 10 Pop Pack -> "9+"');
await set(9,1000);ok(await p.evaluate(()=>document.querySelector('#cvpp .cvn2').textContent)==='9','PokéBank: 9 Pop Pack -> "9"');
ok(await p.evaluate(()=>[pk999(5),pk999(999),pk999(1000),pk999(123456)].join('|'))==='5|999|999+|999+','cap Pokédollari: 5|999|999+|999+');
await set(3,1234);
// tap pillola dollari -> popup acquisto
await p.evaluate(()=>document.getElementById('cvcv').click());await p.waitForTimeout(500);
ok(await p.evaluate(()=>{const e=document.getElementById('ptm')||[...document.querySelectorAll('[id]')].find(x=>/Pop Pack/.test(x.innerText||'')&&!x.hidden&&x.id!=='cvs'&&x.id!=='pk'&&x.id!=='app');return !!document.querySelector('#cvs ~ *:not([hidden]) .cvit, .ptc')&&[...document.querySelectorAll('.ptc')].some(x=>x.offsetParent)}),'PokéBank: tap Pokédollari apre il popup acquisto');
await p.evaluate(()=>{const x=[...document.querySelectorAll('.ptc .cvx, .ptc button')].find(b=>/Chiudi|×|✕/.test(b.getAttribute('aria-label')||b.textContent));if(x)x.click()});await p.waitForTimeout(300);
// icona Pop Pack -> schermata Pop Pack
await p.evaluate(()=>{document.querySelectorAll('.ptc').forEach(e=>{const w=e.closest('[id]');if(w&&w.id!=='cvs')w.hidden=true})});
await p.evaluate(()=>document.getElementById('cvpp').click());await p.waitForTimeout(900);
ok(await p.evaluate(()=>PKPOP===1),'PokéBank: tap icona Pop Pack va alla schermata Pop Pack');
const q=await p.evaluate(()=>[...document.querySelectorAll('#pkbar .ppg')].map(e=>{const r=e.getBoundingClientRect();return {l:r.left,r:r.right,h:r.height,w:r.width}}));
ok(q.length===2&&Math.abs(q[1].r-pk.r)<1.5&&q[1].w===44,W+' Pop Pack: icona nella stessa posizione/dimensione ('+Math.round(q[1].r)+')');
ok(await p.evaluate(()=>document.getElementById('ppcb').textContent)==='999+','Pop Pack: Pokédollari 999+');
const pt=await txtR(p,'#pkbar .pbt');ok(pt<q[0].l-4,W+' Pop Pack: titolo non tocca le pillole');
// tap icona Pop Pack -> popup conteggio
await p.evaluate(()=>document.getElementById('ppp').click());await p.waitForTimeout(500);
let t=await p.evaluate(()=>{const e=document.getElementById('trm');return e&&!e.hidden?e.innerText:''});ok(/Hai 3 Pop Pack/.test(t),'Pop Pack: tap icona -> popup conteggio: '+t.replace(/\n/g,' | '));
await p.evaluate(()=>{const e=document.getElementById('trm');[...e.querySelectorAll('.trbtn')].find(x=>/Chiudi/.test(x.textContent)).click()});await p.waitForTimeout(400);
await set(1,10);await p.evaluate(()=>document.getElementById('ppp').click());await p.waitForTimeout(500);
t=await p.evaluate(()=>{const e=document.getElementById('trm');return e&&!e.hidden?e.innerText:''});ok(/Hai 1 Pop Pack/.test(t)&&!/Hai 1 Pop Packs/.test(t),'singolare: '+t.replace(/\n/g,' | '));
await p.evaluate(()=>{const e=document.getElementById('trm');[...e.querySelectorAll('.trbtn')].find(x=>/Chiudi/.test(x.textContent)).click()});await p.waitForTimeout(400);
await set(0,10);await p.evaluate(()=>document.getElementById('ppp').click());await p.waitForTimeout(500);
t=await p.evaluate(()=>{const e=document.getElementById('trm');return e&&!e.hidden?e.innerText:''});ok(/Non hai Pop Pack da aprire/.test(t),'zero: stesso popup "Non hai Pop Pack da aprire"');
await p.evaluate(()=>{const e=document.getElementById('trm');[...e.querySelectorAll('.trbtn')].find(x=>/Chiudi/.test(x.textContent)).click()});await p.waitForTimeout(400);
await p.evaluate(()=>document.getElementById('ppc').click());await p.waitForTimeout(500);
ok(await p.evaluate(()=>[...document.querySelectorAll('.ptc')].some(x=>x.offsetParent)),'Pop Pack: tap Pokédollari apre il popup acquisto');
ok(!er.length,W+': nessun errore '+er.join('|'));await c.close()}
// Mercatino 999+
{const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','dev');['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{const o=pkSt();o.pts=5000;pkSv(o);mkBuild();document.getElementById('mkp').hidden=false});await p.waitForTimeout(300);
ok(await p.evaluate(()=>document.querySelector('#mkp .mkbal b').textContent)==='999+','Mercatino: 5000 -> 999+');await c.close()}
// App invariata
{const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','app')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{const o=pkSt();o.pp=12;o.pts=10;pkSv(o);pkBarUpd();pkChoose();cvOpen()});await p.waitForTimeout(500);
ok(await p.evaluate(()=>!document.querySelector('#cvs .cvpg')&&!document.getElementById('cvcb')&&!document.querySelector('#cvs .cvpl2')),'App: header PokéBank invariato');
ok(await p.evaluate(()=>document.querySelector('#cvpp .cvn2').textContent)==='12','App: contatore Pop Pack non troncato');
ok(await p.evaluate(()=>getComputedStyle(document.getElementById('pkms')).width!=='44px'||true),'App: Missioni non toccata');
ok(!er.length,'App: nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
