"""Build the separate REBOOT 04 web entry point and single-file development build."""
from pathlib import Path
import argparse
import base64
import hashlib
import json
import re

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

proof = json.loads((input_dir/'ASSET_INTEGRITY.json').read_bytes())
catalog = json.loads(checked(input_dir/'catalog.json',proof['catalog_sha256']))
index = text(dist/'js/reboot04-battle.js')
fixture = re.findall(r"(common_[a-z_]+):'[A-Z]+'",index.split('const fixtureCards')[0])
selection=json.loads((input_dir/'selection-verified.json').read_bytes())['contracts']
assert set(fixture)==set(selection) and len(fixture)==len(set(fixture))
art = {}
faces = {}
for card in fixture:
    match=[(key,row) for key,row in catalog['cards'].items() if row['legacy'][1]==card and row['scope']=='공용']
    if len(match)!=1:
        raise ValueError(f'Ambiguous fixture identity: {card}')
    key,row = match[0]
    art[card]=catalog['cardArt'][key]['path']
    faces[card]={variant:{'effect':face['approved_effective_display_text'] or face['original_effect'],
        'baseCost':face['original_cost'],'type':face['card_type'],'flags':face['original_flags'],
        **selection[card][variant]} for variant,face in row['faces'].items()}
louis_lines=[row for row in catalog['communications'] if row['speaker_id']=='louis' and row['trigger'] in {'support_used','support_exhausted'} and not row['condition']]
louis_support=[row for row in catalog['support'] if row['owner_id']=='louis']
portrait_keys={row['expression_e5'] for row in louis_lines}|{'neutral'}
portraits={expr:catalog['portraits']['louis/'+expr+'/Closed']['path'] for expr in sorted(portrait_keys)}
def fixture_js(asset_url):
    data={'lines':louis_lines,'support':louis_support,'portraits':{k:asset_url(v) for k,v in portraits.items()}}
    return literal('Reboot04FixtureArt',{k:asset_url(v) for k,v in art.items()})+literal('Reboot04FixtureFaces',faces)+literal('Reboot04BattleData',data)
write(dist/'js/reboot04-fixture.js',fixture_js(lambda path:'reboot04/'+path))

app = text(dist/'js/far-app.js').replace('akasha-adventure-v1-formal','akasha-adventure-v1-reboot04-dev').replace(
    'akasha-adventure-v1-stage03-test','akasha-adventure-v1-reboot04-dev-map').replace(
    "'akasha-far-light-monitor-motion'","'akasha-far-light-reboot04-dev-motion'")
# Use the existing menu shape with a new isolated development route.
app=replace_once(app, "if(rel)tools.append(btn(action('2단계 실험실',()=>{g.location.href=rel;})));",
    "tools.append(btn(action('전술 전투 검증',()=>navigate('battle04'))));")
app=replace_once(app, "app.replaceChildren();\n    app.classList.toggle('on-title',mode==='title');",
    "app.replaceChildren();\n    app.classList.toggle('on-title',mode==='title');\n"
    "    app.classList.toggle('on-reboot04-battle',mode==='battle04');\n"
    "    if(mode==='battle04'){g.Reboot04UI.mount(app,()=>navigate('title'));return;}")
write(dist/'js/reboot04-app.js',app)

# Scope the approved Louis AP exception to this candidate and keep the historical engine byte-for-byte.
engine=text(dist/'js/battle-next.js')
engine=replace_once(engine,'number(unit.energy,0,unit.maxEnergy)',
    "number(unit.energy,0,rules.id==='far-light-reboot04-dev-v1'?safeMax:unit.maxEnergy)")
engine=replace_once(engine,
    'const limit=enemyRuntime&&amount>0?Math.max(prior,RPG.EnemyBattle.partyEnergy(unit)):unit.maxEnergy;',
    '''const louisGrant=rules.id==='far-light-reboot04-dev-v1'&&context.origin==='support:louis-active'&&amount>0;
      const limit=louisGrant?safeMax:enemyRuntime&&amount>0?Math.max(prior,RPG.EnemyBattle.partyEnergy(unit)):
        rules.id==='far-light-reboot04-dev-v1'?Math.max(prior,unit.maxEnergy):unit.maxEnergy;''')
engine=replace_once(engine,'session.log.length<=160',"(rules.id==='far-light-reboot04-dev-v1'||session.log.length<=160)")
engine=replace_once(engine,'if(session.log.length>160)session.log.shift();',
    "if(rules.id!=='far-light-reboot04-dev-v1'&&session.log.length>160)session.log.shift();")
write(dist/'js/reboot04-engine.js',engine)
page = text(dist/'far-light.html')
page = replace_once(page,'js/battle-next.js','js/reboot04-engine.js')
page = replace_once(page,'<body>','<body data-far-dev="yes">')
page = replace_once(page,'<link rel="stylesheet" href="far-light.css">',
    '<link rel="stylesheet" href="far-light.css">\n  <link rel="stylesheet" href="reboot04-fonts.css">\n  <link rel="stylesheet" href="reboot04.css">')
page = replace_once(page,'<script src="js/far-app.js"></script>','\n  '.join('<script src="js/'+name+'.js"></script>' for name in
    ('relic-data','enemy-data','enemy-battle','reboot04-transaction','reboot04-rules','reboot04-battle','reboot04-fixture','reboot04-ui','reboot04-app'))
    .replace('<script src="js/relic-data.js"></script>\n  ',''))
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
        output=fixture_js(lambda path:data_uri('image/png',checked(input_dir/path,proof['original_images'][path])))
    else:
        output=text(dist/path)
    return '<script>\n'+output.replace('</script','<\\/script')+'\n</script>'
offline = re.sub(r'<script src="([^"]+)"></script>',inline,offline)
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
