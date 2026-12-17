// v953 (DEV): bacheca a schermo intero: tasti in alto a destra nella stessa posizione della pagina Bacheche
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const th of ['c','n'])for(const shift of [0,9]){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(t=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_theme',t);sessionStorage.cdmode='g';['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))},th);
await p.goto('http://localhost:8766/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{const ids=Object.keys(CARDS).filter(k=>/^B\d/.test(k)).slice(0,6);BCH.length=0;BCH.push({id:'t0',nm:'Prova',o:'g',st:'g',sz:3,al:null,cards:ids.slice(0,3)});bcSave();aslOpen()});await p.waitForTimeout(700);
await p.evaluate(()=>{BCI=0;bcList()});await p.waitForTimeout(900);
if(shift)await p.addStyleTag({content:`#set .bcbs{transform:translate(-3px,${shift}px)}`});
const R=()=>p.evaluate(()=>{const q=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x*10)/10,Math.round(r.y*10)/10,r.width]};return{fsb:q('#set .bcbs .bcfsb'),x:q('#set .bcbs .bcx'),fe:q('#bcfs .bfe'),fx:q('#bcfs .bfx')}});
const a=await R();await p.evaluate(()=>document.querySelector('.bcfsb').click());await p.waitForTimeout(900);const d=await R();
console.log(th,shift,JSON.stringify(a),JSON.stringify(d));
ok(JSON.stringify(d.fx)===JSON.stringify(a.x),th+shift+': Chiudi nella stessa posizione');ok(JSON.stringify(d.fe)===JSON.stringify(a.fsb),th+shift+': Esci da schermo intero al posto di Schermo intero');
ok(!er.length,'nessun errore '+er.join('|'));await c.close()}
await b.close();process.exit(bad)})();
