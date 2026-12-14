// v820 (DEV): anteprima banco nel popup "Sta arrivando il mercatino!" + (i) limiti blu. App invariata
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e);['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
if(env==='dev')await p.evaluate(()=>{const D=mkD();D.f=-2;mkDs(D)});
await p.evaluate(()=>mkClosed());await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const e=document.getElementById('trm');return {vis:e&&!e.hidden,n:e?e.querySelectorAll('.mkpv .mkit').length:0,hh:e?e.querySelectorAll('.mkpv .mkit.hh').length:0,coin:e?e.querySelectorAll('.mkpv .mkpr svg').length:0,num:e?[...e.querySelectorAll('.mkpv .mkpr')].every(x=>!/\d/.test(x.textContent)):0,txt:e?e.innerText:''}});
if(env==='dev'){ok(r.vis&&r.n===3,'DEV: 3 carte nell\'anteprima');ok(await p.evaluate(()=>{const h=document.querySelector('#trm .mkpv h3');return !!h&&/mercatino/i.test(h.textContent)&&h.querySelectorAll('i').length===2&&getComputedStyle(h).textTransform==='uppercase'}),'DEV: scritta MERCATINO con le linee ai lati come nel banco');
 ok(await p.evaluate(()=>{const it=[...document.querySelectorAll('#trm .mkpv .mkit')];return it[1].querySelector('.mkgo')&&!it[0].querySelector('.mkgo')&&!it[2].querySelector('.mkgo')&&!it[1].classList.contains('got')&&getComputedStyle(it[1].querySelector('.cvf')).filter==='none'}),'DEV: etichetta VENDUTA solo su Snorlax, carta a colori');
 ok(await p.evaluate(()=>[...document.querySelectorAll('#trm .mkpv .mkt .cvf')].every(f=>{const r=f.getBoundingClientRect();const q=r.height/r.width;return Math.abs(q-88/63)<0.03})),'DEV: proporzioni carta 63:88 (non allungate)');
 ok(/Pokédollaro/.test(r.txt),'DEV: Pokédollaro con accento');
 ok(r.hh===1,'DEV: solo la prima (Gengar holo) con effetto holo');ok(r.coin===3&&r.num,'DEV: cartellini col solo simbolo, nessun numero');ok(/Sta arrivando il mercatino/.test(r.txt),'DEV: titolo invariato');
 ok(await p.evaluate(()=>['F5','J27','B27'].every(i=>!!trCard(i))),'DEV: carte F5 Gengar, J27 Snorlax, B27 Farfetch\'d esistono');
 ok(await p.evaluate(()=>[mkRar(trCard('F5')),mkRar(trCard('J27')),mkRar(trCard('B27'))].join('')==='HRU'),'DEV: rarità holo / rara / non comune');}
else{ok(r.n===0,'App: nessuna anteprima');}
// (i) limiti
await p.evaluate(()=>{try{document.getElementById('trm').hidden=true}catch(e){}frOpen("t");FRS.setup();FR.u="sim-g";FR.v="fr";frDraw()});await p.waitForTimeout(500);
const q=await p.evaluate(()=>{const e=document.querySelector('#frm .frli');if(!e)return null;const cs=getComputedStyle(e);return {svg:!!e.querySelector('svg'),col:cs.color,bd:cs.borderTopWidth}});
if(q){if(env==='dev')ok(q.svg&&q.col==='rgb(10, 132, 255)'&&q.bd==='0px','DEV: (i) limiti blu con la stessa icona delle altre');else ok(!q.svg,'App: (i) invariata');}
ok(!er.length,env+': nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
