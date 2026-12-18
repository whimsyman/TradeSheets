// Minimal local server for native ES modules. Run with node dev.mjs
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'

const mime={ js:'text/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',woff2:'font/woff2',webp:'image/webp' }
const port=Number(process.env.PORT||4173)
createServer(async (req,res)=>{
  try {
    const path=new URL(req.url,'http://localhost').pathname
    const file=path==='/'?'index.html':path.slice(1)
    if(!/^(assets\/)?[a-z0-9-]+\.(js|html|css|svg|woff2|webp)$/i.test(file)) throw Error()
    const data=await readFile(new URL(file,import.meta.url))
    res.writeHead(200,{'Content-Type':mime[file.split('.').pop()],'Cache-Control':'no-store'})
    res.end(data)
  } catch {
    res.writeHead(404)
    res.end('File not found')
  }
}).listen(port,'127.0.0.1',()=>console.log('Preview http://127.0.0.1:'+port))
