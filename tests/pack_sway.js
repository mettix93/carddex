// v804 (DEV): bustine dondolano come pendoli; in App no
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const [env,rm] of [['dev','no-preference'],['app','no-preference'],['dev','reduce']]){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block',reducedMotion:rm});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
const rot=()=>p.evaluate(()=>[...document.querySelectorAll('#pkcar .pkci')].map(e=>{const m=/rotate\((-?[\d.]+)rad\)/.exec(e.style.transform);return m?+m[1]:0}));
// trascino a destra-sinistra con scatto
await p.evaluate(()=>{window.__a=[];let i=0;const t0=performance.now();(function f(){const t=(performance.now()-t0)/1000;pkCarPos(Math.min(1,t*5));if(t<.25){requestAnimationFrame(f)}})()});
let mx=0;for(let i=0;i<14;i++){await p.waitForTimeout(40);const r=await rot();mx=Math.max(mx,...r.map(Math.abs))}
const all=await rot();
await p.waitForTimeout(2500);const end=await rot();
console.log(env,rm,'max',mx.toFixed(3),'fine',Math.max(...end.map(Math.abs)).toFixed(4));
if(env==='dev'&&rm==='no-preference'){ok(mx>.03&&mx<=.3001,'si inclina (max '+mx.toFixed(2)+' rad) entro il limite');ok(new Set(all.map(x=>x.toFixed(3))).size===1,'tutte uguali');ok(Math.max(...end.map(Math.abs))<.01,'si ferma da sola');}
else ok(mx===0,env+' '+rm+': nessuna rotazione');
ok(!er.length,env+': nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
