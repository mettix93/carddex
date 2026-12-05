// v641: swipe indietro dal bordo sinistro sulle pagine con (<) della community
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium}=require('playwright');const {mock}=require('./lib_sb.js');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:402,height:874},hasTouch:true,serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});
await p.route(/^https?:\/\/(?!localhost|.*supabase)/,r=>r.abort());await mock(p);await p.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','app')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1200);
await p.evaluate(()=>{FRS.setup();frOpen("a")});await p.waitForTimeout(1200);
await p.evaluate(()=>{FR.u="sim-g";FR.v="fr";frDraw()});await p.waitForTimeout(500);
ok(await p.evaluate(()=>!!document.querySelector('#frm .cvbk')),'pagina amico con (<)');
// swipe tramite eventi touch sintetici
const sw=async(x0,dx)=>p.evaluate(async([x0,dx])=>{const el=document.querySelector('#frm .cvhd')||document.querySelector('#frm');const mk=(type,x)=>{const t=new Touch({identifier:1,target:el,clientX:x,clientY:300});return new TouchEvent(type,{touches:type==='touchend'?[]:[t],changedTouches:[t],bubbles:true,cancelable:true})};el.dispatchEvent(mk('touchstart',x0));for(let i=1;i<=8;i++){el.dispatchEvent(mk('touchmove',x0+dx*i/8));await new Promise(r=>setTimeout(r,16))}el.dispatchEvent(mk('touchend',x0+dx))},[x0,dx]);
await sw(60,200);await p.waitForTimeout(500);
ok(await p.evaluate(()=>FR.v==="fr"),'swipe non dal bordo: niente');
await sw(8,60);await p.waitForTimeout(600);
ok(await p.evaluate(()=>FR.v==="fr"&&getComputedStyle(document.querySelector('#frm')).transform.replace(/\s/g,'')!=='none'?false:FR.v==="fr"),'swipe corto: resta');
await sw(8,220);await p.waitForTimeout(900);
ok(await p.evaluate(()=>FR.v!=="fr"||document.querySelector('#frm').hidden),'swipe lungo dal bordo: torna indietro, v='+await p.evaluate(()=>FR.v));
ok(await p.evaluate(()=>{const t=document.querySelector('#frm').style.transform;return !t||t==='translateX(0px)'||t==='translateX(0)'||t===''}),'trasformazione ripulita');
await b.close();srv.close();process.exit(bad)})();
