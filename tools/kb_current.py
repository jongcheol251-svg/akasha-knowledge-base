"""Check the current approved profile and its immutable history. Read-only."""
import json
from zipfile import BadZipFile
import re
import subprocess
import sys

sys.dont_write_bytecode = True
from kb_index import ROOT, ACTIVE, MANIFEST, make_indexes, read, rows
from kb_validate import audit_navigation, audit_references
from kb_relic_assets import DIRECTORY as RELIC_DIRECTORY, MANIFEST as RELIC_MANIFEST, audit_git
from kb_g1 import ARCHIVE as G1_ARCHIVE, DECISION_PATHS, FINAL as G1_FINAL, SPEC as G1_SPEC, audit_g1
from kb_g2 import DECISIONS as G2_DECISIONS, FILES as G3_FILES, FINAL as G2_FINAL, REQUEST as G3_REQUEST, SPEC as G2_SPEC, audit_g2, audit_g3
from kb_g4 import (
    DECISION as G3_DECISION, FILES as G4_FILES, FINAL as G3_FINAL, REQUEST as G4_REQUEST,
    SOURCES as G3_SOURCES, SPEC as G3_SPEC, audit_g3_approval, audit_g4,
)

INITIAL = '5a1f3faba221e1d50092f7cb8fd1e7030ef7fd00'
PROFILE = 'CURRENT_KB_BASELINE.json'
EN_DIRECTORY = '08_roadmap/enemy_content/'
EN_MANIFEST = EN_DIRECTORY + 'EN_FILE_CLASSIFICATION.csv'
EN_CLASSES = {'NAVIGATION', 'SNAPSHOT', 'RESEARCH', 'DIRECTOR_RECORD', 'HISTORICAL'}


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)


def tracked_paths():
    return set(git('ls-files', '-z').decode().split('\0')) - {''}


def classifications():
    return {row['path']: row['classification'] for row in rows(MANIFEST)}


def audit_en(tracked):
    errors = []
    if not tracked:
        return dict(registered=0, snapshot_documents=0, errors=errors)
    if EN_MANIFEST not in tracked or not (ROOT/EN_MANIFEST).is_file():
        return dict(registered=0, snapshot_documents=0, errors=['missing EN file classification'])
    manifest = rows(EN_MANIFEST)
    if any(not row.get('path') or not row.get('classification') for row in manifest):
        return dict(registered=0, snapshot_documents=0, errors=['invalid EN classification row'])
    status = {EN_DIRECTORY + row['path']: row['classification'] for row in manifest}
    errors.extend('unregistered EN file: ' + path for path in sorted(tracked - status.keys()))
    errors.extend('EN classification without tracked file: ' + path for path in sorted(status.keys() - tracked))
    if len(manifest) != len(status):
        errors.append('duplicate EN classification path')
    errors.extend('invalid EN classification: ' + path for path, kind in sorted(status.items()) if kind not in EN_CLASSES)
    if status.get(EN_MANIFEST) != 'NAVIGATION':
        errors.append('EN classification file must be registered as navigation')

    ids = {}
    snapshot_documents = 0
    for path in sorted(tracked):
        if not (ROOT/path).is_file():
            errors.append('missing EN file: ' + path)
            continue
        if path.endswith('.md'):
            for document_id in re.findall(r'^- 문서 ID:\s*(\S+)', read(path), re.M):
                if document_id in ids:
                    errors.append(f'duplicate EN document ID: {document_id}: {ids[document_id]}, {path}')
                ids[document_id] = path
        if status.get(path) != 'SNAPSHOT':
            continue
        try:
            documents = json.loads(read(path))['documents']
        except (KeyError, TypeError, ValueError):
            errors.append('invalid EN snapshot: ' + path)
            continue
        if not isinstance(documents, list) or not documents:
            errors.append('empty or invalid EN snapshot: ' + path)
            continue
        for document in documents:
            try:
                target, commit, blob = (document[key] for key in ('path', 'snapshot_commit', 'blob'))
            except (KeyError, TypeError):
                errors.append('invalid EN snapshot entry: ' + path)
                continue
            snapshot_documents += 1
            if (not all(isinstance(value, str) for value in (target, commit, blob))
                    or target not in tracked or not re.fullmatch(r'[a-f0-9]{40}', commit)
                    or not re.fullmatch(r'[a-f0-9]{40}', blob)):
                errors.append(f'invalid EN snapshot source: {path} -> {target}')
                continue
            try:
                actual = git('rev-parse', '--verify', '--quiet', f'{commit}:{target}').decode().strip()
            except subprocess.CalledProcessError:
                actual = None
            if actual != blob:
                errors.append(f'EN snapshot blob mismatch: {path} -> {target}')
    return dict(registered=len(status), snapshot_documents=snapshot_documents, errors=errors)


def audit():
    profile = json.loads(read(PROFILE))
    errors = []
    tracked = tracked_paths()
    en_paths = {path for path in tracked if path.startswith(EN_DIRECTORY)}
    manifest = rows(MANIFEST)
    status = {v['path']:v['classification'] for v in manifest}
    if tracked - en_paths != set(status) or len(manifest)!=len(status):
        errors.append('manifest coverage')
        errors.extend('unregistered KB file: ' + path for path in sorted(tracked - en_paths - status.keys()))
        errors.extend('KB classification outside scope: ' + path for path in sorted(status.keys() - (tracked - en_paths)))
    en_result = audit_en(en_paths)
    errors.extend(en_result['errors'])
    navigation_result = audit_navigation()
    errors.extend(navigation_result['errors'])
    reference_result = audit_references(tracked, status)
    errors.extend(reference_result['errors'])
    anchor = profile['source_commit']
    if not re.fullmatch('[a-f0-9]{40}',anchor):
        raise ValueError('source_commit must pin a full commit')
    git('merge-base','--is-ancestor',INITIAL,anchor)
    git('merge-base','--is-ancestor',anchor,'HEAD')
    # Scope exceptions are fixed by the cleanup review, independent of the editable profile.
    navigation = set('AGENTS.md README.md CORE_CONTEXT.md CURRENT_STATUS.md QUICK_INDEX.md MASTER_INDEX.md MASTER_INDEX.json 08_roadmap/TASK_CONTEXT_GUIDE.md 08_roadmap/RESUME.md 04_cards/README.md 10_asset_index/FILES.txt'.split())
    changed = git('diff','--no-renames','--name-only','--diff-filter=MDT','-z',INITIAL).decode().split('\0')
    errors.extend('original changed: '+p for p in changed if p and p not in navigation)
    initial_pins = {}
    for line in git('ls-tree',INITIAL,'07_approvals/').decode().splitlines():
        meta, path = line.split('\t')
        if path.startswith('07_approvals/REBOOT_04_'):
            initial_pins[path] = meta.split()[-1]
    prior = profile['previous_approved_profile_commit']
    history = git('log','-1','--format=%H',anchor,'--',PROFILE).decode().strip()
    if history and not prior:
        errors.append('missing previous approved profile')
    if prior:
        if git('rev-parse',prior+':'+PROFILE)!=git('rev-parse',anchor+':'+PROFILE):
            errors.append('previous profile is not the source checkpoint profile')
        git('merge-base','--is-ancestor',prior,anchor)
        previous = json.loads(git('show',prior+':'+PROFILE))
        initial_pins.update(previous['protected_blobs'])
    pins = profile['protected_blobs']
    original_paths = set(git('ls-tree','-rz','--name-only',INITIAL).decode().rstrip('\0').split('\0'))
    # Registration evidence is updated after push. The PNGs and their manifest are pinned.
    registration_reports = {
        '09_development/returns/RELIC_ASSET_REPOSITORY_REGISTRATION_REPORT_V01.md',
        '10_asset_index/RELIC_ASSET_REPOSITORY_VALIDATION_V01.json',
    }
    for path in tracked - original_paths - registration_reports:
        if (path.startswith(RELIC_DIRECTORY) or
                (re.match(r'^\d{2}_', path) and status.get(path) in ACTIVE)) and path not in pins:
            errors.append('new source missing protected blob: '+path)
    for path, oid in initial_pins.items():
        if pins.get(path)!=oid:
            errors.append('historical pin: '+path)
    for path, oid in pins.items():
        stored = git('rev-parse',anchor+':'+path).decode().strip()
        if stored!=oid or not (ROOT/path).is_file() or git('hash-object','--no-filters',path).decode().strip()!=oid:
            errors.append('protected source: '+path)
    approvals = set(profile['current_approval_paths'])
    active_approvals = {p for p in tracked if p.startswith('07_approvals/REBOOT_') and status.get(p) in ACTIVE}
    if approvals!=active_approvals or not approvals<=pins.keys():
        errors.append('approval membership')
    for path in profile['source_selectors'].values():
        if path not in pins:
            errors.append('unprotected selector: '+path)
    catalog = profile['relic_catalog']
    g0 = profile['open_items_source']
    if profile['relic_authority'] not in approvals or not {catalog,g0}<=pins.keys():
        errors.append('catalog or open-items authority')
    if catalog!=profile['source_selectors']['08_roadmap/R_R6_RELIC_ASSET_REGISTRY_APPROVED']:
        errors.append('selected catalog')
    relics = rows(catalog)
    for field in ['code','relic_id','sha256','proposed_filename']:
        unique={r[field] for r in relics}
        if len(relics)!=profile['expected_relics'] or len(unique)!=len(relics) or '' in unique:
            errors.append('relic population: '+field)
    asset_result = None
    if profile.get('relic_asset_manifest') or any(p.startswith(RELIC_DIRECTORY) for p in tracked):
        if profile.get('relic_asset_manifest') != RELIC_MANIFEST or RELIC_MANIFEST not in pins:
            errors.append('missing protected relic asset manifest')
        else:
            try:
                asset_result = audit_git('HEAD', worktree=True)
            except (ValueError, OSError, subprocess.CalledProcessError) as error:
                errors.append('relic assets: ' + str(error))
    g1_result = None
    if G1_FINAL in tracked:
        g1_profile = profile.get('combat_g1', {})
        if (g1_profile.get('final_approval') != G1_FINAL or g1_profile.get('specification') != G1_SPEC
                or g1_profile.get('recovery_archive') != G1_ARCHIVE
                or g1_profile.get('decision_sources') != DECISION_PATHS
                or not {G1_FINAL, *DECISION_PATHS.values()} <= approvals
                or not {G1_ARCHIVE, G1_SPEC, *g1_profile.get('g2_analysis', {}).values()} <= pins.keys()):
            errors.append('G1 profile routes or protected sources')
        else:
            try:
                g1_result = audit_g1()
            except (BadZipFile, IndexError, KeyError, OSError, ValueError, subprocess.CalledProcessError) as error:
                errors.append('G1 sources: ' + str(error))
    g2_result = g3_result = None
    if G2_FINAL in tracked:
        g2_profile = profile.get('g2_closeout_g3_analysis', {})
        if (g2_profile.get('final_approval') != G2_FINAL or g2_profile.get('direct_decisions') != G2_DECISIONS
                or g2_profile.get('specification') != G2_SPEC or g2_profile.get('g3_request') != G3_REQUEST
                or g2_profile.get('analysis_routes') != G3_FILES
                or not {G2_FINAL, G2_DECISIONS} <= approvals
                or not {G2_FINAL, G2_DECISIONS, G2_SPEC, G3_REQUEST, *G3_FILES.values()} <= pins.keys()):
            errors.append('G2 adoption or G3 analysis routes')
        else:
            try:
                g2_result, g3_result = audit_g2(), audit_g3()
            except (IndexError, KeyError, OSError, ValueError, subprocess.CalledProcessError) as error:
                errors.append('G2/G3 sources: ' + str(error))
    g3_approval_result = g4_result = None
    if G3_FINAL in tracked:
        g3_profile = profile.get('g3_closeout_g4_analysis', {})
        if (g3_profile.get('final_approval') != G3_FINAL or g3_profile.get('direct_decision') != G3_DECISION
                or g3_profile.get('specification') != G3_SPEC or g3_profile.get('g4_request') != G4_REQUEST
                or g3_profile.get('analysis_routes') != G4_FILES
                or not {G3_FINAL, G3_DECISION} <= approvals
                or not {*G3_SOURCES, *G4_FILES.values()} <= pins.keys()):
            errors.append('G3 adoption or G4 analysis routes')
        else:
            try:
                g3_approval_result, g4_result = audit_g3_approval(), audit_g4()
            except (IndexError, KeyError, OSError, ValueError, subprocess.CalledProcessError) as error:
                errors.append('G3/G4 sources: ' + str(error))
    ids = sorted(re.findall(r'^\|(G-OPEN-\d+)\|',read(g0),re.M))
    if ids!=profile['open_ids']:
        errors.append('open item IDs')
    for path, content in make_indexes().items():
        if (ROOT/path).read_bytes()!=content.encode():
            errors.append('index drift: '+path)
    return dict(source_commit=anchor, approval_count=len(approvals), protected_sources=len(pins),
                relics=len(relics), relic_assets=asset_result, combat_g1=g1_result, g2_closeout=g2_result,
                g3_analysis=g3_result, g3_closeout=g3_approval_result, g4_analysis=g4_result,
                open_ids=len(ids), en=en_result, navigation=navigation_result,
                references=reference_result, errors=errors)


if __name__=='__main__':
    result=audit()
    print(json.dumps(result, ensure_ascii=False,indent=2))
    sys.exit(bool(result['errors']))
