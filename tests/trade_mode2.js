// v884: versione scambio 2 (carte): si può partire da "Chiedi"; pillola Riepilogo sempre x/3
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const m of['ca','en']){const p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(m=>{localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_frmode',m);sessionStorage.cdmode='g'},m);await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{frOpen("t");FRS.on||FRS.setup();FR.u="sim-g";FR.v="pr";FR.tab="get";FR.gv={};FR.gt={};frDraw();const X=frCtx();const ids=Object.keys(X.fs).filter(i=>trK(trCard(i))==="C");const room=ids.length?frRoom(ids[0]):-9;
 const mine=Object.keys(X.my).filter(i=>trK(trCard(i))==="C");FR.gv[mine[0]]=1;FR.gv[mine[1]]=1;FR.gt[ids[0]]=1;FR.gt[ids[1]]=1;FR.tab="give";frDraw();return{room}});
await p.waitForTimeout(300);await p.click('#frm [data-a=rcp]');await p.waitForTimeout(500);
const pill=()=>p.evaluate(()=>{const e=document.querySelector("#rcp .frpg b");return e&&e.textContent});
const p1=await pill();await p.click('#rcp .rqi .rqx');await p.waitForTimeout(500);const p2=await pill();
console.log(m,JSON.stringify(r),p1,p2);
if(m==='ca'){ok(r.room>0,'ca: posso chiedere senza aver offerto');ok(/\/3$/.test(p1||'')&&/\/3$/.test(p2||''),'ca: pillola riepilogo /3 prima e dopo rimozione ('+p1+','+p2+')')}
else ok(/\/5$/.test(p2||''),'en: pillola /5');
ok(!er.length,m+': nessun errore '+er)}
await b.close();process.exit(bad)})();
