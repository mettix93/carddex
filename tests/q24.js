// v638: Pikachu di compleanno (Q24): nome e data scritti a mano sulla carta, nome digitale col nome utente
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'}),p=await c.newPage();
p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});
await p.route(/^https?:\/\/(?!localhost)/,r=>{const u=new URL(r.request().url());if(u.host==='assets.tcgdex.net'){const f=path.join(__dirname,'..','img','assets.tcgdex.net',u.pathname);if(fs.existsSync(f))return r.fulfill({body:fs.readFileSync(f),contentType:'image/webp'})}r.abort()});
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_user',JSON.stringify({n:'Matteo',bd:'06-28',bs:'2026-01-01'}));sessionStorage.cdmode='g'});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
ok(await p.evaluate(()=>CARDS.Q24.name)==="Pikachu di Matteo",'nome digitale col nome utente');
await p.waitForTimeout(800);await p.evaluate(()=>{[...document.querySelectorAll('button')].filter(b=>/Più tardi/.test(b.textContent)).forEach(b=>b.click())});await p.waitForTimeout(500);await p.evaluate(()=>goTab("g"));await p.waitForTimeout(1200);await p.evaluate(()=>q24Give());await p.waitForTimeout(2500);console.log("vw",await p.evaluate(()=>{const v=document.querySelector("#vw");return v&&!v.hidden}));
const t=await p.evaluate(()=>[...document.querySelectorAll('.q24o b')].map(x=>x.textContent));console.log(JSON.stringify(t));
ok(t[0]==='Matteo'&&t[1]==='28 Giugno','nome e data sulla carta');
await p.screenshot({path:'/tmp/q24.png'});
await b.close();srv.close();process.exit(bad)})();
