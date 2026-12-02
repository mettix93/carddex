// v588: scena DEV "Missione Mew antico": missione pronta, riscatto con animazione, nessun salvataggio
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const snap=()=>p.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!/^(carddex_stats|carddex_boot|cd_pkg)$/.test(k))o[k]=localStorage.getItem(k)}return JSON.stringify(o)});
const s0=await snap();
await p.evaluate(()=>goTab("s"));await p.waitForTimeout(800);
ok(await p.evaluate(()=>!!document.querySelector('[data-a="sc4"]')),'bottone "Missione Mew antico" nelle scene');
await p.evaluate(()=>document.querySelector('[data-a="sc4"]').click());await p.waitForTimeout(2200);
ok(await p.evaluate(()=>!document.querySelector('#msp').hidden),'pannello missioni aperto');
ok(await p.evaluate(()=>!!document.querySelector('.msi[data-x="mewx"].cl')&&!!document.querySelector('.msi[data-x="mewx"] .msc')),'missione Mew pronta da riscattare');
ok(await p.evaluate(()=>!document.querySelector('.msi.dv')),'niente missioni di prova DEV nella lista');
ok(await p.evaluate(()=>!document.querySelector('.msi[data-x="mew"]')),'la vera missione Mew non c\'è doppia');
await p.screenshot({path:'/tmp/mw1.png'});
await p.evaluate(()=>document.querySelector('.msc[data-m="mewx"]').click());await p.waitForTimeout(700);
ok(await p.evaluate(()=>!!document.querySelector('.msrv')),'parte l\'animazione di riscatto');
await p.waitForTimeout(1600);await p.screenshot({path:'/tmp/mw2.png'});
// segreta: gira la carta col dito
await p.mouse.move(200,430);await p.mouse.down();await p.mouse.move(330,430,{steps:12});await p.mouse.up();await p.waitForTimeout(700);await p.screenshot({path:'/tmp/mw3.png'});
await p.waitForTimeout(3500);
ok(await p.evaluate(()=>!document.querySelector('.msrv')),'animazione finita');
ok(await p.evaluate(()=>!document.querySelector('#vw').hidden&&/Mew/i.test(document.querySelector('#vw').textContent)),'si apre la carta Mew antico');
await p.screenshot({path:'/tmp/mw4.png'});
ok(await p.evaluate(()=>{let n=0;COLS.forEach(co=>st[co.k].forEach(x=>{if(x&&x.id==="X1"&&x.o)n++}));return n===0}),'Mew non finisce nell\'album');
{const s1=await snap(),A=JSON.parse(s0),B=JSON.parse(s1);const d=Object.keys({...A,...B}).filter(k=>A[k]!==B[k]);ok(!d.length,"nessun salvataggio modificato "+d.map(k=>k+": "+String(A[k]).slice(0,60)+" -> "+String(B[k]).slice(0,120)).join(" ; "))}
await p.evaluate(()=>{document.querySelector('#vw').hidden=true});
await p.evaluate(()=>{document.querySelector('#msx').click()});
ok(await p.evaluate(()=>!SCN.mx&&!SCN.mxd),'chiudendo il pannello la scena si azzera');
await p.evaluate(()=>msBuild());
ok(await p.evaluate(()=>!!document.querySelector('.msi.dv')&&!!document.querySelector('.msi[data-x="mew"]')&&!document.querySelector('.msi[data-x="mewx"]')),'missioni normali di nuovo come prima');
await b.close();process.exit(bad)})();
