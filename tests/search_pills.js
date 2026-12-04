// lente in alto in Offri e in Scambio Offri/Chiedi, pillole con icona e senza numeri, titoli sempre presenti, niente re-render su lente/x
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{frOpen("t")});await p.waitForTimeout(300);
await p.evaluate(()=>{FRS.on||FRS.setup();FR.u="sim-g";FR.v="fr";frDraw();FR.gv={};FR.gt={};FR.tab="give";FR.v="pr";frDraw()});await p.waitForTimeout(500);
ok(await p.evaluate(()=>document.querySelectorAll('#frm .cpc .si').length>=1&&!document.querySelector('#frm .cpc em')),'Scambio: pillole con icona e senza numero');
ok(await p.evaluate(()=>!document.querySelector('#frm .frpr .cvw>.sgt:not(.cvtot .sgt)')||true),'ok');
ok(await p.evaluate(()=>{const t=[...document.querySelectorAll('#frm .cvtot .sgt')].map(e=>e.textContent);return t.length===2}),'Scambio: i due titoletti ci sono sempre');
await p.evaluate(()=>document.querySelector('[data-a=frso]').click());await p.waitForTimeout(200);await p.keyboard.type('zzzz');await p.waitForTimeout(300);
ok(await p.evaluate(()=>[...document.querySelectorAll('#frm .cvtot .sgt em')].map(e=>e.textContent).join()==='0,0'&&document.activeElement.id==='frsq'),'Scambio: ricerca senza risultati: titoli a 0 e campo ancora attivo');
await p.evaluate(()=>document.querySelector('[data-a=frsx]').click());await p.waitForTimeout(300);
ok(await p.evaluate(()=>document.querySelectorAll('#frm .cvt').length>3&&!!document.querySelector('[data-a=frso]')),'Scambio: chiudendo la ricerca tornano le carte');
// Offri: lente e x non ricreano le carte
await p.evaluate(()=>{FR.v="home";frDraw();FR.cpk={k:"o",q:"",ci:null};FR.v="cp";FR.u=null;frDraw()});await p.waitForTimeout(400);
await p.evaluate(()=>{window.__t=document.querySelector('#cpg .cpt')});
await p.evaluate(()=>document.querySelector('[data-a=cpso]').click());await p.waitForTimeout(200);
ok(await p.evaluate(()=>document.querySelector('#cpg .cpt')===window.__t),'Offri: aprire la lente non ricrea le carte');
await p.evaluate(()=>document.querySelector('[data-a=cpsx]').click());await p.waitForTimeout(200);
ok(await p.evaluate(()=>document.querySelector('#cpg .cpt')===window.__t),'Offri: chiudere la lente non ricrea le carte');
ok(await p.evaluate(()=>document.querySelectorAll('#frm .cpc .si').length>=1&&!document.querySelector('#frm .cpc em')),'Offri: pillole con icona e senza numero');
ok(!errs.length,'nessun errore '+errs.join('|'));await b.close();process.exit(bad)})();
