"""Verify the approved G3 package and the G4 static cross-reference tables."""
from collections import Counter
from hashlib import sha256
import json
import re
import sys

sys.dont_write_bytecode = True
from kb_index import ROOT
from kb_relic_assets import csv_rows, git, require

BASE = 'e18cd20609bac4eebc51025a870e05a5971a44de'
FINAL = '07_approvals/REBOOT_04_G_G3_FINAL_INTEGRATION_APPROVED_V01.md'
DECISION = '07_approvals/REBOOT_04_G_G3_D01_LEGACY_DISCOVERY_APPROVED_V01.md'
SPEC = '08_roadmap/REBOOT_04_G_G3_RELIC_INTEGRATION_DRAFT_V01.md'
REQUEST = '08_roadmap/REBOOT_04_G_G4_CODEX_PREANALYSIS_REQUEST_V01.md'
HISTORY = '09_development/history/reboot04_g3_closeout/'
REPORTS = '09_development/returns/reboot04_g4/'
ATTACHMENT_SHA256 = 'f8874eb971101875da32e6086b2cc3ca668402e67ca5f70e0af2357a53f1642e'
SOURCES = (
    FINAL, DECISION, SPEC, REQUEST, HISTORY + 'CHECKPOINT.md', HISTORY + 'SHA256SUMS.txt',
    HISTORY + 'CHECKPOINT_FINAL_APPROVED.md', HISTORY + 'SHA256SUMS_FINAL_APPROVED.txt',
)
FILES = {
    'formation': REPORTS + 'G4_FORMATION_SUPPORT_MAPPING_V01.csv',
    'abilities': REPORTS + 'G4_OPERATOR_ABILITY_MAPPING_V01.csv',
    'relic_interactions': REPORTS + 'G4_SUPPORT_RELIC_INTERACTIONS_V01.csv',
    'communication': REPORTS + 'G4_COMMUNICATION_MAPPING_V01.csv',
    'communication_events': REPORTS + 'G4_COMMUNICATION_EVENT_MAPPING_V01.csv',
    'portrait_handoff': REPORTS + 'G4_PORTRAIT_AND_PRESENTATION_HANDOFF_V01.csv',
    'open_items': REPORTS + 'G4_CONFLICTS_AND_OPEN_ITEMS_V01.csv',
    'technical_review': REPORTS + 'G4_TECHNICAL_REVIEW_V01.md',
    'planning_handoff': REPORTS + 'G4_CHATGPT_HANDOFF_V01.md',
    'evidence': REPORTS + 'G4_STATIC_EVIDENCE_V01.json',
}
OP = '02_characters/approved_operator/'
EX = '05_scenarios/approved/operator_expressions/'
DIALOGUE = OP + 'OPERATOR_DIALOGUE_APPROVED.json'
LEGACY_DIALOGUE = EX + 'OPERATOR_DIALOGUE_WITH_EXPRESSIONS.json'
ADOPTED_DIALOGUE = EX + 'OPERATOR_DIALOGUE_WITH_EXPRESSIONS_E5_APPROVED_V01.json'


def read(path):
    return (ROOT / path).read_bytes()


def audit_g3_approval():
    inputs = {path.rsplit('/', 1)[-1]: path for path in SOURCES}
    for filename, count in [('SHA256SUMS.txt', 4), ('SHA256SUMS_FINAL_APPROVED.txt', 7)]:
        sums = dict(tuple(line.split())[::-1] for line in read(HISTORY + filename).decode().splitlines())
        require(len(sums) == count, f'G3 source checksum count: {filename}')
        for name, expected in sums.items():
            require(sha256(read(inputs[name])).hexdigest() == expected, f'G3 preserved source: {name}')

    final = read(FINAL).decode()
    decision = read(DECISION).decode()
    spec = read(SPEC).decode()
    require('> G3 최종 통합 명세를 승인하고 G3 기획을 마감한다.' in final and 'G3-D01: B' in decision,
            'G3 direct approval text')
    require(re.findall(r'^\| (G3-PLAN-\d{2}) \|', spec, re.M) == [f'G3-PLAN-{i:02d}' for i in range(1, 9)]
            and '모두 NOT_RUN' in final, 'G3 adopted test plan')
    refs = {}
    for path in (FINAL, DECISION, SPEC, REQUEST):
        pairs = re.findall(r'`([^\r\n`]+\.(?:md|json|csv))`[^\r\n]*?`([a-f0-9]{40})`', read(path).decode())
        for target, oid in pairs:
            if target.startswith(('02_', '05_', '06_', '07_', '08_', '09_', '10_')) or target in (
                    'ACTIVE_SOURCE_REGISTRY.json', 'CLAUSE_OVERLAYS.md'):
                require(target not in refs or refs[target] == oid, f'G3 duplicate conflicting reference: {target}')
                refs[target] = oid
    require(len(refs) == 35, 'G3/G4 approved references count')
    for path, oid in refs.items():
        require(git('rev-parse', f'{BASE}:{path}').decode().strip() == oid, f'G3/G4 approved reference: {path}')
    require(git('show', '-s', '--format=%P', BASE).decode().split() == [
        'd9d1313c86af671647d7223519c9e24e83a56a43', '3c3f71af20af1d5c5db62cee7c0c3d248414b136'],
        'G3 approved PR #8 merge parents')
    return dict(status='PASS', decision='G3-D01:B', historical_merge=BASE, source_members=len(inputs),
                approved_references=len(refs), adopted_plans=8, planned_tests='NOT_RUN')


def flatten_dialogue(path):
    lines = [row for actor in json.loads(read(path))['characters'] for row in actor['lines']]
    by_id = {row['id']: row for row in lines}
    require(len(lines) == len(by_id) == 294, f'G4 dialogue size: {path}')
    return by_id


def audit_g4():
    a, b, c = map(flatten_dialogue, (DIALOGUE, LEGACY_DIALOGUE, ADOPTED_DIALOGUE))
    data = {key: csv_rows(read(FILES[key])) for key in (
        'formation', 'abilities', 'relic_interactions', 'communication', 'communication_events', 'portrait_handoff')}
    dialogue = data['communication']
    require(len(dialogue) == 294 and {r['id'] for r in dialogue} == set(a) == set(b) == set(c),
            'G4 communication ID coverage')
    changed = Counter()
    for row in dialogue:
        key = row['id']
        original, prior, current = a[key], b[key], c[key]
        require(original == {k: v for k, v in prior.items() if k != 'expression'}
                == {k: v for k, v in current.items() if k != 'expression'}, f'G4 immutable dialogue: {key}')
        require(row['text_sha256'] == sha256(original['text'].encode()).hexdigest()
                and row['condition'] == original.get('condition', '')
                and (row['condition_present'] == 'true') == ('condition' in original)
                and row['expression_legacy'] == prior['expression']
                and row['expression_e5'] == current['expression'], f'G4 dialogue mapping: {key}')
        changed[row['speaker_id']] += prior['expression'] != current['expression']
    require(changed == {'louis': 18, 'rubelia': 2, 'borden': 6, 'sirius': 3, 'risha': 2, 'baekha': 5},
            'G4 expression approval delta')
    portraits = data['portrait_handoff']
    require(len(portraits) == len({row['frame_id'] for row in portraits}) == 126
            and Counter(row['e5_state'] for row in portraits) == {'ACTIVE_APPROVED': 124, 'PRESERVED_COMPATIBILITY': 2}
            and sum(row['frame'] == 'Single' and row['blink'] == 'false' for row in portraits) == 6,
            'G4 portrait variants')
    permitted = {(r['character_id'], r['expression']) for r in portraits
                 if r['e5_state'] == 'ACTIVE_APPROVED' and r['expression'] not in ('pained', 'wound')}
    require(all((r['speaker_id'], r['expression_e5']) in permitted for r in dialogue),
            'G4 dialogue expression eligibility')
    matches = [row for row in portraits if row['independently_matching_git_png']]
    require(len(matches) == 42 and all(sha256(read(row['independently_matching_git_png'])).hexdigest() == row['e5_expected_sha256']
                for row in matches), 'G4 portrait hashes')
    abilities = data['abilities']
    require(len(abilities) == len({row['lookup_key'] for row in abilities}) == 12
            and Counter(row['kind'] for row in abilities) == {'active': 6, 'passive': 6}
            and all(not row['engine_id'] for row in abilities), 'G4 support abilities')
    require(len(data['formation']) == len({r['key'] for r in data['formation']}) == 17, 'G4 formation keys')
    ranks = [int(r['priority']) for r in data['communication_events'] if r['priority']]
    require(ranks == list(range(1, 20)), 'G4 communication priorities')
    g3_relics = csv_rows(read('09_development/returns/reboot04_g3/G3_RELIC_MAPPING_V01.csv'))
    interaction = {r['code']: r for r in data['relic_interactions']}
    require(len(data['relic_interactions']) == len(interaction) == 109
            and {r['code'] for r in g3_relics} == set(interaction), 'G4 relic interaction coverage')
    require(all(interaction[r['code']]['g3_effect_ids'] == r['effect_id'] for r in g3_relics)
            and sum(len(r['g3_effect_ids'].split('; ')) for r in interaction.values()) == 145, 'G4 effect links')
    require(all(row['runtime_status'] == 'NOT_RUN' for rows in data.values() for row in rows), 'G4 runtime evidence scope')
    return dict(status='PASS', formation_rows=len(data['formation']), abilities=len(abilities), dialogue=len(dialogue),
                dialogue_conditions=sum(r['condition_present'] == 'true' for r in dialogue),
                expression_changes=sum(changed.values()), expression_unchanged=len(dialogue) - sum(changed.values()),
                event_priorities=len(ranks), relics=len(interaction), relic_effect_links=145,
                e5_frames=len(portraits), matched_e5_original_hashes=len(matches),
                remaining_e5_original_bytes=len(portraits) - len(matches), runtime_status='NOT_RUN')


if __name__ == '__main__':
    print(json.dumps(dict(g3_approval=audit_g3_approval(), g4_analysis=audit_g4()), ensure_ascii=False, indent=2))
