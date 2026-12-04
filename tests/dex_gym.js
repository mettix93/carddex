// Pokédex: le alternative di un Pokémon includono SOLO e SEMPRE i set sbloccati (Gym compresi)
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['app','dev']){const p=await(await b.newContext({serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(e=>{localStorage.setItem('carddex_env',e);localStorage.setItem('carddex_devok','1')},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const D=dxData();DXS="t";return{c:dxScope(D,74).cand.map(c=>c.sid),n:dxName(74,D.all)}});
if(env==='app')ok(!r.c.includes('Y')&&!r.c.includes('Z')&&r.n==='Geodude','App, Gym bloccati: nessuna alternativa Gym '+r.c);
else ok(r.c.includes('Y')&&r.c.includes('Z')&&r.n==='Geodude','Gym sbloccati: alternative Gym visibili, nome pulito '+r.c);
ok(!errs.length,'nessun errore '+env);await p.close()}
await b.close();process.exit(bad)})();
