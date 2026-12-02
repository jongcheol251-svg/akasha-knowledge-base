(function (root) {
  'use strict';
  const doc=root.document, battle=root.Reboot04Battle, transaction=root.Reboot04Transaction;
  const events={attackHit:'공격 적중',hpLost:'체력 감소',blockGained:'방어도 획득',blockAbsorbed:'방어 흡수',
    turnStarted:'턴 시작',turnEnded:'턴 종료',cardPlayed:'카드 사용',statusApplied:'상태 부여',
    cardCompleted:'카드 완료',cardDrawn:'드로우',knockedOut:'전투 불능',supportUsed:'지원 발동'};
  const statusLabels={weak:'약화',vulnerable:'취약',bleed:'출혈',burn:'화상',exposed:'무방비',
    regeneration:'재생',stun:'기절',submerge:'침잠'};
  const rarities={common:'일반',rare:'희귀',special:'특별'};
  const modes={AUTO:'자동 · 놓은 위치와 무관',ENEMY:'생존 적 지정',ALLY:'생존 아군 지정',CARD:'자신의 버림 카드 선택'};

  function node(tag,text,css){
    const element=doc.createElement(tag);
    if(text!=null)element.textContent=text;
    if(css)element.className=css;
    return element;
  }
  function button(text,fn,disabled=false){
    const element=node('button',text);
    element.type='button';element.disabled=disabled;
    element.addEventListener('click',fn);
    return element;
  }

  function mount(container,leave){
    container.replaceChildren();
    const ui=node('main',null,'r04-battle');
    const notice=node('p',null,'r04-notice');
    notice.setAttribute('role','status');
    const dialog=node('dialog',null,'r04-save-menu');
    dialog.setAttribute('aria-label','전투 저장 관리');
    dialog.addEventListener('close',()=>ui.querySelector('[data-slot="15"] button')?.focus());
    container.append(ui,dialog);
    const slots=transaction.slots(root.localStorage,battle.validateBattle);
    const art=root.Reboot04FixtureArt??{}, faces=root.Reboot04FixtureFaces??{};
    const data=root.Reboot04BattleData??{};
    const listenerController=new AbortController();
    const listener={signal:listenerController.signal};
    const mobile=root.matchMedia('(max-width: 680px)');
    let state,auto=null,selected=null,hover=null,drag=null,supporting=false,mobileDetail=false;
    let pendingImport=null;
    let handAnalysis,analysis,summary,logOpen=false;
    let suppressed=null,scrollFrame=0;
    const targets=new Map();
    const cards=new Map();
    function inform(message){notice.textContent=message;}
    function safe(fn){try{inform('');fn();}catch(error){inform(error.message);}}
    function name(unit){
      return unit.row==='enemy'?battle.enemyNames[unit.enemy.definitionId]:
        unit.slot===1?'주인공':'검증 에이전트 '+unit.slot;
    }
    function persist(next){
      auto=slots.write(0,next,auto);
      state=next;
      resetInput();
      redraw();
    }
    function commit(command){persist(battle.dispatch(state,command));}
    function replayFrame(skip){const next=battle.advanceReplay(state,skip);if(next!==state)persist(next);}
    function newBattle(preset={}){
      const before=slots.raw(0);
      if(before&&!root.confirm('전투 개발 자동 저장을 교체하시겠습니까?'))return;
      auto=before;
      if(dialog.open)dialog.close();
      persist(battle.start(241202,preset));
    }
    try {
      auto=slots.raw(0); state=slots.load(0)??battle.start();
    } catch(error){state=battle.start();auto=null;inform(error.message);}
    function clearDrag(){
      const old=drag;
      drag=null;
      if(scrollFrame){root.cancelAnimationFrame(scrollFrame);scrollFrame=0;}
      if(old?.button.hasPointerCapture(old.pointerId))old.button.releasePointerCapture(old.pointerId);
    }
    function resetInput(){
      clearDrag();selected=null;hover=null;supporting=false;mobileDetail=false;
      pendingImport=null;
    }
    function openCard(id,event){
      if(event.detail&&event.currentTarget===suppressed?.button&&performance.now()<suppressed.until)return;
      supporting=false;hover=null; selected=id; mobileDetail=mobile.matches;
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
      selected=list[(index+delta+list.length)%list.length];hover=null;
      updateInput();analysis.querySelector('h3')?.focus({preventScroll:true});
    }
    function availableAt(info,id){
      return info.usable&&(info.mode==='AUTO'?targets.has(id):info.targets.includes(id));
    }
    function pickTarget(id){
      if(supporting){
        const op=battle.supportInfo(state);
        commit({type:'support',actorId:op.unit?.id,actionId:op.actionId,targetId:id});
      }else if(selected){persist(battle.resolveCard(state,selected,{targetId:id}));}
    }
    function beginPointer(event,info,source){
      if(!info.usable||info.mode==='CARD'||event.button!==0||!event.isPrimary)return;
      drag={id:info.instance.id,pointerId:event.pointerId,x:event.clientX,y:event.clientY,
        button:source,active:false,over:null,revision:state.revision};
      source.setPointerCapture(event.pointerId);
    }
    function pointerPanel(event){
      const surface=doc.elementFromPoint(event.clientX,event.clientY);
      return surface&&ui.contains(surface)?surface.closest('[data-unit]')?.dataset.unit??'-':null;
    }
    function movePointer(event){
      if(drag?.pointerId!==event.pointerId)return;
      if(!drag.active){
        if(Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<7)return;
        drag.active=true;hover=null;supporting=false;
      }
      event.preventDefault();
      drag.point={clientX:event.clientX,clientY:event.clientY};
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
        persist(battle.resolveCard(state,prior.id,{targetId:info.mode==='AUTO'?undefined:hit}));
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
      else if(selected||hover||supporting)closeAnalysis();
      else saveMenu();
    },listener);

    function unitPanel(unit,enemy){
      const element=node('article',null,enemy?'r04-enemy':'r04-agent');
      element.dataset.unit=unit.id;
      element.dataset.selected=String(unit.id===state.battle.selected);
      element.dataset.ko=String(unit.hp===0);
      const title=node('h3',name(unit),'r04-name');
      element.append(title);
      if(enemy){
        const space=node('div',null,'r04-enemy-portrait');
        space.dataset.sourceWidth='1024';space.dataset.sourceHeight='1024';
        space.setAttribute('aria-hidden','true');element.append(space);
      }
      element.append(node('p','HP '+unit.hp+' / '+unit.maxHp+' · 방어도 '+unit.block,'r04-number'));
      if(!enemy)element.append(node('p','순발력 '+unit.energy,'r04-number'));
      const statuses=Object.entries(unit.statuses).filter(([key])=>statusLabels[key]).map(([key,x])=>statusLabels[key]+' '+x.stacks);
      if(statuses.length)element.append(node('p',statuses.join(' · '),'r04-status-list'));
      if(!unit.hp)element.append(node('p','전투 불능','r04-intent'));
      if(enemy&&unit.hp>0){
        const intent=battle.enemyIntent(state,unit);
        element.append(node('p','행동 예고 · '+(intent?.attack?'공격':'행동'),'r04-intent'));
      }
      const badge=node('span',null,'r04-drop-mark');
      badge.setAttribute('aria-hidden','true');element.append(badge);
      const target=button('대상 선택',()=>safe(()=>pickTarget(unit.id)));
      target.className='r04-target-control';target.setAttribute('aria-label',name(unit)+' 대상 선택');target.hidden=true;
      const actions=node('div',null,'r04-unit-actions');actions.append(target);
      let switcher=null;
      if(!enemy){
        switcher=button('전환',()=>safe(()=>commit({type:'select',actorId:unit.id})),
          unit.hp===0||state.battle.selected===unit.id||!!state.result);
        switcher.setAttribute('aria-label',name(unit)+' 전환');actions.append(switcher);
      }
      element.append(actions);
      targets.set(unit.id,{element,badge,target,switcher,name:name(unit)});
      return element;
    }

    function logRow(event){
      const item=node('li',events[event.at]??event.at);
      if(event.amount!==undefined)item.append(node('span',' '+event.amount,event.at==='attackHit'?'r04-damage':'r04-number'));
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
      summary=node('p',recent?(events[recent.at]+(recent.amount===undefined?'':' '+recent.amount)):'전투 진행 중');
      const details=node('details',null,'r04-log-pop');
      details.open=logOpen;
      const label=node('summary','전체 기록');
      const records=node('ol');
      records.append(...published.map(logRow));
      details.append(label,records);
      details.addEventListener('toggle',()=>{logOpen=details.open;});
      bar.append(summary,details);log.append(bar);return log;
    }
    function operation(){
      const element=node('section',null,'r04-operation');
      const last=state.communications.entries.at(-1);
      element.setAttribute('aria-label','OPERATION');
      const line=data.lines?.find(row=>row.id===last?.id);
      element.append(node('h2','OPERATION'));
      if(last){
        const portrait=data.portraits?.[line?.expression_e5];
        if(portrait){const image=node('img');image.src=portrait;image.alt='';element.append(image);}
        const text=node('div',null,'r04-operation-copy');
        text.append(node('strong',line?.speaker_id==='louis'?'루이':'REMOTE COMMS'),node('p',last.text));
        element.append(text);
      }else element.append(node('p','현재 통신 없음'));
      return element;
    }
    function beginSupport(){
      if(battle.supportInfo(state).status!=='READY')return;
      selected=null;hover=null;mobileDetail=false;supporting=!supporting;updateInput();
    }
    function operator(){
      const element=node('section',null,'r04-operator');
      const model=battle.supportInfo(state);
      element.setAttribute('aria-label','OPERATOR');element.dataset.status=model.status;
      element.append(node('h2','OPERATOR'),node('p',model.status,'r04-operator-status'));
      if(model.unit){
        const portrait=data.portraits?.neutral;
        if(portrait){const img=node('img');img.src=portrait;img.alt='';element.append(img);}
        element.append(node('h3','루이','r04-name'),node('p',model.remaining+' / '+model.total+'회','r04-number'));
        for(const ability of data.support??[]){
          const copy=node('details',null,'r04-ability-info');
          copy.append(node('summary',ability.name),node('p',ability.approved_original_effect));
          element.append(copy);
        }
      }
      element.append(node('p',model.reason,'r04-operator-reason'));
      return element;
    }

    function updateInput(){
      if(!analysis?.isConnected)return;
      const dragging=!!drag?.active;
      const id=dragging?drag.id:hover??selected;
      const info=id?battle.cardInfo(state,id):null;
      const chosen=selected?battle.cardInfo(state,selected):null;
      const op=supporting?battle.supportInfo(state):null;
      ui.dataset.dragging=String(dragging);
      handAnalysis.dataset.detail=String(!!((selected&&mobileDetail||supporting&&mobile.matches)&&!dragging));
      for(const [unit,entry] of targets){
        const eligible=dragging&&availableAt(info,unit);
        const active=dragging&&drag.over===unit;
        entry.element.dataset.drop=eligible?'valid':active?'invalid':'';
        entry.element.dataset.hover=String(active);
        entry.badge.textContent=active?(eligible?'◎ 사용 가능':'× 사용 불가'):eligible?'◇ 사용 가능':'';
        const choose=!dragging&&(op?.targets?.includes(unit)||chosen?.usable&&chosen.targets.includes(unit));
        entry.element.dataset.eligible=String(!!choose);
        entry.target.hidden=!choose;
        if(entry.switcher)entry.switcher.hidden=!!choose;
      }
      for(const [id,b] of cards)b.setAttribute('aria-pressed',String(selected===id));
      analysis.replaceChildren(node('h2','ANALYSIS'));
      if(!info){
        analysis.append(node('p',supporting?'지원 대상을 선택하세요.':'카드를 가리키거나 선택해 효과를 확인하세요.'));
        if(supporting)analysis.append(button('지원 취소',()=>closeAnalysis(false)));
        return;
      }
      const title=node('h3',info.name+(info.instance.version==='upgraded'?' +':''),'r04-name');
      title.tabIndex=-1;
      if(info.instance.version==='upgraded')title.dataset.upgrade='true';
      const approved=faces[info.instance.definitionId]?.[info.instance.version];
      const body=node('div',null,'r04-analysis-body');
      body.append(title,node('p',name(info.actor)+' · '+(approved?.type??'')+' · '+(rarities[info.rarity]??info.rarity),'r04-analysis-meta'),
        node('p','순발력 '+info.cost+' · '+modes[info.mode],'r04-number'),
        node('p',approved?.effect??info.face.text,'r04-card-effect'));
      if(approved?.flags)body.append(node('p',approved.flags,'r04-card-condition'));
      const hint=node('p',null,'r04-input-hint');
      hint.setAttribute('aria-live','polite');
      if(dragging){
        const location=targets.get(drag.over);
        hint.textContent=location?(availableAt(info,drag.over)?
          (info.mode==='AUTO'?'사용 가능 · 실제 효과 대상은 자동':'대상 · '+location.name):'이 위치에는 사용할 수 없습니다.'):drag.over==='-'?'이 위치에는 카드를 사용할 수 없습니다.':'사용할 전장 패널을 가리키세요.';
      }else hint.textContent=info.reason||(info.mode==='AUTO'?'상세의 사용 버튼으로 확정':modes[info.mode]);
      body.append(hint);analysis.append(body);
      if(dragging||selected!==id)return;
      const actions=node('div',null,'r04-analysis-actions');
      if(info.mode==='AUTO')actions.append(button('사용',()=>safe(()=>persist(battle.resolveCard(state,id))),!info.usable));
      if(info.mode==='CARD'&&info.usable){
        for(const choice of info.choices){
          const title=battle.definitionName(choice.definitionId)+(choice.version==='upgraded'?' +':'');
          actions.append(button(title+' 선택',()=>safe(()=>persist(battle.resolveCard(state,id,{choiceId:choice.id})))));
        }
      }
      if(mobileDetail)actions.append(button('이전 카드',()=>cycleDetail(-1)),button('다음 카드',()=>cycleDetail(1)));
      actions.append(button(mobileDetail?'손패로 돌아가기':'취소',()=>closeAnalysis()));
      analysis.append(actions);
    }

    function cardButton(card){
      const info=battle.cardInfo(state,card.id);
      const control=button('',event=>safe(()=>openCard(card.id,event)));
      control.dataset.card=card.definitionId;control.dataset.cardId=card.id;control.dataset.mode=info.mode;
      control.dataset.usable=String(info.usable);control.dataset.upgrade=String(card.version==='upgraded');
      control.setAttribute('aria-label',info.name+(card.version==='upgraded'?' 강화':'')+' · 순발력 '+info.cost);
      control.setAttribute('aria-pressed','false');control.setAttribute('aria-controls','r04-analysis');
      if(art[card.definitionId]){
        const image=node('img');image.src=art[card.definitionId];image.alt='';image.draggable=false;control.append(image);
      }
      control.append(node('span',info.name+(card.version==='upgraded'?' +':''),'r04-name'),node('span',String(info.cost),'r04-number'));
      control.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'&&!drag){hover=card.id;updateInput();}});
      control.addEventListener('pointerleave',()=>{if(hover===card.id&&!drag){hover=null;updateInput();}});
      control.addEventListener('focus',()=>{if(!drag&&control.matches(':focus-visible')){hover=card.id;updateInput();}});
      control.addEventListener('blur',()=>{if(hover===card.id&&!drag){hover=null;updateInput();}});
      control.addEventListener('pointerdown',event=>beginPointer(event,info,control));
      cards.set(card.id,control);
      return control;
    }

    function redraw(){
      ui.replaceChildren();targets.clear();cards.clear();
      const header=node('header',null,'r04-header');
      header.append(node('div','FAR LIGHT','r04-heading'),node('h1','전술 단말기'),
        node('p','전투 개발 검증 · '+state.battle.turn+'턴','r04-number'));
      ui.append(header,operation());
      if(state.replay){
        header.lastElementChild.textContent='적 행동 재생';
        const replay=node('section',null,'r04-log r04-replay');
        const log=node('ol');
        log.append(...state.battle.log.filter(x=>x.id>state.replay.after&&x.id<=state.cursor).slice(-6).map(logRow));
        replay.append(node('h2','적 행동 재생'),log,button('다음 사건',()=>safe(()=>replayFrame(false))),
          button('건너뛰기',()=>safe(()=>replayFrame(true))),button('메뉴',saveMenu),notice);
        ui.append(replay);return;
      }
      const enemies=node('section',null,'r04-enemies');
      const enemyRow=node('div',null,'r04-enemy-row');
      enemyRow.append(...state.battle.enemies.map(unit=>unitPanel(unit,true)));
      enemies.append(node('h2','적 전술 정보'),enemyRow);
      const party=node('section',null,'r04-party'), grid=node('div',null,'r04-party-grid');
      party.append(node('h2','AGENT'));
      for(let i=1;i<=4;i++){
        const unit=state.battle.front.find(unit=>unit.slot===i);
        grid.append(unit?unitPanel(unit,false):node('div','미편성','r04-empty-agent'));
      }
      party.append(grid);
      const arena=node('div',null,'r04-arena');
      arena.append(party,operator());
      ui.append(enemies,arena,logPanel(),notice);

      const active=state.battle.front.find(unit=>unit.id===state.battle.selected);
      const hand=active?.zones.hand??[];
      const alive=state.battle.front.filter(unit=>unit.hp>0);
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
        if(hand[i-1]){frame.classList.add('r04-card');frame.append(cardButton(hand[i-1]));}
        else frame.setAttribute('aria-hidden','true');
        handSlots.append(frame);
      }
      analysis=node('section',null,'r04-analysis');analysis.id='r04-analysis';
      handAnalysis.append(handBox,analysis);
      const controls=node('nav',null,'r04-slots r04-controls');
      controls.setAttribute('aria-label','전투 조작');
      const actions=[
        ['이전 동료',cycle(-1),alive.length<2||!!state.result],
        ['다음 동료',cycle(1),alive.length<2||!!state.result],
        ['지원',beginSupport,battle.supportInfo(state).status!=='READY'],
        ['턴 종료',()=>safe(()=>commit({type:'endTurn'})),!!state.result],
        ['메뉴',saveMenu,false]
      ];
      for(const [index,[label,fn,disabled]] of actions.entries()){
        const frame=node('div',null,'r04-slot');frame.dataset.slot=String(index+11);
        frame.append(button(label,fn,disabled));controls.append(frame);
      }
      ui.append(handAnalysis,controls);
      if(state.result)ui.append(node('p',state.result==='win'?'승리':'패배','r04-result'));
      updateInput();
    }
    function saveMenu() {
      resetInput();updateInput();
      dialog.replaceChildren(node('h2','전투 저장 관리'),node('p','개발 전투 전용 저장'));
      const message = node('p',null,'r04-menu-notice');
      message.setAttribute('role','status');
      function run(fn) { try { fn(); } catch(error) { message.textContent=error.message; } }
      const menu = node('div',null,'r04-save-slots');
      for (let i=0;i<=10;i++) {
        const row = node('div',null,'r04-save-row');
        const stored = slots.raw(i);
        row.dataset.saveSlot=String(i);
        row.append(node('span',i===0?'자동 저장':'수동 '+i),
          button('불러오기',()=>run(()=>{
            state=slots.load(i);
            auto=slots.raw(0);
            resetInput();
            dialog.close(); redraw();
          }),stored===null));
        if (i) row.append(button('저장',()=>run(()=>{
          if (stored && !root.confirm('이 수동 저장을 덮어쓰시겠습니까?')) return;
          slots.write(i,state,stored);
          saveMenu();
        })));
        if (stored!==null) row.append(button('삭제',()=>run(()=>{
          if (!root.confirm('이 전투 저장을 삭제하시겠습니까?')) return;
          slots.remove(i,stored);
          if (!i) auto=null;
          saveMenu();
        })));
        menu.append(row);
      }
      const file=node('input');file.type='file';file.accept='application/json,.json';file.hidden=true;
      file.addEventListener('change',async()=>{
        const selectedFile=file.files[0];
        if (!selectedFile) return;
        try {
          if (selectedFile.size>transaction.MAX_BYTES) throw Error('32,768바이트 저장 한도를 초과했습니다.');
          const imported=transaction.decode(await selectedFile.text(),battle.validateBattle);
          pendingImport=imported;
          message.textContent='검증 완료. 적용을 누르면 이 전투 화면에 불러옵니다.';
          apply.disabled=false;
        } catch (error) {
          pendingImport=null;apply.disabled=true;message.textContent=error.message;
        } finally { file.value=''; }
      });
      const apply=button('가져온 전투 적용',()=>run(()=>{
        if (!pendingImport) return;
        state=pendingImport;pendingImport=null;auto=slots.raw(0);resetInput();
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
      const operatorChoice=check('오퍼레이터 루이');
      const enemyChoice=check('복수 적');
      const controls=node('div',null,'r04-save-actions');
      controls.append(button('내보내기',()=>run(()=>{
        const a=node('a');
        a.href=root.URL.createObjectURL(new Blob([transaction.encode(state,battle.validateBattle)],{type:'application/json'}));
        a.download='far-light-reboot04-battle.json';a.click();
        root.setTimeout(()=>root.URL.revokeObjectURL(a.href),1000);
      })),button('가져오기',()=>file.click()),apply,button('새 전투',()=>run(()=>newBattle())),
      button('검증 편성 시작',()=>run(()=>newBattle({agents:Number(agents.value),expanded:true,rotation:Number(deckRotation.value),operator:operatorChoice.checked,multiple:enemyChoice.checked}))),
      button('타이틀',()=>{listenerController.abort();dialog.close();leave();}),button('닫기',()=>dialog.close()));
      dialog.append(menu,setup,controls,file,message);
      if (!dialog.open) dialog.showModal();
    }
    redraw();
  }
  root.Reboot04UI=Object.freeze({mount});
})(globalThis);
