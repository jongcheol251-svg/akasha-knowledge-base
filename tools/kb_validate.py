"""Read-only KB audit. Run from any directory. JSON goes to stdout."""
import hashlib
import json
import re
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import unquote

sys.dont_write_bytecode = True
from kb_index import ROOT, ACTIVE, MANIFEST, MASTER, approval, make_indexes, read, roadmap, rows

BASE = '5a1f3faba221e1d50092f7cb8fd1e7030ef7fd00'
EDITABLE = set('AGENTS.md README.md CORE_CONTEXT.md CURRENT_STATUS.md QUICK_INDEX.md MASTER_INDEX.md MASTER_INDEX.json 08_roadmap/TASK_CONTEXT_GUIDE.md 08_roadmap/RESUME.md 04_cards/README.md 10_asset_index/FILES.txt'.split())
FINAL = approval('R_R6_FINAL')
DESC = approval('R_R6_DESCRIPTION_APPROVED')
GROUP = approval('R_R6_VISUAL')
V4 = roadmap('R_R6_RELIC_ASSET_REGISTRY_APPROVED')
RESUME = '08_roadmap/RESUME.md'
G0 = roadmap('G_ENTRY')
ASSET = approval('C_ASSET')
GIF = '07_approvals/RETURN_VERIFICATION_V14.json'
ENEMY = '03_systems/original/stage02_docs/enemies-v1.0/AKASHA_ENEMY_COMBAT_DESIGN_v1.0.md'


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def objects():
    records = git('ls-tree', '-rz', BASE).decode().rstrip('\0').split('\0')
    tree = {}
    for record in records:
        meta, path = record.split('\t', 1)
        tree[path] = meta.split()[-1]
    process = subprocess.Popen(['git', 'cat-file', '--batch'], cwd=ROOT, stdin=subprocess.PIPE, stdout=subprocess.PIPE)
    raw = {}
    with process:
        for oid in dict.fromkeys(tree.values()):
            process.stdin.write((oid+'\n').encode())
            process.stdin.flush()
            size = int(process.stdout.readline().split()[2])
            raw[oid] = process.stdout.read(size)
            assert process.stdout.read(1) == b'\n'
        process.stdin.close()
    return tree, raw


def lookups(statuses):
    # Search only active sources. Each evidence tuple names a clause and text to locate.
    def check(question, answer, evidence):
        findings = []
        for path, section, terms in evidence:
            lines = read(path).splitlines()
            matches = [next((i for i, t in enumerate(lines, 1) if needle in t), None) for needle in terms]
            findings.append(dict(path=path, clause=section, lines=matches, terms=terms,
                                 verified=statuses.get(path) in ACTIVE and all(matches)))
        return dict(question=question, answer=answer, evidence=findings, error=not all(v['verified'] for v in findings))

    font = approval('CONSISTENCY')
    runtime = next((ROOT/'09_development/returns/reboot03_2').glob('*REPORT*')).relative_to(ROOT).as_posix()
    return [
        check('현재 작업 단계는?', '04-R 마감, 04-G 통합 구현 명세 G1 재개.', [(FINAL,'현재 및 다음 단계',['04-G 통합 구현 명세']), (G0,'§6',['다음 G1'])]),
        check('승인 유물 수와 분류는?', '109종. 일반52/희귀35/특별22. 범용 개인36/공유20/직업20/캐릭터22/OPERATOR11. 개인 귀속89/파티 공유20.', [(FINAL,'R6-E01',['범용 개인36/공유20/직업20/캐릭터22/OPERATOR11','일반52/희귀35/특별22','PERSONAL89/PARTY20'])]),
        check('M01의 전투당 발동 횟수는?', '최대 2회. 실제 할인과 사용 확정 시 소비.', [(approval('R_R6_ACQUISITION'),'M01 직접 변경',['전투 당 2회']), (roadmap('R_R6_INTEGRATION_DRAFT'),'B01',['실제 비용 할인분 및 확정'])]),
        check('M03 명칭과 교란 유지 여부는?', '결계의 결정. 첫 턴 종료에 교란도 선택 가능. 휘발 우선 등 기존 강제 이동 규칙 유지.', [(GROUP,'R6-D05 M03',['|M03|접힌 결계도|결계의 결정|']), (DESC,'M03',['교란 태그 제외 폐지','첫 턴 종료'])]),
        check('P21 회복의 개전 HP 상한은?', '폐지. 생존 소유자가 승리 시 유효 최대 HP까지 최대 6 회복.', [(DESC,'P21',['개전HP 상한 폐지','min(6,max(0,유효최대HP-현재HP))'])]),
        check('W04의 최종 명칭은?', '순환하는 기맥.', [(GROUP,'R6-D05 W04',['|W04|기혈 순환도|순환하는 기맥|'])]),
        check('AGENT 전용 유물 4종의 분류는?', 'AG01~04 모두 범용 개인. 개별 획득·편성 자격 유지.', [(GROUP,'R6-D06',['AG01~04는 범용 개인에 편입','AG03 출발 OPERATOR 편성 필수'])]),
        check('승인 폰트 체계는?', 'Chakra Petch, D2Coding, IBM Plex Sans KR, Noto Serif KR.', [(font,'AUD-02 / FB-14',['Chakra Petch','D2Coding','IBM Plex Sans KR','Noto Serif KR'])]),
        check('카드 사용 조작은?', '클릭 대상 지정과 유효 단일 아군·적·자신 스프라이트 드롭 병행. 복합 선행 선택 유지. 광역·무대상 별도 드롭은 미결.', [(approval('G_CARD_DRAG_DROP_APPROVED'),'G-DR02',['기존 클릭과 병행','스프라이트 드롭 즉시','별도 드롭 지원 미결'])]),
        check('관통은 독립 피해 유형인가?', '아니다. 일반 공격 피해의 방어 무시 속성이다.', [(approval('F_F2'),'총감독 추가 지시',['방어 무시 속성','독립 피해 유형 추가 금지'])]),
        check('현재 실제 구현 반환은?', 'REBOOT 03.2 MONITOR v1.2.', [(FINAL,'현재 및 다음 단계',['REBOOT03.2 MONITOR v1.2']), (runtime,'실제 반환 보고서',['MONITOR'])]),
        check('REBOOT 04 신규 구현·검수는 완료되었는가?', '구현 승인 별도, 신규 실제 구현·플레이테스트 NOT_RUN.', [(FINAL,'현재 및 다음 단계',['총감독 별도 구현 승인','모든 신규 실제 구현 및 플레이테스트 NOT_RUN'])]),
    ]


def markdown_refs(text):
    # Parentheses occur in original Korean filenames and transferred ZIP names.
    pattern = r'\]\((<[^>\n]+>|(?:[^()\n]|\([^()\n]*\))+)\)'
    for line_no, line in enumerate(text.splitlines(), 1):
        for m in re.finditer(pattern, line):
            dest = m[1].strip('<>')
            if not re.match(r'^(?:[a-z][a-z0-9+.-]*:|//|#)', dest, re.I):
                yield line_no, unquote(dest.split('#')[0])


def reference_map(broken, source_errors, status, master):
    """Resolve only documented source-to-target pairs, then compare provenance hashes."""
    report = '09_development/KB_V11_BUILD_REPORT.md'
    lookup = {}
    root = (ROOT/report).parent
    for i, line in enumerate(read(report).splitlines(), 1):
        fields = line.split(' | ')
        if len(fields) != 3 or not fields[0].startswith('| ['):
            continue
        doc_id = re.search(r'\b(KB(?:11)?-[\w-]+)', fields[2])
        match = re.search(r'\]\((.+)\)', fields[0])
        if match and doc_id:
            referring = (root/match[1]).resolve().relative_to(ROOT).as_posix()
            lookup[referring,fields[1]] = (doc_id[1],i)
    by_id = {r['id']:r for r in master}
    archive = {v['location']:v for v in json.loads(read('10_asset_index/ASSETS.json'))}
    mapped = []
    for row in broken:
        path, dest = row['path'], row['target']
        rec = dict(path=path, line=row['line'], old_target=dest, file_status=status[path])
        citation = lookup.get((path,dest))
        candidates = row.get('filename_candidates',row.get('external_index_candidates',[]))
        rec.update(kind='NAME_CANDIDATE' if candidates else 'UNKNOWN', candidates=candidates)
        if citation:
            doc_id, line = citation
            original = by_id[doc_id]
            p, h = original['path'],original['source_sha256']
            rec.update(crosswalk=report, crosswalk_line=line, document_id=doc_id,
                       source_location=original['source'], source_sha256=h)
            # A reviewed crosswalk establishes a route. For byte identity, also
            # require the referring package or return version to identify the target.
            origins = [v['source'] for v in master if v['path']==path and v.get('source_sha256')]
            same_package = any(str(Path(origin).parent/dest)==original['source'] for origin in origins)
            same_return = any(Path(origin).parent==Path(original['source']).parent for origin in origins)
            version = re.search(r'v\d+(?:\.\d+)+',dest)
            version_match = bool(version and version[0] in original['source'])
            identity = same_package or (same_return and version_match)
            if identity and h and sha((ROOT/p).read_bytes())==h:
                rec.update(kind='EXACT_REPO_BYTES',route=p)
            elif identity and original['source'] in archive and archive[original['source']]['sha256']==h:
                rec.update(kind='EXTERNAL_VERSION_INDEXED',route='10_asset_index/ASSETS.json',
                           physical_check='NOT_RUN')
                if p!='10_asset_index/ASSETS.json' and original.get('derived_sha256')==sha((ROOT/p).read_bytes()):
                    rec['local_reading_copy']=p
            elif not identity:
                rec['crosswalk_candidate']=p
        mapped.append(rec)
    revisions = {}
    for path, digest in sorted({(v['derived_path'],v['recorded_sha256']) for v in source_errors}):
        for commit in git('log',BASE,'--format=%H','--',path).decode().split():
            ref = commit+':'+path
            if sha(git('show',ref))==digest:
                revisions[path,digest] = ref
                break
    for v in source_errors:
        mapped.append(dict(kind='HISTORICAL_DERIVED_HASH',file_status=status[v['path']],
                           route=v['derived_path'],target_status=status[v['derived_path']],
                           verified_historical_ref=revisions.get((v['derived_path'],v['recorded_sha256'])),**v))
    return mapped


def audit():
    tree, blobs = objects()
    manifest = rows(MANIFEST)
    status = {v['path']: v['classification'] for v in manifest}
    indexed = set(status)
    tracked = set(git('ls-files','-z').decode().rstrip('\0').split('\0'))
    master = json.loads(read(MASTER))
    oldmaster = json.loads(blobs[tree[MASTER]])
    registry = json.loads(read('ACTIVE_SOURCE_REGISTRY.json'))
    current = {v['code']: v for v in rows(V4)}
    scenarios = lookups(status)
    tests = []
    def test(number, ok, evidence):
        tests.append(dict(id=f'KB-CLEAN-T{number:02}',status='PASS' if ok else 'FAIL',evidence=evidence))

    integrity = []
    changed = []
    for rec in manifest:
        path = rec['path']
        if path in tree:
            raw = blobs[tree[path]]
            if (len(raw),sha(raw),tree[path]) != (int(rec['baseline_bytes']),rec['baseline_sha256'],rec['baseline_git_blob']):
                integrity.append(path)
            if not (ROOT/path).is_file() or sha((ROOT/path).read_bytes()) != sha(raw):
                changed.append(path)
    missing = sorted(set(tree) - indexed)
    test(1, not integrity and not missing and not (set(changed)-EDITABLE),
         dict(baseline_files=len(tree), missing=missing, baseline_identity_mismatches=integrity,
              preserved_bytes_files=len(tree)-len(changed), edited_management_paths=changed,
              scope='Git 추적 원문. 외부 ZIP·PNG 접근 결과는 EXTERNAL_ASSET_ACCESS.csv'))

    dup = defaultdict(list)
    for p,b in tree.items():
        dup[sha(blobs[b])].append(p)
    wrong_duplicate = [v['path'] for v in manifest if v['path'] in tree and
                       set(filter(None,v['identical_baseline_paths'].split(' | '))) != set(dup[v['baseline_sha256']])-{v['path']}]
    versions = sorted(p for p in tree if 'RELIC_ASSET_REGISTRY_DRAFT' in p) + [V4]
    diffs = []
    for left,right in zip(versions,versions[1:]):
        prev = rows(left)
        nxt = rows(right)
        same_order = [r['code'] for r in prev] == [r['code'] for r in nxt]
        fields = {k: sum(a.get(k)!=b.get(k) for a,b in zip(prev,nxt)) for k in set(prev[0])|set(nxt[0])}
        diffs.append(dict(source=left,successor=right,same_code_order=same_order,changed_cells_by_field={k:v for k,v in sorted(fields.items()) if v}))
    expected = [{'name_ko':27},{'approved_l1':18},{'name_ko':6,'sha256':109,'asset_status':109,'design_group':109}]
    test(2, not wrong_duplicate and all(v['same_code_order'] for v in diffs) and expected==[v['changed_cells_by_field'] for v in diffs],
         dict(byte_identical_groups=[sorted(v) for v in dup.values() if len(v)>1], wrong_duplicate=wrong_duplicate, registry_diffs=diffs))

    detail = read(roadmap('R_R6_DESCRIPTION_AUDIT_DRAFT_V02')).split('## 3.')[1].split('## 4.')[0]
    expected_l1 = {parts[1]:parts[6] for l in detail.splitlines() if (parts:=l.split('|'))[1:2] and parts[1] in current}
    for line in read(approval('R_R6_COST_WORDING')).splitlines():
        parts=line.split('|')
        if len(parts)>4 and parts[1] in current:
            expected_l1[parts[1]]=parts[4]
    expected_l1['P21'] = re.search(r'^- P21: (.*?\.)',read(DESC),re.M)[1]
    mismatch = [c for c,row in current.items() if row['approved_l1']!=expected_l1.get(c)]
    missing_detail = [v['code'] for v in registry['relics'] if not v['catalog_lines'] or len(v['description_lines'])<2 or status[v['catalog']] not in ACTIVE]
    frozen = rows(roadmap('G_APPROVAL_SOURCE'))
    bad_blob = [v['path'] for v in frozen if tree.get(v['path']) != v['blob_sha']]
    errors = [v['question'] for v in scenarios if v['error']]
    test(3, not any([mismatch,missing_detail,bad_blob,errors]) and len(frozen)==46 and len(current)==109,
         dict(approved_l1_compared=len(current), l1_errors=mismatch, detail_errors=missing_detail,
              approvals_compared=len(frozen), pinned_blob_errors=bad_blob, scenario_errors=errors))

    by_name = defaultdict(list)
    by_checkpoint = defaultdict(set)
    for p in tree:
        by_name[Path(p).name].append(p)
    for row in oldmaster:
        if row.get('checkpoint_path'):
            by_checkpoint[row['checkpoint_path']].add(row['path'])
    archive = json.loads(read('10_asset_index/ASSETS.json'))
    def resolve(target):
        found = sorted(by_checkpoint.get(target, set()))
        if found:
            return dict(checkpoint_lookup=found)
        name = Path(target).name
        files = sorted(by_name.get(name, []))
        if files:
            return dict(filename_candidates=files)
        assets = [v['location'] for v in archive if v['filename']==name]
        return dict(external_index_candidates=assets) if assets else dict(access='NO_LOCAL_TARGET')

    frontline = json.loads(read('02_characters/FRONTLINE_INDEX.json'))
    keys = ['design','data','open_items','source_archive','original_pdf','portrait']
    old_paths = [v[k] for v in frontline['characters'] for k in keys]+[frontline['sirius_addendum']]
    frontline_routes = {p:resolve(p) for p in old_paths}
    source_map_errors = []
    existing_ids = {v['id'] for v in master}
    for src in sorted(ROOT.glob('02_characters/*/SOURCE_MAP.json')):
        for i, row in enumerate(json.loads(src.read_bytes())):
            path = ROOT / row['derived_path']
            if (not path.is_file() or sha(path.read_bytes())!=row['derived_sha256'] or
                row['source_document_id'] not in existing_ids):
                source_map_errors.append(dict(path=src.relative_to(ROOT).as_posix(),row=i+1,derived_path=row['derived_path'],
                                              recorded_sha256=row['derived_sha256'],current_sha256=sha(path.read_bytes()) if path.is_file() else None))

    external = rows('EXTERNAL_ASSET_ACCESS.csv')
    external_errors = []
    for row in external:
        paths = set(filter(None,row['matching_tracked_paths'].split(' | ')))
        if paths != set(dup.get(row['expected_sha256'],[])) or bool(paths)!=(row['access']=='MATCHING_REPO_BYTES'):
            external_errors.append(row['locator'])
    broken = []
    for p in sorted(indexed):
        if p.endswith('.md') and (ROOT/p).exists():
            for line, dest in markdown_refs(read(p)):
                if not (ROOT/p).parent.joinpath(dest).exists():
                    prior = tree.get(p)
                    inherited = bool(prior and (line, dest) in markdown_refs(blobs[prior].decode('utf-8-sig')))
                    broken.append(dict(path=p,line=line,target=dest,inherited=inherited,**resolve(dest)))
    mapping = reference_map(broken, source_map_errors, status, oldmaster)
    missing_master = sorted({v['path'] for v in master if not (ROOT/v['path']).is_file()})
    missing_files = sorted(indexed ^ tracked)
    test(4, not (broken or missing_master or missing_files or source_map_errors or external_errors),
         dict(reference_map='CURRENT_REFERENCE_MAP.json',
              route_counts={scope:dict(Counter(v['kind'] for v in mapping if (v['file_status'] in ACTIVE)==active)) for scope,active in [('current',True),('historical',False)]},
              mapping_matches=(ROOT/'CURRENT_REFERENCE_MAP.json').exists() and read('CURRENT_REFERENCE_MAP.json')==json.dumps(mapping,ensure_ascii=False,indent=2)+'\n',
              markdown_missing_local_targets=broken, introduced_broken_links=sum(not v['inherited'] for v in broken),
              frontline_checkpoint_routes=frontline_routes, source_map_errors=source_map_errors, external_index_hash_errors=external_errors,
              external_access_counts=dict(Counter(v['access'] for v in external)), master_missing=missing_master, tracked_vs_manifest=missing_files,
              scope='저장소 Markdown 인라인 상대 경로(앵커 본문 제외), 전체 색인의 파일 경로·Git 추적 목록. ZIP 내부 경로는 별도 자산 색인.'))

    by_id = {v['id']:v for v in master}
    id_errors = []
    for old in oldmaster:
        new = by_id.get(old['id'], {})
        if any(old.get(k)!=new.get(k) for k in ['id','path','card_id','source','source_sha256','locator','supersedes','superseded_by','related','supplements']):
            id_errors.append(old['id'])
    test(5, not id_errors and len(master)==len(by_id),dict(original_document_ids=len(oldmaster),original_id_or_reference_changes=id_errors,unique_current_ids=len(by_id)))

    cards = [v for v in master if v.get('card_id')]
    totals = Counter()
    for f in sorted(ROOT.glob('02_characters/*/*_DATA.json')):
        d=json.loads(f.read_bytes())
        for k in ['cards','passives','generated_cards']:
            totals[k]+=len(d.get(k,[]))
    common=sum('COMMON_CARD_DESIGN' in v['path'] for v in cards)
    hero=sum(v['path'].startswith('04_cards/') for v in cards)-common
    disruptions=[v for v in master if v['lookup_kind']=='disruption_asset']
    assets=hero+common+totals['cards']+totals['generated_cards']+len(disruptions)
    versions_count=assets+hero+common+totals['cards']
    dialogue_paths=['02_characters/approved_operator/OPERATOR_DIALOGUE_APPROVED.json','05_scenarios/approved/operator_expressions/OPERATOR_DIALOGUE_WITH_EXPRESSIONS_E5_APPROVED_V01.json']
    speeches=[{l['id']:l for c in json.loads(read(p))['characters'] for l in c['lines']} for p in dialogue_paths]
    speech_changes=[key for key,row in speeches[0].items() if any(speeches[1].get(key,{}).get(k)!=row.get(k) for k in ['text','speakerId','group','trigger','condition'])]
    count_abilities=len(re.findall(r'^- (?:발동|상시) \*\*',read('02_characters/approved_operator/OPERATOR_ABILITIES_APPROVED.md'),re.M))
    enemy_count=int(re.search(r'\| 전체 적 정의 \| (\d+)',read(ENEMY))[1])
    group=Counter(v['design_group'] for v in current.values())
    rare=Counter(v['rarity'] for v in current.values())
    owner=Counter(v['eligibility'].split(';')[0] for v in current.values())
    unique={k:len({v[k] for v in current.values()}) for k in ['relic_id','name_ko','sha256','proposed_filename']}
    data_counts=dict(hero=hero,common=common,companions=totals['cards'],generated=totals['generated_cards'],disruptions=len(disruptions),assets=assets,display_versions=versions_count,passives=totals['passives'],abilities=count_abilities,dialogue=len(speeches[1]),enemies=enemy_count)
    valid_assets=all(v['asset_status']=='ORIGINAL_APPROVED' and re.fullmatch('[0-9a-f]{64}',v['sha256']) for v in current.values())
    test(6,list(data_counts.values())==[76,40,169,2,12,299,584,24,12,294,35] and not speech_changes and len(speeches[0])==294 and
         group=={'GENERAL_PERSONAL':36,'PARTY_SHARED':20,'JOB_EXCLUSIVE':20,'CHARACTER_EXCLUSIVE':22,'OPERATOR_EXCLUSIVE':11} and
         rare=={'일반':52,'희귀':35,'특별':22} and owner=={'PERSONAL':89,'PARTY':20} and set(unique.values())=={109} and valid_assets,
         dict(counts=data_counts,registry_unique=unique,rarity=dict(rare),groups=dict(group),ownership=dict(owner),dialogue_changes=speech_changes, art_scope='승인·정적 등록 수량. 외부 이미지 재검은 별도.'))

    active={v['path'] for v in registry['sources']}
    old_in_quick=[p for p in versions[:-1] if Path(p).name in read('QUICK_INDEX.md')]
    test(7,active=={p for p,s in status.items() if s in ACTIVE} and not old_in_quick and not active.intersection(versions[:-1]) and set(v['path'] for v in master)==indexed,
         dict(active_paths=len(active), historical_edition_in_quick=old_in_quick,
              legacy_registry_status={p:status[p] for p in versions[:-1]}))
    decisions=rows('PROPOSED_DELETION_MANIFEST.csv')
    invalid=[v['path'] for v in decisions if v['recovery']!=BASE+':'+v['path'] or sha(blobs[tree[v['path']]])!=v['sha256'] or not (ROOT/v['replacement']).exists() or not v['references_at_baseline']]
    test(8,not invalid and len(decisions)==3,dict(action_counts=dict(Counter(v['action'] for v in decisions)),recovery_errors=invalid,recovered_from_git_objects=len(decisions)-len(invalid)))

    test(9,not errors and all(t in read(RESUME) for t in ['G1 ENGINE','총감독 승인 후','NOT_RUN','CORE_CONTEXT.md','CURRENT_STATUS.md','TASK_CONTEXT_GUIDE.md']),dict(lookup_questions=len(scenarios), errors=errors,resume=RESUME))
    drift=[p for p,s in make_indexes().items() if (ROOT/p).read_bytes()!=s.encode()]
    test(10,not drift,dict(regenerated_in_memory=5, byte_drift=drift,command='python3 -B tools/kb_index.py'))

    gif=json.loads(read(GIF))
    previous=gif['outputs']['FAR_LIGHT_MONITOR_V12_ANIMATION_PREVIEW.gif']
    retained=not previous['match'] and previous['expected']!=previous['actual'] and previous['expected'] in read('09_development/BUILD_REPORT.md') and not gif['independent_tests_rerun'] and gif['browser_menu_zoom']=='NOT_RUN'
    art=read(ASSET)
    open_ids=set(re.findall(r'^\|(G-OPEN-\d+)\|',read(G0),re.M))
    test(11,retained and 'ART-04 FAIL' in art and '보정13/13' in art and len(open_ids)==17 and 'NOT_RUN' in read(FINAL),
         dict(v12_gif=previous,followup='09_development/BUILD_REPORT.md',menu_zoom=gif['browser_menu_zoom'],
              independent_tests_rerun=gif['independent_tests_rerun'],card_asset_approval=ASSET,open_items=sorted(open_ids)))
    extra=sorted(set(changed)-EDITABLE)
    new=sorted(tracked-set(tree))
    test(12,not extra and tracked==indexed and all(p.startswith('tools/kb_') or ('/' not in p and Path(p).suffix in ['.md','.json','.csv']) for p in new),
         dict(unexpected_original_changes=extra,new_files=new))
    if '--references' in sys.argv:
        return mapping
    return dict(lookup_method='사전에 지정한 경로에서 근거 문자열 보존 확인. 독립 검색 결과는 INDEPENDENT_SEARCH_REVIEW.md',baseline=BASE,command='python3 -B tools/kb_validate.py',tests=tests,lookup_scenarios=scenarios)


if __name__=='__main__':
    result=audit()
    print(json.dumps(result,ensure_ascii=False,indent=2))
    sys.exit(0 if '--references' in sys.argv else any(v['status']!='PASS' for v in result['tests']))
