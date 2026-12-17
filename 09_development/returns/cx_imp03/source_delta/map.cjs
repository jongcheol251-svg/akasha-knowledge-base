const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),url=require('url'),uri=url.pathToFileURL(path.resolve('out/CX-IMP-02.html')).href;
(async()=>{const br=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-sync','--disable-background-networking']});
const ctx=await br.newContext({viewport:{width:1440,height:900}}),p=await ctx.newPage(),o={errors:[],dialogs:[]};
p.on('pageerror',e=>{console.log(e.stack.slice(0,320));o.errors.push(e.stack.slice(0,320))});p.on('dialog',async d=>{o.dialogs.push(d.message());await d.accept('1')});p.setDefaultTimeout(5500)
const log=async()=>console.log((await p.locator('body').innerText()).slice(0,520))
const pause=ms=>p.waitForTimeout(ms),click=async t=>{await p.locator('button:visible').filter({hasText:t}).last().click();await pause(280)};
const state=()=>p.evaluate(async()=>{const r=await CXStore.see('normal',0);const s=await CXStore.unpack(r.body);return {turn:s.battle.turn,revision:s.revision,replay:!!s.replay,selected:s.battle.selected,result:s.result,route:s.route,used:s.lastCost,hp:s.battle.enemies.map(x=>x.hp),cards:s.battle.front.map(x=>x.zones.hand.map(c=>Reboot04Battle.combatRules.cards[c.definitionId].name))}})
try{await p.goto(uri,{timeout:90000});await p.getByText('개발 도구',{exact:true}).click();await click(/3단계 개발 검증/);
await p.getByLabel('탐사 시드').fill('241202');await click(/지도 준비$/);await click(/탐사 진입$/);
for(const i of [143,142])await p.locator('[data-tile="'+i+'"]').click();
await click(/전투 진입$/);await pause(900);(o.states??=[]).push(await state());
await click(/^전환$/);await click(/어검 연격/);await click(/^대상 선택$/);(o.states??=[]).push(await state());await click(/^참0/);await click(/^대상 선택$/);(o.states??=[]).push(await state());
const attack=async r=>{await click(r);await click(/^대상 선택$/);o.states.push(await state())};
await attack(/^장검 공격/);
for(const [i,arr] of [[1,[/^장검 공격/,/^장검 공격/]],[2,[/^번개의 창/,/^볼트,/]], [0,[/^강타/,/^정밀 사격/]]]){
 if((await state()).result)break;
 await p.locator('button:visible').filter({hasText:/^전환$/}).nth(i).click();await pause(400);
 for(let r of arr){if(!(await state()).result)await attack(r)}
}
await click(/탐사 결과 반영/);o.after=await p.evaluate(()=>JSON.parse(localStorage.getItem('akasha-adventure-v1-reboot04-cx-v2-map')));console.log(o.after.minutes,o.after.expedition.used);o.finished=true;
for(const i of [143,160,177])await p.locator('[data-tile="'+i+'"]').click();
await click(/전투 진입$/);await pause(900);o.next=await state();console.log(o.next.route);await click(/^턴 종료$/);await pause(2000);
o.endTurn=await state();console.log(o.endTurn.turn);
await p.reload({timeout:90000});await p.getByText('CX 에이전트 전투',{exact:true}).click();await pause(900);o.restored=await state();o.same=o.restored.revision===o.endTurn.revision&&o.restored.route===o.endTurn.route;console.log(o.same)
}catch(e){console.log(e.message.slice(0,250));console.log((await p.locator("body").innerText()).slice(-430))}finally{fs.writeFileSync("review/map.json",JSON.stringify(o,null,1));console.log(o.dialogs);await br.close()}})()