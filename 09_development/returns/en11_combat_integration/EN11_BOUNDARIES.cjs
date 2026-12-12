const {B,T}=require(process.cwd()+'/tests/en11-driver.cjs'),assert=require('node:assert/strict')
const start=(encounterId,rounding)=>B.start(241202,{encounterId,agents:2,expanded:true,rounding:rounding||'floor'})
const restore=s=>T.decode(T.encode(s,B.validateBattle),B.validateBattle)
function cast(s,definitionId){
 const p=s.battle.front[0],c=p.zones.hand[0];p.energy=12;Object.assign(c,{definitionId,version:'base'})
 return B.resolveCard(restore(s),c.id,definitionId==='common_indomitable_will'?{}:{targetId:s.battle.enemies[0].id})
}
const turn=s=>{for(const p of s.battle.front)if(p.hp)p.block=200;return restore(B.advanceReplay(B.dispatch(s,{type:'endTurn'}),true))}
const result={}
for(const rounding of ['floor','ceil']){
 const v=[]
 for(const percent of [10,20,30,40,50]){
  let s=start('EC5-H04',rounding);s.battle.enemies[0].enemy.percent=percent
  for(let n=0;n<3;n++)s=cast(s,'common_heavy_strike')
  v.push(75-s.battle.enemies[0].hp)
 }
 assert.deepEqual(v,rounding==='floor'?[7,15,22,30,37]:[8,15,23,30,38]);result[rounding]=v
}
let s=cast(start('BC5-L04'),'common_indomitable_will')
assert.equal(RPG.BattleTactics.info(s.battle.front[0]).charges,1)
s.battle.front[0].oxygen=1;s=turn(s)
assert.equal(s.battle.front[0].hp,0)
result.oxygen=s.battle.log.filter(e=>e.at==='specialKO'||e.at==='defeated')
assert.ok(result.oxygen.some(e=>e.at==='specialKO'))
console.log(JSON.stringify(result,null,2))
