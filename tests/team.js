// Squadra (DEV): quarta opzione in album, scelta di 6 Pokémon diversi, salvataggio
const {chromium,devices}=require('playwright');
let ok=0,ko=0;const T=(c,m)=>{if(c){ok++;console.log('OK  ',m)}else{ko++;console.log('FAIL',m)}};
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{localStorage.setItem('carddex_devok','1');if(!sessionStorage.noenv)localStorage.setItem('carddex_env','dev');sessionStorage.cdmode='g'});
const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(2200);
// dai 10 Pokémon (dex diversi) + 1 doppione di dex
const ids=await p.evaluate(()=>{const out=[];const seen=new Set();for(const co of GCOLS){for(const s of (st[co.k]||[])){const c=CARDS[s.id];if(c&&c.kd==='p'&&c.dex&&!c.opts&&!seen.has(c.dex)&&out.length<8){seen.add(c.dex);s.o=1;s.q=1;out.push(s.id)}}if(out.length>=8)break}save();return out});
T(ids.length===8,'8 Pokémon con dex diversi dati');
T(await p.evaluate(()=>teamCan([],'ZZZ')==="In squadra solo carte Pokémon"),'carta inesistente rifiutata');
const dup=await p.evaluate(a=>{const c=CARDS[a[0]];return teamCan([a[0]],a[0])},ids);T(/Hai già/.test(dup),'stesso Pokémon due volte rifiutato: '+dup);
T(await p.evaluate(a=>teamCan(a.slice(0,6),a[6])!==""&&/completo/.test(teamCan(a.slice(0,6),a[6])),ids),'settima carta rifiutata');
await p.evaluate(()=>{goTab('a');aslOpen()});await p.waitForTimeout(900);
T(await p.evaluate(()=>!!document.querySelector('#set .asc[data-m=t]')),'4ª opzione Squadra in album');
await p.evaluate(()=>document.querySelector('#set .asc[data-m=t]').click());await p.waitForTimeout(300);
T(await p.evaluate(()=>/0 \/ 6/.test(document.querySelector('#set .tmsub').textContent)&&document.querySelectorAll('#set .tme').length===6),'pagina vuota 0/6, 6 slot vuoti');
await p.screenshot({path:'/tmp/team0.png',scale:'css'});
await p.evaluate(()=>document.querySelector('#set .tmbtn').click());await p.waitForTimeout(1800);
T(await p.evaluate(()=>!!(BCK&&BCK.team&&BCK.cap===6)),'selezione squadra avviata');
// scelgo 5: conferma disabilitata
await p.evaluate(a=>{BCK.sel=a.slice(0,5);bcPkBar()},ids);
T(await p.evaluate(()=>document.querySelector('#bcpb .ok').disabled),'con 5 carte Conferma è disabilitato');
await p.evaluate(a=>{BCK.sel=a.slice(0,6);bcPkBar()},ids);
T(await p.evaluate(()=>!document.querySelector('#bcpb .ok').disabled&&/6\/6/.test(document.querySelector('#bcpb span').textContent)),'con 6 carte Conferma attivo');
await p.evaluate(()=>document.querySelector('#bcpb .ok').click());await p.waitForTimeout(2500);
T(await p.evaluate(a=>JSON.stringify(teamGet())===JSON.stringify(a.slice(0,6)),ids),'squadra salvata');
T(await p.evaluate(()=>/6 \/ 6/.test(document.querySelector('#set .tmsub').textContent)&&document.querySelectorAll('#set .tmc[data-i]').length===6),'pagina con 6 carte');
await p.waitForTimeout(500);await p.screenshot({path:'/tmp/team6.png',scale:'css'});
// annulla riporta alla pagina squadra
await p.evaluate(()=>document.querySelector('#set .tmbtn').click());await p.waitForTimeout(1800);
await p.evaluate(()=>document.querySelector('#bcpb .no').click());await p.waitForTimeout(2200);
T(await p.evaluate(()=>!BCK&&!!document.querySelector('#set .tmg')),'Annulla: torna alla pagina Squadra');
// chiudi: torna alla scelta album
await p.evaluate(()=>document.querySelector('#set .bcx').click());await p.waitForTimeout(500);
T(await p.evaluate(()=>!!document.querySelector('#set .aslw')),'X: torna alla scelta Album');
// App mode: nessuna opzione
await p.evaluate(()=>{sessionStorage.noenv=1;localStorage.setItem('carddex_env','app')});await p.reload();await p.waitForTimeout(2200);
await p.evaluate(()=>{goTab('a');aslOpen()});await p.waitForTimeout(900);
T(await p.evaluate(()=>!document.querySelector('#set .asc[data-m=t]')&&document.querySelectorAll('#set .asc').length===3),'App: solo 3 opzioni');
T(er.length===0,'nessun errore JS '+er.join('|'));
console.log(ok+' OK, '+ko+' FAIL');await b.close()})();
