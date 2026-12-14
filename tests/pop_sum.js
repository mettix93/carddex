// v814 (DEV): riepilogo Pop Pack: "Apri un'altra (n)" se ne restano, altrimenti "Chiudi" che torna alla schermata Pop Pack
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const [env,pp,pop] of [['dev',0,1],['dev',2,1],['app',0,1],['dev',0,0],['app',0,0]]){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
const r=await p.evaluate(([pp,pop])=>{const o=pkSt();o.pp=pp;if(!pop){o.dl=0;}pkSv(o);const c=Object.values(CARDS)[0];const it={c,nw:1,q:1,k:"gQ",dx:0};if(!pop)pkAvail=()=>0;PKPOP=pop;pkMul={n:1,left:0,all:[it]};pkCards=[it];pkIdx=0;try{pkBuild()}catch(e){}pkSumBuild();return[...document.querySelectorAll('#pksum .pkbt button')].map(b=>b.textContent)},[pp,pop]);
console.log(env,pp,pop,JSON.stringify(r));
if(env==='dev'&&pp===0&&pop){ok(r.includes('Chiudi')&&!r.some(x=>/altra/.test(x)),'a zero: Chiudi')}
if(env==='dev'&&pp===2&&pop)ok(r.some(x=>/Apri un’altra/.test(x))&&!r.includes('Chiudi'),'se ne restano: Apri un’altra');
if(env==='app')ok(!r.includes('Chiudi'),'App invariata');
if(env==='dev'&&!pop)ok(r.includes('Chiudi')===(r.length>0&&!r.some(x=>/altra/.test(x))),'bustine normali: Chiudi solo se non ne restano ('+r+')');
ok(!er.length,env+': nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
