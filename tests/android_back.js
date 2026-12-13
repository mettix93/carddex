const {chromium}=require('playwright');
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block',userAgent:'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36'}),p=await c.newPage();const errs=[];
p.on('pageerror',e=>errs.push(String(e)));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:8765/robots-none.html').catch(()=>{});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(2000);
ok(await p.evaluate(()=>document.documentElement.classList.contains('andr')),'modalita Android attiva');
for(let i=0;i<5;i++){await p.goBack().catch(()=>{});await p.waitForTimeout(500)}
ok(/carddex-album/.test(p.url()),'dopo 5 indietro di fila siamo ancora nell\'app: '+p.url());
ok(await p.evaluate(()=>!!document.querySelector('footer,#nvp,.nvp')),'interfaccia ancora presente');
ok(!errs.length,'nessun errore '+errs);
console.log(bad?'FAIL':'OK');process.exitCode=bad?1:0;await b.close()})();
