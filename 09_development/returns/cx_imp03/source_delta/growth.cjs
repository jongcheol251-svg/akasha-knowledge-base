const {act,B,T}=require('./variants.cjs'),fs=require('fs'),assert=require('assert/strict'),out=[],owners=['risha','louis','baekha'],decks=Object.fromEntries(owners.map(o=>[o,CX.deck(o)])),grants=[];
for(const [idx,add] of [null,['baekha',34],['baekha',35],['risha',35],['louis',39],['baekha',36]].entries()){
 const seed=241202+idx,changes=[];
 if(add){
 const d=CX.by(...add);assert.equal(d.acquisition,'OTHER_FILTERS_APPLY');decks[d.owner].push({id:d.definition,version:'base'});changes.push(d.definition);
 const prev=decks.baekha.find(c=>c.id===CX.by('baekha',5).definition&&c.version==='base');if(prev){prev.version='upgraded';changes.push('upgrade:'+prev.id)}
 const r=CX.relics.find(x=>x.code===['','BA03','BA01','RI03','L01','L03'][idx]);grants.push({id:r.id,owner:'probe-agent-'+(owners.indexOf(r.owner)+2)});changes.push(r.id)
 }
 let s=B.start(seed,{agents:4,companions:owners,actualBaekha:true,actualRisha:true,rishaPassive:'devotion',actualLouis:true,formationTier:2,encounterId:'duelist_ward',decks,canonGrants:grants}),row={seed,changes,commands:[],max:0};out.push(row);
 const use=c=>{let v=act(s,c);if(v.replay)v=B.advanceReplay(v,true);row.commands.push(c);row.max=Math.max(row.max,v.lastCost);s=v};
 for(let i=0;i<20&&!s.result;i++){
 if(s.pending){use({type:'choice',request:s.pending.id,option:'combat'});continue}
 for(let index of [3,2,1,0]){
 let a=s.battle.front[index];if(!a.hp||s.result)continue;
 if(a.id!==s.battle.selected)use({type:'select',actorId:a.id});
 for(let j=0;j<20&&!s.result;j++){
 let card=s.battle.front[index].zones.hand.map(x=>B.cardInfo(s,x.id)).filter(x=>x.usable&&x.mode==='ENEMY').find(x=>x.instance.definitionId!==CX.by('baekha',35).definition||s.battle.front[index].cx.N);
 if(!card)break;
 use({type:'play',actorId:a.id,cardId:card.instance.id,targetId:card.targets[0],cx:{mode:'combat'}})
 }
 }
 if(!s.result)use({type:'endTurn'})
 }
 row.result=s.result;assert.equal(s.result,'win');
}
fs.writeFileSync('review/growth.json',JSON.stringify(out,null,1));console.log(out.map(x=>[x.result,x.commands.length,x.max]))