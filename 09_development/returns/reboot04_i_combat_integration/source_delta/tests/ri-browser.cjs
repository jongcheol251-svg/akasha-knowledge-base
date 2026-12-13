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
for(const [id,n] of (mode==='web'?[['L-C01',1],['BC6-H02',4],['BC5-L04',2],['EC5-H04',2],['EC5-Q05',2],['BC5-Q05',4],['BC6-L02',4],['BC5-Q01',2],['BC5-Q06',2]]:[['BC5-L04',2],['BC5-Q01',2]])){
 await launch(id,n)
 const start=await get();assert.equal(start.battle.en11.encounter,id)
 await p.waitForFunction(()=>[...document.querySelectorAll('.r04-enemy img')].every(x=>x.naturalWidth===320))
 await snap(id)
 const row={id,n,images:await loc('.r04-enemy img').evaluateAll(a=>a.map(x=>x.dataset.frame)),slots:await loc('.r04-slot').count()}
 report.rows.push(row);write()
 if(id==='BC5-Q06'){
 assert.equal(new Set(row.images).size,1);assert.equal(await loc('.r04-enemy[data-hp]').count(),0);await save();continue
 }
 if(id==='BC5-L04')await go('숨 고르기 +3 · 1 AP')
 if(id==='L-C01'){await click(loc('[data-mode=ENEMY]').first());await p.keyboard.press('Escape')}
 const before=await get(),target=id==='BC6-L02'?1:0
 const cid=await fire(target,id==='L-C01')
 const next=await get()
 assert.ok(next.revision>before.revision,'card not committed '+id)
 row.card=cid;row.events=next.battle.log.filter(x=>x.id>before.battle.sequence).map(x=>x.at)
 row.equal=await p.evaluate(({s,cid,t,k})=>{
 const actual=Reboot04Transaction.decode(localStorage.getItem(k),Reboot04Battle.validateBattle)
 const expected=Reboot04Battle.resolveCard(s,cid,{targetId:s.battle.enemies[t].id})
 return JSON.stringify(expected)===JSON.stringify(actual)
 },{s:before,cid,t:target,k:key})
 if(id==='BC5-Q05'){await go('퇴로 확보 · 1 AP');await go('퇴로 확보 · 1 AP')}
 await go('턴 종료');await wait()
 const at=await get()
 if(at.pending){await snap(id+'-choice')}
 await save()
 row.restored=await p.evaluate(k=>localStorage.getItem(k)===localStorage.getItem(k+'-slot-1'),key)
 if(at.pending){await click(loc('.r04-analysis-body button').first());await wait();assert.ok(!(await get()).pending)}
 await snap(id+'-turn2')
 if(mode==='web'){
 for(let j=0;j<22;j++){
 const s=await get();if(s.result)break
 if(s.pending){await click(loc('.r04-analysis-body button').first());await wait();continue}
 if(id==='BC5-Q05')for(let i=0;i<2&&await btn('퇴로 확보 · 1 AP').isEnabled().catch(()=>false);i++){await go('퇴로 확보 · 1 AP');if((await get()).result)break}
 if((await get()).result)break
 if(['BC6-H02','L-C01','BC6-L02','BC5-Q05','EC5-H04'].includes(id)){
 const seen=new Set()
 for(let k=0;k<n;k++){
 const before=await get(),actor=before.battle.selected
 if(seen.has(actor)||before.result||before.pending)break
 seen.add(actor)
 for(let z=0;z<5;z++){
 const choice=await p.evaluate(({key,id})=>{
 const s=Reboot04Transaction.decode(localStorage.getItem(key),Reboot04Battle.validateBattle)
 if(s.result||s.replay||s.pending)return null
 const u=s.battle.front.find(x=>x.id===s.battle.selected)
 const card=u.zones.hand.map(c=>Reboot04Battle.cardInfo(s,c.id)).find(x=>x.usable&&x.mode==='ENEMY'&&!x.quantities&&!x.face.chooseDispel)
 if(!card)return null
 const targets=s.battle.enemies.filter(u=>card.targets.includes(u.id))
 const victim=id==='BC6-L02'||id==='BC6-H02'?targets.find(x=>x.enemy.parent)||targets[0]:targets[0]
 if(!victim||id==='BC6-L02'&&!victim.enemy.parent)return null
 return {id:card.instance.id,idx:targets.indexOf(victim)}
 },{key,id})
 if(!choice)break
 await click(loc('[data-card-id="'+choice.id+'"]'))
 await click(loc('.r04-enemy .r04-target-control:visible').nth(choice.idx))
 const a=await get()
 if(a.battle.enemies.some(x=>x.hp===0)&&!row.part){row.part=true;await snap(id+'-ko')}
 if(a.result||a.pending)break
 }
 const ss=await get();if(ss.result||ss.pending||!await btn('다음 동료').isEnabled())break
 await go('다음 동료')
 }
 }
 if((await get()).result)break
 await go('턴 종료');await wait()
 if((await get()).battle.enemies.some(x=>x.enemy.phase===2)&&!row.wave2){row.wave2=true;await snap(id+'-wave2')}
 }
 const end=await get()
 row.result=end.result;row.turn=end.battle.turn;row.settlement=end.battle.en11.settlement
 assert.ok(end.result);await snap(id+'-end')
 fs.writeFileSync(path.join(out,id+'.json'),JSON.stringify(end,null,1))
 }
 write();console.log(id,row.result,row.equal,row.restored)
}
assert.deepEqual(errors,[]);write()
}catch(e){console.error(e.message.slice(0,420),e.stack.split('\n').filter(x=>x.includes('.cjs')).slice(-2));console.log((await loc('body').innerText()).slice(-390));await snap('error');process.exitCode=1}finally{await browser.close()}})()
