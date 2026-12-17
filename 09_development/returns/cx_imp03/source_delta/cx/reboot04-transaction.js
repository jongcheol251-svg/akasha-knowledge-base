(function (root) {
  'use strict';
  const RULESET = 'far-light-reboot04-cx-v2';
  const DOMAINS = ['exploration', 'battle', 'reward', 'comms', 'presentation'];
  const MAX_BYTES = 131072;
  const COMPRESS_AFTER_BYTES = 32768;
  const LIMIT = 4096;
  const STORAGE = 'akasha-far-light-reboot04-cx-v2';
  const copy = value => JSON.parse(JSON.stringify(value));
  const key = value => typeof value === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(value);
  const uint = value => Number.isSafeInteger(value) && value >= 0 && value <= 0xffffffff;
  function check(condition, message) {
    if (!condition) throw Error(message);
  }

  function start(seed, battle) {
    check(uint(seed), '시드 범위를 확인하세요.');
    const rng = {};
    for (const [index, domain] of DOMAINS.entries()) {
      let value = (seed + Math.imul(index + 1, 0x9e3779b9)) >>> 0;
      value = Math.imul(value ^ (value >>> 16), 0x85ebca6b);
      value = Math.imul(value ^ (value >>> 13), 0xc2b2ae35);
      rng[domain] = (value ^ (value >>> 16)) >>> 0;
    }
    return {schema: 2, epoch:0, ruleset: RULESET, revision: 0, rng, battle: copy(battle),
      cursor: battle.sequence ?? 0, replay: null, pending: null, result: null, communications: {entries: [], seen: []}};
  }

  function inspect(state, validateBattle) {
    check(state?.schema === 2 && Number.isSafeInteger(state.epoch) && state.epoch>=0 && state.ruleset === RULESET, 'REBOOT 04 개발 저장이 아닙니다.');
    check(uint(state.revision) && DOMAINS.every(domain => uint(state.rng?.[domain]))
      && Object.keys(state.rng).length === DOMAINS.length, '저장 난수 또는 차수가 올바르지 않습니다.');
    validateBattle(state.battle);
    const end=state.battle.sequence??0;
    if (state.replay) {
      const {after, until}=state.replay;
      check(uint(after)&&uint(state.cursor)&&after<=state.cursor&&state.cursor<until&&until===end
        && Array.isArray(state.battle.log)&&state.battle.log.some(event=>event.id>state.cursor),
        '공개 재생 커서를 복원할 수 없습니다.');
      if(state.replay.line!==undefined){
        const id=state.replay.line;
        const [base,suffix,extra]=typeof id==='string'?id.split('--'):[];
        const row=root.Reboot04BattleData?.lines?.find(line=>line.id===base);
        const expectedSuffix=row?.trigger==='warning'?'w'+state.battle.turn:String(((state.revision-1)>>>0));
        check(state.battle.eciEncounter&&extra===undefined&&row&&row.speaker_id===state.battle.rear[0]?.characterId&&
          ['ally_ko','ally_low_hp','boss_defeated','warning'].includes(row.trigger)&&suffix===expectedSuffix,
          '공개 재생 통신 참조를 복원할 수 없습니다.');
      }
    } else check(state.cursor===end, '공개 재생 커서가 안전 경계에 있지 않습니다.');
    if (state.battle.rng!==undefined) check(state.rng.battle===state.battle.rng,'확정 전투 난수가 일치하지 않습니다.');
    check(state.result === (state.battle.result ?? null), '전투 결과가 일치하지 않습니다.');
    check(Array.isArray(state.communications?.entries) && Array.isArray(state.communications?.seen), '통신 기록을 확인하세요.');
    const {entries, seen} = state.communications;
    check(entries.every(row => key(row?.id) && key(row?.speaker) && typeof row.text === 'string')
      && new Set(seen).size === seen.length && JSON.stringify(seen) === JSON.stringify(entries.map(row => row.id)), '통신 기록 참조를 확인하세요.');
    const omen=state.battle.en11?.omen;
    if(omen||state.pending?.kind==='omen')check(omen&&state.pending?.kind==='omen'&&state.pending.id===omen.id&&
      omen.id==='omen-'+state.battle.turn&&JSON.stringify(omen.options)===JSON.stringify(state.pending.options),'흉조 선택 불일치');
    const charge=state.battle.front?.filter(unit=>unit.companion?.awaiting)??[];
    if(charge.length||state.pending?.kind==='louis-charge'){
      const choice=state.pending;
      const chargeId=charge.length===1?'charge-'+charge[0].id:null;
      check(chargeId&&choice?.kind==='louis-charge'&&
        (choice.id===chargeId||choice.id===chargeId+'-'+(((state.revision-1)>>>0)))&&
        JSON.stringify(choice.options)==='["combat","support"]'&&charge[0].hp>0&&!state.result,
        '충전 필수 선택과 전투 상태가 일치하지 않습니다.');
    }
    const relic=root.Reboot04Relics?.choice(state.battle);
    if(relic||(state.pending?.kind==='s15'||root.Reboot04Relics?.simpleKinds.includes(state.pending?.kind))){
      const pending=state.pending;
      check(relic&&pending?.kind===relic.kind&&pending.id===relic.kind+'-'+relic.event+'-'+(state.revision||state.epoch?((state.revision-1)>>>0):'opening')&&
        typeof pending.parent==='string'&&JSON.stringify(pending.options)===JSON.stringify(relic.options),
        '유물 선택과 저장 상태가 일치하지 않습니다.');
    }
    if (state.pending) {
      const p = state.pending;
      check(key(p.id) && (p.parent === null || key(p.parent)) && key(p.kind) && uint(p.used) && p.used <= LIMIT
        && Array.isArray(p.options) && p.options.length && p.options.every(id=>key(id)||(root.Reboot04Relics?.simpleKinds.includes(p.kind)&&typeof id==='string'&&/^[A-Za-z0-9_:-]{1,100}$/.test(id)))
        && new Set(p.options).size === p.options.length, '필수 선택 저장이 올바르지 않습니다.');
    }
    return state;
  }

  const byteLength = text => new TextEncoder().encode(text).length;
  function unpackLog(packet) {
    const {state,keys,strings,rows}=packet;
    check(state?.battle?.log?.length===0 && Array.isArray(keys) && keys.length<=96 && new Set(keys).size===keys.length
      && keys.every(name=>typeof name==='string' && /^[a-zA-Z][a-zA-Z0-9_]*$/.test(name) && !['constructor','prototype'].includes(name))
      && Array.isArray(strings) && strings.length<=1024 && strings.every(value=>typeof value==='string')
      && Array.isArray(rows) && rows.length<=160,'전투 로그 저장을 복원할 수 없습니다.');
    const log=rows.map(row=>{
      check(Array.isArray(row)&&row.length%2===0&&row.length<=keys.length*2,'전투 로그 행을 복원할 수 없습니다.');
      const entries=[];
      const seen=new Set();
      for(let i=0;i<row.length;i+=2){
        const signed=row[i];
        check(Number.isInteger(signed),'전투 로그 항목을 복원할 수 없습니다.');
        const index=signed<0?-(signed+1):signed;
        check(index>=0&&index<keys.length&&!seen.has(index),'전투 로그 항목을 복원할 수 없습니다.');
        seen.add(index);
        const value=row[i+1];
        if(signed<0)check(Number.isInteger(value)&&value>=0&&value<strings.length,'전투 로그 문자열을 복원할 수 없습니다.');
        entries.push([keys[index],signed<0?strings[value]:value]);
      }
      return Object.fromEntries(entries);
    });
    return {...state,battle:{...state.battle,log}};
  }

  const expandedBytesLimit=2000000;
  function base64(bytes){
    let binary='';
    for(let at=0;at<bytes.length;at+=8192)binary+=String.fromCharCode(...bytes.slice(at,at+8192));
    return btoa(binary);
  }
  function packState(raw,depth=12){
    const bytes=new TextEncoder().encode(raw), dictionary=new Map(), output=[];
    const hash=i=>bytes[i]*65536+bytes[i+1]*256+bytes[i+2];
    const remember=at=>{
      if(at+2>=bytes.length)return;
      const key=hash(at),latest=dictionary.get(key)??[];
      latest.push(at);
      if(latest.length>depth)latest.shift();
      dictionary.set(key,latest);
    };
    let i=0;
    while(i<bytes.length){
      const control=output.length;output.push(0);
      for(let bit=0;bit<8&&i<bytes.length;bit++){
        let max=0,offset=0;
        if(i+2<bytes.length){
          const candidates=dictionary.get(hash(i))??[];
          for(let k=candidates.length-1;k>=0;k--){
            const start=candidates[k],distance=i-start;
            if(distance>65535)break;
            let length=3;
            while(length<258&&i+length<bytes.length&&bytes[start+length]===bytes[i+length])length++;
            if(length>max){max=length;offset=distance;}
            if(max===258)break;
          }
        }
        if(max>=4){
          output[control]|=1<<bit;
          output.push(offset>>8,offset&255,max-3);
          const end=i+max;
          while(i<end)remember(i++);
        }else{output.push(bytes[i]);remember(i++);}
      }
    }
    return {encoding:'battle-state-lossless-v1',utf8:bytes.length,bytes:base64(output)};
  }
  function unpackState(packet){
    const size=packet.utf8;
    check(uint(size)&&size>0&&size<=expandedBytesLimit&&typeof packet.bytes==='string','압축 전투 저장 크기를 확인하세요.');
    const data=atob(packet.bytes), output=new Uint8Array(size);
    let from=0,to=0;
    while(from<data.length&&to<size){
      const flags=data.charCodeAt(from++);
      for(let bit=0;bit<8&&to<size;bit++){
        check(from<data.length,'압축 전투 저장이 끝나지 않았습니다.');
        if(flags&(1<<bit)){
          check(from+2<data.length,'압축 전투 저장 참조가 손상되었습니다.');
          const distance=data.charCodeAt(from++)*256+data.charCodeAt(from++);
          const length=data.charCodeAt(from++)+3;
          check(distance>0&&distance<=to&&to+length<=size,'압축 전투 저장 참조 범위를 확인하세요.');
          for(let j=0;j<length;j++){output[to]=output[to-distance];to++;}
        }else output[to++]=data.charCodeAt(from++);
      }
    }
    check(to===size&&from===data.length,'압축 전투 저장 길이가 일치하지 않습니다.');
    return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(output));
  }
  function checkRecordSize(size) {
    if (size > MAX_BYTES) {
      const error = new Error('131,072바이트 저장 한도를 초과했습니다.');
      error.code = 'slot-size';
      throw error;
    }
  }
  // Research only. Share ordered key vectors and store numeric parent distances.
  // No event is discarded. The outer v1 byte codec and both size limits stay unchanged.
  function eventTable(state){
    const shapes=[],indices=new Map();
    const rows=state.battle.log.map((event,i)=>{
      const fields=Object.keys(event),key=JSON.stringify(fields);
      if(!indices.has(key)){indices.set(key,shapes.length);shapes.push(fields);}
      return [indices.get(key),...fields.map(k=>{
        const value=event[k];
        return (k==='id'||k==='parent')&&Number.isSafeInteger(value)?value-i:value;
      })];
    });
    state.battle.log=[];
    return {format:'r04i-events-1',state,shapes,rows};
  }
  function restoreTable(table){
    const {state,shapes,rows}=table;
    const invalid='연구 전투 기록을 복원할 수 없습니다.';
    check(state?.battle?.en11&&Array.isArray(state.battle.log)&&!state.battle.log.length&&
      Array.isArray(shapes)&&Array.isArray(rows)&&shapes.length<=rows.length,invalid);
    let remaining=expandedBytesLimit-byteLength(JSON.stringify(state));
    const costs=shapes.map(keys=>{
      check(Array.isArray(keys)&&keys.length<=128&&new Set(keys).size===keys.length&&
        keys.every(k=>typeof k==='string'&&/^[a-zA-Z][a-zA-Z0-9_]*$/.test(k)&&!['constructor','prototype'].includes(k)),invalid);
      return byteLength(JSON.stringify(keys));
    });
    state.battle.log=rows.map((row,i)=>{
      check(Array.isArray(row)&&uint(row[0])&&row[0]<shapes.length,invalid);
      const keys=shapes[row[0]];
      check(keys.length+1===row.length&&costs[row[0]]<=remaining,invalid);
      const event=Object.fromEntries(keys.map((k,j)=>{
        const v=row[j+1];
        return [k,(k==='id'||k==='parent')&&Number.isSafeInteger(v)?v+i:v];
      }));
      remaining-=byteLength(JSON.stringify(event))+(i?1:0);
      check(remaining>=0,invalid);
      return event;
    });
    return state;
  }
  function decodePayload(raw, validateBattle) {
    const packet=JSON.parse(raw);
    const state=packet?.encoding==='battle-state-lossless-v1'?unpackState(packet):
      packet?.encoding==='battle-log-columns-v1'?unpackLog(packet):packet;
    return inspect(state?.format==='r04i-events-1'?restoreTable(state):state,validateBattle);
  }
  function decode(raw, validateBattle) {
    check(typeof raw==='string','저장 파일 형식을 확인하세요.');
    checkRecordSize(byteLength(raw));
    return decodePayload(raw,validateBattle);
  }
  function prepare(state, validateBattle) {
    inspect(state,validateBattle);
    let raw=JSON.stringify(state);
    const expanded=byteLength(raw);
    if(expanded>COMPRESS_AFTER_BYTES){
      check(expanded<=expandedBytesLimit,'신규 개발 전투의 복원 상태 크기를 확인하세요.');
      const original=raw;
      raw=JSON.stringify(packState(original));
      // Same v1 packet and limits. Search more prior phrases only for oversized research records.
      if(state.battle.en11&&byteLength(raw)>COMPRESS_AFTER_BYTES){
        const dense=JSON.stringify(packState(original,192));
        if(dense.length<raw.length)raw=dense;
        if(byteLength(raw)>COMPRESS_AFTER_BYTES){
          const table=eventTable(JSON.parse(original));
          const reduced=JSON.stringify(table);
          if(byteLength(reduced)<expanded&&JSON.stringify(restoreTable(table))===original){
            const candidate=JSON.stringify(packState(reduced,192));
            if(candidate.length<raw.length)raw=candidate;
          }
        }
      }
    }
    return raw;
  }
  function encode(state, validateBattle) {
    const raw=prepare(state,validateBattle);
    decode(raw,validateBattle);
    return raw;
  }
  function encodeEmergency(state, validateBattle) {
    const raw=prepare(state,validateBattle);
    decodePayload(raw,validateBattle);
    const bytes=byteLength(raw);
    return {raw,bytes,importable:bytes<=MAX_BYTES};
  }

  function execute(state, command, validateBattle, resolve) {
    inspect(state, validateBattle);
    check(command.epoch===state.epoch && key(command.id) && uint(command.revision) && command.revision === state.revision
      && state.epoch < Number.MAX_SAFE_INTEGER, '현재 단계에서 유효하지 않은 명령입니다.');
    const next = copy(state);
    let used = next.pending?.used ?? 0;
    if (next.pending) {
      check(command.type === 'choice' && command.request === next.pending.id && next.pending.options.includes(command.option),
        '현재 필수 선택의 유효한 응답이 필요합니다.');
      next.pending = null;
    } else check(command.type !== 'choice', '응답할 필수 선택이 없습니다.');

    const spend = count => {
      check(uint(count) && used + count <= LIMIT, '누적 4,096 처리단위를 초과했습니다.');
      used += count;
    };
    const tx = {
      spend,
      random(domain) {
        check(DOMAINS.includes(domain) && domain !== 'presentation', '해당 전투 명령에서 사용할 수 없는 난수입니다.');
        spend(1);
        next.rng[domain] = (Math.imul(next.rng[domain], 1664525) + 1013904223) >>> 0;
        return next.rng[domain];
      },
      wait(id, kind, options) {
        check(!next.pending, '동시에 두 필수 선택을 열 수 없습니다.');
        next.pending = {id, kind, parent:command.request ?? command.id,options:[...options],used};
      },
      communicate(row) {
        if (next.communications.seen.includes(row.id)) return false;
        spend(1);
        next.communications.entries.push({id:row.id,speaker:row.speaker_id,text:row.text});
        next.communications.seen.push(row.id);
        return true;
      },
      closeCommunication() { next.communications = {entries: [], seen: []}; }
    };
    spend(1);
    resolve(next, command, tx);
    if (next.pending) next.pending.used = used;
    if(next.revision===0xffffffff){next.epoch++;next.revision=0}else next.revision++;next.lastCost=used;
    return inspect(next, validateBattle);
  }

  function slots(storage, validateBattle) {
    const slotKey = slot => {
      check(Number.isInteger(slot) && slot >= 0 && slot <= 10, '저장 슬롯 범위를 확인하세요.');
      return STORAGE + (slot ? '-slot-' + slot : '');
    };
    return {
      raw(slot) { return storage.getItem(slotKey(slot)); },
      load(slot) {
        const raw = storage.getItem(slotKey(slot));
        return raw === null ? null : decode(raw, validateBattle);
      },
      write(slot, state, expected) {
        const raw = encode(state, validateBattle);
        const k = slotKey(slot);
        check(storage.getItem(k) === expected, '저장 슬롯이 변경되었습니다. 다시 불러오세요.');
        storage.setItem(k, raw);
        return raw;
      },
      remove(slot, expected) {
        const k = slotKey(slot);
        check(storage.getItem(k) === expected, '저장 슬롯이 변경되었습니다. 다시 불러오세요.');
        storage.removeItem(k);
      }
    };
  }

  root.Reboot04Transaction = Object.freeze({RULESET, DOMAINS: Object.freeze(DOMAINS), MAX_BYTES, LIMIT, STORAGE,
    start, inspect, decode, encode, encodeEmergency, checkRecordSize, execute, slots});
})(globalThis);
