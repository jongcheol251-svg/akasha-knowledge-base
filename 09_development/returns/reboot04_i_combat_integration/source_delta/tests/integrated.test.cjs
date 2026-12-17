const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs')
const {B,T}=require('./en11-driver.cjs')
const start=(id,n=2)=>B.start(241202,{agents:n,expanded:true,powerId:'strength',encounterId:id})
const load=s=>T.decode(T.encode(s,B.validateBattle),B.validateBattle)
function turn(s){const v=B.dispatch(s,{type:'endTurn'});return v.replay?B.advanceReplay(v,true):v}
test('I1 shared web entry and isolated research menu',()=>{
 const page=fs.readFileSync('dist/reboot04.html','utf8')
 assert.match(page,/reboot04-ui.js/);assert.match(page,/en11-portraits.js/);assert.doesNotMatch(page,/en11-ui.js/)
})
test('I2 mapped frame or dedicated zone for all active entities',()=>{
 require('../dist/js/en11-portraits.js')
 for(const id of Object.keys(EN11.enc)){
 const b=start(id).battle
 for(const u of b.enemies)if(u.enemy.life&&!EN11Portrait.plan(u).startsWith('H-B02/'))assert.ok(EN11.files.includes(EN11Portrait.frame(b,u)))
 }
})
test('I5 lossless oversized event log, restore and identical following command',()=>{
 const s=start('BC6-L02',4),b=s.battle
 for(let i=0;i<2300;i++){
 const id=++b.sequence;b.log.push({...b.log[0],id,parent:id-1,origin:'review-'+(i*337%8039),amount:i*177%401})
 }
 s.cursor=b.sequence
 const raw=T.encode(s,B.validateBattle),v=T.decode(raw,B.validateBattle)
 assert.deepEqual(v,JSON.parse(JSON.stringify(s)));assert.equal(T.encode(v,B.validateBattle),raw)
 assert.deepEqual(turn(v),turn(s))
})
test('I5 malformed log table rejected',()=>{
 assert.throws(()=>T.decode(JSON.stringify({format:'r04i-events-1',state:start('L-C01'),shapes:[['constructor']],rows:[[0,1]]}),B.validateBattle))
})
for(const id of ['BC5-Q01','BC5-L04','BC5-Q06','BC6-H02','BC5-H01','EC5-Q05','BC6-L02']){
test('I6 replay cursor and RNG equivalence '+id,()=>{
 const s=start(id),first=B.dispatch(s,{type:'endTurn'})
 const fast=first.replay?B.advanceReplay(first,true):first
 let slow=load(first),count=0
 while(slow.replay){slow=B.advanceReplay(slow,false);assert.ok(++count<4096)}
 assert.deepEqual(JSON.parse(JSON.stringify(slow)),JSON.parse(JSON.stringify(fast)))
 if(!slow.result&&!slow.pending)assert.deepEqual(turn(load(slow)),turn(load(fast)))
})}

