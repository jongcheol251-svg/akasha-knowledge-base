const fs=require('fs'),path=require('path'),crypto=require('crypto');
const here=__dirname,sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const m=JSON.parse(fs.readFileSync(path.join(here,'manifest.json'),'utf8').replace(/^\uFEFF/,''));
fs.mkdirSync(path.join(here,'runtime'),{recursive:true});
function mono24k(b){
 if(b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WAVE')throw Error('invalid WAV');
 let fmt,data;for(let i=12;i+8<=b.length;){const id=b.toString('ascii',i,i+4),size=b.readUInt32LE(i+4);if(i+8+size>b.length)throw Error('truncated WAV');if(id==='fmt ')fmt=b.subarray(i+8,i+8+size);if(id==='data')data=b.subarray(i+8,i+8+size);i+=8+size+(size&1);}
 if(!fmt||!data||fmt.readUInt16LE(0)!==1||fmt.readUInt16LE(14)!==16)throw Error('expected PCM16');
 const channels=fmt.readUInt16LE(2),rate=fmt.readUInt32LE(4),n=Math.floor(data.length/(channels*2)),outRate=24000,frames=Math.floor(n*outRate/rate);
 const out=Buffer.alloc(44+frames*2);out.write('RIFF');out.writeUInt32LE(out.length-8,4);out.write('WAVEfmt ',8);out.writeUInt32LE(16,16);out.writeUInt16LE(1,20);out.writeUInt16LE(1,22);out.writeUInt32LE(outRate,24);out.writeUInt32LE(outRate*2,28);out.writeUInt16LE(2,32);out.writeUInt16LE(16,34);out.write('data',36);out.writeUInt32LE(frames*2,40);
 let peak=0;for(let i=0;i<frames;i++){let sum=0,count=0;const start=Math.floor(i*rate/outRate),end=Math.max(start+1,Math.floor((i+1)*rate/outRate));for(let j=start;j<Math.min(end,n);j++)for(let c=0;c<channels;c++){sum+=data.readInt16LE((j*channels+c)*2);count++;}const v=Math.round(sum/count);peak=Math.max(peak,Math.abs(v));out.writeInt16LE(v,44+i*2);}
 if(peak===0)throw Error('silent clip');return {out,rate,channels,seconds:frames/outRate,peak};
}
for(const a of m.assets){const b=fs.readFileSync(path.join(here,a.file));if(sha(b)!==a.sha256)throw Error(a.file);if(a.id==='vfx-impact'){
 const png=fs.readFileSync(path.join(here,'assets/vfx-recovery.png'));if(png.readUInt32BE(16)!==512||png.readUInt32BE(20)!==512)throw Error('sheet dimensions');a.id='vfx-recovery';a.runtime='runtime/vfx-recovery.png';a.transform='1024 to 512 RGBA atlas, 4x4 grid, nine frames; recovery-only candidate';a.runtimeSha256=sha(png);a.runtimeBytes=png.length;fs.writeFileSync(path.join(here,a.runtime),png);continue;
 }const {out,rate,channels,seconds,peak}=mono24k(b);a.runtime='runtime/'+a.id+'.wav';a.transform='PCM16 mono 24000 Hz, box-filter downsample; no peak boost';a.originalRate=rate;a.originalChannels=channels;a.seconds=seconds;a.peak=peak;a.runtimeSha256=sha(out);a.runtimeBytes=out.length;fs.writeFileSync(path.join(here,a.runtime),out);}
fs.writeFileSync(path.join(here,'AV_MANIFEST.json'),JSON.stringify(m,null,2)+'\n');console.log({assets:m.assets.length,bytes:m.assets.reduce((s,a)=>s+a.runtimeBytes,0)});
