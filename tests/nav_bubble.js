const {chromium}=require('playwright');let bad=0,ign=0;const ok=(c,m)=>{console.log((c?"OK   ":"FAIL ")+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev');sessionStorage.setItem('cdmode','g');localStorage.setItem('cd_info_fr','1')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{$("#pk").hidden=false;pkScreen()});await p.waitForTimeout(700);
const state=()=>p.evaluate(()=>{const n=$("#nvp"),c=n.querySelector("button.on"),f=$("#frm");return{no:navOn(),on:c&&c.dataset.t,lx:parseFloat(n.style.getPropertyValue("--lx")),left:c&&c.offsetLeft,frm:!!(f&&!f.hidden),cls:document.documentElement.classList.contains("frtab"),mv:n.classList.contains("mv")}});
const seqs=[["u","c","u","d","u","b","u","s","u","u","b","u","b","c","d","s","u","s","u","d"],["b","u","b","b","u","u","c","u","s","s","u","d","u","d"]];
for(const dots of [0,1]){
 await p.evaluate(d=>{FR.n=d?2:0;try{frDots(FR.n)}catch(e){}},dots);
 for(const seq of seqs){let prev=null,prevOn=null;
  for(const t of seq){
   await p.evaluate(t=>{const q=document.querySelector("#cvi2");if(q)q.remove()},t);
   await p.click('#nvp button[data-t='+t+']',{force:true});
   await p.waitForTimeout(140);const s1=await state();
   await p.waitForTimeout(650);const s2=await state();
   const exp=t;
   const good=s2.on===(s2.cls?"u":s2.no)&&Math.abs(s2.lx-s2.left)<1&&(t==="u"?(s2.frm&&s2.cls):(!s2.frm&&!s2.cls));if(good&&t!=="u"&&s2.on!==t)ign++;
   if(!good)ok(false,`dots${dots} ${prev}->${t}: stato ${JSON.stringify(s2)} body=${await p.evaluate(()=>document.body.className)} pkh=${await p.evaluate(()=>$('#pk').hidden)}`);
   if(prev!==null&&prev!==t&&!s1.mv&&!s2.mv&&true){ /* animazione attesa */ }
   if(prevOn!==null&&prevOn!==s2.on&&!s1.mv&&!s2.mv)ok(false,`dots${dots} ${prevOn}->${s2.on}: nessuna animazione`);prevOn=s2.on;
   prev=t}}}
ok(bad===0,"bolla: 68 tocchi in sequenze miste, con e senza pallino, sempre sulla voce giusta e animata");
console.log("tocchi ignorati dall'app (non dalla bolla):",ign);ok(!errs.length,"nessun errore JS "+errs.join("|"));
await b.close();process.exit(bad?1:0)})()
