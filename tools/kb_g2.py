"""Check the G2 adoption and the inventories produced by G3 static analysis."""
from collections import Counter
from hashlib import sha256
import json
import re
import sys

sys.dont_write_bytecode = True
from kb_index import ROOT
from kb_relic_assets import approved_rows, csv_rows, git, require

BASE = 'd9d1313c86af671647d7223519c9e24e83a56a43'
DECISIONS = '07_approvals/REBOOT_04_G_G2_D01_D02_APPROVED_V01.md'
FINAL = '07_approvals/REBOOT_04_G_G2_FINAL_INTEGRATION_APPROVED_V01.md'
SPEC = '08_roadmap/REBOOT_04_G_G2_CARD_PASSIVE_INTEGRATION_DRAFT_V01.md'
REQUEST = '08_roadmap/REBOOT_04_G_G3_CODEX_PREANALYSIS_REQUEST_V01.md'
HISTORY = '09_development/history/reboot04_g2_closeout/'
REPORTS = '09_development/returns/reboot04_g3/'
RETURNS = '09_development/returns/reboot04_g2/'
FILES = {
    'starter_eligibility': REPORTS + 'G2_STARTER_ELIGIBILITY_MAPPING_V01.csv',
    'relic_mapping': REPORTS + 'G3_RELIC_MAPPING_V01.csv',
    'effect_mapping': REPORTS + 'G3_RELIC_EFFECT_MAPPING_V01.csv',
    'asset_validation': REPORTS + 'G3_RELIC_ASSET_VALIDATION_V01.json',
    'legacy_inventory': REPORTS + 'G3_LEGACY_RELIC_ID_INVENTORY_V01.csv',
    'conflicts': REPORTS + 'G3_RELIC_CONFLICTS_AND_OPEN_ITEMS_V01.csv',
    'planning_handoff': REPORTS + 'G3_CHATGPT_HANDOFF_V01.md',
    'technical_review': REPORTS + 'G3_TECHNICAL_REVIEW_V01.md',
}
ATTACHMENT_SHA256 = '952183a70cc12431b6b39ac0af7fb744f225ccb9b5b1a79a8480f2e022c16cb0'


def read(path):
    return (ROOT / path).read_bytes()


def audit_g2():
    sums = dict(tuple(line.split())[::-1] for line in read(HISTORY + 'SHA256SUMS.txt').decode().splitlines())
    require(len(sums) == 3, 'G2 source checksum list')
    for path in (DECISIONS, SPEC, REQUEST):
        require(sha256(read(path)).hexdigest() == sums.get(path.split('/')[-1]), f'G2 source hash: {path}')
    approval = read(FINAL).decode()
    require('G2 최종 통합 명세와 G2-D01/D02를 총감독이 최종 승인했다.' in approval
            and sums[SPEC.split('/')[-1]] in approval
            and sums[DECISIONS.split('/')[-1]] in approval, 'G2 adoption provenance')
    require(re.findall(r'^D0([12]): A$', read(DECISIONS).decode().replace('\r\n', '\n'), re.M)
            == ['1', '2'], 'G2-D01/D02 direct text')
    spec = read(SPEC).decode().replace('\r\n', '\n')
    plans = re.findall(r'^\| (G2-T\d{2}) \|', spec, re.M)
    require(plans == [f'G2-T{i:02d}' for i in range(1, 11)] and '전부 NOT_RUN' in spec,
            'G2 adopted test plans')
    refs = []
    for path in (SPEC, REQUEST):
        refs.extend(re.findall(r'^\| ([^|]+?) \| ([a-f0-9]{40}) \|', read(path).decode(), re.M))
    require(len(refs) == len({p for p, _ in refs}) == 18, 'G2 and G3 input reference count')
    for path, oid in refs:
        require(git('rev-parse', f'{BASE}:{path}').decode().strip() == oid, f'Approved reference: {path}')
    cards = csv_rows(read(RETURNS + 'G2_CARD_VARIANT_MAPPING_V01.csv'))
    passives = csv_rows(read(RETURNS + 'G2_PASSIVE_MAPPING_V01.csv'))
    collisions = csv_rows(read(RETURNS + 'G2_LEGACY_ID_COLLISIONS_V01.csv'))
    base_cards = [r for r in cards if r['variant'] == 'base']
    require(len(cards) == 584 and len({r['art_key'] for r in base_cards}) == 299
            and len({(r['ruleset_id'], r['engine_id']) for r in base_cards if r['engine_id']}) == 128
            and sum(not r['engine_id'] for r in base_cards) == 171, 'G2 card population')
    require(len(passives) == sum(not r['engine_id'] for r in passives) == 24
            and sum(r['default_status'] == 'APPROVED' for r in passives) == 5
            and [r['approved_name'] for r in passives if r['default_status'] == 'CANDIDATE_UNRESOLVED']
                == ['천재 마공학자'] and len(collisions) == 17, 'G2 passive and legacy population')
    starters = csv_rows(read(FILES['starter_eligibility']))
    require(Counter(r['profile'] for r in starters) == {'근력':4, '중력':4, '광막':4, '화염':4,
            'baekha':5, 'borden':4, 'louis':4, 'risha':5, 'rubelia':5, 'sirius':6},
            'G2 starter population')
    require(len({(r['owner'], r['lookup_key']) for r in starters}) == len(starters) == 45
            and sum(int(r['approved_starter_quantity']) for r in starters) == 82,
            'G2 starter quantities and identities')
    for row in starters:
        require(row['initial_variant'] == 'base' and row['check_stage'] == 'CANDIDATE_AND_GRANT'
                and all(row[field] == 'EXCLUDE_STARTER_DEFINITION'
                        for field in ('level_up', 'shop', 'generic_random_reward')), 'G2 starter eligibility')
    return dict(status='PASS', decisions=2, adopted_plans=len(plans), planned_tests='NOT_RUN',
                fixed_blob_references=len(refs), card_variants=len(cards), passives=len(passives),
                default_passives_after_overlay=6, starter_profiles=10, starter_definitions=len(starters),
                starter_instances=82)


def audit_g3():
    catalog = {row['code']: row for row in approved_rows('HEAD')}
    reports = {key: csv_rows(read(FILES[key])) for key in ('relic_mapping', 'effect_mapping', 'legacy_inventory')}
    mapping = reports['relic_mapping']
    effects = reports['effect_mapping']
    parents = {r['code']: r for r in mapping}
    require(len(mapping) == len(parents) == len(catalog) and set(parents) == set(catalog), 'G3 relic identities')
    effect_ids = {r['effect_id'] for r in effects}
    require(len(effects) == len(effect_ids) == 145, 'G3 effect identities')
    for row in mapping:
        approved = catalog[row['code']]
        require(all(row[field] == approved[field] for field in ('relic_id', 'name_ko', 'rarity', 'approved_l1', 'eligibility'))
                and row['art_path'] == approved['proposed_relative_path'] and row['art_sha256'] == approved['sha256']
                and row['l1_match_status'] == 'MATCH' and row['runtime_status'] == 'NOT_RUN',
                f'G3 source mapping: {row["code"]}')
    owned_effects = {(r['code'], eid) for r in mapping for eid in r['effect_id'].split('; ')}
    require(owned_effects == {(r['code'], r['effect_id']) for r in effects}
            and all(r['runtime_status'] == 'NOT_RUN' for r in effects), 'G3 effect parent references')
    legacy = reports['legacy_inventory']
    require(len(legacy) == len({r['legacy_id'] for r in legacy}) == 40
            and not {r['legacy_id'] for r in legacy} & {r['relic_id'] for r in mapping}, 'G3 legacy identities')
    assets = json.loads(read(FILES['asset_validation']))
    require(assets['status'] == 'PASS' and assets['png_crc_decode_rgba_1024_and_real_alpha_matches'] == 109
            and assets['runtime_render_status'] == 'NOT_RUN', 'G3 static asset verification evidence')
    return dict(status='PASS', relics=len(mapping), effect_rows=len(effects), legacy_relic_ids=len(legacy),
                approved_asset_sha256_matches=assets['approved_sha256_matches'], runtime_status='NOT_RUN')


if __name__ == '__main__':
    print(json.dumps(dict(g2=audit_g2(), g3=audit_g3()), ensure_ascii=False, indent=2))
