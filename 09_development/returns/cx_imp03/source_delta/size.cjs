const io=require('fs'),states=[],slots=new Map();globalThis.localStorage={getItem:k=>slots.get(k)??null,setItem:(k,v)=>slots.set(k,v)};
Object.defineProperty(navigator,'locks',{value:{request:(k,cb)=>cb()}});
eval(io.readFileSync('cx/store.js','utf8')+';globalThis.store=CXStore;');
eval(io.readFileSync('runs.cjs','utf8').split('for(let i=0;i<cases.length')[0].replace('s=next;','states.push(next);s=next;')+"trial(21,'deep_conductor',false);console.log(rows)");
(async()=>{await store.see('normal',0);let all=[];for(const s of states)all.push((await store.commit('normal',0,s)).size);let result={seed:241223,method:'memory / actual store.js',all,max:Math.max(...all)};io.writeFileSync('review/size.json',JSON.stringify(result));console.log(result.max)})()