// v584: il pallino di scorrimento delle bacheche sta sopra i pallini; i lampi d'ingresso sono centrati sulla carta
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const F=process.argv[2]||'carddex-album.html',b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},hasTouch:true,isMobile:true,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/'+F);await p.waitForTimeout(1500);
await p.evaluate(()=>{BCH=[{id:'a',nm:'A',o:'g',al:null,st:'w',sz:1,cards:['B4']},{id:'b',nm:'B',o:'g',al:null,st:'g',sz:2,cards:[]},{id:'c',nm:'C',o:'g',al:null,st:'m',sz:3,cards:[]}];BCI=0;goTab("c")});await p.waitForTimeout(1200);
await p.evaluate(()=>{drawAsl();bcList()});await p.waitForTimeout(1200);
const q=await p.evaluate(()=>{const i=document.querySelector('#set .bcdt i.on').getBoundingClientRect();return[i.left+i.width/2,i.top+i.height/2]});
await p.dispatchEvent('#set .bcdt','pointerdown',{clientX:q[0],clientY:q[1],pointerId:7,isPrimary:true,bubbles:true});await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const i=document.querySelector('#set .bcdt i.on').getBoundingClientRect(),k=document.getElementById('bdk').getBoundingClientRect();return[Math.abs(i.left+i.width/2-k.left-k.width/2),Math.abs(i.top+i.height/2-k.top-k.height/2)]});
ok(r[0]<1.5&&r[1]<1.5,'pallino di scorrimento centrato sul pallino della pagina (scarto '+r.map(x=>x.toFixed(1))+')');
await p.dispatchEvent('#set .bcdt','pointerup',{pointerId:7,bubbles:true});await p.evaluate(()=>{document.dispatchEvent(new PointerEvent('pointerup'))});await p.waitForTimeout(300);
// lampo d'ingresso centrato sulla carta
await p.evaluate(()=>{BCH[0].cards=[];bcList();BCK={b:BCH[0],i:0,chain:1,sel:['B4'],cap:1};bcPkOk()});
let d=null;for(let t=0;t<40&&!d;t++){await p.waitForTimeout(100);d=await p.evaluate(()=>{const f=document.querySelector('#bcfx .bcfl'),s=document.querySelector('#set .bsl.f');if(!f||!s)return null;const a=f.getBoundingClientRect(),c=s.getBoundingClientRect();return[Math.abs(a.left+a.width/2-c.left-c.width/2),Math.abs(a.top+a.height/2-c.top-c.height/2)]})}
ok(d&&d[0]<30&&d[1]<30,'lampo centrato sulla carta (scarto '+(d||[]).map(x=>x.toFixed(1))+')');
await b.close();process.exit(bad)})();
