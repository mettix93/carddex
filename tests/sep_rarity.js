// v803 (DEV): linee tra rarità + simboli rarità in Offri (chat) e PokéBank
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const G=[{ci:0,ids:Object.keys(CARDS).filter(i=>trCard(i)).slice(0,60)}];FR.cpk={k:"g",ci:0,q:"",sel:[]};const h=cpGridH(G);const d=document.createElement("div");d.innerHTML=h;
const ks=new Set(G[0].ids.map(i=>trK(trCard(i))));return{sp:d.querySelectorAll(".rqsp").length,cvr:d.querySelectorAll(".cpt .cvr").length,tiles:d.querySelectorAll(".cpt").length,ks:ks.size}});
console.log(env,JSON.stringify(r));
if(env==='dev'){ok(r.cvr===r.tiles&&r.tiles>0,'Offri: simbolo su ogni carta');ok(r.sp===r.ks-1,'Offri: linee = rarità-1 ('+r.sp+')')}else ok(r.sp===0,'App: nessuna linea');
ok(!er.length,env+': nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
