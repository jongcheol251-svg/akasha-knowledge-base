/* The enemy rules plug into BattleNext's existing damage, queue and command boundaries. */
(function(root){
  'use strict';
  const RPG=root.RPG,D=RPG.EnemyData,{atk,area,block,status,gen,action}=D.make;
  const live=u=>!!u&&u.hp>0;
  const party=s=>s.front.filter(x=>live(x)&&!x.captive);
  const children=(s,u)=>s.enemies.filter(e=>e.enemy?.parent===u.id);
  const aliveChildren=(s,u)=>children(s,u).filter(live);
  const find=(s,id)=>[...s.front,...s.enemies].find(u=>u.id===id);
  const idOf=u=>u?.enemy?.definitionId;
  const has=(u,id)=>u?.enemy?.traits.includes(id)===true;
  const caseOf=(u,id)=>idOf(u)===id;
  const nth=(n,rate)=>Number(BigInt(n)*BigInt(rate)/10000n);
  const within=(unit,percent)=>BigInt(unit.hp)*100n<=BigInt(unit.maxHp)*BigInt(percent);
  const attackAction=a=>a.effects.some(e=>e.type==='damage'&&e.damageType!=='indirect');
  const attackEffect=e=>e.type==='damage'&&e.damageType!=='indirect';
  const powerEffect=e=>['boostResource','boostAfterglow','heatBoost','knotBoost','installTactic'].includes(e.type)||
    e.type==='growth'&&e.key!=='temporaryStrength'||e.type==='status'&&e.to==='self'&&['strength','dexterity'].includes(e.key);
  const laws=['no-attack','no-block','no-boss','no-minion'];
  const partyEnergy=(unit)=>Math.max(0,unit.maxEnergy-Number(!!unit.statuses.submerge));
  const countCorruption=unit=>unit.zones.discard.filter(card=>Object.hasOwn(D.cards,card.definitionId)).length;
  const isImmune=u=>caseOf(u,'deep_conductor')||!!u?.enemy?.critical;
  const validNumber=(n)=>Number.isSafeInteger(n)&&n>=0;
  function initial(raw){
    return {definitionId:raw.definitionId,parent:raw.parent??null,slot:raw.slot??0,traits:[...(raw.traits??[])],life:raw.hp===0?0:1,
      ready:1,target:null,chosen:null,link:null,phase:1,preferred:null,critical:null,reviveAt:null,pending:null,skipTurn:null,
      ward:0,plates:0,rage:0,charge:0,pressure:0,power:0,count:0,acted:0,dormant:false,rebuilt:false,
      firstAttack:false,temporary:0,energy:0,attackDamage:0,indirectDamage:0,damageBy:{},seen:{},liveResistance:null,
      retaliationTurn:0,firstCardTurn:0,traitUsed:false,previousLaws:{},law:null,lawReward:0};
  }
  function valid(s){
    const control=s.enemyControl;
    if(!control||control.version!==1||!validNumber(control.acted)||!control.totals||!control.counts||!control.telemetry)return false;
    let catalog;
    try{catalog=D.forBattle(control);}catch{return false;}
    return Object.values(control.totals).every(validNumber)&&Object.values(control.counts).every(validNumber)&&Object.values(control.telemetry).every(validNumber)&&
      s.enemies.every(u=>{
        const e=u.enemy,d=e&&catalog.units[e.definitionId];
        return d&&(d.hp===u.maxHp||d.plan==='Q-B01/M01'&&u.maxHp>=28&&(u.maxHp-28)%4===0)&&JSON.stringify(d.pattern)===JSON.stringify(u.pattern)&&new Set(e.traits).size===e.traits.length&&e.traits.every(t=>Object.hasOwn(D.trial.traits,t))&&
          validNumber(e.life)&&validNumber(e.ready)&&[1,2].includes(e.phase)&&
          ['ward','plates','rage','charge','pressure','power','count','acted','energy','attackDamage','indirectDamage',
            'firstCardTurn','retaliationTurn','lawReward'].every(k=>validNumber(e[k]))&&
          (e.parent==null||s.enemies.some(p=>p.id===e.parent&&
            [...(catalog.units[p.enemy?.definitionId]?.parts??[]),...(catalog.units[p.enemy?.definitionId]?.reserve??[])].includes(e.definitionId)))&&
          (e.critical==null||caseOf(u,'pressure_colossus')&&u.hp===0&&validNumber(e.critical.turn)&&validNumber(e.critical.damage));
      });
  }
  function description(s,u,catalog=D.forBattle(s.enemyControl)){
    const e=u.enemy,d=catalog.units[e.definitionId],v=d.values;
    const boss=e.parent&&find(s,e.parent),bossId=idOf(boss);
    if(e.critical)return e.critical.turn<s.turn?{...action('release',[area(e.critical.damage)],'all'),release:true}:action('preparing');
    if(!live(u)||e.ready>s.turn)return action('wait');
    if(e.dormant)return action('dormant');
    if(e.skipTurn===s.turn)return action('cancelled');
    if(s.en11){
      const q=s.en11,i=d.plan,k=Math.floor((s.turn-1)/4),n=u.intent;
      const hit=(x,h=1)=>action('attack',[atk(x,h)]),all=x=>action('area',[area(x)],'all');
      if(e.service?.turn===s.turn&&live(find(s,e.service.by)))return action('service');
      if(i==='L-N01'&&!e.acted&&n===0&&e.wakeLoss>=8)return hit(8);
      if(i==='L-N02'&&n===2&&e.stagger)return action('stagger',[block(3)]);
      if(i==='L-N09'&&n===1)return !e.storage?hit(6):within(u,50)?action('store',[block(9)]):hit(12);
      if(i==='H-N03'&&n===2)return hit(e.provoked?13:6);
      if(i==='H-N05'&&n===2)return all(7+Math.min(6,e.energy));
      if(i==='H-N08'&&n===1&&(e.alarm||!live(find(s,e.friend))))return hit(9);
      if(i==='Q-N06'&&n===1&&e.broken)return hit(9);
      if(i==='Q-N07'&&n===1)return hit(6+(q.attacked?3:0));
      if(i==='L-E03'&&n===2){
        const x=find(s,e.partner);return e.partner?(live(x)&&x.enemy.assault===u.id?all(8):hit(6)):hit(8);
      }
      if(i==='H-E03')return hit(10+2*n+Math.floor((s.turn-1)/3));
      if(i==='Q-E03'&&n===1)return hit(10+Math.floor((s.turn-1)/2));
      if(i==='Q-E01'&&e.rage>=5&&e.pending!=='exhausted')return action('rampage',[atk(5,5+(e.surplus||0))]);
      if(i==='L-B02'&&n===2||i==='Q-B01'&&n===2)return all((i==='L-B02'?7:6)+k);
      if(i==='L-B05'&&n===1)return all(8+k);
      if(i==='H-B05'&&aliveChildren(s,u).length===3)return action('detonate',[area(24)],'all');
      if(i==='Q-B01'){
        if(n===1)return hit(12+k);
        if(!n&&(party(s).length<2||aliveChildren(s,u).length||!live(find(s,e.prisoner))))return hit(14+k);
      }
      if(i==='Q-B04'&&k)return n===0?hit(12+k):n===1?all(7+k):action('renew',[atk(10+k)]);
      if(i==='Q-B03')return hit(12+2*k+(q.distance<6?4:q.distance<12?2:0));
    }

    if(e.pending==='reconstruct')return action('reconstruct');
    if(caseOf(u,'frenzied_fighter')){
      if(e.pending==='exhausted')return action('exhausted');
      if(e.rage>=v.rage)return action('rampage',[atk(v.damage,v.hits)]);
    }
    if(caseOf(u,'pressure_colossus'))return action('build-pressure');
    if(caseOf(u,'pressure_gatekeeper')){
      if(e.pressure<=v.low)return action('low-pressure',[status('vulnerable',v.vulnerable)]);
      if(e.pressure>=v.high)return action('high-pressure',[area(v.highDamage)],'all');
      return action('mid-pressure',[atk(v.midDamage)]);
    }
    if(caseOf(u,'runaway_capacitor')&&e.power>=v.limit)return action('overload');
    if(caseOf(u,'devouring_lord')&&e.pending==='boost')return action('empowered',[atk(v.damage,v.hits)]);
    if(['devouring_lord','deep_conductor'].includes(e.definitionId)&&e.reviveAt!=null&&e.reviveAt<=s.turn)
      return action('revive-minions');
    let current=(boss?.enemy.phase===2&&d.phase2?d.phase2:d.pattern)[u.intent];
    if(caseOf(u,'deep_conductor')){
      if(current.id==='command')return {...current,chosen:e.chosen};
      if(e.phase===2)return action('vulnerable',[status('vulnerable',v.phaseVulnerable,'allEnemies')],'all');
    }
    if(caseOf(u,'devouring_lord')&&current.id==='absorb')
      return {...current,chosen:e.chosen};
    if(caseOf(u,'absolute_enforcer')){
      if(current.id==='summon')return {...current,chosen:e.chosen,full:aliveChildren(s,u).length===children(s,u).length};
      if(e.phase===2)return u.intent===0?action('attack',[atk(v.damage,v.hits)]):action('area',[area(v.area)],'all');
    }
    if(caseOf(u,'information_corruptor')&&current.id==='devour'){
      return {...current,attack:true,perTarget:party(s).map(unit=>({id:unit.id,c:countCorruption(unit),
        expected:countCorruption(unit)+unit.zones.hand.filter(c=>{
          const face=D.cards[c.definitionId]?.base;
          return face&&!face.keywords.some(keyword=>keyword==='retain'||keyword==='volatile');
        }).length})),
      effects:[area(v.base)]};
    }
    if(caseOf(u,'runaway_capacitor')&&current.id==='discharge')return action('discharge',[area(current.effects[0].amount+e.power)],'all');
    if(bossId==='deep_conductor'&&boss.enemy.chosen===u.id&&description(s,boss,catalog).id==='command'){
      if(caseOf(u,'deep_executor')){
        const hit=current.effects[0],first=u.intent===0;
        return action('commanded-'+current.id,[atk(first?(boss.enemy.phase===2?v.multi2:v.multi):hit.amount,first?2:hit.hits+1)]);
      }
      if(caseOf(u,'deep_breaker'))return action('commanded-'+current.id,[area(current.effects[0].amount+v.command)],'all');
      if(caseOf(u,'deep_eroder'))return {...current,id:'commanded-'+current.id,
        effects:[...current.effects,status('submerge',catalog.units.deep_conductor.values.submerge,current.effects[0].to)]};
    }
    return current;
  }
  function intent(s,u,catalog=D.forBattle(s.enemyControl)){
    if(!u?.enemy||s.result||!live(u)&&!u.enemy.critical||!party(s).length)return null;
    const a=description(s,u,catalog),active=party(s);
    const scope=a.scope??'single',attack=attackAction(a);
    const planned=active.find(x=>x.id===u.enemy.preferred)||active.find(x=>x.id===u.enemy.target)||active[0];
    const taunt=scope==='single'&&attack?active.find(x=>x.statuses.taunt):null;
    const target=taunt??planned;
    return {scope,attack,targetId:scope==='all'?null:target.id,targetIds:scope==='all'?active.map(x=>x.id):[target.id],
      taunted:!!taunt,originalTargetId:planned.id,redirected:!!taunt&&taunt!==planned,
      stunned:u.statuses.stun?.eligibleTurn<=s.turn,action:a.id,chosen:a.chosen??null,full:!!a.full,
      effects:a.effects,perTarget:a.perTarget?.map(x=>({...x,damage:catalog.units.information_corruptor.values.base+
        catalog.units.information_corruptor.values.per*x.c,expectedDamage:catalog.units.information_corruptor.values.base+
        catalog.units.information_corruptor.values.per*x.expected})),phase:u.enemy.phase,life:u.enemy.life};
  }
  function violates(s,boss,unit,face,target){
    const law=boss.enemy.law?.[unit.id];
    if(!law)return false;
    if(law.kind==='no-attack')return !!(face.attack??face.effects.some(attackEffect));
    if(law.kind==='no-block')return face.effects.some(effect=>effect.type==='block');
    return face.effects.some(effect=>attackEffect(effect)&&(effect.to==='allEnemies'?
      law.kind==='no-boss'?live(boss):aliveChildren(s,boss).length>0:
      (effect.to??'target')==='target'&&(law.kind==='no-boss'?target===boss:
        live(target)&&target.enemy?.parent===boss.id)));
  }
  function create(s,api){
    const {emit,putStatus,loseHp,changeBlock,heal,expire,execute,generate,definition,stop,cause,drain}=api;
    const catalog=D.forBattle(s.enemyControl);
    const values=u=>catalog.units[idOf(u)].values;
    const forId=id=>s.enemies.filter(u=>live(u)&&caseOf(u,id));
    const choose=items=>{
      if(!items.length)return null;
      s.rng=(Math.imul(1664525,s.rng)+1013904223)>>>0;
      return items[Math.floor(s.rng/0x100000000*items.length)];
    };
    const context=(u,key,target=u,parent)=>({...cause('enemy:'+key,u,target),parent:parent??null});
    function event(u,key,amount=0,target=u,ctx=context(u,key,target),extra={}){
      const {totals,counts}=s.enemyControl;
      counts[key]=(counts[key]??0)+1;totals[key]=(totals[key]??0)+amount;
      return emit('enemyEffect',ctx,target,{mechanic:key,amount,life:u.enemy?.life??null,...extra});
    }
    const applyStatus=(owner,target,key,amount)=>putStatus(target,{key},amount,context(owner,key,target));
    const gain=(source,target,amount)=>changeBlock(target,RPG.BattleCommon.block(amount,target,false),context(source,'block',target));
    // EN-11 state belongs to the transaction snapshot, never the presentation clock.
    const q=s.en11;
    const plan=u=>catalog.units[idOf(u)]?.plan;
    const foes=i=>s.enemies.filter(u=>live(u)&&plan(u)===i);
    const lowest=list=>list.slice().sort((a,b)=>a.hp*b.maxHp-b.hp*a.maxHp)[0];
    const livingOthers=u=>s.enemies.filter(x=>live(x)&&x!==u&&!x.enemy.parent);
    function limitLoss(u,n){
      if(!q||plan(u)!=='H-E01')return n;
      const e=u.enemy;
      const budget=Math.max(1,Math[q.rounding](u.maxHp*(e.percent??10)/100));
      return Math.min(n,Math.max(0,budget-(e.used??0)));
    }
    function beforeStart(){
      q.attacked=false;q.lead=null;q.moves=0;
      const b=foes('Q-B05')[0],c=q.curses;
      if(b)for(const p of party(s)){
        const n=(c.C12||0)*4+5*(c.C31||0)+2*((c.C32||0)+(c.C33||0));
        if(n)loseHp(p,n,context(b,'omen-start',p),'indirect',true);
      }
    }
    function beforeEnd(){
      const b=foes('Q-B05')[0],c=q.curses;
      if(b)for(const p of party(s)){
        const n=(c.C22||0)*3*p.energy+(c.C23||0)*2*p.zones.hand.length;
        if(n)loseHp(p,n,context(b,'omen-end',p),'indirect',true);
      }
    }
    function requestOmen(){
      if(!foes('Q-B05').length||s.turn%3!==2)return false;
      const stage=Math.min(3,1+Math.floor(s.turn/3));
      q.omen={id:'omen-'+s.turn,options:[1,2,3].map(i=>'C'+stage+i)};
      return true;
    }
    function special(actor,c){
      if(c.type==='omen'){
        if(!q.omen||c.request!==q.omen.id||!q.omen.options.includes(c.option))throw Error('만료된 흉조');
        const b=foes('Q-B05')[0];q.omen=null;
        q.curses[c.option]=(q.curses[c.option]||0)+1;
        event(b,'omen',1,b,context(b,'omen'),{choice:c.option});
        if(c.option==='C13')for(const p of party(s))applyStatus(b,p,'weak',99);
        return;
      }
      const i={move:'L-B01',breath:'L-B05',run:'Q-B03'}[c.action],b=foes(i)[0];
      if(!b||!actor||actor.captive||actor.stunnedTurn===s.turn||actor.id!==s.selected||actor.energy<1||
         (c.action==='run'?q.moves>=2:actor.commandTurn===s.turn))throw Error('특수 명령 조건 미충족');
      actor.energy--;actor.commandTurn=s.turn;
      if(i==='L-B01')actor.cover=!actor.cover;
      if(i==='L-B05'){actor.oxygen=Math.min(8,actor.oxygen+3);actor.nextExempt=s.turn+1;}
      if(i==='Q-B03'){q.moves++;q.distance=Math.min(24,q.distance+3);q.escaped=q.distance===24;}
      event(b,c.action,1,actor);
    }
    function mask(b){
      const remaining=[b,...aliveChildren(s,b)];q.order=[];
      while(remaining.length){const x=choose(remaining);remaining.splice(remaining.indexOf(x),1);q.order.push(x.id);x.enemy.hidden=true;}
    }
    function reveal(u){
      if(!u?.enemy?.hidden)return;
      u.enemy.hidden=false;
      if(plan(u)==='Q-B04')for(const x of children(s,u))x.enemy.hidden=false;
      event(u,'reveal');
    }
    function release(b){
      for(const p of s.front)if(p.captive){delete p.captive;p.energy=0;event(b,'rescue',1,p);}
    }
    function injectSeed(b,p,top){
      const active=['draw','hand','discard'].flatMap(z=>p.zones[z]).filter(c=>['en_seed','en_root'].includes(c.definitionId));
      if(active.length<(foes('L-B02/M01').length?3:2))
        generate(p,gen('en_seed',1,top?'draw':'discard','target',top?'top':undefined),1,context(b,'sow',p));
    }
    function prepare(u){
      const e=u.enemy,i=plan(u),others=livingOthers(u);
      e.shelter=null;
      if(i==='H-E01'){
        e.percent??=10;e.plates=0;
        if(e.expand&&e.percent<100){
          e.percent+=10;if(q.strength)applyStatus(u,u,'strength',q.strength);
          event(u,'expand',e.percent);
        }
        e.expand=false;e.used=0;
      }
      if(i==='L-E01'){if(s.turn===1)e.liveResistance='attack';e.started=e.liveResistance;}
      if(i==='L-B05')for(const p of party(s)){p.oxygen??=8;p.exempt=p.nextExempt===s.turn;p.nextExempt=0;}
      if(i==='L-N09')e.storage??=2;
      if(i==='H-N09')e.stock??=2;
      if(i==='Q-B03')e.damage=0;
      if(i==='Q-N03')e.seen={};
      if(i==='Q-B01'&&!u.intent)e.prisoner=s.front.slice(e.cursor||0).concat(s.front.slice(0,e.cursor||0)).find(x=>live(x)&&!x.captive)?.id??null;
      if(i==='L-N06'||i==='H-N08'||i==='L-E03')e.friend=lowest(others)?.id??null;
      if(e.focus&&live(find(s,e.focus)))e.target=e.focus;
      if(i==='Q-E02'){
        e.window=!!e.openAt&&e.openAt<=s.turn&&party(s).some(x=>x.zones.hand.some(c=>c.definitionId==='cognitive_lock'));
        if(e.window)e.openAt=0;
      }
      if(i==='Q-E03')q.lastAttacker=null;
    }
    function afterAction(u,a,t,ctx,didAttack){
      const e=u.enemy,i=plan(u),slot=u.intent,loss=ctx.actionMeter.hp,k=Math.floor((s.turn-1)/4);
      const friend=find(s,e.friend);
      if(didAttack&&ctx.positive)q.attacked=true;
      if(!live(u)||s.result)return;
      if(a.id==='service'){
        const owner=find(s,e.service.by);
        event(owner,'service',heal(u,14+2*Math.floor((s.turn-1)/3),ctx)||0,u);
        e.service=null;return;
      }
      if(i==='L-N02'&&slot===1)e.stagger=!loss;
      if(i==='L-N03'&&slot===1)applyStatus(u,u,'vulnerable',1);
      if(i==='L-N06'&&!slot)live(friend)?gain(u,friend,10):gain(u,u,6);
      if(i==='L-N07'||i==='Q-N05'){
        e.focus=!slot?ctx.beforeInterception??t?.id??null:null;
        if(i==='L-N07'&&slot===1&&loss&&live(t)&&!ctx.actionMeter.intercepted)applyStatus(u,t,'weak',1);
      }
      if(i==='L-N09'&&slot===1&&e.storage)e.storage--;
      if(i==='H-N06'&&slot===2&&!e.shook){
        e.shook=true;const key=Object.keys(u.statuses).find(x=>definition(x).polarity==='harmful');if(key)expire(u,key,ctx,'cleanse');
      }
      if(i==='H-N07'&&slot===2&&e.shield){gain(u,u,4);e.shield=false;}
      if(i==='H-N08'&&slot===1&&!e.alarm){e.alarm=true;if(live(friend))applyStatus(u,friend,'strength',1);}
      if(i==='Q-N06'&&!slot){e.braced=u.block>0;e.broken=false;}
      if(i==='H-N03'&&slot===1)e.provoked=false;
      if(i==='L-E02'&&slot===2)event(u,'rest',heal(u,12,ctx)||0);
      if(i==='L-E03'&&slot===1){
        e.mantle=true;e.partner=live(friend)?friend.id:null;
        gain(u,u,10);if(e.partner){gain(u,friend,8);friend.enemy.assault=u.id;}
      }
      if(i==='L-E03'&&slot===2){
        if(e.mantle)gain(u,u,8);e.mantle=false;
        const x=find(s,e.partner);if(x)x.enemy.assault=null;
      }
      if(i==='H-E03'&&!slot){
        const x=lowest(livingOthers(u).filter(x=>/^H-N0[1-5789]$/.test(plan(x))))||u;
        x.enemy.service={by:u.id,turn:s.turn+1};event(u,'order',1,x);
      }
      if(i==='Q-E02'&&slot===1&&s.cardSerial>(ctx.serialBefore||0))e.openAt=s.turn+1;
      if(q.lead===u.id)q.follow=didAttack&&loss>0;
      if(i==='Q-E03'&&slot===0)e.ordered=s.turn+1;
      if(i==='L-B02'&&(!slot||s.turn>16))for(const p of party(s)){
        for(let n=0;n<(!slot&&s.turn>8?2:1);n++)injectSeed(u,p,!slot&&!n&&!!foes('L-B02/M02').length);
      }
      if(i==='H-B05'&&a.id==='assemble'){
        const count=s.turn<=8?1:s.turn<=16?2:3;
        for(const x of children(s,u).filter(x=>!live(x)).slice(0,count))spawn(u,x);
      }
      if(a.id==='capture'){
        const prison=children(s,u)[0],p=find(s,e.prisoner);
        spawn(u,prison);prison.hp=prison.maxHp=28+4*k;e.cursor=(s.front.indexOf(p)+1)%s.front.length;p.captive=prison.id;p.energy=0;event(u,'capture',1,p);
        if(s.selected===p.id)s.selected=party(s).find(x=>!x.captive)?.id??p.id;
      }
      if(i==='Q-B03')q.distance=Math.max(0,q.distance-3-Math.min(2,k)+Number(e.damage>=12));
      if(i==='Q-B04'&&slot===2){
        for(const x of aliveChildren(s,u))stop(x,{...ctx,retire:'renew'});
        for(const x of children(s,u).slice(0,s.turn>=9?3:2))spawn(u,x);
        mask(u);
      }
    }

    function opening(){
      if(q){
        const r=root.EN11.enc[q.encounter];
        if(!q.sync)r.slots.forEach((v,i)=>s.enemies[i].intent=v);
        if(foes('Q-B04').length)mask(foes('Q-B04')[0]);
      }
      for(const u of s.enemies.filter(live)){
        const e=u.enemy,v=values(u);
        e.ward=v.ward??0;e.plates=v.plates??0;e.charge=v.charge??0;e.pressure=v.initial??0;
        e.dormant=caseOf(u,'dormant_sentinel');
        if(v.immunity)applyStatus(u,u,'immunity',v.immunity);
        for(const [trait,effect] of [['excited','strength'],['regenerative','regeneration'],['resistant','immunity'],['guarded','protection']])
          if(has(u,trait))applyStatus(u,u,effect,catalog.traits[trait].amount);
        if(has(u,'armored'))gain(u,u,catalog.traits.armored.amount);
        if(caseOf(u,'resonant_pair')&&!e.link){
          const target=choose(s.enemies.filter(x=>x!==u&&live(x)&&!x.enemy.link));
          if(!target)throw Error('공명 쌍체에는 연결 대상이 필요합니다.');
          e.link=target.id;target.enemy.link=u.id;event(u,'link',0,target);
        }
      }
    }
    function nextLaws(u){
      const e=u.enemy,by={},used=new Set(),options=aliveChildren(s,u).length?laws:laws.slice(0,2);
      for(const member of party(s)){
        const score=kind=>2*Number(used.has(kind))+Number(e.previousLaws[member.id]===kind);
        const best=Math.min(...options.map(score)),kind=choose(options.filter(id=>score(id)===best));
        used.add(kind);by[member.id]={kind,cards:0,violations:0,executed:false};
        event(u,'law-assigned',0,member,context(u,'law-assigned',member),{law:kind});
      }
      e.law=by;e.previousLaws=Object.fromEntries(Object.entries(by).map(([id,x])=>[id,x.kind]));
    }
    function refresh(u){
      const e=u.enemy;
      if(!live(u))return;
      const current=description(s,u,catalog);
      if(caseOf(u,'devouring_lord')&&current.id==='absorb'&&!e.chosen)
        e.chosen=aliveChildren(s,u)[0]?.id??null;
      if(caseOf(u,'deep_conductor')&&current.id==='command'&&!e.chosen)
        e.chosen=choose(aliveChildren(s,u))?.id??null;
      if(caseOf(u,'absolute_enforcer')&&current.id==='summon'){
        const empty=children(s,u).filter(x=>!live(x));
        if(empty.length&&!empty.some(x=>x.id===e.chosen))e.chosen=choose(empty).id;
      }
    }
    function partyStart(){
      s.enemyControl.turnCards={};
      for(const u of s.enemies.filter(live)){
        const e=u.enemy;
        e.target=choose(party(s))?.id??null;
        e.firstCardTurn=0;e.temporary=0;e.preferred=null;e.damageBy={};
        if(caseOf(u,'adaptive_subject'))e.liveResistance=e.pending;
        if(caseOf(u,'absolute_enforcer')){
          e.phase=within(u,values(u).phase)?2:1;
          if(e.lawReward){applyStatus(u,u,'vulnerable',e.lawReward);event(u,'law-reward',e.lawReward);e.lawReward=0;}
          nextLaws(u);
        }
        if(!(caseOf(u,'devouring_lord')&&description(s,u,catalog).id==='absorb'&&live(find(s,e.chosen))))e.chosen=null;
        refresh(u);
        if(q)prepare(u);
      }
      if(q){
        for(const u of foes('L-E02')){
          const target=lowest(livingOthers(u));if(target)target.enemy.shelter=u.id;
        }
        const leader=foes('Q-E03')[0];
        q.follow=false;q.follower=null;
        if(leader&&leader.enemy.ordered===s.turn){
          const pair=s.enemies.filter(x=>live(x)&&/^Q-N0[5679]$/.test(plan(x))&&attackAction(description(s,x,catalog)));
          if(pair.length>=2){
            q.lead=pair[0].id;q.follower=pair[1].id;
            for(const x of pair.slice(0,2))if(!x.enemy.focus)x.enemy.target=leader.enemy.target;
          }
        }
      }
    }
    function partyEnd(){
      if(q){
        const b=foes('L-B05')[0];
        if(b)for(const p of party(s)){
          const drain=(s.turn>16?[2,3,4]:s.turn>8?[2,2,3]:[1,2,3])[b.intent];
          p.oxygen=Math.max(0,p.oxygen-(p.exempt?0:drain));event(b,'oxygen',p.oxygen,p);
          p.exempt=false;
          if(!p.oxygen){p.nextExempt=0;loseHp(p,p.hp,context(b,'oxygen-ko',p),'special',true);}
        }
      }
      for(const u of s.enemies.filter(live)){
        const e=u.enemy,v=values(u);
        if(q&&caseOf(u,'energy_eater')){if(u.intent===2&&!e.locked){e.energy=u.block;e.locked=true;}}else if(caseOf(u,'energy_eater')){
          const gained=Math.min(v.limit,party(s).reduce((n,p)=>n+p.energy,0));
          e.energy+=gained;if(gained)event(u,'energy-captured',gained);
        }
        if(caseOf(u,'adaptive_subject')){
          e.pending=e.attackDamage===e.indirectDamage?null:e.attackDamage>e.indirectDamage?'attack':'indirect';
          if(q&&e.pending===e.started)e.pending=null;
          if(!e.attackDamage&&!e.indirectDamage)applyStatus(u,u,'strength',v.strength);
          event(u,'adaptation',0,u,context(u,'adaptation'),{mode:e.pending,attack:e.attackDamage,indirect:e.indirectDamage});
          e.attackDamage=0;e.indirectDamage=0;
        }
        if(caseOf(u,'avenger')){
          const ranked=party(s).sort((a,b)=>(e.damageBy[b.id]??0)-(e.damageBy[a.id]??0));
          e.preferred=e.damageBy[ranked[0]?.id]?ranked[0].id:null;
        }
        if(caseOf(u,'absolute_enforcer')&&Object.keys(e.law??{}).length&&Object.values(e.law).every(l=>l.cards>0&&!l.violations))
          e.lawReward=e.phase===2?v.reward2:v.reward;
      }
    }
    function enemyEnd(){
      for(const u of s.enemies.filter(live)){
        const e=u.enemy,v=values(u);
        if(caseOf(u,'dormant_sentinel')&&e.dormant&&s.turn>=v.wake){e.dormant=false;event(u,'wake');}
        if(q&&plan(u)==='Q-E01'&&e.pending!=='exhausted'&&e.rested!==s.turn)e.rage=Math.min(5,e.rage+1);
        if(caseOf(u,'pressure_colossus'))e.charge+=v.perTurn;
        if(caseOf(u,'spore')){
          for(const p of party(s))generate(p,gen('corrosion',v.count,'discard'),v.count,context(u,'spore',p));
          event(u,'spore',v.count*party(s).length);
        }
        if(caseOf(u,'devouring_lord')&&e.reviveAt==null&&!aliveChildren(s,u).length)e.reviveAt=s.turn+1;
      }
    }
    const immune=isImmune;
    function indirectAmount(u,n,kind,ctx){
      if(immune(u)&&!ctx.linkLoss){event(u,'immune',n);return 0;}
      if(kind==='indirect'&&caseOf(u,'adaptive_subject')&&u.enemy.liveResistance==='indirect')
        return nth(n,10000-values(u).reduction);
      return n;
    }
    function attackValues(source,target,ctx){
      let flat=0,up=0,down=0;
      if(source?.enemy){
        const e=source.enemy,v=values(source);
        if(q&&q.follow&&q.follower===source.id&&ctx.enemyAction&&!ctx.leadUsed&&foes('Q-E03').length){
          flat+=4+Math.floor((s.turn-1)/2);ctx.leadUsed=true;
        }
        if(caseOf(source,'mimic'))flat+=e.temporary;
        if(!q&&caseOf(source,'energy_eater'))flat+=e.energy*v.damage;
        if(caseOf(source,'avenger')&&e.preferred===(ctx.beforeInterception??target.id))flat+=v.damage;
        if(caseOf(source,'steel_diver')&&aliveChildren(s,source).some(x=>caseOf(x,'diver_power')))flat+=v.damage;
        if(ctx.enemyAction&&has(source,'accelerated')&&!e.firstAttack)flat+=catalog.traits.accelerated.amount;
      }
      if(!q&&caseOf(target,'armored_sentinel')){
        if(target.enemy.plates)down+=target.enemy.plates*values(target).reduction;
        else up+=values(target).exposed;
      }
      if(caseOf(target,'frenzied_fighter')&&target.enemy.pending==='exhausted')up+=values(target).exhausted;
      if(caseOf(target,'adaptive_subject')&&target.enemy.liveResistance==='attack')down+=values(target).reduction;
      if(caseOf(target,'steel_diver')&&aliveChildren(s,target).some(x=>caseOf(x,'diver_armor')))down+=values(target).reduction;
      return {flat,up,down};
    }
    function limitHit(u,total){
      if(immune(u)){if(total)event(u,'immune',total);return 0;}
      return caseOf(u,'ward_carrier')&&u.enemy.ward?Math.min(total,values(u).limit):total;
    }
    function positiveHit(source,target,amount,loss,broke,context){
      if(amount<=0||!source)return;
      const vigor=target.enemy;
      if(q){
        if(source.enemy){
          q.attacked=true;
          if(plan(source)==='H-N07'&&source.intent===1&&source.enemy.firstSaw!==s.turn){
            source.enemy.firstSaw=s.turn;source.enemy.shield=loss>0;
          }
        }
        if(vigor){
          if(plan(target)==='H-N03'&&target.intent===2)vigor.provoked=true;
          if(plan(target)==='Q-N06'&&vigor.braced&&broke)vigor.broken=true;
          if(plan(target)==='Q-E01'&&loss&&vigor.rage>=5)vigor.surplus=Math.min(2,(vigor.surplus||0)+1);
          if(plan(target)==='H-N09'&&live(target)&&loss&&vigor.stock&&vigor.plateTurn!==s.turn){
            vigor.stock--;vigor.plateTurn=s.turn;gain(target,target,5);
          }
        }
      }
      if(vigor&&caseOf(target,'ward_carrier')&&vigor.ward){
        vigor.ward--;event(target,'ward-spent',1);
        if(!vigor.ward&&live(target))applyStatus(target,target,'exposed',values(target).exposed);
      }
      if(!q&&vigor&&caseOf(target,'armored_sentinel')&&vigor.plates&&broke){
        vigor.plates--;event(target,'plate-spent',1);
      }
      if(vigor&&caseOf(target,'runaway_capacitor'))vigor.power++;
      if(vigor&&caseOf(target,'frenzied_fighter')&&vigor.pending!=='exhausted'&&loss>0)
        vigor.rage=Math.min(values(target).rage,vigor.rage+1);
      if(has(target,'retaliatory')&&source.side==='party'&&vigor.retaliationTurn!==s.turn){
        vigor.retaliationTurn=s.turn;
        loseHp(source,catalog.traits.retaliatory.amount,{...api.cause('enemy:retaliatory',target,source),parent:context.parent},'indirect',true);
        event(target,'retaliatory',catalog.traits.retaliatory.amount,source);
      }
      if(caseOf(target,'steel_diver')&&context.fullyBlocked&&aliveChildren(s,target).some(u=>caseOf(u,'diver_counter'))&&live(source)){
        const dmg=values(target).counter;
        loseHp(source,dmg,api.cause('enemy:diver-counter',target,source),'indirect',true);event(target,'diver-counter',dmg,source);
      }
    }
    function lost(u,amount,kind,ctx){
      if(!u.enemy||ctx.linkLoss)return;
      const e=u.enemy,v=values(u),source=find(s,ctx.source);
      if(q&&['attack','indirect'].includes(kind)&&amount>0){
        if(plan(u)==='H-E01'){e.used=(e.used||0)+amount;e.expand=limitLoss(u,1)===0&&live(u);}
        if(plan(u)==='L-E01'&&e.liveResistance&&e.liveResistance!==kind)e.liveResistance=null;
        if(plan(u)==='Q-B03'&&s.phase==='party'&&source?.side==='party')e.damage+=amount;
        if(plan(u)==='L-N01'&&source?.side==='party'&&!e.dormant&&!e.acted)e.wakeLoss=(e.wakeLoss||0)+amount;
        if(e.hidden){e.hidden=false;if(plan(u)==='Q-B04')for(const x of children(s,u))x.enemy.hidden=false;}
        if(e.mantle)e.mantle=false;if(e.assault)e.assault=null;
      }
      if(kind!=='cost'&&amount>0){
        if(s.phase==='party'&&source?.side==='party')e.damageBy[source.id]=(e.damageBy[source.id]??0)+amount;
        if(caseOf(u,'avenger')&&s.phase==='party'){
          const ranked=party(s).sort((a,b)=>(e.damageBy[b.id]??0)-(e.damageBy[a.id]??0));
          e.preferred=e.damageBy[ranked[0]?.id]?ranked[0].id:null;
        }
        if(caseOf(u,'adaptive_subject')&&s.phase==='party')e[kind==='attack'?'attackDamage':'indirectDamage']+=amount;
        if(caseOf(u,'dormant_sentinel')&&e.dormant&&live(u)){e.dormant=false;event(u,'wake');}
        const linked=find(s,e.link),pair=caseOf(u,'resonant_pair')?u:linked;
        if(!ctx.resonance&&live(linked)&&pair){
          const shared=nth(amount,values(pair).share*100);
          if(shared){
            event(pair,'resonance',shared,linked);
            loseHp(linked,shared,{...ctx,origin:'enemy:resonance',resonance:true},'indirect',true);
          }
        }
      }
      if(live(u)&&caseOf(u,'reconstructor')&&!e.rebuilt&&(q?u.hp*100<u.maxHp*30:within(u,v.threshold)))e.pending='reconstruct';
      if(live(u)&&has(u,'unstable')&&!e.traitUsed&&within(u,catalog.traits.unstable.threshold)){
        e.traitUsed=true;applyStatus(u,u,'strength',catalog.traits.unstable.amount);event(u,'unstable',1);
      }
    }
    function defeated(u,ctx){
      if(!u.enemy)return false;
      const e=u.enemy;
      if(q&&['Q-B01','Q-B01/M01'].includes(plan(u)))release(u);
      if(q&&plan(u)==='Q-B04/M01'&&!foes('Q-B04/M01').length)reveal(foes('Q-B04')[0]);
      if(q&&plan(u)==='L-E02')for(const x of s.enemies)if(x.enemy.shelter===u.id)x.enemy.shelter=null;
      if(q&&plan(u)==='L-B05')for(const p of s.front){delete p.oxygen;delete p.exempt;delete p.nextExempt;}
      if(q&&plan(u)==='L-B01')for(const x of s.front)x.cover=false;
      if(caseOf(u,'pressure_colossus')&&!ctx.release){
        e.critical={turn:s.turn,damage:e.charge};event(u,'critical',e.charge);return true;
      }
      const boss=find(s,e.parent);
      if(live(boss)&&caseOf(boss,'deep_conductor')){
        const amount=u.maxHp;
        event(boss,'life-link',amount,u,context(boss,'life-link',u),{childLife:e.life});
        loseHp(boss,amount,{...api.cause('enemy:life-link',u,boss),linkLoss:true},'indirect',true);
        if(!aliveChildren(s,boss).length&&boss.enemy.phase===1)boss.enemy.reviveAt=s.turn+1;
      }
      if(live(boss)&&caseOf(boss,'devouring_lord')&&ctx.origin!=='enemy:absorb'){
        if(find(s,ctx.source)?.side==='party'&&boss.enemy.chosen===u.id&&description(s,boss,catalog).id==='absorb'){
          boss.enemy.chosen=null;boss.enemy.skipTurn=s.turn;boss.intent=0;
          applyStatus(u,boss,'stun',1);event(boss,'absorb-cancelled',0,u);
        }
        if(!aliveChildren(s,boss).length)boss.enemy.reviveAt=s.turn+1;
      }
      if(live(boss)&&caseOf(boss,'absolute_enforcer'))refresh(boss);
      for(const child of aliveChildren(s,u))stop(child,ctx);
      return false;
    }
    function cardBeginning(unit,face,target){
      const data={hits:new Map(),attackTargets:new Set(),attack:!!(face.attack??face.effects.some(attackEffect)),sustained:face.effects.some(powerEffect),laws:[]};
      for(const u of forId('absolute_enforcer')){
        const law=u.enemy.law?.[unit.id],v=values(u);
        if(law)data.laws.push({u,law,violation:violates(s,u,unit,face,target),damage:u.enemy.phase===2?v.execution2:v.execution});
      }
      return data;
    }
    function cardCompleted(unit,card,data,ctx){
      if(q&&!data.auto&&live(unit)){
        const b=foes('Q-B05')[0],curse=data.attack?'C32':'C33';
        if(b&&q.curses[curse]&&unit[curse]!==s.turn){
          unit[curse]=s.turn;loseHp(unit,5*q.curses[curse],context(b,'curse',unit),'indirect',true);
        }
        if(data.attack&&data.hits.size){
          const leader=foes('Q-E03')[0];
          if(leader&&q.lead&&q.follower&&data.hits.get(leader.id)>0){
            q.lastAttacker=unit.id;
            for(const id of [q.lead,q.follower]){
              const ally=find(s,id);
              if(ally&&!ally.enemy.focus)ally.enemy.target=unit.id;
            }
          }
          for(const x of foes('Q-E02'))if(x.enemy.window&&unit.zones.hand.some(c=>c.definitionId==='cognitive_lock')){
            x.enemy.window=false;
            for(const c of unit.zones.hand.slice())if(c.definitionId==='cognitive_lock'){
              unit.zones.hand.splice(unit.zones.hand.indexOf(c),1);unit.zones.exhaust.push(c);
              emit('cardExhausted',ctx,unit,{cardId:c.id,definitionId:c.definitionId});
              api.exhaust(unit,c,ctx);
            }
          }
        }
        const rootBoss=foes('L-B02')[0];
        if(rootBoss&&!D.cards[card.definitionId]&&unit.seedTurn!==s.turn&&unit.zones.hand.some(c=>['en_seed','en_root'].includes(c.definitionId))){
          unit.seedTurn=s.turn;injectSeed(rootBoss,unit,false);
        }
      }
      for(const u of s.enemies.filter(live)){
        const e=u.enemy,v=values(u);
        if(caseOf(u,'duelist')&&data.attack&&data.hits.has(u.id)&&e.firstCardTurn!==s.turn){
          e.firstCardTurn=s.turn;
          const amount=data.hits.get(u.id);
          event(u,amount>=v.threshold?'duelist-exposed':'duelist-guard',amount);
          if(amount>=v.threshold)applyStatus(u,u,'vulnerable',v.weakness);
          else gain(u,u,v.block);
        }
        if(caseOf(u,'mimic')&&e.firstCardTurn!==s.turn){
          e.firstCardTurn=s.turn;
          if(q){if(data.attack)gain(u,u,6);e.temporary=data.attack?-2:4;}
          else if(data.attack)gain(u,u,v.block);
          else if(data.sustained)applyStatus(u,u,'strength',v.strength);
          else e.temporary=v.damage;
          event(u,'mimic',1,u,context(u,'mimic'),{kind:data.attack?'attack':data.sustained?'sustained':'skill'});
        }
        if(!q&&caseOf(u,'pattern_reader')){
          const key=unit.id+':'+card.definitionId;
          if(e.seen[key]){gain(u,u,v.block);event(u,'pattern-repeat',v.block);}
          e.seen[key]=true;
        }
        if(caseOf(u,'pressure_gatekeeper')){
          e.pressure=Math.max(0,Math.min(v.max,e.pressure+(data.attack?1:-1)));event(u,'pressure',e.pressure);
        }
      }
      const counters=s.enemyControl.turnCards;
      counters[unit.id]=(counters[unit.id]??0)+1;
      if(!q)for(const u of forId('overreactor'))if(live(unit)&&counters[unit.id]%values(u).every===0){
        const damage=values(u).damage;
        event(u,'overreaction',damage,unit);loseHp(unit,damage,context(u,'overreaction',unit,ctx.parent),'indirect',true);
      }
      for(const {u,law,violation,damage} of data.laws){
        law.cards++;
        const actualTarget=law.kind==='no-boss'?data.attackTargets.has(u.id):law.kind==='no-minion'&&
          children(s,u).some(child=>data.attackTargets.has(child.id));
        if(!violation&&!actualTarget)continue;
        law.violations++;event(u,'law-violation',0,unit,context(u,'law-violation',unit),{law:law.kind});
        if(law.executed||!live(u)||!live(unit))continue;
        law.executed=true;
        const actual=damage+(aliveChildren(s,u).some(x=>caseOf(x,'enforcer_watch'))?values(u).watch:0);
        event(u,'execution',actual,unit);loseHp(unit,actual,context(u,'execution',unit,ctx.parent),'indirect',true);
      }
    }
    function handEnd(unit,card){
      if(q&&foes('L-B02').length&&card.definitionId==='en_seed')card.definitionId='en_root';
      const definition=D.cards[card.definitionId];
      if(!definition?.end.length)return;
      execute(definition.end,unit,api.cause('enemy:disruption-'+card.definitionId,unit,unit));
    }
    function spawn(u,child){
      const n=child.enemy.life+1;
      child.enemy={...initial(child.enemy),life:n,ready:s.turn+1};
      child.hp=child.maxHp;child.block=0;child.statuses={};child.intent=0;
      child.stunnedTurn=0;child.stunResistUntil=0;child.stunCharges=0;
      if(child.defense)Object.assign(child.defense,{glow:0,remainder:0,rateBonus:0,temporaryDexterity:0});
      const chosen=event(u,'spawn',1,child,context(u,'spawn',child),{childLife:n});
      emit(q&&['H-B05','Q-B01','Q-B04'].includes(plan(u))?'summoned':'revived',context(u,'spawn',child,chosen),child,{amount:child.hp});
    }
    function act(u){
      const a=description(s,u,catalog),e=u.enemy,v=values(u),int=intent(s,u,catalog);
      const target=find(s,int?.targetId);
      const ctx={...api.cause('enemy-action',u,target),targets:int?.targetIds,enemyAction:true,release:!!a.release,actionMeter:{hp:0}};
      ctx.serialBefore=s.cardSerial;
      const inactive=['dormant','wait','preparing','cancelled'];
      if(inactive.includes(a.id))return null;
      if(u.stunnedTurn===s.turn&&a.id!=='overload'&&a.id!=='release'&&a.id!=='exhausted')return null;
      if(q)reveal(u);
      s.enemyControl.acted++;
      ctx.parent=event(u,'action',0,target??u,ctx,{action:a.id,slot:u.intent,phase:e.phase,chosen:a.chosen??null});
      if(a.id==='reconstruct'){
        e.pending=null;e.rebuilt=true;
        const amount=heal(u,v.heal,ctx);event(u,'reconstruct',amount);
        for(const key of Object.keys(u.statuses))if(definition(key).polarity==='harmful')expire(u,key,ctx,'cleanse');
        return null;
      }
      if(a.id==='revive-minions'){
        e.reviveAt=null;e.chosen=null;
        if(caseOf(u,'deep_conductor')){e.phase=2;u.intent=0;}
        for(const child of children(s,u))spawn(u,child);
        return null;
      }
      if(a.id==='absorb'){
        const victim=find(s,e.chosen);e.chosen=null;
        u.intent=0;
        if(live(victim)){
          loseHp(victim,victim.hp,api.cause('enemy:absorb',u,victim),'cost',true);
          if(!live(victim)){applyStatus(u,u,'strength',v.strength);e.pending='boost';event(u,'absorb',v.strength,victim);}
        }
        return null;
      }
      if(a.id==='summon'){
        const candidate=find(s,a.chosen);
        if(candidate&&!live(candidate))spawn(u,candidate);
        else {applyStatus(u,u,'strength',v.summonStrength);event(u,'summon-full',v.summonStrength);}
        e.chosen=null;u.intent=(u.intent+1)%u.pattern.length;return null;
      }
      if(a.id==='command'){
        event(u,live(find(s,a.chosen))?'focus-command':'focus-cancelled',0,find(s,a.chosen)??u);
        // Keep the current boss action visible to the assigned child until it takes its action.
        e.pending='command-active';return null;
      }
      if(a.id==='overload'){
        e.power=0;loseHp(u,v.overload,api.cause('enemy:overload',u,u),'indirect',true);event(u,'overload',v.overload);return null;
      }
      if(a.id==='build-pressure'){
        applyStatus(u,u,'dexterity',v.dexterity);
        gain(u,u,v.block+(u.statuses.dexterity?.stacks??0));e.acted++;
        if(e.acted%v.thornEvery===0)applyStatus(u,u,'thorns',v.thorns);
        return null;
      }
      if(a.id==='boss-guard')gain(u,find(s,e.parent),v.block);
      if(a.id==='other-protection')for(const other of s.enemies.filter(x=>x!==u&&live(x)))
        applyStatus(u,other,'protection',v.protection);
      if(a.id==='link-guard'&&live(find(s,e.link)))gain(u,find(s,e.link),v.block);
      if(a.id==='recharge')e.power+=v.recharge;
      if(a.id==='detonate')for(const child of aliveChildren(s,u))stop(child,{...ctx,retire:'sacrifice'});
      if(q&&plan(u)==='L-B01'){
        const k=Math.floor((s.turn-1)/4);
        for(const p of party(s)){
          const n=u.intent===2?6+k:Number(!!p.cover)===u.intent?(u.intent?10:14)+2*k:k?3+k:0;
          if(n)execute([atk(n)],u,{...ctx,target:p.id});
        }
      }else if(a.id==='devour'){
        for(const target of party(s)){
          const c=countCorruption(target);
          event(u,'information-count',c,target);
          execute([atk(v.base+v.per*c)],u,{...ctx,target:target.id});
        }
      }else execute(a.effects,u,ctx);
      const didAttack=attackAction(a);
      if(q){
        afterAction(u,a,target,ctx,didAttack);
        if(a.id==='service')return null;
        if(plan(u)==='Q-B05'&&u.intent===3){u.intent=1;return ctx;}
        if(plan(u)==='L-N01')e.acted++;
        if(a.id==='rampage')e.surplus=0;
        if(a.id==='exhausted')e.rested=s.turn;
      }
      if(didAttack)e.firstAttack=true;
      if(didAttack&&caseOf(u,'fixed_shooter')&&live(u)&&ctx.actionMeter.hp===0)
        applyStatus(u,u,'vulnerable',v.vulnerable);
      if(didAttack&&caseOf(u,'energy_eater')){e.energy=0;if(q)e.locked=false;}
      if(a.id==='discharge')e.power=0;
      if(a.id==='rampage'){e.rage=0;e.pending='exhausted';event(u,'rampage',1);}
      else if(a.id==='exhausted')e.pending=null;
      else if(a.id==='empowered'){e.pending=null;if(!aliveChildren(s,u).length)e.reviveAt=s.turn+1;}
      else if(a.id==='release'){
        e.critical=null;api.finalizeRelease(u,ctx);stop(u,ctx);event(u,'release',a.effects[0].amount);
      }else if(caseOf(u,'pressure_gatekeeper')){
        if(a.id!=='mid-pressure')e.pressure=v.initial;
      }else u.intent=(u.intent+1)%u.pattern.length;
      return didAttack?ctx:null;
    }
    function closeActions(){
      for(const u of forId('deep_conductor'))if(u.enemy.pending==='command-active'){
        u.enemy.pending=null;u.enemy.chosen=null;u.intent=(u.intent+1)%u.pattern.length;
      }
    }
    return {reveal,limitLoss,special,beforeStart,beforeEnd,requestOmen,opening,partyStart,partyEnd,enemyEnd,closeActions,immune,indirectAmount,attackValues,limitHit,positiveHit,lost,defeated,
      intent:u=>intent(s,u,catalog),cardBeginning,cardCompleted,handEnd,act,event,refresh};
  }
  RPG.EnemyBattle=Object.freeze({initial,valid,partyEnergy,isImmune,intent,description,create,violates});
})(globalThis);

