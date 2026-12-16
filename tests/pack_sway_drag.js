// v892 (DEV): trascinando molto e rilasciando, il dondolio segue il verso del gesto (non lo scatto di assestamento)
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','dev')});
await p.goto('http://localhost:8766/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{window.__sr=()=>{let m=0;document.querySelectorAll('#pkcar .pkci img').forEach(e=>{const x=/rotate\((-?[\d.]+)rad\)/.exec(e.style.transform);if(x&&Math.abs(+x[1])>Math.abs(m))m=+x[1]});return m}});
const cdp=await c.newCDPSession(p);
const box=await p.evaluate(()=>{const r=document.querySelector('#pkcar').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}});
const T=async(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:box.y}]});
const drag=async(x0,x1,steps,gap,hold=0)=>{let x=x0;await T('touchStart',x);for(let i=1;i<=steps;i++){x=x0+(x1-x0)*i/steps;await T('touchMove',x);await p.waitForTimeout(gap)}if(hold)await p.waitForTimeout(hold);await T('touchEnd')};
const sample=async ms=>{const o=[];const t0=Date.now();while(Date.now()-t0<ms){o.push(await p.evaluate(()=>__sr()));await p.waitForTimeout(16)}return o};
const first=a=>{const f=a.find(v=>Math.abs(v)>.01);return f?Math.sign(f):0};
// sx grande (pos aumenta => +1), dx grande (=> -1), e inversione nello stesso gesto
for(const [nm,x0,x1,exp] of [['trascinata lunga verso sinistra',300,40,1],['trascinata lunga verso destra',60,340,-1]]){
 await p.evaluate(()=>{pkCarPos(3)});await p.waitForTimeout(900);
 await drag(x0,x1,10,14);const s=await sample(1400);ok(first(s)===exp,nm+': primo verso '+first(s)+' atteso '+exp)}
// inversione senza staccare il dito: a sinistra molto, poi a destra un po', rilascio
await p.evaluate(()=>{pkCarPos(3)});await p.waitForTimeout(900);
await T('touchStart',300);for(let i=1;i<=10;i++){await T('touchMove',300-i*26);await p.waitForTimeout(14)}for(let i=1;i<=6;i++){await T('touchMove',40+i*14);await p.waitForTimeout(14)}await T('touchEnd');
const s3=await sample(1400);ok(first(s3)===-1,'inversione senza staccare: segue la nuova direzione ('+first(s3)+')');
ok(!er.length,'nessun errore '+er.join('|'));await b.close();process.exit(bad)})();
