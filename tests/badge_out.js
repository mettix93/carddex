// v801 (DEV): pallino blu sulla riga utente anche per scambi in attesa inviati da me; icona menu invariata
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{frOpen("t");FRS.setup();FR.tr=[];FR.pd=[];FR.v="home";frBadge(1)});await p.waitForTimeout(300);
const f=()=>p.evaluate(()=>({row:[...document.querySelectorAll('#frm .frr')].filter(r=>r.dataset.u==="sim-g").map(r=>(r.querySelector('.frb')||{}).textContent||"")[0]||"",fill:(()=>{const e=document.querySelector('#frm .frr[data-u=sim-g] .frb');return e?!e.classList.contains('frbo'):false})(),dot:!!document.querySelector('.nvp button[data-t=u]>.fdt')}));
const s0=await f();ok(s0.row===""&&!s0.dot,env+': nessuno scambio -> niente pallino');
await p.evaluate(()=>{const me=FR.me.uid;const fut=new Date(Date.now()+864e5).toISOString();FR.tr=[{id:"o1",from_user:me,to_user:"sim-g",give:{},get:{},status:"pending",expires_at:fut},{id:"o2",from_user:me,to_user:"sim-g",give:{},get:{},status:"pending",expires_at:fut}];frBadge(1)});await p.waitForTimeout(300);
const s1=await f();ok(env==='dev'?s1.row==="2":s1.row==="",env+': 2 miei in attesa -> riga '+s1.row);ok(!s1.dot,env+': icona menu NON si accende per i miei in attesa');
await p.evaluate(()=>{const me=FR.me.uid;const fut=new Date(Date.now()+864e5).toISOString();FR.tr.push({id:"i1",from_user:"sim-g",to_user:me,give:{},get:{},status:"pending",expires_at:fut});frBadge(1)});await p.waitForTimeout(300);
const s2=await f();ok(env==='dev'?s2.row==="3":s2.row==="1",env+': somma '+s2.row);if(env==='dev')ok(s2.fill&&s1.fill===false,'pieno se c\'è anche il suo, contorno se solo i miei');if(env==='dev')ok(s2.dot,env+': icona menu accesa per il suo');
await p.evaluate(()=>{FR.tr.forEach(t=>t.status="declined");frBadge(1)});await p.waitForTimeout(300);
const s3=await f();ok(s3.row===""&&!s3.dot,env+': rifiutati -> tutto spento');
ok(!er.length,env+': nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
