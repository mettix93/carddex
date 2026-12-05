// v641: Spin roller (3 giocatori, estrazione server, il vincitore prende tutto)
const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765);
const {chromium}=require('playwright');const {DB,mock}=require('./lib_sb.js');
let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
async function ctx(b,name){const c=await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'}),p=await c.newPage();p.errs=[];p.on('pageerror',e=>{p.errs.push(e.message);console.log('ERR',name,e.message)});
  await p.route(/^https?:\/\/(?!localhost|.*supabase)/,r=>r.abort());await mock(p);await p.addInitScript(()=>{sessionStorage.cdmode='g';localStorage.setItem('carddex_env','app')});
  await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelector('#nvp button[data-t=s]').click());await p.waitForTimeout(700);
  await p.fill('#unm',name);await p.dispatchEvent('#unm','change');await p.selectOption('#ubdd','15');await p.selectOption('#ubdm','6');await p.click('button[data-u=cr]');await p.waitForTimeout(1300);return p}
(async()=>{const b=await chromium.launch();
const A=await ctx(b,'Anna'),B=await ctx(b,'Bruno'),C=await ctx(b,'Carla');const U=[A,B,C];
const ids=await A.evaluate(()=>Object.keys(CARDS).filter(i=>CARDS[i]&&!/^[QX]/.test(i)).slice(0,3));
for(let i=0;i<3;i++){await U[i].evaluate(([id])=>{const s=trSlot(id);s.o=1;s.q=2;save()},[ids[i]]);await U[i].evaluate(()=>cuSync("push"));await U[i].evaluate(()=>frOpen("a"));await U[i].waitForTimeout(1200)}
const pick=async(p,c)=>{await p.evaluate(async c=>{await spFetch();spPick();FR.cpk.sel=[c];await spPickOk()},c);await p.waitForTimeout(500)};
await pick(A,ids[0]);
ok(await A.evaluate(()=>FR.sp.g&&FR.sp.g.status==='open'&&FR.sp.e.length===1&&FR.v==='sp'),'A avvia: gioco aperto, 1 partecipante');
ok(await A.evaluate(c=>frResv()[c]>=1,ids[0]),'la carta di A è riservata');
await pick(B,ids[1]);await pick(C,ids[2]);
ok(await C.evaluate(()=>FR.sp.e.length===3),'tre partecipanti');
ok(await B.evaluate(async c=>{try{await spRpc('spin_join',{p_game:FR.sp.g.id,p_card:c,p_w:1});return false}catch(e){return /già/.test(e.message)}},ids[1]),'non si partecipa due volte');
ok(await A.evaluate(()=>/Spin roller in corso/.test(spBanH())),'banner in chat: in corso');
await A.evaluate(()=>{FR.v='sp';frDraw()});await A.waitForTimeout(500);await A.screenshot({path:'/tmp/sp_open.png'});await A.evaluate(()=>{FR.v='ch';frDraw()});await A.waitForTimeout(500);
ok(await A.evaluate(()=>!!document.querySelector('#frm #spb .spbn')),'banner visibile nella chat');
await A.evaluate(()=>document.querySelector('#frm [data-a=chp]').click());await A.waitForTimeout(900);
ok(await A.evaluate(()=>/Spin roller/.test(document.querySelector('#sh').innerText)),'voce "Spin roller" nel menu +');
await A.evaluate(()=>{document.querySelector('#sh').hidden=true;document.querySelector('#sh').classList.remove('on')});
await A.evaluate(()=>document.querySelector('#frm #spb .spbn').click());await A.waitForTimeout(700);
ok(await A.evaluate(()=>FR.v==='sp'),'tocco sul banner: apre la ruota');
DB.spin.games[0].ends_at=new Date(Date.now()-1000).toISOString();DB.spin.rnd=0;
const before=[];for(const p of U)before.push(await p.evaluate(ids=>ids.map(i=>trSlot(i).q).join(','),ids));
for(const p of U){await p.evaluate(()=>{FR.spFast=1;FR.v='sp'});await p.evaluate(()=>spFetch());await p.evaluate(()=>frDraw())}
await A.waitForTimeout(1800);await A.screenshot({path:'/tmp/sp_done.png'});
const after=[];for(const p of U)after.push(await p.evaluate(ids=>ids.map(i=>trSlot(i).q).join(','),ids));
console.log(JSON.stringify({before,after}));
ok(DB.spin.games[0].status==='done'&&!!DB.spin.games[0].winner,'estrazione fatta dal server');
const w=DB.spin.games[0].winner,wi=await Promise.all(U.map(p=>p.evaluate(()=>FR.me.uid))).then(a=>a.indexOf(w));
ok(wi===0,'vince il primo con rnd=0 (A), indice '+wi);
const a1=await A.evaluate(ids=>[trSlot(ids[0]).q,trSlot(ids[1]).q,trSlot(ids[2]).q],ids),b1=await B.evaluate(ids=>trSlot(ids[1]).q,ids),c1=await C.evaluate(ids=>trSlot(ids[2]).q,ids);
ok(a1[1]===1&&a1[2]===1&&a1[0]===2,'il vincitore A riceve le carte di B e C: '+a1);
ok(b1===1&&c1===1,'B e C perdono la loro carta: '+b1+','+c1);
ok(await B.evaluate(()=>FR.spShown===FR.sp.g.id),'animazione conclusa');
ok(await B.evaluate(()=>FR.dn&&/Spin roller/.test(FR.dn.t)&&FR.dn.give.length===1&&FR.v!=='sp'),'perdente: riepilogo stile scambio (carta data)');
ok(await A.evaluate(()=>FR.dn&&FR.dn.get.length===2&&FR.dn.nw.length===2&&/Hai vinto/.test(FR.dn.sub)),'vincitore: riepilogo con 2 carte ricevute, nuove in album');
ok(U.every(p=>p.errs.length===0),'nessun errore JS');
await b.close();srv.close();process.exit(bad)})();
