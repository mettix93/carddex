// v941 (DEV): nel Mercatino niente barra menu; fuori sì
const {chromium,devices}=require('playwright');const PORT=process.env.PORT||8766;let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const th of ['c','n']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(t=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_theme',t);sessionStorage.cdmode='g';['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))},th);
await p.goto('http://localhost:'+PORT+'/carddex-album.html');await p.waitForTimeout(1800);
const vis=()=>p.evaluate(()=>{const e=document.querySelector('#nvp');const cs=getComputedStyle(document.querySelector('#nv'));return cs.visibility!=='hidden'&&e.getBoundingClientRect().height>0});
await p.evaluate(()=>goTab("b"));await p.waitForTimeout(700);
ok(await vis(),th+': Bustine con barra');
await p.evaluate(()=>{mkDs({f:1,s:1});mkBuild()});await p.waitForTimeout(500);
ok(await p.evaluate(()=>!document.querySelector('#mkp').hidden)&&!await vis(),th+': Mercatino senza barra');
ok(await p.evaluate(()=>{const e=document.querySelector('#mkp .msw2');return parseFloat(getComputedStyle(e).paddingBottom)<60}),th+': spazio in fondo ridotto');
await p.screenshot({path:`/tmp/mk_nonav_${th}.png`});
await p.evaluate(()=>document.querySelector('#mkp #mkx').click());await p.waitForTimeout(500);
ok(await vis(),th+': tornando a Bustine la barra c è');
await p.evaluate(()=>{mkBuild()});await p.waitForTimeout(400);
ok(!await vis(),th+': riaperto, senza barra');
await p.evaluate(()=>{const t=document.querySelector('#pknv button[data-t=c],#nvp button[data-t=c]');goTab("c")});await p.waitForTimeout(600);
ok(await vis(),th+': in Collezione con barra');
ok(!er.length,th+': nessun errore '+er.join('|'));await c.close()}
await b.close();process.exit(bad)})();
