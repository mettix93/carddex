const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8767);
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const th of['c','n']){
const c=await b.newContext({viewport:{width:390,height:Number(process.env.VH||844)},hasTouch:true,serviceWorkers:'block'}),p=await c.newPage();
p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});
await p.route(/^https?:\/\/(?!localhost)/,r=>{const u=new URL(r.request().url());if(u.host==='assets.tcgdex.net'){const f=path.join(__dirname,'..','img','assets.tcgdex.net',u.pathname);if(fs.existsSync(f))return r.fulfill({body:fs.readFileSync(f)})}r.abort()});
await p.addInitScript(t=>{localStorage.setItem('carddex_user',JSON.stringify({n:'Matteo',av:'B4'}));localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_theme',t);sessionStorage.cdmode='g'},th);
await p.goto('http://localhost:8767/carddex-album.html');await p.waitForTimeout(2000);
await p.evaluate(()=>{[...document.querySelectorAll('button')].filter(b=>/Più tardi/.test(b.textContent)).forEach(b=>b.click())});
await p.evaluate(()=>{const ids=['B15','B4','B2','F5','F4','B14','B1'];ids.forEach(id=>{try{if(!teamOwned(id))pkAdd(CARDS[id])}catch(e){}});teamSave(ids.slice(0,6))});
await p.evaluate(()=>aslOpen());await p.waitForTimeout(700);await p.evaluate(()=>teamOpen());await p.waitForTimeout(500);
const m=await p.evaluate(()=>({tiles:document.querySelectorAll('.tmc').length,sw:document.querySelectorAll('.tmsw').length,sW:$("#set").scrollWidth,cW:$("#set").clientWidth,sH:$("#set").scrollHeight,cH:$("#set").clientHeight,chips:[...document.querySelectorAll('.tmc')].map(t=>[...t.querySelectorAll('.tmxt i')].map(i=>i.textContent).join('/'))}));
console.log(th,JSON.stringify(m));
ok(m.tiles===6,'6 tiles');ok(m.sW<=m.cW,'no horizontal overflow');ok(m.sH<=m.cH+1,'no vertical scroll');
await p.screenshot({path:'/tmp/sq_'+th+'.png'});
// drag reorder: long press tile0 -> tile 3
const r=await p.evaluate(()=>[...document.querySelectorAll('.tmc')].map(t=>{const r=t.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}));
const before=await p.evaluate(()=>teamGet().join());
await p.mouse.move(r[0][0],r[0][1]);await p.mouse.down();await p.waitForTimeout(500);await p.mouse.move(r[3][0],r[3][1],{steps:8});await p.waitForTimeout(100);await p.mouse.up();await p.waitForTimeout(500);
const after=await p.evaluate(()=>teamGet().join());console.log(before,'->',after);
ok(before!==after&&after.split(',')[3]==='B15','drag reorder saved');
// pick flow via swap on tile 1
await p.evaluate(()=>document.querySelectorAll('.tmsw')[1].click());await p.waitForTimeout(900);
const pk=await p.evaluate(()=>({cls:document.body.className,dxf:DXF,nv:getComputedStyle($("#nv")).display,bk:!!$("#tmbk"),n:document.querySelectorAll('.dxi').length,tm:document.querySelectorAll('.dxi.tmin').length}));
console.log(JSON.stringify(pk));ok(/tmpk/.test(pk.cls)&&pk.dxf==='o'&&pk.nv==='none'&&pk.bk,'pick mode');ok(pk.tm===5,'5 dimmed team members');
await p.screenshot({path:'/tmp/sqpk_'+th+'.png'});
// tap Blastoise-already-in-team -> toast, not sheet; tap Pokemon not in team (Bulbasaur d1 B1)
const bp=await p.evaluate(()=>{const x=[...document.querySelectorAll('.dxi:not(.tmin)[data-d]')].pop();window.TD=x&&+x.dataset.d;if(!x)return null;const r=x.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});
if(bp){await p.touchscreen.tap(bp[0],bp[1]);await p.waitForTimeout(600);
const sh=await p.evaluate(()=>!!document.querySelector('#sh .miss, #sh [data-v]')||!!$("#sh")&&!$("#sh").hidden);ok(sh,'chooser opens');await p.screenshot({path:'/tmp/sqsh_'+th+'.png'});
const sel=await p.evaluate(()=>{const e=document.querySelector('#sh .th button:not(.miss)');if(e){e.click();return 1}return 0});await p.waitForTimeout(900);
const fin=await p.evaluate(()=>({t:teamGet().join(),cls:document.body.className,tmsub:!!document.querySelector('.tmsub'),f:DXF}));console.log(sel,JSON.stringify(fin));
ok(sel&&fin.t.split(',')[1]!=='B2'&&!/tmpk/.test(fin.cls)&&fin.tmsub,'pick sets slot and returns to team page');}else ok(false,'Bulbasaur not in dex');
await c.close()}
await b.close();srv.close();process.exit(bad)})();
