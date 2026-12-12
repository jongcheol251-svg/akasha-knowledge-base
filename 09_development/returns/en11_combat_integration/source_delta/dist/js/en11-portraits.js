(function(root){
 const exists=new Set(root.EN11.files)
 const path=(g,s)=>'en11/'+g+'_'+s+'.png'
 const plan=u=>RPG.EnemyData.lab.units[u.enemy.definitionId].plan
 const group=u=>EN11.defs[plan(u)].group
 const actions={
 'L-N02':['','CHARGE','STAGGER'],'L-N03':['FOLD','OPEN'],'L-N04':['REPAIR'],'L-N05':['SPORE'],
 'L-N07':['LISTEN','LUNGE'],'H-N02':['DRILL','RECOIL'],'H-N03':['','MEASURE'],'H-N04':['','JAM'],
 'H-N05':['','STORE','DISCHARGE'],'H-N06':['','','SHAKE'],'H-N07':['','CUT','SHIELD'],'H-N08':['','ALARM'],'H-N09':['PLATE'],
 'Q-N01':['','GUARD','OPEN'],'Q-N02':['DEFENSIVE','OFFENSIVE'],'Q-N03':['','COMBO','INTERRUPTED'],'Q-N04':['TRACK'],
 'Q-N05':['','CHASE'],'Q-N06':['BRACE','BROKEN_STANCE'],'Q-N07':['','FOLLOW'],'Q-N08':['BRAKE','RAM'],'Q-N09':['','','BRISTLE'],
 'L-E02':['SHELTER','','REST'],'L-E03':['','CAST'],'H-E02':['CHARGE'],'H-E03':['ORDER','SERVICE'],
 'Q-E01':['BURST','RAGE'],'Q-E02':['STICKY','LOCK'],'Q-E03':['COMMAND','LUNGE'],
 'L-B01':['CHARGE','SWEEP','CROSS'],'L-B02':['SOW','ATTACK','ATTACK'],'L-B03':['','','ABSORB'],
 'L-B04':['','COMMAND'],'L-B05':['SWELL','RELEASE'],'H-B02':['ATTACK','','ATTACK'],'H-B03':['','','CHARGED'],
 'H-B04':['CORRUPT','ECHO'],'H-B05':['ASSEMBLE'],'Q-B01':['CAPTURE','STRIKE','STRIKE'],
 'Q-B02':['DECREE','SUMMON'],'Q-B03':['PURSUE'],'Q-B04':['','','RENEW'],'Q-B05':['WARD','CURSE_ATTACK','CURSE_ATTACK','CURSE_ATTACK']}
 function persistent(b,u){
  const e=u.enemy,p=plan(u)
  if(e.critical)return 'CRITICAL'
  if(e.dormant)return 'SLEEP'
  if(p==='L-N09'&&e.storage<2)return 'STORE'+e.storage
  if(e.liveResistance)return 'RES_'+e.liveResistance.toUpperCase()
  if(p==='H-E01'&&e.percent>=20)return e.percent>=40?'ARMOR_OPEN':'ARMOR_MID'
  if(p==='L-B04'&&e.phase===2)return 'WAVE2_BASE'
  if(e.parent&&b.enemies.some(x=>x.id===e.parent&&x.enemy.phase===2)&&p.startsWith('L-B04/'))return 'WAVE2'
  if(p==='Q-E01')return e.pending==='exhausted'?'FATIGUE':e.rage?'RAGE':'BASE'
  if(p==='H-B01')return e.pressure<2?'LOW':'MID'
  if(p==='H-B02'){
   const down=b.enemies.filter(x=>x.enemy.parent===u.id&&!x.hp).map(x=>'ABC'[x.enemy.slot-1]).join('')
   if(down)return down.length===1?'ZONE_'+down+'_DOWN':down
  }
  if(p==='H-B03'&&e.power)return 'CHARGED'
  if(p==='H-B05'&&b.enemies.filter(x=>x.enemy.parent&&x.hp).length===3)return 'FULL'
  if(p==='Q-B02'&&e.phase===2)return 'PHASE2'
  if(p==='Q-B03'&&e.damage>=12)return 'CHECKED'
  if(p==='Q-B05'&&b.en11.omen)return 'OMEN'
  if(p==='L-B03'&&e.pending==='boost')return 'EMPOWER'
  if(p==='Q-N06'&&e.broken)return 'BROKEN_STANCE'
  if(p==='Q-N01'&&u.statuses.vulnerable)return 'OPEN'
  if(p==='H-N05'&&e.energy)return 'STORE'
  return 'BASE'
 }
 function frame(b,u,temp){
  const e=u.enemy
  if(e.hidden)return path('Q-B04','MASKED')
  if(e.retired||!e.life)return null
  const g=group(u),base=persistent(b,u)
  if(!u.hp&&!e.critical)return path(g,'KO')
  const key=base==='BASE'?temp:base.startsWith('STORE')?base+temp:base.replace(/_BASE$/,'')+'_'+temp
  return path(g,temp&&exists.has(path(g,key))?key:base)
 }
 function action(u,ev){
  return ({absorb:'ABSORB',overload:'OVERLOAD',release:'RELEASE','revive-minions':'REVIVE',detonate:'COMMAND',rampage:'BURST',service:'SERVICE',reconstruct:'REPAIR',summon:'SUMMON',command:'COMMAND',devour:'ECHO'})[ev.action]||actions[plan(u)]?.[ev.slot]||null
 }
 root.EN11Portrait={frame,plan,group,action}
})(globalThis)
