const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.addInitScript(()=>{localStorage.setItem('cd_info_fr','1')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
const r=await p.evaluate(()=>{const now=new Date(),g1={id:1,status:"open",created_at:now.toISOString(),ends_at:new Date(Date.now()+SPH).toISOString()},old={id:2,status:"done",created_at:new Date(Date.now()-3*864e5).toISOString(),ends_at:new Date(Date.now()-3*864e5+SPH).toISOString()},nc={id:3,status:"open",ends_at:new Date(Date.now()+36e5).toISOString()};return[spAtT(g1),spAtT(old),spAtT(nc)]});
console.log(JSON.stringify(r));
ok(/^ · avviato alle \d\d[:.]\d\d$/.test(r[0]),'oggi: "alle HH:MM"');ok(/^ · avviato \d\d\/\d\d \d\d[:.]\d\d$/.test(r[1]),'giorni fa: data + ora');ok(/avviato alle/.test(r[2]),'senza created_at: ricavato da ends_at');
ok(!errs.length,'nessun errore '+errs);console.log(bad?'FAIL':'OK');process.exitCode=bad?1:0;await b.close()})();
