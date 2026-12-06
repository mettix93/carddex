const {chromium}=require('playwright');const {DB,mock}=require('./lib_sb.js');DB.comm=true;let ok=0,bad=0;const T=(n,c)=>{console.log((c?'OK ':'FAIL ')+n);c?ok++:bad++};
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block',hasTouch:true}),p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.route(/^https?:\/\/(?!localhost|.*supabase)/,r=>r.abort());await mock(p);
await p.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','app');localStorage.setItem('cd_gate','on');localStorage.setItem('carddex_user',JSON.stringify({n:'Mettix93',bd:'06-28'}));localStorage.setItem('carddex_cloud',JSON.stringify({code:'ABCD1234EFGH5678',uid:'u1'}));localStorage.setItem('carddex_dxq_a',JSON.stringify([1,4,7,25,39]))});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const st=()=>p.evaluate(()=>({on:document.querySelector('.nvp button.on')?.dataset.t,cls:document.body.className.replace(/\b(gm|pv|pkNv|xf)\b/g,'').trim(),content:document.querySelector('#set .ucw')?'acc':document.querySelector('#set .aslw')?'asl':document.querySelector('#set .dxi')?'dex':'?'}));
const tap=async(t,w)=>{await p.tap('.nvp button[data-t='+t+']');await p.waitForTimeout(w)};
const want={d:'dex',s:'acc',c:'asl'};
for(const [t,w] of [['d',2500],['s',2500],['d',2500],['c',2500],['s',2500],['d',2500],['s',300],['c',2500],['s',1500]]){await tap(t,w);const s=await st();T(t+' -> '+JSON.stringify(s),s.content===want[t]&&s.on===t)}
console.log(await p.evaluate(()=>localStorage.carddex_err));console.log('ok',ok,'bad',bad);await b.close()})().catch(e=>{console.log('EXC',e.message.slice(0,300));process.exit(1)});
