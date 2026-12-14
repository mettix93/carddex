// v790 (DEV): si può scegliere prima cosa si chiede; in App resta il vecchio vincolo
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{frOpen("t");FRS.setup();FR.u="sim-g";FR.v="fr";frDraw();FR.gv={};FR.gt={};FR.tab="get";FR.v="pr";frDraw()});await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const X=frCtx();const id=Object.keys(X.fs)[0];return{id,room:frRoom(id,X)}});
console.log(env,JSON.stringify(r));
ok(env==='dev'?r.room>0:r.room<=0,env+': prima di offrire, '+(env==='dev'?'posso chiedere':'chiedere è ancora bloccato'));
if(env==='dev'){await p.click('#frm .cvt:not(.z) .cvm[data-d="1"]');await p.waitForTimeout(250);ok(await p.evaluate(()=>Object.keys(FR.gt).length===1),'il "+" su Chiedi funziona senza offrire');
ok(await p.evaluate(()=>document.querySelector('#frm .frdock button[data-a=rcp]').disabled),'senza offerta invio/riepilogo resta spento')}
ok(!er.length,'nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
