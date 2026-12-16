// v872 (DEV): invertendo la direzione (anche a meta animazione, trascinando) il dondolio segue la NUOVA direzione e non quella vecchia
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','dev')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{window.__sr=()=>{let m=0;document.querySelectorAll('#pkcar .pkci img').forEach(e=>{const x=/rotate\((-?[\d.]+)rad\)/.exec(e.style.transform);if(x&&Math.abs(+x[1])>Math.abs(m))m=+x[1]});return m}});
const box=await p.evaluate(()=>{const r=document.querySelector('#pkcar').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}});
const sample=async ms=>{const o=[];const t0=Date.now();while(Date.now()-t0<ms){o.push(await p.evaluate(()=>__sr()));await p.waitForTimeout(16)}return o};
const firstSign=a=>{const f=a.find(v=>Math.abs(v)>.01);return f?Math.sign(f):0};
// 1) vai a destra (+3), a meta animazione afferra e trascina a sinistra: nessun dondolio vecchio durante il trascinamento
await p.evaluate(()=>{pkCarPos(0)});await p.waitForTimeout(500);
await p.evaluate(()=>{pkCarGo(3,0,1)});await p.waitForTimeout(150);
await p.mouse.move(box.x,box.y);await p.mouse.down();let dr=[];for(let i=0;i<40;i++){await p.mouse.move(box.x+30+i*2,box.y);dr.push(await p.evaluate(()=>__sr()));await p.waitForTimeout(35)}
ok(Math.max(...dr.map(Math.abs))<.004,'trascinando non resta il dondolio della direzione precedente (max '+Math.max(...dr.map(Math.abs)).toFixed(4)+')');
await p.mouse.up();
const after=await sample(1300);
const pos=await p.evaluate(()=>pkCPos);
console.log('pos',pos,'primo segno dopo rilascio',firstSign(after));
ok(after.some(v=>Math.abs(v)>.02),'dopo il rilascio dondola');
// direzione: confronto con un go diretto nella stessa direzione
const dirLeft=await p.evaluate(()=>{const a=pkCPos;return Math.sign(Math.round(a)-a)});
// 2) semplice inversione: destra poi subito sinistra con pkCarGo
await p.evaluate(()=>{pkCarPos(0)});await p.waitForTimeout(600);
await p.evaluate(()=>{pkCarGo(3,0,1)});await p.waitForTimeout(200);
await p.evaluate(()=>{pkCarGo(0,0,1)});
const s2=await sample(1500);
ok(firstSign(s2)===-1,'inversione immediata: il dondolio parte nel verso della nuova direzione ('+firstSign(s2)+')');
ok(!er.length,'nessun errore '+er.join('|'));
await b.close();srv.close();process.exit(bad)})()
