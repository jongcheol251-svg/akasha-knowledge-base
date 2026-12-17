const {B,T,act,play}=require('./variants.cjs'),assert=require('assert/strict'),fs=require('fs'),summary={},cp=x=>structuredClone(x),round=s=>T.decode(T.encode(s,B.validateBattle),B.validateBattle),seed=241202;
const gear=code=>({id:Object.keys(Reboot04RelicDefinitions).find(k=>Reboot04RelicDefinitions[k].code===code),owner:'probe-agent-2'});
const open=codes=>B.start(seed,{agents:2,companions:['louis'],actualLouis:true,canonGrants:codes.map(gear)});
function choice(s,option=s.pending.options[0]){const cmd={type:'choice',request:s.pending.id,option,revision:s.revision,epoch:s.epoch},raw=JSON.stringify(s);assert.throws(()=>B.dispatch(s,{...cmd,revision:cmd.revision+1}));assert.throws(()=>act(s,{type:'endTurn'}));assert.equal(raw,JSON.stringify(s));const v=B.dispatch(s,cmd);assert.deepEqual(v,B.dispatch(round(s),cmd));assert.throws(()=>B.dispatch(v,cmd));return v}
for(let code of ['M02','M04']){
 let s=open([code,'L01','P13','L03']),chain=[];
 while(s.pending){const p=s.pending,old=s.battle.log.filter(e=>e.at==='turnStart').length;
 if(p.kind==='louis-charge'){assert.equal(old,0);const lost=cp(s);lost.battle.front[1].hp=0;assert.throws(()=>round(lost))}
 chain.push([p.kind,p.used,old]);s=choice(s)}
 assert.deepEqual(chain.map(x=>x[0]),[code.toLowerCase(),'louis-charge','p13']);assert.equal(s.battle.log.filter(e=>e.at==='turnStart').length,2);summary[code]=chain
}
let start=open(['L01']),delta=choice(start).lastCost-start.pending.used;summary.boundary=[];
for(let end of [4095,4096,4097]){let s=cp(start);s.pending.used=end-delta;let raw=JSON.stringify(s);try{let v=choice(s);assert.equal(v.lastCost,end);summary.boundary.push(v.lastCost)}catch(e){assert.equal(end,4097);assert.match(e.message,/4,096/);summary.boundary.push(e.message)}assert.equal(raw,JSON.stringify(s))}
let v=play(CX.by('louis',37),0);v=act(v,{type:'endTurn'});if(v.replay)v=B.advanceReplay(v,true);assert.equal(v.pending.kind,'louis-charge');let after=choice(v);summary.sync=[v,after].map(s=>s.battle.log.filter(x=>x.turn===2&&x.at==='turnStart').length);assert.deepEqual(summary.sync,[0,2])
summary.high=[];
for(let [n,low] of [[35,1021],[5,4090],[41,582]]){
 const tryN=q=>{try{let v=B.start(seed,{agents:2,companions:['baekha'],actualBaekha:true,baekhaPassive:'dance',canonGrants:[gear('P06'),gear('BA03')]});
 const actorId='probe-agent-2';v=act(v,{type:'select',actorId});const card=k=>v.battle.front[1].zones.hand.find(c=>c.definitionId===CX.by('baekha',k).definition);
 v.battle.enemies[0].block=100000;
 const use=k=>act(v,{type:'play',actorId,cardId:card(k).id,targetId:k===5?actorId:'enemy-1',quantity:k===5?q:undefined});
 if(n===35){card(5).definitionId=CX.by('baekha',35).definition;v.battle.front[1].cx.N=q}
 if(n===5){card(5).version='upgraded';v.battle.front[1].cx.S=q;v.battle.front[1].defense.temporaryDexterity=2}
 if(n===41){v=use(4);v.battle.front[1].cx.keywords={again:q}}
 return use(n).lastCost}catch(e){if(!e.message.includes('4,096'))throw e;return null}};
 let i=low;while(!tryN(i))i--;while(tryN(i+1))i++;
 summary.high.push({n,probe:low+1,result:tryN(low+1),last:i,used:tryN(i),firstRejected:i+1})
}
console.log(summary);fs.writeFileSync('review/safety.json',JSON.stringify(summary,null,1))