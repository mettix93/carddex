// v642: simulazioni Spin roller in dev (3, 5, 8 giocatori)
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_devok','1');sessionStorage.cdmode='g'});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
for(const [a,n] of [['sps3',3],['sps5',5],['sps8',8]]){
  await p.evaluate(()=>{FRS.sp=null;FR.spShown=null;FR.spAn=null;try{localStorage.removeItem(GK("carddex_frap"))}catch(e){}});
  await p.evaluate(a=>{spScene(a==='sps3'?[1,1,1]:a==='sps5'?[2,1,3,1,2]:[3,3,1,2,1,2,3,1])},a);await p.waitForTimeout(1200);
  const st=await p.evaluate(()=>({n:FR.sp.e.length,s:FR.sp.g.status,w:!!FR.sp.g.winner,sl:document.querySelectorAll('#frm .spav').length,v:FR.v}));
  ok(st.n===n&&st.s==='done'&&st.w&&st.sl===n&&st.v==='sp',a+': '+JSON.stringify(st));
  await p.waitForTimeout(6800);
  ok(await p.evaluate(()=>FR.spShown===FR.sp.g.id&&/Ha vinto/.test(document.querySelector('#spres').textContent)),a+': animazione conclusa, vincitore mostrato');
  await p.screenshot({path:'/tmp/spd_'+n+'.png'});
  await p.evaluate(()=>{const t=document.querySelector('#trm');if(t)t.hidden=true});
}
await b.close();srv.close();process.exit(bad)})();
