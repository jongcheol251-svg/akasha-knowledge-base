const {act,B,T}=require('./variants.cjs'),fs=require('fs'),assert=require('assert/strict');
let rows=[],bad=[],max=0;
const owners=['risha','louis','baekha'];
const options=i=>({agents:4,companions:owners,actualLouis:true,actualRisha:true,actualBaekha:true,rishaPassive:CX.passives[i%4].passive,louisPassive:CX.passives[4+i%4].passive,baekhaPassive:CX.passives[8+i%4].passive,formationTier:2,operationLevel:2,rearId:'sirius'});
function trial(i,enemy,research){
 const opt=options(i),seed=241202+i,cmds=[],row={enemy,seed,research,max:0,bytes:0,played:0,passives:owners.map(o=>opt[o+'Passive'])};rows.push(row);
 if(research){
 opt.canonGrants=CX.relics.map(r=>({id:r.id,owner:'probe-agent-'+(owners.indexOf(r.owner)+2)}))
 opt.decks=Object.fromEntries(owners.map((o,j)=>[o,[...CX.deck(o),...Array.from({length:6},(_,k)=>({id:CX.by(o,1+(i*6+k)%40).definition,version:i%2?'base':'upgraded'}))]]))
 }
 try{
 let s=B.start(seed,{...opt,encounterId:enemy});
 const step=c=>{
 let next=act(s,c);
 if(next.replay)next=B.advanceReplay(next,true);
 cmds.push(c);row.max=Math.max(row.max,next.lastCost);max=Math.max(max,next.lastCost);
 if(next.pending||c.type==='endTurn'||next.result){
 let raw=T.encodeEmergency(next,B.validateBattle);if(raw.importable){const restored=T.decode(raw.raw,B.validateBattle);assert.deepEqual(next,restored);next=restored}else row.hard=true;row.bytes=Math.max(row.bytes,Buffer.byteLength(raw.raw))
 }
 s=next;
 };
 for(let t=0;t<35&&!s.result;t++){
 if(s.pending){step({type:'choice',option:s.pending.options[0],request:s.pending.id});continue}
 const sup=B.supportInfo(s);
 if(sup.status==='READY')step({type:'support',actorId:sup.unit.id,actionId:sup.actionId,targetId:sup.targets[0]});
 for(let index of [3,1,2,0]){
 if(s.result||s.pending)break;
 let a=s.battle.front[index];if(!a.hp||a.captive||a.stunnedTurn===s.battle.turn)continue;
 if(s.battle.selected!==a.id)step({type:'select',actorId:a.id});
 for(let j=0;j<28&&!s.result&&!s.pending;j++){
 a=s.battle.front[index];if(!a.hp||a.captive)break;
 const face=c=>{const d=B.combatRules.cards[c.definitionId];return d[c.version]||d.base};
 let ok=false;
 for(let c of [...a.zones.hand].sort((a,b)=>Number(face(b).attack)-Number(face(a).attack))){
 let d=CX.defs.get(c.definitionId),e=s.battle.enemies.find(u=>u.hp&&!s.battle.enemies.some(v=>v.hp&&v.id===u.enemy.shelter)),ally=s.battle.front.find(u=>u!==a&&u.hp&&!u.captive),m=d?CX.target(d.owner,d.n,{...a,cx:{...a.cx,others:!!ally}}):face(c).target;
 if(face(c).unplayable)continue;
 try{step({type:'play',actorId:a.id,cardId:c.id,targetId:m==='enemy'?e?.id:m==='otherAlly'?ally?.id:a.id,quantity:1,cx:{mode:j%2?'support':'combat',ally:ally?.id,dispel:e&&Reboot04Frontline.dispellable(e)[0]}});row.played++;ok=true;break}
 catch(err){if(!/자원이 부족|필요|부족합니다|이미 전담|전담 중|소지|적 대상|참을 먼저|방패|가득|생존|소모|에너지|사용 불가|수량|기절|무효|비용/.test(err.message))throw err}
 }
 if(!ok)break
 }
 }
 if(!s.result&&!s.pending)step({type:'endTurn'})
 }
 row.turn=s.battle.turn;row.result=s.result||'incomplete';if(s.pending)row.pending=s.pending.kind;
 }catch(e){row.error=e.message.slice(0,180);if(!bad.some(x=>x.error===row.error))bad.push({...row,stack:e.stack.split('\n').slice(0,5),cmds})}
}
const cases=Object.keys(B.encounters).concat(Object.keys(EN11.enc));
for(let i=0;i<cases.length;i++)trial(i,cases[i],false);
for(let i=0;i<16;i++)trial(i,cases[i],true);
const summary={max,plays:rows.reduce((n,x)=>n+x.played,0),summary:rows.reduce((a,x)=>{let k=(x.research?'R':'N')+(x.result||'error');a[k]=(a[k]||0)+1;return a},{}),failures:bad.length};
console.log(summary,bad.map(x=>[x.enemy,x.error]).slice(0,7));
fs.writeFileSync('review/runs.json',JSON.stringify({summary,rows,first:bad},null,1))