(function (root) {
  'use strict';
  const RULESET = 'far-light-reboot04-dev-v1';
  const DOMAINS = ['exploration', 'battle', 'reward', 'comms', 'presentation'];
  const MAX_BYTES = 32768;
  const LIMIT = 4096;
  const STORAGE = 'akasha-far-light-reboot04-dev-v1';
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
    return {schema: 1, ruleset: RULESET, revision: 0, rng, battle: copy(battle),
      cursor: battle.sequence ?? 0, replay: null, pending: null, result: null, communications: {entries: [], seen: []}};
  }

  function inspect(state, validateBattle) {
    check(state?.schema === 1 && state.ruleset === RULESET, 'REBOOT 04 개발 저장이 아닙니다.');
    check(uint(state.revision) && DOMAINS.every(domain => uint(state.rng?.[domain]))
      && Object.keys(state.rng).length === DOMAINS.length, '저장 난수 또는 차수가 올바르지 않습니다.');
    validateBattle(state.battle);
    const end=state.battle.sequence??0;
    if (state.replay) {
      const {after, until}=state.replay;
      check(uint(after)&&uint(state.cursor)&&after<=state.cursor&&state.cursor<until&&until===end
        && Array.isArray(state.battle.log)&&state.battle.log.some(event=>event.id>state.cursor),
        '공개 재생 커서를 복원할 수 없습니다.');
    } else check(state.cursor===end, '공개 재생 커서가 안전 경계에 있지 않습니다.');
    if (state.battle.rng!==undefined) check(state.rng.battle===state.battle.rng,'확정 전투 난수가 일치하지 않습니다.');
    check(state.result === (state.battle.result ?? null), '전투 결과가 일치하지 않습니다.');
    check(Array.isArray(state.communications?.entries) && Array.isArray(state.communications?.seen), '통신 기록을 확인하세요.');
    const {entries, seen} = state.communications;
    check(entries.every(row => key(row?.id) && key(row?.speaker) && typeof row.text === 'string')
      && new Set(seen).size === seen.length && JSON.stringify(seen) === JSON.stringify(entries.map(row => row.id)), '통신 기록 참조를 확인하세요.');
    if (state.pending) {
      const p = state.pending;
      check(key(p.id) && (p.parent === null || key(p.parent)) && key(p.kind) && uint(p.used) && p.used <= LIMIT
        && Array.isArray(p.options) && p.options.length && p.options.every(key)
        && new Set(p.options).size === p.options.length, '필수 선택 저장이 올바르지 않습니다.');
    }
    return state;
  }

  const byteLength = text => new TextEncoder().encode(text).length;
  function packLog(state) {
    const keys=[...new Set(state.battle.log.flatMap(Object.keys))];
    const ids=new Map(keys.map((name,index)=>[name,index]));
    // Preserve every field and event, including optional fields and nulls.
    const strings=[];
    const stringIds=new Map();
    const rows=state.battle.log.map(event=>Object.entries(event).flatMap(([name,value])=>{
      const field=ids.get(name);
      if (typeof value!=='string') return [field,value];
      if (!stringIds.has(value)) {
        stringIds.set(value,strings.length);
        strings.push(value);
      }
      return [-(field+1),stringIds.get(value)];
    }));
    return {encoding:'battle-log-columns-v1', state:{...state,battle:{...state.battle,log:[]}}, keys, strings, rows};
  }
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
  function decode(raw, validateBattle) {
    check(typeof raw === 'string' && byteLength(raw) <= MAX_BYTES, '32,768바이트 저장 한도를 초과했습니다.');
    const packet=JSON.parse(raw);
    return inspect(packet?.encoding==='battle-log-columns-v1'?unpackLog(packet):packet, validateBattle);
  }
  function encode(state, validateBattle) {
    inspect(state,validateBattle);
    let raw=JSON.stringify(state);
    if(byteLength(raw)>MAX_BYTES&&Array.isArray(state.battle.log))raw=JSON.stringify(packLog(state));
    decode(raw,validateBattle);
    return raw;
  }

  function execute(state, command, validateBattle, resolve) {
    inspect(state, validateBattle);
    check(key(command.id) && uint(command.revision) && command.revision === state.revision
      && state.revision < 0xffffffff, '현재 단계에서 유효하지 않은 명령입니다.');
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
    next.revision++;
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
    start, inspect, decode, encode, execute, slots});
})(globalThis);
