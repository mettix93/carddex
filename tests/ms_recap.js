// missione: niente toast "album Promo"; chiusa la carta -> riepilogo con la sola carta, poi album
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:402,height:874},hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://localhost:8765/carddex-album.html');await p.evaluate(()=>{localStorage.setItem('carddex_devok','1')});await p.reload();await p.waitForTimeout(1800);
const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)process.exitCode=1};
const r=await p.evaluate(()=>{if(MODE!=="g")setMode("g");const m=msAll().find(x=>!x.dev&&!x.scn&&x.id!=="mew"&&x.r&&!msDone(x)&&CARDS[x.r]);window.__m=m;m.n=()=>m.N();goTab("b");pkChoose&&0;try{msGo?msGo():0}catch(e){}return m?m.id:null});
ok(!!r,'missione trovata '+r);
await p.evaluate(()=>{const e=pkBuild();e.hidden=false;msBuild();document.getElementById('msp').hidden=false;window.__t=[];const o=window.toast;window.toast=function(t){window.__t.push(t);return o.apply(this,arguments)}});
await p.evaluate(id=>{document.querySelector('#msp .msc[data-m="'+id+'"]').click()},r);
await p.waitForTimeout(2600);
if(await p.evaluate(()=>!!document.querySelector('.msrv'))){await p.mouse.move(120,430);await p.mouse.down();for(let x=120;x<=300;x+=15){await p.mouse.move(x,430);await p.waitForTimeout(16)}await p.mouse.up()}
// salta la rivelazione se presente
for(let i=0;i<30;i++){const st=await p.evaluate(()=>({o:!!document.querySelector('.msrv'),v:!document.getElementById('vw').hidden}));if(st.v)break;await p.waitForTimeout(300)}
ok(await p.evaluate(()=>!document.getElementById('vw').hidden),'carta aperta');
await p.waitForTimeout(800);
ok(await p.evaluate(()=>!window.__t.some(t=>/Promo/i.test(t))),'nessun toast Promo: '+await p.evaluate(()=>window.__t.join('|')));
await p.evaluate(()=>{document.getElementById('vw').hidden=true});
await p.waitForTimeout(800);
const s=await p.evaluate(()=>{const s=document.getElementById('pksum');return {vis:!s.hidden,n:s.querySelectorAll('.pkgd>div').length,more:!!document.getElementById('pks2'),btn:document.getElementById('pks1')&&document.getElementById('pks1').textContent,nw:!!s.querySelector('.pkn.nw')}});
console.log(JSON.stringify(s));
ok(s.vis&&s.n===1,'riepilogo con 1 sola carta');ok(!s.more,'niente "Apri un\'altra"');ok(s.nw,'badge NUOVA');
await p.screenshot({path:'/tmp/ms_recap.png'});
await p.evaluate(()=>document.getElementById('pks1').click());
await p.waitForTimeout(3500);
const a=await p.evaluate(()=>({pk:document.getElementById('pk').hidden,cur,gq:/gQ|promo/i.test(cur)||cur}));
console.log(JSON.stringify(a));
ok(a.pk,'riepilogo chiuso, si va all\'album');
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close()})();
