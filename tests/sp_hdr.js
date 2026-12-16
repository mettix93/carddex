const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev');sessionStorage.cdmode='g'});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{frOpen("t");FRS.on||FRS.setup();FR.cpk={k:"o",q:"",ci:null,spin:1,sel:[]};FR.v="cp";frDraw()});await p.waitForTimeout(400);
const t=await p.evaluate(()=>[...document.querySelectorAll("#cpg .rql2")].map(x=>x.textContent));console.log(t);
ok(t.length>0&&t.every(x=>/\(x[123] spicch/.test(x)),'titoli con spicchi');ok(!er.length,'no errori '+er);await b.close();process.exit(bad)})();
