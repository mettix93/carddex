// v710: Spin Roller, più banner in chat (partita nuova + risultato precedente non visto); tap su toast / banner chat portano alla sezione
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','app');sessionStorage.setItem('cdmode','g')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{
  const now=Date.now(),iso=t=>new Date(t).toISOString();
  FR.me={uid:"me",name:"Io"};cuSet({code:"ABCD1234EFGH5678",ack:1});
  const G=[{id:12,status:"open",ends_at:iso(now+3600e3),creator:"u2",winner:null},{id:11,status:"done",ends_at:iso(now-3600e3),creator:"u3",winner:"u3"},{id:10,status:"done",ends_at:iso(now-50*3600e3),creator:"u3",winner:"u3"}];
  const calls=[];
  window.sbReq=async(path)=>{calls.push(path);if(/spin_games\?/.test(path))return G;if(/spin_entries\?.*game_id=eq\.11/.test(path))return [{user_id:"me",card:"B1",w:1,created_at:iso(now-7200e3)},{user_id:"u3",card:"B2",w:1,created_at:iso(now-7100e3)},{user_id:"u4",card:"B3",w:1,created_at:iso(now-7000e3)}];
    if(/spin_entries\?/.test(path))return [{user_id:"u2",card:"B4",w:1,created_at:iso(now-100e3)}];if(/spin_players/.test(path))return [{user_id:"u2"}];return []};
  window.avLoad=async()=>{};
  await spFetch();
  const out={all:(FR.spAll||[]).map(x=>x.g.id),banners:[...document.querySelectorAll('.spbn')].length};
  const h=spBanH();out.n=(h.match(/class="spbn"/g)||[]).length;out.ids=[...h.matchAll(/data-g="(\d+)"/g)].map(m=>+m[1]);
  out.cur=FR.sp.g.id;
  // tocco sul banner della partita precedente
  FR.spF=0;await spBub(11).catch(e=>out.err=String(e));await new Promise(r=>setTimeout(r,300));out.focus=FR.sp&&FR.sp.g&&FR.sp.g.id;out.v=FR.v;
  return out});
console.log(JSON.stringify(r));
ok(r.all.join()==="12,11","partita nuova + precedente non vista (la vecchia di 50h non conta): "+r.all.join());
ok(r.n===2&&r.ids.join()==="12,11","due banner nel chat, uno per partita");
ok(r.focus===11&&r.v==="sp","tocco sul banner precedente apre il suo risultato (partita "+r.focus+", vista "+r.v+")");
// toast cliccabile
const t=await p.evaluate(()=>{let hit=0;toast("prova",0,()=>{hit++});const e=document.getElementById('tst');const pe=getComputedStyle(e).pointerEvents;e.click();return {pe,hit,on:e.classList.contains('on')}});
ok(t.pe==="auto"&&t.hit===1&&!t.on,"toast con destinazione: cliccabile, esegue e si chiude "+JSON.stringify(t));
const t2=await p.evaluate(()=>{toast("senza");const e=document.getElementById('tst');return getComputedStyle(e).pointerEvents});
ok(t2==="none","toast normale non cliccabile");
// banner chat: spin -> apre lo spin
const g=await p.evaluate(()=>{let got=null;window.goTo=x=>{got=x};FR.bnId=0;window.msBusy=()=>0;chSeenSet(1);chBn([{id:5,name:"Anna",body:"Spin Roller!",card:"12",kind:"s"}]);const e=document.getElementById('chbn');const tx=e.textContent;e.click();return {tx,got}});
ok(/Anna ha avviato uno Spin Roller/.test(g.tx)&&g.got==="sp:12","banner chat di uno spin: testo e tocco portano allo spin "+JSON.stringify(g));
const g2=await p.evaluate(()=>{let got=null,op=0;window.frOpen=async()=>{op++};window.chOpen=()=>{got="chat"};FR.bnId=0;chBn([{id:6,name:"A",body:"ciao",card:null,kind:null},{id:7,name:"B",body:"Spin Roller!",card:"12",kind:"s"}]);const e=document.getElementById('chbn');e.click();return new Promise(r=>setTimeout(()=>r({got,op}),50))});
ok(g2.got==="chat","piu messaggi non letti: apre la chat");
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
