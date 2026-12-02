(function (root) {
  'use strict';
  const RPG = root.RPG;
  const B = RPG.BattleNext;
  const D = RPG.EnemyData;
  const T = root.Reboot04Transaction;
  const fixtureCards = [
    'common_combo_strike', 'common_heavy_strike', 'common_precision_shot', 'common_suppressive_shot',
    'common_defensive_stance', 'common_emergency_cover', 'common_cover_ally', 'common_focus'
  ];
  const legacyBase = RPG.SharedCards.rules;
  const cardDefinitions = Object.fromEntries(fixtureCards.map(id => [id, legacyBase.cards[id]]));
  const rules = Object.freeze({...legacyBase, id: T.RULESET, cards: cardDefinitions, enemyContent: true});
  const enemyNames = Object.fromEntries(Object.entries(D.original.units).map(([id, unit]) => [id, unit.name]));

  function validateBattle(battle) {
    B.serialize(rules, battle);
    if (battle.front.length !== 2 || battle.front[0].id !== 'probe-agent-1' || battle.front[1].id !== 'probe-agent-2'
      || battle.enemies.length !== 1 || battle.enemies[0].enemy?.definitionId !== 'fixed_shooter'
      || battle.enemyControl.balance !== D.original.id || Object.keys(battle.enemyControl.overrides).length
      || battle.hooks.length || battle.rear.length) {
      throw Error('현재 통합 전투 검증 편성과 일치하지 않습니다.');
    }
    return battle;
  }
  function start(seed = 241202) {
    const rng = T.start(seed, {});
    const party = [1, 2].map(slot => {
      const id = 'probe-agent-' + slot;
      return {id, slot, roles:['front'], maxHp:40, deck:fixtureCards.map((definitionId,index) => ({
        id:id+'-card-'+index, definitionId, ownerId:id, version:slot===2?'upgraded':'base'
      }))};
    });
    const battle = B.begin(rules,{front:party, leaderId:party[0].id, seed:rng.rng.battle,
      enemies:D.lineup('fixed_shooter',{}, {},D.original.id),enemyBalance:D.original.id});
    const state = T.start(seed, battle);
    state.rng.battle = battle.rng;
    return state;
  }

  function dispatch(state, command) {
    if (state.replay) throw Error('적 행동 재생을 먼저 끝내세요.');
    return T.execute(state,{...command,id:'command-'+state.revision,revision:state.revision},validateBattle,
      (next, request, tx) => {
        if (!['select','play','endTurn'].includes(request.type)) throw Error('지원하지 않는 전투 명령입니다.');
        const battle = B.step(rules,next.battle,request);
        tx.spend(Math.max(0,battle.sequence-next.battle.sequence));
        next.battle = battle;
        next.result = battle.result;
        next.rng.battle = battle.rng;
        if (request.type==='endTurn' && battle.sequence>state.battle.sequence && battle.log.some(e=>e.id>state.cursor)) {
          next.replay={after:state.cursor,until:battle.sequence};
        } else next.cursor=battle.sequence;
      });
  }

  function advanceReplay(state, skip=false) {
    T.inspect(state,validateBattle);
    if (!state.replay) return state;
    const upcoming=state.battle.log.find(e=>e.id>state.cursor);
    if (skip || upcoming.id>=state.replay.until || !state.battle.log.some(e=>e.id>upcoming.id)) {
      return {...state,cursor:state.replay.until,replay:null};
    }
    return {...state,cursor:upcoming.id};
  }

  function cardInfo(state, id, targetId) {
    const actor = state.battle.front.find(unit => unit.id === state.battle.selected);
    const instance = actor?.zones.hand.find(card => card.id === id);
    if (!instance) throw Error('현재 손패에 없는 카드입니다.');
    const face = B.cardFace(rules,instance);
    const targets = {
      enemy:state.battle.enemies.filter(unit => unit.hp > 0).map(unit => unit.id),
      ally:state.battle.front.filter(unit => unit.hp > 0).map(unit => unit.id),
      self:[actor.id]
    }[face.target] ?? [];
    const preview = B.previewCard(rules,state.battle,{actorId:actor.id,cardId:id,targetId:targetId??targets[0]});
    return {name:cardDefinitions[instance.definitionId].name,face,instance,targets,actor,preview};
  }

  function enemyIntent(state, enemy) {
    return B.intentFor(state.battle,enemy);
  }

  root.Reboot04Battle = Object.freeze({start,dispatch,advanceReplay,validateBattle,cardInfo,enemyIntent,enemyNames,
    fixtureCards:Object.freeze(fixtureCards)});
})(globalThis);
