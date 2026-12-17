(function (root) {
  'use strict';
  const RPG = root.RPG;
  const B = RPG.BattleNext;
  const D = RPG.EnemyData;
  const T = root.Reboot04Transaction;
  const R = root.Reboot04Rules;
  const frontline=root.Reboot04Frontline;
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
  const powers = Object.freeze({strength:RPG.StrengthBattle,prism:RPG.PrismBattle,ember:RPG.EmberBattle,gravity:RPG.GravityBattle});
  // Exercise the existing engine resources with a small set of previously authored cards.
  const powerCards = Object.freeze({
    strength:['strength_accelerator','strength_drive'],prism:['prism_layer','prism_light_shield'],
    ember:['ember_ignition','ember_spark'],gravity:['gravity_bind','gravity_crush_impact']
  });
  const initialDeck = fixtureCards.slice(0,8);
  const expandedDecks = [
    fixtureCards.slice(8,16), fixtureCards.slice(16),
    ['common_focus','common_rewind','common_heavy_strike','common_cover_ally','common_laceration','common_medkit','common_trump_card','common_flurry']
  ];
  const contentGroups = Object.freeze({
  "common": [
    "common_combat_awakening",
    "common_guard_focus",
    "common_combat_training",
    "common_guard_training",
    "common_tactical_reform",
    "common_mental_focus",
    "common_defensive_gear",
    "common_tactics_manual",
    "common_overaction",
    "common_deferred_payment",
    "common_recycle",
    "common_adaptation",
    "common_transcendence",
    "common_combat_instinct",
    "common_indomitable_will",
    "common_prepared_tactics"
  ],
  "strength": [
    "strength_strike",
    "strength_flurry",
    "strength_guard",
    "strength_counter",
    "strength_pump",
    "strength_crack",
    "strength_rush",
    "strength_fault",
    "strength_brace",
    "strength_finish",
    "strength_full_throttle",
    "strength_muscle_fortress",
    "strength_limit",
    "strength_combat_booster",
    "strength_hyper_muscle",
    "strength_max_out",
    "strength_breakthrough"
  ],
  "prism": [
    "prism_slash",
    "prism_edge",
    "prism_mirage_veil",
    "prism_flash_barrier",
    "prism_reserve",
    "prism_bulwark",
    "prism_relay",
    "bulwark",
    "prism_phantasm",
    "prism_core",
    "shieldcast",
    "prism_guard",
    "prism_facet",
    "prism_reflect",
    "prism_mirror_armor",
    "prism_hologram_decoy",
    "prism_absolute_prism"
  ],
  "gravity": [
    "gravity_shot",
    "gravity_orbital_wave",
    "gravity_guard",
    "gravity_orbital_sling",
    "gravity_zero_point",
    "gravity_shield",
    "gravity_heavy_pressure",
    "gravity_pressure",
    "gravity_anchor",
    "gravity_singular_field",
    "gravity_event_horizon",
    "gravity_orbital_wall",
    "gravity_phase_shift",
    "gravity_attraction",
    "gravity_distortion",
    "gravity_singular_core",
    "gravity_zero_gravity"
  ],
  "ember": [
    "ember_blaze_shot",
    "ember_blazing_edge",
    "ember_heat_veil",
    "ember_heat_cycle",
    "ember_flame_shield",
    "ember_ash_field",
    "ember_flare_burst",
    "ember_reignition",
    "ember_inferno",
    "ember_afterburn",
    "ember_backdraft",
    "ember_chain_eruption",
    "ember_phoenix_flame",
    "ember_wildfire",
    "ember_flashpoint",
    "ember_overheat",
    "ember_eternal_flame"
  ],
  "louis": [
    "frontline-louis-bracelet",
    "frontline-louis-fast-charge",
    "frontline-louis-backup-battery",
    "frontline-louis-magic-missile",
    "frontline-louis-spark-burst",
    "frontline-louis-chain-lightning",
    "frontline-louis-flash-bolt",
    "frontline-louis-spirit-ward",
    "frontline-louis-aux-computation",
    "frontline-louis-bolt-fang",
    "frontline-louis-arcane-dismantle",
    "frontline-louis-cross-shock",
    "frontline-louis-power-supply",
    "frontline-louis-residual-power",
    "frontline-louis-full-sync",
    "frontline-louis-all-gears",
    "frontline-louis-bolt-play"
  ],
  "rubelia": [
    "frontline-rubelia-earth-blessing",
    "frontline-rubelia-quiet-spring",
    "frontline-rubelia-life-spring",
    "frontline-rubelia-thorn-rock",
    "frontline-rubelia-steadfast-guard",
    "frontline-rubelia-earth-counter",
    "frontline-rubelia-dear-companions",
    "frontline-rubelia-rift-hex",
    "frontline-rubelia-suppress-hex",
    "frontline-rubelia-return-wave",
    "frontline-rubelia-focus-spirit",
    "frontline-rubelia-cleansing-spring",
    "frontline-rubelia-force-bind",
    "frontline-rubelia-spellblade",
    "frontline-rubelia-dispel-hex",
    "frontline-rubelia-silence-veil",
    "frontline-rubelia-spell-echo",
    "frontline-rubelia-echo-wall",
    "frontline-rubelia-mysticism",
    "frontline-rubelia-deep-bond",
    "frontline-rubelia-protecting-heart"
  ],
  "borden": [
    "frontline-borden-embargo",
    "frontline-borden-apology",
    "frontline-borden-tip",
    "frontline-borden-malicious-edit",
    "frontline-borden-paid-sponsor",
    "frontline-borden-indiscriminate",
    "frontline-borden-groundless-accusation",
    "frontline-borden-victim-act",
    "frontline-borden-honest-bullets",
    "frontline-borden-deflect",
    "frontline-borden-viral-views",
    "frontline-borden-algorithm",
    "frontline-borden-haters",
    "frontline-borden-conspiracy",
    "frontline-borden-trending",
    "frontline-borden-overconfidence"
  ],
  "sirius": [
    "frontline-sirius-overinvestment",
    "frontline-sirius-negotiation",
    "frontline-sirius-risk-return",
    "frontline-sirius-over-limit",
    "frontline-sirius-set-debt",
    "frontline-sirius-demand-letter",
    "frontline-sirius-debt-cleanup",
    "frontline-sirius-default",
    "frontline-sirius-pass-loss",
    "frontline-sirius-error-detect",
    "frontline-sirius-loss-capital",
    "frontline-sirius-coercive-talk",
    "frontline-sirius-crazy-human",
    "frontline-sirius-impound",
    "frontline-sirius-lawful-collection",
    "frontline-sirius-enforcement",
    "frontline-sirius-debtor-list",
    "frontline-sirius-collect-receivables",
    "frontline-sirius-sirius-loan",
    "frontline-sirius-restructure",
    "frontline-sirius-full-power",
    "frontline-sirius-warm-up",
    "frontline-sirius-machine-body"
  ],
  "risha": [
    "frontline-risha-unwavering",
    "frontline-risha-pressure",
    "frontline-risha-intercept",
    "frontline-risha-ally-shield",
    "frontline-risha-rainbow-shield",
    "frontline-risha-reckless-charge",
    "frontline-risha-seize-chance",
    "frontline-risha-shield-bash",
    "frontline-risha-neural-accelerate",
    "frontline-risha-shield-recall",
    "frontline-risha-throw-self",
    "frontline-risha-desperate",
    "frontline-risha-strong-body",
    "frontline-risha-overcome-pain",
    "frontline-risha-emergency-recover",
    "frontline-risha-self-healing",
    "frontline-risha-clench",
    "frontline-risha-regen-boost",
    "frontline-risha-still-standing",
    "frontline-risha-steady-advance",
    "frontline-risha-now-okay",
    "frontline-risha-no-retreat",
    "frontline-risha-beyond-limits",
    "frontline-risha-overlife",
    "frontline-risha-things-to-protect",
    "frontline-risha-neural-implant",
    "frontline-risha-rise-strength",
    "frontline-risha-rise-again",
    "frontline-risha-indomitable-combo"
  ],
  "baekha": [
    "frontline-baekha-levitation",
    "frontline-baekha-mobile-strike",
    "frontline-baekha-gentle-energy",
    "frontline-baekha-all-swords",
    "frontline-baekha-order-blades",
    "frontline-baekha-read-blade",
    "frontline-baekha-transfer",
    "frontline-baekha-whisper",
    "frontline-baekha-quick-sword",
    "frontline-baekha-jinak-strike",
    "frontline-baekha-blade-flow",
    "frontline-baekha-sword-pressure",
    "frontline-baekha-dual-deploy",
    "frontline-baekha-triple-strike",
    "frontline-baekha-return-sword",
    "frontline-baekha-chain-swords",
    "frontline-baekha-triple-form",
    "frontline-baekha-escort-form",
    "frontline-baekha-sword-curtain",
    "frontline-baekha-cross-draw",
    "frontline-baekha-flash",
    "frontline-baekha-jina-school",
    "frontline-baekha-circulation",
    "frontline-baekha-firm-form",
    "frontline-baekha-jina-array",
    "frontline-baekha-bright-sword"
  ]
});
  const groups=Object.fromEntries(Object.entries(contentGroups).map(([k,ids])=>[k,CX.by(k,1)?CX.cards.filter(d=>d.owner===k&&d.n!==41).map(d=>d.definition):ids]));
  const contentCards=Object.keys(contentGroups).flatMap(group=>contentGroups[group]);
  const contentOwner=id=>Object.keys(groups).find(group=>groups[group].includes(id));
  const legacyBase = RPG.SharedCards.rules;
  const cardDefinitions = {...Object.fromEntries([...fixtureCards,...Object.values(powerCards).flat(),...contentCards.filter(id=>!id.startsWith('frontline-'))].map(id=>[id,legacyBase.cards[id]])),
    ...frontline?.cards,...(frontline?Object.fromEntries(Object.entries(D.cards).filter(([id])=>
      !['polluted_neural','polluted_erosion'].includes(id))):{})};
  for(const id of Object.keys(cardDefinitions))if(/^frontline-(baekha|louis|risha)-/.test(id))delete cardDefinitions[id]; CX.install(cardDefinitions);
  const rules = Object.freeze({...legacyBase,id:T.RULESET,cards:cardDefinitions,enemyContent:true,frontline,
    statuses:{...legacyBase.statuses,rubeliaSilence:{polarity:'harmful',stack:'intensity',perStack:true,modifiers:{attackFlat:-1}}}});
  const historicalEnemySets=new Set(['fixed_shooter','fixed_shooter,ward_carrier','runaway_capacitor']);
  const encounters=Object.freeze(Object.fromEntries(Object.entries(D.encounters).map(([id,foes])=>{
    const ranks=foes.map(foe=>D.original.units[foe].tier);
    const tier=ranks.includes('boss')?'boss':ranks.includes('elite')?'elite':'normal';
    const label=foes.map(foe=>D.original.units[foe].name).join(' + ');
    return [id,Object.freeze({id,tier,label})];
  })));
  const traits=Object.freeze(Object.fromEntries(Object.entries(D.original.traits).map(([id,trait])=>[id,trait.name])));
  function encounterLineup(id,trait=null){
    if(root.EN11&&Object.hasOwn(root.EN11.enc,id)){
      if(trait)throw Error('연구 조우 특성 미지원');
      const r=root.EN11.enc[id],ids=r.ids.map(key=>root.EN11.defs[key].id);
      // The pack fixture keeps both cooperating attackers ahead of the commander (VX07).
      const chief=ids.indexOf(root.EN11.defs['Q-E03'].id);
      if(chief>=0)ids.push(...ids.splice(chief,1));
      const layout=D.lineup(ids,{}, {},D.lab.id);
      if(r.ids.includes('Q-B04'))layout[1].hp=layout[2].hp=18;
      return layout;
    }
    if(!Object.hasOwn(encounters,id)||trait!==null&&(!Object.hasOwn(traits,trait)||id!=='duelist'))
      throw Error('승인된 개발 조우와 강화 특성을 선택하세요.');
    return D.lineup(id,{},trait?{'enemy-1':[trait]}:{},D.original.id);
  }
  function validEncounter(battle){
    const trial=battle.eciEncounter;
    if(!Object.hasOwn(battle,'eciEncounter'))
      return historicalEnemySets.has(battle.enemies.map(x=>x.enemy.definitionId).join(','));
    if(!trial||Object.keys(trial).sort().join(',')!=='id,trait')return false;
    let layout;
    try{layout=encounterLineup(trial.id,trial.trait);}catch{return false;}
    return layout.length===battle.enemies.length&&layout.every((expected,i)=>{
      const saved=battle.enemies[i],info=saved.enemy;
      return saved.id===expected.id&&info.definitionId===expected.definitionId&&info.parent===expected.parent&&
        info.slot===expected.slot&&JSON.stringify(info.traits)===JSON.stringify(expected.traits);
    });
  }
  const enemyNames = Object.fromEntries(Object.entries(D.original.units).map(([id,unit])=>[id,unit.name]));
  // Approved character IDs and their existing design HP for the isolated FB11 examination only.
  const companionHealth=Object.freeze({louis:50,rubelia:55,borden:50,sirius:65,risha:70,baekha:55});
  const louAction='louis-active';
  const louis=Object.freeze({id:'probe-operator-louis',characterId:'louis',roles:['rear'],actions:[{
    id:louAction,target:'ally',limit:2,cooldown:1,
    effects:[{type:'energy',to:'target',amount:2},{type:'draw',to:'target',amount:3}]
  }]});

  const fx=(type,amount,to='target',key)=>({type,to,amount,...(key?{key}:{})});
  const supportRoster=Object.freeze({
    louis,rubelia:rear('rubelia','ally',[fx('heal',12),fx('status',3,'target','regeneration')]),
    borden:rear('borden','enemy',['weak','vulnerable','exposed'].map(id=>fx('status',2,'target',id))),
    sirius:rear('sirius','ally',[fx('status',3,'target','strength')]),
    risha:rear('risha','allAllies',[fx('block',7,'allAllies'),fx('status',1,'allAllies','protection')]),
    baekha:rear('baekha','ally',[fx('status',3,'target','dexterity')])
  });
  function rear(id,target,effects){
    return {id:'probe-operator-'+id,characterId:id,roles:['rear'],actions:[{id:id+'-active',target,limit:2,cooldown:1,effects}]};
  }
  function withSupportLimit(unit,limit){
    return {...unit,actions:unit.actions.map(action=>({...action,limit}))};
  }
  function spiritCommand(key,assignment){
    if(!assignment)return null;
    if(assignment.definition){
      const definition=frontline.cards[assignment.definition];
      return definition?.characterId==='rubelia'?definition[assignment.version]?.spiritOrders?.[key]??null:null;
    }
    return key==='onyx'?{regeneration:assignment.amount}: {block:assignment.amount};
  }
  function validSpirit(key,assignment,front){
    if(assignment===null)return true;
    if(!assignment||!front.some(unit=>unit.id===assignment.target&&unit.hp>0))return false;
    const fields=Object.keys(assignment).sort().join(',');
    if(fields==='amount,target')return (key==='onyx'?[3,4]:[9,12]).includes(assignment.amount);
    return fields==='definition,target,version'&&['base','upgraded'].includes(assignment.version)&&
      typeof assignment.definition==='string'&&Object.hasOwn(frontline.cards,assignment.definition)&&!!spiritCommand(key,assignment);
  }
  function validateBattle(battle) {
    const f=battle.startFrame;
    if(f&&(!battle.front.some(a=>a.id===f.owner&&a.hp&&a.characterId==='louis'&&a.companion?.awaiting)||f.turn!==battle.turn||f.stage!=='after-charge'||!Array.isArray(f.front)||new Set(f.front).size!==f.front.length||!f.front.every(id=>battle.front.some(u=>u.id===id))))throw Error('시작 계속점 오류');
    const q=battle.en11;
    if(q){
      const nonneg=n=>Number.isSafeInteger(n)&&n>=0;
      if(!nonneg(q.distance)||q.distance>24||!nonneg(q.moves)||q.moves>2||
        battle.front.some(a=>a.oxygen!=null&&(!nonneg(a.oxygen)||a.oxygen>8)||
          a.captive&&!battle.enemies.some(x=>x.id===a.captive&&x.enemy.definitionId==='en11_q_b01_m01'&&x.hp))||
        battle.enemies.some(u=>u.enemy.percent!=null&&(!nonneg(u.enemy.percent)||u.enemy.percent%10||u.enemy.percent>100||!nonneg(u.enemy.used)))||
        q.order&&(new Set(q.order).size!==q.order.length||q.order.some(id=>!battle.enemies.some(x=>x.id===id))||
          battle.enemies.some(x=>x.hp&&!q.order.includes(x.id)))||
        q.omen&&JSON.stringify(q.omen.options)!==JSON.stringify([1,2,3].map(i=>'C'+Math.min(3,1+Math.floor(battle.turn/3))+i))||
        !!q.settlement!==!!battle.result||q.settlement&&q.settlement.count!==1)
        throw Error('EN-11 전투 저장 경계 오류');
    }
    B.serialize(rules,battle);
    if(Object.hasOwn(battle,'openingAnnouncement')&&(battle.openingAnnouncement!==true||!battle.rear.length||
      battle.turn!==1||battle.result))throw Error('전투 시작 통신 저장 상태가 올바르지 않습니다.');
    if(Object.hasOwn(battle,'operatorPassives')&&battle.operatorPassives!==true)throw Error('지원 패시브 저장 플래그가 올바르지 않습니다.');
    for(const unit of battle.front){
      CX.valid(unit);
      if(!Object.hasOwn(unit,'companion'))continue;
      const model=unit.companion;
      if(frontline&&unit.characterId==='baekha'){
        if(!model||Object.keys(model).length!==1||!Object.hasOwn(frontline.baekhaAbilities,model.passive))





          throw Error('백하 소드캐리어 저장 상태가 올바르지 않습니다.');
        continue;
      }
      if(frontline&&unit.characterId==='rubelia'){
        if(!model||Object.keys(model).filter(key=>key!=='installs').sort().join(',')!=='completed,onyx,passive,pebbles'||
          (Object.hasOwn(model,'installs')&&(!Array.isArray(model.installs)||!model.installs.length||
            new Set(model.installs).size!==model.installs.length||!model.installs.every(id=>
              unit.zones.exhaust.some(card=>card.id===id&&frontline.cards[card.definitionId]?.[card.version]?.spiritInstall))))||!Object.hasOwn(frontline.rubeliaAbilities,model.passive)||
          ![0,1,2,3].includes(model.completed)||
          !['onyx','pebbles'].every(key=>validSpirit(key,model[key],battle.front)))
          throw Error('루벨리아 정령 상태가 올바르지 않습니다.');
        continue;
      }
      if(frontline&&unit.characterId==='sirius'){
        if(!model||Object.keys(model).filter(key=>!['warmUp','lossCarry'].includes(key)).join(',')!=='passive'||
          (model.warmUp!==undefined&&(!Number.isSafeInteger(model.warmUp)||model.warmUp<1))||
          (model.lossCarry!==undefined&&(!model.lossCarry||Object.entries(model.lossCarry).some(([id,n])=>!Number.isSafeInteger(n)||n<1||n>2||
            !unit.zones.exhaust.some(card=>card.id===id&&card.definitionId==='frontline-sirius-loss-capital'))))||!Object.hasOwn(frontline.siriusAbilities,model.passive))throw Error('시리우스 전투 상태가 올바르지 않습니다.');
        continue;
      }
      if(frontline&&unit.characterId==='risha'){
        if(!model||Object.keys(model).filter(key=>!['intercept','overlife','lifeCounters'].includes(key)).sort().join(',')!=='carry,passive,previousHeal,roundHeal,tenacity,totalHeal'||
          (Object.hasOwn(model,'intercept')&&(!model.intercept||Array.isArray(model.intercept)||typeof model.intercept!=='object'||
            unit.hp===0||Object.keys(model.intercept).length<1||Object.entries(model.intercept).some(([id,until])=>
              until!==battle.turn||!battle.front.some(target=>target.id===id&&target!==unit&&target.hp>0))))||
          (model.overlife!==undefined&&(!Number.isSafeInteger(model.overlife)||model.overlife<10||model.overlife>=unit.maxHp))||
          !['tenacity','roundHeal','previousHeal','totalHeal'].every(key=>Number.isSafeInteger(model[key])&&model[key]>=0)||
          ![0,1].includes(model.carry)||!Object.hasOwn(frontline.rishaAbilities,model.passive))
          throw Error('리샤 전투 상태가 올바르지 않습니다.');
        continue;
      }
      if(frontline&&unit.characterId==='borden'){
        if(!model||Object.keys(model).filter(key=>key!=='trending').sort().join(',')!=='draws,last,luck,passive'||
          (model.trending!==undefined&&(!model.trending||Object.entries(model.trending).some(([id,value])=>!Number.isInteger(value)||value<1||value>3||!unit.zones.exhaust.some(card=>card.id===id&&card.definitionId==='frontline-borden-trending'))))||
          !Number.isInteger(model.luck)||model.luck<0||model.luck>4||!Number.isInteger(model.draws)||model.draws<0||model.draws>=6||
          ![null,'failure','success','jackpot'].includes(model.last)||!Object.hasOwn(frontline.bordenAbilities,model.passive))
          throw Error('보든 전투 상태가 올바르지 않습니다.');
        continue;
      }
      if(!frontline||unit.characterId!=='louis'||!model||Object.keys(model).filter(key=>!['keepTurn','chargeQueue'].includes(key)).sort().join(',')!=='awaiting,mode,passive'||
        (model.keepTurn!==undefined&&model.keepTurn!==battle.turn)||
        (model.chargeQueue!==undefined&&(!model.awaiting||!Number.isSafeInteger(model.chargeQueue)||model.chargeQueue<1))||
        !['off','combat','support','both'].includes(model.mode)||!Object.hasOwn(frontline.abilities,model.passive)||
        typeof model.awaiting!=='boolean')throw Error('동료 전투 상태가 올바르지 않습니다.');
    }
    const named=battle.front.filter(unit=>Object.hasOwn(companionHealth,unit.characterId));
    if (battle.front.some(unit=>unit.powerId!==null&&(unit.id!==battle.leaderId||!Object.hasOwn(powers,unit.powerId))) ||
        new Set(named.map(unit=>unit.characterId)).size!==named.length ||
        named.some(unit=>unit.id===battle.leaderId||unit.maxHp!==companionHealth[unit.characterId]+(unit.characterId==='risha'?unit.companion?.overlife??0:0) ||
          battle.rear.some(other=>other.characterId===unit.characterId)) ||
        battle.front.some((unit,i)=>unit.id!=='probe-agent-'+(i+1) || unit.characterId!==unit.id&&!Object.hasOwn(companionHealth,unit.characterId)) ||
        !validEncounter(battle) ||
        battle.enemyControl.balance!==(battle.en11?D.lab?.id:D.original.id) ||
        !!battle.en11!==!!root.EN11?.enc[battle.eciEncounter?.id] ||
        (battle.en11&&(battle.en11.encounter!==battle.eciEncounter.id||!['floor','ceil'].includes(battle.en11.rounding)||
          ![0,1,2].includes(battle.en11.strength)||typeof battle.en11.guardOnly!=='boolean')) || Object.keys(battle.enemyControl.overrides).length ||
        battle.hooks.length || battle.rear.some(unit=>{
          const configured=Object.hasOwn(supportRoster,unit.characterId)?supportRoster[unit.characterId]:null;
          const limit=unit.actions[0]?.limit;
          return !configured||unit.id!==configured.id||!Number.isInteger(limit)||limit<2||limit>7||
            JSON.stringify(unit.actions)!==JSON.stringify(withSupportLimit(configured,limit).actions);
        })) {
      throw Error('현재 통합 전투 검증 편성과 일치하지 않습니다.');
    }
    return battle;
  }
  function start(seed=241202,{decks={},agents=2,expanded=false,operator=false,multiple=false,rotation=0,companions=[],powerId=null,announce=false,actualLouis=false,louisPassive='genius',enemyScenario=null,actualBorden=false,bordenPassive='practiced',actualRisha=false,rishaPassive='unbroken',actualSirius=false,siriusPassive='risk',actualRubelia=false,rubeliaPassive='empathy',actualBaekha=false,baekhaPassive='experienced',operatorPassives=true,rearId=null,canonGrants=[],trialCard=null,operationLevel=0,formationTier=null,encounterId=null,enemyTrait=null,rounding="floor",guardOnly=false,strength=1,sync=false}={}) {
    if(rearId!==null&&!Object.hasOwn(supportRoster,rearId))throw Error('지원 능력 검증 경로가 없습니다.');
    const configuredRear=rearId?supportRoster[rearId]:operator?louis:null;
    const capacity=R.supportCapacity(operationLevel);
    if(configuredRear&&!capacity)throw Error('작전실 개방 이후 오퍼레이터를 편성하세요.');
    const rearUnit=configuredRear&&withSupportLimit(configuredRear,capacity);
    if(!Number.isInteger(agents)||agents<1||agents>4||![0,1,2].includes(rotation))throw Error('에이전트 편성을 확인하세요.');
    if(!Array.isArray(companions)||companions.length>agents-1||new Set(companions).size!==companions.length||
      companions.some(id=>!Object.hasOwn(companionHealth,id)||rearUnit?.characterId===id))
      throw Error('전열과 후열의 인물 편성을 확인하세요.');
    if(formationTier!==null)R.formationCost(['hero',...companions],rearUnit?.characterId,operationLevel,formationTier);
    if(powerId!==null&&!Object.hasOwn(powers,powerId))throw Error('등록 이능을 확인하세요.');
    if(actualLouis&&(!frontline||!companions.includes('louis')||rearUnit?.characterId==='louis'))throw Error('루이 전열 스타터는 루이 후열과 동시에 편성할 수 없습니다.');
    if(actualBorden&&(!frontline||!companions.includes('borden')||rearUnit?.characterId==='borden'))
      throw Error('보든 전열 스타터는 보든 후열과 동시에 편성할 수 없습니다.');
    if(actualRisha&&(!frontline||!companions.includes('risha')||rearUnit?.characterId==='risha'))
      throw Error('리샤 전열 스타터는 리샤 후열과 동시에 편성할 수 없습니다.');
    if(actualSirius&&(!frontline||!companions.includes('sirius')||rearUnit?.characterId==='sirius'))
      throw Error('시리우스 전열 스타터는 시리우스 후열과 동시에 편성할 수 없습니다.');
    if(actualRubelia&&(!frontline||!companions.includes('rubelia')||rearUnit?.characterId==='rubelia'))
      throw Error('루벨리아 에이전트 스타터는 루벨리아 오퍼레이션과 동시에 편성할 수 없습니다.');
    if(actualBaekha&&(!frontline||!companions.includes('baekha')||rearUnit?.characterId==='baekha'))
      throw Error('백하 에이전트 스타터의 편성을 확인하세요.');
    const trialOwner=trialCard&&contentOwner(trialCard.id);
    if(trialCard&&(!trialOwner||!['base','upgraded'].includes(trialCard.version)||
        !(trialOwner==='common'||trialOwner===powerId||companions.includes(trialOwner))))
      throw Error('이 편성에 사용할 승인 카드 검증 항목이 아닙니다.');
    const leader=powerId?powers[powerId].config().front[0]:null;
    const rng=T.start(seed,{});
    const party=Array.from({length:agents},(_,index)=>{
      const slot=index+1,id='probe-agent-'+slot;
      const common=expanded?expandedDecks[(index+rotation)%expandedDecks.length]:initialDeck;
      const profile=index===0?leader:null;
      const characterId=index>0?companions[index-1]??id:id;
      const mechanic=actualLouis&&characterId==='louis'?frontline.initial(louisPassive):
        actualBorden&&characterId==='borden'?frontline.initialBorden(bordenPassive):
        actualRisha&&characterId==='risha'?frontline.initialRisha(rishaPassive):actualSirius&&characterId==='sirius'?frontline.initialSirius(siriusPassive):
        actualRubelia&&characterId==='rubelia'?frontline.initialRubelia(rubeliaPassive):actualBaekha&&characterId==='baekha'?frontline.initialBaekha(baekhaPassive):null;
      const cxDeck=mechanic&&CX.by(characterId,1)?decks[characterId]??CX.deck(characterId):null; if(cxDeck)for(const row of cxDeck){const d=CX.defs.get(row.id);if(d?.owner!==characterId||d.n===41||!['base','upgraded'].includes(row.version))throw Error('덱 구성 오류')}
      const deck=cxDeck?cxDeck.map(c=>c.id):mechanic?({louis:frontline.starter,borden:frontline.bordenStarter,risha:frontline.rishaStarter,sirius:frontline.siriusStarter,rubelia:frontline.rubeliaStarter,baekha:frontline.baekhaStarter}[characterId]):profile?[...powerCards[powerId],...common.slice(0,6)]:common;
      const extra=trialCard&&(index===0&&(trialOwner==='common'||trialOwner===powerId)||characterId===trialOwner)&&trialCard;
      if(extra&&index!==0&&!mechanic)throw Error('동료의 승인 전투 판정이 필요합니다.');
      return {id,characterId,slot,roles:['front'],powerId:profile?.powerId,powerSystem:profile?.powerSystem,
        resources:profile?.resources,...(mechanic?{companion:mechanic}:{}),maxHp:profile?.maxHp??companionHealth[characterId]??40,deck:[...deck.map((definitionId,i)=>({
        id:id+'-card-'+i,definitionId,ownerId:id,version:cxDeck?cxDeck[i].version:mechanic?'base':slot%2===0?'upgraded':'base'
      })),...(extra?[{id:id+'-trial',definitionId:extra.id,ownerId:id,version:extra.version}]:[])]};
    });
    if(enemyScenario!==null&&(enemyScenario!=='runaway_capacitor'||encounterId!==null)||encounterId===null&&enemyTrait!==null)
      throw Error('유효한 전투 검증 조우를 선택하세요.');
    const foes=enemyScenario??(multiple?['fixed_shooter','ward_carrier']:'fixed_shooter');
    const layout=encounterId!==null?encounterLineup(encounterId,enemyTrait):D.lineup(foes,{}, {},D.original.id);
    let openingUsed=0;
    const openingSpend=count=>{openingUsed+=count;if(openingUsed>T.LIMIT)throw Error('개전 처리 한도 초과')};

    const battle=B.begin(rules,{front:party,rear:rearUnit?[rearUnit]:[],leaderId:party[0].id,seed:rng.rng.battle,
      enemies:layout,enemyBalance:root.EN11?.enc[encounterId]?D.lab.id:D.original.id,canonGrants,
      en11:root.EN11?.enc[encounterId]?{encounter:encounterId,rounding,guardOnly,strength,sync,curses:{},distance:2}:null},openingSpend);
    if(encounterId!==null)battle.eciEncounter={id:encounterId,trait:enemyTrait};
    if(operatorPassives&&rearUnit&&['louis','sirius','risha'].includes(rearUnit.characterId))battle.operatorPassives=true;
    const state=T.start(seed,battle);
    const openingCharge=battle.front.find(unit=>unit.companion?.awaiting);
    if(openingCharge)state.pending={id:'charge-'+openingCharge.id,kind:'louis-charge',parent:null,options:['combat','support'],used:openingUsed};
    const openingRelic=root.Reboot04Relics?.choice(battle);
    if(openingRelic)state.pending={id:openingRelic.kind+'-'+openingRelic.event+'-opening',kind:openingRelic.kind,
      parent:'opening',options:openingRelic.options,used:openingUsed};
    state.rng.battle=battle.rng;
    if(announce&&rearUnit){
      if(state.pending)state.battle.openingAnnouncement=true;
      else{
        const opening=openingLine(state);
        if(opening){
          state.communications.entries.push({id:opening.id,speaker:opening.speaker_id,text:opening.text});
          state.communications.seen.push(opening.id);
        }
      }
    }
    return state;
  }

  function openingLine(state){
    const ranks=state.battle.enemies.map(enemy=>D.original.units[enemy.enemy.definitionId]?.tier);
    const tier=ranks.includes('boss')?'boss':ranks.includes('elite')?'elite':
      ranks.length&&ranks.every(rank=>rank==='normal')?'normal':null;
    return tier?lineFor(state,state.battle.rear[0].characterId,'opening-'+tier):null;
  }
  function lineFor(state,identity,trigger,eligible=()=>true){
    const lines=(root.Reboot04BattleData?.lines??[]).filter(row=>row.speaker_id===identity&&row.trigger===trigger&&row.id.startsWith('FB16-'));
    if(!lines.length)return null;
    const latest=state.communications.entries.findLast(entry=>lines.some(line=>entry.id.split('--')[0]===line.id));
    const index=latest?lines.findIndex(line=>line.id===latest.id.split('--')[0]):-1;
    for(let offset=1;offset<=lines.length;offset++){
      const line=lines[(index+offset)%lines.length];
      if(eligible(line))return line;
    }
    return null;
  }
  const warningIntents=new Set(['preparing','rampage','overload','absorb','empowered','revive-minions','command','devour']);
  const comparisonWarning=new Set(['FB16-louis-warning-B','FB16-rubelia-warning-A','FB16-rubelia-warning-B',
    'FB16-sirius-warning-B','FB16-baekha-warning-C']);
  function warningLine(before,next){
    const state=next.battle,operator=state.rear[0];
    if(!state.eciEncounter||!operator||next.result||
        next.communications.entries.some(row=>row.id.endsWith('--w'+state.turn)))return null;
    let changed=false,eligible=false;
    for(const enemy of state.enemies){
      const intent=B.intentFor(state,enemy);
      if(!intent)continue;
      const prior=before.battle.enemies.find(unit=>unit.id===enemy.id);
      const previous=prior&&B.intentFor(before.battle,prior);
      if(previous&&previous.phase!==intent.phase){eligible=true;changed=true;}
      if(warningIntents.has(intent.action)&&previous?.action!==intent.action)eligible=true;
    }
    return eligible?lineFor(next,operator.characterId,'warning',line=>changed||!comparisonWarning.has(line.id)):null;
  }
  function secondDefeat(battle,previousSequence,actorId){
    const actor=battle.front.find(unit=>unit.id===actorId);
    if(!actor||!Object.hasOwn(companionHealth,actor.characterId))return null;
    const seen=new Set();
    for(const event of battle.log){
      if(event.at!=='enemyKilled'||event.turn!==battle.turn||event.phase!=='party'||
        event.owner!==actor.id||!event.origin?.startsWith('card:')||!battle.enemies.some(enemy=>enemy.id===event.target))continue;
      const before=seen.size;seen.add(event.target);
      if(before===1&&seen.size===2)return event.id>previousSequence?actor.characterId:null;
    }
    return null;
  }

  function borrowPool(battle){
    const living=battle.front.filter(unit=>unit.hp>0);
    const enemies=battle.enemies.filter(unit=>unit.hp>0);
    return living.flatMap(unit=>{
      const action=unit.id!==battle.leaderId&&supportRoster[unit.characterId]?.actions[0];
      if(!action)return [];
      const targets=action.target==='enemy'?enemies:living;
      return targets.length?[{action,characterId:unit.characterId,targets:targets.map(item=>item.id)}]:[];
    });
  }
  function supportInfo(state) {
    const unit=state.battle.rear[0];
    if(!unit)return {status:'OFFLINE',reason:'오퍼레이터 미편성'};
    const action=unit.actions[0],used=unit.actionState[action.id],remaining=action.limit-used.uses;
    const cooldown=Math.max(0,used.availableTurn-state.battle.turn);
    const targets=(action.target==='enemy'?state.battle.enemies:state.battle.front).filter(unit=>unit.hp>0&&!unit.captive).map(unit=>unit.id);
    const locked=state.result||state.replay||state.pending;
    const borrowed=!locked&&!cooldown&&root.Reboot04Relics?.borrowAvailable(state.battle,unit.id)&&borrowPool(state.battle).length>0;
    const status=locked?'STANDBY':borrowed?'READY':!remaining?'DEPLETED':cooldown?'COOLDOWN':targets.length?'READY':'STANDBY';
    return {status,unit,actionId:action.id,remaining,total:action.limit,cooldown,targets:borrowed?[]:targets,targetMode:borrowed?'allAllies':action.target,borrowed,
      passive:state.battle.operatorPassives===true&&['louis','sirius','risha'].includes(unit.characterId),
      reason:status==='READY'?(borrowed?'첫 지원을 무료로 추첨합니다.':'대상 선택 가능'):locked?'현재 입력 잠금':!remaining?'지원 잔량 소진':cooldown?'재사용 대기 '+cooldown+'턴':'유효 대상 없음'};
  }
  function dispatch(state,command) {
    if(command.epoch!==state.epoch||command.revision!==state.revision)throw Error('이전 전투 명령입니다.');
    if(state.replay)throw Error('적 행동 재생을 먼저 끝내세요.');
    return T.execute(state,{...command,id:'command-'+state.epoch+'-'+state.revision,revision:state.revision},validateBattle,
      (next,request,tx)=>{
        if(!['select','play','endTurn','support','choice','enAction'].includes(request.type))throw Error('지원하지 않는 전투 명령입니다.');
        const before=request.type==='support'?supportInfo(next):null;
        if(before&&(before.status!=='READY'||request.actionId!==before.actionId||request.actorId!==before.unit.id||
            (before.targetMode==='allAllies'?request.targetId!=null:!before.targets.includes(request.targetId))))throw Error('현재 지원을 사용할 수 없습니다.');
        const previousSequence=next.battle.sequence;
        let command=request;
        if(request.type==='choice'&&state.pending?.kind==='omen'){
          command={...request,type:'omen'};
        }else if(request.type==='choice'&&state.battle.relicChoice){
          command={type:'relicChoice',option:request.option,selectedIds:request.selectedIds};
        }else if(request.type==='choice'){
          const actor=next.battle.front.find(unit=>unit.companion?.awaiting);
          if(state.pending?.kind!=='louis-charge'||!actor)throw Error('충전 선택을 복원할 수 없습니다.');
          command={type:'companionCharge',actorId:actor.id,option:request.option};
        }
        const resolved=B.step(rules,next.battle,command,tx.spend);
        const charging=resolved.front.find(unit=>unit.companion?.awaiting);
        if(charging&&!resolved.result)tx.wait('charge-'+charging.id+'-'+next.revision,'louis-charge',['combat','support']);
        const relicChoice=root.Reboot04Relics?.choice(resolved);
        if(relicChoice)tx.wait(relicChoice.kind+'-'+relicChoice.event+'-'+next.revision,relicChoice.kind,relicChoice.options);
        if(resolved.en11?.omen&&!next.pending)tx.wait(resolved.en11.omen.id,'omen',resolved.en11.omen.options);
        next.battle=resolved;
        next.result=resolved.result;
        next.rng.battle=resolved.rng;
        const operator=resolved.rear[0];
        const rows=[];
        const remote=(trigger,priority)=>{
          if(!operator)return;
          for(const row of root.Reboot04BattleData?.lines??[])
            if(row.trigger===trigger&&row.speaker_id===operator.characterId)rows.push({...row,priority});
        };
        if(resolved.result&&!state.result){
          if(resolved.front.some(unit=>unit.hp===0))remote('ally_ko',1);
          if(resolved.front.some(unit=>unit.hp>0&&unit.hp*4<=unit.maxHp))remote('ally_low_hp',2);
          if(resolved.result==='win'&&resolved.enemies.some(unit=>D.original.units[unit.enemy.definitionId]?.tier==='boss'))
            remote('boss_defeated',5);
        }
        if(before&&!before.borrowed){
          if(before.remaining===1)remote('support_exhausted',7);
          remote('support_used',8);
        }
        if(resolved.openingAnnouncement&&(resolved.result||!charging&&!relicChoice)){
          delete resolved.openingAnnouncement;
          if(!resolved.result){
            const line=openingLine(next);
            if(line)rows.push({...line,priority:8.5});
          }
        }
        if(request.type==='play'){
          const owner=secondDefeat(resolved,previousSequence,request.actorId);
          const praise=owner&&lineFor(next,owner,'double-defeat');
          if(praise)rows.push({...praise,priority:17.5});
        }
        const warning=warningLine(state,next);
        if(warning)rows.push({...warning,priority:7.5});
        const previous=next.communications.entries.at(-1)?.id.split('--')[0];
        const line=R.chooseCommunication(rows,previous,()=>tx.random('comms'));
        const replay=(request.type==='endTurn'||request.type==='choice'&&['p23','m03'].includes(state.pending?.kind))&&
          resolved.sequence>state.battle.sequence&&resolved.log.some(e=>e.id>state.cursor);
        const stamp=line?.trigger==='warning'?'--w'+resolved.turn:'--'+next.revision;
        if(replay){
          next.replay={after:state.cursor,until:resolved.sequence};
          if(line&&resolved.eciEncounter)next.replay.line=line.id+stamp;
        }else next.cursor=resolved.sequence;
        if(line&&(!replay||!resolved.eciEncounter))tx.communicate({...line,id:line.id+stamp});
      });
  }

  function advanceReplay(state,skip=false,beats=null) {
    T.inspect(state,validateBattle);
    if (!state.replay) return state;
    const remaining=state.battle.log.filter(event=>event.id>state.cursor);
    const first=beats?remaining.findIndex(event=>beats.has(event.at)):0;
    // Keep each visible beat with its subsequent bookkeeping and actual HP result.
    const boundary=beats?remaining.findIndex((event,index)=>index>first&&beats.has(event.at)):1;
    if(skip||first<0||boundary<1||boundary>=remaining.length){
      let communications=state.communications;
      const id=state.replay.line;
      if(id&&!communications.seen.includes(id)){
        const line=root.Reboot04BattleData?.lines?.find(row=>row.id===id.split('--')[0]);
        if(line)communications={entries:[...communications.entries,{id,speaker:line.speaker_id,text:line.text}],
          seen:[...communications.seen,id]};
      }
      return {...state,cursor:state.replay.until,replay:null,communications};
    }
    return {...state,cursor:remaining[boundary-1].id};
  }

  // Read-only view for any owned card, without changing the current actor or zone.
  function pileCardInfo(state,actor,instance) {
    const face=B.cardFace(rules,instance);
    const d=CX.defs.get(instance.definitionId),value=face.cost-Number(d?.owner==='risha'&&(d.n===26&&actor.companion.previousHeal>=6||d.n===29&&actor.companion.roundHeal>=8));
    const taxed=root.Reboot04Relics?.costBeforeTactics(state.battle,actor,value,instance,face)??value;
    const adjusted=RPG.BattleTactics.payment(actor,state.battle.turn,taxed-(frontline?.warmUpDiscount(actor,face,taxed)??0));
    return {face,rarity:cardDefinitions[instance.definitionId].rarity,
      cost:((v)=>{const cost=v-Number(v>0&&d?.owner==="louis"&&CX.charging(d.n)&&actor.companion.passive==="genius"&&!actor.cx.round.discount);return cost+Number(!!(cost>0&&state.battle.en11?.curses.C21&&actor.taxTurn!==state.battle.turn))})(root.Reboot04Relics?.costAfterTactics(state.battle,actor,instance,adjusted,face)??adjusted)};
  }
  function cardInfo(state,id) {
    const actor=state.battle.front.find(unit=>unit.id===state.battle.selected);
    const instance=actor?.zones.hand.find(card=>card.id===id);
    if(!instance)throw Error('현재 손패에 없는 카드입니다.');
    const definition=cardDefinitions[instance.definitionId];
    const {face,cost}=pileCardInfo(state,actor,instance);
    const d=CX.defs.get(instance.definitionId),other=state.battle.front.some(u=>u!==actor&&u.hp&&!u.captive);
    const destination=d?CX.target(d.owner,d.n,{...actor,cx:{...actor.cx,others:other}}):frontline?.targetMode(actor,face)??face.target;
    const mode=modes[instance.definitionId]??(destination==='enemy'?'ENEMY':['ally','otherAlly'].includes(destination)?'ALLY':'AUTO');
    const targets=mode==='ENEMY'?state.battle.enemies.filter(u=>u.hp>0&&!(face.attack&&u.enemy.shelter&&state.battle.enemies.some(e=>e.id===u.enemy.shelter&&e.hp))&&(!face.requiresBurn||RPG.BattleHeat.stacks(u)>=face.requiresBurn)&&(!face.chooseDispel||frontline.dispellable(u).length)).map(u=>u.id):
      mode==='ALLY'?state.battle.front.filter(u=>u.hp>0&&!u.captive&&(destination!=='otherAlly'||u!==actor)).map(u=>u.id):[];
    const choices=mode==='CARD'?actor.zones.discard:[];
    const availableSwords=actor.cx.S;
    const amount=d?.owner==='baekha'&&d.n===5?availableSwords:d?.owner==='risha'&&d.n===40?actor.companion.tenacity:null;
    const quantities=amount==null?null:{max:amount,includes:v=>Number.isSafeInteger(v)&&v>0&&v<=amount};
    const missingReplay=face.replaySlashes&&!frontline.reusableSlashes(actor).length;
    const reason=amount===0?'수량 부족':d?.owner==='baekha'&&d.n===35&&!actor.cx.N?'참 사용 필요':d?.owner==='risha'&&([4,14,28].includes(d.n)&&actor.cx.shield||[13,15,16].includes(d.n)&&!actor.cx.shield)?'방패 조건 불충족':state.replay||state.pending?'현재 입력 잠금':
      state.result?'전투 종료':actor.captive?'감금 중':actor.cover&&face.attack?'엄폐 중':face.unplayable?'사용할 수 없는 교란 카드':!actor.hp?'전투 불능':actor.stunnedTurn===state.battle.turn?'이번 턴 기절':
      actor.energy<cost?'순발력 부족':face.intercept&&actor.companion.tenacity<1||face.fixedTenacity&&actor.companion.tenacity<face.fixedTenacity?'끈기 부족':(face.swords==='guard'||face.swords==='recall')&&!availableSwords?'전개된 소드캐리어 없음':mode==='CARD'&&!choices.length?'버림 더미에 카드 없음':
      missingReplay?'재사용할 참이 없는 경우는 승인 경계 확인 중입니다.':
      (mode==='ENEMY'||mode==='ALLY')&&!targets.length?'유효 대상 없음':'';
    const current=actor.companion?.mode;
    const condition=!!((face.supportDamage&&(current==='support'||current==='both'))||
      ((face.combatBolt||face.combatDamage)&&(current==='combat'||current==='both')));
    return {name:definition.name,rarity:definition.rarity,face,instance,targets,actor,mode,choices,cost,reason,usable:!reason,condition,quantities};
  }
  function prepareDispel(state,id,targetId){
    const info=cardInfo(state,id);
    if(!info.usable||!info.face.chooseDispel||!info.targets.includes(targetId))throw Error('유효한 해제 대상을 선택하세요.');
    const options=frontline.dispellable(state.battle.enemies.find(unit=>unit.id===targetId));
    return {id,targetId,revision:state.revision,options,count:Math.min(info.face.chooseDispel,options.length)};
  }
  function resolveCard(state,id,{targetId,choiceId,spendLuck=false,quantity,statusIds,revision,epoch,w03,cx}={}){
    if(revision!==undefined&&revision!==state.revision)throw Error('이전 선택을 확정할 수 없습니다.');
    const info=cardInfo(state,id);
    if(!info.usable)throw Error(info.reason);
    if((info.mode==='ENEMY'||info.mode==='ALLY')&&!info.targets.includes(targetId))
      throw Error('유효한 카드 대상을 선택하세요.');
    if(info.mode==='CARD'&&!info.choices.some(card=>card.id===choiceId))throw Error('버림 더미에서 카드를 선택하세요.');
    if(info.quantities&&!info.quantities.includes(quantity))throw Error('유효한 소드캐리어 수량을 선택하세요.');
    return dispatch(state,{type:'play',epoch,revision,cx,actorId:info.actor.id,cardId:id,
      targetId:info.mode==='AUTO'||info.mode==='CARD'?undefined:targetId,discardCardId:choiceId,spendLuck,quantity,statusIds,w03});
  }
  function enemyIntent(state,enemy) {
    if(state.replay)return null;
    const intent=B.intentFor(state.battle,enemy);
    if(!intent)return null;
    const effects=(intent.effects??[]).map(effect=>{
      const targets=effect.to==='self'?[enemy.id]:
        effect.to==='target'||effect.to==='allEnemies'||!effect.to?intent.targetIds:[];
      return {kind:effect.type,key:effect.key,amount:Number.isFinite(effect.amount)&&!intent.perTarget?effect.amount:null,
        hits:effect.hits??1,targets,scope:effect.to==='allEnemies'?'all':intent.scope};
    });
    if(intent.action==='devour'&&intent.perTarget) return {...intent,effects:intent.perTarget.map(row=>({
      kind:'damage',key:null,amount:row.damage,hits:1,targets:[row.id],scope:'single',expected:row.expectedDamage
    }))};
    return {...intent,effects};
  }
  function powerDisplay(state,unit) {
    const power=powers[unit.powerId];
    if(!power)return null;
    const enemies=state.battle.enemies.filter(enemy=>enemy.hp>0&&!enemy.enemy.hidden);
    const name=power.ability.name;
    if(unit.powerId==='strength'){
      const momentum=B.resourceInfo(unit,'momentum'), growth=B.growthInfo(unit);
      return {name,fields:[['추진력',momentum.current+' / '+momentum.max],['가속',growth.accelerator]]};
    }
    if(unit.powerId==='prism')return {name,fields:[['잔광',B.defenseInfo(unit).glow]]};
    if(unit.powerId==='ember')return {name,fields:[['잔열',RPG.BattleHeat.info(unit).current],
      ...enemies.map(enemy=>[(enemy.enemy.hidden?'안개 속 형상':state.battle.en11&&D.lab?.units[enemy.enemy.definitionId]?.name||enemyNames[enemy.enemy.definitionId])+' 화상',RPG.BattleHeat.stacks(enemy)])]};
    const knot=RPG.BattleKnot.info(unit);
    return {name,fields:enemies.map(enemy=>[(enemy.enemy.hidden?'안개 속 형상':state.battle.en11&&D.lab?.units[enemy.enemy.definitionId]?.name||enemyNames[enemy.enemy.definitionId]),
      enemy.statuses.collapse?'붕괴':'결속 '+(knot.marks[enemy.id]?.bind??0)+' / '+knot.threshold])};
  }
  function definitionName(id) { return cardDefinitions[id]?.name??id; }
  root.Reboot04Battle=Object.freeze({start,dispatch,advanceReplay,validateBattle,cardInfo,pileCardInfo,prepareDispel,resolveCard,enemyIntent,
    contentGroups:Object.freeze(Object.fromEntries(Object.entries(groups).map(([key,ids])=>[key,Object.freeze(ids)]))),
    spiritCommand,enemyNames,definitionName,isDisruption:id=>cardDefinitions[id]?.tags?.includes('disruption')??false,supportInfo,borrowPool,powerDisplay,powerNames:Object.fromEntries(Object.entries(powers).map(([id,p])=>[id,p.ability.name])),
    companionHealth,encounters,traits,combatRules:rules,fixtureCards:Object.freeze(fixtureCards),modes});
})(globalThis);
