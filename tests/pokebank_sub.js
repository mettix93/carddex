// v822 (DEV): sottotitolo PokéBank con simbolo; "Doppie totali" = tutti i set, carte + Pokédollari, indipendente dal set scelto
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium,devices}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['dev','app']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:780},serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(e=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env',e);['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))},env);
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>cvOpen());await p.waitForTimeout(500);
const t=await p.evaluate(()=>{const d=document.getElementById('cvdt');return {txt:d.textContent.replace(/\s+/g,' ').trim(),coin:d.querySelectorAll('svg.coin').length,h:d.getBoundingClientRect().height}});
if(env==='dev'){ok(/^Converti doppie in Pokédollari: 50 per un Pop Pack!$/.test(t.txt)&&t.coin===1,'DEV: sottotitolo con simbolo: '+t.txt);ok(t.h<24,'DEV: su una riga a 390px')}
else ok(/ogni 50, un Pop Pack/.test(t.txt)&&t.coin===0,'App: sottotitolo invariato');
// doppie su due set diversi
const seeded=await p.evaluate(()=>{let n=0,sets=new Set();for(const co of COLS){const a=st[co.k]||[];let k=0;for(const s of a){if(k>=2)break;const c=Object.values(CARDS).find(x=>x.id===s.id);if(c){s.o=true;s.q=3;k++;sets.add(co.k)}}if(sets.size>=2&&k)break}try{cvDraw()}catch(e){}return [...sets].length});
await p.waitForTimeout(300);
const tot=()=>p.evaluate(()=>{const e=document.querySelector('#cvs .cvtot .sgt');return e?e.textContent.replace(/\s+/g,' ').trim():null});
const a=await tot();console.log(env,'totale:',a,'(set con doppie:',seeded+')');
if(env==='dev')ok(/Doppie totali\s*\d+\s*\(\d+/.test(a||''),'DEV: totale con carte e Pokédollari');
const nChips=await p.evaluate(()=>document.querySelectorAll('#cvch .cpc').length);
if(nChips>1){await p.evaluate(()=>{const c=[...document.querySelectorAll('#cvch .cpc')];c[c.length-1].click()});await p.waitForTimeout(300);ok((await tot())===a,env+': il totale non cambia cambiando set');}
ok(!er.length,env+': nessun errore '+er.join('|'));await c.close()}
await b.close();srv.close();process.exit(bad)})()
