// v933 (DEV): swipe indietro da Mercatino: fondo pieno, niente preview di Bustine
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','dev');for(const k of['cv','fr','mk','sp','tt'])localStorage.setItem('carddex_info_'+k,'1')});
await p.goto('http://localhost:8766/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{mkDs({f:1,s:1});document.getElementById("pk").hidden=false;mkBuild&&mkBuild()});await p.waitForTimeout(500);
const vis=await p.evaluate(()=>{const e=document.querySelector('#mkp');return !!e&&!e.hidden&&e.offsetParent!==null});
ok(vis,'Mercatino aperto');
const r=await p.evaluate(()=>{const mk=(x)=>new Touch({identifier:1,target:document.body,clientX:x,clientY:300});const f=(t,x)=>document.dispatchEvent(new TouchEvent(t,{touches:t==='touchend'?[]:[mk(x)],changedTouches:[mk(x)],bubbles:true,cancelable:true}));f('touchstart',5);f('touchmove',20);f('touchmove',200);
const bd=document.querySelector('#swbd');const o={bd:!!bd,bg:bd&&getComputedStyle(bd).backgroundColor,inPk:bd&&bd.parentNode.id};return o});
const png=await p.screenshot({clip:{x:30,y:300,width:20,height:200}});require('fs').writeFileSync('/tmp/mk_sw.png',png);await p.evaluate(()=>{const mk=(x)=>new Touch({identifier:1,target:document.body,clientX:x,clientY:300});document.dispatchEvent(new TouchEvent('touchend',{touches:[],changedTouches:[mk(200)],bubbles:true}))});
console.log(JSON.stringify(r));
const px=require('child_process').execSync("python3 -c \"from PIL import Image;im=Image.open('/tmp/mk_sw.png').convert('RGB');w,h=im.size;print(set(im.getpixel((x,y)) for x in range(0,w,4) for y in range(0,h,10)))\"").toString();console.log(px.trim());ok(r.bd&&/^\{\(\d+, \d+, \d+\)\}$/.test(px.trim()),'sotto la pagina c\'è il fondo pieno (non Bustine)');
await p.waitForTimeout(500);ok(!await p.evaluate(()=>!!document.querySelector('#swbd')),'backdrop rimosso');
ok(!er.length,'nessun errore '+er.join('|'));
await b.close();process.exit(bad)})();
