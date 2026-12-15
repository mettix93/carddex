// Sfide a squadre (DEV): logica + UI
const {chromium,devices}=require('playwright');
let ok=0,ko=0;const T=(c,m)=>{if(c){ok++;console.log('OK  ',m)}else{ko++;console.log('FAIL',m)}};
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev');sessionStorage.cdmode='g'});
const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(2200);
const ev=(f,a)=>p.evaluate(f,a);
await ev(()=>{goTab('a');aslOpen()});await p.waitForTimeout(900);
// squadra
const ids=await ev(()=>{const o=[],s=new Set();for(const co of GCOLS)for(const x of (st[co.k]||[])){const c=CARDS[x.id];if(c&&c.kd==='p'&&c.dex&&!c.opts&&!s.has(c.dex)&&o.length<6){s.add(c.dex);x.o=1;x.q=1;o.push(x.id)}}save();return o});
T(ids.length===6,'6 carte');
T(await ev(()=>tcCreate("open").err&&/squadra/i.test(tcCreate("open").err)),'senza squadra: rifiutata');
await ev(a=>teamSave(a),ids);
const r1=await ev(()=>tcCreate("open"));T(r1.ok,'sfida aperta creata');
T(await ev(()=>/già/.test(tcCreate("open").err)),'una sola sfida attiva per persona');
// accettazione da finto utente
const id=r1.id,team2=await ev(()=>tcSimTeam("sim-g"));T(team2.length===6,'squadra finta di 6');
T(await ev(([i,t])=>tcAccept(i,{u:"sim-g",n:"Giulia",team:t}).ok,[id,team2]),'accettata');
T(await ev(i=>tcRd().l[0].st==="vote",id),'stato voto');
// voti: partecipanti non votano, un voto per utente
T(await ev(i=>/partecip/.test(tcVote(i,tcMe().u,"a").err),id),'chi partecipa non vota');
T(await ev(i=>tcVote(i,"v1","a").ok&&!!tcVote(i,"v1","b").err,id),'un voto per utente');
// 1 voto: valida ma senza premio
await ev(()=>{const o=tcRd();o.l[0].te=tcNow()-1;tcWr(o);tcTick()});
let x=await ev(()=>tcRd().l[0]);T(x.st==="done"&&x.res.w==="a"&&x.res.pz===0,'1 voto: vince a, nessun premio');
// limite 3 sfide
await ev(()=>localStorage.removeItem(GK("carddex_tch")));
await ev(()=>{const o=tcRd();["x","y","z"].forEach((u,i)=>o.l.push({id:"k"+i,a:{u:"s"+u,n:u,team:[]},b:null,mode:"open",st:"wait",t0:tcNow(),votes:{},ext:0}));tcWr(o)});
T(await ev(()=>/Troppe/.test(tcCreate("open").err)),'max 3 sfide in chat');
// premio: 10 voti = 50 tetto, 12 voti = 50, vince me
await ev(()=>localStorage.removeItem(GK("carddex_tch")));
const pts0=await ev(()=>pkSt().pts||0);
const i2=(await ev(()=>tcCreate("open"))).id;
await ev(([i,t])=>tcAccept(i,{u:"sim-m",n:"Marco",team:t}),[i2,await ev(()=>tcSimTeam("sim-m"))]);
await ev(i=>{for(let k=0;k<12;k++)tcVote(i,"w"+k,k<8?"a":"b")},i2);
await ev(()=>{const o=tcRd();o.l[0].te=tcNow()-1;tcWr(o);tcTick()});
x=await ev(()=>tcRd().l[0]);T(x.res.w==="a"&&x.res.pz===50,'12 voti: premio tetto 50: '+x.res.pz);
T(await ev(p0=>(pkSt().pts||0)===p0+50,pts0),'Pokédollari accreditati');
T(await ev(()=>tcRd().w===1&&tcMedal(1)===1),'prima vittoria: medaglia Roccia');
// 4 voti = 20
await ev(()=>{const o=tcRd();o.l=[];tcWr(o)});
const i3=(await ev(()=>tcCreate("open"))).id;
await ev(([i,t])=>tcAccept(i,{u:"sim-a",n:"Anna",team:t}),[i3,await ev(()=>tcSimTeam("sim-a"))]);
await ev(i=>{for(let k=0;k<4;k++)tcVote(i,"q"+k,k<3?"b":"a")},i3);
await ev(()=>{const o=tcRd();o.l[0].te=tcNow()-1;tcWr(o);tcTick()});
x=await ev(()=>tcRd().l[0]);T(x.res.w==="b"&&await ev(p0=>(pkSt().pts||0)===p0+50,pts0),'perde: nessun premio a me, vince lei (20p a lei)');
// zero voti = annullata
await ev(()=>{const o=tcRd();o.l=[];tcWr(o)});
const i4=(await ev(()=>tcCreate("open"))).id;
await ev(([i,t])=>tcAccept(i,{u:"sim-g",n:"Giulia",team:t}),[i4,await ev(()=>tcSimTeam("sim-g"))]);
await ev(()=>{const o=tcRd();o.l[0].te=tcNow()-1;tcWr(o);tcTick()});
T(await ev(()=>tcRd().l[0].st==="void"&&tcRd().l[0].why==="novote"),'zero voti: annullata');
// pareggio: proroga 2h poi nessun vincitore
await ev(()=>{const o=tcRd();o.l=[];tcWr(o)});
const i5=(await ev(()=>tcCreate("open"))).id;
await ev(([i,t])=>tcAccept(i,{u:"sim-g",n:"Giulia",team:t}),[i5,await ev(()=>tcSimTeam("sim-g"))]);
await ev(i=>{tcVote(i,"p1","a");tcVote(i,"p2","b")},i5);
await ev(()=>{const o=tcRd();o.l[0].te=tcNow()-1;tcWr(o);tcTick()});
T(await ev(()=>tcRd().l[0].st==="vote"&&tcRd().l[0].ext===1),'pareggio: proroga');
await ev(()=>{const o=tcRd();o.l[0].te=tcNow()-1;tcWr(o);tcTick()});
T(await ev(()=>tcRd().l[0].st==="done"&&tcRd().l[0].res.w===null),'pareggio dopo proroga: nessun vincitore');
// mirata: solo il destinatario accetta
await ev(()=>{const o=tcRd();o.l=[];tcWr(o)});
const i6=(await ev(()=>tcCreate("dm",{u:"sim-m",n:"Marco"}))).id;
T(await ev(([i,t])=>/riservata/.test(tcAccept(i,{u:"sim-g",n:"G",team:t}).err),[i6,team2]),'mirata: altri non accettano');
await ev(()=>{const o=tcRd();o.l[0].t0=tcNow()-25*36e5;tcWr(o);tcTick()});
T(await ev(()=>tcRd().l[0].why==="exp"),'mirata scaduta dopo 24h');
// UI
await ev(()=>{const o=tcRd();o.l=[];tcWr(o)});
const i7=(await ev(()=>tcCreate("open"))).id;
await ev(([i,t])=>tcAccept(i,{u:"sim-g",n:"Giulia",team:t}),[i7,await ev(()=>tcSimTeam("sim-g"))]);
await ev(i=>tcOpen(i),i7);await p.waitForTimeout(600);
T(await ev(()=>document.querySelectorAll('#tcv .tcc').length===12&&/VS/.test(document.querySelector('#tcv .tcmid').textContent)),'vista: 2 colonne x 6 + VS');
await p.screenshot({path:'/tmp/tcv.png',scale:'css'});
T(await ev(()=>!document.querySelector('#tcv [data-a=va]')),'partecipante: niente pulsanti di voto');
T(er.length===0,'nessun errore JS '+er.join('|'));
console.log(ok+' OK, '+ko+' FAIL');await b.close()})();
