const {chromium}=require(process.env.PW_CORE||'playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),{pathToFileURL}=require('url')
const out=process.env.OUT,mode=process.argv[2]||'web',mobile=mode==='mobile',offline=mode==='offline'
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true})
const p=await browser.newPage({viewport:{width:mobile?320:1440,height:mobile?820:960},hasTouch:mobile,isMobile:mobile,offline})
p.setDefaultTimeout(3300)
const errors=[]
p.on('dialog',d=>d.accept());p.on('pageerror',e=>{console.error(e.message.slice(0,220));errors.push(e.message.slice(0,220))})
const loc=x=>p.locator(x),btn=name=>p.getByRole('button',{name,exact:true}).first(),click=async l=>mobile?l.tap():l.click(),go=async name=>click(btn(name)),snap=async name=>p.screenshot({path:path.join(out,mode+'-'+name+'.png')})
try{
await p.goto(process.argv[3]||pathToFileURL(path.resolve('dist/reboot04.html')).href,{timeout:160000,waitUntil:'domcontentloaded'})
if(mode==='zoom')await p.evaluate(()=>{document.documentElement.style.zoom='2'})
await click(loc('.title-tools summary'));await go('연구 전투 · 04-I')
await p.getByLabel('연구 조우',{exact:true}).waitFor()
const select=(name,v)=>p.getByLabel(name,{exact:true}).selectOption(String(v))
const launch=async(id,n=2)=>{if(!await loc('.ri-form').isVisible())await go('메뉴');await select('연구 조우',id);await select('전열',n);await p.getByLabel('전투 시드').fill('241202');await go('연구 전투 시작');await loc('dialog[open]').first().waitFor({state:'hidden'})}

const report={version:browser.version(),mode,errors,rows:[],fonts:await p.evaluate(async()=>Object.fromEntries(await Promise.all(['IBM Plex Sans KR','D2Coding','Chakra Petch','Noto Serif KR'].map(async k=>[k,(await document.fonts.load('16px "'+k+'"','한글 天 abc 123 ★')).length]))))}
const write=()=>fs.writeFileSync(path.join(out,mode+'.json'),JSON.stringify(report,null,2))
const key='far-light.r04i.trial.akasha-far-light-reboot04-dev-v1'
const get=()=>p.evaluate(k=>Reboot04Transaction.decode(localStorage.getItem(k),Reboot04Battle.validateBattle),key)
const wait=async()=>{if(await btn('건너뛰기').isVisible())await btn('건너뛰기').click({timeout:600}).catch(()=>{});await loc('.r04-battle[data-replay=false]').waitFor({timeout:12000})}
const save=async()=>{await go('메뉴');await click(loc('[data-save-slot="1"]').getByText('저장',{exact:true}));await click(loc('[data-save-slot="1"]').getByText('불러오기',{exact:true}));await loc('dialog[open]').first().waitFor({state:'hidden'})}
const fire=async(index=0,drag=false)=>{
 const card=loc('[data-mode="ENEMY"][data-usable=true]').first()
 const cid=await card.getAttribute('data-card-id')
 if(drag){await card.dragTo(loc('.r04-enemy').nth(index),{targetPosition:{x:39,y:45}})}
 else{await click(card);if(await btn('사용').isVisible())await go('사용')
 const dock=loc('[data-dock-target]:visible')
 await click((await dock.count()?dock:loc('.r04-enemy .r04-target-control:visible')).nth(index))}
 return cid
}
await snap('setup')
assert.equal(await loc('.ri-form select').first().locator('option').count(),83)

const old=await browser.newPage()
await old.goto(pathToFileURL(path.resolve(process.env.OLD||'../en11-source','dist/en11.html')).href)
const oldBox=old.locator('#en11')
for(const id of ['BC5-L04','L-C01','BC6-H02','EC5-H04','EC5-Q05','BC5-Q05','BC6-L02']){
 await launch(id,2)
 await oldBox.getByLabel('연구 조우').selectOption(id)
 await oldBox.getByRole('button',{name:'전투 시작',exact:true}).click()
 const initial=await get()
 const index=id==='BC6-L02'?1:0
 const cid=await fire(index)
 await oldBox.locator('.card').filter({hasText:'열상'}).first().click()
 await oldBox.locator('.foe').nth(index).click()
 await go('턴 종료');await wait()
 await oldBox.getByRole('button',{name:'턴 종료',exact:true}).click()
 const original=await old.evaluate(()=>Reboot04Transaction.decode(localStorage.getItem('far-light.en11.review.v1.0'),Reboot04Battle.validateBattle))
 const current=await get()
 const direct=await p.evaluate(({id,cid,index})=>{
 const B=Reboot04Battle,s=B.start(241202,{encounterId:id,agents:2,expanded:true,powerId:'strength'})
 const z=B.resolveCard(s,cid,{targetId:s.battle.enemies[index].id})
 const r=B.dispatch(z,{type:'endTurn'})
 return r.replay?B.advanceReplay(r,true):r
 },{id,cid,index})
 const row={id,old:JSON.stringify(original)===JSON.stringify(current),direct:JSON.stringify(direct)===JSON.stringify(current),rng:JSON.stringify(original.rng)===JSON.stringify(current.rng),turn:current.battle.turn,events:current.battle.sequence}
 report.rows.push(row);write();console.log(id,row.old,row.direct)
}
await old.close()
const fixture=async(id,n,kind)=>{
 await launch(id,n)
 await p.evaluate(({key,kind})=>{
 const B=Reboot04Battle,T=Reboot04Transaction
 let s=T.decode(localStorage.getItem(key),B.validateBattle)
 const turn=()=>{for(const a of s.battle.front)a.block=120;s=B.advanceReplay(B.dispatch(s,{type:'endTurn'}),true)}
 if(kind==='lock'){
 turn();turn()
 const a=s.battle.front.find(x=>x.zones.hand.some(c=>c.definitionId==='cognitive_lock')),lock=a.zones.hand.find(c=>c.definitionId==='cognitive_lock')
 a.zones.discard.push(...a.zones.hand.filter(c=>c!==lock));a.zones.hand=[lock,...Array.from({length:9},(_,j)=>({...lock,id:'test-lock-'+j}))]
 if(s.battle.selected!==a.id)s=B.dispatch(s,{type:'select',actorId:a.id})
 }else if(kind==='escape')s.battle.en11.distance=21
 else if(kind==='counter')s.battle.enemies[0].block=50
 else if(kind==='replay')s=B.dispatch(s,{type:'endTurn'})
 else if(kind==='zone')for(const u of s.battle.enemies.slice(1))u.hp=1
 localStorage.setItem(key+'-slot-2',T.encode(s,B.validateBattle))
 },{key,kind})
 await go('메뉴');await click(loc('[data-save-slot="2"]').getByText('불러오기',{exact:true}))
}
for(const id of ['EC5-Q05','Q-C06']){
 await fixture(id,1,'lock');await save()
 const usable=await loc('[data-usable=true]').count()
 assert.equal(usable,0);assert.equal(await loc('[data-card=cognitive_lock]').count(),10)
 await snap(id+'-locked');report.rows.push({id,fixture:'lock',usable});write()
}
await fixture('BC5-Q05',2,'escape');await go('퇴로 확보 · 1 AP')
const escaped=await get();assert.equal(escaped.battle.en11.settlement.kind,'escape');await snap('escape')
await fixture('BC6-H02',2,'counter');await fire();const c=await get()
assert.ok(c.battle.log.some(x=>x.mechanic==='diver-counter'))
await snap('counter')
await fixture('BC6-H02',2,'zone')
for(let j=0;j<2;j++)await fire(1)
await save();await snap('zones')
await launch('BC5-H01');let cnt=await loc('.r04-enemy').count()
for(let j=0;j<6;j++){await go('턴 종료');await wait();const now=await loc('.r04-enemy').count();if(now!==cnt){await snap('spawn-'+j);report.rows.push({j,from:cnt,to:now});cnt=now}}
await go('메뉴');await select('덱','team');await select('후열','yes');await select('유물','yes');await launch('L-C01',4)
const team=await get();report.team=team.battle.front.map(a=>a.characterId);report.rear=team.battle.rear.map(a=>a.characterId)
await snap('team')
if(await btn('지원').isEnabled()){await go('지원');if(await loc('.r04-target-control:visible').count())await click(loc('.r04-target-control:visible').first());report.support=(await get()).battle.log.filter(e=>e.at==='supportUsed')}
write()
assert.deepEqual(errors,[])
}catch(e){console.error(e.message.slice(0,420),e.stack.split('\n').filter(x=>x.includes('.cjs')).slice(-2));console.log((await loc('body').innerText()).slice(-390));await snap('error');process.exitCode=1}finally{await browser.close()}})()
