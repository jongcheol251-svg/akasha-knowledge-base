"""Verify director-approved relic PNGs against the catalog and Git objects."""
import argparse
from collections import Counter
import csv
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import re
import stat
import subprocess

ROOT = Path(__file__).resolve().parents[1]
DIRECTORY = 'assets/relics/'
CATALOG = '08_roadmap/REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_APPROVED_V04.csv'
CATALOG_BLOB = '843821a8c912e1f02ddcfd5c24eae8db9bdca087'
MANIFEST = '10_asset_index/RELIC_ASSET_MANIFEST_V01.csv'
ARCHIVE_SHA256 = 'c4105a48ddf605597a01a039789b41ad391b18d935699910c0fde65077db025f'
TOTAL_BYTES = 41_203_135
FIELD_MAP = {
    'code': 'code', 'relic_id': 'relic_id', 'name_ko': 'name_ko',
    'rarity': 'rarity', 'design_group': 'design_group',
    'repository_relative_path': 'proposed_relative_path',
    'filename': 'proposed_filename', 'approved_sha256': 'sha256',
    'approval_status': 'asset_status',
}


def git(*args, input_bytes=None):
    return subprocess.check_output(['git', *args], cwd=ROOT, input=input_bytes)


def require(condition, context):
    if not condition:
        raise ValueError(context)


def csv_rows(data):
    return list(csv.DictReader(data.decode('utf-8-sig').splitlines(keepends=True)))


def approved_rows(revision):
    require(git('rev-parse', f'{revision}:{CATALOG}').decode().strip() == CATALOG_BLOB,
            'Unexpected approved catalog blob')
    records = csv_rows(git('cat-file', 'blob', CATALOG_BLOB))
    require(len(records) == 109, 'Unexpected approved catalog size')
    for field in ('code', 'relic_id', 'proposed_filename', 'proposed_relative_path', 'sha256'):
        require(len({row[field].casefold() for row in records}) == len(records),
                f'Duplicate approved catalog field: {field}')
    require(Counter(row['rarity'] for row in records) == {'일반': 52, '희귀': 35, '특별': 22},
            'Unexpected rarities')
    require(Counter(row['design_group'] for row in records) == {
        'GENERAL_PERSONAL': 36, 'PARTY_SHARED': 20, 'JOB_EXCLUSIVE': 20,
        'CHARACTER_EXCLUSIVE': 22, 'OPERATOR_EXCLUSIVE': 11,
    }, 'Unexpected design groups')
    require(Counter(row['eligibility'].split(';')[0] for row in records)
            == {'PERSONAL': 89, 'PARTY': 20}, 'Unexpected ownership counts')
    for row in records:
        filename = row['proposed_filename']
        require(re.fullmatch(r'fl_relic_[a-z0-9_]+\.png', filename)
                and filename == row['relic_id'] + '.png'
                and row['proposed_relative_path'] == DIRECTORY + filename
                and re.fullmatch(r'[a-f0-9]{64}', row['sha256'])
                and row['asset_status'] == 'ORIGINAL_APPROVED', f'Invalid catalog row: {row["code"]}')
    return records


def local_files(directory):
    """Return exact basenames and non-PNG files, rejecting links and case collisions."""
    def reject_link(path):
        info = path.lstat()
        require(not path.is_symlink() and not (
            getattr(info, 'st_file_attributes', 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT
        ), f'Linked path: {path.name}')

    reject_link(directory)
    require(directory.is_dir(), 'Input is not a directory')
    files, extras, seen = {}, [], set()
    for path in sorted(directory.rglob('*')):
        reject_link(path)
        relative = path.relative_to(directory).as_posix()
        require(relative.casefold() not in seen, f'Case collision: {relative}')
        seen.add(relative.casefold())
        if path.is_dir():
            continue
        require(path.is_file(), f'Unexpected file type: {relative}')
        if path.suffix.lower() != '.png':
            extras.append(relative)
            continue
        require(path.name.casefold() not in files, f'Duplicate PNG filename: {path.name}')
        files[path.name.casefold()] = path
    return {path.name: path for path in files.values()}, extras


def require_inventory(actual, expected):
    missing, extra = sorted(expected - actual), sorted(actual - expected)
    require(not (missing or extra), f'Missing ({len(missing)}): {missing}, extra ({len(extra)}): {extra}')


def inspect_local(directory, records):
    from PIL import Image

    files, extras = local_files(directory)
    require_inventory(set(files), {row['proposed_filename'] for row in records})
    total = 0
    for row in records:
        name = row['proposed_filename']
        data = files[name].read_bytes()
        require(sha256(data).hexdigest() == row['sha256'], f'SHA-256 mismatch: {name}')
        with Image.open(BytesIO(data), formats=['PNG']) as image:
            image.verify()
        with Image.open(BytesIO(data), formats=['PNG']) as image:
            image.load()
            require(image.size == (1024, 1024) and image.mode == 'RGBA'
                    and image.getchannel('A').getextrema() == (0, 255),
                    f'Unexpected PNG dimensions, mode or alpha: {name}')
        total += len(data)
    require(total == TOTAL_BYTES, 'Unexpected total PNG bytes')
    return files, extras


def manifest_row(approved, data, oid):
    return {
        **{key: approved[field] for key, field in FIELD_MAP.items()},
        'width': '1024', 'height': '1024', 'format': 'PNG', 'color_mode': 'RGBA',
        'alpha_present': 'true', 'file_bytes': str(len(data)),
        'actual_sha256': sha256(data).hexdigest(), 'git_blob': oid,
        'repository_status': 'GIT_BLOB_VERIFIED', 'runtime_status': 'NOT_RUN',
        'input_source_type': 'LOCAL_DIRECTORY', 'historical_archive_sha256': ARCHIVE_SHA256,
        'archive_verification_status': 'NOT_RUN',
    }


def audit_git(revision, *, worktree=False):
    approved = approved_rows(revision)
    manifest = csv_rows(git('show', f'{revision}:{MANIFEST}'))
    by_code = {row['code']: row for row in manifest}
    require(len(manifest) == len(by_code) == len(approved), 'Unexpected manifest size')
    entries = {}
    for entry in git('ls-tree', '-rz', revision, '--', DIRECTORY).decode().split('\0'):
        if entry:
            metadata, path = entry.split('\t', 1)
            mode, kind, oid = metadata.split()
            require(mode == '100644' and kind == 'blob', f'Unexpected Git file type: {path}')
            entries[path] = oid
    require_inventory(set(entries), {row['proposed_relative_path'] for row in approved})

    total = 0
    for row in approved:
        path = row['proposed_relative_path']
        oid = entries[path]
        data = git('cat-file', 'blob', oid)
        expected = manifest_row(row, data, oid)
        require(expected['actual_sha256'] == row['sha256'], f'Git SHA-256 mismatch: {path}')
        require(by_code.get(row['code']) == expected, f'Manifest mismatch: {row["code"]}')
        if worktree:
            require((ROOT / path).read_bytes() == data, f'Worktree mismatch: {path}')
        total += len(data)
    require(total == TOTAL_BYTES, 'Unexpected Git PNG bytes')
    if worktree:
        files, extras = local_files(ROOT / DIRECTORY)
        require_inventory({path.relative_to(ROOT).as_posix() for path in files.values()}, set(entries))
        require(not extras, f'Unexpected files under {DIRECTORY}: {extras}')
    return {'revision': git('rev-parse', revision).decode().strip(),
            'png_count': len(entries), 'png_bytes': total,
            'approved_sha256_matches': len(entries), 'manifest_count': len(manifest)}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--revision', default='HEAD', help='Git revision to verify')
    parser.add_argument('--worktree', action='store_true', help='also compare the checkout to the revision')
    parser.add_argument('--input-directory', type=Path, help='verify original input with Pillow')
    args = parser.parse_args()
    try:
        if args.input_directory is None:
            result = audit_git(args.revision, worktree=args.worktree)
        else:
            files, extras = inspect_local(args.input_directory, approved_rows(args.revision))
            result = {'png_count': len(files), 'png_bytes': TOTAL_BYTES,
                      'approved_sha256_matches': len(files), 'non_png_files': extras}
        print(json.dumps({'status': 'PASS', **result}, ensure_ascii=False, indent=2))
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        print(json.dumps({'status': 'FAIL', 'error': str(error)}, ensure_ascii=False, indent=2))
        raise SystemExit(1)
