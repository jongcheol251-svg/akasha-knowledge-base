'use strict';
const CXStore=(()=>{
 const enc=new TextEncoder(),bytes=s=>enc.encode(s).length;
 const check=(x,msg='저장 검증 실패')=>{if(!x)throw Error(msg)};
 const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s))),v=>v.toString(16).padStart(2,'0')).join('');
 const base64=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)};
 async function stream(input,reverse){
  const type=reverse?DecompressionStream:CompressionStream;
  const reader=new Blob([input]).stream().pipeThrough(new type('deflate-raw')).getReader(),chunks=[];
  let size=0;
  for(;;){const {done,value}=await reader.read();if(done)break;
   size+=value.length;if(size>33554432){await reader.cancel();throw Error('압축 해제 안전 범위 초과')}chunks.push(value)}
  return new Uint8Array(await new Blob(chunks).arrayBuffer())
 }
 const validate=s=>{Reboot04Transaction.inspect(s,Reboot04Battle.validateBattle);return s};
 async function pack(s){
  validate(s);
  const clone=structuredClone(s),dict=[],index=new Map(),events=clone.battle.log.map(e=>{
   const keys=Object.keys(e),sig=JSON.stringify(keys);
   if(!index.has(sig)){index.set(sig,dict.length);dict.push(keys)}
   return [index.get(sig),...Object.values(e)]
  });
  clone.battle.log=[];
  return {hash:await digest(JSON.stringify(s)),data:base64(await stream(enc.encode(JSON.stringify([clone,dict,events])),false))}
 }
 async function unpack(body){
  const data=Uint8Array.from(atob(body.data),c=>c.charCodeAt(0));
  const [s,dict,events]=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(await stream(data,true)));
  for(const keys of dict)check(Array.isArray(keys)&&keys.length===new Set(keys).size&&keys.every(k=>typeof k==='string'&&!['prototype','constructor','__proto__'].includes(k)));
  s.battle.log=events.map(([i,...row])=>{check(Number.isInteger(i)&&dict[i]?.length===row.length);return Object.fromEntries(dict[i].map((k,j)=>[k,row[j]]))});
  check(body.hash===await digest(JSON.stringify(s)));return validate(s)
 }
 const key=(group,n)=>{check(['normal','research'].includes(group)&&Number.isInteger(n)&&n>=0&&n<=10);return CXDATA.storage+'.'+group+'.'+n};
 const known=new Map();
 async function parse(text,k){
  if(text===null)return {generation:0,token:null};
  check(bytes(text)<=131072);
  const {row,h}=JSON.parse(text);
  check(row.key===k&&row.rule===CXDATA.rule&&row.schema===2&&row.format==='shapes-1'&&Number.isSafeInteger(row.generation)&&row.generation>0&&row.prior===row.generation-1&&row.deleted===(row.body===null)&&h===await digest(JSON.stringify(row)));
  return row
 }
 async function see(g,n,track=true){
  const k=key(g,n),text=localStorage.getItem(k),row=await parse(text,k);
  if(row.body)await unpack(row.body);
  if(track)known.set(k,text);return row
 }
 async function load(g,n){
  const k=key(g,n),row=await see(g,n);check(row.body,'비어 있는 슬롯입니다.');return unpack(row.body)
 }
 async function commit(g,n,s){
  const k=key(g,n),expected=known.get(k);
  check(known.has(k),'슬롯을 먼저 확인하세요.');check(navigator.locks,'저장 잠금을 지원하지 않습니다.');
  const body=s?await pack(s):null;
  if(body)await unpack(body);
  return navigator.locks.request(k,async()=>{
   const text=localStorage.getItem(k),old=await parse(text,k);
   check(text===expected,'세대 충돌 · 다른 탭의 저장을 보존했습니다.');
   if(old.body)await unpack(old.body);
   const row={schema:2,format:'shapes-1',rule:CXDATA.rule,key:k,prior:old.generation,previous:text?await digest(text):null,generation:old.generation+1,token:crypto.randomUUID(),time:Date.now(),turn:s?.battle.turn??0,deleted:!body,body};
   check(Number.isSafeInteger(row.generation));
   const raw=JSON.stringify({row,h:await digest(JSON.stringify(row))}),size=bytes(raw);
   check(size<=131072,'저장 한도 초과 · 이전 저장 유지');check(text===localStorage.getItem(k),'세대 충돌');
   let ack=true;
   try{localStorage.setItem(k,raw)}catch(e){ack=false;if(localStorage.getItem(k)!==raw)throw e}
   check(localStorage.getItem(k)===raw,'저장 확인 불명 · 다시 읽으세요.');
   known.set(k,raw);
   return {ack,size,quality:size<=32768,token:row.token,generation:row.generation}
  })
 }
 return {commit,see,load,pack,unpack,parse,key,bytes}
})();