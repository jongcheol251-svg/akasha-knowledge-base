// Reuse original sampler without changing the shipped runner or the data tables.
const path=require('node:path'),root=process.cwd(),assert0=require('node:assert/strict')
const runner=path.resolve('tests/en11-sample.cjs')
const body=require('node:fs').readFileSync(runner,'utf8').split('const rows=[]')[0]
.replace('const seed=Number(process.argv[4]||241202)','let seed')
.replace('agents,expanded:true','agents,rounding:axis.rounding,guardOnly:axis.guardOnly,strength:axis.strength,expanded:true')
const results=[]
const run=new Function('require','process','results',body+`
for(seed of [241202,241203,241204])for(const agents of [2,3,4]){
 const test=(id,axis)=>results.push({...sample(id,{agents,...axis}),...axis})
 for(const policy of ['focus','threat'])test('BC6-L02',{policy})
 for(const rounding of ['floor','ceil'])for(const strength of [0,1,2])test('EC5-H04',{rounding,strength})
 for(const guardOnly of [true,false])test('BC6-H02',{guardOnly})
}`)
run(require('node:module').createRequire(runner),{argv:['node',runner,'.','compare']},results)
assert0.equal(results.filter(x=>x.result==='ERROR').length,0)
console.log(JSON.stringify(results,null,1))
