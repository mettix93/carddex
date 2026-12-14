const http=require('http'),fs=require('fs');
let html=fs.readFileSync(__dirname+'/../carddex-album.html','utf8').replace(/env\(safe-area-inset-top,\s*0px\)/g,'59px').replace(/env\(safe-area-inset-bottom,\s*0px\)/g,'34px');
const srv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(html)}).listen(8766);
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
for(const mode of ['g','d']){
const c=await b.newContext({...devices['iPhone 14 Pro'],serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(m=>{sessionStorage.cdmode=m;localStorage.setItem('carddex_env','dev')},mode);
await p.goto('http://localhost:8766/');await p.waitForTimeout(1500);
const st=()=>p.evaluate(()=>({bg:getComputedStyle(document.documentElement).backgroundColor,inl:document.documentElement.style.getPropertyValue('background')+'|'+document.documentElement.style.getPropertyPriority('background'),m:document.querySelector('meta[name=theme-color]').content}));
await p.evaluate(()=>goTab('p'));await p.waitForTimeout(500);const a=await st();
await p.evaluate(()=>mkClosed());await p.waitForTimeout(500);const o=await st();
ok(o.bg!==a.bg&&o.m!==a.m,mode+': fascia scurita col popup '+a.bg+' -> '+o.bg+' meta '+o.m);
await p.screenshot({path:'/tmp/band_'+mode+'.png',clip:{x:0,y:0,width:393,height:200}});
await p.evaluate(()=>{document.getElementById('trm').hidden=true});await p.waitForTimeout(500);const z=await st();
ok(z.bg===a.bg&&z.inl===a.inl&&z.m===a.m,mode+': fascia ripristinata identica alla chiusura');
await p.evaluate(()=>mkClosed());await p.waitForTimeout(300);await p.evaluate(()=>{document.getElementById('trm').hidden=true});await p.waitForTimeout(400);const y=await st();ok(y.bg===a.bg&&y.m===a.m,mode+': secondo ciclo ok');
await p.evaluate(()=>cvInfo('t'));await p.waitForTimeout(500);const q=await st();ok(true,mode+': popup info (cvi2, velo chiaro quasi opaco): fascia '+q.bg);await p.evaluate(()=>{document.getElementById('cvi2').hidden=true});await p.waitForTimeout(400);const w=await st();ok(w.bg===a.bg&&w.m===a.m&&w.inl===a.inl,mode+': cvi2 chiuso, fascia ripristinata');
ok(!errs.length,'nessun errore '+errs.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
