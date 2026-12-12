'use strict'
const {test}=require('node:test'),assert=require('node:assert/strict')
const {B,T,D}=require('./en11-driver.cjs')
require('../dist/js/en11-portraits.js')
const start=(encounterId,opts={})=>B.start(241202,{encounterId,agents:2,expanded:true,...opts})
const reload=s=>T.decode(T.encode(s,B.validateBattle),B.validateBattle)
const turn=s=>B.advanceReplay(B.dispatch(s,{type:'endTurn'}),true)
const special=(s,action)=>B.dispatch(s,{type:'enAction',actorId:s.battle.selected,action})
const unit=(s,i=0)=>s.battle.enemies[i],me=s=>s.battle.front[0]
function play(s,i=0,id='common_heavy_strike'){
 const p=s.battle.front.find(x=>x.id===s.battle.selected),slot=p.zones.hand[0]
 p.energy=12;Object.assign(slot,{definitionId:id,version:'base'})
 return B.resolveCard(reload(s),slot.id,{targetId:unit(s,i).id})
}
function safe(s){for(const p of s.battle.front)if(p.hp)p.block=120;return s}
const effects=(s,key)=>s.battle.log.filter(x=>x.mechanic===key)
const burn=u=>u.statuses.burn={stacks:6,duration:null,source:null,owner:null,origin:'test',born:1,applicationEvent:1}
test('EN11 registry 35 + 31, 83 layouts, 318 states',()=>{
 assert.equal(Object.keys(D.original.units).length,35)
 assert.equal(Object.keys(D.lab.units).length,66)
 assert.equal(Object.keys(EN11.enc).length,83)
 assert.equal(new Set(EN11.files).size,318)
 assert.equal(D.lab.units.steel_diver.name,'평지 제작자')
 assert.equal(EN11.defs['H-B02'].en,'Flatland Maker')
})
for(const [plan,def] of Object.entries(EN11.defs)){
 test('EN11 layout, intent, first turn and restore '+plan,()=>{
  const par=plan.split('/')[0],id=Object.keys(EN11.enc).find(k=>EN11.enc[k].ids.includes(par))
  const state=start(id),b=state.battle,u=b.enemies.find(x=>x.enemy.definitionId===def.id)
  assert.ok(u);assert.equal(u.maxHp,def.hp)
  if(u.hp){assert.ok(B.enemyIntent(state,u));if(!plan.startsWith('H-B02/'))assert.ok(EN11.files.includes(EN11Portrait.frame(b,u)))}
  const a=turn(state),copy=turn(reload(state))
  assert.deepEqual(copy,a)
  assert.deepEqual(reload(a),a)
 })
}
for(const [block,glow,guardOnly,damage] of [[0,0,false,0],[10,0,false,0],[11,0,false,3],[0,11,true,0],[0,11,false,3],[6,5,false,3],[6,5,true,0],[11,0,true,3]]){
 test('EN11 M02 '+[block,glow,guardOnly].join('/'),()=>{
  const s=start('BC6-H02',{guardOnly});unit(s).block=block;unit(s).defense.glow=glow
  const v=play(s);assert.equal(me(s).hp-me(v).hp,damage)
  assert.equal(effects(v,'diver-counter').length,Number(!!damage))
  assert.equal(unit(s).hp-unit(v).hp,Math.max(0,11-block-glow))
 })
}
test('EN11 M02 destroyed, nonrecursive and no reverse counter',()=>{
 let s=start('BC6-H02');unit(s,2).hp=6;s=play(s,2)
 unit(s).block=20;s=play(s);assert.equal(effects(s,'diver-counter').length,0)
 const v=turn(safe(start('BC6-H02')));assert.equal(effects(v,'diver-counter').length,0)
})
test('EN11 M02 indirect does not trigger counter',()=>{
 let s=start('BC6-H02');burn(unit(s));unit(s).block=100
 s=turn(safe(s));assert.ok(unit(s).hp<150);assert.equal(effects(s,'diver-counter').length,0)
})
for(const rounding of ['floor','ceil'])test('EN11 VX06 cap '+rounding,()=>{
 let s=start('EC5-H04',{rounding}),n=rounding==='ceil'?8:7
 s=play(s);assert.equal(unit(s).hp,75-n)
 assert.equal(s.battle.log.find(x=>x.at==='attackHit').capBlocked,15-n)
 s=play(s);assert.equal(unit(s).hp,75-n)
 unit(s).hp+=3;s=play(s);assert.equal(unit(s).hp,78-n)
 assert.equal(unit(s).enemy.percent,10)
 s=turn(safe(reload(s)));assert.equal(unit(s).enemy.percent,20)
 assert.equal(unit(reload(s)).statuses.strength.stacks,1)
 assert.equal(effects(s,'expand').length,1)
})
test('EN11 VX06 indirect shares cap and cannot trigger twice',()=>{
 let s=play(start('EC5-H04'));burn(unit(s));s=turn(safe(s))
 assert.equal(unit(s).hp,68);assert.equal(effects(s,'expand').length,1)
})
test('EN11 VX12 burning sacrifice bypasses enemyKilled, wildfire, S17 and Louis',()=>{
 let s=start('BC6-L01',{powerId:'ember',operator:true,canonGrants:[{id:'fl_relic_r2_s17',owner:null}]})
 s=turn(safe(turn(safe(s))));burn(unit(s,1));me(s).heat.wildfire=5000
 s=turn(safe(reload(s)))
 assert.equal(unit(s,1).hp,0);assert.equal(effects(s,'absorb').length,1)
 assert.equal(s.battle.log.filter(x=>x.at==='sacrificed').length,1)
 assert.equal(s.battle.log.filter(x=>x.at==='enemyKilled'||['burn-wildfire','passive:louis-deconstruction','relic:S17'].includes(x.origin)).length,0)
})
test('EN11 VX12 real card kill with S17 and Louis, final settlement once',()=>{
 let s=start('L-C02',{operator:true,canonGrants:[{id:'fl_relic_r2_s17',owner:null}]})
 me(s).hp-=10;unit(s).hp=4;s=play(s);assert.equal(me(s).hp,34)
 assert.ok(s.battle.log.some(x=>x.origin==='passive:louis-deconstruction'))
 unit(s,1).hp=4;s=play(s,1);assert.equal(s.result,'win')
 assert.equal(s.battle.log.filter(x=>x.origin==='relic:S17'&&x.at==='healed').length,1)
 assert.equal(reload(s).battle.en11.settlement.count,1)
 assert.throws(()=>turn(s))
})
test('EN11 VX01 V04 consecutive exemption, rejection separate from end',()=>{
 let s=start('BC5-L04');me(s).energy=0;assert.throws(()=>special(s,'breath'))
 for(const n of [7,5,2]){s=turn(safe(s));assert.equal(me(s).oxygen,n)}
 for(const n of [4,7]){s=special(s,'breath');assert.throws(()=>special(s,'breath'));s=turn(safe(reload(s)));assert.equal(me(s).oxygen,n)}
 assert.equal(s.battle.front[1].hp,0);assert.equal(me(turn(safe(s))).oxygen,7)
 s=special(start('BC5-L04'),'breath');assert.equal(me(turn(safe(s))).oxygen,7)
})
test('EN11 VX02 captive lock, jail KO and solo fallback',()=>{
 let s=turn(start('BC5-Q03'));assert.ok(me(s).captive);assert.equal(me(s).energy,0)
 assert.ok(me(s).hp);unit(s,1).hp=5;s=play(s,1);assert.ok(!me(s).captive);assert.equal(me(s).energy,0)
 const solo=turn(start('BC5-Q03',{agents:1}));assert.ok(!me(solo).captive);assert.equal(unit(solo,1).hp,0)
})
test('EN11 VX03 escape and boss kill same reward key, no synthetic KO',()=>{
 const s=start('BC5-Q05');s.battle.en11.distance=21
 const a=special(s,'run');unit(s).hp=1;const b=play(s)
 assert.equal(a.result,'win');assert.equal(b.result,'win')
 assert.equal(a.battle.en11.settlement.baseReward,b.battle.en11.settlement.baseReward)
 assert.ok(unit(a).hp>0);assert.ok(!a.battle.log.some(x=>x.at==='enemyKilled'))
})
test('EN11 VX04 mandatory choice restore and duplicate rejection',()=>{
 let s=turn(start('BC5-Q01'));assert.deepEqual(s.pending.options,['C11','C12','C13'])
 const c={type:'choice',request:s.pending.id,option:'C11'}
 assert.throws(()=>turn(s));s=B.dispatch(reload(s),c);assert.throws(()=>B.dispatch(s,c))
 assert.equal(me(s).zones.hand.length,4)
 for(let i=0;i<3;i++)s=turn(safe(s))
 assert.deepEqual(s.pending.options,['C21','C22','C23'])
})
test('EN11 VX05 maintenance replaces action without consuming slot',()=>{
 let s=turn(start('EC5-H03'));unit(s,1).hp-=18
 s=turn(safe(reload(s)));assert.equal(unit(s,1).hp,44);assert.equal(unit(s,1).intent,1)
 assert.equal(unit(s,2).intent,2);assert.equal(effects(s,'service').length,1)
})
test('EN11 VX08 refuge excludes only protected single target',()=>{
 let s=start('L-C05');assert.ok(unit(s).enemy.shelter)
 assert.throws(()=>play(s));unit(s,1).hp=3;s=play(s,1);s=play(s);assert.ok(unit(s).hp<34)
})
test('EN11 VX09 full production consumes three without kill',()=>{
 let s=start('BC5-H01')
 for(const count of [1,2,3,0,1]){
  s=turn(safe(s));assert.equal(s.battle.enemies.slice(1).filter(x=>x.hp).length,count)
 }
 assert.equal(s.battle.log.filter(x=>x.reason==='sacrifice').length,3)
 assert.ok(!s.battle.log.some(x=>x.at==='enemyKilled'))
})
test('EN11 VX11 mask permutation and reveal',()=>{
 let s=start('BC5-Q06');assert.deepEqual(reload(s).battle.en11.order,s.battle.en11.order)
 for(const x of s.battle.enemies.filter(x=>x.hp))assert.equal(EN11Portrait.frame(s.battle,x,'HIT'),'en11/Q-B04_MASKED.png')
 s=play(s);assert.ok(s.battle.enemies.filter(x=>x.hp).every(x=>!x.enemy.hidden))
})
test('EN11 VX13 alternating slots never imply prior effects',()=>{
 const s=start('ED4-Q-02');assert.deepEqual(s.battle.enemies.map(x=>x.intent),[0,1,2,0])
 assert.ok(s.battle.enemies.every(x=>!x.statuses.thorns))
})
test('EN11 portrait persistent variants and all 8 independent part masks',()=>{
 const s=start('BC6-H02')
 for(let i=0;i<8;i++){
  const a=structuredClone(s);let key=''
  for(let n=0;n<3;n++)if(i&(1<<n)){unit(a,n+1).hp=0;key+='ABC'[n]}
  assert.equal(EN11Portrait.frame(a.battle,unit(a)),'en11/H-B02_'+(!i?'BASE':key.length===1?'ZONE_'+key+'_DOWN':key)+'.png')
 }
 const x=start('EC4-L-01');unit(x).enemy.storage=0
 assert.equal(EN11Portrait.frame(x.battle,unit(x),'HIT'),'en11/L-N09_STORE0HIT.png')
})
test('EN11 VX07 command order and guard-only qualification',()=>{
 for(const block of [0,100]){
  let s=turn(start('EC5-Q01'))
  for(const p of s.battle.front)p.block=block
  s=turn(s)
  const actual=s.battle.log.filter(e=>e.at==='attackHit'&&e.turn===2).map(e=>e.amount)
  assert.deepEqual(actual,block?[6,9,10]:[6,13,10])
 }
})
test('EN11 VX10 collapse removes only first qualified attacker locks',()=>{
 let s=turn(turn(start('EC5-Q05')))
 assert.ok(unit(s).enemy.window)
 const count=(s,i)=>s.battle.front[i].zones.hand.filter(c=>c.definitionId==='cognitive_lock').length
 assert.equal(count(s,0),1)
 const hand=me(s).zones.hand
 hand.unshift(hand.splice(hand.findIndex(c=>c.definitionId!=='cognitive_lock'),1)[0])
 unit(s).block=100;s=play(s)
 assert.equal(count(s,0),0);assert.equal(count(s,1),1)
 assert.ok(me(s).zones.exhaust.some(c=>c.definitionId==='cognitive_lock'))
 assert.equal(unit(s).enemy.window,false)
})
test('EN11 VX10 no free play on synthetic full hand of ten retained locks',()=>{
 let s=turn(turn(start('EC5-Q05',{agents:1})))
 const p=me(s),lock=p.zones.hand.find(c=>c.definitionId==='cognitive_lock')
 assert.ok(lock)
 p.zones.discard.push(...p.zones.hand.filter(c=>c!==lock))
 p.zones.hand=[lock,...Array.from({length:9},(_,i)=>({...lock,id:'test-lock-'+i}))]
 s=reload(s);assert.equal(me(s).zones.hand.filter(c=>B.cardInfo(s,c.id).usable).length,0)
 for(let i=0;i<5;i++){s=turn(safe(s));assert.equal(me(s).zones.hand.length,10);assert.ok(me(s).zones.hand.every(c=>c.definitionId==='cognitive_lock'))}
})
test('EN11 VX14 real part death and life-link HP exactly once',()=>{
 let s=start('BC6-L02');unit(s,1).hp=4;s=play(s,1)
 assert.equal(unit(s).hp,190);assert.equal(effects(s,'life-link').length,1)
 assert.equal(s.battle.log.filter(e=>e.at==='enemyKilled').length,1)
})
test('EN11 VX14 all zones permanently gone until settlement',()=>{
 let s=start('BC6-H02')
 for(let i=1;i<=3;i++){unit(s,i).hp=1;s=play(s,i)}
 s=turn(safe(s));assert.equal(EN11Portrait.frame(s.battle,unit(s)),'en11/H-B02_ABC.png')
 assert.ok(s.battle.enemies.slice(1).every(u=>!u.hp))
})
test('EN11 guard is not a kill and critical release is delayed',()=>{
 let s=start('H-C06');unit(s).hp=3;s=play(s)
 assert.ok(unit(s).enemy.critical);assert.equal(s.battle.log.filter(e=>e.at==='enemyKilled').length,0)
 s=turn(safe(s));assert.ok(unit(s).enemy.critical)
 s=turn(safe(reload(s)));assert.equal(unit(s).enemy.critical,null)
 assert.equal(s.battle.log.filter(e=>e.at==='enemyKilled').length,1)
})
test('EN11 direct area move costs AP once, no card, throw rollback',()=>{
 let s=start('BC5-L01');const old=me(s).energy
 s=special(s,'move');assert.equal(me(s).energy,old-1)
 const state=JSON.stringify(s);assert.throws(()=>special(s,'move'));assert.equal(JSON.stringify(s),state)
 assert.throws(()=>play(reload(s)))
 assert.equal(me(turn(s)).hp,40)
})
test('EN11 seed and root maturity use owner pile and stable card id',()=>{
 let s=turn(start('BC5-L03'))
 const seed=me(s).zones.hand.find(c=>c.definitionId==='en_seed');assert.ok(seed)
 s=turn(safe(s))
 assert.ok(Object.values(me(s).zones).flat().some(c=>c.id===seed.id&&c.definitionId==='en_root'))
})
test('EN11 repeated growth and solo equipment fallback',()=>{
 let s=start('EC5-H03');unit(s,1).hp=0;unit(s,2).hp=0;unit(s).hp-=20
 s=turn(safe(s));s=turn(safe(s))
 assert.equal(unit(s).hp,82);assert.equal(unit(s).intent,1)
})
test('EN11 actual link 50 percent, no recursive transfer',()=>{
 let s=start('L-C06');const hp=unit(s,1).hp
 s=play(s);assert.equal(unit(s,1).hp,hp-7);assert.equal(effects(s,'resonance').length,1)
})
test('EN11 persistent enrollment: malformed ordering, quota or oxygen rejected',()=>{
 for(const [id,change] of [['BC5-Q06',s=>s.battle.en11.order.fill('enemy-1')],['EC5-H04',s=>unit(s).enemy.percent=-1],['BC5-L04',s=>me(s).oxygen=9]]){
  const s=start(id);change(s);assert.throws(()=>reload(s))
 }
})
test('EN11 full-slot refusal and action replacement after real KO',()=>{
 let s=start('BC5-H01')
 for(let i=0;i<3;i++)s=turn(safe(s))
 unit(s,1).hp=1;s=play(s,1);s=turn(safe(s))
 assert.equal(unit(s,1).enemy.life,2);assert.equal(s.battle.log.filter(e=>e.reason==='sacrifice').length,0)
})
test('EN11 quota exhausted before and after stun, no expansion if killed',()=>{
 let s=play(start('EC5-H04'));unit(s).statuses.stun={stacks:1,eligibleTurn:1,duration:null,source:null,owner:null,origin:'test',born:1,applicationEvent:1}
 s=turn(safe(s));assert.equal(unit(s).enemy.percent,20);assert.equal(unit(s).intent,0)
 let dead=start('EC5-H04');unit(dead).hp=4;dead=turn(safe(play(dead)))
 assert.equal(effects(dead,'expand').length,0)
})
test('EN11 M02 weak positive attack and hit counter independent',()=>{
 const s=start('BC6-H02');unit(s).block=30
 me(s).statuses.weak={stacks:1,duration:1,source:null,owner:null,origin:'test',born:1,applicationEvent:1}
 assert.equal(unit(s).enemy.definitionId,'steel_diver')
 const v=play(s);assert.ok(v.battle.log.filter(e=>e.at==='attackHit').every(e=>e.amount>0))
 assert.equal(effects(v,'diver-counter').length,1)
})

test('EN11 M02 calculated zero never triggers',()=>{
 const s=start('BC6-H02');unit(s).block=30;me(s).modifiers.attackDecrease=10000
 const v=play(s);assert.equal(v.battle.log.find(e=>e.at==='attackHit').amount,0)
 assert.equal(effects(v,'diver-counter').length,0)
})
test('EN11 H-E01 separate strength 0/1/2 variants at next shared turn',()=>{
 for(const strength of [0,1,2]){
  const v=play(start('EC5-H04',{strength}));assert.equal(unit(v).statuses.strength,undefined)
  const after=turn(safe(v));assert.equal(unit(after).statuses.strength?.stacks||0,strength)
 }
})
test('EN11 Q-E01 saturation grants two extra hits, then exhaustion',()=>{
 let s=start('EC5-Q04');unit(s).enemy.rage=4;s=play(s,0,'common_flurry')
 assert.equal(unit(s).enemy.rage,5);assert.equal(unit(s).enemy.surplus,2)
 s=turn(safe(s));assert.equal(unit(s).enemy.pending,'exhausted')
 assert.equal(s.battle.log.filter(e=>e.at==='attackHit'&&e.source===unit(s).id).length,7)
 s=turn(safe(s));assert.equal(unit(s).enemy.rage,0);assert.equal(unit(s).enemy.pending,null)
})
test('EN11 H-E02 and S17 part exclusions preserve old engine keys',()=>{
 const s=start('BC6-H02',{canonGrants:[{id:'fl_relic_r2_s17',owner:null}]})
 unit(s,1).hp=1;me(s).hp=33;const v=play(s,1)
 assert.equal(me(v).hp,33);assert.ok(!v.battle.en11.flagUsed)
 assert.equal(unit(v).enemy.definitionId,'steel_diver')
})
test('EN11 Q-N03 guard cancels second blow',()=>{
 let s=turn(safe(start('ED4-Q-04B')));s=turn(safe(s))
 assert.equal(s.battle.log.filter(e=>e.at==='attackHit'&&e.source===unit(s).id&&e.turn===2).length,1)
})
test('EN11 direct loss only versus mist, no preview disclosure, public reveal on action',()=>{
 let s=start('BC5-Q06');B.enemyIntent(s,unit(s));assert.ok(unit(s).enemy.hidden)
 s=turn(safe(s));assert.ok(s.battle.enemies.filter(x=>x.hp).every(x=>!x.enemy.hidden))
})
