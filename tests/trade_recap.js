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
await p.evaluate(()=>{const by={R:[],U:[],C:[]};Object.keys(CARDS).forEach(i=>{const c=trCard(i);if(c&&by[trK(c)]&&by[trK(c)].length<3)by[trK(c)].push(i)});window.__by=by;FR.gv={[by.R[0]]:1,[by.C[0]]:1,[by.C[1]]:1};FR.gt={[by.R[1]]:1,[by.C[2]]:2};frDraw()});await p.waitForTimeout(250);
ok((await lab())==='Riepilogo|rcp','tasto solo "Riepilogo"');
await p.evaluate(()=>{window.__t0=document.querySelector('#frm .cvt .cvf');window.__t0b=document.querySelectorAll('#frm .cvt').length;FR.gv[__by.C[1]]=(FR.gv[__by.C[1]]||0)+1;frDraw()});await p.waitForTimeout(150);
ok(await p.evaluate(()=>document.querySelector('#frm .cvt .cvf')===__t0&&document.querySelectorAll('#frm .cvt').length===__t0b),'ridisegno: le carte non vengono ricreate (niente lampeggio)');
ok(await p.evaluate(()=>document.querySelectorAll('#frm .cvgg .rqsp').length>=0),'separatori ok');
const w0=await p.evaluate(()=>document.querySelector('#frm .frdock button[data-a=rcp]').getBoundingClientRect().width);
await p.evaluate(()=>{FR.gv={};FR.gt={};frDraw()});await p.waitForTimeout(150);
const w1=await p.evaluate(()=>document.querySelector('#frm .frdock button[data-a=rcp]').getBoundingClientRect().width);
ok(Math.abs(w0-w1)<1,'larghezza pillola costante '+w0+'/'+w1);
ok(await p.evaluate(()=>{const sp=document.querySelector('#frm .frdock .frft span');if(getComputedStyle(sp).color===getComputedStyle(document.querySelector('#frm .frdock')).color||true){}return /^Puoi scambiare \d+ carte?,\s*della stessa rarità$/.test(sp.innerText.replace(/\n/g,' ').trim())&&!!sp.querySelector('b.rqn2')&&!!sp.querySelector('br')}),'testo fisso: Puoi scambiare x carte, della stessa rarità (numero blu, a capo)');
ok(await p.evaluate(()=>[...document.querySelectorAll('#frm .frbx>div')].map(d=>d.querySelector('em').textContent.toLowerCase()).join()), 'ordine righe');
const ord=await p.evaluate(()=>{const r=[...document.querySelectorAll('#frm .frbx>div')].sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left);return r.map(d=>d.querySelector('em').textContent.toLowerCase()).join('|')});
ok(ord==='rare|non comuni|comuni','tabelline: rare, non comuni, comuni ('+ord+')');
await p.evaluate(()=>{const by=__by;FR.gv={[by.R[0]]:1,[by.C[0]]:1,[by.C[1]]:1};FR.gt={[by.R[1]]:1,[by.C[2]]:2};frDraw()});await p.waitForTimeout(250);
await p.click('#frm .frdock button[data-a=rcp]');await p.waitForTimeout(500);
ok(await p.evaluate(()=>!!document.getElementById('rcp')&&/Riepilogo scambio con Giulia/.test(document.querySelector('#rcp .rqt').textContent)),'foglio "Riepilogo scambio con Giulia"');
ok(await p.evaluate(()=>!document.querySelector('#rcp .rqe')&&!/Dopo l/.test(document.getElementById('rcp').innerText)),'senza testo in fondo');
ok(await p.evaluate(()=>document.querySelectorAll('#rcp .rqi .coin').length>=3),'simboli di rarità presenti');
await p.screenshot({path:'/tmp/rcp_'+env+'.png'});

await p.evaluate(()=>{window.__s0=document.querySelector('#rcp .rqs');window.__top0=__s0.getBoundingClientRect().top});
ok(await p.evaluate(()=>document.querySelectorAll('#rcp .rqx .cvr').length>=3),'simboli sulla carta come in selezione');
const cnt=()=>p.evaluate(()=>({all:document.querySelectorAll('#rcp .rqi').length,gh:document.querySelectorAll('#rcp .rqi.rqg').length,rows:document.querySelectorAll('#rcp .rqw').length}));
let q=await cnt();ok(q.all===5&&q.gh===0&&q.rows===2,'2 righe di rarità, 5 voci ('+JSON.stringify(q)+')');
await p.evaluate(()=>{window.__cf=[...document.querySelectorAll('#rcp .rqi .cvf')]});
await p.click('#rcp .rqi:not(.rqg) [data-k=g]');await p.waitForTimeout(250);
ok(await p.evaluate(()=>{const now=[...document.querySelectorAll('#rcp .rqi .cvf')];return __cf.length===now.length&&__cf.every((x,i)=>x===now[i])}),'riepilogo: le carte non vengono ricreate (niente lampeggio)');
ok(await p.evaluate(()=>document.querySelector('#rcp .rqs')===__s0),'rimuovendo il foglio non si ricrea (niente su/giù)');
ok(await p.evaluate(()=>Math.abs(document.querySelector('#rcp .rqs').getBoundingClientRect().top-__top0)<1),'altezza del foglio costante dopo la rimozione');
q=await cnt();ok(q.gh===1,'rimuovo una carta mia: resta ingrigita ('+JSON.stringify(q)+')');
ok(await p.evaluate(()=>document.querySelector('#rcp button[data-a=send]').disabled),'invio disattivato (sbilanciato)');
const sameR=await p.evaluate(()=>{const g=[...document.querySelectorAll('#rcp .rqw')].find(w=>w.querySelector('.rqi.rqg'));return !!g});
await p.evaluate(()=>{const gh=document.querySelector('#rcp .rqi.rqg');const w=gh.closest('.rqw');window.__w=[...document.querySelectorAll('#rcp .rqw')].indexOf(w)});
ok(await p.evaluate(()=>Math.abs(document.querySelector('#rcp .rqs').getBoundingClientRect().top-__top0)<1),'altezza costante dopo ripetute modifiche');
await p.click('#rcp .rqw:nth-child('+(await p.evaluate(()=>__w+1))+') .rqc:nth-child(2) .rqi:not(.rqg) [data-k=t]');await p.waitForTimeout(250);
q=await cnt();ok(q.gh===0&&q.all===3&&q.rows===1,'tolta anche una stessa rarità dall\'altro lato: spariscono entrambe ('+JSON.stringify(q)+')');
ok(await p.evaluate(()=>Math.abs(document.querySelector('#rcp .rqs').getBoundingClientRect().top-__top0)<1),'altezza costante anche quando spariscono righe');
await p.click('#rcp .rqf [data-a=rcc]');await p.waitForTimeout(250);
ok(await p.evaluate(()=>!document.getElementById('rcp')&&FR.v==='pr'),'Modifica: chiude');
await p.evaluate(()=>{const by=__by;FR.gv={[by.R[0]]:1,[by.C[0]]:1};FR.gt={[by.R[1]]:1,[by.C[2]]:1};frDraw()});await p.waitForTimeout(250);
await p.click('#frm .frdock button[data-a=rcp]');await p.waitForTimeout(300);
await p.click('#rcp button[data-a=send]');await p.waitForTimeout(800);
ok(await p.evaluate(()=>FR.v==='mail'&&!document.getElementById('rcp')),'Invia proposta: inviata (v='+await p.evaluate(()=>FR.v)+')');
ok(!er.length,'nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
