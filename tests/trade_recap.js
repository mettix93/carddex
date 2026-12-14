// v786 (DEV): riepilogo prima di inviare lo scambio
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{frOpen("t");FRS.setup();FR.u="sim-g";FR.v="fr";frDraw()});await p.waitForTimeout(400);
await p.evaluate(()=>{const ids=Object.keys(CARDS).slice(0,40);FR.gv={};FR.gt={};FR.tab="give";FR.v="pr";window.__ids=ids;frDraw()});await p.waitForTimeout(300);
const lab=()=>p.evaluate(()=>{const b=document.querySelector('#frm .frdock .frft button');return b?b.textContent+'|'+b.dataset.a:null});
if(env==='app'){ok((await lab()).endsWith('|send')&&/^Invia/.test(await lab()),'APP: tasto Invia invariato');await c.close();continue}
ok(/^Riepilogo\|rcp/.test(await lab()),'DEV: tasto Riepilogo ('+await lab()+')');
await p.evaluate(()=>{const i=__ids;FR.gv={[i[0]]:1,[i[1]]:1};FR.gt={[i[2]]:2};frDraw()});await p.waitForTimeout(200);
ok(/Riepilogo · 2 \+ 2/.test(await lab()),'conteggio 2 + 2 ('+await lab()+')');
await p.click('#frm .frdock button[data-a=rcp]');await p.waitForTimeout(500);
ok(await p.evaluate(()=>!!document.getElementById('rcp')),'foglio aperto');
await p.screenshot({path:'/tmp/rcp.png'});
const n=()=>p.evaluate(()=>document.querySelectorAll('#rcp .rcr').length);
ok(await n()===3,'3 righe ('+await n()+')');
await p.click('#rcp [data-a=rcrm][data-k=g]');await p.waitForTimeout(300);
ok(await n()===2&&await p.evaluate(()=>!!document.getElementById('rcp')),'rimozione dal riepilogo, foglio resta');
await p.click('#rcp [data-a=rcc] >> nth=-1').catch(()=>p.click('#rcp .rcf [data-a=rcc]'));await p.waitForTimeout(300);
ok(await p.evaluate(()=>!document.getElementById('rcp')&&FR.v==='pr'&&Object.keys(FR.gv).length===1&&FR.gt[__ids[2]]===2),'Modifica: chiude, selezione intatta');
await p.evaluate(()=>{const i=__ids;FR.gv={[i[0]]:1,[i[1]]:1};FR.gt={[i[2]]:2};frDraw()});await p.waitForTimeout(200);await p.click('#frm .frdock button[data-a=rcp]');await p.waitForTimeout(300);
await p.click('#rcp button[data-a=send]');await p.waitForTimeout(800);
ok(await p.evaluate(()=>FR.v==='mail'&&!document.getElementById('rcp')),'Invia proposta: inviata, foglio chiuso (v='+await p.evaluate(()=>FR.v)+')');
ok(!er.length,'nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
