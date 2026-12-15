// Punti scambio (DEV)
const {chromium,devices}=require('playwright');
let ok=0,ko=0;const T=(c,m)=>{if(c){ok++;console.log('OK  ',m)}else{ko++;console.log('FAIL',m)}};
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13'],serviceWorkers:'block'});const p=await c.newPage();
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev');sessionStorage.cdmode='g'});
const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(2200);
const ev=(f,a)=>p.evaluate(f,a);
const ids=await ev(()=>{const o={C:[],U:[],R:[]};Object.values(CARDS).forEach(c=>{if(c.kd==="p"&&c.dex&&c.sid==="B"){const k=trK(c);if(o[k]&&o[k].length<6)o[k].push(c.id)}});return o});
T(ids.C.length>=5&&ids.U.length>=2&&ids.R.length>=2,'carte C/U/R trovate');
T(await ev(i=>frCost([i.C[0]])===1&&frCost([i.U[0]])===2&&frCost([i.R[0]])===3,ids),'costi 1/2/3');
T(await ev(i=>frCost([i.R[0],i.U[0]])===5&&frCost(i.C.slice(0,5))===5,ids),'rara+non comune = 5, 5 comuni = 5');
await ev(()=>{FR.me={uid:"me"};FR.tr=[]});
T(await ev(()=>frPtLeft()===5),'5 punti a inizio giornata');
// proposta aperta riserva
await ev(i=>{FR.tr=[{id:"a",from_user:"me",to_user:"x",give:[i.R[0]],get:[i.R[1]],status:"pending",created_at:new Date().toISOString(),expires_at:new Date(Date.now()+864e5).toISOString()}]},ids);
T(await ev(()=>frPtLeft()===2&&frPtResv()===3),'proposta aperta riserva 3');
T(await ev(i=>frCost([i.R[0]])>frPtLeft(),ids),'una seconda rara non ci sta più');
T(await ev(i=>{let e="";frSend("y",[i.R[0]],[i.R[1]]).catch(x=>e=x.message);return new Promise(r=>setTimeout(()=>r(/energi|finito|restano/.test(e)),200))},ids),'invio bloccato per punti');
// scaduta: libera
await ev(()=>{FR.tr[0].expires_at=new Date(Date.now()-1000).toISOString()});
T(await ev(()=>frPtLeft()===5),'proposta scaduta libera i punti');
// ricevuta non riserva
await ev(i=>{FR.tr=[{id:"b",from_user:"x",to_user:"me",give:[i.R[0]],get:[i.R[1]],status:"pending",created_at:new Date().toISOString(),expires_at:new Date(Date.now()+864e5).toISOString()}]},ids);
T(await ev(()=>frPtLeft()===5),'proposta ricevuta non riserva');
// accettata oggi spende
await ev(i=>{FR.tr=[{id:"c",from_user:"x",to_user:"me",give:[i.R[0]],get:[i.R[1]],status:"accepted",done_at:new Date().toISOString(),created_at:new Date().toISOString(),expires_at:new Date().toISOString()},{id:"d",from_user:"me",to_user:"y",give:[i.U[0]],get:[i.U[1]],status:"accepted",done_at:new Date().toISOString(),created_at:new Date().toISOString(),expires_at:new Date().toISOString()}]},ids);
T(await ev(()=>frPtUsed()===5&&frPtLeft()===0),'scambi accettati oggi: 3+2 = 5 spesi');
// ieri non conta
await ev(()=>{FR.tr.forEach(t=>{t.done_at=new Date(Date.now()-30*36e5).toISOString()})});
T(await ev(()=>frPtLeft()===5),'scambi di ieri non contano');
// accettazione bloccata se mancano punti
await ev(i=>{FR.tr=[{id:"e",from_user:"me",to_user:"y",give:[i.R[0]],get:[i.R[1]],status:"pending",created_at:new Date().toISOString(),expires_at:new Date(Date.now()+864e5).toISOString()},{id:"f",from_user:"x",to_user:"me",give:[i.R[0],i.U[0]],get:[i.R[1],i.U[1]],status:"pending",created_at:new Date().toISOString(),expires_at:new Date(Date.now()+864e5).toISOString()}]},ids);
T(await ev(()=>frCost(FR.tr[1].give)>frPtLeft()&&/Servono 5 energie scambio, ne hai 2/.test(frWhyAcc("x",FR.tr[1]))),'accettazione: servono 5, ne hai 2');
await ev(i=>{FR.tr=[];FR.u="x";FR.co={x:{}};FR.tab="give";FR.gv={[i.R[0]]:1};FR.gt={}},ids);
T(await ev(i=>{const m=frWhyAdd(i.R[1]);return /Ti restano 2 energie scambio/.test(m)&&/ne costa 3/.test(m)},ids),'messaggio: restano 2 (non 5) e la carta ne costa 3');
await ev(i=>{FR.gv={[i.R[0]]:1,[i.U[0]]:1}},ids);
T(await ev(i=>/Hai usato tutte le energie/.test(frWhyAdd(i.C[0])),ids),'selezione a 5: hai usato tutte le energie');
T(er.length===0,'nessun errore JS '+er.join('|'));
console.log(ok+' OK, '+ko+' FAIL');await b.close()})();
