// v928 (DEV): PokéBank, riepilogo conversione
const {chromium,devices}=require('playwright');
const PORT=process.env.PORT||8766;
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
for(const th of ['c','n'])for(const many of [0,1]){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript((th)=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_theme',th);for(const k of['cv','fr','mk','sp','tt'])localStorage.setItem('carddex_info_'+k,'1')},th);
await p.goto('http://localhost:'+PORT+'/carddex-album.html');await p.waitForTimeout(1500);
const N=many?30:5;
await p.evaluate(N=>{let k=0;for(const co of COLS)for(const s of st[co.k]){if(k>=N)break;s.o=1;s.q=4;k++}const o=pkSt();o.pts=100;pkSv(o)},N);
await p.evaluate(()=>cvOpen());await p.waitForTimeout(1000);
await p.evaluate(()=>{const L=cvList();L.forEach((x,i)=>cvSel[x.c.id]=(i%4===1?2:i%5===2?3:1));cvUpd()});
const tag=th+(many?' tante':' poche');
await p.click('#cvok');await p.waitForTimeout(800);
ok(await p.evaluate(()=>!!document.querySelector('#cvs #rcp')),tag+': recap aperto');
const info=await p.evaluate(()=>({h:document.querySelector('#rcp .rqh span').innerText,n:document.querySelectorAll('#rcp .rqi').length,q:[...document.querySelectorAll('#rcp .rqq')].map(x=>x.textContent).join(','),btn:document.querySelector('#rcp [data-a=ok]').textContent,sym:document.querySelectorAll('#rcp .rqh svg').length}));
console.log(JSON.stringify(info));
ok(!info.q.includes('×1'),tag+': ×1 non mostrato');
await p.screenshot({path:`/tmp/rc_${th}_${many?'m':'f'}.png`});
const bal0=await p.evaluate(()=>pkSt().pts);
await p.evaluate(()=>{const q=document.querySelector('#rcp .rqq');q.parentElement.querySelector('.rqm').click()});await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelector('#rcp [data-a=x]').click());await p.waitForTimeout(200);
ok(await p.evaluate(b=>!document.querySelector('#rcp')&&pkSt().pts===b,bal0),tag+': Modifica chiude senza convertire');
await p.click('#cvok');await p.waitForTimeout(500);
const tot=await p.evaluate(()=>{let t=0;for(const x of cvList()){t+=(cvSel[x.c.id]||0)*cvPt(x.c)}return t});
await p.evaluate(()=>document.querySelector('#rcp [data-a=ok]').click());await p.waitForTimeout(800);
ok(await p.evaluate(([b,t])=>pkSt().pts===b+t,[bal0,tot]),tag+': converti +'+tot);
ok(!er.length,tag+': nessun errore '+er.join('|'));await c.close()}
await b.close();process.exit(bad)})();
