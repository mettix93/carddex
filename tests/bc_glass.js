// v586: ingresso carte in bacheca: vetro vero (assente, poi arriva, poi resta di default) e carta del legno tutta davanti
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const F=process.argv[2]||'carddex-album.html',b=await chromium.launch();
for(const st of ['w','g','m']){
 const p=await(await b.newContext({viewport:{width:402,height:874},hasTouch:true,isMobile:true,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/'+F);await p.waitForTimeout(1500);
 await p.evaluate(st=>{BCH=[{id:'t',nm:'Prova',o:'g',al:null,st,sz:2,cards:[]}];BCK=null;BCI=0;goTab("c")},st);await p.waitForTimeout(1200);
 await p.evaluate(()=>{drawAsl();bcList()});await p.waitForTimeout(900);
 const base=await p.evaluate(()=>{const g=document.querySelector('#set .bgl'),c=getComputedStyle(g),k=document.querySelector('#set .bcase'),bn=getComputedStyle(k.querySelector('.bin'));return{op:c.opacity,bg:bn.backgroundImage.length+'|'+bn.boxShadow}});
 await p.evaluate(()=>{window.__s=[];const o=window.sfx;window.sfx=n=>{window.__s.push(n);try{o(n)}catch(e){}};BCK={b:BCH[0],i:0,chain:1,sel:['B4','B29'],cap:2};bcPkOk()});await p.waitForTimeout(900);
 const mid=await p.evaluate(()=>{const k=document.querySelector('#set .bcase'),g=k.querySelector('.bgl');return{bgx:k.classList.contains('bgx'),op:getComputedStyle(g).opacity,pane:!!k.querySelector('.bgp'),clone:document.querySelectorAll('#bcfx .bcfc').length}});
 ok(mid.bgx&&mid.op==='0'&&!mid.pane,st+': vetro assente mentre arrivano le carte');
 if(st==='w'){ // la carta grande del legno è un doppione davanti a tutto, tutta dentro lo schermo
  let ft=null;for(let t=0;t<30&&!ft;t++){await p.waitForTimeout(60);ft=await p.evaluate(()=>{const c=document.querySelector('#bcfx .bcfc');if(!c)return null;const r=c.getBoundingClientRect(),x=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return{in:r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight,w:Math.round(r.width)}})}
  ok(ft&&ft.in,'legno: carta in volo interamente nello schermo, nel livello davanti ('+JSON.stringify(ft)+')')}
 let seen=false;for(let t=0;t<80&&!seen;t++){await p.waitForTimeout(100);seen=await p.evaluate(()=>{const k=document.querySelector('#set .bcase');return k&&!k.classList.contains('bgx')})}
 ok(seen,st+': il vetro arriva (la teca esce dallo stato senza vetro)');
 await p.waitForTimeout(1200);
 const end=await p.evaluate(()=>{const k=document.querySelector('#set .bcase'),g=k.querySelector('.bgl'),c=getComputedStyle(g),bn=getComputedStyle(k.querySelector('.bin'));return{bgx:k.classList.contains('bgx'),pane:!!k.querySelector('.bgp'),op:c.opacity,bg:bn.backgroundImage.length+'|'+bn.boxShadow,vis:[...k.querySelectorAll('.bsl.f')].map(e=>getComputedStyle(e).opacity)}});
 ok(!end.bgx&&!end.pane&&end.op===base.op&&end.bg===base.bg,st+': a fine il vetro è quello di default, uno solo ('+JSON.stringify(end)+')');
 const sn=await p.evaluate(()=>window.__s.join());ok(sn==='swipe,swipe,swipe,rare',st+': suoni: scorrimento per ogni carta, scorrimento del vetro, un solo finale ('+sn+')');
 ok(end.vis.length===2&&end.vis.every(v=>v==='1'),st+': carte visibili');
 await p.close()}
await b.close();process.exit(bad)})();
