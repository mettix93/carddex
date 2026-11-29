// PullBinder c44: segnalini uniformati (album e notte)
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_devok','1')});await p.goto('http://localhost:8765/collezione.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{const k=COLS[0].k,L=st[k].filter(s=>s.id);L.slice(0,6).forEach((s,i)=>{s.o=1;s.q=i%2?1:3;if(i==1)s.fav=1;if(i==2)s.n="x"});cur=k;FLT="a";tabs();render()});await p.waitForTimeout(800);
await p.screenshot({path:'/tmp/col_b.png'});
const z=await p.evaluate(()=>{const r=e=>{const q=e.getBoundingClientRect();return Math.round(q.width)+'x'+Math.round(q.height)};const o={};['.slot .hs','.slot .fvb','.slot .nt','.slot .cp'].forEach(s=>{const e=document.querySelector(s);o[s]=e?r(e):null});return o});console.log(JSON.stringify(z));
ok(z['.slot .hs']==='20x20'&&(z['.slot .fvb']==null||z['.slot .fvb']==='20x20')&&(z['.slot .nt']==null||z['.slot .nt']==='20x20')&&(z['.slot .cp']==null||z['.slot .cp'].endsWith('x20')),'misure 20px');
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(bad)})();
