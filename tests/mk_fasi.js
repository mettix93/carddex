// v775 (DEV): pressione lunga sul mercatino = 3 fasi (aperto, chiuso non sabato, chiuso fino al 15 gennaio)
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13'],serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await c.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','dev')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const lp=async()=>{await p.evaluate(()=>document.querySelector('#pkmk').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForTimeout(900);await p.evaluate(()=>{document.querySelector('#pkmk').dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));document.querySelector('#pkmk').click()});await p.waitForTimeout(500)};
const tap=async()=>{await p.evaluate(()=>document.querySelector('#pkmk').click());await p.waitForTimeout(500)};
const st=()=>p.evaluate(()=>({open:mkOpenNow(),cl:document.querySelector('#pkmk').classList.contains('cl'),t:document.getElementById('tst')?document.getElementById('tst').textContent:'',sheet:document.getElementById('trm')&&!document.getElementById('trm').hidden?document.getElementById('trm').textContent:'',mk:!!document.getElementById('mkp')&&!document.getElementById('mkp').hidden}));
const close=()=>p.evaluate(()=>{try{trClose&&trClose()}catch(e){}const m=document.getElementById('trm');if(m)m.hidden=true;const k=document.getElementById('mkp');if(k&&!k.hidden){try{mkClose()}catch(e){}}});
let s=await st();ok(!s.open&&s.cl,'oggi (reale): chiuso');
await lp();s=await st();ok(s.open&&!s.cl&&/aperto/.test(s.t),'1ª pressione: aperto');await close();
await lp();s=await st();ok(!s.open&&s.cl&&/non è sabato/.test(s.t),'2ª: chiuso non sabato');await tap();s=await st();
ok(/Il mercatino è chiuso/.test(s.sheet)&&/Riapre tra/.test(s.sheet)&&!s.mk,'2ª: popup "chiuso, apre sabato"');await close();
await lp();s=await st();ok(!s.open&&s.cl&&/15 gennaio/.test(s.t),'3ª: chiuso fino al 15 gennaio');await tap();const s3=await st();s.sheet=s3.sheet;s.mk=s3.mk;
ok(/Sta arrivando il mercatino!/.test(s.sheet)&&/Pokedollaro/.test(s.sheet)&&!s.mk,'3ª: popup "in arrivo"');await close();
await lp();s=await st();ok(s.open&&!s.cl&&/aperto/.test(s.t),'4ª: di nuovo aperto (ciclo)');
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();srv.close();process.exit(bad)})()
