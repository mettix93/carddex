const {chromium}=require('playwright');const {DB,mock}=require('./lib_sb.js');DB.comm=true;DB.freshInst=true;let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();
for(const [name,ua] of [['iPhone',null],['Android','Mozilla/5.0 (Linux; Android 14) Chrome/120 Mobile']]){
const c=await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block',...(ua?{userAgent:ua}:{})}),p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost|.*supabase)/,r=>r.abort());await mock(p);
await p.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','app');localStorage.setItem('cd_gate','on')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const t=await p.evaluate(()=>document.querySelector('#gate')?.innerText||'');
ok(/Prima di iniziare/.test(t)&&/Aggiungi alla schermata Home/.test(t)&&/Installa app/.test(t),name+': pagina di installazione al primo accesso');
ok(t.indexOf(name==='iPhone'?'iPhone (Safari)':'Android (Chrome)')<t.indexOf(name==='iPhone'?'Android (Chrome)':'iPhone (Safari)'),name+': prima le istruzioni del suo telefono');
if(name==='iPhone')await p.screenshot({path:'/tmp/inst.png'});
await p.click('#gate [data-g=fine]');await p.waitForTimeout(400);
ok(await p.evaluate(()=>/Community privata/.test(document.querySelector('#gate').innerText)),name+': dopo "Fatto" la registrazione');
await p.reload();await p.waitForTimeout(1500);
ok(await p.evaluate(()=>/Community privata/.test(document.querySelector('#gate').innerText)),name+': ricaricando non ricompare');
ok(!p.errs.length,name+': nessun errore JS '+p.errs.join('|'));await c.close()}
console.log(bad?bad+' FALLITI':'TUTTO OK');await b.close();process.exit(bad)})();
