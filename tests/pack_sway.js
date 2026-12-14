// v807 (DEV): bustine ferme in movimento, dondolio piccolo nell'istante dell'arrivo su un'altra bustina; nome fermo; in App no
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const [env,rm,tgt] of [['dev','no-preference',0],['dev','no-preference',1],['app','no-preference',1],['dev','reduce',1]]){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block',reducedMotion:rm});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
const r=await p.evaluate(async t=>{const rot=()=>Math.max(...[...document.querySelectorAll('#pkcar .pkci img')].map(e=>{const m=/rotate\((-?[\d.]+)rad\)/.exec(e.style.transform);return m?Math.abs(+m[1]):0}));
 const nm=()=>[...document.querySelectorAll('#pkcar .pkci .pkcnm')].some(e=>/rotate/.test(e.style.transform)||/rotate/.test(e.parentElement.style.transform));
 pkCarPos(0);let during=0,arr=-1,t0=0,peak=0,names=false;
 await new Promise(res=>{let done=0,tm=performance.now();pkCarGo(t,()=>{done=1;t0=performance.now()});(function f(){if(!done){const q=rot();during=Math.max(during,q);if(q>.003&&!window.__fs)window.__fs=performance.now()-tm}else{if(arr<0)arr=rot();peak=Math.max(peak,rot());if(nm())names=true;if(performance.now()-t0>700)return res()}requestAnimationFrame(f)})()});
 await new Promise(r=>setTimeout(r,2200));return{during,arr,peak,names,end:rot(),fs:window.__fs||0}},tgt);
console.log(env,rm,tgt,JSON.stringify(r));
if(env==='dev'&&rm==='no-preference'&&tgt){ok(r.fs>0&&r.fs<420,'parte poco prima dell arrivo ('+Math.round(r.fs)+'ms)');ok(r.peak>.02&&r.peak<=.09,'dondolio piccolo ('+r.peak.toFixed(3)+')');ok(r.arr>0||r.peak>.02,'parte subito all arrivo');ok(!r.names,'nomi fermi');ok(r.end<.005,'si ferma da sola')}
else ok(r.peak===0&&r.during===0,env+' rm='+rm+' t='+tgt+': nessun dondolio');
ok(!er.length,env+': nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
