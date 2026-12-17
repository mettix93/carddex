// v945 (DEV): clic su un "Cerco" senza avere la carta doppia → avviso, niente scelta carte
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{FRS.setup();FR.md="a";FR.v="home";frEl().hidden=false;chSeed();chPoll();frDraw()});await p.waitForTimeout(500);
const ids=await p.evaluate(()=>{const sp=frSpareOf(frColl(),frResv()),n=new Date().toISOString(),no=Object.keys(CARDS).find(i=>!sp[i]),yes=Object.keys(sp)[0];FRS.chat.push({id:70,user_id:"sim-m",name:"Marco",body:" ",card:no,kind:"c",created_at:n},{id:71,user_id:"sim-m",name:"Marco",body:" ",card:yes,kind:"c",created_at:n});return [no,yes]});
await p.evaluate(()=>chOpen());await p.waitForTimeout(800);
const run=async(spare,idx)=>{await p.evaluate(i=>{[...document.querySelectorAll('#frm .chc[data-a="chtr"][data-k="c"]')].filter(e=>e.dataset.ids===i)[0].click()},idx);await p.waitForTimeout(600);
 return p.evaluate(()=>({v:FR.v,toast:(document.querySelector('#tst')||{}).innerText||''}))};
let r=await run(0,ids[0]);console.log(r);ok(r.v==='ch','senza doppia: resta in chat');ok(/Non hai questa carta doppia/.test(r.toast),'avviso mostrato');
await p.waitForTimeout(3500);
r=await run(0,ids[1]);console.log(r);ok(r.v==='pr','con doppia: si apre la scelta');
await b.close();console.log(bad?'FALLITI':'TUTTO OK');process.exit(bad)})();
