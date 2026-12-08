// v710: negli scambi (riepilogo/storico) l'avatar dell'amico e' quello aggiornato, non l'iniziale
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await p.addInitScript(()=>{localStorage.setItem('carddex_env','app');sessionStorage.setItem('cdmode','g')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{cuSet({code:"ABCD1234EFGH5678",ack:1});
 const ids=Object.keys(CARDS).filter(k=>CARDS[k].kd==="p").slice(0,3);
 FR.me={uid:"me",name:"Io"};FR.pr={me:{name:"Io"},u1:{name:"Luca"},u2:{name:"Anna"}};FR.av={u1:ids[0],u2:ids[1]};
 FR.fs=[{id:"f1",status:"accepted",user_id:"me",friend_id:"u1"},{id:"f2",status:"accepted",user_id:"u2",friend_id:"me"}];
 const t=(id,f,to,st)=>({id,from_user:f,to_user:to,give:[ids[2]],get:[ids[1]],status:st,created_at:new Date().toISOString(),updated_at:new Date().toISOString(),expires_at:new Date(Date.now()+864e5).toISOString()});
 FR.tr=[t("t1","me","u1","accepted"),t("t2","u2","me","accepted"),t("t3","u1","me","declined")];
 const d=document.createElement('div');d.innerHTML=frTrSec(FR.me,FR.tr);document.body.appendChild(d);d.querySelectorAll('.frr').forEach(x=>x.classList.add('q'));
 const rows=[...d.querySelectorAll('.frr')].filter(x=>/Luca|Anna/.test(x.textContent));return {n:rows.length,av:rows.map(x=>!!x.querySelector('.fra.avc'))}});
console.log(JSON.stringify(r));
ok(r.n>=1&&r.av.every(Boolean),'righe scambi con avatar aggiornato ('+r.av.join()+')');
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
