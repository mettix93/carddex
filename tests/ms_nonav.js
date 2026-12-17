// v952 (DEV): in Missioni niente barra menu; fuori sì
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const th of ['c','n']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(t=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_theme',t);sessionStorage.cdmode='g';['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))},th);
await p.goto('http://localhost:8766/carddex-album.html');await p.waitForTimeout(1800);
const vis=()=>p.evaluate(()=>{const e=document.querySelector('#nvp');const cs=getComputedStyle(document.querySelector('#nv'));return cs.visibility!=='hidden'&&e.getBoundingClientRect().height>0});
await p.evaluate(()=>goTab("b"));await p.waitForTimeout(700);
ok(await vis(),th+': Bustine con barra');
await p.evaluate(()=>{msBuild()});await p.waitForTimeout(600);
const op=await p.evaluate(()=>{const m=document.getElementById('msp');return !!m&&!m.hidden});
ok(op,th+': Missioni aperte');ok(!await vis(),th+': Missioni senza barra');
ok(await p.evaluate(()=>{const e=document.querySelector('#msp .msw2');return !!e&&parseFloat(getComputedStyle(e).paddingBottom)<60}),th+': spazio in fondo ridotto');
await p.screenshot({path:`/tmp/ms_nonav_${th}.png`});
await p.evaluate(()=>{const x=document.querySelector('#msp [aria-label=Chiudi],#msp .cvx,#msp #msx');if(x)x.click();else document.getElementById('msp').hidden=true});await p.waitForTimeout(1300);
ok(await vis(),th+': chiuse, la barra torna');
ok(!er.length,th+': nessun errore '+er.join('|'));await c.close()}
await b.close();process.exit(bad)})();
