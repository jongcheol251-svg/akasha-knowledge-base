// Offline game texture compiler. No writes under ENEMY.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),{PNG}=require(process.env.PNGJS||'pngjs')
const [source,out,report]=process.argv.slice(2)
fs.mkdirSync(out,{recursive:true})
const hash=b=>crypto.createHash('sha256').update(b).digest('hex')
const audit=[],zones={},n=320
function save(key,png,src,original){
 const b=PNG.sync.write(png,{deflateLevel:7})
 fs.writeFileSync(path.join(out,key+'.png'),b)
 audit.push([key,src,original,hash(b),b.length])
}
for(const f of fs.readdirSync(source,{recursive:true}).filter(f=>/\.png$/i.test(f)).sort()){
 const b=fs.readFileSync(path.join(source,f)),p=PNG.sync.read(b),key=path.basename(path.dirname(f))+'_'+path.parse(f).name.replaceAll(' ','_').replace('GAURD','GUARD')
 const t=new PNG({width:n,height:n})
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=4*(y*n+x),sx=Math.floor((x+.5)*p.width/n),sy=Math.floor((y+.5)*p.height/n)-(key==='L-N08_HIT'?Math.round(.0382*p.height):0)
  if(sy<0)continue
  const j=4*(sy*p.width+sx);p.data.copy(t.data,i,j,j+4)
  if(key==='L-M06_BASE'&&t.data[i+3]<80)t.data[i+3]=0
  if(key==='L-B05_RELEASE'&&x>.81*n&&y<.58*n)t.data[i+3]*=Math.min(1,(n-1-x)/(.15*n))
 }
 if(key.startsWith('H-B02_'))zones[key.slice(6)]=t
 save(key,t,f.replaceAll('\\','/'),hash(b))
}
for(const set of ['AB','AC','BC','ABC']){
 const t=new PNG({width:n,height:n})
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const r=x/n,h=y/n,zone=h>.62+.22*Math.abs(r-.5)?'A':r<.5?'B':'C'
  const from=set.includes(zone)?zones['ZONE_'+zone+'_DOWN']:zones.BASE
  const i=4*(y*n+x);from.data.copy(t.data,i,i,i+4)
 }
 save('H-B02_'+set,t,'H-B02/BASE+zones','composite')
}
fs.writeFileSync(report,['key,source,source_sha256,texture_sha256,bytes',...audit.map(x=>x.join(','))].join('\n')+'\n')
