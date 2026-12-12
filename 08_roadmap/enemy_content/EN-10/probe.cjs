const fs=require('fs'),path=require('path')
const home=path.resolve(process.argv[2])
const harness=fs.readFileSync(path.join(home,'tests/reboot04-eci01.test.cjs'),'utf8').split("check('encounter-coverage-integrity'")[0]
new Function('require','out',harness+`
out('units',D.original.units)
const report=[]
for(const block of [0,10,11,30]){
 const s=init('steel_diver'),u=runtime(s,'steel_diver'),a=s.battle.front[0]
 u.block=block
 const v=stage(s,'common_heavy_strike',u.id)
 report.push({block,agentBefore:a.hp,agentAfter:v.battle.front[0].hp,bossLoss:u.hp-runtime(v,'steel_diver').hp,log:events(v,s.battle.sequence)})
}
out('M02',report)
const aim=end(restore(end(init('devouring_lord'))))
for(const a of aim.battle.front){a.hp=a.maxHp;a.block=30}
const used=end(restore(aim))
out('ABSORB',events(used,aim.battle.sequence).filter(e=>e.origin==='enemy:absorb'||e.at==='enemyKilled'))
const variants=[]
for(const mode of ['partKO','glow','mixed','reverse','cap']){
 let s=init(mode==='cap'?'armored_sentinel':'steel_diver')
 if(mode==='partKO'){const m=runtime(s,'diver_counter');m.hp=6;s=stage(s,'common_heavy_strike',m.id)}
 const u=s.battle.enemies[0],a=s.battle.front[0]
 if(mode==='partKO')u.block=11
 if(mode==='mixed')u.block=6
 if(mode==='glow'||mode==='mixed')u.defense.glow=11-u.block
 if(mode==='reverse')for(const agent of s.battle.front)agent.block=100
 try{
 const v=mode==='reverse'?end(restore(s)):stage(s,'common_heavy_strike',u.id)
 variants.push({mode,bossLoss:u.hp-v.battle.enemies[0].hp,agentLoss:a.hp-v.battle.front[0].hp,log:events(v,s.battle.sequence).filter(e=>['attackHit','hpLost','enemyEffect'].includes(e.at))})
 }catch(e){variants.push({mode,invalid:e.message})}
}
out('BOUNDARIES',variants)
`)(require('module').createRequire(path.join(home,'tests/check.cjs')),(key,data)=>fs.writeFileSync(key+'.json',JSON.stringify(data,null,2)))

