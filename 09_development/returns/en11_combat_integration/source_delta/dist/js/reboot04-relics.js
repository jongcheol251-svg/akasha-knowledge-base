(function(root){
  'use strict';
  const supported=new Set(['AG01','AG02','AG03','AG04','OP11','H01','N03','W03','L01','L02','L03','H02','H03','H04','N02','P18','P19','Q02','Q03','R01','R02','S16','W02','RI02','RI03','M01','W04','W01','Q04','M02','M03','M04','N04','Q01','P16','P20','P26','B01','B02','B03','BA02','BA03','C01','C03','C04','BA01','R03','RI01','SIR01','SIR02','SIR03','P22','P27','P01','P02','P03','P04','P05','P06','P07','P08','P10','P11','P12','P13','P23','P15','P17','P29','P30','P31','P32','S08','S09','S10','S15','OP01','OP04','OP07','OP08']);
  const definitions=()=>root.Reboot04RelicDefinitions;
  const find=(s,id)=>s.front.find(unit=>unit.id===id);
  const own=(o,k)=>Object.hasOwn(o,k);
  const openingKinds=['m02','m04','n04'];
  const simpleKinds=[...openingKinds,'m03','p13','p23','q01','h01','n03'];
  const classOwners={L01:['louis'],L02:['louis'],L03:['louis'],H01:['rubelia'],H02:['rubelia'],H03:['rubelia'],H04:['rubelia'],R01:['rubelia'],R02:['rubelia'],N02:['sirius','borden'],Q02:['risha'],Q03:['risha'],W02:['baekha'],N03:['sirius','borden'],W03:['baekha'],M01:['louis'],W01:['baekha'],W04:['baekha'],Q04:['risha'],M02:['louis'],M03:['louis'],M04:['louis'],N04:['borden','sirius'],Q01:['risha']};

  function eligible(item,s){
    const def=definitions()?.[item.id];
    if(!def||(!supported.has(def.code)&&!(s.en11&&def.code==="S17")))return false;
    if(/^S[0-9]/.test(def.code))return item.owner===null;
    if(def.code.startsWith('OP'))return s.rear.some(unit=>unit.id===item.owner)&&
      (def.code!=='OP11'||s.front.some(unit=>unit.id!==s.leaderId&&['louis','rubelia','borden','sirius','risha','baekha'].includes(unit.characterId)));
    const actor=find(s,item.owner);
    if(!actor)return false;
    if(classOwners[def.code]&&!classOwners[def.code].includes(actor.characterId))return false;
    if(['AG01','AG02','AG04'].includes(def.code)&&s.front.length<2)return false;
    if(def.code==='AG03'&&!s.rear.length)return false;
    if(/^B0[123]$/.test(def.code)&&actor.characterId!=='borden')return false;
    if(/^BA0[123]$/.test(def.code)&&actor.characterId!=='baekha')return false;
    if(def.code==='R03'&&actor.characterId!=='rubelia')return false;
    if(['RI01','RI02','RI03'].includes(def.code)&&actor.characterId!=='risha')return false;
    if(/^SIR0[123]$/.test(def.code)&&actor.characterId!=='sirius')return false;
    if(['C01','C03','C04'].includes(def.code)&&(!actor.powerId||actor.id!==s.leaderId))return false;
    return (def.code!=='P31'||s.front.length<=2)&&(def.code!=='P32'||s.front.length===1);
  }
  function init(s,grants){
    if(!Array.isArray(grants))throw Error('유물 편성이 올바르지 않습니다.');
    if(!grants.length)return;
    const seen=new Set();
    const items=grants.map(({id,owner},index)=>{
      if(!eligible({id,owner},s)||seen.has(id))throw Error('중복 또는 적격하지 않은 유물입니다.');
      seen.add(id);
      return {id,owner,order:index+1,uses:0,lastTurn:0};
    });
    s.canonRelics={items};
  }
  function valid(s){
    if(!validChoice(s))return false;
    if(!own(s,'canonRelics'))return true;
    const record=s.canonRelics;
    if(!record||Object.keys(record).join()!=='items'||!Array.isArray(record.items)||!record.items.length)return false;
    const seen=new Set();
    return record.items.every((item,index)=>{
      if(!item||Object.keys(item).filter(k=>!['dueEnemyTurn','duePartyTurn','distinct','discountTurn','offeredTurn','bookmark','progress','progressTurn','marked','tactic','triggerTurn','seen','seenTurn','firstType','completedTurn','teamPaid','roundPayout','lastDirect'].includes(k)).sort().join()!=='id,lastTurn,order,owner,uses'||
        typeof item.id!=='string'||!eligible(item,s)||seen.has(item.id)||item.order!==index+1||
        !Number.isSafeInteger(item.uses)||item.uses<0||!Number.isSafeInteger(item.lastTurn)||
        item.lastTurn<0||item.lastTurn>s.turn||(!item.uses)!==(!item.lastTurn))return false;
      seen.add(item.id);
      const code=definitions()[item.id].code;
      if(code==='P10'&&item.uses===1){
        if(!Number.isSafeInteger(item.dueEnemyTurn)||item.dueEnemyTurn<item.lastTurn||
          item.dueEnemyTurn>item.lastTurn+1||item.dueEnemyTurn<s.turn)return false;
      }else if(Object.hasOwn(item,'dueEnemyTurn'))return false;
      if(own(item,'duePartyTurn')&&(!['R03','P16','P20','P26','W01','C04'].includes(code)||item.duePartyTurn!==item.lastTurn+1||item.duePartyTurn<s.turn))return false;
      if(own(item,'discountTurn')&&(!['P22','AG03'].includes(code)||item.discountTurn!==s.turn||item.lastTurn!==s.turn))return false;
      if(own(item,'marked')&&(code!=='M04'||item.uses!==1||!ownsCard(find(s,item.owner),item.marked,s)))return false;
      if(own(item,'tactic')&&(code!=='N04'||item.uses!==1||!['breach','cover'].includes(item.tactic)))return false;
      if(own(item,'triggerTurn')&&(code!=='N04'||!item.tactic||!Number.isSafeInteger(item.triggerTurn)||item.triggerTurn<1||item.triggerTurn>s.turn))return false;
      if(own(item,'seen')){
        if(code!=='M01'||item.seenTurn!==s.turn||!Array.isArray(item.seen)||!item.seen.length||
          new Set(item.seen).size!==item.seen.length||item.seen.some(id=>typeof id!=='string'||
          !s.log.some(e=>e.at==='cardPlayed'&&e.definition===id&&e.owner===item.owner&&e.turn===s.turn&&!e.automatic)))return false;
      }else if(own(item,'seenTurn'))return false;
      if(own(item,'firstType')&&(code!=='W04'||!['attack','skill'].includes(item.firstType)||item.lastTurn===s.turn))return false;
      if(own(item,'completedTurn')&&(!['P18','W02'].includes(code)||item.completedTurn!==s.turn))return false;
      if(own(item,'roundPayout')&&(!['RI02','RI03'].includes(code)||!Number.isSafeInteger(item.roundPayout)||item.roundPayout<1||
        item.roundPayout>(code==='RI02'?3:5)))return false;
      if(own(item,'lastDirect')){
        const p=item.lastDirect;
        if(code!=='AG04'||!p||Object.keys(p).sort().join()!=='owner,paid'||
          !find(s,p.owner)||!Number.isSafeInteger(p.paid)||p.paid<0)return false;
      }
      if(own(item,'teamPaid')){
        const t=item.teamPaid;
        if(code!=='S16'||!t||Object.keys(t).sort().join()!=='actors,count,sum,turn'||t.turn!==s.turn||
          !Number.isSafeInteger(t.count)||t.count<1||t.count>s.front.length||
          !Number.isSafeInteger(t.sum)||t.sum<0||!Array.isArray(t.actors)||new Set(t.actors).size!==t.actors.length||
          !t.actors.every(id=>find(s,id)))return false;
      }
      if(own(item,'progress')){
        const max={P16:6,P20:9,P26:2,C04:find(s,item.owner).powerId==='prism'?8:9}[code];
        if(!max||!Number.isSafeInteger(item.progress)||item.progress<1||item.progress>max||
          (code==='P16'?own(item,'progressTurn'):item.progressTurn!==s.turn))return false;
      }else if(own(item,'progressTurn'))return false;
      if(own(item,'offeredTurn')&&(code!=='P23'||!Number.isSafeInteger(item.offeredTurn)||item.offeredTurn<1||item.offeredTurn>s.turn))return false;
      if(own(item,'bookmark')&&(code!=='P23'||!item.uses||typeof item.bookmark!=='string'||
        !/^[A-Za-z0-9_:-]{1,100}$/.test(item.bookmark)||item.lastTurn+1<s.turn))return false;
      if(own(item,'distinct')){
        const owner=find(s,item.owner);
        if(code!=='C03'||item.uses||!Array.isArray(item.distinct)||item.distinct.length<1||item.distinct.length>2||
          new Set(item.distinct).size!==item.distinct.length||
          !item.distinct.every(id=>root.RPG.SharedCards.rules.cards[id]?.powerId===owner.powerId))return false;
      }
      const max=code==='RI02'?3*s.turn:code==='RI03'?5*s.turn:code==='P19'?s.sequence:code==='OP01'?(s.rear.find(unit=>unit.id===item.owner)?.actions[0]?.limit??0)+(record.items.some(row=>definitions()[row.id]?.code==='OP11'&&row.owner===item.owner)?1:0):
        ['M01','P18','Q03','P03','P04','P08','P10','P20','P23','OP04'].includes(code)?2:['AG04','C04','H03','H04','R02','S16','RI02','RI03','L02','L03','W01','W03','W04','Q04','P01','P05','P11','P16','P17','P26','P32','B02','B03','BA02','BA03','R03','SIR02','SIR03','P22'].includes(code)?s.turn:1;
      return item.uses<=max&&
        (!item.uses||((code!=='P07'&&code!=='S08')||item.lastTurn===2))&&
        (!item.uses||code!=='S15'||item.lastTurn===3)&&
        (!item.uses||(!['M02','M03','M04','N04','P12','P15','P29','P30','P31','S09'].includes(code)||item.lastTurn===1));
    });
  }
  function ownsCard(unit,id,s){
    return typeof id==='string'&&/^[A-Za-z0-9_:-]{1,100}$/.test(id)&&
      (Object.values(unit.zones).some(zone=>zone.some(card=>card.id===id&&!card.generated))||
       s.log.some(event=>event.at==='cardPlayed'&&event.card===id&&event.owner===unit.id));
  }
  const optionSet=s=>s.front.filter(unit=>unit.hp>0).map(unit=>unit.id);
  function simpleOptions(s,item,kind){
    const owner=find(s,item.owner);
    if(!owner?.hp)return [];
    if(kind==='m03')return owner.zones.hand.filter(card=>{
      const face=root.Reboot04Battle.pileCardInfo({battle:s},owner,card).face;
      return !face.keywords?.includes('volatile')&&!face.keywords?.includes('retain');
    }).map(card=>card.id);
    if(kind==='h01')return optionSet(s);
    if(kind==='n03')return owner.zones.hand.map(card=>card.id);
    if(kind==='n04')return ['breach','cover'];
    if(kind==='q01')return Object.keys(owner.statuses).filter(key=>root.RPG.BattleCommon.statuses[key]?.polarity==='harmful');
    if(kind==='m02'||kind==='m04')return owner.zones.draw.filter(card=>{
      const info=root.Reboot04Battle.pileCardInfo({battle:s},owner,card);
      return !card.generated&&!root.Reboot04Battle.isDisruption(card.definitionId)&&
        (kind==='m02'?info.rarity==='common':info.face.cost>0);
    }).map(card=>card.id).sort();
    if(kind==='p13')return owner.zones.draw.length||owner.zones.discard.length||owner.zones.hand.length?
      owner.zones.hand.map(card=>card.id):[];
    const discarded=new Set(s.log.filter(event=>event.turn===s.turn&&event.at==='cardDiscarded'&&
      event.reason==='turn-end'&&event.target===owner.id).map(event=>event.card));
    return owner.zones.discard.filter(card=>discarded.has(card.id)).map(card=>card.id);
  }
  function choice(s){
    const row=s.relicChoice;
    if(!row)return null;
    if(row.kind){
      const item=s.canonRelics.items.find(item=>item.id===row.relic);
      const options=simpleOptions(s,item,row.kind);
      return {kind:row.kind,stage:'card',event:row.event,options:[...options,...(row.kind==='m03'?['confirm','skip']:['skip'])]};
    }
    const living=optionSet(s);
    const options=row.stage==='mode'?['single',...(living.length>=2?['split']:[])]:
      living.filter(id=>id!==row.first);
    return {kind:'s15',stage:row.stage,event:row.event,options:[...options,'skip']};
  }
  function validEndSnapshot(s,before){
    const units=[...s.front,...s.enemies];
    return Array.isArray(before)&&before.length===units.length&&before.every((entry,i)=>
      Array.isArray(entry)&&entry.length===2&&entry[0]===units[i].id&&Array.isArray(entry[1])&&entry[1].length<=64&&
      new Set(entry[1].map(pair=>pair?.[0])).size===entry[1].length&&entry[1].every(pair=>
        Array.isArray(pair)&&pair.length===2&&typeof pair[0]==='string'&&/^[A-Za-z0-9_]{1,64}$/.test(pair[0])&&
        Number.isSafeInteger(pair[1])&&pair[1]>0&&pair[1]<=s.sequence&&
        s.log.some(event=>event.id===pair[1]&&event.at==='statusApplied'&&event.target===entry[0]&&event.status===pair[0])));
  }
  function validChoice(s){
    if(!own(s,'relicChoice'))return true;
    const row=s.relicChoice;
    if(row?.kind){
      const code=row.kind.toUpperCase();
      const item=s.canonRelics?.items?.find(item=>item.id===row.relic&&definitions()[item.id]?.code===code);
      const keys=Object.keys(row).sort().join();
      const snapshot=row.kind==='m03'&&validEndSnapshot(s,row.before);
      return simpleKinds.includes(row.kind)&&(row.kind==='m03'?keys==='before,event,kind,relic'&&snapshot:keys==='event,kind,relic')&&
        item&&s.phase==='party'&&!s.result&&(row.kind==='p23'?item.offeredTurn===s.turn&&item.uses<2:
          !item.uses&&(['q01','h01','n03'].includes(row.kind)||s.turn===1))&&
        simpleOptions(s,item,row.kind).length>0&&s.log.some(e=>e.id===row.event&&e.at==='relicTriggered'&&e.relic===row.relic&&e.relicStage==='choice');
    }
    const item=s.canonRelics?.items?.find(item=>definitions()[item.id]?.code==='S15');
    if(!row||Object.keys(row).sort().join()!=='empathy,event,first,mode,stage'||s.phase!=='party'||s.turn!==3||
      s.result||!item||item.uses!==1||item.lastTurn!==3||typeof row.empathy!=='boolean'||
      !Number.isSafeInteger(row.event)||!s.log.some(event=>event.id===row.event&&event.at==='relicTriggered'&&
        event.relic===item.id&&event.relicStage==='reserve'))return false;
    const n=optionSet(s).length;
    if(n<1)return false;
    if(row.stage==='mode')return row.mode===null&&row.first===null;
    if(row.stage==='target')return (row.mode==='single'||row.mode==='split'&&n>=2)&&row.first===null;
    return row.stage==='second'&&row.mode==='split'&&n>=2&&optionSet(s).includes(row.first);
  }
  function costBeforeTactics(s,unit,cost,card,face){
    if(card&&s.canonRelics?.items.some(row=>row.owner===unit.id&&row.marked===card.id))cost=Math.max(0,cost-1);
    if(face)cost=root.Reboot04Frontline?.intrinsicCost(unit,face,cost)??cost;
    const item=s.canonRelics?.items.find(row=>row.owner===unit.id&&definitions()[row.id].code==='P27');
    if(!item)return cost;
    const prior=s.log.filter(event=>event.at==='cardPlayed'&&event.owner===unit.id&&event.turn===s.turn&&!event.automatic);
    return prior.length===2?cost+1:cost;
  }
  function discountPlan(s,unit,card,cost,face){
    const applied=[],items=s.canonRelics?.items.filter(row=>row.owner===unit.id)??[];
    const kind=(face.attack??face.effects.some(effect=>effect.type==='damage'&&(effect.damageType??'attack')==='attack'))?'attack':'skill';
    function apply(item,amount){
      if(!item||cost<amount)return;
      cost-=amount;applied.push({id:item.id,amount});
    }
    for(const item of items){
      const code=definitions()[item.id].code;
      if(code==='AG03'&&item.discountTurn===s.turn||
        code==='M01'&&item.uses<2&&item.seen?.includes(card.definitionId)||
        code==='W04'&&item.firstType&&item.firstType!==kind&&!root.Reboot04Battle.isDisruption(card.definitionId))apply(item,1);
    }
    apply(items.find(row=>definitions()[row.id].code==='Q04'&&row.lastTurn!==s.turn),2);
    if(card.version==='base')apply(items.find(row=>definitions()[row.id].code==='P22'&&row.discountTurn===s.turn),1);
    return {cost,applied};
  }
  const costAfterTactics=(s,unit,card,cost,face)=>discountPlan(s,unit,card,cost,face).cost;
  function w03Available(s,unit,face,cost){
    return cost>0&&face.attack!==false&&face.effects.some(e=>e.type==='damage'&&(e.damageType??'attack')==='attack')&&
      !!s.canonRelics?.items.some(row=>row.owner===unit.id&&definitions()[row.id].code==='W03'&&row.lastTurn!==s.turn);
  }
  function borrowAvailable(s,id){
    return !!s.canonRelics?.items.some(row=>row.owner===id&&definitions()[row.id].code==='OP11'&&!row.uses);
  }
  function create(session,api){
    const items=session.canonRelics?.items;
    if(!items)return null;
    const {alive,active,emit,changeBlock,changeEnergy,putStatus,draw,Common,charge,drain,generate,powerOpening,deployOpening,discardCard,expire,heal,boltAttack}=api;
    const assists=new Set();
    const available=(unit,key)=>items.find(item=>item.owner===unit.id&&code(item)===key&&!item.uses);
    const firstThisTurn=(unit,key)=>items.find(item=>item.owner===unit.id&&code(item)===key&&item.lastTurn!==session.turn);
    const code=item=>definitions()[item.id].code;
    function run(item,targets,context,effect,stage='apply'){
      if(!targets.length||!active())return;
      const source={source:item.owner,owner:item.owner,origin:'relic:'+item.id,
        parent:context.parent??null,target:null};
      item.uses++;item.lastTurn=session.turn;
      source.parent=emit('relicTriggered',source,targets[0],{relic:item.id,relicOwner:item.owner,amount:1,relicStage:stage});
      for(const target of targets){
        charge();
        effect(target,{...source,target:target.id});
        if(!active())return;
      }
    }
    function offer(kind,before,cardContext){
      if(!active()||session.relicChoice)return false;
      const item=items.find(row=>code(row)===kind.toUpperCase());
      if(!item||(kind==='p23'?item.uses>=2||item.offeredTurn===session.turn:
        item.uses||!['q01','h01','n03'].includes(kind)&&session.turn!==1||
        ['p13','q01'].includes(kind)&&session.front.some(unit=>unit.companion?.awaiting))||!simpleOptions(session,item,kind).length)return false;
      if(kind==='p23')item.offeredTurn=session.turn;
      const origin={source:item.owner,owner:item.owner,origin:'relic:'+item.id,parent:cardContext?.parent};
      const event=emit('relicTriggered',origin,find(session,item.owner),{relic:item.id,relicOwner:item.owner,amount:0,relicStage:'choice'});
      session.relicChoice={kind,event,relic:item.id,...(kind==='m03'?{before}: {})};
      return true;
    }
    function moveToTop(unit,from,id,context){
      const source=unit.zones[from],index=source.findIndex(card=>card.id===id);
      if(index<0||!alive(unit)||!active())return;
      charge();
      const [card]=source.splice(index,1);
      unit.zones.draw.push(card);
      emit('cardMoved',context,unit,{card:card.id,definition:card.definitionId,zone:'draw'});
    }
    function offerOpening(){
      for(const item of items){
        const kind=code(item).toLowerCase();
        if(openingKinds.includes(kind)&&offer(kind))return true;
      }
      return false;
    }
    function moveBookmark(unit,context){
      const item=items.find(row=>row.owner===unit.id&&code(row)==='P23'&&row.bookmark);
      if(!item)return;
      const id=item.bookmark;
      delete item.bookmark;
      moveToTop(unit,'discard',id,{...context,source:unit.id,owner:unit.id,origin:'relic:'+item.id});
    }
    function chooseSimple(option,selectedIds){
      const row=session.relicChoice,item=items.find(item=>item.id===row.relic),unit=find(session,item.owner);
      const options=simpleOptions(session,item,row.kind);
      if(row.kind==='m03'){
        const selected=option==='skip'&&selectedIds===undefined?[]:option==='confirm'&&Array.isArray(selectedIds)?selectedIds:null;
        if(!selected||new Set(selected).size!==selected.length||!selected.every(id=>options.includes(id)))
          throw Error('유지할 카드를 다시 선택하세요.');
        delete session.relicChoice;
        charge();
        if(selected.length)run(item,[unit],{parent:row.event},()=>{},'apply');
        else {item.uses++;item.lastTurn=session.turn;}
        drain();
        return {kind:row.kind,retained:selected,before:row.before};
      }
      const selected=option==='skip'?null:options.includes(option)?option:undefined;
      if(selected===undefined)throw Error('현재 선택할 수 없는 카드입니다.');
      delete session.relicChoice;
      charge();
      const context={source:unit.id,owner:unit.id,parent:row.event,origin:'relic:'+item.id};
      if(row.kind==='p13'){
        if(!selected){item.uses++;item.lastTurn=session.turn;}
        else run(item,[unit],context,(target,ctx)=>{
          discardCard(target,selected,ctx);drain();
          if(alive(target)&&active())draw(target,1,ctx);
        });
      }else if(row.kind==='p23'){
        if(selected)run(item,[unit],context,()=>{item.bookmark=selected;},'reserve');
      }else if(!selected){item.uses++;item.lastTurn=session.turn;}
      else run(item,[unit],context,(target,ctx)=>{
        if(row.kind==='m02')moveToTop(target,'draw',selected,ctx);
        if(row.kind==='m04')item.marked=selected;
        if(row.kind==='n04')item.tactic=selected;
        if(row.kind==='h01')status(find(session,selected),'regeneration',2,ctx);
        if(row.kind==='n03'){
          const discarded=discardCard(target,selected,ctx);drain();
          if(discarded&&alive(target)&&active())changeEnergy(target,1,ctx);
        }
        if(row.kind==='q01')expire(target,selected,ctx,'cleanse');
      });
      drain();
      return {kind:row.kind};
    }
    function clock(empathy){
      if(session.turn!==3||!active()||!optionSet(session).length)return false;
      const item=items.find(row=>code(row)==='S15'&&!row.uses);
      if(!item)return false;
      item.uses=1;
      item.lastTurn=session.turn;
      const event=emit('relicTriggered',{source:null,owner:null,origin:'relic:'+item.id},null,
        {relic:item.id,relicOwner:null,amount:0,relicStage:'reserve'});
      session.relicChoice={stage:'mode',mode:null,first:null,event,empathy};
      return true;
    }
    function chooseClock(option){
      const request=choice(session);
      if(!request?.options.includes(option))throw Error('현재 유물 선택의 유효한 응답이 필요합니다.');
      const row=session.relicChoice;
      charge();
      if(option!=='skip'&&row.stage==='mode'){
        row.mode=option;
        row.stage='target';
        return null;
      }
      if(option!=='skip'&&row.stage==='target'&&row.mode==='split'){
        row.first=option;
        row.stage='second';
        return null;
      }
      delete session.relicChoice;
      if(option!=='skip'){
        const item=items.find(item=>code(item)==='S15');
        const receivers=row.first?[row.first,option]:[option];
        if(new Set(receivers).size!==receivers.length||!receivers.every(id=>alive(find(session,id))))
          throw Error('현재 선택할 수 없는 에이전트입니다.');
        const context={source:null,owner:null,origin:'relic:'+item.id,parent:row.event};
        const amount=row.mode==='split'?1:2;
        for(const id of receivers){
          charge();
          changeEnergy(find(session,id),amount,{...context,target:id});
        }
        drain();
      }
      return {empathy:row.empathy};
    }
    const block=(unit,amount,ctx)=>changeBlock(unit,Common.block(amount,unit,false),ctx);
    const status=(unit,key,amount,ctx)=>putStatus(unit,{key},amount,ctx);
    function afterBasicDraw(context){
      for(const item of items){
        if(item.uses!==1||item.lastTurn+1!==session.turn)continue;
        if(code(item)==='OP04')run(item,session.front.filter(alive),context,(unit,ctx)=>draw(unit,1,ctx),'payout');
        if(code(item)==='P03'){
          const unit=find(session,item.owner);
          if(alive(unit))run(item,[unit],context,(target,ctx)=>draw(target,2,ctx),'payout');
          else {item.uses++;item.lastTurn=session.turn;}
        }
        drain();
      }
    }
    function partyClosed(){
      for(const item of items){
        delete item.discountTurn;
        delete item.seen;delete item.seenTurn;delete item.firstType;delete item.completedTurn;delete item.lastDirect;
        if(code(item)==='W01'&&item.duePartyTurn===session.turn)delete item.duePartyTurn;
        if(code(item)==='P26'){delete item.progress;delete item.progressTurn;}
      }
    }
    function payDiscount(unit,context,applied){
      for(const {id,amount} of applied){
        const item=items.find(row=>row.id===id);
        if(['M01','W04','Q04'].includes(code(item))){item.uses++;item.lastTurn=session.turn;delete item.firstType;}
        delete item.discountTurn;
        charge();
        emit('relicTriggered',{...context,source:unit.id,owner:unit.id,origin:'relic:'+id},unit,
          {relic:id,relicOwner:unit.id,amount,relicStage:'discount'});
      }
    }
    function drawExtra(unit){
      const alloy=items.some(row=>code(row)==='P27'&&row.owner===unit.id)?2:0;
      const marked=session.turn===1&&items.some(row=>row.owner===unit.id&&row.marked)?1:0;
      return alloy-marked;
    }
    function beginTurn(){
      for(const item of items)delete item.roundPayout;
      const shared=items.find(row=>code(row)==='S16');
      if(shared)shared.teamPaid={count:optionSet(session).length,sum:0,actors:[],turn:session.turn};
    }
    function startTurn(context){
      for(const item of items){
        const unit=find(session,item.owner);
        const name=code(item), turn=session.turn;
        if(name==='S08'&&turn===2&&!item.uses){
          run(item,session.front.filter(alive),context,(target,ctx)=>block(target,3,ctx));
        }
        if(!alive(unit))continue;
        if(name==='H04'){
          const phase=(turn-1)%3;
          const foe=phase===1?session.enemies.filter(alive).reduce((best,u)=>!best||u.hp>best.hp?u:best,null):null;
          if(phase===0)run(item,[unit],context,(u,ctx)=>status(u,'regeneration',2,ctx));
          if(phase===1&&foe)run(item,[foe],context,(u,ctx)=>status(u,'weak',1,ctx));
          if(phase===2)run(item,[unit],context,(u,ctx)=>block(u,6,ctx));
          drain();
        }
        if(name==='P08'&&item.uses===1&&item.lastTurn+1===turn){
          run(item,[unit],context,(target,ctx)=>block(target,6,ctx),'payout');
          drain();
        }
        const others=items.filter(row=>row.owner===item.owner&&row!==item).length;
        if(name==='P07'&&turn===2&&!item.uses)
          run(item,[unit],context,(target,ctx)=>changeEnergy(target,1,ctx));
        if(name==='P29'&&turn===1&&others&&!item.uses)
          run(item,[unit],context,(target,ctx)=>block(target,Math.min(10,2*others),ctx));
        if(name==='P30'&&turn===1&&others<2&&!item.uses)
          run(item,[unit],context,(target,ctx)=>{
            status(target,'strength',2-others,ctx);
            status(target,'dexterity',2-others,ctx);
          });
        if(name==='P15'&&turn===1&&!item.uses)
          run(item,[unit],context,(target,ctx)=>status(target,'immunity',1,ctx));
        if(name==='P31'&&turn===1&&!item.uses)
          run(item,[unit],context,(target,ctx)=>block(target,session.front.length===1?10:5,ctx));
        if(name==='P12'&&turn===1&&!item.uses&&openingLow.has(unit.id))
          run(item,[unit],context,(target,ctx)=>{
            block(target,5,ctx);
            status(target,'protection',1,ctx);
          });
      }
    }
    function harmfulApplied(unit,context){
      if(!alive(unit))return;
      const item=items.find(row=>row.owner===unit.id&&code(row)==='P08'&&!row.uses);
      if(item)run(item,[unit],context,()=>{},'reserve');
    }
    function reshuffled(unit,context){
      if(!alive(unit))return;
      const item=items.find(row=>row.owner===unit.id&&code(row)==='P10'&&!row.uses);
      if(item)run(item,[unit],context,()=>{
        item.dueEnemyTurn=session.turn+(session.phase==='enemy'?1:0);
      },'reserve');
    }
    function enemyStart(context){
      for(const item of items){
        if(code(item)!=='P10'||item.uses!==1||item.dueEnemyTurn!==session.turn)continue;
        const unit=find(session,item.owner);
        delete item.dueEnemyTurn;
        if(alive(unit)&&active())run(item,[unit],context,(target,ctx)=>status(target,'protection',1,ctx),'payout');
        else{item.uses++;item.lastTurn=session.turn;}
        drain();
      }
      if(session.turn!==1)return;
      const item=items.find(row=>code(row)==='S09'&&!row.uses);
      if(!item)return;
      const target=session.enemies.filter(alive).reduce((best,unit)=>!best||unit.hp>best.hp?unit:best,null);
      if(target)run(item,[target],context,(unit,ctx)=>status(unit,'weak',1,ctx));
    }
    function weakest(){
      return session.front.filter(alive).reduce((best,unit)=>
        !best||BigInt(unit.hp)*BigInt(best.maxHp)<BigInt(best.hp)*BigInt(unit.maxHp)?unit:best,null);
    }
    const openingLow=new Set();
    function snapshot(){
      for(const unit of session.front)if(alive(unit)&&unit.hp*2<=unit.maxHp)openingLow.add(unit.id);
    }
    function opening(context,flush){
      for(const item of items){
        const name=code(item);
        if(name==='BA01'){
          const unit=find(session,item.owner);
          if(alive(unit)&&unit.companion?.slots.includes(null))run(item,[unit],context,deployOpening);
          flush();continue;
        }
        if(name==='C01'){
          const unit=find(session,item.owner);
          if(alive(unit)&&unit.powerId!=='gravity')run(item,[unit],context,powerOpening);
          flush();
          continue;
        }
        if(name!=='OP07'&&name!=='OP08')continue;
        run(item,session.enemies.filter(alive),context,
          (target,ctx)=>status(target,name==='OP07'?'weak':'vulnerable',1,ctx));
        flush();
      }
    }
    function useBorrow(operator,context,selected){
      const item=available(operator,'OP11');
      if(item&&selected)run(item,[operator],context,()=>{},'borrow');
      else if(item){item.uses++;item.lastTurn=session.turn;}
    }
    function supportedBy(operator,context){
      const receiver=items.find(row=>code(row)==='AG03');
      if(receiver&&!receiver.uses){
        const unit=find(session,receiver.owner);
        if(alive(unit)&&active())run(receiver,[unit],context,()=>{receiver.discountTurn=session.turn;},'reserve');
        else {receiver.uses++;receiver.lastTurn=session.turn;}
      }
      for(const item of items.filter(row=>row.owner===operator.id)){
        if(code(item)==='OP04'&&!item.uses)run(item,[operator],context,()=>{},'reserve');
        if(code(item)==='OP01'){
          const target=weakest();
          if(target)run(item,[target],context,(unit,ctx)=>block(unit,4,ctx));
        }
        drain();
      }
    }
    function spiritCompleted(unit,context){
      const item=firstThisTurn(unit,'R03');
      if(item)run(item,[unit],context,()=>{item.duePartyTurn=session.turn+1;},'reserve');
    }
    function rishaProtection(target,context){
      const owner=find(session,context.source);
      if(!alive(owner)||!alive(target)||target.row!=='front'||target===owner||!active()||
        !(context.fromCard&&context.origin.startsWith('card:')||context.rishaProtection))return;
      const item=items.find(row=>row.owner===owner.id&&code(row)==='RI02'&&(row.roundPayout??0)<3);
      if(item)run(item,[owner],context,(unit,ctx)=>{
        item.roundPayout=(item.roundPayout??0)+1;
        status(unit,'regeneration',1,ctx);
      });
    }
    function rishaConsumed(owner,spent,context){
      if(!spent||!alive(owner)||!active())return;
      const item=items.find(row=>row.owner===owner.id&&code(row)==='RI03');
      const amount=item&&Math.min(spent,5-(item.roundPayout??0),owner.maxHp-owner.hp);
      if(amount>0)run(item,[owner],context,(unit,ctx)=>{
        const before=unit.hp;heal(unit,amount,ctx);
        item.roundPayout=(item.roundPayout??0)+unit.hp-before;
      });
    }
    function receivedProtection(unit,context){
      const item=available(unit,'RI01');
      if(item&&alive(unit))run(item,[unit],context,(target,ctx)=>{
        target.companion.tenacity+=2;
        emit('counterChanged',ctx,target,{key:'tenacity',amount:2});
      });
    }
    function generated(unit,card,definition,effect,zone,context){
      if(!alive(unit)||!definition?.tags?.includes('disruption')||!['hand','draw','discard'].includes(zone))return;
      const initial=available(unit,'SIR01');
      if(initial)run(initial,[unit],context,(target,ctx)=>block(target,4,ctx));
      const clone=context.fromCard&&context.source===unit.id&&context.origin.startsWith('card:')&&firstThisTurn(unit,'SIR03');
      if(clone)run(clone,[unit],context,(target,ctx)=>generate(target,{...effect,definitionId:card.definitionId,version:card.version},1,ctx));
    }
    function disruptionExhausted(unit,context){
      const item=firstThisTurn(unit,'SIR02');
      if(!item||!alive(unit))return;
      const target=session.enemies.filter(alive).reduce((best,candidate)=>!best||candidate.hp>best.hp?candidate:best,null);
      if(target)run(item,[target],context,(enemy,ctx)=>status(enemy,'burn',2,ctx));
    }
    function energyBase(unit,maximum){
      return items.some(row=>row.owner===unit.id&&code(row)==='Q04')?Math.max(0,maximum-1):maximum;
    }
    function recoveredEnergy(unit,context){
      for(const reserved of items.filter(row=>row.owner===unit.id&&row.duePartyTurn===session.turn&&code(row)!=='W01')){
        delete reserved.duePartyTurn;
        const from={source:unit.id,owner:unit.id,origin:'relic:'+reserved.id,parent:context.parent};
        from.parent=emit('relicTriggered',from,unit,{relic:reserved.id,relicOwner:unit.id,amount:1,relicStage:'payout'});
        charge();
        if(code(reserved)==='P20')status(unit,'dexterity',1,from);
        else changeEnergy(unit,1,from);
        if(code(reserved)==='P26'&&active())draw(unit,1,from);
      }
      const item=items.find(row=>row.owner===unit.id&&code(row)==='P32');
      if(item&&alive(unit)&&item.lastTurn!==session.turn)
        run(item,[unit],context,(target,ctx)=>changeEnergy(target,1,ctx));
    }
    function bindBonus(unit,target,context){
      const item=available(unit,'C01');
      if(!item||unit.powerId!=='gravity'||!active())return 0;
      run(item,[target],context,()=>{});
      return 1;
    }
    function boltBonus(unit,target,amount,context,effect){
      if(!effect.bolt||!alive(unit)||!alive(target)||amount<=0||!active())return 0;
      const item=available(unit,'L01');
      if(!item)return 0;
      run(item,[target],context,()=>{});
      return 4;
    }
    function chargeComplete(unit,prior,mode,context){
      for(const item of items.filter(row=>row.owner===unit.id&&row.lastTurn!==session.turn)){
        if(code(item)==='L02'&&['combat','support'].includes(prior)&&['combat','support'].includes(mode)&&prior!==mode)
          run(item,[unit],context,(u,ctx)=>draw(u,1,ctx));
        if(code(item)==='L03')run(item,[unit],context,(u,ctx)=>{
          if(mode==='support'||mode==='both')block(u,4,ctx);
          if(active()&&(mode==='combat'||mode==='both'))boltAttack(u,4,ctx);
        });
        drain();
      }
    }
    function enhanceStatus(unit,key,context){
      if(!context.fromCard||!context.origin.startsWith('card:'))return 0;
      const owner=find(session,context.source);
      if(!alive(owner)||!active())return 0;
      const item=['weak','vulnerable','exposed'].includes(key)?available(owner,'H02'):
        owner===unit&&['strength','dexterity'].includes(key)?available(owner,'Q02'):null;
      if(!item)return 0;
      run(item,[unit],context,()=>{});
      return 1;
    }
    function cardProtection(target,context){
      if(!context.fromCard||!context.origin.startsWith('card:')||!alive(target)||target.row!=='front')return;
      const owner=find(session,context.source);
      const item=alive(owner)&&firstThisTurn(owner,'H03');
      if(item)run(item,[target],context,(u,ctx)=>status(u,'protection',1,ctx));
    }
    function spiritEffects(owner,target,key,context,after){
      if(!alive(owner)||!alive(target)||!active())return;
      const item=after?target.hp*2<=target.maxHp&&firstThisTurn(owner,'R02'):key==='pebbles'&&available(owner,'R01');
      if(item)run(item,[target],context,(u,ctx)=>after?heal(u,3,ctx):block(u,3,ctx));
    }
    function commitW03(unit,face,cost,option,context){
      if(!w03Available(session,unit,face,cost))return;
      const item=firstThisTurn(unit,'W03');
      if(unit.block>=4&&option==='spend'){
        run(item,[unit],context,(owner,ctx)=>changeBlock(owner,-4,ctx),'spend');
        context.w03={id:item.id,used:false};
      }else {item.uses++;item.lastTurn=session.turn;}
    }
    function tacticalStrike(unit,target,amount,context,effect){
      if(!context.directAttackCard||!context.fromCard||context.replica||!context.origin.startsWith('card:')||
        !alive(unit)||!alive(target)||target.side!=='enemy'||amount<=0||!active())return 0;
      let bonus=0;
      const wedge=target.block>0&&!effect.pierce&&available(unit,'N02');
      if(wedge){run(wedge,[target],context,()=>{});bonus+=3;}
      if(context.w03&&!context.w03.used){
        context.w03.used=true;charge();bonus+=6;
        emit('relicTriggered',{...context,source:unit.id,owner:unit.id,origin:'relic:'+context.w03.id},target,
          {relic:context.w03.id,relicOwner:unit.id,amount:6,relicStage:'strike'});
      }
      for(const item of items.filter(row=>row.owner===unit.id)){
        if(!context.paidCost)continue;
        if(item.tactic==='breach'&&item.triggerTurn!==session.turn){enactTactic(item,unit,target,context);bonus+=3;}
        if(code(item)==='W01'&&item.duePartyTurn===session.turn){
          delete item.duePartyTurn;
          charge();bonus+=3;
          emit('relicTriggered',{...context,source:unit.id,owner:unit.id,origin:'relic:'+item.id},target,
            {relic:item.id,relicOwner:unit.id,amount:3,relicStage:'payout'});
        }
      }
      return bonus;
    }
    function enactTactic(item,unit,target,context){
      charge();item.triggerTurn=session.turn;
      const from={...context,source:unit.id,owner:unit.id,origin:'relic:'+item.id};
      from.parent=emit('relicTriggered',from,target,{relic:item.id,relicOwner:unit.id,amount:1,relicStage:'apply'});
      return from;
    }
    function followup(unit,target,amount,context){
      if(!alive(unit)||target.side!=='enemy'||amount<=0||!context.directAttackCard||!active())return 0;
      const item=available(unit,'AG01');
      if(!item)return 0;
      if(!session.log.some(event=>event.at==='hpLost'&&event.turn===session.turn&&event.target===target.id&&
          event.source!==unit.id&&event.cardAttack===true&&event.damageType==='attack'&&find(session,event.source)))return 0;
      run(item,[target],context,()=>{});
      return 4;
    }
    function assisted(target,context){
      const actor=find(session,context.source);
      if(alive(actor)&&alive(target)&&target.row==='front'&&target!==actor&&context.fromCard&&context.card&&
          context.origin.startsWith('card:')&&available(actor,'AG02'))assists.add(context.card);
    }
    function luckBoost(unit,reserve,context){
      const item=!reserve&&firstThisTurn(unit,'B03');
      if(!item)return false;
      run(item,[unit],context,()=>{});
      return true;
    }
    function failedLuck(unit,context){
      const item=available(unit,'B01');
      if(item)run(item,[unit],context,target=>{
        const prior=target.companion.luck;
        target.companion.luck=Math.min(4,prior+1);
        if(prior!==target.companion.luck)emit('counterChanged',context,target,{key:'luck',amount:1});
      });
    }
    function slashExhausted(unit,card,context){
      if(!alive(unit)||context.automatic||context.card!==card.id||card.definitionId!=='frontline-baekha-slash')return;
      const item=firstThisTurn(unit,'BA03');
      if(item)run(item,[unit],context,(target,ctx)=>generate(target,{definitionId:card.definitionId,zone:'draw'},1,ctx));
    }
    function trackCardHit(source,target,total,hp,context){
      if(!context.directAttackCard||!context.attackTrace||target.side!=='enemy')return;
      if(hp>0)context.attackTrace.hp=true;
      if(total>0)context.attackTrace.targets.set(target.id,(context.attackTrace.targets.get(target.id)??0)+1);
    }
    function completed(unit,skill,attack,cost,context,details){
      if(!alive(unit))return;
      if(!context.automatic&&active()){
        for(const item of items.filter(row=>code(row)==='AG04')){
          const prior=item.lastDirect;
          item.lastDirect={owner:unit.id,paid:cost};
          if(item.owner===unit.id&&item.lastTurn!==session.turn&&cost>0&&prior?.paid>0&&
            prior.owner!==unit.id&&alive(find(session,prior.owner)))
            run(item,[unit],context,(target,ctx)=>changeEnergy(target,1,ctx));
        }
        const known=items.find(row=>row.owner===unit.id&&code(row)==='M01'&&row.uses<2);
        if(known){
          known.seenTurn=session.turn;
          const seen=known.seen??=[];
          if(!seen.includes(details.definitionId))seen.push(details.definitionId);
        }
        const circle=cost>0&&(attack||skill)&&firstThisTurn(unit,'W04');
        if(circle&&!circle.firstType)circle.firstType=attack?'attack':'skill';
      }
      if(!context.automatic&&cost>0&&active()){
        const meter=items.find(row=>row.owner===unit.id&&code(row)==='P16');
        if(meter){
          meter.progress=Math.min(6,(meter.progress??0)+cost);
          if(meter.progress===6&&meter.lastTurn!==session.turn){
            delete meter.progress;
            run(meter,[unit],context,()=>{meter.duePartyTurn=session.turn+1;},'reserve');
          }
        }
        const pulse=(skill||attack)&&firstThisTurn(unit,'P26');
        if(pulse){
          const kind=attack?1:2;
          if(pulse.progress&&pulse.progress!==kind){
            delete pulse.progress;delete pulse.progressTurn;
            run(pulse,[unit],context,()=>{pulse.duePartyTurn=session.turn+1;},'reserve');
          }else {pulse.progress=kind;pulse.progressTurn=session.turn;}
        }
      }
      if(!context.automatic&&details.momentumSpent>=3)reserveWave(unit,'strength',3,3,context);
      const cover=!context.automatic&&cost>0&&skill&&items.find(row=>row.owner===unit.id&&row.tactic==='cover'&&row.triggerTurn!==session.turn);
      if(cover)block(unit,4,enactTactic(cover,unit,unit,context));
      if(!context.automatic&&active()){
        const strike=attack&&context.attackTrace?.hp&&items.find(row=>row.owner===unit.id&&code(row)==='P18'&&row.uses<2&&row.lastTurn!==session.turn);
        if(strike){
          if(strike.completedTurn===session.turn)run(strike,[unit],context,(u,ctx)=>status(u,'strength',1,ctx));
          else strike.completedTurn=session.turn;
        }
        const bursts=attack&&items.find(row=>row.owner===unit.id&&code(row)==='P19');
        if(bursts)for(const [id,count] of context.attackTrace?.targets??[]){
          const target=session.enemies.find(u=>u.id===id);
          if(count>=3&&alive(target))run(bursts,[target],context,(u,ctx)=>status(u,'vulnerable',1,ctx));
        }
        const empty=cost>0&&context.spentAll&&items.find(row=>row.owner===unit.id&&code(row)==='Q03'&&row.uses<2&&row.lastTurn!==session.turn);
        if(empty)run(empty,[unit],context,(u,ctx)=>status(u,'protection',1,ctx));
        const alternating=cost>0&&available(unit,'W02');
        if(alternating){
          if(attack)alternating.completedTurn=session.turn;
          if(skill&&alternating.completedTurn===session.turn)run(alternating,[unit],context,(u,ctx)=>status(u,'dexterity',1,ctx));
        }
        const shared=cost>0&&items.find(row=>code(row)==='S16'&&row.lastTurn!==session.turn);
        if(shared?.teamPaid){
          const p=shared.teamPaid;
          p.sum=Math.min(Number.MAX_SAFE_INTEGER,p.sum+cost);
          if(!p.actors.includes(unit.id))p.actors.push(unit.id);
          if(p.sum>=2*p.count&&p.actors.length>=Math.min(2,p.count))
            run(shared,session.front.filter(u=>alive(u)&&p.actors.includes(u.id)),context,(u,ctx)=>draw(u,1,ctx));
        }
      }
      const upgrade=!context.automatic&&details.version==='upgraded'&&firstThisTurn(unit,'P22');
      if(upgrade)run(upgrade,[unit],context,()=>{upgrade.discountTurn=session.turn;},'reserve');
      const assist=available(unit,'AG02');
      if(assists.delete(context.card)&&assist)run(assist,[unit],context,(target,ctx)=>block(target,4,ctx));
      const broadcaster=details.reserve&&details.luckOutcome==='success'&&firstThisTurn(unit,'B02');
      if(broadcaster)run(broadcaster,[unit],context,(target,ctx)=>block(target,5,ctx));
      const badge=details.guard&&firstThisTurn(unit,'BA02');
      if(badge&&alive(details.target))run(badge,[details.target],context,(target,ctx)=>status(target,'protection',1,ctx));
      const index=details.powerId&&details.powerId===unit.powerId&&available(unit,'C03');
      if(index){
        const distinct=index.distinct??=[];
        if(!distinct.includes(details.definitionId))distinct.push(details.definitionId);
        if(distinct.length===3){
          delete index.distinct;
          run(index,[unit],context,(target,ctx)=>draw(target,2,ctx));
        }
      }
      for(const item of items.filter(row=>row.owner===unit.id&&row.lastTurn!==session.turn)){
        if(code(item)==='P01'&&skill&&cost>=2)run(item,[unit],context,(target,ctx)=>block(target,4,ctx));
        if(code(item)==='P17'&&attack&&cost===0&&!context.automatic)
          run(item,[unit],context,(target,ctx)=>draw(target,1,ctx));
        if(code(item)==='P05'&&unit.tactics?.completed===3)run(item,[unit],context,(target,ctx)=>block(target,3,ctx));
        drain();
      }
    }
    function offerOnCompletion(unit,skill,attack,cost,context){
      if(cost<=0||context.automatic||!active()||!alive(unit)||unit.companion?.awaiting)return;
      if(skill&&available(unit,'H01'))offer('h01',null,context);
      if((skill||attack)&&available(unit,'N03'))offer('n03',null,context);
    }
    function exhausted(unit,context){
      if(!alive(unit))return;
      const item=items.find(row=>row.owner===unit.id&&code(row)==='P06'&&!row.uses);
      if(item)run(item,[unit],context,(target,ctx)=>draw(target,2,ctx));
    }
    function beforeHandCleanup(context){
      for(const item of items){
        if(code(item)!=='P11'||item.lastTurn===session.turn)continue;
        const unit=find(session,item.owner);
        if(alive(unit)&&unit.zones.hand.length>=3)run(item,[unit],context,(target,ctx)=>block(target,4,ctx));
        drain();
      }
    }
    function hit(unit,target,hp,context){
      if(!hp||!context.directAttackCard||!alive(unit)||target.side!=='enemy'||!alive(target))return;
      const item=items.find(row=>row.owner===unit.id&&code(row)==='P02');
      if(item&&!item.uses)run(item,[target],context,(unit,ctx)=>status(unit,'bleed',3,ctx));
    }
    function reserveWave(unit, power, amount, threshold, context){
      if(unit?.powerId!==power||!alive(unit)||!active()||amount<=0)return;
      const item=firstThisTurn(unit,'C04');
      if(!item)return;
      const total=(item.progress??0)+amount;
      if(total<threshold){item.progress=total;item.progressTurn=session.turn;return;}
      delete item.progress;delete item.progressTurn;
      run(item,[unit],context,()=>{item.duePartyTurn=session.turn+1;},'reserve');
    }
    function naturalBurn(unit,damage,context){
      if(unit.side!=='enemy'||context.burnDamage!=='natural')return;
      const owner=items.find(row=>code(row)==='C04');
      if(owner)reserveWave(find(session,owner.owner),'ember',damage,10,context);
    }
    function collapseApplied(source,unit,context){
      if(unit.side==='enemy')reserveWave(find(session,source),'gravity',1,1,context);
    }
    function absorbed(source,target,blocked,context){
      reserveWave(target,'prism',blocked,9,context);
      if(session.phase!=='enemy'||source?.side!=='enemy'||target.row!=='front'||!alive(target)||blocked<=0||!active())return;
      const plumb=firstThisTurn(target,'W01');
      if(plumb)run(plumb,[target],context,()=>{plumb.duePartyTurn=session.turn+1;},'reserve');
      const item=firstThisTurn(target,'P20');
      if(!item||item.uses>=2)return;
      const sum=(item.progress??0)+blocked;
      if(sum<10){item.progress=sum;item.progressTurn=session.turn;return;}
      delete item.progress;delete item.progressTurn;
      run(item,[target],context,()=>{item.duePartyTurn=session.turn+1;},'reserve');
    }
    function closeEnemy(){
      for(const item of items.filter(row=>['P20','C04'].includes(code(row)))){delete item.progress;delete item.progressTurn;}
    }
    function fullBlock(source,target,total,blocked,context){
      if(source?.side!=='enemy'||target.row!=='front'||!alive(target)||total<=0||blocked!==total)return;
      const item=items.find(row=>row.owner===target.id&&code(row)==='P03');
      if(item&&!item.uses)run(item,[target],context,()=>{},'reserve');
      const shared=items.find(row=>code(row)==='S10'&&!row.uses);
      const recipient=shared&&weakest();
      if(recipient)run(shared,[recipient],context,(unit,ctx)=>block(unit,5,ctx));
    }
    function healed(target,context){
      cardProtection(target,context);
      for(const item of items){
        if(code(item)!=='P04'||item.uses>=2)continue;
        const unit=find(session,item.owner);
        if(alive(unit)&&(target===unit||target.row==='front'&&context.fromCard&&
          context.source===unit.id&&context.origin.startsWith('card:')))
          run(item,[unit],context,(receiver,ctx)=>block(receiver,4,ctx));
      }
    }
    return {snapshot,opening,afterBasicDraw,startTurn,recoveredEnergy,energyBase,completed,exhausted,beforeHandCleanup,hit,fullBlock,absorbed,closeEnemy,naturalBurn,collapseApplied,healed,supportedBy,harmfulApplied,enemyStart,reshuffled,clock,chooseClock,followup,assisted,luckBoost,failedLuck,slashExhausted,bindBonus,spiritCompleted,receivedProtection,generated,disruptionExhausted,payDiscount,partyClosed,drawExtra,offer,offerOpening,moveBookmark,chooseSimple,tacticalStrike,commitW03,offerOnCompletion,beginTurn,enhanceStatus,cardProtection,trackCardHit,spiritEffects,boltBonus,chargeComplete,rishaProtection,rishaConsumed,useBorrow};
  }
  root.Reboot04Relics=Object.freeze({init,valid,create,choice,costBeforeTactics,costAfterTactics,discountPlan,borrowAvailable,w03Available,simpleKinds,openingKinds,supported:id=>supported.has(definitions()?.[id]?.code)});
})(globalThis);
