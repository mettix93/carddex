// nuovo account creato dopo l'avvio: opzione Notifiche in Account; sala d'attesa con tasto notifiche
const {chromium}=require('playwright');const {DB,mock}=require('./lib_sb.js');DB.comm=true;
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
async function open(b){const c=await b.newContext({viewport:{width:402,height:874}}),p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.route(/^https?:\/\/(?!localhost|.*supabase)/,r=>r.abort());await mock(p);await p.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','app');localStorage.setItem('cd_gate','on')});
  await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);return p}
const join=async(p,n)=>{await p.fill('#gtn',n);await p.selectOption('#gbdd','15');await p.selectOption('#gbdm','6');await p.click('#gate [data-g=cr]');await p.waitForTimeout(1800)};
(async()=>{const b=await chromium.launch();
const A=await open(b);await join(A,'Anna');
const B=await open(b);await join(B,'Bruno');
ok(await B.evaluate(()=>/In attesa/.test(document.querySelector('#gate').innerText)),'Bruno in attesa');
const pn=await B.evaluate(()=>({ok:pnOk(),btn:!!document.querySelector('#gate [data-g=pn]'),pns:PNS}));console.log(JSON.stringify(pn));
ok(!pn.ok||pn.btn||pn.pns==='on','sala d\'attesa: tasto notifiche presente quando supportate (pnOk='+pn.ok+')');
// Account di Anna (creato dopo l'avvio): riga Notifiche
await A.evaluate(()=>{setOpen(1)});await A.waitForTimeout(2500);
const r=await A.evaluate(()=>({pnOk:pnOk(),pns:PNS,row:/Notifiche/.test(document.getElementById('set').innerText)}));console.log(JSON.stringify(r));
ok(!r.pnOk||r.row,'Account: riga Notifiche presente (PNS='+r.pns+')');
ok(!A.errs.length&&!B.errs.length,'nessun errore JS '+A.errs.concat(B.errs).join('|'));await b.close();process.exit(bad)})();
