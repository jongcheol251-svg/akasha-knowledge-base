
"""Stage byte-for-byte REBOOT 04 inputs from the verified project and KB."""
from pathlib import Path
import argparse
import csv
import hashlib
import json
import os
import shutil

parser = argparse.ArgumentParser()
parser.add_argument('--kb', type=Path, required=True)
parser.add_argument('--project', type=Path, required=True)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
kb = args.kb.resolve()
project = args.project.resolve()
dist = root / 'dist'
destination = dist / 'reboot04'
destination.mkdir(parents=True, exist_ok=True)

def digest(data):
    return hashlib.sha256(data).hexdigest()

def table(stage, name):
    p = kb / f'09_development/returns/reboot04_g{stage}/{name}_V01.csv'
    with p.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))

def put(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)

def write_json(path, value):
    put(path, (json.dumps(value, ensure_ascii=False, separators=(',', ':')) + '\n').encode())

def copy_checked(source, relative, expected):
    content = source.read_bytes()
    if digest(content) != expected:
        raise ValueError(f'Original hash differs: {source}')
    put(destination / relative, content)
    return expected

def locate(label):
    if label.startswith('USERPROFILE/'):
        return Path(os.environ['USERPROFILE']) / label.removeprefix('USERPROFILE/')
    if label.startswith('PROJECT/'):
        return project / label.removeprefix('PROJECT/')
    return kb / label

fonts_root = project / 'outputs/REBOOT_04_OFFICIAL_FONT_SOURCES_G8'
receipt = kb / '09_development/returns/reboot04_g8/G7_KB_REGISTRATION_VALIDATION_V01.json'
font_rows = json.loads(receipt.read_bytes())['font_acquisition']['files']
source_receipt = fonts_root / 'SOURCE_VERIFICATION.json'
if json.loads(source_receipt.read_bytes()) != font_rows:
    raise ValueError('Local font receipt differs from the pinned KB record')
font_manifest = {}
css = []
for spec in font_rows:
    family = spec['family_key']
    name = spec['filename']
    font = spec['font']
    axes = font['axes']
    weights = '200 900' if 'wght' in axes else str(font['weight'])
    fontpath = f'fonts/{family}/{name}'
    licensepath = f'fonts/{family}/{spec["license_filename"]}'
    font_manifest[fontpath] = copy_checked(fonts_root / family / name, fontpath, spec['sha256'])
    font_manifest[licensepath] = copy_checked(fonts_root / family / spec['license_filename'], licensepath, spec['license_sha256'])
    css.append(f'@font-face {{ font-family: "{font["family"]}"; src: url("reboot04/{fontpath}") format("truetype"); '
               f'font-style: normal; font-weight: {weights}; font-display: swap; }}')
put(dist / 'reboot04-fonts.css', ('\n'.join(css) + '\n').encode())
put(destination / 'fonts/SOURCE_VERIFICATION.json', source_receipt.read_bytes())

data = {}
asset_hashes = {}
for label, table_name, key, source, count, is_active in [
    ('cardArt', 'G6_CARD_ASSET_MAPPING', 'definition_key', 'actual_source_path', 299, lambda row: True),
    ('relicArt', 'G6_RELIC_ASSET_MAPPING', 'code', 'repository_path', 109, lambda row: True),
    ('portraits', 'G6_PORTRAIT_FRAME_MAPPING', 'frame_id', 'actual_source_path', 126,
     lambda row: 'PRESERV' not in row['approval_status'].upper() and 'NON_ACTIVE' not in row['approval_status'].upper() and 'INACTIVE' not in row['approval_status'].upper()),
    ('companionUI', 'G6_COMPANION_UI_ASSET_MAPPING', 'filename', 'actual_source_path', 7, lambda row: True),
]:
    records = table(6, table_name)
    if len(records) != count:
        raise ValueError(f'{table_name} count drift')
    data[label] = {}
    for row in records:
        expected = row['expected_sha256']
        active = is_active(row)
        path = f'assets/{label if active else "preserved"}/{expected}.png'
        asset_hashes[path] = copy_checked(locate(row[source]), path, expected)
        data[label][row[key]] = {'path': path, 'active': active, 'sha256': expected}

card_rows = table(2, 'G2_CARD_VARIANT_MAPPING')
catalog = {}
for row in card_rows:
    key = f'{row["scope"]}/{row["owner"]}/{row["lookup_key"]}'
    item = catalog.setdefault(key, {'name': row['approved_name'], 'owner': row['owner'], 'scope': row['scope'],
        'artKey': row['art_key'], 'legacy': [row['ruleset_id'], row['engine_id']], 'faces': {}})
    if row['variant'] in item['faces']:
        raise ValueError(f'Card variant duplicate: {key}')
    item['faces'][row['variant']] = {field: row[field] for field in ('original_cost', 'original_effect', 'original_flags',
        'approved_effective_display_text', 'effect_source', 'effective_overlay_source', 'card_type')}
assert (len(catalog),sum(len(row['faces']) for row in catalog.values())) == (299,584)
data['cards'] = catalog
for label, phase, name, expected in [
    ('passives',2,'G2_PASSIVE_MAPPING',24),('starters',3,'G2_STARTER_ELIGIBILITY_MAPPING',45),
    ('relics',3,'G3_RELIC_MAPPING',109),('relicEffects',3,'G3_RELIC_EFFECT_MAPPING',145),
    ('support',4,'G4_OPERATOR_ABILITY_MAPPING',12),('formation',4,'G4_FORMATION_SUPPORT_MAPPING',17),
    ('communications',4,'G4_COMMUNICATION_MAPPING',294),('communicationEvents',4,'G4_COMMUNICATION_EVENT_MAPPING',23),
]:
    rows=table(phase,name)
    assert len(rows)==expected,(label,len(rows))
    data[label]=rows
communication_path = kb/'02_characters/approved_operator/OPERATOR_DIALOGUE_APPROVED.json'
communication_bytes = communication_path.read_bytes()
dialogue = {row['id']:row for person in json.loads(communication_bytes)['characters'] for row in person['lines']}
assert len(dialogue)==294
for row in data['communications']:
    assert digest(dialogue[row['id']]['text'].encode())==row['text_sha256']
    row['text']=dialogue[row['id']]['text']
put(destination/'sources/OPERATOR_DIALOGUE_APPROVED.json',communication_bytes)
write_json(destination/'catalog.json',data)
write_json(destination/'ASSET_INTEGRITY.json',{'fonts':font_manifest,'original_images':asset_hashes,'collections':{
    label:len(data[label]) for label in data
},'catalog_sha256':digest((destination/'catalog.json').read_bytes()),'dialogue_original_sha256':digest(communication_bytes)})
print('Font originals:',len(font_rows),'licenses:',len({r['license_sha256'] for r in font_rows}),
    'image references:',sum(len(data[k]) for k in ('cardArt','relicArt','portraits','companionUI')),
    'distinct staged image files:',len(asset_hashes))
