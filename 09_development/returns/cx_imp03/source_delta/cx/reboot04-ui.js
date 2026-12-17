(function (root) {
  'use strict';
  const doc=root.document, battle=root.Reboot04Battle, transaction=root.Reboot04Transaction;
  const presentation=root.Reboot04Presentation, codex=root.Reboot04Codex, displayText=root.Reboot04Display;
  const events={attackHit:'공격 적중',hpLost:'체력 감소',blockGained:'방어도 획득',blockAbsorbed:'방어 흡수',
    turnStart:'턴 시작',turnEnd:'턴 종료',healed:'회복',energyGained:'순발력 획득',energySpent:'순발력 소비',cardPlayed:'카드 사용',statusApplied:'상태 부여',
    cardCompleted:'카드 완료',cardDrawn:'드로우',knockedOut:'전투 불능',supportUsed:'지원 발동',relicTriggered:'유물 발동'};
  const statusLabels={rubeliaSilence:'일시 근력 감소',weak:'약화',vulnerable:'취약',bleed:'출혈',burn:'화상',exposed:'무방비',
    regeneration:'재생',stun:'기절',submerge:'침잠',collapse:'붕괴',strength:'근력',dexterity:'기량',immunity:'면역'};
  const rarities={common:'일반',rare:'희귀',special:'특별'};
  const modes={AUTO:'즉시 적용',ENEMY:'생존한 적 1명',ALLY:'생존한 아군 1명',CARD:'자신의 버린 카드 더미에서 선택'};
  const specialIntents={
    wait:'대기',dormant:'휴면',seal:'봉인',reconstruct:'재구성',exhausted:'탈진',rampage:'폭주',
    'build-pressure':'축압 및 방어',preparing:'방출 준비',release:'최후 방출','low-pressure':'압력 부족',
    overload:'과부하',discharge:'방전',recharge:'재충전',absorb:'권속 흡수','revive-minions':'권속 부활',
    cancelled:'흡수 취소',command:'집중 지휘',summon:'권속 소환',infect:'정보 감염',spread:'오염 확산',
    devour:'정보 포식',blockade:'정보 봉쇄'
  };

  function node(tag,text,css){
    const element=doc.createElement(tag);
    if(text!=null)element.textContent=displayText?.roles(text)??text;
    if(css)element.className=css;
    return element;
  }
  function button(text,fn,disabled=false){
    const element=node('button',text);
    element.type='button';element.disabled=disabled;
    element.addEventListener('click',fn);
    return element;
  }

  async function mount(container,leave,{registration,research=false,route,settle}={}){
    container.replaceChildren();
    const ui=node('main',null,'r04-battle');
    const notice=node('p',null,'r04-notice');
    notice.setAttribute('role','status');
    const dialog=node('dialog',null,'r04-save-menu');
    dialog.setAttribute('aria-label','개발 전투 메뉴');
    dialog.addEventListener('close',()=>{ui.querySelector('[data-slot="15"] button')?.focus({preventScroll:true});queueReplay();});
    const recoveryDialog=node('dialog',null,'r04-save-menu r04-save-failure');
    recoveryDialog.setAttribute('aria-label','저장 실패');
    recoveryDialog.addEventListener('close',()=>ui.querySelector('[data-slot="15"] button')?.focus({preventScroll:true}));
    const effectLayer=node('div',null,'r04-effect-layer');
    effectLayer.setAttribute('aria-hidden','true');
    const ghost=node('div',null,'r04-drag-ghost');
    ghost.hidden=true;ghost.setAttribute('aria-hidden','true');
    const keywordDialog=node('dialog',null,'r04-codex-dialog');
    keywordDialog.setAttribute('aria-labelledby','r04-codex-title');
    const referenceDialog=node('dialog',null,'r04-save-menu r04-tactical-reference');
    referenceDialog.setAttribute('aria-label','전술 상세');
    let referenceOrigin;
    referenceDialog.addEventListener('close',()=>referenceOrigin?.focus({preventScroll:true}));
    for(const surface of [referenceDialog,keywordDialog,dialog,recoveryDialog]){
      surface.addEventListener('keydown',event=>{
        if(event.key!=='Escape')return;
        event.preventDefault();event.stopPropagation();surface.close();
      });
    }
    container.append(ui,dialog,recoveryDialog,effectLayer,ghost,keywordDialog,referenceDialog);
    function validateSlot(b){
      if(!!b.en11!==research)throw Error('일반 전투와 연구 전투의 저장 영역이 다릅니다.');
      return battle.validateBattle(b);
    }
    const storageKey=k=>research?'far-light.r04i.trial.'+k:k;
    const P=root.EN11Portrait;
    const lineup=b=>b.en11?.order?b.en11.order.map(id=>b.enemies.find(x=>x.id===id)).filter(Boolean):b.enemies;
    const alias=id=>state.battle.en11?.order?'veil-'+state.battle.en11.order.indexOf(id):id;
    const unalias=id=>id?.startsWith('veil-')?state.battle.en11.order[Number(id.slice(5))]:id;
    const commonDrop=node('div','공용 사용 · 카드 놓기','ri-drop');
    commonDrop.hidden=true;commonDrop.dataset.dropUnit='@common';
    ui.append(commonDrop);
    const slots=await cxSlots(research?'research':'normal',validateSlot,msg=>{notice.textContent=msg;root.alert(msg)});




    const art={...root.Reboot04FixtureArt},faces={...root.Reboot04FixtureFaces};
    for(const d of CX.cards){art[d.definition]=CXImages[d.faces[0].hash];faces[d.definition]=Object.fromEntries(d.faces.map(f=>[f.variant==='generated'?'base':f.variant,{name:d.name,type:f.type,effect:f.text}]))}
    const data=root.Reboot04BattleData??{};
    const feedback=new Map(), signals=new Map();
    const displayKey=storageKey('akasha-far-light-reboot04-cx-v2-display');
    const defaults=Object.freeze({blink:true,monitor:true,effects:true,intensity:'standard',shake:true,sound:false,
      muted:false,volume:70,typing:38,scan:1,targetLookup:true,replaySpeed:1});
    let display={...defaults};
    try{display={...display,...JSON.parse(root.localStorage.getItem(displayKey))};}catch{}
    const effects=root.Reboot04Effects.controller(ui,effectLayer,()=>display);
    const blink=presentation.blinkController({schedule:root.setTimeout.bind(root),cancel:root.clearTimeout.bind(root),random:Math.random});
    blink.setEnabled(display.blink);
    const shownPortraits=new Set();
    const preloaded=new Map();
    const listenerController=new AbortController();
    const listener={signal:listenerController.signal};
    function clearFeedback(){
      for(const status of feedback.values())root.clearTimeout(status.timer);
      feedback.clear();
      signals.clear();
    }
    listener.signal.addEventListener('abort',()=>{
      clearFeedback();
      blink.clear();
      preloaded.clear();
      effects.clear();stopReplay();
    },{once:true});
    const mobile=root.matchMedia('(max-width: 1120px)');
    root.addEventListener('resize',effects.cancelLink,listener);
    doc.addEventListener('scroll',effects.cancelLink,{...listener,capture:true});
    doc.addEventListener('pointerdown',event=>{
      if(!event.target.closest?.('.r04-intent-lookup'))effects.cancelLink();
    },listener);
    doc.addEventListener('visibilitychange',()=>{
      if(doc.hidden){effects.stopTyping(true);effects.clear();stopReplay();}
      else queueReplay();
    },listener);
    let state,auto=null,selected=null,hover=null,drag=null,supporting=false,mobileDetail=false;
    let trialSeed=241202;
    let pendingImport=null,recovery=null;
    let handAnalysis,analysis,battlefield,scene,dock,dockLabel,dockToggle,dockResult,handJump,logOpen=false;
    let dispelDraft=null,retainDraft=null;
    let targetReady=false,collapsed=false,zoneTrigger=null,resultTimer=null;
    let reading=null,readerFocus=null,dragRail,upCue,downCue,didCue=false,luckReserved=false,readerScroll=0,swordCount=null;
    function updateCue(){
      if(!scene?.isConnected||!upCue)return;
      const page=doc.scrollingElement;
      if(handJump?.isConnected){
        const controls=dock?.querySelector('.r04-controls');
        const bottom=controls?.getBoundingClientRect().bottom+root.scrollY;
        handJump.hidden=mobile.matches||!controls||bottom<=page.clientHeight+1;
      }
      upCue.hidden=page.scrollTop<=2;
      downCue.hidden=page.scrollHeight-page.clientHeight-page.scrollTop<=2;
      if(!didCue&&!downCue.hidden&&mobile.matches){downCue.classList.add('r04-cue-entry');didCue=true;}
    }
    const sceneObserver=typeof ResizeObserver==='function'?new ResizeObserver(updateCue):null;
    listener.signal.addEventListener('abort',()=>sceneObserver?.disconnect(),{once:true});
    root.addEventListener('scroll',updateCue,{...listener,passive:true});
    const trackSelectors={
      name:'.r04-agent-head .r04-name',head:'.r04-agent-head',widget:'.r04-agent-widgets',vitals:'.r04-vitals',
      status:'.r04-status-list',relic:'.r04-agent-relics',zones:'.r04-zone-buttons'
    };
    let activeGrid;
    function alignTracks(){
      if(!activeGrid?.isConnected)return;
      const panels=[...activeGrid.querySelectorAll(':scope > .r04-agent')];
      const height=element=>element?.getBoundingClientRect().height??0;
      const tallest=selector=>Math.max(0,...panels.map(panel=>height(panel.querySelector(selector))));
      const set=(key,value)=>{
        const prop='--r04-slot-'+key,size=Math.ceil(value)+'px';
        if(activeGrid.style.getPropertyValue(prop)!==size)activeGrid.style.setProperty(prop,size);
      };
      set('name',tallest(trackSelectors.name));
      const measures=Object.fromEntries(Object.entries(trackSelectors).map(([key,selector])=>[key,tallest(selector)]));
      const face=tallest('.r04-portrait-cell');
      if(root.matchMedia('(max-width:680px)').matches)measures.head=Math.max(measures.head,face);
      else measures.widget=Math.max(measures.widget,face-measures.head-(mobile.matches?0:measures.vitals));
      for(const [key,value] of Object.entries(measures))set(key,value);
    }
    const trackObserver=typeof ResizeObserver==='function'?new ResizeObserver(alignTracks):null;
    listener.signal.addEventListener('abort',()=>trackObserver?.disconnect(),{once:true});
    function viewport(){
      const visual=root.visualViewport;
      if(visual&&visual.scale===1)ui.style.setProperty('--r04-visible-height',Math.floor(visual.height)+'px');
      if(visual)for(const surface of [keywordDialog,dialog,referenceDialog])surface.style.setProperty('--r04-dialog-height',Math.floor(visual.height)+'px');
      else ui.style.removeProperty('--r04-visible-height');
      effects.cancelLink();
      if(drag)cancelPointer();
      updateCue();
      alignTracks();
    }
    root.visualViewport?.addEventListener('resize',viewport,listener);
    viewport();
    mobile.addEventListener('change',()=>{
      if(selected){mobileDetail=mobile.matches;targetReady=!mobile.matches;}
      updateInput();
    },listener);
    const motion=root.matchMedia('(prefers-reduced-motion: reduce)');
    const observedPortraits=new Set();
    const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
      for(const entry of entries)entry.target.dataset.visible=String(entry.isIntersecting);
      syncBlink();
    }):null;
    function syncBlink(){
      ui.dataset.pageVisible=String(!doc.hidden);
      blink.setEnabled(display.blink&&!doc.hidden&&!motion.matches);
      for(const frame of observedPortraits)blink.setVisible(frame.dataset.blinkKey,frame.dataset.visible!=='false');
    }
    doc.addEventListener('visibilitychange',syncBlink,listener);
    motion.addEventListener('change',syncBlink,listener);
    listener.signal.addEventListener('abort',()=>{observer?.disconnect();root.clearTimeout(resultTimer);});
    syncBlink();
    let suppressed=null,scrollFrame=0;
    let activeZone=null,publicBoard=null,playTimer=null,manualReplay=false,animateCommunication=null,linkQuietUntil=0;
    let eventSignal;
    const targets=new Map();
    const cards=new Map();
    function inform(message){notice.textContent=displayText.roles(message);}
    function safe(fn){try{inform('');fn();}catch(error){inform(error.message);}}
    function download(raw,filename){
      const a=node('a');
      a.href=root.URL.createObjectURL(new Blob([raw],{type:'application/json'}));
      a.download=filename;a.click();
      root.setTimeout(()=>root.URL.revokeObjectURL(a.href),1000);
    }
    function showRecovery(){
      const {error,draft,previous}=recovery;
      const cause=error.code==='slot-size'?'개별 슬롯 허용량 초과':
        error.name==='QuotaExceededError'?'브라우저 저장 할당량 초과':
        error.name==='SecurityError'||error.name==='NotAllowedError'?'저장소 접근 제한':
        '유효하지 않은 데이터 또는 기타 저장 실패';
      recoveryDialog.dataset.cause=cause;
      recoveryDialog.dataset.preserved=String(previous!==null);
      const status=node('p',null,'r04-recovery-status');
      status.setAttribute('role','status');
      const actions=node('div',null,'r04-save-actions');
      actions.append(
        button('현재 진행 긴급 백업',()=>{
          download(draft.raw,'far-light-reboot04-emergency.json');
          status.textContent=draft.importable?'현재 진행을 별도 파일로 내보냈습니다. 슬롯은 갱신되지 않았습니다.':
            '긴급 백업을 내보냈습니다. 이 파일은 현재 131,072바이트 가져오기 한도를 초과합니다.';
        },draft===null),
        button('마지막 정상 저장 내보내기',()=>download(previous,'far-light-reboot04-last-good.json'),previous===null),
        button('게임으로 돌아가기',()=>recoveryDialog.close())
      );
      recoveryDialog.replaceChildren(node('h2','저장 실패'),node('p',cause),
        node('p',(previous!==null?'마지막 정상 저장 데이터는 보존되었습니다. ':'마지막 정상 저장 데이터의 보존 여부를 확인하지 못했습니다. ')+
          '현재 진행 상황은 아직 저장되지 않았습니다.'),
        node('p','전투 화면은 저장 시도 전 상태를 표시합니다.'),actions,status);
      if(draft&&!draft.importable)status.textContent='현재 진행 백업은 일반 가져오기 한도를 초과합니다.';
      if(!draft)status.textContent='검증된 현재 진행 백업을 만들 수 없습니다.';
      if(dialog.open)dialog.close();
      if(!recoveryDialog.open)recoveryDialog.showModal();
    }
    function writeSlot(index,next,expected){
      try{
        const raw=slots.write(index,next,expected);
        recovery=null;
        return raw;
      }catch(error){
        let previous=null,draft=null;
        try{
          const observed=slots.raw(index);
          if(observed!==null&&observed===expected){transaction.decode(observed,validateSlot);previous=observed;}
        }catch{}
        try{draft=transaction.encodeEmergency(next,validateSlot);}catch{}
        recovery={error,previous,draft};
        showRecovery();
        throw error;
      }
    }
    function name(unit){
      if(research&&unit.enemy)return unit.enemy.hidden?'안개 속 형상':root.EN11.defs[P.plan(unit)].name;
      return unit.row==='enemy'?battle.enemyNames[unit.enemy.definitionId]:
        unit.id===state.battle.leaderId?(registration?.name??'주인공'):presentation.characterName(unit.characterId)??'검증 에이전트 '+unit.slot;
    }
    function persist(next,{skip=false,fresh=false}={}){
      auto=writeSlot(0,next,auto);
      const before=state;
      const previousUnits=[...before.battle.front,...before.battle.enemies];
      const published=next.battle.log.filter(event=>event.id>(fresh?0:before.cursor)&&event.id<=next.cursor);
      effects.cancelLink();
      if(published.some(event=>['attackHit','hpLost','cardPlayed','supportUsed'].includes(event.at)))linkQuietUntil=performance.now()+370;
      if(!before.replay&&next.replay){
        publicBoard=structuredClone(before);publicBoard.replayNotices=new Map();
      }
      if(next.replay)projectPublicEvents(published);
      const incoming=next.communications.entries.at(-1)?.id;
      animateCommunication=incoming!==before.communications.entries.at(-1)?.id?incoming:null;
      if(next.cursor<state.cursor){
        clearFeedback();
      }else for(const [id,tone] of presentation.publishedFeedback(next.battle.log,state.cursor,next.cursor)){
        const previous=feedback.get(id);
        if(previous)root.clearTimeout(previous.timer);
        const timer=root.setTimeout(()=>{
          feedback.delete(id);
          const entry=targets.get(id);
          const unit=(state.replay?publicBoard:state)?.battle.front.find(agent=>agent.id===id);
          if(entry?.identity&&unit)paintAgent(entry.element,entry.identity,unit);
        },before.replay&&display.replaySpeed===2?250:500);
        feedback.set(id,{tone,timer});
      }
      state=next;
      if(!state.replay)publicBoard=null;
      resetInput();
      recordSignals(published,skip);cueImages(published,skip,fresh);
      redraw();
      if(!skip&&!fresh)effects.play(published,id=>state.battle.enemies.find(enemy=>enemy.id===id)?.enemy.definitionId,battle.definitionName,art);
      if(!skip&&display.effects&&!motion.matches){
        markMechanics(published,previousUnits,next.battle.front);
        const relicEvents=published;
        for(const event of relicEvents.filter(event=>event.at==='relicTriggered')){
          const token=ui.querySelector('[data-relic="'+event.relic+'"]')??
            [...ui.querySelectorAll('[data-relic-owner]')].find(line=>line.dataset.relicOwner===(event.relicOwner??'party'));
          token?.animate([{boxShadow:'inset 0 0 0 2px #d7bd8a, 0 0 10px #d7bd8a'},{boxShadow:'none'}],{duration:360});
        }
      }
      if(!skip){
        const emphasis={attackHit:'attack',hpLost:'damage',healed:'heal',block:'guard',status:'status'};
        for(const event of published){
          const frame=targets.get(event.at==='attackHit'?event.source:event.target)?.element.querySelector('.r04-portrait-frame');
          if(frame&&emphasis[event.at]){
            frame.dataset.pulse=emphasis[event.at];
            root.setTimeout(()=>delete frame.dataset.pulse,500);
          }
        }
      }
      if(dockResult){
        const loss=published.filter(event=>event.at==='hpLost'&&event.amount>0);
        if(loss.length){
          dockResult.textContent=loss.map(event=>(targets.get(event.target)?.name??'')+' HP −'+event.amount).join(' · ');
          root.clearTimeout(resultTimer);
          const label=dockResult;
          resultTimer=root.setTimeout(()=>{label.textContent='';},2800);
        }
      }
      if(!state.replay){
        if(!before.replay&&!fresh&&display.effects&&!root.matchMedia('(prefers-reduced-motion: reduce)').matches){
          for(const unit of [...next.battle.front,...next.battle.enemies]){
            const prior=previousUnits.find(member=>member.id===unit.id),fill=targets.get(unit.id)?.element.querySelector('.r04-hp-fill');
            if(prior&&fill&&prior.hp!==unit.hp)fill.animate([{transform:`scaleX(${prior.hp/prior.maxHp})`},
              {transform:`scaleX(${unit.hp/unit.maxHp})`}],{duration:210,easing:'ease-out'});
          }
        }
        if(fresh||before.replay||before.pending&&!state.pending)scanBattle();
      }
      animateCommunication=null;
    }
    function markMechanics(events,previous,front){
      const nodes=new Map();
      for(const event of events){
        let id;
        if(['swordSlot','slashRecorded'].includes(event.at))id=event.owner;
        else if(['companionMode','companionChargeRequested','luckRolled'].includes(event.at))id=event.target;
        else if(event.at.startsWith('spirit'))id=event.owner;
        else if(['cardGenerated','cardExhausted'].includes(event.at)&&battle.isDisruption(event.definition))id=event.target;
        else if(['hpLost','healed'].includes(event.at))id=event.target;
        const owner=front.find(unit=>unit.id===id);
        if(!owner?.companion)continue;
        if(['hpLost','healed'].includes(event.at)&&owner.characterId!=='risha')continue;
        const panel=ui.querySelector('[data-unit="'+id+'"] .r04-mechanic-module');
        if(!panel)continue;
        const tile=event.spirit?panel.querySelector('[data-spirit="'+event.spirit+'"]')??panel:
          event.slot?panel.querySelector('[data-carrier-slot="'+event.slot+'"]')??panel:panel;
        nodes.set(tile,event);
      }
      for(const [tile,event] of nodes){
        tile.dataset.reaction=event.at;tile.dataset.eventId=String(event.id);
        const final=front.find(unit=>unit.id===event.target),prior=previous.find(unit=>unit.id===event.target);
        if(final?.characterId==='risha'&&prior?.companion){
          const change=final.companion.tenacity-prior.companion.tenacity;
          if(change)tile.append(node('small',(change>0?'+':'')+change,'r04-widget-reaction'));
        }
        if(event.at==='luckRolled')tile.append(node('small',['주사위 '+event.first,event.second||null].filter(Boolean).join(' · '),'r04-widget-reaction'));
        root.setTimeout(()=>{delete tile.dataset.reaction;tile.querySelector('.r04-widget-reaction')?.remove();},440);
      }
    }
    function restorePublicBoard(){
      // Legacy replay checkpoints store the resolved turn and cursor, not a historical board.
      // Keep the known roster and its layout. Unavailable values stay masked until publication.
      const known=new Set(state.battle.log.filter(event=>event.id<=state.cursor)
        .flatMap(event=>[event.target,event.source,event.owner]));
      const board=structuredClone(state);
      board.battle.enemies=board.battle.enemies.filter(unit=>known.has(unit.id));
      for(const unit of [...board.battle.front,...board.battle.enemies]){
        unit.hp=unit.maxHp;unit.energy=0;unit.block=0;unit.statuses={};
        if(unit.zones)for(const key of Object.keys(unit.zones))unit.zones[key]=[];
        if(unit.enemy){unit.enemy.ward=0;if(board.battle.en11?.order)unit.enemy.hidden=true;}
      }
      board.battle.canonRelics=null;
      board.replayNotices=new Map();
      board.battle.turn=state.battle.log.findLast(event=>event.id<=state.cursor)?.turn??1;
      board.unavailable=true;
      return board;
    }
    function projectPublicEvents(published){
      if(!publicBoard||publicBoard.unavailable)return;
      const roster=[...publicBoard.battle.front,...publicBoard.battle.enemies];
      for(const event of published){
        const unit=roster.find(member=>member.id===event.target);
        if(!unit)continue;
        const amount=event.amount;
        if(event.at==='hpLost'||event.at==='hpSpent')unit.hp=Math.max(0,unit.hp-amount);
        else if(event.at==='healed')unit.hp=Math.min(unit.maxHp,unit.hp+amount);
        else if(event.at==='revived')unit.hp=amount;
        else if(event.at==='blockGained'||event.at==='blockLost')unit.block=Math.max(0,unit.block+(event.at==='blockGained'?amount:-amount));
        else if(event.at==='energyGained'||event.at==='energySpent')unit.energy=Math.max(0,unit.energy+(event.at==='energyGained'?amount:-amount));
        else if(event.at==='statusApplied'||event.at==='statusRemoved'){
          const known=publicBoard.replayNotices.get(unit.id)??new Map();
          if(event.at==='statusApplied')known.set(event.status,amount);
          else {delete unit.statuses[event.status];known.delete(event.status);}
          publicBoard.replayNotices.set(unit.id,known);
        }else if(event.at==='enemyEffect'&&event.mechanic==='ward-spent'&&unit.enemy)
          unit.enemy.ward=Math.max(0,unit.enemy.ward-amount);
        else if(event.at==='companionMode'&&unit.companion)unit.companion.mode=event.mode;
        else if(['cardDiscarded','cardExhausted'].includes(event.at)&&unit.zones){
          const index=unit.zones.hand.findIndex(card=>card.id===event.card);
          if(index>=0)unit.zones[event.at==='cardDiscarded'?'discard':'exhaust'].push(...unit.zones.hand.splice(index,1));
        }
      }
    }
    function recordSignals(published,skip){
      signals.clear();
      const labels={energyGained:'순발력 획득',energySpent:'순발력 소비',hpLost:'체력 감소',healed:'회복',
        blockGained:'방어도 획득',blockLost:'방어도 감소',statusTriggered:'상태 발동',statusApplied:'상태 부여',
        statusRemoved:'상태 해제',supportUsed:'지원 발동',spiritAssigned:'정령 배치',spiritCompleted:'정령 명령 발동',
        spiritCancelled:'정령 복귀',swordSlot:'소드캐리어 변경',slashRecorded:'참 사용',luckRolled:'운 판정',
        companionMode:'볼트 모드 전환',resourceChanged:'자원 변경',growthTriggered:'성장 효과 발동',
        knotTriggered:'매듭 효과 발동',heatChanged:'열기 변화',afterglowChanged:'잔광 변화'};
      for(const event of published){
        const relic=event.at==='relicTriggered'&&root.Reboot04RelicDefinitions?.[event.relic];
        const ability=event.at==='supportUsed'&&(data.support??[]).find(row=>row.kind==='active'&&
          row.owner_id===state.battle.rear.find(member=>member.id===event.source)?.characterId);
        const label=relic?.name_ko??ability?.name??labels[event.at];
        if(!label)continue;
        const detail=event.status?statusLabels[event.status]:null;
        const delta=!relic&&Number.isFinite(event.amount)&&event.amount!==0?' '+(['hpLost','energySpent','blockLost'].includes(event.at)?'−':'+')+Math.abs(event.amount):'';
        const tone=event.at==='hpLost'?'danger':event.at==='healed'?'heal':event.at.startsWith('block')?'info':ability?'rear':'gold';
        signals.set(event.id,{label:label+(detail?' · '+detail:'')+delta,event,tone,skip});
      }
    }
    function paintSignals(){
      if(!signals.size||state.pending&&!state.replay)return;
      const current=[...signals.values()];
      for(const signal of current){
        const {event,label,tone,skip}=signal;
        const ids=[event.at==='supportUsed'?event.source:event.owner,event.target].filter(Boolean);
        const elements=[...new Set(ids)].flatMap(id=>{
          const panel=targets.get(id)?.element;
          return panel?[panel.querySelector('.r04-portrait-frame,.r04-enemy-portrait'),panel.querySelector('.r04-mechanic-module')]:
            state.battle.rear.some(member=>member.id===id)?[ui.querySelector('.r04-operator .r04-portrait-frame')]:[];
        });
        if(event.relic)elements.push(...ui.querySelectorAll('[data-relic="'+event.relic+'"]'));
        for(const element of elements.filter(Boolean)){
          if(!skip&&display.effects&&!motion.matches)element.dataset.eventTone=tone;
          element.dataset.lastEvent=event.at;
        }
      }
      eventSignal.dataset.tone=current.at(-1).tone;
      eventSignal.textContent=current.slice(-3).map(item=>{
        const target=targets.get(item.event.target)?.name;
        const owner=item.event.relic&&(
          targets.get(item.event.relicOwner)?.name??presentation.characterName(state.battle.rear.find(member=>member.id===item.event.relicOwner)?.characterId)??'파티 공유');
        return item.label+(owner?' · '+owner:target?' · '+target:'');
      }).join(' / ');
      const region=eventSignal;
      if(!current.every(item=>item.skip))root.setTimeout(()=>{
        if(region.isConnected){
          region.textContent='';
          for(const element of ui.querySelectorAll('[data-event-tone]'))delete element.dataset.eventTone;
        }
      },850);
    }
    function commit(command){
      effects.cancelLink();
      persist(battle.dispatch(state,{...command,epoch:state.epoch,revision:command.revision??state.revision}));
      queueReplay();
    }
    const replayBeats=new Set(['attackHit','blockGained','healed','statusApplied','statusTriggered','relicTriggered',
      'spiritCompleted','supportUsed','enemyEffect','actionSkipped','defeated','battleEnd']);
    function replayFrame(skip,automatic=false){
      if(skip)stopReplay();
      if(!state.replay)return;
      const compact=automatic&&display.replaySpeed===0;
      const next=battle.advanceReplay(state,skip,automatic?replayBeats:null);
      persist(next,{skip:skip||compact});
    }
    function stopReplay(){root.clearTimeout(playTimer);playTimer=null;}
    function queueReplay(){
      if(playTimer!==null||manualReplay||!state?.replay||doc.hidden||dialog.open||recoveryDialog.open||listener.signal.aborted)return;
      playTimer=root.setTimeout(()=>{
        playTimer=null;
        if(doc.hidden||dialog.open||recoveryDialog.open||manualReplay||!state.replay)return;
        try{replayFrame(false,true);queueReplay();}catch(error){inform(error.message);}
      },display.replaySpeed===0?70:display.replaySpeed===2?155:310);
    }
    function setManualReplay(enabled){
      manualReplay=enabled;stopReplay();
      if(state.replay)redraw();
      if(!enabled)queueReplay();
    }
    function newBattle(preset={}){if(route)throw Error('탐사 전투는 지도에서 다시 편성하세요.');
      if(research&&!root.EN11.enc[preset.encounterId])throw Error('연구 조우를 선택하세요.');
      const before=slots.raw(0);
      if(before!==auto)throw Error("다른 창의 변경을 먼저 불러오세요.");
      if(before&&!root.confirm('전투 개발 자동 저장을 교체하시겠습니까?'))return;
      const next=battle.start(preset.seed??241202,{...preset,announce:!research});
      trialSeed=preset.seed??241202;
      auto=before;
      if(dialog.open)dialog.close();
      clearFeedback();
      blink.clear();effects.clear();stopReplay();publicBoard=null;
      persist(next,{fresh:true});
    }
    try {
      auto=slots.raw(0); state=slots.load(0)??initialBattle();
      if(route&&state.route!==route.id){
       if(auto&&!root.confirm('탐사 전투로 자동 저장을 교체합니까?')){leave();return}
       state=initialBattle();state.route=route.id;auto=writeSlot(0,state,auto);
      }
    } catch(error){state=initialBattle();auto=null;inform(error.message);}
    function initialBattle(){return battle.start(route?.seed??241202,{companions:['risha','louis','baekha'],agents:4,actualLouis:true,actualRisha:true,actualBaekha:true,rishaPassive:'devotion',formationTier:2,operationLevel:2,rearId:'sirius',encounterId:route?.encounterId??(research?'L-C01':'duelist_ward'),...route?.options})}
    function clearDrag(){
      const old=drag;
      commonDrop.hidden=true;drag=null;ghost.hidden=true;ghost.replaceChildren();
      if(scrollFrame){root.cancelAnimationFrame(scrollFrame);scrollFrame=0;}
      if(old?.button.hasPointerCapture(old.pointerId))old.button.releasePointerCapture(old.pointerId);
    }
    function resetInput(){
      clearDrag();selected=null;hover=null;supporting=false;mobileDetail=false;activeZone=null;
      pendingImport=null;dispelDraft=null;targetReady=false;zoneTrigger=null;reading=null;readerFocus=null;luckReserved=false;swordCount=null;
    }
    function openCard(id,event){
      if(event.detail&&event.currentTarget===suppressed?.button&&performance.now()<suppressed.until)return;
      if(state.pending||state.replay||supporting||mobile.matches&&targetReady)return;
      effects.cancelLink();activeZone=null;supporting=false;hover=null;dispelDraft=null;selected=id;mobileDetail=mobile.matches;targetReady=!mobile.matches;collapsed=false;luckReserved=false;swordCount=null;
      updateInput();
      if(mobileDetail)analysis.querySelector('h3')?.focus({preventScroll:true});
    }
    function closeAnalysis(restoreFocus=true){
      const id=selected;
      resetInput();updateInput();
      if(restoreFocus&&id)cards.get(id)?.focus({preventScroll:true});
    }
    function cycleDetail(delta){
      const list=[...cards.keys()];
      const index=list.indexOf(selected);
      selected=list[(index+delta+list.length)%list.length];hover=null;targetReady=false;luckReserved=false;swordCount=null;
      updateInput();analysis.querySelector('h3')?.focus({preventScroll:true});
    }
    function availableAt(info,id){
      return info.usable&&(info.mode==='AUTO'?id==='@common'||targets.has(id):info.targets.includes(id));
    }
    function submitPlay(id,options={}){
      const info=battle.cardInfo(state,id);
      const d=CX.defs.get(info.instance.definitionId),actor=info.actor;
      options={...options,epoch:state.epoch,revision:state.revision,cx:{}};
      if(d?.owner==='louis'){
        const choose=(title,items)=>{if(!items.length)throw Error('선택 대상이 없습니다.');const v=root.prompt(title+'\n'+items.map((x,i)=>(i+1)+'. '+x[1]).join('\n'),'1');if(v===null)return null;const item=items[Number(v)-1];if(!item)throw Error('번호를 확인하세요.');return item[0]};
        if(CX.charging(d.n)){
          const mode=actor.cx.dual||d.n===38?'combat':choose('충전 모드',[['combat','전투'],['support','지원']]);if(!mode)return;
          options.cx.mode=mode;
          if(d.n===39&&(actor.cx.dual||mode==='support'||actor.companion.passive==='harmony'&&actor.cx.round.charge&&actor.companion.mode==='support')){
            const ally=choose('순발력 대상',state.battle.front.filter(u=>u!==actor&&u.hp&&!u.captive).map(u=>[u.id,name(u)]));if(!ally)return;options.cx.ally=ally
          }
        }
        if(d.n===24&&['support','both'].includes(actor.companion.mode)){
         const keys=root.Reboot04Frontline.dispellable(state.battle.enemies.find(u=>u.id===options.targetId));if(keys.length){options.cx.dispel=choose('해제할 상태',keys.map(k=>[k,statusLabels[k]||k]));if(!options.cx.dispel)return}
        }
        if(d.n===9){const ids=actor.zones.hand.filter(c=>c.definitionId===CX.by('louis',41).definition).map(c=>c.id);if(ids.length){const max=Math.min(ids.length,info.instance.version==='base'?1:2);const v=choose('과충전 소멸 수량',Array.from({length:max+1},(_,i)=>[i,i+'장']));if(v===null)return;options.cx.ids=ids.slice(0,v)}}
      }
      if(info.usable&&info.actor.block>=4&&root.Reboot04Relics.w03Available(state.battle,info.actor,info.face,info.cost)){
        selected=id;
        dispelDraft={kind:'w03',id,options,revision:state.revision};
        updateInput();return;
      }
      persist(battle.resolveCard(state,id,options));
    }
    function pickTarget(id,revision=state.revision){
      if(revision!==state.revision||state.pending||state.replay)return;
      if(supporting){
        const op=battle.supportInfo(state);
        if(op.status!=='READY'||!op.targets.includes(id)){updateInput();return;}
        commit({type:'support',actorId:op.unit.id,actionId:op.actionId,targetId:id});
      }else if(selected&&(!mobile.matches||targetReady)){
        const info=battle.cardInfo(state,selected);
        if(!info.usable||!info.targets.includes(id)||info.quantities&&!info.quantities.includes(swordCount)){updateInput();return;}
        if(info.face.chooseDispel){
          dispelDraft={...battle.prepareDispel(state,selected,id),selected:[]};
          updateInput();
        }else submitPlay(selected,{targetId:id,spendLuck:luckReserved,quantity:swordCount});
      }
    }
    function dockTargets(body,ids){
      const list=node('div',null,'r04-dock-targets');
      const revision=state.revision;
      const units=[...state.battle.front,...lineup(state.battle)];
      for(const id of units.map(x=>x.id).filter(id=>ids.includes(id))){
        const unit=units.find(entry=>entry.id===id);
        if(!unit)continue;
        const control=button('',()=>safe(()=>pickTarget(id,revision)));
        control.dataset.dockTarget=unit.enemy?alias(id):id;
        const image=targets.get(id)?.identity?.querySelector('img')??targets.get(id)?.element.querySelector('.r04-enemy-portrait img');
        if(image){
          const thumbnail=node('img');thumbnail.src=image.src;thumbnail.alt='';control.append(thumbnail);
        }else control.append(node('span','◇','r04-target-placeholder'));
        const description=node('span',null,'r04-target-copy');
        const repeated=units.filter(other=>name(other)===name(unit));
        const label=name(unit)+(repeated.length>1?' '+(repeated.indexOf(unit)+1):'');
        const vitals=node('span',null,'r04-target-vitals');
        if(unit.enemy?.hidden)vitals.append(node('span','미식별'));else vitals.append(node('span','HP '+unit.hp+'/'+unit.maxHp),node('span','방어도 '+unit.block));
        description.append(node('strong',label),vitals);
        control.title=label;
        control.append(description);list.append(control);
      }
      body.append(list);
    }
    function showDockTarget(info,op){
      const heading=node('header',null,'r04-target-header');
      const ability=(data.support??[]).find(row=>row.owner_id===op?.unit?.characterId&&row.kind==='active');
      heading.append(node('h3',op?(ability?.name??'지원'):info.name+(info.instance.version==='upgraded'?' +':'')));
      if(info&&!op)heading.append(node('strong','순발력 '+info.cost,'r04-number'));
      const guidance=op?(op.targetMode==='enemy'?'적을 선택하세요.':'아군을 선택하세요.'):modes[info.mode]+'을 선택하세요.';
      const body=node('div',null,'r04-target-list');
      body.tabIndex=0;body.setAttribute('aria-label','선택 가능한 대상');
      dockTargets(body,op?(op.status==='READY'?op.targets:[]):info.targets);
      const area=node('div',null,'r04-target-area');
      const top=node('span','▲','r04-target-cue'),bottom=node('span','▼','r04-target-cue');
      for(const cue of [top,bottom]){cue.hidden=true;cue.setAttribute('aria-hidden','true');}
      const hints=()=>{
        top.hidden=body.scrollTop<=2;
        bottom.hidden=body.scrollHeight-body.clientHeight-body.scrollTop<=2;
      };
      body.addEventListener('scroll',hints,{passive:true});
      area.append(body,top,bottom);root.requestAnimationFrame(hints);
      const cancel=button(op?'지원 취소':'취소',()=>closeAnalysis(!op));
      cancel.className='r04-cancel';
      analysis.replaceChildren(heading,node('p',guidance,'r04-target-guidance'),area,cancel);
    }
    function beginPointer(event,info,source){
      if(!info.usable||info.mode==='CARD'||info.quantities||supporting||state.pending||event.button!==0||!event.isPrimary)return;
      effects.cancelLink();activeZone=null;
      drag={id:info.instance.id,pointerId:event.pointerId,x:event.clientX,y:event.clientY,
        button:source,active:false,over:null,revision:state.revision};
      source.setPointerCapture(event.pointerId);
    }
    function pointerPanel(event){
      const surface=doc.elementFromPoint(event.clientX,event.clientY);
      return surface&&ui.contains(surface)?unalias(surface.closest('[data-drop-unit]')?.dataset.dropUnit??surface.closest('[data-unit]')?.dataset.unit??'-'):null;
    }
    function movePointer(event){
      if(drag?.pointerId!==event.pointerId)return;
      if(!drag.active){
        if(Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<7)return;
        drag.active=true;hover=null;supporting=false;reading=null;readerFocus=null;luckReserved=false;swordCount=null;
        const info=battle.cardInfo(state,drag.id);
        const path=art[info.instance.definitionId];
        if(path){const img=node('img');img.alt='';img.src=path;ghost.append(img);}
        ghost.append(node('span',info.name),node('strong',String(info.cost)));
        ghost.hidden=false;collapsed=false;
        dragRail.replaceChildren();
        if(mobile.matches){
          const ids=info.mode==='AUTO'?[...targets.keys()]:info.targets;
          for(const id of (state.battle.en11?.order&&ids.every(x=>state.battle.en11.order.includes(x))?state.battle.en11.order.filter(x=>ids.includes(x)):ids)){
            const item=node('span',targets.get(id)?.name??id,'r04-drag-destination');
            item.dataset.dropUnit=state.battle.enemies.some(x=>x.id===id)?alias(id):id;dragRail.append(item);
          }
        }
      }
      event.preventDefault();
      drag.point={clientX:event.clientX,clientY:event.clientY};
      const visual=root.visualViewport;
      const left=visual?.offsetLeft??0,top=visual?.offsetTop??0;
      const right=left+(visual?.width??root.innerWidth),bottom=top+(visual?.height??root.innerHeight);
      ghost.style.left=Math.max(left+2,Math.min(event.clientX+14,right-ghost.offsetWidth-2))+'px';
      ghost.style.top=Math.max(top+2,Math.min(event.clientY-ghost.offsetHeight-12,bottom-ghost.offsetHeight-2))+'px';
      if(!scrollFrame)scrollFrame=root.requestAnimationFrame(scrollWhileDragging);
      const next=pointerPanel(event);
      if(next===drag.over&&ui.dataset.dragging==='true')return;
      drag.over=next;
      updateInput();
    }
    function scrollWhileDragging(){
      scrollFrame=0;
      if(!drag?.active)return;
      const y=drag.point?.clientY;
      const edge=52;
      const delta=y<edge?-Math.ceil((edge-y)/5):y>root.innerHeight-edge?Math.ceil((y-root.innerHeight+edge)/5):0;
      if(delta){
        root.scrollBy(0,delta);
        const hit=pointerPanel(drag.point);
        if(hit!==drag.over){drag.over=hit;updateInput();}
      }
      scrollFrame=root.requestAnimationFrame(scrollWhileDragging);
    }
    function endPointer(event){
      if(drag?.pointerId!==event.pointerId)return;
      const prior=drag;
      const hit=prior.active?pointerPanel(event):null;
      clearDrag();
      if(!prior.active)return;
      suppressed={button:prior.button,until:performance.now()+400};
      selected=null;hover=null;
      safe(()=>{
        const info=battle.cardInfo(state,prior.id);
        if(prior.revision!==state.revision||!availableAt(info,hit))
          throw Error(info.reason||'이 위치에는 카드를 사용할 수 없습니다.');
        if(info.face.chooseDispel){
          selected=prior.id;targetReady=true;mobileDetail=mobile.matches;
          dispelDraft={...battle.prepareDispel(state,selected,hit),selected:[]};
        }else submitPlay(prior.id,{targetId:info.mode==='AUTO'?undefined:hit});
      });
      updateInput();
    }
    function cancelPointer(){
      if(!drag)return;
      if(drag.active){suppressed={button:drag.button,until:performance.now()+400};selected=null;hover=null;}
      clearDrag();updateInput();
    }
    ui.addEventListener('pointermove',movePointer,{...listener,passive:false});
    ui.addEventListener('pointerup',endPointer,listener);
    ui.addEventListener('pointercancel',cancelPointer,listener);
    ui.addEventListener('lostpointercapture',cancelPointer,listener);
    root.addEventListener('blur',cancelPointer,listener);
    ui.addEventListener('keydown',event=>{
      if(event.key!=='Escape')return;
      event.preventDefault();event.stopPropagation();
      if(drag)cancelPointer();
      else if(reading)closeReading();
      else if(state.pending)return;
      else if(activeZone)closeZone();
      else if(selected||hover||supporting)closeAnalysis();
      else saveMenu();
    },listener);

    function portrait(frame,key,pair,alt){
      let image=frame.querySelector('img');
      if(!pair.asset){image?.remove();blink.remove(key);return;}
      if(!image){image=node('img');image.alt=alt;frame.append(image);}
      if(pair.alternate&&!preloaded.has(pair.alternate.id)){
        const preload=new root.Image();
        preload.src=pair.alternate.src;preloaded.set(pair.alternate.id,preload);
      }
      shownPortraits.add(key);
      frame.dataset.blinkKey=key;
      if(!frame.querySelector('.r04-monitor-layers')){
        const layers=node('span',null,'r04-monitor-layers');
        layers.setAttribute('aria-hidden','true');
        for(const name of ['lines','sweep','corners','signal','wave','pulse']){
          layers.append(node('span',null,'r04-monitor-'+name));
        }
        frame.append(layers);
      }
      if(!observedPortraits.has(frame)){observedPortraits.add(frame);observer?.observe(frame);}
      blink.attach(key,image,pair);
    }
    function paintAgent(panel,identity,unit){
      const tone=unit.hp>0?feedback.get(unit.id)?.tone:null;
      const model=presentation.agentPortrait(data.assets??{},{unit,leaderId:state.battle.leaderId,speciesId:registration?.speciesId,feedback:tone});
      panel.dataset.portraitState=model.status;
      panel.dataset.pose=model.pose;
      panel.dataset.feedback=tone??'';
      panel.dataset.characterId=unit.characterId;
      const cell=identity.querySelector('.r04-portrait-cell');
      let frame=cell.querySelector('.r04-portrait-frame');
      const key='agent:'+unit.id+':'+unit.characterId;
      if(model.asset){
        if(!frame){frame=node('div',null,'r04-portrait-frame');frame.dataset.role='front';cell.prepend(frame);}
        portrait(frame,key,model,name(unit)+' 전투 포트레잇');
      }else{
        if(!frame){frame=node('div',null,'r04-portrait-frame');frame.dataset.role='front';frame.dataset.empty='true';cell.prepend(frame);}
        frame.setAttribute('aria-hidden','true');blink.remove(key);
      }
    }
    const widgetNames={louis:'BOLT CONTROL',rubelia:'SPIRIT LINK',borden:'LIVE BROADCAST',sirius:'TACTICAL ANALYSIS',risha:'BIO RESPONSE',baekha:'SWORD CONTROL'};
    const widgetSymbol={louis:'ϟ',rubelia:'◇',borden:'●',sirius:'⌖',risha:'∿',baekha:'Ⅲ'};
    function widgetHeader(label,symbol='◇'){
      const heading=node('h4',null,'r04-module-header');
      const mark=node('span',symbol,'r04-module-symbol');mark.setAttribute('aria-hidden','true');
      heading.append(mark,node('span',label));return heading;
    }
    function agentWidgets(unit){
      const panel=node('section',null,'r04-agent-widgets');
      const power=battle.powerDisplay(state,unit);
      if(power){
        panel.dataset.widget=unit.powerId;
        panel.classList.add('r04-mechanic-module');panel.append(widgetHeader(power.name));
        const list=node('dl',null,'r04-power-fields');
        for(const [label,value] of power.fields)list.append(node('dt',label),node('dd',String(value),'r04-number'));
        panel.append(list);return panel;
      }
      const records=data.assets?.widgets?.[unit.characterId];
      const key=unit.characterId;
      panel.dataset.widget=key;
      const leader=unit.id===state.battle.leaderId;
      const registeredPower=battle.powerNames[registration?.powerId];
      if(unit.cx?.A)panel.append(node('p','증폭 '+unit.cx.A));
      if(CX.by(key,1)&&unit.companion){
        const x=unit.cx,m=unit.companion;
        panel.append(widgetHeader({risha:'리샤 · 결속 방패',louis:'루이 · 볼트',baekha:'백하 · 어검'}[key]));
        const text=key==='risha'?['끈기 '+m.tenacity+' (잔여 '+m.carry+')',x.shield?'방패 소지':'방패 미소지','회복 '+m.roundHeal+' / 이전 '+m.previousHeal,'전담 '+Object.keys(m.intercept||{}).map(k=>name(state.battle.front.find(v=>v.id===k))).join(',')]:
        key==='louis'?[({off:'대기',support:'지원',combat:'전투',both:'양쪽'})[m.mode],'과충전 '+unit.zones.hand.filter(o=>o.definitionId===CX.by(key,41).definition).length,'충전 '+(x.round.charge||0)+'회']:
        ['검 '+x.S+' · 기본 '+x.B+' · 다음 +'+x.E,'참 '+x.N+'회',...Object.entries(x.keywords).map(([k,v])=>({sharp:'예리',ward:'수호',recover:'회수',absorb:'흡수',again:'재사용',pierce:'파쇄',pollute:'오염',bleed:'출혈'})[k]+v)];
        panel.append(node('p',text.join(' · '),'r04-module-value'));return panel
      }      if(widgetNames[key])panel.classList.add('r04-mechanic-module');
      panel.append(widgetHeader(widgetNames[key]??(leader?(registeredPower??'주인공 등록'):'공용 검증 편성'),widgetSymbol[key]));
      if(leader){
        panel.append(node('p',registration?.speciesId?(registeredPower?'등록 이능 검증을 시작해 연결':'이능 등록 대기'):'프롤로그에서 종족 등록 필요'));
        return panel;
      }
      if(!widgetNames[key])return panel;
      if(unit.companion&&key==='baekha'){
        panel.dataset.connection='live';
        const image=records?.find(record=>record.key==='swordcarrier');
        const slash=records?.find(record=>record.key==='slash');
        const list=node('ul',null,'r04-sword-slots');
        for(const [index,slot] of unit.companion.slots.entries()){
          const item=node('li');item.dataset.carrierSlot=String(index+1);
          item.dataset.carrierState=!slot?'stored':slot==='deployed'?'deployed':'guard';
          const target=state.battle.front.find(actor=>actor.id===slot);
          if(image){const art=node('img');art.src=image.image.src;art.alt='';art.dataset.widgetId=image.image.id;item.append(art);}
          item.append(node('strong','검 '+(index+1)),node('span',target?'방어 · '+name(target):slot==='deployed'?'전개':'수납'));list.append(item);
        }
        panel.append(node('p','전개 '+unit.companion.slots.filter(slot=>slot==='deployed').length+'/3','r04-module-value'),list);
        const count=node('div',null,'r04-slash-count');
        if(slash){const art=node('img');art.src=slash.image.src;art.alt='';art.dataset.widgetId=slash.image.id;count.append(art);}
        count.append(node('p','참 사용 '+unit.companion.slashes.length));panel.append(count);return panel;
      }
      if(unit.companion&&key==='rubelia'){
        panel.dataset.connection='live';
        const list=node('ul',null,'r04-spirit-cores');
        for(const record of records??[]){
          const value=unit.companion[record.key];
          const target=state.battle.front.find(actor=>actor.id===value?.target);
          const title=record.key==='onyx'?'오닉스':'페블스';
          const item=node('li');item.dataset.spirit=record.key;item.dataset.active=String(!!target);
          const image=node('img');image.alt='';image.src=record.image.src;image.dataset.widgetId=record.image.id;
          const order=battle.spiritCommand(record.key,value);
          const results=order?[[order.heal,'HP 회복'],[order.regeneration,'재생'],[order.block,'방어도'],
            [order.amount,statusLabels[order.status]??(order.status==='thorns'?'가시':'보호')],[order.counter,'반격 간접 피해']]
            .filter(([amount])=>amount).map(([amount,label])=>label+' '+amount):[];
          const summary=node('span',target?'배치 · '+name(target):'대기');
          const core=button('',()=>{
            if(state.pending&&!state.replay||drag?.active)return;
            const assigned=state.battle.log.findLast(event=>event.id<=state.cursor&&event.at==='spiritAssigned'&&event.owner===unit.id&&event.spirit===record.key);
            const cardEvent=assigned&&state.battle.log.find(event=>event.id===assigned.parent&&event.at==='cardPlayed');
            const instance=cardEvent&&Object.values(unit.zones).flat().find(card=>card.id===cardEvent.card);
            const description=value&&target?
              [value.definition||cardEvent?battle.definitionName(value.definition??cardEvent.definition)+((value.version??instance?.version)==='upgraded'?' +':''):null,
              name(unit)+' → '+name(target),record.key==='onyx'?'대상이 실제 HP 피해를 받고 생존하면 발동합니다.':
                '대상이 적격 공격을 받기 직전에 발동합니다.',
              results.join(' · '),
              '발동하면 복귀합니다. 미발동 예약은 다음 파티 턴 시작에 종료됩니다.'].filter(Boolean).join('\n'):'배치된 명령이 없습니다.';
            referenceDialog.replaceChildren(
              node('h2',title),node('p',description,'r04-reader-copy'),
              button('닫기',()=>referenceDialog.close()));
            referenceOrigin=core;referenceDialog.showModal();
          });
          core.append(image,node('strong',title),summary);
          if(value&&target)core.append(node('span',results.join(' · '),'r04-spirit-reservation'));
          item.append(core);list.append(item);
        }
        panel.append(list);return panel;
      }
      if(unit.companion&&key==='sirius'){
        panel.dataset.connection='live';
        const counts=['hand','draw','discard'].map(zone=>[zone,unit.zones[zone].filter(card=>battle.isDisruption(card.definitionId)).length]);
        const total=counts.reduce((sum,row)=>sum+row[1],0);
        const metric=node('p','교란 '+total,'r04-module-value');metric.dataset.present=String(total>0);
        const cells=node('div',null,'r04-disruption-cells');
        for(const [zone,count] of counts){
          const cell=node('span',zoneNames[zone]);cell.append(node('strong',String(count)));cells.append(cell);
        }
        panel.append(metric,cells);
        return panel;
      }
      if(unit.companion&&key==='risha'){
        panel.dataset.connection='live';
        const record=records?.find(item=>item.key==='tenacity');
        const meter=node('div',null,'r04-tenacity');
        if(record){const img=node('img');img.alt='';img.src=record.image.src;img.dataset.widgetId=record.image.id;meter.append(img);}
        meter.append(node('strong','끈기 '+unit.companion.tenacity,'r04-module-value'));
        panel.append(meter,node('p',null,'r04-bioline'));return panel;
      }
      if(unit.companion&&key==='borden'){
        panel.dataset.connection='live';panel.dataset.outcome=unit.companion.last??'';

        const progress=node('p','행운 '+unit.companion.luck+'/4','r04-module-value');
        panel.append(progress);
        const clovers=node('div',null,'r04-luck-pips');clovers.setAttribute('aria-hidden','true');
        for(let index=0;index<4;index++){
          const clover=node('span','♣');clover.dataset.active=String(index<unit.companion.luck);clovers.append(clover);
        }
        panel.append(clovers,node('p','베테랑해결사 미스터보 · '+root.Reboot04Frontline.bordenAbilities[unit.companion.passive],'r04-broadcast-caption'));
        const result={failure:'불발',success:'성공',jackpot:'대박'}[unit.companion.last];
        panel.append(node('p',result??'판정 대기','r04-luck-result'));
        return panel;
      }
      if(unit.companion&&key==='louis'){
        panel.dataset.connection='live';panel.dataset.mode=unit.companion.mode;
        const mode=unit.companion.mode;
        const label={off:'대기',combat:'전투 모드',support:'지원 모드',both:'동시 활성'};
        panel.append(node('p',label[mode]+' · '+root.Reboot04Frontline.abilities[unit.companion.passive],'r04-louis-caption'));
        const list=node('ul',null,'r04-widget-icons');
        for(const record of records??[]){
          const item=node('li',record.name);
          item.dataset.active=String(mode==='both'||record.key===mode+'-mode');
          const image=node('img');image.alt='';image.src=record.image.src;image.dataset.widgetId=record.image.id;item.prepend(image);list.append(item);
        }
        panel.append(list);return panel;
      }
      panel.dataset.connection='unlinked';
      const reason={louis:'전투·지원 모드 판정 미연결',rubelia:'배치 대상·명령 미연결',borden:'행운·판정 미연결',
        sirius:'이 편성의 교란 판정 미연결',risha:'끈기 총량 미연결',baekha:'배치·고유 참 기록 미연결'};
      if(key==='borden')panel.append(node('p','베테랑해결사 미스터보'));
      panel.append(node('p',reason[key],'r04-widget-status'));
      const list=node('ul',null,'r04-widget-icons');
      const items=key==='baekha'&&records?[
        ...Array.from({length:3},(_,index)=>({...records.find(record=>record.key==='swordcarrier'),slot:index+1})),
        records.find(record=>record.key==='slash')]:records??[];
      for(const record of items){
        const item=node('li');
        item.dataset.assetRole=record.key;
        if(record.slot)item.dataset.carrierSlot=String(record.slot);
        const image=node('img');image.src=record.image.src;image.alt='';image.dataset.widgetId=record.image.id;
        item.append(image,node('span',record.slot?'검 '+record.slot:record.name));list.append(item);
      }
      if(key==='borden')for(let i=0;i<4;i++){
        const item=node('li','♣','r04-clover');item.setAttribute('aria-hidden','true');list.append(item);
      }
      if(key==='risha'){
        const line=node('span',null,'r04-bioline');line.setAttribute('aria-hidden','true');panel.append(line);
      }
      if(list.childElementCount)panel.append(list);
      return panel;
    }
    function meter(value,max,label,css){
      const bar=node('meter',null,css);bar.min=0;bar.max=max;bar.value=value;
      bar.setAttribute('aria-label',label);bar.setAttribute('aria-valuetext',value+' / '+max);
      return bar;
    }
    const imageCues=new Map();
    function cueImages(published,skip,fresh){
      if(!P)return;
      if(skip||fresh||!display.effects||motion.matches){imageCues.clear();return}
      const now=performance.now(),speed=display.replaySpeed||1;
      for(const u of state.battle.enemies){
        if(!root.RPG.EnemyData.lab?.units[u.enemy.definitionId])continue;
        const hit=published.some(x=>x.at==='hpLost'&&x.target===u.id&&['attack','indirect'].includes(x.damageType));
        const action=published.find(x=>x.source===u.id&&x.mechanic==='action');
        if(u.enemy.hidden||!u.hp){imageCues.delete(u.id);continue}
        const old=imageCues.get(u.id);
        if(hit){
          const start=old?.key==='HIT'&&old.until>now?old.start:now;
          imageCues.set(u.id,{start,key:'HIT',until:Math.min(start+300/speed,now+120/speed)});
        }else if(action&&!(old?.key==='HIT'&&old.until>now))
          imageCues.set(u.id,{key:P.action(u,action),until:now+360/speed});
      }
    }
    function paintEnemy(u,img){
      const b=state.battle;
      function show(){
        if(!img.parentNode)return;
        const now=performance.now(),cue=imageCues.get(u.id),left=(cue?.until||0)-now;
        const blink=display.blink&&!motion.matches&&!u.enemy.hidden&&u.hp>0;
        const phase=(now+490*b.enemies.indexOf(u))%4200;
        const key=left>0?cue.key:blink&&phase<90?'BLINK':null;
        const path=P.frame(b,u,key);
        if(!path)return;
        if(img.dataset.frame!==path){img.dataset.frame=path;img.src=root.R04Textures?.[path]||path}
        if(left>0||blink)root.setTimeout(()=>{if(img.isConnected)show()},Math.ceil(left>0?left:phase<90?90-phase:4200-phase)+1);
      }
      show();
    }
    function unitPanel(unit,enemy){
      const element=node('article',null,enemy?'r04-enemy':'r04-agent');
      element.dataset.unit=enemy?alias(unit.id):unit.id;
      element.dataset.selected=String(unit.id===state.battle.selected);
      element.dataset.ko=String(unit.hp===0);
      element.dataset.hp=String(unit.hp);element.dataset.maxHp=String(unit.maxHp);
      const title=node('h3',name(unit),'r04-name');
      const identity=enemy?null:node('div',null,'r04-identity');
      if(identity){
        const face=node('div',null,'r04-portrait-cell');
        identity.append(face);
        const body=node('div',null,'r04-agent-body');
        const head=node('div',null,'r04-agent-head');
        const ap=node('span',null,'r04-ap');
        ap.setAttribute('role','img');ap.setAttribute('aria-label','순발력 '+unit.energy);
        for(let i=0;i<Math.max(3,unit.energy);i++){
          const pip=node('span',null,'r04-ap-pip');
          pip.dataset.filled=String(i<unit.energy);ap.append(pip);
        }
        ap.append(node('span',String(unit.energy),'r04-ap-value r04-number'));
        head.append(title,ap);body.append(head,agentWidgets(unit));identity.append(body);
        element.append(identity);
        paintAgent(element,identity,unit);
        const owner=state.battle.front.find(actor=>actor.characterId==='rubelia'&&actor.companion);
        const master=state.battle.front.find(actor=>actor.characterId==='baekha'&&actor.companion);
        const guards=0;
        if(guards)face.append(node('p','검 방어 '+guards,'r04-spirit-markers'));
        const assignments=['onyx','pebbles'].filter(key=>owner?.companion[key]?.target===unit.id);
        if(assignments.length){
          const markers=node('div',null,'r04-spirit-markers');face.append(markers);
          for(const key of assignments){
            const record=data.assets?.widgets?.rubelia?.find(item=>item.key===key);
            if(!record)continue;
            const icon=node('img');icon.src=record.image.src;icon.alt=key==='onyx'?'오닉스':'페블스';
            markers.append(icon);
          }
        }
      }else element.append(title);
      if(enemy){
        const space=node('div',null,'r04-enemy-portrait');
        space.dataset.sourceWidth='1024';space.dataset.sourceHeight='1024';
        space.setAttribute('aria-hidden','true');element.append(space);
        if(P&&root.RPG.EnemyData.lab?.units[unit.enemy.definitionId]&&unit.enemy.life&&!unit.enemy.retired){
          if(P.plan(unit).startsWith('H-B02/'))space.append(node('strong','구역 '+'ABC'[unit.enemy.slot-1]+(unit.hp?'':' 파괴'),'ri-zone'));else {const image=node('img');image.alt='';space.append(image);paintEnemy(unit,image);}
        }
      }
      const vitals=node('div',null,'r04-vitals');
      const vitalValues=node('div',null,'r04-vital-values');
      vitalValues.append(node('p','HP '+unit.hp+' / '+unit.maxHp,'r04-number r04-hp-copy'),
        node('p','방어도 '+unit.block,'r04-number r04-block-copy'));
      vitals.append(vitalValues);
      const health=node('span',null,'r04-hp-track'),fill=node('span',null,'r04-hp-fill');
      fill.style.transform='scaleX('+unit.hp/unit.maxHp+')';health.append(fill);
      health.setAttribute('aria-hidden','true');
      vitals.append(health);
      const statuses=Object.entries(unit.statuses).filter(([key])=>statusLabels[key]).map(([key,x])=>statusLabels[key]+' '+x.stacks);
      const list=node('div',null,'r04-status-list');
      if(statuses.length){
        for(const [id,status] of Object.entries(unit.statuses)){
          if(!statusLabels[id])continue;
          const label=statusLabels[id]+' '+(status.duration??status.stacks);
          list.append(codex?.entries.some(entry=>entry.id===id)?
            button(label,event=>openCodex(id,event.currentTarget),!!state.pending):node('span',label));
        }
      }
      if(!state.replay&&unit.companion?.drawLockedTurn===state.battle.turn){
        const label=node('span','드로우 제한');
        label.title='검세 정돈 또는 검로 읽기. 이번 파티 턴 동안 추가 드로우가 차단됩니다.';
        list.append(label);
      }
      if(state.replay)for(const [id,amount] of publicBoard?.replayNotices.get(unit.id)??[]){
        if(statusLabels[id])list.append(button(statusLabels[id]+' +'+amount,event=>openCodex(id,event.currentTarget)));
      }
      if(!unit.hp){
        list.append(enemy?node('p','전투 불능','r04-intent'):node('p','SIGNAL LOST','r04-signal-lost'));
      }
      element.append(vitals);
      if(!enemy){
        const metadata=node('div',null,'r04-agent-metadata');
        const relicRow=node('div',null,'r04-agent-relics');
        const badges=relicStrip(unit);
        if(badges)relicRow.append(badges);
        const law=state.replay?null:state.battle.enemies.find(enemy=>enemy.hp>0&&enemy.enemy.definitionId==='absolute_enforcer')
          ?.enemy.law?.[unit.id];
        if(law){
          const labels={'no-attack':'공격 금지','no-block':'방호 금지','no-boss':'불경 금지','no-minion':'권속 훼손 금지'};
          const marker=node('span',labels[law.kind]+(law.executed?' · 집행됨':''),'r04-enemy-mechanic');
          marker.setAttribute('aria-label','현재 규약 '+marker.textContent);list.append(marker);
        }
        metadata.append(list,relicRow);element.append(metadata);
      }
      if(enemy){
        const details=node('div',null,'r04-enemy-details');
        if(!state.replay){
          const record=unit.enemy;
          const counters={ward:'역장',plates:'장갑판',rage:'격노',charge:'축압',pressure:'압력',power:'전력',energy:'축적'};
          for(const [key,label] of Object.entries(counters))
            if(record?.[key]>0)list.append(node('span',label+' '+record[key],'r04-enemy-mechanic'));
          for(const trait of record?.traits??[])
            list.append(node('span',battle.traits[trait],'r04-enemy-mechanic'));
          if(record?.phase===2)list.append(node('span','페이즈 2','r04-enemy-mechanic'));
          if(record?.critical)list.append(node('span','임계 대기','r04-enemy-mechanic'));
        }
        details.append(list);element.append(details);
        const intent=!state.replay&&!unit.enemy.hidden?battle.enemyIntent(state,unit):null;
        if(research){
          const e=unit.enemy;
          if(e.hidden){
            delete element.dataset.hp;delete element.dataset.maxHp;
            vitals.replaceChildren(node('span','HP  ? / ?'));list.replaceChildren(node('span','미식별'));
          }else if(!state.replay){
            const flags=[e.parent?'부속 개체':'',e.link?'연결':'',e.window?'집중 붕괴':'',e.mantle?'방호':'',e.percent?'허용 '+(e.used||0)+' / '+Math.max(1,Math[state.battle.en11.rounding](unit.maxHp*e.percent/100)):'',P.plan(unit)==='L-B04'?'직접 피해 면역':'',e.critical?'방출 대기':'',e.shelter?'피난':''];
            for(const label of flags.filter(Boolean))list.append(node('span',label,'r04-enemy-mechanic'));
          }
        }
        const preview=node('div',null,'r04-enemy-preview');
      if(state.replay)preview.append(node('span','행동 재생 중','r04-intent r04-playback-intent'));
        if(intent){
          const parts=describeIntent(intent,unit);
          const canInspect=()=>!selected&&!drag&&!supporting&&!state.pending&&!state.replay&&
            !referenceDialog.open&&!keywordDialog.open&&!dialog.open&&performance.now()>=linkQuietUntil;
          const control=button('',()=>{if(canInspect())effects.manual(plan(unit));});
          control.setAttribute('aria-label',parts.map(part=>part.text).join(' / '));
          for(const part of parts){
            const line=node('span',part.text);line.dataset.intentTone=part.tone;control.append(line);
          }
          control.className='r04-intent r04-intent-lookup';
          control.addEventListener('focusin',()=>{if(canInspect())effects.manual(plan(unit));});
          control.addEventListener('focusout',effects.cancelLink);
          element.addEventListener('pointerenter',()=>{if(canInspect())effects.manual(plan(unit));});
          element.addEventListener('pointerleave',effects.cancelLink);
          preview.append(control);
        }
        element.append(preview);
      }
      if(!enemy){
        const zones=node('div',null,'r04-zone-buttons');
        for(const [zone,label] of Object.entries(zoneNames)){
          const control=button('',()=>{
            effects.cancelLink();
            if(state.pending||supporting||selected||drag||state.replay)return;
            hover=null;activeZone={id:unit.id,zone};zoneTrigger=control;collapsed=false;
            updateInput();
          });
          control.append(node('span',label),node('strong',String(unit.zones[zone].length),'r04-number'));
          control.dataset.zone=zone;
          control.setAttribute('aria-label',name(unit)+' '+label+' '+unit.zones[zone].length);
          zones.append(control);
        }
        element.append(zones);
      }
      const badge=node('span',null,'r04-drop-mark');
      badge.setAttribute('aria-hidden','true');element.append(badge);
      const target=button('대상 선택',()=>safe(()=>pickTarget(unit.id)));
      target.className='r04-target-control';target.setAttribute('aria-label',name(unit)+' 대상 선택');target.hidden=true;
      const actions=node('div',null,'r04-unit-actions');actions.append(target);
      let switcher=null;
      if(!enemy){
        switcher=button('전환',()=>safe(()=>commit({type:'select',actorId:unit.id})),
          unit.hp===0||!!unit.captive||state.battle.selected===unit.id||!!state.result||!!state.replay||!!state.pending);
        switcher.setAttribute('aria-label',name(unit)+' 전환');actions.append(switcher);
      }
      if(enemy)element.querySelector('.r04-enemy-preview').append(actions);
      else element.append(actions);
      element.addEventListener('click',event=>{
        if(event.target.closest('button,a,summary,input')||drag)return;
        if(!target.hidden){target.click();return;}
        if(switcher&&!switcher.hidden&&!switcher.disabled)switcher.click();
      });
      targets.set(unit.id,{element,identity,badge,target,switcher,name:name(unit)});
      return element;
    }
    const zoneNames={draw:'뽑을 카드',hand:'손패',discard:'버린 카드',exhaust:'소멸된 카드'};
    function plan(unit){
      const intent=unit.enemy.hidden?null:battle.enemyIntent(state,unit);
      return {source:unit.id,effects:intent?.stunned?[]:intent?.effects??[]};
    }
    function scanBattle(){
      const expected=state;
      root.requestAnimationFrame(()=>root.requestAnimationFrame(()=>{
        if(state!==expected||!ui.isConnected||dialog.open||recoveryDialog.open||state.replay||state.pending||state.result||
          selected||drag||supporting||activeZone)return;
        effects.auto(state.battle.enemies.filter(unit=>unit.hp>0).map(plan));
      }));
    }
    function describeIntent(intent,actor){
      if(intent.stunned)return [{text:'행동 불가',tone:'neutral'}];
      const units=[...state.battle.front,...state.battle.enemies];
      const shown=intent.effects.map(effect=>{
        const label=effect.kind==='damage'?'공격':effect.kind==='block'?'방어':effect.kind==='heal'?'회복':
          effect.kind==='status'?statusLabels[effect.key]??'상태':null;
        if(!label)return null;
        const amount=effect.amount===null?'':(' '+effect.amount+(effect.hits>1?'×'+effect.hits:''));
        const forecast=effect.expected!=null&&effect.amount!==effect.expected?' (미사용 가정 '+effect.expected+')':'';
        const targets=effect.targets.map(id=>units.find(unit=>unit.id===id)).filter(Boolean);
        const random=effect.scope==='random'&&(effect.kind==='damage'||!targets.length);
        const target=random?'무작위':targets.length===1&&targets[0]===actor?'자신':
          effect.scope==='all'&&targets.length?(targets.every(unit=>unit.side==='party')?'아군 전체':
            targets.every(unit=>unit.side==='enemy')?'적 전체':'전체'):
          targets.map(name).join(', ');
        const tone=effect.kind==='damage'?'attack':effect.kind==='block'?'defense':
          effect.kind==='heal'||['strength','dexterity','regeneration','protection','immunity','taunt'].includes(effect.key)?'recovery':'warning';
        return {text:label+amount+(target?' · '+target:'')+forecast,tone};
      }).filter(Boolean);
      const special=specialIntents[intent.action]??({capture:'감금',assemble:'생산',service:'정비',ward:'개전 방호',sow:'파종',wait:'대기',charge:'돌진',sweep:'휩쓸기',cross:'가로지르기',rest:'회복',cast:'수막',alarm:'경보',deploy:'덮개 배치',release:'방출',command:'지휘',summon:'소환',detonate:'기폭',devour:'흡수'})[intent.action];
      if(special){
        const chosen=units.find(unit=>unit.id===intent.chosen);
        shown.unshift({text:special+(chosen?' · '+name(chosen):''),tone:'neutral'});
      }
      return shown.length?shown:[{text:'특수 행동',tone:'neutral'}];
    }
    function closeZone(){
      const focus=zoneTrigger;
      activeZone=null;zoneTrigger=null;updateInput();
      const destination=mobile.matches?cards.values().next().value??dockToggle:focus;
      destination?.focus({preventScroll:true});
    }
    function cardText(container,card,face){
      const record=faces[card.definitionId]?.[card.version];
      const terms=node('div',null,'r04-card-terms');
      if(face.charge)terms.append(keyword('charge','충전'));
      const keywords=new Set(face.keywords??[]);
      for(const effect of face.effects){
        if(['generate','cleanse','dispel'].includes(effect.type))keywords.add(effect.type);
        if(effect.type==='cleanseHarmful')keywords.add('cleanse');
      }
      for(const id of keywords){
        const copy=presentation.keywordCopy[id];
        if(copy)terms.append(keyword(id,copy[0]));
      }
      if(terms.childElementCount)container.append(terms);
      const raw=displayText.effect(record?.effect??face.text);
      const text=record?.effect&&Object.values(battle.contentGroups).some(ids=>ids.includes(card.definitionId))
        ?presentation.contentDescription(face):presentation.cardDescription(raw,record?.effect?card.definitionId:null);
      // Composite source faces supply charge as their own accessible term.
      const copy=face.charge?text.replace(/(?:^|\n)충전합니다\.(?=\n|$)/u,'').trim():text;
      if(copy&&!(card.definitionId==='fragment'&&copy==='사용 시 소멸'))container.append(node('p',copy,'r04-card-effect'));
    }
    function keyword(id,label){
      const control=button(label+'.',event=>openCodex(id,event.currentTarget),!!state.pending);
      control.className='r04-keyword-link';return control;
    }
    function viewZone(){
      const unit=state.battle.front.find(entry=>entry.id===activeZone.id);
      const cards=[...unit.zones[activeZone.zone]].sort((a,b)=>battle.definitionName(a.definitionId).localeCompare(battle.definitionName(b.definitionId),'ko')||
        a.version.localeCompare(b.version)||a.id.localeCompare(b.id));
      const body=node('div',null,'r04-analysis-body');
      body.append(node('h3',name(unit)+' · '+zoneNames[activeZone.zone]+' '+cards.length));
      if(!cards.length)body.append(node('p','이 영역에 카드가 없습니다.'));
      const groups=new Map();
      for(const card of cards){
        const key=JSON.stringify([card.definitionId,card.version,card.generated,card.temporary]);
        if(!groups.has(key))groups.set(key,[]);
        groups.get(key).push(card);
      }
      for(const group of groups.values()){
        const card=group[0];
        const cardView=battle.pileCardInfo(state,unit,card);
        const copy=node('details',null,'r04-pile-item');
        const label=[battle.definitionName(card.definitionId)+(card.version==='upgraded'?' +':''),
          card.generated?'생성':'',Object.keys(card.temporary??{}).length?'임시 보정':''].filter(Boolean).join(' · ');
        const summary=node('summary');
        if(art[card.definitionId]){
          const image=node('img');image.src=art[card.definitionId];image.alt='';summary.append(image);
        }
        const text=node('span',null,'r04-pile-copy');
        const title=node('strong',label);
        title.dataset.upgrade=String(card.version==='upgraded');
        text.append(title,node('span','×'+group.length+' · 순발력 '+cardView.cost+' · '+(rarities[cardView.rarity]??cardView.rarity)));
        summary.append(text);copy.append(summary);cardText(copy,card,cardView.face);
        if(group.length>1)copy.append(node('p',group.map(instance=>instance.id).join(' · '),'r04-pile-instances'));
        body.append(copy);
      }
      const actions=node('div',null,'r04-analysis-actions');
      actions.append(button('조회 닫기',closeZone));
      analysis.append(body,actions);
    }

    function logRow(event){
      const item=node('li',events[event.at]??event.at);
      if(event.at==='relicTriggered')item.append(node('span',' · '+(root.Reboot04RelicDefinitions?.[event.relic]?.name_ko??'')));
      else if(event.amount!==undefined)item.append(node('span',' '+event.amount,event.at==='attackHit'?'r04-damage':'r04-number'));
      const affected=targets.get(event.target)?.name;
      if(affected)item.append(doc.createTextNode(' · '+affected));
      return item;
    }
    function logPanel(){
      const log=node('section',null,'r04-log');
      const bar=node('div',null,'r04-log-bar');
      bar.append(node('h2','TACTICAL LOG'));
      const published=state.battle.log.filter(e=>e.id<=state.cursor);
      const recent=published.filter(e=>Object.hasOwn(events,e.at)).at(-1);
      const summary=node('p',recent?(events[recent.at]+(recent.amount===undefined?'':' '+recent.amount)):'전투 진행 중');
      const details=node('details',null,'r04-log-pop');
      details.open=logOpen;
      const label=node('summary','전체 기록');
      const records=node('ol');
      records.append(...published.map(logRow));
      details.append(label,records);
      details.addEventListener('toggle',()=>{logOpen=details.open;});
      bar.append(summary,details);log.append(bar);return log;
    }
    function relicStrip(unit){
      const owner=unit?.id??null;
      const items=state.battle.canonRelics?.items.filter(item=>item.owner===owner)??[];
      if(!items.length)return null;
      const line=node('section',null,'r04-relic-strip');
      line.dataset.relicOwner=owner??'party';
      const label=unit?'보유 유물':'PARTY RELICS';
      line.setAttribute('aria-label',label);
      if(!unit)line.append(node('strong',label));
      for(const item of items.slice(0,1)){
        const def=root.Reboot04RelicDefinitions[item.id];
        const icon=button('',event=>openRelics([item],event.currentTarget),!!state.pending);
        icon.dataset.relic=item.id;icon.setAttribute('aria-label',def.name_ko);
        const image=node('img');image.src=def.src;image.alt='';icon.append(image);line.append(icon);
      }
      if(items.length>1)line.append(button('+'+(items.length-1),event=>openRelics(items,event.currentTarget),!!state.pending));
      return line;
    }
    function openRelics(items,origin){
      if(!items.length||state.pending||drag?.active||supporting||targetReady)return;
      effects.cancelLink();
      const header=node('header',null,'r04-dev-menu-header');
      header.append(node('h2','유물 상세'),button('닫기',()=>referenceDialog.close()));
      const content=node('div',null,'r04-relic-details');
      for(const item of items){
        const def=root.Reboot04RelicDefinitions[item.id];
        const unit=[...state.battle.front,...state.battle.rear].find(unit=>unit.id===item.owner);
        const entry=node('article');
        const icon=node('img');icon.src=def.src;icon.alt='';
        const owner=unit?(unit.row==='rear'?presentation.characterName(unit.characterId):name(unit)):'파티 공유';
        const identity=node('div',null,'r04-relic-detail-identity');
        identity.append(node('h3',def.name_ko),node('p',def.rarity+' · '+owner,'r04-relic-detail-owner'));
        entry.append(icon,identity,node('p',def.approved_l1,'r04-reader-copy'));
        if(['P04','P06','P15'].includes(def.code))
          entry.append(node('p','남은 발동 '+((def.code==='P04'?2:1)-item.uses)+'회','r04-relic-counter'));
        if(['P11','P17'].includes(def.code))
          entry.append(node('p',item.lastTurn===state.battle.turn?'이번 턴 발동 완료':'이번 턴 발동 가능','r04-relic-counter'));
        if(def.code==='P02')entry.append(node('p',item.uses?'이번 전투 발동 완료':'발동 기회 1회','r04-relic-counter'));
        content.append(entry);
      }
      referenceDialog.replaceChildren(header,content);referenceOrigin=origin;referenceDialog.showModal();
    }
    function operation(){
      const element=node('section',null,'r04-operation');
      const last=state.communications.entries.at(-1);
      element.setAttribute('aria-label','OPERATION');
      const line=data.lines?.find(row=>row.id===last?.id.split('--')[0]);
      element.append(node('h2','OPERATION'));
      if(last){
        const channel=line?.channel?.startsWith('FIELD')?'FIELD':line?.channel?.startsWith('SYSTEM')?'SYSTEM':'REMOTE';
        element.dataset.channel=channel;
        const pair=presentation.remoteFace(data.assets??{},line?.speaker_id,line?.expression_e5);
        if(pair.asset){
          const frame=node('div',null,'r04-comms-portrait r04-portrait-frame');frame.dataset.role='remote';
          portrait(frame,'remote:'+line.speaker_id,pair,'');element.append(frame);
        }
        const text=node('div',null,'r04-operation-copy');
        text.tabIndex=0;
        const speech=node('p',null,'r04-current-speech');
        speech.setAttribute('aria-label',displayText.roles(last.text));
        text.append(node('strong',presentation.characterName(last.speaker)??(channel==='SYSTEM'?'시스템':'통신') ),
          node('span',channel,'r04-comms-channel'),speech);
        effects.type(last.id,displayText.roles(last.text),speech,animateCommunication===last.id);
        const wave=node('span',null,'r04-comms-wave');
        wave.setAttribute('aria-hidden','true');
        const full=button('전문',()=>{
          effects.cancelLink();effects.stopTyping(true);speech.textContent=displayText.roles(last.text);
          if(text.scrollHeight<=text.clientHeight){text.focus({preventScroll:true});return;}
          referenceDialog.replaceChildren(node('h2',presentation.characterName(last.speaker)??'통신'),
            node('p',last.text,'r04-reader-copy'),button('닫기',()=>referenceDialog.close()));
          referenceOrigin=full;referenceDialog.showModal();
        });
        full.className='r04-comms-full';
        element.append(text,wave,full);
      }else {
        element.dataset.channel='STANDBY';
        element.append(node('p','STANDBY','r04-comms-standby'));
      }
      return element;
    }
    function beginSupport(){
      const op=battle.supportInfo(state);
      if(op.status!=='READY')return;
      if(op.targetMode==='allAllies'){safe(()=>commit({type:'support',actorId:op.unit.id,actionId:op.actionId}));return;}
      effects.cancelLink();activeZone=null;selected=null;hover=null;mobileDetail=false;targetReady=false;collapsed=false;
      supporting=!supporting;updateInput();
    }
    function operator(){
      const element=node('section',null,'r04-operator');
      const model=battle.supportInfo(state);
      element.setAttribute('aria-label','OPERATOR');element.dataset.status=model.status;
      element.append(node('h2','OPERATOR'));
      if(!model.unit){
        const inactive=node('div',null,'r04-operator-inactive');
        inactive.append(node('strong','미편성'),node('span',model.status,'r04-operator-status'));
        element.append(inactive);
        return element;
      }
      const profile=node('div',null,'r04-operator-profile');
      const frame=node('div',null,'r04-portrait-frame');frame.dataset.role='rear';
      const status=node('div',null,'r04-operator-profile-status');
      status.append(node('h3',model.unit?presentation.characterName(model.unit.characterId):'미편성','r04-name'),
        node('p',model.status,'r04-operator-status'),
        node('p',model.unit?'잔여 사용 '+model.remaining+' / '+model.total+'회':'잔여 사용 —','r04-number'));
      if(model.unit)status.append(meter(model.remaining,model.total,'지원 잔여 사용','r04-support-meter'));
      if(!model.unit)status.append(node('p',model.reason,'r04-operator-reason'));
      profile.append(frame,status);element.append(profile);
      if(model.unit){
        const badges=relicStrip(model.unit);
        if(badges)element.append(badges);
        portrait(frame,'operator:'+model.unit.characterId,presentation.operatorFace(data.assets??{},model.unit),
          presentation.characterName(model.unit.characterId)+' 지원 포트레잇');
        const panels=node('div',null,'r04-operator-abilities');
        for(const ability of data.support??[]){
          if(ability.owner_id!==model.unit.characterId)continue;
          const active=ability.kind==='active';
          const panel=node('section',null,'r04-ability-info');panel.dataset.kind=ability.kind;
          const actions=node('div',null,'r04-ability-actions');
          const effect=ability.approved_original_effect;
          const copy=codex?.operators[ability.lookup_key]??[effect];
          panel.append(node('h3',active?'발동형 지원':'상시 능력'),node('h4',ability.name),node('p',copy[0],'r04-ability-core'));
          if(!active&&!model.passive)panel.append(node('p','검증 상태 · 미연결','r04-ability-diagnostic'));
          if(active){
            const activate=button(model.borrowed?'무료 지원 추첨':model.targetMode==='allAllies'?'전원 지원':'지원 대상 선택',beginSupport,model.status!=='READY');
            activate.className='r04-support-button';
            panel.append(node('p',model.reason,'r04-ability-state'));actions.append(activate);
          }
          actions.append(button('효과 전문',event=>{
            if(state.pending&&!state.replay)return;
            if(state.replay){
              referenceDialog.replaceChildren(node('h2',ability.name),node('p',copy.join('\n'),'r04-reader-copy'),
                button('닫기',()=>referenceDialog.close()));
              referenceOrigin=event.currentTarget;referenceDialog.showModal();return;
            }
            readerFocus=event.currentTarget;readerScroll=analysis.querySelector('.r04-analysis-body')?.scrollTop??0;reading={ability,copy};updateInput();focusReader();
          },!!state.pending));panel.append(actions);panels.append(panel);
        }
        element.append(panels);
      }else{
        frame.setAttribute('aria-hidden','true');frame.dataset.empty='true';
      }
      return element;
    }

    const codexView={category:0,query:''};
    let codexFocus=null;
    keywordDialog.addEventListener('close',()=>{
      if(codexFocus?.isConnected)codexFocus.focus({preventScroll:true});
      else if(!state?.pending)ui.querySelector('[data-slot="15"] button')?.focus({preventScroll:true});
      codexFocus=null;
    });
    function openCodex(id,origin){
      if(!codex||state.pending||drag?.active)return;
      effects.cancelLink();codexFocus=origin;
      const entry=codex.entries.find(row=>row.id===id&&row.visibility==='public');
      if(entry){codexView.category=entry.category;codexView.query='';}
      const header=node('header',null,'r04-codex-header');
      const title=node('h2','키워드 사전');title.id='r04-codex-title';title.tabIndex=-1;
      const close=button('닫기',()=>keywordDialog.close());header.append(title,close);
      const search=node('input',null,'r04-codex-search');
      search.type='search';search.placeholder='키워드 검색';search.setAttribute('aria-label','키워드 검색');
      search.value=codexView.query;
      const filters=node('nav',null,'r04-codex-tabs'),list=node('ul',null,'r04-codex-results');
      filters.setAttribute('aria-label','키워드 분류');list.setAttribute('aria-label','키워드 정의');list.tabIndex=0;
      for(const [index,label] of codex.categories.entries()){
        const filter=button('',()=>{codexView.category=index;fill();});
        filter.setAttribute('aria-label',label);
        const [scope,kind]=label.split(' ');
        filter.append(node('span',scope),' ',node('span',kind));
        filters.append(filter);
      }
      function fill(selected=null){
        const clean=value=>value.normalize('NFKC').replace(/\s+/gu,'').toLowerCase();
        const query=clean(codexView.query);
        list.replaceChildren();
        for(const [index,filter] of [...filters.children].entries())filter.setAttribute('aria-pressed',String(index===codexView.category));
        let destination;
        for(const row of codex.entries){
          if(row.visibility!=='public'||row.category!==codexView.category||
            (query&&![row.name,row.owner,row.definition,...(row.aliases??[])].some(value=>value&&clean(value).includes(query))))continue;
          const item=node('li',null,'r04-codex-entry');item.dataset.term=row.id;
          const icon=node('span',row.category>=2?'◇':'◈','r04-codex-icon');icon.setAttribute('aria-hidden','true');
          const widget=row.id==='tenacity'?data.assets?.widgets?.risha?.find(record=>record.key==='tenacity'):null;
          if(widget){const image=node('img');image.src=widget.image.src;image.alt='';icon.replaceChildren(image);}
          const copy=node('div');copy.append(node('h3',row.name));
          if(row.owner)copy.append(node('small',row.owner));
          copy.append(node('p',row.summary??row.definition,'r04-reader-copy'));
          if(row.summary&&row.summary!==row.definition){
            const details=node('details');details.append(node('summary','상세 규칙'),node('p',row.definition,'r04-reader-copy'));
            copy.append(details);
          }
          item.append(icon,copy);list.append(item);
          if(row.id===selected){item.dataset.highlight='true';destination=item;}
        }
        if(!list.childElementCount)list.append(node('li','공개된 검색 결과가 없습니다.','r04-codex-empty'));
        list.scrollTop=0;
        if(destination)root.requestAnimationFrame(()=>{list.scrollTop=destination.offsetTop;});
      }
      search.addEventListener('input',()=>{codexView.query=search.value;fill();});
      keywordDialog.replaceChildren(header,search,filters,list);
      keywordDialog.showModal();title.focus({preventScroll:true});fill(entry?.id);
    }
    function focusReader(){analysis.querySelector('.r04-reader-heading')?.focus({preventScroll:true});}
    function closeReading(){
      const origin=readerFocus;
      reading=null;readerFocus=null;updateInput();
      const restoredBody=analysis.querySelector('.r04-analysis-body');
      if(restoredBody)restoredBody.scrollTop=readerScroll;
      const control=origin?.isConnected?origin:analysis.querySelector('button')??cards.get(selected)??dockToggle;
      control?.focus({preventScroll:true});
    }
    function showReading(){
      const body=node('div',null,'r04-analysis-body');
      const actions=node('div',null,'r04-analysis-actions r04-reader-actions');
      actions.append(button('닫기',closeReading));analysis.append(body,actions);
      const heading=node('h3',reading.ability.name,'r04-reader-heading');
      heading.tabIndex=-1;body.append(heading,node('p',reading.copy[1]??reading.copy[0],'r04-reader-copy'));
      const rules=reading.copy[2]??(reading.copy.length===1?reading.ability.approved_original_effect:null);
      if(rules){
        const detail=node('details');detail.append(node('summary','세부 규칙'),node('p',rules,'r04-reader-copy'));
        body.append(detail);
      }
    }
    function updateInput(){
      if(!analysis?.isConnected)return;
      if(state.replay){
        dock.dataset.mode='REPLAY';dock.dataset.collapsed='false';dockLabel.textContent='TACTICAL DOCK · 적 행동 재생';
        dockToggle.hidden=true;handAnalysis.dataset.detail=String(mobile.matches);
        const heading=node('h2','ANALYSIS');
        const body=node('div',null,'r04-analysis-body r04-replay-controls');
        body.append(node('p','적 행동 재생 · 전투 입력 잠금'));
        const pace=node('select');pace.setAttribute('aria-label','적 재생 속도');
        for(const [value,label] of [[1,'1×'],[2,'2×'],[0,'간략']]){
          const option=node('option',label);option.value=String(value);pace.append(option);
        }
        pace.value=String(display.replaySpeed);
        pace.addEventListener('change',()=>{
          display.replaySpeed=Number(pace.value);
          try{root.localStorage.setItem(displayKey,JSON.stringify(display));}catch{}
          stopReplay();queueReplay();
        });
        body.append(pace,button('건너뛰기',()=>safe(()=>replayFrame(true))));
        if(manualReplay)body.append(button('다음 사건',()=>safe(()=>replayFrame(false))),button('연속 재생',()=>setManualReplay(false)));
        analysis.replaceChildren(heading,eventSignal,body);
        return;
      }
      analysis.dataset.mandatory=String(!!state.pending);
      const dragging=!!drag?.active;
      const id=dragging?drag.id:selected??hover;
      const info=id?battle.cardInfo(state,id):null;
      const chosen=selected?battle.cardInfo(state,selected):null;
      const op=supporting?battle.supportInfo(state):null;
      ui.dataset.dragging=String(dragging);
      for(const panel of ui.querySelectorAll('[data-widget="borden"]'))
        panel.dataset.reserved=String(luckReserved&&chosen?.actor.characterId==='borden');
      const countMode=targetReady&&chosen?.usable&&chosen.quantities&&!chosen.quantities.includes(swordCount);
      const targetMode=supporting||targetReady&&chosen?.targets.length&&!countMode;
      const optionMode=targetReady&&chosen?.mode==='CARD';
      const mode=state.pending||dispelDraft&&!dragging?'OPTION':reading?'REFERENCE':state.result?'LOCKED':dragging&&mobile.matches?'DRAG':targetMode?'TARGET':countMode?'OPTION':optionMode?'CARD':activeZone?'PILE':selected||dragging?'ANALYSIS':'HAND';
      dock.dataset.mode=mode;dock.dataset.collapsed=String(collapsed&&mode==='HAND');
      dockLabel.textContent='TACTICAL DOCK · '+mode;
      dockToggle.hidden=mode!=='HAND';
      dockToggle.textContent=collapsed?'펼치기':'접기';
      dockToggle.setAttribute('aria-expanded',String(!collapsed));
      handAnalysis.dataset.detail=String(mobile.matches&&!['HAND','LOCKED','DRAG'].includes(mode));
      if(dragRail)dragRail.hidden=mode!=='DRAG';
      commonDrop.hidden=!(dragging&&info?.mode==='AUTO'&&info.usable);
      commonDrop.dataset.over=String(drag?.over==='@common');
      root.requestAnimationFrame(updateCue);
      for(const [unit,entry] of targets){
        const eligible=dragging&&availableAt(info,unit);
        const active=dragging&&drag.over===unit;
        entry.element.dataset.drop=eligible?'valid':active?'invalid':'';
        entry.element.dataset.hover=String(active);
        entry.badge.textContent=active?(eligible?'◎ 사용 가능':'× 사용 불가'):eligible?'◇ 사용 가능':'';
        const choose=!dragging&&(op?.status==='READY'&&op.targets.includes(unit)||chosen?.usable&&(!mobile.matches||targetReady)&&!countMode&&chosen.targets.includes(unit));
        entry.element.dataset.eligible=String(!!choose);
        entry.target.hidden=!choose;
        if(entry.switcher)entry.switcher.hidden=!!choose;
      }
      for(const [id,b] of cards)b.setAttribute('aria-pressed',String(selected===id));
      analysis.replaceChildren(node('h2','ANALYSIS'),eventSignal);
      if(reading&&!state.pending){showReading();return;}
      if(dragging&&mobile.matches)return;
      if(dispelDraft&&!dragging){
        const draft=dispelDraft;
        if(draft.kind==='w03'){
          const body=node('div',null,'r04-analysis-body');
          body.append(node('h3','방어도 소모 선택'),node('p','일반 방어도 4를 소모하면 첫 적격 타격의 기본 피해가 6 증가합니다.'));
          const actions=node('div',null,'r04-analysis-actions r04-relic-choice');
          actions.dataset.selection='w03';
          const select=w03=>safe(()=>{if(dispelDraft===draft)persist(battle.resolveCard(state,draft.id,{epoch:state.epoch,...draft.options,revision:draft.revision,w03}));});
          actions.append(button('방어도 4 소모',()=>select('spend')),button('소모 없이 사용',()=>select('skip')),button('취소',()=>closeAnalysis()));
          analysis.append(body,actions);return;
        }
        const label={taunt:'유인',thorns:'가시',protection:'보호'};
        const target=state.battle.enemies.find(unit=>unit.id===draft.targetId);
        const body=node('div',null,'r04-analysis-body');
        body.append(node('h3','해체 주술 · '+name(target)),node('p',draft.count+'종 선택 · '+draft.selected.length+'/'+draft.count));
        const actions=node('div',null,'r04-analysis-actions r04-relic-choice');
        actions.dataset.selection='dispel';
        for(const id of draft.options){
          const picked=draft.selected.includes(id);
          const amount=target.statuses[id].duration??target.statuses[id].stacks;
          const option=button((statusLabels[id]??label[id])+' '+amount,()=>{
            if(picked)draft.selected=draft.selected.filter(value=>value!==id);
            else draft.selected.push(id);
            updateInput();
          },!picked&&draft.selected.length>=draft.count);
          option.setAttribute('aria-pressed',String(picked));
          actions.append(option);
        }
        actions.append(button('해제 확정',()=>safe(()=>{
          if(draft!==dispelDraft)return;
          persist(battle.resolveCard(state,draft.id,{epoch:state.epoch,targetId:draft.targetId,statusIds:draft.selected,revision:draft.revision}));
        }),draft.selected.length!==draft.count),button('대상 변경',()=>{
          dispelDraft=null;targetReady=true;updateInput();
        }),button('취소',()=>closeAnalysis()));
        analysis.append(body,actions);return;
      }
      if(mode==='TARGET'&&mobile.matches){showDockTarget(chosen,op);return;}
      if(activeZone&&!state.pending&&!info&&!supporting&&!dragging){viewZone();return;}
      if(state.pending){
        if(state.pending.kind==='omen'){
          const choice=state.pending,body=node('div',null,'r04-analysis-body');
          const labels={C11:'망각 · 기본 드로우 −1',C12:'쇠잔 · 시작 피해 4',C13:'무력 · 약화 99',C21:'결박 · 첫 유료 카드 +1',C22:'탕진 · 잔여 AP당 피해 3',C23:'집착 · 손패당 피해 2',C31:'쇠명 · 시작 피해 +5',C32:'금공 · 시작 +2 / 첫 공격 +5',C33:'금술 · 시작 +2 / 첫 비공격 +5'};
          body.append(node('strong','흉조 · 하나를 선택하세요'));
          for(const option of choice.options)body.append(button(labels[option],()=>safe(()=>{
            if(state.pending===choice)commit({type:'choice',request:choice.id,option});
          })));
          analysis.append(body);
        }else if(root.Reboot04Relics.simpleKinds.includes(state.pending.kind)){
          const choice=state.pending;
          const record=state.battle.canonRelics.items.find(item=>item.id===state.battle.relicChoice.relic);
          const relic=root.Reboot04RelicDefinitions[record.id];
          const owner=state.battle.front.find(unit=>unit.id===record.owner);
          const zones={n03:'hand',m03:'hand',p13:'hand',p23:'discard',m02:'draw',m04:'draw'};
          const labels={p13:'버릴 카드 1장을 선택하세요.',p23:'다음 턴에 예약할 카드 1장을 선택하세요.',
            m02:'뽑을 카드 맨 위로 옮길 카드 1장을 선택하세요.',m04:'이번 전투에 비용을 1 줄일 카드 1장을 선택하세요.',
            h01:'재생 2를 부여할 아군을 선택하세요.',n03:'버릴 카드 1장을 선택하세요.',m03:'이번 정리에서 유지할 카드를 선택하세요.',n04:'이번 전투의 전술을 선택하세요.',q01:'정화할 상태 1종을 선택하세요.'};
          const modes={breach:'돌파 · 매 턴 첫 유료 공격의 첫 타격 기본 피해 +3',cover:'엄호 · 매 턴 첫 유료 스킬 완료 시 방어도 +4'};
          const body=node('div',null,'r04-analysis-body');
          body.append(node('h3',relic.name_ko),node('p',labels[choice.kind]));
          const actions=node('div',null,'r04-analysis-actions r04-relic-choice');
          if(choice.kind==='m03'&&retainDraft?.id!==choice.id)retainDraft={id:choice.id,cards:new Set()};
          for(const option of choice.options){
            const card=owner.zones[zones[choice.kind]]?.find(card=>card.id===option);
            const label=card?battle.definitionName(card.definitionId)+(card.version==='upgraded'?' +':''):
              option==='skip'?'건너뛰기':option==='confirm'?'유지 확정':modes[option]??(choice.kind==='h01'?name(state.battle.front.find(unit=>unit.id===option)):statusLabels[option]??option);
            const control=button(label,()=>safe(()=>{
              if(state.pending!==choice)return;
              if(choice.kind==='m03'&&card){
                const picked=retainDraft.cards;
                if(picked.has(option))picked.delete(option);else picked.add(option);
                updateInput();return;
              }
              commit({type:'choice',request:choice.id,option,
                ...(choice.kind==='m03'&&option==='confirm'?{selectedIds:[...retainDraft.cards]}:{})});
            }));
            if(choice.kind==='m03'&&card)control.setAttribute('aria-pressed',String(retainDraft.cards.has(option)));
            control.dataset.choice=option;
            actions.append(control);
          }
          analysis.append(body,actions);
        }else if(state.pending.kind==='s15'){
          const choice=state.pending,request=root.Reboot04Relics.choice(state.battle);
          const stages={mode:'순발력 분배 방식을 선택하세요.',target:'순발력을 받을 에이전트를 선택하세요.',second:'두 번째 에이전트를 선택하세요.'};
          const labels={single:'한 명에게 순발력 2',split:'두 명에게 순발력 1씩',skip:'건너뛰기'};
          const body=node('div',null,'r04-analysis-body');
          body.append(node('h3','공동 전술 시계'),node('p',stages[request.stage],'r04-required-message'));
          if(request.stage==='second'){
            const first=state.battle.front.find(unit=>unit.id===state.battle.relicChoice.first);
            body.append(node('p','첫 번째 대상 · '+(presentation.characterName(first.characterId)??('에이전트 '+first.slot))));
          }
          const actions=node('div',null,'r04-analysis-actions r04-relic-choice');
          for(const option of choice.options){
            const unit=state.battle.front.find(unit=>unit.id===option);
            actions.append(button(labels[option]??((presentation.characterName(unit.characterId)??'에이전트')+' · '+unit.slot+'번'),()=>safe(()=>{
              if(state.pending===choice)commit({type:'choice',request:choice.id,option});
            })));
          }
          analysis.append(body,actions);
        }else if(state.pending.kind==='louis-charge'){
          const body=node('div',null,'r04-analysis-body'),choice=state.pending;
          const owner=state.battle.front.find(unit=>unit.companion?.awaiting);
          const requested=state.battle.log.findLast(event=>event.at==='companionChargeRequested'&&event.request===choice.id);
          const legacyCard=choice.parent&&state.battle.log.findLast(event=>event.at==='cardPlayed'&&event.owner===owner?.id);
          const cause=requested?.definition??(!requested?legacyCard?.definition:null);
          const label=cause?battle.definitionName(cause):(requested?.origin==='passive:louis-genius'||!choice.parent&&owner?.companion.passive==='genius'?
            '천재 마공학자':'이전 저장의 충전 선택');
          const panel=owner&&targets.get(owner.id)?.element;
          if(panel){
            panel.dataset.choiceSignal='true';
            const widget=panel.querySelector('.r04-mechanic-module');
            if(widget&&!widget.querySelector('.r04-required-flag')){
              const flag=button('선택 필요 · ANALYSIS',()=>{
                analysis.scrollIntoView({block:'nearest'});
                analysis.querySelector('.r04-bolt-choices button')?.focus({preventScroll:true});
              });
              flag.className='r04-required-flag';widget.querySelector('.r04-module-header')?.append(flag);
            }
          }
          body.append(node('h3',label),node('p','볼트 충전 모드를 선택하세요.','r04-required-message'));
          if(owner?.companion.mode!=='off')body.append(node('p','추가 순발력 없이 현재 모드를 유지하거나 전환합니다.'));
          const actions=node('div',null,'r04-bolt-choices');
          const labels={combat:'전투 모드',support:'지원 모드'};
          for(const option of choice.options){
            const control=button('',()=>safe(()=>{
              if(state.pending===choice)commit({type:'choice',request:choice.id,option});
            }));
            control.setAttribute('aria-label',labels[option]);
            const record=data.assets?.widgets?.louis?.find(row=>row.key===option+'-mode');
            if(record){
              const icon=node('img');icon.alt='';icon.src=record.image.src;control.append(icon);
            }
            control.append(node('strong',labels[option]),node('span',labels[option]+' 전용 카드 효과를 활성화합니다.'));
            actions.append(control);
          }
          body.append(actions);analysis.append(body);
        }else analysis.append(node('p','필수 선택 대기 · 선택 완료 경로 미연결'));
        return;
      }
      if(!info){
        if(supporting){
          const body=node('div',null,'r04-analysis-body');
          const ability=(data.support??[]).find(a=>a.owner_id===op?.unit?.characterId&&a.kind==='active');
          body.append(node('p',(ability?.name??'지원')+' 대상을 선택하세요.'));
          const actions=node('div',null,'r04-analysis-actions');
          actions.append(button('지원 취소',()=>closeAnalysis(false)));analysis.append(body,actions);
        }else{
          const actor=state.battle.front.find(unit=>unit.id===state.battle.selected);
          analysis.append(node('p',(actor?name(actor)+' · ':'')+'카드를 가리키거나 선택해 효과를 확인하세요.'));
        }
        return;
      }
      const title=node('h3',info.name+(info.instance.version==='upgraded'?' +':''),'r04-name');
      title.tabIndex=-1;
      if(info.instance.version==='upgraded')title.dataset.upgrade='true';
      const approved=faces[info.instance.definitionId]?.[info.instance.version];
      const body=node('div',null,'r04-analysis-body');
      const cardHead=node('header',null,'r04-analysis-cardhead');
      if(art[info.instance.definitionId]){
        const preview=node('img',null,'r04-analysis-art');preview.alt='';preview.src=art[info.instance.definitionId];cardHead.append(preview);
      }
      cardHead.append(title,node('p',[name(info.actor),approved?.type,(rarities[info.rarity]??info.rarity)].filter(Boolean).join(' · '),'r04-analysis-meta'),
        node('p','순발력 '+info.cost+' · '+(info.mode==='AUTO'&&info.face.target==='self'?'자신':modes[info.mode]),'r04-number'));
      analysis.append(cardHead);
      cardText(body,info.instance,info.face);
      if(info.reason){
        const hint=node('p',info.reason,'r04-input-hint');hint.setAttribute('aria-live','polite');body.append(hint);
      }
      if(optionMode||!mobile.matches&&info.mode==='CARD'&&info.usable){
        for(const choice of info.choices){
          const label=battle.definitionName(choice.definitionId)+(choice.version==='upgraded'?' +':'');
          const revision=state.revision;
          body.append(button(label+' 선택',()=>safe(()=>{
            if(state.revision===revision&&selected===id)submitPlay(id,{choiceId:choice.id});
          })));
        }
      }
      analysis.append(body);
      if(dragging||selected!==id)return;
      const actions=node('div',null,'r04-analysis-actions');
      const primary=node('div',null,'r04-primary-actions');
      if(countMode){
        const revision=state.revision;
        const amounts=node('div',null,'r04-sword-amounts');
        amounts.append(node('strong','소비 수량 (1~'+chosen.quantities.max+')'));
        const field=node('input');field.type='number';field.min=1;field.max=chosen.quantities.max;field.value=1;field.style.width='6em';
        amounts.append(field,button('수량 확정',()=>{if(state.revision===revision&&chosen.quantities.includes(+field.value)){swordCount=+field.value;updateInput()}}));actions.append(amounts);







        actions.append(amounts);
      }
      if(info.face.luck){
        const reserve=button(luckReserved?'운 2 소비 예약 해제':'운 2 소비 예약',()=>{
          luckReserved=!luckReserved;updateInput();
          analysis.querySelector('.r04-luck-reserve')?.focus({preventScroll:true});
        },(info.actor.companion?.luck??0)<2||!info.usable);
        reserve.className='r04-luck-reserve';reserve.setAttribute('aria-pressed',String(luckReserved));
        body.append(reserve);
      }
      if(info.mode==='AUTO'||mobile.matches&&!targetReady){
        const revision=state.revision;
        const use=button('사용',()=>safe(()=>{
          if(state.revision!==revision||selected!==id)return;
          if(info.mode==='AUTO'){submitPlay(id,{spendLuck:luckReserved});return;}
          targetReady=true;updateInput();
          analysis.querySelector('[data-dock-target],.r04-analysis-body button')?.focus({preventScroll:true});
        }),!info.usable);
        use.className='r04-use';primary.append(use);
      }
      if(mobileDetail&&!targetReady)actions.append(button('이전 카드',()=>cycleDetail(-1)),button('다음 카드',()=>cycleDetail(1)));
      const cancel=button(mobileDetail?'손패로 돌아가기':'취소',()=>closeAnalysis());
      cancel.className='r04-cancel';primary.append(cancel);
      actions.append(primary);
      analysis.append(actions);
    }

    function cardButton(card){
      const info=battle.cardInfo(state,card.id);
      const control=button('',event=>safe(()=>openCard(card.id,event)));
      control.dataset.card=card.definitionId;control.dataset.cardId=card.id;control.dataset.mode=info.mode;
      control.dataset.condition=String(info.condition);
      control.dataset.rarity=info.rarity;control.dataset.usable=String(info.usable);control.dataset.upgrade=String(card.version==='upgraded');
      control.setAttribute('aria-label',info.name+(card.version==='upgraded'?' 강화':'')+' · 순발력 '+info.cost);
      control.setAttribute('aria-pressed','false');control.setAttribute('aria-controls','r04-analysis');
      if(art[card.definitionId]){
        const image=node('img');image.src=art[card.definitionId];image.alt='';image.draggable=false;control.append(image);
      }
      control.append(node('span',info.name+(card.version==='upgraded'?' +':''),'r04-name'),node('span',String(info.cost),'r04-number r04-card-cost'));
      const type=faces[card.definitionId]?.[card.version]?.type;
      control.append(node('span',[rarities[info.rarity],type].filter(Boolean).join(' · '),'r04-rarity'));
      control.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'&&!drag){hover=card.id;updateInput();}});
      control.addEventListener('pointerleave',()=>{if(hover===card.id&&!drag){hover=null;updateInput();}});
      control.addEventListener('focus',()=>{if(!drag&&control.matches(':focus-visible')){hover=card.id;updateInput();}});
      control.addEventListener('blur',()=>{if(hover===card.id&&!drag){hover=null;updateInput();}});
      control.addEventListener('pointerdown',event=>beginPointer(event,info,control));
      cards.set(card.id,control);
      return control;
    }

    function redraw(){
      const previousScroll=root.scrollY;
      trackObserver?.disconnect();activeGrid=null;
      observer?.disconnect();observedPortraits.clear();sceneObserver?.disconnect();
      dockResult=null;
      ui.replaceChildren(commonDrop);targets.clear();cards.clear();shownPortraits.clear();
      ui.dataset.monitor=String(display.monitor);
      ui.dataset.replay=String(!!state.replay);
      const resolved=state, replay=!!state.replay;
      if(replay&&!publicBoard)publicBoard=restorePublicBoard();
      const obscured=replay&&publicBoard.unavailable;
      if(replay)state={...publicBoard,replay:resolved.replay,pending:null,result:null};
      const header=node('header',null,'r04-header');
      header.append(node('div','FAR LIGHT','r04-heading'),node('h1','전술 단말기'),
        node('p',replay?'적 행동 재생':'전투 개발 검증 · '+state.battle.turn+'턴','r04-number'));
      handJump=button('손패로 이동',()=>{
        handAnalysis.scrollIntoView({block:'start'});
        (handAnalysis.querySelector('.r04-card button')??dock.querySelector('[data-slot="15"] button'))?.focus({preventScroll:true});
      });
      handJump.className='r04-hand-jump';handJump.hidden=true;
      header.append(handJump);
      scene=node('div',null,'r04-scene');
      scene.setAttribute('aria-label','전장 정보');scene.tabIndex=0;
      const sceneFrame=node('div',null,'r04-scene-frame');
      upCue=node('div','⌃','r04-scroll-cue');upCue.setAttribute('aria-label','위 전장');upCue.setAttribute('role','img');upCue.hidden=true;
      downCue=node('div','⌄','r04-scroll-cue');downCue.setAttribute('aria-label','아래 전장');downCue.setAttribute('role','img');downCue.hidden=true;
      scene.append(header,operation());
      if(research){
        const b=state.battle,q=b.en11,p=b.front.find(x=>x.id===b.selected);
        const row=node('div',null,'ri-orders');
        row.append(node('strong',q.encounter+'  ·  '+(state.result?q.escaped?'탈출':state.result==='win'?'승리':'패배':b.turn+'턴')));
        if(!replay&&!state.result&&p&&!state.pending){
          const order=(label,action,disabled)=>row.append(button(label+' · 1 AP',()=>safe(()=>{if(selected||drag||supporting)throw Error('선택 중인 명령을 먼저 취소하세요.');commit({type:'enAction',actorId:p.id,action})}),!!(disabled||state.pending||!p.energy||p.captive||!p.hp||p.stunnedTurn===b.turn)));
          if(p.oxygen!=null){
            const tide=b.enemies.find(x=>P.plan(x)==='L-B05')?.intent||0;
            const drain=p.exempt?0:(b.turn>16?[2,3,4]:b.turn>8?[2,2,3]:[1,2,3])[tide];
            row.append(node('span','호흡 '+p.oxygen+'/8 · '+(p.exempt?'현재 면제':'종료 −'+drain)+(p.nextExempt?' · 다음 면제':'')+(p.oxygen<=drain?' · 고갈 위험':'')));
            order('숨 고르기 +3','breath',p.commandTurn===b.turn);
          }
          if(root.EN11.enc[q.encounter].ids.includes('L-B01'))order('구역 이동','move',p.commandTurn===b.turn);
          if(q.encounter==='BC5-Q05'){row.append(node('span','거리 '+q.distance+' / 24'));order('퇴로 확보','run',q.moves>=2)}
          for(const a of b.front)if(a.captive||a.cover)row.append(node('span',name(a)+(a.captive?' · 감금':' · 엄폐')));
        }
        scene.append(row);
      }
      const sharedRelics=relicStrip(null);
      if(sharedRelics)scene.append(sharedRelics);
      sceneFrame.append(scene);ui.append(sceneFrame);
      sceneObserver?.observe(scene);
      root.requestAnimationFrame(updateCue);
      const enemies=node('section',null,'r04-enemies');
      const enemyRow=node('div',null,'r04-enemy-row');
      enemyRow.append(...lineup(state.battle).filter(u=>!research||u.enemy.life&&!u.enemy.retired).map(unit=>unitPanel(unit,true)));
      enemies.append(node('h2','적 전술 정보'),enemyRow);
      const party=node('section',null,'r04-party'), grid=node('div',null,'r04-party-grid');
      party.append(node('h2','AGENT'));
      for(let i=1;i<=4;i++){
        const unit=state.battle.front.find(unit=>unit.slot===i);
        const panel=unit?unitPanel(unit,false):node('div','미편성','r04-empty-agent');
        panel.dataset.agentSlot=String(i);
        grid.append(panel);
      }
      party.append(grid);
      const arena=node('div',null,'r04-arena');
      arena.append(party,operator());
      battlefield=node('div',null,'r04-battlefield');
      battlefield.setAttribute('aria-label','전장');battlefield.tabIndex=0;
      battlefield.append(enemies,arena);scene.append(battlefield);sceneObserver?.observe(battlefield);
      activeGrid=grid;
      for(const part of grid.querySelectorAll([...Object.values(trackSelectors),'.r04-portrait-cell'].join(',')))trackObserver?.observe(part);
      alignTracks();

      const active=state.battle.front.find(unit=>unit.id===state.battle.selected);
      const hand=active?.zones.hand??[];
      const alive=state.battle.front.filter(unit=>unit.hp>0&&!unit.captive);
      const cycle=delta=>()=>{
        const at=alive.findIndex(unit=>unit.id===active?.id);
        const to=alive[(at+delta+alive.length)%alive.length];
        safe(()=>commit({type:'select',actorId:to.id}));
      };
      handAnalysis=node('div',null,'r04-hand-analysis');
      const handBox=node('section',null,'r04-hand');
      const handSlots=node('div',null,'r04-slots');
      handBox.append(node('h2','HAND'),handSlots);
      for(let i=1;i<=10;i++){
        const frame=node('div',null,'r04-slot');frame.dataset.slot=String(i);
        if(hand[i-1]){frame.classList.add('r04-card');frame.append(cardButton(hand[i-1]));if(replay)frame.firstChild.disabled=true;}
        else frame.setAttribute('aria-hidden','true');
        handSlots.append(frame);
      }
      state=resolved;
      if(obscured)for(const element of battlefield.querySelectorAll('.r04-agent,.r04-enemy,.r04-operator')){
        element.dataset.replayUnknown='true';
        delete element.dataset.hp;delete element.dataset.ko;
        for(const value of element.querySelectorAll('.r04-hp-copy,.r04-block-copy,.r04-ap-value,.r04-zone-buttons strong,.r04-operator-profile-status .r04-number'))
          value.textContent='—';
        element.querySelector('.r04-agent-widgets')?.replaceChildren(widgetHeader('공개 재생 중'));
        element.querySelector('.r04-ap')?.setAttribute('aria-label','순발력 공개 대기');
        for(const value of element.querySelectorAll('.r04-ap-pip,.r04-hp-fill,.r04-support-meter'))value.hidden=true;
      }
      battlefield.append(logPanel());
      analysis=node('section',null,'r04-analysis');analysis.id='r04-analysis';
      handAnalysis.append(handBox,analysis);
      const controls=node('nav',null,'r04-slots r04-controls');
      controls.setAttribute('aria-label','전투 조작');
      const actions=[
        ['이전 동료',cycle(-1),alive.length<2||!!state.result||!!state.pending],
        ['다음 동료',cycle(1),alive.length<2||!!state.result||!!state.pending],
        ['지원',beginSupport,battle.supportInfo(state).status!=='READY'],
        ['턴 종료',()=>safe(()=>commit({type:'endTurn'})),!!state.result||!!state.pending],
        ['메뉴',saveMenu,false]
      ];
      for(const [index,[label,fn,disabled]] of actions.entries()){
        const frame=node('div',null,'r04-slot');frame.dataset.slot=String(index+11);
        frame.append(button(label,fn,disabled||replay&&index!==4));controls.append(frame);
      }
      dock=node('section',null,'r04-tactical-dock');
      dock.setAttribute('aria-label','TACTICAL DOCK');
      const bar=node('div',null,'r04-dock-bar');
      dockLabel=node('strong',null,'r04-dock-mode');
      const who=node('span',(active?name(active)+' · ':'')+'손패 '+hand.length,'r04-dock-actor');
      dockToggle=button('접기',()=>{collapsed=!collapsed;updateInput();});
      bar.append(dockLabel,who,upCue,downCue,dockToggle);
      dockResult=node('span',null,'r04-dock-result');
      dockResult.setAttribute('role','status');
      bar.append(dockResult);
      dragRail=node('div',null,'r04-drag-rail');dragRail.hidden=true;
      eventSignal=node('span',null,'r04-event-signal');eventSignal.setAttribute('role','status');
      dock.append(bar,dragRail,handAnalysis,controls,notice);ui.append(dock);
      if(state.result&&!state.replay)scene.append(node('p',state.battle.en11?.escaped?'탈출 성공':state.result==='win'?'승리':'패배','r04-result'));
      if(route&&state.route===route.id&&state.result&&!state.replay){const done=button('탐사 결과 반영',async()=>{await slots.flush();listenerController.abort();settle(state)});done.style.cssText='position:fixed;top:12%;left:42%;z-index:9999;background:#163a44;color:white;padding:14px';scene.append(done)}
      updateInput();paintSignals();root.scrollTo(0,previousScroll);
      blink.keep(shownPortraits);syncBlink();
    }
    function saveMenu() {
      stopReplay();effects.cancelLink();
      clearDrag();pendingImport=null;updateInput();
      const header=node('header',null,'r04-dev-menu-header');
      const heading=node('h2','개발 전투 메뉴');heading.tabIndex=-1;
      header.append(heading,button('닫기',()=>dialog.close()));
      const content=node('div',null,'r04-dev-menu-content');
      content.append(node('p',research?'04-I 연구 전투 전용 저장 · 탐사 진행에 반영되지 않습니다.':'개발 전투 전용 저장'));
      dialog.replaceChildren(header,content);
      const message = node('p',null,'r04-menu-notice');
      message.setAttribute('role','status');
      function run(fn) { try { fn(); } catch(error) { message.textContent=displayText.roles(error.message); } }
      const menu = node('div',null,'r04-save-slots');
      for (let i=0;i<=10;i++) {
        const row = node('div',null,'r04-save-row');
        let stored=null,available=true;
        try{stored=slots.raw(i);}catch(error){available=false;message.textContent=displayText.roles(error.message);}
        row.dataset.saveSlot=String(i);
        row.append(node('span',i===0?'자동 저장':'수동 '+i),
          button('불러오기',()=>run(()=>{
            const loaded=slots.load(i),currentAuto=slots.raw(0);
            if(route&&loaded?.route!==route.id)throw Error("다른 탐사 전투입니다.");if(!loaded)throw Error('저장 슬롯이 변경되었습니다. 다시 불러오세요.');
            imageCues.clear();state=loaded;auto=currentAuto;recovery=null;publicBoard=null;effects.clear();
            clearFeedback();blink.clear();
            resetInput();
            dialog.close(); redraw();
          }),!available||stored===null));
        if (i) row.append(button('저장',()=>run(()=>{
          if (stored && !root.confirm('이 수동 저장을 덮어쓰시겠습니까?')) return;
          writeSlot(i,state,stored);
          saveMenu();
        }),!available));
        if (stored!==null) row.append(button('삭제',()=>run(()=>{
          if (!root.confirm('이 전투 저장을 삭제하시겠습니까?')) return;
          slots.remove(i,stored);
          if (!i) auto=null;
          saveMenu();
        })));
        if(slots.previous(i))row.append(button('직전본 복구',()=>run(()=>{if(confirm('이 세션의 직전 확인본을 복구합니까?')){slots.restore(i);if(!i){auto=slots.raw(0);state=slots.load(0);publicBoard=null;resetInput();redraw()}saveMenu()}})));        menu.append(row);
      }
      const file=node('input');file.type='file';file.accept='application/json,.json';file.hidden=true;
      let importRequest=0;
      file.addEventListener('change',async()=>{
        const selectedFile=file.files[0];
        if (!selectedFile) return;
        const request=++importRequest;
        pendingImport=null;apply.disabled=true;
        try {
          transaction.checkRecordSize(selectedFile.size);
          const raw=new TextDecoder('utf-8',{fatal:true}).decode(await selectedFile.arrayBuffer());
          const imported=transaction.decode(raw,validateSlot);
          if(!file.isConnected||!dialog.open||request!==importRequest)return;
          pendingImport=imported;
          message.textContent='검증 완료. 적용을 누르면 이 전투 화면에 불러옵니다.';
          apply.disabled=false;
        } catch (error) {
          if(!file.isConnected||!dialog.open||request!==importRequest)return;
          pendingImport=null;apply.disabled=true;message.textContent=displayText.roles(error.message);
        } finally { if(request===importRequest)file.value=''; }
      });
      const apply=button('가져온 전투 적용',()=>run(()=>{
        if (!pendingImport) return;
        const currentAuto=slots.raw(0);
        imageCues.clear();state=pendingImport;pendingImport=null;auto=currentAuto;recovery=null;publicBoard=null;effects.clear();resetInput();
        clearFeedback();blink.clear();
        dialog.close();redraw();
      }),true);
      const setup=node('fieldset');
      setup.append(node('legend','검증 편성'));
      const agents=node('select');agents.setAttribute('aria-label','에이전트 수');
      for(const count of [1,2,3,4]){const option=node('option',String(count));option.value=String(count);agents.append(option);}
      agents.value='4';
      function check(label){
        const input=node('input');input.type='checkbox';input.checked=true;
        const field=node('label',label);field.prepend(input);setup.append(field);return input;
      }
      const agentLabel=node('label','에이전트 수');agentLabel.append(agents);setup.append(agentLabel);
      const deckRotation=node('select');deckRotation.setAttribute('aria-label','검증 덱 배치');
      for(const index of [0,1,2]){
        const option=node('option',String(index+1));option.value=String(index);deckRotation.append(option);
      }
      const rotationLabel=node('label','검증 덱 배치');rotationLabel.append(deckRotation);setup.append(rotationLabel);
      const operatorChoice=check('오퍼레이터 편성');
      let selectedOperator='louis';
      const enemyChoice=check('복수 적');
      const named=Array.from({length:3},(_,index)=>{
        const label='에이전트 '+(index+1);
        const select=node('select');select.setAttribute('aria-label',label);
        const empty=node('option','공용 검증 에이전트');empty.value='';select.append(empty);
        for(const id of Object.keys(battle.companionHealth)){
          const option=node('option',presentation.characterName(id));option.value=id;select.append(option);
        }
        const field=node('label',label);field.append(select);setup.append(field);return select;
      });
      function updateNamed(){
        named.forEach((input,index)=>{
          input.disabled=index>=Number(agents.value)-1;
          for(const option of input.options){
            option.disabled=!!option.value&&(operatorChoice.checked&&option.value===selectedOperator||
              named.some(other=>other!==input&&!other.disabled&&other.value===option.value));
          }
          if(input.selectedOptions[0]?.disabled)input.value='';
        });
      }
      for(const control of [agents,operatorChoice,...named])control.addEventListener('change',updateNamed);
      updateNamed();
      const appearance=node('fieldset');appearance.append(node('legend','전투 표현'));
      const saveDisplay=()=>{try{root.localStorage.setItem(displayKey,JSON.stringify(display));}catch{}};
      for(const [key,label] of [['blink','눈 깜박임'],['monitor','모니터 효과'],['effects','전투 효과'],['shake','국소 진동'],
        ['targetLookup','대상 연결선 조회'],['sound','효과음 요청'],['muted','효과음 음소거']]){
        const input=node('input');input.type='checkbox';input.checked=display[key];
        const field=node('label',label);field.prepend(input);appearance.append(field);
        input.addEventListener('change',()=>{
          display[key]=input.checked;
          syncBlink();
          ui.dataset.monitor=String(display.monitor);
          effects.clearFx();effects.cancelLink();saveDisplay();
        });
      }
      for(const [key,label,values] of [
        ['typing','통신 속도',[[65,'느리게'],[38,'기본'],[18,'빠르게'],[0,'즉시']]],
        ['scan','대상 자동 스캔',[[1,'1×'],[2,'2×'],[0,'생략']]],
        ['replaySpeed','적 재생 속도',[[1,'1×'],[2,'2×'],[0,'간략']]],
        ['intensity','효과 강도',[['compact','간략'],['standard','표준'],['enhanced','강화']]]
      ]){
        const select=node('select');
        select.setAttribute('aria-label',label);
        for(const [value,label] of values){const item=node('option',label);item.value=String(value);select.append(item);}
        select.value=String(display[key]);
        const field=node('label',label);field.append(select);appearance.append(field);
        select.addEventListener('change',()=>{
          display[key]=typeof defaults[key]==='number'?Number(select.value):select.value;
          effects.stopTyping(true);effects.cancelLink();saveDisplay();
        });
      }
      const volume=node('input');volume.type='range';volume.min='0';volume.max='100';volume.value=String(display.volume);
      volume.setAttribute('aria-label','효과음 음량');
      const volumeLabel=node('label','효과음 음량');volumeLabel.append(volume);appearance.append(volumeLabel);
      volume.addEventListener('input',()=>{display.volume=Number(volume.value);saveDisplay();});
      appearance.append(button('표현 기본값 복원',()=>{display={...defaults};saveDisplay();effects.clear();blink.setEnabled(display.blink);redraw();saveMenu();}));
      const louisPassive=node('select');louisPassive.setAttribute('aria-label','루이 검증 패시브');
      for(const [id,label] of Object.entries(root.Reboot04Frontline?.abilities??{})){
        const option=node('option',label);option.value=id;louisPassive.append(option);
      }
      const choiceLabel=node('label','루이 검증 패시브');choiceLabel.append(louisPassive);setup.append(choiceLabel);
      const bordenPassive=node('select');bordenPassive.setAttribute('aria-label','보든 검증 패시브');
      for(const [id,label] of Object.entries(root.Reboot04Frontline?.bordenAbilities??{})){
        const option=node('option',label);option.value=id;bordenPassive.append(option);
      }
      const bordenLabel=node('label','보든 검증 패시브');bordenLabel.append(bordenPassive);setup.append(bordenLabel);
      const rishaPassive=node('select');rishaPassive.setAttribute('aria-label','리샤 검증 패시브');
      for(const [id,label] of Object.entries(root.Reboot04Frontline?.rishaAbilities??{})){
        const option=node('option',label);option.value=id;rishaPassive.append(option);
      }
      const rishaLabel=node('label','리샤 검증 패시브');rishaLabel.append(rishaPassive);setup.append(rishaLabel);
      const baekhaPassive=node('select');baekhaPassive.setAttribute('aria-label','백하 검증 패시브');
      for(const [id,label] of Object.entries(root.Reboot04Frontline?.baekhaAbilities??{})){
        const option=node('option',label);option.value=id;baekhaPassive.append(option);
      }
      const baekhaLabel=node('label','백하 검증 패시브');baekhaLabel.append(baekhaPassive);setup.append(baekhaLabel);
      const contentPassives={};
      for(const [owner,choices] of [['rubelia',root.Reboot04Frontline.rubeliaAbilities],['sirius',root.Reboot04Frontline.siriusAbilities]]){
        const title=presentation.characterName(owner)+' 검증 패시브';
        const label=node('label',title),select=node('select');
        select.setAttribute('aria-label',title);
        for(const [key,name] of Object.entries(choices)){const option=node('option',name);option.value=key;select.append(option);}
        label.append(select);setup.append(label);contentPassives[owner]=select;
      }
      const operatorTrial=node('select');operatorTrial.setAttribute('aria-label','오퍼레이션 검증 인물');
      for(const id of ['louis','rubelia','borden','sirius','risha','baekha']){
        const option=node('option',presentation.characterName(id));option.value=id;operatorTrial.append(option);
      }
      const trialLabel=node('label','오퍼레이션 검증 인물');trialLabel.append(operatorTrial);setup.append(trialLabel);
      operatorTrial.addEventListener('change',()=>{selectedOperator=operatorTrial.value;updateNamed();});
      const encounterChoice=node('select');encounterChoice.setAttribute('aria-label','개발 조우');
      const historic=node('option','기존 검증 조우');historic.value='';encounterChoice.append(historic);
      for(const [tier,title] of [['normal','일반 적'],['elite','엘리트'],['boss','보스']]){
        const group=node('optgroup');group.label=title;
        for(const row of Object.values(battle.encounters).filter(row=>row.tier===tier)){
          const option=node('option',row.label);option.value=row.id;group.append(option);
        }
        encounterChoice.append(group);
      }
      const encounterLabel=node('label','개발 조우');encounterLabel.append(encounterChoice);setup.append(encounterLabel);
      const traitChoice=node('select');traitChoice.setAttribute('aria-label','결투가 강화 특성 시험');
      const plain=node('option','강화 특성 없음');plain.value='';traitChoice.append(plain);
      for(const [id,title] of Object.entries(battle.traits)){
        const option=node('option',title);option.value=id;traitChoice.append(option);
      }
      traitChoice.disabled=encounterChoice.value!=='duelist';
      encounterChoice.addEventListener('change',()=>{
        traitChoice.disabled=encounterChoice.value!=='duelist';
        if(traitChoice.disabled)traitChoice.value='';
      });
      const traitLabel=node('label','결투가 강화 특성 시험');traitLabel.append(traitChoice);setup.append(traitLabel);
      const operationLevel=node('select');
      operationLevel.setAttribute('aria-label','작전실 강화 단계');
      for(const [level,title] of ['기본','I','II','III','IV','V'].entries()){
        const option=node('option',title);option.value=String(level);operationLevel.append(option);
      }
      const operationLabel=node('label','작전실 강화 단계');operationLabel.append(operationLevel);setup.append(operationLabel);
      const controls=node('div',null,'r04-save-actions');
      if(root.Reboot04RelicDefinitions){
        const relics=node('fieldset');relics.append(node('legend','유물 전투 검증'));
        const choices=[];
        const relicPower=node('select');relicPower.setAttribute('aria-label','유물 검증 주인공 이능');
        const noPower=node('option','공용 검증 주인공');noPower.value='';relicPower.append(noPower);
        for(const [id,name] of Object.entries(battle.powerNames)){
          const option=node('option',name);option.value=id;relicPower.append(option);
        }
        relics.append(relicPower);
        for(const [id,def] of Object.entries(root.Reboot04RelicDefinitions)){
          if(!root.Reboot04Relics.supported(id))continue;
          const label=node('label',def.name_ko),input=node('input');
          input.type='checkbox';label.prepend(input);relics.append(label);
          choices.push({id,code:def.code,input});
        }
        relics.append(button('유물 검증 전투',()=>run(()=>{
          const selectedRelics=choices.filter(row=>row.input.checked);
          const roster=named.filter(input=>!input.disabled).map(input=>input.value).filter(Boolean);
          const required={B01:'borden',B02:'borden',B03:'borden',BA01:'baekha',BA02:'baekha',
            BA03:'baekha',R03:'rubelia',RI01:'risha',SIR01:'sirius',SIR02:'sirius',SIR03:'sirius'};
          const grants=selectedRelics.map(({id,code})=>{
            const character=required[code];
            const position=character?roster.indexOf(character):-1;
            if(character&&position<0)throw Error(presentation.characterName(character)+'을 편성하세요.');
            return {id,owner:/^S[0-9]/.test(code)?null:code.startsWith('OP')?'probe-operator-louis':
              character?'probe-agent-'+(position+2):'probe-agent-1'};
          });
          const active=Object.fromEntries(roster.map(id=>['actual'+id[0].toUpperCase()+id.slice(1),true]));
          startFormation(relicPower.value||null,grants,active);
        })));
        if(state.battle.canonRelics)controls.append(button('보유 유물 보기',()=>{
          dialog.close();openRelics(state.battle.canonRelics.items,ui.querySelector('[data-slot="15"] button'));
        }));
        content.append(relics);
      }
      const approvedTrials=node('fieldset');
      approvedTrials.append(node('legend','승인 카드 전투 검증'));
      const trial=node('select'),variant=node('select');
      trial.setAttribute('aria-label','승인 검증 카드');variant.setAttribute('aria-label','검증 카드 판본');
      for(const [owner,ids] of Object.entries(battle.contentGroups)){
        const group=node('optgroup');group.label=presentation.characterName(owner)??battle.powerNames[owner]??'공용';
        for(const id of ids){const option=node('option',battle.definitionName(id));option.value=id;group.append(option);}
        trial.append(group);
      }
      for(const [value,label] of [['base','기본판'],['upgraded','강화판']]){
        const option=node('option',label);option.value=value;variant.append(option);
      }
      approvedTrials.append(trial,variant,button('승인 카드 검증 전투',()=>run(()=>{
        const [owner]=Object.entries(battle.contentGroups).find(([,ids])=>ids.includes(trial.value));
        const companion=presentation.characterName(owner);
        const flag={louis:'actualLouis',rubelia:'actualRubelia',borden:'actualBorden',
          sirius:'actualSirius',risha:'actualRisha',baekha:'actualBaekha'}[owner];
        newBattle({agents:2,multiple:true,powerId:battle.powerNames[owner]?owner:null,companions:companion?[owner]:[],
          ...(flag?{[flag]:true}:{}),rubeliaPassive:contentPassives.rubelia.value,siriusPassive:contentPassives.sirius.value,
          trialCard:{id:trial.value,version:variant.value}});
      })));
      content.append(approvedTrials);
      controls.append(button('키워드 사전',()=>{dialog.close();openCodex(null,dockToggle);},!!state.pending||!!state.replay),button('내보내기',()=>run(()=>download(transaction.encode(state,validateSlot),'far-light-reboot04-battle.json'))),
      button('가져오기',()=>file.click()),apply,button('새 전투',()=>run(()=>newBattle())),
      button('검증 편성 시작',()=>run(()=>startFormation(null))),
      button('루이 승인 스타터 전투',()=>run(()=>newBattle({agents:2,companions:['louis'],actualLouis:true,
        louisPassive:louisPassive.value,multiple:true})),!root.Reboot04Frontline),
      button('보든 승인 스타터 전투',()=>run(()=>newBattle({agents:2,companions:['borden'],actualBorden:true,
        bordenPassive:bordenPassive.value,multiple:true})),!root.Reboot04Frontline),
      button('리샤 승인 스타터 전투',()=>run(()=>newBattle({agents:2,companions:['risha'],actualRisha:true,
        rishaPassive:rishaPassive.value,multiple:true})),!root.Reboot04Frontline),
      button('루벨리아 승인 스타터 전투',()=>run(()=>newBattle({agents:2,companions:['rubelia'],actualRubelia:true,rubeliaPassive:contentPassives.rubelia.value,
        multiple:true})),!root.Reboot04Frontline),
      button('시리우스 승인 스타터 전투',()=>run(()=>newBattle({agents:2,companions:['sirius'],actualSirius:true,siriusPassive:contentPassives.sirius.value,
        multiple:true})),!root.Reboot04Frontline),
      button('백하 승인 스타터 전투',()=>run(()=>newBattle({agents:2,companions:['baekha'],actualBaekha:true,
        baekhaPassive:baekhaPassive.value,multiple:true})),!root.Reboot04Frontline),
      button('오퍼레이션 검증 전투',()=>run(()=>newBattle({agents:2,expanded:true,rearId:operatorTrial.value,
        operationLevel:Number(operationLevel.value),multiple:true}))),
      button('등록 이능으로 검증',()=>run(()=>startFormation(registration.powerId)),!battle.powerNames[registration?.powerId]),
      button('타이틀',()=>{listenerController.abort();dialog.close();leave();}));
      controls.append(button(manualReplay?'자동 재생으로 전환':'개발 검증 · 사건별 수동 재생',()=>{
        setManualReplay(!manualReplay);dialog.close();
      }));
      if(recovery)controls.prepend(button('저장 실패 복구',showRecovery));
      if(research){
        const form=node('section',null,'ri-form');
        const field=(title,values,selected)=>{
          const label=node('label',title),input=node('select');input.setAttribute('aria-label',title);
          for(const [key,value] of Object.entries(values)){
            const item=node('option',value);item.value=key;input.append(item)
          }
          input.value=String(selected);label.append(input);form.append(label);return input;
        };
        const q=state.battle.en11,enc=root.EN11.enc;
        const pick=field('연구 조우',Object.fromEntries(Object.entries(enc).map(([id,v])=>[id,id+'  ·  '+v.ids.map(k=>root.EN11.defs[k].name).join(' / ')+'  ·  '+v.status])),q.encounter);
        const count=field('전열',{1:'1인',2:'2인',3:'3인',4:'4인'},state.battle.front.length);
        const power=field('이능',{strength:'근력',prism:'광막',ember:'화염',gravity:'중력'},'strength');
        const deck=field('덱',{base:'확장 전투 덱',louis:'루이 스타터',borden:'보든 스타터',risha:'리샤 스타터',baekha:'백하 스타터',rubelia:'루벨리아 스타터',sirius:'시리우스 스타터',team:'보든 · 리샤 · 백하 순'},'base');
        const support=field('후열',{no:'지원 없음',yes:'루이 지원'},'no');
        const relic=field('유물',{no:'미장착',yes:'S17'},'no');
        const round=field('피해 허용량',{floor:'내림',ceil:'올림'},q.rounding);
        const guard=field('M02 완막',{all:'잔광 포함',block:'일반 방어만'},q.guardOnly?'block':'all');
        const strength=field('확대 시 근력',{0:'0',1:'+1',2:'+2'},q.strength);
        const seed=node('input');seed.type='number';seed.value=String(trialSeed);seed.setAttribute('aria-label','전투 시드');
        const label=node('label','전투 시드');label.append(seed);form.append(label);
        const status=node('p');status.className='ri-status';
        const update=()=>{const id=pick.value;status.textContent=(enc[id].status.includes('HOLD')||['EC5-Q05','Q-C06'].includes(id)?'BLOCKED · 재현 전용':'PARTIAL · 연구 전용')+'   /   정식 배치 미승인'};
        pick.onchange=update;update();
        const launch=button('연구 전투 시작',()=>run(()=>{
          if(!seed.value||!Number.isInteger(+seed.value)||+seed.value<1||+seed.value>4294967295)throw Error('시드 범위는 1~4294967295입니다.');
          const roster=deck.value==='base'?[]:deck.value==='team'?['borden','risha','baekha'].slice(0,+count.value-1):[deck.value];
          if(deck.value!=='base'&&+count.value<2)throw Error('스타터 동료를 위해 전열을 2인 이상으로 설정하세요.');
          const louis=deck.value==='louis';
          if(louis&&(+count.value===1||support.value==='yes'))throw Error('루이 전열은 2인 이상, 루이 후열과 중복 불가');
          const id=Object.keys(root.Reboot04RelicDefinitions).find(k=>root.Reboot04RelicDefinitions[k].code==='S17');
          newBattle({seed:+seed.value,encounterId:pick.value,agents:+count.value,powerId:power.value,expanded:true,
            operator:support.value==='yes',canonGrants:relic.value==='yes'?[{id,owner:null}]:[],strength:+strength.value,
            rounding:round.value,guardOnly:guard.value==='block',companions:roster,...Object.fromEntries(roster.map(id=>['actual'+id[0].toUpperCase()+id.slice(1),true]))});
        }));
        launch.className='ri-launch';form.append(launch,status);
        const links=node('div',null,'ri-orders');
        for(const b of [...controls.querySelectorAll('button')])if(['타이틀','내보내기','가져오기','개발 검증 · 사건별 수동 재생','자동 재생으로 전환','저장 실패 복구'].includes(b.textContent)||b===apply)links.append(b);
        links.append(button('확정 로그',()=>download(JSON.stringify(state.battle.en11.order&&state.battle.enemies.some(u=>u.enemy.hidden)?{masked:true}:state.battle.log.filter(e=>e.id<=state.cursor),null,2),'events.json'),!!state.replay||state.battle.enemies.some(u=>u.enemy.hidden)));
        content.append(form,message,links,menu,appearance,file);
      }else content.append(menu,setup,appearance,controls,file,message);
      if (!dialog.open){dialog.showModal();heading.focus({preventScroll:true});}
      function startFormation(powerId,canonGrants=[],active={}){
        const companions=named.filter(input=>!input.disabled).map(input=>input.value).filter(Boolean);
        const passive={louis:louisPassive,borden:bordenPassive,risha:rishaPassive,baekha:baekhaPassive,...contentPassives};
        const starter={};
        for(const id of companions){
          if(!encounterChoice.value&&!CX.by(id,1))continue;          starter['actual'+id[0].toUpperCase()+id.slice(1)]=true;
          starter[id+'Passive']=passive[id].value;
        }
        newBattle({agents:Number(agents.value),expanded:true,rotation:Number(deckRotation.value),powerId,
          operator:operatorChoice.checked,rearId:operatorChoice.checked?operatorTrial.value:null,
          operationLevel:Number(operationLevel.value),multiple:enemyChoice.checked,canonGrants,
          encounterId:encounterChoice.value||null,enemyTrait:traitChoice.value||null,...starter,...active,companions});
      }
    }
    const isNew=auto===null&&!state.replay;
    redraw();
    if(isNew&&!research)scanBattle();if(research)saveMenu();
    queueReplay();
  }
  root.Reboot04UI=Object.freeze({mount});
})(globalThis);
