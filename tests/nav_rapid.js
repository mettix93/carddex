const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?"OK   ":"FAIL ")+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev');sessionStorage.setItem('cdmode','g');localStorage.setItem('cd_info_fr','1')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{$("#pk").hidden=false;pkScreen()});await p.waitForTimeout(700);
const st=()=>p.evaluate(()=>{const n=$("#nvp"),c=n.querySelector("button.on"),f=$("#frm");return{on:c&&c.dataset.t,frm:!!(f&&!f.hidden),cls:document.documentElement.classList.contains("frtab"),no:navOn(),lx:parseFloat(n.style.getPropertyValue("--lx")),left:c&&c.offsetLeft}});
const seqs=[["u","c"],["u","b"],["u","d"],["u","s"],["u","b","u","d"],["u","c","u","s","u","b"],["b","u","d","u","c"]];
for(const gap of [0,40,90,160]){for(const seq of seqs){
  for(const t of seq){await p.evaluate(t=>{const q=document.querySelector("#cvi2");if(q)q.remove();document.querySelector('#nvp button[data-t='+t+']').click()},t);if(gap)await p.waitForTimeout(gap)}
  await p.waitForTimeout(900);const s=await st(),last=seq[seq.length-1];
  const good=last==="u"?(s.frm&&s.cls&&s.on==="u"):(!s.frm&&!s.cls&&s.on===s.no);
  ok(good&&Math.abs(s.lx-s.left)<1,`gap${gap} ${seq.join(">")}: ${JSON.stringify(s)}`)}}
// niente sovrapposizione: durante l'uscita da Community l'overlay copre
await p.evaluate(()=>document.querySelector('#nvp button[data-t=u]').click());await p.waitForTimeout(900);
const r=await p.evaluate(async()=>{document.querySelector('#nvp button[data-t=s]').click();const out=[];for(let i=0;i<30;i++){await new Promise(r=>setTimeout(r,20));const f=$("#frm"),o=$("#xo");out.push([!!(f&&!f.hidden),o?+getComputedStyle(o).opacity:0])}return out});
const vis=r.filter(x=>x[0]),cov=vis.filter(x=>x[1]>=.95);
ok(vis.length>0?vis[vis.length-1][1]>0.5:true,'Community si nasconde solo quando l\'overlay copre (ultimo frame visibile opacità overlay '+(vis.length?vis[vis.length-1][1]:'-')+')');
ok(!errs.length,"nessun errore JS "+errs.join("|"));
await b.close();process.exit(bad?1:0)})()
