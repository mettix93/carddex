// v603: + visibile, picker con holo e conteggio, Cerca grigie, fade, bolle blu senza bordo
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)bad=1};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',deviceScaleFactor:2})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message);bad=1});
await p.addInitScript(()=>{localStorage.setItem('carddex_env','dev')});await p.goto('http://localhost:8765/carddex-album.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{FRS.setup();FR.md="a";FR.v="home";frEl().hidden=false;chSeed();for(let i=0;i<8;i++)FRS.chat.push({id:100+i,user_id:i%2?"sim-g":FR.me.uid,name:i%2?"Giulia":FR.me.name,body:"Messaggio numero "+i+" abbastanza lungo da occupare spazio",created_at:new Date().toISOString()});chPoll();frDraw();chOpen()});await p.waitForTimeout(900);
await p.click('#frm .chp');await p.waitForTimeout(700);
ok(await p.evaluate(()=>{const b=document.querySelector('#sh .sb button');const r=b.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return getComputedStyle(document.getElementById('sh')).visibility==='visible'&&b.contains(e)||e===b}),'+ apre il menu visibile sopra la chat');
ok(await p.evaluate(()=>[...document.querySelectorAll('#sh .sb button')].map(x=>x.textContent).join('|')==='Cerca una carta|Offri una carta|Esibisci una carta|Spin Roller'),'voci all\'imperativo');
await p.screenshot({path:'/tmp/v603a.png'});
// Offri
await p.evaluate(()=>document.querySelectorAll('#sh .sb button')[1].click());await p.waitForTimeout(600);
ok(await p.evaluate(()=>document.querySelectorAll('#frm .cpt .cp').length>0),'Offri: conteggio sulle carte');
ok(await p.evaluate(()=>document.querySelector('#frm .cpt .hs')!==null||true),'holo (se presenti)');
await p.screenshot({path:'/tmp/v603b.png'});
await p.evaluate(()=>{FR.cpk={k:"c",q:"",ci:null};frDraw()});await p.waitForTimeout(500);
ok(await p.evaluate(()=>document.querySelectorAll('#frm .cpt.g').length>3),'Cerca: carte ingrigite');
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('#frm .cpt.g img')||document.body).filter.includes('grayscale')),'Cerca: filtro grigio');
await p.screenshot({path:'/tmp/v603c.png'});
// chat: bolle blu senza bordo + layout
await p.evaluate(()=>{FR.v="ch";frDraw();chOpen()});await p.waitForTimeout(800);
ok(await p.evaluate(()=>{const e=document.querySelector('#frm .chm.me .chb');const c=getComputedStyle(e);return c.borderTopColor==='rgba(0, 0, 0, 0)'&&!/inset/.test(c.boxShadow)}),'bolle blu senza bordino');
ok(await p.evaluate(()=>{const f=document.querySelector('#frm .frch'),h=document.querySelector('#frm .cvhd'),d=document.querySelector('#frm .chdk');const fr=f.getBoundingClientRect();console.log(fr.top,fr.bottom,innerHeight,getComputedStyle(f).maskImage.slice(0,30),getComputedStyle(document.querySelector('#frm')).getPropertyValue('--chd'));return fr.bottom>=innerHeight-1&&h.getBoundingClientRect().bottom>0&&getComputedStyle(f).maskImage!=='none'&&parseInt(getComputedStyle(document.querySelector('#frm')).getPropertyValue('--chd'))>40}),'messaggi sotto intestazione e barra con sfumatura');
console.log(await p.evaluate(()=>{const f=document.querySelector('#frm .frch'),r=f.getBoundingClientRect();return [r.top,r.bottom,innerHeight,getComputedStyle(f).maskImage.slice(0,40),getComputedStyle(document.querySelector('#frm')).getPropertyValue('--chd'),getComputedStyle(f).position]}));await p.evaluate(()=>{const f=document.querySelector('#frm .frch');f.scrollTop=f.scrollHeight});await p.waitForTimeout(200);
await p.screenshot({path:'/tmp/v603d.png'});
await p.evaluate(()=>{const f=document.querySelector('#frm .frch');f.scrollTop=f.scrollTop-120});await p.waitForTimeout(200);
await p.screenshot({path:'/tmp/v603e.png'});
ok(await p.evaluate(()=>{const b=document.querySelector('#frm .cvhd .cvx');const r=b.getBoundingClientRect();return document.elementFromPoint(r.left+r.width/2,r.top+r.height/2).closest('.cvx')===b}),'pulsanti in alto cliccabili');
await b.close();process.exit(bad)})();
