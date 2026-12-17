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

const ids=await loc('.ri-form select').first().locator('option').evaluateAll(ns=>ns.map(n=>n.value))
for(const id of ids){
 await launch(id)
 const row=await p.evaluate(k=>{
 const b=Reboot04Transaction.decode(localStorage.getItem(k),Reboot04Battle.validateBattle).battle
 return {id:b.en11.encounter,units:b.enemies.length,visible:document.querySelectorAll('.r04-enemy').length,expected:b.enemies.filter(x=>x.enemy.life&&!x.enemy.retired).length,images:[...document.querySelectorAll('.r04-enemy img')].map(x=>x.dataset.frame),slots:document.querySelectorAll('.r04-slot').length,text:document.querySelector('.r04-enemies').innerText.slice(0,130)}
 },key)
 assert.equal(row.id,id);assert.equal(row.expected,row.visible);assert.equal(row.slots,15)
 await p.waitForFunction(()=>[...document.querySelectorAll('.r04-enemy img')].every(x=>x.naturalWidth===320))
 report.rows.push(row);write()
}
console.log(report.rows.length,errors.length)
}catch(e){console.error(e.message.slice(0,420),e.stack.split('\n').filter(x=>x.includes('.cjs')).slice(-2));console.log((await loc('body').innerText()).slice(-390));await snap('error');process.exitCode=1}finally{await browser.close()}})()
