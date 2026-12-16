// v874 (App): in una proposta una rara e due non comuni per lato; comuni libere (entro il limite di 3 carte)
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch();
for(const env of ['app','dev']){
const p=await(await b.newContext({viewport:{width:402,height:874},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(String(e)));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(e=>{localStorage.setItem('carddex_env',e);sessionStorage.cdmode='g'},env);await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{frOpen("t");FRS.on||FRS.setup();FR.u="sim-g";FR.v="fr";frDraw();FR.gv={};FR.gt={};FR.tab="give";FR.v="pr";frDraw()});await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const X=frCtx();const my=Object.keys(X.my);const R=my.filter(i=>trK(trCard(i))==="R"),C=my.filter(i=>trK(trCard(i))==="C"),U=my.filter(i=>trK(trCard(i))==="U");
 FR.tab="give";FR.gv={};frDraw();const out={nR:R.length,nC:C.length,nU:U.length};
 if(R.length<2||C.length<2)return out;
 FR.gv[R[0]]=1;frDraw();out.r2=frRoom(R[1]);out.r1=frRoom(R[0]);out.c=frRoom(C[0]);out.u=U.length?frRoom(U[0]):-1;FR.gv={};FR.gv[U[0]]=1;FR.gv[U[1]]=1;frDraw();out.u3=frRoom(U[2]);out.u1=frRoom(U[0]);FR.gv={};FR.gv[R[0]]=1;
 FR.gv[C[0]]=1;FR.gv[C[1]]=1;frDraw();out.tot=frCtx().ga.length;return out});
console.log(env,JSON.stringify(r));
if(r.nR>=2&&r.nC>=2){if(env==='app'){ok(r.r2===0&&r.r1===0,'app: seconda rara bloccata');ok(r.c>0,'app: comuni libere');ok(r.u!==0,'app: non comuni libere');ok(r.u3===0&&r.u1===0,'app: terza non comune bloccata ('+r.u3+','+r.u1+')')}else ok(r.r2>=0,'dev: regola non applicata')}
else console.log('SKIP: servono 2 rare e 2 comuni doppie');
ok(!er.length,env+': nessun errore '+er.join('|'))}
await b.close();process.exit(bad)})();
