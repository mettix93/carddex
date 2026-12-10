// v715: chat con tastiera: segue il visual viewport anche senza focus (tastiera emoji) e copre lo spazio sotto la barra
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','app');sessionStorage.setItem('cdmode','g')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{FR.me={uid:"me",name:"Io"};cuSet({code:"ABCD1234EFGH5678",ack:1});window.sbReq=async()=>[];window.avLoad=async()=>{};
  await frOpen("a");await chOpen();await new Promise(r=>setTimeout(r,400));chKb();
  const e=document.getElementById("frm");const o={v:FR.v};
  let VV={height:874,offsetTop:0};Object.defineProperty(window,"visualViewport",{configurable:true,get:()=>VV});
  const run=async()=>{chKbFix();await new Promise(r=>setTimeout(r,120))};
  // tastiera aperta, input SENZA fuoco (tastiera emoji)
  document.activeElement&&document.activeElement.blur();VV={height:480,offsetTop:0};await run();
  o.h1=e.style.height;o.cls1=e.classList.contains("chkb");o.sh=getComputedStyle(e).boxShadow!=="none";
  // viewport traslato dalla tastiera
  VV={height:430,offsetTop:60};await run();o.h2=e.style.height;o.t2=e.style.top;
  // tastiera chiusa
  VV={height:874,offsetTop:0};await run();o.h3=e.style.height||"";o.cls3=e.classList.contains("chkb");
  return o});
console.log(JSON.stringify(r));
ok(r.v==="ch","chat aperta");
ok(r.cls1&&parseInt(r.h1)>300&&parseInt(r.h1)<=480,"senza fuoco (emoji) la chat resta adattata alla tastiera: "+r.h1);
ok(r.sh,"sotto la chat c'è lo sfondo che copre la barra della tastiera");
ok(parseInt(r.h2)>300&&parseInt(r.h2)<=430,"con viewport traslato si adatta: "+r.h2+" top "+r.t2);
ok(r.h3===""&&!r.cls3,"tastiera chiusa: torna a tutto schermo");
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
