// v784 (DEV): niente numero Pokédex prima del nome fuori dal Pokédex
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();
await p.route(/^https?:\/\/(?!localhost)/,r=>r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')}));
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e)},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{const l=LIST();window.__n=l.length});
const n=await p.evaluate(()=>{const l=LIST();for(let i=0;i<l.length;i++){let c;try{c=eff(l[i])}catch(e){continue}if(c&&c.kd==="p"&&c.dex){openCard(i);return document.getElementById('vh').innerText}}return null});
console.log(env,'album:',JSON.stringify(n));
if(n!==null)ok(env==='dev'?!/^#\d/.test(n):/^#\d/.test(n),env+': album '+(env==='dev'?'senza':'con (invariato)')+' numero');
await p.evaluate(()=>{document.getElementById('vw').hidden=true;goTab('d')});await p.waitForTimeout(800);
await p.evaluate(()=>{DXL=[{id:'B44',o:1}];openCard(0)});await p.waitForTimeout(500);
ok(/^#001 Bulbasaur/.test(await p.evaluate(()=>document.getElementById('vh').innerText)),env+': Pokédex con numero');
await c.close()}
await b.close();srv.close();process.exit(bad)})()
