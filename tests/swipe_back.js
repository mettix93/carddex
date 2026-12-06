// swipe indietro: PokéBank e Missioni; drawDex non scrive fuori dal Pokédex
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:402,height:874},hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://localhost:8765/carddex-album.html');await p.evaluate(()=>{localStorage.setItem('carddex_devok','1')});await p.reload();await p.waitForTimeout(1800);
const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)process.exitCode=1};
const swipe=()=>p.evaluate(async()=>{const fire=(t,x)=>{const o={identifier:1,target:document.body,clientX:x,clientY:400,pageX:x,pageY:400};const e=new TouchEvent(t,{touches:t==="touchend"?[]:[new Touch(o)],changedTouches:[new Touch(o)],bubbles:true,cancelable:true});document.body.dispatchEvent(e)};
 fire("touchstart",5);for(let x=20;x<=260;x+=20){fire("touchmove",x);await new Promise(r=>setTimeout(r,16))}fire("touchend",260);await new Promise(r=>setTimeout(r,600))});
// Missioni
await p.evaluate(()=>{if(MODE!=="g")setMode("g");const e=pkBuild();e.hidden=false;msBuild();document.getElementById('msp').hidden=false});
ok(await p.evaluate(()=>!document.getElementById('msp').hidden),'missioni aperte');
await swipe();ok(await p.evaluate(()=>document.getElementById('msp').hidden),'swipe chiude Missioni');ok(await p.evaluate(()=>!document.getElementById('swbd')),'nessun fondo rimasto dopo la chiusura');
// fondo uniforme durante il gesto, rimosso dopo
{const m=await p.evaluate(async()=>{const msp=document.getElementById('msp');msp.hidden=false;const fire=(t,x)=>{const o={identifier:1,target:document.body,clientX:x,clientY:400,pageX:x,pageY:400};document.body.dispatchEvent(new TouchEvent(t,{touches:t==="touchend"?[]:[new Touch(o)],changedTouches:[new Touch(o)],bubbles:true,cancelable:true}))};
 fire("touchstart",5);for(let x=20;x<=120;x+=20){fire("touchmove",x);await new Promise(r=>setTimeout(r,120))}const mid=!!document.getElementById('swbd');fire("touchend",120);await new Promise(r=>setTimeout(r,700));return {mid,after:!!document.getElementById('swbd'),hid:msp.hidden}});
 ok(m.mid,'fondo uniforme presente durante il gesto');ok(!m.after,'fondo rimosso dopo il gesto annullato');ok(!m.hid,'gesto corto: Missioni resta aperta')}
await p.evaluate(()=>{document.getElementById('msp').hidden=false});
// PokéBank
await p.evaluate(()=>{cvOpen()});await p.waitForTimeout(400);
ok(await p.evaluate(()=>{const c=document.getElementById('cvs');return c&&!c.hidden}),'PokéBank aperta');
await swipe();ok(await p.evaluate(()=>{const c=document.getElementById('cvs');return !c||c.hidden}),'swipe chiude PokéBank');
// drawDex fuori dal Pokédex non scrive
const r=await p.evaluate(()=>{document.body.classList.remove("dex");document.body.classList.add("sett");setOpen(1);const e=document.getElementById("set"),a=e.innerHTML;drawDex(1);return {same:e.innerHTML===a,dex:/dxg|dxs|Pokédex/.test(e.innerHTML)&&!/Impostazioni/.test(e.innerHTML)}});
ok(r.same,'drawDex non sovrascrive Account');
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close()})();
