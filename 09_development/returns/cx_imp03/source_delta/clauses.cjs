const fs=require('fs'),{B,act,play}=require('./variants.cjs'),rows=[];
const test=(id,expected,f)=>{try{let actual=f();rows.push({id,expected,actual,matched:JSON.stringify(expected)===JSON.stringify(actual)})}catch(e){rows.push({id,error:e.message})}}
const ri=n=>CX.by('risha',n),lo=n=>CX.by('louis',n),ba=n=>CX.by('baekha',n),unit=s=>s.battle.front[1],grant=code=>({id:CX.relics.find(r=>r.code===code).id,owner:'probe-agent-2'});
test('RI-01',[1,3],()=>{let a=unit(play(ri(40),0,u=>u.cx.installs=[{n:35,r:4,v:1,step:5,id:'prior'}],{quantity:2}));return [a.cx.installs[0].r,a.energy]})
test('RI-02',[5,58],()=>{let a=unit(play(ri(21),0));return [a.companion.tenacity,a.hp]})
test('RI-03',[0,0],()=>{let a=unit(play(ri(9),0,u=>u.companion.tenacity=0));let s=play(ri(38),0,u=>u.companion.previousHeal=0);return [a.companion.tenacity,s.battle.log.filter(e=>e.at==='attackHit').length]})
test('RI-04',['statusApplied','energyGained','healed'],()=>play(ri(40),0,u=>u.cx.installs=[34,35].map(n=>({id:'prior'+n,n,r:4,v:1,step:5})),{quantity:2},{canonGrants:[grant('RI03')]}).battle.log.filter(x=>x.at==='statusApplied'||x.at==='healed'||x.at==='energyGained').slice(-3).map(x=>x.at))
test('LO-01',[3,true],()=>{let u=unit(play(lo(39),0));return [u.energy,u.cx.round.discount]})
test('LO-02',[false,true],()=>['off','support'].map(mode=>!!unit(play(lo(3),0,u=>u.companion.mode=mode,{}, {canonGrants:[grant('L02')]})).cx.round.transition))
test('LO-03',[4,3],()=>play(lo(39),0,()=>{},{cx:{mode:'support',ally:'probe-agent-1'}}).battle.front.map(u=>u.energy))
test('LO-04',[0,2],()=>{let s=B.start(1,{agents:2,companions:['louis'],actualLouis:true,canonGrants:[grant('L01')]});return [s,act(s,{type:'choice',option:'combat',request:s.pending.id})].map(v=>v.battle.log.filter(e=>e.at==='turnStart').length)})
test('BA-01',[15,15,15],()=>play(ba(35),0,(u,s)=>{s.battle.enemies[0].block=100;u.cx.A=7;u.statuses.strength={stacks:2,duration:null,born:1,source:u.id,owner:u.id,origin:'card:'+ba(35).definition,applicationEvent:1}}).battle.log.filter(e=>e.at==='attackHit').map(e=>e.amount))
test('KW-01',[3,1],()=>{let u=unit(play(ba(41),0,(u,s)=>{u.cx.N=0;u.cx.keywords={again:2};s.battle.enemies[0].block=100}));return [u.cx.N,u.zones.exhaust.length]})
test('KW-02',[37,9],()=>{let u=unit(play(ba(41),0,(u,s)=>{u.cx.keywords={again:2,pollute:3,ward:3};s.battle.enemies[0].block=100}));return [u.hp,u.block]})
console.log(rows.filter(x=>!x.matched));fs.writeFileSync('review/clauses.json',JSON.stringify(rows,null,1))