const fs=require('fs'),sha=x=>require('crypto').createHash('sha256').update(x).digest('hex'),read=x=>fs.readFileSync(x,'utf8'),data=JSON.parse(read('cx/catalog.json')),integrity=JSON.parse(read('cx/ASSET_INTEGRITY.json'));
const modules=['en11-data',...Array.from(read('base/tests/en11-driver.cjs').split('for(const name of [')[1].split(']')[0].matchAll(/'([^']+)'/g),m=>m[1])];
let src='const CXDATA='+JSON.stringify(data)+';\n'+read('cx/registry.js')+'\n';
for(let m of modules){
 const f=m+'.js';src+=';\n'+read(fs.existsSync('cx/'+f)?'cx/'+f:'base/dist/js/'+f).replace('/* CX_RUNTIME */',()=>read('cx/runtime.js'))+'\n'
}
src+=';globalThis.CX=CX;globalThis.CXDATA=CXDATA;\n';
fs.mkdirSync('out',{recursive:true});fs.writeFileSync('out/game.js',src);
if(process.argv.includes('html')){
 const art={};for(const [p,h] of Object.entries(integrity)){const b=fs.readFileSync('cx/'+p);if(sha(b)!==h)throw Error(p);art[h]='data:image/png;base64,'+b.toString('base64')}
 for(const d of data.cards)for(const f of d.faces)if(!art[f.hash])throw Error(f.id);
 const html=read('cx/index.html').replace('/*GAME*/',()=>src.replace(/<\/script/gi,'<\\/script')).replace('/*ART*/',()=>JSON.stringify(art)).replace('/*UI*/',()=>read('cx/store.js')+'\n'+read('cx/ui.js'));
 fs.writeFileSync('out/CX-IMP-01.html',html);
}