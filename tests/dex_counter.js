// v710: contatori Pokedex (totale e regione) salgono di 1 dopo ogni carta registrata; a 5 colonne il nome non compare
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};const errs=[];
(async()=>{const b=await chromium.launch();
for(const mode of ['3','5']){const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await p.addInitScript(()=>{localStorage.setItem('carddex_env','app');sessionStorage.setItem('cdmode','g')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{document.querySelector('.nvp button[data-t=d],.nvp [data-t=d]').click()});await p.waitForTimeout(1200);

 await p.evaluate(m=>{DXV=m;localStorage.setItem('carddex_dxv',m);const ds=[];for(const c of COLS)for(const s of st[c.k]){const cd=CARDS[s.id];if(cd&&cd.kd==="p"&&cd.dex&&cd.dex<=151&&!s.o&&!ds.includes(cd.dex)&&ds.length<3){s.o=1;s.q=1;ds.push(cd.dex)}}save();PKDQ=ds.slice();dxQSave();DXF="a";drawDex(0)},mode);
 await p.waitForTimeout(300);
 const base=await p.evaluate(()=>parseInt($("#stat").textContent));
 const seen=[];let names=[];
 await p.evaluate(()=>dxFillAnim());
 for(let i=0;i<110;i++){await p.waitForTimeout(150);const r=await p.evaluate(()=>({n:parseInt($("#stat").textContent),tab:(document.querySelector('#tabs .tab[data-k="0"] .tcn')||{}).textContent,q:PKDQ.length,nm:[...document.querySelectorAll('#set .dxi.on small .dxn,#set .dxi small .dxn')].some(x=>getComputedStyle(x).display!=='none'&&/\w/.test(x.textContent)&&!/\?\?\?/.test(x.textContent))}));
  if(!seen.length||seen[seen.length-1].n!==r.n)seen.push(r);if(mode==='5'&&r.nm)names.push(i);if(r.q===0&&i>20&&seen.length>=4)break}
 const ns=seen.map(x=>x.n);
 ok(ns.join()===[base,base+1,base+2,base+3].join(),mode+' col: totale sale di 1 alla volta '+ns.join('→'));
 ok(seen.every((x,i)=>!i||x.q<=seen[i-1].q),mode+' col: badge in calo insieme');
 ok(seen[seen.length-1].tab&&seen[seen.length-1].tab.startsWith((parseInt(seen[0].tab)+3)+'/'),mode+' col: contatore regione +3 ('+seen[0].tab+' → '+seen[seen.length-1].tab+')');
 if(mode==='5')ok(names.length===0,'5 col: nessun nome visibile durante la scoperta');
await p.close()}
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
