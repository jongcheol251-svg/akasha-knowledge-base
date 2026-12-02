(function (root) {
  'use strict';
  function requireRule(condition,message) {
    if (!condition) throw Error(message);
  }
  function withoutCard(deck, cardId, eligible) {
    const index=deck.findIndex(card=>card.id===cardId && eligible(card));
    requireRule(index>=0,'제거할 수 있는 카드가 없습니다.');
    return [...deck.slice(0,index),...deck.slice(index+1)];
  }
  function purification(deck, available, cardId, eligible) {
    if (cardId===null) return {deck,available};
    requireRule(available,'정화의 인장 충전이 없습니다.');
    return {deck:withoutCard(deck,cardId,eligible),available:false};
  }
  function supplyOptions(probe, event, agents) {
    if (!probe.acquired || probe.spentFloors.includes(event.floor) || !event.eligibleTreasure
      || probe.acquired===event.id || event.ancestorIds.includes(probe.acquired)) return [];
    return ['credits',...agents.filter(unit=>unit.hp>0 && unit.hp<unit.maxHp).map(unit=>unit.id)];
  }
  function supplyCommit(probe, event, agents, credits, choice) {
    requireRule(supplyOptions(probe,event,agents).includes(choice),'개척자의 보급함에서 유효한 보상을 선택하세요.');
    return {
      probe:{...probe,spentFloors:[...probe.spentFloors,event.floor]},
      agents:agents.map(unit=>unit.id===choice?{...unit,hp:Math.min(unit.maxHp,unit.hp+5)}:unit),
      credits:credits+(choice==='credits'?20:0)
    };
  }

  function uniform(size, draw) {
    requireRule(Number.isInteger(size) && size>0 && size<=0xffffffff,'추첨 후보 수가 올바르지 않습니다.');
    if (size===1) return 0;
    const upper=0x100000000 - (0x100000000 % size);
    let roll;
    do { roll=draw(); } while(roll>=upper);
    return roll%size;
  }
  function excavationOffers(registry,eligible,draw) {
    const pool=registry.filter(item=>(item.tier==='common'||item.tier==='rare') && item.code!=='S18' && eligible(item));
    requireRule(new Set(pool.map(item=>item.code)).size===pool.length,'유물 후보가 중복되었습니다.');
    const offers=[];
    while (offers.length<3&&pool.length) offers.push(pool.splice(uniform(pool.length,draw),1)[0].code);
    return offers;
  }
  function excavationValidate(offers,choices,eligible) {
    const codes=choices.map(row=>row.code);
    requireRule(codes.length<=2 && new Set(codes).size===codes.length && choices.every(row=>offers.includes(row.code)&&eligible(row)),
      '발굴권 증서 후보 또는 소유자가 유효하지 않습니다.');
    return choices;
  }
  function supportPlan(operator,turn,canAct,borrowCandidates,normal) {
    if (!operator || !canAct || operator.availableTurn>turn) return null;
    const eligible=borrowCandidates.filter(candidate=>candidate.alive && !candidate.leader
      && candidate.kind==='active' && candidate.targets.length);
    if (operator.hasOP11 && !operator.firstUseCommitted && eligible.length) return {kind:'borrow',choices:eligible};
    if (operator.charges>0 && normal?.targets.length) return {kind:'normal',choices:[normal]};
    return null;
  }
  function supportCommit(operator,plan,turn,target,draw) {
    requireRule(plan?.choices.length && operator.availableTurn<=turn,'지금 사용할 수 있는 지원이 없습니다.');
    const borrowed=plan.kind==='borrow';
    const chosen=borrowed?plan.choices[uniform(plan.choices.length,draw)]:plan.choices[0];
    const targets=chosen.all ? [...chosen.targets]
      : borrowed ? [chosen.targets[uniform(chosen.targets.length,draw)]]
      : [target];
    requireRule(targets.every(id=>chosen.targets.includes(id)) && (borrowed || operator.charges>0),'유효한 지원 대상이나 잔량이 없습니다.');
    const charges=operator.charges-Number(!borrowed);
    return {
      operator:{...operator,charges,firstUseCommitted:true,availableTurn:turn+(operator.hasOP06?3:2),
        consecutiveWins:0},outcome:{actualUser:operator.id,ability:chosen.id,originalOwner:chosen.owner,targets,
        consumed:operator.charges-charges,exhausted:operator.charges>0&&charges===0,suppressDedicatedLine:borrowed}
    };
  }
  function chooseCommunication(candidates,previous,draw) {
    if (!candidates.length) return null;
    if (candidates.length>1 && candidates.some(row=>!Number.isFinite(row.priority))) {
      throw Error('지정 순위가 없는 실제 동시 통신 경합입니다.');
    }
    const rank=Math.min(...candidates.map(row=>row.priority??19));
    const group=candidates.filter(row=>(row.priority??19)===rank);
    const fresh=group.filter(row=>row.id!==previous);
    const eligible=fresh.length?fresh:group;
    return eligible[uniform(eligible.length,draw)];
  }
  root.Reboot04Rules=Object.freeze({purification,supplyOptions,supplyCommit,excavationOffers,excavationValidate,
    supportPlan,supportCommit,chooseCommunication});
})(globalThis);
