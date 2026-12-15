// v864 (DEV): PokéBank con righe di rarità (Rare/Non comuni/Comuni + Pokédollari) e simboli rarità/holo sulle carte; popup Pokédollari/Pop Pack
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(e=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env',e);sessionStorage.cdmode='g'},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{let n=0;COLS.forEach(co=>{for(const s of st[co.k]){if(n<40){s.o=1;s.q=3;n++}}});cvOpen()});await p.waitForTimeout(700);
await p.evaluate(()=>{const i=document.getElementById('cvi2');if(i)i.hidden=true});
const r=await p.evaluate(()=>({lab:[...document.querySelectorAll('#cvs .cvgg .rqsp.rql2')].map(e=>e.innerText.trim()+':'+e.querySelectorAll('.coin').length),sym:document.querySelectorAll('#cvs .cvt .cvr .rcn').length,coin:document.querySelectorAll('#cvs .cvt .cvr .coin:not(.rcn)').length}));
if(env==='dev'){ok(r.lab.length>=2&&/^Rare/.test(r.lab[0])&&/:3$/.test(r.lab[0]),'DEV: righe rarità con pokédollari '+JSON.stringify(r.lab));ok(r.sym>0&&r.coin===0,'DEV: simboli rarità sulle carte, niente gettoni');
 await p.evaluate(()=>{const o=pkSt();o.pts=35;o.pp=2;pkSv(o);ppPopup()});await p.waitForTimeout(300);
 ok(await p.evaluate(()=>/Pop Pack/.test(document.querySelector('#bks small').textContent)&&/più probabilità di trovare carte holo/.test(document.querySelector('#bks').innerText)&&!!document.getElementById('ppcv')&&/Puoi convertire in \d+ Pop Pack/.test(document.getElementById('ppm').textContent)),'DEV: popup Pop Pack con regola holo e conversione');
 const r2=await p.evaluate(()=>{const n0=pkSt().pp;document.getElementById('ppcv').click();return {d:pkSt().pp-n0,n:document.getElementById('bkn').textContent,pp:pkSt().pp}});
 ok(r2.d===1&&r2.n===String(r2.pp),'DEV: conversione dal popup Pop Pack: +1 Pop Pack '+JSON.stringify(r2));
}else{ok(r.lab.length===0&&r.coin>0,'APP: PokéBank invariata (gettoni, nessuna riga)');}
ok(er.length===0,env+': nessun errore JS '+er.join('|'));
await c.close()}
await b.close();srv.close();console.log(bad?'FAILED':'ALL OK')})();
