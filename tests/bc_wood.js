// v582: bacheca in legno: toccare uno spazio vuoto apre la scelta della carta
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},hasTouch:true,isMobile:true,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
for(const sz of [1,2,3]){
 await p.evaluate(sz=>{BCH=[{id:'t'+sz,nm:'Prova',o:'g',al:null,st:'w',sz,cards:[]}];BCK=null;BCI=0;goTab("c");},sz);await p.waitForTimeout(1200);
 await p.evaluate(()=>{drawAsl();bcList()});await p.waitForTimeout(900);
 const r=await p.evaluate(()=>{const s=[...document.querySelectorAll('#set .bsl')].map(e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,t=document.elementFromPoint(x,y);return{i:e.dataset.i,x:Math.round(x),y:Math.round(y),hit:t?(t.className||t.tagName)+'':'-',ok:!!(t&&t.closest('.bsl'))}});return s});
 console.log(sz,JSON.stringify(r));
 await p.screenshot({path:'/tmp/bcw'+sz+'.png'});
 const q=r[0];await p.touchscreen.tap(q.x,q.y);await p.waitForTimeout(1500);
 ok(await p.evaluate(()=>!!BCK),'legno '+sz+': tocco sullo spazio vuoto apre la scelta della carta');
 await p.evaluate(()=>{try{bcPkEnd()}catch(e){}});
}

await p.evaluate(()=>{BCH=[{id:'tz',nm:'Prova',o:'g',al:null,st:'w',sz:3,cards:[]}];BCK=null;BCI=0;goTab("c")});await p.waitForTimeout(1200);
await p.evaluate(()=>{drawAsl();bcList();BCK={b:BCH[0],i:0,chain:1,sel:['B4','B29','B58'],cap:3};bcPkOk()});await p.waitForTimeout(700);
const an=await p.evaluate(()=>[...document.querySelectorAll('#set .bsl.f')].map(e=>e.getAnimations().length));
ok(an.length===3&&an.every(n=>n>=1),'ingresso: le 3 carte animate ('+an+')');
await p.screenshot({path:'/tmp/bcin1.png'});await p.waitForTimeout(1800);
const fin=await p.evaluate(()=>[...document.querySelectorAll('#set .bsl.f')].map(e=>{const c=getComputedStyle(e);return c.opacity+'/'+c.translate+'/'+c.scale}));
ok(fin.every(x=>/^1\//.test(x)),'ingresso: a fine animazione carte visibili e a posto ('+fin.join(' ')+')');
await p.screenshot({path:'/tmp/bcin2.png'});
ok(await p.evaluate(()=>BCH[0].cards.join()==='B4,B29,B58'),'carte salvate nella bacheca');
// tocco su carta presente: la apre
await p.evaluate(()=>{const r=document.querySelector('#set .bsl.f').getBoundingClientRect();window.__t=[r.left+r.width/2,r.top+r.height/2]});
const t=await p.evaluate(()=>window.__t);await p.touchscreen.tap(t[0],t[1]);await p.waitForTimeout(900);
ok(await p.evaluate(()=>{const v=document.getElementById('vw');return !!v&&!v.hidden}),'legno: tocco su carta presente la apre');
await b.close();process.exit(bad)})();
