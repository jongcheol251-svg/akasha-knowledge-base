const {B,T,act}=require('./variants.cjs'),assert=require('assert/strict'),fs=require('fs'),rows={},owner='probe-agent-2',seed=241204;
const grant=(c,o=owner)=>({id:Object.keys(Reboot04RelicDefinitions).find(k=>Reboot04RelicDefinitions[k].code===c),owner:o}),restore=s=>T.decode(T.encode(s,B.validateBattle),B.validateBattle),next=s=>B.advanceReplay(act(s,{type:'endTurn'}),true);
function go(s,option,extra={},fn=act){
 const p=s.pending,k=p.kind==='s15'?p.kind+'-'+s.battle.relicChoice.stage:p.kind;
 const c={type:'choice',request:p.id,option:option??p.options[0],...extra},v=fn(s,c);
 assert.deepEqual(v,fn(restore(s),c));assert.throws(()=>fn(v,c));rows[k]={used:p.used,after:v.lastCost,reply:c.option,same:true};return v
}
function test(k,fn){try{fn()}catch(e){rows[k]={error:e.message}}}
test('s15',()=>{let s=next(next(B.start(241202,{agents:2,canonGrants:[grant('S15',null)]})));go(go(go(s,'split')))})
test('omen',()=>go(next(B.start(seed,{encounterId:'BC5-Q01'}))))
test('replay',()=>{let s=act(B.start(seed),{type:'endTurn'});assert(s.replay);assert.deepEqual(B.advanceReplay(restore(s),true),B.advanceReplay(s,true));rows.replay=true})
test('OP11',()=>{const s=B.start(seed,{agents:2,multiple:true,rearId:'louis',companions:['risha'],canonGrants:[grant('OP11','probe-operator-louis')]});let u=s.battle.rear[0],a=u.actions[0];u.actionState[a.id].uses=a.limit;const c={type:'support',actorId:u.id,actionId:a.id};assert(B.supportInfo(s).borrowed);assert.deepEqual(act(s,c),act(restore(s),c));rows.OP11=true})
for(let [name,codes] of [['louis',['M02','M04','L01','P13']],['louis',['M03','P23']],['sirius',['N04']],['risha',['Q01']],['rubelia',['H01']],['sirius',['N03']]])test(codes[0],()=>{
 let s=B.start(seed,{agents:2,multiple:true,companions:[name],['actual'+name[0].toUpperCase()+name.slice(1)]:true,canonGrants:codes.map(k=>grant(k))});
 if(codes[0]==='M03')s=next(s);
 if(name==='risha'){s.battle.front[1].statuses.bleed={stacks:3,duration:null,source:null,owner:null,origin:'probe',applicationEvent:s.cursor,born:s.cursor};s=next(s)}
 if(['N03','H01'].includes(codes[0])){
 s=act(s,{type:'select',actorId:owner});let card=s.battle.front[1].zones.hand[0];Object.assign(card,{definitionId:'common_defensive_stance',version:'base'});s=act(s,{type:'play',actorId:owner,cardId:card.id,targetId:owner})
 }
 for(let i=0;i<6&&s.pending;i++){s=s.pending.kind==='m03'?go(s,'confirm',{selectedIds:[]}):go(s);if(s.replay)s=B.advanceReplay(s,true)}
})
test('relic-s06',()=>{const s=B.start(seed);s.expedition={credits:5,s05Available:true,agents:[{id:'deck-owner',hp:7,maxHp:10,deck:[{id:'only-card'}]}],s06:{acquired:'relic-parent',spentFloors:[]},service:{id:'service-1',kind:'removal',owner:'deck-owner',eligibleCards:['only-card']},treasure:{id:'treasure-2',floor:1,eligibleTreasure:true,ancestorIds:[]}};
const run=(v,c)=>Reboot04Rules.relicCommand(v,{...c,id:'cmd-'+v.revision,revision:v.revision,epoch:v.epoch},B.validateBattle);go(run(run(s,{type:'remove',service:'service-1',owner:'deck-owner',card:'only-card'}),{type:'treasure',event:'treasure-2'}),'deck-owner',{},run)})
console.log(rows);fs.writeFileSync('review/branches.json',JSON.stringify(rows,null,1))