const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const res={};
for(const vp of [[402,874],[390,844]])for(const m of ['g','f']){
const c=await b.newContext({...devices['iPhone 13'],viewport:{width:vp[0],height:vp[1]},serviceWorkers:'block'});const p=await c.newPage();
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await c.addInitScript(()=>{localStorage.setItem('carddex_devok','1');localStorage.setItem('carddex_env','dev');['cv','fr','mk','sp','tt'].forEach(k=>localStorage.setItem('carddex_info_'+k,'1'))});
await p.goto('http://localhost:8766/carddex-album.html');await p.waitForTimeout(1800);
await p.evaluate(()=>{aslOpen()});await p.waitForTimeout(700);
await p.evaluate(m=>{document.querySelector('.asc[data-m="'+m+'"]').click()},m);await p.waitForTimeout(1300);
res[vp+m]=await p.evaluate(()=>{const r=document.getElementById('book').getBoundingClientRect();return [r.top.toFixed(1),r.bottom.toFixed(1)].join('-')});await c.close()}
await b.close();let ok=true;for(const v of ['402,874','390,844']){if(res[v+'g']!==res[v+'f']){ok=false}}
console.log(JSON.stringify(res));console.log(ok?'PASS':'FAIL');process.exit(ok?0:1)})();
