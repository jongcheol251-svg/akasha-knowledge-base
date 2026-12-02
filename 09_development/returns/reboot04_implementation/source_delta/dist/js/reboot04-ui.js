(function (root) {
  'use strict';
  const doc = root.document;
  const battle = root.Reboot04Battle;
  const transaction = root.Reboot04Transaction;
  const events = {attackHit:'공격 적중',hpLost:'체력 감소',blockGained:'방어도 획득',blockAbsorbed:'방어 흡수',
    turnStarted:'턴 시작',turnEnded:'턴 종료',cardPlayed:'카드 사용',statusApplied:'상태 부여',
    cardCompleted:'카드 완료',cardDrawn:'드로우',knockedOut:'전투 불능'};
  const statusLabels = {weak:'약화',vulnerable:'취약',bleed:'출혈',burn:'화상',exposed:'무방비',
    regeneration:'재생',stun:'기절',submerge:'침잠'};
  function node(tag, text, css) {
    const element = doc.createElement(tag);
    if (text != null) element.textContent = text;
    if (css) element.className = css;
    return element;
  }
  function button(text, fn, disabled = false) {
    const element = node('button',text);
    element.type = 'button';
    element.disabled = disabled;
    element.addEventListener('click',fn);
    return element;
  }

  function mount(container, leave) {
    container.replaceChildren();
    const ui = node('main',null,'r04-battle');
    const notice = node('p',null,'r04-notice');
    notice.setAttribute('role','status');
    const dialog = node('dialog',null,'r04-save-menu');
    dialog.setAttribute('aria-label','전투 저장 관리');
    dialog.addEventListener('close',()=>panel?.querySelector('[data-slot="15"] button')?.focus());
    container.append(ui,dialog);
    const slots = transaction.slots(root.localStorage,battle.validateBattle);
    const art = root.Reboot04FixtureArt ?? {};
    let state;
    let auto = null;
    let selected = null;
    let requested = null;
    let pendingImport = null;
    let panel;
    function inform(message) { notice.textContent = message; }
    function safe(fn) {
      try { inform(''); fn(); }
      catch (error) { inform(error.message); }
    }
    function name(unit) {
      if (unit.row==='enemy') return battle.enemyNames[unit.enemy.definitionId];
      return unit.slot===1 ? '주인공' : '검증 에이전트';
    }
    function commit(command) {
      const next = battle.dispatch(state,command);
      auto = slots.write(0,next,auto);
      state = next;
      redraw();
    }
    function replayFrame(skip) {
      const next=battle.advanceReplay(state,skip);
      if (next===state) return;
      auto=slots.write(0,next,auto);
      state=next;
      redraw();
    }
    function newBattle() {
      const before = slots.raw(0);
      if (before && !root.confirm('전투 개발 자동 저장을 교체하시겠습니까?')) return;
      const next = battle.start();
      auto = slots.write(0,next,before);
      state = next;
      selected = null;
      requested = null;
      if (dialog.open) dialog.close();
      redraw();
    }
    try {
      auto = slots.raw(0);
      state = slots.load(0) ?? battle.start();
    } catch (error) {
      state = battle.start();
      auto = null;
      inform(error.message);
    }

    function play(id, target) {
      const info = battle.cardInfo(state,id,target);
      if (!info.targets.includes(target) && info.face.target!=='allEnemies') throw Error('유효한 카드 대상을 선택하세요.');
      if (!info.preview.ok) throw Error(info.preview.reason);
      const prior = selected;
      selected = null;
      try { commit({type:'play',actorId:info.actor.id,cardId:id,targetId:target}); }
      catch (error) { selected=prior;throw error; }
    }
    function choose(id, focus) {
      const info = battle.cardInfo(state,id);
      if (!info.preview.ok) throw Error(info.preview.reason);
      if (info.face.target==='self') { play(id,info.actor.id); return; }
      if (info.face.target==='allEnemies') { play(id,undefined); return; }
      selected = id;
      redraw();
      if (focus) panel.querySelector('[data-eligible="true"] button')?.focus();
    }
    function cancelSelection() {
      selected = null;
      redraw();
      panel.querySelector('.r04-card button')?.focus();
    }
    function dragTarget(element, targetId) {
      element.addEventListener('dragover',event => {
        if (!requested || !battle.cardInfo(state,requested).targets.includes(targetId)) return;
        event.preventDefault();
      });
      element.addEventListener('drop',event => {
        if (!requested) return;
        event.preventDefault();
        const id = requested;
        requested = null;
        safe(()=>play(id,targetId));
      });
    }
    function unitPanel(unit, enemy) {
      const element = node('article',null,enemy?'r04-enemy':'r04-agent');
      const title=node('h3',name(unit),'r04-name');
      element.append(title);
      if (enemy) {
        const space = node('div',null,'r04-enemy-portrait');
        space.dataset.sourceWidth='1024';
        space.dataset.sourceHeight='1024';
        space.setAttribute('aria-hidden','true');
        element.append(space);
      }
      const stats = node('p','HP '+unit.hp+' / '+unit.maxHp+' · 방어도 '+unit.block,'r04-number');
      element.append(stats);
      if (!enemy) element.append(node('p','순발력 '+unit.energy,'r04-number'));
      const statuses=Object.entries(unit.statuses).filter(([key])=>statusLabels[key]).map(([key,x])=>statusLabels[key]+' '+x.stacks);
      if (statuses.length) element.append(node('p',statuses.join(' · '),'r04-status-list'));
      if (enemy && unit.hp>0) {
        const intent = battle.enemyIntent(state,unit);
        const action = intent?.attack ? '공격' : '행동';
        element.append(node('p','행동 예고 · '+action,'r04-intent'));
      }
      const eligible=selected && battle.cardInfo(state,selected).targets.includes(unit.id);
      if (eligible) {
        element.dataset.eligible='true';
        element.append(button('대상 선택',()=>safe(()=>play(selected,unit.id))));
      } else if (!enemy && !selected) {
        const select=button('전환',()=>safe(()=>commit({type:'select',actorId:unit.id})),
          unit.hp===0||state.battle.selected===unit.id||state.result!==null);
        select.setAttribute('aria-label',name(unit)+' 전환');
        element.append(select);
      }
      if (unit.id===state.battle.selected) element.dataset.selected='true';
      dragTarget(element,unit.id);
      return element;
    }

    function saveMenu() {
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
            selected=null; requested=null;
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
        state=pendingImport;pendingImport=null;auto=slots.raw(0);selected=null;requested=null;
        dialog.close();redraw();
      }),true);
      const controls=node('div',null,'r04-save-actions');
      controls.append(button('내보내기',()=>run(()=>{
        const a=node('a');
        a.href=root.URL.createObjectURL(new Blob([transaction.encode(state,battle.validateBattle)],{type:'application/json'}));
        a.download='far-light-reboot04-battle.json';a.click();
        root.setTimeout(()=>root.URL.revokeObjectURL(a.href),1000);
      })),button('가져오기',()=>file.click()),apply,button('새 전투',()=>run(newBattle)),
      button('타이틀',()=>{dialog.close();leave();}),button('닫기',()=>dialog.close()));
      dialog.append(menu,controls,file,message);
      if (!dialog.open) dialog.showModal();
    }

    function redraw() {
      ui.replaceChildren();
      const header=node('header',null,'r04-header');
      header.append(node('div','FAR LIGHT','r04-heading'),node('h1','전술 단말기'),node('p','전투 개발 검증 · '+state.battle.turn+'턴','r04-number'));
      ui.append(header);
      if(state.replay){
        header.lastElementChild.textContent='적 행동 재생';
        const replay=node('section',null,'r04-log r04-replay');
        replay.append(node('h2','적 행동 재생'));
        const log=node('ol');
        for(const event of state.battle.log.filter(x=>x.id>state.replay.after&&x.id<=state.cursor&&Object.hasOwn(events,x.at)).slice(-6)){
          log.append(node('li',events[event.at]+(event.amount===undefined?'':' '+event.amount)));
        }
        replay.append(log,button('다음 사건',()=>safe(()=>replayFrame(false))),button('건너뛰기',()=>safe(()=>replayFrame(true))),
          button('메뉴',saveMenu),notice);
        ui.append(replay);
        ui.addEventListener('keydown',handleEscape);
        return;
      }
      const operation = node('section',null,'r04-operation');
      operation.setAttribute('aria-label','OPERATION');
      operation.append(node('h2','OPERATION'),node('p','현재 통신 없음'));
      const arena=node('div',null,'r04-arena');
      const enemies=node('section',null,'r04-enemies');
      enemies.append(node('h2','적 전술 정보'),...state.battle.enemies.map(unit=>unitPanel(unit,true)));
      const neutral=node('div','대상 없는 카드 놓기','r04-neutral-drop');
      neutral.addEventListener('dragover',event=>{
        if (requested && ['self','allEnemies'].includes(battle.cardInfo(state,requested).face.target)) event.preventDefault();
      });
      neutral.addEventListener('drop',event=>{
        if (!requested) return;
        event.preventDefault();
        const id=requested; requested=null;
        safe(()=>{
          const info=battle.cardInfo(state,id);
          if (!['self','allEnemies'].includes(info.face.target)) throw Error('지정 대상이 필요한 카드입니다.');
          play(id,info.face.target==='self'?info.actor.id:undefined);
        });
      });
      enemies.append(neutral);
      const party=node('section',null,'r04-party');
      party.append(node('h2','AGENT'));
      const grid=node('div',null,'r04-party-grid');
      for (let i=1;i<=4;i++) {
        const unit=state.battle.front.find(unit=>unit.slot===i);
        grid.append(unit?unitPanel(unit,false):node('div',null,'r04-empty-agent'));
      }
      party.append(grid);
      const log=node('section',null,'r04-log');
      log.append(node('h2','전투 로그'));
      const records=node('ol');
      for (const event of state.battle.log.filter(x=>x.id<=state.cursor && Object.hasOwn(events,x.at)).slice(-4)) {
        const item=node('li',events[event.at]);
        if(event.amount!==undefined)item.append(node('span',' '+event.amount,event.at==='attackHit'?'r04-damage':'r04-number'));
        records.append(item);
      }
      log.append(records,node('p',state.result==='win'?'승리':state.result==='loss'?'패배':'전투 진행 중'));
      arena.append(enemies,party,log);
      ui.append(operation,arena,notice);

      panel=node('nav',null,'r04-slots');
      panel.setAttribute('aria-label','전투 행동 슬롯');
      const active=state.battle.front.find(unit=>unit.id===state.battle.selected);
      const hand=active?.zones.hand??[];
      const alive=state.battle.front.filter(unit=>unit.hp>0);
      const cycle=delta=>{
        const at=alive.findIndex(unit=>unit.id===active?.id);
        const to=alive[(at+delta+alive.length)%alive.length];
        return ()=>safe(()=>commit({type:'select',actorId:to.id}));
      };
      for (let i=1;i<=15;i++) {
        const frame=node('div',null,'r04-slot');
        frame.dataset.slot=String(i);
        const card=hand[i-1];
        if (card) {
          const info=battle.cardInfo(state,card.id);
          const b=button('',()=>safe(()=>choose(card.id,true)),!info.preview.ok||!!state.result);
          frame.classList.add('r04-card');
          b.dataset.card=card.definitionId;b.dataset.target=info.face.target;
          b.setAttribute('aria-label',info.name+(card.version==='upgraded'?' 강화':'')+' '+info.face.cost+' 순발력');
          b.setAttribute('aria-pressed',String(selected===card.id));
          const imgUrl=art[card.definitionId];
          if (imgUrl) {
            const img=node('img');img.src=imgUrl;img.alt='';img.draggable=false;
            b.append(img);
          }
          b.append(node('span',info.name+(card.version==='upgraded'?' +':''),'r04-name'),node('span',String(info.face.cost),'r04-number'));
          const approved=root.Reboot04FixtureFaces?.[card.definitionId]?.[card.version];
          if (approved) b.title=approved;
          b.draggable=!b.disabled;
          b.addEventListener('dragstart',event=>{
            if (b.disabled) return;
            requested=card.id;
            event.dataTransfer.setData('text/plain',card.id);
            event.dataTransfer.effectAllowed='move';
          });
          b.addEventListener('dragend',()=>{requested=null;});
          frame.append(b);
        } else if (i>10) {
          const actions={
            11:['이전 동료',cycle(-1),alive.length<2||!!state.result||!!selected],
            12:['다음 동료',cycle(1),alive.length<2||!!state.result||!!selected],
            13:['지원',()=>{},true],
            14:['턴 종료',()=>safe(()=>commit({type:'endTurn'})),!!state.result||!!selected],
            15:['메뉴',()=>{if(selected)cancelSelection();else saveMenu();},false]
          };
          const [label,fn,disabled]=actions[i];frame.append(button(label,fn,disabled));
        } else frame.setAttribute('aria-hidden','true');
        panel.append(frame);
      }
      if (selected) {
        const info=battle.cardInfo(state,selected);
        const popup=node('div',null,'r04-target-picker');
        popup.append(node('span',info.name+' · 대상 선택'),button('취소',cancelSelection));
        ui.append(popup);
      }
      ui.append(panel);
      ui.addEventListener('keydown',handleEscape);
    }
    function handleEscape(event) {
      if (event.key!=='Escape') return;
      event.preventDefault();
      if (selected) cancelSelection();
      else saveMenu();
    }
    redraw();
  }

  root.Reboot04UI=Object.freeze({mount});
})(globalThis);
