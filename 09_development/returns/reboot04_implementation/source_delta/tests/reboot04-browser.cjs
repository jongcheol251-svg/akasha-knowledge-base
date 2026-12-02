'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const http=require('node:http');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.REBOOT04_PLAYWRIGHT||'playwright-core');
const root=path.resolve(__dirname,'..');
const output=process.argv[2];
const server=http.createServer(async (req,res)=>{
  const filename=path.resolve(root,'dist','.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  const dist=path.join(root,'dist')+path.sep;
  if (!filename.startsWith(dist)) return res.writeHead(404).end();
  try {
    const data=await fs.readFile(filename);
    const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.ttf':'font/ttf'};
    res.writeHead(200,{'Content-Type':mime[path.extname(filename)]??'application/octet-stream'}).end(data);
  } catch {res.writeHead(404).end();}
});
const names={a:'#probe-chakra-regular',b:'#probe-chakra-bold',c:'#probe-ibm-regular',d:'#probe-ibm-semibold',
  e:'#probe-d2',f:'#probe-noto500',g:'#probe-noto600'};
async function typography(page) {
  await page.evaluate(async()=>{
    const fields=[
      ['chakra-regular','r04-number','FAR LIGHT 123 × + −',400],
      ['chakra-bold','r04-damage','12 × 2',700],
      ['ibm-regular','','한글 전술 단말기 ±×+−→…',400],
      ['ibm-semibold','r04-name','체력 보호',600],
      ['d2','r04-log','로그 001 ±×+−→…',400],
      ['noto500','','白河 淸明劍 한글 독백',500],
      ['noto600','','航路 장 제목 FAR LIGHT',600]];
    const host=document.createElement('section');
    host.id='font-probe';
    host.style.cssText='position:fixed;top:0;left:0;pointer-events:none;opacity:.01;z-index:1000';
    document.body.append(host);
    for (const [id,css,text,weight] of fields){
      const span=document.createElement('div');
      span.id='probe-'+id;span.className=css;span.textContent=text;span.style.fontWeight=weight;
      if (id.startsWith('noto'))span.style.fontFamily='var(--r04-serif)';
      if (id.startsWith('ibm'))span.style.fontFamily='var(--r04-ui)';
      host.append(span);
      const prop=getComputedStyle(span);
      await document.fonts.load(prop.fontWeight+' '+prop.fontSize+' '+prop.fontFamily,text);
    }
    await document.fonts.ready;
  });
  const cd=await page.context().newCDPSession(page);
  await cd.send('DOM.enable');await cd.send('CSS.enable');
  const {root:{nodeId}}=await cd.send('DOM.getDocument');
  const results={};
  for (const [id,selector] of Object.entries(names)) {
    const n=await cd.send('DOM.querySelector',{nodeId,selector});
    const {fonts}=await cd.send('CSS.getPlatformFontsForNode',{nodeId:n.nodeId});
    results[id]={fonts,css:await page.locator(selector).evaluate(el=>{
      const s=getComputedStyle(el);return {family:s.fontFamily,weight:s.fontWeight,text:el.textContent};
    })};
  }
  await page.locator('#font-probe').evaluate(el=>el.remove());
  await cd.detach();
  return results;
}
async function run(browser,label,url,viewport,touch) {
  const context=await browser.newContext({viewport,hasTouch:touch,isMobile:touch});
  const page=await context.newPage();
  const errors=[], requests=[], failed=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.route(/https?:\/\//,route=>route.request().url().startsWith('http://127.0.0.1:')?route.continue():route.abort());
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
  page.on('request',request=>requests.push(request.url()));
  page.on('response',response=>{if(response.status()>=400)failed.push(response.url());});
  const report={viewport,touch,command:'node tests/reboot04-browser.cjs',seed:241202,checks:{},errors,failed};
  try {
    await page.goto(url,{waitUntil:'load',timeout:65000});
    const scope='akasha-far-light-reboot04-dev-v1';
    await page.evaluate(()=>localStorage.setItem('akasha-adventure-v1-formal','browser-fixture-do-not-change'));
    await page.getByText('개발 도구',{exact:true}).click();
    await page.getByRole('button',{name:'전술 전투 검증',exact:true}).click();
    await page.locator('.r04-battle').waitFor();
    assert.equal(await page.locator('.r04-slot').count(),15);
    assert.equal(await page.locator('.r04-party-grid > *').count(),4);
    const geometry=await page.evaluate(()=>{
      const el=document.querySelector('.r04-enemy-portrait'), rect=el.getBoundingClientRect();
      return {width:rect.width,height:rect.height,documentWidth:document.documentElement.scrollWidth,viewport:innerWidth,source:[el.dataset.sourceWidth,el.dataset.sourceHeight]};
    });
    assert.ok(Math.abs(geometry.width-geometry.height)<1 && geometry.width>0,JSON.stringify(geometry));
    assert.deepEqual(geometry.source,['1024','1024']);
    assert.ok(geometry.documentWidth<=geometry.viewport,JSON.stringify(geometry));
    report.checks.enemySpace=geometry;
    const strike=page.locator('[data-card=common_precision_shot]');
    await strike.click();
    await page.locator('.r04-enemy').getByRole('button',{name:'대상 선택',exact:true}).click();
    const state=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),scope);
    assert.equal(state.battle.enemies[0].hp,18);
    assert.equal(state.battle.front[0].energy,2);
    assert.equal(await page.evaluate(()=>localStorage.getItem('akasha-adventure-v1-formal')),'browser-fixture-do-not-change');
    report.checks.targeted={hp:state.battle.enemies[0].hp,energy:state.battle.front[0].energy};
    const focus=page.locator('[data-card=common_focus]');
    if (!touch) {
      await focus.dragTo(page.locator('.r04-neutral-drop'));
      const after=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),scope);
      assert.equal(after.revision,state.revision+1);
      assert.equal(after.battle.front[0].energy,state.battle.front[0].energy);
      report.checks.neutralDrop='PASS';
    } else {
      await focus.tap();
      report.checks.touchDirect='PASS';
    }
    assert.equal(await page.locator('.r04-card img').evaluateAll(nodes=>nodes.every(n=>n.complete && n.naturalWidth>0)),true);
    report.checks.fonts=await typography(page);
    const expected={a:['Chakra Petch','400'],b:['Chakra Petch','700'],c:['IBM Plex Sans KR','400'],d:['IBM Plex Sans KR','600'],
      e:['D2Coding','400'],f:['Noto Serif KR','500'],g:['Noto Serif KR','600']};
    report.checks.fontRoles=Object.fromEntries(Object.entries(expected).map(([id,[family,weight]])=>{
      const got=report.checks.fonts[id];
      const normalize=s=>s.toLowerCase().replace(/[\s-]/g,'');
      return [id,got.css.weight===weight && got.fonts.some(font=>font.isCustomFont&&(normalize(font.familyName).includes(normalize(family))||normalize(font.postScriptName).includes(normalize(family))))];
    }));
    report.checks.missingGlyphFallbacks=Object.fromEntries(Object.entries(report.checks.fonts).map(([id,role])=>
      [id,role.fonts.filter(font=>!font.isCustomFont)]).filter(([,fonts])=>fonts.length));
    report.checks.typographyLayout=await page.evaluate(()=>{
      const readColor=css=>css.match(/[\d.]+/g)?.slice(0,3).map(Number);
      const shade=channel=>channel<=.04045?channel/12.92:Math.pow((channel+.055)/1.055,2.4);
      const brightness=css=>readColor(css)?.map(n=>shade(n/255)).reduce((sum,n,i)=>sum+[.2126,.7152,.0722][i]*n,0);
      const elements=[...document.querySelectorAll('.r04-card button, .r04-agent .r04-name, .r04-enemy .r04-name, .r04-log li')];
      return elements.map(el=>{
        const foreground=brightness(getComputedStyle(el).color);
        let bg=el;
        while(bg && getComputedStyle(bg).backgroundColor==='rgba(0, 0, 0, 0)') bg=bg.parentElement;
        const background=bg?brightness(getComputedStyle(bg).backgroundColor):undefined;
        return {text:el.textContent,width:el.clientWidth,scrollWidth:el.scrollWidth,height:el.clientHeight,scrollHeight:el.scrollHeight,
          contrast:background===undefined?null:(Math.max(foreground,background)+.05)/(Math.min(foreground,background)+.05)};
      });
    });
    assert.ok(report.checks.typographyLayout.every(r=>r.scrollWidth<=r.width+1&&r.scrollHeight<=r.height+1&&(r.contrast===null||r.contrast>=4.5)),
      JSON.stringify(report.checks.typographyLayout));
    report.checks.fontLoadResources=await page.evaluate(()=>performance.getEntriesByType('resource')
      .filter(r=>r.name.includes('.ttf')).map(r=>({path:new URL(r.name).pathname,ms:r.duration,bodyBytes:r.decodedBodySize})));
    assert.ok(Object.values(report.checks.fontRoles).every(Boolean));
    assert.deepEqual(report.checks.missingGlyphFallbacks,{});
    await page.screenshot({path:path.join(output,label+'-battle.png'),fullPage:true});
    await page.locator('[data-slot="15"] button').click();
    assert.equal(await page.locator('.r04-save-row').count(),11);
    await page.locator('[data-save-slot="10"]').getByRole('button',{name:'저장',exact:true}).click();
    assert.ok(await page.evaluate(key=>localStorage.getItem(key+'-slot-10'),scope));
    const storageContext = url.startsWith('http:') ? await context.newPage() : null;
    if (storageContext) {
      await storageContext.goto(url);
      await storageContext.getByText('개발 도구',{exact:true}).click();
      await storageContext.getByRole('button',{name:'전술 전투 검증',exact:true}).click();
      const loadCommand=storageContext.locator('[data-slot="14"] button');
      await page.getByRole('button',{name:'닫기',exact:true}).click();
      await page.locator('[data-slot="14"] button').click();
      const changed=await page.evaluate(key=>localStorage.getItem(key),scope);
      await loadCommand.click();
      assert.match(await storageContext.locator('.r04-notice').innerText(),/자동|변경/);
      assert.equal((await page.evaluate(key=>localStorage.getItem(key),scope)),changed);
      report.checks.staleSecondTab='PASS';
      await storageContext.close();
      const atStart=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),scope);
      assert.ok(atStart.replay);
      assert.equal(await page.locator('.r04-party').count(),0);
      await page.getByRole('button',{name:'다음 사건',exact:true}).click();
      const afterNext=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),scope);
      assert.ok(afterNext.cursor>atStart.cursor);
      assert.deepEqual(afterNext.battle,atStart.battle);
      await page.reload();
      await page.getByText('개발 도구',{exact:true}).click();
      await page.getByRole('button',{name:'전술 전투 검증',exact:true}).click();
      assert.equal(await page.getByRole('button',{name:'다음 사건',exact:true}).count(),1);
      await page.getByRole('button',{name:'건너뛰기',exact:true}).click();
      const skipped=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),scope);
      assert.equal(skipped.replay,null);
      assert.deepEqual(skipped.battle,afterNext.battle);
      report.checks.cursorResumeAndSkip='PASS';
      await page.locator('[data-slot="15"] button').click();
    }
    await page.screenshot({path:path.join(output,label+'-save.png'),fullPage:true});
    report.checks.saveSlots='PASS';
    if (touch) {
      const client=await context.newCDPSession(page);
      await client.send('Emulation.setPageScaleFactor',{pageScaleFactor:2});
      const zoom=await page.evaluate(()=>({scale:visualViewport.scale,width:visualViewport.width,layoutWidth:innerWidth}));
      assert.equal(zoom.scale,2);
      await page.screenshot({path:path.join(output,label+'-zoom200.png')});
      report.checks.zoom200=zoom;
      await client.detach();
    }
    report.checks.externalRequests=requests.filter(item=>/^https?:/.test(item) && !item.startsWith('http://127.0.0.1:'));
    assert.equal(report.checks.externalRequests.length,0);
    assert.deepEqual(errors,[]);
    assert.deepEqual(failed,[]);
    report.status='PASS';
  } catch(error) {
    report.status='FAIL';
    report.error=error.stack;
    await page.screenshot({path:path.join(output,label+'-failure.png'),fullPage:true}).catch(()=>{});
  } finally {
    report.requestCount=requests.length;
    report.errors=[...errors];report.failed=[...failed];
    await context.close();
  }
  return report;
}
async function main() {
  await fs.mkdir(output,{recursive:true});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser=await chromium.launch({executablePath:process.env.REBOOT04_BROWSER,headless:true});
  const url='http://127.0.0.1:'+server.address().port+'/reboot04.html';
  const offline=pathToFileURL(path.join(root,'FAR_LIGHT_REBOOT_04_DEVELOPMENT.html')).href;
  try {
    const reports={};
    reports.web=await run(browser,'web-desktop',url,{width:1440,height:900},false);
    reports.mobile=await run(browser,'web-mobile',url,{width:320,height:800},true);
    reports.offline=await run(browser,'offline',offline,{width:1080,height:900},false);
    const result={browser:browser.version(),reports,allScenarios:Object.values(reports).every(r=>r.status==='PASS')};
    await fs.writeFile(path.join(output,'BROWSER_VALIDATION.json'),JSON.stringify(result,null,2)+'\n');
    console.log(JSON.stringify(Object.fromEntries(Object.entries(reports).map(([k,r])=>[k,
      {status:r.status,fontRoles:r.checks.fontRoles,missingGlyphFallbacks:r.checks.missingGlyphFallbacks,error:r.error}]))));
    process.exitCode=result.allScenarios?0:1;
  } finally {
    await browser.close();
    server.close();
  }
}
main().catch(err=>{console.error(err);server.close();process.exitCode=1;});
