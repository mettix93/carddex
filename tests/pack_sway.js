// v805 (DEV): bustine ferme in movimento, piccolo dondolio quando si fermano; nome fermo; in App no
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const [env,rm,dd] of [['dev','no-preference',.4],['dev','no-preference'],['app','no-preference'],['dev','reduce']]){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block',reducedMotion:rm});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
const rot=()=>p.evaluate(()=>[...document.querySelectorAll('#pkcar .pkci img')].map(e=>{const m=/rotate\((-?[\d.]+)rad\)/.exec(e.style.transform);return m?+m[1]:0}));
const nameRot=()=>p.evaluate(()=>[...document.querySelectorAll('#pkcar .pkci .pkcnm')].some(e=>/rotate/.test(e.style.transform)||/rotate/.test(e.parentElement.style.transform)));
let mvMax=0,after=0,names=false;await p.evaluate(d=>{window.__d=d||1},dd);
await p.evaluate(()=>{const t0=performance.now();(function f(){const t=(performance.now()-t0)/1000;pkCarPos(Math.min(window.__d||1,t*3));if(t<.5)requestAnimationFrame(f)})()});
for(let i=0;i<5;i++){await p.waitForTimeout(40);mvMax=Math.max(mvMax,...(await rot()).map(Math.abs))}
for(let i=0;i<30;i++){await p.waitForTimeout(40);after=Math.max(after,...(await rot()).map(Math.abs));if(await nameRot())names=true}
await p.waitForTimeout(2500);const end=Math.max(...(await rot()).map(Math.abs));
console.log(env,rm,'mentre',mvMax.toFixed(3),'dopo',after.toFixed(3),'fine',end.toFixed(4));
if(dd){ok(after===0&&mvMax===0,'mezza bustina: nessun dondolio')}else if(env==='dev'&&rm==='no-preference'){ok(mvMax<.001,'ferme mentre girano');ok(after>.01&&after<=.09,'dondolio piccolo dopo lo stop ('+after.toFixed(3)+')');ok(end<.005,'si ferma da sola');ok(!names,'nomi fermi')}
else ok(after===0&&mvMax===0,env+' '+rm+': nessuna rotazione');
ok(!er.length,env+': nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
