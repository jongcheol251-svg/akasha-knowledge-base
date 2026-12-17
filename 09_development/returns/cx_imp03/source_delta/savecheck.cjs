const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert/strict'),uri=require('url').pathToFileURL(require('path').resolve('out/CX-IMP-02.html')).href;
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',args:['--disable-sync','--disable-background-networking']}),ctx=await browser.newContext(),out={version:browser.version()};
 const open=async()=>{let p=await ctx.newPage();await p.goto(uri,{timeout:120000});return p}
 try{
 const p=await open(),q=await open();
 for(const t of [p,q])await t.evaluate(async()=>{await CXStore.see('research',1);window.probe=Reboot04Battle.start(1,{agents:2,companions:['louis'],actualLouis:true,canonGrants:[{id:'fl_relic_r4_l01',owner:'probe-agent-2'}]})})
 const save=t=>t.evaluate(()=>CXStore.commit('research',1,probe).catch(e=>e.message));
 out.race=await Promise.all([save(p),save(q)]);assert.equal(out.race.filter(x=>x.generation===1).length,1)
 await q.evaluate(()=>CXStore.see('research',1));
 out.restore=await p.evaluate(async()=>{
 let g='research',n=1,B=Reboot04Battle,r=await CXStore.load(g,n),cmd={type:'choice',epoch:r.epoch,revision:r.revision,request:r.pending.id,option:'combat'},v=B.dispatch(r,cmd);
 const equal=JSON.stringify(v)===JSON.stringify(B.dispatch(probe,cmd));let stale=false;try{B.dispatch(v,cmd)}catch{stale=true}
 const set=Storage.prototype.setItem;
 Storage.prototype.setItem=function(...xs){set.apply(this,xs);throw Error('lost-ack')};
 const verified=await CXStore.commit(g,n,r);Storage.prototype.setItem=set;
 const key=CXStore.key(g,n),old=localStorage.getItem(key);let quota;
 try{localStorage.setItem(key,'x'.repeat(16*1024*1024))}catch(e){quota=e.name}
 const preserved=old===localStorage.getItem(key);
 await CXStore.commit(g,n,null);
 const service=await cxSlots('normal',B.validateBattle,m=>{throw Error(m)});
 let tok=service.write(3,r,null);await service.flush();service.write(3,v,tok);await service.flush();service.restore(3);await service.flush();
 let restored=await CXStore.load('normal',3);
 return {equal,stale,verified,quota,preserved,previous:JSON.stringify(restored)===JSON.stringify(r)}
 });out.deleted=await save(q);
 out.outside=await p.evaluate(async()=>{const k=CXStore.key('normal',3),old=localStorage.getItem(k);localStorage.setItem(k,old+' ');try{await CXStore.commit('normal',3,probe);return false}catch(e){return e.message}})
 for(const stage of ['before','after']){
  const t=await open();const cdp=await ctx.newCDPSession(t);
  const i=stage==='before'?4:5;
  await t.evaluate(async i=>{await CXStore.see('normal',i);await CXStore.commit('normal',i,Reboot04Battle.start(1))},i);
  t.evaluate(async({stage,i})=>{const set=Storage.prototype.setItem;Storage.prototype.setItem=function(...args){if(stage==='after')set.apply(this,args);console.log('crash-ready');while(true){}};await CXStore.commit('normal',i,Reboot04Battle.start(2))},{stage,i}).catch(()=>{});
  await t.waitForEvent('console',{predicate:m=>m.text()==='crash-ready',timeout:5000});cdp.send('Page.crash').catch(()=>{});await t.waitForEvent('crash',{timeout:6000});await t.close();
  out[stage]=await p.evaluate(async i=>{let x=await CXStore.see('normal',i);await CXStore.load('normal',i);return x.generation},i)
 }
 }catch(e){out.fail=e.message.slice(0,250)}
 finally{console.log(out);fs.writeFileSync('review/save.json',JSON.stringify(out,null,1));await browser.close()}
})()