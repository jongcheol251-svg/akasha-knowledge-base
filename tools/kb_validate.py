"""Validate live KB references, with historical exceptions pinned to the cleanup review."""
import argparse
import hashlib
import json
import re
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path, PurePosixPath
from urllib.parse import unquote

sys.dont_write_bytecode = True
from kb_index import ROOT, MASTER, read, rows

CLEANUP_SOURCE = '5a1f3faba221e1d50092f7cb8fd1e7030ef7fd00'
CLEANUP_REVIEW = 'e788294d0c2b3e7fd08e9eae4b630d5f2a548d3b'
REFERENCE_MAP = 'CURRENT_REFERENCE_MAP.json'


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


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
            same_package = any((PurePosixPath(origin).parent/dest).as_posix()==original['source'] for origin in origins)
            same_return = any(PurePosixPath(origin).parent==PurePosixPath(original['source']).parent for origin in origins)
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
        for commit in git('log',CLEANUP_SOURCE,'--format=%H','--',path).decode().split():
            ref = commit+':'+path
            if sha(git('show',ref))==digest:
                revisions[path,digest] = ref
                break
    for v in source_errors:
        mapped.append(dict(kind='HISTORICAL_DERIVED_HASH',file_status=status[v['path']],
                           route=v['derived_path'],target_status=status[v['derived_path']],
                           verified_historical_ref=revisions.get((v['derived_path'],v['recorded_sha256'])),**v))
    return mapped


def relative_paths(source, destination):
    path = (ROOT / source).parent / destination
    return path.resolve().relative_to(ROOT).as_posix()


def audit_navigation():
    resume = '08_roadmap/RESUME.md'
    status = 'CURRENT_STATUS.md'
    resume_text, status_text = read(resume), read(status)
    resume_stage = resume_text.partition('\n')[0].partition(' · ')[2]
    current_stage = status_text.partition('\n')[0].partition(' · ')[2]
    errors = []
    if not resume_stage or resume_stage != current_stage:
        errors.append('resume stage does not match current status')
    required = {
        'AGENTS.md', 'CORE_CONTEXT.md', status, 'QUICK_INDEX.md',
        'ACTIVE_SOURCE_REGISTRY.json', '08_roadmap/TASK_CONTEXT_GUIDE.md',
    }
    links = {}
    for source, content in ((resume, resume_text), (status, status_text)):
        links[source] = set()
        for line, target in markdown_refs(content):
            try:
                links[source].add(relative_paths(source, target))
            except ValueError:
                errors.append(f'navigation link outside repository: {source}:{line} -> {target}')
    errors.extend('missing resume route: ' + path for path in sorted(required - links[resume]))
    if resume not in links[status]:
        errors.append('current status does not link to resume')
    if not any(path.startswith('09_development/returns/') and 'IMPLEMENTATION_REPORT' in path
               for path in links[resume] & links[status]):
        errors.append('resume and current status do not share an implementation report')
    if ('NOT_RUN' in resume_text) != ('NOT_RUN' in status_text):
        errors.append('resume and current status disagree about NOT_RUN')
    return dict(stage=resume_stage, errors=errors)


def audit_external_assets(tracked):
    matching, index_only = 0, 0
    errors = []
    for row in rows('EXTERNAL_ASSET_ACCESS.csv'):
        locator = row['registry'] + ':' + row['locator']
        paths = row['matching_tracked_paths'].split(' | ') if row['matching_tracked_paths'] else []
        expected = row['expected_sha256']
        if not re.fullmatch(r'[a-f0-9]{64}', expected):
            errors.append('invalid asset hash: ' + locator)
        if row['access'] == 'MATCHING_REPO_BYTES' and paths:
            matching += 1
            for path in paths:
                if path not in tracked or not (ROOT/path).is_file() or sha((ROOT/path).read_bytes()) != expected:
                    errors.append('asset bytes: ' + locator + ' -> ' + path)
        elif row['access'] == 'INDEX_ONLY' and not paths:
            index_only += 1
        else:
            errors.append('asset access classification: ' + locator)
    return dict(matching_repo_bytes=matching, index_only=index_only, errors=errors)


def build_reference_report(tracked, status):
    master = json.loads(read(MASTER))
    oldmaster = json.loads(git('show', f'{CLEANUP_SOURCE}:{MASTER}'))
    reviewed = json.loads(git('show', f'{CLEANUP_REVIEW}:{REFERENCE_MAP}'))
    known_broken = Counter((r['path'], r['old_target']) for r in reviewed if 'old_target' in r)
    known_hashes = {
        (r['path'], r['row'], r['derived_path'], r['recorded_sha256'])
        for r in reviewed if r['kind'] == 'HISTORICAL_DERIVED_HASH'
    }
    errors = []
    by_name = defaultdict(list)
    for path in git('ls-tree', '-rz', '--name-only', CLEANUP_SOURCE).decode().rstrip('\0').split('\0'):
        by_name[PurePosixPath(path).name].append(path)
    by_checkpoint = defaultdict(set)
    for row in oldmaster:
        if row.get('checkpoint_path'):
            by_checkpoint[row['checkpoint_path']].add(row['path'])
    archive = defaultdict(list)
    for row in json.loads(read('10_asset_index/ASSETS.json')):
        archive[row['filename']].append(row['location'])

    tracked_directories = {parent.as_posix() for path in tracked for parent in PurePosixPath(path).parents}
    broken = []
    for source in sorted(tracked):
        if not source.endswith('.md') or not (ROOT/source).is_file():
            continue
        for line, target in markdown_refs(read(source)):
            try:
                path = relative_paths(source, target)
            except ValueError:
                errors.append(f'reference outside repository: {source}:{line} -> {target}')
                continue
            if (path in tracked and (ROOT/path).is_file()) or (path in tracked_directories and (ROOT/path).is_dir()):
                continue
            key = (source, target)
            if not known_broken[key]:
                errors.append(f'broken reference: {source}:{line} -> {target}')
                continue
            known_broken[key] -= 1
            name = PurePosixPath(target).name
            row = dict(path=source, line=line, target=target)
            if target in by_checkpoint:
                row['checkpoint_lookup'] = sorted(by_checkpoint[target])
            elif name in by_name:
                row['filename_candidates'] = sorted(by_name[name])
            elif name in archive:
                row['external_index_candidates'] = archive[name]
            broken.append(row)

    source_errors = []
    existing_ids = {row['id'] for row in master}
    for src in sorted(path for path in tracked if re.fullmatch(r'02_characters/[^/]+/SOURCE_MAP\.json', path)):
        for number, row in enumerate(json.loads(read(src)), 1):
            derived = row['derived_path']
            recorded = row['derived_sha256']
            if derived not in tracked or not (ROOT/derived).is_file() or row['source_document_id'] not in existing_ids:
                errors.append(f'invalid source-map route: {src}:{number} -> {derived}')
                continue
            current = sha((ROOT/derived).read_bytes())
            if current == recorded:
                continue
            if (src, number, derived, recorded) not in known_hashes:
                errors.append(f'unreviewed source-map hash: {src}:{number} -> {derived}')
                continue
            source_errors.append(dict(path=src, row=number, derived_path=derived,
                                      recorded_sha256=recorded, current_sha256=current))

    mapping = reference_map(broken, source_errors, status, oldmaster)
    for row in mapping:
        if row['kind'] == 'HISTORICAL_DERIVED_HASH' and not row['verified_historical_ref']:
            errors.append(f"unverified historical source: {row['path']}:{row['row']}")
    return mapping, errors


def audit_references(tracked, status):
    mapping, errors = build_reference_report(tracked, status)
    if json.loads(read(REFERENCE_MAP)) != mapping:
        errors.append('reference map drift')
    assets = audit_external_assets(tracked)
    return dict(reviewed_older_links=sum('old_target' in row for row in mapping),
                unresolved_older_links=sum(row['kind'] == 'UNKNOWN' for row in mapping),
                verified_historical_hashes=sum(bool(row.get('verified_historical_ref')) for row in mapping),
                external_assets=assets, errors=errors + assets['errors'])


if __name__ == '__main__':
    from kb_current import audit, tracked_paths, classifications

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--references', action='store_true', help='print the current reference map as JSON')
    args = parser.parse_args()
    if args.references:
        result, errors = build_reference_report(tracked_paths(), classifications())
        for error in errors:
            print(error, file=sys.stderr)
    else:
        result = audit()
        errors = result['errors']
    print(json.dumps(result, ensure_ascii=False, indent=2))
    sys.exit(bool(errors))
