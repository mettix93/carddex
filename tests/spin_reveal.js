// v711: Spin Roller pronto: le carte in palio compaiono sotto la ruota con animazione, poi Avvia; durata spin piu lunga
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await p.addInitScript(()=>{localStorage.setItem('carddex_env','app');sessionStorage.setItem('cdmode','g')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{cuSet({code:"ABCD1234EFGH5678",ack:1});const ids=Object.keys(CARDS).filter(k=>CARDS[k].kd==="p").slice(0,5);
 FR.me={uid:"me",name:"Io"};FR.pr={me:{name:"Io"},u1:{name:"Luca"},u2:{name:"Anna"},u3:{name:"Gigi"},u4:{name:"Pia"}};FR.av={};
 const now=Date.now(),E=["me","u1","u2","u3","u4"].map((u,i)=>({user_id:u,card:ids[i],w:1,created_at:new Date(now-9e6+i).toISOString()}));
 FR.sp={g:{id:77,status:"done",ends_at:new Date(now-6e5).toISOString(),winner:"u2",frac:.5,creator:"u1"},e:E,pl:E.map(x=>x.user_id)};FR.spAll=[{g:FR.sp.g,e:E,pl:FR.sp.pl}];
 FR.v="sp";FR.md="a";frEl().hidden=false;frDraw();
 return {state:spState(),n:document.querySelectorAll('.spbig .spcm').length,anim:document.querySelectorAll('.spbig .spcm.in').length,lab:(document.querySelector('.spin0h')||{}).textContent,go:!!document.querySelector('[data-a=spgo2]'),txt:document.querySelector('.spmsg span').textContent}});
console.log(JSON.stringify(r));
ok(r.state==="ready"&&r.n===5&&r.anim===5,'5 carte in palio sotto la ruota, con animazione di entrata');
ok(r.lab==="In palio"&&/5 carte in palio/.test(r.txt)&&r.go,'etichetta In palio, testo e tasto Avvia');
await p.waitForTimeout(250);await p.screenshot({path:'/tmp/sr1.png'});await p.waitForTimeout(1800);await p.screenshot({path:'/tmp/sr2.png'});
ok(await p.evaluate(()=>[...document.querySelectorAll('.spbig .spcm')].every(x=>getComputedStyle(x).opacity==='1')),'a fine animazione tutte le carte visibili');
// ridisegno subito dopo: niente nuova animazione da zero (non ripete)
await p.waitForTimeout(1500);const rep=await p.evaluate(()=>{frDraw();return document.querySelectorAll('.spbig .spcm.in').length});
ok(rep===0,'ridisegnando dopo l\'entrata non ripete l\'animazione');
ok(/D=FR\.spFast\?400:12000/.test(await p.content()),'durata spin 12 s');
await p.evaluate(()=>{FR.spFast=1});await p.click('[data-a=spgo2]');await p.waitForTimeout(1500);
ok(await p.evaluate(()=>!!document.querySelector('.spcs')&&FR.spRun===0),'estrazione parte e finisce come prima');
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
