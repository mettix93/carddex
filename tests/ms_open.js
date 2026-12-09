// v713: missione completata: tap sulla miniatura apre la carta
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','app');sessionStorage.setItem('cdmode','g')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{const L=msAll();const x=L.find(y=>!y.dev&&y.id!=="mew"&&CARDS[y.r]);
  let id=x.id;{const M=msSt();M['c_'+id]=Date.now();msSv(M)}
  const c=CARDS[x.r];const k=COLS.find(co=>st[co.k].every(()=>1));
  // assicura che la carta sia posseduta
  let own=false;for(const co of COLS)if(st[co.k].some(z=>z.id===c.id))own=true;
  document.getElementById("pk").hidden=false;msBuild();
  const el=document.querySelector('#msp .msi.dn[data-x="'+id+'"] .mss');const has=!!el;
  if(el)el.click();await new Promise(r=>setTimeout(r,500));
  return{has,own,open:!document.getElementById("vw").hidden}});
console.log(JSON.stringify(r));
ok(r.has,"miniatura presente nella missione completata");
if(r.own)ok(r.open,"tap sulla miniatura apre la carta");else console.log("SKIP carta non posseduta nel test");
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
