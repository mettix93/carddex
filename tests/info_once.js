// le (i): si aprono da sole solo la prima volta
const {chromium}=require('playwright');const {DB,mock}=require('./lib_sb.js');DB.comm=true;DB.freshInfo=true;let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'}),p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost|.*supabase)/,r=>r.abort());await mock(p);
await p.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','app');localStorage.setItem('cd_gate','on')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.fill('#gtn','Anna');await p.selectOption('#gbdd','15');await p.selectOption('#gbdm','6');await p.click('#gate [data-g=cr]');await p.waitForTimeout(2500);
const vis=()=>p.evaluate(()=>{const e=document.getElementById('cvi2');return !!e&&!e.hidden?(e.innerText.slice(0,40)):''});
const close=()=>p.evaluate(()=>{const e=document.getElementById('cvi2');if(e)e.hidden=true});
await p.evaluate(()=>{document.querySelectorAll('#pk').forEach(x=>x.hidden=true);cvOpen()});await p.waitForTimeout(900);
let v=await vis();ok(/Converti/i.test(v),'Converti doppie: info automatica la prima volta ('+v.replace(/\n/g,' ')+')');await close();
await p.evaluate(()=>{document.getElementById('cvs').hidden=true;cvOpen()});await p.waitForTimeout(900);ok(!(await vis()),'Converti doppie: seconda volta niente');
await p.evaluate(()=>trTab('t'));await p.waitForTimeout(900);v=await vis();ok(/Scambio/i.test(v),'Scambio (PokéBank): info automatica ('+v.replace(/\n/g,' ')+')');await close();
await p.evaluate(()=>{trTab('c');trTab('t')});await p.waitForTimeout(900);ok(!(await vis()),'Scambio: seconda volta niente');
await p.evaluate(()=>{document.getElementById('cvs').hidden=true;frOpen('t')});await p.waitForTimeout(1500);v=await vis();ok(/Scambio/i.test(v),'Pagina amici: info automatica ('+v.replace(/\n/g,' ')+')');await close();
await p.evaluate(()=>{document.getElementById('frm').hidden=true;frOpen('t')});await p.waitForTimeout(1200);ok(!(await vis()),'Pagina amici: seconda volta niente');
await p.evaluate(()=>{FR.cpk=FR.cpk||{};FR.cpk.spin=1;FR.cpk.sel=[];FR.v='cp';frDraw()});await p.waitForTimeout(1500);v=await vis();ok(/Spin/i.test(v),'Spin Roller: info automatica ('+v.replace(/\n/g,' ')+')');await close();
await p.evaluate(()=>{FR.v='home';frDraw();FR.v='cp';frDraw()});await p.waitForTimeout(1200);ok(!(await vis()),'Spin Roller: seconda volta niente');
ok(p.errs.length===0,'nessun errore JS '+p.errs.join('|'));console.log(bad?bad+' FALLITI':'TUTTO OK');await b.close();process.exit(bad)})();
