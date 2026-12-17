// v932 (DEV): swipe indietro dal bordo non deve uscire dalla home di Community
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
const PORT=process.env.PORT||8766;
(async()=>{const b=await chromium.launch();
for(const env of['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e);for(const k of['cv','fr','mk','sp','tt'])localStorage.setItem('carddex_info_'+k,'1')},env);
await p.goto('http://localhost:'+PORT+'/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{frOpen("t");FRS.on||FRS.setup();FR.v=FRS.on?"sim":"home";frDraw()});await p.waitForTimeout(600);
const swipe=()=>p.evaluate(()=>{const mk=(x,y)=>new Touch({identifier:1,target:document.body,clientX:x,clientY:y});const f=(t,x)=>document.dispatchEvent(new TouchEvent(t,{touches:t==='touchend'?[]:[mk(x,300)],changedTouches:[mk(x,300)],bubbles:true,cancelable:true}));f('touchstart',5);for(let x=20;x<=300;x+=40)f('touchmove',x);f('touchend',300)});
await p.evaluate(()=>{window.__x=0;const e=document.querySelector('#frm');e.addEventListener('click',ev=>{if(ev.target.closest('.cvx,.cvbk'))window.__x++},true)});
const tab0=await p.evaluate(()=>document.querySelector('#frm')&&!document.querySelector('#frm').hidden);
await swipe();await p.waitForTimeout(700);
const still=await p.evaluate(()=>{const e=document.querySelector('#frm');return !!e&&!e.hidden});
console.log(env,'frm aperto prima/dopo',tab0,still);
if(env==='dev')ok(tab0&&still,'DEV: swipe dalla home di Community resta in Community');
await p.evaluate(()=>{FRS.on&&(FR.u="sim-g");FR.v="pr";frDraw()});await p.waitForTimeout(400);
await swipe();await p.waitForTimeout(700);
if(env==='dev')console.log('FR.v dopo swipe da pr:',await p.evaluate(()=>FR.v));ok(await p.evaluate(()=>FR.v==="fr"),'swipe da pagina utente torna alla pagina precedente (fr)');
ok(!er.length,env+' nessun errore '+er.join('|'));await c.close()}
await b.close();process.exit(bad)})();
