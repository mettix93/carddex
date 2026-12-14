// v813 (DEV): il picco del dondolio cade al suono dell'ultimo swipe (o il prima possibile); 2 oscillazioni; in App no
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const [env,rm,tgt,fl] of [['dev','no-preference',0,0],['dev','no-preference',1,0],['dev','no-preference',4,1],['dev','no-preference',8,1],['app','no-preference',4,1],['dev','reduce',4,1]]){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block',reducedMotion:rm});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
const r=await p.evaluate(async([t,fl])=>{const rot=()=>Math.max(...[...document.querySelectorAll('#pkcar .pkci img')].map(e=>{const m=/rotate\((-?[\d.]+)rad\)/.exec(e.style.transform);return m?Math.abs(+m[1]):0}));
 const nm=()=>[...document.querySelectorAll('#pkcar .pkci .pkcnm')].some(e=>/rotate/.test(e.style.transform)||/rotate/.test(e.parentElement.style.transform));
 let ls=0;const os=window.sfx;window.sfx=function(n){if(n==='swipe')ls=performance.now();return os&&os.apply(this,arguments)};
 pkCarPos(0);await new Promise(r=>setTimeout(r,800));ls=0;let pk=0,tp=0,first=0,names=false,end=0;const t0=performance.now();
 await new Promise(res=>{pkCarGo(t,()=>{end=1},fl);(function f(){const q=rot(),n=performance.now();if(q>pk){pk=q;tp=n}if(q>.003&&!first)first=n;if(nm())names=true;if(n-t0>(fl?3200:1800))return res();requestAnimationFrame(f)})()});
 await new Promise(r=>setTimeout(r,1500));return{pk,dPeakSound:Math.round(tp-ls),sound:ls?Math.round(ls-t0):-1,firstMs:first?Math.round(first-t0):-1,names,end:rot()}},[tgt,fl]);
console.log(env,rm,tgt,fl,JSON.stringify(r));
if(env==='dev'&&rm==='no-preference'){
 if(tgt===0)ok(r.pk===0,'stessa bustina: niente dondolio');
 else{ok(r.pk>.03&&r.pk<=.07,'ampiezza '+(r.pk*57.3).toFixed(1)+'°');ok(r.end<.005,'si ferma in asse');ok(!r.names,'nomi fermi');
  if(fl)ok(Math.abs(r.dPeakSound)<90,'picco allineato al suono ('+r.dPeakSound+' ms)');else ok(r.dPeakSound>=0&&r.dPeakSound<200,'una bustina: picco subito dopo il suono ('+r.dPeakSound+' ms)')}}
else ok(r.pk===0,env+' '+rm+': nessuna rotazione');
ok(!er.length,env+': nessun errore '+er.join('|'));await c.close()}
{const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','dev')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
const r=await p.evaluate(async()=>{const rot=()=>Math.max(...[...document.querySelectorAll('#pkcar .pkci img')].map(e=>{const m=/rotate\((-?[\d.]+)rad\)/.exec(e.style.transform);return m?Math.abs(+m[1]):0}));
 const go=async t=>{let pk=0;await new Promise(res=>{const t0=performance.now();pkCarGo(t);(function f(){pk=Math.max(pk,rot());if(performance.now()-t0>1400)return res();requestAnimationFrame(f)})()});return pk};
 await go(2);const a=await go(2+0);pkCarBuild();await new Promise(r=>setTimeout(r,200));const b=await go(2);return{b}});
ok(r.b>.02,'dopo cambio set il primo dondolio parte ('+r.b.toFixed(3)+')');await c.close()}
await b.close();srv.close();process.exit(bad)})()
