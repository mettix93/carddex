const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:402,height:600},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev');sessionStorage.cdmode='g'});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{FRS.on||FRS.setup();frOpen("t")});await p.waitForTimeout(800);
const sc=()=>p.evaluate(()=>{const q=document.querySelector("#frm .frbody");return q?Math.round(q.scrollTop):-1});
await p.evaluate(()=>{const q=document.querySelector("#frm .frbody");q.insertAdjacentHTML("beforeend",'<div style="height:2000px"></div>');q.scrollTop=300});
console.log('home',await sc(),await p.evaluate(()=>FR.v));
// chat e ritorno
await p.evaluate(()=>chOpen());await p.waitForTimeout(600);
await p.evaluate(()=>{FR.v=FRS.on?"sim":"home";frDraw()});await p.waitForTimeout(300);
ok(await sc()===0,'dopo chat atterra in cima '+await sc());
// utente e ritorno
await p.evaluate(()=>{const q=document.querySelector("#frm .frbody");q.insertAdjacentHTML("beforeend",'<div style="height:2000px"></div>');q.scrollTop=300});
const u=await p.evaluate(()=>{const k=Object.keys(FR.pr||{})[0];return k});console.log('user',u);
await p.evaluate(u=>{FR.u=u;FR.v="pr";frDraw()},u);await p.waitForTimeout(300);
console.log('profilo scroll',await sc());
await p.evaluate(()=>{FR.v=FRS.on?"sim":"home";frDraw()});await p.waitForTimeout(300);
ok(await sc()===300,'dopo utente torna a 300: '+await sc());
console.log(er.join('|'));await b.close();process.exit(bad)})();
