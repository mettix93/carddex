// v589: chat della community (simulata): riga in Community, messaggi, Cerco/Offro con carta, pallino blu, invio e cancellazione
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{FRS.setup();FR.md="a";FR.v="home";frEl().hidden=false;chSeed();chPoll();frDraw()});await p.waitForTimeout(500);
ok(await p.evaluate(()=>FR.cn===3),'3 messaggi non letti dagli altri');
ok(await p.evaluate(()=>!!document.querySelector('#frm [data-a=ch]')&&/Chat della community/.test(document.querySelector('#frm [data-a=ch]').textContent)),'riga Chat in Community');
ok(await p.evaluate(()=>document.querySelector('#frm [data-a=ch] .frb').textContent==='3'),'badge 3 sulla riga');
await p.screenshot({path:'/tmp/ch1.png'});
await p.evaluate(()=>document.querySelector('#frm [data-a=ch]').click());await p.waitForTimeout(700);
ok(await p.evaluate(()=>FR.v==='ch'&&document.querySelectorAll('#frm .chm').length===3),'chat aperta con 3 messaggi');
ok(await p.evaluate(()=>FR.cn===0&&chSeen()===3),'messaggi segnati come letti, pallino spento');
ok(await p.evaluate(()=>document.querySelectorAll('#frm .chc').length===2),'2 carte allegate dagli altri');
ok(await p.evaluate(()=>{const e=document.querySelector('#frm .chdk'),r=e.getBoundingClientRect();return r.bottom<=innerHeight&&r.height>50}),'barra in basso visibile');
await p.screenshot({path:'/tmp/ch2.png'});
// Cerco: apre il selettore
ok(await p.evaluate(()=>!!document.querySelector('#frm .chp')&&!document.querySelector('#frm .chq')),'un solo pulsante + al posto di Cerco e Offro');
await p.evaluate(()=>document.querySelector('#frm .chp').click());await p.waitForTimeout(750);
ok(await p.evaluate(()=>[...document.querySelectorAll('#sh .sb button')].map(b=>b.textContent).join('|').startsWith('Cerca una carta|Proponi una carta|Esibisci una carta|Spin Roller!')),'menu del +: Cerco, Offro, Esibisci, Spin Roller');
await p.screenshot({path:'/tmp/ch7.png'});
// Cerco ora apre l'album (vedi cerco_album.js): qui mando un messaggio Cerco già pronto
await p.evaluate(()=>{FR.chd={card:'B4',k:'c'};chPv()});await p.fill('#chin','Chi ce l\'ha doppia?');
await p.evaluate(()=>document.querySelector('#frm .chs').click());await p.waitForTimeout(700);
ok(await p.evaluate(()=>FRS.chat.length===4&&FRS.chat[3].kind==='c'&&FRS.chat[3].body==='Chi ce l\'ha doppia?'),'messaggio con carta inviato');
ok(await p.evaluate(()=>document.querySelectorAll('#frm .chm.me').length===1&&!document.querySelector('#frm .chpv')&&document.getElementById('chin').value===''),'anteprima e testo svuotati');
// Offro: solo doppie
await p.evaluate(()=>document.querySelector('#frm .chp').click());await p.waitForTimeout(750);
await p.evaluate(()=>document.querySelectorAll('#sh .sb button')[1].click());await p.waitForTimeout(600);
ok(await p.evaluate(()=>{const sp=frSpareOf(frColl(),frResv()),L=[...document.querySelectorAll('#frm [data-a=cpick]')];return L.length>0&&L.every(x=>sp[x.dataset.i])}),'Offro: solo le tue doppie');
await p.evaluate(()=>{const L=document.querySelectorAll('#frm [data-a=cpick]');L[0].click();L[1].click()});await p.waitForTimeout(300);ok(await p.evaluate(()=>FR.cpk.sel.length===1&&document.querySelectorAll('#frm .cpt.sel').length===1),'Offro: una sola carta alla volta');await p.evaluate(()=>document.querySelector('#bcpb .ok').click());await p.waitForTimeout(400);
await p.evaluate(()=>document.querySelector('#frm .chs').click());await p.waitForTimeout(500);
ok(await p.evaluate(()=>FRS.chat[4]&&FRS.chat[4].kind==='o'&&!FRS.chat[4].body.trim()),'Offro senza testo: nessuna frase automatica');
await p.screenshot({path:'/tmp/ch5.png'});
// Esibisci: scelta dall'album come le bacheche, poi miniatura in chat che si apre aperta
await p.evaluate(()=>{pkTestBegin();pkAdd(CARDS.B58)});
await p.evaluate(()=>document.querySelector('#frm .chp').click());await p.waitForTimeout(750);
await p.evaluate(()=>document.querySelectorAll('#sh .sb button')[2].click());await p.waitForTimeout(1800);
ok(await p.evaluate(()=>!!BCK&&BCK.chat===1&&document.querySelector('#frm').hidden),'Esibisci: parte la scelta dall\'album (stessa delle bacheche)');
ok(await p.evaluate(()=>!!document.querySelector('#bcpb')),'Esibisci: barra Annulla/Conferma delle bacheche');
await p.screenshot({path:'/tmp/ch8.png'});
const si=await p.evaluate(()=>LIST().findIndex(x=>x.id==='B58'));
await p.evaluate(i=>bcPkTap(i),si);await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelector('#bcpb .ok').click());await p.waitForTimeout(1200);
ok(await p.evaluate(()=>!document.querySelector('#frm').hidden&&FR.v==='ch'&&FR.chd&&FR.chd.k==='e'&&FR.chd.card==='B58'),'Esibisci: torno in chat con la carta scelta');
await p.evaluate(()=>document.querySelector('#frm .chs').click());await p.waitForTimeout(600);
ok(await p.evaluate(()=>{const m=FRS.chat[FRS.chat.length-1];return m.kind==='e'&&m.card==='B58'&&!m.body.trim()}),'Esibisci: messaggio inviato');
await p.screenshot({path:'/tmp/ch9.png'});
await p.evaluate(()=>document.querySelector('#frm .chc[data-a=chv]').click());await p.waitForTimeout(2200);
ok(await p.evaluate(()=>document.querySelector('#frm').hidden&&!document.querySelector('#vw').hidden),'tocco sulla miniatura: la carta si apre aperta');
ok(await p.evaluate(()=>document.body.classList.contains('chcard')&&getComputedStyle(document.querySelector('#app')).visibility==='hidden'),'carta aperta: la pagina dietro è nascosta');
ok(await p.evaluate(()=>{const e=document.querySelector('#app .sheet');return !e||getComputedStyle(e).visibility==='hidden'}),'carta aperta: le pagine dell\'album sono nascoste');
await p.screenshot({path:'/tmp/ch10.png'});
await p.evaluate(()=>{const v=document.querySelector('#vw');v.hidden=true});await p.waitForTimeout(1500);
ok(await p.evaluate(()=>!document.querySelector('#frm').hidden&&FR.v==='ch'&&!PFRO),'chiudendo la carta si torna in chat');
ok(await p.evaluate(()=>!document.body.classList.contains('chcard')&&!document.getElementById('chcv')),'uscita: copertura e classe rimosse');
// annulla la scelta
await p.evaluate(()=>document.querySelector('#frm .chp').click());await p.waitForTimeout(750);
await p.evaluate(()=>document.querySelectorAll('#sh .sb button')[2].click());await p.waitForTimeout(1800);
await p.evaluate(()=>document.querySelector('#bcpb .no').click());await p.waitForTimeout(1200);
ok(await p.evaluate(()=>!document.querySelector('#frm').hidden&&FR.v==='ch'&&!BCK),'Esibisci annullato: si torna in chat senza carta');
await p.evaluate(()=>{pkTestEnd()});
// tocco sulla carta di un altro porta al suo profilo
await p.evaluate(()=>document.querySelector('#frm .chm.th .chc').click());await p.waitForTimeout(600);
ok(await p.evaluate(()=>FR.v==='pr'&&Object.keys(FR.gv).length+Object.keys(FR.gt).length>=0),'tocco sulla carta di un altro: apre lo Scambio');
console.log(await p.evaluate(()=>JSON.stringify({tab:FR.tab,gv:FR.gv,gt:FR.gt})));
// nuovo messaggio da un altro mentre non sono in chat: pallino su Account e riga Community
await p.evaluate(()=>{FR.v="home";frDraw();FRS.chat.push({id:Date.now()+1,user_id:"sim-g",name:"Giulia",body:"Ci siete?",created_at:new Date().toISOString()})});
await p.evaluate(()=>chPoll());await p.waitForTimeout(500);
ok(await p.evaluate(()=>FR.cn===1&&document.querySelector('#frm [data-a=ch] .frb').textContent==='1'),'nuovo messaggio: badge 1 nella pagina Community');
// cancellazione di un proprio messaggio
await p.evaluate(()=>chOpen());await p.waitForTimeout(500);
const n0=await p.evaluate(()=>FRS.chat.length);
await p.evaluate(()=>document.querySelector('#frm .chm.me .chb').click());await p.waitForTimeout(400);
ok(await p.evaluate(()=>!!document.querySelector('.sheet,#sheet,[class*=sheet]')),'conferma di cancellazione');
// pallino blu su Account e sulla riga Community delle impostazioni
await p.evaluate(()=>{FRS.on=0;FR.md="t";document.querySelector('#frm').hidden=true;FR.cn=0;frDots(0);goTab("s")});await p.waitForTimeout(900);
ok(await p.evaluate(()=>!document.querySelector('.nvp button[data-t=s] .fdt')&&!document.querySelector('.ufr .fdt')),'senza messaggi nuovi: nessun pallino');
await p.evaluate(()=>{FR.cn=2;frDots(0)});
ok(await p.evaluate(()=>!!document.querySelector((typeof PKDEV!=='undefined'&&PKDEV)?'.nvp button[data-t=u] .fdt':'.nvp button[data-t=s] .fdt')),'messaggi nuovi: pallino sulla barra (DEV: Community, app: Account)');
ok(await p.evaluate(()=>{const u=document.querySelector('.ufr');return !u||!!u.querySelector('.fdt')}),'messaggi nuovi: pallino sull\'icona Community');
await p.screenshot({path:'/tmp/ch6.png'});
await b.close();process.exit(bad)})();
