// v942 (DEV): tornare indietro entro 1 secondo dal tocco su una bustina non lascia la schermata bianca
const {chromium,devices}=require('playwright');const PORT=process.env.PORT||8766;let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const th of ['c','n']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(t=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_theme',t);sessionStorage.cdmode='g';['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))},th);
await p.goto('http://localhost:'+PORT+'/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>goTab("b"));await p.waitForTimeout(900);
const choose=()=>p.evaluate(()=>{const e=document.querySelector('#pkp');return !e.hidden&&!e.classList.contains('go')&&document.querySelector('#pkcar').getBoundingClientRect().height>100});
for(const d of [0,100,300,600,900,1200]){
  await p.mouse.click(195,300);await p.waitForTimeout(d);await p.mouse.click(40,38);await p.waitForTimeout(1500);
  ok(await choose(),th+': back dopo '+d+'ms: torna la scelta bustine');
  ok(await p.evaluate(()=>cur==="gB"&&!!document.querySelector('#pk')&&!document.querySelector('#pk').hidden),th+': ancora nelle Bustine ('+d+'ms)');
}
// dopo, una bustina si apre normalmente
await p.mouse.click(195,300);await p.waitForTimeout(1500);
ok(await p.evaluate(()=>!document.querySelector('#pks').hidden&&!!document.querySelector('#pkq .pkgo')),th+': dopo i back veloci la bustina si apre');
ok(!er.length,th+': nessun errore '+er.join('|'));await c.close()}
await b.close();process.exit(bad)})();
