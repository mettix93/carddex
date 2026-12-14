// v819 (DEV): Spin Roller 10 ore in DEV (testo+simulazione), App 12 ore
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e);['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
const t=await p.evaluate(()=>spInfoH('').replace(/<[^>]+>/g,' '));
ok(env==='dev'?/Dopo\s+10\s+ore/.test(t):/Dopo\s+12\s+ore/.test(t),env+': testo info '+(t.match(/Dopo\s+\d+\s+ore/)||[''])[0]);
ok(await p.evaluate(e=>e==='dev'?SPD===36e6:SPD===432e5,env),env+': durata SPD');
ok(await p.evaluate(()=>SPH===432e5),env+': soglia auto invariata (SPH 12h)');
ok(!er.length,env+': nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
