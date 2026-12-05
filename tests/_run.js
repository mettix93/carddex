// avvia un server statico e poi esegue il test indicato: node tests/_run.js nome
const http=require('http'),fs=require('fs'),path=require('path');
const M={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.css':'text/css'};
http.createServer((q,r)=>{try{const f=path.join(__dirname,'..',decodeURIComponent(q.url.split('?')[0]));const b=fs.readFileSync(f);r.setHeader('Content-Type',M[path.extname(f)]||'application/octet-stream');r.end(b)}catch(e){r.statusCode=404;r.end()}}).listen(8765,()=>{const n=process.argv[2];process.argv[2]='http://localhost:8765/carddex-album.html';require('./'+n+'.js')});
