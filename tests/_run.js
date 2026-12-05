// avvia un server statico e poi esegue il test indicato: node tests/_run.js nome
const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]))))}catch(e){r.statusCode=404;r.end()}}).listen(8765,()=>require('./'+process.argv[2]+'.js'));
