// Runtime services live inside the 04-I battle transaction and share its spend function.
function cxHas(a,code){
 const id=CX.relics.find(r=>r.code===code)?.id;
 return session.canonRelics?.items.some(t=>t.id===id&&t.owner===a.id)
}
function cxEach(a,n,fn){for(const i of a.cx.installs)if(i.n===n&&alive(a)&&active())fn(i)}
function cxTick(i,v){i.r+=v;const t=Math.floor(i.r/i.step);i.r%=i.step;return t}
function cxEvent(a,key,n,c){if(n)emit('counterChanged',c,a,{key,amount:n})}
function cxStatus(a,key,n,c){if(n>0&&alive(a)&&active()){putStatus(a,{key},n,c);drain()}}
function cxAP(a,n,c){if(n>0&&alive(a)&&active())changeEnergy(a,n,{...c,cxEnergy:true})}
function cxAmp(a,u,n,c){
 if(!n||!active()||!alive(u))return;
 u.cx.A+=n;cxEvent(u,'amplification',n,c);
 const z=a.cx.round;
 if(u!==a&&a.companion?.passive==='efficiency'&&['support','both'].includes(a.companion.mode)&&!(z.benefit??={})[u.id]){
  z.benefit[u.id]=true;draw(u,1,cause('passive:louis-efficiency',a,u))
 }
}
function cxCharge(a,mode,c,card){
 const m=a.companion,x=a.cx,z=x.round,old=m.mode;
 check(['combat','support'].includes(mode),'충전 모드를 고르세요.');
 z.charge=(z.charge||0)+1;
 const both=x.dual||m.passive==='harmony'&&z.charge>=2&&old!=='off'&&old!==mode;
 m.mode=both?'both':mode;
 emit('companionMode',c,a,{mode:m.mode});
 if(cxHas(a,'L02')&&old!=='off'&&old!==m.mode&&!z.transition&&old!=='both'){
   if(card)c.transition=true;else{z.transition=true;draw(a,1,c)}
 }
 if(cxHas(a,'L03')&&z.charge===1){
   const src=cause('relic:fl_relic_r4_l03',a);
   if(m.mode!=='support')cxAmp(a,a,4,src);
   if(m.mode!=='combat')for(const u of session.front)if(u!==a)cxAmp(a,u,2,src)
 }
 drain()
}
function cxReset(front){
 for(const a of front){
  const x=a.cx;
  x.lastGuard=x.round.guard||0;x.round={};
  if(a.characterId==='baekha'){
   x.S=x.B+x.E+x.bonus;x.E=x.bonus=0
  }
 }
}
function cxBegin(front,resumed=false){
 for(const a of front){
  const x=a.cx,c=cause('party-start',a),m=a.companion;
  if(!resumed&&a.characterId==='louis'&&m&&(session.turn===1?cxHas(a,'L01'):x.sync)){
   if(x.dual)cxCharge(a,'combat',c,false);
   else{session.startFrame={turn:session.turn,owner:a.id,stage:'after-charge',front:front.map(u=>u.id)};m.awaiting=true;emit('companionChargeRequested',c,a,{request:'charge-'+a.id});return true}
  }
 }
 for(const a of front){const x=a.cx,c=cause('party-start',a),m=a.companion;
  if(m?.passive==='resilience'&&a.characterId==='risha'){
   if(session.turn===1)cxStatus(a,'regeneration',3,c);
   if(m.previousHeal>=5)draw(a,1,c);
   if(m.previousHeal>=10)cxStatus(a,'strength',1,c)
  }
  if(x.nextAP){cxAP(a,x.nextAP,c);x.nextAP=0}
 }
}
function cxEnd(){
 for(const a of session.front.filter(alive)){
  const c=cause('party-end',a);
  if(a.characterId==='louis'&&['combat','both'].includes(a.companion?.mode)){
   let sum=0;cxEach(a,18,i=>{sum+=i.v;cxEvent(a,'circuit',i.v,c)});cxAmp(a,a,sum,c)
  }
  if(a.characterId==='baekha')cxEach(a,37,()=>{for(const u of session.front.filter(alive))if(u.statuses.thorns)apply({type:'block',amount:u.statuses.thorns.stacks},u,c)})
 }
}
function cxCounter(u,c){
 if(!active()||!alive(u))return;
 if(u.cx.round.counter)apply({type:'block',amount:u.cx.round.counter},u,c);
 const a=session.front.find(v=>v.characterId==='baekha'&&alive(v));
 if(!a)return;
 if(session.phase==='enemy'&&a.companion?.passive==='experienced'&&!u.cx.round.replied){u.cx.round.replied=true;a.cx.E++}
 cxEach(a,40,i=>{if(cxTick(i,1))cxGenerate(a,1,'draw',cause('install:baekha-counter',a),'random')})
}
function cxHealed(a,n,c){
 if(a.characterId==='risha')cxEach(a,36,i=>cxStatus(a,'strength',cxTick(i,n),c))
}
function cxGenerate(a,n,zone,c,position){
 const d=CX.by(a.characterId,41);
 generate(a,{definitionId:d.definition,version:'base',zone,position},n,c);drain()
}
function cxSlashMoved(a,c){
 const z=a.cx.round;
 if(cxHas(a,'BA03')&&!z.summoned){z.summoned=true;cxGenerate(a,1,'draw',cause('relic:fl_relic_r4_ba03',a))}
 const {hand,draw:pile}=a.zones;
 if(a.companion.passive==='dance'&&!z.moved&&hand.length<10){
  const idx=pile.findLastIndex(t=>t.definitionId===CX.by('baekha',41).definition);
  if(idx>=0){const [card]=pile.splice(idx,1);hand.push(card);z.moved=true;emit('cardMoved',c,a,{card:card.id,definition:card.definitionId,zone:'hand'})}
 }
}
function cxFinishHit(a,c,k){
 for(const id of c.cxHit.hits)cxStatus(unitById(session,id),'bleed',k.bleed,c);
 if(c.cxHit.hp&&k.absorb&&alive(a)&&active())heal(a,k.absorb,c)
}
function cxPrice(a,d,v){
 if(d?.owner==='risha'&&(d.n===26&&a.companion.previousHeal>=6||d.n===29&&a.companion.roundHeal>=8))return v-1;
 return v
}
function cxComplete(a,c,b){
 const x=a.cx,z=x.round;
 if(c.cxSpent){
  for(let i=0;i<(c.cxShield||0);i++)for(const u of session.front)if(u!==a)cxStatus(u,'protection',1,{...b,rishaProtection:true});
  cxAP(a,c.cxAP,b);
  if(c.cxDraw&&alive(a)&&active())draw(a,1,b);
  if(active()&&alive(a))canon?.rishaConsumed(a,c.cxSpent,c)
 }
 if(c.transition&&!z.transition){z.transition=true;draw(a,1,b)}
 if(c.cxBadge?.length&&cxHas(a,'BA02')&&!z.badge){
  z.badge=true;for(const u of c.cxBadge)cxStatus(u,'protection',1,cause('relic:fl_relic_r4_ba02',a,u))
 }
 drain()
}
function cxPlay(a,t,d,card,q,p,c,b,k){
 const x=a.cx,z=x.round,m=a.companion,n=d.n,up=card.version==='upgraded',V=(base,plus)=>up?plus:base;
 const live=()=>alive(a)&&active(),all=()=>session.front.filter(u=>alive(u)&&!u.captive),others=()=>all().filter(u=>u!==a);
 const status=(key,v,u=a)=>{if(live())cxStatus(u,key,v,b)},protect=(u=a)=>status('protection',1,u);
 const hit=(v,count=1,wide=false,pierce=0)=>{
  if(!live()||!v||!count)return;
  effects([{type:'damage',amount:v,hits:count,to:wide?'allEnemies':'target',...(pierce?{pierce:{amount:pierce}}:{})}],a,b,true)
 };
 const block=(v,u=a)=>{if(live()&&alive(u)){const old=u.block;apply({type:'block',amount:v},u,b);drain();if(u.block>old)c.didBlock=true}};
 const pull=(v,u=a)=>{if(live()&&alive(u))draw(u,v,b)},recover=v=>{if(live()&&v)heal(a,v,b)};
 const install=(v=1,step=1)=>x.installs.push({id:card.id,n,v,step,r:0});
 const requireOther=()=>check(others().length,'다른 아군이 필요합니다.');
 if(d.owner==='risha'){
  const alt=[2,27,30].includes(n),was=x.shield,last=m.previousHeal,now=m.roundHeal;
  const spend=v=>{
   check(Number.isSafeInteger(v)&&v>=0&&m.tenacity>=v,'끈기가 부족합니다.');
   if(!v)return;
   m.tenacity-=v;c.cxSpent=v;cxEvent(a,'tenacity',-v,b);
   cxEach(a,34,i=>c.cxShield=(c.cxShield||0)+cxTick(i,v));
   cxEach(a,35,i=>c.cxAP=(c.cxAP||0)+cxTick(i,v));
   z.spent=(z.spent||0)+v;
   if(m.passive==='unbroken'&&z.spent>=4&&!z.draw){z.draw=c.cxDraw=true}
  };
  const intercept=(u,once=false)=>{
   if(once)check(!z.full?.[u.id]&&!z.once?.[u.id],'이미 전담 중입니다.');
   (m.intercept??={})[u.id]=session.turn;
   if(once)(z.once??={})[u.id]=true;else (z.full??={})[u.id]=true
  };
  if([4,14,28].includes(n))check(!was,'방패 미소지 필요');
  if([13,15,16].includes(n))check(was,'방패 소지 필요');
  if(alt&&!was)spend(2);
  if([13,14,31].includes(n)){x.shield=!was;if(!was)z.recalled=true}
  const regen=v=>status('regeneration',v),weak=v=>status('weak',v,t);
  switch(n){
   case 1:hit(V(6,8));break;
   case 2:block(V(7,9));break;
   case 3:hit(V(6,8));if(b.cxHit.hp)recover(V(2,3));break;
   case 4:hit(V(7,10));regen(V(2,3));break;
   case 5:{const old=t.statuses.weak;hit(V(5,8));weak(1);if(live()&&old&&b.cxHit.hp)m.tenacity++;break}
   case 6:protect();status('taunt',1);if(up)regen(1);break;
   case 7:protect();regen(V(1,2)*(a.hp*2<=a.maxHp?2:1));break;
   case 8:block(V(3,5));if(up)protect();intercept(t,true);break;
   case 9:spend(Math.min(m.tenacity,V(6,8),a.maxHp-a.hp));recover(c.cxSpent);break;
   case 10:spend(Math.min(m.tenacity,3));hit(V(7,10)+2*(c.cxSpent||0));if(was&&c.cxSpent===3)status('taunt',1);break;
   case 11:spend(V(3,2));cxAP(a,1,b);break;
   case 12:hit(V(7,10));if(now>=5)pull(up&&now>=10?2:1);break;
   case 13:hit(V(7,10));weak(1);break;
   case 14:hit(V(4,6),1,true);break;
   case 15:hit(V(7,10));if(t.statuses.weak)status('vulnerable',1,t);if(z.recalled)pull(1);break;
   case 16:protect();m.tenacity+=V(2,3);break;
   case 17:spend(1);protect();intercept(t);if(up)pull(1);break;
   case 18:spend(2);others().forEach(protect);block(others().filter(u=>m.intercept?.[u.id]===session.turn).length*V(3,4));if(up)pull(1);break;
   case 19:spend(V(3,2));for(const u of session.enemies)status('weak',1,u);protect();break;
   case 20:spend(4);status('strength',V(2,3));break;
   case 21:hit(V(8,11));pull(1);if(live()){spend(Math.min(m.tenacity,3,a.maxHp-a.hp));recover(c.cxSpent)}break;
   case 22:spend(Math.min(m.tenacity,V(5,7),Math.ceil((a.maxHp-a.hp)/2)));recover(c.cxSpent*2);break;
   case 23:spend(2*Math.floor(Math.min(m.tenacity,V(6,8))/2));regen((c.cxSpent||0)/2);break;
   case 24:{const v=a.statuses.regeneration?.stacks||0;if(v<2)regen(V(2,3));else{check(a.hp<a.maxHp,'HP가 가득 찼습니다.');recover(v);const left=v-V(2,1);if(!left)expire(a,'regeneration',b,'dispel');else a.statuses.regeneration.stacks=left}break}
   case 25:hit(V(6,9)+now);break;
   case 26:hit(V(14,18));was?protect():regen(2);break;
   case 27:for(const u of last>=6?others():[t]){protect(u);block(V(3,4),u)}if(up)regen(1);break;
   case 28:weak(2);status('vulnerable',V(1,2),t);break;
   case 29:hit(V(7,9),now>=8?3:2);break;
   case 30:block(V(5,7));regen(x.lastGuard*V(1,2));break;
   case 31:if(was){hit(V(9,12));status('vulnerable',1,t)}else hit(V(6,8),1,true);break;
   case 32:spend(V(4,3));cxAP(a,2,b);pull(V(2,3));break;
   case 33:{const v=V(10,15);a.maxHp+=v;session.stats.units[a.id].maxHp=a.maxHp;cxEvent(a,'maxHp',v,b);m.overlife=(m.overlife||0)+v;recover(v);break}
   case 34:case 35:install(1,5);break;
   case 36:install(1,V(10,8));break;
   case 37:recover(Math.floor((a.maxHp-a.hp)*V(50,65)/100));protect();break;
   case 38:hit(Math.floor(last/V(5,4)),3);break;
   case 39:spend(4);protect();others().forEach(u=>intercept(u));break;
   case 40:check(q>=1,'끈기 수량을 선택하세요.');spend(q);hit(V(6,9)+q*V(2,3));break;
  }
  if(alt&&live()&&c.didBlock&&m.passive==='devotion'&&!z.devoted){z.devoted=true;if(was){protect();m.tenacity++}else regen(2)}
 }
 if(d.owner==='louis'){
  if(n===38)x.dual=true;
  if(n===37)x.sync=true;
  const chargeUnit=charge;const setMode=()=>{cxCharge(a,x.dual?'combat':p.mode,c,true)};
  if([37,38,39].includes(n))setMode();
  const combat=m.mode==='combat'||m.mode==='both',support=m.mode==='support'||m.mode==='both';
  const amp=(u,v)=>{if(live())cxAmp(a,u,v,b)},grant=v=>others().forEach(u=>amp(u,v)),over=v=>{if(live())cxGenerate(a,v,'discard',b)};
  switch(n){
   case 1:hit(V(5,7)+(combat?V(3,4):0));if(support)status('vulnerable',1,t);break;
   case 2:block(V(5,7));break;
   case 3:block(V(2,4));pull(1);break;
   case 4:hit(V(6,8),1,combat);if(support)all().forEach(u=>amp(u,2));break;
   case 5:pull(V(2,3));break;
   case 6:pull(V(1,2));break;
   case 7:block(V(6,8));if(m.mode!=='off')m.keepTurn=session.turn;break;
   case 8:block(V(6,8),t);break;
   case 9:case 10:{
    const pool=a.zones.hand.filter(o=>o.definitionId===CX.by('louis',41).definition);
    const ids=n===9?p.ids??[]:pool.map(o=>o.id);
    check(Array.isArray(ids)&&new Set(ids).size===ids.length&&(n===10||ids.length<=V(1,2))&&ids.every(id=>pool.some(o=>o.id===id)),'과충전 선택 오류');
    if(n===9)amp(a,V(3,4));
    for(const id of ids){
     if(!live())break;
     const [o]=a.zones.hand.splice(a.zones.hand.findIndex(o=>o.id===id),1);a.zones.exhaust.push(o);
     const parent=emit('cardExhausted',b,a,{card:id,definition:o.definitionId,reason:'effect'});
     contentExhausted(a,o,{...b,parent});drain()
    }
    if(n===10)pull(V(2,3));break
   }
   case 11:block(V(3,5));x.nextAP=(x.nextAP||0)+1;break;
   case 12:hit(V(16,20)+(combat?V(8,10):0));break;
   case 13:hit(V(9,12));if(combat)amp(a,V(3,4));break;
   case 14:hit(V(3,4),combat?3:2);break;
   case 15:hit(V(5,7));if(combat)status('vulnerable',V(1,2),t);break;
   case 16:hit(V(7,9)+(combat?V(3,4):0),1,true);break;
   case 17:hit(V(14,17)+(combat?V(6,7):0),1,true);over(2);break;
   case 18:install(V(4,6));break;
   case 19:amp(a,V(3,4)*(combat?2:1));break;
   case 20:hit(V(16,19)+(combat?V(6,7):0));over(1);break;
   case 21:hit(V(4,5),combat?4:3);over(2);break;
   case 22:amp(a,V(5,7));over(1);break;
   case 23:hit(V(6,8));if(support)status('weak',V(1,2),t);break;
   case 24:{const keys=rules.frontline.dispellable(t);status('exposed',V(2,3),t);if(support&&keys.length){check(keys.includes(p.dispel),'해제 대상을 고르세요.');chargeUnit();expire(t,p.dispel,b,'dispel')}break}
   case 25:block(V(6,9),t);if(support)protect(t);break;
   case 26:pull(V(2,3));if(support&&t!==a)pull(V(2,3),t);break;
   case 27:cxAP(t,1,b);if(support)pull(V(1,2),t);break;
   case 28:amp(t,V(4,5)+(support?V(3,4):0));break;
   case 29:status('vulnerable',V(2,3),t);if(support)status('exposed',V(2,3),t);break;
   case 30:cxAP(t,V(2,3),b);if(support)pull(2,t);over(1);break;
   case 31:amp(t,V(6,8)+(support?V(4,5):0));over(1);break;
   case 32:requireOther();for(const u of others()){amp(u,V(6,8));if(support)pull(V(1,2),u)}over(2);break;
   case 33:status('strength',V(1,2),t);if(support)status('dexterity',1,t);break;
   case 34:pull(V(2,3)+Number(support),t);break;
   case 35:for(const u of session.enemies){status('weak',V(1,2),u);if(support)status('exposed',1,u)}break;
   case 36:hit(V(4,5)+(combat?2:0),2);if(support)grant(V(2,3));break;
   case 37:case 38:break;
   case 39:if(combat)amp(a,V(3,5));if(support){const u=others().find(u=>u.id===p.ally);check(u,'지원할 다른 아군을 선택하세요.');cxAP(u,1,b)}break;
   case 40:hit(V(24,30)+(combat?V(12,15):0));if(support)grant(V(5,7));over(2);break;
  }
  if(CX.charging(n)&&n<37&&live())setMode()
 }
 if(d.owner==='baekha'){
  const amount=n===5?q:n===22?3:[4,8,16,17,20,21,26].includes(n)?1:0;
  if(n===5)check(Number.isSafeInteger(q)&&q>0,'소비할 수량을 선택하세요.');
  if(amount){
   check(x.S>=amount,'소드캐리어 부족');x.S-=amount;cxEvent(a,'S',-amount,b);
   cxEach(a,36,i=>cxAP(a,cxTick(i,amount),b))
  }
  const thorn=u=>u.statuses.thorns?.stacks||0;
  function give(u,v,single=true){
   if(!live()||!alive(u))return;
   if(amount)cxEach(a,38,i=>v+=i.v*amount);
   const prior=thorn(u);status('thorns',v,u);
   if(amount&&thorn(u)>prior){
    (c.cxBadge??=[]).push(u);
    if(single&&m.passive==='warden'&&!z.forced){z.forced=true;status('taunt',1,u)}
   }
  }
  function slash(v,zone='hand'){
   if(!live())return;
   cxEach(a,33,()=>v++);cxGenerate(a,v,zone,b,zone==='draw'?'random':undefined)
  }
  function keyword(key,v){
   const first=!x.keywords[key];
   x.keywords[key]=(x.keywords[key]||0)+v;
   cxEvent(a,key,v,b);
   if(first&&m.passive==='master')cxGenerate(a,2,'hand',cause('passive:baekha-master',a))
  }
  switch(n){
   case 1:hit(V(6,8));break;
   case 2:block(V(5,7));break;
   case 3:x.S+=V(1,2);break;
   case 4:hit(V(7,10));slash(1);break;
   case 5:for(let j=0;j<amount&&live()&&alive(t);j++)block(V(5,6),t);give(t,amount*V(2,3));break;
   case 6:hit(V(6,9));if(live())x.S++;break;
   case 7:block(V(5,8));x.S++;break;
   case 8:block(V(3,5),t);give(t,V(2,3));break;
   case 9:block(V(5,7),t);give(t,V(3,4));break;
   case 10:{const top=Math.max(...all().map(thorn));hit(V(6,9)+Math.floor(top/2));if(top)status('weak',1,t);break}
   case 11:hit(V(6,8));slash(V(1,2),'draw');break;
   case 12:block(V(6,8));slash(V(2,3),'discard');break;
   case 13:slash(V(3,4));break;
   case 14:keyword('sharp',V(2,3));break;
   case 15:keyword('pierce',V(3,5));break;
   case 16:pull(V(2,3));break;
   case 17:block(V(5,7),t);give(t,V(2,3));slash(1);break;
   case 18:keyword('absorb',V(1,2));break;
   case 19:x.S+=V(2,3);pull(1);break;
   case 20:block(V(6,9),t);give(t,V(3,4));protect(t);break;
   case 21:case 22:for(const u of all()){block(n===21?V(4,6):V(7,10),u);give(u,n===21?V(2,3):V(5,7),false)}break;
   case 23:give(t,thorn(t));break;
   case 24:{const v=Math.floor(thorn(t)/V(2,1));for(const u of all())if(t!==u)give(u,v);break}
   case 25:give(t,V(3,5));t.cx.round.counter=(t.cx.round.counter||0)+V(3,5);break;
   case 26:hit(V(8,11),1,true);break;
   case 27:hit(V(7,10));slash(V(2,3));break;
   case 28:{const old=session.sequence;pull(3);for(const e of session.log.slice().filter(e=>e.id>old&&e.at==='cardDrawn'&&e.definition===CX.by('baekha',41).definition))block(V(3,5));break}
   case 29:keyword('bleed',V(1,2));break;
   case 30:keyword('ward',V(2,3));break;
   case 31:keyword('recover',1);break;
   case 32:keyword('pollute',V(3,5));break;
   case 33:case 37:install();break;
   case 34:keyword('again',1);break;
   case 35:check(x.N>0,'참을 먼저 사용하세요.');hit(6,x.N);break;
   case 36:install(1,3);break;
   case 38:install(V(2,3));break;
   case 39:x.S++;x.B++;break;
   case 40:install(1,V(3,2));break;
   case 41:x.N++;if(k.ward)block(k.ward);hit(6+(k.sharp||0)+(k.pollute||0),1,false,k.pierce);break;
  }
 }
 drain()
}
