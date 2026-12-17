'use strict'
const {B,D,T}=require('./en11-driver.cjs')
const fs=require('node:fs'),assert=require('node:assert/strict')
const [out,mode='quick']=process.argv.slice(2)
let seed
const order=['BASE','COMPARE','STRESS','HOLD','TECH_HOLD','GRADE_HOLD','STRESS_HOLD','HISTORICAL_LINK','ALTERNATE']
const ids=Object.keys(EN11.enc).sort((a,b)=>order.indexOf(EN11.enc[a].status)-order.indexOf(EN11.enc[b].status))
function sample(id,axis){
 const {agents=2,powerId='strength',policy='focus',delay=0,operator=false,sync=false,grant=false}=axis
 const record={id,seed,agents,powerId,policy,delay,operator,sync,grant,turn:0,special:0,loss:0,heal:0,firstKO:0,agentKO:0,ap:0,spawn:0,revive:0,choice:0,settle:0,maxBytes:0,plays:0,support:0,replays:0,errors:0}
 let s,seq=0,log=[],last='',initial=0
 function checkpoint(){
  const raw=T.encode(s,B.validateBattle);record.maxBytes=Math.max(record.maxBytes,Buffer.byteLength(raw))
  if(record.maxBytes===Buffer.byteLength(raw)&&record.maxBytes>25000){
    const size=x=>Buffer.byteLength(JSON.stringify(x??null))
    const b=s.battle
    record.parts={total:size(s),log:size(b.log),replay:size(s.replay),enemies:size(b.enemies),front:size(b.front),pending:size(s.pending),rng:size(s.rng),summons:size(b.log.filter(x=>['revived','summoned'].includes(x.at))),definitions:size(JSON.stringify(s).match(/"(?:definitionId|id)":"[^"]+"/g))}
   }
   const restored=T.decode(raw,B.validateBattle);assert.deepEqual(restored,JSON.parse(JSON.stringify(s)));assert.equal(T.encode(restored,B.validateBattle),raw);s=restored
 }
 function update(){
  const b=s.battle
  for(const ev of b.log.filter(e=>e.id>seq)){
   const agent=b.front.some(x=>x.id===ev.target)
   if(ev.at==='hpLost'&&agent)record.loss+=ev.amount
   if(ev.at==='specialKO')record.special=(record.special||0)+ev.amount
   if(ev.at==='healed'&&agent)record.heal+=ev.amount
   if(ev.at==='enemyKilled'&&!record.firstKO)record.firstKO=ev.turn
   if(ev.at==='defeated'&&agent&&!record.agentKO)record.agentKO=ev.turn
   if(ev.mechanic==='spawn')record.spawn++
   if(ev.at==='revived')record.revive++
   if(ev.at==='enemyEffect'||ev.at==='attackHit'||ev.at==='enemyKilled'||ev.at==='retired'||ev.at==='specialKO'||ev.at==='sacrificed'||ev.at==='summoned'||ev.at==='enDamage')log.push(ev)
  }
  seq=b.sequence
  if(s.replay){if(record.replays===0)checkpoint();record.replays++;s=B.advanceReplay(s,true)}
  if(s.pending)checkpoint()
 }
 const cmd=c=>{last=c.type;s=B.dispatch(s,c);update()}
 try{
  s=B.start(seed,{encounterId:id,agents,...(axis.team?{companions:["borden","risha","baekha"].slice(0,agents-1),actualBorden:true,actualRisha:agents>=3,actualBaekha:agents>=4}:{}),rounding:axis.rounding,guardOnly:axis.guardOnly,strength:axis.strength,expanded:true,powerId,operator,sync,...(grant?{canonGrants:[{id:Object.keys(Reboot04RelicDefinitions).find(k=>Reboot04RelicDefinitions[k].code===grant),owner:null}]}:{})})
  initial=s.battle.front.reduce((a,x)=>a+x.hp,0);checkpoint();update()
  if(mode==='quick')for(const x of s.battle.front)x.block=400
  while(!s.result&&s.battle.turn<=(mode==='quick'?7:30)){
   const b=s.battle;record.turn=b.turn
   record.maxLocks=Math.max(record.maxLocks||0,...b.front.map(p=>p.zones.hand.filter(c=>c.definitionId==='cognitive_lock').length))
   record.phase=Math.max(...b.enemies.map(x=>x.enemy.phase||1))
   if(s.pending){record.choice++;cmd({type:'choice',request:s.pending.id,option:s.pending.options[0]});continue}
   if(mode!=='quick'&&b.turn>delay){
    if(operator){
     const z=B.supportInfo(s)
     if(z?.status==='READY'){cmd({type:'support',actorId:z.unit.id,actionId:z.actionId,targetId:z.targets[0]});record.support++}
    }
    for(const member of b.front){
     if(s.result||s.pending)break
     const current=()=>s.battle.front.find(p=>p.id===member.id)
     if(!current().hp||current().captive||current().stunnedTurn===b.turn)continue
     if(s.battle.selected!==member.id)cmd({type:'select',actorId:member.id})
     const special=action=>{cmd({type:'enAction',action,actorId:member.id});record.ap++}
     if(current().energy&&current().oxygen<=3&&s.battle.enemies.some(x=>x.hp&&x.enemy.definitionId==='en11_l_b05'))special('breath')
     if(id==='BC5-Q05'&&policy==='escape')while(!s.result&&current().energy&&s.battle.en11.moves<2)special('run')
     if(s.result)break
     if(current().cover&&current().energy)special('move')
     for(let n=0;n<24&&!s.result&&!s.pending&&current().hp;n++){
      const cards=current().zones.hand.map(c=>B.cardInfo(s,c.id)).filter(c=>c.usable)
      const rank=c=>policy==='guard'?!c.face.attack:policy==='area'?c.face.effects.some(e=>e.to==='allEnemies'):policy==='indirect'?c.face.effects.some(e=>e.damageType==='indirect'||e.key==='burn'):!!c.face.attack
      cards.sort((a,b)=>Number(rank(b))-Number(rank(a)))
      let played=false
      for(const c of cards){
       last=c.instance.definitionId
       const targets=c.targets.slice()
       if(policy==='threat')targets.sort((x,y)=>(s.battle.enemies.find(e=>e.id===x)?.hp||0)-(s.battle.enemies.find(e=>e.id===y)?.hp||0))
       try{s=B.resolveCard(s,c.instance.id,{targetId:targets[0],choiceId:c.choices[0]?.id,quantity:c.quantities?.[0]})}
       catch(e){if(!/선택|표적|대상|부족|필요|지원하지|소모 여부|사용할 수 없/.test(e.message))throw e;record.errors++;continue}
       record.ap+=c.cost;record.plays++;played=true;update();break
      }
      if(!played)break
     }
    }
   }
   if(!s.result&&!s.pending)cmd({type:'endTurn'})
  }
  checkpoint()
  record.flag=!!s.battle.en11.flagUsed;record.locked=s.battle.front.some(p=>p.zones.hand.length===10&&p.zones.hand.every(c=>c.definitionId==='cognitive_lock'));record.net=initial-s.battle.front.reduce((a,x)=>a+x.hp,0)
  record.settle=s.battle.en11.settlement?.count||0
  assert.equal(record.settle,Number(!!s.result))
  record.result=s.result||'TURN_LIMIT'
  record.reason=s.battle.en11.escaped?'escape':''
 }catch(e){record.result='ERROR';record.reason=last+' '+e.stack.split('\n').slice(0,3).join(' ')}
 if(mode==='quick'||axis.save)fs.writeFileSync(out+'/'+id+'.json',JSON.stringify({record,log},null,1))
 return record
}


const rows=[]
for(seed of [241202,241203,241204]){
 for(const agents of [1,2,3,4]){
  for(const id of ['Q-C06','EC5-Q05'])for(const axis of [{},{delay:20},{operator:true,grant:'S17'}])rows.push(sample(id,{agents,...axis}))
  if(agents>1)for(const team of [false,true])for(const axis of [{},{operator:true},{grant:'S17'}])
    rows.push({...sample('BC6-L02',{agents,team,policy:'threat',...axis}),team})
 }
}
fs.writeFileSync(out+'/risks.json',JSON.stringify(rows,null,1))
console.log(rows.length,rows.filter(x=>x.result==='ERROR').length,Math.max(...rows.map(x=>x.maxLocks)),Math.max(...rows.map(x=>x.maxBytes)))
