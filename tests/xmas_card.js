const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(2200);
ok(await p.evaluate(()=>!!CARDS.X2&&CARDS.X2.xm&&CARDS.X2.dex===0),'carta X2 definita, senza Pokédex (dex 0)');
ok(await p.evaluate(()=>{const L=order(GCOLS.find(c=>c.k==='gQ')).map(x=>x.id);return L.slice(-2).join()==='X1,X2'}),'in fondo all\'album Promo dopo Mew');
ok(await p.evaluate(()=>!xmOn()&&!msAll().some(m=>m.id==='natale')),'fuori dalle date: missione assente');
// simulazione
await p.evaluate(()=>xmAct('xm0'));await p.waitForTimeout(1500);
ok(await p.evaluate(()=>msAll().some(m=>m.id==='natale')&&msReady().some(m=>m.id==='natale')),'simulando il 25/12: missione pronta');
const pop=await p.evaluate(()=>{const e=document.getElementById('trm');return e&&!e.hidden?e.textContent:''});console.log(pop.slice(0,120));
ok(/Buon Natale!/.test(pop)&&/Dal team di PullTime/.test(pop)&&/Scopri il regalo/.test(pop),'popup "Buon Natale dal team di PullTime!"');
await p.screenshot({path:'/tmp/xm_pop.png'});
// "Scopri il regalo" apre subito la carta, senza passare dalle missioni
await p.evaluate(()=>{[...document.querySelectorAll('#trm .trbtn')].find(x=>/Scopri il regalo/.test(x.textContent)).click()});await p.waitForTimeout(1800);
ok(await p.evaluate(()=>!!document.querySelector('.msrv')&&!!msSt().c_natale&&(document.getElementById('msp')||{hidden:true}).hidden),'Scopri il regalo: parte subito l\'animazione, missioni non aperte');
await p.screenshot({path:'/tmp/xm_direct.png'});
await p.evaluate(()=>{document.querySelectorAll('.msrv').forEach(e=>e.remove());const M=msSt();delete M.c_natale;msSv(M);});
// elenco missioni
await p.evaluate(()=>{document.getElementById('trm').hidden=true;goTab('b');setTimeout(()=>{msBuild()},300)});await p.waitForTimeout(1600);
await p.evaluate(()=>msFocus('natale'));await p.waitForTimeout(500);await p.screenshot({path:'/tmp/xm_list.png'});
const li=await p.evaluate(()=>{const e=document.querySelector('.msi[data-x="natale"]');return e?e.textContent:''});console.log(li);
ok(/Buon Natale dal team di PullTime!/.test(li)&&/Apri il regalo/.test(li),'scheda missione con testo natalizio');
// riscatto
await p.evaluate(()=>document.querySelector('.msc[data-m="natale"]').click());await p.waitForTimeout(3500);await p.screenshot({path:'/tmp/xm_rev.png'});
await p.mouse.move(60,420);await p.mouse.down();for(let i=0;i<14;i++){await p.mouse.move(60+i*22,420);await p.waitForTimeout(40)}await p.mouse.up();await p.waitForTimeout(2200);await p.screenshot({path:'/tmp/xm_flip.png'});await p.mouse.click(195,420);await p.waitForTimeout(3500);await p.screenshot({path:'/tmp/xm_view.png'});
const v=await p.evaluate(()=>({xm:document.getElementById('vw').classList.contains('xm'),hid:document.getElementById('vw').hidden,xmf:0,dn:!!msSt().c_natale}));console.log(JSON.stringify(v));
ok(v.dn,'missione completata');
ok(v.xm&&!v.hid,'viewer con sfondo neve');
for(const n of [2]){await p.evaluate(n=>{document.getElementById('vw').hidden=true;xmAct('xm'+n)},n);await p.waitForTimeout(2600);await p.screenshot({path:'/tmp/xm_bg'+n+'.png'});
 ok(await p.evaluate(n=>document.getElementById('card').dataset.xf===String(n)&&document.getElementById('vw').dataset.xb==='1'&&!!document.querySelector('#card .xmg'),n),'effetto '+n+' attivo (sfondo a pallini)')}
await p.evaluate(()=>{document.getElementById('vw').hidden=true;cur='gQ';goTab('a');tabs();render()});await p.waitForTimeout(800);

await p.evaluate(()=>{document.getElementById('vw').hidden=true;document.getElementById('trm')&&(document.getElementById('trm').hidden=true)});
await p.evaluate(()=>xmAct('xm0'));await p.waitForTimeout(1500);
ok(await p.evaluate(()=>!msSt().c_natale&&msReady().some(m=>m.id==='natale')&&/Dal team di PullTime/.test((document.getElementById('trm')||{}).textContent||'')),'rigenera: dopo averlo aperto il regalo torna disponibile con il popup');
await p.evaluate(()=>xmAct('xm0'));await p.waitForTimeout(1500);
ok(await p.evaluate(()=>msReady().some(m=>m.id==='natale')),'rigenera due volte di fila: ancora disponibile');
ok(!er.length,'nessun errore '+er.join('|'));await b.close();process.exit(bad?1:0)})();
