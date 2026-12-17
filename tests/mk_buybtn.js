// v943 (DEV): tasto Compra del Mercatino "Compra (−N moneta)", icona a 1px
const {chromium,devices}=require('playwright');const PORT=process.env.PORT||8766;let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const th of ['c','n']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(t=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_theme',t);sessionStorage.cdmode='g';['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))},th);
await p.goto('http://localhost:'+PORT+'/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{const o=pkSt();o.pts=500;pkSv(o);goTab("b");mkDs({f:1,s:1});mkBuild()});await p.waitForTimeout(600);
await p.click('#mkp .mkit .mkc');await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{const b=document.querySelector('#mkbuy'),v=b.querySelector('svg'),n=v.previousSibling,rg=document.createRange();rg.selectNodeContents(n);const q=rg.getClientRects(),l=q[q.length-1];return{t:b.textContent.replace(/\s+/g,' ').trim(),gap:Math.round((v.getBoundingClientRect().left-l.right)*10)/10,w:Math.round(v.getBoundingClientRect().width)}});
console.log(JSON.stringify(r));
ok(/^Compra \(−120\)$/.test(r.t),th+': testo "Compra (−120 moneta)"');ok(r.gap===1,th+': icona a 1px');
await p.screenshot({path:`/tmp/mk_buy_${th}.png`,clip:{x:0,y:560,width:390,height:220}});
await p.click('#mkbuy');await p.waitForTimeout(400);
ok(await p.evaluate(()=>/Compra \(−\d+/.test(document.querySelector('#trm .trbtn.p').textContent)),th+': popup di conferma "Compra (−N)"');
ok(!er.length,th+': nessun errore '+er.join('|'));await c.close()}
await b.close();process.exit(bad)})();
