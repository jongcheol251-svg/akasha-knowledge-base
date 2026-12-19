const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert/strict');
const here=__dirname,read=p=>fs.readFileSync(p,'utf8').replace(/\r/g,''),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const src=process.argv[2];if(!src)throw Error('Usage: node apply-av.cjs <CX-COM-TECH.html> [output]');
const dest=process.argv[3]||path.join(here,'CX-COM-TECH-AV-CANDIDATE.html');if(path.resolve(src)===path.resolve(dest)||fs.existsSync(dest))throw Error('Output must be a new file');
const manifest=JSON.parse(read(path.join(here,'AV_MANIFEST.json'))),data={};for(const a of manifest.assets){const b=fs.readFileSync(path.join(here,a.runtime));assert.equal(sha(b),a.runtimeSha256);data[a.id]='data:'+(a.runtime.endsWith('.png')?'image/png':'audio/wav')+';base64,'+b.toString('base64');}
const patched=[];
function once(s,a,b){if(s.split(a).length!==2)throw Error('patch marker not unique '+a.slice(0,90));return s.replace(a,()=>b);}
function effects(s){
 s=once(s,'const sound=audioAdapter();','const consumer=(name,volume)=>root.AVRuntime.cue(name,{sound:true,muted:false,volume}); consumer.stop=()=>root.AVRuntime.stop(); const sound=audioAdapter(consumer);');
 s=once(s,'if(!policy.effects||doc.hidden)return;','if(doc.hidden||(!policy.effects&&(!policy.sound||policy.muted)))return;');
 s=once(s,'if(!b)return;\n          if(classification)sound.cue(classification,policy);\n          else sound.cue(at,policy);','if(classification)sound.cue(classification,readSettings());\n          else sound.cue(at,readSettings());\n          if(!b||!readSettings().effects)return;\n          if(at===\'healed\'&&event.amount>0&&!accessible())root.AVRuntime.recovery(b,particles,flying,later);');
 s=once(s,'function clearFx(){','function clearFx(){\n      sound.stop();');
 return 'globalThis.AV_DATA='+JSON.stringify(data)+';\n'+read(path.join(here,'AV_RUNTIME.js'))+'\n'+s;
}
function app(s){
 s=once(s,"if(b.isConnected&&!b.disabled)safe(a.run);","if(b.isConnected&&!b.disabled){g.AVRuntime?.appCue('ui-click');safe(a.run);}");
 s=once(s,"function navigate(view){dismissMenu(false);mode=view;render();}","function navigate(view){dismissMenu(false);if(view==='facility'&&mode!==view)g.AVRuntime?.appCue('facility');mode=view;render();}");
 s=once(s,"},render)\n  }\n  function progressPanel", "},()=>{if(cmd.type==='move')g.AVRuntime?.appCue('exploration');render()})\n  }\n  function progressPanel");
 s=once(s,"const take=id=>writeMap(s=>{s.proRun=X.claim(s.proRun,q.token,id);return s},render);","const take=id=>writeMap(s=>{s.proRun=X.claim(s.proRun,q.token,id);return s},()=>{if(id)g.AVRuntime?.appCue('reward');render()});");
 return s;
}
// Buffer scan avoids decoding the ~800 MB baseline as text and changes only two script bodies.
const input=fs.readFileSync(src),marks=[{name:'effects',signature:'const colored={impact:',fn:effects},{name:'app',signature:"const C=g.AkashaAdventure,S=g.FarStory,E=g.FarExplore",fn:app}];
const ranges=marks.map(x=>{const hit=input.indexOf(x.signature);if(hit<0||input.indexOf(x.signature,hit+1)>=0)throw Error('bad signature '+x.name);const start=input.lastIndexOf('<script',hit),begin=input.indexOf('>',start)+1,end=input.indexOf('</script>',hit);if(start<0||begin<1||end-begin>300000)throw Error('bad script '+x.name);const old=input.subarray(begin,end).toString('utf8').replace(/\r/g,''),out=x.fn(old);new (require('vm').Script)(out);patched.push({name:x.name,before:sha(input.subarray(begin,end)),after:sha(Buffer.from(out))});return {begin,end,out};}).sort((a,b)=>a.begin-b.begin);
const fd=fs.openSync(dest,'wx');try{let at=0;for(const x of ranges){fs.writeFileSync(fd,input.subarray(at,x.begin));fs.writeFileSync(fd,x.out);at=x.end;}fs.writeFileSync(fd,input.subarray(at));}finally{fs.closeSync(fd);}
const report={baseline:path.basename(src),baselineSha256:sha(input),bytes:input.length,output:path.basename(dest),outputBytes:fs.statSync(dest).size,outputSha256:sha(fs.readFileSync(dest)),patched};fs.writeFileSync(path.join(here,'BUILD_RESULT.json'),JSON.stringify(report,null,2));console.log(report);
