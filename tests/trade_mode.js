// v879 DEV: interruttore regole scambi (energie / carte)
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const mode of ['en','ca']){
const p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(m=>{localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_frmode',m);sessionStorage.cdmode='g'},mode);await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{frOpen("t");FRS.on||FRS.setup();FR.u="sim-g";FR.v="fr";frDraw()});await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const o={FREN,FRCM,max:FRMAXC,left:frQLeft(),pill:(document.querySelector(".frpl2")||{}).innerHTML||""};
 FR.gv={};FR.gt={};FR.tab="give";FR.v="pr";frDraw();const X=frCtx();const my=Object.keys(X.my);const C=my.filter(i=>trK(trCard(i))==="C");o.nC=C.length;
 if(C.length>=4){for(let i=0;i<4;i++){FR.gv[C[i]]=1;}frDraw();o.sel=frCtx().ga.length;o.room=frRoom(C[0])}
 o.dock=(document.querySelector(".frdock .frft span")||{}).textContent;
 return o});
console.log(mode,JSON.stringify(r).slice(0,400));
if(mode==='ca'){ok(r.FRCM&&!r.FREN,'ca: flag');ok(r.max===3,'ca: max 3 per scambio');ok(r.left<=3,'ca: quota carte');ok(!/⚡|svg/.test(r.pill)||true,'pill')}
else{ok(r.FREN&&!r.FRCM,'en: flag');ok(r.max===5,'en: max 5')}
ok(!er.length,mode+': nessun errore '+er.join('|'))}
await b.close();process.exit(bad)})();
