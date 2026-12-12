const {chromium}=require(process.env.PW_CORE||'playwright-core')
const path=require('path'),{pathToFileURL}=require('url'),fs=require('fs'),assert=require('node:assert/strict')
const [src,out]=process.argv.slice(2)
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe'})
try{
 const p=await b.newPage({viewport:{width:1280,height:720}})
 await p.goto(pathToFileURL(path.resolve('dist/en11.html')).href)
 const result=await p.evaluate(async()=>{
  const all=EN11.files.concat(['AB','AC','BC','ABC'].map(x=>'en11/H-B02_'+x+'.png'))
  for(const file of all){const img=new Image();img.src=file;await img.decode();if(img.naturalWidth!==320)throw Error(file)}
  return all.length
 })
 assert.equal(result,322)
 async function grid(urls,n,name){
  await p.evaluate(async({urls,n})=>{
   document.body.replaceChildren()
   document.body.style.cssText='width:100vw;height:auto;background:#162437;display:grid;grid-template-columns:repeat('+n+',1fr);overflow:visible;align-content:start;margin:0;gap:0'
   for(const src of urls){
    const cell=document.createElement('div')
    cell.style.cssText='color:white;text-align:center;font:14px monospace'
    const img=new Image();img.src=src;await img.decode();img.style.cssText='width:320px;height:320px;display:block;image-rendering:pixelated'
    cell.append(img,decodeURIComponent(src.split('/').slice(-2).join('/')));document.body.append(cell)
   }
  },{urls,n})
  await p.screenshot({path:path.join(out,name+'.png'),fullPage:true})
 }
 await grid(['BASE','ZONE_A_DOWN','ZONE_B_DOWN','ZONE_C_DOWN','AB','AC','BC','ABC'].map(k=>'en11/H-B02_'+k+'.png'),4,'zones')
 await grid(['L-M06_BASE','L-B05_RELEASE','L-N08_HIT','L-N09_KO'].map(k=>'en11/'+k+'.png'),4,'derivatives')
 const originals=fs.readdirSync(src,{recursive:true}).filter(n=>/\.png$/i.test(n))
 const png=require(process.env.PNGJS||'pngjs').PNG,edge=[]
 for(const file of originals){
  const {data,width:w,height:h}=png.sync.read(fs.readFileSync(path.join(src,file)))
  for(const side of ['L','T','R','B']){
   let pts=[]
   for(let i=0;i<w;i++){
    const x=side==='L'?0:side==='R'?w-1:i,y=side==='T'?0:side==='B'?h-1:i
    if(data[(y*w+x)*4+3]>=128)pts.push(i)
   }
   if(pts.length)edge.push({file,side,count:pts.length,start:pts[0],end:pts.at(-1),w,h})
  }
 }
 fs.writeFileSync(path.join(out,'edge.json'),JSON.stringify({result,edge},null,2))
 assert.equal(new Set(edge.map(x=>x.file)).size,11)
 const crops=edge.map(x=>({...x,url:pathToFileURL(path.join(src,x.file)).href}))
 await p.evaluate(async crops=>{
  document.body.replaceChildren();document.body.style.gridTemplateColumns='repeat(4,1fr)'
  for(const {url,side,file,start,end,w,h} of crops){
   const img=new Image();img.src=url;await img.decode()
   const cell=document.createElement('div'),c=document.createElement('canvas');c.width=310;c.height=180
   const x=side==='L'?0:side==='R'?w-310:Math.max(0,Math.min(w-310,(start+end>>1)-155))
   const y=side==='T'?0:side==='B'?h-180:Math.max(0,Math.min(h-180,(start+end>>1)-90))
   c.getContext('2d').drawImage(img,-x,-y)
   cell.style.cssText='font:12px monospace;color:white';cell.append(c,file+' '+side);document.body.append(cell)
  }
 },crops)
 await p.screenshot({path:path.join(out,'edge.png'),fullPage:true})
}finally{await b.close()}
})()
