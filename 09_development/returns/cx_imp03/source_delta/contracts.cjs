const {play,B,T,act}=require('./variants.cjs'),fs=require('fs'),assert=require('assert/strict'),report={};
function test(name,fn){try{report[name]=fn()??'ok'}catch(e){report[name]={fail:e.stack.slice(0,390)}}}
const ba=n=>CX.by('baekha',n),lo=n=>CX.by('louis',n),ri=n=>CX.by('risha',n),hits=s=>s.battle.log.filter(x=>x.at==='attackHit').map(x=>x.amount);
test('F02',()=>{const s=play(lo(14),0,(u,s)=>{u.cx.A=7;s.battle.enemies[0].block=100},{},{louisPassive:'mischief'});assert.deepEqual(hits(s),[10,10,10]);assert.equal(s.battle.front[1].cx.A,3)})
test('BA35',()=>{let s=play(ba(35),0,(a,s)=>{a.cx.A=7;s.battle.enemies[0].block=100;a.statuses.strength={stacks:2,duration:null,source:a.id,owner:a.id,origin:'card:'+ba(35).definition,applicationEvent:1,born:1}});assert.deepEqual(hits(s),[15,15,15])})
test('BA05',()=>{let s=play(ba(5),1,(u,s)=>{u.cx.S=5;s.battle.front[0].defense.temporaryDexterity=2},{quantity:5}),a=s.battle.front[0];assert.equal(a.block,40);assert.equal(a.statuses.thorns.stacks,15)})
test('KW',()=>{let s=play(ba(41),0,(a,s)=>{a.cx.N=0;a.cx.keywords={again:2,pollute:3,sharp:2,ward:3};s.battle.enemies[0].block=100}),u=s.battle.front[1];assert.deepEqual(hits(s),[7,11,11,11]);assert.equal(u.cx.N,3);assert.equal(u.hp,37);assert.equal(u.block,9);assert.equal(u.zones.exhaust.length,1)})
test('LO39',()=>{const s=play(lo(39),1,()=>{},{cx:{mode:'support',ally:'probe-agent-1'}},{louisPassive:'genius'});assert.equal(s.battle.front[0].energy,4);assert.equal(s.battle.front[1].energy,3)})
test('RI21',()=>{let s=play(ri(21),0),a=s.battle.front[1];assert.equal(a.hp,58);assert.equal(a.companion.tenacity,5)})
test('RI04',()=>{let s=play(ri(40),0,(u)=>{u.cx.installs=[34,35].map(n=>({id:n+'it',n,r:4,v:1,step:5}));u.cx.round.spent=3},{quantity:2},{canonGrants:[{id:'fl_relic_r4_ri03',owner:'probe-agent-2'}]});let a=s.battle.front[1];assert.equal(a.hp,57);assert.equal(a.energy,3);assert.deepEqual(a.cx.installs.map(x=>x.r),[1,1]);assert.ok(s.battle.front[0].statuses.protection)})
test('epoch',()=>{let s=B.start(1);s.revision=4294967295;const v=act(s,{type:'endTurn'});assert.equal(v.epoch,1);assert.equal(v.revision,0);assert.throws(()=>B.dispatch(v,{type:'endTurn',revision:0,epoch:0}))})
test('legacy',()=>{let s=B.start(2);assert.throws(()=>T.inspect({...s,schema:1,ruleset:'far-light-reboot04-dev-v1'},B.validateBattle))})
test('budget',()=>{let s=B.start(1);assert.throws(()=>T.execute(s,{epoch:0,revision:0,id:'cost'},B.validateBattle,(v,c,t)=>t.spend(4096)),/4,096/);assert.equal(T.execute(s,{epoch:0,revision:0,id:'cost'},B.validateBattle,(v,c,t)=>t.spend(4095)).lastCost,4096)})
console.log(report);fs.writeFileSync('review/contracts.json',JSON.stringify(report,null,1))
