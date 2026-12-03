// v591: con la tastiera aperta la chat si adatta alla parte visibile (visualViewport simulato, con body spostato)
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{FRS.setup();FR.md="a";FR.v="home";frEl().hidden=false;chSeed();chOpen()});await p.waitForTimeout(900);
const base=await p.evaluate(()=>{const r=document.querySelector('#frm').getBoundingClientRect();return{t:Math.round(r.top),b:Math.round(r.bottom)}});
console.log('base',JSON.stringify(base));
for(const [h,t] of [[540,0],[500,60]]){
 await p.evaluate(([h,t])=>{const vv=window.visualViewport;Object.defineProperty(vv,'height',{value:h,configurable:true});Object.defineProperty(vv,'offsetTop',{value:t,configurable:true});document.getElementById('chin').focus();vv.dispatchEvent(new Event('resize'))},[h,t]);await p.waitForTimeout(500);
 const r=await p.evaluate(()=>{const e=document.querySelector('#frm').getBoundingClientRect(),d=document.querySelector('.chdk').getBoundingClientRect();return{t:Math.round(e.top),b:Math.round(e.bottom),dock:Math.round(d.bottom)}});
 ok(Math.abs(r.t-t)<=1&&Math.abs(r.b-(t+h))<=1,'tastiera h'+h+' off'+t+': chat nella parte visibile ('+JSON.stringify(r)+')');
 ok(r.dock<=t+h,'barra di scrittura sopra la tastiera (bottom '+r.dock+' <= '+(t+h)+')');
}
await p.screenshot({path:'/tmp/kb1.png'});
await p.evaluate(()=>{const vv=window.visualViewport;delete vv.height;delete vv.offsetTop;document.getElementById('chin').blur()});await p.waitForTimeout(500);
const r2=await p.evaluate(()=>{const r=document.querySelector('#frm').getBoundingClientRect();return{t:Math.round(r.top),b:Math.round(r.bottom)}});
ok(r2.t===base.t&&r2.b===base.b,'tastiera chiusa: layout come prima ('+JSON.stringify(r2)+')');
// iOS che non segnala la tastiera: stima
await p.evaluate(()=>{Object.defineProperty(navigator,'userAgent',{value:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',configurable:true});document.getElementById('chin').focus();FR.kbT0=Date.now()-1000;chKbFix()});await p.waitForTimeout(500);
const r3=await p.evaluate(()=>{const e=document.querySelector('#frm').getBoundingClientRect(),d=document.querySelector('.chdk').getBoundingClientRect();return{t:Math.round(e.top),b:Math.round(e.bottom),dock:Math.round(d.bottom),ih:innerHeight}});
ok(r3.t===0&&r3.b<r3.ih*.65&&r3.dock<=r3.b,'tastiera non segnalata: la chat si alza della stima ('+JSON.stringify(r3)+')');
await b.close();process.exit(bad)})();
