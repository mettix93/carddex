const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
for(const th of ['c','n']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:402,height:874},serviceWorkers:'block'});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(t=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_theme',t);['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))},th);
await p.goto('http://localhost:8766/carddex-album.html');await p.waitForTimeout(2200);
await p.evaluate(()=>{const K=Object.keys(CARDS).filter(k=>/^B\d/.test(k));BCH.length=0;for(let i=0;i<3;i++)BCH.push({id:'t'+i,nm:'Bacheca '+(i+1),o:'g',al:null,st:'g',sz:1,cards:[K[i]]});aslOpen()});await p.waitForTimeout(900);
await p.evaluate(()=>{document.querySelector('.asc[data-m="b"]').click()});await p.waitForTimeout(1800);
const m=await p.evaluate(()=>{const R=e=>e.getBoundingClientRect(),q=s=>document.querySelector('#set '+s);const hb=Math.max(...[...document.querySelectorAll('#set .bchd .bcb')].map(e=>R(e).bottom));const cr=bcUn(q('.bcase'));const d=R(q('.bcdt i.on'));return {nb:(getComputedStyle(document.getElementById('nv')).display==='none'),nv:getComputedStyle(document.getElementById('nv')).display,xL:R(q('.bcx')).left,fR:R(q('.bcfsb')).right,hb,inf:[R(q('.bcinf')).top,R(q('.bcinf')).bottom],cs:[cr.top,cr.bottom],pn:[R(q('.bcpn')).top,R(q('.bcpn')).bottom],dC:d.top+d.height/2,dT:R(q('.bcdt i')).top}});
const t=th+': ';
ok(m.nb&&m.nv==='none',t+'Bacheche: barra nascosta');
ok(Math.abs(m.xL-16)<.6&&Math.abs(m.fR-386)<.6,t+'freccia a sinistra, tasti a destra '+m.xL+'/'+m.fR);
ok(Math.abs(m.dC-822)<1,t+'pallini al posto della barra '+m.dC.toFixed(1));
const gs=[m.inf[0]-m.hb,m.cs[0]-m.inf[1],m.pn[0]-m.cs[1]];ok(Math.abs((m.dT-m.pn[1])-36)<1.5,t+'Bacheca 1/x come numero pagina album (distanza dai pallini '+(m.dT-m.pn[1]).toFixed(1)+')');
ok(Math.max(...gs)-Math.min(...gs)<2.5,t+'spazi uguali '+gs.map(x=>x.toFixed(1)).join('/'));
if(th==='c'){await p.evaluate(()=>{document.querySelector('#set .bcfsb').click()});await p.waitForTimeout(900);
 const f=await p.evaluate(()=>{const R=e=>e.getBoundingClientRect(),l=s=>R(document.querySelector('#set '+s)),o=s=>R(document.querySelector('#bcfs '+s));return {e:[o('.bfe').left,o('.bfe').top],fsb:[l('.bcfsb').left,l('.bcfsb').top],x:[o('.bfx').left,o('.bfx').top],bcx:[l('.bcx').left,l('.bcx').top]}});
 ok(Math.abs(f.e[0]-f.fsb[0])<1&&Math.abs(f.e[1]-f.fsb[1])<1,'schermo intero: Esci dove era Schermo intero');
 ok(Math.abs(f.x[0]-f.bcx[0])<1&&Math.abs(f.x[1]-f.bcx[1])<1,'schermo intero: indietro dove era la freccia');
 await p.evaluate(()=>{document.querySelector('#bcfs .bfe').click()});await p.waitForTimeout(500)}
await p.evaluate(()=>{document.querySelector('#set .bcx').click()});await p.waitForTimeout(900);
ok(await p.evaluate(()=>!!document.querySelector('.aslw')&&!(getComputedStyle(document.getElementById('nv')).display==='none')&&getComputedStyle(document.getElementById('nv')).display!=='none'),t+'indietro → scelta con barra');
await p.evaluate(()=>{document.querySelector('.asc[data-m="t"]').click()});await p.waitForTimeout(1500);
const s=await p.evaluate(()=>({nb:(getComputedStyle(document.getElementById('nv')).display==='none'),nv:getComputedStyle(document.getElementById('nv')).display,x:document.querySelector('#set .bcx').getBoundingClientRect().left}));
ok(s.nb&&s.nv==='none'&&Math.abs(s.x-16)<.6,t+'Squadra: barra nascosta, freccia a sinistra');
await p.evaluate(()=>{document.querySelector('#set .bcx').click()});await p.waitForTimeout(900);
ok(await p.evaluate(()=>!!document.querySelector('.aslw')&&getComputedStyle(document.getElementById('nv')).display!=='none'),t+'Squadra: indietro → scelta con barra');
ok(!p.errs.length,t+'nessun errore '+p.errs.join('|'));
await c.close()}
await b.close();process.exit(bad)})();
