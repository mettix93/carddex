// v712: bolla Spin nel chat non mostra "Concluso" prima del caricamento; tap su Account riporta in cima
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','app');sessionStorage.setItem('cdmode','g')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{FR.me={uid:"me",name:"Io"};FR.sp=null;FR.spOk=0;const a=spBubIn(12,"u2");
  FR.spOk=1;const c=spBubIn(12,"u2");
  FR.sp={g:{id:12,status:"open",ends_at:new Date(Date.now()+3e5).toISOString()},e:[],pl:[]};const d=spBubIn(12,"u2");
  return{a,c,d}});
ok(/Caricamento/.test(r.a)&&!/Concluso/.test(r.a),"prima del caricamento: niente Concluso");
ok(/Concluso/.test(r.c),"partita davvero sconosciuta: Concluso");
ok(/partecipant/.test(r.d),"partita aperta: stato giusto");
await p.evaluate(()=>goTab("s"));await p.waitForTimeout(900);
const y=await p.evaluate(async()=>{const e=document.getElementById("set");e.style.maxHeight="300px";e.style.overflow="auto";const f=document.createElement("div");f.style.height="3000px";e.appendChild(f);e.scrollTop=800;const s0=e.scrollTop;goTab("s");await new Promise(r=>setTimeout(r,900));return{s0,s1:e.scrollTop}});
ok(y.s0>100&&y.s1<2,"tap su Account scrolla in cima "+JSON.stringify(y));
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
