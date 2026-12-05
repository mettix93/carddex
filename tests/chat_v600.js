// v600: reazioni (doppio tap), bubbles uguali, spaziature, carta aperta senza pagina rossa, membri/Admin
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{FRS.setup();FR.md="a";FR.v="home";frEl().hidden=false;chSeed();chPoll();frDraw()});await p.waitForTimeout(500);
// membri / admin
const txt=await p.evaluate(()=>document.querySelector('#frm').innerText);
ok(!/\d+ membri/.test(txt)&&/MEMBRI\s*\d+|Membri\s*\d+/i.test(txt),'titolo Membri col numero, niente riquadro');
console.log(txt.replace(/\n+/g,' | ').slice(0,300));
await p.screenshot({path:'/tmp/v600a.png'});
await p.evaluate(()=>{FRS.chat.push({id:50,user_id:"sim-g",name:"Giulia",body:"Una riga lunga che deve andare a capo per vedere quanto spazio prende il testo nella nuvoletta del messaggio qui",created_at:new Date().toISOString()},{id:51,user_id:"sim-g",name:"Giulia",body:"ok",created_at:new Date().toISOString()},{id:52,user_id:"sim-m",name:"Marco",body:"Ciao",created_at:new Date().toISOString()});
 const a=FRS.pool("R"),c=FRS.pool("U");const cc=a.concat(c).find(i=>/Charmeleon/i.test((CARDS[i]||{}).name||""))||a[0];FRS.chat.push({id:53,user_id:"sim-m",name:"Marco",body:" ",card:cc,kind:"e",created_at:new Date().toISOString()},{id:54,user_id:"sim-m",name:"Marco",body:" ",card:a[1],kind:"c",created_at:new Date().toISOString()},{id:55,user_id:FR.me.uid,name:FR.me.name,body:" ",card:a[2],kind:"o",created_at:new Date().toISOString()},{id:56,user_id:FR.me.uid,name:FR.me.name,body:"Grazie!",created_at:new Date().toISOString()})});
await p.evaluate(()=>chOpen());await p.waitForTimeout(800);
// larghezze carte uguali
const w=await p.evaluate(()=>[...document.querySelectorAll('#frm .chc')].map(e=>Math.round(e.getBoundingClientRect().width)));
console.log('larghezze',w);ok(new Set(w).size===1,'tutte le bubbles carta hanno la stessa larghezza');
const hs=await p.evaluate(()=>[...document.querySelectorAll('#frm .chc')].map(e=>Math.round(e.getBoundingClientRect().height)+(e.querySelector('.chnc')?0:0)));console.log('altezze',hs);
// spaziature: tra messaggi della stessa serie e tra serie
const gaps=await p.evaluate(()=>{const L=[...document.querySelectorAll('#frm .chm')],o=[];for(let i=1;i<L.length;i++){const a=L[i-1],c=L[i],ra=[...a.children].filter(x=>!x.classList.contains('chav')&&!x.classList.contains('rx')),la=ra[ra.length-1].getBoundingClientRect(),fc=[...c.children].find(x=>!x.classList.contains('chav')).getBoundingClientRect();o.push([c.className.replace(/chm /,''),Math.round(fc.top-la.bottom)])}return o});
console.log(JSON.stringify(gaps));
const same=gaps.filter(g=>!/ f/.test(' '+g[0])).map(g=>g[1]),ser=gaps.filter(g=>/ f/.test(' '+g[0])&&g[1]<25).map(g=>g[1]);
ok(new Set(same).size===1,'spazio uguale fra messaggi della stessa serie '+[...new Set(same)]);
ok(new Set(ser).size<=1,'spazio uguale fra serie '+[...new Set(ser)]);
await p.screenshot({path:'/tmp/v600b.png'});
// reazione: doppio tap
const t=await p.evaluate(()=>{const e=document.querySelector('#frm .chm[data-mid="51"] .chb');return e?1:0});
await p.evaluate(()=>{document.querySelector('#frm .chm[data-mid="51"] .chb').click();document.querySelector('#frm .chm[data-mid="51"] .chb').click()});await p.waitForTimeout(300);
ok(await p.evaluate(()=>(FR.rx[51]||[]).length===1&&!!document.querySelector('#frm .chm[data-mid="51"] .rx')),'doppio tap: reazione aggiunta');
const sz=await p.evaluate(()=>[...document.querySelectorAll('#frm .chm[data-mid="51"] .rx>*')].map(e=>[Math.round(e.getBoundingClientRect().width),Math.round(e.getBoundingClientRect().height)]));console.log(sz);
ok(sz.every(x=>x[0]===22&&x[1]===22),'cuore e avatar stessa dimensione');
await p.evaluate(()=>{FRS.rx[51]=FR.rx[51]=["sim-m","sim-g",FR.me.uid];chList()});await p.waitForTimeout(200);
await p.screenshot({path:'/tmp/v600c.png'});
await p.evaluate(()=>{document.querySelector('#frm .chm[data-mid="51"] .chb').click();document.querySelector('#frm .chm[data-mid="51"] .chb').click()});await p.waitForTimeout(300);
ok(await p.evaluate(()=>!(FR.rx[51]||[]).includes(FR.me.uid)),'doppio tap di nuovo: reazione tolta');
// tap singolo su un mio messaggio: NON cancella (si cancella solo tenendo premuto)
await p.evaluate(()=>document.querySelector('#frm .chm[data-mid="56"] .chb').click());await p.waitForTimeout(500);
ok(await p.evaluate(()=>!document.querySelector('#sh.on,#sh:not([hidden])')),'tap singolo mio messaggio: nessuna conferma di cancellazione');
await p.evaluate(()=>{const x=document.querySelector('#sh .sb button.no,#sh .sc');});
// carta esibita: niente pagina rossa
await p.reload();await p.waitForTimeout(1200);
await p.evaluate(()=>{FRS.setup();FR.md="a";FR.v="home";frEl().hidden=false;chSeed();const a=FRS.pool("R");FRS.chat.push({id:60,user_id:"sim-m",name:"Marco",body:" ",card:a[1],kind:"e",created_at:new Date().toISOString()});chPoll();frDraw();chOpen()});await p.waitForTimeout(800);
await p.evaluate(()=>{window.__s=[];const t0=performance.now();const iv=setInterval(()=>{const vw=document.querySelector('#vw');window.__s.push([Math.round(performance.now()-t0),!!vw&&!vw.hidden,getComputedStyle(document.body).visibility]);if(performance.now()-t0>2000)clearInterval(iv)},50);document.querySelector('#frm .chc[data-a=chv]').click()});
await p.waitForTimeout(400);console.log(await p.evaluate(()=>JSON.stringify([getComputedStyle(document.documentElement).backgroundColor,getComputedStyle(document.body).backgroundColor,document.body.className,[...document.body.children].filter(e=>getComputedStyle(e).visibility!=='hidden').map(e=>e.id||e.tagName)])));await p.screenshot({path:'/tmp/v600d.png'});await p.waitForTimeout(1800);
const s=await p.evaluate(()=>window.__s);console.log(JSON.stringify(s.filter((x,i)=>i%3==0)));
const first=s.find(x=>x[1]);console.log('carta visibile a',first&&first[0],'ms');
ok(!!first&&first[0]<800,'carta aperta subito');
await b.close();process.exit(bad)})();
