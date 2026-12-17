// v898 (DEV): linea evolutiva cliccabile, cerchio pieno sul corrente, info acceso di default
const {chromium,devices}=require('playwright');
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','dev')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>goTab('d'));await p.waitForTimeout(900);
await p.evaluate(()=>{const o=dxScope;dxScope=function(D,d){const r=o.apply(this,arguments);if(d<=3&&!r.o.length)r.o=[{c:CARDS.B44,s:{id:'B44',o:1}}];return r};DXE=[{d:1,v:{id:'B44',o:1}},{d:2,v:{id:'B30',o:1}},{d:3,v:{id:'B15',o:1}}];DXL=DXE.map(x=>x.v);openCard(0)});await p.waitForTimeout(800);
ok(await p.evaluate(()=>!document.getElementById('pki').hidden),'info accese di default');
ok(await p.evaluate(()=>{const e=document.querySelector('#pke .evn.cur .cr');return e&&getComputedStyle(e).backgroundColor!=='rgba(0, 0, 0, 0)'}),'cerchio corrente pieno');
const dirs=[];await p.evaluate(()=>{window.__d=[];const o=Element.prototype.animate;Element.prototype.animate=function(k){try{if(this.id==='stage'&&k[0].transform&&k[0].transform!=='none')__d.push(k[0].transform)}catch(e){}return o.apply(this,arguments)}});
const tapAt=async d=>{const r=await p.evaluate(d=>{const q=document.querySelector('#pke .evn[data-d="'+d+'"] .cr').getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]},d);await p.mouse.move(r[0],r[1]);await p.mouse.down();await p.mouse.up()};
await tapAt(3);await p.waitForTimeout(900);
ok(await p.evaluate(()=>LIST()[curI].id==='B15'),'click Venusaur: va a Venusaur');
await tapAt(1);await p.waitForTimeout(900);
ok(await p.evaluate(()=>LIST()[curI].id==='B44'),'click Bulbasaur: torna indietro');
const d=await p.evaluate(()=>__d);console.log(JSON.stringify(d));
ok(!/-/.test(d[0]||'-')&&/-/.test(d[1]||''),'direzioni: avanti poi indietro');
{const r=await p.evaluate(()=>{const q=document.querySelector('#pke .evn .cr').getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]});const i0=await p.evaluate(()=>curI);await p.mouse.move(r[0]+40,r[1]);await p.mouse.down();await p.mouse.move(r[0]-40,r[1],{steps:8});await p.mouse.up();await p.waitForTimeout(900);ok(await p.evaluate(i0=>curI!==i0,i0),'swipe partendo da un cerchio: scorre carta')}
ok(errs.length===0,'nessun errore '+errs.join('|'));
await b.close();process.exit(bad)})();
