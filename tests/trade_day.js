// v576: limite 10 carte al giorno per coppia di amici (giorno solare ora italiana)
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','app')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{frOpen("t")});await p.waitForTimeout(300);
const setup=()=>p.evaluate(()=>{FRS.on||FRS.setup();FR.u="sim-g";FR.v="fr";frDraw();FR.gv={};FR.gt={};FR.tab="give";FR.v="pr";frDraw()});
await setup();
const lab=()=>p.evaluate(()=>[...document.querySelectorAll('#frm .frtb button')].map(e=>e.textContent).join('|')+' // '+document.querySelector('#frm .frft span').textContent);
ok((await lab()).startsWith('Offri (0/10)|Chiedi (0/10)'),'nessuno scambio oggi: 0/10 ('+await lab()+')');
// 6 carte già scambiate oggi con Giulia (sim-g), 5 ieri, 10 con un altro amico oggi
const r=await p.evaluate(()=>{const now=Date.now(),mk=(u,n,t)=>({id:'x'+Math.random(),from_user:'sim-me',to_user:u,give:Array(n).fill('a'),get:Array(n).fill('b'),status:'accepted',created_at:new Date(t).toISOString(),done_at:new Date(t).toISOString()});
 FR.tr=[mk('sim-g',6,now),mk('sim-g',9,now-36e5*30),mk('sim-m',10,now)];return{left:frPairLeft('sim-g'),leftM:frPairLeft('sim-m'),leftX:frPairLeft('altro')}});
ok(r.left===4,'con Giulia restano 4 (6 oggi, ieri non conta): '+r.left);ok(r.leftM===0,'con un altro amico 0 non tocca Giulia: '+r.leftM);ok(r.leftX===10,'amico senza scambi: 10');
await p.evaluate(()=>{FR.gv={};FR.gt={};FR.v="pr";frDraw()});
const l2=await lab();console.log(l2);ok(l2.startsWith('Offri (0/4)|Chiedi (0/4)')&&/ancora 4 carte/.test(l2),'etichette 0/4 e testo "ancora 4 carte"');
// limite di giornata: giorno solare Roma
const d=await p.evaluate(()=>[FRDAY(new Date('2026-11-29T22:30:00Z')),FRDAY(new Date('2026-11-29T23:30:00Z'))]);ok(d[0]==='2026-11-29'&&d[1]==='2026-11-30','mezzanotte ora italiana ('+d+')');
// invio oltre il limite
const e=await p.evaluate(async()=>{try{await frSend('sim-g',['a','a','a','a','a'],['b','b','b','b','b']);return 'ok'}catch(x){return x.message}});ok(/Limite di oggi/.test(e),'invio di 5 con 4 rimaste rifiutato: '+e);
// accettazione oltre il limite
const acc=await p.evaluate(()=>{const t={id:'p1',from_user:'sim-g',to_user:'sim-me',give:Array(5).fill('a'),get:Array(5).fill('b'),status:'pending',created_at:new Date().toISOString(),expires_at:new Date(Date.now()+864e5).toISOString()};FR.tr.unshift(t);frAccept(t);return t.status});ok(acc==='pending','accettazione di 5 con 4 rimaste bloccata');
// limite zero
await p.evaluate(()=>{FR.tr=[{id:'z',from_user:'sim-me',to_user:'sim-g',give:Array(10).fill('a'),get:Array(10).fill('b'),status:'accepted',created_at:new Date().toISOString(),done_at:new Date().toISOString()}];FR.v="pr";frDraw()});
const l3=await lab();ok(/Limite di oggi raggiunto/.test(l3),'a zero: messaggio ('+l3+')');ok(await p.evaluate(()=>document.querySelector('#frm [data-a=send]').disabled),'a zero: Invia disattivato');
await p.evaluate(()=>{FR.v="fr";frDraw()});ok(await p.evaluate(()=>!!document.querySelector('#frm [data-a=prop]').dataset.off),'a zero: "Proponi uno scambio" disattivato');
await b.close();process.exit(bad)})();
