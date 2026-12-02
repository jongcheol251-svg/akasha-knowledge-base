'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
for (const name of ['battle-common','battle-next','battle-strength','battle-prism','battle-growth','battle-heat',
  'battle-ember','battle-knot','battle-gravity','battle-tactics','battle-shared-cards','relic-data','enemy-data',
  'enemy-battle','reboot04-transaction','reboot04-battle']) require('../dist/js/'+name+'.js');
const B=globalThis.Reboot04Battle,T=globalThis.Reboot04Transaction;
const samples=[];
for(let seed=241202;seed<=241233;seed++){
  let state=B.start(seed);
  let rawPeak=0, encodedPeak=0, ticks=0, failure=null;
  function inspect(snapshot) {
    rawPeak=Math.max(rawPeak,Buffer.byteLength(JSON.stringify(snapshot)));
    const encoded=T.encode(snapshot,B.validateBattle);
    encodedPeak=Math.max(encodedPeak,Buffer.byteLength(encoded));
    assert.deepEqual(T.decode(encoded,B.validateBattle),snapshot);
  }
  try {
    inspect(state);
    while(!state.result && ticks++<40){
      const actor=state.battle.front.find(unit=>unit.id===state.battle.selected);
      const target=state.battle.enemies[0].id;
      const card=actor.zones.hand.find(card=>{
        const info=B.cardInfo(state,card.id);
        return info.face.target==='enemy'&&info.preview.ok;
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
  samples.push({seed,rawPeak,encodedPeak,ticks,result:state.result,failure});
}
const result={command:'node tests/reboot04-capacity.cjs SAVE_CAPACITY_DEVELOPMENT.json',
  environment:process.version,count:samples.length,maxPlainUTF8:Math.max(...samples.map(x=>x.rawPeak)),
  maxPersistedUTF8:Math.max(...samples.map(x=>x.encodedPeak)),limit:T.MAX_BYTES,failures:samples.filter(r=>r.failure),samples};
fs.writeFileSync(process.argv[2],JSON.stringify(result,null,2)+'\n');
console.log('capacity raw max %d; saved max %d; failures %d',result.maxPlainUTF8,result.maxPersistedUTF8,result.failures.length);
process.exitCode=Number(result.failures.length>0);
