"""Rebuild the implemented input contract from the pinned G5 approval mapping."""
from pathlib import Path
import argparse
import csv
import hashlib
import json
import re

parser=argparse.ArgumentParser()
parser.add_argument('--kb',type=Path,required=True)
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]
approved=args.kb/'09_development/returns/reboot04_g5/G5_CARD_SELECTION_MAPPING_V01.csv'
raw=approved.read_bytes()
with approved.open(encoding='utf-8-sig',newline='') as f:
    records=list(csv.DictReader(f))
src=(root/'dist/js/reboot04-battle.js').read_text(encoding='utf-8').split('const fixtureCards')[0]
modes=dict(re.findall(r"(common_[a-z_]+):'([A-Z]+)'",src))
contracts={}
for item in records:
    key=item['engine_id']
    if item['scope']!='공용' or key not in modes:
        continue
    mode='AUTO' if item['flow']=='NONE' else 'CARD' if item['flow']=='CARD' else item['target']
    if mode!=modes[key]:
        raise ValueError((key,item['display_variant'],mode,modes[key]))
    pair=contracts.setdefault(key,{})
    if item['display_variant'] in pair:
        raise ValueError(f'Duplicate approved input row: {key}')
    pair[item['display_variant']]={k:item[k] for k in ('source','original_target_field','flow','use_boundary','approved_cost_boundary')}
assert len(contracts)==len(modes) and all(set(v)=={'base','upgraded'} for v in contracts.values())
target=root/'dist/reboot04/selection-verified.json'
target.write_text(json.dumps({'source_sha256':hashlib.sha256(raw).hexdigest(),'contracts':contracts},
    ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8',newline='\n')
print(f'{len(contracts)} definitions, {sum(map(len,contracts.values()))} variants, G5 mode verified')
