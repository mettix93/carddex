// nuovo membro: crea account (permesso notifiche accettato), viene approvato, in Account l'interruttore Notifiche deve essere attivo
const {chromium}=require('playwright');const {DB,mock}=require('./lib_sb.js');DB.comm=true;let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
const STUB=()=>{let sub=null;const reg={pushManager:{getSubscription:async()=>sub,subscribe:async o=>{sub={toJSON:()=>({endpoint:'https://push.example/'+Math.random(),keys:{p256dh:'P',auth:'A'}}),unsubscribe:async()=>{sub=null;return true}};return sub}}};
  Object.defineProperty(navigator,'serviceWorker',{value:{ready:Promise.resolve(reg),register:()=>Promise.resolve(reg),addEventListener(){}},configurable:true});
  window.PushManager=function(){};window.Notification={permission:'default',requestPermission:async()=>{window.Notification.permission='granted';return 'granted'}};
  Object.defineProperty(navigator,'standalone',{value:true,configurable:true})};
async function open(b){const c=await b.newContext({viewport:{width:402,height:874}}),p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.route(/^https?:\/\/(?!localhost|.*supabase)/,r=>r.abort());await mock(p);await p.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','app');localStorage.setItem('cd_gate','on')});await p.addInitScript(STUB);
  await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);return p}
const join=async(p,n)=>{await p.fill('#gtn',n);await p.selectOption('#gbdd','15');await p.selectOption('#gbdm','6');await p.click('#gate [data-g=cr]');await p.waitForTimeout(2200)};
(async()=>{const b=await chromium.launch();
const A=await open(b);await join(A,'Anna');
const B=await open(b);await join(B,'Bruno');
ok(await B.evaluate(()=>/In attesa/.test(document.querySelector('#gate').innerText)),'Bruno in attesa');
ok(await B.evaluate(()=>PNS==='on'),'Bruno: notifiche già attive in sala d\'attesa');
ok(await B.evaluate(()=>/Notifiche attive/.test(document.querySelector('#gate').innerText)),'sala d\'attesa: scritta "Notifiche attive"');
const uid=Object.keys(DB.profiles).find(u=>DB.profiles[u].name==='Bruno');DB.profiles[uid].status='approved';
await B.evaluate(()=>gtCheck());await B.waitForTimeout(1500);
ok(await B.evaluate(()=>!document.getElementById('gate')),'Bruno approvato: porta chiusa');
await B.evaluate(()=>{document.querySelectorAll('#pk').forEach(x=>x.hidden=true);setOpen(1)});await B.waitForTimeout(1500);
const st=await B.evaluate(()=>({pns:PNS,sw:document.querySelector('#set .sw[data-a=pn]')?.getAttribute('aria-checked')}));console.log(JSON.stringify(st));
ok(st.sw==='true','Account: Notifiche attive');
// dopo riavvio (nuovo caricamento): stato riletto dalla sottoscrizione
await B.reload();await B.waitForTimeout(6500);await B.evaluate(()=>{document.querySelectorAll('#pk').forEach(x=>x.hidden=true);setOpen(1)});await B.waitForTimeout(800);
console.log(JSON.stringify(await B.evaluate(()=>({pns:PNS,sw:document.querySelector('#set .sw[data-a=pn]')?.getAttribute('aria-checked'),perm:Notification.permission}))));
ok(!A.errs.length&&!B.errs.length,'nessun errore JS '+A.errs.concat(B.errs).join('|'));await b.close();process.exit(bad)})();
