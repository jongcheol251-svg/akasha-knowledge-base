require('./build.cjs')
const fs=require('fs'),r=p=>fs.readFileSync(p,'utf8').replaceAll('\r',''),b=fs.readFileSync('base/FAR_LIGHT_REBOOT_04_DEVELOPMENT.html'),h=p=>require('crypto').createHash('sha256').update(p).digest('hex');
const changes=['engine','frontline','battle','transaction','relics','ui','app'].map(m=>{
 const f='reboot04-'+m+'.js',i=b.indexOf(r('base/dist/js/'+f).trim().slice(0,140)),j=b.indexOf('</script>',i)
 if(i<0||j-i>250000)throw Error(f)
 let src=r('cx/'+f).replace('/* CX_RUNTIME */',()=>r('cx/runtime.js'))
 if(m==='engine')src='const CXDATA='+r('cx/catalog.json')+';\n'+r('cx/registry.js')+'\n'+src;
 if(m==='ui')src=r('cx/store.js')+'\n'+r('cx/slots.js')+'\n'+src
 return {i,j,m,src}
}).sort((x,y)=>x.i-y.i);
let fd=fs.openSync('out/CX-IMP-02.html','w'),cursor=0;
for(let {i,j,m,src} of changes){
 fs.writeFileSync(fd,b.subarray(cursor,i))
 if(m==='ui'){
 fs.writeFileSync(fd,'const CXImages={};\n');
 for(const [p,hash] of Object.entries(JSON.parse(r('cx/ASSET_INTEGRITY.json')))){
 const bytes=fs.readFileSync('cx/'+p);if(h(bytes)!==hash)throw Error(p);
 fs.writeFileSync(fd,'CXImages["'+hash+'"]="data:image/png;base64,'+bytes.toString('base64')+'";\n')
 }}
 fs.writeFileSync(fd,src+'\n');cursor=j
}
fs.writeFileSync(fd,b.subarray(cursor));fs.closeSync(fd)