"""Regenerate navigation from reviewed classifications and director-approved sources."""
import argparse
import csv
import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = 'FILE_CLASSIFICATION_MANIFEST.csv'
MASTER = 'MASTER_INDEX.json'
ACTIVE = ('ACTIVE', 'ACTIVE_DEPENDENCY')


def read(path):
    return (ROOT / path).read_text(encoding='utf-8-sig')


def rows(path):
    with (ROOT / path).open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def source(directory, prefix):
    profile = json.loads(read('CURRENT_KB_BASELINE.json'))
    return profile['source_selectors'][directory + '/' + prefix]


def approval(prefix):
    return source('07_approvals', prefix)


def roadmap(prefix):
    return source('08_roadmap', prefix)


def serialize(value):
    return json.dumps(value, ensure_ascii=False, indent=2) + '\n'


def table_refs(path, code):
    pattern = re.compile(r'^\|\s*' + re.escape(code) + r'\s*\|')
    return [i for i, line in enumerate(read(path).splitlines(), 1) if pattern.match(line)]


def relic_sources():
    registry = roadmap('R_R6_RELIC_ASSET_REGISTRY_APPROVED')
    detail = roadmap('R_R6_DESCRIPTION_AUDIT_DRAFT_V02')
    catalog_rules = [
        (r'P(29|3[012])', 'R_GENERAL_RELIC', 'R_DESCRIPTION_AND'),
        (r'[PS]\d+', 'R_R2_RELIC_CATALOG_DRAFT_V02', 'R_R2_V02_REVIEW'),
        (r'[MHNQW]\d+', 'R_R3_JOB_RELIC_CATALOG', 'R_R3_JOB'),
        (r'R(I)?\d+', 'R_R4_CHARACTER_RELIC_REVISION', 'R_R4_FINAL'),
        (r'(C|L|B|SIR|BA)\d+', 'R_R4_CHARACTER_RELIC_CATALOG', 'R_R4_PARTIAL'),
        (r'OP(07|08|09|10|11)', 'R_R5_OPERATOR_ADDENDUM', 'R_R5_FINAL'),
        (r'(AG|OP)\d+', 'R_R5_ROLE_RELIC_CATALOG', 'R_R5_APPROVED'),
    ]
    # Approval order within the affected field. A mention alone is not an amendment.
    specific = [
        ('R_R2_V021', 'P14 P18 P19 P22 S05 S06 S16 P25', 'R2 판정·표시'),
        ('R_DESCRIPTION_AND', 'P32', '출발 AGENT 수와 OPERATOR 허용'),
        ('R_R6_ACQUISITION', 'M01', '전투당 2회'),
        ('R_R6_DESCRIPTION_APPROVED', 'P04 P21 M03 RI03 M01', 'R6-C01~04 적용 또는 명시 유지'),
    ]
    manifest = json.loads(read('CURRENT_KB_BASELINE.json')).get('relic_asset_manifest')
    assets = {row['code']: row for row in rows(manifest)} if manifest else {}
    by_item = []
    for row in rows(registry):
        code = row['code']
        cat, first = next((roadmap(c), approval(a)) for pattern, c, a in catalog_rules if re.fullmatch(pattern, code))
        amendments = [{'source': approval(p), 'scope': scope} for p, codes, scope in specific if code in codes.split()]
        for prefix, scope in [('R_R6_RELIC_NAMES', '표시명'), ('R_R6_COST_WORDING', 'L1 문구'), ('R_R6_VISUAL', '실물 기준 표시명')]:
            p = approval(prefix)
            if table_refs(p, code):
                amendments.append({'source': p, 'scope': scope})
        if code.startswith('AG'):
            amendments.append({'source': approval('R_R6_VISUAL'), 'scope': '범용 개인 편입. 기존 자격 유지'})
        item = dict(code=code, relic_id=row['relic_id'], catalog=cat, catalog_lines=table_refs(cat, code),
                    initial_approval=first, applicable_item_overlays=amendments,
                    name_ko=row['name_ko'], approved_l1=row['approved_l1'],
                    description_source=detail, description_lines=table_refs(detail, code),
                    effective_registry=registry, test_group=row['test_group'])
        if manifest:
            item.update(asset_manifest=manifest, png_path=assets[code]['repository_relative_path'])
        by_item.append(item)
    return by_item


def make_indexes():
    files = {row['path']: row for row in rows(MANIFEST)}
    order = {s: i for i, s in enumerate([*ACTIVE, 'HISTORICAL', 'SUPERSEDED', 'REDUNDANT', 'UNRESOLVED'])}
    originals = [r for r in json.loads(read(MASTER)) if r.get('lookup_kind') in (None, 'document')]
    entries = []
    for r in originals:
        path = r['path']
        status = files[path]['classification']
        if path == '10_asset_index/ASSETS.json' or r['currency'] in {'구버전 또는 동일 사본', '구버전', '선행 보관본', '선행 기록', '이전 판본'}:
            status = 'HISTORICAL'
        if r.get('derived_sha256'):
            actual = hashlib.sha256((ROOT / path).read_bytes()).hexdigest()
            if actual != r['derived_sha256']:
                r.setdefault('previous_derived_sha256', r['derived_sha256'])
                r['derived_sha256'] = actual
        r.update(lookup_status=status, lookup_kind='document')
        entries.append(r)
    def navigation_record(path, title, kind, key):
        digest = hashlib.sha256(key.encode()).hexdigest()[:20]
        return dict(id='KB-NAV-' + digest, path=path, title=title, category=path.split('/')[0],
                    lookup_kind=kind, lookup_status=files[path]['classification'], keywords=[title],
                    related=[], approval='관리 색인', version='', source=path, source_sha256=None,
                    derived_sha256=None, currency='관리 색인', supplements=[], player_disclosure='내부 색인')

    represented = {r['path'] for r in originals if r['lookup_status'] == files[r['path']]['classification']}
    for path in sorted(files.keys() - represented):
        entries.append(navigation_record(path, Path(path).name, 'file', path))
    enemy = '03_systems/original/stage02_docs/enemies-v1.0/AKASHA_ENEMY_COMBAT_DESIGN_v1.0.md'
    lines = read(enemy).splitlines()
    start = next(i for i, line in enumerate(lines) if line.startswith('## 8. 카드 생성'))
    stop = next(i for i, line in enumerate(lines[start:], start) if line.startswith('오염 전하는'))
    for line_no, line in enumerate(lines[start:stop], start + 1):
        match = re.fullmatch(r'\| ([a-z_]+) \| ([^|]+) \|[^|]*\|[^|]*\|[^|]*\|', line)
        if match:
            key, title = match.groups()
            record = navigation_record(enemy, title, 'disruption_asset', enemy + '#' + key)
            record.update(source_key=key, locator=f'L{line_no}', keywords=[title, key, '교란'])
            if key == 'unstable_charge':
                record['keywords'].append('오염 전하')
            entries.append(record)
    entries.sort(key=lambda r: (order[r['lookup_status']], r['path'], r.get('id', '')))
    active = [p for p in files if files[p]['classification'] in ACTIVE]
    edges = []
    for p in sorted(v for v in active if v.startswith('07_approvals/REBOOT_')):
        for label, dest in re.findall(r'\[([^\]]+)\]\(([^)]+)\)', read(p)):
            dst = (ROOT / p).parent.joinpath(dest).resolve()
            if dst.is_file() and dst.is_relative_to(ROOT):
                edges.append(dict(approval=p, link_label=label, referenced=dst.relative_to(ROOT).as_posix()))
    registry = dict(lookup_order=['QUICK_INDEX.md', '08_roadmap/TASK_CONTEXT_GUIDE.md', '승인 조항', '채택 상세 원문'],
                    sources=[dict(path=p, status=files[p]['classification'], scope=files[p]['reason']) for p in sorted(active)],
                    approval_citations=edges, citation_note='참조에는 과거 기록과 다음 검토안도 포함한다. 채택 범위는 인용 승인 조항에서 확인.',
                    relic_common_chain=[approval(p) for p in ['R_R1_FOUNDATION','R_R1_ASSIGNMENT','R_R6_ACQUISITION','R_R6_INTEGRATION','R_R6_DESCRIPTION_APPROVED','R_R6_RELIC_ASSETS','R_R6_VISUAL','R_R6_FINAL']],
                    relics=relic_sources(), character_clause_history='07_approvals/CLAUSE_HISTORY.json',
                    section_overlays='CLAUSE_OVERLAYS.md', other_overlays='SUPERSESSION_AND_CONFLICT_REPORT.md')
    g1 = json.loads(read('CURRENT_KB_BASELINE.json')).get('combat_g1')
    if g1:
        registry['combat_g1'] = g1
    profile = json.loads(read('CURRENT_KB_BASELINE.json'))
    for key in ('g2_closeout_g3_analysis', 'g3_closeout_g4_analysis', 'g4_closeout_g5_analysis',
                'g5_closeout_g6_analysis', 'g6_closeout_g7_analysis', 'g7_closeout_g8_preparation', 'reboot04_implementation', 'reboot04_followup_ui'):
        if key in profile:
            registry[key] = profile[key]
    result = {}
    for live, name in [(True, 'MASTER_INDEX.md'), (False, 'HISTORICAL_INDEX.md')]:
        title = '현행 전체 색인' if live else '역사·대체·미결 색인'
        note = '작업별 시작점은 [빠른 색인](QUICK_INDEX.md)이다. 관리 파일 및 실행 이력 검증용 의존 문서도 포함한다.' if live else '원작·평가·당시 승인·반환 원문은 보존한다. 미결 자료의 승인 여부는 총감독 또는 ChatGPT가 검토한다.'
        lines = ['# ' + title, '', note, '', '[전체 문서 ID](MASTER_INDEX.json) · [파일별 분류 근거](FILE_CLASSIFICATION_MANIFEST.csv) · [현행 색인](MASTER_INDEX.md) · [역사 색인](HISTORICAL_INDEX.md)']
        for status in order:
            if (status in ACTIVE) != live:
                continue
            paths = sorted(p for p in files if files[p]['classification'] == status)
            lines.extend(['', f'## {status} ({len(paths)})', ''])
            for p in paths:
                lines.append(f'- [{p}](<{p}>) — {files[p]["source_title"]}')
        result[name] = '\n'.join(lines) + '\n'
    result.update({MASTER: serialize(entries), 'ACTIVE_SOURCE_REGISTRY.json': serialize(registry),
                   '10_asset_index/FILES.txt': '\n'.join(sorted(files))+'\n'})
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='write generated indexes (default checks only)')
    args = parser.parse_args()
    changed = []
    for path, content in make_indexes().items():
        if not (ROOT / path).exists() or (ROOT / path).read_bytes() != content.encode():
            changed.append(path)
            if args.write:
                (ROOT / path).write_bytes(content.encode())
    print('updated' if args.write else 'drift', changed)
    raise SystemExit(bool(changed) and not args.write)
