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

await launch('L-C01')
const base=await get()
const self=loc('[data-mode=AUTO]').first(),box=await self.boundingBox()
await p.mouse.move(box.x+20,box.y+24);await p.mouse.down();await p.mouse.move(box.x+50,box.y-60,{steps:5})
const dest=await loc('.ri-drop').boundingBox();assert.ok(dest)
await p.mouse.move(dest.x+55,dest.y+20,{steps:6});await snap('neutral');await p.mouse.up()
const played=await get();assert.equal(played.revision,base.revision+1)
report.neutral=played.battle.log.filter(e=>e.at==='cardPlayed')
const normal='akasha-far-light-reboot04-dev-v1'
assert.equal(await p.evaluate(k=>localStorage.getItem(k),normal),null)
const ends=[]
for(const speed of [1,2,0]){
 await launch('BC5-L04')
 await go('메뉴');await select('적 재생 속도',speed);await go('닫기')
 await p.waitForTimeout(150);await btn('턴 종료').focus();await p.keyboard.press('Enter')
 if(speed===1){
 await go('메뉴');await click(loc('[data-save-slot="3"]').getByText('저장',{exact:true}))
 await click(loc('[data-save-slot="3"]').getByText('불러오기',{exact:true}))
 const wasReplay=await p.evaluate(k=>Reboot04Transaction.decode(localStorage.getItem(k+'-slot-3'),Reboot04Battle.validateBattle).replay,key)
 assert.ok(wasReplay);report.cursor=wasReplay
 }
 if(speed===0)await wait();else await loc('.r04-battle[data-replay=false]').waitFor({timeout:25000})
 ends.push(await get())
}
assert.deepEqual(ends[0],ends[1]);assert.deepEqual(ends[0],ends[2]);report.speeds='PASS'
await launch('L-C01')
await p.evaluate(k=>localStorage.setItem(k+'-slot-4','{broken'),key)
await go('메뉴');await click(loc('[data-save-slot="4"]').getByText('불러오기',{exact:true}))
report.broken=await loc('.r04-menu-notice').innerText();assert.ok(report.broken);assert.deepEqual(await get(),base)
await go('타이틀');await click(loc('.title-tools summary'));await go('전술 전투 검증')
await go('턴 종료');await wait()
const raw=await p.evaluate(k=>localStorage.getItem(k),normal);assert.ok(raw)
assert.deepEqual(await get(),base)
await go('메뉴');await go('타이틀');await click(loc('.title-tools summary'));await go('연구 전투 · 04-I')
await launch('BC5-Q06');await fire()
assert.equal(await p.evaluate(k=>localStorage.getItem(k),normal),raw)
report.isolation='PASS';write();console.log('input PASS')
}catch(e){console.error(e.message.slice(0,420),e.stack.split('\n').filter(x=>x.includes('.cjs')).slice(-2));console.log((await loc('body').innerText()).slice(-390));await snap('error');process.exitCode=1}finally{await browser.close()}})()
