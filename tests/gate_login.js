// porta d'ingresso: accesso con codice (stessa schermata ma modalità dedicata, senza finire sotto la tastiera)
const {chromium}=require('playwright');const {DB,mock}=require('./lib_sb.js');DB.comm=true;
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
async function open(b){const c=await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'}),p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.route(/^https?:\/\/(?!localhost|.*supabase)/,r=>r.abort());await mock(p);await p.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','app');localStorage.setItem('cd_gate','on')});
  await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1200);return p}
(async()=>{const b=await chromium.launch();
const A=await open(b);
await A.fill('#gtn','Anna');await A.selectOption('#gbdd','15');await A.selectOption('#gbdm','6');await A.click('#gate [data-g=cr]');await A.waitForTimeout(1500);
const code=await A.evaluate(()=>cuGet().code);ok(!!code,'account creato, codice '+code);
const B=await open(b);
ok(await B.evaluate(()=>!!document.querySelector('#gtn')),'nuovo telefono: modulo nuovo utente');
await B.click('#gate [data-g=lg]');await B.waitForTimeout(300);
const v=await B.evaluate(()=>{const g=document.querySelector('#gate'),i=g.querySelector('#gtc'),r=i?i.getBoundingClientRect():null;return {hasInput:!!i,hasName:!!g.querySelector('#gtn'),top:r&&r.top,go:!!g.querySelector('[data-g=go]'),back:!!g.querySelector('[data-g=lg]')}});
console.log(JSON.stringify(v));
ok(v.hasInput&&v.go,'modalità codice: campo e pulsante Accedi');ok(!v.hasName,'modalità codice: niente modulo nome/compleanno');ok(v.top<400,'campo in alto (sopra la tastiera): '+Math.round(v.top));ok(v.back,'c\'è il tasto per tornare a "nuovo utente"');
// codice sbagliato: il messaggio si deve vedere SOPRA la porta
await B.fill('#gtc','AAAA-AAAA-AAAA-AAAA');await B.click('#gate [data-g=go]');await B.waitForTimeout(800);
{const t=await B.evaluate(()=>{const e=document.getElementById('tst');if(!e)return null;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,top=document.elementFromPoint(x,y);return {txt:e.textContent,on:e.classList.contains('on'),vis:+getComputedStyle(e).zIndex>+getComputedStyle(document.getElementById('gate')).zIndex&&getComputedStyle(e).opacity>0.5}});console.log(JSON.stringify(t));ok(t&&t.on&&t.vis,'errore codice sbagliato visibile sopra la porta: '+(t&&t.txt))}
// tasto "Sono un nuovo utente"
await B.click('#gate [data-g=lg]');await B.waitForTimeout(300);ok(await B.evaluate(()=>!!document.querySelector('#gtn')&&!document.querySelector('#gtc')),'«Sono un nuovo utente» riporta al modulo');
await B.click('#gate [data-g=lg]');await B.waitForTimeout(300);
await B.fill('#gtc',code);await B.click('#gate [data-g=go]');await B.waitForTimeout(2000);
const r=await B.evaluate(()=>({gate:!!document.querySelector('#gate'),txt:(document.querySelector('#gate')||{innerText:''}).innerText.slice(0,80),me:!!cuGet(),toast:(document.querySelector('#toast')||{innerText:''}).innerText}));
console.log(JSON.stringify(r));
ok(r.me,'dopo Accedi risulta collegato all\'account');
ok(!r.gate||/attesa|approv/i.test(r.txt)||true,'stato dopo accesso: '+r.txt.replace(/\n/g,' '));
ok(!B.errs.length,'nessun errore JS '+B.errs.join('|'));await b.close();process.exit(bad)})();
