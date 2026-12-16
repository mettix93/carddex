// v765 (DEV): Pokédex, tasto info Pokémon
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e);if(e==='dev'&&!localStorage.getItem('carddex_pki'))localStorage.setItem('carddex_pki','0')},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>goTab('d'));await p.waitForTimeout(900);
const open=id=>p.evaluate(id=>{DXL=[{id,o:1}];openCard(0)},id).then(()=>p.waitForTimeout(700));
const st=()=>p.evaluate(()=>({pki:document.getElementById('vsh').dataset.pki||'',box:!document.getElementById('pki')||document.getElementById('pki').hidden,t:(document.getElementById('pkt')||{}).innerText||'',n:document.querySelectorAll('#pke .evn').length,ls:localStorage.getItem('carddex_pki')||localStorage.getItem('carddex_pki_a')}));
await open('B44');let s=await st();
if(env==='app'){ok(!s.pki&&s.box,'APP: nessun tasto info (solo DEV)');await c.close();continue}
ok(s.pki==='1'&&s.box,'DEV: tasto presente, info spente di default');
await p.click('#vsh');await p.waitForTimeout(600);s=await st();
ok(!s.box&&/Pokémon Seme/.test(s.t)&&/Pokémon Seme · Altezza: 0,7 m/.test(s.t)&&/Peso: 6,9 kg/.test(s.t),'Bulbasaur: appellativo, tipo, altezza, peso');
ok(/Lo strano seme piantato/.test(s.t),'testo ufficiale italiano della carta Base');
ok(await p.evaluate(()=>document.getElementById('vs').innerText.trim()==='Tipo: Erba/Veleno'&&!document.getElementById('vd').innerText),'sotto il nome solo Tipo: Erba/Veleno');
ok(s.n===3,'Bulbasaur: 3 nello schema evolutivo');
const g=await p.evaluate(()=>{const r=e=>document.querySelector(e).getBoundingClientRect(),t=r('#pkt'),k=r('#card'),e=r('#pke'),h=r('.vt');return{a:t.bottom<=k.top+1,b:e.top>=k.bottom-1,c:t.top>=h.bottom-2,d:e.bottom<=innerHeight,k:Math.round(k.height)}});
ok(await p.evaluate(()=>{const t=document.querySelector('#pkt').getBoundingClientRect(),k=document.querySelector('#card').getBoundingClientRect(),h=document.querySelector('.vt').getBoundingClientRect();return Math.abs((t.top-h.bottom)-(k.top-t.bottom))<8}),'descrizione centrata tra tasti e carta');
const cz=await p.evaluate(()=>{const t=document.querySelector('#pkt').getBoundingClientRect(),k=document.querySelector('#card').getBoundingClientRect(),x=document.querySelector('#vx').getBoundingClientRect();return Math.abs((t.top-x.bottom)-(k.top-t.bottom))<10});ok(cz,'testo centrato tra tasti e carta');
ok(g.a&&g.b&&g.c&&g.d,'blocchi sopra/sotto la carta e dentro lo schermo '+JSON.stringify(g));
ok(await p.evaluate(()=>document.querySelectorAll('#pke .evn.no').length>=2&&/\?\?\?/.test(document.getElementById('pke').innerText)&&!/#0/.test(document.getElementById('pke').innerText)),'non registrati: silhouette e ??? senza numeri');
await open('B58');s=await st();ok(!s.box&&s.ls==='1','cambiando carta resta attivo');
await open('J51');s=await st();ok(s.n===4,'Eevee: solo prima generazione, 4 nodi ('+s.n+')');
const g2=await p.evaluate(()=>{const k=document.querySelector('#card').getBoundingClientRect(),e=document.querySelector('#pke').getBoundingClientRect();return e.bottom<=innerHeight&&e.top>=k.bottom-1});ok(g2,'Eevee: schema dentro lo schermo');
ok(await p.evaluate(()=>{const k=document.querySelector('#card').getBoundingClientRect(),e=document.querySelector('#pke .ev').getBoundingClientRect(),m=(k.bottom+innerHeight)/2;return Math.abs((e.top+e.bottom)/2-m)<14}),'evoluzioni centrate tra carta e fondo');
await p.evaluate(()=>setFs(true));await p.waitForTimeout(500);ok(await p.evaluate(()=>getComputedStyle(document.getElementById('vsh')).display==='none'&&getComputedStyle(document.getElementById('pki')).display==='none'),'schermo intero: niente icona né info');await p.evaluate(()=>setFs(false));await p.waitForTimeout(400);
ok(await p.evaluate(()=>document.getElementById('vsh').classList.contains('fv')),'icona accesa quando attivo');
await p.screenshot({path:'/tmp/dex_info_eevee.png'});
await open('J5');s=await st();ok(await p.evaluate(()=>document.querySelectorAll('#pke .evn').length===1&&!/evolve/.test(document.getElementById('pke').innerText)),'Kangaskhan: un solo nodo, nessuna scritta');
ok(await p.evaluate(()=>/Kangaskhan/.test(document.getElementById('vh').innerText)&&/#115/.test(document.getElementById('vh').innerText)),'titolo = nome del Pokémon');
await p.reload();await p.waitForTimeout(1500);await p.evaluate(()=>goTab('d'));await p.waitForTimeout(800);await open('B44');s=await st();ok(!s.box,'dopo riavvio resta attivo');
await p.click('#vsh');await p.waitForTimeout(400);s=await st();ok(s.box&&p&&true,'secondo tap: spento');
await p.click('#vx');await p.waitForTimeout(500);
await p.evaluate(()=>{goTab('c')});await p.waitForTimeout(600);
await p.evaluate(()=>{const k=LIST().findIndex(x=>x&&x.id&&x.o);openCard(k<0?0:k)});await p.waitForTimeout(600);
ok(await p.evaluate(()=>!document.getElementById('vsh').dataset.pki&&/Rimuovi|Aggiungi/.test(document.getElementById('vsh').getAttribute('aria-label')||'')),'Album: torna il cuoricino');
ok(!errs.length,'nessun errore JS '+errs.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
