const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
for(const env of ['dev','app'])for(const th of ['c','n']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message));
await c.addInitScript(([t,e])=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env',e);localStorage.setItem('carddex_theme',t);sessionStorage.cdmode='g';['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))},[th,env]);
await p.goto('http://localhost:8766/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>goTab("b"));await p.waitForTimeout(1000);
const n=await p.evaluate(()=>document.querySelectorAll('#pkcar .pkrf').length);
if(env==='app'){ok(n===0,'app no rf');ok(await p.evaluate(()=>getComputedStyle(document.querySelector('#pkcar .pkci img')).webkitBoxReflect!=='none'),'app reflect kept');await c.close();continue}
ok(n>0,'rf built '+n);
const g=await p.evaluate(()=>{const el=[...document.querySelectorAll('#pkcar .pkci')].find(e=>Math.abs(parseFloat(e.dataset.d))<.5);const im=el.querySelector(':scope>img'),rf=el.querySelector(':scope>.pkrf'),a=im.getBoundingClientRect(),r=rf.getBoundingClientRect();return{ay:a.y,ah:a.height,ry:r.y,rh:r.height,ax:a.x,rx:r.x,rm:getComputedStyle(rf.querySelector('img')).webkitBoxReflect.slice(0,5),im:getComputedStyle(im).webkitBoxReflect.slice(0,5),gap:r.y-(a.y+a.height)}});
console.log(env,th,JSON.stringify(g));
ok(Math.abs(g.ah-g.rh)<1&&Math.abs(g.ax-g.rx)<1,'size/pos');ok(g.gap>15&&g.gap<30,'gap '+g.gap);ok(g.rm==='none'&&g.im==='none','no old reflect '+g.rm+g.im);
// sway: tilt mid animation
await p.evaluate(()=>pkCarGo(pkCPos+1,null,0));
let sig=[];for(let i=0;i<14;i++){await p.waitForTimeout(40);sig.push(await p.evaluate(()=>{const el=[...document.querySelectorAll('#pkcar .pkci')].find(e=>Math.abs(parseFloat(e.dataset.d))<.5);if(!el)return null;const m=t=>{const x=/rotate\(([-\d.e]+)rad\)/.exec(t||'');return x?+x[1]:0};return [m(el.querySelector(':scope>img').style.transform),m(el.querySelector(':scope>.pkrf').style.transform)]}))}
const mv=sig.filter(x=>x&&Math.abs(x[0])>.01);ok(mv.length>0,'sway happens');ok(mv.every(x=>Math.abs(x[0]+x[1])<1e-3),'opposite rotation');
await p.waitForTimeout(1200);
ok(await p.evaluate(()=>[...document.querySelectorAll('#pkcar .pkrf')].every(r=>!r.style.transform)),'reset after sway');
// select pack hides rf
await p.evaluate(()=>{const el=[...document.querySelectorAll('#pkcar .pkci')].find(e=>Math.abs(parseFloat(e.dataset.d))<.5);pkSelect(+el.dataset.i)});await p.waitForTimeout(300);
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('#pkcar .pkci.sel .pkrf')).visibility==='hidden'),'rf hidden on select');
await p.waitForTimeout(1300);
ok(errs.length===0,'errors '+errs.join('|'));
await c.close()}
console.log(bad?'FALLITI '+bad:'TUTTO OK');await b.close()})();
