/* Fixed development encounters and editable trial values. */
(function(root){
  'use strict';
  const RPG=root.RPG;
  const atk=(amount,hits=1,to='target')=>({type:'damage',amount,hits,to});
  const area=(amount,hits=1)=>atk(amount,hits,'allEnemies');
  const block=amount=>({type:'block',to:'self',amount});
  const status=(key,amount,to='self')=>({type:'status',key,amount,to});
  const gen=(definitionId,amount,zone='hand',to='target',position)=>({type:'generate',definitionId,amount,zone,to,position});
  const action=(id,effects=[],scope)=>({id,effects,scope});
  const A=(n,h)=>action('attack',[atk(n,h)]);
  const B=n=>action('guard',[block(n)]);
  const X=n=>action('area',[area(n)],'all');
  const unit=(name,tier,floors,hp,pattern,values={},extra={})=>({name,tier,floors,hp,pattern,values,...extra});
  const none=[action('wait')];
  const units={
    duelist:unit('결투가','normal',[1],32,[A(8),A(10),action('guard-attack',[block(6),atk(5)])],{threshold:10,weakness:1,block:6}),
    ward_carrier:unit('역장 운반체','normal',[1],30,[A(7),B(8),A(11)],{ward:3,limit:1,exposed:2}),
    fixed_shooter:unit('고정 사격수','normal',[1],24,[A(8),A(5,2),A(12)],{vulnerable:2}),
    dormant_sentinel:unit('휴면 감시체','normal',[1],36,[A(14),A(8),B(10)],{wake:2}),
    mimic:unit('모방형 능력자','normal',[2],48,[A(8),A(12),action('attack-guard',[atk(6),block(6)])],{block:8,damage:4,strength:1}),
    overreactor:unit('과잉 반응체','normal',[2],42,[A(9),B(10),A(13)],{every:4,damage:3}),
    seal_caster:unit('기술 봉인자','normal',[2],44,[A(8),action('seal',[gen('noise',2,'draw','target','top')]),A(12)]),
    reconstructor:unit('재구성체','normal',[2],50,[A(11),B(10),A(14)],{immunity:4,threshold:30,heal:15}),
    spore:unit('오염 포자체','normal',[2,3],46,[A(8),B(10),X(5)],{count:1}),
    energy_eater:unit('에너지 포식자','normal',[3],65,[A(14),B(12),X(7)],{limit:3,damage:2}),
    pattern_reader:unit('패턴 해석자','normal',[3],60,[A(12),A(7,2),B(14)],{block:4}),
    avenger:unit('복수의 추적자','normal',[3],58,[A(12),A(6,2),A(16)],{damage:5}),
    resonant_pair:unit('공명 쌍체','normal',[3],68,[A(13),action('link-guard'),A(16)],{share:50,block:12}),
    armored_sentinel:unit('철갑의 파수꾼','elite',[1,2],75,[B(12),A(14),B(16),A(18)],{plates:3,reduction:1500,exposed:2000}),
    frenzied_fighter:unit('광란의 투사','elite',[1,2],90,[A(5,2),action('strength',[status('strength',1)])],{rage:5,damage:5,hits:5,exhausted:5000}),
    adaptive_subject:unit('적응형 실험체','elite',[3],140,[A(16),action('guard-attack',[block(12),atk(8)]),A(20)],{reduction:3500,strength:1}),
    mind_eroder:unit('정신 침식자','elite',[3],110,[X(6),action('adhesive',[gen('adhesive',1,'hand','allEnemies')],'all'),A(16),
      action('cognitive-lock',[gen('cognitive_lock',1,'hand','allEnemies')],'all')]),
    pressure_colossus:unit('축압의 거상','elite',[2,3],95,none,{charge:4,perTurn:4,dexterity:1,block:8,thornEvery:3,thorns:4}),
    pressure_gatekeeper:unit('압력의 수문장','boss',[1],80,none,{initial:3,max:6,low:1,high:5,vulnerable:2,midDamage:12,highDamage:16}),
    steel_diver:unit('강철 잠수자','boss',[2],150,[A(15),B(18),A(9,2)],{reduction:2500,counter:3,damage:3},
      {parts:['diver_armor','diver_counter','diver_power']}),
    runaway_capacitor:unit('폭주하는 축전기','boss',[2],160,[action('discharge',[area(5)],'all'),A(5,3),action('recharge',[block(10)])],
      {limit:10,overload:20,recharge:3}),
    devouring_lord:unit('포식의 군주','boss',[3],220,[A(14),action('attack-guard',[atk(8),block(12)]),action('absorb')],
      {strength:4,damage:9,hits:3},{parts:['tribute_minion','tribute_minion','tribute_minion']}),
    deep_conductor:unit('심해의 지휘자','boss',[3],240,[action('vulnerable',[status('vulnerable',1,'allEnemies')],'all'),action('command')],
      {phases:2,phaseVulnerable:2,submerge:1},{parts:['deep_executor','deep_breaker','deep_eroder']}),
    absolute_enforcer:unit('절대 집행관','boss',[3],280,[A(18),action('summon'),X(10),action('summon')],
      {phase:50,damage:9,hits:3,area:14,execution:8,execution2:12,watch:4,reward:1,reward2:2,summonStrength:2},
      {reserve:['enforcer_watch','enforcer_strike','enforcer_guard']}),
    information_corruptor:unit('정보 오염체','boss',[3],250,[action('infect',[area(6),gen('polluted_noise',2,'hand','allEnemies')],'all'),
      action('spread',[atk(16),gen('unstable_charge',2)]),action('devour',[],'all'),
      action('blockade',[area(8),block(15),gen('polluted_corrosion',1,'hand','allEnemies')],'all')],{base:6,per:3}),
    diver_armor:unit('방호 모듈','part',[2],25,none),
    diver_counter:unit('반격 모듈','part',[2],20,none),
    diver_power:unit('동력 모듈','part',[2],25,none),
    deep_executor:unit('심해의 집행자','part',[3],50,[A(18),A(10,2)],{multi:12,multi2:16},
      {phase2:[A(24),A(13,2)]}),
    deep_breaker:unit('심해의 파쇄자','part',[3],40,[X(6),X(8)],{command:4},{phase2:[X(8),X(11)]}),
    deep_eroder:unit('심해의 침식자','part',[3],30,[action('weak',[status('weak',1,'allEnemies')],'all'),
      action('exposed',[status('exposed',1,'allEnemies')],'all'),action('burn',[status('burn',3,'target')])],{},
      {phase2:[action('weak',[status('weak',2,'allEnemies')],'all'),action('exposed',[status('exposed',2,'allEnemies')],'all'),
        action('burn',[status('burn',5,'target')])]}),
    enforcer_watch:unit('감시 장치','part',[3],25,[A(6)]),
    enforcer_strike:unit('집행 장치','part',[3],35,[A(12),A(7,2)]),
    enforcer_guard:unit('방호 장치','part',[3],30,[action('boss-guard'),action('other-protection')],{block:12,protection:1}),
    tribute_minion:unit('헌납체','part',[3],30,[A(7),A(10)])
  };
  const traits={
    armored:{name:'중장갑',amount:15},excited:{name:'과흥분',amount:2},regenerative:{name:'재생성',amount:4},
    resistant:{name:'저항성',amount:2},unstable:{name:'불안정',threshold:50,amount:2},accelerated:{name:'가속',amount:4},
    guarded:{name:'보호막',amount:2},retaliatory:{name:'반격성',amount:3}
  };
  const disruption=(name,cost,keywords,end=[])=>({name,rarity:'common',ownership:'battle',channels:{levelUp:false,shop:false,event:false},
    tags:['disruption'],end,base:{cost:cost??0,target:'self',attack:false,unplayable:cost===null,keywords,effects:[],
      text:cost===null?'사용 불가':'사용 시 소멸'}});
  const exhaust=['exhaust'],retain=['retain'],volatile=['volatile'];
  const indirect=n=>({...atk(n),damageType:'indirect'});
  const cards={
    ...(root.EN11?{en_seed:disruption('기생 씨앗',1,exhaust),en_root:disruption('엉킨 뿌리',2,exhaust)}:{}),
    noise:disruption('잡음',null,[]),fragment:disruption('파편',1,exhaust),
    neural_noise:disruption('신경 교란',null,volatile,[status('weak',1)]),
    unstable_charge:disruption('불안정한 전하',1,exhaust,[indirect(3)]),
    corrosion:disruption('부식',null,[],[status('exposed',1)]),adhesive:disruption('점착물',1,[...retain,...exhaust]),
    erosion:disruption('침식',null,[],[status('burn',2)]),cognitive_lock:disruption('인지 봉쇄',null,retain),
    polluted_noise:disruption('오염 잡음',1,exhaust),polluted_corrosion:disruption('오염 부식',1,exhaust,[status('exposed',1)]),
    polluted_neural:disruption('오염 신경',1,exhaust,[status('weak',1)]),polluted_erosion:disruption('오염 침식',1,exhaust,[status('burn',2)])
  };
  const cohorts={duelist_ward:['duelist','ward_carrier'],dormant_shooter:['dormant_sentinel','fixed_shooter'],
    mimic_reaction:['mimic','overreactor'],seal_eater:['seal_caster','energy_eater'],resonant_reader:['resonant_pair','pattern_reader'],
    spore_shooter:['spore','fixed_shooter']};
  const encounters={...Object.fromEntries(Object.entries(units).filter(([id,w])=>w.tier!=='part'&&id!=='resonant_pair')
    .map(([id])=>[id,[id]])),...cohorts};
  const freeze=value=>{
    if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}
    return value;
  };
  const original=freeze({id:'enemy-v1.0-original',units,traits});
  const trial=freeze({id:'enemy-v0.8.11-initial',traits,units:{
    ...units,
    runaway_capacitor:{...units.runaway_capacitor,hp:185},
    deep_breaker:{...units.deep_breaker,pattern:[X(5),X(7)],phase2:[X(7),X(10)]}
  }});
  const rules=Object.freeze({...RPG.RelicData.rules,id:'dev-battle-enemies-v10',enemyContent:true,
    cards:Object.freeze({...RPG.RelicData.rules.cards,...freeze(cards)})});
  function edited(original,input){
    if(input===undefined)return original;
    if(typeof original==='number'){
      if(!Number.isSafeInteger(input)||input<0||input>1000000)throw Error('시험 수치는 0–1,000,000의 정수여야 합니다.');
      return input;
    }
    if(!original||typeof original!=='object'||!input||typeof input!=='object'||
      Array.isArray(original)!==Array.isArray(input)||Array.isArray(original)&&original.length!==input.length)
      throw Error('시험값은 기존 숫자 위치만 수정할 수 있습니다.');
    const next=Array.isArray(original)?[...original]:{...original};
    for(const [key,value] of Object.entries(input)){
      if(!Object.hasOwn(original,key))throw Error('존재하지 않는 시험 항목입니다.');
      next[key]=edited(original[key],value);
    }
    return next;
  }
  const en=root.EN11;
  let lab;
  if(en){
    const units11={...units};
    const patterns={
      'L-N02':[B(4),A(12),A(7)],'L-N03':[B(10),A(7),A(9)],'L-N06':[action('deploy'),A(10),B(4)],
      'L-N07':[B(5),A(15),A(7)],'L-N09':[A(7),action('store'),A(8)],
      'H-N06':[B(4),A(11),B(5)],'H-N07':[B(5),A(7,2),A(9)],'H-N08':[B(4),action('alarm'),A(9)],'H-N09':[A(10),B(5),A(8)],
      'Q-N05':[A(6),A(9)],'Q-N06':[B(6),A(14),A(7)],'Q-N07':[B(4),A(6),A(5)],
      'Q-N08':[B(7),action('ram',[{...atk(10),pierce:{rate:5000}}]),A(6)],'Q-N09':[A(5),A(3,2),action('bristle',[block(4),status('thorns',2)])],
      'L-E02':[A(16),X(6),action('rest')],'L-E03':[A(12),action('cast'),action('mantle')],
      'H-E03':[A(10),A(12)],'Q-E03':[action('command-pack',[block(7)]),A(10)],
      'Q-E02':[action('sticky',[area(3),gen('adhesive',1,'hand','allEnemies')],'all'),action('lock',[atk(8),gen('cognitive_lock',1,'hand','allEnemies')])],
      'L-B01':['charge','sweep','cross'].map(k=>action(k,[],'all')),
      'L-B02':[action('sow'),A(11),X(7)],'L-B02/M01':[B(5),A(6)],'L-B02/M02':[A(5),A(7)],
      'L-B05':[A(10),X(8),A(8)],'H-B05':[action('assemble')],'H-B05/M01':[A(7)],
      'Q-B01':[action('capture'),A(12),X(6)],'Q-B01/M01':none,'Q-B03':[A(16)],
      'Q-B04':[A(12),X(7),action('renew',[atk(10)])],'Q-B04/M01':[A(5)],
      'Q-B05':[action('ward',[status('protection',2),block(12)]),A(12),A(14),action('curse',[area(7),status('exposed',1,'allEnemies')],'all')]
    };
    for(const [plan,r] of Object.entries(en.defs)){
      const old=units[r.id]??unit(r.name,r.tier,[1],r.hp,patterns[plan]);
      units11[r.id]={...old,plan,name:r.name,pattern:patterns[plan]??old.pattern};
    }
    for(const [plan,slots] of Object.entries({'L-B02':['M01','M02'],'H-B05':['M01','M01','M01'],'Q-B01':['M01'],'Q-B04':['M01','M01','M01']}))
      units11[en.defs[plan].id][plan==='L-B02'?'parts':'reserve']=slots.map(slot=>en.defs[plan+'/'+slot].id);
    lab=freeze({id:'en11-review',units:units11,traits});
  }

  const baselines=Object.freeze({...(lab?{[lab.id]:lab}:{}),[original.id]:original,[trial.id]:trial});
  function parameters(overrides={},balance=trial.id){
    if(!overrides||typeof overrides!=='object'||Array.isArray(overrides))
      throw Error('시험값은 객체여야 합니다.');
    if(!Object.hasOwn(baselines,balance))throw Error('전투 밸런스 기준이 올바르지 않습니다.');
    const baseline=baselines[balance];
    if(!Object.keys(overrides).length)return baseline;
    // Only the two disruption slots may trade places in the development fixture.
    // Damage slots and the content of every action stay intact.
    const {mindDisruptionOrder,...numeric}=overrides;
    if(mindDisruptionOrder!==undefined&&mindDisruptionOrder!=='cognitive-first')
      throw Error('정신 침식자 교란 순서 프리셋이 올바르지 않습니다.');
    const config=edited({units:baseline.units,traits:baseline.traits},numeric);
    if(mindDisruptionOrder){
      const {mind_eroder:mind}=config.units;
      const [opening,adhesive,attack,lock]=mind.pattern;
      config.units={...config.units,mind_eroder:{...mind,pattern:[opening,lock,attack,adhesive]}};
    }
    for(const d of Object.values(config.units)){
      if(d.hp<1)throw Error('최대 HP는 1 이상이어야 합니다.');
      for(const a of [...d.pattern,...(d.phase2??[])])for(const e of a.effects)
        if(e.hits!=null&&(e.hits<1||e.hits>40))throw Error('타격 수는 1–40이어야 합니다.');
    }
    const deep=config.units.deep_conductor;
    if(deep.values.phases!==2||deep.hp!==2*deep.parts.reduce((n,id)=>n+config.units[id].hp,0))
      throw Error('심해 본체 HP는 권속 최대 HP 합의 두 배입니다.');
    for(const [id,key] of [['overreactor','every'],['pressure_colossus','thornEvery'],['frenzied_fighter','rage'],
      ['frenzied_fighter','hits'],['devouring_lord','hits'],['absolute_enforcer','hits']])
      if(config.units[id].values[key]<1)throw Error('주기·타격 수는 1 이상이어야 합니다.');
    return config;
  }
  const forBattle=({overrides,balance=original.id})=>parameters(overrides,balance);
  function lineup(encounter,overrides={},chosen={},balance=trial.id){
    const catalog=parameters(overrides,balance);
    const definitions=Array.isArray(encounter)?encounter:encounters[encounter];
    if(!definitions?.length||definitions.includes('resonant_pair')&&definitions.length<2)throw Error('유효한 고정 조우를 선택하세요.');
    const result=[];
    function add(definitionId,parent=null,slot=0,inactive=false){
      const definition=catalog.units[definitionId];
      if(!definition||!parent&&definition.tier==='part')throw Error('독립 출전 가능한 적 정의가 필요합니다.');
      const id=parent?parent+'-part-'+slot:'enemy-'+(result.length+1);
      const flags=chosen[id]??[];
      if(!Array.isArray(flags)||new Set(flags).size!==flags.length||flags.some(value=>!Object.hasOwn(traits,value)))
        throw Error('중복되거나 알 수 없는 강화 특성입니다.');
      result.push({id,maxHp:definition.hp,hp:inactive?0:definition.hp,pattern:definition.pattern,definitionId,parent,slot,traits:flags});
      for(const [i,part] of (definition.parts??definition.reserve??[]).entries())add(part,id,i+1,!!definition.reserve);
    }
    definitions.forEach(id=>add(id));
    return result;
  }
  RPG.EnemyData=Object.freeze({rules,trial,original,lab,parameters,forBattle,lineup,encounters:freeze(encounters),cards:freeze(cards),
    make:{atk,area,block,status,gen,action},overrides:edited});
})(globalThis);
