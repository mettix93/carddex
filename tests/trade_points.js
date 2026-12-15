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
await ev(()=>{FR.tr[0].created_at=new Date(Date.now()-10000).toISOString();FR.tr[0].expires_at=new Date(Date.now()-1000).toISOString()});
T(await ev(()=>frPtLeft()===5),'proposta scaduta lo stesso giorno: punti tornano');
// ricevuta non riserva
await ev(i=>{FR.tr=[{id:"b",from_user:"x",to_user:"me",give:[i.R[0]],get:[i.R[1]],status:"pending",created_at:new Date().toISOString(),expires_at:new Date(Date.now()+864e5).toISOString()}]},ids);
T(await ev(()=>frPtLeft()===5),'proposta ricevuta non riserva');
// accettata oggi spende
await ev(i=>{FR.tr=[{id:"c",from_user:"x",to_user:"me",give:[i.R[0]],get:[i.R[1]],status:"accepted",done_at:new Date().toISOString(),created_at:new Date().toISOString(),expires_at:new Date().toISOString()},{id:"d",from_user:"me",to_user:"y",give:[i.U[0]],get:[i.U[1]],status:"accepted",done_at:new Date().toISOString(),created_at:new Date().toISOString(),expires_at:new Date().toISOString()}]},ids);
T(await ev(()=>frPtLeft()===0),'scambi accettati oggi: 3+2 = 5 spesi');
// ieri non conta
await ev(()=>{FR.tr.forEach(t=>{t.done_at=new Date(Date.now()-30*36e5).toISOString();t.created_at=t.done_at})});
T(await ev(()=>frPtLeft()===5),'scambi di ieri non contano');
// accettazione bloccata se mancano punti
await ev(i=>{FR.tr=[{id:"e",from_user:"me",to_user:"y",give:[i.R[0]],get:[i.R[1]],status:"pending",created_at:new Date().toISOString(),expires_at:new Date(Date.now()+864e5).toISOString()},{id:"f",from_user:"x",to_user:"me",give:[i.R[0],i.U[0]],get:[i.R[1],i.U[1]],status:"pending",created_at:new Date().toISOString(),expires_at:new Date(Date.now()+864e5).toISOString()}]},ids);
T(await ev(()=>frCost(FR.tr[1].give)>frPtLeft()&&/Servono 5 energie scambio, ne hai 2/.test(frWhyAcc("x",FR.tr[1]))),'accettazione: servono 5, ne hai 2');
await ev(i=>{FR.tr=[];FR.u="x";FR.co={x:{}};FR.tab="give";FR.gv={[i.R[0]]:1};FR.gt={}},ids);
T(await ev(i=>{const m=frWhyAdd(i.R[1]);return /Ti restano 2 energie scambio/.test(m)&&/ne costa 3/.test(m)},ids),'messaggio: restano 2 (non 5) e la carta ne costa 3');
await ev(i=>{FR.gv={[i.R[0]]:1,[i.U[0]]:1}},ids);
T(await ev(i=>/Hai usato tutte le energie/.test(frWhyAdd(i.C[0])),ids),'selezione a 5: hai usato tutte le energie');

// ---- rimborsi (regola: rifiutata/annullata/scaduta tornano, anche il giorno dopo, tetto 5) ----
await ev(i=>{window.__i=i},ids);
// proposta di ieri ancora aperta: oggi si riparte da 5/5
await ev(()=>{const i=__i,n=Date.now();FR.tr=[{id:"y1",from_user:"me",to_user:"x",give:[i.R[0]],get:[i.R[1]],status:"pending",created_at:new Date(n-30*36e5).toISOString(),expires_at:new Date(n+36e5).toISOString()}]});
T(await ev(()=>frPtLeft()===5&&frPtResv()===3&&frPtBack()===0),'proposta di ieri ancora aperta: oggi 5/5, nulla da recuperare');
// 5+3: spendo 5, poi la proposta di ieri scade -> 3
await ev(()=>{const i=__i,n=Date.now();FR.tr=[{id:"y2",from_user:"me",to_user:"x",give:[i.R[0]],get:[i.R[1]],status:"pending",created_at:new Date(n-30*36e5).toISOString(),expires_at:new Date(n-1000).toISOString()},{id:"a1",from_user:"x",to_user:"me",give:[i.R[2],i.U[2]],get:[i.R[3],i.U[3]],status:"accepted",done_at:new Date(n-5000).toISOString(),created_at:new Date(n-36e5).toISOString(),expires_at:new Date(n+36e5).toISOString()}]});
T(await ev(()=>frPtLeft()===3),'speso 5 oggi, poi scade proposta di ieri da 3: ne tornano 3');
// già a 5: nessun rimborso
await ev(()=>{FR.tr=[{id:"y3",from_user:"me",to_user:"x",give:[__i.R[0]],get:[__i.R[1]],status:"pending",created_at:new Date(Date.now()-30*36e5).toISOString(),expires_at:new Date(Date.now()-1000).toISOString()}]});
T(await ev(()=>frPtLeft()===5),'scaduta con contatore già a 5: resta 5');
// tetto: speso 1, rimborso 3 -> arriva solo 1
await ev(()=>{const i=__i,n=Date.now();FR.tr=[{id:"y4",from_user:"me",to_user:"x",give:[i.R[0]],get:[i.R[1]],status:"declined",created_at:new Date(n-30*36e5).toISOString(),done_at:new Date(n-1000).toISOString(),expires_at:new Date(n+36e5).toISOString()},{id:"a2",from_user:"x",to_user:"me",give:[i.C[0]],get:[i.C[1]],status:"accepted",done_at:new Date(n-5000).toISOString(),created_at:new Date(n-36e5).toISOString(),expires_at:new Date(n+36e5).toISOString()}]});
T(await ev(()=>frPtLeft()===5),'speso 1, rifiutata di ieri da 3: ne arriva 1 sola (tetto 5)');
// rifiutata il giorno dopo con contatore a 1 -> 4
await ev(()=>{const i=__i,n=Date.now();FR.tr=[{id:"y5",from_user:"me",to_user:"x",give:[i.R[0]],get:[i.R[1]],status:"declined",created_at:new Date(n-30*36e5).toISOString(),done_at:new Date(n-1000).toISOString(),expires_at:new Date(n+36e5).toISOString()},{id:"a3",from_user:"x",to_user:"me",give:[i.U[2],i.U[3]],get:[i.U[0],i.U[1]],status:"accepted",done_at:new Date(n-5000).toISOString(),created_at:new Date(n-36e5).toISOString(),expires_at:new Date(n+36e5).toISOString()}]});
T(await ev(()=>frPtLeft()===4),'speso 4, rifiutata di ieri da 3: 1+3 = 4');
// annullata il giorno dopo: rimborsa
await ev(()=>{const i=__i,n=Date.now();FR.tr=[{id:"y6",from_user:"me",to_user:"x",give:[i.R[0]],get:[i.R[1]],status:"cancelled",created_at:new Date(n-30*36e5).toISOString(),done_at:new Date(n-1000).toISOString(),expires_at:new Date(n+36e5).toISOString()},{id:"a4",from_user:"x",to_user:"me",give:[i.R[2],i.U[2]],get:[i.R[3],i.U[3]],status:"accepted",done_at:new Date(n-5000).toISOString(),created_at:new Date(n-36e5).toISOString(),expires_at:new Date(n+36e5).toISOString()}]});
T(await ev(()=>frPtLeft()===3),'annullata di ieri: rimborsa anche il giorno dopo');
// stesso giorno: proposta+rifiuto = netto zero
await ev(()=>{const n=Date.now();FR.tr=[{id:"s1",from_user:"me",to_user:"x",give:[__i.R[0]],get:[__i.R[1]],status:"declined",created_at:new Date(n-10000).toISOString(),done_at:new Date(n-1000).toISOString(),expires_at:new Date(n+36e5).toISOString()}]});
T(await ev(()=>frPtLeft()===5),'proposta e rifiuto lo stesso giorno: 5/5');
// proposta di ieri accettata oggi: il proponente non paga altro
await ev(()=>{const n=Date.now();FR.tr=[{id:"s2",from_user:"me",to_user:"x",give:[__i.R[0]],get:[__i.R[1]],status:"accepted",created_at:new Date(n-30*36e5).toISOString(),done_at:new Date(n-1000).toISOString(),expires_at:new Date(n+36e5).toISOString()}]});
T(await ev(()=>frPtLeft()===5),'proposta di ieri accettata oggi: proponente non paga altre energie');
// proposta aperta di oggi: recuperabile
await ev(()=>{const n=Date.now();FR.tr=[{id:"s3",from_user:"me",to_user:"x",give:[__i.R[0]],get:[__i.R[1]],status:"pending",created_at:new Date(n-10000).toISOString(),expires_at:new Date(n+36e5).toISOString()}]});
T(await ev(()=>frPtLeft()===2&&frPtBack()===3),'proposta aperta di oggi: 2/5, 3 recuperabili');

// ---- blocchi in selezione (abbinamento + energie) ----
await ev(i=>{window.__i=i;FR.me={uid:"me"};FR.u="x";FR.co={x:{}};FR.tab="give";FR.tr=[{id:"q",from_user:"me",to_user:"y",give:[i.U[0]],get:[i.U[1]],status:"pending",created_at:new Date(Date.now()-5000).toISOString(),expires_at:new Date(Date.now()+864e5).toISOString()}];FR.gv={[i.R[0]]:1};FR.gt={}},ids);
T(await ev(()=>frPtLeft()===3),'blocchi: 3 energie disponibili');
T(await ev(()=>frNeedAdd(__i.R[1],"give")>3&&frNeedAdd(__i.C[0],"give")>3),'blocchi: con una rara offerta (3/3) non posso offrire altro');
T(await ev(()=>{FR.tab="get";return frNeedAdd(__i.U[0],"get")>3&&frNeedAdd(__i.C[0],"get")>3&&frNeedAdd(__i.R[1],"get")===3}),'blocchi: chiedere solo una rara');
T(await ev(()=>{FR.tab="get";const m=frWhyAdd(__i.U[0]);return /Per abbinare le carte servono 5 energie scambio/.test(m)&&/ne hai 3/.test(m)}),'blocchi: messaggio abbinamento');
T(await ev(()=>{FR.tab="give";const m=frWhyAdd(__i.C[0]);return /Hai usato tutte le energie/.test(m)&&/ne costa 1/.test(m)}),'blocchi: messaggio energie finite');
await ev(()=>{FR.tr=[];FR.tab="get"});
T(await ev(()=>frNeedAdd(__i.U[0],"get")===5&&frPtLeft()===5),'blocchi: con 5 energie rara offerta + non comune chiesta = 5, consentito');
await ev(()=>{FR.gv={[__i.C[0]]:1};FR.gt={}});
T(await ev(()=>frNeedAdd(__i.C[1],"get")===1&&frNeedAdd(__i.C[1],"give")===2),'blocchi: comune offerta, comune chiesta costa 1 in tutto');
T(er.length===0,'nessun errore JS '+er.join('|'));
console.log(ok+' OK, '+ko+' FAIL');await b.close()})();
