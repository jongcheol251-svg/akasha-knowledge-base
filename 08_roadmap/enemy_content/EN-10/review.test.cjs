'use strict';
// Standalone review fixtures only. No game imports or storage writes.
const assert=require('node:assert/strict');
const test=require('node:test');
const reload=s=>JSON.parse(JSON.stringify(s));
function breath(s,cost,step,use){
 if(s.ko||step!==s.nextStep||use&&s.ap<1)return s;
 const oxygen=Math.max(0,Math.min(8,s.oxygen+(use?3:0))-(s.exempt===step?0:cost));
 return {oxygen,ap:s.ap-Number(use),nextStep:step+1,ko:oxygen===0,exempt:oxygen&&use?step+1:null};
}
const start={oxygen:8,nextStep:1,ap:4,ko:false,exempt:null};
test('VX01 V04 current consumption, consecutive reservations and restore',()=>{
 let s=start;
 for(const [i,d] of [1,2,3,1,2,3].entries()){
  s=reload(breath(s,d,i+1,i===3||i===4));
  assert.equal(s.oxygen,[7,5,2,4,7,7][i]);
  assert.equal(breath(s,d,i+1,true),s);
 }
 assert.equal(s.ap,2);assert.equal(s.exempt,null);
 assert.equal(breath(start,1,1,true).oxygen,7);
 assert.equal(breath({...start,ap:0},1,1,true).oxygen,8);
 assert.deepEqual(breath({...start,oxygen:1},4,1,true),{oxygen:0,ap:3,nextStep:2,ko:true,exempt:null});
});
function apply(s,loss){
 const actual=Math.min(loss,s.hp,Math.floor(s.max*s.p/100)-s.used);
 return {...s,hp:s.hp-actual,used:s.used+actual};
}
function advance(s,round){
 if(s.hp===0||round!==s.round+1)return s;
 const gain=Number(s.p<100&&s.used===Math.floor(s.max*s.p/100));
 return {...s,p:s.p+10*gain,str:s.str+gain,round,used:0};
}
test('VX06 H-E01 floor variant, one expansion per shared round',()=>{
 let s={hp:75,max:75,round:1,p:10,used:0,str:0};
 for(const [i,n] of [4,6,10].entries()){
  s=apply(s,n);assert.equal(s.used,[4,7,7][i]);
 }
 s=advance(reload(s),2);assert.equal(s.str,1);assert.equal(s.p,20);
 assert.equal(advance(s,2),s);assert.equal(advance(apply(s,10),3).p,20);
 for(const r of [3,4,5])s=advance(apply(s,99),r);
 assert.equal(s.hp,1);assert.equal(s.str,4);
 assert.equal(advance(apply(s,1),6).str,4);
});
function frame({hidden,ko,base='BASE',action,hit,blink},assets){
 if(hidden)return {asset:'Q-B04/MASKED'};
 if(ko)return {asset:'KO'};
 const t=hit?'HIT':action|| (blink?'BLINK':null);
 const key=!t?base:base==='BASE'?t:base.startsWith('STORE')?base+t:base.replace(/_BASE$/,'')+'_'+t;
 return assets.includes(key)?{asset:key}:{asset:base,flash:!!hit};
}
test('portrait review, persistent state and hidden identity',()=>{
 for(const [base,target] of [['STORE0','STORE0HIT'],['STORE1','STORE1HIT'],['WAVE2_BASE','WAVE2_HIT'],['ARMOR_OPEN','ARMOR_OPEN_HIT'],['ARMOR_MID','ARMOR_MID_HIT']]){
  assert.equal(frame({base,hit:true},[target]).asset,target);
  assert.equal(frame({base},[base]).asset,base);
 }
 assert.deepEqual(frame({base:'RES_ATTACK',hit:true},['HIT']),{asset:'RES_ATTACK',flash:true});
 assert.deepEqual(frame({hidden:true,hit:true},[]),frame({hidden:true,base:'RENEW'},[]));
 assert.equal(frame({ko:true,hit:true},[]).asset,'KO');
});
