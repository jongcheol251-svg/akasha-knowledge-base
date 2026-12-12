/* Isolated battle session. Legacy campaign combat remains in combat.js. */
(function (root) {
  'use strict';
  const RPG = root.RPG = root.RPG || {};
  const Common = RPG.BattleCommon;
  const version = rules => rules.version ?? 1;
  const statusDef = (rules,id) => (version(rules)===2?own(Common.statuses,id):undefined) ?? own(rules.statuses,id);
  const hasKeyword = (face,keyword) => face.keywords?.includes(keyword) || (keyword==='exhaust'&&face.exhaust===true);
  const isAttack = entry => entry.attack ?? entry.effects.some(effect=>effect.type==='damage'&&(effect.damageType??'attack')==='attack');
  const DEFAULTS = Object.freeze({energy:3, draw:5, deckSize:8, front:4, rear:1});
  const ZONES = ['draw','hand','discard','exhaust'];
  const EVENTS = Object.freeze(['specialKO','enDamage','sacrificed','retired','summoned',
    'battleStart','battleEnd','turnStart','turnEnd','cardPlayed','cardDrawn','cardDiscarded','cardExhausted',
    'energyGained','energySpent','damageDealt','damageTaken','blockGained','blockLost','healed',
    'statusApplied','statusRemoved','defeated','enemyKilled','revived','supportUsed','counterChanged','companionMode','companionChargeRequested','luckRolled','spiritAssigned','spiritCompleted','spiritCancelled','swordSlot','slashRecorded','cardTransformed','cardMoved',
    'attackHit','blockAbsorbed','hpLost','hpSpent','indirectDamage','attackCompleted','statusTriggered',
    'statusPrevented','actionSkipped','cardGenerated','overhealed','resourceChanged',
    'afterglowChanged','defenseConverted','temporaryDexterityChanged','growthChanged','growthTriggered','attackFullyBlocked',
    'burnChanged','burnDamage','burnReaction','heatChanged','knotStatus','knotMark','knotTriggered','tacticEffect','relicTriggered','enemyEffect'
  ]);
  const TARGETS = ['self','ally','otherAlly','enemy','allAllies','allEnemies','downedAlly'];
  const SELECTORS = ['self','target','source','allAllies','allEnemies','allTargets','otherAllies'];
  const TYPES = Object.freeze(['damage','block','heal','energy','draw','discard','exhaust','status','removeStatus','counter','revive','modifyCard','hpLoss','generate','transformWater','cleanse','dispel','gainResource','consumeResource','boostResource',
    'gainAfterglow','boostAfterglow','convertDefense','temporaryDexterity','growth','burnDirect','burnAmplify',
    'burnConsume','burnForce','heatBoost','knotBoost','phaseSupport','installTactic','reserveEnergy','cleanseHarmful','reformHand','rewindCard']);
  const own = (object, key) => object && Object.hasOwn(object, key) ? object[key] : undefined;
  const copy = value => JSON.parse(JSON.stringify(value));
  const key = value => typeof value === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,99}$/.test(value) &&
    !Object.hasOwn(Object.prototype,value) && value !== 'prototype';
  const number = (value, min=0, max=1000000) => Number.isSafeInteger(value) && value >= min && value <= max;
  const safeMax=Number.MAX_SAFE_INTEGER;
  const defenseFields=['afterglowGained','afterglowPassive','afterglowAbsorbed','afterglowSpent','afterglowExpired','defenseConverted','defenseAbsorbed'];
  const growthFields=['temporaryStrength','accelerator','maxOut','mirror','decoy','absolute'];
  const growthStats=['momentumConsumed','acceleratorGained','breakthroughStrength','mirrorDamage','decoyBlock','absoluteBlock','maxOutHits'];
  const newGrowth=()=>({...Object.fromEntries(growthFields.map(field=>[field,0])),breakthrough:[]});
  function validGrowth(growth,ended){
    return record(growth)&&Object.keys(growth).length===growthFields.length+1&&
      growthFields.every(field=>number(growth[field],0,ended?0:safeMax))&&
      Array.isArray(growth.breakthrough)&&growth.breakthrough.length<=(ended?0:2000)&&
      growth.breakthrough.every(item=>record(item)&&number(item.threshold,1,10000)&&number(item.remainder,0,item.threshold-1));
  }
  function growthInfo(unit){
    if(!unit?.growth)return null;
    const momentum=resourceInfo(unit,'momentum');
    const strength=Common.count(unit,'strength');
    return {...copy(unit.growth),strength,totalStrength:strength+unit.growth.temporaryStrength,
      maxOutReady:!!(unit.growth.maxOut&&momentum&&momentum.current===momentum.max)};
  }
  const fraction=(value,numerator,denominator)=>Number(BigInt(value)*BigInt(numerator)/BigInt(denominator));
  function defenseInfo(unit){
    if(!unit?.defense)return null;
    const {glow,remainder,baseRate,rateBonus,temporaryDexterity}=unit.defense;
    const dexterity=Common.count(unit,'dexterity');
    return {block:unit.block,glow,total:unit.block+glow,remainder,rate:baseRate+rateBonus,
      temporaryDexterity,dexterity,totalDexterity:dexterity+temporaryDexterity};
  }
  const record = value => value != null && typeof value === 'object' && !Array.isArray(value);
  const supportsRow = (unit,row) => Array.isArray(unit.roles) && unit.roles.includes(row);
  const alive = unit => !!unit && unit.hp > 0;
  const members = session => [...session.front, ...session.rear, ...session.enemies];
  const unitById = (session,id) => members(session).find(unit => unit.id === id);
  function check(condition, message) {
    if (!condition) throw new Error(message);
  }
  function effectList(effects) {
    check(Array.isArray(effects) && effects.length <= 64,'효과 목록이 올바르지 않습니다.');
    for (const effect of effects) {
      check(record(effect) && TYPES.includes(effect.type) && SELECTORS.includes(effect.to ?? 'target'),
        '효과 유형 또는 대상 지정자가 올바르지 않습니다.');
      check(effect.amountFrom == null || effect.amountFrom === 'stacks','효과 수치 참조가 올바르지 않습니다.');
      if (['status','removeStatus','counter'].includes(effect.type)) check(key(effect.key),'효과 키가 올바르지 않습니다.');
      if (['cleanse','dispel'].includes(effect.type))
        check(Array.isArray(effect.keys)&&effect.keys.length>0&&effect.keys.every(key),'제거할 상태를 지정하세요.');
      if (effect.type==='generate')check(key(effect.definitionId)&&['base','upgraded'].includes(effect.version??'base')&&
        ['hand','draw','discard'].includes(effect.zone??'hand')&&
        (effect.position==null||effect.zone==='draw'&&['top','bottom','random'].includes(effect.position)),'카드 생성 설정이 올바르지 않습니다.');
      if (effect.type==='damage'){
        check(['attack','indirect'].includes(effect.damageType??'attack')&&number(effect.hits??1,1,40),'피해 유형 또는 타격 수 오류입니다.');
        if(effect.pierce!=null)check(record(effect.pierce)&&Object.keys(effect.pierce).length===1&&
          (number(effect.pierce.amount)||number(effect.pierce.rate,0,10000)),'관통 설정이 올바르지 않습니다.');
      }
      if(['gainResource','consumeResource','boostResource'].includes(effect.type)){
        check(key(effect.key),'고유 자원 ID가 올바르지 않습니다.');
        if(effect.type==='consumeResource')check(effect.limit==null||number(effect.limit,1),'소비 상한이 올바르지 않습니다.');
        if(effect.type==='boostResource')check(number(effect.max??0)&&number(effect.attackBonus??0),'고유 자원 보정이 올바르지 않습니다.');
      }
      if(effect.type==='convertDefense')check(number(effect.rate,0,10000),'방어 전환 비율 오류입니다.');
      if(effect.type==='growth')check([...growthFields,'breakthrough'].includes(effect.key)&&
        number(effect.amount,1,10000),'전투 지속 강화 정의 오류입니다.');
      if(effect.type==='heatBoost')check(RPG.BattleHeat?.boosts.includes(effect.key)&&
        number(effect.amount,1,10000),'잔화 지속 효과 정의 오류입니다.');
      if(effect.type==='burnForce')check(number(effect.hits??1,1,40),'강제 화상 발동 횟수 오류입니다.');
      if(effect.type==='burnConsume')check(effect.limit==null||number(effect.limit,1,safeMax),'화상 소비량 오류입니다.');
      if(effect.type==='burnAmplify')check(number(effect.rate,0,10000),'화상 증폭률 오류입니다.');
      if(effect.type==='knotBoost')check(RPG.BattleKnot?.boosts.includes(effect.key)&&number(effect.amount,1,10000),
        '중력매듭 지속 효과 정의 오류입니다.');
      if(effect.type==='installTactic')check(RPG.BattleTactics?.kinds.includes(effect.key)&&number(effect.amount,1,10000),
        '공용 전투 지속 효과 정의 오류입니다.');
      if(effect.personalScale!=null)check(['damage','block'].includes(effect.type)&&record(effect.personalScale)&&
        ['draw','hand','exhaust','completed'].includes(effect.personalScale.field)&&number(effect.personalScale.per,1),
        '개인 카드 영역 수치 참조 오류입니다.');
      if(effect.targetStacks!=null)check(effect.type==='damage'&&key(effect.targetStacks),'대상 중첩 참조 오류입니다.');
      if(effect.baseTarget!=null)check(effect.type==='damage'&&record(effect.baseTarget)&&
        (effect.baseTarget.kind==='harmfulCount'&&number(effect.baseTarget.per,1)||
        effect.baseTarget.kind==='statusMultiplier'&&key(effect.baseTarget.status)&&number(effect.baseTarget.multiplier,1,100)),
        '공격 기본값의 대상 판정 오류입니다.');
      if(effect.fromDefense!=null){
        const ref=effect.fromDefense;
        check(['damage','block'].includes(effect.type)&&record(ref)&&['block','glow','total'].includes(ref.field)&&
          number(ref.rate??10000,0,10000)&&(ref.cap==null||number(ref.cap))&&
          (ref.min==null||number(ref.min,1)&&number(ref.cap)), '방어 수치 참조 오류입니다.');
      }
      if(effect.fromConsumed!=null){
        const value=effect.fromConsumed;
        check(['damage','block'].includes(effect.type)&&record(value)&&key(value.key)&&number(value.per)&&
          (value.attackBonus==null||value.attackBonus===true&&effect.type==='damage'&&(effect.damageType??'attack')==='attack'),
          '고유 자원 소비 효과가 올바르지 않습니다.');
      }
      if (effect.type === 'status') check(effect.duration == null || number(effect.duration,1,999),'상태 지속시간이 올바르지 않습니다.');
      if (effect.type === 'modifyCard') modifier(effect.modifier);
      else if (effect.type !== 'removeStatus')
        check(number(effect.amount ?? 1,['energy','counter','reserveEnergy'].includes(effect.type)?-1000000:0,
          effect.type==='status'&&effect.key==='burn'?safeMax:1000000),'효과 수치가 올바르지 않습니다.');
    }
  }
  function modifier(value) {
    check(record(value) && Object.keys(value).every(k=>k==='costDelta'||k==='effectAmounts'),'임시 카드 수정값이 올바르지 않습니다.');
    if (value.costDelta != null) check(number(value.costDelta,-999,999),'임시 비용이 올바르지 않습니다.');
    if (value.effectAmounts != null) check(record(value.effectAmounts) &&
      Object.entries(value.effectAmounts).every(([i,v])=>/^(0|[1-9][0-9]?)$/.test(i) && Number(v)===v && number(v,-1000000)),
      '임시 효과 수치가 올바르지 않습니다.');
  }
  function face(definition) {
    check(record(definition) && number(definition.cost,0,999) && TARGETS.includes(definition.target),'카드 비용 또는 대상 규칙이 올바르지 않습니다.');
    if(definition.requiresResource!=null)check(record(definition.requiresResource)&&key(definition.requiresResource.key)&&
      number(definition.requiresResource.min,1),'고유 자원 사용 조건이 올바르지 않습니다.');
    if(definition.requiresBurn!=null)check(definition.target==='enemy'&&number(definition.requiresBurn,1),'대상 화상 조건 오류입니다.');
    check(number(definition.hpCost??0)&&
      (definition.keywords==null||Array.isArray(definition.keywords)&&definition.keywords.every(item=>Object.hasOwn(Common?.keywords??{},item)))&&
      (definition.attack==null||typeof definition.attack==='boolean'),'카드 키워드, 공격 분류 또는 체력 비용이 올바르지 않습니다.');
    effectList(definition.effects);
  }
  function rulesFor(rules) {
    check(record(rules) && [1,2].includes(version(rules)) && key(rules.id) && record(rules.cards),'전투 규칙 집합이 올바르지 않습니다.');
    for (const [id,card] of Object.entries(rules.cards)) {
      check(key(id) && record(card),'카드 정의 ID가 올바르지 않습니다.');
      check(card.powerId==null||key(card.powerId),'카드 소유 능력 ID가 올바르지 않습니다.');
      if(rules.tactics)check((card.ownership==='common'&&card.powerId==null&&card.channels?.levelUp===false||
        card.ownership==='power'&&key(card.powerId)||rules.frontline&&card.ownership==='companion'&&key(card.characterId)||rules.enemyContent&&card.ownership==='battle'&&
        !card.powerId&&!card.upgraded&&['levelUp','shop','event'].every(key=>card.channels?.[key]===false))&&record(card.channels)&&
        ['levelUp','shop','event'].every(key=>typeof card.channels[key]==='boolean'),'카드 소유권 또는 획득 채널 오류입니다.');
      check(card.tags==null||Array.isArray(card.tags)&&card.tags.every(key),'카드 태그가 올바르지 않습니다.');
      check(card.rarity==null||['common','rare','special'].includes(card.rarity),'카드 희귀도가 올바르지 않습니다.');
      if(version(rules)===2)check(['common','rare','special'].includes(card.rarity),'카드 희귀도를 지정하세요.');
      face(card.base);
      if (card.upgraded) face({...card.base,...card.upgraded});
    }
    for (const [id,status] of Object.entries(rules.statuses ?? {})) {
      check(key(id) && record(status) && ['start','end'].includes(status.tick ?? 'end'),'상태 정의가 올바르지 않습니다.');
      if(version(rules)===2){
        check(!own(Common.statuses,id),'공통 상태 ID는 다시 정의할 수 없습니다.');
        check(['harmful','beneficial','neutral'].includes(status.polarity??'neutral')&&
          ['damage','healing','other'].includes(status.end??'other')&&validModifiers(status.modifiers??{}),'전용 상태 설정 오류입니다.');
      }
      effectList(status.effects ?? []);
    }
    check(rules.resourceKeys==null||Array.isArray(rules.resourceKeys)&&rules.resourceKeys.every(key),
      '고유 자원 목록이 올바르지 않습니다.');
    if(rules.defenseRates!=null)check(version(rules)===2&&record(rules.defenseRates)&&
      Object.entries(rules.defenseRates).every(([id,rate])=>key(id)&&number(rate,1)), '잔광 패시브 정의 오류입니다.');
    check(rules.growth==null||rules.growth===true&&version(rules)===2&&rules.defenseRates,'지속 강화 규칙 집합 오류입니다.');
    check(rules.heat==null||rules.heat===true&&rules.growth&&RPG.BattleHeat,'잔화 규칙 집합 오류입니다.');
    check(rules.knot==null||rules.knot===true&&rules.heat&&RPG.BattleKnot,'중력매듭 규칙 집합 오류입니다.');
    check(rules.tactics==null||rules.tactics===true&&rules.knot&&RPG.BattleTactics,'공용 카드 규칙 집합 오류입니다.');
    return rules;
  }
  function resourceInfo(unit,id) {
    if(id==='afterglow'&&unit?.defense)return {current:unit.defense.glow,max:null,attackBonus:0};
    const resource=own(unit?.resources,id);
    return resource?{current:resource.current,max:resource.max+resource.maxBonus,onAttack:resource.onAttack,
      attackBonus:resource.attackBonus+resource.attackBonusDelta,decay:resource.decay}:null;
  }
  function validResources(resources,rules) {
    return record(resources)&&Object.entries(resources).every(([id,data])=>rules.resourceKeys?.includes(id)&&record(data)&&
      ['start','max','onAttack','attackBonus','decay','current','maxBonus','attackBonusDelta'].every(field=>number(data[field],0,10000))&&
      data.start<=data.max&&data.current<=data.max+data.maxBonus);
  }
  function validModifiers(modifiers) {
    return record(modifiers)&&Object.entries(modifiers).every(([field,value])=>Common.rates.includes(field)&&number(value,field==='attackFlat'?-100000:0,100000));
  }
  function ownedCard(rules,{id,definitionId,ownerId,version='base'}) {
    check(key(id) && key(ownerId) && key(definitionId),'카드 인스턴스 ID가 올바르지 않습니다.');
    const definition = own(rules.cards,definitionId);
    check(definition && (version==='base'||version==='upgraded'&&definition.upgraded),'카드 정의 또는 강화 판본이 없습니다.');
    return {id,definitionId,ownerId,version};
  }
  function upgrade(rules,cards,id,ownerId) {
    const card=cards.find(item=>item.id===id&&item.ownerId===ownerId);
    check(card && card.version==='base','이 카드 인스턴스는 강화할 수 없습니다.');
    const upgraded=ownedCard(rules,{...card,version:'upgraded'});
    return cards.map(item=>item===card?upgraded:copy(item));
  }
  function remove(cards,id,ownerId) {
    check(cards.some(item=>item.id===id&&item.ownerId===ownerId),'제거할 카드 인스턴스가 없습니다.');
    return cards.filter(item=>item.id!==id||item.ownerId!==ownerId).map(copy);
  }
  function cardFace(rules,card) {
    const definition=own(rules.cards,card.definitionId);
    const variant={...definition.base,...(card.version==='upgraded'?definition.upgraded:{})};
    variant.cost=Math.max(0,variant.cost+(card.temporary?.costDelta??0));
    variant.effects=variant.effects.map((effect,i)=>({...copy(effect),amount:own(card.temporary?.effectAmounts,String(i))??effect.amount}));
    return variant;
  }
  function validateModifier(rules,card) {
    modifier(card.temporary);
    const variant=cardFace(rules,card);
    const indices=Object.keys(card.temporary.effectAmounts??{});
    check(indices.every(index=>Number(index)<variant.effects.length),'임시 수정의 효과 위치가 올바르지 않습니다.');
    effectList(variant.effects);
  }
  function shuffle(session,cards) {
    for(let i=cards.length-1;i>0;i--){
      session.rng=(Math.imul(1664525,session.rng)+1013904223)>>>0;
      const j=Math.floor(session.rng/0x100000000*(i+1));
      [cards[i],cards[j]]=[cards[j],cards[i]];
    }
  }
  function validateHooks(session) {
    const ids=new Set();
    check(Array.isArray(session.hooks) && session.hooks.length<=256,'반응 효과 목록이 올바르지 않습니다.');
    for(const hook of session.hooks){
      check(record(hook) && key(hook.id) && !ids.has(hook.id) && key(hook.owner) && unitById(session,hook.owner) &&
        key(hook.origin) && EVENTS.includes(hook.at) && ['any','source','target','owner'].includes(hook.watch??'any') &&
        number(hook.priority??0,-999,999) && number(hook.limit??1,1,999) &&
        ['turn','battle'].includes(hook.limitScope??'turn'),'반응 효과 정의가 올바르지 않습니다.');
      if(hook.phase!=null)check(['opening','party','enemy','ended'].includes(hook.phase),'반응 단계가 올바르지 않습니다.');
      if(hook.cardTag!=null)check(key(hook.cardTag),'카드 반응 태그가 올바르지 않습니다.');
      if(hook.counter!=null)check(record(hook.counter)&&key(hook.counter.key)&&number(hook.counter.min),'반응 자원 조건이 올바르지 않습니다.');
      ids.add(hook.id);
      effectList(hook.effects);
    }
  }
  function countersValid(value) {
    return record(value) && Object.entries(value).every(([id,count])=>key(id)&&number(count));
  }
  function slotsValid(items,limit) {
    return Array.isArray(items) && items.length<=limit && new Set(items.map(unit=>unit.slot)).size===items.length &&
      items.every(unit=>number(unit.slot,1,limit));
  }
  function validate(session,rules,initializing=false) {
    const modern=version(rules)===2;
    check(record(session) && session.version===version(rules) && session.rulesId===rules.id,
      '지원하는 신규 전투 저장 또는 규칙 버전이 아닙니다.');
    check(slotsValid(session.front,DEFAULTS.front)&&session.front.length>0&&slotsValid(session.rear,DEFAULTS.rear)&&
      Array.isArray(session.enemies)&&session.enemies.length>0&&session.enemies.length<=16,'전투 편성이 올바르지 않습니다.');
    check(key(session.leaderId)&&session.front.some(unit=>unit.id===session.leaderId),'주인공은 전방에 있어야 합니다.');
    check(number(session.turn,1)&&number(session.rng,0,0xffffffff)&&number(session.sequence,0,Number.MAX_SAFE_INTEGER)&&
      ['party','ended'].includes(session.phase)&&[null,'win','loss'].includes(session.result),'전투 턴 정보가 올바르지 않습니다.');
    check(rules.enemyContent?RPG.EnemyBattle.valid(session):session.enemyControl==null,'적 전투 저장 정보가 올바르지 않습니다.');
    check(rules.relics?RPG.BattleRelics.valid(session,initializing):session.relicState==null,'유물 전투 저장 정보가 올바르지 않습니다.');
    const ids=new Set(), characterIds=new Set(), cardIds=new Set();
    for(const unit of members(session)){
      check(key(unit.id)&&key(unit.characterId)&&!ids.has(unit.id)&&countersValid(unit.counters)&&
        Array.isArray(unit.roles)&&new Set(unit.roles).size===unit.roles.length&&
        unit.roles.every(role=>['front','rear','enemy'].includes(role))&&supportsRow(unit,unit.row)&&
        [unit.powerId,unit.powerSystem].every(value=>value===null||typeof value==='string'&&value.length>0&&value.length<=100)&&
        Array.isArray(unit.tags)&&unit.tags.every(key)&&
        (unit.formationCost===null||number(unit.formationCost)), '참가자 ID, 기믹 태그 또는 자원이 올바르지 않습니다.');
      ids.add(unit.id);
      if(!session.enemies.includes(unit)){
        check(!characterIds.has(unit.characterId),'동일 캐릭터를 두 슬롯에 배치할 수 없습니다.');
        characterIds.add(unit.characterId);
      }
      if(session.rear.includes(unit)){
        check(unit.row==='rear'&&unit.side==='party'&&unit.hp===undefined&&unit.zones===undefined&&unit.energy===undefined&&
          Array.isArray(unit.actions)&&record(unit.actionState),'후방 참가자 정보가 올바르지 않습니다.');
        const actions=new Set();
        for(const action of unit.actions){
          check(key(action.id)&&!actions.has(action.id)&&TARGETS.includes(action.target)&&
            (action.limit==null||number(action.limit,1,999))&&(action.cooldown==null||number(action.cooldown,0,999)),
            '후방 행동이 올바르지 않습니다.');
          if(action.cost!=null)check(record(action.cost)&&key(action.cost.key)&&own(unit.counters,action.cost.key)!=null&&number(action.cost.amount),
            '후방 행동 비용이 올바르지 않습니다.');
          const saved=own(unit.actionState,action.id);
          check(record(saved)&&number(saved.uses)&&number(saved.availableTurn,1),'후방 행동 기록이 올바르지 않습니다.');
          effectList(action.effects);
          actions.add(action.id);
        }
        continue;
      }
      check(number(unit.maxHp,1)&&number(unit.hp,0,unit.maxHp)&&number(unit.block,0,modern?Number.MAX_SAFE_INTEGER:1000000)&&record(unit.statuses),
        '전방 또는 적 체력, 방어도, 상태가 올바르지 않습니다.');
      if(rules.defenseRates){
        const d=unit.defense;
        check(record(d)&&d.baseRate===(own(rules.defenseRates,unit.powerId)??0)&&
          ['glow','rateBonus','temporaryDexterity'].every(field=>number(d[field],0,safeMax))&&
          number(d.remainder,0,5)&&Number.isSafeInteger(unit.block+d.glow)&&Number.isSafeInteger(d.baseRate+d.rateBonus)&&
          (!session.result||!d.glow&&!d.rateBonus&&!d.remainder&&!d.temporaryDexterity),
          '잔광 또는 일시 기량 저장 정보 오류입니다.');
      }else check(unit.defense==null,'이 규칙에서는 방어 확장 데이터를 사용할 수 없습니다.');
      check(rules.growth?validGrowth(unit.growth,!!session.result):unit.growth==null,'전투 지속 강화 저장 정보 오류입니다.');
      check(rules.heat&&unit.row==='front'&&unit.powerId==='ember'?RPG.BattleHeat.valid(unit.heat,!!session.result):
        unit.heat==null,'잔열 저장 정보 오류입니다.');
      check(rules.knot&&unit.row==='front'&&unit.powerId==='gravity'?RPG.BattleKnot.valid(unit.knot,session):
        unit.knot==null,'결속과 간섭 저장 정보 오류입니다.');
      if(modern)check(validModifiers(unit.modifiers)&&['none','immune'].includes(unit.stunPolicy)&&number(unit.stunCharges,0,999)&&
        number(unit.stunnedTurn,0,session.turn)&&number(unit.stunResistUntil,0,session.turn+1),'공격 보정 또는 기절 기록 오류입니다.');
      for(const [id,status] of Object.entries(unit.statuses))
        check(key(id)&&statusDef(rules,id)&&number(status.stacks,1,rules.heat&&id==='burn'?safeMax:1000000)&&
          (!modern||number(status.born,1,status.applicationEvent)&&
            (id!=='stun'||number(status.eligibleTurn,1,session.turn+1)))&&
          (status.duration===null||number(status.duration,1,999))&&key(status.origin)&&
          number(status.applicationEvent,1,session.sequence)&&[status.source,status.owner].every(ref=>ref===null||unitById(session,ref)),
          '전투 상태이상이 올바르지 않습니다.');
      if(rules.knot)for(const [id,status] of Object.entries(unit.statuses)){
        if(id==='collapse')check(unit.side==='enemy'&&status.stacks===1&&status.duration===null&&
          status.expiresPartyTurn===session.turn&&!session.result&&
          (rules.relics?[3000,5000].includes(status.damageRate):status.damageRate==null),'붕괴 만료 턴 저장 정보 오류입니다.');
        if(status.knotSources!=null)check(statusDef(rules,id).polarity==='harmful'&&unit.side==='enemy'&&
          Array.isArray(status.knotSources)&&new Set(status.knotSources).size===status.knotSources.length&&
          status.knotSources.every(id=>session.front.some(owner=>owner.id===id&&owner.knot)),
          '상태 출처 저장 정보 오류입니다.');
      }
      if(session.enemies.includes(unit)){
        check(unit.row==='enemy'&&unit.side==='enemy'&&Array.isArray(unit.pattern)&&unit.pattern.length&&
          number(unit.intent,0,unit.pattern.length-1),'적 행동 정보가 올바르지 않습니다.');
        for(const action of unit.pattern){
          if(modern)check(action.attack==null||typeof action.attack==='boolean','적 행동 분류 오류입니다.');
          if(modern)check((action.scope==null||['single','multiple','all'].includes(action.scope))&&
            (action.targetCount==null||number(action.targetCount,2,DEFAULTS.front)),'적 행동 범위 오류입니다.');
          check(['first','lowestHp'].includes(action.target??'first'),'적 대상 규칙이 올바르지 않습니다.');
          effectList(action.effects);
        }
        continue;
      }
      const turnLimit=rules.tactics?safeMax:99;
      check(unit.row==='front'&&unit.side==='party'&&number(unit.maxEnergy,0,turnLimit)&&number(unit.energy,0,rules.id==='far-light-reboot04-dev-v1'?safeMax:unit.maxEnergy)&&
        number(unit.drawCount,0,turnLimit)&&record(unit.zones),'교전조 자원 또는 카드 영역이 올바르지 않습니다.');
      check(rules.tactics?RPG.BattleTactics.valid(unit,session,rules):unit.tactics==null,'개인 전술 저장 정보 오류입니다.');
      if(unit.resources!=null)check(modern&&validResources(unit.resources,rules),'고유 자원 저장 형식 오류입니다.');
      for(const zone of ZONES){
        check(Array.isArray(unit.zones[zone])&&unit.zones[zone].length<=(modern?(zone==='hand'?Common.handLimit:2000):200),'카드 영역이 올바르지 않습니다.');
        for(const card of unit.zones[zone]){
          ownedCard(rules,card);
          check(card.ownerId===unit.id&&!cardIds.has(card.id),'카드 소유권 또는 인스턴스 중복 오류입니다.');
          const cardDefinition=own(rules.cards,card.definitionId);
          const requiredPower=cardDefinition?.powerId;
          check(!cardDefinition?.characterId||cardDefinition.characterId===unit.characterId&&unit.companion,
            '동료 전용 카드 소유자가 일치하지 않습니다.');
          check(!requiredPower||requiredPower===unit.powerId,'이 능력 전용 카드는 소유할 수 없습니다.');
          check(own(rules.cards,card.definitionId).ownership!=='battle'||card.generated===true,'전투 전용 카드는 생성 인스턴스만 허용합니다.');
          validateModifier(rules,card);
          if(modern)check(card.generated==null||card.generated===true,'생성 카드 기록이 올바르지 않습니다.');
          cardIds.add(card.id);
        }
      }
    }
    if(modern){
      check(number(session.cardSerial,0,Number.MAX_SAFE_INTEGER)&&record(session.stats)&&record(session.stats.units)&&
        countersValid(session.stats.cards)&&countersValid(session.stats.statuses),'누적 통계 형식 오류입니다.');
      const battlers=[...session.front,...session.enemies];
      check(Object.keys(session.stats.units).length===battlers.length && battlers.every(unit=>{
        const entry=own(session.stats.units,unit.id);
        return record(entry)&&entry.maxHp===unit.maxHp&&number(entry.hpStart,0,unit.maxHp)&&
          [...Common.fields,...(rules.defenseRates?defenseFields:[]),...(rules.growth?growthStats:[]),
            ...(rules.heat?RPG.BattleHeat.stats:[]),...(rules.knot?RPG.BattleKnot.stats:[]),
            ...(rules.tactics?RPG.BattleTactics.stats:[])].every(field=>number(entry[field],0,safeMax));
      }),'참가자 통계 오류입니다.');
      check(session.front.filter(unit=>own(unit.statuses,'taunt')).length<=1,'유인 보유자가 중복되었습니다.');
    }
    validateHooks(session);
    if(Object.hasOwn(session,'canonRelics'))check(rules.id==='far-light-reboot04-dev-v1'&&
      root.Reboot04Relics?.valid(session),'현행 유물 저장 정보가 올바르지 않습니다.');
    check(session.selected===null||session.front.some(unit=>unit.id===session.selected),'선택한 전투원 ID가 올바르지 않습니다.');
    check(record(session.firings)&&Array.isArray(session.log)&&(rules.id==='far-light-reboot04-dev-v1'||session.log.length<=160),'전투 발동 기록이 올바르지 않습니다.');
    for(const [id,count] of Object.entries(session.firings))
      check(session.hooks.some(hook=>hook.id===id)&&record(count)&&number(count.turn,1,session.turn)&&number(count.turnUses)&&number(count.total),
        '반응 효과 발동 횟수가 올바르지 않습니다.');
    let previousEvent=0;
    for(const event of session.log){
      check(record(event)&&EVENTS.includes(event.at)&&number(event.id,previousEvent+1,session.sequence)&&
        number(event.turn,1,session.turn)&&typeof event.origin==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,119}$/.test(event.origin)&&
        (event.parent===null||number(event.parent,1,event.id-1))&&
        [event.source,event.owner,event.target].every(ref=>ref===null||unitById(session,ref)),
        '효과 기록이 올바르지 않습니다.');
      previousEvent=event.id;
    }
    check(session.result===outcome(session) &&
      (session.result?session.phase==='ended':session.phase==='party'&&alive(session.front.find(unit=>unit.id===session.selected))),
      '선택한 전투원 또는 승패 상태가 올바르지 않습니다.');
    return session;
  }
  function outcome(session) {
    if(!session.front.some(alive))return 'loss';
    if(session.en11?.escaped||!session.enemies.some(unit=>alive(unit)||unit.enemy?.critical))return 'win';
    return null;
  }
  function normalizeSelection(session) {
    if(!alive(session.front.find(unit=>unit.id===session.selected)))
      session.selected=session.front.find(alive)?.id??null;
  }

  function intentFor(session,enemy) {
    if(session.enemyControl)return RPG.EnemyBattle.intent(session,enemy);
    if(!alive(enemy)||session.result)return null;
    const action=enemy.pattern[enemy.intent];
    const party=session.front.filter(alive);
    if(!party.length)return null;
    const scope=action.scope??(action.effects.some(effect=>effect.type==='damage'&&effect.to==='allEnemies')?'all':'single');
    const ordinary=isAttack(action)&&scope==='single';
    const taunt=session.version===2&&ordinary?party.find(unit=>own(unit.statuses,'taunt')):null;
    const ranked=action.target==='lowestHp'?[...party].sort((a,b)=>a.hp-b.hp):party;
    const target=taunt||ranked[0];
    const targets=scope==='all'?party:scope==='multiple'?ranked.slice(0,action.targetCount??2):[target];
    return {scope,attack:ordinary,targetId:scope==='all'&&session.version===2?null:target.id,
      ...(enemy.growth?{originalTargetId:ranked[0].id,redirected:!!taunt&&taunt!==ranked[0]}:{}),
      targetIds:targets.map(unit=>unit.id),taunted:!!taunt,
      stunned:session.version===2&&own(enemy.statuses,'stun')?.eligibleTurn<=session.turn};
  }

  // Within one command, event work is FIFO. Reactions of a single event run in
  // descending priority, then declaration order. Ancestry belongs to the event.
  function runtime(session,rules,spend) {
    const modern=session.version===2;
    const definition=id=>statusDef(rules,id);
    const queue=[];
    const bump=(unit,field,amount)=>{
      const stats=unit&&session.stats?.units[unit.id];
      if(stats)stats[field]+=amount;
    };
    const tally=(table,id)=>{if(session.stats){const entries=session.stats[table];entries[id]=(entries[id]??0)+1;}};
    const inFlight=new Set();
    const triggers=new Map(EVENTS.map(event=>[event,[]]));
    for(const hook of session.hooks)triggers.get(hook.at).push(hook);
    for(const hooks of triggers.values())hooks.sort((a,b)=>(b.priority??0)-(a.priority??0));
    let budget=4096;
    const active=()=>!session.result;
    function charge() {
      if(spend)spend(1);
      else check(--budget>=0,'한 명령의 효과 처리 한도를 넘었습니다.');
    }
    function emit(at,context,unit,extra={}) {
      if(rules.id==='far-light-reboot04-dev-v1'&&at==='heatChanged'&&Object.is(extra.amount,-0))extra={...extra,amount:0};
      charge();
      const id=++session.sequence;
      if(session.enemyControl){
        const telemetry=session.enemyControl.telemetry;
        const combatEvents=['attackHit','statusApplied','statusPrevented','hpLost','cardDrawn','cardGenerated','cardDiscarded','cardExhausted'];
        if(combatEvents.includes(at)){
          const definition=own(rules.cards,extra.definition);
          const track=at.startsWith('card')?at+(definition?.tags?.includes('disruption')?'-disruption':'-ordinary'):at;
          telemetry[track]=(telemetry[track]??0)+1;
          if(at==='attackHit'){
            if(extra.amount>0&&!extra.hpLost)telemetry.fullBlock=(telemetry.fullBlock??0)+1;
            if(extra.calculated>0&&extra.amount===0&&RPG.EnemyBattle.isImmune(unit))
              telemetry.damageImmune=(telemetry.damageImmune??0)+1;
            telemetry.overkill=(telemetry.overkill??0)+(extra.overkill??0);
          }
        }
      }
      queue.push({
        id, parent:context.parent??null, at, turn:session.turn, phase:session.phase,
        source:context.source??null, owner:context.owner??null, origin:context.origin,
        target:unit?.id??null, ...(context.executionId?{executionId:context.executionId,replica:!!context.replica}:{}),
        ...extra, path:context.path??[]
      });
      return id;
    }
    function finish(context) {
      if(!active())return;
      const result=outcome(session);
      if(session.en11?.flagDue&&!session.en11.flagUsed&&result!=='loss'){
        const living=session.front.filter(alive).sort((a,b)=>a.hp*b.maxHp-b.hp*a.maxHp);
        if(living.length){
          session.en11.flagUsed=true;
          heal(living[0],4,cause('relic:S17',null,living[0]));drain();
        }
      }
      if(!result)return;
      if(result==='win')relics?.victory(context);
      const roster=session.front.find(actor=>actor.characterId==='baekha'&&actor.companion);
      if(roster)roster.companion.slots.fill(null);
      const keeper=spiritOwner();
      if(keeper)for(const key of ['onyx','pebbles'])cancelSpirit(keeper,key,'battle-end',context);
      for(const member of session.front)if(member.companion?.intercept)delete member.companion.intercept;
      for(const member of session.front)if(member.companion?.drawLockedTurn)delete member.companion.drawLockedTurn;
      if(session.en11){
        const q=session.en11;
        q.settlement??={kind:q.escaped?'escape':result,baseReward:result==='win'?session.eciEncounter?.id??q.encounter:null,count:1};
        q.omen=null;
      }
      session.result=result;
      session.phase='ended';
      if(rules.id==='far-light-reboot04-dev-v1'){
        for(const unit of session.rear)for(const state of Object.values(unit.actionState))state.availableTurn=session.turn;
      }
      for(const unit of session.front)if(unit.characterId==='risha'&&unit.companion){
        unit.companion.tenacity=0;unit.companion.carry=0;
        if(unit.companion.overlife){
          unit.maxHp-=unit.companion.overlife;
          unit.hp=Math.min(unit.hp,unit.maxHp);
          session.stats.units[unit.id].maxHp=unit.maxHp;
          delete unit.companion.overlife;
        }
      }
      for(const unit of session.front)if(unit.characterId==='borden'&&unit.companion){
        unit.companion.luck=0;unit.companion.draws=0;unit.companion.last=null;
      }
      if(modern)for(const unit of [...session.front,...session.enemies]){
        changeBlock(unit,-unit.block,context);
        if(unit.defense){
          changeAfterglow(unit,-unit.defense.glow,context,'battle-end');
          unit.defense.remainder=0;
          unit.defense.rateBonus=0;
          changeTemporaryDexterity(unit,-unit.defense.temporaryDexterity,context);
        }
        if(unit.growth)unit.growth=newGrowth();
        heat?.clear(unit,context);
        for(const id of Object.keys(unit.statuses))expire(unit,id,context,'battle-end');
        if(unit.knot)unit.knot=RPG.BattleKnot.blank();
        tactics?.clear(unit);
        unit.stunnedTurn=0;unit.stunResistUntil=0;
      }
      for(const unit of session.front)for(const [id,data] of Object.entries(unit.resources??{})){
        changeResource(unit,id,-data.current,context,'battle-end');
        data.maxBonus=0;data.attackBonusDelta=0;
      }
      emit('battleEnd',context,null,{result});
    }
    function candidates(anchor,selector,context) {
      const reference=unitById(session,context.triggerSource??context.source);
      if(selector==='self')return [anchor];
      if(selector==='source')return [reference];
      if(selector==='target')return [unitById(session,context.target)];
      if(selector==='allTargets')return (context.targets??[]).map(id=>unitById(session,id));
      const ally=anchor?.side==='enemy'?session.enemies:session.front;
      const opposition=anchor?.side==='enemy'?session.front.filter(p=>!p.captive):session.enemies;
      if(selector==='otherAllies')return ally.filter(u=>u!==anchor);
      return selector==='allAllies'?ally.filter(x=>!x.captive):opposition;
    }
    function contentExhausted(unit,card,context){
      if(rules.id!=='far-light-reboot04-dev-v1')return;
      if(active()&&alive(unit)&&unit.characterId==='sirius'&&unit.companion?.passive==='lossless'&&
        own(rules.cards,card.definitionId).tags?.includes('disruption')){
        changeBlock(unit,Common.block(2,unit,false),{...cause('passive:sirius-lossless',unit),parent:context.parent});
        drain();
      }
      canon?.exhausted(unit,context);
      if(own(rules.cards,card.definitionId).tags?.includes('disruption')){
        canon?.disruptionExhausted(unit,context);
        if(unit.characterId==='sirius'&&unit.companion)for(const installed of playedInstalls(unit,'frontline-sirius-loss-capital')){
          const state=unit.companion.lossCarry??={};
          const count=(state[installed.id]??0)+1;
          if(count<3)state[installed.id]=count;
          else {delete state[installed.id];changeEnergy(unit,1,{...cause('install:sirius-loss-capital',unit),parent:context.parent});}
        }
      }
    }
    function moveCard(unit,to,context,card,reason='effect',from='hand') {
      const pile=unit.zones[from],index=card?pile.indexOf(card):0;
      if(index<0||!pile.length)return false;
      const [instance]=pile.splice(index,1);
      unit.zones[to].push(instance);
      const parent=emit(to==='exhaust'?'cardExhausted':'cardDiscarded',context,unit,{card:instance.id,definition:instance.definitionId,
        ...(tactics?{reason}:{})});
      tactics?.cardMoved(unit,instance,to,reason,context,parent);
      relics?.moved(unit,to,{...context,parent});
      if(to==='exhaust')contentExhausted(unit,instance,{...context,parent});
      return true;
    }
    function draw(unit,amount,context,first=false) {
      if(unit.captive)return;
      if(unit.characterId==='baekha'&&unit.companion?.drawLockedTurn===session.turn)return;
      const {draw,hand,discard}=unit.zones;
      for(let i=0;i<amount;i++){
        if(modern&&hand.length>=Common.handLimit)break;
        if(!draw.length){
          draw.push(...discard.splice(0));shuffle(session,draw);
          tactics?.drawRefill(unit,draw.length,context);
          relics?.reshuffle(unit,draw.length,context);
          if(draw.length)canon?.reshuffled(unit,context);
        }
        if(!draw.length)break;
        let index=draw.length-1;
        if(modern&&first&&rules.id!=='far-light-reboot04-dev-v1'){
          const preferred=draw.findLastIndex(card=>hasKeyword(cardFace(rules,card),'innate'));
          if(preferred!==-1)index=preferred;
        }
        const [card]=draw.splice(index,1);
        hand.push(card);
        const parent=emit('cardDrawn',context,unit,{card:card.id,definition:card.definitionId});
        if(unit.characterId==='sirius'&&unit.companion&&own(rules.cards,card.definitionId).tags?.includes('disruption'))
          for(const installed of playedInstalls(unit,'frontline-sirius-error-detect'))
            changeBlock(unit,Common.block(cardFace(rules,installed).ward,unit,false),{...cause('install:sirius-error-detect',unit),parent});
        if(context.slashDraw&&card.definitionId==='frontline-baekha-slash')context.slashDraw.count++;
        const reporter=unit.characterId==='borden'&&unit.companion&&alive(unit)&&
          (context.fromCard&&context.origin.startsWith('card:')||context.bordenCardDraw)?unit:null;
        if(reporter){
          for(const install of playedInstalls(reporter,'frontline-borden-trending')){
            const ledger=reporter.companion.trending??={};
            const count=(ledger[install.id]??0)+1;
            if(count===4){delete ledger[install.id];changeEnergy(reporter,1,{...cause('install:borden-trending',reporter),parent});}
            else ledger[install.id]=count;
          }
        }
        if(reporter?.companion.passive==='veteran'&&++reporter.companion.draws===6){
          reporter.companion.draws=0;
          changeEnergy(reporter,1,{...cause('passive:borden-veteran',reporter),parent});
        }
      }
    }
    function changeEnergy(unit,amount,context) {
      if(!unit.zones)return;
      const prior=unit.energy;
      const louisGrant=rules.id==='far-light-reboot04-dev-v1'&&context.origin==='support:louis-active'&&amount>0;
      const relicGrant=amount>0&&context.origin.startsWith('relic:fl_relic_')&&session.canonRelics;
      const limit=louisGrant||relicGrant?safeMax:enemyRuntime&&amount>0?Math.max(prior,RPG.EnemyBattle.partyEnergy(unit)):
        rules.id==='far-light-reboot04-dev-v1'?Math.max(prior,unit.maxEnergy):unit.maxEnergy;
      unit.energy=Math.min(limit,Math.max(0,prior+amount));
      const delta=unit.energy-prior;
      if(amount>0)bump(unit,'energyOverflow',amount-delta);
      if(delta){
        bump(unit,delta>0?'energyGained':'energySpent',Math.abs(delta));
        emit(delta>0?'energyGained':'energySpent',context,unit,{amount:Math.abs(delta)});
      }
    }
    function changeBlock(unit,amount,context,absorbing=false) {
      const prior=unit.block;
      unit.block=Math.min(modern?Number.MAX_SAFE_INTEGER:1000000,Math.max(0,prior+amount));
      const delta=unit.block-prior;
      if(delta){
        bump(unit,delta>0?'blockGained':absorbing?'blockAbsorbed':'blockExpired',Math.abs(delta));
        const parent=emit(delta>0?'blockGained':'blockLost',context,unit,{amount:Math.abs(delta)});
        if(delta>0)canon?.assisted(unit,context);
        if(delta>0&&context.fromCard&&context.origin.startsWith('card:')){
          const keeper=spiritOwner();
          if(alive(keeper)&&keeper.companion.passive==='earth'&&keeper.companion.pebbles?.target===unit.id)
            putStatus(unit,{key:'thorns'},1,{...cause('passive:rubelia-earth',keeper,unit),parent});
        }
      }
      if(relics&&delta>0)relics.awardedBlock(unitById(session,context.source),unit,delta,context);
      return delta;
    }
    function updateGrowth(unit,key,amount,context){
      check(unit.growth,'지속 강화 규칙이 필요합니다.');
      if(key==='breakthrough')unit.growth.breakthrough.push({threshold:amount,remainder:0});
      else unit.growth[key]+=amount;
      emit('growthChanged',context,unit,{effect:key,amount});
    }
    function growthBlock(unit,key,amount,context){
      if(amount<=0)return;
      const parent=emit('growthTriggered',context,unit,{effect:key,amount});
      const actual=changeBlock(unit,Common.block(amount,unit,false),{...context,parent});
      bump(unit,key+'Block',actual);
    }
    function breakthrough(unit,amount,context){
      if(!unit.growth||!amount)return;
      let reward=0;
      for(const track of unit.growth.breakthrough){
        const total=track.remainder+amount;
        reward+=Math.floor(total/track.threshold);
        track.remainder=total%track.threshold;
      }
      if(unit.growth.breakthrough.length)emit('growthTriggered',context,unit,{effect:'breakthrough',amount,reward});
      if(reward){
        bump(unit,'breakthroughStrength',reward);
        putStatus(unit,{key:'strength'},reward,context);
      }
    }
    function currentMaxOut(unit){
      const momentum=resourceInfo(unit,'momentum');
      return momentum&&momentum.current===momentum.max?unit.growth?.maxOut??0:0;
    }
    function changeAfterglow(unit,delta,context,reason){
      const data=unit.defense;
      check(data&&number(data.glow+delta,0,safeMax)&&number(unit.block+data.glow+delta,0,safeMax),'잔광 정수 범위를 벗어났습니다.');
      data.glow+=delta;
      const field={passive:'afterglowPassive',absorb:'afterglowAbsorbed',consume:'afterglowSpent','battle-end':'afterglowExpired'}[reason];
      if(field)bump(unit,field,Math.abs(delta));
      if(delta>0)bump(unit,'afterglowGained',delta);
      if(delta||reason==='passive'||reason==='rate')emit('afterglowChanged',context,unit,
        {amount:delta,reason,current:data.glow,remainder:data.remainder,rate:data.baseRate+data.rateBonus});
      return -delta;
    }
    function changeTemporaryDexterity(unit,delta,context){
      if(!delta)return;
      unit.defense.temporaryDexterity+=delta;
      emit('temporaryDexterityChanged',context,unit,{amount:delta,current:unit.defense.temporaryDexterity});
    }
    function loseHp(unit,amount,context,kind,deferFinish=false) {
      if(enemyRuntime&&kind!=='attack'&&amount>0)amount=enemyRuntime.indirectAmount(unit,amount,kind,context);
      const rawLoss=amount;
      if(session.en11&&kind==='indirect')amount=enemyRuntime.limitLoss(unit,amount);
      const pending=Math.min(unit.hp,amount);
      const damage=tactics?tactics.lethal(unit,pending,kind,context):pending;
      if(session.en11&&kind!=='special'&&rawLoss>0)emit('enDamage',context,unit,{kind,requested:rawLoss,cap:rawLoss-amount,prevented:pending-damage,overkill:amount-pending,actual:damage});
      if(damage<=0){
        if(pending>0&&kind==='indirect')heat?.recordDamage(unit,0,amount,context);
        return;
      }
      unit.hp-=damage;
      if(['attack','indirect'].includes(kind)&&!context.linkLoss){
        const biology=unit.characterId==='risha'?unit.companion:null;
        if(biology){
          const total=damage+biology.carry;
          biology.tenacity+=Math.floor(total/2);biology.carry=total%2;
        }
        if(kind==='attack'&&biology?.passive==='resolve'&&unit.hp>0&&unit.statuses.taunt&&context.actionMeter)
          context.actionMeter.rishaResolve=unit.id;
        if(context.rishaHit&&kind==='attack'&&unit.side==='enemy')context.rishaHit.hp+=damage;
      }
      if(kind==='attack'){
        bump(unit,'attack',damage);
        bump(unitById(session,context.source),'attackDealt',damage);
        emit('damageDealt',context,unit,{amount:damage});
        emit('damageTaken',context,unit,{amount:damage});
      }else if(kind==='indirect'&&!context.linkLoss){
        bump(unit,'indirect',damage);
        bump(unitById(session,context.source),'indirectDealt',damage);
        emit('indirectDamage',context,unit,{amount:damage});
      }else if(kind==='special'){
        emit('specialKO',context,unit,{amount:damage,reason:'oxygen'});
      }else if(!context.linkLoss){
        bump(unit,'hpSpent',damage);
        emit('hpSpent',context,unit,{amount:damage,voluntary:context.voluntary===true});
      }
      if(modern&&!context.linkLoss&&kind!=='special'){
        bump(unit,'hpLost',damage);
        const stat=session.stats.units[unit.id];
        if(stat.hpLossRound!==session.turn){
          stat.hpLossRound=session.turn;
          stat.roundHpLoss=0;
        }
        stat.roundHpLoss+=damage;
        stat.peakRoundHpLoss=Math.max(stat.peakRoundHpLoss,stat.roundHpLoss);
        emit('hpLost',context,unit,{amount:damage,damageType:kind,...(context.attackCard&&context.fromCard&&kind==='attack'?{cardAttack:true}:{})});
      }
      if(kind==='indirect'){heat?.recordDamage(unit,damage,amount,context);canon?.naturalBurn(unit,damage,context);}
      if(kind==='attack')knot?.damaged(unit,context,damage);
      enemyRuntime?.lost(unit,damage,kind,context);
      if(active()&&alive(unit)&&['attack','indirect'].includes(kind)&&!context.linkLoss)completeSpirit('onyx',unit,context);
      if(!alive(unit)){
        for(const member of session.front){
          const protection=member.companion?.intercept;
          if(!protection)continue;
          delete protection[unit.id];
          if(member===unit||!Object.keys(protection).length)delete member.companion.intercept;
        }
        if(unit.companion?.drawLockedTurn)delete unit.companion.drawLockedTurn;
        const swordMaster=session.front.find(actor=>actor.characterId==='baekha'&&actor.companion);
        if(swordMaster)swordMaster.companion.slots.forEach((slot,index)=>{
          const event=cause('sword:knockout',swordMaster);
          if(swordMaster===unit&&slot)swordSlot(swordMaster,index,null,'knockout',event);
          else if(slot===unit.id)swordSlot(swordMaster,index,'deployed','return',event);
        });
        const owner=spiritOwner();
        if(owner)for(const key of ['onyx','pebbles'])
          if(owner===unit||owner.companion[key]?.target===unit.id)cancelSpirit(owner,key,'knockout',context);
        if(unit.enemy&&context.origin==='enemy:absorb'){
          emit('sacrificed',context,unit,{life:unit.enemy.life});unit.enemy.retired='absorb';
          if(heat)expire(unit,'burn',context,'sacrifice');
          return damage;
        }
        if(session.en11&&unit.side==='party'&&(unit.captive||!session.front.some(x=>x.hp&&!x.captive))){
          for(const x of session.front)if(x.captive){const jail=unitById(session,x.captive);delete x.captive;if(jail){jail.hp=0;jail.enemy.retired='rescue';}}
        }
        if(enemyRuntime?.defeated(unit,context)){
          expire(unit,'thorns',context,'critical');knot?.defeated(unit,context);
          return damage;
        }
        bump(unit,'knockouts',1);
        if(modern)expire(unit,'taunt',context);
        emit('defeated',context,unit);
        if(unit.side==='enemy'){
          if(session.en11&&!unit.enemy.parent&&!session.en11.flagUsed&&session.canonRelics?.items.some(it=>root.Reboot04RelicDefinitions[it.id].code==='S17'))session.en11.flagDue=true;
          const killed=emit('enemyKilled',context,unit,heat?{burn:RPG.BattleHeat.stacks(unit)}:{});
          if(context.cardKills&&context.origin.startsWith('card:')&&['attack','indirect'].includes(kind)&&
              session.stats.units[unit.id].knockouts===1)context.cardKills.set(unit.id,killed);
        }
        if(heat)expire(unit,'burn',context,'defeated');
        knot?.defeated(unit,context);
        normalizeSelection(session);
        if(!deferFinish)finish(context);
      }
      return damage;
    }
    function hit(unit,amount,context,effect) {
      if(modern&&effect.damageType==='indirect'){
        if(effect.fromConsumed?.key==='burn'){
          check(number(amount,0,safeMax),'화상 폭발이 안전 정수 범위를 벗어났습니다.');
          loseHp(unit,amount,{...context,burnDamage:'explosion'},'indirect');
        }else loseHp(unit,amount,context,'indirect');
        return;
      }
      const source=unitById(session,context.source);
      if(source?.side==='enemy'&&unit.row==='front'){
        const bodyguard=session.front.find(member=>alive(member)&&!member.captive&&member.characterId==='risha'&&
          member.companion?.intercept?.[unit.id]===session.turn);
        if(bodyguard){
          emit('counterChanged',{...cause('risha:intercept',bodyguard,unit),parent:context.parent},bodyguard,{key:'interception',amount:1});
          if(context.actionMeter)context.actionMeter.intercepted=true;
          context={...context,beforeInterception:unit.id,target:bodyguard.id};
          unit=bodyguard;
        }
        if(unit.characterId==='sirius'&&unit.companion?.passive==='debtor'&&
            source.statuses.burn?.stacks>0&&context.actionMeter&&!context.actionMeter.debtor){
          context.actionMeter.debtor=true;
          changeBlock(unit,Common.block(3,unit,false),{...cause('passive:sirius-debtor',unit),parent:context.parent});drain();
        }
        if(session.operatorPassives&&!effect.pierce&&alive(unit)){
          const operator=session.rear.find(member=>member.characterId==='risha');
          const origin='passive:risha-guardian-advice';
          if(operator&&!session.log.some(event=>event.origin===origin&&event.target===unit.id)){
            const ward={...cause(origin,operator,unit),parent:context.parent};
            ward.parent=emit('counterChanged',ward,unit,{key:'guardianAdvice',amount:1});
            changeBlock(unit,Common.block(5,unit,false),ward);drain();
          }
        }
        completeSpirit('pebbles',unit,context);
      }
      const thorns=enemyRuntime?unit.statuses.thorns?.stacks??0:0;
      if(knot&&!enemyRuntime?.immune(unit)){
        knot.hit(unit,context);
        if(unit.statuses.collapse)context={...context,collapseDamage:true};
      }
      const maxOut=context.cardMaxOut??currentMaxOut(source);
      const modifiers=enemyRuntime?.attackValues(source,unit,context);
      const structuralAnalysis=session.operatorPassives&&session.rear.some(rear=>rear.characterId==='sirius')&&
        context.fromCard&&context.origin.startsWith('card:')&&source?.row==='front'&&unit.side==='enemy'&&
        unit.block>0&&!effect.pierce?2:0;
      const flat=(context.relicCard?.flat??0)+(modifiers?.flat??0)+structuralAnalysis+(canon?.followup(source,unit,amount,context)??0)+(canon?.tacticalStrike(source,unit,amount,context,effect)??0)+(canon?.boltBonus(source,unit,amount,context,effect)??0);
      const rateBonus=relics?.attackRate(source,unit)??0;
      if(context.relicCard?.bonus.length)for(const [id,value] of context.relicCard.bonus)
        relics.event(source,id,value,context,unit);
      const calculated=modern?Common.attack(amount+flat,context.release?null:source,unit,definition,maxOut+rateBonus,modifiers):amount;
      const total=enemyRuntime?enemyRuntime.limitHit(unit,calculated):calculated;
      const blockBefore=unit.block;
      const bypass=modern?Math.min(total,effect.pierce?.amount??Number(BigInt(total)*BigInt(effect.pierce?.rate??0)/10000n)):0;
      const blocked=Math.min(unit.block,total-bypass);
      const data=unit.defense;
      const glowAbsorbed=Math.min(data?.glow??0,total-bypass-blocked);
      const afterDefense=total-blocked-glowAbsorbed;
      const hpDamage=session.en11?enemyRuntime.limitLoss(unit,afterDefense):afterDefense;
      if(rateBonus){
        const nominal=Common.attack(amount+flat,source,unit,definition,maxOut,modifiers);
        const core=enemyRuntime?Math.min(total,nominal):nominal;
        const corePierce=Math.min(core,effect.pierce?.amount??Number(BigInt(core)*BigInt(effect.pierce?.rate??0)/10000n));
        const without=Math.max(corePierce,core-unit.block-(data?.glow??0));
        relics.event(source,'relic_role_attack_execution',Math.min(unit.hp,hpDamage)-Math.min(unit.hp,without),context,unit,
          {rate:rateBonus,attackDamage:total-core});
      }
      const involved=context.enemyCard;
      if(involved&&unit.side==='enemy'){
        involved.attackTargets.add(unit.id);
        if(total>0)involved.hits.set(unit.id,involved.hits.get(unit.id)??0);
      }
      let relicHitParent;
      if(modern){
        if(maxOut)bump(source,'maxOutHits',1);
        noteModifiers(source,['strength'],['attackFlat','attackIncrease','attackDecrease'],context);
        noteModifiers(unit,[],['takenIncrease','takenDecrease'],context);
        relicHitParent=emit('attackHit',context,unit,{amount:total,...(data?{pierced:bypass,blockAbsorbed:blocked,
          afterglowAbsorbed:glowAbsorbed,...(session.en11?{capBlocked:afterDefense-hpDamage}:{}),hpLost:tactics&&hpDamage>=unit.hp&&RPG.BattleTactics.info(unit)?.charges?
            unit.hp-1:Math.min(unit.hp,hpDamage)}:{}),...(enemyRuntime?{calculated,overkill:Math.max(0,hpDamage-unit.hp)}:{}),...(maxOut?{maxOut}:{})});
      }
      changeBlock(unit,-blocked,context,true);
      if(modern&&blocked)emit('blockAbsorbed',context,unit,{amount:blocked});
      if(!data){loseHp(unit,hpDamage,context,'attack');return;}
      if(glowAbsorbed)changeAfterglow(unit,-glowAbsorbed,context,'absorb');
      bump(unit,'defenseAbsorbed',blocked+glowAbsorbed);
      const burnedBefore=!!unit.statuses.burn?.stacks;
      const hpLost=loseHp(unit,hpDamage,context,'attack',true)??0;
      if(total>0&&burnedBefore&&unit.side==='enemy'&&source?.characterId==='sirius'&&source.companion&&alive(source)&&active())
        for(const installed of playedInstalls(source,'frontline-sirius-sirius-loan'))
          changeBlock(source,Common.block(cardFace(rules,installed).ward,source,false),
            {...cause('install:sirius-loan',source),parent:relicHitParent??context.parent});
      if(canon){
        const trigger={...context,parent:relicHitParent??context.parent};
        canon.hit(source,unit,hpLost,trigger);
        canon.trackCardHit(source,unit,total,hpLost,trigger);
        canon.fullBlock(source,unit,total,blocked,trigger);
        canon.absorbed(source,unit,blocked,trigger);
      }
      if(context.actionMeter)context.actionMeter.hp+=hpLost;
      if(total>0&&!hpLost)context.firstBlocked=true;
      if(involved&&involved.hits.has(unit.id))involved.hits.set(unit.id,involved.hits.get(unit.id)+hpLost);
      const glowBonus=relics?.glowBonus(unit)??0;
      const rate=data.baseRate+data.rateBonus+glowBonus;
      if(blocked&&rate){
        const earned=BigInt(blocked)*BigInt(rate)+BigInt(data.remainder);
        data.remainder=Number(earned%6n);
        const gained=Number(earned/6n);
        const remainder=data.remainder;
        changeAfterglow(unit,gained,context,'passive');
        if(glowBonus){
          const without=(earned-BigInt(blocked)*BigInt(glowBonus))/6n;
          relics.event(unit,'relic_hero_prism_lens',gained-Number(without),context,unit,{glow:gained,remainder});
        }
      }
      relics?.hit(source,unit,total,hpDamage,context);
      if(enemyRuntime&&total>0){
        const fullyBlocked=total>0&&(session.en11?.guardOnly?blocked===total:afterDefense===0);
        enemyRuntime.positiveHit(source,unit,total,hpLost,blockBefore>0&&unit.block===0&&blocked>0,{...context,fullyBlocked});
        if(thorns&&alive(source)){
          const thornsContext={...cause('enemy:thorns',unit,source),parent:context.parent};
          const actual=loseHp(source,thorns,thornsContext,'indirect',true)??0;
          enemyRuntime.event(unit,'thorns',actual,source,thornsContext);
        }
      }
      if(unit.growth?.mirror&&source?.row==='enemy'&&alive(source)&&unit.row==='front'&&total>0&&hpDamage===0){
        const hitId=emit('attackFullyBlocked',context,unit,{amount:total});
        const mirrorContext={...cause('mirror-armor',unit,source),parent:hitId,path:context.path};
        const amount=unit.growth.mirror;
        mirrorContext.parent=emit('growthTriggered',mirrorContext,source,{effect:'mirror',amount});
        bump(unit,'mirrorDamage',Math.min(source.hp,amount));
        loseHp(source,amount,mirrorContext,'indirect');
      }
      if(!context.release&&!context.actionMeter?.spiritCounter)finish(context);
    }
    function noteStatus(unit,id,context) {
      tally('statuses',id);
      emit('statusTriggered',context,unit,{status:id});
    }
    function noteModifiers(unit,plain,fields,context) {
      for(const id of Object.keys(unit?.statuses??{})){
        if(plain.includes(id)||fields.some(field=>definition(id).modifiers?.[field]))noteStatus(unit,id,context);
      }
    }
    function expire(unit,id,context,reason='remove') {
      const status=own(unit.statuses,id);
      if(!status)return;
      delete unit.statuses[id];
      const parent=emit('statusRemoved',context,unit,{status:id});
      if(heat&&id==='burn'&&reason)heat.change(unit,{...context,parent},reason,status.stacks,0);
      if(knot&&reason)knot.removed(unit,id,status,{...context,parent},reason);
    }
    function adjustStack(unit,id,context) {
      const status=own(unit.statuses,id);
      if(!status)return;
      if(--status.stacks===0)expire(unit,id,context);
    }
    function putStatus(unit,effect,amount,context) {
      const id=effect.key,spec=definition(id),old=own(unit.statuses,id);
      check(spec,'상태이상 정의가 없습니다.');
      if(amount<=0||id==='submerge'&&unit.row!=='front')return;
      if(enemyRuntime?.immune(unit)&&spec.polarity==='harmful'){
        emit('statusPrevented',context,unit,{status:id,reason:'permanent-immunity'});return;
      }
      if(knot&&!knot.attempt(unit,id,old,context))return;
      if(modern&&id==='stun'){
        if(unit.stunPolicy==='immune'||unit.stunResistUntil>=session.turn||old){
          const parent=emit('statusPrevented',context,unit,{status:id,reason:'stun-resistance'});
          knot?.blocked(unit,id,old,{...context,parent},'stun-resistance');return;
        }
        if(unit.stunCharges){
          unit.stunCharges--;
          const parent=emit('statusPrevented',context,unit,{status:id,reason:'stun-charge'});
          knot?.blocked(unit,id,old,{...context,parent},'stun-charge');return;
        }
      }
      if(modern&&spec.polarity==='harmful'&&own(unit.statuses,'immunity')){
        noteStatus(unit,'immunity',context);
        adjustStack(unit,'immunity',context);
        const parent=emit('statusPrevented',context,unit,{status:id,reason:'immunity'});
        if(heat&&id==='burn')heat.change(unit,{...context,parent},'blocked',old?.stacks??0,old?.stacks??0,
          {requested:amount,operation:context.burnKind??'apply'});
        knot?.blocked(unit,id,old,{...context,parent},'immunity');
        return;
      }
      if(modern&&id==='taunt'){
        check(unit.row==='front','유인은 전방 아군에게만 적용됩니다.');
        for(const other of session.front)if(other!==unit)expire(other,id,context);
      }
      const enhancement=canon?.enhanceStatus(unit,id,context)??0;
      amount+=enhancement;
      if(effect.duration!=null&&enhancement)effect={...effect,duration:effect.duration+enhancement};
      let stacks=Math.min(1000000,(old?.stacks??0)+amount);
      if(heat&&id==='burn'){
        stacks=(old?.stacks??0)+amount;
        check(number(stacks,1,safeMax),'화상 정수 범위를 벗어났습니다.');
      }
      let duration=id==='rubeliaSilence'?1:effect.duration??null;
      const source=relics?unitById(session,context.source):null;
      const relicDuration=relics?.beforeStatus(source,unit,id,unit.statuses,context)??0;
      const addedDuration=knot?.distortion(unit,id,context)??0;
      if(modern){
        if(spec.stack==='duration'){stacks=1;duration=Math.min(999,(old?.duration??0)+(effect.duration??amount)+addedDuration+relicDuration);}
        else if(spec.stack==='refresh'){stacks=1;duration=effect.duration??1;}
        else if(spec.stack==='unique'){stacks=1;duration=null;}
        else if(!spec.stack)duration=old?.duration===null||duration===null?null:Math.max(old?.duration??0,duration);
        else duration=['thorns','rubeliaSilence'].includes(id)?1:null;
      }else duration=old?.duration===null||duration===null?null:Math.max(old?.duration??0,duration);
      const applicationEvent=emit('statusApplied',context,unit,{status:id,amount});
      unit.statuses[id]={stacks,duration,source:context.source??null,owner:context.owner??null,
        origin:context.origin,applicationEvent};
      if(modern){
        unit.statuses[id].born=old?.born??applicationEvent;
        if(id==='stun')unit.statuses[id].eligibleTurn=session.turn+
          (session.phase==='opening'?0:unit.side==='party'||session.phase==='enemy'?1:0);
      }
      if(relics&&id==='collapse'){
        const rate=relics.collapseRate(source);
        unit.statuses[id].damageRate=rate;
        if(rate!==3000)relics.event(source,'relic_hero_gravity_event_core',rate-3000,{...context,parent:applicationEvent},unit,{rate});
      }
      if(heat&&id==='burn')heat.change(unit,{...context,parent:applicationEvent},context.burnKind??'apply',old?.stacks??0,stacks);
      const appliedBonus=Math.min(addedDuration,Math.max(0,(duration??0)-(old?.duration??0)-(effect.duration??amount)-relicDuration));
      knot?.applied(unit,id,old,unit.statuses[id],{...context,parent:applicationEvent},appliedBonus);
      if(id==='collapse'&&!old)canon?.collapseApplied(context.source,unit,{...context,parent:applicationEvent});
      if(spec.polarity==='harmful')canon?.harmfulApplied(unit,{...context,parent:applicationEvent});
      if(id==='protection'&&((duration??stacks)>(old?.duration??old?.stacks??0))){
        canon?.assisted(unit,context);
        canon?.receivedProtection(unit,{...context,parent:applicationEvent});
        canon?.rishaProtection(unit,{...context,parent:applicationEvent});
      }
    }
    function triggerStatus(unit,id,context) {
      const status=own(unit.statuses,id);
      if(!status||!alive(unit)||!active())return;
      const cause={...context,source:status.source,owner:status.owner,origin:'status:'+id,target:unit.id,
        parent:context.parent??status.applicationEvent,stacks:status.stacks};
      tally('statuses',id);
      cause.parent=emit('statusTriggered',cause,unit,{status:id,amount:status.stacks});
      if(id==='regeneration')apply({type:'heal',amount:status.stacks},unit,cause);
      else loseHp(unit,status.stacks,cause,'indirect');
      if(active()&&own(unit.statuses,id)===status)adjustStack(unit,id,cause);
    }
    function generate(unit,effect,amount,context) {
      if(!unit.zones)return;
      if(effect.definitionId==='frontline-baekha-slash'&&context.fromCard&&context.source===unit.id&&context.origin.startsWith('card:'))
        amount+=playedInstalls(unit,'frontline-baekha-bright-sword').length;
      for(let i=0;i<amount;i++){
        if(!active())break;
        charge();
        let id;
        do{id='generated:'+(++session.cardSerial);}
        while(inFlight.has(id)||session.front.some(actor=>ZONES.some(zone=>actor.zones[zone].some(card=>card.id===id))));
        let zone=effect.zone??'hand';
        if(zone==='hand'&&unit.zones.hand.length>=Common.handLimit)zone='discard';
        const card=ownedCard(rules,{id,definitionId:effect.definitionId,ownerId:unit.id,version:effect.version});
        const pile=unit.zones[zone],instance={...card,temporary:{},generated:true};
        if(zone==='draw'&&effect.position==='bottom')pile.unshift(instance);
        else if(zone==='draw'&&effect.position==='random'){
          session.rng=(Math.imul(1664525,session.rng)+1013904223)>>>0;
          pile.splice(Math.floor(session.rng/0x100000000*(pile.length+1)),0,instance);
        }else pile.push(instance);
        const generatedEvent=emit('cardGenerated',context,unit,{card:id,definition:card.definitionId,zone});
        if(unit.characterId==='sirius'&&unit.companion&&alive(unit)&&own(rules.cards,card.definitionId).tags?.includes('disruption'))
          for(const installed of playedInstalls(unit,'frontline-sirius-pass-loss'))
            effects([{type:'damage',to:'allEnemies',damageType:'indirect',amount:cardFace(rules,installed).damage}],unit,
              {...cause('install:sirius-pass-loss',unit),parent:generatedEvent},true);
        canon?.generated(unit,instance,own(rules.cards,card.definitionId),effect,zone,{...context,parent:generatedEvent});
      }
    }
    function changeResource(unit,id,delta,context,reason) {
      const data=own(unit.resources,id);
      check(data,'이 참가자는 해당 고유 자원을 사용하지 않습니다.');
      const old=data.current,limit=data.max+data.maxBonus;
      data.current=Math.min(limit,Math.max(0,old+delta));
      if(delta||data.current!==old)emit('resourceChanged',context,unit,
        {resource:id,amount:data.current-old,current:data.current,max:limit,reason});
      return old-data.current;
    }
    function apply(effect,unit,context) {
      if(!unit || (!active()&&effect.type!=='counter'))return;
      if(session.en11&&unit.enemy?.hidden&&unitById(session,context.source)?.side==='party')enemyRuntime.reveal(unit);
      let amount=effect.amountFrom==='stacks'?(context.stacks??0):(effect.amount??(effect.fromConsumed?0:1));
      if(effect.personalScale){
        const owner=unitById(session,context.source),{field,per}=effect.personalScale;
        amount+=(field==='completed'?owner?.tactics?.completed??0:owner?.zones?.[field]?.length??0)*per;
      }
      if(effect.targetStacks)amount+=own(unit.statuses,effect.targetStacks)?.stacks??0;
      if(effect.baseTarget){
        const {kind,per,status,multiplier}=effect.baseTarget;
        if(kind==='harmfulCount')amount+=Object.keys(unit.statuses??{}).filter(id=>definition(id)?.polarity==='harmful').length*per;
        else if(own(unit.statuses,status))amount*=multiplier;
      }
      if(effect.fromDefense){
        const defense=defenseInfo(unitById(session,context.source));
        check(defense,'방어 참조에 필요한 전투 정보가 없습니다.');
        const {field,rate=10000,cap,min}=effect.fromDefense;
        amount+=min==null?Math.min(cap??safeMax,fraction(defense[field],rate,10000)):
          defense[field]>=min?cap:0;
        check(number(amount,0,safeMax),'방어 기반 효과가 안전 정수 범위를 벗어났습니다.');
      }
      if(effect.fromConsumed){
        const {key,per,attackBonus}=effect.fromConsumed;
        const snapshot=own(context.spent,key);
        check(snapshot,'카드 해상 중 소비를 먼저 기록해야 합니다.');
        amount+=snapshot.amount*(per+(attackBonus?snapshot.attackBonus:0));
      }
      if(effect.type==='counter'){
        const old=own(unit.counters,effect.key)??0;
        unit.counters[effect.key]=Math.min(1000000,Math.max(0,old+amount));
        const delta=unit.counters[effect.key]-old;
        if(delta)emit('counterChanged',context,unit,{counter:effect.key,amount:delta});
        return;
      }
      if(unit.row==='rear')return;
      if(effect.type==='revive'){
        if(unit.row==='front'&&!alive(unit)&&amount>0){
          unit.hp=Math.min(unit.maxHp,amount);
          tactics?.revive(unit);
          emit('revived',context,unit,{amount:unit.hp});
        }
        return;
      }
      if(!alive(unit))return;
      switch(effect.type){
        case 'installTactic':tactics.install(unit,effect.key,amount,context);break;
        case 'reserveEnergy':
          check(unit.tactics,'개인 자원 예약이 필요합니다.');
          unit.tactics.reserve+=amount;
          tactics.record(context,unit,'reservation',{amount,next:unit.tactics.reserve});
          break;
        case 'reformHand':tactics.reform(unit,context,moveCard);break;
        case 'rewindCard':tactics.rewind(unit,context.discardCardId,context);break;
        case 'cleanseHarmful':
          for(const id of Object.keys(unit.statuses))if(definition(id)?.polarity==='harmful')expire(unit,id,context,'cleanse');
          break;
        case 'knotBoost':knot.boost(unit,effect.key,amount,context);break;
        case 'phaseSupport':{
          const energy=unit.energy, hand=unit.zones.hand.length;
          changeEnergy(unit,1,context);
          draw(unit,amount,context);
          const source=unitById(session,context.source);
          bump(source,'phaseEnergy',unit.energy-energy);
          bump(source,'phaseDraw',unit.zones.hand.length-hand);
          emit('knotTriggered',context,unit,{effect:'phaseSupport',energy:unit.energy-energy,
            amount:unit.zones.hand.length-hand,requested:amount});
          break;
        }
        case 'burnDirect':heat.direct(unit,amount,context);break;
        case 'burnAmplify':heat.amplify(unit,effect.rate,context);break;
        case 'burnConsume':heat.consume(unit,effect.limit,context);break;
        case 'burnForce':heat.forced(unit,context);break;
        case 'heatBoost':
          check(unit.heat,'잔화 전용 강화입니다.');
          unit.heat[effect.key]+=amount;
          emit('heatChanged',context,unit,{reason:effect.key,amount,current:unit.heat.current,remainder:unit.heat.remainder});
          break;
        case 'growth':updateGrowth(unit,effect.key,amount,context);break;
        case 'gainAfterglow':changeAfterglow(unit,amount,context,'explicit');break;
        case 'boostAfterglow':
          check(unit.defense?.baseRate,'잔광 패시브가 필요합니다.');
          unit.defense.rateBonus+=amount;
          changeAfterglow(unit,0,context,'rate');
          break;
        case 'convertDefense':{
          const delta=fraction(unit.block,effect.rate,10000);
          check(unit.defense,'방어 전환에 필요한 전투 정보가 없습니다.');
          if(delta){
            unit.block-=delta;
            unit.defense.glow+=delta;
            bump(unit,'defenseConverted',delta);
            emit('defenseConverted',context,unit,{amount:delta,block:unit.block,glow:unit.defense.glow});
          }
          break;
        }
        case 'temporaryDexterity':
          check(unit.defense,'일시 기량에 필요한 전투 정보가 없습니다.');
          changeTemporaryDexterity(unit,amount,context);
          break;
        case 'gainResource':changeResource(unit,effect.key,amount,context,'explicit');break;
        case 'consumeResource':{
          check(context.spent&&unit.id===context.source&&!own(context.spent,effect.key),'카드 소유자의 자원만 한 번 소비할 수 있습니다.');
          const data=resourceInfo(unit,effect.key);
          check(data,'이 참가자는 해당 고유 자원을 사용하지 않습니다.');
          const cost=Math.min(data.current,effect.limit??data.current);
          const spent=effect.key==='afterglow'?changeAfterglow(unit,-cost,context,'consume'):
            changeResource(unit,effect.key,-cost,context,'consume');
          if(unit.growth&&effect.key==='momentum')bump(unit,'momentumConsumed',spent);
          context.spent[effect.key]={amount:spent,attackBonus:data.attackBonus};
          break;
        }
        case 'boostResource':{
          const data=own(unit.resources,effect.key);
          check(data,'이 참가자는 해당 고유 자원을 사용하지 않습니다.');
          data.maxBonus+=effect.max??0;data.attackBonusDelta+=effect.attackBonus??0;
          emit('resourceChanged',context,unit,{resource:effect.key,amount:0,current:data.current,
            max:data.max+data.maxBonus,reason:'boost'});
          break;
        }
        case 'damage':hit(unit,Math.max(0,amount),context,effect);break;
        case 'hpLoss':if(modern)loseHp(unit,amount,context,'cost');break;
        case 'block':
          if(modern)noteModifiers(unit,context.fromCard?['dexterity','exposed']:['exposed'],[],context);
          const efficient=unit.companion?.passive==='efficiency'&&unit.companion.mode!=='off'?1:0;
          const beforeBlock=unit.block;
          changeBlock(unit,modern?Common.block(amount+efficient,unit,context.fromCard):Math.max(0,amount),context);
          if(unit.block>beforeBlock)canon?.cardProtection(unit,context);
          break;
        case 'heal':{
          const source=relics?unitById(session,context.source):null;
          const bonus=relics?.healBonus(source,unit,context)??0;
          const gain=heal(unit,amount+bonus,context);
          if(bonus)relics.event(source,'relic_role_support_medical',Math.max(0,gain-amount),context,unit);
          break;
        }
        case 'energy':changeEnergy(unit,amount,context);break;
        case 'draw':if(unit.zones)draw(unit,amount,context);break;
        case 'discard':
        case 'exhaust':
          if(unit.zones)for(let i=0;i<amount&&unit.zones.hand.length;i++)moveCard(unit,effect.type,context);
          break;
        case 'status':putStatus(unit,effect,amount,context);break;
        case 'removeStatus':expire(unit,effect.key,context);break;
        case 'cleanse':
        case 'dispel':
          if(modern)for(const id of effect.keys)
            if(definition(id)?.polarity===(effect.type==='cleanse'?'harmful':'beneficial'))expire(unit,id,context,effect.type);
          break;
        case 'generate':if(modern)generate(unit,effect,amount,context);break;
        case 'transformWater':{
          const hand=unit.zones.hand;
          for(let i=0;i<hand.length;i++){
            const original=hand[i];
            if(!own(rules.cards,original.definitionId).tags?.includes('disruption'))continue;
            charge();
            const transformed=ownedCard(rules,{id:original.id,ownerId:unit.id,
              definitionId:'frontline-rubelia-circulating-water'});
            hand[i]={...transformed,temporary:{},generated:true};
            emit('cardTransformed',context,unit,{card:original.id,definition:transformed.definitionId,
              previousDefinition:original.definitionId,zone:'hand'});
          }
          break;
        }
        case 'modifyCard':{
          const card=unit.zones?.hand[0];
          if(card){card.temporary={...card.temporary,...copy(effect.modifier)};validateModifier(rules,card);}
          break;
        }
      }
    }
    function spendLife(unit,amount,context){
      if(!amount)return;
      unit.companion.tenacity-=amount;
      context.tenacitySpent=(context.tenacitySpent??0)+amount;
      emit('counterChanged',context,unit,{key:'tenacity',amount:-amount});
    }
    function advanceLifeCounter(unit,id,amount,threshold){
      const state=unit.companion.lifeCounters??={};
      const sum=(state[id]??0)+amount;
      if(sum%threshold)state[id]=sum%threshold;else delete state[id];
      return Math.floor(sum/threshold);
    }
    function rishaInstallConsumption(unit,amount,context){
      for(const card of playedInstalls(unit,'frontline-risha-things-to-protect')){
        const count=advanceLifeCounter(unit,card.id,amount,5);
        for(let i=0;i<count&&active();i++)
          effects([{type:'status',to:'otherAllies',key:'protection',amount:1}],unit,
            {...cause('install:risha-things-to-protect',unit),parent:context.parent,rishaProtection:true},true);
      }
      for(const card of playedInstalls(unit,'frontline-risha-neural-implant')){
        const count=advanceLifeCounter(unit,card.id,amount,5);
        if(count)changeEnergy(unit,count,{...cause('install:risha-neural-implant',unit),parent:context.parent});
      }
    }
    function heal(unit,amount,context){
      const gain=Math.min(unit.maxHp-unit.hp,Math.max(0,amount));unit.hp+=gain;
      bump(unit,'healing',gain);bump(unit,'overheal',amount-gain);
      if(gain){
        if(unit.characterId==='risha'&&unit.companion&&active()){
          unit.companion.roundHeal+=gain;unit.companion.totalHeal+=gain;

        }
        const parent=emit('healed',context,unit,{amount:gain});
        if(unit.characterId==='risha'&&unit.companion&&active())for(const card of playedInstalls(unit,'frontline-risha-rise-strength')){
          const count=advanceLifeCounter(unit,card.id,gain,cardFace(rules,card).recoverAt);
          if(count)putStatus(unit,{key:'strength'},count,{...cause('install:risha-rise-strength',unit),parent});
        }
        canon?.healed(unit,{...context,parent});
      }
      if(modern&&amount>gain)emit('overhealed',context,unit,{amount:amount-gain});
      return gain;
    }
    function effects(list,anchor,context,resolve=false) {
      const snapshot=enemyRuntime?new Map(list.map(effect=>[effect,candidates(anchor,effect.to??'target',context).slice()])):null;
      for(const effect of list){
        for(const target of snapshot?.get(effect)??candidates(anchor,effect.to??'target',context)){
          const hits=modern&&['damage','burnForce'].includes(effect.type)?(effect.hits??1):1;
          for(let i=0;i<hits;i++){
            if(context.enemyAction&&effect.type==='generate'&&!alive(target))break;
            charge();
            apply(effect,target,context);
            if(session.en11&&anchor?.enemy?.definitionId==='pattern_reader'&&i===0&&hits===2&&context.firstBlocked)break;
            if(resolve){drain();if(!active())return;}
            if((rules.growth&&anchor?.row==='enemy'||enemyRuntime&&context.fromCard)&&!alive(anchor)&&!context.release)return;
            if(hits>1&&!alive(target))break;
          }
        }
        if(!active()&&resolve)break;
      }
    }
    function drain(){
      while(queue.length){
        const event=queue.shift();
        const {path,...entry}=event;
        session.log.push(entry);
        if(rules.id!=='far-light-reboot04-dev-v1'&&session.log.length>160)session.log.shift();
        for(const hook of triggers.get(event.at)){
          if(path.includes(hook.id)||hook.watch&&hook.watch!=='any'&&event[hook.watch]!==hook.owner ||
            hook.phase&&hook.phase!==event.phase ||
            hook.cardTag&&!own(rules.cards,event.definition)?.tags?.includes(hook.cardTag))continue;
          const owner=unitById(session,hook.owner);
          if(owner.row!=='rear'&&!alive(owner)&&!hook.whileDown)continue;
          if(hook.counter&&(own(owner.counters,hook.counter.key)??0)<hook.counter.min)continue;
          const counts=session.firings[hook.id]??{turn:session.turn,turnUses:0,total:0};
          if(counts.turn!==session.turn){counts.turn=session.turn;counts.turnUses=0;}
          if((hook.limitScope==='battle'?counts.total:counts.turnUses)>=(hook.limit??1))continue;
          counts.turnUses++;counts.total++;
          session.firings[hook.id]=counts;
          effects(hook.effects,owner,{
            source:owner.id,triggerSource:event.source,owner:owner.id,target:event.target,origin:hook.origin,parent:event.id,path:[...path,hook.id]
          });
        }
        heat?.react(event);
      }
    }
    const cause=(origin,unit,target=unit)=>({origin,source:unit?.id??null,owner:unit?.id??null,target:target?.id??null});
    function tick(units,timing) {
      for(const unit of units.filter(alive)){
        for(const id of Object.keys(unit.statuses)){
          if(!active()||!alive(unit))break;
          const status=own(unit.statuses,id),spec=definition(id);
          if(!status||spec.stack||(spec.tick??'end')!==timing)continue;
          const context={source:status.source,owner:status.owner,origin:'status:'+id,target:unit.id,
            parent:status.applicationEvent,stacks:status.stacks};
          effects(spec.effects??[],unit,context,true);
          if(modern)tally('statuses',id);
          if(active()&&own(unit.statuses,id)===status&&status.duration!==null&&--status.duration===0){
            expire(unit,id,context);drain();
          }
        }
      }
    }
    function consumeStun(unit) {
      const status=own(unit.statuses,'stun');
      if(!active()||!alive(unit)||!status||status.eligibleTurn>session.turn)return;
      const context={...cause('status:stun',unit),source:status.source,owner:status.owner,parent:status.applicationEvent};
      unit.stunnedTurn=session.turn;
      unit.stunResistUntil=session.turn+1;
      tally('statuses','stun');
      expire(unit,'stun',context);
      emit('actionSkipped',context,unit,{status:'stun'});
      drain();
    }
    function endSide(side,units,retained) {
      const ownEnd=side==='party'?session.front:session.enemies;
      const opposed=side==='party'?session.enemies:session.front;
      const before=new Map([...ownEnd,...opposed].map(unit=>[unit,
        Object.entries(unit.statuses).map(([id,status])=>[id,status.born])]));
      const context=unit=>cause(side+'-end',unit);
      for(const unit of units){
        if(unit.row!=='rear'&&!alive(unit))continue;
        emit('turnEnd',context(unit),unit);drain();if(!active())return;
      }
      if(side==='party'){
        if(enemyRuntime)for(const unit of ownEnd)for(const card of [...unit.zones.hand]){
          if(!active())return;
          if(!unit.captive&&alive(unit)&&unit.zones.hand.includes(card)){enemyRuntime.handEnd(unit,card);drain();}
        }
        canon?.beforeHandCleanup(context(null));drain();if(!active())return;
        const snapshot=[...before].map(([unit,statuses])=>[unit.id,statuses]);
        if(canon?.offer('m03',snapshot)){drain();return;}
      }
      finishSide(side,retained,before);
    }
    function finishSide(side,retained,before){
      if(!active())return;
      const ownEnd=side==='party'?session.front:session.enemies;
      const opposed=side==='party'?session.enemies:session.front;
      const eligible=(unit,id,born)=>alive(unit)&&own(unit.statuses,id)?.born===born;
      const context=unit=>cause(side+'-end',unit);
      if(side==='party'){
        const cleanup=session.front.filter(x=>!x.captive).flatMap(unit=>unit.zones.hand.map(card=>({unit,card,face:cardFace(rules,card)})));
        for(const {unit,card,face} of cleanup){
          if(!hasKeyword(face,'volatile'))continue;
          moveCard(unit,'exhaust',context(unit),card,'volatile');drain();if(!active())return;
        }
        for(const {unit,card,face} of cleanup){
          if(hasKeyword(face,'volatile')||hasKeyword(face,'retain')||retained?.has(card.id))continue;
          moveCard(unit,'discard',context(unit),card,'turn-end');drain();if(!active())return;
        }
      }
      for(const group of ['damage','healing','other']){
        for(const unit of ownEnd)for(const [id,born] of before.get(unit)){
          if(!active())return;
          if(!eligible(unit,id,born))continue;
          const spec=definition(id),status=own(unit.statuses,id);
          if(spec.end===group&&spec.stack){
            if(heat&&id==='burn')heat.natural(unit,{},born);
            else triggerStatus(unit,id,{});
            drain();
          }else if(!spec.stack&&(spec.tick??'end')==='end'&&(spec.end??'other')===group){
            tally('statuses',id);
            const activation={source:status.source,owner:status.owner,origin:'status:'+id,target:unit.id,
              parent:status.applicationEvent,stacks:status.stacks};
            activation.parent=emit('statusTriggered',activation,unit,{status:id,amount:status.stacks});
            effects(spec.effects??[],unit,activation,true);drain();
          }
        }
      }
      for(const unit of [...ownEnd,...opposed]){
        for(const [id,born] of before.get(unit)){
          if(!active())return;
          if(!eligible(unit,id,born))continue;
          const spec=definition(id);
          if((spec.clock==='opposing')!==opposed.includes(unit) || (!spec.stack&&spec.tick==='start'))continue;
          const status=own(unit.statuses,id);
          if(status.duration!==null&&--status.duration===0){expire(unit,id,context(unit),'turn-end');drain();}
        }
        if(ownEnd.includes(unit)){
          if(unit.stunResistUntil<=session.turn)unit.stunResistUntil=0;
          if(unit.defense?.temporaryDexterity){
            changeTemporaryDexterity(unit,-unit.defense.temporaryDexterity,context(unit));
            drain();if(!active())return;
          }
          if(unit.growth?.temporaryStrength){
            updateGrowth(unit,'temporaryStrength',-unit.growth.temporaryStrength,context(unit));
            drain();if(!active())return;
          }
          if(unit.heat?.reignition){
            const amount=-unit.heat.reignition;
            unit.heat.reignition=0;
            emit('heatChanged',context(unit),unit,{reason:'reignition-expire',amount,current:unit.heat.current,remainder:unit.heat.remainder});
            drain();if(!active())return;
          }
        }
      }
      if(side==='party'&&active()&&enemyRuntime){enemyRuntime.partyEnd();drain();}
      if(side==='party'&&active())for(const unit of session.front){
        wasteEnergy(unit);
        if(!alive(unit))continue;
        for(const [id,data] of Object.entries(unit.resources??{})){
          if(data.decay)changeResource(unit,id,-data.decay,context(unit),'turn-end');
          drain();if(!active())return;
        }
      }
    }
    function wasteEnergy(unit) {
      bump(unit,'energyUnused',unit.energy);
      unit.energy=0;
    }
    function partyStart() {
      for(const unit of session.front)if(unit.characterId==='risha'&&unit.companion){
        unit.companion.previousHeal=unit.companion.roundHeal;
        unit.companion.roundHeal=0;
      }
      if(!active())return;
      if(session.en11){enemyRuntime.beforeStart();drain();finish(cause('start-contract',null));if(!active())return;}
      knot?.partyStart();
      session.phase='party';
      canon?.beginTurn();
      const front=session.front.filter(alive);
      for(const unit of front)if(unit.characterId==='baekha'&&unit.companion){
        const context=cause('sword:return',unit);
        unit.companion.slots.forEach((slot,index)=>{
          if(slot&&slot!=='deployed')swordSlot(unit,index,'deployed','return',context);
        });
      }
      drain();
      const spiritKeeper=spiritOwner();
      const empathy=session.turn>1&&alive(spiritKeeper)&&spiritKeeper.companion.passive==='empathy'&&spiritKeeper.companion.completed===3;
      if(spiritKeeper){
        if(!spiritInstalls(spiritKeeper,'keep'))for(const key of ['onyx','pebbles'])cancelSpirit(spiritKeeper,key,'next-turn',null);
        spiritKeeper.companion.completed=0;drain();
      }
      if(!modern||session.turn!==1)for(const unit of front){
        const context=cause('party-start',unit),kept=relics?.holdBlock(unit)??0;
        if(kept)relics.event(unit,'relic_role_tank_fortify',kept,context);
        if(!alive(unit))continue;changeBlock(unit,kept-unit.block,context);drain();if(!active())return;
      }
      for(const unit of session.front){
        if(unit.hp===0)for(const item of session.canonRelics?.items??[])
          if(item.owner===unit.id&&item.duePartyTurn===session.turn)delete item.duePartyTurn;
      }
      for(const unit of front){if(!alive(unit))continue;
        if(modern)wasteEnergy(unit);
        const context=cause('party-start',unit);
        tactics?.adjustTurn(unit,context);
        if(unit.captive)continue;
        const maximum=enemyRuntime?RPG.EnemyBattle.partyEnergy(unit):unit.maxEnergy;
        changeEnergy(unit,(canon?.energyBase(unit,maximum)??maximum)-unit.energy,context);drain();if(!active())return;
        canon?.recoveredEnergy(unit,context);drain();if(!active())return;
      }
      if(canon?.clock(empathy)){drain();return;}
      finishPartyStart(empathy);
    }
    function finishPartyStart(empathy){
      const front=session.front.filter(alive),spiritKeeper=spiritOwner();
      for(const unit of front){
        if(!alive(unit))continue;
        const context=cause('party-start',unit),before=unit.zones.hand.length;
        canon?.moveBookmark(unit,context);drain();if(!active())return;
        if(!unit.captive){
          const n=unit.drawCount+(canon?.drawExtra(unit)??0);
          draw(unit,n>1&&session.en11?.curses.C11?n-1:n,context,session.turn===1);
        }
        if(empathy&&unit===spiritKeeper)draw(unit,2,cause('passive:rubelia-empathy',unit));
        relics?.turnBudget(unit,unit.zones.hand.length-before,context);
        drain();if(!active())return;
      }
      canon?.afterBasicDraw(cause('party-start',null));if(!active())return;
      for(const unit of [...front,...session.rear]){
        if(unit.row==='front'&&!alive(unit))continue;
        const context=cause('party-start',unit);
        context.parent=emit('turnStart',context,unit);
        if(unit.growth?.absolute)growthBlock(unit,'absolute',fraction(unit.defense.glow,unit.growth.absolute,10000),context);
        tactics?.gear(unit,context);
        if(unit.row==='front')relics?.turnStart(unit,context);
        if(session.turn>1&&unit.characterId==='risha'&&unit.companion?.passive==='resilience'&&unit.companion.previousHeal>=10)
          draw(unit,1,{...context,origin:'passive:risha-resilience'});
        drain();if(!active())return;
      }
      canon?.startTurn(cause('party-start',null));drain();if(!active())return;
      tick(front,'start');
      if(modern)for(const unit of front)consumeStun(unit);
      if(enemyRuntime){enemyRuntime.partyStart();drain();finish(cause('party-start',null));}
      for(const unit of session.front.filter(u=>u.characterId==='louis'&&u.companion&&alive(u))){
        if(session.turn>1&&!unit.companion.awaiting){
          const count=louisInstalled(unit,'full-sync').length;
          if(count)requestCharge(unit,cause('louis:party-start',unit),null,count);
        }
      }
      if(active()&&(canon?.offer('q01')||canon?.offer('p13')))drain();
    }
    function endTurn(retain) {
      if(session.en11){enemyRuntime.beforeEnd();drain();finish(cause('end-contract',null));if(!active())return;}
      if(modern)endSide('party',[...session.front,...session.rear],relics?.retain(retain));
      else {
        for(const unit of [...session.front,...session.rear]){
          if(unit.row==='front'&&!alive(unit))continue;
          emit('turnEnd',cause('party-end',unit),unit);drain();if(!active())return;
        }
        for(const unit of session.front){
          while(active()&&unit.zones.hand.length){moveCard(unit,'discard',cause('party-end',unit));drain();}
          if(!active())return;
        }
        tick(session.front,'end');
      }
      if(session.relicChoice?.kind==='m03')return;
      finishPartyEnd();
    }
    function finishPartyEnd(){
      if(!active())return;
      if(knot){
        knot.partyBoundary(cause('party-boundary',null));
        drain();if(!active())return;
      }
      for(const unit of session.front.filter(u=>u.characterId==='baekha'&&u.companion&&alive(u))){
        const swords=unit.companion.slots.filter(slot=>slot==='deployed').length;
        if(swords)for(const card of playedInstalls(unit,'frontline-baekha-firm-form'))
          changeBlock(unit,Common.block(cardFace(rules,card).ward*swords,unit,false),cause('install:baekha-firm-form',unit));
      }
      for(const unit of session.front){
        if(unit.characterId!=='louis'||!unit.companion)continue;
        const keep=unit.companion.keepTurn===session.turn;
        delete unit.companion.keepTurn;
        if(!alive(unit)||unit.companion.mode==='off')continue;
        const context=cause('louis:bolt-turn-end',unit);
        if(['combat','both'].includes(unit.companion.mode))for(const card of louisInstalled(unit,'bolt-play')){
          boltAttack(unit,cardFace(rules,card).endBolt,context);
          if(!active()||!alive(unit))break;
        }
        if(keep)continue;
        unit.companion.mode='off';
        emit('companionMode',cause('louis:turn-end',unit),unit,{mode:'off'});
      }
      drain();
      if(!active())return;
      canon?.partyClosed();
      for(const unit of session.front)if(unit.companion?.warmUp)delete unit.companion.warmUp;
      for(const member of session.front)if(member.companion?.drawLockedTurn)delete member.companion.drawLockedTurn;
      if(canon?.offer('p23')){drain();return;}
      enemyTurn();
    }
    function enemyTurn(){
      session.phase='enemy';
      if(!modern||session.turn!==1)for(const enemy of session.enemies){
        if(!alive(enemy))continue;
        changeBlock(enemy,-enemy.block,cause('enemy-start',enemy));drain();if(!active())return;
      }
      for(const enemy of session.enemies){
        if(!alive(enemy))continue;
        emit('turnStart',cause('enemy-start',enemy),enemy);drain();if(!active())return;
      }
      canon?.enemyStart(cause('enemy-start',null));drain();if(!active())return;
      tick(session.enemies,'start');
      for(const enemy of [...session.enemies]){
        if(!active())return;
        if(!alive(enemy)&&!enemy.enemy?.critical)continue;
        if(enemyRuntime){
          if(alive(enemy))consumeStun(enemy);
          const intent=enemyRuntime.intent(enemy),target=unitById(session,intent?.targetId);
          if(enemy.stunnedTurn!==session.turn&&intent?.redirected&&target?.growth?.decoy){
            growthBlock(target,'decoy',target.growth.decoy,cause('hologram-decoy',target));drain();
          }
          const context=enemyRuntime.act(enemy);
          drain();
          const counter=context?.actionMeter.spiritCounter;
          if(counter&&alive(enemy)&&active())completeAttack(enemy,context);
          finish(context??cause('enemy-action',enemy));
          if(!counter&&context&&alive(enemy)&&active())completeAttack(enemy,context);
          continue;
        }
        const action=enemy.pattern[enemy.intent];
        if(modern){
          consumeStun(enemy);
          if(!active())return;
          if(!alive(enemy)||enemy.stunnedTurn===session.turn)continue;
        }
        const intent=intentFor(session,enemy),target=unitById(session,intent?.targetId);
        enemy.intent=(enemy.intent+1)%enemy.pattern.length;
        const context={...cause('enemy-action',enemy,target),targets:intent?.targetIds};
        if(intent?.taunted)noteStatus(target,'taunt',context);
        if(intent?.redirected&&target.growth?.decoy&&action.effects.some(effect=>
          effect.type==='damage'&&effect.damageType!=='indirect'&&['target','allTargets'].includes(effect.to??'target'))){
          growthBlock(target,'decoy',target.growth.decoy,cause('hologram-decoy',target));
          drain();if(!active())return;
          if(!alive(enemy))continue;
        }
        effects(action.effects,enemy,context,true);
        if(modern&&isAttack(action)&&(!rules.growth||alive(enemy)))completeAttack(enemy,context);
      }
      if(!active())return;
      enemyRuntime?.closeActions();
      if(modern)endSide('enemy',session.enemies);
      else {
        for(const enemy of session.enemies){
          if(!alive(enemy))continue;
          emit('turnEnd',cause('enemy-end',enemy),enemy);drain();if(!active())return;
        }
        tick(session.enemies,'end');
      }
      if(active()&&enemyRuntime){enemyRuntime.enemyEnd();drain();finish(cause('enemy-end',null));}
      const keeper=spiritOwner(),assignment=keeper?.companion.onyx;
      if(active()&&alive(keeper)&&keeper.companion.passive==='water'&&assignment){
        const target=unitById(session,assignment.target);
        if(alive(target)&&target.hp<target.maxHp){
          completeSpirit('onyx',target,cause('enemy-end',keeper,target));drain();
        }
      }
      for(const member of session.front)if(member.companion?.intercept)delete member.companion.intercept;
      for(const item of session.canonRelics?.items??[])
        if(item.bookmark&&!session.front.some(unit=>unit.id===item.owner&&alive(unit)))delete item.bookmark;
      canon?.closeEnemy();
      if(active()){
        session.turn++;
        if(session.en11&&enemyRuntime.requestOmen()){session.phase='party';normalizeSelection(session);}
        else partyStart();
      }
    }
    function targetFor(actor,mode,id) {
      const target=unitById(session,id);
      switch(mode){
        case 'self':return actor;
        case 'allAllies':
        case 'allEnemies':return null;
        case 'enemy':check(alive(target)&&target.side==='enemy','생존한 적 대상을 선택하세요.');return target;
        case 'ally':check(alive(target)&&target.row==='front','생존한 전방 아군을 선택하세요.');return target;
        case 'otherAlly':check(alive(target)&&target.row==='front'&&target!==actor,'자신을 제외한 생존 전방 아군을 선택하세요.');return target;
        case 'downedAlly':check(target?.row==='front'&&!alive(target),'전투 불능 아군을 선택하세요.');return target;
      }
    }
    function completeAttack(actor,context) {
      if(!active())return;
      const parent=emit('attackCompleted',context,unitById(session,context.target));
      drain();
      const counter=context.actionMeter?.spiritCounter;
      if(counter&&alive(actor)){
        const owner=unitById(session,counter.owner);
        loseHp(actor,counter.amount,{...cause('spirit:pebbles-counter',owner,actor),parent},'indirect',true);
        drain();
        const recipient=unitById(session,counter.target);
        canon?.spiritEffects(owner,recipient,'pebbles',{...cause('spirit:pebbles',owner,recipient),parent},true);
        drain();
      }
      const guardian=unitById(session,context.actionMeter?.rishaResolve);
      if(alive(guardian)&&alive(actor))
        putStatus(actor,{key:'weak'},1,{...cause('passive:risha-resolve',guardian,actor),parent});
      triggerStatus(actor,'bleed',{parent});
      drain();
    }
    function play(actor,instance,targetId,discardCardId,reserveLuck=false,quantity,automatic=null,statusIds,w03) {
      const pile=automatic?automatic.pile:actor.zones.hand;
      const card=pile.find(item=>item.id===instance&&!inFlight.has(item.id));
      check(card?.ownerId===actor.id,'현재 전투원의 손패에 없는 카드입니다.');
      const face=cardFace(rules,card);
      check(!face.unplayable,'사용 불가 교란 카드입니다.');
      check(!reserveLuck||face.luck&&actor.characterId==='borden'&&actor.companion?.luck>=2,
        '운을 2 소비할 수 없습니다.');
      const target=targetFor(actor,rules.frontline?.targetMode(actor,face)??face.target,targetId);
      if(face.chooseDispel){
        const eligible=rules.frontline.dispellable(target);
        check(eligible.length&&Array.isArray(statusIds)&&statusIds.length===Math.min(eligible.length,face.chooseDispel)&&
          new Set(statusIds).size===statusIds.length&&statusIds.every(id=>eligible.includes(id)),
          '해제할 상태를 정확한 수량으로 선택하세요.');
      }
      if(face.intercept||face.fixedTenacity)check(actor.companion?.tenacity>=(face.fixedTenacity??1),'끈기가 부족합니다.');
      if(face.replaySlashes)check(rules.frontline.reusableSlashes(actor).length,
        '재사용할 참이 없는 경우는 승인 경계 확인 중입니다.');
      if(face.swords==='guard'||face.swords==='recall'){
        const available=actor.companion.slots.filter(slot=>slot==='deployed').length;
        if(face.guardFixed)quantity=face.guardFixed;
        check(face.swords==='guard'?Number.isInteger(quantity)&&quantity>=1&&quantity<=available:available>0,
          '전개된 소드캐리어 수량을 확인하세요.');
      }
      const taxed=automatic?0:root.Reboot04Relics?.costBeforeTactics(session,actor,face.cost,card,face)??face.cost;
      const warmUp=automatic?0:rules.frontline?.warmUpDiscount(actor,face,taxed)??0;
      const costBeforeRelic=automatic?0:rules.tactics?RPG.BattleTactics.payment(actor,session.turn,taxed-warmUp):taxed-warmUp;
      const priorCost=automatic?0:relics?RPG.BattleRelics.cost(session,actor,face.cost,costBeforeRelic):costBeforeRelic;
      const discount=automatic?null:root.Reboot04Relics?.discountPlan(session,actor,card,priorCost,face);
      const basePayment=discount?.cost??priorCost;
      const cost=basePayment+Number(!!(basePayment>0&&session.en11?.curses.C21&&actor.taxTurn!==session.turn&&!automatic));
      if(cost>basePayment)actor.taxTurn=session.turn;
      if(session.en11){
        check(!actor.captive,'감금 중');
        check(!(!automatic&&actor.cover&&face.attack),'엄폐 중 공격 불가');
        check(!target?.enemy?.shelter||!session.enemies.some(e=>e.id===target.enemy.shelter&&alive(e))||!face.attack,'피난 중');
      }
      const w03Eligible=!automatic&&root.Reboot04Relics?.w03Available(session,actor,face,cost);
      check(w03===undefined||w03Eligible&&['spend','skip'].includes(w03),'현재 제안된 방어도 선택이 아닙니다.');
      if(w03Eligible&&actor.block>=4)check(w03==='spend'||w03==='skip','방어도 소모 여부를 선택하세요.');
      if(w03==='spend')check(actor.block>=4,'일반 방어도가 부족합니다.');
      check(actor.energy>=cost,'행동 자원이 부족합니다.');
      if(face.effects.some(effect=>effect.type==='rewindCard'))
        check(actor.zones.discard.some(card=>card.id===discardCardId&&card.ownerId===actor.id),'자신의 버림 더미에서 카드를 선택하세요.');
      const context=cause('card:'+card.definitionId,actor,target);
      if(automatic){context.parent=automatic.parent;context.automatic=true;}
      if(canon){context.attackCard=isAttack(face);context.directAttackCard=!automatic&&context.attackCard;context.paidCost=cost;if(context.directAttackCard)context.attackTrace={hp:false,targets:new Map()};}
      if(tactics)Object.assign(context,{card:card.id,discardCardId});
      if(relics)context.executionId=session.sequence+1;
      if(enemyRuntime){context.enemyCard=enemyRuntime.cardBeginning(actor,face,target);context.enemyCard.auto=!!automatic;}
      if(!target)context.target=null;
      if(rules.frontline&&(session.operatorPassives||face.chargeOnKill))context.cardKills=new Map();
      if(modern){
        check(actor.stunnedTurn!==session.turn,'기절한 캐릭터는 이번 턴에 카드를 사용할 수 없습니다.');
        check(actor.hp>(face.hpCost??0),'지불 후 체력이 1 이상 남아야 합니다.');
        const required=face.requiresResource;
        if(required)check((resourceInfo(actor,required.key)?.current??0)>=required.min,required.message??'고유 자원이 부족합니다.');
        if(face.requiresBurn)check(RPG.BattleHeat.stacks(target)>=face.requiresBurn,'대상에게 화상이 '+face.requiresBurn+' 이상 필요합니다.');
      }
      const relicCard=relics?.capture(actor,isAttack(face),face.cost);
      const momentum=rules.growth&&resourceInfo(actor,'momentum');
      const cardMaxOut=rules.growth?(isAttack(face)?currentMaxOut(actor):0):undefined;
      const zone=hasKeyword(face,'exhaust')?'exhaust':'discard';
      const detail={card:card.id,definition:card.definitionId,...(tactics?{actualCost:cost,originalCost:face.cost}:{}),...(automatic?{automatic:true}:{})};
      pile.splice(pile.indexOf(card),1);
      if(!modern)actor.zones[zone].push(card);
      else inFlight.add(card.id);
      const before=actor.energy;
      actor.energy-=cost;
      if(canon)context.spentAll=cost>0&&actor.energy===0;
      if(warmUp){
        if(--actor.companion.warmUp===0)delete actor.companion.warmUp;
        emit('tacticEffect',context,actor,{effect:'warm-up-payment',amount:1});
      }
      if(!automatic)tactics?.pay(actor,cost,face.cost);
      if(before!==actor.energy){
        bump(actor,'energySpent',cost);
        emit('energySpent',context,actor,{amount:cost,...detail});
      }
      if(modern&&face.hpCost)loseHp(actor,face.hpCost,{...context,voluntary:true},'cost');
      context.parent=emit('cardPlayed',context,target,detail);
      if(discount?.applied.length)canon?.payDiscount(actor,context,discount.applied);
      if(w03Eligible)canon.commitW03(actor,face,cost,w03,context);
      relics?.paid(actor,relicCard,costBeforeRelic,cost,context);
      if(!modern)emit(zone==='exhaust'?'cardExhausted':'cardDiscarded',context,actor,detail);
      else tally('cards',card.definitionId);
      if(momentum&&actor.growth.maxOut&&isAttack(face))emit('growthTriggered',context,actor,
        {effect:'maxOut',amount:cardMaxOut,current:momentum.current,max:momentum.max});
      drain();
      const spent={};
      const knotHits=knot&&isAttack(face)?new Map():null;
      const started=active()&&alive(actor);
      const branch={...context,fromCard:modern,spent,cardMaxOut,cardHeat:heat?{}:null,knotHits,relicCard};
      const luckOutcome=started&&face.luck?resolveLuck(actor,reserveLuck,context):null;
      const resolvedEffects=rules.frontline&&own(rules.cards,card.definitionId).ownership==='companion'?
        rules.frontline.effects(actor,face,luckOutcome,card.definitionId).map(effect=>({...effect})):
        card.definitionId==='frontline-baekha-slash'?rules.frontline.effects(actor,face,luckOutcome,card.definitionId):face.effects;
      if(started&&face.swords&&!face.deployAfter){
        const rec=swordAction(actor,target,face,quantity,context);
        if(face.recallAll)resolvedEffects[0].hits=rec;
      }
      if(started&&card.definitionId==='frontline-baekha-slash'&&!actor.companion.slashes.includes(card.id)){
        actor.companion.slashes.push(card.id);
        emit('slashRecorded',context,actor,{card:card.id,definition:card.definitionId});
      }
      if(face.healOnHp)branch.rishaHit={hp:0};
      if(started&&(face.disruptionDraw||face.disruptionBlock)){
        const eligible=actor.zones.hand.filter(item=>own(rules.cards,item.definitionId)?.tags?.includes('disruption'));
        for(const card of eligible){moveCard(actor,'exhaust',branch,card,'effect');drain();}
        if(face.disruptionDraw)resolvedEffects[0].amount+=eligible.length;
        if(face.disruptionBlock&&eligible.length)
          resolvedEffects.push({type:'block',to:'self',amount:face.disruptionBlock*eligible.length});
      }
      if(started&&face.spirit&&alive(target)){
        sendSpirit(actor,face.spirit,target,face.amount,context);drain();
      }
      if(started&&face.spiritOrders&&alive(target)){
        for(const [key,order] of Object.entries(face.spiritOrders))sendSpirit(actor,key,target,order,context,card);
        drain();
      }
      if(started&&face.intercept){
        spendLife(actor,1,context);
        (actor.companion.intercept??={})[target.id]=session.turn;
        emit('counterChanged',context,target,{key:'interception',amount:1});
      }
      if(face.drawIfExhausted&&session.log.some(event=>event.turn===session.turn&&event.at==='cardExhausted'&&event.target===actor.id))
        resolvedEffects.push({type:'draw',to:'self',amount:1});
      if(started&&face.drawAfterHeal&&actor.companion.roundHeal>=face.drawAfterHeal)
        resolvedEffects.push({type:'draw',to:'self',amount:1});
      if(started&&face.vulnerableIfWeak&&target.statuses.weak)
        resolvedEffects.push({type:'status',to:'target',key:'vulnerable',amount:face.vulnerableIfWeak});
      if(started&&face.twoBlades&&actor.companion.slots.filter(slot=>slot==='deployed').length>=2)
        resolvedEffects.push({type:'status',to:face.twoBlades==='protection'?'self':'target',key:face.twoBlades,amount:1});
      if(started&&face.defaultScale){
        const candidates=['hand','draw','discard'].flatMap(zone=>actor.zones[zone]
          .filter(card=>own(rules.cards,card.definitionId)?.tags?.includes('disruption')).map(card=>({zone,card})));
        let count=0;
        for(const {zone,card} of candidates){
          if(!active()||!alive(actor))break;
          if(moveCard(actor,'exhaust',branch,card,'effect',zone))count++;
          drain();
        }
        resolvedEffects[0].amount+=count*face.defaultScale;
      }
      if(started&&actor.characterId==='sirius'){
        const burn=target?.statuses.burn?.stacks??0;
        if(burn&&face.burnWeak)resolvedEffects.push({type:'status',to:'target',key:'weak',amount:1});
        if(burn&&face.burnBaseBonus)resolvedEffects[0].amount+=face.burnBaseBonus;
        if(face.burnScale)resolvedEffects[0].amount+=burn;
        if(face.burnDraw)resolvedEffects[0].amount=session.enemies.filter(u=>alive(u)&&u.statuses.burn?.stacks).length;
        if(burn>=5&&face.burnEnergy)resolvedEffects.push({type:'energy',to:'self',amount:1});
        if(face.disruptBurn){
          const cards=actor.zones.hand.filter(card=>own(rules.cards,card.definitionId)?.tags?.includes('disruption'));
          let moved=0;
          for(const card of cards){
            if(!alive(actor)||!active())break;
            if(moveCard(actor,'exhaust',branch,card))moved++;
            drain();
          }
          if(moved)resolvedEffects.push({type:'status',to:'target',key:'burn',amount:moved*face.disruptBurn});
        }
      }
      if(started&&face.disruptionDiscard){
        const displaced=actor.zones.discard.filter(card=>own(rules.cards,card.definitionId)?.tags?.includes('disruption'));
        let moved=0;
        for(const card of displaced){
          if(!active()||!alive(actor))break;
          if(moveCard(actor,'exhaust',branch,card,'effect','discard'))moved++;
          drain();
        }
        resolvedEffects[0].amount=moved;
      }
      if(started&&face.chargeTenacity){
        const used=Math.min(actor.companion.tenacity,face.chargeTenacity);
        spendLife(actor,used,context);
        resolvedEffects[0].amount+=used*2;
      }
      if(face.perBlade)resolvedEffects[0].amount+=face.perBlade*actor.companion.slots.filter(slot=>slot==='deployed').length;
      if(face.exhaustScale)resolvedEffects[0].amount+=face.exhaustScale*
        session.log.filter(event=>event.at==='cardExhausted'&&event.target===actor.id).length;
      if(face.slashDrawBlock)branch.slashDraw={count:0};
      if(started&&face.debuffHits)resolvedEffects[0].hits+=['weak','vulnerable','exposed'].filter(id=>target.statuses[id]).length;
      if(started&&actor.characterId==='risha'){
        const model=actor.companion,missing=actor.maxHp-actor.hp;
        if(face.fixedTenacity)spendLife(actor,face.fixedTenacity,context);
        if(face.shieldRecall&&session.log.some(e=>e.at==='cardPlayed'&&e.turn===session.turn&&e.owner===actor.id&&e.definition==='frontline-risha-rainbow-shield'))
          resolvedEffects[0].amount+=face.shieldRecall;
        if(face.lowHpRegen&&actor.hp*2<=actor.maxHp)resolvedEffects[1].amount+=face.lowHpRegen;
        if(face.roundHealDamage)resolvedEffects[0].amount+=model.roundHeal;
        if(face.previousHealAll&&model.previousHeal>=face.previousHealAll)resolvedEffects[0].to='otherAllies';
        if(face.previousHealWeak&&model.previousHeal>=face.previousHealWeak)resolvedEffects.push({type:'status',to:'allEnemies',key:'weak',amount:1});
        if(face.roundHealHit&&model.roundHeal>=face.roundHealHit)resolvedEffects[0].hits++;
        if(face.previousHealDivisor){
          const amount=Math.floor(model.previousHeal/face.previousHealDivisor);
          if(amount)resolvedEffects[0].amount=amount;else resolvedEffects.length=0;
        }
        if(face.recoverTenacity){
          const spent=Math.min(face.recoverTenacity,model.tenacity,Math.ceil(missing/2));
          spendLife(actor,spent,context);
          if(spent)resolvedEffects.push({type:'heal',to:'self',amount:spent*2});
        }
        if(face.regenTenacity){
          const spent=2*Math.floor(Math.min(face.regenTenacity,model.tenacity)/2);
          spendLife(actor,spent,context);
          if(spent)resolvedEffects.push({type:'status',to:'self',key:'regeneration',amount:spent/2});
        }
        if(face.overlife){
          model.overlife=(model.overlife??0)+face.overlife;
          actor.maxHp+=face.overlife;
          session.stats.units[actor.id].maxHp=actor.maxHp;
          emit('counterChanged',context,actor,{key:'maxHp',amount:face.overlife});
          resolvedEffects.push({type:'heal',to:'self',amount:face.overlife});
        }
        if(face.healMissing)resolvedEffects.unshift({type:'heal',to:'self',amount:fraction(missing,face.healMissing,10000)});
      }
      if(started)effects(resolvedEffects,actor,branch,true);
      if(started&&face.chooseDispel)for(const id of statusIds){
        if(!active()||!alive(actor)||!alive(target))break;
        charge();expire(target,id,branch,'dispel');drain();
      }
      if(started&&active()&&alive(actor)&&face.lockDraw){
        const extra=(branch.slashDraw?.count??0)*(face.slashDrawBlock??0);
        if(extra)changeBlock(actor,Common.block(extra,actor,true),branch);
        if(!actor.companion.drawLockedTurn){
          actor.companion.drawLockedTurn=session.turn;
          emit('counterChanged',context,actor,{key:'drawRestriction',amount:1});
        }
        drain();
      }
      if(started&&face.replaySlashes&&active()&&alive(actor)){
        const slashIds=rules.frontline.reusableSlashes(actor);
        for(const id of slashIds){
          if(!active()||!alive(actor)||!alive(target))break;
          const pile=actor.zones.exhaust;
          if(!pile.some(item=>item.id===id&&item.definitionId==='frontline-baekha-slash'&&item.ownerId===actor.id))continue;
          play(actor,id,target.id,null,false,undefined,{pile,parent:context.parent});
        }
      }
      if(started&&face.luckGain&&active()&&alive(actor)){
        const before=actor.companion.luck;
        actor.companion.luck=Math.min(4,before+face.luckGain);
        if(actor.companion.luck!==before)emit('counterChanged',context,actor,{key:'luck',amount:actor.companion.luck-before});
      }
      if(started&&face.autoDrawAttack&&active()&&alive(actor))autoAttack(actor,target,context);
      if(started&&active()&&alive(actor)&&face.deployAfter)swordAction(actor,target,face,quantity,context);
      if(started&&active()&&alive(actor)&&face.redeploy)swordAction(actor,target,{swords:'deploy'},undefined,context);
      if(started&&active()&&alive(actor)&&context.swordRecalls){
        const count=context.swordRecalls;
        if(actor.companion.passive==='dance'){
          const total=actor.companion.recalls+count;
          actor.companion.recalls=total%3;
          if(total>=3)draw(actor,Math.floor(total/3),{...cause('passive:baekha-dance',actor),parent:context.parent});
        }
        for(const card of playedInstalls(actor,'frontline-baekha-circulation')){
          const state=actor.companion.recallCarry??={};
          const total=(state[card.id]??0)+count;
          state[card.id]=total%3;
          if(total>=3)changeEnergy(actor,Math.floor(total/3),{...cause('install:baekha-circulation',actor),parent:context.parent});
        }
        drain();
      }
      if(started&&active()&&alive(actor)&&branch.rishaHit?.hp){
        heal(actor,face.healOnHp,branch);drain();
      }
      if(started&&active()&&alive(actor)&&face.spendTenacity){
        const model=actor.companion;
        const used=Math.min(face.spendTenacity,model.tenacity,actor.maxHp-actor.hp);
        if(used>0){
          spendLife(actor,used,context);
          heal(actor,used,branch);drain();
          if(used>=3&&model.passive==='devotion'){
            putStatus(actor,{key:'protection'},1,{...cause('passive:risha-devotion',actor),parent:context.parent});drain();
          }
        }
      }
      if(active()&&alive(actor)&&luckOutcome==='failure'&&actor.companion.passive==='content'){
        draw(actor,1,{...cause('passive:borden-content',actor),parent:context.parent});drain();
      }
      finishBurnBranch(spent,context,actor);
      let momentumSpent=spent.momentum?.amount??0;
      if(relicCard?.repeat&&active()&&alive(actor)&&canRepeat(face,actor,target)){
        const replica={...branch,spent:{},cardHeat:heat?{}:null,replica:true};
        const id='relic_general_dual_core';
        replica.parent=relics.event(actor,id,1,replica,target??actor);
        if(face.hpCost)loseHp(actor,face.hpCost,{...replica,voluntary:true},'cost');
        effects(face.effects,actor,replica,true);
        finishBurnBranch(replica.spent,replica,actor);
        momentumSpent+=replica.spent.momentum?.amount??0;
      }
      if(rules.growth&&active()&&alive(actor)&&momentumSpent){
        breakthrough(actor,momentumSpent,context);
        drain();
      }
      if(modern){
        if(isAttack(face)){
          completeAttack(actor,context);
          if(active()&&alive(actor)&&luckOutcome==='jackpot'&&actor.companion.passive==='instinct'){
            putStatus(actor,{key:'strength'},1,{...cause('passive:borden-instinct',actor),parent:context.parent});drain();
          }
          if(knotHits&&active()){
            knot.completed(knotHits,context);
            drain();
          }
          if(active()&&alive(actor)){
            for(const [id,data] of Object.entries(actor.resources??{}))if(data.onAttack){
              const extra=id==='momentum'?actor.growth?.accelerator??0:0;
              const gain=-changeResource(actor,id,data.onAttack+extra,context,'attack-card');
              if(extra)bump(actor,'acceleratorGained',Math.max(0,gain-data.onAttack));
            }
            drain();
          }
        }
        if(started&&tactics){
          tactics.complete(actor,cost,face.cost,context);
          relics?.completed(actor,isAttack(face),cost,momentumSpent,context);
          if(started&&active()&&alive(actor)&&actor.characterId==='sirius'&&
            actor.companion?.passive==='legacy'&&isAttack(face)&&face.cost>=2){
            draw(actor,1,{...cause('passive:sirius-legacy',actor),parent:context.parent});drain();
          }
          if(started&&active()&&alive(actor)&&actor.characterId==='rubelia'&&actor.companion&&zone==='exhaust'){
            if(actor.companion.passive==='freedom')
              changeBlock(actor,Common.block(1,actor,false),{...cause('passive:rubelia-freedom',actor),parent:context.parent});
            const block=spiritInstalls(actor,'exhaustBlock');
            if(block)changeBlock(actor,Common.block(block,actor,false),{...cause('install:rubelia-exhaust-block',actor),parent:context.parent});
            drain();
          }
          if(canon&&active()&&alive(actor))canon.completed(actor,!isAttack(face)&&
            !own(rules.cards,card.definitionId).tags?.includes('disruption'),isAttack(face),cost,context,
            {definitionId:card.definitionId,powerId:own(rules.cards,card.definitionId).powerId,reserve:reserveLuck,version:card.version,luckOutcome,guard:face.swords==='guard',target,momentumSpent});
          if(enemyRuntime&&active())enemyRuntime.cardCompleted(actor,card,context.enemyCard,context);
          drain();if(enemyRuntime)finish(context);
          if(active()&&alive(actor)&&context.tenacitySpent){
            rishaInstallConsumption(actor,context.tenacitySpent,context);
            drain();canon?.rishaConsumed(actor,context.tenacitySpent,context);drain();
          }
          canon?.offerOnCompletion(actor,!isAttack(face)&&!own(rules.cards,card.definitionId).tags?.includes('disruption'),isAttack(face),cost,context);
          drain();
        }
        if(active()&&!outcome(session)&&alive(actor)&&session.operatorPassives&&context.cardKills?.size){
          const operator=session.rear.find(unit=>unit.characterId==='louis');
          if(operator){
            for(const parent of context.cardKills.values())draw(actor,1,{...cause('passive:louis-deconstruction',operator,actor),parent});
            drain();
          }
        }
        if(active()&&alive(actor)&&face.warmUp)actor.companion.warmUp=(actor.companion.warmUp??0)+1;
        if(active()&&alive(actor)&&face.keepCharge&&actor.companion.mode!=='off')actor.companion.keepTurn=session.turn;
        if(active()&&alive(actor)&&actor.companion&&(face.charge||face.chargeOnKill&&context.cardKills?.size))
          requestCharge(actor,context,card.definitionId,1,face.dualCharge);
        inFlight.delete(card.id);
        actor.zones[zone].push(card);
        if(started&&active()&&alive(actor)&&face.spiritInstall){
          (actor.companion.installs??=[]).push(card.id);
          emit('counterChanged',context,actor,{key:face.spiritInstall,amount:face.amount});drain();
        }
        if(active()){
          const parent=emit(zone==='exhaust'?'cardExhausted':'cardDiscarded',context,actor,tactics?{...detail,reason:'played'}:detail);
          tactics?.cardMoved(actor,card,zone,'played',context,parent);
          relics?.moved(actor,zone,{...context,parent});
          if(zone==='exhaust'){
            contentExhausted(actor,card,{...context,parent});
            canon?.slashExhausted(actor,card,{...context,parent});
          }
          drain();
        }else if(tactics){
          tactics.cardMoved(actor,card,zone,'played',context);
        }
      }
    }
    function autoAttack(actor,preferred,context){
      const living=session.enemies.filter(alive);
      const target=alive(preferred)?preferred:living.length===1?living[0]:null;
      const candidates=actor.zones.draw.filter(card=>{
        if(inFlight.has(card.id))return false;
        const face=cardFace(rules,card);
        return isAttack(face)&&!face.unplayable&&['enemy','self','allEnemies'].includes(face.target)&&
          (face.target!=='enemy'||target)&&(!face.swords||face.swords==='deploy'||face.swords==='recall'&&
          actor.companion?.slots?.includes('deployed'))&&
          !face.effects.some(effect=>effect.type==='rewindCard')&&canRepeat(face,actor,face.target==='enemy'?target:null);
      });
      if(!candidates.length)return;
      const limit=0x100000000-0x100000000%candidates.length;
      do{charge();session.rng=(Math.imul(1664525,session.rng)+1013904223)>>>0;}while(session.rng>=limit);
      const chosen=candidates[session.rng%candidates.length];
      play(actor,chosen.id,target?.id,null,false,undefined,{pile:actor.zones.draw,parent:context.parent});
    }
    function canRepeat(face,actor,target){
      if(target&&!alive(target))return false;
      if(face.target==='allEnemies'&&!session.enemies.some(alive))return false;
      const required=face.requiresResource;
      const hpCost=(face.hpCost??0)+face.effects.filter(effect=>effect.type==='hpLoss'&&effect.to==='self')
        .reduce((total,effect)=>total+(effect.amount??1),0);
      return actor.hp>hpCost&&(!required||(resourceInfo(actor,required.key)?.current??0)>=required.min)&&
        (!face.requiresBurn||RPG.BattleHeat.stacks(target)>=face.requiresBurn);
    }
    function finishBurnBranch(spent,context,actor){
      if(heat&&active()&&alive(actor)&&spent.burn){
        heat.reignite(actor,spent.burn,context);
        drain();
      }
    }
    function resolveLuck(actor,reserve,context) {
      const model=actor.companion;
      if(reserve)model.luck-=2;
      const die=()=>{
        do{charge();session.rng=(Math.imul(1664525,session.rng)+1013904223)>>>0;}
        while(session.rng>=4294967292);
        return Math.floor(session.rng/715827882)+1;
      };
      const extra=canon?.luckBoost(actor,reserve,context);
      const first=die(),second=reserve||extra?die():0,score=Math.max(first,second);
      const outcome=score<=2?'failure':score<=4?'success':'jackpot';
      model.last=outcome;
      if(outcome==='failure')model.luck=Math.min(4,model.luck+1);
      const parent=emit('luckRolled',context,actor,{outcome,first,second,luck:model.luck});
      if(outcome==='failure')canon?.failedLuck(actor,{...context,parent});
      const installed=(name)=>playedInstalls(actor,'frontline-borden-'+name);
      if(outcome==='failure')for(const item of installed('haters')){
        const from={...cause('install:borden-haters',actor),parent};
        changeBlock(actor,Common.block(cardFace(rules,item).hateBlock,actor,false),from);
      }
      if(outcome==='jackpot'){
        for(const item of installed('algorithm'))
          draw(actor,1,{...cause('install:borden-algorithm',actor),parent,bordenCardDraw:true});
        if(reserve)for(const item of installed('conspiracy')){
          const prior=model.luck;
          model.luck=Math.min(4,model.luck+1);
          if(model.luck>prior)emit('counterChanged',{...cause('install:borden-conspiracy',actor),parent},actor,{key:'luck',amount:1});
        }
      }
      drain();
      return outcome;
    }
    function swordSlot(owner,index,value,reason,context){
      owner.companion.slots[index]=value;
      const target=typeof value==='string'&&value!=='deployed'?unitById(session,value):owner;
      const parent=emit('swordSlot',context,target,{slot:index+1,reason});
      if(reason==='deploy')for(const card of playedInstalls(owner,'frontline-baekha-jina-school'))
        randomStrike(owner,cardFace(rules,card).strike,{...cause('install:baekha-jina-school',owner),parent});
      if(reason==='recall')context.swordRecalls=(context.swordRecalls??0)+1;
    }
    function swordAction(owner,target,face,quantity,context){
      const slots=owner.companion.slots;
      if(face.swords==='deploy'){
        for(let i=0;i<(face.deployMax??1)&&slots.includes(null)&&active()&&alive(owner);i++)
          swordSlot(owner,slots.indexOf(null),'deployed','deploy',context);
      }else if(face.swords==='recall'){
        const count=face.recallAll?slots.filter(slot=>slot==='deployed').length:1;
        for(let i=0;i<count;i++)swordSlot(owner,slots.indexOf('deployed'),null,'recall',context);
        return count;
      }else{
        for(let left=quantity;left>0;left--){
          swordSlot(owner,slots.indexOf('deployed'),target.id,'guard',context);
          apply({type:'block',amount:face.guard+(owner.companion.passive==='warden'?1:0)},target,{...context,fromCard:true});
          drain();
        }
      }
    }
    function spiritOwner(){
      return session.front.find(unit=>unit.characterId==='rubelia'&&unit.companion);
    }
    function sendSpirit(owner,key,target,order,context,card){
      if(owner.companion[key])cancelSpirit(owner,key,'reassigned',context);
      const amount=typeof order==='number'?order:order.block??order.heal??order.regeneration;
      owner.companion[key]=typeof order==='number'?{target:target.id,amount}:
        {target:target.id,definition:card.definitionId,version:card.version};
      emit('spiritAssigned',context,target,{spirit:key,amount});
    }
    function cancelSpirit(owner,key,reason,trigger){
      const assignment=owner.companion[key];
      if(!assignment)return;
      owner.companion[key]=null;
      const context=cause('spirit:'+key,owner);
      emit('spiritCancelled',{...context,parent:trigger?.parent??null},unitById(session,assignment.target),{spirit:key,reason});
    }
    function spiritInstalls(owner,kind){
      return (owner.companion.installs??[]).reduce((sum,id)=>{
        const card=owner.zones.exhaust.find(row=>row.id===id);
        if(!card)return sum;
        const face=cardFace(rules,card);
        return sum+(face.spiritInstall===kind?face.amount:0);
      },0);
    }
    function completeSpirit(key,target,trigger){
      const owner=spiritOwner(),assignment=owner?.companion[key];
      if(!alive(owner)||!alive(target)||assignment?.target!==target.id)return;
      owner.companion[key]=null;
      owner.companion.completed|=key==='onyx'?1:2;
      const context=cause('spirit:'+key,owner,target);
      context.parent=trigger.parent;
      const spec=assignment.definition?cardFace(rules,{definitionId:assignment.definition,version:assignment.version}).spiritOrders[key]:
        (key==='onyx'?{regeneration:assignment.amount}:{block:assignment.amount});
      context.parent=emit('spiritCompleted',context,target,{spirit:key,amount:spec.block??spec.heal??spec.regeneration});
      canon?.spiritEffects(owner,target,key,context,false);
      if(spec.heal)heal(target,spec.heal,context);
      if(spec.regeneration)putStatus(target,{key:'regeneration'},spec.regeneration,context);
      if(spec.counter&&trigger.actionMeter)trigger.actionMeter.spiritCounter={owner:owner.id,target:target.id,amount:spec.counter,parent:context.parent};
      if(spec.block)changeBlock(target,Common.block(spec.block,target,false),context);
      if(spec.status)putStatus(target,{key:spec.status},spec.amount,context);
      if(!(spec.counter&&trigger.actionMeter))canon?.spiritEffects(owner,target,key,context,true);
      canon?.spiritCompleted(owner,context);
      const reward=spiritInstalls(owner,'orderBlock');
      if(reward&&alive(owner)&&active())changeBlock(owner,Common.block(reward,owner,false),
        {...cause('install:rubelia-order-block',owner),parent:context.parent});
    }
    function louisInstalled(unit,key){
      return playedInstalls(unit,'frontline-louis-'+key);
    }
    function playedInstalls(unit,id){
      return unit.zones.exhaust.filter(card=>card.definitionId===id&&session.log.some(e=>
        e.at==='cardExhausted'&&e.reason==='played'&&e.target===unit.id&&e.card===card.id));
    }
    function boltAttack(unit,amount,context){
      randomStrike(unit,amount+(unit.companion?.passive==='mischief'&&['combat','both'].includes(unit.companion.mode)?1:0),context,true);
    }
    function randomStrike(unit,amount,context,bolt=false){
      const foes=session.enemies.filter(alive);
      if(!foes.length||!alive(unit)||!active())return;
      const limit=0x100000000-0x100000000%foes.length;
      do{charge();session.rng=(Math.imul(1664525,session.rng)+1013904223)>>>0;}while(session.rng>=limit);
      const target=foes[session.rng%foes.length];
      hit(target,amount,{...context,source:unit.id,owner:unit.id,target:target.id},{type:'damage',bolt});
      drain();finish(context);
    }
    function requestCharge(unit,context,id,count=1,dual=false){
      const model=unit.companion;
      const auto=dual||louisInstalled(unit,'all-gears').length>0;
      const request=()=>emit('companionChargeRequested',context,unit,{...(id?{definition:id}:{}),request:'charge-'+unit.id});
      if(auto){
        for(let i=0;i<count&&active()&&alive(unit);i++){
          model.awaiting=true;request();chooseCharge(unit,'both');
        }
      }else{
        model.awaiting=true;
        if(count>1)model.chargeQueue=count-1;
        request();
      }
      drain();
    }
    function chooseCharge(actor,mode) {
      check(actor?.companion?.awaiting&&['combat','support','both'].includes(mode),'현재 충전 선택을 확인하세요.');
      const prior=actor.companion.mode,off=prior==='off';
      actor.companion.mode=mode;
      actor.companion.awaiting=false;
      const context=cause('louis:charge',actor);
      context.parent=emit('companionMode',context,actor,{mode});
      if(off&&actor.companion.passive==='harmony')draw(actor,1,context);
      canon?.chargeComplete(actor,prior,mode,context);
      const queued=actor.companion.chargeQueue;
      delete actor.companion.chargeQueue;
      if(queued&&active()&&alive(actor))requestCharge(actor,context,null,queued);
      drain();
    }
    function rollIndex(count){
      const limit=0x100000000-0x100000000%count;
      do {charge();session.rng=(Math.imul(1664525,session.rng)+1013904223)>>>0;}while(session.rng>=limit);
      return Math.floor(session.rng/(limit/count));
    }
    function support(rear,actionId,targetId) {
      const configured=rear?.actions.find(item=>item.id===actionId);
      const actionState=configured&&rear.actionState[configured.id];
      const available=root.Reboot04Relics?.borrowAvailable(session,rear?.id);
      const pool=available?root.Reboot04Battle.borrowPool(session):[];
      const borrowed=pool.length>0;
      check(!borrowed||targetId==null,'추첨 지원은 대상 확정을 따로 받지 않습니다.');
      check(!borrowed||actionState&&actionState.availableTurn<=session.turn,'후방 지원 행동 사용 제한에 도달했습니다.');
      const selected=borrowed?pool[rollIndex(pool.length)]:null;
      const chosen=selected&&(selected.action.target==='allAllies'?null:selected.targets[rollIndex(selected.targets.length)]);
      const action=selected?.action??configured;
      check(action,'후방 지원 행동이 없습니다.');
      const state=actionState;
      check((borrowed||state.uses<(configured.limit??Infinity))&&state.availableTurn<=session.turn,'지원 행동 사용 제한에 도달했습니다.');
      const cost=action.cost;
      check(!cost||rear.counters[cost.key]>=cost.amount,'후방 지원 자원이 부족합니다.');
      const target=targetFor(rear,action.target,selected?chosen:targetId);
      const context=cause('support:'+action.id,rear,target);
      if(!target)context.target=null;
      const exempt=borrowed||(relics?.support(rear,action,context)??false);
      if(!exempt)state.uses++;
      state.availableTurn=session.turn+(configured.cooldown??0)+1;
      if(cost)apply({type:'counter',key:cost.key,amount:-cost.amount},rear,context);
      context.parent=emit('supportUsed',context,target,borrowed?
        {action:action.id,uses:state.uses,exempt:true,borrowedFrom:selected.characterId}:
        relics?{action:action.id,uses:state.uses,exempt}:{});
      if(available)canon?.useBorrow(rear,context,selected);
      relics?.supported(rear,context);
      drain();
      if(active())effects(action.effects,rear,context,true);
      if(action.id==='baekha-active'&&alive(target)&&active()){
        const cards=['hand','draw','discard'].flatMap(zone=>target.zones[zone]
          .filter(card=>own(rules.cards,card.definitionId)?.tags?.includes('disruption')).map(card=>({zone,card})));
        for(const {zone,card} of cards){
          if(!alive(target)||!active())break;
          moveCard(target,'exhaust',context,card,'support',zone);
          drain();
        }
      }
      canon?.supportedBy(rear,context);drain();
    }
    const heat=rules.heat?RPG.BattleHeat.create(session,{alive,active,emit,bump,unitById,check,putStatus,loseHp,expire,drain,fraction,tally,burnDivisor:unit=>relics?.burnDivisor(unit)??5,
      burnDivisorApplied:(unit,amount,context)=>relics.event(unit,'relic_hero_ember_reactor',amount,context)}):null;
    const knot=rules.knot?RPG.BattleKnot.create(session,{alive,active,emit,bump,unitById,putStatus,loseHp,expire,draw,definition,check,drain,
      bindBonus:(unit,target,context)=>canon?.bindBonus(unit,target,context)??0}):null;
    const tactics=rules.tactics?RPG.BattleTactics.create(session,{alive,ongoing:active,emit,bump,changeBlock,draw,check,Common}):null;
    const relics=rules.relics?RPG.BattleRelics.create(session,{alive,active,emit,unitById,definition,putStatus,loseHp,
      changeBlock,changeEnergy,draw,changeResource,changeAfterglow,heal,Common,check,cardFace:card=>cardFace(rules,card),
      changeHeat:(unit,amount,context,reason)=>heat.resource(unit,context,reason,amount),
      addBind:(owner,target,context)=>knot.startingBind(owner,target,context)}):null;
    const canon=root.Reboot04Relics?.create(session,{alive,active:()=>active()&&!outcome(session),
      emit,charge,changeBlock,changeEnergy,putStatus,draw,Common,drain,generate,
      deployOpening(unit,context){swordSlot(unit,unit.companion.slots.indexOf(null),'deployed','deploy',context);},
      expire,heal,boltAttack,
      discardCard(unit,id,context){
        return moveCard(unit,'discard',context,unit.zones.hand.find(card=>card.id===id),'effect');
      },
      powerOpening(unit,context){
        if(unit.powerId==='strength')changeResource(unit,'momentum',1,context,'opening');
        if(unit.powerId==='prism')changeAfterglow(unit,2,context,'opening');
        if(unit.powerId==='ember')heat.resource(unit,context,'opening',1);
      }});
    const enemyRuntime=rules.enemyContent?RPG.EnemyBattle.create(session,{exhaust:contentExhausted,emit,putStatus,loseHp,changeBlock,heal,expire,
      execute:(list,anchor,context)=>effects(list,anchor,context,true),generate,definition,cause,drain,
      finalizeRelease(unit,ctx){
        bump(unit,'knockouts',1);
        emit('defeated',ctx,unit);
        emit('enemyKilled',ctx,unit,heat?{burn:RPG.BattleHeat.stacks(unit)}:{});
      },
      stop(unit,ctx){
        if(session.en11){unit.enemy.retired=ctx.retire||'stop';emit('retired',ctx,unit,{reason:unit.enemy.retired});}
        unit.hp=0;changeBlock(unit,-unit.block,ctx);
        for(const key of Object.keys(unit.statuses))expire(unit,key,ctx,'stopped');
        knot?.defeated(unit,ctx);
      }}):null;
    return {chooseCharge(actor,mode){
      check(['combat','support'].includes(mode),'현재 충전 선택을 확인하세요.');
      chooseCharge(actor,mode);
      if(active()&&(canon?.offer('q01')||canon?.offer('p13')))drain();
    },chooseRelic(option,selectedIds){
      if(session.relicChoice?.kind){
        const {kind,before,retained}=canon.chooseSimple(option,selectedIds);
        if(kind==='m03'){
          finishSide('party',new Set(retained),new Map(before.map(([id,states])=>[unitById(session,id),states])));
          finishPartyEnd();return;
        }
        if(kind==='p23'&&active())enemyTurn();
        else if(root.Reboot04Relics.openingKinds.includes(kind)&&active()){
          if(!canon.offerOpening()){session.phase='opening';finishOpening();}
          else drain();
        }else if(kind==='q01'&&active()&&canon.offer('p13'))drain();
        return;
      }
      const continuation=canon?.chooseClock(option);
      if(continuation)finishPartyStart(continuation.empathy);
    },opening(){
      canon?.snapshot();
      enemyRuntime?.opening();drain();
      relics?.prepare();drain();if(!active())return;
      for(const unit of members(session)){
        emit('battleStart',cause('battle-start',unit),unit);drain();if(!active())return;
      }
      relics?.opening();drain();if(!active())return;
      canon?.opening(cause('battle-start',null),drain);if(!active())return;
      if(canon?.offerOpening()){session.phase='party';drain();return;}
      finishOpening();
    },endTurn,play,support,special(actor,command){
      enemyRuntime.special(actor,command);drain();finish(cause('en-command',actor));
      if(command.type==='omen'&&active())partyStart();
    }};
    function finishOpening(){
      for(const unit of session.front){
        if(unit.characterId==='louis'&&unit.companion?.passive==='genius'){
          unit.companion.awaiting=true;
          const context=cause('passive:louis-genius',unit);
          emit('companionChargeRequested',context,unit,{request:'charge-'+unit.id});
        }
        if(unit.characterId!=='sirius'||unit.companion?.passive!=='risk')continue;
        const context=cause('passive:sirius-risk',unit);
        putStatus(unit,{key:'strength'},1,context);
        generate(unit,{definitionId:'noise',zone:'discard'},1,context);
      }
      drain();
      partyStart();
    }
  }

  function begin(rules,{front,rear=[],enemies,leaderId,seed=1,hooks=[],relicRun,canonGrants=[],enemyOverrides={},enemyBalance,en11},openingSpend) {
    rulesFor(rules);
    check(Array.isArray(front)&&Array.isArray(rear)&&Array.isArray(enemies)&&number(seed,0,0xffffffff),'전투 시작 데이터가 올바르지 않습니다.');
    const common=(unit,row,side)=>({id:unit.id,characterId:unit.characterId??unit.id,row,side,
      roles:row==='enemy'?['enemy']:copy(unit.roles),powerId:unit.powerId??null,powerSystem:unit.powerSystem??null,tags:copy(unit.tags??[]),
      counters:copy(unit.counters??{}),formationCost:unit.formationCost??null});
    const modern=version(rules)===2;
    const body=unit=>({...(rules.growth?{growth:newGrowth()}:{}),...(rules.defenseRates?{defense:{glow:0,remainder:0,
      baseRate:own(rules.defenseRates,unit.powerId)??0,rateBonus:0,temporaryDexterity:0}}:{}),
      maxHp:unit.maxHp,hp:unit.hp??unit.maxHp,block:0,statuses:{},
      ...(modern?{modifiers:copy(unit.modifiers??{}),stunPolicy:unit.stunPolicy??'none',stunCharges:unit.stunCharges??0,stunnedTurn:0,stunResistUntil:0}:{})});
    const frontUnits=front.map((unit,i)=>{
      check(supportsRow(unit,'front')&&Array.isArray(unit.deck)&&unit.deck.length<=200,'전방 자격 또는 덱이 필요합니다.');
      const deck=unit.deck.map(card=>{
        check(own(rules.cards,card.definitionId)?.ownership!=='battle','교란은 탐사 덱으로 가져갈 수 없습니다.');
        return {...ownedCard(rules,card),temporary:{}};
      });
      const resources=unit.resources==null?{}:{resources:Object.fromEntries(Object.entries(unit.resources).map(([id,base])=>
        [id,{...copy(base),current:base.start,maxBonus:0,attackBonusDelta:0}]))};
      return {...common(unit,'front','party'),...body(unit),...resources,...(rules.frontline&&unit.companion?{companion:copy(unit.companion)}:{}),
        ...(rules.heat&&unit.powerId==='ember'?{heat:RPG.BattleHeat.blank()}:{}),slot:unit.slot??i+1,
        ...(rules.knot&&unit.powerId==='gravity'?{knot:RPG.BattleKnot.blank()}:{}),
        ...(rules.tactics?{tactics:RPG.BattleTactics.blank(unit.maxEnergy??DEFAULTS.energy,unit.drawCount??DEFAULTS.draw)}:{}),
        energy:0,maxEnergy:unit.maxEnergy??DEFAULTS.energy,drawCount:unit.drawCount??DEFAULTS.draw,
        zones:{draw:deck,hand:[],discard:[],exhaust:[]}};
    });
    const rearUnits=rear.map((unit,i)=>{
      check(supportsRow(unit,'rear'),'후방 편성 자격이 필요합니다.');
      const actions=copy(unit.actions??[]);
      return {...common(unit,'rear','party'),slot:unit.slot??i+1,actions,
        actionState:Object.fromEntries(actions.map(action=>[action.id,{uses:0,availableTurn:1}]))};
    });
    const session={version:version(rules),rulesId:rules.id,leaderId,front:frontUnits,rear:rearUnits,
      enemies:enemies.map(unit=>({...common(unit,'enemy','enemy'),...body(unit),pattern:copy(unit.pattern),intent:0,
        ...(rules.enemyContent?{enemy:RPG.EnemyBattle.initial(unit)}:{})})),
      turn:1,phase:'party',result:null,selected:leaderId,rng:seed,sequence:0,hooks:copy(hooks),firings:{},log:[]};
    if(en11)session.en11=copy(en11);
    if(rules.enemyContent)session.enemyControl={version:1,balance:enemyBalance??RPG.EnemyData.trial.id,
      overrides:copy(enemyOverrides),counts:{},totals:{},telemetry:{},acted:0,turnCards:{}};
    if(canonGrants.length&&rules.id==='far-light-reboot04-dev-v1')root.Reboot04Relics.init(session,canonGrants);
    if(rules.relics)session.relicState=RPG.BattleRelics.init(session,relicRun);
    if(modern){
      session.stats=Common.stats([...session.front,...session.enemies]);
      if(rules.defenseRates)for(const stat of Object.values(session.stats.units))
        for(const field of defenseFields)stat[field]=0;
      if(rules.growth)for(const stat of Object.values(session.stats.units))
        for(const field of growthStats)stat[field]=0;
      if(rules.heat)for(const stat of Object.values(session.stats.units))
        for(const field of RPG.BattleHeat.stats)stat[field]=0;
      if(rules.knot)for(const stat of Object.values(session.stats.units))
        for(const field of RPG.BattleKnot.stats)stat[field]=0;
      if(rules.tactics)for(const stat of Object.values(session.stats.units))
        for(const field of RPG.BattleTactics.stats)stat[field]=0;
      session.cardSerial=0;
    }
    session.front.sort((a,b)=>a.slot-b.slot);
    normalizeSelection(session);
    validate(session,rules,true);
    for(const unit of session.front){
      const deck=unit.zones.draw;
      shuffle(session,deck);
      if(rules.id==='far-light-reboot04-dev-v1'){
        const normal=[],innate=[];
        for(const card of deck)(hasKeyword(cardFace(rules,card),'innate')?innate:normal).push(card);
        deck.splice(0,deck.length,...normal,...innate);
      }
    }
    session.phase='opening';
    runtime(session,rules,openingSpend).opening();
    return validate(session,rules);
  }
  function step(rules,session,command,spend) {
    check(session.rulesId===rules.id&&session.version===version(rules),'전투 저장과 규칙 버전이 일치하지 않습니다.');
    check(!session.result&&session.phase==='party','진행 중인 파티 턴에서만 행동할 수 있습니다.');
    check(Boolean(session.relicChoice)===(command.type==='relicChoice'),'유물 필수 선택을 먼저 처리하세요.');
    const next=copy(session);
    const actor=next.front.find(unit=>unit.id===command.actorId&&alive(unit));
    const run=runtime(next,rules,spend);
    check(!next.en11?.omen||command.type==='omen','필수 흉조 선택');
    switch(command.type){
      case 'omen':case 'enAction':check(next.en11,'EN 전용');run.special(actor,command);break;
      case 'select':check(actor&&!actor.captive,'생존한 전방 참가자를 선택하세요.');next.selected=actor.id;break;
      case 'devDeck':{
        check(rules.tactics&&actor?.id===next.selected,'선택한 전열의 검증 덱이 필요합니다.');
        if(command.action==='add'){
          check(own(rules.cards,command.definitionId)?.ownership==='common','공용 카드 정의를 선택하세요.');
          let id;
          do{id='dev-deck:'+(++next.cardSerial);}
          while(next.front.some(unit=>ZONES.some(zone=>unit.zones[zone].some(card=>card.id===id))));
          const card=ownedCard(rules,{id,ownerId:actor.id,definitionId:command.definitionId,version:command.version});
          const zone=actor.zones.hand.length<Common.handLimit?'hand':'draw';
          actor.zones[zone].push({...card,temporary:{}});
        }else{
          const zone=ZONES.find(zone=>actor.zones[zone].some(card=>card.id===command.cardId));
          check(zone&&own(rules.cards,actor.zones[zone].find(x=>x.id===command.cardId).definitionId)?.ownership!=='battle'&&
            !actor.tactics.installs.some(item=>item.card===command.cardId),'활성 지속 카드 또는 존재하지 않는 카드입니다.');
          const cards=actor.zones[zone];
          if(command.action==='remove')actor.zones[zone]=remove(cards,command.cardId,actor.id);
          else if(command.action==='upgrade')actor.zones[zone]=upgrade(rules,cards,command.cardId,actor.id)
            .map((card,index)=>({...cards[index],...card}));
          else throw new Error('알 수 없는 검증 덱 조작입니다.');
        }
        break;
      }
      case 'devUpgrade':
        check(rules.knot&&actor?.id===next.selected&&actor?.powerId==='gravity','중력매듭 검증 손패에서만 강화할 수 있습니다.');
        actor.zones.hand=upgrade(rules,actor.zones.hand,command.cardId,actor.id)
          .map((card,index)=>({...actor.zones.hand[index],...card}));
        break;
      case 'play':check(actor&&actor.id===next.selected,'선택한 전방 참가자만 행동할 수 있습니다.');
        run.play(actor,command.cardId,command.targetId,command.discardCardId,command.spendLuck,command.quantity,null,command.statusIds,command.w03);break;
      case 'relicChoice':run.chooseRelic(command.option,command.selectedIds);break;
      case 'companionCharge':check(rules.frontline,'전열 검증 경로가 필요합니다.');
        run.chooseCharge(actor,command.option);break;
      case 'support':run.support(next.rear.find(unit=>unit.id===command.actorId),command.actionId,command.targetId);break;
      case 'endTurn':run.endTurn(command.retain);break;
      default:throw new Error('지원하지 않는 전투 명령입니다.');
    }
    if(rules.enemyContent&&next.result)for(const unit of next.front)for(const zone of ZONES)
      unit.zones[zone]=unit.zones[zone].filter(card=>!card.generated);
    return validate(next,rules);
  }
  function serialize(rules,session) {return JSON.stringify(validate(session,rules));}
  function deserialize(rules,text) {
    check(typeof text==='string'&&text.length<=2000000,'신규 전투 저장 형식이 올바르지 않습니다.');
    return validate(JSON.parse(text),rulesFor(rules));
  }
  function previewCard(rules,session,{actorId,cardId,targetId,discardCardId}) {
    const command={type:'play',actorId,cardId,targetId,discardCardId};
    try{
      const result=step(rules,session,command);
      return {ok:true,events:result.log.filter(event=>event.id>session.sequence)};
    }catch(error){
      return {ok:false,reason:error.message,events:[]};
    }
  }
  function carryoverHp(session) {
    check(session.result,'전투 종료 후 체력을 인계할 수 있습니다.');
    return Object.fromEntries(session.front.map(unit=>[unit.characterId,unit.hp]));
  }
  RPG.BattleNext=Object.freeze({DEFAULTS,EVENTS,TYPES,ownedCard,upgrade,remove,cardFace,intentFor,resourceInfo,defenseInfo,growthInfo,previewCard,carryoverHp,summary:state=>Common?.summary(state)??null,begin,step,serialize,deserialize});
})(globalThis);
