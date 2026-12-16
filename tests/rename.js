// Cambio nome una sola volta (DEV) con backend finto
const {chromium,devices}=require('playwright');
let ok=0,ko=0;const T=(c,m)=>{if(c){ok++;console.log('OK  ',m)}else{ko++;console.log('FAIL',m)}};
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13'],serviceWorkers:'block'});const p=await c.newPage();
let prof={user_id:'u1',code:'ABC',name:'Mario',status:'approved',is_admin:false,avatar:null,name_changes:0},patches=[],taken=['Luigi'];
await p.route(/^https?:\/\/(?!localhost)/,async r=>{const u=r.request().url(),m=r.request().method();
 if(!/supabase\.co/.test(u))return r.abort();
 const J=(o,s=200)=>r.fulfill({status:s,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(o)});
 if(m==='OPTIONS')return r.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}});
 if(/rpc\/name_free/.test(u)){const n=JSON.parse(r.request().postData()).p_name;return J(!taken.includes(n))}
 if(/\/rest\/v1\/profiles/.test(u)&&m==='PATCH'){const b=JSON.parse(r.request().postData());if(b.name){if(prof.name_changes>=1)return J({message:'name_change_used'},400);patches.push(b.name);prof.name=b.name;prof.name_changes++}return J(null,204)}
 if(/\/rest\/v1\/profiles/.test(u)&&m==='GET')return J([prof]);
 return J([]);});
await c.addInitScript(()=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev');sessionStorage.cdmode='g';
 localStorage.setItem('carddex_user',JSON.stringify({n:'Mario'}));localStorage.setItem('carddex_cloud',JSON.stringify({at:'x',rt:'y',exp:Date.now()+36e5,uid:'u1',code:'ABCDEFGHJKLMNPQR',ack:1}))});
const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(2500);
await p.evaluate(async()=>{await frEnsure();goTab('s');});await p.waitForTimeout(1200);
await p.evaluate(()=>cuUi());await p.waitForTimeout(300);
T(await p.evaluate(()=>!document.querySelector('#set .unch')&&document.querySelector('#unm').readOnly),'niente bottone: nome cliccabile');
T(await p.evaluate(()=>document.querySelector('#unm').readOnly),'campo bloccato di default');
await p.evaluate(()=>document.querySelector('#unm').click());await p.waitForTimeout(400);
await p.screenshot({path:'/tmp/rn1.png'});
// conferma "Sì, conferma"
await p.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>/Sì, conferma/.test(x.textContent)&&x.offsetParent).pop().click());await p.waitForTimeout(500);
T(await p.evaluate(()=>!document.querySelector('#unm').readOnly),'campo sbloccato dopo conferma');
// nome già usato
await p.evaluate(()=>{const u=document.querySelector('#unm');u.value='Luigi';u.dispatchEvent(new Event('change'))});await p.waitForTimeout(400);await p.waitForTimeout(700);
await p.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>/Sì, conferma/.test(x.textContent)&&x.offsetParent).pop().click());await p.waitForTimeout(800);
T(patches.length===0&&await p.evaluate(()=>usrGet().n==='Mario'),'nome già usato: rifiutato');
// vero cambio
await p.evaluate(()=>document.querySelector('#unm').click());await p.waitForTimeout(900);
await p.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>/Sì, conferma/.test(x.textContent)&&x.offsetParent).pop().click());await p.waitForTimeout(400);
await p.evaluate(()=>{const u=document.querySelector('#unm');u.value='Marione';u.dispatchEvent(new Event('change'))});await p.waitForTimeout(1000);
await p.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>/Sì, conferma/.test(x.textContent)&&x.offsetParent).pop().click());await p.waitForTimeout(1000);
T(patches.join()==='Marione'&&await p.evaluate(()=>usrGet().n==='Marione'&&FR.me.nc===1),'cambio riuscito');
T(await p.evaluate(()=>!document.querySelector('#set .unch')&&document.querySelector('#unm').readOnly),'dopo il cambio: niente più bottone, campo bloccato');
// il server rifiuta un secondo cambio
const r2=await p.evaluate(async()=>{try{await sbReq("/rest/v1/profiles?user_id=eq.u1",{m:"PATCH",b:{name:"Altro"}});return 'ok'}catch(e){return e.message}});
T(/name_change_used/.test(r2),'server blocca il secondo cambio');
T(er.length===0,'nessun errore JS '+er.join('|'));
console.log(ok+' OK, '+ko+' FAIL');await b.close()})();
