// v938 (DEV): pallino Mercatino sulla tab Bustine
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','dev');for(const k of['cv','fr','mk','sp','tt'])localStorage.setItem('carddex_info_'+k,'1')});
await p.goto('http://localhost:'+(process.env.PORT||8766)+'/carddex-album.html');await p.waitForTimeout(1500);
const q=()=>p.evaluate(()=>({tab:[...document.querySelectorAll('.nvp button[data-t=b]')].some(b=>b.querySelector('.fdm')),hdr:(()=>{const d=document.querySelector('#pkmk .mkdt');return !!d&&!d.hidden})()}));
await p.evaluate(()=>{setOpen(1)});await p.waitForTimeout(900);
ok(!(await q()).tab,'chiuso: nessun pallino sulla tab Bustine');
await p.evaluate(()=>{mkDs({f:1,s:7});mkBadge()});await p.waitForTimeout(300);
let r=await q();ok(r.tab&&r.hdr,'aperto e non visto: pallino su tab Bustine e su Mercatino ('+JSON.stringify(r)+')');
await p.evaluate(()=>document.querySelector('#pkmk').click());await p.waitForTimeout(900);
r=await q();ok(!r.tab&&!r.hdr,'dopo il primo tocco: spariti entrambi ('+JSON.stringify(r)+')');
await p.screenshot({path:'/tmp/mkdot_after.png'});
await p.evaluate(()=>{mkDs({f:1,s:8});mkBadge()});await p.waitForTimeout(300);
r=await q();ok(r.tab,'nuova settimana: ricompare');
await p.screenshot({path:'/tmp/mkdot_on.png',clip:{x:0,y:620,width:390,height:160}});
ok(!er.length,'nessun errore '+er.join('|'));await b.close();process.exit(bad)})();
