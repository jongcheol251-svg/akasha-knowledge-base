'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
for (const name of ['battle-common','reboot04-engine','battle-strength','battle-prism','battle-growth','battle-heat',
  'battle-ember','battle-knot','battle-gravity','battle-tactics','battle-shared-cards','relic-data','enemy-data',
  'enemy-battle','reboot04-transaction','reboot04-rules','reboot04-battle']) require('../dist/js/'+name+'.js');
require('../dist/js/reboot04-fixture.js');
const B=globalThis.Reboot04Battle,T=globalThis.Reboot04Transaction;
const samples=[];
for(const profile of ['prior','expanded'])for(let seed=241202;seed<=241233;seed++){
  let state=B.start(seed,profile==='expanded'?{agents:4,expanded:true,rotation:seed%3,operator:true,multiple:true}:{});
  let rawPeak=0, encodedPeak=0, ticks=0, failure=null;
  function inspect(snapshot) {
    rawPeak=Math.max(rawPeak,Buffer.byteLength(JSON.stringify(snapshot)));
    const encoded=T.encode(snapshot,B.validateBattle);
    encodedPeak=Math.max(encodedPeak,Buffer.byteLength(encoded));
    assert.deepEqual(T.decode(encoded,B.validateBattle),snapshot);
  }
  try {
    inspect(state);
    while(!state.result && ticks++<100){
      const actor=state.battle.front.find(unit=>unit.id===state.battle.selected);
      const target=state.battle.enemies.find(unit=>unit.hp>0).id;
      const support=B.supportInfo(state);
      if(support.status==='READY'){
        state=B.dispatch(state,{type:'support',actorId:support.unit.id,actionId:support.actionId,targetId:actor.id});inspect(state);
        continue;
      }
      const card=actor.zones.hand.find(card=>{
        const info=B.cardInfo(state,card.id);
        return info.mode==='ENEMY'&&info.usable;
      });
      if(card){
        state=B.dispatch(state,{type:'play',actorId:actor.id,cardId:card.id,targetId:target});
        inspect(state);
      } else {
        state=B.dispatch(state,{type:'endTurn'});inspect(state);
        state=B.advanceReplay(state,true);inspect(state);
      }
    }
    assert.ok(state.result);
  } catch(err) {failure=err.message;}
  samples.push({profile,seed,rawPeak,encodedPeak,ticks,result:state.result,failure});
}
const result={command:'node tests/reboot04-capacity.cjs SAVE_CAPACITY_DEVELOPMENT.json',
  environment:process.version,count:samples.length,maxPlainUTF8:Math.max(...samples.map(x=>x.rawPeak)),
  maxPersistedUTF8:Math.max(...samples.map(x=>x.encodedPeak)),limit:T.MAX_BYTES,failures:samples.filter(r=>r.failure),samples};
fs.writeFileSync(process.argv[2],JSON.stringify(result,null,2)+'\n');
console.log('capacity raw max %d; saved max %d; failures %d',result.maxPlainUTF8,result.maxPersistedUTF8,result.failures.length);
process.exitCode=Number(result.failures.length>0);
