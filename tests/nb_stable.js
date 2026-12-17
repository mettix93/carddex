const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:402,height:874},serviceWorkers:'block',hasTouch:true});const p=await c.newPage();
p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev');['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'));
 window.__S=[];const R=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return Math.round(r.top)+'/'+Math.round(r.left)};
 const f=()=>{const nv=document.getElementById('nv');window.__S.push(JSON.stringify({nv:nv?getComputedStyle(nv).display:'-',acx:R('#acx'),ttl:R('#ttl'),bk:R('#book'),dt:R('#sld i'),h2:R('#set .bchd h2'),x:R('#set .bchd .bcx'),inf:R('#set .bcinf'),pn:R('#set .bcpn'),bdt:R('#set .bcdt i'),cs:R('#set .bcase'),tm:R('#set .tmg')}));requestAnimationFrame(f)};requestAnimationFrame(f)});
await p.goto('http://localhost:8766/carddex-album.html');await p.waitForTimeout(2200);
await p.evaluate(()=>{const K=Object.keys(CARDS).filter(k=>/^B\d/.test(k));BCH.length=0;for(let i=0;i<3;i++)BCH.push({id:'t'+i,nm:'Bacheca '+(i+1),o:'g',al:null,st:'g',sz:1,cards:[K[i]]})});
const mark=n=>p.evaluate(n=>window.__S.push('#'+n),n);
await mark('Collezione');await p.tap('#nv button:has-text("Collezione")');await p.waitForTimeout(1500);
await mark('Bacheche');await p.tap('.asc[data-m="b"]');await p.waitForTimeout(2500);
await mark('swipe');await p.mouse.move(300,450);await p.mouse.down();await p.mouse.move(60,450,{steps:10});await p.mouse.up();await p.waitForTimeout(2500);
await mark('back');await p.tap('#set .bcx');await p.waitForTimeout(1500);
await mark('Squadra');await p.tap('.asc[data-m="t"]');await p.waitForTimeout(2500);
await mark('back2');await p.tap('#set .bcx');await p.waitForTimeout(1500);
await mark('Album');await p.tap('.asc[data-m="g"]');await p.waitForTimeout(2500);
await mark('back3');await p.tap('#acx');await p.waitForTimeout(1500);
await mark('Preferiti');await p.tap('.asc[data-m="f"]');await p.waitForTimeout(2500);
await mark('back4');await p.tap('#acx');await p.waitForTimeout(1500);
const S=await p.evaluate(()=>window.__S);
let seg=null,seen=[];const out={};
for(const s of S){if(s[0]==='#'){seg=s.slice(1);out[seg]=[];continue}if(seg)out[seg].push(s)}
for(const [k,v] of Object.entries(out)){
 // collapse consecutive duplicates
 const col=[];for(const s of v){if(!col.length||col[col.length-1][0]!==s)col.push([s,1]);else col[col.length-1][1]++}
 // an "inizio" jump is acceptable only in the first 2 frames; report states beyond
 console.log('== '+k+' ('+v.length+' frame, '+col.length+' stati)');
 col.forEach(([s,n],i)=>{if(col.length<=12||i<4||i>=col.length-2)console.log('  '+n+'x '+s.replace(/"/g,'').replace(/null/g,'-').slice(0,230))});
}
await b.close();process.exit(bad)})();
