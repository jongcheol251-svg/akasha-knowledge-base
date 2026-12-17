'use strict';
const CX=(()=>{
 const {cards,passives,relics}=CXDATA;
 const defs=new Map(), faces=new Map(), groups=new Map();
 const by=(u,n)=>groups.get(u)?.get(n);
 const number=d=>d.policy==='GENERATED_SINGLE'?41:Number(d.definition.match(/-c(\d+)/)[1]);
 const charging=n=>[3,5,6,8,11,37,38,39].includes(n);
 function target(u,n,a){
   const v=a?.cx;
   if(u==='risha'){
    if([8,17].includes(n)||n===27&&!(a?.companion.previousHeal>=6))return 'otherAlly';
    if([14,19].includes(n)||n===31&&v&&!v.shield)return 'allEnemies';
    if([1,3,4,5,10,12,13,15,21,25,26,28,29,31,38,40].includes(n))return 'enemy';
   }
   if(u==='louis'){
    if([8,25].includes(n))return 'ally';
    if([27,28,30,31,33,34].includes(n)||n===26&&['both','support'].includes(a?.companion.mode)&&a.cx.others)return 'otherAlly';
    if([16,17,35].includes(n)||n===4&&['both','combat'].includes(a?.companion.mode))return 'allEnemies';
    if([1,4,12,13,14,15,20,21,23,24,29,36,40].includes(n))return 'enemy';
   }
   if(u==='baekha'){
    if([5,8,9,17,20,23,24,25].includes(n))return 'ally';
    if(n===26)return 'allEnemies';
    if([1,4,6,10,11,27,35,41].includes(n))return 'enemy';
   }
   return 'self'
 }
 for(const d of cards){
   d.n=number(d);
   if(!groups.has(d.owner))groups.set(d.owner,new Map());
   groups.get(d.owner).set(d.n,d);
   if(defs.has(d.definition))throw Error('정의 충돌');
   defs.set(d.definition,d);
   for(const f of d.faces){if(faces.has(f.id))throw Error('판본 충돌');faces.set(f.id,f)}
 }
 function install(pool){
  for(const d of cards){
   const n=d.n,u=d.owner,ri=u==='risha',lo=u==='louis',ba=u==='baekha';
   const card={name:d.name,rarity:({'희귀':'rare','특별':'special'})[d.faces[0].rarity]||'common',ownership:n===41?'battle':'companion',characterId:u,channels:{levelUp:false,shop:false,event:false}};
   if(lo&&n===41)card.tags=['disruption'];
   for(const [i,f] of d.faces.entries()){
    const keywords=[];
    if(ri&&[14,37].includes(n))keywords.push('retain');
    if(lo&&n===38&&i)keywords.push('innate');
    if((ri?[16,20,22,23,24,33,34,35,36,37,39]:lo?[6,10,11,18,26,33,37,38]:[13,18,23,27,31,33,34,35,36,37,38,39,40,41]).includes(n))keywords.push('exhaust');
    card[i?'upgraded':'base']={target:target(u,n),attack:f.type==='공격',cost:f.cost,text:f.text,effects:[],...(keywords.length?{keywords}:{}),...(lo&&n===41?{unplayable:true}:{})}
   }
   if(Object.hasOwn(pool,d.definition))throw Error('외부 정의 충돌');
   pool[d.definition]=card;
  }
 }
 const deck=u=>cards.filter(d=>d.owner===u&&d.starter).flatMap(d=>Array.from({length:d.starter},()=>({id:d.definition,version:'base'})));
 const init=()=>({A:0,S:0,B:3,E:0,N:0,shield:true,keywords:{},installs:[],round:{},lastGuard:0,counts:{},bonus:0});
 function valid(u){
   const x=u.cx;
   if(!x||!['A','S','B','E','N','lastGuard','bonus'].every(k=>Number.isSafeInteger(x[k])&&x[k]>=0)||typeof x.shield!=='boolean'||!Array.isArray(x.installs)||!x.installs.every(i=>Number.isSafeInteger(i.n)&&Number.isSafeInteger(i.r)&&i.r>=0)||!Object.values(x.keywords).every(k=>Number.isSafeInteger(k)&&k>0))throw Error('CX 전투 상태 오류');
 }
 return {cards,passives,relics,by,defs,faces,install,deck,init,target,valid,charging}
})();