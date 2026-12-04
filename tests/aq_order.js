const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','app');sessionStorage.setItem('cdmode','g')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{aslOpen()});await p.waitForTimeout(500);await p.evaluate(()=>{aslGo("g")});await p.waitForTimeout(900);
for(const ord of ["num","dex","custom"]){
 const r=await p.evaluate(async o=>{const k=COLS[0].k;cur=k;
  if(o==="dex")gOrdSet("dex");else if(o==="custom"){const L=st[k];const a=L.splice(5,1)[0];L.splice(2,0,a);}
  pg=0;sp=0;tabs();render();
  const L2=st[k].filter(s=>s.id),pick=[L2[30],L2[3]];PKAQ=[];pick.forEach(s=>{s.o=1;s.q=1;PKAQ.push({k,id:s.id})});aqSave();tabs();render();
  const T=LIST(),pl=aqpList(k);
  return {n:PKAQ.length,idx:pl.map(x=>x.i),real:pl.map(x=>T.findIndex(y=>y.id===x.e.id)),sorted:pl.every((x,i,a)=>!i||a[i-1].i<=x.i),first:pl[0]&&pl[0].e.id,min:T.findIndex(y=>y.id===PKAQ.map(e=>e.id).sort((a,b)=>T.findIndex(z=>z.id===a)-T.findIndex(z=>z.id===b))[0])}},ord);
 console.log(ord,JSON.stringify(r));
 ok(r.n===2&&r.idx.length===2&&r.idx.join()===r.real.join()&&r.sorted&&r.idx[0]===r.min,'ordine '+ord+': 2 carte nuove, tasche = posizione nell\'ordine attuale, prima = più in alto');
}
ok(!errs.length,'nessun errore '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
