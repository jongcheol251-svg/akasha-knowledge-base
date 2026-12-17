(function(g){
  'use strict';
  const C=g.AkashaAdventure,S=g.FarStory,E=g.FarExplore,D=g.FarLightContent,F=C.facilities;
  const doc=g.document, app=doc.querySelector('#far-app'),status=doc.querySelector('#far-status'),file=doc.querySelector('#far-import');
  const dev=doc.body.dataset.farDev==='yes'||new URLSearchParams(g.location.search).get('dev')==='1';
  const key='akasha-adventure-v1-reboot04-cx-v2', trialKey='akasha-adventure-v1-reboot04-cx-v2-map';
  const rel=location.pathname.endsWith('far-light.html')?'adventure.html?dev=1':null;
  const optionsKey='akasha-far-light-reboot04-cx-v2-motion', modal=doc.querySelector('#far-menu');
  let research=false,mode='title',state=null,raw=null,slot=0,demo=null,analysis=false,activating=null,activationTimer;
  const layers=[];
  let returnFocus;
  function refreshMotion(){
    doc.documentElement.dataset.motion=get(optionsKey)==='off'?'off':'on';
    doc.documentElement.classList.toggle('background-tab',doc.hidden);
  }
  doc.addEventListener('visibilitychange',refreshMotion);
  function el(tag,text,cls){
    const n=doc.createElement(tag);
    if(text!=null)n.textContent=g.Reboot04Display.roles(text);
    if(cls)n.className=cls;
    return n;
  }
  function notice(text){(modal.querySelector('.menu-status')??status).textContent=g.Reboot04Display.roles(text);}
  function safe(fn){try{notice('');fn();}catch(e){notice(e.message);}}
  const action=(label,run,disabled=false,tone='')=>({label,run,disabled,tone});
  function btn(a){
    const b=el('button',a.label,'far-button');
    b.type='button';b.disabled=!!a.disabled;
    if(a.tone)b.dataset.tone=a.tone;
    b.addEventListener('click',()=>{if(b.isConnected&&!b.disabled)safe(a.run);});return b;
  }
  function dismissMenu(restore=true){
    if(!modal.open)return;
    layers.length=0;modal.close();modal.replaceChildren();
    if(restore&&returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
    returnFocus=null;
  }
  modal.addEventListener('cancel',e=>{e.preventDefault();popMenu();});
  function navigate(view){dismissMenu(false);mode=view;render();}
  function formalView(){
    if(state.scene!==S.end)return 'story';
    if(state.room)return 'facility';
    return state.position==='hub'?'hub':'ship';
  }
  function get(id){return g.localStorage.getItem(id);}
  function slotKey(i){return i===0?key:key+'-slot-'+i;}
  function persist(next){
    const encoded=S.encode(next);
    S.decode(encoded);
    if(get(key)!==raw)throw Error('자동 저장이 변경되었습니다. 다시 불러오세요.');
    g.localStorage.setItem(key,encoded);raw=encoded;state=next;
  }
  function launch(next){
    const existing=get(key);
    if(existing&&!confirm('현재 자동 저장을 교체하시겠습니까?'))return;
    raw=existing;persist(next);
    navigate(formalView());
  }
  function readSlot(entry){
    if(entry===null)return {reason:'저장된 모험이 없습니다.'};
    try{return {value:S.decode(entry)};}
    catch{return {reason:'이 저장을 읽을 수 없습니다.'};}
  }
  function continueSlot(entry){
    const result=readSlot(entry);
    if(!result.value)throw Error(result.reason);
    state=result.value;raw=get(key);navigate(formalView());
  }
  function exportSave(save){
    const url=URL.createObjectURL(new Blob([S.encode(save)],{type:'application/json'})),a=el('a');
    a.href=url;a.download='far-light-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  const iconPaths=[
    'M12 1 14 9 23 12 14 15 12 23 10 15 1 12 10 9Z','m6 3 15 9L6 21Z',
    'M3 3h14l4 4v14H3Z M7 3v7h9V3 M7 21v-7h10v7',
    'm9 2 6 0 1 3 3 1 3 4-2 2 1 4-4 4-3-1-3 3-5-2 0-3-4-2V9l4-2 1-3Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
  ];
  function titleIcon(index){
    const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
    const path=doc.createElementNS(svg.namespaceURI,'path');
    path.setAttribute('d',iconPaths[index]);
    if(index===0)path.setAttribute('fill','currentColor');
    svg.append(path);return svg;
  }
  function renderTitle(){
    const main=el('main',null,'title-scene'),art=el('div',null,'title-art');
    const heading=el('h1',null,'title-logo');
    const background=el('img',null,'title-background'),logo=el('img');
    background.src=D.titleAssets?.title_background??'far-light/title/title_background.png';
    background.alt='';
    logo.src=D.titleAssets?.title_logo??'far-light/title/title_logo.png';
    logo.alt='AKASHA 먼빛의 항로 FAR LIGHT 머나먼 별을 향하여';
    heading.append(logo);art.append(background,heading);
    const lastSave=readSlot(get(key));
    const choices=[action('CX 전열 전투',()=>{research=false;navigate('battle04')}),action('새로운 모험',()=>launch(S.start())),
      action('이어하기',()=>continueSlot(get(key)),!lastSave.value),
      action('저장 관리',()=>openMenu('manage')),action('환경 설정',()=>openMenu('settings'))];
    const menu=el('nav',null,'title-menu');
    menu.setAttribute('aria-label','메인 메뉴');
    const buttons=choices.map((choice,index)=>{
      const wrap=el('div',null,'title-button-frame'),button=btn(choice);
      button.classList.add('title-button');
      button.dataset.slotPosition=index+1;
      button.replaceChildren(titleIcon(index),el('span',choice.label));
      if(index===1&&lastSave.reason)button.title=lastSave.reason;
      wrap.append(button);menu.append(wrap);return button;
    });
    function select(button){
      buttons.forEach(item=>item.parentElement.classList.toggle('title-selected',item===button));
    }
    select(buttons[0]);
    menu.addEventListener('focusin',event=>select(event.target));
    menu.addEventListener('focusout',event=>{if(!menu.contains(event.relatedTarget))select(buttons[0]);});
    menu.addEventListener('keydown',event=>{
      if(event.altKey||event.ctrlKey||event.metaKey||!['ArrowUp','ArrowDown','Home','End'].includes(event.key))return;
      const active=buttons.filter(button=>!button.disabled),current=active.indexOf(event.target);
      if(current<0)return;
      const next=event.key==='Home'?0:event.key==='End'?active.length-1:
        (current+(event.key==='ArrowDown'?1:-1)+active.length)%active.length;
      event.preventDefault();active[next].focus();
    });
    main.append(art,menu);app.append(main);
    if(dev){
      const tools=el('details',null,'title-tools');
      tools.append(el('summary','개발 도구'),btn(action('3단계 개발 검증',()=>{
      const stored=get(trialKey);
      demo=stored?E.decode(stored):E.start();navigate('demo');
      })));
      tools.append(btn(action('연구 전투 · CX',()=>{research=true;navigate('battle04')})));
      app.append(tools);
    }
  }
  const end=()=>action('타이틀',()=>openMenu('title'));
  function leaveFacility(){
    clearTimeout(activationTimer);activating=null;
    const {room,...next}=state;
    if(room)persist(next);
    navigate('ship');
  }
  const toShip=(label='함선')=>action(label,leaveFacility);
  function popMenu(){
    if(layers.length>1){layers.pop();showMenu();}else dismissMenu();
  }
  function openMenu(view='system'){
    if(!layers.length){returnFocus=doc.activeElement;slot=view==='save'?1:0;}
    else if(view==='save')slot=1;
    else if(view==='load')slot=0;
    layers.push(view);showMenu();
  }
  function showMenu(){
    const view=layers.at(-1);
    const title={system:'시스템 메뉴',settings:'환경 설정',title:'타이틀로 돌아가기',exit:'게임 종료',
      manage:'저장 관리',save:'저장',load:'불러오기'}[view];
    const bar=el('header',null,'menu-header'),heading=el('h2',title),close=btn(action('×',popMenu));
    heading.id='menu-title';close.setAttribute('aria-label','닫기');bar.append(heading,close);
    const body=el('div',null,'menu-body'),controls=el('div',null,'menu-actions'),feedback=el('p',null,'menu-status');
    feedback.setAttribute('role','status');
    modal.replaceChildren(bar,body,controls,feedback);
    if(view==='system'){
      for(const [id,label,hint] of [
        ['save','저장','현재 진행 기록'],['load','불러오기','저장된 진행 복원'],
        ['settings','환경 설정','게임 환경 조정'],['title','타이틀로 돌아가기','메인 화면으로 이동'],
        ['exit','게임 종료','현재 플레이 종료'],[null,'게임으로 돌아가기','시스템 메뉴 닫기']
      ]){
        const b=btn(action(label,id?()=>openMenu(id):popMenu,id==='save'&&(mode==='demo'||!state),id==='exit'?'danger':''));
        b.append(el('small',hint));body.append(b);
      }
    }else if(view==='settings'){
      const group=el('div',null,'motion-options');
      group.setAttribute('role','group');group.setAttribute('aria-label','UI 애니메이션');
      for(const [option,label] of [['on','켜기'],['off','끄기']]){
        const b=btn(action(label,()=>{
          g.localStorage.setItem(optionsKey,option);
          refreshMotion();
          for(const other of group.children)other.setAttribute('aria-pressed',String(other===b));
        }));
        b.setAttribute('aria-pressed',String(doc.documentElement.dataset.motion===option));
        group.append(b);
      }
      body.append(el('h3','UI 애니메이션'),group,el('p',D.monitor.settings));
    }else if(view==='title'||view==='exit'){
      textBlock(body,{kind:'system',text:D.monitor[view]});
      controls.append(btn(view==='title'?action('타이틀로 돌아가기',()=>navigate('title')):
        action('종료한다',()=>{if(g.opener)g.close();navigate('closed');},false,'danger')),btn(action('취소',popMenu)));
    }else saves(body,controls,view);
    if(!modal.open)modal.showModal();
    const selected=body.querySelector('[aria-pressed="true"]')??close;
    selected.focus({preventScroll:true});
  }
  function textBlock(main,block,name){
    const portrait=S.portrait(block,D.speakers,D.portraits);
    const panel=el('section',null,'line '+block.kind);
    if(portrait){
      const img=el('img');img.src=portrait.src;img.alt=portrait.name;panel.append(img);
    }
    const copy=el('div');
    if(portrait)copy.append(el('strong',portrait.name,'speaker'));
    if(block.kind==='system')copy.append(el('strong','시스템','eyebrow'));
    const text=S.line(block.text,name);
    if(block.kind==='narration'){
      for(const paragraph of text.split(/\n\n/))copy.append(el('p',paragraph));
    }else copy.append(el('p',block.kind==='system'?text.replace(/^시스템:\s*/,''):text));
    panel.append(copy);main.append(panel);
  }
  function story(main){
    const scene=S.scene(state.scene),block=scene.blocks[state.page],speciesPage='reboot.prologue.species';
    main.append(el('span','프롤로그','eyebrow'),el('h1',scene.title));
    const advance=(id,extra={})=>{
      const next=S.apply(state,{scene:state.scene,page:state.page,id,...extra});
      persist(next);navigate(formalView());
    };
    if(block){
      const display=S.paragraph(scene.id,state.page,block.text)
        .replaceAll('[입력한 이름]',()=>state.pendingName??'[입력한 이름]')
        .replaceAll('[종족명]',()=>C.species[state.pendingSpecies]??'[종족명]');
      textBlock(main,{...block,text:display},state.draft.name);
    }
    if(scene.planetPanel){
      const info=scene.planetPanel,panel=el('section',null,'planet-info');
      panel.append(el('span',info.heading,'planet-heading'),el('h2',info.name),el('p',info.countrySystem));
      const list=el('dl');
      for(const [label,value] of info.rows)list.append(el('dt',label),el('dd',value));
      panel.append(list);main.append(panel);
    }
    if(!block&&scene.id.endsWith('.confirm'))main.append(el('p',
      [state.draft.name,C.species[state.draft.species],C.identities[state.draft.identity]].join(' · '),'line'));
    const progress=(id,label='다음')=>action(label,()=>advance(id),false,'progress');
    if(state.page<scene.blocks.length-1)return {choices:[progress('@next')]};
    if(scene.id==='reboot.prologue.memory')return {choices:[progress('@planet_begin')]};
    if([S.planetOrigin,'reboot.prologue.origin'].includes(scene.id))return {
      choices:Object.entries(D.monitor12.planets).map(([planet,data])=>action(data.name,()=>advance('@planet_preview',{planet})))};
    if(scene.planetPanel)return {choices:[progress('@planet_confirm',D.monitor12.confirm),action(D.monitor12.back,()=>advance('@planet_back'))]};
    if(scene.id===S.planetConfirmed)return {choices:[progress('@planet_depart',D.monitor12.confirmed.depart)]};
    if(scene.id===D.bindings.entry){
      const label=el('label','주인공 이름'),name=el('input');
      name.name='name';name.autocomplete='off';name.value=state.pendingName??'';
      label.append(name);main.append(label);
      const submit=()=>advance('@name_check',{name:name.value});
      name.addEventListener('keydown',e=>{
        if(e.key==='Enter'&&!e.repeat&&!e.isComposing&&e.keyCode!==229){e.preventDefault();safe(submit);}
      });
      return {choices:[action(scene.choices[0].text,submit,false,'progress')]};
    }
    if(scene.id===S.nameReview)return {choices:[progress('@name_confirm','확정한다'),progress('@name_back','다시 입력한다')]};
    if(scene.id===speciesPage)return {choices:scene.choices.map(c=>action(c.text,()=>advance('@species_preview',{species:c.id})))};
    if(scene.id===S.speciesReview)return {choices:[progress('@species_confirm','확정한다'),progress('@species_back','다시 선택한다')]};
    if(scene.id===S.speciesDone)return {choices:[progress('@species_done')]};
    if(scene.id.startsWith(speciesPage+'.'))return {choices:[progress('@species_check')]};
    return {choices:scene.choices.map(c=>progress(c.id,S.line(c.text,state.draft.name)))};
  }
  function saves(main,controls,view){
    const list=el('div',null,'saves');
    let picked;
    for(let i=0;i<=10;i++){
      const text=get(slotKey(i)),result=readSlot(text);
      const detail=result.value?(result.value.draft.name??result.value.pendingName??'프롤로그'):
        text?'읽을 수 없는 저장':'비어 있음';
      const b=btn(action((i===0?'자동 저장':'슬롯 '+i)+' · '+detail,()=>{slot=i;showMenu();},i===0&&view==='save'));
      b.dataset.slot=i;b.setAttribute('aria-pressed',String(i===slot));list.append(b);
      if(i===slot)picked=text;
    }
    main.append(list);
    const playable=state&&(mode!=='title'&&mode!=='demo');
    if(view!=='save')controls.append(btn(action('불러오기',()=>continueSlot(picked),!readSlot(picked).value)));
    if(view!=='load')controls.append(btn(action('선택 슬롯에 저장',()=>{
      if(picked&&!confirm('선택 슬롯을 덮어쓰시겠습니까?'))return;
      if(get(slotKey(slot))!==picked)throw Error('저장 슬롯이 변경되었습니다.');
      g.localStorage.setItem(slotKey(slot),S.encode(state));dismissMenu();
    },!playable||slot===0,'confirm')));
    if(view==='manage')controls.append(btn(action('선택 슬롯 삭제',()=>{
      if(!confirm('선택 슬롯을 삭제하시겠습니까?'))return;
      if(get(slotKey(slot))!==picked)throw Error('저장 슬롯이 변경되었습니다.');
      g.localStorage.removeItem(slotKey(slot));if(slot===0)raw=null;showMenu();
    },!picked,'danger')));
    const exportable=playable?state:readSlot(picked).value;
    controls.append(btn(action('JSON 내보내기',()=>exportSave(exportable),!exportable)),
      btn(action('JSON 가져오기',()=>file.click())),btn(action('뒤로',popMenu)));
  }
  file.addEventListener('change',async ()=>{
    const f=file.files[0];file.value='';if(!f)return;
    try{if(f.size>32768)throw Error('저장 파일 크기가 너무 큽니다.');launch(S.decode(await f.text()));status.textContent='';}
    catch(e){notice(e.message);}
  });
  function ship(main){
    const x=state.ship,[planet,hub]=S.hubs[state.draft.origin];
    main.append(el('span',planet+' · '+hub,'eyebrow'),el('h1','먼빛'),el('p',
      [x.protagonist.name,C.species[x.protagonist.speciesId],C.powers[x.protagonist.powerId],x.resources.cr+' Cr'].join(' · '),'line'));
    return {choices:[...Object.entries(F.facilities).map(([id,f])=>action(f.label,()=>enterFacility(id))),
      action('개인 공간',()=>enterFacility('personal')),action('동맹 거점',()=>{
        persist({...state,position:'hub'});navigate('hub');
      }),action('항행',()=>navigate('blocked'))]};
  }
  function enterFacility(id){
    const open=id==='personal'||state.ship.facilities.opened.includes(id);
    const seen=open?state.seen:state.lockedSeen??[];
    const next={...state,room:{id,reading:seen.includes(id)?null:open?'open':'standby'}};
    if(next.room.reading)next[open?'seen':'lockedSeen']=[...seen,id];
    persist(next);navigate('facility');
  }
  const costText=cost=>Object.entries(cost??{}).map(([k,v])=>k==='cr'?v+' Cr':k+' '+v).join(' · ');
  function facilities(main){
    const {id,reading}=state.room,name=F.facilities[id]?.label??'개인 공간', x=state.ship;
    const open=id==='personal'||x.facilities.opened.includes(id), copy=D.monitor.rooms[id][open?'open':'standby'];
    const deviceState=el('span',!open?'STANDBY':activating===id?'ACTIVATED':'ONLINE','room-indicator');
    deviceState.dataset.device=!open?'standby':activating===id?'activated':'online';
    main.dataset.device=deviceState.dataset.device;
    main.append(el('span','함선 시설','eyebrow'),el('h1',name),deviceState);
    if(reading)textBlock(main,{kind:'narration',text:copy.narration});
    // On a later visit keep the approved function description without replaying the opening notice.
    const system=open&&!reading&&D.monitor.rooms[id].standby
      ? copy.system.slice(copy.system.indexOf('. ')+2) : copy.system;
    textBlock(main,{kind:'system',text:system});
    if(['training','research','workshop','operations','cockpit','crew','medical'].includes(id))
      main.append(el('small',D.monitor.unavailable,'unavailable'));
    const commit=cmd=>{persist({...state,ship:C.dispatch(x,cmd)});render();};
    if(id==='personal')return {choices:[...Object.entries(C.powers).map(([id,label])=>
      action(label,()=>commit({type:'selectPower',powerId:id}),x.protagonist.powerId===id)),toShip('돌아가기')]};
    if(!open){
      const q=F.quote(x,'open',id);
      main.append(el('p','개방 비용 '+costText(q.cost)+' · '+(q.reason??'구매 가능'),'room-cost'));
      return {choices:[action('개방',()=>{
        const ship=C.dispatch(state.ship,{type:'openFacility',id});
        persist({...state,ship,seen:[...new Set([...state.seen,id])],room:{id,reading:'open'}});
        clearTimeout(activationTimer);activating=id;
        navigate('facility');
        activationTimer=setTimeout(()=>{
          activating=null;
          const current=app.querySelector('[data-device=activated].room-indicator');
          if(current){current.textContent='ONLINE';current.dataset.device='online';monitorBody().dataset.device='online';}
        },1000);
      },!!q.reason,'progress'),toShip('돌아가기')]};
    }
    const upgrades=[];
    for(const [upgrade,f] of Object.entries(F.upgrades).filter(([,f])=>f.facility===id)){
      const q=F.quote(x,'upgrade',upgrade);
      main.append(el('p',f.label+' · '+F.effect(x,upgrade)+(q.next==null?'':' → '+q.next+' · '+costText(q.cost))+
        (q.reason?' · '+q.reason:''),'line'));
      upgrades.push(action('강화 '+f.label,()=>commit({type:'upgradeFacility',id:upgrade}),!!q.reason));
    }
    return {choices:[...upgrades,...(id==='crew'?[action('하루 보내기',()=>commit({type:'spendDay'}))]:[]),toShip('돌아가기')]};
  }
  function hub(main){
    const [planet,name,speakerId]=S.hubs[state.draft.origin];
    main.append(el('span',planet,'eyebrow'),el('h1',name));
    const greeting=D.registrars[speakerId];
    if(greeting)textBlock(main,{kind:'speech',speakerId,text:greeting});
    return {choices:[action('의뢰 게시판',()=>navigate('quests')),
      action('함선으로 돌아간다',()=>{persist({...state,position:'ship'});navigate('ship');})]};
  }
  function quests(main){
    main.append(el('h1','의뢰 게시판'));
    const planet=Object.keys(S.hubs).indexOf(state.draft.origin);
    for(const [[title,kind,issuer],text] of D.quests.slice(planet*5,planet*5+5)){
      const section=el('article',null,'line');section.append(el('h2',title),el('small',kind+' · '+issuer),el('p',text));main.append(section);
    }
    main.append(el('p','목표 배치 승인 대기 · SCRIPT_PENDING'));
    return {choices:[action('거점',()=>navigate('hub'))]};
  }
  function select(label,options,parent){
    const field=el('label',label),box=el('select');
    for(const [id,name] of options){const o=el('option',name);o.value=id;box.append(o);}
    field.append(box);parent.append(field);return box;
  }
  let route=null;
  async function settle(battle){
    if(!route||battle.route!==route.id||!battle.result||battle.replay)return;
    try{await navigator.locks.request(trialKey,()=>{
      if(get(trialKey)!==route.raw)throw Error('탐사 진행이 변경되어 중복 정산을 중단했습니다.');
      const next=E.dispatch(E.decode(route.raw),battle.result==='win'?{type:'cell',action:'resolve'}:{type:'fail'},D.quests);
      const raw=JSON.stringify(next);E.decode(raw);g.localStorage.setItem(trialKey,raw);
      if(get(trialKey)!==raw)throw Error('탐사 저장 확인 실패');
      demo=next;route=null;navigate('demo')
    })}catch(e){notice(e.message);alert(e.message)}
  }
  function devApply(cmd){
    const next=E.dispatch(demo,cmd,D.quests);
    g.localStorage.setItem(trialKey,JSON.stringify(next));demo=next;render();
  }
  const dAction=(label,cmd,disabled=false)=>action(label,()=>devApply(cmd),disabled);
  function demoPanel(main){
    main.append(el('span','정식 캠페인과 분리된 개발 검증','eyebrow'),el('h1','항행 · 의뢰 · 탐사'),
      el('p','위치 '+demo.planet+' · '+demo.position+' · 경과 '+demo.minutes+'분'+(demo.closed?' · '+demo.closed:'')));
    if(demo.expedition)return exploration(main);
    for(const q of demo.quests){
      const panel=el('div',null,'line');panel.append(el('p',q.title+' · '+q.status+' · '+q.confirmed+'/'+q.count+
        ' · 기한 '+q.due+'분'+(q.preview!=null?' · 실적 예상 '+q.preview:'')));
      if(q.status==='accepted'&&q.planet===demo.planet&&demo.position==='hub'){
        panel.append(btn(dAction('포기',{type:'abandon',id:q.id})));
        if(q.type==='delivery')panel.append(btn(dAction('납품 검증',{type:'previewDelivery',id:q.id,units:q.count})));
      }
      main.append(panel);
    }
    if(demo.position==='hub'){
      for(const q of demo.board[demo.planet]){
        const panel=el('article',null,'line');panel.append(el('h2',q.title),el('small',q.kind+' · '+q.issuer),
          el('p',q.text),el('p','목표 '+q.count+' · '+E.dueMinutes(q.tier)/60+'시간 · 예상 '+q.credits+' Cr'),
          btn(dAction('수주',{type:'accept',id:q.id},demo.quests.some(x=>x.id===q.id))));main.append(panel);
      }
      return {choices:[dAction('개발 함선',{type:'ship'})]};
    }
    const rank=select('검증 등급',[[0,'수습'],[1,'일반'],[2,'인증']],main);rank.value=demo.rank;
    const discount=select('항행 감소율',[0,5,10,15,20,25].map(x=>[x,x+'%']),main);discount.value=demo.discount;
    const worlds=[...('ABCDEFG')].map(x=>[x,x]);
    const dest=select('목적지',worlds,main),via=select('경유지',[['','없음'],...worlds],main);
    const routeText=el('p');
    function quote(){
      const route=E.route(demo.planet,dest.value,demo.rank,demo.discount,via.value?[via.value]:[]);
      routeText.textContent=route?'예상 '+route.nodes.join(' → ')+' · '+route.minutes+'분':'항행 제한';
    }
    dest.addEventListener('change',quote);via.addEventListener('change',quote);quote();main.append(routeText);
    const label=el('label','탐사 시드'),seed=el('input');seed.type='number';seed.value=demo.prepared?.seed??demo.seed;label.append(seed);main.append(label);
    const keyword=select('검증 키워드',[['test-a','test-a'],['test-b','test-b'],['test-c','test-c']],main);
    if(demo.prepared?.planet===demo.planet)main.append(el('p','준비 시드 '+demo.prepared.seed+
      ' · '+(demo.prepared.keyword??'test-a')+' · 남은 리롤 '+demo.rerolls));
    return {choices:[action('설정 적용',()=>devApply({type:'configure',rank:Number(rank.value),discount:Number(discount.value)})),
      action('항행',()=>devApply({type:'travel',to:dest.value,via:via.value?[via.value]:[]})),
      dAction('개발 거점',{type:'hub'},!['A','B','C'].includes(demo.planet)),
      action('지도 준비',()=>devApply({type:'prepare',seed:Number(seed.value)})),
      dAction('리롤 검증값 채우기',{type:'testRerolls',count:[1,3,4][demo.rank]}),
      action('키워드 리롤',()=>devApply({type:'reroll',keyword:keyword.value}),demo.rerolls===0||demo.prepared?.planet!==demo.planet),
      dAction('탐사 진입',{type:'begin'},demo.prepared?.planet!==demo.planet)]};
  }
  const tileNames={start:'입구',boss:'보스',survey:'필수 목표',shop:'상점',heal:'회복',normal:'적',enhanced:'강화 적',
    elite:'엘리트',gather:'채집',event:'사건',treasure:'보물'};
  const tileIcons={start:'입',boss:'보',survey:'목',shop:'상',heal:'회',normal:'적',enhanced:'강',elite:'엘',gather:'채',event:'사',treasure:'보'};
  function exploration(main){
    const e=demo.expedition,{size}=e.map,x=e.position%size,y=Math.floor(e.position/size);
    const v=C.camera(size,size,x,y), projection=E.mapView(e,analysis), grid=el('div',null,'map');
    grid.setAttribute('aria-label','탐사 지도 · 가로 7 세로 5');
    for(let row=v.y;row<v.y+v.rows;row++)for(let col=v.x;col<v.x+v.columns;col++){
      const tile=row*size+col,p=projection[tile], current=tile===e.position,adjacent=Math.abs(col-x)+Math.abs(row-y)===1;
      const name=current?'현재 위치':tileNames[p.type]??(p.walk?'이동 가능':p.walk===false?'벽':'미확인');
      const b=btn(dAction(current?'●':p.hidden?'숨':p.used?'✓':tileIcons[p.type]??(p.walk?'·':p.walk===false?'#':'?'),
        {type:'move',tile},!adjacent||p.walk!==true||!!e.pending));
      b.dataset.tile=tile;b.setAttribute('aria-label',name+' '+(col+1)+','+(row+1));
      if(current)b.setAttribute('aria-current','location');
      grid.append(b);
    }
    main.append(el('h2',e.map.floor+'층 · '+size+'×'+size),grid);
    if(e.pending)main.append(el('p',e.pending==='hidden'?'히든 · '+e.map.hidden.type:tileNames[e.pending]));
    const choices=[action(analysis?'분석 닫기':'지도 분석',()=>{analysis=!analysis;render();},e.map.floor!==1)];
    if(e.pending){
      let units;
      if(e.pending==='gather'){
        const label=el('label','검증 채집량'),input=el('input');
        input.type='number';input.min=0;input.value='0';label.append(input);main.append(label);units=input;
      }
      if(['normal','elite','boss'].includes(e.pending)){
          const offered=Object.values(g.Reboot04Battle.encounters).filter(x=>x.tier===e.pending);
          const encounter=el('select');for(const x of offered){const o=el('option',x.label);o.value=x.id;encounter.append(o)}
          const squad=el('div'),party=[];
          for(const [owner,label] of [['risha','리샤'],['louis','루이'],['baekha','백하']]){
            const on=el('input');on.type='checkbox';on.checked=true;const field=el('label',label),ability=el('select');
            for(const p of CX.passives.filter(x=>x.owner===owner)){const option=el('option',p.name);option.value=p.passive;option.selected=p.default;ability.append(option)}
            field.prepend(on);field.append(ability);squad.append(field);party.push({owner,on,ability})
          }
          main.append(squad,el('p','개발 탐사 · 기존 조우 직접 선택 (정식 배치 제외)'),encounter);
          choices.unshift(action('전투 진입',()=>{
            const raw=get(trialKey);if(raw!==JSON.stringify(demo))throw Error('탐사 저장을 다시 확인하세요.');
            const team=party.filter(p=>p.on.checked),options={companions:team.map(p=>p.owner),agents:1+team.length};
            for(const p of team){options['actual'+p.owner[0].toUpperCase()+p.owner.slice(1)]=true;options[p.owner+'Passive']=p.ability.value}
            route={raw,options,id:[e.map.seed,e.map.floor,e.position,demo.minutes,e.pending,encounter.value].join('/'),seed:e.map.seed,encounterId:encounter.value};
            research=false;navigate('battle04')
          }));
        }
        choices.unshift(action('개발 처리',()=>devApply({type:'cell',action:'resolve',units:units?Number(units.value):undefined})),
        dAction('보류',{type:'cell',action:'defer'}));
    }
    if(!e.pending&&(e.position===e.map.start||e.bossDone&&e.position===e.map.boss))choices.unshift(dAction('귀환',{type:'return'}));
    if(e.bossDone&&!e.pending&&e.position===e.map.boss&&e.map.floor<3)choices.unshift(
      dAction('심층 경로 1',{type:'deeper',branch:1}),dAction('심층 경로 2',{type:'deeper',branch:2}));
    choices.push(dAction('검증 실패',{type:'fail'}));
    return {choices};
  }
  function blocked(main){
    main.append(el('h1','항행'),el('p','정식 항로 승인 대기 · SCRIPT_PENDING'));
    return {choices:[toShip()]};
  }
  function closed(main){
    main.append(el('h1','FAR LIGHT'));textBlock(main,{kind:'system',text:D.monitor.closed});
    return {choices:[action('타이틀로 돌아가기',()=>navigate('title'))]};
  }
  const views={story,ship,facility:facilities,hub,quests,demo:demoPanel,blocked,closed};
  const monitorBody=()=>app.querySelector('.monitor-body');
  function render(){
    app.replaceChildren();
    app.classList.toggle('on-title',mode==='title');
    app.classList.toggle('on-reboot04-battle',mode==='battle04');
    if(mode==='battle04'){
      const profile=state??readSlot(get(key)).value;
      const confirmed=profile?.history.some(step=>step.id==='@species_confirm');
      const registration=profile?.ship?.protagonist??(confirmed?{speciesId:profile.draft.species,name:profile.draft.name}:null);
      g.Reboot04UI.mount(app,()=>{const view=route?'demo':'title';route=null;navigate(view)},{registration,research,route,settle}).catch(e=>{notice(e.message);console.error(e)});return;
    }
    if(mode==='title'){renderTitle();return;}
    const header=el('header',null,'monitor-header'),brand=el('div',null,'monitor-brand'),
      connection=el('div',null,'monitor-connection');
    brand.append(el('strong','✦ FAR LIGHT'),el('small','SHIP INTERFACE / 01'));
    connection.append(el('strong','ONLINE'),el('small'));
    header.append(brand,connection);
    const screen=el('div',null,'monitor-frame'),pane=el('div',null,'monitor-pane'),
      main=el('main',null,'monitor-body');
    const effects=el('div',null,'monitor-effects');
    effects.setAttribute('aria-hidden','true');
    pane.append(effects,main);screen.append(pane);
    const {choices}=views[mode](main);
    if(!main.querySelector('.eyebrow')){
      const classification={ship:'함선',hub:'행성 거점',quests:'동맹 거점',blocked:'항행',closed:'시스템'}[mode];
      if(classification)main.prepend(el('span',classification,'eyebrow'));
    }
    connection.lastChild.textContent=main.querySelector('h1')?.textContent??'';
    const dock=el('nav',null,'dock');dock.setAttribute('aria-label','행동 선택 슬롯');
    const index=choices.length>14?[]:choices;
    if(choices.length>14)notice('선택지 배치가 필요한 화면입니다.');
    for(let i=1;i<=15;i++){
      const slot=el('div',null,'choice');slot.dataset.slotPosition=i;
      const a=i===15&&mode!=='closed'?action('메뉴',()=>openMenu(),false,'menu'):index[i-1];
      const badge=el('span',String(i).padStart(2,'0'),'slot-number');
      badge.setAttribute('aria-hidden','true');
      if(a){const b=btn(a);b.replaceChildren(badge,el('span',a.label,'choice-label'));b.dataset.long=String([...a.label].length>8);slot.append(b);}
      else {slot.append(badge);slot.setAttribute('aria-hidden','true');}
      dock.append(slot);
    }
    const foot=el('footer','AKASHA SYSTEMS // FAR LIGHT','monitor-footer');
    const lights=el('div',null,'monitor-lights');lights.setAttribute('aria-hidden','true');
    for(let i=0;i<5;i++){const lamp=el('i');lamp.style.setProperty('--phase',i*.5+'s');lights.append(lamp);}
    foot.append(lights);
    app.append(header,screen,dock,foot);
    const focus=main.querySelector('h1');if(focus){focus.tabIndex=-1;focus.focus({preventScroll:true});}
  }
  doc.addEventListener('keydown',e=>{
    if(e.repeat){
      if(e.key==='Enter'&&e.target.closest('button'))e.preventDefault();
      return;
    }
    if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.keyCode===229)return;
    if(e.key==='Escape'&&modal.open){e.preventDefault();popMenu();return;}
    if(modal.open)return;
    if(e.key==='Escape'&&mode!=='title'&&mode!=='closed'){e.preventDefault();openMenu();return;}
    if(e.target.closest('input,select,textarea,[contenteditable]'))return;
    const arrows={ArrowLeft:-1,ArrowRight:1,ArrowUp:-2,ArrowDown:2,a:-1,d:1,w:-2,s:2};
    if(mode==='demo'&&demo.expedition&&!demo.expedition.pending&&Object.hasOwn(arrows,e.key)){
      const map=demo.expedition.map,key=arrows[e.key],step=Math.abs(key)===2?key/2*map.size:key;
      const tile=app.querySelector('[data-tile="'+(demo.expedition.position+step)+'"]:not(:disabled)');
      if(tile){e.preventDefault();tile.click();}return;
    }
    const match=e.shiftKey&&/^Digit([1-5])$/.exec(e.code);
    const n=match?10+Number(match[1]):!e.shiftKey&&/^[0-9]$/.test(e.key)?Number(e.key)||10:0;
    const target=n&&app.querySelector('[data-slot-position="'+n+'"] button:not(:disabled),button[data-slot-position="'+n+'"]:not(:disabled)');
    if(target){e.preventDefault();target.click();}
  });
  safe(()=>{refreshMotion();render();});
})(window);
