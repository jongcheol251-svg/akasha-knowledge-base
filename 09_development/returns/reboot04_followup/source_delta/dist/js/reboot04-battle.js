(function (root) {
  'use strict';
  const RPG = root.RPG;
  const B = RPG.BattleNext;
  const D = RPG.EnemyData;
  const T = root.Reboot04Transaction;
  const R = root.Reboot04Rules;
  // Verified G5 input modes for the implemented common definitions only.
  const modes = Object.freeze({
    common_combo_strike:'ENEMY', common_heavy_strike:'ENEMY', common_precision_shot:'ENEMY',
    common_suppressive_shot:'ENEMY', common_defensive_stance:'AUTO', common_emergency_cover:'AUTO',
    common_cover_ally:'ALLY', common_focus:'AUTO', common_laceration:'ENEMY', common_vital_strike:'ENEMY',
    common_tactical_analysis:'AUTO', common_deep_breath:'AUTO', common_first_aid:'AUTO',
    common_remaining_force:'ENEMY', common_improvise:'AUTO', common_flurry:'ENEMY',
    common_open_wound:'ENEMY', common_disarm:'ENEMY', common_antidote:'ALLY', common_medkit:'ALLY',
    common_regen_booster:'ALLY', common_rewind:'CARD', common_last_resort:'ENEMY', common_trump_card:'ENEMY'
  });
  const fixtureCards = Object.keys(modes);
  const initialDeck = fixtureCards.slice(0,8);
  const expandedDecks = [
    fixtureCards.slice(8,16), fixtureCards.slice(16),
    ['common_focus','common_rewind','common_heavy_strike','common_cover_ally','common_laceration','common_medkit','common_trump_card','common_flurry']
  ];
  const legacyBase = RPG.SharedCards.rules;
  const cardDefinitions = Object.fromEntries(fixtureCards.map(id => [id, legacyBase.cards[id]]));
  const rules = Object.freeze({...legacyBase, id:T.RULESET,cards:cardDefinitions,enemyContent:true});
  const enemyNames = Object.fromEntries(Object.entries(D.original.units).map(([id,unit])=>[id,unit.name]));
  const louAction='louis-active';
  const louis=Object.freeze({id:'probe-operator-louis',characterId:'louis',roles:['rear'],actions:[{
    id:louAction,target:'ally',limit:2,cooldown:1,
    effects:[{type:'energy',to:'target',amount:2},{type:'draw',to:'target',amount:3}]
  }]});

  function validateBattle(battle) {
    B.serialize(rules,battle);
    if (battle.front.some((unit,i)=>unit.id!=='probe-agent-'+(i+1)) ||
        !['fixed_shooter','fixed_shooter,ward_carrier'].includes(battle.enemies.map(x=>x.enemy.definitionId).join(',')) ||
        battle.enemyControl.balance!==D.original.id || Object.keys(battle.enemyControl.overrides).length ||
        battle.hooks.length || battle.rear.some(unit=>unit.id!==louis.id || JSON.stringify(unit.actions)!==JSON.stringify(louis.actions))) {
      throw Error('현재 통합 전투 검증 편성과 일치하지 않습니다.');
    }
    return battle;
  }
  function start(seed=241202,{agents=2,expanded=false,operator=false,multiple=false,rotation=0}={}) {
    if(!Number.isInteger(agents)||agents<1||agents>4||![0,1,2].includes(rotation))throw Error('에이전트 편성을 확인하세요.');
    const rng=T.start(seed,{});
    const party=Array.from({length:agents},(_,index)=>{
      const slot=index+1,id='probe-agent-'+slot;
      const deck=expanded?expandedDecks[(index+rotation)%expandedDecks.length]:initialDeck;
      return {id,slot,roles:['front'],maxHp:40,deck:deck.map((definitionId,i)=>({
        id:id+'-card-'+i,definitionId,ownerId:id,version:slot%2===0?'upgraded':'base'
      }))};
    });
    const foes=multiple?['fixed_shooter','ward_carrier']:'fixed_shooter';
    const battle=B.begin(rules,{front:party,rear:operator?[louis]:[],leaderId:party[0].id,seed:rng.rng.battle,
      enemies:D.lineup(foes,{}, {},D.original.id),enemyBalance:D.original.id});
    const state=T.start(seed,battle);
    state.rng.battle=battle.rng;
    return state;
  }

  function supportInfo(state) {
    const unit=state.battle.rear[0];
    if(!unit)return {status:'OFFLINE',reason:'오퍼레이터 미편성'};
    const action=unit.actions[0],used=unit.actionState[action.id],remaining=action.limit-used.uses;
    const cooldown=Math.max(0,used.availableTurn-state.battle.turn);
    const targets=state.battle.front.filter(unit=>unit.hp>0).map(unit=>unit.id);
    const locked=state.result||state.replay||state.pending;
    const status=locked?'STANDBY':!remaining?'DEPLETED':cooldown?'COOLDOWN':targets.length?'READY':'STANDBY';
    return {status,unit,actionId:action.id,remaining,total:action.limit,cooldown,targets,
      reason:status==='READY'?'대상 선택 가능':locked?'현재 입력 잠금':!remaining?'지원 잔량 소진':cooldown?'재사용 대기 '+cooldown+'턴':'유효 대상 없음'};
  }
  function dispatch(state,command) {
    if(state.replay)throw Error('적 행동 재생을 먼저 끝내세요.');
    return T.execute(state,{...command,id:'command-'+state.revision,revision:state.revision},validateBattle,
      (next,request,tx)=>{
        if(!['select','play','endTurn','support'].includes(request.type))throw Error('지원하지 않는 전투 명령입니다.');
        const before=request.type==='support'?supportInfo(next):null;
        if(before&&(before.status!=='READY'||request.actionId!==before.actionId||request.actorId!==before.unit.id||
            !before.targets.includes(request.targetId)))throw Error('현재 지원을 사용할 수 없습니다.');
        const resolved=B.step(rules,next.battle,request);
        tx.spend(Math.max(0,resolved.sequence-next.battle.sequence));
        next.battle=resolved;
        next.result=resolved.result;
        next.rng.battle=resolved.rng;
        if(before){
          const trigger=before.remaining===1?'support_exhausted':'support_used';
          const previous=next.communications.entries.at(-1)?.id;
          const rows=(root.Reboot04BattleData?.lines??[]).filter(row=>row.trigger===trigger)
            .map(row=>({...row,priority:Number(row.event_priority)}));
          const line=R.chooseCommunication(rows,previous,()=>tx.random('comms'));
          if(line)tx.communicate(line);
        }
        if(request.type==='endTurn' && resolved.sequence>state.battle.sequence && resolved.log.some(e=>e.id>state.cursor)){
          next.replay={after:state.cursor,until:resolved.sequence};
        } else next.cursor=resolved.sequence;
      });
  }

  function advanceReplay(state,skip=false) {
    T.inspect(state,validateBattle);
    if (!state.replay) return state;
    const upcoming=state.battle.log.find(e=>e.id>state.cursor);
    if (skip || upcoming.id>=state.replay.until || !state.battle.log.some(e=>e.id>upcoming.id)) {
      return {...state,cursor:state.replay.until,replay:null};
    }
    return {...state,cursor:upcoming.id};
  }

  function cardInfo(state,id) {
    const actor=state.battle.front.find(unit=>unit.id===state.battle.selected);
    const instance=actor?.zones.hand.find(card=>card.id===id);
    if(!instance)throw Error('현재 손패에 없는 카드입니다.');
    const definition=cardDefinitions[instance.definitionId];
    const face=B.cardFace(rules,instance);
    const mode=modes[instance.definitionId];
    const targets=mode==='ENEMY'?state.battle.enemies.filter(u=>u.hp>0).map(u=>u.id):
      mode==='ALLY'?state.battle.front.filter(u=>u.hp>0).map(u=>u.id):[];
    const choices=mode==='CARD'?actor.zones.discard:[];
    const cost=RPG.BattleTactics.payment(actor,state.battle.turn,face.cost);
    const reason=state.replay||state.pending?'현재 입력 잠금':
      state.result?'전투 종료':!actor.hp?'전투 불능':actor.stunnedTurn===state.battle.turn?'이번 턴 기절':
      actor.energy<cost?'순발력 부족':mode==='CARD'&&!choices.length?'버림 더미에 카드 없음':
      (mode==='ENEMY'||mode==='ALLY')&&!targets.length?'유효 대상 없음':'';
    return {name:definition.name,rarity:definition.rarity,face,instance,targets,actor,mode,choices,cost,reason,usable:!reason};
  }
  function resolveCard(state,id,{targetId,choiceId}={}){
    const info=cardInfo(state,id);
    if(!info.usable)throw Error(info.reason);
    if((info.mode==='ENEMY'||info.mode==='ALLY')&&!info.targets.includes(targetId))
      throw Error('유효한 카드 대상을 선택하세요.');
    if(info.mode==='CARD'&&!info.choices.some(card=>card.id===choiceId))throw Error('버림 더미에서 카드를 선택하세요.');
    return dispatch(state,{type:'play',actorId:info.actor.id,cardId:id,
      targetId:info.mode==='AUTO'||info.mode==='CARD'?undefined:targetId,discardCardId:choiceId});
  }
  function enemyIntent(state,enemy) { return B.intentFor(state.battle,enemy); }
  function definitionName(id) { return cardDefinitions[id]?.name??id; }
  root.Reboot04Battle=Object.freeze({start,dispatch,advanceReplay,validateBattle,cardInfo,resolveCard,enemyIntent,
    enemyNames,definitionName,supportInfo,fixtureCards:Object.freeze(fixtureCards),modes});
})(globalThis);
