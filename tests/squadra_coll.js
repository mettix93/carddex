const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8798);
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const th of['c','n'])for(const m of['c1','c2','c3']){
const c=await b.newContext({viewport:{width:390,height:874},deviceScaleFactor:2,hasTouch:true,serviceWorkers:'block'}),p=await c.newPage();
p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});
await p.route(/^https?:\/\/(?!localhost)/,r=>{const u=new URL(r.request().url());if(u.host==='assets.tcgdex.net'){const f=path.join(__dirname,'..','img','assets.tcgdex.net',u.pathname);if(fs.existsSync(f))return r.fulfill({body:fs.readFileSync(f)})}r.abort()});
await p.addInitScript(([t,m])=>{localStorage.setItem('carddex_user',JSON.stringify({n:'Matteo',av:'B4'}));localStorage.setItem('carddex_teamview',m);localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_theme',t);sessionStorage.cdmode='g'},[th,m]);
await p.goto('http://localhost:8798/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{const ids=['B15','B4','B2','F5','F4','B14'];ids.forEach(id=>{try{if(!teamOwned(id))pkAdd(CARDS[id])}catch(e){}});teamSave(ids)});
await p.evaluate(()=>aslOpen());await p.waitForTimeout(600);await p.evaluate(()=>teamOpen());await p.waitForTimeout(600);
const r=await p.evaluate(()=>({n:document.querySelectorAll('.tmc.cl').length,sw:$('#set').scrollWidth,cw:$('#set').clientWidth,sh:$('#set').scrollHeight,ch:$('#set').clientHeight}));
ok(r.n===6&&r.sw<=r.cw&&r.sh<=r.ch+1,th+m+' '+JSON.stringify(r));
await p.screenshot({path:`/tmp/Fin_${m}_${th}.png`});
if(th==='c'&&m==='c1'){
 // view sheet
 await p.click('[data-a=view]');await p.waitForTimeout(400);const t=await p.evaluate(()=>document.querySelector('#sh')?document.querySelector('#sh').innerText:'');ok(/Collage 3/.test(t)&&/Griglia/.test(t),'sheet vista: '+t.replace(/\n/g,'|').slice(0,80));
 await p.evaluate(()=>{$('#sh').hidden=true});
 const before=await p.evaluate(()=>teamGet().join());
 const rc=await p.evaluate(()=>[...document.querySelectorAll('.tmc')].map(t=>{const r=t.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}));
 await p.mouse.move(rc[0][0],rc[0][1]);await p.mouse.down();await p.waitForTimeout(500);await p.mouse.move(rc[4][0],rc[4][1],{steps:8});await p.mouse.up();await p.waitForTimeout(500);
 const after=await p.evaluate(()=>teamGet().join());console.log(before,'->',after);ok(before!==after,'drag in collage');
}
await c.close()}
await b.close();srv.close();process.exit(bad)})();
