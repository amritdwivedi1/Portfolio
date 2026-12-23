const http=require('node:http'),fs=require('node:fs'),chat=require('./api/chat.js')
const types={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf'}
const files=fs.readdirSync(__dirname).filter(f=>Object.hasOwn(types,f.split('.').pop()))
http.createServer(async(req,res)=>{
 res.status=n=>{res.statusCode=n;return res}
 res.json=data=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(data))}
 const path=req.url.split('?')[0]
 if(path==='/api/chat'){
 if(req.headers['content-type']!=='application/json')return res.status(415).end()
 let body=''
 req.setEncoding('utf8')
 for await(const chunk of req){body+=chunk;if(body.length>16000)return res.status(413).end()}
 try{req.body=JSON.parse(body)}catch{return res.status(400).end()}
 return chat(req,res)
 }
 const file=path==='/'?'index.html':path.slice(1)
 if(!files.includes(file))return res.status(404).end()
 res.setHeader('Content-Type',types[file.split('.').pop()])
 fs.createReadStream(__dirname+'/'+file).pipe(res)
}).listen(3000,'127.0.0.1',()=>console.log('Open http://127.0.0.1:3000'))
