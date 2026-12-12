def engine(src):
 def sub(a,b):
  nonlocal src
  assert src.count(a)==1,a
  src=src.replace(a,b)
 sub("if(!session.enemies.some(unit=>alive(unit)||unit.enemy?.critical))","if(session.en11?.escaped||!session.enemies.some(unit=>alive(unit)||unit.enemy?.critical))")
 sub("session.result=result;", """if(session.en11){
        const q=session.en11;
        q.settlement??={kind:q.escaped?'escape':result,baseReward:result==='win'?session.eciEncounter?.id??q.encounter:null,count:1};
        q.omen=null;
      }
      session.result=result;""")
 sub('const pending=Math.min(unit.hp,amount);',"""const rawLoss=amount;
      if(session.en11&&kind==='indirect')amount=enemyRuntime.limitLoss(unit,amount);
      const pending=Math.min(unit.hp,amount);""")
 sub('if(damage<=0){',"""if(session.en11&&rawLoss>0)emit('enDamage',context,unit,{kind,requested:rawLoss,cap:rawLoss-amount,prevented:pending-damage,overkill:amount-pending,actual:damage});
      if(damage<=0){""")
 sub('const hpDamage=total-blocked-glowAbsorbed;',"""const afterDefense=total-blocked-glowAbsorbed;
      const hpDamage=session.en11?enemyRuntime.limitLoss(unit,afterDefense):afterDefense;""")
 sub('afterglowAbsorbed:glowAbsorbed,hpLost:',"afterglowAbsorbed:glowAbsorbed,...(session.en11?{capBlocked:afterDefense-hpDamage}:{}),hpLost:")
 sub('const fullyBlocked=hpDamage===0;',"""const fullyBlocked=total>0&&(session.en11?.guardOnly?blocked===total:afterDefense===0);""")
 sub("if(enemyRuntime?.defeated(unit,context)){","""if(context.origin==='enemy:absorb'){
          emit('sacrificed',context,unit,{life:unit.enemy.life});unit.enemy.retired='absorb';
          if(heat)expire(unit,'burn',context,'sacrifice');
          return damage;
        }
        if(enemyRuntime?.defeated(unit,context)){""")
 sub("stop(unit,ctx){","""stop(unit,ctx){
        if(session.en11){unit.enemy.retired=ctx.retire||'stop';emit('retired',ctx,unit,{reason:unit.enemy.retired});}""")
 sub("if(active()){session.turn++;partyStart();}", """if(active()){
        session.turn++;
        if(session.en11&&enemyRuntime.requestOmen()){session.phase='party';normalizeSelection(session);}
        else partyStart();
      }""")
 sub("function endTurn(retain) {","""function endTurn(retain) {
      if(session.en11){enemyRuntime.beforeEnd();drain();finish(cause('end-contract',null));if(!active())return;}""")
 sub("knot?.partyStart();","""if(session.en11){enemyRuntime.beforeStart();drain();finish(cause('start-contract',null));if(!active())return;}
      knot?.partyStart();""")
 sub("draw(unit,unit.drawCount+(canon?.drawExtra(unit)??0),context,session.turn===1);","""if(!unit.captive){
          const n=unit.drawCount+(canon?.drawExtra(unit)??0);
          draw(unit,n>1&&session.en11?.curses.C11?n-1:n,context,session.turn===1);
        }""")
 sub('const cost=discount?.cost??priorCost;',"""const basePayment=discount?.cost??priorCost;
      const cost=basePayment+Number(!!(basePayment>0&&session.en11?.curses.C21&&actor.taxTurn!==session.turn&&!automatic));
      if(cost>basePayment)actor.taxTurn=session.turn;
      if(session.en11){
        check(!actor.captive,'감금 중');
        check(!(!automatic&&actor.cover&&face.attack),'엄폐 중 공격 불가');
        check(!target?.enemy?.shelter||!session.enemies.some(e=>e.id===target.enemy.shelter&&alive(e))||!face.attack,'피난 중');
      }""")
 sub('if(enemyRuntime)context.enemyCard=enemyRuntime.cardBeginning(actor,face,target);',"""if(enemyRuntime){context.enemyCard=enemyRuntime.cardBeginning(actor,face,target);context.enemyCard.auto=!!automatic;}""")
 sub('},endTurn,play,support};',"""},endTurn,play,support,special(actor,command){
      enemyRuntime.special(actor,command);drain();finish(cause('en-command',actor));
      if(command.type==='omen'&&active())partyStart();
    }};""")
 sub("switch(command.type){","""check(!next.en11?.omen||command.type==='omen','필수 흉조 선택');
    switch(command.type){
      case 'omen':case 'enAction':check(next.en11,'EN 전용');run.special(actor,command);break;""")
 sub("enemyOverrides={},enemyBalance},openingSpend)","enemyOverrides={},enemyBalance,en11},openingSpend)")
 sub("if(rules.enemyContent)session.enemyControl=", """if(en11)session.en11=copy(en11);
    if(rules.enemyContent)session.enemyControl=""")
 sub("const EVENTS = Object.freeze([","const EVENTS = Object.freeze(['specialKO','enDamage','sacrificed','retired','summoned',")
 sub('RPG.EnemyBattle.create(session,{emit,','RPG.EnemyBattle.create(session,{exhaust:contentExhausted,emit,')
 sub('apply(effect,target,context);\n            if(resolve)',"""apply(effect,target,context);
            if(session.en11&&anchor?.enemy?.definitionId==='pattern_reader'&&i===0&&hits===2&&context.firstBlocked)break;
            if(resolve)""")
 sub('if(context.actionMeter)context.actionMeter.hp+=hpLost;',"""if(context.actionMeter)context.actionMeter.hp+=hpLost;
      if(total>0&&!hpLost)context.firstBlocked=true;""")
 sub('if(enemyRuntime?.defeated(unit,context)){',"""if(session.en11&&unit.side==='party'&&!session.front.some(x=>x.hp&&!x.captive)){
          for(const x of session.front)if(x.captive){const jail=unitById(session,x.captive);delete x.captive;if(jail){jail.hp=0;jail.enemy.retired='rescue';}}
        }
        if(enemyRuntime?.defeated(unit,context)){""")
 sub("if(!result)return;\n      if(result==='win')","""if(session.en11?.flagDue&&!session.en11.flagUsed&&result!=='loss'){
        const living=session.front.filter(alive).sort((a,b)=>a.hp*b.maxHp-b.hp*a.maxHp);
        if(living.length){
          session.en11.flagUsed=true;
          heal(living[0],4,cause('relic:S17',null,living[0]));drain();
        }
      }
      if(!result)return;
      if(result==='win')""")
 sub("const killed=emit('enemyKilled'","""if(session.en11&&!unit.enemy.parent&&!session.en11.flagUsed&&session.canonRelics?.items.some(it=>root.Reboot04RelicDefinitions[it.id].code==='S17'))session.en11.flagDue=true;
          const killed=emit('enemyKilled'""")
 sub("const maximum=enemyRuntime?", "if(unit.captive)continue;\n        const maximum=enemyRuntime?")
 sub("const opposition=anchor?.side==='enemy'?session.front:session.enemies;","const opposition=anchor?.side==='enemy'?session.front.filter(p=>!p.captive):session.enemies;")
 sub("if(context.origin==='enemy:absorb'){","if(unit.enemy&&context.origin==='enemy:absorb'){")
 sub("if(!unit || (!active()&&effect.type!=='counter'))return;","""if(!unit || (!active()&&effect.type!=='counter'))return;
      if(session.en11&&unit.enemy?.hidden&&unitById(session,context.source)?.side==='party')enemyRuntime.reveal(unit);""")
 sub('function draw(unit,amount,context,first=false) {','function draw(unit,amount,context,first=false) {\n      if(unit.captive)return;')
 sub("const cleanup=session.front.flatMap", "const cleanup=session.front.filter(x=>!x.captive).flatMap")
 sub("if(alive(unit)&&unit.zones.hand.includes(card))", "if(!unit.captive&&alive(unit)&&unit.zones.hand.includes(card))")
 sub("return selector==='allAllies'?ally:opposition;", "return selector==='allAllies'?ally.filter(x=>!x.captive):opposition;")
 sub("const bodyguard=session.front.find(member=>alive(member)&&", "const bodyguard=session.front.find(member=>alive(member)&&!member.captive&&")
 sub("context={...context,beforeInterception:unit.id,target:bodyguard.id};","if(context.actionMeter)context.actionMeter.intercepted=true;\n          context={...context,beforeInterception:unit.id,target:bodyguard.id};")
 sub("case 'select':check(actor,", "case 'select':check(actor&&!actor.captive,")
 sub("if(session.en11&&unit.side==='party'&&!session.front.some(x=>x.hp&&!x.captive)){","if(session.en11&&unit.side==='party'&&(unit.captive||!session.front.some(x=>x.hp&&!x.captive))){")
 sub("}else if(!context.linkLoss){\n        bump(unit,'hpSpent',damage);","""}else if(kind==='special'){
        emit('specialKO',context,unit,{amount:damage,reason:'oxygen'});
      }else if(!context.linkLoss){
        bump(unit,'hpSpent',damage);""")
 sub("if(modern&&!context.linkLoss){", "if(modern&&!context.linkLoss&&kind!=='special'){")
 sub("if(session.en11&&rawLoss>0)", "if(session.en11&&kind!=='special'&&rawLoss>0)")
 return src



