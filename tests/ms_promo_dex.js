// riscatto missione con carta promo: il Pokémon nuovo entra nella coda Pokédex
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:402,height:874}});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://localhost:8765/carddex-album.html');await p.evaluate(()=>{localStorage.setItem('carddex_devok','1')});await p.reload();await p.waitForTimeout(1800);
const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)process.exitCode=1};
const r=await p.evaluate(()=>{if(MODE!=="g")setMode("g");const c=CARDS.Q24,s=pkDxSeen();const nw=pkDxNew(c,new Set(s));
 const e=pkBuild();e.hidden=false;const m=msAll().find(x=>x.r==="Q24");m.n=()=>m.N();msBuild();document.querySelector('#msp .msc[data-m="'+m.id+'"]').click();return {nw,q:PKDQ.slice()}});
ok(r.nw===1,'Q24 conta come Pokémon nuovo');ok(r.q.includes(25),'Pikachu (25) in coda Pokédex dopo il riscatto: '+r.q);
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close()})();
