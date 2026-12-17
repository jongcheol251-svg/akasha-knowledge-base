const fs=require('node:fs'),cp=require('node:child_process'),items=require('./selected.json'),cwd=__dirname+'/base';
const results=[];
for(const x of items){
 const {source_path:f,line_start:n,sha256:h}=x.body,buf=fs.readFileSync(cwd+'/'+f);
 if(require('crypto').createHash('sha256').update(buf).digest('hex')!==h||!buf.toString().split(/\r?\n/)[n-1].includes(x.title))throw Error(x.title);
 const args=['--test','--test-reporter=tap','--test-name-pattern='+x.title,f];
 const r=cp.spawnSync(process.execPath,args,{cwd,encoding:'utf8',env:{SystemRoot:process.env.SystemRoot,TEMP:process.env.TEMP,TMP:process.env.TMP},timeout:45000});
 const status=r.status===0&&r.stdout.includes(x.title)&&/^# pass 1$/m.test(r.stdout)&&/^# tests 1$/m.test(r.stdout)?'PASS':'CHECK';
 results.push({ordinal:x.ordinal,title:x.title,status,args,exit:r.status,stdout:r.stdout,stderr:r.stderr,error:r.error?.message});console.log(x.ordinal,status)
}
fs.writeFileSync(__dirname+'/review/legacy.json',JSON.stringify({node:process.version,results},null,2))
