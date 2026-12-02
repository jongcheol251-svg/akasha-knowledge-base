'use strict';
const assert = require('node:assert/strict');
const {test} = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
for (const name of ['battle-common','reboot04-engine','battle-strength','battle-prism','battle-growth','battle-heat',
  'battle-ember','battle-knot','battle-gravity','battle-tactics','battle-shared-cards','relic-data','enemy-data',
  'enemy-battle','reboot04-transaction','reboot04-rules','reboot04-battle']) require('../dist/js/'+name+'.js');
const T=globalThis.Reboot04Transaction,B=globalThis.Reboot04Battle;
const seed=241202;
const card=(state,id)=>state.battle.front.find(u=>u.id===state.battle.selected).zones.hand.find(c=>c.definitionId===id);
const noop=()=>true;
function storage() {
  const values=new Map([['akasha-adventure-v1-formal','unchanged-legacy-test-sentinel']]);
  return {values,getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
}

test('W02/W04 selected base and upgraded attacks use the matching approved face; invalid selection does not mutate',()=>{
  const initial=B.start(seed);
  const attack=card(initial,'common_precision_shot');
  const command={type:'play',actorId:'probe-agent-1',cardId:attack.id,targetId:'enemy-1'};
  assert.throws(()=>B.dispatch(initial,{...command,targetId:'missing'}));
  assert.equal(initial.battle.enemies[0].hp,24);
  assert.equal(initial.battle.front[0].energy,3);
  const first=B.dispatch(initial,command);
  assert.equal(first.battle.enemies[0].hp,18);
  assert.equal(first.battle.front[0].energy,2);
  assert.equal(first.battle.sequence,first.cursor);
  assert.deepEqual(first,B.dispatch(B.start(seed),command));
  const second=B.dispatch(initial,{type:'select',actorId:'probe-agent-2'});
  const combo=card(second,'common_combo_strike');
  const upgraded=B.dispatch(second,{type:'play',actorId:'probe-agent-2',cardId:combo.id,targetId:'enemy-1'});
  assert.equal(upgraded.battle.enemies[0].hp,16);
  assert.equal(upgraded.battle.front[1].energy,2);
  assert.equal(upgraded.battle.log.filter(e=>e.at==='attackHit' && e.target==='enemy-1').length,2);
});
test('W03/G7-T03 isolated streams and out-of-band presentation; command retry is deterministic',()=>{
  const a=T.start(seed,{sequence:0});
  const draw=(s,domain)=>T.execute(s,{id:'command-'+s.revision,revision:s.revision,type:'advance'},noop,(_s,_r,tx)=>tx.random(domain));
  for (const domain of ['exploration','battle','reward','comms']) {
    const change=draw(a,domain);
    assert.notEqual(change.rng[domain],a.rng[domain]);
    for (const other of T.DOMAINS.filter(x=>x!==domain)) assert.equal(change.rng[other],a.rng[other]);
  }
  assert.deepEqual(draw(a,'battle'),draw(a,'battle'));
  assert.throws(()=>draw(a,'presentation'),/난수/);
  assert.throws(()=>T.execute(draw(a,'battle'),{id:'command-0',revision:0},noop,()=>{}),/명령/);
});
test('W03/G7-T04/05 required response restores with accumulated 4096 and preserves committed parent',()=>{
  const original=T.start(seed,{sequence:0});
  const parent=T.execute(original,{id:'commit-parent',revision:0,type:'run'},noop,(_n,_c,tx)=>{
    tx.spend(4093);tx.wait('required-selection','option',['legal']);
  });
  const raw=T.encode(parent,noop);
  const resume=T.decode(raw,noop);
  assert.equal(resume.pending.used,4094);
  assert.equal(resume.pending.parent,'commit-parent');
  const response={id:'commit-child',revision:1,type:'choice',request:'required-selection',option:'legal'};
  assert.throws(()=>T.execute(resume,{...response,option:'forbidden'},noop,()=>{}),/필수 선택/);
  assert.throws(()=>T.execute(resume,response,noop,(_n,_c,tx)=>{tx.random('reward');tx.spend(1);}),/4,096/);
  assert.equal(T.encode(resume,noop),raw);
  const success=T.execute(resume,response,noop,(_n,_c,tx)=>tx.random('reward'));
  assert.equal(success.revision,2);
  assert.equal(success.pending,null);
});
test('W10/G7-T02 11 isolated slots, no automatic overwrite on manual load, stale/quota protection',()=>{
  const store=storage();
  const slots=T.slots(store,B.validateBattle);
  let state=B.start(seed);
  const saved=slots.write(0,state,null);
  state=B.dispatch(state,{type:'endTurn'});
  for (let i=1;i<=10;i++) slots.write(i,state,null);
  assert.equal(store.values.size,12);
  assert.equal(slots.load(10).battle.turn,2);
  assert.equal(slots.load(0).battle.turn,1);
  assert.equal(slots.raw(0),saved);
  assert.throws(()=>slots.write(0,state,null),/변경/);
  const oldSetter=store.setItem;
  store.setItem=()=>{throw Error('quota fixture');};
  assert.throws(()=>slots.write(0,state,saved),/quota/);
  store.setItem=oldSetter;
  assert.equal(slots.raw(0),saved);
  assert.equal(store.values.get('akasha-adventure-v1-formal'),'unchanged-legacy-test-sentinel');
  assert.throws(()=>slots.write(11,state,null),/범위/);
});
test('W10/G7-T10 32767, 32768, 32769 UTF-8 bytes with multibyte text',()=>{
  const s=B.start(seed);
  s.communications.entries=[{id:'fixture',speaker:'fixture',text:'白韓한글'}];
  s.communications.seen=['fixture'];
  for (const size of [32767,32768,32769]) {
    const raw=T.encode(s,B.validateBattle);
    const exact=raw+' '.repeat(size-Buffer.byteLength(raw));
    assert.equal(Buffer.byteLength(exact),size);
    if (size>32768) assert.throws(()=>T.decode(exact,B.validateBattle),/32,768/);
    else assert.equal(T.decode(exact,B.validateBattle).communications.entries[0].text,'白韓한글');
  }
});
test('W04/W05/W06/W08 official data/asset registration counts and runtime scope remain independent',()=>{
  const directory=path.join(__dirname,'../dist/reboot04');
  const data=JSON.parse(fs.readFileSync(path.join(directory,'catalog.json')));
  const manifest=JSON.parse(fs.readFileSync(path.join(directory,'ASSET_INTEGRITY.json')));
  const counts={cards:299,passives:24,starters:45,relics:109,relicEffects:145,support:12,
    formation:17,communications:294,communicationEvents:23,cardArt:299,relicArt:109,portraits:126,companionUI:7};
  for (const [key,count] of Object.entries(counts)) assert.equal(Object.keys(data[key]).length,count,key);
  assert.equal(Object.values(data.cards).reduce((n,r)=>n+Object.keys(r.faces).length,0),584);
  assert.equal(Object.values(data.portraits).filter(row=>row.active).length,124);
  assert.equal(Object.keys(manifest.original_images).length,541);
  assert.equal(Object.keys(manifest.fonts).length,11);
  assert.equal(B.fixtureCards.length,24);
});

const R=globalThis.Reboot04Rules;
test('W05/G3-PLAN-06 S05 last instance and S06 floor/ancestor/required choice contracts',()=>{
  const eligible=card=>!card.fixed;
  const deck=[{id:'last'}];
  assert.deepEqual(R.purification(deck,true,null,eligible),{deck,available:true});
  assert.deepEqual(R.purification(deck,true,'last',eligible),{deck:[],available:false});
  assert.throws(()=>R.purification([],true,'missing',eligible),/제거/);
  const probe={acquired:'parent',spentFloors:[]};
  const event={id:'treasure-b',floor:1,eligibleTreasure:true,ancestorIds:[]};
  assert.deepEqual(R.supplyOptions(probe,{...event,ancestorIds:['parent']},[]),[]);
  assert.deepEqual(R.supplyOptions(probe,event,[]),['credits']);
  const units=[{id:'agent',hp:7,maxHp:10},{id:'downed',hp:0,maxHp:10}];
  assert.deepEqual(R.supplyOptions(probe,event,units),['credits','agent']);
  assert.throws(()=>R.supplyCommit(probe,event,units,5,'skip'),/보상/);
  const healed=R.supplyCommit(probe,event,units,5,'agent');
  assert.equal(healed.agents[0].hp,10);assert.equal(healed.credits,5);
  assert.deepEqual(R.supplyOptions(healed.probe,event,units),[]);
  assert.equal(R.supplyCommit(healed.probe,{...event,id:'treasure-c',floor:2},units,5,'credits').credits,25);
});
test('W05/G3-PLAN-06 S18 separate candidate and owner validation without special/banned/duplicate grants',()=>{
  const registry=[{code:'S18',tier:'special'},{code:'P01',tier:'common'},{code:'P02',tier:'rare'},
    {code:'P03',tier:'rare'},{code:'P04',tier:'special'}];
  const offers=R.excavationOffers(registry,item=>item.code!=='P02',()=>0);
  assert.deepEqual(offers,['P01','P03']);
  const validate=item=>item.owner==='agent-1';
  assert.deepEqual(R.excavationValidate(offers,[],validate),[]);
  assert.throws(()=>R.excavationValidate(offers,[{code:'P02',owner:'agent-1'}],validate),/후보/);
  assert.throws(()=>R.excavationValidate(offers,[{code:'P01',owner:'missing'}],validate),/소유자/);
});
test('W06/G4-PLAN-02/04 OP11 0→0 and normal 1→0; two-stage authority and active eligible candidates',()=>{
  const operator={id:'operator',availableTurn:1,hasOP11:true,hasOP06:false,firstUseCommitted:false,charges:0,consecutiveWins:2};
  const active={id:'louis-active',owner:'louis',kind:'active',alive:true,leader:false,targets:['one','two']};
  const excluded=[{...active,id:'leader',leader:true},{...active,id:'passive',kind:'passive'},{...active,id:'ko',alive:false}];
  const pool=R.supportPlan(operator,1,true,[...excluded,active],null);
  assert.deepEqual(pool.choices.map(x=>x.id),['louis-active']);
  const borrowed=R.supportCommit(operator,pool,1,null,()=>1);
  assert.deepEqual(borrowed.outcome,{actualUser:'operator',ability:'louis-active',originalOwner:'louis',
    targets:['two'],consumed:0,exhausted:false,suppressDedicatedLine:true});
  assert.equal(borrowed.operator.charges,0);assert.equal(borrowed.operator.availableTurn,3);
  const normalOperator={...operator,charges:1,hasOP06:true};
  const normal=R.supportPlan(normalOperator,1,true,excluded,active);
  const paid=R.supportCommit(normalOperator,normal,1,'one',()=>{throw Error('유료 지원 재추첨');});
  assert.equal(paid.operator.charges,0);assert.equal(paid.outcome.exhausted,true);
  assert.equal(paid.operator.availableTurn,4);assert.equal(paid.operator.firstUseCommitted,true);
  assert.equal(R.supportPlan(paid.operator,4,true,[active],active),null);
});
test('W06/G7-T08 approved verbatim communications, same-event selection and settlement rollback',()=>{
  const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../dist/reboot04/catalog.json')));
  const line=catalog.communications[0];
  const priority=R.chooseCommunication([{...line,priority:10},{id:'priority-1',priority:1}],null,()=>0);
  assert.equal(priority.id,'priority-1');
  assert.throws(()=>R.chooseCommunication([{id:'assigned'},{id:'other',priority:1}],null,()=>0),/경합/);
  const origin=T.start(seed,{sequence:0});
  const state=T.execute(origin,{id:'talk',revision:0,type:'talk'},noop,(_s,_c,tx)=>{
    assert.equal(tx.communicate(line),true);assert.equal(tx.communicate(line),false);
  });
  assert.equal(T.decode(T.encode(state,noop),noop).communications.entries[0].text,line.text);
  const finish={id:'settle',revision:1,type:'settle'};
  assert.throws(()=>T.execute(state,finish,noop,(_s,_c,tx)=>{tx.closeCommunication();throw Error('rollback');}),/rollback/);
  assert.equal(state.communications.entries.length,1);
  const completed=T.execute(state,finish,noop,(_s,_c,tx)=>tx.closeCommunication());
  assert.deepEqual(completed.communications,{entries:[],seen:[]});
});
test('W01/W10/G7-T01 old 260 fixture payloads are readable through the baseline and rejected by the new battle save',()=>{
  const crypto=require('node:crypto');
  globalThis.AkashaAdventure=require('../dist/js/adventure-state');
  require('../dist/js/far-content');
  require('../dist/js/far-story');
  const raw=fs.readFileSync(path.join(__dirname,'fixtures/far-pre-v12-saves.json'));
  assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),'c697bbf90111337084fb2dc2f3382ea23d1ef269b2f81dedccfefffa781e20cb');
  const fixtures=JSON.parse(raw);
  assert.equal(fixtures.length,260);
  assert.equal(Math.max(...fixtures.map(row=>Buffer.byteLength(row.raw))),4373);
  for (const row of fixtures) {
    assert.ok(globalThis.FarStory.decode(row.raw).scene,row.label);
    assert.throws(()=>T.decode(row.raw,B.validateBattle),/개발 저장/);
  }
});

test('W08/W10/G7-T09 end-turn effects commit once, public cursor resumes from safe snapshot',()=>{
  const initial=B.start(seed);
  const resolved=B.dispatch(initial,{type:'endTurn'});
  assert.ok(resolved.replay);
  assert.throws(()=>B.dispatch(resolved,{type:'endTurn'}),/재생/);
  const next=B.advanceReplay(resolved);
  assert.ok(next.cursor>resolved.cursor);
  let sequence=T.decode(T.encode(next,B.validateBattle),B.validateBattle);
  while(sequence.replay) sequence=B.advanceReplay(sequence);
  const skipped=B.advanceReplay(next,true);
  assert.deepEqual(sequence,skipped);
  assert.deepEqual(sequence.battle,resolved.battle);
  assert.deepEqual(sequence.rng,resolved.rng);
});

test('FB-T03/T04/T05/T06 verified input contract covers 24×2 reachable faces; automatic route ignores the panel',()=>{
  const collected=new Set();
  for(const expanded of [false,true])for(const rotation of [0,1,2]){
    const state=B.start(seed,{agents:4,expanded,rotation});
    for(const agent of state.battle.front)for(const instance of [...agent.zones.hand,...agent.zones.draw]){
      collected.add(instance.definitionId+'/'+instance.version);
    }
  }
  assert.equal(collected.size,48);
  const state=B.start(seed);
  const focus=card(state,'common_focus').id;
  assert.deepEqual(B.resolveCard(state,focus,{targetId:'enemy-1'}),
    B.resolveCard(state,focus,{targetId:'probe-agent-2'}));
  assert.deepEqual(B.resolveCard(state,focus,{}),B.resolveCard(state,focus,{targetId:'probe-agent-1'}));
  const strike=card(state,'common_precision_shot').id;
  assert.throws(()=>B.resolveCard(state,strike,{targetId:'probe-agent-2'}),/유효/);
  assert.equal(B.resolveCard(state,strike,{targetId:'enemy-1'}).battle.enemies[0].hp,18);
});
test('FB-T09 approved rewind uses a prior CARD selection and an uncancelled save restore preserves its choices',()=>{
  let state;
  for(let n=241202;n<241235;n++){
    const candidate=B.start(n,{agents:1,expanded:true,rotation:2});
    if(card(candidate,'common_rewind')&&card(candidate,'common_heavy_strike')){state=candidate;break;}
  }
  assert.ok(state);
  const rewind=card(state,'common_rewind').id;
  const strike=card(state,'common_heavy_strike').id;
  assert.match(B.cardInfo(state,rewind).reason,/버림/);
  const existing=B.resolveCard(state,strike,{targetId:'enemy-1'});
  const restored=T.decode(T.encode(existing,B.validateBattle),B.validateBattle);
  assert.deepEqual(B.cardInfo(restored,rewind).choices.map(c=>c.id),[strike]);
  assert.throws(()=>B.resolveCard(restored,rewind,{choiceId:'other-card'}),/버림/);
  const next=B.resolveCard(restored,rewind,{choiceId:strike});
  assert.ok(next.battle.front[0].zones.hand.some(c=>c.id===strike));
  assert.ok(next.battle.front[0].zones.exhaust.some(c=>c.id===rewind));
});
test('FB-T10 actual Louis support: +2 even above base, +3 draw, provenance, cooldown, 1→0 and approved comms',()=>{
  globalThis.Reboot04BattleData={lines:JSON.parse(fs.readFileSync(path.join(__dirname,'../dist/reboot04/catalog.json'))).communications
    .filter(row=>row.speaker_id==='louis'&&['support_used','support_exhausted'].includes(row.trigger)&&!row.condition)};
  let state=B.start(seed,{agents:2,operator:true,multiple:true});
  assert.equal(B.supportInfo(state).status,'READY');
  const command={type:'support',actorId:'probe-operator-louis',actionId:'louis-active',targetId:'probe-agent-1'};
  assert.throws(()=>B.dispatch(state,{...command,targetId:'enemy-1'}),/지원/);
  const used=B.dispatch(state,command);
  assert.equal(used.battle.front[0].energy,5);
  assert.equal(used.battle.front[0].zones.hand.length,8);
  assert.equal(B.supportInfo(used).status,'COOLDOWN');
  assert.equal(B.supportInfo(used).remaining,1);
  assert.equal(used.communications.entries.length,1);
  assert.ok(used.battle.log.some(row=>row.at==='supportUsed'&&row.source===command.actorId&&row.target===command.targetId));
  assert.throws(()=>B.dispatch(used,command),/지원/);
  state=used;
  for(let i=0;i<2;i++)state=B.advanceReplay(B.dispatch(state,{type:'endTurn'}),true);
  const exhausted=B.dispatch(state,command);
  assert.equal(B.supportInfo(exhausted).status,'DEPLETED');
  assert.equal(exhausted.communications.entries.length,2);
  assert.equal(B.supportInfo(exhausted).remaining,0);
});
test('W03/W05 actual S05/S06 command port commits a 0-card deck, restores a mandatory choice and rejects stale response',()=>{
  const init=B.start(seed);
  const actor={id:'deck-owner',hp:7,maxHp:10,deck:[{id:'only-card'}]};
  const state={...init,expedition:{credits:5,s05Available:true,agents:[actor],s06:{acquired:'relic-parent',spentFloors:[]},
    service:{id:'service-1',kind:'removal',owner:'deck-owner',eligibleCards:['only-card']},
    treasure:{id:'treasure-2',floor:1,eligibleTreasure:true,ancestorIds:[]}}};
  const run=(state,command)=>R.relicCommand(state,{...command,id:'relic-step-'+state.revision,revision:state.revision},B.validateBattle);
  const removed=run(state,{type:'remove',service:'service-1',owner:'deck-owner',card:'only-card'});
  assert.deepEqual(removed.expedition.agents[0].deck,[]);
  assert.equal(removed.expedition.s05Available,false);
  const waiting=run(removed,{type:'treasure',event:'treasure-2'});
  assert.deepEqual(waiting.pending.options,['credits','deck-owner']);
  const restored=T.decode(T.encode(waiting,B.validateBattle),B.validateBattle);
  const healing={type:'choice',request:waiting.pending.id,option:'deck-owner'};
  assert.throws(()=>run(restored,{...healing,option:'skip'}),/필수/);
  const paid=run(restored,healing);
  assert.equal(paid.expedition.agents[0].hp,10);
  assert.equal(paid.expedition.credits,5);
  assert.equal(paid.expedition.service,null);
  assert.equal(paid.pending,null);
  assert.throws(()=>run(paid,healing),/응답/);
});
