(function(root){
  'use strict';
  const hit=(amount,to='target',hits)=>({type:'damage',to,amount,...(hits?{hits}:{})});
  const block=(amount,to='self')=>({type:'block',to,amount});
  const draw=(amount,to='self')=>({type:'draw',to,amount});
  const energy=(amount,to='self')=>({type:'energy',to,amount});
  const status=(key,amount,to='target')=>({type:'status',to,key,amount});
  const cards={};
  const make=(id,name,rarity,target,attack,base,upgraded,owner='louis')=>{
    cards['frontline-'+owner+'-'+id]={name,rarity,ownership:'companion',characterId:owner,
      channels:{levelUp:false,shop:false,event:false},base:{target,attack,...base},upgraded:{target,attack,...upgraded}};
  };
  const face=(cost,text,effects,extra={})=>({cost,text,effects,...extra});
  make('spear','번개의 창','common','enemy',true,
    face(1,'피해를 6 줍니다.\n지원 모드에서는 이 피해가 3 증가합니다.\n전투 모드에서는 볼트가 별도로 피해를 3 줍니다.',[hit(6)],{supportDamage:3,combatBolt:3}),
    face(1,'피해를 8 줍니다.\n지원 모드에서는 이 피해가 4 증가합니다.\n전투 모드에서는 볼트가 별도로 피해를 4 줍니다.',[hit(8)],{supportDamage:4,combatBolt:4}));
  make('shield','이능 방패','common','self',false,
    face(1,'방어도를 5 획득합니다.\n충전합니다.',[block(5)],{charge:true}),
    face(1,'방어도를 7 획득합니다.\n충전합니다.',[block(7)],{charge:true}));
  make('channel','마력 유도','common','self',false,
    face(1,'방어도를 2 획득합니다.\n카드를 1장 뽑습니다.\n충전합니다.',[block(2),draw(1)],{charge:true}),
    face(1,'방어도를 4 획득합니다.\n카드를 1장 뽑습니다.\n충전합니다.',[block(4),draw(1)],{charge:true}));
  make('request','볼트, 부탁해!','common','enemy',true,
    face(1,'볼트가 피해를 6 줍니다.\n전투 모드에서는 피해가 5 증가합니다.',[hit(6)],{bolt:true,combatDamage:5}),
    face(1,'볼트가 피해를 8 줍니다.\n전투 모드에서는 피해가 6 증가합니다.',[hit(8)],{bolt:true,combatDamage:6}));
  make('screwdriver','스크류드라이버','common','enemy',true,
    face(2,'피해를 16 줍니다.\n지원 모드에서는 피해가 5 증가합니다.',[hit(16)],{supportDamage:5}),
    face(2,'피해를 20 줍니다.\n지원 모드에서는 피해가 7 증가합니다.',[hit(20)],{supportDamage:7}));
  make('lightning-rush','전격 돌진','common','enemy',true,
    face(1,'볼트가 피해를 8 줍니다.\n전투 모드에서는 피해가 3 증가합니다.',[hit(8)],{bolt:true,combatDamage:3}),
    face(1,'볼트가 피해를 10 줍니다.\n전투 모드에서는 피해가 4 증가합니다.',[hit(10)],{bolt:true,combatDamage:4}));
  make('machine-pistol','기관권총','common','enemy',true,
    face(1,'피해를 3만큼 2번 줍니다.',[hit(3,'target',2)]),
    face(1,'피해를 4만큼 2번 줍니다.',[hit(4,'target',2)]),'borden');
  make('shield','중형 방패','common','self',false,
    face(1,'방어도를 5 획득합니다.',[block(5)]),face(1,'방어도를 7 획득합니다.',[block(7)]),'borden');
  make('precise-shot','정확한 사격','common','enemy',true,
    face(1,'피해를 6 줍니다.\u005cn성공 시 피해가 2, 대박 시 6 증가합니다.',[hit(6)],{luck:[2,6]}),
    face(1,'피해를 8 줍니다.\u005cn성공 시 피해가 2, 대박 시 6 증가합니다.',[hit(8)],{luck:[2,6]}),'borden');
  make('scoop','특종 확보','common','self',false,
    face(1,'카드를 1장 뽑습니다.\u005cn성공 시 1장, 대박 시 2장을 추가로 뽑습니다.',[draw(1)],{luck:[1,2]}),
    face(1,'카드를 2장 뽑습니다.\u005cn성공 시 1장, 대박 시 2장을 추가로 뽑습니다.',[draw(2)],{luck:[1,2]}),'borden');
  make('veteran-instinct','베테랑의 감각','rare','enemy',true,
    face(1,'피해를 7 줍니다.\n방어도를 4 획득합니다.',[hit(7),block(4)]),
    face(1,'피해를 9 줍니다.\n방어도를 5 획득합니다.',[hit(9),block(5)]),'borden');
  const bordenAbilities={
    practiced:'운도 실력입니다',veteran:'베테랑 베어러',instinct:'실전 감각',content:'실패는 콘텐츠다'
  };
  const bordenStarter=['machine-pistol','machine-pistol','machine-pistol','shield','shield','shield','precise-shot','scoop']
    .map(k=>'frontline-borden-'+k);
  make('sword','장검 공격','common','enemy',true,
    face(1,'피해를 6 줍니다.',[hit(6)]),face(1,'피해를 8 줍니다.',[hit(8)]),'risha');
  make('bond-shield','결속 방패','common','self',false,
    face(1,'방어도를 5 획득합니다.',[block(5)]),face(1,'방어도를 7 획득합니다.',[block(7)]),'risha');
  make('healing-strike','회복의 일격','common','enemy',true,
    face(1,'피해를 6 줍니다.\u005cn대상에게 HP 피해를 입혔다면 HP를 2 회복합니다.',[hit(6)],{healOnHp:2}),
    face(1,'피해를 8 줍니다.\u005cn대상에게 HP 피해를 입혔다면 HP를 3 회복합니다.',[hit(8)],{healOnHp:3}),'risha');
  make('taunt','도발','common','self',false,
    face(1,'보호를 1 얻고 유인합니다.',[status('protection',1,'self'),status('taunt',1,'self')]),
    face(1,'보호를 1 얻고 유인합니다.\u005cn재생을 1 얻습니다.',[status('protection',1,'self'),status('taunt',1,'self'),status('regeneration',1,'self')]),'risha');
  make('vitality','생명력 활성화','common','self',false,
    face(0,'실제 회복 가능량까지 끈기를 최대 6 소비하고, 소비량만큼 HP를 회복합니다.',[],{spendTenacity:6}),
    face(0,'실제 회복 가능량까지 끈기를 최대 8 소비하고, 소비량만큼 HP를 회복합니다.',[],{spendTenacity:8}),'risha');
  make('steady-will','굳건한 의지','common','self',false,
    face(1,'보호를 1 얻습니다.\n재생을 1 얻습니다.',[status('protection',1,'self'),status('regeneration',1,'self')]),
    face(1,'보호를 1 얻습니다.\n재생을 2 얻습니다.',[status('protection',1,'self'),status('regeneration',2,'self')]),'risha');
  make('intercept','대신 맞겠습니다','rare','otherAlly',false,
    face(1,'끈기를 1 소비합니다.\n보호를 1 획득합니다.\n다음 적 턴 종료까지 지정한 다른 아군이 받는 모든 적의 공격 피해를 대신 받습니다.',
      [status('protection',1,'self')],{intercept:true}),
    face(1,'끈기를 1 소비합니다.\n보호를 1 획득합니다.\n다음 적 턴 종료까지 지정한 다른 아군이 받는 모든 적의 공격 피해를 대신 받습니다.\n카드를 1장 뽑습니다.',
      [status('protection',1,'self'),draw(1)],{intercept:true}),'risha');
  const rishaAbilities={unbroken:'불굴의 끈기',devotion:'헌신',resilience:'강인한 생명력',resolve:'수호자의 각오'};
  const rishaStarter=['sword','sword','sword','bond-shield','bond-shield','bond-shield','healing-strike','taunt','vitality']
    .map(k=>'frontline-risha-'+k);
  const generate=(definitionId,zone)=>({type:'generate',to:'self',definitionId,zone,amount:1});
  make('close-combat','근접 격투술','common','enemy',true,
    face(1,'피해를 6 줍니다.',[hit(6)]),face(1,'피해를 8 줍니다.',[hit(8)]),'sirius');
  make('heavy-guard','중갑 방어','common','self',false,
    face(1,'방어도를 5 획득합니다.',[block(5)]),face(1,'방어도를 7 획득합니다.',[block(7)]),'sirius');
  make('overclock','기체 오버클럭','common','enemy',true,
    face(1,'피해를 12 줍니다.\u005cn버린 카드 더미에 잡음 1장을 생성합니다.',[hit(12),generate('noise','discard')]),
    face(1,'피해를 16 줍니다.\u005cn버린 카드 더미에 잡음 1장을 생성합니다.',[hit(16),generate('noise','discard')]),'sirius');
  make('emergency-guard','긴급 방호 체계','common','self',false,
    face(1,'방어도를 11 획득합니다.\u005cn뽑을 카드 더미 맨 위에 파편 1장을 생성합니다.',[block(11),generate('fragment','draw')]),
    face(1,'방어도를 15 획득합니다.\u005cn뽑을 카드 더미 맨 위에 파편 1장을 생성합니다.',[block(15),generate('fragment','draw')]),'sirius');
  make('debug','오류 수정','common','self',false,
    face(1,'손패의 교란을 모두 소멸시킵니다.\u005cn카드를 1장 뽑고, 소멸시킨 교란 1장당 1장을 추가로 뽑습니다.',[draw(1)],{disruptionDraw:true}),
    face(1,'손패의 교란을 모두 소멸시킵니다.\u005cn카드를 2장 뽑고, 소멸시킨 교란 1장당 1장을 추가로 뽑습니다.',[draw(2)],{disruptionDraw:true}),'sirius');
  make('write-off','손실 처리','common','self',false,
    face(1,'손패의 교란을 모두 소멸시킵니다.\u005cn소멸시킨 교란 1장당 방어도를 3 획득합니다.',[],{disruptionBlock:3}),
    face(1,'손패의 교란을 모두 소멸시킵니다.\u005cn소멸시킨 교란 1장당 방어도를 4 획득합니다.',[],{disruptionBlock:4}),'sirius');
  const creditNoise={...generate('noise','draw'),amount:2,position:'top'};
  make('on-credit','외상 거래','rare','self',false,
    face(0,'카드를 3장 뽑습니다.\n뽑을 카드 맨 위에 잡음을 2장 생성합니다.',[draw(3),creditNoise]),
    face(0,'카드를 4장 뽑습니다.\n뽑을 카드 맨 위에 잡음을 2장 생성합니다.',[draw(4),creditNoise]),'sirius');
  make('negotiation','협상 결렬','rare','enemy',true,
    face(2,'피해를 6만큼 2번 줍니다.\n자신의 뽑을 카드 더미에서 무작위 적격 공격 카드 1장을 무료로 사용합니다.',[hit(6,'target',2)],{autoDrawAttack:true}),
    face(2,'피해를 8만큼 2번 줍니다.\n자신의 뽑을 카드 더미에서 무작위 적격 공격 카드 1장을 무료로 사용합니다.',[hit(8,'target',2)],{autoDrawAttack:true}),'sirius');
  const siriusStarter=['close-combat','close-combat','heavy-guard','heavy-guard','overclock','emergency-guard','debug','write-off']
    .map(k=>'frontline-sirius-'+k);
  make('sword','장검 공격','common','enemy',true,
    face(1,'피해를 6 줍니다.',[hit(6)]),face(1,'피해를 8 줍니다.',[hit(8)]),'rubelia');
  make('round-shield','원형 방패','common','self',false,
    face(1,'방어도를 5 획득합니다.',[block(5)]),face(1,'방어도를 7 획득합니다.',[block(7)]),'rubelia');
  make('healing-water','치유의 물','common','ally',false,
    face(1,'오닉스 명령. 대상이 HP 피해를 받고 생존하면 재생을 3 부여합니다.',[],{spirit:'onyx',amount:3,keywords:['exhaust']}),
    face(1,'오닉스 명령. 대상이 HP 피해를 받고 생존하면 재생을 4 부여합니다.',[],{spirit:'onyx',amount:4,keywords:['exhaust']}),'rubelia');
  make('earth-guard','대지의 수호','common','ally',false,
    face(1,'페블스 명령. 대상이 공격받기 직전에 방어도를 9 부여합니다.',[],{spirit:'pebbles',amount:9}),
    face(1,'페블스 명령. 대상이 공격받기 직전에 방어도를 12 부여합니다.',[],{spirit:'pebbles',amount:12}),'rubelia');
  make('binding','속박 주술','common','enemy',false,
    face(0,'약화를 1 부여합니다.',[status('weak',1)],{keywords:['exhaust']}),
    face(0,'약화를 2 부여합니다.',[status('weak',2)],{keywords:['exhaust']}),'rubelia');
  make('life-wave','생명을 품은 물결','special','allAllies',false,
    face(2,'모든 아군에게 재생을 2 부여합니다.',[status('regeneration',2,'allAllies')],{keywords:['exhaust']}),
    face(2,'모든 아군에게 재생을 3 부여합니다.',[status('regeneration',3,'allAllies')],{keywords:['exhaust']}),'rubelia');
  const rubeliaStarter=['sword','sword','sword','round-shield','round-shield','healing-water','earth-guard','binding']
    .map(id=>'frontline-rubelia-'+id);
  const command=(cost,copy,orders,exhaust=false)=>face(cost,copy,[],{spiritOrders:orders,...(exhaust?{keywords:['exhaust']}:{})});
  const onyx=(heal=0,regeneration=0)=>({onyx:{heal,regeneration}});
  const pebbles=(block,status=null,amount=0,counter=0)=>({pebbles:{block,status,amount,counter}});
  make('quiet-spring','고요한 샘물','common','ally',false,
    command(1,'오닉스 명령\n대상이 HP 피해를 받고 생존하면 HP를 4 회복합니다.',onyx(4),true),
    command(1,'오닉스 명령\n대상이 HP 피해를 받고 생존하면 HP를 5 회복합니다.',onyx(5),true),'rubelia');
  make('life-spring','생명의 샘','rare','ally',false,
    command(2,'오닉스 명령\n대상이 HP 피해를 받고 생존하면 HP를 3 회복하고 재생을 3 부여합니다.',onyx(3,3),true),
    command(2,'오닉스 명령\n대상이 HP 피해를 받고 생존하면 HP를 4 회복하고 재생을 4 부여합니다.',onyx(4,4),true),'rubelia');
  make('thorn-rock','가시 돋친 암석','common','ally',false,
    command(1,'페블스 명령\n대상이 공격받기 직전에 방어도 4와 가시 3을 부여합니다.',pebbles(4,'thorns',3)),
    command(1,'페블스 명령\n대상이 공격받기 직전에 방어도 5와 가시 4를 부여합니다.',pebbles(5,'thorns',4)),'rubelia');
  make('steadfast-guard','굳건한 수호','rare','ally',false,
    command(1,'페블스 명령\n대상이 공격받기 직전에 방어도 3과 보호 1을 부여합니다.',pebbles(3,'protection',1)),
    command(1,'페블스 명령\n대상이 공격받기 직전에 방어도 6과 보호 1을 부여합니다.',pebbles(6,'protection',1)),'rubelia');
  make('earth-counter','대지의 반격','rare','ally',false,
    command(1,'페블스 명령\n대상이 공격받기 직전에 방어도를 5 부여합니다.\n공격 행동이 끝나면 공격자에게 간접 피해를 4 줍니다.',pebbles(5,null,0,4)),
    command(1,'페블스 명령\n대상이 공격받기 직전에 방어도를 7 부여합니다.\n공격 행동이 끝나면 공격자에게 간접 피해를 6 줍니다.',pebbles(7,null,0,6)),'rubelia');
  make('dear-companions','소중한 동반자들','special','ally',false,
    command(2,'오닉스 명령\n대상이 HP 피해를 받고 생존하면 HP를 5 회복합니다.\n페블스 명령\n대상이 공격받기 직전에 방어도를 12 부여합니다.',{...onyx(5),...pebbles(12)},true),
    command(2,'오닉스 명령\n대상이 HP 피해를 받고 생존하면 HP를 6 회복합니다.\n페블스 명령\n대상이 공격받기 직전에 방어도를 15 부여합니다.',{...onyx(6),...pebbles(15)},true),'rubelia');
  const rubeliaAbilities=Object.freeze({empathy:'정령과의 교감',freedom:'마음의 자유',water:'숙련된 물 정령술사',earth:'숙련된 대지 정령술사'});
  const siriusAbilities=Object.freeze({risk:'위험 감수',lossless:'손실 없는 거래',legacy:'전쟁의 유산',debtor:'악성 채무자 관리'});
  function initialRubelia(passive='empathy'){
    if(!Object.hasOwn(rubeliaAbilities,passive))throw Error('루벨리아의 검증 패시브를 선택하세요.');
    return {passive,onyx:null,pebbles:null,completed:0};
  }
  function initialSirius(passive='risk'){
    if(!Object.hasOwn(siriusAbilities,passive))throw Error('시리우스의 검증 패시브를 선택하세요.');
    return {passive};
  }
  make('sword','장검 공격','common','enemy',true,
    face(1,'피해를 6 줍니다.',[hit(6)]),face(1,'피해를 8 줍니다.',[hit(8)]),'baekha');
  make('sword-guard','검술 방어','common','self',false,
    face(1,'방어도를 5 획득합니다.',[block(5)]),face(1,'방어도를 7 획득합니다.',[block(7)]),'baekha');
  make('deploy','어검 전개','common','self',false,
    face(0,'소드캐리어를 1개 전개합니다.',[],{swords:'deploy'}),
    face(0,'소드캐리어를 1개 전개합니다.\n카드를 1장 뽑습니다.',[draw(1)],{swords:'deploy'}),'baekha');
  make('strike','어검 연격','common','enemy',true,
    face(1,'소드캐리어를 1개 회수합니다.\n피해를 10 줍니다.',[hit(10)],{swords:'recall'}),
    face(1,'소드캐리어를 1개 회수합니다.\n피해를 13 줍니다.',[hit(13)],{swords:'recall'}),'baekha');
  make('flying-sword','비검','common','enemy',true,
    face(1,'소드캐리어를 1개 회수합니다.\n피해를 7 줍니다.\n취약을 1 부여합니다.',[hit(7),status('vulnerable',1)],{swords:'recall'}),
    face(1,'소드캐리어를 1개 회수합니다.\n피해를 10 줍니다.\n취약을 1 부여합니다.',[hit(10),status('vulnerable',1)],{swords:'recall'}),'baekha');
  make('formation','어검방진','common','ally',false,
    face(1,'지정 아군에게 전개된 소드캐리어를 1~3개 방어 배치합니다.\n배치한 검 1개당 방어도를 5 부여합니다.',[],{swords:'guard',guard:5}),
    face(1,'지정 아군에게 전개된 소드캐리어를 1~3개 방어 배치합니다.\n배치한 검 1개당 방어도를 6 부여합니다.',[],{swords:'guard',guard:6}),'baekha');
  const slash={type:'generate',to:'self',definitionId:'frontline-baekha-slash',zone:'draw',position:'random'};
  make('draw-sword','발도','common','enemy',true,
    face(1,'피해를 6 줍니다.\n뽑을 카드 더미의 무작위 위치에 참 1장을 생성합니다.',[hit(6),{...slash,amount:1}]),
    face(1,'피해를 8 줍니다.\n뽑을 카드 더미의 무작위 위치에 참 2장을 생성합니다.',[hit(8),{...slash,amount:2}]),'baekha');
  cards['frontline-baekha-slash']={name:'참(斬)',rarity:'common',ownership:'battle',characterId:'baekha',
    channels:{levelUp:false,shop:false,event:false},base:{cost:0,target:'enemy',attack:true,
      text:'피해를 6 줍니다.',effects:[hit(6)],keywords:['exhaust']}};
  const baekhaStarter=['sword','sword','sword','sword-guard','sword-guard','sword-guard','deploy','strike','formation']
    .map(id=>'frontline-baekha-'+id);
  const baekhaAbilities={experienced:'숙련된 어검술',dance:'유려한 검무',warden:'숙련된 어검방진',master:'청명검의 주인'};
  function initialBaekha(passive){
    if(!Object.hasOwn(baekhaAbilities,passive))throw Error('백하의 검증 패시브를 선택하세요.');
    return {passive};
  }
  make('bracelet','보호의 팔찌','common','ally',false,
    face(1,'대상에게 방어도를 6 부여합니다.\n충전합니다.',[block(6,'target')],{charge:true}),
    face(1,'대상에게 방어도를 8 부여합니다.\n충전합니다.',[block(8,'target')],{charge:true}));
  make('fast-charge','고속 충전','common','self',false,
    face(1,'카드를 2장 뽑습니다.\n충전합니다.',[draw(2)],{charge:true}),
    face(1,'카드를 3장 뽑습니다.\n충전합니다.',[draw(3)],{charge:true}));
  make('earth-blessing','대지의 축복','rare','ally',false,
    face(1,'대상에게 기량을 1 부여합니다.',[status('dexterity',1)],{keywords:['exhaust']}),
    face(1,'대상에게 기량을 2 부여합니다.',[status('dexterity',2)],{keywords:['exhaust']}),'rubelia');
  make('embargo','엠바고 무시','common','self',false,
    face(0,'카드를 1장 뽑습니다.\n성공 시 1장, 대박 시 2장을 추가로 뽑습니다.',[draw(1)],{luck:[1,2],keywords:['exhaust']}),
    face(0,'카드를 2장 뽑습니다.\n성공 시 1장, 대박 시 2장을 추가로 뽑습니다.',[draw(2)],{luck:[1,2],keywords:['exhaust']}),'borden');
  const fragments={...generate('fragment','discard'),amount:2};
  make('overinvestment','무리한 투자','common','self',false,
    face(0,'순발력을 1 획득합니다.\n버린 카드 더미에 파편을 2장 생성합니다.',[energy(1),fragments]),
    face(0,'순발력을 2 획득합니다.\n버린 카드 더미에 파편을 2장 생성합니다.',[energy(2),fragments]),'sirius');
  const heal=amount=>({type:'heal',to:'self',amount});
  make('unwavering','흔들리지 않는 자세','common','enemy',true,
    face(1,'피해를 6 줍니다.\n재생을 1 획득합니다.',[hit(6),status('regeneration',1,'self')]),
    face(1,'피해를 8 줍니다.\n재생을 1 획득합니다.',[hit(8),status('regeneration',1,'self')]),'risha');
  make('pressure','전열 압박','common','enemy',true,
    face(1,'피해를 5 줍니다.\n대상에게 약화를 1 부여합니다.\n자신의 HP를 1 회복합니다.',[hit(5),status('weak',1),heal(1)]),
    face(1,'피해를 7 줍니다.\n대상에게 약화를 1 부여합니다.\n자신의 HP를 2 회복합니다.',[hit(7),status('weak',1),heal(2)]),'risha');
  const deployAfter={swords:'deploy',deployAfter:true};
  make('levitation','부유 준비','common','self',false,
    face(1,'방어도를 5 획득합니다.\n소드캐리어를 1개 전개합니다.',[block(5)],deployAfter),
    face(1,'방어도를 7 획득합니다.\n소드캐리어를 1개 전개합니다.',[block(7)],deployAfter),'baekha');
  make('mobile-strike','기동 검격','common','enemy',true,
    face(1,'피해를 6 줍니다.\n소드캐리어를 1개 전개합니다.',[hit(6)],deployAfter),
    face(1,'피해를 8 줍니다.\n소드캐리어를 1개 전개합니다.',[hit(8)],deployAfter),'baekha');
  make('rift-hex','균열 주술','common','enemy',false,
    face(0,'대상에게 무방비를 2 부여합니다.',[status('exposed',2)],{keywords:['exhaust']}),
    face(0,'대상에게 무방비를 3 부여합니다.',[status('exposed',3)],{keywords:['exhaust']}),'rubelia');
  make('suppress-hex','억제 주술','common','enemy',false,
    face(1,'대상에게 약화와 무방비를 각각 2 부여합니다.',[status('weak',2),status('exposed',2)],{keywords:['exhaust']}),
    face(1,'대상에게 약화와 무방비를 각각 3 부여합니다.',[status('weak',3),status('exposed',3)],{keywords:['exhaust']}),'rubelia');
  make('return-wave','반전 파동','common','allEnemies',true,
    face(1,'모든 적에게 각각 피해를 8 줍니다.',[hit(8,'allEnemies')],{keywords:['exhaust']}),
    face(1,'모든 적에게 각각 피해를 11 줍니다.',[hit(11,'allEnemies')],{keywords:['exhaust']}),'rubelia');
  make('focus-spirit','정신 집중','common','self',false,
    face(0,'카드를 1장 뽑습니다.',[draw(1)],{keywords:['exhaust']}),
    face(0,'카드를 2장 뽑습니다.',[draw(2)],{keywords:['exhaust']}),'rubelia');
  const chargeIn=zone=>({...generate('unstable_charge',zone),amount:2});
  make('risk-return','고위험 고수익','rare','enemy',true,
    face(2,'피해를 22 줍니다.\n손패에 불안정한 전하를 2장 생성합니다.',[hit(22),chargeIn('hand')]),
    face(2,'피해를 28 줍니다.\n손패에 불안정한 전하를 2장 생성합니다.',[hit(28),chargeIn('hand')]),'sirius');
  make('over-limit','한도 초과','rare','self',false,
    face(1,'근력을 2 획득합니다.\n버린 카드 더미에 불안정한 전하를 2장 생성합니다.',[status('strength',2,'self'),chargeIn('discard')],{keywords:['exhaust']}),
    face(1,'근력을 3 획득합니다.\n버린 카드 더미에 불안정한 전하를 2장 생성합니다.',[status('strength',3,'self'),chargeIn('discard')],{keywords:['exhaust']}),'sirius');
  make('gentle-energy','온화한 기운','rare','otherAlly',false,
    face(1,'지정한 다른 아군의 순발력을 1 증가시킵니다.',[energy(1,'target')],{keywords:['exhaust']}),
    face(1,'지정한 다른 아군의 순발력을 1 증가시킵니다.\n대상이 카드를 1장 뽑습니다.',[energy(1,'target'),draw(1,'target')],{keywords:['exhaust']}),'baekha');
  make('backup-battery','비상용 배터리','rare','self',false,
    face(0,'카드를 1장 뽑습니다.\n충전합니다.',[draw(1)],{charge:true,keywords:['exhaust']}),
    face(0,'카드를 2장 뽑습니다.\n충전합니다.',[draw(2)],{charge:true,keywords:['exhaust']}));
  make('magic-missile','마법 미사일','common','enemy',true,
    face(1,'피해를 6 줍니다.\n지원 모드에서는 카드를 1장 뽑습니다.',[hit(6)],{supportDraw:1}),
    face(1,'피해를 8 줍니다.\n지원 모드에서는 카드를 1장 뽑습니다.',[hit(8)],{supportDraw:1}));
  make('apology','사과 방송','common','self',false,
    face(1,'방어도를 6 획득합니다.\n운을 1 획득합니다.',[block(6)],{luckGain:1}),
    face(1,'방어도를 8 획득합니다.\n운을 1 획득합니다.',[block(8)],{luckGain:1}),'borden');
  make('tip','수상한 제보','rare','self',false,
    face(1,'카드를 2장 뽑습니다.\n운을 2 획득합니다.',[draw(2)],{luckGain:2}),
    face(1,'카드를 3장 뽑습니다.\n운을 2 획득합니다.',[draw(3)],{luckGain:2}),'borden');
  make('all-swords','만검귀일(萬劍歸一)','special','enemy',false,
    face(2,"이번 전투에서 사용하여 소멸된 ‘참’을 각각 지정한 적에게 다시 사용합니다.",[],{replaySlashes:true,keywords:['exhaust']}),
    face(1,"이번 전투에서 사용하여 소멸된 ‘참’을 각각 지정한 적에게 다시 사용합니다.",[],{replaySlashes:true,keywords:['exhaust']}),'baekha');
  make('order-blades','검세 정돈','common','self',false,
    face(0,'소드캐리어를 1개 회수합니다.\n카드를 2장 뽑습니다.\n이번 턴 추가로 카드를 뽑을 수 없습니다.',[draw(2)],{swords:'recall',lockDraw:true}),
    face(0,'소드캐리어를 1개 회수합니다.\n카드를 3장 뽑습니다.\n이번 턴 추가로 카드를 뽑을 수 없습니다.',[draw(3)],{swords:'recall',lockDraw:true}),'baekha');
  make('read-blade','검로 읽기','rare','self',false,
    face(1,'카드를 3장 뽑습니다.\n이 효과로 뽑은 참 1장당 방어도를 3 획득합니다.\n이번 턴 추가로 카드를 뽑을 수 없습니다.',[draw(3)],{slashDrawBlock:3,lockDraw:true}),
    face(1,'카드를 3장 뽑습니다.\n이 효과로 뽑은 참 1장당 방어도를 5 획득합니다.\n이번 턴 추가로 카드를 뽑을 수 없습니다.',[draw(3)],{slashDrawBlock:5,lockDraw:true}),'baekha');
  const transformWater={type:'transformWater',to:'target'};
  make('cleansing-spring','정화의 샘','rare','ally',false,
    face(1,'지정 아군에게 방어도를 5 부여합니다.\n대상의 손패에 있는 모든 교란 카드를 순환하는 물로 변환합니다.',[block(5,'target'),transformWater]),
    face(1,'지정 아군에게 방어도를 7 부여합니다.\n대상의 손패에 있는 모든 교란 카드를 순환하는 물로 변환합니다.',[block(7,'target'),transformWater]),'rubelia');
  cards['frontline-rubelia-circulating-water']={name:'순환하는 물',rarity:'common',ownership:'battle',
    channels:{levelUp:false,shop:false,event:false},base:{cost:0,target:'self',attack:false,
      text:'카드를 1장 뽑습니다.\n순발력을 1 획득합니다.',effects:[draw(1),energy(1)],keywords:['exhaust']}};
  function reusableSlashes(unit){
    const byId=new Map(unit.zones.exhaust.filter(card=>
      card.definitionId==='frontline-baekha-slash'&&card.generated&&card.ownerId===unit.id).map(card=>[card.id,card]));
    return unit.companion.slashes.filter(id=>byId.has(id));
  }
  const exhausted={keywords:['exhaust']};
  make('force-bind','강제 속박','rare','enemy',false,
    face(1,'대상에게 기절을 부여합니다.',[status('stun',1)],exhausted),
    face(1,'대상에게 기절과 약화 1을 부여합니다.',[status('stun',1),status('weak',1)],exhausted),'rubelia');
  make('spellblade','검과 주술','common','enemy',true,
    face(1,'피해를 8 줍니다.\n이번 턴에 카드를 소멸시켰다면 카드를 1장 뽑습니다.',[hit(8)],{drawIfExhausted:true}),
    face(1,'피해를 11 줍니다.\n이번 턴에 카드를 소멸시켰다면 카드를 1장 뽑습니다.',[hit(11)],{drawIfExhausted:true}),'rubelia');
  make('set-debt','채권 설정','common','enemy',true,
    face(1,'피해를 5 줍니다.\n화상을 2 부여합니다.',[hit(5),status('burn',2)]),
    face(1,'피해를 7 줍니다.\n화상을 2 부여합니다.',[hit(7),status('burn',2)]),'sirius');
  make('demand-letter','독촉장','common','enemy',false,
    face(1,'화상을 3 부여합니다.',[status('burn',3)]),
    face(1,'화상을 4 부여합니다.',[status('burn',4)]),'sirius');
  make('ally-shield','동료의 방패','common','otherAlly',false,
    face(1,'다른 아군에게 보호를 1 부여합니다.\n자신은 재생을 1 획득합니다.',[status('protection',1),status('regeneration',1,'self')]),
    face(1,'다른 아군에게 보호를 1 부여합니다.\n자신은 재생을 2 획득합니다.',[status('protection',1),status('regeneration',2,'self')]),'risha');
  make('rainbow-shield','무지개 방패 투척','common','enemy',true,
    face(2,'피해를 12 줍니다.\n약화를 2 부여합니다.',[hit(12),status('weak',2)]),
    face(2,'피해를 16 줍니다.\n약화를 2 부여합니다.',[hit(16),status('weak',2)]),'risha');
  make('transfer','기운 전달','common','otherAlly',false,
    face(1,'지정한 다른 아군이 카드를 2장 뽑습니다.',[draw(2,'target')]),
    face(1,'지정한 다른 아군이 카드를 3장 뽑습니다.',[draw(3,'target')]),'baekha');
  make('whisper','검의 속삭임','common','self',false,
    face(1,'방어도를 6 획득합니다.\n버린 카드 더미에 참을 2장 생성합니다.',[block(6),{...slash,zone:'discard',position:undefined,amount:2}]),
    face(1,'방어도를 8 획득합니다.\n버린 카드 더미에 참을 2장 생성합니다.',[block(8),{...slash,zone:'discard',position:undefined,amount:2}]),'baekha');
  make('quick-sword','쾌검(快劍)','common','self',false,
    face(1,'손패에 참을 3장 생성합니다.',[{...slash,zone:'hand',position:undefined,amount:3}],exhausted),
    face(1,'손패에 참을 4장 생성합니다.',[{...slash,zone:'hand',position:undefined,amount:4}],exhausted),'baekha');
  make('spark-burst','스파크 폭발','rare','allEnemies',true,
    face(2,'모든 적에게 각각 피해를 8 줍니다.\n충전합니다.',[hit(8,'allEnemies')],{charge:true}),
    face(2,'모든 적에게 각각 피해를 10 줍니다.\n충전합니다.',[hit(10,'allEnemies')],{charge:true}));
  make('chain-lightning','연쇄 번개','rare','allEnemies',true,
    face(2,'볼트가 모든 적에게 각각 피해를 7 줍니다.\n전투 모드에서는 각 피해가 3 증가합니다.',[hit(7,'allEnemies')],{bolt:true,combatDamage:3}),
    face(2,'볼트가 모든 적에게 각각 피해를 9 줍니다.\n전투 모드에서는 각 피해가 4 증가합니다.',[hit(9,'allEnemies')],{bolt:true,combatDamage:4}));
  make('malicious-edit','악의적인 편집','common','enemy',false,
    face(1,'취약을 1 부여합니다.\n성공 시 카드를 1장, 대박 시 2장 뽑습니다.',[status('vulnerable',1)],{luck:[1,2],luckDraw:true}),
    face(1,'취약을 2 부여합니다.\n성공 시 카드를 1장, 대박 시 2장 뽑습니다.',[status('vulnerable',2)],{luck:[1,2],luckDraw:true}),'borden');
  make('paid-sponsor','유료 후원','rare','self',false,
    face(0,'순발력을 1 획득합니다.\n성공 시 카드를 1장, 대박 시 2장 뽑습니다.',[energy(1)],{luck:[1,2],luckDraw:true,keywords:['exhaust']}),
    face(0,'순발력을 1 획득합니다.\n성공 시 카드를 1장, 대박 시 2장 뽑습니다.',[energy(1)],{luck:[1,2],luckDraw:true,keywords:['exhaust','innate']}),'borden');
  make('silence-veil','침묵의 장막','rare','allEnemies',false,
    face(1,'적 턴 종료까지 모든 적의 근력을 6 감소시킵니다.',[status('rubeliaSilence',6,'allEnemies')],{keywords:['exhaust']}),
    face(1,'적 턴 종료까지 모든 적의 근력을 8 감소시킵니다.',[status('rubeliaSilence',8,'allEnemies')],{keywords:['exhaust']}),'rubelia');
  make('spell-echo','주술의 잔향','rare','enemy',true,
    face(2,'피해를 8 줍니다.\n이번 전투에서 자신이 소멸시킨 카드 1장당 피해가 3 증가합니다.',[hit(8)],{exhaustScale:3}),
    face(2,'피해를 12 줍니다.\n이번 전투에서 자신이 소멸시킨 카드 1장당 피해가 3 증가합니다.',[hit(12)],{exhaustScale:3}),'rubelia');
  make('echo-wall','잔향의 방벽','rare','self',false,
    face(1,'방어도를 4 획득합니다.\n이번 전투에서 자신이 소멸시킨 카드 1장당 방어도가 1 증가합니다.',[block(4)],{exhaustScale:1}),
    face(1,'방어도를 7 획득합니다.\n이번 전투에서 자신이 소멸시킨 카드 1장당 방어도가 1 증가합니다.',[block(7)],{exhaustScale:1}),'rubelia');
  make('mysticism','신비술의 이해','special','self',false,
    face(2,'전투 동안 자신의 소멸 카드를 사용할 때마다 방어도를 3 획득합니다.',[],{spiritInstall:'exhaustBlock',amount:3,keywords:['exhaust']}),
    face(1,'전투 동안 자신의 소멸 카드를 사용할 때마다 방어도를 3 획득합니다.',[],{spiritInstall:'exhaustBlock',amount:3,keywords:['exhaust']}),'rubelia');
  make('deep-bond','깊은 유대','special','self',false,
    face(2,'전투 동안 정령은 명령을 완료할 때까지 턴이 지나도 배치를 유지합니다.',[],{spiritInstall:'keep',amount:1,keywords:['exhaust']}),
    face(1,'전투 동안 정령은 명령을 완료할 때까지 턴이 지나도 배치를 유지합니다.',[],{spiritInstall:'keep',amount:1,keywords:['exhaust']}),'rubelia');
  make('protecting-heart','서로를 지켜주는 마음','special','self',false,
    face(2,'전투 동안 정령이 명령을 완료할 때마다 방어도를 3 획득합니다.',[],{spiritInstall:'orderBlock',amount:3,keywords:['exhaust']}),
    face(2,'전투 동안 정령이 명령을 완료할 때마다 방어도를 4 획득합니다.',[],{spiritInstall:'orderBlock',amount:4,keywords:['exhaust']}),'rubelia');
  make('debt-cleanup','부실채권 정리','rare','self',false,
    face(1,'버린 카드 더미의 교란을 모두 소멸시킵니다.\n실제로 소멸시킨 교란 1장당 카드를 1장 뽑습니다.',[draw(0)],{disruptionDiscard:true}),
    face(0,'버린 카드 더미의 교란을 모두 소멸시킵니다.\n실제로 소멸시킨 교란 1장당 카드를 1장 뽑습니다.',[draw(0)],{disruptionDiscard:true}),'sirius');
  make('reckless-charge','무리한 돌격','common','enemy',true,
    face(1,'끈기를 최대 3 소비합니다.\n피해를 7 줍니다. 소비량 1당 피해가 2 증가합니다.\n유인합니다.',[hit(7),status('taunt',1,'self')],{chargeTenacity:3}),
    face(1,'끈기를 최대 3 소비합니다.\n피해를 10 줍니다. 소비량 1당 피해가 2 증가합니다.\n유인합니다.',[hit(10),status('taunt',1,'self')],{chargeTenacity:3}),'risha');
  make('jinak-strike','진악산장류 검격','common','enemy',true,
    face(1,'피해를 6 줍니다.\n전개 중인 소드캐리어 1개당 피해가 2 증가합니다.',[hit(6)],{perBlade:2}),
    face(1,'피해를 8 줍니다.\n전개 중인 소드캐리어 1개당 피해가 2 증가합니다.',[hit(8)],{perBlade:2}),'baekha');
  make('flash-bolt','전광석화','common','enemy',true,
    face(1,'볼트가 피해를 3만큼 2번 줍니다.\n전투 모드에서는 1번 더 타격합니다.',[hit(3,'target',2)],{bolt:true,combatHits:1}),
    face(1,'볼트가 피해를 4만큼 2번 줍니다.\n전투 모드에서는 1번 더 타격합니다.',[hit(4,'target',2)],{bolt:true,combatHits:1}));
  make('indiscriminate','무차별 연사','common','enemy',true,
    face(2,'피해를 4만큼 3번 줍니다.\n성공 시 1번, 대박 시 2번 더 타격합니다.',[hit(4,'target',3)],{luck:[1,2],luckHits:true}),
    face(2,'피해를 5만큼 3번 줍니다.\n성공 시 1번, 대박 시 2번 더 타격합니다.',[hit(5,'target',3)],{luck:[1,2],luckHits:true}),'borden');
  make('dispel-hex','해체 주술','rare','enemy',false,
    face(0,'대상의 이로운 상태를 1종 선택하여 해제합니다.',[],{chooseDispel:1,keywords:['exhaust','dispel']}),
    face(0,'대상의 이로운 상태를 최대 2종 선택하여 해제합니다.',[],{chooseDispel:2,keywords:['exhaust','dispel']}),'rubelia');
  const dispelKeys=Object.freeze(['strength','dexterity','regeneration','protection','immunity','thorns','taunt']);
  function dispellable(unit){
    return unit?.hp>0?dispelKeys.filter(id=>Object.hasOwn(unit.statuses,id)):[];
  }
  make('spirit-ward','정령 방호','rare','self',false,
    face(1,'방어도를 6 획득합니다.\n지원 모드에서는 방어도를 4 더 획득합니다.',[block(6)],{supportBlock:4}),
    face(1,'방어도를 8 획득합니다.\n지원 모드에서는 방어도를 5 더 획득합니다.',[block(8)],{supportBlock:5}));
  make('aux-computation','보조 연산','rare','self',false,
    face(1,'카드를 2장 뽑습니다.\n지원 모드에서는 순발력을 1 획득합니다.',[draw(2)],{supportEnergy:1,keywords:['exhaust']}),
    face(1,'카드를 3장 뽑습니다.\n지원 모드에서는 순발력을 1 획득합니다.',[draw(3)],{supportEnergy:1,keywords:['exhaust']}));
  make('bolt-fang','번개 송곳니','rare','enemy',true,
    face(1,'볼트가 피해를 5 줍니다.\n전투 모드에서는 취약을 1 부여합니다.',[hit(5)],{bolt:true,combatVulnerable:1}),
    face(1,'볼트가 피해를 7 줍니다.\n전투 모드에서는 취약을 2 부여합니다.',[hit(7)],{bolt:true,combatVulnerable:2}));
  make('seize-chance','기회 포착','common','enemy',true,
    face(1,'피해를 7 줍니다.\n이번 턴에 HP를 5 이상 회복했다면 카드를 1장 뽑습니다.',[hit(7)],{drawAfterHeal:5}),
    face(1,'피해를 10 줍니다.\n이번 턴에 HP를 5 이상 회복했다면 카드를 1장 뽑습니다.',[hit(10)],{drawAfterHeal:5}),'risha');
  make('shield-bash','방패 강타','common','enemy',true,
    face(1,'피해를 7 줍니다.\n대상에게 약화가 있으면 취약을 1 부여합니다.',[hit(7)],{vulnerableIfWeak:1}),
    face(1,'피해를 10 줍니다.\n대상에게 약화가 있으면 취약을 1 부여합니다.',[hit(10)],{vulnerableIfWeak:1}),'risha');
  make('blade-flow','어검경공','common','self',false,
    face(1,'방어도를 5 획득합니다.\n소드캐리어를 2개 이상 전개 중이면 보호를 1 획득합니다.',[block(5)],{twoBlades:'protection'}),
    face(1,'방어도를 7 획득합니다.\n소드캐리어를 2개 이상 전개 중이면 보호를 1 획득합니다.',[block(7)],{twoBlades:'protection'}),'baekha');
  make('sword-pressure','검진 압박','common','enemy',true,
    face(1,'피해를 6 줍니다.\n소드캐리어를 2개 이상 전개 중이면 약화를 1 부여합니다.',[hit(6)],{twoBlades:'weak'}),
    face(1,'피해를 9 줍니다.\n소드캐리어를 2개 이상 전개 중이면 약화를 1 부여합니다.',[hit(9)],{twoBlades:'weak'}),'baekha');
  const accusation={luck:[0,0],luckEffects:[[status('vulnerable',1)],[status('vulnerable',1),status('exposed',1)]]};
  make('groundless-accusation','근거 없는 비난','common','enemy',false,
    face(1,'약화를 1 부여합니다.\n성공하면 취약을 1 부여합니다.\n대박이면 취약과 무방비를 각각 1 부여합니다.',[status('weak',1)],accusation),
    face(1,'약화를 2 부여합니다.\n성공하면 취약을 1 부여합니다.\n대박이면 취약과 무방비를 각각 1 부여합니다.',[status('weak',2)],accusation),'borden');
  const victim={luck:[0,0],luckEffects:[[block(3)],[status('protection',1,'self')]]};
  make('victim-act','피해자 코스프레','common','self',false,
    face(1,'방어도를 5 획득합니다.\n성공하면 방어도를 3 더 획득합니다.\n대박이면 보호를 1 획득합니다.',[block(5)],victim),
    face(1,'방어도를 7 획득합니다.\n성공하면 방어도를 3 더 획득합니다.\n대박이면 보호를 1 획득합니다.',[block(7)],victim),'borden');
  make('default','채무불이행','special','enemy',true,
    face(2,'손패, 뽑을 카드, 버린 카드의 교란을 모두 소멸시킵니다.\n피해를 8 주고, 이 효과로 소멸한 교란 1장당 피해가 5 증가합니다.',[hit(8)],{defaultScale:5}),
    face(2,'손패, 뽑을 카드, 버린 카드의 교란을 모두 소멸시킵니다.\n피해를 8 주고, 이 효과로 소멸한 교란 1장당 피해가 7 증가합니다.',[hit(8)],{defaultScale:7}),'sirius');
  make('arcane-dismantle','마공학적 해체','common','enemy',true,
    face(1,'피해를 8 줍니다.\n이 카드로 처치하면 충전합니다.',[hit(8)],{chargeOnKill:true}),
    face(1,'피해를 10 줍니다.\n이 카드로 처치하면 충전합니다.',[hit(10)],{chargeOnKill:true}));
  make('cross-shock','교차 전격','rare','enemy',true,
    face(1,'피해를 7 줍니다.\n지원 모드에서는 피해가 3 증가합니다.\n전투 모드에서는 볼트가 피해를 4 줍니다.',[hit(7)],{supportDamage:3,combatBolt:4}),
    face(1,'피해를 9 줍니다.\n지원 모드에서는 피해가 4 증가합니다.\n전투 모드에서는 볼트가 피해를 5 줍니다.',[hit(9)],{supportDamage:4,combatBolt:5}));
  make('power-supply','전력 공급','rare','otherAlly',false,
    face(1,'다른 아군에게 순발력을 1 부여합니다.\n지원 모드에서는 대상이 카드를 1장 뽑습니다.',[energy(1,'target')],{supportTargetDraw:1}),
    face(1,'다른 아군에게 순발력을 1 부여합니다.\n지원 모드에서는 대상이 카드를 2장 뽑습니다.',[energy(1,'target')],{supportTargetDraw:2}));
  make('residual-power','잔류 전력','rare','self',false,
    face(1,'방어도를 6 획득합니다.\n이번 턴 종료 시 현재 충전 모드를 유지합니다.',[block(6)],{keepCharge:true}),
    face(1,'방어도를 8 획득합니다.\n이번 턴 종료 시 현재 충전 모드를 유지합니다.',[block(8)],{keepCharge:true}));
  make('full-sync','완전 동기화','special','self',false,
    face(2,'충전합니다.\n전투 동안 턴 시작 시 충전합니다.',[],{charge:true,keywords:['exhaust']}),
    face(1,'충전합니다.\n전투 동안 턴 시작 시 충전합니다.',[],{charge:true,keywords:['exhaust']}));
  make('all-gears','모든 톱니바퀴는 맞물린다!','special','self',false,
    face(2,'전투 동안 충전 시 두 모드를 활성화합니다.\n충전합니다.',[],{charge:true,dualCharge:true,keywords:['exhaust']}),
    face(2,'전투 동안 충전 시 두 모드를 활성화합니다.\n충전합니다.',[],{charge:true,dualCharge:true,keywords:['exhaust','innate']}));
  make('bolt-play','볼트, 마음껏 뛰어놀아!','special','self',false,
    face(2,'전투 동안 턴 종료 시 전투 모드라면 볼트가 무작위 적에게 피해를 6 줍니다.',[],{endBolt:6,keywords:['exhaust']}),
    face(2,'전투 동안 턴 종료 시 전투 모드라면 볼트가 무작위 적에게 피해를 8 줍니다.',[],{endBolt:8,keywords:['exhaust']}));
  make('honest-bullets','총알은 거짓말하지 않는다','rare','enemy',true,
    face(2,'피해를 4만큼 3번 줍니다.\n대상의 약화·취약·무방비 종류당 타격이 1회 증가합니다.',[hit(4,'target',3)],{debuffHits:true}),
    face(2,'피해를 5만큼 3번 줍니다.\n대상의 약화·취약·무방비 종류당 타격이 1회 증가합니다.',[hit(5,'target',3)],{debuffHits:true}),'borden');
  const deflect={luck:[0,0],luckEffects:[[status('weak',1)],[status('weak',2)]]};
  make('deflect','논점 흐리기','common','enemy',false,
    face(1,'방어도를 5 획득합니다.\n성공 시 약화를 1, 대박 시 약화를 2 부여합니다.',[block(5)],deflect),
    face(1,'방어도를 7 획득합니다.\n성공 시 약화를 1, 대박 시 약화를 2 부여합니다.',[block(7)],deflect),'borden');
  make('viral-views','조회수 폭발','rare','self',false,
    face(2,'카드를 2장 뽑고 순발력을 1 획득합니다.\n성공·대박 시 드로우가 1장 증가합니다.\n대박 시 순발력을 1 더 획득합니다.',[draw(2),energy(1)],{luck:[1,1],extraViews:true}),
    face(2,'카드를 3장 뽑고 순발력을 1 획득합니다.\n성공·대박 시 드로우가 1장 증가합니다.\n대박 시 순발력을 1 더 획득합니다.',[draw(3),energy(1)],{luck:[1,1],extraViews:true}),'borden');
  const broadcast=(cost,txt,extra={})=>face(cost,txt,[],{...extra,keywords:['exhaust']});
  make('algorithm','알고리즘의 선택','special','self',false,
    broadcast(2,'전투 동안 대박 판정이 나오면 카드를 1장 뽑습니다.'),broadcast(1,'전투 동안 대박 판정이 나오면 카드를 1장 뽑습니다.'),'borden');
  make('haters','악플도 관심이다','special','self',false,
    broadcast(2,'전투 동안 불발 판정이 나오면 방어도를 4 획득합니다.',{hateBlock:4}),
    broadcast(2,'전투 동안 불발 판정이 나오면 방어도를 6 획득합니다.',{hateBlock:6}),'borden');
  make('conspiracy','이 모든 것은 음모입니다!','special','self',false,
    broadcast(2,'전투 동안 운을 소비한 판정에서 대박이 나오면 운을 1 획득합니다.'),broadcast(1,'전투 동안 운을 소비한 판정에서 대박이 나오면 운을 1 획득합니다.'),'borden');
  make('trending','실시간 급상승','special','self',false,
    broadcast(2,'전투 동안 카드 효과로 카드를 4장 뽑을 때마다 순발력을 1 획득합니다.'),
    broadcast(1,'전투 동안 카드 효과로 카드를 4장 뽑을 때마다 순발력을 1 획득합니다.'),'borden');
  const confidence={luck:[0,0],keywords:['exhaust'],confidence:true};
  make('overconfidence','자신감 과잉','rare','self',false,
    face(2,'근력을 1 획득합니다.\n성공 시 근력이 1, 대박 시 근력이 2 더 증가합니다.',[status('strength',1,'self')],confidence),
    face(2,'근력을 1 획득하고 카드를 1장 뽑습니다.\n성공 시 근력이 1, 대박 시 근력이 2 더 증가합니다.',[status('strength',1,'self'),draw(1)],confidence),'borden');
  const siriusInstall=(cost,txt,extra={})=>face(cost,txt,[],{...extra,keywords:['exhaust']});
  make('pass-loss','손실의 전가','special','self',false,
    siriusInstall(2,'전투 동안 자신의 카드 영역에 교란이 생성될 때마다 모든 적에게 간접 피해를 3 줍니다.',{damage:3}),
    siriusInstall(2,'전투 동안 자신의 카드 영역에 교란이 생성될 때마다 모든 적에게 간접 피해를 4 줍니다.',{damage:4}),'sirius');
  make('error-detect','자동 오류 검출','rare','self',false,
    siriusInstall(1,'전투 동안 교란을 뽑을 때마다 방어도를 2 획득합니다.',{ward:2}),
    siriusInstall(1,'전투 동안 교란을 뽑을 때마다 방어도를 3 획득합니다.',{ward:3}),'sirius');
  make('loss-capital','손실의 자산화','special','self',false,
    siriusInstall(2,'전투 동안 자신의 교란이 3장 소멸할 때마다 순발력을 1 획득합니다.'),
    siriusInstall(1,'전투 동안 자신의 교란이 3장 소멸할 때마다 순발력을 1 획득합니다.'),'sirius');
  const noise=()=>({type:'generate',to:'self',definitionId:'noise',amount:1,zone:'discard'});
  make('coercive-talk','강압적 협상','common','enemy',true,
    face(1,'피해를 6 주고 화상을 2 부여합니다.\n버린 카드에 잡음을 1장 생성합니다.',[hit(6),status('burn',2),noise()]),
    face(1,'피해를 9 주고 화상을 2 부여합니다.\n버린 카드에 잡음을 1장 생성합니다.',[hit(9),status('burn',2),noise()]),'sirius');
  make('crazy-human','미쳤습니까, 휴먼?','common','enemy',true,
    face(1,'피해를 7 줍니다.\n대상에게 화상이 있으면 약화를 1 부여합니다.',[hit(7)],{burnWeak:true}),
    face(1,'피해를 10 줍니다.\n대상에게 화상이 있으면 약화를 1 부여합니다.',[hit(10)],{burnWeak:true}),'sirius');
  make('impound','담보 압류','common','enemy',false,
    face(1,'방어도를 5 획득합니다.\n지정 적에게 화상이 있으면 방어도가 4 증가합니다.',[block(5)],{burnBaseBonus:4}),
    face(1,'방어도를 7 획득합니다.\n지정 적에게 화상이 있으면 방어도가 5 증가합니다.',[block(7)],{burnBaseBonus:5}),'sirius');
  make('lawful-collection','정당한 물리적 추심','rare','enemy',true,
    face(2,'피해를 16 줍니다.\n대상에게 화상이 있으면 피해가 8 증가합니다.',[hit(16)],{burnBaseBonus:8}),
    face(2,'피해를 21 줍니다.\n대상에게 화상이 있으면 피해가 10 증가합니다.',[hit(21)],{burnBaseBonus:10}),'sirius');
  make('enforcement','강제 집행','rare','enemy',true,
    face(2,'피해를 12 줍니다.\n대상의 화상만큼 피해가 증가합니다.',[hit(12)],{burnScale:true}),
    face(2,'피해를 16 줍니다.\n대상의 화상만큼 피해가 증가합니다.',[hit(16)],{burnScale:true}),'sirius');
  make('debtor-list','채무자 명단','rare','self',false,
    face(1,'화상이 있는 적 1명당 카드를 1장 뽑습니다.\n방어도를 4 획득합니다.',[draw(0),block(4)],{burnDraw:true}),
    face(1,'화상이 있는 적 1명당 카드를 1장 뽑습니다.\n방어도를 7 획득합니다.',[draw(0),block(7)],{burnDraw:true}),'sirius');
  make('collect-receivables','미수금 회수','rare','enemy',true,
    face(1,'피해를 6 줍니다.\n대상의 화상이 5 이상이면 순발력을 1 획득합니다.',[hit(6)],{burnEnergy:true}),
    face(1,'피해를 9 줍니다.\n대상의 화상이 5 이상이면 순발력을 1 획득합니다.',[hit(9)],{burnEnergy:true}),'sirius');
  make('sirius-loan','시리우스 론','special','self',false,
    siriusInstall(2,'전투 동안 화상 적에게 양수 공격 타격이 적중할 때마다 방어도를 2 획득합니다.',{ward:2}),
    siriusInstall(2,'전투 동안 화상 적에게 양수 공격 타격이 적중할 때마다 방어도를 3 획득합니다.',{ward:3}),'sirius');
  make('restructure','채무 재조정','rare','enemy',false,
    face(1,'손패의 교란을 모두 소멸시킵니다.\n지정 적에게 이 효과로 소멸시킨 교란 1장당 화상을 2 부여합니다.',[],{disruptBurn:2}),
    face(1,'손패의 교란을 모두 소멸시킵니다.\n지정 적에게 이 효과로 소멸시킨 교란 1장당 화상을 3 부여합니다.',[],{disruptBurn:3}),'sirius');
  make('full-power','전력 강타','rare','enemy',true,
    face(3,'피해를 26 주고 무방비를 1 부여합니다.',[hit(26),status('exposed',1)]),
    face(3,'피해를 34 주고 무방비를 1 부여합니다.',[hit(34),status('exposed',1)]),'sirius');
  make('warm-up','준비 운동','common','self',false,
    face(1,'방어도를 5 획득합니다.\n이번 턴 다음으로 사용하는 해당 단계 비용이 2 이상인 직접 공격 카드의 비용이 1 감소합니다.',[block(5)],{warmUp:true}),
    face(1,'방어도를 8 획득합니다.\n이번 턴 다음으로 사용하는 해당 단계 비용이 2 이상인 직접 공격 카드의 비용이 1 감소합니다.',[block(8)],{warmUp:true}),'sirius');
  make('machine-body','기계의 육체','special','self',false,
    face(2,'면역을 3 획득합니다.',[status('immunity',3,'self')],{keywords:['exhaust']}),
    face(1,'면역을 3 획득합니다.',[status('immunity',3,'self')],{keywords:['exhaust'] }),'sirius');
  const recallAll={swords:'recall',recallAll:true},recallOne={swords:'recall'};
  const bladeCard=(slug,name,rarity,target,attack,cost,next,base,up)=>make(slug,name,rarity,target,attack,face(cost,...base),face(next,...up),'baekha');
  bladeCard('dual-deploy','쌍검 전개','rare','self',false,1,0,
    ['소드캐리어를 최대 2개 전개하고 카드를 1장 뽑습니다.',[draw(1)],{swords:'deploy',deployMax:2}],
    ['소드캐리어를 최대 2개 전개하고 카드를 1장 뽑습니다.',[draw(1)],{swords:'deploy',deployMax:2}]);
  bladeCard('triple-strike','삼검합격','rare','enemy',true,2,2,
    ['전개된 소드캐리어를 모두 회수합니다.\n회수한 수만큼 피해를 8씩 줍니다.',[hit(8)],recallAll],
    ['전개된 소드캐리어를 모두 회수합니다.\n회수한 수만큼 피해를 10씩 줍니다.',[hit(10)],recallAll]);
  bladeCard('return-sword','귀검','rare','allEnemies',true,1,1,
    ['소드캐리어를 1개 회수하고 모든 적에게 피해를 8 줍니다.',[hit(8,'allEnemies')],recallOne],
    ['소드캐리어를 1개 회수하고 모든 적에게 피해를 11 줍니다.',[hit(11,'allEnemies')],recallOne]);
  bladeCard('chain-swords','연환검','rare','enemy',true,1,1,
    ['소드캐리어를 1개 회수합니다.\n피해를 5만큼 2번 주고 소드캐리어를 1개 전개합니다.',[hit(5,'target',2)],{...recallOne,redeploy:true}],
    ['소드캐리어를 1개 회수합니다.\n피해를 7만큼 2번 주고 소드캐리어를 1개 전개합니다.',[hit(7,'target',2)],{...recallOne,redeploy:true}]);
  bladeCard('triple-form','삼재검진','rare','enemy',true,2,2,
    ['피해를 10 줍니다.\n전개된 소드캐리어 1개당 피해가 4 증가합니다.',[hit(10)],{perBlade:4}],
    ['피해를 14 줍니다.\n전개된 소드캐리어 1개당 피해가 4 증가합니다.',[hit(14)],{perBlade:4}]);
  bladeCard('escort-form','호위 검진','rare','ally',false,1,1,
    ['소드캐리어를 1개 방어 배치합니다.\n지정 아군에게 방어도 6과 보호 1을 부여합니다.',[status('protection',1)],{swords:'guard',guard:6,guardFixed:1}],
    ['소드캐리어를 1개 방어 배치합니다.\n지정 아군에게 방어도 9와 보호 1을 부여합니다.',[status('protection',1)],{swords:'guard',guard:9,guardFixed:1}]);
  bladeCard('sword-curtain','검의 장막','rare','allAllies',false,1,1,
    ['모든 아군에게 방어도를 2 부여합니다.\n전개된 소드캐리어 1개당 방어도가 1 증가합니다.',[block(2,'allAllies')],{perBlade:1}],
    ['모든 아군에게 방어도를 3 부여합니다.\n전개된 소드캐리어 1개당 방어도가 1 증가합니다.',[block(3,'allAllies')],{perBlade:1}]);
  const slashInto=(zone,amount)=>({type:'generate',to:'self',definitionId:'frontline-baekha-slash',zone,amount,...(zone==='draw'?{position:'random'}:{})});
  bladeCard('cross-draw','교차 발도','rare','enemy',true,1,1,
    ['소드캐리어를 1개 회수하고 피해를 9 줍니다.\n뽑을 카드의 무작위 위치에 참을 2장 생성합니다.',[hit(9),slashInto('draw',2)],recallOne],
    ['소드캐리어를 1개 회수하고 피해를 12 줍니다.\n뽑을 카드의 무작위 위치에 참을 2장 생성합니다.',[hit(12),slashInto('draw',2)],recallOne]);
  bladeCard('flash','섬광(閃光)','rare','enemy',true,1,1,
    ['피해를 7 주고 손패에 참을 2장 생성합니다.',[hit(7),slashInto('hand',2)],{keywords:['exhaust']}],
    ['피해를 10 주고 손패에 참을 2장 생성합니다.',[hit(10),slashInto('hand',2)],{keywords:['exhaust']}]);
  bladeCard('jina-school','진악산장의 검법','special','self',false,2,2,
    ['전투 동안 소드캐리어를 전개할 때마다 무작위 적에게 피해를 4 줍니다.',[],{strike:4,keywords:['exhaust']}],
    ['전투 동안 소드캐리어를 전개할 때마다 무작위 적에게 피해를 6 줍니다.',[],{strike:6,keywords:['exhaust']}]);
  bladeCard('circulation','회류(回流)','special','self',false,2,1,
    ['전투 동안 소드캐리어를 3개 회수할 때마다 순발력을 1 획득합니다.',[],{keywords:['exhaust']}],
    ['전투 동안 소드캐리어를 3개 회수할 때마다 순발력을 1 획득합니다.',[],{keywords:['exhaust']}]);
  bladeCard('firm-form','굳건한 검진','special','self',false,2,2,
    ['전투 동안 파티 턴 종료 시 전개된 소드캐리어 1개당 방어도를 2 획득합니다.',[],{ward:2,keywords:['exhaust']}],
    ['전투 동안 파티 턴 종료 시 전개된 소드캐리어 1개당 방어도를 3 획득합니다.',[],{ward:3,keywords:['exhaust']}]);
  const jina={swords:'deploy',deployMax:3,keywords:['exhaust']},jinaEffects=[status('strength',1,'self'),status('dexterity',1,'self')];
  bladeCard('jina-array','진악산장류 · 어검진','special','self',false,2,1,
    ['수납된 소드캐리어를 모두 전개합니다.\n근력과 기량을 각각 1 획득합니다.',jinaEffects,jina],
    ['수납된 소드캐리어를 모두 전개합니다.\n근력과 기량을 각각 1 획득합니다.',jinaEffects,jina]);
  bladeCard('bright-sword','청명검(淸明劍)','special','self',false,2,1,
    ['전투 동안 자신의 카드 효과로 참을 생성할 때마다 같은 위치에 참을 1장 더 생성합니다.',[],{keywords:['exhaust']}],
    ['전투 동안 자신의 카드 효과로 참을 생성할 때마다 같은 위치에 참을 1장 더 생성합니다.',[],{keywords:['exhaust']}]);
  make('neural-accelerate',"신경 가속",'common','self',false,
    face(0,"끈기 3 소비.\n순발력 1 획득.",[energy(1)],{fixedTenacity:3}),
    face(0,"끈기 2 소비.\n순발력 1 획득.",[energy(1)],{fixedTenacity:2}),'risha');
  make('shield-recall',"방패 회수",'common','allEnemies',true,
    face(1,"모든 적에게 피해 4.\n이번 턴 무지개 방패 투척을 사용했다면 피해 +3.",[hit(4,'allEnemies')],{shieldRecall:3}),
    face(1,"모든 적에게 피해 6.\n이번 턴 무지개 방패 투척을 사용했다면 피해 +4.",[hit(6,'allEnemies')],{shieldRecall:4}),'risha');
  make('throw-self',"몸을 던져서라도",'rare','self',false,
    face(1,"끈기 3 소비.\n모든 다른 아군에게 보호 1.",[status('protection',1,'otherAllies')],{fixedTenacity:3}),
    face(1,"끈기 3 소비.\n모든 다른 아군에게 보호 1.\n드로우 1.",[status('protection',1,'otherAllies'),draw(1)],{fixedTenacity:3}),'risha');
  make('desperate',"사력을 다해",'rare','self',false,
    face(1,"끈기 3 소비.\n모든 적에게 약화 1.\n보호 1.",[status('weak',1,'allEnemies'),status('protection',1,'self')],{fixedTenacity:3}),
    face(1,"끈기 2 소비.\n모든 적에게 약화 1.\n보호 1.",[status('weak',1,'allEnemies'),status('protection',1,'self')],{fixedTenacity:2}),'risha');
  make('strong-body',"강한 육체",'rare','self',false,
    face(1,"끈기 4 소비.\n근력 2.\n소멸.",[status('strength',2,'self')],{fixedTenacity:4,keywords:['exhaust']}),
    face(1,"끈기 4 소비.\n근력 3.\n소멸.",[status('strength',3,'self')],{fixedTenacity:4,keywords:['exhaust']}),'risha');
  make('overcome-pain',"고통을 딛고",'rare','enemy',true,
    face(1,"피해 8.\n드로우 1.\n끈기 최대 3 소비.\n소비량만큼 HP 회복.",[hit(8),draw(1)],{spendTenacity:3}),
    face(1,"피해 11.\n드로우 1.\n끈기 최대 3 소비.\n소비량만큼 HP 회복.",[hit(11),draw(1)],{spendTenacity:3}),'risha');
  make('emergency-recover',"응급 회복",'rare','self',false,
    face(1,"끈기 최대 5 소비.\n소비량의 2배만큼 HP 회복.\n소멸.",[],{recoverTenacity:5,keywords:['exhaust']}),
    face(1,"끈기 최대 7 소비.\n소비량의 2배만큼 HP 회복.\n소멸.",[],{recoverTenacity:7,keywords:['exhaust']}),'risha');
  make('self-healing',"자가 치유 촉진",'rare','self',false,
    face(1,"끈기 최대 6 소비.\n소비량 2당 재생 1.\n소멸.",[],{regenTenacity:6,keywords:['exhaust']}),
    face(1,"끈기 최대 8 소비.\n소비량 2당 재생 1.\n소멸.",[],{regenTenacity:8,keywords:['exhaust']}),'risha');
  make('clench',"이를 악물고",'rare','self',false,
    face(1,"보호 1.\n재생 1.\nHP가 최대치의 50% 이하라면 재생 +1.",[status('protection',1,'self'),status('regeneration',1,'self')],{lowHpRegen:1}),
    face(1,"보호 1.\n재생 1.\nHP가 최대치의 50% 이하라면 재생 +2.",[status('protection',1,'self'),status('regeneration',1,'self')],{lowHpRegen:2}),'risha');
  make('regen-boost',"재생 촉진",'rare','self',false,
    face(2,"재생 4.\n소멸.",[status('regeneration',4,'self')],{keywords:['exhaust']}),
    face(2,"재생 5.\n소멸.",[status('regeneration',5,'self')],{keywords:['exhaust']}),'risha');
  make('still-standing',"아직 쓰러지지 않아요",'rare','enemy',true,
    face(1,"피해 6.\n이번 턴 회복한 HP만큼 피해 증가.",[hit(6)],{roundHealDamage:true}),
    face(1,"피해 9.\n이번 턴 회복한 HP만큼 피해 증가.",[hit(9)],{roundHealDamage:true}),'risha');
  make('steady-advance',"흔들림 없는 전진",'rare','enemy',true,
    face(2,"피해 14.\n재생 1.\n지난 라운드에 HP를 6 이상 회복했다면 비용 1 감소.",[hit(14),status('regeneration',1,'self')],{previousHealCost:6}),
    face(2,"피해 18.\n재생 1.\n지난 라운드에 HP를 6 이상 회복했다면 비용 1 감소.",[hit(18),status('regeneration',1,'self')],{previousHealCost:6}),'risha');
  make('now-okay',"이제 괜찮아요",'rare','otherAlly',false,
    face(1,"다른 아군에게 보호 1.\n지난 라운드에 HP를 6 이상 회복했다면 대신 모든 다른 아군에게 보호 1.",[status('protection',1)],{previousHealAll:6}),
    face(1,"다른 아군에게 보호 1.\n지난 라운드에 HP를 6 이상 회복했다면 대신 모든 다른 아군에게 보호 1.\n자신에게 재생 1.",[status('protection',1),status('regeneration',1,'self')],{previousHealAll:6}),'risha');
  make('no-retreat',"물러서지 않겠어요",'rare','enemy',true,
    face(1,"피해 8.\n지난 라운드에 HP를 8 이상 회복했다면 모든 적에게 약화 1.",[hit(8)],{previousHealWeak:8}),
    face(1,"피해 11.\n지난 라운드에 HP를 8 이상 회복했다면 모든 적에게 약화 1.",[hit(11)],{previousHealWeak:8}),'risha');
  make('beyond-limits',"한계를 넘어서",'rare','enemy',true,
    face(2,"피해 7 × 2.\n이번 턴 HP를 8 이상 회복했다면 타격 횟수 +1.",[hit(7,'target',2)],{roundHealHit:8}),
    face(2,"피해 9 × 2.\n이번 턴 HP를 8 이상 회복했다면 타격 횟수 +1.",[hit(9,'target',2)],{roundHealHit:8}),'risha');
  make('overlife',"과생명",'special','self',false,
    face(2,"전투 동안 최대 HP 10 증가.\nHP 10 회복.\n소멸.",[],{overlife:10,keywords:['exhaust']}),
    face(2,"전투 동안 최대 HP 15 증가.\nHP 15 회복.\n소멸.",[],{overlife:15,keywords:['exhaust']}),'risha');
  make('things-to-protect',"지켜야 할 것들",'special','self',false,
    face(2,"전투 동안 끈기를 5 소비할 때마다 모든 다른 아군에게 보호 1.\n소멸.",[],{keywords:['exhaust']}),
    face(1,"전투 동안 끈기를 5 소비할 때마다 모든 다른 아군에게 보호 1.\n소멸.",[],{keywords:['exhaust']}),'risha');
  make('neural-implant',"신경 임플란트",'special','self',false,
    face(2,"전투 동안 끈기를 5 소비할 때마다 순발력 1 획득.\n소멸.",[],{keywords:['exhaust']}),
    face(1,"전투 동안 끈기를 5 소비할 때마다 순발력 1 획득.\n소멸.",[],{keywords:['exhaust']}),'risha');
  make('rise-strength',"다시 일어서는 힘",'special','self',false,
    face(2,"전투 동안 HP를 10 회복할 때마다 근력 1.\n소멸.",[],{recoverAt:10,keywords:['exhaust']}),
    face(2,"전투 동안 HP를 8 회복할 때마다 근력 1.\n소멸.",[],{recoverAt:8,keywords:['exhaust']}),'risha');
  make('rise-again',"다시 일어서겠습니다",'special','self',false,
    face(2,"잃은 HP의 50%를 회복.\n보호 1.\n유지.\n소멸.",[status('protection',1,'self')],{healMissing:5000,keywords:['retain','exhaust']}),
    face(2,"잃은 HP의 65%를 회복.\n보호 1.\n유지.\n소멸.",[status('protection',1,'self')],{healMissing:6500,keywords:['retain','exhaust']}),'risha');
  make('indomitable-combo',"불굴의 연격",'special','enemy',true,
    face(0,"지난 라운드에 회복한 HP 5당 피해 1 × 3.",[hit(0,'target',3)],{previousHealDivisor:5}),
    face(0,"지난 라운드에 회복한 HP 4당 피해 1 × 3.",[hit(0,'target',3)],{previousHealDivisor:4}),'risha');
  const abilities={
    genius:'천재 마공학자',efficiency:'효율적인 마력 운용',mischief:'장난꾸러기 볼트',harmony:'완벽한 호흡'
  };
  const starter=['spear','spear','spear','shield','shield','shield','channel','request'].map(k=>'frontline-louis-'+k);
  function effects(actor,face,outcome,id){
    const mechanics=actor.companion;
    if(!mechanics)return face.effects;
    if(actor.characterId==='baekha'){
      if(id==='frontline-baekha-slash'&&mechanics.passive==='master')
        return face.effects.map(effect=>({...effect,amount:effect.amount+2}));
      return face.effects;
    }
    if(['risha','sirius','rubelia'].includes(actor.characterId))return face.effects;
    if(actor.characterId==='borden'){
      if(face.extraViews)return face.effects.map(e=>({...e,amount:e.amount+(outcome==='failure'?0:e.type==='draw'||outcome==='jackpot'?1:0)}));
      if(face.confidence)return face.effects.map(e=>e.key==='strength'?{...e,amount:e.amount+(outcome==='jackpot'?2:outcome==='success'?1:0)}:e);
      if(face.luckEffects){
        const extra=outcome==='success'?face.luckEffects[0]:outcome==='jackpot'?face.luckEffects[1]:[];
        return [...face.effects,...extra];
      }
      const bonus=outcome==='success'?face.luck[0]:outcome==='jackpot'?face.luck[1]:0;
      if(face.luckDraw)return bonus?[...face.effects,draw(bonus)]:face.effects;
      if(face.luckHits)return bonus?face.effects.map(effect=>({...effect,hits:effect.hits+bonus})):face.effects;
      return bonus?face.effects.map(effect=>({...effect,amount:effect.amount+bonus})):face.effects;
    }
    const combat=mechanics.mode==='combat'||mechanics.mode==='both';
    const support=mechanics.mode==='support'||mechanics.mode==='both';
    const boltBonus=combat&&mechanics.passive==='mischief'?1:0;
    const list=face.effects.map(effect=>{
      if(effect.type==='damage'){
        return {...effect,amount:effect.amount+(support?(face.supportDamage??0):0)+
          (combat?(face.combatDamage??0):0)+(face.bolt?boltBonus:0),
          ...(combat&&face.combatHits?{hits:(effect.hits??1)+face.combatHits}:{}),...(face.bolt?{bolt:true}:{})};
      }
      if(effect.type==='block'&&support&&face.supportBlock)return {...effect,amount:effect.amount+face.supportBlock};
      return effect;
    });
    if(support&&face.supportEnergy)list.push(energy(face.supportEnergy));
    if(combat&&face.combatVulnerable)list.push(status('vulnerable',face.combatVulnerable));
    if(support&&face.supportTargetDraw)list.push(draw(face.supportTargetDraw,'target'));
    if(support&&face.supportDraw)list.push(draw(face.supportDraw));
    if(combat&&face.combatBolt)list.push({...hit(face.combatBolt+boltBonus),bolt:true});
    return list;
  }
  function intrinsicCost(unit,face,cost){
    return face.previousHealCost&&unit.companion?.previousHeal>=face.previousHealCost?Math.max(0,cost-1):cost;
  }
  function targetMode(unit,face){
    return face.previousHealAll&&unit.companion?.previousHeal>=face.previousHealAll?'allAllies':face.target;
  }
  function warmUpDiscount(unit,face,cost){
    const attack=face.attack??face.effects.some(e=>e.type==='damage'&&(e.damageType??'attack')==='attack');
    return unit.characterId==='sirius'&&unit.companion?.warmUp>0&&attack&&cost>=2?1:0;
  }
  function initial(passive){
    if(!Object.hasOwn(abilities,passive))throw Error('루이의 검증 패시브를 선택하세요.');
    return {mode:'off',passive,awaiting:false};
  }
  function initialBorden(passive){
    if(!Object.hasOwn(bordenAbilities,passive))throw Error('보든의 검증 패시브를 선택하세요.');
    return {luck:passive==='practiced'?4:2,passive,last:null,draws:0};
  }
  function initialRisha(passive){
    if(!Object.hasOwn(rishaAbilities,passive))throw Error('리샤의 검증 패시브를 선택하세요.');
    return {tenacity:passive==='unbroken'?4:0,carry:0,passive,roundHeal:0,previousHeal:0,totalHeal:0};
  }
  root.Reboot04Frontline=Object.freeze({intrinsicCost,targetMode,warmUpDiscount,dispellable,reusableSlashes,cards,starter,abilities,effects,initial,bordenStarter,bordenAbilities,initialBorden,rishaStarter,rishaAbilities,initialRisha,siriusStarter,siriusAbilities,initialSirius,rubeliaStarter,rubeliaAbilities,initialRubelia,baekhaStarter,baekhaAbilities,initialBaekha});
})(globalThis);
