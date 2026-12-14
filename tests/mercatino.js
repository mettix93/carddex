// v714: mercatino (solo DEV)
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev');sessionStorage.setItem('cdmode','g')});
await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(2000);
const r=await p.evaluate(async()=>{const o={dev:PKDEV};
  mkDs({f:0,s:0});o.closedOpen=mkOpenNow()||"sat";
  mkDs({f:1,s:1});o.open=mkOpenNow();
  const F=mkFam();o.fam=F.map(f=>f.n+":"+f.L.map(c=>mkRar(c)).join(""));
  o.w1=F.map(f=>f.L.map(c=>c.id).join()).join("|");const F2=mkFam();o.same=F2.map(f=>f.L.map(c=>c.id).join()).join("|")===o.w1;
  mkDs({f:1,s:2});o.diff=mkFam().map(f=>f.L.map(c=>c.id).join()).join("|")!==o.w1;mkDs({f:1,s:1});
  document.getElementById("pk").hidden=false;mkBuild();
  o.items=document.querySelectorAll("#mkp .mkit").length;o.rows=document.querySelectorAll("#mkp .mkrow").length;
  o.price=[...document.querySelectorAll("#mkp .mkpr b")].slice(0,3).map(x=>x.textContent).join();
  return o});
console.log(JSON.stringify(r));
ok(r.dev,"modalità DEV");ok(r.open,"apertura forzata");ok(r.same,"offerta stabile nella stessa settimana");ok(r.diff,"cambia con la nuova settimana");
ok(r.rows>=3&&r.items===r.rows*3,"righe per famiglia, 3 carte ciascuna ("+r.rows+" famiglie)");ok(r.price==="120,60,20","prezzi H/R/U "+r.price);
await p.screenshot({path:'/tmp/mk1.png'});
// vista carta del banco
await p.evaluate(()=>{window.__cry=0;const o=window.__mkh;window.CRYON=true;});
await p.evaluate(()=>{window.__cries=[];const oc=window.playCry;window.playCry=function(u,a){window.__cries.push(1)}});
await p.click('#mkp .mkit[data-b="0"][data-i="1"]');await p.waitForTimeout(900);
const v1=await p.evaluate(()=>({mk:$("#vw").classList.contains("mk"),hid:$("#vw").hidden,fs:getComputedStyle($("#vfs")).display,cur:curI,bar:!!$("#mkbar"),plates:document.querySelectorAll("#card .mkpl1,#card .mkpl2").length,price:$("#mkbuy .mkpb").textContent,cc:$("#vw").style.getPropertyValue("--cc"),tag:!$("#mkntag").hidden,cries:window.__cries.length}));
console.log(JSON.stringify(v1));
ok(v1.mk&&!v1.hid&&v1.cur===1,"carta del banco aperta (indice 1)");ok(v1.fs==="none","niente schermo intero");ok(v1.plates===2&&v1.bar,"custodia e barra Compra/Annulla");ok(v1.price==="60","prezzo 60");ok(/2c66c9/i.test(v1.cc),"sfondo blu");ok(v1.cries===0,"nessun verso nella custodia");
await p.screenshot({path:'/tmp/mk3.png'});
await p.evaluate(()=>{setFs(true)});const fsOn=await p.evaluate(()=>$("#vw").classList.contains("fs"));ok(!fsOn,"setFs bloccato");
await p.evaluate(()=>navCard(1));await p.waitForTimeout(700);
const v2=await p.evaluate(()=>({cur:curI,price:$("#mkbuy .mkpb").textContent,cries:window.__cries.length}));ok(v2.cur===2&&v2.price==="20","swipe alla carta successiva (20)");ok(v2.cries===0,"ancora nessun verso");
await p.evaluate(()=>navCard(-1));await p.waitForTimeout(700);await p.evaluate(()=>navCard(-1));await p.waitForTimeout(700);
const v3=await p.evaluate(()=>({cur:curI,price:$("#mkbuy .mkpb").textContent}));ok(v3.cur===0&&v3.price==="120","swipe indietro (120)");await p.evaluate(()=>navCard(-1));await p.waitForTimeout(700);ok(await p.evaluate(()=>curI)===2,"circolare: da prima carta a ultima");await p.evaluate(()=>navCard(1));await p.waitForTimeout(700);ok(await p.evaluate(()=>curI)===0,"circolare: da ultima a prima");
// Annulla
await p.click('#mkno');await p.waitForTimeout(500);
const an=await p.evaluate(()=>({hid:$("#vw").hidden,mk:$("#vw").classList.contains("mk"),stand:!$("#mkp").hidden,bar:!!$("#mkbar"),dxl:DXL}));ok(an.hid&&!an.mk&&an.stand&&!an.bar&&!an.dxl,"Annulla torna al banco");
// acquisto
await p.evaluate(()=>{window.__rc=null;window.msRecap=(cc,dx,k,nw,qq)=>{window.__rc={id:cc.id,k,nw,qq}};window.__fx=[];window.__sf=[];const so=window.sfx;window.sfx=function(n,d){window.__sf.push(n);return so&&so(n,d)};const hv=window.__mkh.fx;});
const cid=await p.evaluate(()=>mkFam().find(x=>x.b===0).L[2].id);
const q0=await p.evaluate(id=>{const s=trSlot(id);return s&&s.o?s.q:0},cid);
await p.click('#mkp .mkit[data-b="0"][data-i="2"]');await p.waitForTimeout(900);
await p.click('#mkbuy');await p.waitForTimeout(500);
const cf=await p.evaluate(()=>{const e=$("#trm");return{open:!e.hidden,z:e.style.zIndex,txt:e.textContent}});
ok(cf.open&&/una sola carta/.test(cf.txt)&&cf.z==="95","conferma con avviso 'una sola carta'");await p.screenshot({path:'/tmp/mk4.png'});
await p.evaluate(()=>{window.__cries.length=0});
await p.click('#trm .trbtn.p');
await p.waitForTimeout(500);const a1=await p.evaluate(()=>({busy:$("#vw").classList.contains("mkbusy"),pl:document.querySelectorAll("#card .mkpl1,#card .mkpl2").length,cries:window.__cries.length}));
await p.screenshot({path:'/tmp/mk5.png'});
await p.waitForTimeout(2900);const a2=await p.evaluate(()=>({pl:document.querySelectorAll("#card .mkpl1,#card .mkpl2").length,cc:$("#vw").style.getPropertyValue("--cc"),cries:window.__cries.length,rev:MKV&&MKV.rev}));
await p.screenshot({path:'/tmp/mk6.png'});
await p.waitForTimeout(4500);const a3=await p.evaluate(()=>({cries:window.__cries.length,busy:$("#vw").classList.contains("mkbusy"),sf:window.__sf.join(),bdg:$("#mkbdg").textContent}));
console.log(JSON.stringify([a1,a2,a3]));
ok(a1.busy&&a1.cries===0,"animazione in corso, nessun verso");ok(a2.pl===0,"custodia rimossa");ok(!/2c66c9/i.test(a2.cc),"sfondo prende il colore della carta ("+a2.cc+")");
ok(a3.cries<=1,"verso solo a fine giro");ok(!a3.busy,"animazione conclusa");ok(/NUOV|x/.test(a3.bdg),"badge nuova/duplicato: "+a3.bdg);
await p.screenshot({path:'/tmp/mk7.png'});
const q1=await p.evaluate(id=>{const s=trSlot(id);return s&&s.o?s.q:0},cid);
ok(q1===q0+1,"la carta entra in collezione");
await p.evaluate(()=>navCard(-1));await p.waitForTimeout(500);ok(await p.evaluate(()=>curI)===2,"niente swipe dopo l'acquisto");
await p.click('#vx');await p.waitForTimeout(900);
const q={got:await p.evaluate(()=>1),rc:await p.evaluate(()=>window.__rc)};
ok(q.rc&&q.rc.id===cid&&q.rc.k,"all'uscita: riepilogo con la carta e il suo album");
await p.evaluate(()=>{$("#mkp").hidden=false;mkBuild()});
const gg=await p.evaluate(()=>({got:document.querySelectorAll('#mkp .mkit.got').length,off:document.querySelectorAll('#mkp .mkit.off').length,tagOff:document.querySelectorAll('#mkp .mkit.off .mkgo,#mkp .mkit.off .pkn').length,gt:document.querySelector('#mkp .mkit.got .mkgo').textContent}));
ok(gg.got===1&&gg.off===2&&gg.tagOff===0&&/venduta/i.test(gg.gt),"1 VENDUTA, 2 ingrigite senza cartellino");
// secondo acquisto stesso banco: bloccato
const z=await p.evaluate(()=>{MKV={f:mkFam().find(x=>x.b===0),i:0,rev:0,busy:0,bought:0};mkBuy();const r=mkSt().b[0];MKV=null;return r});
ok(z===cid,"stesso banco: secondo acquisto rifiutato");
// pulsante dev + chiuso
const c=await p.evaluate(()=>{mkDs({f:0,s:0});const real=mkRome().wd===6;mkBuild();return{real,txt:document.querySelector('#mkp .cvds span').textContent}});
ok(c.real?/^Aperto/.test(c.txt):/^Chiuso/.test(c.txt),"stato dal calendario: "+c.txt);
await p.screenshot({path:'/tmp/mk2.png'});

// recap vero: nuova settimana, acquisto, uscita, "Torna al mercatino"
await p.evaluate(()=>{mkDs({f:1,s:7});window.msRecap=window.__realRecap||window.msRecap});
await p.reload();await p.waitForTimeout(2000);
await p.evaluate(()=>{mkDs({f:1,s:7});$("#pk").hidden=false;mkBuild()});
await p.click('#mkp .mkit[data-b="0"][data-i="2"]');await p.waitForTimeout(800);await p.click('#mkbuy');await p.waitForTimeout(400);await p.click('#trm .trbtn.p');await p.waitForTimeout(8500);
await p.click('#vx');await p.waitForTimeout(40);ok(await p.evaluate(()=>$('#mkp').hidden),'niente pagina mercatino tra carta e riepilogo');await p.screenshot({path:'/tmp/mk13.png'});await p.waitForTimeout(2200);
const rc=await p.evaluate(()=>({sum:!$("#pksum").hidden,btn:[...document.querySelectorAll("#pksum .pkbt button")].map(b=>b.textContent),mk:$("#mkp").hidden}));
console.log(JSON.stringify(rc));await p.screenshot({path:'/tmp/mk8.png'});
ok(rc.sum&&rc.btn.join()==="Vai all’album,Torna al mercatino","riepilogo: Vai all'album / Torna al mercatino");
await p.click('#pks2');await p.waitForTimeout(3500);
const bk=await p.evaluate(()=>({mk:!$("#mkp").hidden,sm:$("#pk").classList.contains("sm"),pk:!$("#pk").hidden,k:PKMK,items:document.querySelectorAll("#mkp .mkit").length,got:document.querySelectorAll("#mkp .mkit.got").length}));
console.log(JSON.stringify(bk));await p.screenshot({path:'/tmp/mk9.png'});
ok(await p.evaluate(()=>/Banco chiuso/.test(document.querySelector('#mkp .mkcls').textContent)&&document.querySelectorAll('#mkp .mkrow:first-of-type .mkng').length===1),'Banco chiuso al posto dei tag');const hh=await p.evaluate(()=>{const a=document.querySelector('#mkp .mkcls .pkn').getBoundingClientRect().height,b=document.querySelector('#mkp .mkit .pkn.nw').getBoundingClientRect().height;return[a,b]});ok(Math.abs(hh[0]-hh[1])<.5,'Banco chiuso alto come NUOVA! '+hh);ok(bk.mk&&bk.pk&&!bk.sm&&!bk.k&&bk.items===18&&bk.got===1,"torna al mercatino con la carta venduta");

// pillola -> PokéBank, sticker su custodia, riga holo
await p.evaluate(()=>{$("#mkp").hidden=false;mkBuild();window.__cv=0;const o=window.cvOpen;window.cvOpen=function(){window.__cv++}});
await p.click('#mkp .mkbal');ok(await p.evaluate(()=>window.__cv)===1,"pillola Pokédollari apre PokéBank");
ok(await p.evaluate(()=>!!document.querySelector('#mkp .mkit small .mkh')),"simbolo holo (quello delle carte) sulla rara holo");
const mid=await p.evaluate(()=>getComputedStyle(document.querySelector('#mkp .mkit.mid .mkt')).transform);ok(mid&&mid!=="none","carta centrale alzata");
await p.click('#mkp .mkit[data-b="1"][data-i="0"]');await p.waitForTimeout(900);
ok(await p.evaluate(()=>/120/.test(document.querySelector("#card .mkpl1 .mkpr").textContent)),"cartellino prezzo sulla custodia aperta");await p.screenshot({path:'/tmp/mk10.png'});await p.evaluate(()=>{card.style.transition='none';ry=68;rx=-8;ap()});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/mk12.png'});await p.evaluate(()=>{ry=0;rx=0;ap()});
await p.click('#mkno');await p.waitForTimeout(500);
await p.click('#mkp .cvds button');ok(await p.evaluate(()=>/per famiglia di set/.test($("#cvi2").textContent)),"popup info aggiornato");await p.screenshot({path:'/tmp/mk11.png'});
// pallino: finché non entro la prima volta nella giornata
await p.evaluate(()=>{mkDs({f:1,s:3});localStorage.removeItem(GK("carddex_mkv"));mkBadge()});ok(await p.evaluate(()=>!$("#pkmk .mkdt").hidden),"pallino prima del primo accesso");
await p.evaluate(()=>{$("#pkmk").click()});await p.waitForTimeout(300);ok(await p.evaluate(()=>$("#pkmk .mkdt").hidden&&!$("#pkmk").classList.contains("cl")),"dopo l'accesso: niente pallino, pulsante attivo");
await p.evaluate(()=>{mkDs({f:1,s:4});mkBadge()});ok(await p.evaluate(()=>!$("#pkmk .mkdt").hidden),"nuova giornata: pallino di nuovo");
await p.evaluate(()=>{$("#mkp").hidden=true});
// chiuso: icona grigia e popup, niente accesso
await p.evaluate(()=>{mkDs({f:0,s:0});$("#mkp").hidden=true;$("#trm")&&($("#trm").hidden=true);mkBadge()});
const cl=await p.evaluate(()=>({real:mkRome().wd===6,cls:$("#pkmk").classList.contains("cl")}));
if(!cl.real){ok(cl.cls,"icona grigia da chiuso");await p.evaluate(()=>$("#pkmk").click());await p.waitForTimeout(300);
const pp=await p.evaluate(()=>({sheet:!$("#trm").hidden,txt:$("#trm").textContent,mk:!$("#mkp").hidden}));console.log(JSON.stringify(pp));ok(pp.sheet&&(Date.now()<Date.parse("2027-01-15T00:00:00+01:00")?/Sta arrivando il mercatino!.*15 gennaio.*Pokedollaro/.test(pp.txt):/Riapre tra \d+ (giorn|or|minut)/.test(pp.txt))&&!pp.mk,"popup chiuso (prima del 15 gennaio: in arrivo), senza entrare");await p.screenshot({path:'/tmp/mk14.png'})}
ok(!errs.length,'nessun errore JS '+errs.join('|'));await b.close();process.exit(bad?1:0)})();
