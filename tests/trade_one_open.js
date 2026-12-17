// v951 (DEV): nella pagina amico un solo scambio espanso alla volta
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){const p=await(await b.newContext({viewport:{width:390,height:1200},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(e=>{localStorage.setItem('carddex_env',e);if(e==='dev')localStorage.setItem('carddex_devok','1')},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{FRS.setup();FR.md="a";FR.v="home";frEl().hidden=false;frDraw()});await p.waitForTimeout(500);
await p.evaluate(()=>{const a=FR.tr.find(t=>t.status==="accepted"&&t.from_user==="sim-m");const m=(id,st,f,to)=>{const d=JSON.parse(JSON.stringify(a));d.id=id;d.status=st;d.from_user=f;d.to_user=to;d.updated_at=new Date(Date.now()-3600e3).toISOString();return d};FR.tr.forEach(t=>{if(t.status==="accepted")try{frapAdd(t.id)}catch(x){}});FR.tr.push(m("x1","declined","sim-me","sim-m"),m("x2","cancelled","sim-m","sim-me"));FR.ex=new Set();FR.u="sim-m";FR.v="fr";frDraw()});await p.waitForTimeout(600);
const click=async i=>{await p.evaluate(i=>document.querySelectorAll('#frm .frx')[i].click(),i);await p.waitForTimeout(300);return p.evaluate(()=>document.querySelectorAll('#frm .frxw.open').length)};
const n=await p.evaluate(()=>document.querySelectorAll('#frm .frx').length);
const a=await click(0),b2=await click(1),c=await click(1);
console.log(env,n,a,b2,c);
if(env==='dev'){ok(a===1&&b2===1,'dev: aprendo il secondo si chiude il primo');ok(c===0,'dev: richiudere il secondo lascia tutto chiuso')}else ok(b2===2,'app: invariato (due aperti)');
ok(!er.length,env+' nessun errore')}
await b.close();console.log(bad?'FALLITI':'TUTTO OK');process.exit(bad)})();
