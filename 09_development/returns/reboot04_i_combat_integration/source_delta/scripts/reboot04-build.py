"""Build the separate REBOOT 04 web entry point and single-file development build."""
from pathlib import Path
import argparse
import base64
import csv
import hashlib
import json
import re
from reboot04_frontline_engine import integrate

root = Path(__file__).resolve().parents[1]
dist = root / 'dist'
input_dir = dist / 'reboot04'
old_assets = dist / 'far-light'
cli = argparse.ArgumentParser()
cli.add_argument('--offline', type=Path, default=root/'FAR_LIGHT_REBOOT_04_DEVELOPMENT.html')
args = cli.parse_args()

def text(path):
    return path.read_text(encoding='utf-8')

def digest(data):
    return hashlib.sha256(data).hexdigest()

def checked(path, h):
    data = path.read_bytes()
    if digest(data) != h:
        raise ValueError(f'Hash mismatch: {path}')
    return data

def write(path, data):
    path.write_bytes(data.encode('utf-8'))

def data_uri(mime, data):
    return 'data:'+mime+';base64,'+base64.b64encode(data).decode('ascii')

def literal(name, value):
    return 'globalThis.'+name+'='+json.dumps(value,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+';\n'

def replace_once(source, old, new):
    if source.count(old) != 1:
        raise ValueError(f'Expected exactly one baseline anchor: {old[:80]}')
    return source.replace(old,new)

relic_sources=input_dir/'sources/relic-v04'
with (relic_sources/'REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_APPROVED_V04.csv').open(encoding='utf-8-sig',newline='') as file:
    relic_rows=list(csv.DictReader(file))
assert len(relic_rows)==109 and len({row['relic_id'] for row in relic_rows})==109

def relic_js(embed=False):
    records={}
    for row in relic_rows:
        filename=row['proposed_filename']
        assert filename==row['relic_id']+'.png'
        path='assets/relics/'+filename
        image=checked(input_dir/path,row['sha256'])
        records[row['relic_id']]={key:row[key] for key in
                                  ('code','name_ko','rarity','eligibility','approved_l1','carry_cost','acquisition_policy','design_group')}
        records[row['relic_id']]['src']=data_uri('image/png',image) if embed else 'reboot04/'+path
    return literal('Reboot04RelicDefinitions',records)

write(dist/'js/reboot04-relic-data.js',relic_js())

proof = json.loads((input_dir/'ASSET_INTEGRITY.json').read_bytes())
catalog = json.loads(checked(input_dir/'catalog.json',proof['catalog_sha256']))
protagonists=json.loads((input_dir/'protagonists.json').read_bytes())
assert set(protagonists)=={'human','elf','beastfolk','drake','dwarf'}
image_hashes={**proof['original_images'],**{rec['path']:rec['sha256'] for rec in protagonists.values()}}
for record in protagonists.values():
    checked(input_dir/record['path'],record['sha256'])
agent_names=('louis','rubelia','borden','sirius','risha','baekha')
widget_roles=(
    ('louis','combat-mode','전투 모드','전투모드.png'),
    ('louis','support-mode','지원 모드','지원모드.png'),
    ('risha','tenacity','끈기','끈기.png'),
    ('rubelia','onyx','물 정령 · 오닉스','오닉스.png'),
    ('rubelia','pebbles','대지 정령 · 페블스','페블스.png'),
    ('baekha','slash','참 누적','청명검.png'),
    ('baekha','swordcarrier','소드캐리어','소드캐리어.png'),
)
index = text(dist/'js/reboot04-battle.js')
fixture = re.findall(r"(common_[a-z_]+):'[A-Z]+'",index.split('const fixtureCards')[0])
selection=json.loads((input_dir/'selection-verified.json').read_bytes())['contracts']
assert set(fixture)==set(selection) and len(fixture)==len(set(fixture))
power_section=index.split('const powerCards = Object.freeze({',1)[1].split('});',1)[0]
power_fixture=re.findall(r"'((?:strength|prism|ember|gravity)_[a-z_]+)'",power_section)
assert len(power_fixture)==len(set(power_fixture))==8
cci_groups=json.loads(index.split('const contentGroups = Object.freeze(',1)[1].split(');',1)[0])
cci_legacy={card:('공용' if group=='common' else '주인공')
            for group,ids in cci_groups.items() for card in ids if not card.startswith('frontline-')}
art = {}
faces = {}
for card in fixture+power_fixture+list(cci_legacy):
    expected_scope=cci_legacy.get(card,'공용' if card in selection else '주인공')
    match=[(key,row) for key,row in catalog['cards'].items() if row['legacy'][1]==card and row['scope']==expected_scope]
    if len(match)!=1:
        raise ValueError(f'Ambiguous fixture identity: {card}')
    key,row = match[0]
    art[card]=catalog['cardArt'][key]['path']
    faces[card]={variant:{'effect':face['approved_effective_display_text'] or face['original_effect'],
        'baseCost':face['original_cost'],'type':face['card_type'],'flags':face['original_flags'],
        **selection.get(card,{}).get(variant,{})} for variant,face in row['faces'].items()}
# F2’s display overlay changes only the derived visible text for the verified card.
for face in faces['common_precision_shot'].values():
    assert face['effect'].count('완전 관통')==1
    face['effect']=face['effect'].replace('완전 관통','방어도와 잔광 무시')
frontline_art={'spear':'번개의 창','shield':'이능 방패','channel':'마력 유도','request':'볼트, 부탁해!','screwdriver':'스크류드라이버'}
for slug,name in frontline_art.items():
    key,= [key for key,row in catalog['cards'].items() if row['owner']=='루이' and row['name']==name]
    art['frontline-louis-'+slug]=catalog['cardArt'][key]['path']
for slug,name in {'machine-pistol':'기관권총','shield':'중형 방패','precise-shot':'정확한 사격','scoop':'특종 확보'}.items():
    key,= [key for key,row in catalog['cards'].items() if row['owner']=='보든' and row['name']==name]
    art['frontline-borden-'+slug]=catalog['cardArt'][key]['path']

for slug,name in {'sword':'장검 공격','bond-shield':'결속 방패','healing-strike':'회복의 일격','taunt':'도발','vitality':'생명력 활성화'}.items():
    key,= [key for key,row in catalog['cards'].items() if row['owner']=='리샤' and row['name']==name]
    art['frontline-risha-'+slug]=catalog['cardArt'][key]['path']

for slug,name in {'close-combat':'근접 격투술','heavy-guard':'중갑 방어','overclock':'기체 오버클럭',
                  'emergency-guard':'긴급 방호 체계','debug':'오류 수정','write-off':'손실 처리'}.items():
    key,= [key for key,row in catalog['cards'].items() if row['owner']=='시리우스' and row['name']==name]
    art['frontline-sirius-'+slug]=catalog['cardArt'][key]['path']
for card_id,card_name in [('noise','잡음'),('fragment','파편'),('neural_noise','신경 교란'),('unstable_charge','불안정한 전하'),
                          ('corrosion','부식'),('adhesive','점착물'),('erosion','침식'),('cognitive_lock','인지 봉쇄'),
                          ('polluted_noise','오염 잡음'),('polluted_corrosion','오염 부식')]:
    key,= [key for key,row in catalog['cards'].items() if row['name']==card_name and '교란' in row['scope']]
    art[card_id]=catalog['cardArt'][key]['path']
    row=catalog['cards'][key]
    faces[card_id]={variant:{'type':face['card_type'],'effect':face['original_effect']} for variant,face in row['faces'].items()}
for slug,name in {'sword':'장검 공격','round-shield':'원형 방패','healing-water':'치유의 물',
                  'earth-guard':'대지의 수호','binding':'속박 주술'}.items():
    key,= [key for key,row in catalog['cards'].items() if row['owner']=='루벨리아' and row['name']==name]
    art['frontline-rubelia-'+slug]=catalog['cardArt'][key]['path']
for slug,name in {'sword':'장검 공격','sword-guard':'검술 방어','deploy':'어검 전개','strike':'어검 연격',
                  'formation':'어검방진','draw-sword':'발도','slash':'참(斬)'}.items():
    key,= [key for key,row in catalog['cards'].items() if row['owner']=='백하' and row['name']==name]
    art['frontline-baekha-'+slug]=catalog['cardArt'][key]['path']
for owner,identity,slug,name in [
    ('루이','louis','lightning-rush','전격 돌진'),
    ('보든','borden','veteran-instinct','베테랑의 감각'),
    ('리샤','risha','steady-will','굳건한 의지'),
    ('시리우스','sirius','on-credit','외상 거래'),('시리우스','sirius','negotiation','협상 결렬'),
    ('루벨리아','rubelia','life-wave','생명을 품은 물결'),
    ('루벨리아','rubelia','quiet-spring','고요한 샘물'),('루벨리아','rubelia','life-spring','생명의 샘'),
    ('루벨리아','rubelia','thorn-rock','가시 돋친 암석'),('루벨리아','rubelia','steadfast-guard','굳건한 수호'),
    ('루벨리아','rubelia','earth-counter','대지의 반격'),('루벨리아','rubelia','dear-companions','소중한 동반자들'),
    ('백하','baekha','flying-sword','비검'),
    ('루이','louis','bracelet','보호의 팔찌'),('루이','louis','fast-charge','고속 충전'),
    ('루벨리아','rubelia','earth-blessing','대지의 축복'),('보든','borden','embargo','엠바고 무시'),
    ('시리우스','sirius','overinvestment','무리한 투자'),('리샤','risha','unwavering','흔들리지 않는 자세'),
    ('리샤','risha','pressure','전열 압박'),('리샤','risha','intercept','대신 맞겠습니다'),('백하','baekha','levitation','부유 준비'),
    ('백하','baekha','mobile-strike','기동 검격'),
    ('루벨리아','rubelia','rift-hex','균열 주술'),('루벨리아','rubelia','suppress-hex','억제 주술'),
    ('루벨리아','rubelia','return-wave','반전 파동'),('루벨리아','rubelia','focus-spirit','정신 집중'),
    ('시리우스','sirius','risk-return','고위험 고수익'),('시리우스','sirius','over-limit','한도 초과'),
    ('백하','baekha','gentle-energy','온화한 기운'),('루이','louis','backup-battery','비상용 배터리'),
    ('루이','louis','magic-missile','마법 미사일'),('보든','borden','apology','사과 방송'),('보든','borden','tip','수상한 제보'),
    ('루벨리아','rubelia','cleansing-spring','정화의 샘'),('루벨리아','rubelia','circulating-water','순환하는 물'),
    ('백하','baekha','all-swords','만검귀일(萬劍歸一)'),('백하','baekha','order-blades','검세 정돈'),('백하','baekha','read-blade','검로 읽기'),
    ('루벨리아', 'rubelia', 'force-bind', '강제 속박'),
    ('루벨리아', 'rubelia', 'spellblade', '검과 주술'),
    ('루벨리아', 'rubelia', 'dispel-hex', '해체 주술'),
    ('리샤', 'risha', 'neural-accelerate', '신경 가속'),
    ('리샤', 'risha', 'shield-recall', '방패 회수'),
    ('리샤', 'risha', 'throw-self', '몸을 던져서라도'),
    ('리샤', 'risha', 'desperate', '사력을 다해'),
    ('리샤', 'risha', 'strong-body', '강한 육체'),
    ('리샤', 'risha', 'overcome-pain', '고통을 딛고'),
    ('리샤', 'risha', 'emergency-recover', '응급 회복'),
    ('리샤', 'risha', 'self-healing', '자가 치유 촉진'),
    ('리샤', 'risha', 'clench', '이를 악물고'),
    ('리샤', 'risha', 'regen-boost', '재생 촉진'),
    ('리샤', 'risha', 'still-standing', '아직 쓰러지지 않아요'),
    ('리샤', 'risha', 'steady-advance', '흔들림 없는 전진'),
    ('리샤', 'risha', 'now-okay', '이제 괜찮아요'),
    ('리샤', 'risha', 'no-retreat', '물러서지 않겠어요'),
    ('리샤', 'risha', 'beyond-limits', '한계를 넘어서'),
    ('리샤', 'risha', 'overlife', '과생명'),
    ('리샤', 'risha', 'things-to-protect', '지켜야 할 것들'),
    ('리샤', 'risha', 'neural-implant', '신경 임플란트'),
    ('리샤', 'risha', 'rise-strength', '다시 일어서는 힘'),
    ('리샤', 'risha', 'rise-again', '다시 일어서겠습니다'),
    ('리샤', 'risha', 'indomitable-combo', '불굴의 연격'),
    ('백하', 'baekha', 'dual-deploy', '쌍검 전개'),
    ('백하', 'baekha', 'triple-strike', '삼검합격'),
    ('백하', 'baekha', 'return-sword', '귀검'),
    ('백하', 'baekha', 'chain-swords', '연환검'),
    ('백하', 'baekha', 'triple-form', '삼재검진'),
    ('백하', 'baekha', 'escort-form', '호위 검진'),
    ('백하', 'baekha', 'sword-curtain', '검의 장막'),
    ('백하', 'baekha', 'cross-draw', '교차 발도'),
    ('백하', 'baekha', 'flash', '섬광(閃光)'),
    ('백하', 'baekha', 'jina-school', '진악산장의 검법'),
    ('백하', 'baekha', 'circulation', '회류(回流)'),
    ('백하', 'baekha', 'firm-form', '굳건한 검진'),
    ('백하', 'baekha', 'jina-array', '진악산장류 · 어검진'),
    ('백하', 'baekha', 'bright-sword', '청명검(淸明劍)'),
    ('시리우스', 'sirius', 'pass-loss', '손실의 전가'),
    ('시리우스', 'sirius', 'error-detect', '자동 오류 검출'),
    ('시리우스', 'sirius', 'loss-capital', '손실의 자산화'),
    ('시리우스', 'sirius', 'coercive-talk', '강압적 협상'),
    ('시리우스', 'sirius', 'crazy-human', '미쳤습니까, 휴먼?'),
    ('시리우스', 'sirius', 'impound', '담보 압류'),
    ('시리우스', 'sirius', 'lawful-collection', '정당한 물리적 추심'),
    ('시리우스', 'sirius', 'enforcement', '강제 집행'),
    ('시리우스', 'sirius', 'debtor-list', '채무자 명단'),
    ('시리우스', 'sirius', 'collect-receivables', '미수금 회수'),
    ('시리우스', 'sirius', 'sirius-loan', '시리우스 론'),
    ('시리우스', 'sirius', 'restructure', '채무 재조정'),
    ('시리우스', 'sirius', 'full-power', '전력 강타'),
    ('시리우스', 'sirius', 'warm-up', '준비 운동'),
    ('시리우스', 'sirius', 'machine-body', '기계의 육체'),
    ('보든', 'borden', 'honest-bullets', '총알은 거짓말하지 않는다'),
    ('보든', 'borden', 'deflect', '논점 흐리기'),
    ('보든', 'borden', 'viral-views', '조회수 폭발'),
    ('보든', 'borden', 'algorithm', '알고리즘의 선택'),
    ('보든', 'borden', 'haters', '악플도 관심이다'),
    ('보든', 'borden', 'conspiracy', '이 모든 것은 음모입니다!'),
    ('보든', 'borden', 'trending', '실시간 급상승'),
    ('보든', 'borden', 'overconfidence', '자신감 과잉'),
    ('루이', 'louis', 'arcane-dismantle', '마공학적 해체'),
    ('루이', 'louis', 'cross-shock', '교차 전격'),
    ('루이', 'louis', 'power-supply', '전력 공급'),
    ('루이', 'louis', 'residual-power', '잔류 전력'),
    ('루이', 'louis', 'full-sync', '완전 동기화'),
    ('루이', 'louis', 'all-gears', '모든 톱니바퀴는 맞물린다!'),
    ('루이', 'louis', 'bolt-play', '볼트, 마음껏 뛰어놀아!'),
    ('루이', 'louis', 'spirit-ward', '정령 방호'),
    ('루이', 'louis', 'aux-computation', '보조 연산'),
    ('루이', 'louis', 'bolt-fang', '번개 송곳니'),
    ('리샤', 'risha', 'seize-chance', '기회 포착'),
    ('리샤', 'risha', 'shield-bash', '방패 강타'),
    ('백하', 'baekha', 'blade-flow', '어검경공'),
    ('백하', 'baekha', 'sword-pressure', '검진 압박'),
    ('보든', 'borden', 'groundless-accusation', '근거 없는 비난'),
    ('보든', 'borden', 'victim-act', '피해자 코스프레'),
    ('시리우스', 'sirius', 'default', '채무불이행'),
    ('루벨리아', 'rubelia', 'silence-veil', '침묵의 장막'),
    ('루벨리아', 'rubelia', 'spell-echo', '주술의 잔향'),
    ('루벨리아', 'rubelia', 'echo-wall', '잔향의 방벽'),
    ('루벨리아', 'rubelia', 'mysticism', '신비술의 이해'),
    ('루벨리아', 'rubelia', 'deep-bond', '깊은 유대'),
    ('루벨리아', 'rubelia', 'protecting-heart', '서로를 지켜주는 마음'),
    ('시리우스', 'sirius', 'set-debt', '채권 설정'),
    ('시리우스', 'sirius', 'demand-letter', '독촉장'),
    ('리샤', 'risha', 'ally-shield', '동료의 방패'),
    ('리샤', 'risha', 'rainbow-shield', '무지개 방패 투척'),
    ('백하', 'baekha', 'transfer', '기운 전달'),
    ('백하', 'baekha', 'whisper', '검의 속삭임'),
    ('백하', 'baekha', 'quick-sword', '쾌검(快劍)'),
    ('루이', 'louis', 'spark-burst', '스파크 폭발'),
    ('루이', 'louis', 'chain-lightning', '연쇄 번개'),
    ('보든', 'borden', 'malicious-edit', '악의적인 편집'),
    ('보든', 'borden', 'paid-sponsor', '유료 후원'),
    ('시리우스', 'sirius', 'debt-cleanup', '부실채권 정리'),
    ('리샤', 'risha', 'reckless-charge', '무리한 돌격'),
    ('백하', 'baekha', 'jinak-strike', '진악산장류 검격'),
    ('루이', 'louis', 'flash-bolt', '전광석화'),
    ('보든', 'borden', 'indiscriminate', '무차별 연사'),
]:
    key,= [key for key,row in catalog['cards'].items() if row['owner']==owner and row['name']==name]
    art['frontline-'+identity+'-'+slug]=catalog['cardArt'][key]['path']
for runtime,path in art.items():
    if not runtime.startswith('frontline-'): continue
    matches=[catalog['cards'][key] for key,record in catalog['cardArt'].items() if record['path']==path and key in catalog['cards']]
    owner={'louis':'루이','risha':'리샤','borden':'보든','sirius':'시리우스','rubelia':'루벨리아','baekha':'백하'}.get(runtime.split('-')[1] if runtime.startswith('frontline-') else '', '교란')
    row,=[item for item in matches if item['owner']==owner]
    faces[runtime]={variant:{'type':face['card_type']} for variant,face in row['faces'].items()}
support_lines=[row for row in catalog['communications'] if row['trigger'] in {'support_used','support_exhausted'} and not row['condition']]
operator_support=catalog['support']
new_lines=json.loads((input_dir/'fb16-approved-dialogue.json').read_bytes())
all_lines=catalog['communications']+new_lines
assert len(catalog['communications'])==294 and len(new_lines)==90 and len({row['id'] for row in all_lines})==384
for row in all_lines:
    assert digest(row['text'].encode('utf-8'))==row['text_sha256']
def fixture_js(asset_url):
    deduplicated={}
    def frame(record, identity):
        path=record['path']
        if path not in deduplicated:
            deduplicated[path]=asset_url(path)
        return {'id':identity,'src':deduplicated[path],'sha256':image_hashes[path]}
    def poses(identity, pose):
        frames={}
        for kind in ('Open','Closed','Single'):
            frame_id=f'{identity}/{pose}/{kind}'
            record=catalog['portraits'].get(frame_id)
            if record and record['active']:
                frames[kind.lower()]=frame(record,frame_id)
        return frames
    agents={identity:{pose:poses(identity,pose) for pose in ('neutral','pained','wound')} for identity in agent_names}
    remote={}
    for row in all_lines:
        key=row['speaker_id']+'/'+row['expression_e5']
        if key not in remote:
            remote[key]={name:{k:v for k,v in frame.items() if k!='src'}
                for name,frame in poses(row['speaker_id'],row['expression_e5']).items()}
    # Each approved frame is stored once per offline script, even when used by multiple lines.
    remote_images={}
    for record in remote.values():
        for shot in record.values():
            entry=catalog['portraits'][shot['id']]
            if shot['id'] not in remote_images:
                common=next((part['src'] for actor in agents.values() for pose in actor.values()
                    for part in pose.values() if part['id']==shot['id']),None)
                if common is None:
                    remote_images[shot['id']]=asset_url(entry['path'])
    widgets={}
    for identity,key,label,filename in widget_roles:
        record=catalog['companionUI'][filename]
        assert record['active']
        widgets.setdefault(identity,[]).append({'key':key,'name':label,'image':frame(record,identity+'/widget/'+key)})
    assets={
        'protagonists':{k:frame(v,k+'/base') for k,v in protagonists.items()},
        'agents':agents,'remote':remote,'remoteImages':remote_images,'widgets':widgets
    }
    data={'lines':all_lines,'supportLines':support_lines,'support':operator_support,'assets':assets}
    return literal('Reboot04FixtureArt',{k:asset_url(v) for k,v in art.items()})+literal('Reboot04FixtureFaces',faces)+literal('Reboot04BattleData',data)
write(dist/'js/reboot04-fixture.js',fixture_js(lambda path:'reboot04/'+path))

app = text(dist/'js/far-app.js').replace('n.textContent=text','n.textContent=g.Reboot04Display.roles(text)').replace(
    "(modal.querySelector('.menu-status')??status).textContent=text", "(modal.querySelector('.menu-status')??status).textContent=g.Reboot04Display.roles(text)").replace('akasha-adventure-v1-formal','akasha-adventure-v1-reboot04-dev').replace(
    'akasha-adventure-v1-stage03-test','akasha-adventure-v1-reboot04-dev-map').replace(
    "'akasha-far-light-monitor-motion'","'akasha-far-light-reboot04-dev-motion'")
# Use the existing menu shape with a new isolated development route.
app=replace_once(app, "if(rel)tools.append(btn(action('2단계 실험실',()=>{g.location.href=rel;})));",
    "tools.append(btn(action('전술 전투 검증',()=>navigate('battle04'))));")
app=replace_once(app, "app.replaceChildren();\n    app.classList.toggle('on-title',mode==='title');",
    "app.replaceChildren();\n    app.classList.toggle('on-title',mode==='title');\n"
    "    app.classList.toggle('on-reboot04-battle',mode==='battle04');\n"
    "    if(mode==='battle04'){\n"
    "      const profile=state??readSlot(get(key)).value;\n"
    "      const confirmed=profile?.history.some(step=>step.id==='@species_confirm');\n"
    "      const registration=profile?.ship?.protagonist??(confirmed?{speciesId:profile.draft.species,name:profile.draft.name}:null);\n"
    "      g.Reboot04UI.mount(app,()=>navigate('title'),{registration});return;\n"
    "    }")
app=replace_once(app,"tools.append(btn(action('전술 전투 검증',()=>navigate('battle04'))));",
    "tools.append(btn(action('전술 전투 검증',()=>{research=false;navigate('battle04')})),btn(action('연구 전투 · 04-I',()=>{research=true;navigate('battle04')})));")
app=replace_once(app,"let mode='title'","let research=false,mode='title'")
app=replace_once(app,"{registration});return;","{registration,research});return;")
write(dist/'js/reboot04-app.js',app)

# Scope the approved Louis AP exception to this candidate and keep the historical engine byte-for-byte.
engine=text(dist/'js/battle-next.js')
engine=replace_once(engine,"'modifyCard','hpLoss','generate','cleanse'","'modifyCard','hpLoss','generate','transformWater','cleanse'")
engine=replace_once(engine,'function runtime(session,rules) {','function runtime(session,rules,spend) {')
engine=replace_once(engine,"function charge() {check(--budget>=0,'한 명령의 효과 처리 한도를 넘었습니다.');}",
    "function charge() {\n      if(spend)spend(1);\n      else check(--budget>=0,'한 명령의 효과 처리 한도를 넘었습니다.');\n    }")
engine=replace_once(engine,'function step(rules,session,command) {','function step(rules,session,command,spend) {')
engine=replace_once(engine,'const run=runtime(next,rules);','const run=runtime(next,rules,spend);')

engine=replace_once(engine,'    function emit(at,context,unit,extra={}) {',
    "    function emit(at,context,unit,extra={}) {\n"
    "      if(rules.id==='far-light-reboot04-dev-v1'&&at==='heatChanged'&&Object.is(extra.amount,-0))"
    "extra={...extra,amount:0};")
engine=replace_once(engine,'number(unit.energy,0,unit.maxEnergy)',
    "number(unit.energy,0,rules.id==='far-light-reboot04-dev-v1'?safeMax:unit.maxEnergy)")
engine=replace_once(engine,
    'const limit=enemyRuntime&&amount>0?Math.max(prior,RPG.EnemyBattle.partyEnergy(unit)):unit.maxEnergy;',
    '''const louisGrant=rules.id==='far-light-reboot04-dev-v1'&&context.origin==='support:louis-active'&&amount>0;
      const limit=louisGrant?safeMax:enemyRuntime&&amount>0?Math.max(prior,RPG.EnemyBattle.partyEnergy(unit)):
        rules.id==='far-light-reboot04-dev-v1'?Math.max(prior,unit.maxEnergy):unit.maxEnergy;''')
engine=replace_once(engine,'session.log.length<=160',"(rules.id==='far-light-reboot04-dev-v1'||session.log.length<=160)")
engine=replace_once(engine,"if(modern&&first){","if(modern&&first&&rules.id!=='far-light-reboot04-dev-v1'){")
engine=replace_once(engine,'for(const unit of session.front)shuffle(session,unit.zones.draw);',"""for(const unit of session.front){
      const deck=unit.zones.draw;
      shuffle(session,deck);
      if(rules.id==='far-light-reboot04-dev-v1'){
        const normal=[],innate=[];
        for(const card of deck)(hasKeyword(cardFace(rules,card),'innate')?innate:normal).push(card);
        deck.splice(0,deck.length,...normal,...innate);
      }
    }""")
engine=replace_once(engine,'if(session.log.length>160)session.log.shift();',
    "if(rules.id!=='far-light-reboot04-dev-v1'&&session.log.length>160)session.log.shift();")
engine=integrate(engine,replace_once)
engine=replace_once(engine,"    validateHooks(session);","""    validateHooks(session);
    if(Object.hasOwn(session,'canonRelics'))check(rules.id==='far-light-reboot04-dev-v1'&&
      root.Reboot04Relics?.valid(session),'현행 유물 저장 정보가 올바르지 않습니다.');""")
engine=replace_once(engine,'relicRun,enemyOverrides={},enemyBalance','relicRun,canonGrants=[],enemyOverrides={},enemyBalance')
engine=replace_once(engine,'    if(rules.relics)session.relicState=',
    "    if(canonGrants.length&&rules.id==='far-light-reboot04-dev-v1')root.Reboot04Relics.init(session,canonGrants);\n"
    '    if(rules.relics)session.relicState=')
engine=replace_once(engine,'    const enemyRuntime=rules.enemyContent?RPG.EnemyBattle.create',"""    const canon=root.Reboot04Relics?.create(session,{alive,active:()=>active()&&!outcome(session),
      emit,charge,changeBlock,changeEnergy,putStatus,draw,Common,drain});
    const enemyRuntime=rules.enemyContent?RPG.EnemyBattle.create""")
engine=replace_once(engine,"      tick(session.enemies,'start');",
    "      canon?.enemyStart(cause('enemy-start',null));drain();if(!active())return;\n      tick(session.enemies,'start');")
engine=replace_once(engine,"      knot?.applied(unit,id,old,unit.statuses[id],{...context,parent:applicationEvent},appliedBonus);",
    "      knot?.applied(unit,id,old,unit.statuses[id],{...context,parent:applicationEvent},appliedBonus);\n"
    "      if(spec.polarity==='harmful')canon?.harmfulApplied(unit,{...context,parent:applicationEvent});")
engine=replace_once(engine,'      enemyRuntime?.opening();',"      canon?.snapshot();\n      enemyRuntime?.opening();")
engine=replace_once(engine,'      relics?.opening();drain();if(!active())return;',
    "      relics?.opening();drain();if(!active())return;\n      canon?.opening(cause('battle-start',null),drain);if(!active())return;")
engine=replace_once(engine,'      if(active())effects(action.effects,rear,context,true);',
    "      if(active())effects(action.effects,rear,context,true);\n      canon?.supportedBy(rear,context);drain();")
engine=replace_once(engine,"      const limit=louisGrant?safeMax:","""      const relicGrant=amount>0&&context.origin.startsWith('relic:fl_relic_')&&session.canonRelics;
      const limit=louisGrant||relicGrant?safeMax:""")
engine=replace_once(engine,"        changeEnergy(unit,maximum-unit.energy,context);drain();if(!active())return;",
    """        changeEnergy(unit,maximum-unit.energy,context);drain();if(!active())return;
        canon?.recoveredEnergy(unit,context);drain();if(!active())return;""")
engine=replace_once(engine,"      tick(front,'start');",
    "      canon?.startTurn(cause('party-start',null));drain();if(!active())return;\n      tick(front,'start');")
engine=replace_once(engine,"      for(const unit of [...front,...session.rear]){",
    "      canon?.afterBasicDraw(cause('party-start',null));if(!active())return;\n"
    "      for(const unit of [...front,...session.rear]){")
engine=replace_once(engine,"        emit('healed',context,unit,{amount:gain});",
    """        const parent=emit('healed',context,unit,{amount:gain});
        canon?.healed(unit,{...context,parent});""")
engine=replace_once(engine,"      const context=cause('card:'+card.definitionId,actor,target);",
    """      const context=cause('card:'+card.definitionId,actor,target);
      if(canon)context.directAttackCard=isAttack(face);""")
engine=replace_once(engine,"      if(modern){\n        if(maxOut)bump",
    "      let relicHitParent;\n      if(modern){\n        if(maxOut)bump")
engine=replace_once(engine,"        emit('attackHit',context,unit,{amount:total,",
    "        relicHitParent=emit('attackHit',context,unit,{amount:total,")
engine=replace_once(engine,"      const hpLost=loseHp(unit,hpDamage,context,'attack',true)??0;",
    """      const hpLost=loseHp(unit,hpDamage,context,'attack',true)??0;
      if(canon){
        const trigger={...context,parent:relicHitParent??context.parent};
        canon.hit(source,unit,hpLost,trigger);
        canon.trackCardHit(source,unit,total,hpLost,trigger);
        canon.fullBlock(source,unit,total,blocked,trigger);
        canon.absorbed(source,unit,blocked,trigger);
      }""")
engine=replace_once(engine,"      if(source?.side==='enemy'&&unit.row==='front')completeSpirit('pebbles',unit,context);",
    """      if(source?.side==='enemy'&&unit.row==='front'){
        if(session.operatorPassives&&!effect.pierce&&alive(unit)){
          const operator=session.rear.find(member=>member.characterId==='risha');
          const origin='passive:risha-guardian-advice';
          if(operator&&!session.log.some(event=>event.origin===origin&&event.target===unit.id)){
            const ward={...cause(origin,operator,unit),parent:context.parent};
            ward.parent=emit('counterChanged',ward,unit,{key:'guardianAdvice',amount:1});
            changeBlock(unit,Common.block(5,unit,false),ward);drain();
          }
        }
        completeSpirit('pebbles',unit,context);
      }""")
engine=replace_once(engine,"          relics?.completed(actor,isAttack(face),cost,momentumSpent,context);",
    """          relics?.completed(actor,isAttack(face),cost,momentumSpent,context);
          if(canon&&active()&&alive(actor))canon.completed(actor,!isAttack(face)&&
            !own(rules.cards,card.definitionId).tags?.includes('disruption'),isAttack(face),cost,context);""")
engine=replace_once(engine,"      relics?.moved(unit,to,{...context,parent});",
    "      relics?.moved(unit,to,{...context,parent});\n"
    "      if(to==='exhaust')contentExhausted(unit,instance,{...context,parent});")
engine=replace_once(engine,"          relics?.moved(actor,zone,{...context,parent});",
    "          relics?.moved(actor,zone,{...context,parent});\n"
    "          if(zone==='exhaust')contentExhausted(actor,card,{...context,parent});")
engine=replace_once(engine,"    function moveCard(unit,to,context,card,reason='effect') {","""    function contentExhausted(unit,card,context){
      if(rules.id!=='far-light-reboot04-dev-v1')return;
      if(active()&&alive(unit)&&unit.characterId==='sirius'&&unit.companion?.passive==='lossless'&&
        own(rules.cards,card.definitionId).tags?.includes('disruption')){
        changeBlock(unit,Common.block(2,unit,false),{...cause('passive:sirius-lossless',unit),parent:context.parent});
        drain();
      }
      canon?.exhausted(unit,context);
    }
    function moveCard(unit,to,context,card,reason='effect') {""")
engine=replace_once(engine,"          if(canon&&active()&&alive(actor))canon.completed","""          if(started&&active()&&alive(actor)&&actor.characterId==='sirius'&&
            actor.companion?.passive==='legacy'&&isAttack(face)&&face.cost>=2){
            draw(actor,1,{...cause('passive:sirius-legacy',actor),parent:context.parent});drain();
          }
          if(started&&active()&&alive(actor)&&actor.characterId==='rubelia'&&
            actor.companion?.passive==='freedom'&&zone==='exhaust'){
            changeBlock(actor,Common.block(1,actor,false),{...cause('passive:rubelia-freedom',actor),parent:context.parent});
            drain();
          }
          if(canon&&active()&&alive(actor))canon.completed""")
engine=replace_once(engine,"        const cleanup=session.front.flatMap",
    "        canon?.beforeHandCleanup(context(null));drain();if(!active())return;\n"
    "        const cleanup=session.front.flatMap")
engine=replace_once(engine,"    function play(actor,instance,targetId,discardCardId,reserveLuck=false,quantity) {\n      const card=actor.zones.hand.find(item=>item.id===instance);",
    """    function play(actor,instance,targetId,discardCardId,reserveLuck=false,quantity,automatic=null) {
      const pile=automatic?automatic.pile:actor.zones.hand;
      const card=pile.find(item=>item.id===instance&&!inFlight.has(item.id));""")
engine=replace_once(engine,"const costBeforeRelic=rules.tactics?", "const costBeforeRelic=automatic?0:rules.tactics?")
engine=replace_once(engine,"const cost=relics?RPG.BattleRelics.cost", "const cost=automatic?0:relics?RPG.BattleRelics.cost")
engine=replace_once(engine,"      if(canon)context.directAttackCard=isAttack(face);",
    """      if(automatic){context.parent=automatic.parent;context.automatic=true;}
      if(canon)context.directAttackCard=!automatic&&isAttack(face);""")
engine=replace_once(engine,"...(tactics?{actualCost:cost,originalCost:face.cost}:{})};",
    "...(tactics?{actualCost:cost,originalCost:face.cost}:{}),...(automatic?{automatic:true}:{})};")
engine=replace_once(engine,"      actor.zones.hand.splice(actor.zones.hand.indexOf(card),1);","      pile.splice(pile.indexOf(card),1);")
engine=replace_once(engine,"      tactics?.pay(actor,cost,face.cost);","      if(!automatic)tactics?.pay(actor,cost,face.cost);")
engine=replace_once(engine,"      if(started)effects(resolvedEffects,actor,branch,true);",
    """      if(started)effects(resolvedEffects,actor,branch,true);
      if(started&&face.autoDrawAttack&&active()&&alive(actor))autoAttack(actor,target,context);""")
engine=replace_once(engine,"    function canRepeat(face,actor,target){",
    """    function autoAttack(actor,preferred,context){
      const living=session.enemies.filter(alive);
      const target=alive(preferred)?preferred:living.length===1?living[0]:null;
      const candidates=actor.zones.draw.filter(card=>{
        if(inFlight.has(card.id))return false;
        const face=cardFace(rules,card);
        return isAttack(face)&&!face.unplayable&&['enemy','self','allEnemies'].includes(face.target)&&
          (face.target!=='enemy'||target)&&(!face.swords||face.swords==='deploy'||face.swords==='recall'&&
          actor.companion?.slots?.includes('deployed'))&&
          !face.effects.some(effect=>effect.type==='rewindCard')&&canRepeat(face,actor,face.target==='enemy'?target:null);
      });
      if(!candidates.length)return;
      const limit=0x100000000-0x100000000%candidates.length;
      do{charge();session.rng=(Math.imul(1664525,session.rng)+1013904223)>>>0;}while(session.rng>=limit);
      const chosen=candidates[session.rng%candidates.length];
      play(actor,chosen.id,target?.id,null,false,undefined,{pile:actor.zones.draw,parent:context.parent});
    }
    function canRepeat(face,actor,target){""")
engine=replace_once(engine,"      if(source?.side==='enemy'&&unit.row==='front'){\n        if(session.operatorPassives",
    """      if(source?.side==='enemy'&&unit.row==='front'){
        if(unit.characterId==='sirius'&&unit.companion?.passive==='debtor'&&
            source.statuses.burn?.stacks>0&&context.actionMeter&&!context.actionMeter.debtor){
          context.actionMeter.debtor=true;
          changeBlock(unit,Common.block(3,unit,false),{...cause('passive:sirius-debtor',unit),parent:context.parent});drain();
        }
        if(session.operatorPassives""")
engine=replace_once(engine,"      if(face.swords==='guard'||face.swords==='recall'){",
    "      if(face.intercept)check(actor.companion?.tenacity>=1,'끈기가 부족합니다.');\n"
    "      if(face.swords==='guard'||face.swords==='recall'){")
engine=replace_once(engine,"      if(started)effects(resolvedEffects,actor,branch,true);",
    """      if(started&&face.intercept){
        actor.companion.tenacity--;
        (actor.companion.intercept??={})[target.id]=session.turn;
        emit('counterChanged',context,actor,{key:'tenacity',amount:-1});
        emit('counterChanged',context,target,{key:'interception',amount:1});
      }
      if(started)effects(resolvedEffects,actor,branch,true);""")
engine=replace_once(engine,"      const source=unitById(session,context.source);\n      if(source?.side==='enemy'&&unit.row==='front'){",
    """      const source=unitById(session,context.source);
      if(source?.side==='enemy'&&unit.row==='front'){
        const bodyguard=session.front.find(member=>alive(member)&&member.characterId==='risha'&&
          member.companion?.intercept?.[unit.id]===session.turn);
        if(bodyguard){
          emit('counterChanged',{...cause('risha:intercept',bodyguard,unit),parent:context.parent},bodyguard,{key:'interception',amount:1});
          unit=bodyguard;
          context={...context,target:bodyguard.id};
        }""")
engine=replace_once(engine,"        if(context.rishaHit&&kind==='attack'&&unit.side==='enemy')context.rishaHit.hp+=damage;",
    """        if(kind==='attack'&&biology?.passive==='resolve'&&unit.hp>0&&unit.statuses.taunt&&context.actionMeter)
          context.actionMeter.rishaResolve=unit.id;
        if(context.rishaHit&&kind==='attack'&&unit.side==='enemy')context.rishaHit.hp+=damage;""")
engine=replace_once(engine,"      triggerStatus(actor,'bleed',{parent});",
    """      const guardian=unitById(session,context.actionMeter?.rishaResolve);
      if(alive(guardian)&&alive(actor))
        putStatus(actor,{key:'weak'},1,{...cause('passive:risha-resolve',guardian,actor),parent});
      triggerStatus(actor,'bleed',{parent});""")
engine=replace_once(engine,"        const swordMaster=session.front.find","""        for(const member of session.front){
          const protection=member.companion?.intercept;
          if(!protection)continue;
          delete protection[unit.id];
          if(member===unit||!Object.keys(protection).length)delete member.companion.intercept;
        }
        const swordMaster=session.front.find""")
engine=replace_once(engine,"      if(active()){session.turn++;partyStart();}","""      for(const member of session.front)if(member.companion?.intercept)delete member.companion.intercept;
      if(active()){session.turn++;partyStart();}""")
engine=replace_once(engine,"      session.result=result;","      for(const member of session.front)if(member.companion?.intercept)delete member.companion.intercept;\n      session.result=result;")
engine=replace_once(engine,"      if(started&&face.autoDrawAttack&&active()&&alive(actor))autoAttack(actor,target,context);",
    """      if(started&&face.luckGain&&active()&&alive(actor)){
        const before=actor.companion.luck;
        actor.companion.luck=Math.min(4,before+face.luckGain);
        if(actor.companion.luck!==before)emit('counterChanged',context,actor,{key:'luck',amount:actor.companion.luck-before});
      }
      if(started&&face.autoDrawAttack&&active()&&alive(actor))autoAttack(actor,target,context);""")
engine=replace_once(engine,"'spiritAssigned','spiritCompleted','spiritCancelled','swordSlot','slashRecorded',",
    "'spiritAssigned','spiritCompleted','spiritCancelled','swordSlot','slashRecorded','cardTransformed',")
engine=replace_once(engine,"    function draw(unit,amount,context,first=false) {",
    """    function draw(unit,amount,context,first=false) {
      if(unit.characterId==='baekha'&&unit.companion?.drawLockedTurn===session.turn)return;""")
engine=replace_once(engine,"        hand.push(card);\n        const parent=emit('cardDrawn'",
    """        hand.push(card);
        if(context.slashDraw&&card.definitionId==='frontline-baekha-slash')context.slashDraw.count++;
        const parent=emit('cardDrawn'""")
engine=replace_once(engine,"      session.phase='enemy';",
    """      for(const member of session.front)if(member.companion?.drawLockedTurn)delete member.companion.drawLockedTurn;
      session.phase='enemy';""")
engine=replace_once(engine,"        const swordMaster=session.front.find",
    """        if(unit.companion?.drawLockedTurn)delete unit.companion.drawLockedTurn;
        const swordMaster=session.front.find""")
engine=replace_once(engine,"      if(face.intercept)check(actor.companion?.tenacity>=1,'끈기가 부족합니다.');",
    """      if(face.intercept)check(actor.companion?.tenacity>=1,'끈기가 부족합니다.');
      if(face.replaySlashes)check(rules.frontline.reusableSlashes(actor).length,
        '재사용할 참이 없는 경우는 승인 경계 확인 중입니다.');""")
engine=replace_once(engine,"      if(started)effects(resolvedEffects,actor,branch,true);",
    """      if(face.drawIfExhausted&&session.log.some(event=>event.turn===session.turn&&event.at==='cardExhausted'&&event.target===actor.id))
        resolvedEffects.push({type:'draw',to:'self',amount:1});
      if(face.slashDrawBlock)branch.slashDraw={count:0};
      if(started)effects(resolvedEffects,actor,branch,true);
      if(started&&active()&&alive(actor)&&face.lockDraw){
        const extra=(branch.slashDraw?.count??0)*(face.slashDrawBlock??0);
        if(extra)changeBlock(actor,Common.block(extra,actor,true),branch);
        if(!actor.companion.drawLockedTurn){
          actor.companion.drawLockedTurn=session.turn;
          emit('counterChanged',context,actor,{key:'drawRestriction',amount:1});
        }
        drain();
      }
      if(started&&face.replaySlashes&&active()&&alive(actor)){
        const slashIds=rules.frontline.reusableSlashes(actor);
        for(const id of slashIds){
          if(!active()||!alive(actor)||!alive(target))break;
          const pile=actor.zones.exhaust;
          if(!pile.some(item=>item.id===id&&item.definitionId==='frontline-baekha-slash'&&item.ownerId===actor.id))continue;
          play(actor,id,target.id,null,false,undefined,{pile,parent:context.parent});
        }
      }""")
engine=replace_once(engine,"        case 'generate':if(modern)generate(unit,effect,amount,context);break;",
    """        case 'generate':if(modern)generate(unit,effect,amount,context);break;
        case 'transformWater':{
          const hand=unit.zones.hand;
          for(let i=0;i<hand.length;i++){
            const original=hand[i];
            if(!own(rules.cards,original.definitionId).tags?.includes('disruption'))continue;
            charge();
            const transformed=ownedCard(rules,{id:original.id,ownerId:unit.id,
              definitionId:'frontline-rubelia-circulating-water'});
            hand[i]={...transformed,temporary:{},generated:true};
            emit('cardTransformed',context,unit,{card:original.id,definition:transformed.definitionId,
              previousDefinition:original.definitionId,zone:'hand'});
          }
          break;
        }""")
engine=replace_once(engine,"          relics?.reshuffle(unit,draw.length,context);",
    "          relics?.reshuffle(unit,draw.length,context);\n          if(draw.length)canon?.reshuffled(unit,context);")
engine=replace_once(engine,"      session.result=result;",
    "      for(const member of session.front)if(member.companion?.drawLockedTurn)delete member.companion.drawLockedTurn;\n      session.result=result;")
engine=replace_once(engine,"      for(const unit of front){\n        if(!alive(unit))continue;\n        const context=cause('party-start',unit),before=unit.zones.hand.length;",
    """      if(canon?.clock(empathy)){drain();return;}
      finishPartyStart(empathy);
    }
    function finishPartyStart(empathy){
      const front=session.front.filter(alive),spiritKeeper=spiritOwner();
      for(const unit of front){
        if(!alive(unit))continue;
        const context=cause('party-start',unit),before=unit.zones.hand.length;""")
engine=replace_once(engine,"    return {chooseCharge,opening(){",
    """    return {chooseCharge,chooseRelic(option){
      const continuation=canon?.chooseClock(option);
      if(continuation)finishPartyStart(continuation.empathy);
    },opening(){""")
engine=replace_once(engine,"    const next=copy(session);\n    const actor=next.front.find",
    """    check(Boolean(session.relicChoice)===(command.type==='relicChoice'),'유물 필수 선택을 먼저 처리하세요.');
    const next=copy(session);
    const actor=next.front.find""")
engine=replace_once(engine,"      case 'companionCharge':check(rules.frontline,",
    "      case 'relicChoice':run.chooseRelic(command.option,command.selectedIds);break;\n      case 'companionCharge':check(rules.frontline,")
engine=replace_once(engine,"      if(canon)context.directAttackCard=!automatic&&isAttack(face);",
    "      if(canon){context.attackCard=isAttack(face);context.directAttackCard=!automatic&&context.attackCard;context.paidCost=cost;if(context.directAttackCard)context.attackTrace={hp:false,targets:new Map()};}")
engine=replace_once(engine,"emit('hpLost',context,unit,{amount:damage,damageType:kind});",
    "emit('hpLost',context,unit,{amount:damage,damageType:kind,...(context.attackCard&&context.fromCard&&kind==='attack'?{cardAttack:true}:{})});")
engine=replace_once(engine,"      const flat=(context.relicCard?.flat??0)+(modifiers?.flat??0)+structuralAnalysis;",
    "      const flat=(context.relicCard?.flat??0)+(modifiers?.flat??0)+structuralAnalysis+(canon?.followup(source,unit,amount,context)??0)+(canon?.tacticalStrike(source,unit,amount,context,effect)??0);")
engine=replace_once(engine,"        if(delta>0&&context.fromCard&&context.origin.startsWith('card:')){",
    "        if(delta>0)canon?.assisted(unit,context);\n        if(delta>0&&context.fromCard&&context.origin.startsWith('card:')){")
engine=replace_once(engine,"      if(spec.polarity==='harmful')canon?.harmfulApplied(unit,{...context,parent:applicationEvent});",
    """      if(spec.polarity==='harmful')canon?.harmfulApplied(unit,{...context,parent:applicationEvent});
      if(id==='protection'&&((duration??stacks)>(old?.duration??old?.stacks??0)))canon?.assisted(unit,context);""")
engine=replace_once(engine,"      const first=die(),second=reserve?die():0,score=Math.max(first,second);",
    "      const extra=canon?.luckBoost(actor,reserve,context);\n      const first=die(),second=reserve||extra?die():0,score=Math.max(first,second);")
engine=replace_once(engine,"      emit('luckRolled',context,actor,{outcome,first,second,luck:model.luck});",
    """      const parent=emit('luckRolled',context,actor,{outcome,first,second,luck:model.luck});
      if(outcome==='failure')canon?.failedLuck(actor,{...context,parent});""")
engine=replace_once(engine,"            !own(rules.cards,card.definitionId).tags?.includes('disruption'),isAttack(face),cost,context);",
    """            !own(rules.cards,card.definitionId).tags?.includes('disruption'),isAttack(face),cost,context,
            {definitionId:card.definitionId,powerId:own(rules.cards,card.definitionId).powerId,reserve:reserveLuck,
              luckOutcome,guard:face.swords==='guard',target});""")
engine=replace_once(engine,"          if(zone==='exhaust')contentExhausted(actor,card,{...context,parent});",
    """          if(zone==='exhaust'){
            contentExhausted(actor,card,{...context,parent});
            canon?.slashExhausted(actor,card,{...context,parent});
          }""")
engine=replace_once(engine,"    const knot=rules.knot?RPG.BattleKnot.create(session,{alive,active,emit,bump,unitById,putStatus,loseHp,expire,draw,definition,check,drain}):null;",
    """    const knot=rules.knot?RPG.BattleKnot.create(session,{alive,active,emit,bump,unitById,putStatus,loseHp,expire,draw,definition,check,drain,
      bindBonus:(unit,target,context)=>canon?.bindBonus(unit,target,context)??0}):null;""")
engine=replace_once(engine,"      emit,charge,changeBlock,changeEnergy,putStatus,draw,Common,drain});",
    """      emit,charge,changeBlock,changeEnergy,putStatus,draw,Common,drain,generate,
      powerOpening(unit,context){
        if(unit.powerId==='strength')changeResource(unit,'momentum',1,context,'opening');
        if(unit.powerId==='prism')changeAfterglow(unit,2,context,'opening');
        if(unit.powerId==='ember')heat.resource(unit,context,'opening',1);
      }});""")
engine=replace_once(engine,"      let duration=effect.duration??null;",
    "      let duration=id==='rubeliaSilence'?1:effect.duration??null;")
engine=replace_once(engine,"        else duration=id==='thorns'?1:null;",
    "        else duration=['thorns','rubeliaSilence'].includes(id)?1:null;")
engine=replace_once(engine,"    function completeSpirit(key,target,trigger){",
    """    function spiritInstalls(owner,kind){
      return (owner.companion.installs??[]).reduce((sum,id)=>{
        const card=owner.zones.exhaust.find(row=>row.id===id);
        if(!card)return sum;
        const face=cardFace(rules,card);
        return sum+(face.spiritInstall===kind?face.amount:0);
      },0);
    }
    function completeSpirit(key,target,trigger){""")
engine=replace_once(engine,"      if(spec.status)putStatus(target,{key:spec.status},spec.amount,context);",
    """      if(spec.status)putStatus(target,{key:spec.status},spec.amount,context);
      const reward=spiritInstalls(owner,'orderBlock');
      if(reward&&alive(owner)&&active())changeBlock(owner,Common.block(reward,owner,false),
        {...cause('install:rubelia-order-block',owner),parent:context.parent});""")
engine=replace_once(engine,"        for(const key of ['onyx','pebbles'])cancelSpirit(spiritKeeper,key,'next-turn',null);",
    "        if(!spiritInstalls(spiritKeeper,'keep'))for(const key of ['onyx','pebbles'])cancelSpirit(spiritKeeper,key,'next-turn',null);")
engine=replace_once(engine,"      if(face.slashDrawBlock)branch.slashDraw={count:0};",
    """      if(face.exhaustScale)resolvedEffects[0].amount+=face.exhaustScale*
        session.log.filter(event=>event.at==='cardExhausted'&&event.target===actor.id).length;
      if(face.slashDrawBlock)branch.slashDraw={count:0};""")
engine=replace_once(engine,"          if(started&&active()&&alive(actor)&&actor.characterId==='rubelia'&&\n            actor.companion?.passive==='freedom'&&zone==='exhaust'){\n            changeBlock(actor,Common.block(1,actor,false),{...cause('passive:rubelia-freedom',actor),parent:context.parent});\n            drain();\n          }",
    """          if(started&&active()&&alive(actor)&&actor.characterId==='rubelia'&&actor.companion&&zone==='exhaust'){
            if(actor.companion.passive==='freedom')
              changeBlock(actor,Common.block(1,actor,false),{...cause('passive:rubelia-freedom',actor),parent:context.parent});
            const block=spiritInstalls(actor,'exhaustBlock');
            if(block)changeBlock(actor,Common.block(block,actor,false),{...cause('install:rubelia-exhaust-block',actor),parent:context.parent});
            drain();
          }""")
engine=replace_once(engine,"        actor.zones[zone].push(card);\n        if(active()){",
    """        actor.zones[zone].push(card);
        if(started&&active()&&alive(actor)&&face.spiritInstall){
          (actor.companion.installs??=[]).push(card.id);
          emit('counterChanged',context,actor,{key:face.spiritInstall,amount:face.amount});drain();
        }
        if(active()){""")
engine=replace_once(engine,"      if(id==='protection'&&((duration??stacks)>(old?.duration??old?.stacks??0)))canon?.assisted(unit,context);",
    """      if(id==='protection'&&((duration??stacks)>(old?.duration??old?.stacks??0))){
        canon?.assisted(unit,context);
        canon?.receivedProtection(unit,{...context,parent:applicationEvent});
      }""")
engine=replace_once(engine,"        emit('cardGenerated',context,unit,{card:id,definition:card.definitionId,zone});",
    """        const generatedEvent=emit('cardGenerated',context,unit,{card:id,definition:card.definitionId,zone});
        canon?.generated(unit,instance,own(rules.cards,card.definitionId),effect,zone,{...context,parent:generatedEvent});""")
engine=replace_once(engine,"      canon?.exhausted(unit,context);",
    """      canon?.exhausted(unit,context);
      if(own(rules.cards,card.definitionId).tags?.includes('disruption'))canon?.disruptionExhausted(unit,context);""")
engine=replace_once(engine,"      const reward=spiritInstalls(owner,'orderBlock');",
    "      canon?.spiritCompleted(owner,context);\n      const reward=spiritInstalls(owner,'orderBlock');")
engine=replace_once(engine,"      for(const member of session.front)if(member.companion?.drawLockedTurn)delete member.companion.drawLockedTurn;\n      session.phase='enemy';",
    "      canon?.partyClosed();\n      for(const member of session.front)if(member.companion?.drawLockedTurn)delete member.companion.drawLockedTurn;\n      session.phase='enemy';")
engine=replace_once(engine,"        draw(unit,unit.drawCount,context,session.turn===1);",
    "        draw(unit,unit.drawCount+(canon?.drawExtra(unit)??0),context,session.turn===1);")
engine=replace_once(engine,"      const costBeforeRelic=automatic?0:rules.tactics?RPG.BattleTactics.payment(actor,session.turn,face.cost):face.cost;\n      const cost=automatic?0:relics?RPG.BattleRelics.cost(session,actor,face.cost,costBeforeRelic):costBeforeRelic;",
    """      const taxed=automatic?0:root.Reboot04Relics?.costBeforeTactics(session,actor,face.cost,card)??face.cost;
      const costBeforeRelic=automatic?0:rules.tactics?RPG.BattleTactics.payment(actor,session.turn,taxed):taxed;
      const priorCost=automatic?0:relics?RPG.BattleRelics.cost(session,actor,face.cost,costBeforeRelic):costBeforeRelic;
      const discount=automatic?null:root.Reboot04Relics?.discountPlan(session,actor,card,priorCost,face);
      const cost=discount?.cost??priorCost;
      const w03Eligible=!automatic&&root.Reboot04Relics?.w03Available(session,actor,face,cost);
      check(w03===undefined||w03Eligible&&['spend','skip'].includes(w03),'현재 제안된 방어도 선택이 아닙니다.');
      if(w03Eligible&&actor.block>=4)check(w03==='spend'||w03==='skip','방어도 소모 여부를 선택하세요.');
      if(w03==='spend')check(actor.block>=4,'일반 방어도가 부족합니다.');""")
engine=replace_once(engine,"      context.parent=emit('cardPlayed',context,target,detail);",
    "      context.parent=emit('cardPlayed',context,target,detail);\n      if(discount?.applied.length)canon?.payDiscount(actor,context,discount.applied);\n      if(w03Eligible)canon.commitW03(actor,face,cost,w03,context);")
engine=replace_once(engine,"reserve:reserveLuck,\n              luckOutcome,guard:face.swords==='guard',target}",
    "reserve:reserveLuck,version:card.version,luckOutcome,guard:face.swords==='guard',target,momentumSpent}")
engine=replace_once(engine,"      powerOpening(unit,context){",
    """      deployOpening(unit,context){swordSlot(unit,unit.companion.slots.indexOf(null),'deployed','deploy',context);},
      powerOpening(unit,context){""")
engine=replace_once(engine,"      for(const unit of front){if(!alive(unit))continue;\n        if(modern)wasteEnergy(unit);",
    """      for(const unit of session.front){
        if(unit.hp===0)for(const item of session.canonRelics?.items??[])
          if(item.owner===unit.id&&item.duePartyTurn===session.turn)delete item.duePartyTurn;
      }
      for(const unit of front){if(!alive(unit))continue;
        if(modern)wasteEnergy(unit);""")
engine=replace_once(engine,"      if(face.exhaustScale)resolvedEffects[0].amount+=face.exhaustScale*",
    """      if(started&&face.drawAfterHeal&&actor.companion.roundHeal>=face.drawAfterHeal)
        resolvedEffects.push({type:'draw',to:'self',amount:1});
      if(started&&face.vulnerableIfWeak&&target.statuses.weak)
        resolvedEffects.push({type:'status',to:'target',key:'vulnerable',amount:face.vulnerableIfWeak});
      if(started&&face.twoBlades&&actor.companion.slots.filter(slot=>slot==='deployed').length>=2)
        resolvedEffects.push({type:'status',to:face.twoBlades==='protection'?'self':'target',key:face.twoBlades,amount:1});
      if(started&&face.defaultScale){
        const candidates=['hand','draw','discard'].flatMap(zone=>actor.zones[zone]
          .filter(card=>own(rules.cards,card.definitionId)?.tags?.includes('disruption')).map(card=>({zone,card})));
        let count=0;
        for(const {zone,card} of candidates){
          if(!active()||!alive(actor))break;
          if(moveCard(actor,'exhaust',branch,card,'effect',zone))count++;
          drain();
        }
        resolvedEffects[0].amount+=count*face.defaultScale;
      }
      if(started&&face.disruptionDiscard){
        const displaced=actor.zones.discard.filter(card=>own(rules.cards,card.definitionId)?.tags?.includes('disruption'));
        let moved=0;
        for(const card of displaced){
          if(!active()||!alive(actor))break;
          if(moveCard(actor,'exhaust',branch,card,'effect','discard'))moved++;
          drain();
        }
        resolvedEffects[0].amount=moved;
      }
      if(started&&face.chargeTenacity){
        const used=Math.min(actor.companion.tenacity,face.chargeTenacity);
        actor.companion.tenacity-=used;
        resolvedEffects[0].amount+=used*2;
        if(used)emit('counterChanged',context,actor,{key:'tenacity',amount:-used});
      }
      if(face.perBlade)resolvedEffects[0].amount+=face.perBlade*actor.companion.slots.filter(slot=>slot==='deployed').length;
      if(face.exhaustScale)resolvedEffects[0].amount+=face.exhaustScale*""")
engine=replace_once(engine,"    function moveCard(unit,to,context,card,reason='effect') {",
    "    function moveCard(unit,to,context,card,reason='effect',from='hand') {")
engine=replace_once(engine,"      const hand=unit.zones.hand,index=card?hand.indexOf(card):0;\n      if(index<0||!hand.length)return;\n      const [instance]=hand.splice(index,1);",
    "      const pile=unit.zones[from],index=card?pile.indexOf(card):0;\n      if(index<0||!pile.length)return false;\n      const [instance]=pile.splice(index,1);")
engine=replace_once(engine,"      if(to==='exhaust')contentExhausted(unit,instance,{...context,parent});",
    "      if(to==='exhaust')contentExhausted(unit,instance,{...context,parent});\n      return true;")
engine=replace_once(engine,"    function play(actor,instance,targetId,discardCardId,reserveLuck=false,quantity,automatic=null) {",
    "    function play(actor,instance,targetId,discardCardId,reserveLuck=false,quantity,automatic=null,statusIds,w03) {")
engine=replace_once(engine,"      if(face.intercept)check(actor.companion?.tenacity>=1,'끈기가 부족합니다.');",
    """      if(face.chooseDispel){
        const eligible=rules.frontline.dispellable(target);
        check(eligible.length&&Array.isArray(statusIds)&&statusIds.length===Math.min(eligible.length,face.chooseDispel)&&
          new Set(statusIds).size===statusIds.length&&statusIds.every(id=>eligible.includes(id)),
          '해제할 상태를 정확한 수량으로 선택하세요.');
      }
      if(face.intercept)check(actor.companion?.tenacity>=1,'끈기가 부족합니다.');""")
engine=replace_once(engine,"      if(started)effects(resolvedEffects,actor,branch,true);",
    """      if(started)effects(resolvedEffects,actor,branch,true);
      if(started&&face.chooseDispel)for(const id of statusIds){
        if(!active()||!alive(actor)||!alive(target))break;
        charge();expire(target,id,branch,'dispel');drain();
      }""")
engine=replace_once(engine,"command.discardCardId,command.spendLuck,command.quantity);break;",
    "command.discardCardId,command.spendLuck,command.quantity,null,command.statusIds,command.w03);break;")
engine=replace_once(engine,"'slashRecorded','cardTransformed',","'slashRecorded','cardTransformed','cardMoved',")
engine=replace_once(engine,"      if(enemyRuntime){enemyRuntime.partyStart();drain();finish(cause('party-start',null));}",
    """      if(enemyRuntime){enemyRuntime.partyStart();drain();finish(cause('party-start',null));}
      if(active()&&(canon?.offer('q01')||canon?.offer('p13')))drain();""")
engine=replace_once(engine,"        const context=cause('party-start',unit),before=unit.zones.hand.length;",
    """        const context=cause('party-start',unit),before=unit.zones.hand.length;
        canon?.moveBookmark(unit,context);drain();if(!active())return;""")
engine=replace_once(engine,"      session.phase='enemy';",
    """      if(canon?.offer('p23')){drain();return;}
      enemyTurn();
    }
    function enemyTurn(){
      session.phase='enemy';""")
engine=replace_once(engine,"    return {chooseCharge,chooseRelic(option){",
    """    return {chooseCharge(actor,mode){
      check(['combat','support'].includes(mode),'현재 충전 선택을 확인하세요.');
      chooseCharge(actor,mode);
      if(active()&&(canon?.offer('q01')||canon?.offer('p13')))drain();
    },chooseRelic(option,selectedIds){
      if(session.relicChoice?.kind){
        const {kind,before,retained}=canon.chooseSimple(option,selectedIds);
        if(kind==='m03'){
          finishSide('party',new Set(retained),new Map(before.map(([id,states])=>[unitById(session,id),states])));
          finishPartyEnd();return;
        }
        if(kind==='p23'&&active())enemyTurn();
        else if(root.Reboot04Relics.openingKinds.includes(kind)&&active()){
          if(!canon.offerOpening()){session.phase='opening';finishOpening();}
          else drain();
        }else if(kind==='q01'&&active()&&canon.offer('p13'))drain();
        return;
      }""")
engine=replace_once(engine,"      powerOpening(unit,context){",
    """      discardCard(unit,id,context){
        return moveCard(unit,'discard',context,unit.zones.hand.find(card=>card.id===id),'effect');
      },
      powerOpening(unit,context){""")
engine=replace_once(engine,"      if(active()){session.turn++;partyStart();}",
    """      for(const item of session.canonRelics?.items??[])
        if(item.bookmark&&!session.front.some(unit=>unit.id===item.owner&&alive(unit)))delete item.bookmark;
      canon?.closeEnemy();
      if(active()){session.turn++;partyStart();}""")
engine=replace_once(engine,"{front,rear=[],enemies,leaderId,seed=1,hooks=[],relicRun,canonGrants=[],enemyOverrides={},enemyBalance}) {",
    "{front,rear=[],enemies,leaderId,seed=1,hooks=[],relicRun,canonGrants=[],enemyOverrides={},enemyBalance},openingSpend) {")
engine=replace_once(engine,"    runtime(session,rules).opening();","    runtime(session,rules,openingSpend).opening();")
engine=replace_once(engine,"      canon?.opening(cause('battle-start',null),drain);if(!active())return;",
    """      canon?.opening(cause('battle-start',null),drain);if(!active())return;
      if(canon?.offerOpening()){session.phase='party';drain();return;}
      finishOpening();
    },endTurn,play,support};
    function finishOpening(){""")
engine=replace_once(engine,"      partyStart();\n    },endTurn,play,support};","      partyStart();\n    }")
engine=replace_once(engine,"      discardCard(unit,id,context){","      expire,\n      discardCard(unit,id,context){")
engine=replace_once(engine,"        const cleanup=session.front.flatMap",
    """        const snapshot=[...before].map(([unit,statuses])=>[unit.id,statuses]);
        if(canon?.offer('m03',snapshot)){drain();return;}
      }
      finishSide(side,retained,before);
    }
    function finishSide(side,retained,before){
      if(!active())return;
      const ownEnd=side==='party'?session.front:session.enemies;
      const opposed=side==='party'?session.enemies:session.front;
      const eligible=(unit,id,born)=>alive(unit)&&own(unit.statuses,id)?.born===born;
      const context=unit=>cause(side+'-end',unit);
      if(side==='party'){
        const cleanup=session.front.flatMap""")
engine=replace_once(engine,"      const eligible=(unit,id,born)=>alive(unit)&&own(unit.statuses,id)?.born===born;\n      const context=unit=>cause(side+'-end',unit);\n      for(const unit of units){",
    "      const context=unit=>cause(side+'-end',unit);\n      for(const unit of units){")
engine=replace_once(engine,"        tick(session.front,'end');\n      }\n      if(!active())return;\n      if(knot){",
    """        tick(session.front,'end');
      }
      if(session.relicChoice?.kind==='m03')return;
      finishPartyEnd();
    }
    function finishPartyEnd(){
      if(!active())return;
      if(knot){""")
engine=replace_once(engine,"        changeEnergy(unit,maximum-unit.energy,context);",
    "        changeEnergy(unit,(canon?.energyBase(unit,maximum)??maximum)-unit.energy,context);")
engine=replace_once(engine,"      if(kind==='indirect')heat?.recordDamage(unit,damage,amount,context);",
    "      if(kind==='indirect'){heat?.recordDamage(unit,damage,amount,context);canon?.naturalBurn(unit,damage,context);}")
engine=replace_once(engine,"      if(spec.polarity==='harmful')canon?.harmfulApplied(unit,{...context,parent:applicationEvent});",
    "      if(id==='collapse'&&!old)canon?.collapseApplied(context.source,unit,{...context,parent:applicationEvent});\n      if(spec.polarity==='harmful')canon?.harmfulApplied(unit,{...context,parent:applicationEvent});")
engine=replace_once(engine,"          drain();if(enemyRuntime)finish(context);\n        }\n        if(active()&&alive(actor)&&context.cardKills?.size){",
    """          drain();if(enemyRuntime)finish(context);
          canon?.offerOnCompletion(actor,!isAttack(face)&&!own(rules.cards,card.definitionId).tags?.includes('disruption'),isAttack(face),cost,context);
          drain();
        }
        if(active()&&alive(actor)&&context.cardKills?.size){""")
engine=replace_once(engine,"      let stacks=Math.min(1000000,(old?.stacks??0)+amount);",
    "      const enhancement=canon?.enhanceStatus(unit,id,context)??0;\n      amount+=enhancement;\n      if(effect.duration!=null&&enhancement)effect={...effect,duration:effect.duration+enhancement};\n      let stacks=Math.min(1000000,(old?.stacks??0)+amount);")
engine=replace_once(engine,"      actor.energy-=cost;","      actor.energy-=cost;\n      if(canon)context.spentAll=cost>0&&actor.energy===0;")
engine=replace_once(engine,"      session.phase='party';\n      const front=session.front.filter(alive);",
    "      session.phase='party';\n      canon?.beginTurn();\n      const front=session.front.filter(alive);")
engine=replace_once(engine,"          changeBlock(unit,modern?Common.block(amount+efficient,unit,context.fromCard):Math.max(0,amount),context);",
    "          const beforeBlock=unit.block;\n          changeBlock(unit,modern?Common.block(amount+efficient,unit,context.fromCard):Math.max(0,amount),context);\n          if(unit.block>beforeBlock)canon?.cardProtection(unit,context);")
engine=replace_once(engine,"      if(spec.heal)heal(target,spec.heal,context);",
    "      canon?.spiritEffects(owner,target,key,context,false);\n      if(spec.heal)heal(target,spec.heal,context);")
engine=replace_once(engine,"      canon?.spiritCompleted(owner,context);",
    "      canon?.spiritEffects(owner,target,key,context,true);\n      canon?.spiritCompleted(owner,context);")
engine=replace_once(engine,"      canon?.closeEnemy();",
    "      canon?.closeEnemy();")
engine=replace_once(engine,"+(canon?.tacticalStrike(source,unit,amount,context,effect)??0);",
    "+(canon?.tacticalStrike(source,unit,amount,context,effect)??0)+(canon?.boltBonus(source,unit,amount,context,effect)??0);")
engine=replace_once(engine,"      expire,\n      discardCard(unit,id,context){",
    "      expire,heal,boltAttack,\n      discardCard(unit,id,context){")
engine=replace_once(engine,"      if(active()&&(canon?.offer('q01')||canon?.offer('p13')))drain();\n    }\n    function endTurn",
    """      for(const unit of session.front.filter(u=>u.characterId==='louis'&&u.companion&&alive(u))){
        if(session.turn>1&&!unit.companion.awaiting){
          const count=louisInstalled(unit,'full-sync').length;
          if(count)requestCharge(unit,cause('louis:party-start',unit),null,count);
        }
      }
      if(active()&&(canon?.offer('q01')||canon?.offer('p13')))drain();
    }
    function endTurn""")
engine=replace_once(engine,"        if(unit.characterId!=='louis'||!unit.companion||unit.companion.mode==='off')continue;\n        unit.companion.mode='off';",
    """        if(unit.characterId!=='louis'||!unit.companion)continue;
        const keep=unit.companion.keepTurn===session.turn;
        delete unit.companion.keepTurn;
        if(!alive(unit)||unit.companion.mode==='off')continue;
        const context=cause('louis:bolt-turn-end',unit);
        if(['combat','both'].includes(unit.companion.mode))for(const card of louisInstalled(unit,'bolt-play')){
          boltAttack(unit,cardFace(rules,card).endBolt,context);
          if(!active()||!alive(unit))break;
        }
        if(keep)continue;
        unit.companion.mode='off';""")
engine=replace_once(engine,"      canon?.partyClosed();",
    "      if(!active())return;\n      canon?.partyClosed();")
engine=replace_once(engine,"      if(rules.frontline&&session.operatorPassives)context.cardKills=new Map();",
    "      if(rules.frontline&&(session.operatorPassives||face.chargeOnKill))context.cardKills=new Map();")
engine=replace_once(engine,"        if(active()&&alive(actor)&&actor.companion&&face.charge){\n          actor.companion.awaiting=true;\n          emit('companionChargeRequested',context,actor,{definition:card.definitionId,request:'charge-'+actor.id});\n          drain();\n        }",
    """        if(active()&&alive(actor)&&face.keepCharge&&actor.companion.mode!=='off')actor.companion.keepTurn=session.turn;
        if(active()&&alive(actor)&&actor.companion&&(face.charge||face.chargeOnKill&&context.cardKills?.size))
          requestCharge(actor,context,card.definitionId,1,face.dualCharge);""")
engine=replace_once(engine,"    function chooseCharge(actor,mode) {",
    """    function louisInstalled(unit,key){
      const id='frontline-louis-'+key;
      return unit.zones.exhaust.filter(card=>card.definitionId===id&&session.log.some(e=>
        e.at==='cardExhausted'&&e.reason==='played'&&e.target===unit.id&&e.card===card.id));
    }
    function boltAttack(unit,amount,context){
      const foes=session.enemies.filter(alive);
      if(!foes.length||!alive(unit)||!active())return;
      const limit=0x100000000-0x100000000%foes.length;
      do{charge();session.rng=(Math.imul(1664525,session.rng)+1013904223)>>>0;}while(session.rng>=limit);
      const target=foes[session.rng%foes.length];
      hit(target,amount,{...context,source:unit.id,owner:unit.id,target:target.id},{type:'damage',bolt:true});
      drain();finish(context);
    }
    function requestCharge(unit,context,id,count=1,dual=false){
      const model=unit.companion;
      const auto=dual||louisInstalled(unit,'all-gears').length>0;
      const request=()=>emit('companionChargeRequested',context,unit,{...(id?{definition:id}:{}),request:'charge-'+unit.id});
      if(auto){
        for(let i=0;i<count&&active()&&alive(unit);i++){
          model.awaiting=true;request();chooseCharge(unit,'both');
        }
      }else{
        model.awaiting=true;
        if(count>1)model.chargeQueue=count-1;
        request();
      }
      drain();
    }
    function chooseCharge(actor,mode) {""")
engine=replace_once(engine,"      check(actor?.companion?.awaiting&&['combat','support'].includes(mode),'현재 충전 선택을 확인하세요.');\n      const off=actor.companion.mode==='off';",
    "      check(actor?.companion?.awaiting&&['combat','support','both'].includes(mode),'현재 충전 선택을 확인하세요.');\n      const prior=actor.companion.mode,off=prior==='off';")
engine=replace_once(engine,"      if(off&&actor.companion.passive==='harmony')draw(actor,1,context);\n      drain();",
    """      if(off&&actor.companion.passive==='harmony')draw(actor,1,context);
      canon?.chargeComplete(actor,prior,mode,context);
      const queued=actor.companion.chargeQueue;
      delete actor.companion.chargeQueue;
      if(queued&&active()&&alive(actor))requestCharge(actor,context,null,queued);
      drain();""")
engine=replace_once(engine,"      if(started)effects(resolvedEffects,actor,branch,true);",
    """      if(started&&face.debuffHits)resolvedEffects[0].hits+=['weak','vulnerable','exposed'].filter(id=>target.statuses[id]).length;
      if(started)effects(resolvedEffects,actor,branch,true);""")
engine=replace_once(engine,"        const reporter=context.fromCard&&context.origin.startsWith('card:')?\n          session.front.find(member=>alive(member)&&member.characterId==='borden'&&member.companion?.passive==='veteran'):null;",
    """        const reporter=unit.characterId==='borden'&&unit.companion&&alive(unit)&&
          (context.fromCard&&context.origin.startsWith('card:')||context.bordenCardDraw)?unit:null;
        if(reporter){
          for(const install of playedInstalls(reporter,'frontline-borden-trending')){
            const ledger=reporter.companion.trending??={};
            const count=(ledger[install.id]??0)+1;
            if(count===4){delete ledger[install.id];changeEnergy(reporter,1,{...cause('install:borden-trending',reporter),parent});}
            else ledger[install.id]=count;
          }
        }""")
engine=replace_once(engine,"        if(reporter&&++reporter.companion.draws===6){",
    "        if(reporter?.companion.passive==='veteran'&&++reporter.companion.draws===6){")
engine=replace_once(engine,"      if(outcome==='failure')canon?.failedLuck(actor,{...context,parent});",
    """      if(outcome==='failure')canon?.failedLuck(actor,{...context,parent});
      const installed=(name)=>playedInstalls(actor,'frontline-borden-'+name);
      if(outcome==='failure')for(const item of installed('haters')){
        const from={...cause('install:borden-haters',actor),parent};
        changeBlock(actor,Common.block(cardFace(rules,item).hateBlock,actor,false),from);
      }
      if(outcome==='jackpot'){
        for(const item of installed('algorithm'))
          draw(actor,1,{...cause('install:borden-algorithm',actor),parent,bordenCardDraw:true});
        if(reserve)for(const item of installed('conspiracy')){
          const prior=model.luck;
          model.luck=Math.min(4,model.luck+1);
          if(model.luck>prior)emit('counterChanged',{...cause('install:borden-conspiracy',actor),parent},actor,{key:'luck',amount:1});
        }
      }""")
engine=replace_once(engine,"      const id='frontline-louis-'+key;\n      return unit.zones.exhaust.filter(card=>",
    "      return playedInstalls(unit,'frontline-louis-'+key);\n    }\n    function playedInstalls(unit,id){\n      return unit.zones.exhaust.filter(card=>")
engine=replace_once(engine,"      const costBeforeRelic=automatic?0:rules.tactics?RPG.BattleTactics.payment(actor,session.turn,taxed):taxed;",
    "      const warmUp=automatic?0:rules.frontline?.warmUpDiscount(actor,face,taxed)??0;\n      const costBeforeRelic=automatic?0:rules.tactics?RPG.BattleTactics.payment(actor,session.turn,taxed-warmUp):taxed-warmUp;")
engine=replace_once(engine,"      if(!automatic)tactics?.pay(actor,cost,face.cost);",
    """      if(warmUp){
        if(--actor.companion.warmUp===0)delete actor.companion.warmUp;
        emit('tacticEffect',context,actor,{effect:'warm-up-payment',amount:1});
      }
      if(!automatic)tactics?.pay(actor,cost,face.cost);""")
engine=replace_once(engine,"      canon?.partyClosed();",
    """      canon?.partyClosed();
      for(const unit of session.front)if(unit.companion?.warmUp)delete unit.companion.warmUp;""")
engine=replace_once(engine,"      if(started&&face.disruptionDiscard){",
    """      if(started&&actor.characterId==='sirius'){
        const burn=target?.statuses.burn?.stacks??0;
        if(burn&&face.burnWeak)resolvedEffects.push({type:'status',to:'target',key:'weak',amount:1});
        if(burn&&face.burnBaseBonus)resolvedEffects[0].amount+=face.burnBaseBonus;
        if(face.burnScale)resolvedEffects[0].amount+=burn;
        if(face.burnDraw)resolvedEffects[0].amount=session.enemies.filter(u=>alive(u)&&u.statuses.burn?.stacks).length;
        if(burn>=5&&face.burnEnergy)resolvedEffects.push({type:'energy',to:'self',amount:1});
        if(face.disruptBurn){
          const cards=actor.zones.hand.filter(card=>own(rules.cards,card.definitionId)?.tags?.includes('disruption'));
          let moved=0;
          for(const card of cards){
            if(!alive(actor)||!active())break;
            if(moveCard(actor,'exhaust',branch,card))moved++;
            drain();
          }
          if(moved)resolvedEffects.push({type:'status',to:'target',key:'burn',amount:moved*face.disruptBurn});
        }
      }
      if(started&&face.disruptionDiscard){""")
engine=replace_once(engine,"        if(active()&&alive(actor)&&face.keepCharge",
    "        if(active()&&alive(actor)&&face.warmUp)actor.companion.warmUp=(actor.companion.warmUp??0)+1;\n        if(active()&&alive(actor)&&face.keepCharge")
engine=replace_once(engine,"      if(own(rules.cards,card.definitionId).tags?.includes('disruption'))canon?.disruptionExhausted(unit,context);",
    """      if(own(rules.cards,card.definitionId).tags?.includes('disruption')){
        canon?.disruptionExhausted(unit,context);
        if(unit.characterId==='sirius'&&unit.companion)for(const installed of playedInstalls(unit,'frontline-sirius-loss-capital')){
          const state=unit.companion.lossCarry??={};
          const count=(state[installed.id]??0)+1;
          if(count<3)state[installed.id]=count;
          else {delete state[installed.id];changeEnergy(unit,1,{...cause('install:sirius-loss-capital',unit),parent:context.parent});}
        }
      }""")
engine=replace_once(engine,"        if(context.slashDraw&&card.definitionId==='frontline-baekha-slash')context.slashDraw.count++;",
    """        if(unit.characterId==='sirius'&&unit.companion&&own(rules.cards,card.definitionId).tags?.includes('disruption'))
          for(const installed of playedInstalls(unit,'frontline-sirius-error-detect'))
            changeBlock(unit,Common.block(cardFace(rules,installed).ward,unit,false),{...cause('install:sirius-error-detect',unit),parent});
        if(context.slashDraw&&card.definitionId==='frontline-baekha-slash')context.slashDraw.count++;""")
engine=replace_once(engine,"        canon?.generated(unit,instance,own(rules.cards,card.definitionId),effect,zone,{...context,parent:generatedEvent});",
    """        if(unit.characterId==='sirius'&&unit.companion&&alive(unit)&&own(rules.cards,card.definitionId).tags?.includes('disruption'))
          for(const installed of playedInstalls(unit,'frontline-sirius-pass-loss'))
            effects([{type:'damage',to:'allEnemies',damageType:'indirect',amount:cardFace(rules,installed).damage}],unit,
              {...cause('install:sirius-pass-loss',unit),parent:generatedEvent},true);
        canon?.generated(unit,instance,own(rules.cards,card.definitionId),effect,zone,{...context,parent:generatedEvent});""")
engine=replace_once(engine,"      const hpLost=loseHp(unit,hpDamage,context,'attack',true)??0;",
    """      const burnedBefore=!!unit.statuses.burn?.stacks;
      const hpLost=loseHp(unit,hpDamage,context,'attack',true)??0;
      if(total>0&&burnedBefore&&unit.side==='enemy'&&source?.characterId==='sirius'&&source.companion&&alive(source)&&active())
        for(const installed of playedInstalls(source,'frontline-sirius-sirius-loan'))
          changeBlock(source,Common.block(cardFace(rules,installed).ward,source,false),
            {...cause('install:sirius-loan',source),parent:relicHitParent??context.parent});""")
engine=replace_once(engine,"        check(face.swords==='guard'?Number.isInteger(quantity)&&quantity>=1&&quantity<=available:available>0,",
    "        if(face.guardFixed)quantity=face.guardFixed;\n        check(face.swords==='guard'?Number.isInteger(quantity)&&quantity>=1&&quantity<=available:available>0,")
engine=replace_once(engine,"      if(started&&face.swords&&!face.deployAfter)swordAction(actor,target,face,quantity,context);",
    """      if(started&&face.swords&&!face.deployAfter){
        const rec=swordAction(actor,target,face,quantity,context);
        if(face.recallAll)resolvedEffects[0].hits=rec;
      }""")
engine=replace_once(engine,"      if(started&&active()&&alive(actor)&&face.swords==='recall'&&actor.companion.passive==='dance'&&\n        ++actor.companion.recalls===3){\n        actor.companion.recalls=0;\n        draw(actor,1,{...cause('passive:baekha-dance',actor),parent:context.parent});drain();\n      }",
    """      if(started&&active()&&alive(actor)&&face.redeploy)swordAction(actor,target,{swords:'deploy'},undefined,context);
      if(started&&active()&&alive(actor)&&context.swordRecalls){
        const count=context.swordRecalls;
        if(actor.companion.passive==='dance'){
          const total=actor.companion.recalls+count;
          actor.companion.recalls=total%3;
          if(total>=3)draw(actor,Math.floor(total/3),{...cause('passive:baekha-dance',actor),parent:context.parent});
        }
        for(const card of playedInstalls(actor,'frontline-baekha-circulation')){
          const state=actor.companion.recallCarry??={};
          const total=(state[card.id]??0)+count;
          state[card.id]=total%3;
          if(total>=3)changeEnergy(actor,Math.floor(total/3),{...cause('install:baekha-circulation',actor),parent:context.parent});
        }
        drain();
      }""")
engine=replace_once(engine,"      emit('swordSlot',context,target,{slot:index+1,reason});",
    """      const parent=emit('swordSlot',context,target,{slot:index+1,reason});
      if(reason==='deploy')for(const card of playedInstalls(owner,'frontline-baekha-jina-school'))
        randomStrike(owner,cardFace(rules,card).strike,{...cause('install:baekha-jina-school',owner),parent});
      if(reason==='recall')context.swordRecalls=(context.swordRecalls??0)+1;""")
engine=replace_once(engine,"        const index=slots.indexOf(null);\n        if(index!==-1)swordSlot(owner,index,'deployed','deploy',context);\n      }else if(face.swords==='recall'){\n        swordSlot(owner,slots.indexOf('deployed'),null,'recall',context);",
    """        for(let i=0;i<(face.deployMax??1)&&slots.includes(null)&&active()&&alive(owner);i++)
          swordSlot(owner,slots.indexOf(null),'deployed','deploy',context);
      }else if(face.swords==='recall'){
        const count=face.recallAll?slots.filter(slot=>slot==='deployed').length:1;
        for(let i=0;i<count;i++)swordSlot(owner,slots.indexOf('deployed'),null,'recall',context);
        return count;""")
engine=replace_once(engine,"    function boltAttack(unit,amount,context){",
    """    function boltAttack(unit,amount,context){
      randomStrike(unit,amount+(unit.companion?.passive==='mischief'&&['combat','both'].includes(unit.companion.mode)?1:0),context,true);
    }
    function randomStrike(unit,amount,context,bolt=false){""")
engine=replace_once(engine,"{type:'damage',bolt:true});\n      drain();finish(context);","{type:'damage',bolt});\n      drain();finish(context);")
engine=replace_once(engine,"      if(!unit.zones)return;\n      for(let i=0;i<amount;i++){\n        charge();",
    """      if(!unit.zones)return;
      if(effect.definitionId==='frontline-baekha-slash'&&context.fromCard&&context.source===unit.id&&context.origin.startsWith('card:'))
        amount+=playedInstalls(unit,'frontline-baekha-bright-sword').length;
      for(let i=0;i<amount;i++){
        if(!active())break;
        charge();""")
engine=replace_once(engine,"      for(const unit of session.front){\n        if(unit.characterId!=='louis'||!unit.companion)continue;",
    """      for(const unit of session.front.filter(u=>u.characterId==='baekha'&&u.companion&&alive(u))){
        const swords=unit.companion.slots.filter(slot=>slot==='deployed').length;
        if(swords)for(const card of playedInstalls(unit,'frontline-baekha-firm-form'))
          changeBlock(unit,Common.block(cardFace(rules,card).ward*swords,unit,false),cause('install:baekha-firm-form',unit));
      }
      for(const unit of session.front){
        if(unit.characterId!=='louis'||!unit.companion)continue;""")
engine=replace_once(engine,"'allAllies','allEnemies','allTargets'];","'allAllies','allEnemies','allTargets','otherAllies'];")
engine=replace_once(engine,"      return selector==='allAllies'?ally:opposition;",
    "      if(selector==='otherAllies')return ally.filter(u=>u!==anchor);\n      return selector==='allAllies'?ally:opposition;")
engine=replace_once(engine,"      const target=targetFor(actor,face.target,targetId);",
    "      const target=targetFor(actor,rules.frontline?.targetMode(actor,face)??face.target,targetId);")
engine=replace_once(engine,"costBeforeTactics(session,actor,face.cost,card)","costBeforeTactics(session,actor,face.cost,card,face)")
engine=replace_once(engine,"      if(face.intercept)check(actor.companion?.tenacity>=1,'끈기가 부족합니다.');",
    "      if(face.intercept||face.fixedTenacity)check(actor.companion?.tenacity>=(face.fixedTenacity??1),'끈기가 부족합니다.');")
engine=replace_once(engine,"        actor.companion.tenacity--;\n        (actor.companion.intercept??={})",
    "        spendLife(actor,1,context);\n        (actor.companion.intercept??={})")
engine=replace_once(engine,"        emit('counterChanged',context,actor,{key:'tenacity',amount:-1});\n        emit('counterChanged',context,target",
    "        emit('counterChanged',context,target")
engine=replace_once(engine,"        actor.companion.tenacity-=used;\n        resolvedEffects[0].amount+=used*2;\n        if(used)emit('counterChanged',context,actor,{key:'tenacity',amount:-used});",
    "        spendLife(actor,used,context);\n        resolvedEffects[0].amount+=used*2;")
engine=replace_once(engine,"          model.tenacity-=used;\n          heal(actor,used,branch);",
    "          spendLife(actor,used,context);\n          heal(actor,used,branch);")
engine=replace_once(engine,"      if(started)effects(resolvedEffects,actor,branch,true);",
    """      if(started&&actor.characterId==='risha'){
        const model=actor.companion,missing=actor.maxHp-actor.hp;
        if(face.fixedTenacity)spendLife(actor,face.fixedTenacity,context);
        if(face.shieldRecall&&session.log.some(e=>e.at==='cardPlayed'&&e.turn===session.turn&&e.owner===actor.id&&e.definition==='frontline-risha-rainbow-shield'))
          resolvedEffects[0].amount+=face.shieldRecall;
        if(face.lowHpRegen&&actor.hp*2<=actor.maxHp)resolvedEffects[1].amount+=face.lowHpRegen;
        if(face.roundHealDamage)resolvedEffects[0].amount+=model.roundHeal;
        if(face.previousHealAll&&model.previousHeal>=face.previousHealAll)resolvedEffects[0].to='otherAllies';
        if(face.previousHealWeak&&model.previousHeal>=face.previousHealWeak)resolvedEffects.push({type:'status',to:'allEnemies',key:'weak',amount:1});
        if(face.roundHealHit&&model.roundHeal>=face.roundHealHit)resolvedEffects[0].hits++;
        if(face.previousHealDivisor){
          const amount=Math.floor(model.previousHeal/face.previousHealDivisor);
          if(amount)resolvedEffects[0].amount=amount;else resolvedEffects.length=0;
        }
        if(face.recoverTenacity){
          const spent=Math.min(face.recoverTenacity,model.tenacity,Math.ceil(missing/2));
          spendLife(actor,spent,context);
          if(spent)resolvedEffects.push({type:'heal',to:'self',amount:spent*2});
        }
        if(face.regenTenacity){
          const spent=2*Math.floor(Math.min(face.regenTenacity,model.tenacity)/2);
          spendLife(actor,spent,context);
          if(spent)resolvedEffects.push({type:'status',to:'self',key:'regeneration',amount:spent/2});
        }
        if(face.overlife){
          model.overlife=(model.overlife??0)+face.overlife;
          actor.maxHp+=face.overlife;
          session.stats.units[actor.id].maxHp=actor.maxHp;
          emit('counterChanged',context,actor,{key:'maxHp',amount:face.overlife});
          resolvedEffects.push({type:'heal',to:'self',amount:face.overlife});
        }
        if(face.healMissing)resolvedEffects.unshift({type:'heal',to:'self',amount:fraction(missing,face.healMissing,10000)});
      }
      if(started)effects(resolvedEffects,actor,branch,true);""")
engine=replace_once(engine,"          unit.companion.roundHeal+=gain;unit.companion.totalHeal+=gain;",
    """          unit.companion.roundHeal+=gain;unit.companion.totalHeal+=gain;
""")
engine=replace_once(engine,"          canon?.offerOnCompletion(actor,",
    """          if(active()&&alive(actor)&&context.tenacitySpent){
            rishaInstallConsumption(actor,context.tenacitySpent,context);
            drain();canon?.rishaConsumed(actor,context.tenacitySpent,context);drain();
          }
          canon?.offerOnCompletion(actor,""")
engine=replace_once(engine,"        canon?.receivedProtection(unit,{...context,parent:applicationEvent});",
    "        canon?.receivedProtection(unit,{...context,parent:applicationEvent});\n        canon?.rishaProtection(unit,{...context,parent:applicationEvent});")
engine=replace_once(engine,"        unit.companion.tenacity=0;unit.companion.carry=0;",
    """        unit.companion.tenacity=0;unit.companion.carry=0;
        if(unit.companion.overlife){
          unit.maxHp-=unit.companion.overlife;
          unit.hp=Math.min(unit.hp,unit.maxHp);
          session.stats.units[unit.id].maxHp=unit.maxHp;
          delete unit.companion.overlife;
        }""")
engine=replace_once(engine,"    function heal(unit,amount,context){",
    """    function spendLife(unit,amount,context){
      if(!amount)return;
      unit.companion.tenacity-=amount;
      context.tenacitySpent=(context.tenacitySpent??0)+amount;
      emit('counterChanged',context,unit,{key:'tenacity',amount:-amount});
    }
    function advanceLifeCounter(unit,id,amount,threshold){
      const state=unit.companion.lifeCounters??={};
      const sum=(state[id]??0)+amount;
      if(sum%threshold)state[id]=sum%threshold;else delete state[id];
      return Math.floor(sum/threshold);
    }
    function rishaInstallConsumption(unit,amount,context){
      for(const card of playedInstalls(unit,'frontline-risha-things-to-protect')){
        const count=advanceLifeCounter(unit,card.id,amount,5);
        for(let i=0;i<count&&active();i++)
          effects([{type:'status',to:'otherAllies',key:'protection',amount:1}],unit,
            {...cause('install:risha-things-to-protect',unit),parent:context.parent,rishaProtection:true},true);
      }
      for(const card of playedInstalls(unit,'frontline-risha-neural-implant')){
        const count=advanceLifeCounter(unit,card.id,amount,5);
        if(count)changeEnergy(unit,count,{...cause('install:risha-neural-implant',unit),parent:context.parent});
      }
    }
    function heal(unit,amount,context){""")
engine=replace_once(engine,"      const action=rear?.actions.find(item=>item.id===actionId);",
    "      const configured=rear?.actions.find(item=>item.id===actionId);\n      const actionState=configured&&rear.actionState[configured.id];\n      const available=root.Reboot04Relics?.borrowAvailable(session,rear?.id);\n      const pool=available?root.Reboot04Battle.borrowPool(session):[];\n      const borrowed=pool.length>0;\n      check(!borrowed||targetId==null,'추첨 지원은 대상 확정을 따로 받지 않습니다.');\n      check(!borrowed||actionState&&actionState.availableTurn<=session.turn,'후방 지원 행동 사용 제한에 도달했습니다.');\n      const selected=borrowed?pool[rollIndex(pool.length)]:null;\n      const chosen=selected&&(selected.action.target==='allAllies'?null:selected.targets[rollIndex(selected.targets.length)]);\n      const action=selected?.action??configured;")
engine=replace_once(engine,"      const state=rear.actionState[actionId];\n      check(state.uses<(action.limit??Infinity)&&state.availableTurn<=session.turn",
    "      const state=actionState;\n      check((borrowed||state.uses<(configured.limit??Infinity))&&state.availableTurn<=session.turn")
engine=replace_once(engine,"      const target=targetFor(rear,action.target,targetId);",
    "      const target=targetFor(rear,action.target,selected?chosen:targetId);")
engine=replace_once(engine,"      const exempt=relics?.support(rear,action,context)??false;",
    "      const exempt=borrowed||(relics?.support(rear,action,context)??false);")
engine=replace_once(engine,"      state.availableTurn=session.turn+(action.cooldown??0)+1;",
    "      state.availableTurn=session.turn+(configured.cooldown??0)+1;")
engine=replace_once(engine,"      context.parent=emit('supportUsed',context,target,relics?{action:action.id,uses:state.uses,exempt}:{});",
    """      context.parent=emit('supportUsed',context,target,borrowed?
        {action:action.id,uses:state.uses,exempt:true,borrowedFrom:selected.characterId}:
        relics?{action:action.id,uses:state.uses,exempt}:{});
      if(available)canon?.useBorrow(rear,context,selected);""")
engine=replace_once(engine,"      if(active())effects(action.effects,rear,context,true);\n      canon?.supportedBy(rear,context);drain();",
    """      if(active())effects(action.effects,rear,context,true);
      if(action.id==='baekha-active'&&alive(target)&&active()){
        const cards=['hand','draw','discard'].flatMap(zone=>target.zones[zone]
          .filter(card=>own(rules.cards,card.definitionId)?.tags?.includes('disruption')).map(card=>({zone,card})));
        for(const {zone,card} of cards){
          if(!alive(target)||!active())break;
          moveCard(target,'exhaust',context,card,'support',zone);
          drain();
        }
      }
      canon?.supportedBy(rear,context);drain();""")
engine=replace_once(engine,"    function support(rear,actionId,targetId) {",
    """    function rollIndex(count){
      const limit=0x100000000-0x100000000%count;
      do {charge();session.rng=(Math.imul(1664525,session.rng)+1013904223)>>>0;}while(session.rng>=limit);
      return Math.floor(session.rng/(limit/count));
    }
    function support(rear,actionId,targetId) {""")
engine=replace_once(engine,"        canon?.healed(unit,{...context,parent});",
    """        if(unit.characterId==='risha'&&unit.companion&&active())for(const card of playedInstalls(unit,'frontline-risha-rise-strength')){
          const count=advanceLifeCounter(unit,card.id,gain,cardFace(rules,card).recoverAt);
          if(count)putStatus(unit,{key:'strength'},count,{...cause('install:risha-rise-strength',unit),parent});
        }
        canon?.healed(unit,{...context,parent});""")
engine=replace_once(engine,"trigger.actionMeter.spiritCounter={owner:owner.id,amount:spec.counter,parent:context.parent};",
    "trigger.actionMeter.spiritCounter={owner:owner.id,target:target.id,amount:spec.counter,parent:context.parent};")
engine=replace_once(engine,"      canon?.spiritEffects(owner,target,key,context,true);",
    "      if(!(spec.counter&&trigger.actionMeter))canon?.spiritEffects(owner,target,key,context,true);")
engine=replace_once(engine,"        loseHp(actor,counter.amount,{...cause('spirit:pebbles-counter',owner,actor),parent},'indirect',true);\n        drain();",
    """        loseHp(actor,counter.amount,{...cause('spirit:pebbles-counter',owner,actor),parent},'indirect',true);
        drain();
        const recipient=unitById(session,counter.target);
        canon?.spiritEffects(owner,recipient,'pebbles',{...cause('spirit:pebbles',owner,recipient),parent},true);
        drain();""")

# Anchor the Sirius reaction to the draw that actually produced the disruption.
draw_event="        const parent=emit('cardDrawn',context,unit,{card:card.id,definition:card.definitionId});\n"
engine=replace_once(engine,draw_event,'')
engine=replace_once(engine,"        hand.push(card);\n        if(unit.characterId==='sirius'",
                    "        hand.push(card);\n"+draw_event+"        if(unit.characterId==='sirius'")
engine=replace_once(engine,"        if(active()&&alive(actor)&&context.cardKills?.size){",
                    "        if(active()&&!outcome(session)&&alive(actor)&&session.operatorPassives&&context.cardKills?.size){")
engine=replace_once(engine,"      session.phase='ended';\n      for(const unit of session.front)if(unit.characterId==='risha'",
                    "      session.phase='ended';\n"
                    "      if(rules.id==='far-light-reboot04-dev-v1'){\n"
                    "        for(const unit of session.rear)for(const state of Object.values(unit.actionState))state.availableTurn=session.turn;\n"
                    "      }\n"
                    "      for(const unit of session.front)if(unit.characterId==='risha'")
# Preserve the target that qualified for the enemy's base damage before interception.
engine=replace_once(engine,"          unit=bodyguard;\n          context={...context,target:bodyguard.id};",
                    "          context={...context,beforeInterception:unit.id,target:bodyguard.id};\n          unit=bodyguard;")
engine=replace_once(engine,"          for(let i=0;i<hits;i++){\n            charge();\n            apply(effect,target,context);",
                    "          for(let i=0;i<hits;i++){\n"
                    "            if(context.enemyAction&&effect.type==='generate'&&!alive(target))break;\n"
                    "            charge();\n            apply(effect,target,context);")
engine=replace_once(engine,"      if(involved&&total>0&&unit.side==='enemy')involved.hits.set(unit.id,involved.hits.get(unit.id)??0);",
                    "      if(involved&&unit.side==='enemy'){\n"
                    "        involved.attackTargets.add(unit.id);\n"
                    "        if(total>0)involved.hits.set(unit.id,involved.hits.get(unit.id)??0);\n"
                    "      }")
from en11_patch import engine as apply_en11
engine=apply_en11(engine)
write(dist/'js/reboot04-engine.js',engine)
tactics_source=text(dist/'js/battle-tactics.js')
tactics_source=replace_once(tactics_source,"state&&!state.completed?","state&&!(state.directCompleted??state.completed)?")
tactics_source=replace_once(tactics_source,"    const cards=unit.zones.exhaust;",
    "    if(s.directCompleted!==undefined&&(!safe(s.directCompleted)||s.directCompleted>s.completed))return false;\n"
    "    const cards=unit.zones.exhaust;")
tactics_source=replace_once(tactics_source,"      state.completed=0;","      state.completed=0;delete state.directCompleted;")
tactics_source=replace_once(tactics_source,"      state.completed++;",
    """      if(context.automatic)state.directCompleted??=state.completed;
      else if(state.directCompleted!==undefined)state.directCompleted++;
      state.completed++;""")
tactics_source=replace_once(tactics_source,"      if(!cost){\n        state.zero++;","      if(!cost&&!context.automatic){\n        state.zero++;")
tactics_source=replace_once(tactics_source,"bump(unit,'discountSaved',original-cost);",
    "bump(unit,'discountSaved',Math.max(0,original-cost));")
write(dist/'js/reboot04-tactics.js',tactics_source)
page = text(dist/'far-light.html')
page = replace_once(page,'js/battle-next.js','js/reboot04-engine.js')
page = replace_once(page,'js/battle-tactics.js','js/reboot04-tactics.js')
page = replace_once(page,'<script src="js/battle-common.js"></script>','<script src="js/reboot04-display.js"></script>\n  <script src="js/battle-common.js"></script>')
page = replace_once(page,'<body>','<body data-far-dev="yes">')
page = replace_once(page,'<link rel="stylesheet" href="far-light.css">',
    '<link rel="stylesheet" href="far-light.css">\n  <link rel="stylesheet" href="reboot04-fonts.css">\n  <link rel="stylesheet" href="reboot04.css">')
page = replace_once(page,'<script src="js/far-app.js"></script>','\n  '.join('<script src="js/'+name+'.js"></script>' for name in
    ('relic-data','en11-data','enemy-data','enemy-battle','reboot04-transaction','reboot04-rules','reboot04-relic-data','reboot04-relics','reboot04-frontline','reboot04-battle','reboot04-fixture','reboot04-presentation','reboot04-codex','reboot04-effects','en11-portraits','reboot04-ui','reboot04-app'))
    .replace('<script src="js/relic-data.js"></script>\n  ',''))
page = replace_once(page, 'width=device-width,initial-scale=1', 'width=device-width,initial-scale=1,viewport-fit=cover')
page=replace_once(page,'</head>','<link rel="stylesheet" href="integration.css">\n</head>')
write(dist/'reboot04.html',page)

def stylesheet(match):
    path = match[1]
    css = text(dist/path)
    if path=='far-light.css':
        # The historical app and font remain byte-preserved; the new copy uses the official families.
        css, n = re.subn(r'@font-face\s*\{\s*font-family:\s*"Pretendard Variable";[^}]*\}\s*', '', css, count=1)
        assert n==1
    if path=='reboot04-fonts.css':
        def embed(font):
            file=font[1]
            return 'url("'+data_uri('font/ttf',checked(input_dir/file,proof['fonts'][file]))+'")'
        css = re.sub(r'url\("reboot04/(fonts/[^"]+)"\)',embed,css)
    return '<style>\n'+css+'\n</style>'
offline = re.sub(r'<link rel="stylesheet" href="([^"]+)">',stylesheet,page)
legacy_html=text(root/'FAR_LIGHT_REBOOT_03_2_MONITOR_V12_DEVELOPMENT.html')
legacy_content=re.search(r'\n(globalThis.FarLightContent=.*?;)\n',legacy_html)
assert legacy_content is not None
def inline(match):
    path=match[1]
    if path=='js/far-content.js':
        output=legacy_content[1]
    elif path=='js/reboot04-fixture.js':
        output=fixture_js(lambda path:data_uri('image/png',checked(input_dir/path,image_hashes[path])))
    elif path=='js/reboot04-relic-data.js':
        output=relic_js(embed=True)
    else:
        output=text(dist/path)
    return '<script>\n'+output.replace('</script','<\\/script')+'\n</script>'
offline = re.sub(r'<script src="([^"]+)"></script>',inline,offline)
images={'en11/'+p.name:data_uri('image/png',p.read_bytes()) for p in sorted((dist/'en11').glob('*.png'))}
assert len(images)==322
offline=replace_once(offline,'</head>','<script>globalThis.R04Textures='+json.dumps(images)+'</script></head>')
license_blocks=[]
for path,h in proof['fonts'].items():
    if path.endswith('.txt'):
        content=checked(input_dir/path,h).decode('utf-8').replace('</script','<\\/script')
        license_blocks.append('<script type="text/plain" data-font-license="'+path+'">\n'+content+'\n</script>')
offline=replace_once(offline,'</body>','\n'.join(license_blocks)+'\n</body>')
assert 'src="js/' not in offline and 'href="far-light.css"' not in offline and len(license_blocks)==4
args.offline.parent.mkdir(parents=True,exist_ok=True)
write(args.offline,offline)
print(f'Web: {dist/"reboot04.html"} | Offline: {args.offline} ({args.offline.stat().st_size} bytes)')

