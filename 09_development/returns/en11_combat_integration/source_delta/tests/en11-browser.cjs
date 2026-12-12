const {chromium}=require(process.env.PW_CORE||'playwright-core')
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url')
const [file,out,mode='web']=process.argv.slice(2)
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true})
 const data={version:browser.version(),mode,errors:[],tests:[]}
 const save=()=>fs.writeFileSync(path.join(out,mode+'.json'),JSON.stringify(data,null,2))
 try{
 for(const [width,height,isMobile] of mode==='offline'?[[1280,900,false]]:[[1360,950,false],[320,820,true],[640,820,false]]){
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:isMobile,isMobile,deviceScaleFactor:width===640?2:1,offline:mode==='offline'})
 const p=await ctx.newPage()
 p.on('pageerror',e=>{console.error(e.message.slice(0,200));data.errors.push(e.message.slice(0,200))})
 await p.goto(file.startsWith('http')?file:pathToFileURL(file).href,{timeout:150000,waitUntil:'domcontentloaded'})
 const box=p.locator('#en11'),btn=name=>box.getByRole('button',{name,exact:true}),click=async x=>isMobile?x.tap():x.click()
 await box.locator('.foe img').first().waitFor({timeout:30000})
 const inspect=async()=>box.evaluate(async r=>{
  const fonts={}
  for(const family of ['IBM Plex Sans KR','Noto Serif KR','D2Coding','Chakra Petch']){
   const faces=await document.fonts.load('16px "'+family+'"','먼빛 天 은하 0123 AP!')
   fonts[family]=faces.length
  }
  const images=[...r.querySelectorAll('img')]
  await Promise.all(images.map(i=>i.decode()))
  return {width:r.clientWidth,scrollWidth:r.scrollWidth,fonts,images:images.map(i=>i.naturalWidth),text:r.innerText.slice(0,260)}
 })
 const snap=async id=>p.screenshot({path:path.join(out,mode+'-'+width+'-'+id+'.png')})
 if(width===640)await box.evaluate(r=>{r.style.zoom='2';r.style.width='50vw';r.style.height='50vh'})
 const rec=await inspect();data.tests.push(rec);save()
 await snap('entry')
 assert.equal(rec.scrollWidth,rec.width)
 assert.ok(Object.values(rec.fonts).every(Boolean))
 assert.ok(rec.images.includes(320))
 await click(box.getByText('숨 고르기 · 1 AP',{exact:true}))
 if(!isMobile){await btn('턴 종료').focus();await p.keyboard.press('Enter')}
 else await click(btn('턴 종료'))
 await box.getByText('TURN 02',{exact:true}).waitFor({timeout:3000})
 await click(btn('저장'));await click(btn('턴 종료'));await click(btn('불러오기'))
 assert.match(await box.innerText(),/TURN\s+02/)
 const start=async id=>{await box.getByLabel('연구 조우').selectOption(id);await click(btn('전투 시작'))}
 await start('BC5-Q06')
 const masked=async()=>box.locator('.foe').evaluateAll(ns=>ns.map(n=>n.outerHTML))
 const hidden=await masked();assert.equal(hidden.length,3);assert.equal(new Set(hidden).size,1)
 await snap('masked')
 await click(btn('저장'));await click(btn('불러오기'));assert.deepEqual(await masked(),hidden)
 await start('BC5-Q01');await click(btn('턴 종료'))
 assert.match(await box.innerText(),/망각/)
 await click(box.getByText(/망각 · 기본/).first())
 await start('BC6-H02');await inspect();await snap('zones')
 await start('L-C01')
 await click(box.locator('.card').filter({hasText:'열상'}).first())
 await click(box.locator('.foe').first())
 assert.match(await box.innerText(),/행동 확정/)
 rec.interactions='PASS';save()
 await ctx.close()
 }
 }catch(e){data.errors.push(String(e).slice(0,500));process.exitCode=1}
 finally{save();console.log(JSON.stringify(data.errors).slice(0,500));await browser.close()}
})()
