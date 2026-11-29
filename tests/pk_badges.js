// v574: riepilogo carte ottenute: nuova/2x in alto a sinistra, simbolo holo in alto a destra, stessa misura
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev');localStorage.setItem('carddex_devok','1')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
const r=await p.evaluate(()=>{const ids=Object.keys(CARDS);const hol=ids.filter(i=>CARDS[i].h).slice(0,3),nor=ids.filter(i=>!CARDS[i].h).slice(0,3);
 pkMul={n:1,left:0,all:[...hol,...nor].map(i=>CARDS[i]).map((c,j)=>({c,nw:j%2==0,dx:j==1,q:2}))};
 try{pkSumBuild();const s=$("#pksum");s.hidden=false;s.style.display="";}catch(e){return "err "+e}return "ok"});
console.log(r);await p.waitForTimeout(1200);await p.screenshot({path:'/tmp/sum.png'});
const q=await p.evaluate(()=>[...document.querySelectorAll('#pksum .pkgd>div')].map(d=>{const g=d.getBoundingClientRect(),f=e=>{const x=d.querySelector(e);if(!x)return null;const r=x.getBoundingClientRect();return{l:Math.round(r.left-g.left),t:Math.round(r.top-g.top),r:Math.round(g.right-r.right),w:Math.round(r.width),h:Math.round(r.height)}};return{ho:d.classList.contains('ho'),hs:f('.hs'),pkn:f('.pkn')}}));
console.log(JSON.stringify(q));
ok(q.filter(x=>x.ho).every(x=>x.hs&&x.hs.t<8&&x.hs.r<8),'holo: simbolo in alto a destra');
ok(q.filter(x=>!x.ho).every(x=>!x.hs),'non holo: nessun simbolo');
ok(q.every(x=>!x.pkn||(x.pkn.t<8&&x.pkn.l<8)),'nuova/2x in alto a sinistra');
await b.close();process.exit(bad)})();
