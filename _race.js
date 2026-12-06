const {chromium}=require('playwright');const {DB,mock}=require('/home/claude/carddex/tests/lib_sb.js');DB.comm=true;
(async()=>{const b=await chromium.launch();
for(const [d1,d2,first] of [[0,50,'d'],[300,100,'d'],[600,300,'d'],[900,600,'d'],[200,2000,'d'],[0,50,'c'],[300,120,'c'],[900,700,'c']]){
const c=await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'}),p=await c.newPage();
await p.route(/^https?:\/\/(?!localhost|.*supabase)/,r=>r.abort());await mock(p);
await p.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','app');localStorage.setItem('cd_gate','on');localStorage.setItem('carddex_user',JSON.stringify({n:'Mettix93',bd:'06-28'}));localStorage.setItem('carddex_cloud',JSON.stringify({code:'ABCD1234EFGH5678',uid:'u1'}))});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1200+d1);
await p.click('.nvp button[data-t='+first+']');await p.waitForTimeout(d2);await p.click('.nvp button[data-t=s]');await p.waitForTimeout(3500);
console.log(first,d1,d2,JSON.stringify(await p.evaluate(()=>({cls:document.body.className,acc:!!document.querySelector('#set .ucw'),h:document.querySelector('#set h2')?.textContent}))));await c.close()}
await b.close()})();
