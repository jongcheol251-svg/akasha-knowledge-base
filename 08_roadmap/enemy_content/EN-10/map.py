from pathlib import Path
import csv,json,re,hashlib,collections,subprocess
E=Path('08_roadmap/enemy_content');D=E/'EN-10';Q=Path('../en-qc');S=Path('../reboot-04-enemy-encounter-v01-source/far-light-reboot04')
def read(f):return f.read_text(encoding='utf-8-sig')
def data(f):return list(csv.DictReader(read(f).splitlines()))
def rows(pattern):
 return [[c.strip() for c in l.strip('|').split('|')] for l in read(next(E.glob(pattern))).splitlines() if l.startswith('| ')]
def write(name,header,items):
 with (D/('EN_'+name+'.csv')).open('w',encoding='utf8',newline='') as f:
  w=csv.writer(f,lineterminator='\n');w.writerow(header.split());w.writerows(items)
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest()
units=json.loads(read(Q/'units.json'));n={r['audit_id']:r for r in data(next(E.glob('EN-2/*V02.csv')))}
extra={r[0][5:]:r for k in 'ABC' for r in rows('EN-4/EN4'+k+'*') if r[0].startswith('PLAN-') and ' / ' in r[1]}
hp=dict(zip('L-E02 L-E03 H-E03 Q-E03 L-B01 L-B02 L-B05 H-B05 Q-B01 Q-B03 Q-B04 Q-B05 L-B02/M01 L-B02/M02 H-B05/M01 Q-B01/M01 Q-B04/M01'.split(),'82 78 88 86 120 176 190 180 125 180 165 190 28 24 22 28+4k 18'.split()))
names=[];trace=[];art={};old={};qc=data(Q/'qc.csv')
v={r[0][6:]:' / '.join(r[1:]) for r in rows('EN-6/*EXPECTED*') if r[0].startswith('V-DEF-')}
p1={r[0]:' / '.join(r[2:]) for r in rows('EN-3/*P1*') if len(r)>=4}
reg={r[0]:r for r in rows('EN-6/*REGISTRY*') if r[0]!='ID'}
cross={r[0]:r for r in rows('EN-6/*CROSS*') if r[0]!='조우 ID'}
assert reg.keys()==cross.keys() and len(reg)==83
enc=[]
for i,(id,region,comp,status,focus) in reg.items():
 a,b,c,f,g=cross[i];assert b==region and c==status
 enc.append([i,region,comp,status,f,focus,g,'BLOCKED' if 'HOLD' in status else 'NOT_RUN','정식 입력 보류' if 'HOLD' in status else '역사/대안 별도' if status in ('ALTERNATE','HISTORICAL_LINK') else 'ECI01과 별개 연구 프리셋 미등록','V-COMMON / V-BAL / EN6E'])
write('ENCOUNTER_VALIDATION_RESULTS','id region composition research_status families focus check result reason suite',enc)
print(collections.Counter(r[1][0] for r in enc))
js=read(S/'dist/js/enemy-battle.js').splitlines()
for row in rows('EN-9/*CROSS*'):
 if row[0]=='PLAN':continue
 i,alias,engine,name,approval,mech,image=row
 a=engine.split(' / ')[0];r=n.get(a,{});k=r.get('engine_id','');u=units.get(k,{})
 if k:assert engine.split(' / ')[1]==k and u['name']==r['legacy_name']
 par=i.split('/')[0];folder=image.split(':')[0];group=folder.split('/')[-1]
 if 'ZONE' in group:art[group.replace(' ','_')]=i;group=par
 else:art[group]=i
 ko=r.get('proposed_display_ko',name.split(' / ')[0]);en=r.get('proposed_display_en',extra[i][1].split(' / ')[1] if i in extra else '')
 old[i]=a
 names.append([i,par if '/' in i else '',i[0],'M' if '/' in i else i[2], '기존' if k else '신규',a,k,u.get('name',''),alias if i!='Q-B01' else '검보를 훔치는 자',r.get('previous_en2e_ko',''),r.get('previous_en2e_en',''),ko,en,r.get('display_ko_status','IDEA'),r.get('display_en_status','IDEA' if en else 'UNSET'),approval,folder])
 lines=','.join(str(j) for j,l in enumerate(js,1) if k and ("'"+k+"'") in l)
 states=','.join(t['state'] for t in qc if t['group']==group and ('ZONE' not in folder or t['state']==folder.split('/')[-1].replace(' ','_')))
 assert states
 gap={'H-E01':'장갑 소모→실HP 예산·확대·근력 예약 필요','Q-E02':'4슬롯 구형→반복 붕괴·가속 및 완전봉쇄 대조','Q-E01':'타격 축적 외 시간·포화 추가타 검증','L-E01':'반대 실피해 해제·시작 내성 스냅샷 대조','H-B02/M02':'반격 방향 실측, 잔광 경계 U','L-B04':'링크·부활 ECI 실측과 G-OPEN-15 구분','Q-B02':'자동 사용 완료 및 개인별 위반 중복 대조'}.get(i,'기존 처리와 기대 사건 경계별 재검증' if k else '정의·행동·저장 및 아래 사건 연결 필요')
 trace.append([i,k,u.get('hp',''),json.dumps(u,ensure_ascii=False,separators=(',',':')) if k else '',lines,p1.get(a,''),hp.get(i,extra[i][2] if i in extra else '기존값 대조'),mech,v.get(i,'V-MINION / '+par),states,'ECI01 기존 정의' if k else '미등록',gap,','.join(x[0] for x in enc if par in x[4]),'NOT_RUN'])
assert len(names)==len(set(old))==66 and set(units)=={x[6] for x in names if x[6]} and len(v)==51
write('ENEMY_ID_NAME_MAPPING','plan parent planet class origin audit engine legacy art_alias previous_en2e_ko previous_en2e_en proposed_display_ko proposed_display_en ko_status en_status scope folder',names)
write('MECHANIC_IMPLEMENTATION_TRACE','plan engine current_hp current_unit_json enemy_battle_js_lines historical_P1_only trial_hp latest_contract validation states implementation gap encounters EN_runtime',trace)
for t in qc:
 t['plan']=art.get(t['state'],art[t['group']]);i=t['group'];st=t['state']
 t['slot']='EXTRA' if st in 'STORE0BLINK STORE0HIT STORE1BLINK STORE1HIT WAVE2_HIT WAVE2_COMMAND ARMOR_MID_HIT ARMOR_OPEN_HIT'.split() else 'ADD9' if i in ('L-E01','L-N08') or (i,st)==('L-N09','KO') else 'KEEP_HOLD' if st=='DEPLOY' else 'STANDARD'
 t['event']='실제 KO' if st=='KO' else '확정 피격 후보' if st.endswith('HIT') else '표현 전용' if st.endswith('BLINK') else '기본' if st=='BASE' else '부위 실제 파괴' if st.startswith('ZONE') else '기믹 참조 '+i+'/'+st
assert len(qc)==len({(t['group'],t['state']) for t in qc})==318
print(collections.Counter(t['slot'] for t in qc),len({t['sha256'] for t in qc}),collections.Counter(t['group'][0] for t in qc),sum(float(t['rmse'])<.02 for t in qc))
write('ASSET_INVENTORY',' '.join(qc[0]),[t.values() for t in qc])
src=[];refs=[];tests=[]
for f in sorted(E.rglob('*')):
 if not f.is_file() or D in f.parents:continue
 raw=f.read_bytes();blob=hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()
 src.append([f.as_posix(),len(raw),sha(f),blob])
 if f.suffix!='.md':continue
 for j,l in enumerate(read(f).splitlines(),1):
  for z in re.findall(r'\]\(([^)#]+)',l):
   if '://' not in z and not (f.parent/z).exists():refs.append([f.as_posix(),j,z])
  if f.parent.name in ('EN-3','EN-5','EN-6') and re.match(r'^(?:\| |- |### )?(?:EN-T|P0-T|E\d\d\b|BG-T|EH-T|VX\d|L-B05-V4-T)',l):
   tests.append([f.name,j,l,'NOT_RUN'])
write('SOURCE_PROTECTION','path bytes sha256 blob',src)
write('REFERENCE_REVIEW','file line unresolved_literal',refs)
write('TEST_LINKS','source line original_condition EN_execution',tests)
print(len(src),len(refs),len(tests))
write('LOCAL_BUILD','path bytes sha256',[[f.relative_to(S).as_posix(),f.stat().st_size,sha(f)] for f in sorted([*S.glob('dist/js/*.js'),*S.glob('tests/*.test.cjs'),S/'FAR_LIGHT_REBOOT_04_DEVELOPMENT.html'])])
f=next(Path('03_systems/original/stage02_docs/enemies-v1.0').glob('*02B*md'))
legacy=[[f.as_posix(),j,l,'NOT_RUN'] for j,l in enumerate(read(f).splitlines(),1) if re.match(r'^\| E\d\d ',l)]
assert len(legacy)==48
write('TEST_LINKS','source line original_condition EN_execution',legacy+tests)
# Paths are relative to repository root. Extract source line ranges by literal PLAN or audit key.
points=[]
for i,a in old.items():
 for f in sorted(E.rglob('*.md')):
  if D in f.parents or 'EN-8' in f.parts or 'EN-9' in f.parts or 'EN-7' in f.parts or 'CHECKPOINT' in f.name:continue
  key=i.split('/')[0];pattern=r'(?<![A-Z0-9])'+key+r'(?!\d)'
  if a!='NEW' and (f.parent==E or f.parent.name=='EN-3'):pattern+='|(?<![A-Z0-9-])'+a+r'(?!\d)'
  if f.name.startswith(key.replace('-','_')):pattern+='|^# '
  hits=[str(j) for j,l in enumerate(read(f).splitlines(),1) if re.search(pattern,l)]
  if hits:points.append([i,f.relative_to(E).as_posix(),','.join(hits)])
write('DETAIL_LOCATORS','plan source_under_enemy_content matching_lines_including_parent',points)
with (D/'EN_ENEMY_ID_NAME_MAPPING.csv').open(encoding='utf8') as f:
 table=list(csv.reader(f))
for row in table[1:]:
 if not row[12]:
  row[12]=dict(zip(hp,'Duskhorn Warden|Watermantle Keeper|Maintenance Controller|Longmane Pack Leader|Craghorn|Rootmother|Great Waterpouch|Ceaseless Production|Chain Warden|Mountain Pursuer|Shadow in the Mist|Omen Diviner|Sap Pouch|Spore Bud|Assembly Drone|Binding Prison|Mist Double'.split('|')))[row[0]]
  row[14]='IDEA'
write('ENEMY_ID_NAME_MAPPING',' '.join(table[0]),table[1:])
