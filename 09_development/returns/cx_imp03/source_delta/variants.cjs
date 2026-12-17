require('./out/game.js')
const B=Reboot04Battle,T=Reboot04Transaction,fs=require('fs'),assert=require('assert/strict'),rows=[]
const act=(s,c)=>B.dispatch(s,{...c,epoch:s.epoch,revision:s.revision})
function play(d,i,adjust=()=>{},custom={},options={}){
 const o=d.owner,n=d.n,deck=[{id:(n===41?CX.by(o,4):d).definition,version:i?'upgraded':'base'}];
 let s=B.start(241202,{agents:2,companions:[o],actualLouis:o==='louis',actualRisha:o==='risha',actualBaekha:o==='baekha',decks:{[o]:deck},multiple:true,...options});
 if(s.pending)s=act(s,{type:'choice',option:'combat',request:s.pending.id})
 let u=s.battle.front[1],id=u.id;
 if(n===41&&o==='louis'){return s}
 u.hp-=15;
 if(o==='risha'){u.companion.tenacity=8;u.cx.shield=![4,14,28].includes(n);u.companion.previousHeal=10}
 if(o==='louis')u.companion.mode='both';
 if(o==='baekha')u.cx.N=3;
 adjust(u,s);
 s=act(s,{type:'select',actorId:id})
 function use(s){
 let u=s.battle.front[1],card=u.zones.hand[0],target=CX.target(o,n,u);
 return act(s,{type:'play',actorId:id,cardId:card.id,targetId:target==='enemy'?s.battle.enemies[0].id:s.battle.front[0].id,...(n===5&&o==='baekha'||n===40&&o==='risha'?{quantity:2}:{}),cx:{mode:'combat',ally:s.battle.front[0].id},...custom})}
 s=use(s);if(n===41)s=use(s);
 return s
}
if(require.main===module){
for(const d of CX.cards)for(const [i,f] of d.faces.entries()){
 let row={id:f.id};rows.push(row);
 try{
 if(d.owner==='louis'&&d.n===41){
 const s=play(CX.by('louis',22),0);assert.ok(s.battle.front[1].zones.discard.some(c=>c.definitionId===d.definition));assert.equal(B.combatRules.cards[d.definition].base.unplayable,true);row.result='generated';continue
 }
 const s=play(d,i);assert(s.battle.log.some(e=>e.at==='cardPlayed'&&e.definition===d.definition));
 const raw=T.encode(s,B.validateBattle);assert.deepEqual(T.decode(raw,B.validateBattle),s);
 Object.assign(row,{result:'played',bytes:Buffer.byteLength(raw),cost:s.lastCost})
 }catch(e){row.error=e.stack.split('\n').slice(0,4)}
}
fs.writeFileSync('review/variants.json',JSON.stringify(rows,null,1));let bad=rows.filter(x=>x.error);console.log(bad.length,[...new Set(bad.map(x=>x.error[0]))].slice(0,12),bad[0])
}
module.exports={B,T,play,act}