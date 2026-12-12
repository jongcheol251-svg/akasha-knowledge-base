;(()=>{
'use strict'
const B=Reboot04Battle,T=Reboot04Transaction,P=EN11Portrait
const el=(parent,tag,text,cls)=>{
 const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls
 parent.append(n);return n
}
const button=(par,title,act,cls,disabled=false)=>{
 const x=el(par,'button',title,cls);x.type='button';x.disabled=disabled
 x.onclick=()=>{try{act()}catch(err){message.textContent=err.message}}
 return x
}
const select=(par,title,opts,value)=>{
 const box=el(par,'select');box.setAttribute('aria-label',title)
 for(const [key,label] of Object.entries(opts))box.add(new Option(label,key))
 box.value=value;return box
}
const src=key=>globalThis.EN11Images?.[key]||key
const root=el(document.body,'div');root.id='en11'
const main=el(root,'main'),head=el(main,'header')
el(head,'h1','먼빛의 항로  /  전투 시험실')
el(head,'span','EN–11   ·   DEV','num')
const open=button(document.body,'EN-11 전투',()=>{root.style.display='block';open.style.display='none';render()})
open.id='en11-open';open.style.display='none'
button(head,'기존 개발본',()=>{root.style.display='none';open.style.display='block'})
const bar=el(main,'nav'),labels={}
for(const [id,r] of Object.entries(EN11.enc))labels[id]=id+'  ·  '+EN11.defs[r.ids[0]].name+'  /  '+r.status
const encounter=select(bar,'연구 조우',labels,'BC5-L04')
const size=select(bar,'편성',{'1':'1인','2':'2인','3':'3인','4':'4인'},'2')
const power=select(bar,'능력',{strength:'근력',prism:'광막',ember:'화염',gravity:'중력'},'strength')
const policy=select(bar,'허용량',{floor:'내림',ceil:'올림'},'floor')
const guard=select(bar,'반격',{all:'잔광 포함',block:'일반 방어만'},'all')
button(bar,'전투 시작',start,'gold')
const display=el(main,'div'),message=el(main,'div','', 'line')
message.setAttribute('role','status')
const tools=el(main,'footer')
const speed=select(tools,'연출 속도',{1:'1× 속도',2:'2× 속도',0:'건너뛰기'},'1')
const slots=select(tools,'시험 저장',Object.fromEntries(Array.from({length:11},(_,i)=>[i,i?'수동 '+i:'자동'])),'1')
const key=i=>'far-light.en11.review.v1.'+i
const save=i=>{const raw=T.encode(s,B.validateBattle);localStorage.setItem(key(i),raw);return new TextEncoder().encode(raw).length}
button(tools,'저장',()=>{if(slots.value==='0')throw Error('자동 슬롯입니다');message.textContent=save(slots.value)+' B 저장'})
button(tools,'불러오기',()=>{
 const raw=localStorage.getItem(key(slots.value));if(!raw)throw Error('빈 슬롯입니다')
 s=T.decode(raw,B.validateBattle);if(s.replay)s=B.advanceReplay(s,true)
 pick=null;render();message.textContent='시험 저장 복원 · '+s.battle.en11.encounter
})
el(tools,'small','별도 시험 저장 · 정식 배치 및 보상 없음')
const titles={C11:'망각 · 기본 드로우 −1',C12:'쇠잔 · 시작 피해 4',C13:'무력 · 약화 99',C21:'결박 · 첫 유료 카드 +1',C22:'탕진 · 잔여 AP당 피해 3',C23:'집착 · 손패당 피해 2',C31:'쇠명 · 시작 피해 +5',C32:'금공 · 시작 +2 / 첫 공격 +5',C33:'금술 · 시작 +2 / 첫 비공격 +5'}
const status=u=>Object.entries(u.statuses).map(([k,v])=>({strength:'근력',burn:'화상',weak:'약화',exposed:'무방비',vulnerable:'취약',protection:'보호',thorns:'가시',bleed:'출혈'}[k]||k)+' '+v.stacks).join(' · ')
let s,pick=null,epoch=0,view=[],stamp=new Map()
function start(){
 s=B.start(241202,{encounterId:encounter.value,agents:+size.value,expanded:true,powerId:power.value,rounding:policy.value,guardOnly:guard.value==='block'})
 pick=null;stamp.clear();render();message.textContent='시드 241202 · 카드를 고른 뒤 대상을 선택하세요.'
}
function commit(next){
 const prev=s.battle.sequence
 s=next.replay?B.advanceReplay(next,true):next
 pick=null;const ev=s.battle.log.filter(e=>e.id>prev)
 render(ev)
 message.textContent=s.result?'시험 종료':s.pending?'필수 선택을 완료하세요.':'행동 확정 · '+s.battle.en11.encounter+' / '+s.revision
 try{save(0)}catch{message.textContent+=' · 자동 저장 실패'}
}
const cmd=(type,extra={})=>commit(B.dispatch(s,{type,revision:s.revision,...extra}))
function play(c,targetId,choiceId,quantity){
 commit(B.resolveCard(s,c.instance.id,{targetId,choiceId,quantity,revision:s.revision}))
}
function render(events=[]){
 const ticket=++epoch,b=s.battle,q=b.en11,actor=b.front.find(x=>x.id===b.selected)
 display.replaceChildren();display.style.cssText='display:grid;gap:12px';view=[]
 const strip=el(display,'section')
 el(strip,'span','TURN  '+String(b.turn).padStart(2,'0'),'num')
 el(strip,'span',q.encounter+'   /   '+({L:'루아나',H:'헤이븐리지',Q:'칭허'})[EN11.enc[q.encounter].ids[0][0]]+'  ·  '+EN11.enc[q.encounter].status,'line')
 if(q.encounter==='BC5-Q05')el(strip,'span','거리  '+q.distance+' / 24','num')
 if(Object.keys(q.curses).length)el(strip,'small',Object.entries(q.curses).map(([k,v])=>titles[k].split(' ·')[0]+' ×'+v).join(' / '))
 if(s.result)el(strip,'b',q.escaped?'탈출 성공':s.result==='win'?'전투 승리':'전투 패배','notice')
 const board=el(display,'section',null,'board')
 const list=q.order?q.order.map(id=>b.enemies.find(x=>x.id===id)):b.enemies
 const zones=b.enemies.filter(x=>P.plan(x).startsWith('H-B02/'))
 for(const u of list){
  const e=u.enemy,hidden=e.hidden,zone=zones.includes(u)
  if(!e.life||e.retired)continue
  const plan=P.plan(u),def=EN11.defs[plan],intent=hidden?null:B.enemyIntent(s,u)
  const can=pick?.mode==='ENEMY'&&pick.targets.includes(u.id)
  const box=button(board,null,()=>{if(can)play(pick,u.id);else message.textContent=hidden?'안개 속의 형상':def.name+' · '+(status(u)||'상태 효과 없음')},'foe '+(hidden?'normal':def.tier)+(can?' on':''))
  const damage=intent?.effects.filter(x=>x.kind==='damage').map(x=>x.amount+(x.hits>1?'×'+x.hits:'')).join(' + ')
  const note=hidden?'미식별':e.critical?'최후 방출 준비':!u.hp?'전투 불능':intent?.stunned?'기절':damage?'공격 '+damage+(intent.scope==='all'?' · 전체':' → '+(b.front.findIndex(x=>x.id===intent.targetId)+1)+'번'):({guard:'방어',capture:'감금',assemble:'생산',service:'정비',ward:'개전 방호',sow:'파종',wait:'대기',charge:'돌진',sweep:'휩쓸기',cross:'가로지르기',rest:'회복',cast:'수막',absorb:'흡수',command:'지휘',alarm:'경보',deploy:'덮개 배치',dormant:'수면',reconstruct:'회복',overload:'과부하'}[intent?.action]||intent?.action||'')
  el(box,'span',note,'intent')
  if(!zone){
   const img=el(box,'img');img.alt='';const base=P.frame(b,u)
   const hit=events.some(x=>x.at==='hpLost'&&x.target===u.id&&['attack','indirect'].includes(x.damageType))
   const action=events.find(x=>x.source===u.id&&x.mechanic==='action')
   const temp=hit?'HIT':action?P.action(u,action):null
   const k=+speed.value
   img.src=src(!hidden&&temp&&k?P.frame(b,u,temp):base)
   if(!hidden&&temp&&k){
    if(hit&&P.frame(b,u,temp)===base)img.animate([{filter:'brightness(1.9)'},{filter:'brightness(1)'}],120/k)
    const now=performance.now(),first=stamp.get(u.id)
    if(hit&&(!first||now-first>300/k))stamp.set(u.id,now)
    const ms=hit?Math.min(120/k,Math.max(0,stamp.get(u.id)+300/k-now)):360/k
    setTimeout(()=>{if(epoch===ticket)img.src=src(base)},ms)
   }
   if(!hidden&&k&&P.frame(b,u,'BLINK')!==base)view.push({img,base,blink:P.frame(b,u,'BLINK')})
  }else el(box,'span','구역 '+'ABC'[e.slot-1],'num')
  el(box,'b',hidden?'안개 속의 형상':def.name)
  const line=el(box,'span',null,'meter');el(line,'i').style.width=(hidden?100:100*u.hp/u.maxHp)+'%'
  el(box,'small',hidden?'HP  ? / ?':'HP '+u.hp+' / '+u.maxHp+'  ◇ '+u.block)
  if(!hidden){
   const extra=[status(u),e.percent?'한도 '+e.percent+'% · 사용 '+e.used:'',e.storage!=null?'저장 '+e.storage:'',e.liveResistance==='attack'?'공격 내성':e.liveResistance?'간접 내성':'',e.shelter?'피난':'',e.mantle?'방호막':'',e.assault?'공세막':'',e.window?'집중 붕괴':'',e.ward?'역장 '+e.ward:'',e.stock?'판 '+e.stock:'',q.lead===u.id?'선봉':q.follower===u.id?'후속':'',e.prisoner&&intent?.action==='capture'?'감금 예고 '+(b.front.findIndex(x=>x.id===e.prisoner)+1)+'번':'',e.rage?'광란 '+e.rage:'',e.power?'전력 '+e.power:'',e.pressure?'압력 '+e.pressure:'',e.charge?'축압 '+e.charge:'',e.link?'연결':'',e.service?.turn===b.turn?'정비':''].filter(Boolean)
   if(extra.length)el(box,'small',extra.join(' · '))
  }
 }
 const team=el(display,'section')
 b.front.forEach((a,i)=>{
  const label=button(team,null,()=>pick?.mode==='ALLY'?play(pick,a.id):cmd('select',{actorId:a.id}),'agent'+(a===actor?' on':''),!!s.result||!!s.pending||!a.hp||!!a.captive)
  const img=el(label,'img');img.alt='';img.src=Reboot04BattleData.assets.protagonists[['human','elf','drake','beastfolk'][i]].src
  el(label,'b',(i+1)+'번  '+(a.captive?'감금':a.hp?'AP '+a.energy:'KO')+(a.cover?' · 엄폐':''))
  el(label,'small','HP '+a.hp+'/'+a.maxHp+'  ◇ '+a.block+(a.oxygen!=null?' · 호흡 '+a.oxygen+(a.exempt?' 면제':''):'')+' '+status(a))
 })
 if(s.result){button(team,'다시 시작',start,'gold');return}
 if(s.pending){
  const tray=el(display,'section',null,'notice');el(tray,'strong','필수 선택')
  for(const option of s.pending.options)button(tray,titles[option]||option,()=>cmd('choice',{request:s.pending.id,option}))
  return
 }
 const laws=b.enemies.find(x=>x.enemy.law)?.enemy.law
 if(laws)for(const [key,v] of Object.entries(laws))el(display,'small',(b.front.findIndex(x=>x.id===key)+1)+'번 규약 · '+v.kind+' / 위반 '+v.violations)
 const row=el(display,'section')
 const action=(label,key,off)=>button(row,label+' · 1 AP',()=>cmd('enAction',{action:key,actorId:actor.id}),'',off||!actor.energy)
 if(actor.oxygen!=null){
  action('숨 고르기','breath',actor.commandTurn===b.turn)
  const tide=b.enemies.find(x=>P.plan(x)==='L-B05').intent
  const drain=actor.exempt?0:(b.turn>16?[2,3,4]:b.turn>8?[2,2,3]:[1,2,3])[tide]
  el(row,'span','호흡 −'+drain+(drain>=actor.oxygen?' · 고갈 KO':'')+(actor.nextExempt?' · 다음 면제':''),'intent')
 }
 if(EN11.enc[q.encounter].ids.includes('L-B01'))action('구역 이동','move',actor.commandTurn===b.turn)
 if(q.encounter==='BC5-Q05')action('퇴로 확보','run',q.moves>=2)
 el(row,'span',pick?pick.name+' · 대상 선택':'손패 '+actor.zones.hand.length+'   /   뽑을 더미 '+actor.zones.draw.length+'   /   버림 '+actor.zones.discard.length,'line')
 if(pick)button(row,'취소',()=>{pick=null;render()})
 button(row,'턴 종료',()=>cmd('endTurn'),'gold')
 if(pick?.mode==='CARD')for(const c of pick.choices)button(row,B.definitionName(c.definitionId),()=>play(pick,undefined,c.id))
 const cards=el(display,'section')
 for(const c of actor.zones.hand){
  const info=B.cardInfo(s,c.id)
  const card=button(cards,null,()=>{
   if(info.mode==='AUTO')play(info,undefined,undefined,info.quantities?.[0])
   else {pick=info;render();message.textContent='대상 선택 · Esc 취소'}
  },'card'+(pick?.instance.id===c.id?' on':''),!info.usable)
  el(card,'b',info.cost+'  /  '+info.name);el(card,'span',info.face.text||info.reason||'')
 }
}
setInterval(()=>{
 if(!view.length||!+speed.value)return
 const t=epoch
 for(const x of view){x.img.src=src(x.blink);setTimeout(()=>{if(t===epoch)x.img.src=src(x.base)},90/+speed.value)}
},4200)
root.addEventListener('keydown',e=>{if(e.key==='Escape'){pick=null;render()}})
start()
})()

