// v778 (App+DEV): dalla Community, toccando il proprio utente si apre la pagina come per gli altri, senza dati superflui
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['app','dev']){
const c=await b.newContext({...devices['iPhone 13'],serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{frOpen("a");FRS.setup();FR.v="home";FR.md="a";frDraw()});await p.waitForTimeout(500);
const row=await p.evaluate(()=>{const r=document.querySelector('#frm .frme');return r?{tag:r.tagName,a:r.dataset.a,u:r.dataset.u,me:FR.me.uid}:null});
ok(row&&row.tag==='BUTTON'&&row.a==='op'&&row.u===row.me,env+': riga "Tu" cliccabile');
await p.evaluate(()=>{const c=document.getElementById('cvi2');if(c)c.hidden=true,c.style.display='none'});await p.click('#frm .frme');await p.waitForTimeout(800);
const v=await p.evaluate(()=>({v:FR.v,u:FR.u,me:FR.me.uid,vis:!document.getElementById('frm').hidden,t:document.getElementById('frm').innerText,btns:[...document.querySelectorAll('#frm .frpk button, #frm [data-a=coll], #frm [data-a=prop]')].map(x=>x.textContent),goT:document.body.className}));
ok(v.v==='fr'&&v.u===v.me&&v.vis,env+': si apre la pagina del proprio utente (non Account)');
ok(!/mancano a te|mancano a|Proponi|Limiti|Scambi in corso|Rimuovi/.test(v.t),env+': niente dati superflui');
ok(v.btns.length===1&&/Vedi collezione/.test(v.btns[0]),env+': solo "Vedi collezione" '+JSON.stringify(v.btns));
await p.screenshot({path:'/tmp/own_'+env+'.png'});
await p.click('#frm .frhd .cvbk');await p.waitForTimeout(500);ok(await p.evaluate(()=>FR.v==='home'),env+': indietro torna alla Community');
// un amico funziona ancora come prima
await p.evaluate(()=>{FR.u="sim-g";FR.v="fr";frDraw()});await p.waitForTimeout(300);
ok(await p.evaluate(()=>/Proponi uno scambio/.test(document.getElementById('frm').innerText)&&/mancano a te/.test(document.getElementById('frm').innerText)),env+': pagina amico invariata');
ok(!errs.length,'nessun errore '+errs.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
