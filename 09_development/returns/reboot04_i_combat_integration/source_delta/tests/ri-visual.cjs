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
await p.evaluate(k=>{
 const T=Reboot04Transaction,B=Reboot04Battle,s=T.decode(localStorage.getItem(k),B.validateBattle)
 const actor=s.battle.front[0];actor.zones.hand[0].definitionId='common_flurry';actor.zones.hand[0].version='base'
 localStorage.setItem(k+'-slot-2',T.encode(s,B.validateBattle))
},key)
await go('메뉴');await click(loc('[data-save-slot="2"]').getByText('불러오기',{exact:true}))
await p.evaluate(()=>{
 window.framesSeen=[]
 new MutationObserver(records=>{for(const r of records){const el=r.target.nodeType===1?r.target:null
 if(el){const img=el.matches('.r04-enemy img')?el:el.querySelector('.r04-enemy img');if(img)framesSeen.push([performance.now(),img.dataset.frame])}
 }}).observe(document.querySelector('.r04-battle'),{childList:true,subtree:true,attributes:true,attributeFilter:['data-frame']})
})
await click(loc('[data-card="common_flurry"]').first())
await click(loc('.r04-enemy .r04-target-control:visible').first())
await snap('multi')
await p.waitForTimeout(4800)
report.frames=await p.evaluate(()=>framesSeen)
report.hit=(await get()).battle.log.filter(e=>e.at==='attackHit')
await launch('BC5-Q06')
await click(loc('[data-mode=ENEMY]').first());await snap('mask-target')
report.mask=await loc('.r04-enemy').evaluateAll(a=>a.map(n=>[n.dataset.unit,n.innerText,n.querySelector('img').dataset.frame]))
await p.keyboard.press('Escape')
await launch('BC5-L04')
for(const speed of [1,2]){
 await go('메뉴');await select('적 재생 속도',speed);await go('닫기');await go('턴 종료')
 await loc('.r04-battle[data-replay=false]').waitFor({timeout:25000});await snap('speed'+speed)
}
write();console.log(report.frames.slice(0,5),report.hit.length)
}catch(e){console.error(e.message.slice(0,420),e.stack.split('\n').filter(x=>x.includes('.cjs')).slice(-2));console.log((await loc('body').innerText()).slice(-390));await snap('error');process.exitCode=1}finally{await browser.close()}})()
