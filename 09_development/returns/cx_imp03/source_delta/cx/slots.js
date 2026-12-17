async function cxSlots(group,validate,warn){
 const mem=[],previous=[],blocked=new Set(),raw=i=>mem[i]??null;
 let queue=Promise.resolve(),count=0;
 for(let i=0;i<=10;i++){
  try{const row=await CXStore.see(group,i);if(row.body){const v=await CXStore.unpack(row.body);validate(v.battle);mem[i]=JSON.stringify(v)}}
  catch(e){blocked.add(i);warn('슬롯 '+i+' 보전 중 · '+e.message)}
 }
 function write(i,state,expected){
  if(blocked.has(i)||expected!==raw(i))throw Error('저장 충돌 · 재접속 후 정상본을 확인하세요.');
  if(state)validate(state.battle);
  const copy=state?structuredClone(state):null,token=copy?JSON.stringify(copy):null;
  mem[i]=token;count++;
  queue=queue.then(async()=>{
   if(blocked.has(i))throw Error('저장 중단');
   const r=await CXStore.commit(group,i,copy);
   previous[i]=copy?expected:null;
   if(!r.quality)warn('저장 품질 기준 초과 · '+r.size+' B');
   if(!r.ack)warn('저장 통지 유실 · 같은 커밋 재확인 완료')
  }).catch(e=>{blocked.add(i);mem[i]=null;warn('미저장 · '+e.message+' · 새로 고침 후 확인하세요.')}).finally(()=>count--);
  return token
 }
 window.addEventListener('beforeunload',e=>{if(count){e.preventDefault();e.returnValue=''}});
 return {raw,load:i=>raw(i)&&JSON.parse(raw(i)),write,remove:(i,x)=>write(i,null,x),previous:i=>!count&&!blocked.has(i)&&previous[i],restore:i=>{if(previous[i])write(i,JSON.parse(previous[i]),raw(i))},flush:()=>queue}
}