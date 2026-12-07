// v704: pulsante "Guarda il video" in Informazioni, lettore a schermo intero con x
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium}=require('playwright');
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:402,height:874}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1000);
await p.evaluate(()=>appIntro());await p.waitForTimeout(400);
ok(await p.evaluate(()=>!!document.querySelector('#cvi2 .tvbt')&&/Guarda il video/.test(document.querySelector('#cvi2 .tvbt').textContent)),'Informazioni: pulsante Guarda il video');
await p.screenshot({path:'/tmp/trl1.png'});
await p.click('#cvi2 .tvbt');await p.waitForTimeout(300);
ok(await p.evaluate(()=>{const v=document.querySelector('#trl video');return !!v&&v.getAttribute('src')==='trailer.mp4'&&v.controls&&v.hasAttribute('playsinline')}),'si apre il lettore con trailer.mp4');
ok(await p.evaluate(()=>{const r=document.querySelector('#trl').getBoundingClientRect();return r.width>=402&&r.height>=874}),'lettore a schermo intero');
console.log(JSON.stringify(await p.evaluate(()=>{const r=document.querySelector('#trl').getBoundingClientRect();return [r.x,r.y,r.width,r.height,innerWidth,innerHeight]})));await p.screenshot({path:'/tmp/trl2.png'});await p.click('#trl .trx');await p.waitForTimeout(200);
ok(await p.evaluate(()=>!document.getElementById('trl')&&!document.getElementById('cvi2').hidden),'la x chiude il lettore e resta Informazioni');
ok(fs.statSync(path.join(__dirname,'..','trailer.mp4')).size>1e6,'trailer.mp4 presente');
ok(!errs.length,'nessun errore JS '+errs.join('|'));
await b.close();srv.close();process.exit(bad)})()
