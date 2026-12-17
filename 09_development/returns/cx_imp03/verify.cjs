const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const dev=path.resolve(process.argv[2]),read=f=>fs.readFileSync(path.join(dev,f)),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const ids=require('./spec/CX_ID_REGISTRY_DESIGN.json'),cat=require('./source_delta/cx/catalog.json'),art=require('./source_delta/cx/ASSET_INTEGRITY.json');
require(path.join(dev,'out/game.js'));
const B=Reboot04Battle,T=Reboot04Transaction,table=B.combatRules.cards;
const names=new Set(),images=new Set();
for(const row of cat.cards){
 const def=ids.definitions.find(x=>x.definition===row.definition);
 for(const field of ['name','owner','data','rule','starter','policy','acquisition'])assert.equal(row[field],def[field]);
 assert.equal(table[row.definition].characterId,row.owner);
 for(const id of [row.definition,row.data,row.rule]){assert(!names.has(id));names.add(id)}
 for(const f of row.faces){
  const ref=ids.variants.find(v=>v.id===f.id);assert(!names.has(f.id));names.add(f.id);
  assert.deepEqual([ref.art,ref.variant,ref.owner,ref.definition],[f.art,f.variant,row.owner,row.definition]);
  const file='art/'+f.hash+'.png';assert.equal(art[file],f.hash);
  assert.equal(sha(read('cx/'+file)),f.hash);images.add(f.hash);
  assert.equal(table[row.definition][f.variant==='generated'?'base':f.variant].text,f.text)
 }
}
assert.equal(names.size,608);assert.equal(images.size,122);
for(const p of ids.passives){assert(cat.passives.some(v=>v.owner===p.owner&&v.passive===p.passive&&v.name===p.name));const a=B.start(241202,{agents:2,companions:[p.owner],['actual'+p.owner[0].toUpperCase()+p.owner.slice(1)]:true,[p.owner+'Passive']:p.passive});assert.equal(a.battle.front[1].companion.passive,p.passive)}
for(const r of ids.relics){assert(cat.relics.some(v=>v.id===r.id&&v.code===r.code&&v.owner===r.owner));assert.equal(Reboot04RelicDefinitions[r.id].code,r.code);const a=B.start(241202,{agents:2,companions:[r.owner],['actual'+r.owner[0].toUpperCase()+r.owner.slice(1)]:true,canonGrants:[{id:r.id,owner:'probe-agent-2'}]});assert.equal(a.battle.canonRelics.items[0].id,r.id)}
const old=require('node:child_process').execFileSync(process.execPath,['-e',"const {B,T}=require('./base/tests/en11-driver.cjs');console.log(JSON.stringify({key:T.STORAGE,rule:T.RULESET,s:B.start(1)}))"],{cwd:dev,encoding:'utf8'});
const prior=JSON.parse(old);assert.notEqual(T.STORAGE,prior.key);assert.notEqual(T.RULESET,prior.rule);assert.throws(()=>T.inspect(prior.s,B.validateBattle));assert(!Object.keys(table).some(k=>/^frontline-(baekha|risha|louis)-/.test(k)));
for(const f of fs.readdirSync(__dirname+'/source_delta',{recursive:true})){const file=path.join(__dirname,'source_delta',f);if(fs.statSync(file).isFile())assert.equal(sha(read(f)),sha(fs.readFileSync(file)),f)}
const checks=require('./review/CHECKSUMS.json');assert.equal(sha(read('out/CX-IMP-02.html')),checks.html);assert.equal(sha(read('CX-IMP-02_SOURCE_v1.0.zip')),checks.source);
console.log(JSON.stringify({definitions:cat.cards.length,variants:ids.variants.length,uniqueIds:names.size,activeImages:images.size,passives:ids.passives.length,relics:ids.relics.length,prior:prior.rule,current:T.RULESET,legacyRejected:true,html:checks.html,source:checks.source},null,2))