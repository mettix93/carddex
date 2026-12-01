// v580: scene per il trailer (solo DEV): scambio, bustina con Charizard, Pikachu nel Pokédex, ripresa pulita
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const snap=()=>p.evaluate(()=>JSON.stringify([SKEY,GK("carddex_pk"),GK("carddex_ms"),GK("carddex_dxq"),GK("carddex_aq")].map(k=>localStorage.getItem(k))));
const s0=await snap();
// impostazioni: sezione e interruttore
await p.evaluate(()=>{goTab("s")});await p.waitForTimeout(900);
ok(await p.evaluate(()=>/Scene video/.test(document.querySelector('#set').textContent)),'sezione Scene video nelle impostazioni');
await p.evaluate(()=>SCN.rip(1));
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('#dbgl')).display==='none'),'ripresa pulita: riga di debug nascosta');
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.nvp button[data-t=s]'),'::after').display==='none'),'ripresa pulita: badge DEV nascosto');
await p.evaluate(()=>SCN.rip(0));
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('#dbgl')).display!=='none'),'ripresa pulita spenta: riga di debug di nuovo visibile');
// 1) scambio
await p.evaluate(()=>SCN.trade());await p.waitForTimeout(600);
const nm=await p.evaluate(()=>[document.querySelector('.anme').textContent,document.querySelector('.anth').textContent,FR.dn.give.join(),FR.dn.get.join()]);
ok(nm.join('|')==='Giovannino|Pierpiero|B29|F37','scambio: nomi e carte ('+nm.join('|')+')');
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.anth')).transform==='none'),'scambio: nome dell\'altro dritto');await p.waitForTimeout(9500);await p.screenshot({path:'/tmp/sc1.png'});
ok(await p.evaluate(()=>FR.v==='done'&&/Pierpiero/.test(document.querySelector('#frm').textContent)),'scambio: arriva al riepilogo con Pierpiero');
await p.evaluate(()=>{FRS.on=0;FR.me=null;FR.tr=[];FR.fs=[];FR.v='home';document.querySelector('#frm').hidden=true});
// 3) pokedex con Pikachu
await p.evaluate(()=>SCN.dex());await p.waitForTimeout(500);
ok(await p.evaluate(()=>JSON.stringify(PKDQ)==='[25]'),'pokedex: in coda solo il #25');
await p.waitForTimeout(9000);await p.screenshot({path:'/tmp/sc3.png'});
ok(await p.evaluate(()=>PKDQ.length===0&&!dxFilling),'pokedex: animazione finita');
ok(await p.evaluate(()=>{const o=[];COLS.forEach(co=>st[co.k].forEach(x=>{const c=CARDS[x.id];if(c&&c.dex===25&&x.o)o.push(x.id)}));return o.join()==='B58'}),'pokedex: Pikachu registrato con la carta base B58');
// uscendo dalla scena il salvataggio torna com'era
await p.evaluate(()=>{pkTestEnd()});
ok((await snap())===s0,'salvataggio ripristinato dopo la scena Pokédex');
// 2) bustina
await p.evaluate(()=>SCN.pack());await p.waitForTimeout(1500);
ok(await p.evaluate(()=>JSON.stringify(PKSCN)==='["B96","B4"]'),'bustina: scena armata');
await p.evaluate(()=>pkOpen());await p.waitForTimeout(3500);
const ids=await p.evaluate(()=>pkCards.map(x=>x.c.id).join());
ok(ids==='B96,B4','bustina: carte energia incolore poi Charizard ('+ids+')');
ok(await p.evaluate(()=>PKSCN===null),'bustina: scena consumata');
await p.screenshot({path:'/tmp/sc2.png'});
await p.evaluate(()=>{PKAQ=[];PKDQ=[];dxQSave();pkTestEnd()});
ok((await snap())===s0,'salvataggio ripristinato dopo la bustina');
await b.close();process.exit(bad)})();
