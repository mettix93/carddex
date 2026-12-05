// pillole: mai Promo, tutti i set sbloccati anche se vuoti; cancellazione messaggio solo con pressione lunga
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block',hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{frOpen("t")});await p.waitForTimeout(300);
await p.evaluate(()=>{FRS.on||FRS.setup();FR.u="sim-g";FR.v="fr";frDraw();FR.gv={};FR.gt={};FR.tab="give";FR.v="pr";frDraw()});await p.waitForTimeout(500);
const exp=await p.evaluate(()=>GCOLS.filter(c=>!c.s.every(x=>x==="Q"||x==="X")&&c.set!==0&&!c.s.every(pkLkS)).map(c=>c.t));
let t=await p.evaluate(()=>[...document.querySelectorAll('#frm .cpc')].map(x=>x.textContent.trim()));
ok(!t.includes('Promo')&&exp.every(n=>t.includes(n)),'Scambio: tutte le pillole dei set sbloccati, nessun Promo '+t.length+'/'+exp.length);
await p.evaluate(()=>{FR.v="home";frDraw();FR.cpk={k:"o",q:"",ci:null};FR.v="cp";FR.u=null;frDraw()});await p.waitForTimeout(400);
t=await p.evaluate(()=>[...document.querySelectorAll('#frm .cpc')].map(x=>x.textContent.trim()));
ok(!t.includes('Promo')&&exp.every(n=>t.includes(n)),'Offri: tutte le pillole, nessun Promo '+t.length);
await p.evaluate(()=>{FR.v="home";frDraw();cvOpen()});await p.waitForTimeout(700);
t=await p.evaluate(()=>[...document.querySelectorAll('#cvs .cpc')].map(x=>x.textContent.trim()));
ok(!t.includes('Promo')&&exp.every(n=>t.includes(n)),'PokéBank: tutte le pillole, nessun Promo '+t.length);
// chat: tocco breve non cancella, pressione lunga sì
await p.evaluate(()=>{const c=$("#cvs");if(c)c.hidden=true;FRS.setup();FR.md="a";FR.v="home";frEl().hidden=false;chSeed();chOpen()});await p.waitForTimeout(900);
await p.evaluate(()=>{FRS.chat.push({id:999,user_id:FR.me.uid,name:"Io",body:"da cancellare",created_at:new Date().toISOString()});chFetch().then(chList)});await p.waitForTimeout(600);
console.log(await p.evaluate(()=>({me:FR.me&&FR.me.uid,n:document.querySelectorAll('#chl .chb').length,hid:frEl().hidden,v:FR.v,len:FRS.chat.length})));const el=await p.$('#frm [data-a=chdel]');const bx=await el.boundingBox();
await p.mouse.click(bx.x+10,bx.y+10);await p.waitForTimeout(300);
ok(await p.evaluate(()=>!document.querySelector('#sh.on, #sh:not([hidden]) .sb')||!/Cancellare/.test(document.body.innerText)),'tocco breve: nessuna richiesta di cancellazione');
await p.mouse.move(bx.x+10,bx.y+10);await p.mouse.down();await p.waitForTimeout(800);await p.mouse.up();await p.waitForTimeout(300);
ok(await p.evaluate(()=>/Cancellare questo messaggio/.test(document.body.innerText)),'pressione lunga: chiede di cancellare');
ok(!errs.length,'nessun errore '+errs.join('|'));await b.close();process.exit(bad)})();
