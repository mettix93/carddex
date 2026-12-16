const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:402,height:600},serviceWorkers:'block'})).newPage();await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev');sessionStorage.cdmode='g'});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{FRS.on||FRS.setup();frOpen("t")});await p.waitForTimeout(700);
const y=await p.evaluate(()=>{const q=document.querySelector("#frm .frbody");const f=document.createElement("div");f.style.height="2000px";q.appendChild(f);q.scrollTop=400;return q.scrollTop});ok(y>0,'scrollato '+y);
await p.evaluate(()=>{$("#frm").hidden=true});await p.evaluate(()=>frOpen("t"));await p.waitForTimeout(500);
const y2=await p.evaluate(()=>document.querySelector("#frm .frbody").scrollTop);ok(y2===0,'riparte dalla cima '+y2);await b.close();process.exit(bad)})();
