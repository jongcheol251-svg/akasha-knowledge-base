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

async function run(browser,label,url,viewport,touch){
  const context=await browser.newContext({viewport,hasTouch:touch,isMobile:touch});
  const page=await context.newPage();
  page.setDefaultTimeout(8500);
  const errors=[],requests=[],bad=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
  page.on('response',response=>{if(response.status()>=400)bad.push(response.url());});
  page.on('request',request=>requests.push(request.url()));
  await page.route(/^https?:\/\//,route=>route.request().url().startsWith('http://127.0.0.1:')?route.continue():route.abort());
  const result={status:'FAIL',viewport,touch,seed:241202,checks:{},errors,bad};
  const scope='akasha-far-light-reboot04-dev-v1';
  const shot=key=>page.screenshot({path:path.join(output,label+'-'+key+'.png'),fullPage:true});
  const card=id=>page.locator('[data-card="'+id+'"]');
  const unit=id=>page.locator('[data-unit="'+id+'"]');
  const slot=n=>page.locator('[data-slot="'+n+'"] button');
  const read=()=>page.evaluate(key=>{
    const raw=localStorage.getItem(key);
    return raw?Reboot04Transaction.decode(raw,Reboot04Battle.validateBattle):null;
  },scope);
  const raw=()=>page.evaluate(key=>localStorage.getItem(key),scope);
  const inspect=page.locator('#r04-analysis');
  async function mount(){
    await page.getByText('개발 도구',{exact:true}).click();
    await page.getByRole('button',{name:'전술 전투 검증',exact:true}).click();
    await page.locator('.r04-battle').waitFor();
  }
  async function setup(agents,operator,multiple){
    await slot(15).click();
    await page.getByLabel('에이전트 수',{exact:true}).selectOption(String(agents));
    await page.getByLabel('오퍼레이터 루이',{exact:true}).setChecked(operator);
    await page.getByLabel('복수 적',{exact:true}).setChecked(multiple);
    await page.getByRole('button',{name:'검증 편성 시작',exact:true}).click();
  }
  async function reset(){
    await slot(15).click();
    await page.getByRole('button',{name:'새 전투',exact:true}).click();
  }
  async function bounds(){
    return page.evaluate(()=>{
      const box=selector=>{
        const rect=document.querySelector(selector).getBoundingClientRect();
        return {x:rect.x,y:rect.y,w:rect.width,h:rect.height,right:rect.right,bottom:rect.bottom};
      };
      return {enemy:box('.r04-enemies'),row:box('.r04-enemy-row'),party:box('.r04-party'),operator:box('.r04-operator'),
        portrait:box('.r04-enemy-portrait'),hand:box('.r04-hand'),analysis:box('.r04-analysis'),log:box('.r04-log'),
        viewport:innerWidth,total:document.documentElement.scrollWidth};
    });
  }
  const center=b=>({x:b.x+b.width/2,y:b.y+b.height/2});
  async function drag(cardLocator, steps, release, evidence=false){
    await cardLocator.scrollIntoViewIfNeeded();
    const source=center(await cardLocator.boundingBox());

    const cdp=touch?await context.newCDPSession(page):null;
    if(cdp)await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[source]});
    else{await page.mouse.move(source.x,source.y);await page.mouse.down();}
    async function move(point){
      if(cdp)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[point]});
      else await page.mouse.move(point.x,point.y,{steps:6});
    }
    const beforeGeometry=evidence?await bounds():null;
    // Cross the threshold over the card first so the unhovered eligible set is observable.
    await move({x:source.x+14,y:source.y});
    if(evidence){
      assert.ok(await page.locator('[data-drop=valid]').count()>=2);
      assert.equal(await page.locator('[data-hover=true]').count(),0);
      await shot('drag-eligible');
    }
    for(let i=0;i<steps.length;i++){
      const point=center(await steps[i].boundingBox());
      await move(point);
      if(evidence){
        assert.equal(await steps[i].getAttribute('data-hover'),'true');
        assert.match(await inspect.innerText(),/실제 효과 대상은 자동/);
        const after=await bounds();
        assert.equal(after.analysis.h,beforeGeometry.analysis.h);
        assert.equal(after.party.h,beforeGeometry.party.h);
        await shot('drag-hover-'+i);
      }
    }
    if(release==='escape'){
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('[data-drop=valid]').count(),0);
    }
    if(release==='cancel'&&cdp)await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
    else if(cdp)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    else await page.mouse.up();
    if(cdp)await cdp.detach();
  }
  try{
    page.on('dialog',async prompt=>{if(prompt.type()==='confirm')await prompt.accept();});
    await page.goto(url,{waitUntil:'load',timeout:65000});await mount();
    await page.evaluate(()=>localStorage.setItem('akasha-adventure-v1-formal','synthetic protected legacy'));
    assert.equal(await page.locator('.r04-slot').count(),15);
    assert.equal(await page.locator('.r04-party-grid > *').count(),4);
    assert.equal(await page.locator('.r04-operator').getAttribute('data-status'),'OFFLINE');
    assert.equal(await page.locator('.r04-neutral-drop').count(),0);
    let g=await bounds();
    assert.ok(g.enemy.bottom<=g.party.y && Math.abs(g.portrait.w-g.portrait.h)<1 && g.portrait.w>0 && g.total<=g.viewport);
    assert.equal(await page.locator('.r04-enemy-portrait').getAttribute('data-source-width'),'1024');
    assert.ok(touch?g.party.bottom<=g.operator.y:g.party.right<=g.operator.x);
    if(!touch)assert.ok(g.hand.right<=g.analysis.x);
    result.checks.layout=g;
    await shot('layout');

    const noWrites=await raw();
    const strike=card('common_precision_shot');
    if(!touch){
      await strike.hover();assert.match(await inspect.innerText(),/피해 6/);
      assert.equal(await raw(),noWrites);
      await strike.focus();
    }
    await (touch?strike.tap():strike.click());
    await inspect.locator('.r04-card-effect').waitFor();
    assert.match(await inspect.innerText(),/정밀 사격/);
    assert.equal(await raw(),noWrites);
    if(touch){
      assert.equal(await page.locator('.r04-hand').isVisible(),false);
      assert.equal(await page.locator('.r04-enemies').isVisible(),true);
      await shot('hand-analysis');
    }
    await inspect.getByRole('button',{name:touch?'손패로 돌아가기':'취소',exact:true}).click();
    assert.equal(await raw(),noWrites);
    await strike.click();
    await unit('enemy-1').getByRole('button',{name:/대상 선택/}).click();
    assert.equal((await read()).battle.enemies[0].hp,18);
    assert.equal((await read()).battle.front[0].energy,2);
    result.checks.lookupAndManual='PASS';

    const focus=card('common_focus');
    const before=await raw();
    await focus.dblclick();
    assert.equal(await raw(),before);
    await inspect.getByRole('button',{name:'사용',exact:true}).click();
    const clickState=await read();
    assert.equal(clickState.battle.front[0].energy,2);
    result.checks.explicitOne='PASS';
    await page.locator('.r04-log-pop summary').click();
    const logCount=await page.locator('.r04-log-pop li').count();
    assert.ok(logCount>4);
    await shot('full-log');
    await page.locator('.r04-log-pop summary').click();

    await reset();
    await strike.click();
    await unit('enemy-1').getByRole('button',{name:/대상 선택/}).click();
    await drag(focus,[unit('probe-agent-1'),unit('probe-agent-2'),unit('enemy-1')],'commit',!touch);
    assert.deepEqual(await read(),clickState);
    await reset();
    await strike.click();
    await unit('enemy-1').getByRole('button',{name:/대상 선택/}).click();
    await drag(focus,[unit('probe-agent-2')],'commit');
    assert.deepEqual(await read(),clickState);
    result.checks.automaticDropEquivalence='PASS';

    await reset();
    const initial=await raw();
    await drag(strike,[unit('probe-agent-2')],'commit');
    assert.equal(await raw(),initial);
    await drag(strike,[unit('enemy-1')],touch?'cancel':'escape');
    assert.equal(await raw(),initial);
    assert.equal(await page.locator('[data-drop=valid]').count(),0);
    await drag(strike,[unit('enemy-1')],'commit');
    assert.equal((await read()).battle.enemies[0].hp,18);
    const ally=card('common_cover_ally');
    await drag(ally,[unit('probe-agent-2')],'commit');
    assert.equal((await read()).battle.front[1].block,7);
    const heavy=card('common_heavy_strike');
    await heavy.click();
    assert.match(await inspect.innerText(),/순발력 부족/);
    assert.equal(await heavy.isEnabled(),true);
    result.checks.invalidAndManualDrag='PASS';
    result.checks.unusableLookup='PASS';
    await inspect.getByRole('button',{name:touch?'손패로 돌아가기':'취소',exact:true}).click();
    await shot('single-target');

    for(const count of [1,3,4]){
      await setup(count,true,true);
      const placed=await bounds();
      assert.equal(await page.locator('.r04-agent[data-unit]').count(),count);
      assert.equal(await page.locator('.r04-enemy[data-unit]').count(),2);
      assert.ok(touch?placed.party.bottom<=placed.operator.y:placed.party.right<=placed.operator.x);
    }
    assert.equal(await page.locator('.r04-operator').getAttribute('data-status'),'READY');
    const supportBefore=await raw();
    await slot(13).click();await page.getByRole('button',{name:'지원 취소',exact:true}).click();
    assert.equal(await raw(),supportBefore);
    await slot(13).click();
    await unit('probe-agent-1').getByRole('button',{name:/대상 선택/}).click();
    const supported=await read();
    assert.equal(supported.battle.front[0].energy,5);
    assert.equal(supported.battle.rear[0].actionState['louis-active'].uses,1);
    assert.equal(await page.locator('.r04-operator').getAttribute('data-status'),'COOLDOWN');
    assert.ok(supported.communications.entries[0].text);
    assert.equal(await page.locator('.r04-operation-copy p').innerText(),supported.communications.entries[0].text);
    await shot('operator-support');
    result.checks.operator='PASS';

    await reset();
    await slot(14).click();
    const replay=await read();
    assert.ok(replay.replay);
    await page.getByRole('button',{name:'다음 사건',exact:true}).click();
    const advanced=await read();
    assert.ok(advanced.cursor>replay.cursor);
    await page.reload();await mount();
    await page.getByRole('button',{name:'건너뛰기',exact:true}).click();
    const skipped=await read();
    assert.deepEqual(skipped.battle,advanced.battle);assert.deepEqual(skipped.rng,advanced.rng);
    assert.equal(skipped.replay,null);
    await slot(15).click();
    assert.equal(await page.locator('.r04-save-row').count(),11);
    await page.locator('[data-save-slot="10"]').getByRole('button',{name:'저장',exact:true}).click();
    assert.ok(await page.evaluate(key=>localStorage.getItem(key+'-slot-10'),scope));
    await page.getByRole('button',{name:'닫기',exact:true}).click();
    assert.equal(await page.evaluate(()=>localStorage.getItem('akasha-adventure-v1-formal')),'synthetic protected legacy');
    if(url.startsWith('http:')){
      const other=await context.newPage();
      await other.goto(url);
      await other.getByText('개발 도구',{exact:true}).click();
      await other.getByRole('button',{name:'전술 전투 검증',exact:true}).click();
      await slot(14).click();
      const latest=await raw();
      await other.locator('[data-slot="14"] button').click();
      assert.match(await other.locator('.r04-notice').innerText(),/변경/);
      assert.equal(await raw(),latest);
      await other.close();
      await page.getByRole('button',{name:'건너뛰기',exact:true}).click();
      result.checks.staleTab='PASS';
    }
    result.checks.saveAndReplay='PASS';

    result.checks.fonts=await typography(page);
    const wanted={a:['Chakra Petch','400'],b:['Chakra Petch','700'],c:['IBM Plex Sans KR','400'],d:['IBM Plex Sans KR','600'],
      e:['D2Coding','400'],f:['Noto Serif KR','500'],g:['Noto Serif KR','600']};
    const fold=value=>value.toLowerCase().replace(/[\s-]/g,'');
    for(const [key,[name,weight]] of Object.entries(wanted)){
      const observation=result.checks.fonts[key];
      assert.equal(observation.css.weight,weight);
      assert.ok(observation.fonts.some(font=>font.isCustomFont&&[font.familyName,font.postScriptName].some(s=>fold(s).includes(fold(name)))));
      assert.ok(observation.fonts.every(font=>font.isCustomFont));
    }
    result.checks.typography=await page.evaluate(()=>{
      const root=document.documentElement;
      const nodes=[...document.querySelectorAll('.r04-card button,.r04-agent .r04-name,.r04-enemy .r04-name')];
      const glyphs=nodes.map(el=>({text:el.textContent,width:el.clientWidth,scroll:el.scrollWidth,height:el.clientHeight,scrollHeight:el.scrollHeight}));
      const fonts=performance.getEntriesByType('resource').filter(e=>e.name.includes('.ttf')).map(e=>({url:e.name,ms:e.duration,bytes:e.decodedBodySize}));
      return {width:root.scrollWidth,layout:innerWidth,glyphs,fonts};
    });
    assert.equal(result.checks.typography.width,result.checks.typography.layout);
    assert.ok(result.checks.typography.glyphs.every(r=>r.scroll<=r.width+1&&r.scrollHeight<=r.height+1));
    if(touch){
      const cd=await context.newCDPSession(page);await cd.send('Emulation.setPageScaleFactor',{pageScaleFactor:2});
      const scale=await page.evaluate(()=>visualViewport.scale);assert.equal(scale,2);
      await page.screenshot({path:path.join(output,label+'-zoom200.png')});await cd.detach();
      result.checks.zoom200=scale;
    }
    result.checks.external=requests.filter(url=>/^https?:/.test(url)&&!url.startsWith('http://127.0.0.1:'));
    assert.deepEqual(result.checks.external,[]);
    assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
    result.status='PASS';
  }catch(error){
    result.error=error.stack;
    await shot('failure').catch(()=>{});
  }finally{
    result.requests=requests.length;
    await context.close();
  }
  return result;
}
async function main(){
  await fs.mkdir(output,{recursive:true});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser=await chromium.launch({executablePath:process.env.REBOOT04_BROWSER,headless:true});
  const url='http://127.0.0.1:'+server.address().port+'/reboot04.html';
  const offline=pathToFileURL(path.join(root,'FAR_LIGHT_REBOOT_04_DEVELOPMENT.html')).href;
  try{
    const reports={};
    reports.web=await run(browser,'web-desktop',url,{width:1440,height:1050},false);
    reports.mobile=await run(browser,'web-mobile',url,{width:320,height:1050},true);
    reports.offline=await run(browser,'offline',offline,{width:1152,height:1024},false);
    const allScenarios=Object.values(reports).every(r=>r.status==='PASS');
    await fs.writeFile(path.join(output,'FB_BROWSER_RESULTS.json'),JSON.stringify({browser:browser.version(),reports,allScenarios},null,2)+'\n');
    console.log(JSON.stringify(Object.fromEntries(Object.entries(reports).map(([k,r])=>[k,{status:r.status,checks:Object.keys(r.checks),error:r.error}]))));
    process.exitCode=allScenarios?0:1;
  }finally{await browser.close();server.close();}
}
main().catch(error=>{console.error(error);server.close();process.exitCode=1;});
