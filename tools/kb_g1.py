"""Check the adopted G1 specification and the byte-preserved recovery package."""
from collections import Counter
import csv
from hashlib import sha256
from io import BytesIO
import json
import re
import sys
from zipfile import BadZipFile, ZipFile

sys.dont_write_bytecode = True
from kb_index import ROOT
from kb_relic_assets import git, require

RECOVERY = '09_development/history/reboot04_g1/'
ARCHIVE = RECOVERY + 'AKASHA_G1_SOURCE_RECOVERY_V01.zip'
SPEC = '08_roadmap/REBOOT_04_G_G1_COMBAT_ENGINE_INTEGRATION_DRAFT_V01.md'
FINAL = '07_approvals/REBOOT_04_G_G1_FINAL_INTEGRATION_APPROVED_V01.md'
APPROVAL_BASE = '7e0744d1e37f546d26af4d095761fdcf2c05c136'
DECISIONS = {
    'D01': 'D01_DAMAGE_BYPASS', 'D02': 'D02_CARD_COST', 'D03': 'D03_STATUS_REACTION',
    'D04': 'D04_STACK_KO', 'D04-ADD': 'D04_RISHA_DAMAGE_INTERCEPTION',
    'D05': 'D05_SETTLEMENT_ENEMY', 'D06': 'D06_RNG_SAVE', 'D07': 'D07_OPEN_ITEMS',
}
DECISION_PATHS = {
    key: f'07_approvals/REBOOT_04_G_G1_{name}_APPROVED_V01.md'
    for key, name in DECISIONS.items()
}


def read_rows(data):
    return list(csv.DictReader(data.decode('utf-8-sig').splitlines(keepends=True)))


def audit_g1():
    def read(path):
        return (ROOT / path).read_bytes()

    final = read(FINAL).decode('utf-8-sig')
    checkpoint = read(RECOVERY + 'CHECKPOINT_APPROVED.txt').decode('utf-8-sig')
    spec_bytes = read(SPEC)
    spec = spec_bytes.decode('utf-8-sig')
    archive = read(ARCHIVE)
    require(sha256(read(FINAL)).hexdigest() in checkpoint, 'G1 final approval SHA-256')
    for raw in (spec_bytes, archive):
        digest = sha256(raw).hexdigest()
        require(digest in final and digest in checkpoint, 'G1 adopted source SHA-256')
    require(APPROVAL_BASE in final and APPROVAL_BASE in checkpoint, 'G1 approval base')

    with ZipFile(BytesIO(archive)) as recovery:
        expected_members = {
            'README.md', 'open_index.csv', 'source_manifest.csv', 'test_index.csv',
            *(f'originals/답변 {i}.txt' for i in range(1, 15)),
            *(f'decisions/{key}.md' for key in DECISIONS),
        }
        require(len(recovery.namelist()) == len(expected_members)
                and set(recovery.namelist()) == expected_members
                and recovery.testzip() is None, 'G1 recovery inventory or CRC')
        for name in ('README.md', 'open_index.csv', 'source_manifest.csv', 'test_index.csv'):
            require(recovery.read(name) == read(RECOVERY + name), f'G1 recovery copy: {name}')
        originals = {}
        for row in read_rows(recovery.read('source_manifest.csv')):
            name = row['source']
            raw = recovery.read('originals/' + name)
            lines = raw.decode('utf-8-sig').splitlines()
            require(name not in originals and sha256(raw).hexdigest() == row['sha256']
                    and len(raw) == int(row['bytes']) and len(lines) == int(row['lines']),
                    f'G1 original SHA-256, length or lines: {name}')
            originals[name] = lines
        require(len(originals) == 14, 'G1 original count')
        excerpts = 0
        for key, path in DECISION_PATHS.items():
            raw = read(path)
            require(raw == recovery.read(f'decisions/{key}.md'), f'G1 decision copy: {key}')
            source = None
            for line in raw.decode('utf-8-sig').splitlines():
                header = re.search(r'^## .*?(답변 \d+\.txt) L\d+', line)
                if header:
                    source = header[1]
                numbered = re.fullmatch(r'(\d+): (.*)', line)
                if numbered:
                    n = int(numbered[1])
                    require(source in originals and originals[source][n-1] == numbered[2],
                            f'G1 excerpt {key}, {source}:{n}')
                    excerpts += 1
        tests = read_rows(recovery.read('test_index.csv'))
        opened = read_rows(recovery.read('open_index.csv'))
        require(len(tests) == len({row['test_id'] for row in tests}) == 152
                and all(row['execution_status'] == 'NOT_RUN' for row in tests), 'G1 test listing')
        require(len(opened) == 36 and {row['open_id'] for row in opened}
                == {f'G-OPEN-{i:02d}' for i in range(1, 37)}, 'G1 open item listing')
        for row in tests + opened:
            source = originals[row['source']][int(row['line'])-1]
            require(source.strip() == row['original_table_row'].strip(),
                    f'G1 index excerpt {row["source"]}:{row["line"]}')

    decision_section = spec.split('## 10.', 1)[1].split('## 11.', 1)[0]
    identifiers = re.findall(r'^\| (D0[1-7](?:-ADD)?-\d+) \|', decision_section, re.M)
    counts = dict(zip(DECISIONS, (3, 5, 5, 5, 4, 4, 6, 3)))
    require(len(set(identifiers)) == len(identifiers) == 35
            and Counter(item.rsplit('-', 1)[0] for item in identifiers) == counts,
            'G1 decision ID population')
    finals = re.findall(r'^G1-FINAL-(0[1-3]): 승인$', final, re.M)
    require(finals == ['01', '02', '03'], 'G1 direct final decisions')

    base_refs = re.findall(r'^\| [^|]+ \| ([^|]+?) \| ([a-f0-9]{40}) \|', spec, re.M)
    require(len(base_refs) == len({path for path, _ in base_refs}) == 31, 'G1 base reference population')
    for path, oid in base_refs:
        require(git('rev-parse', f'{APPROVAL_BASE}:{path}').decode().strip() == oid,
                f'G1 referenced base blob: {path}')
    return dict(status='PASS', approval_base=APPROVAL_BASE, decisions=len(identifiers),
                final_decisions=len(finals), originals=len(originals), excerpt_lines=excerpts,
                historical_base_blob_references=len(base_refs), tracked_open_ids=len(opened),
                test_status='NOT_RUN', planned_tests=len(tests),
                spec_sha256=sha256(spec_bytes).hexdigest(), recovery_sha256=sha256(archive).hexdigest())


if __name__ == '__main__':
    try:
        result = audit_g1()
    except (BadZipFile, IndexError, KeyError, OSError, ValueError) as error:
        result = dict(status='FAIL', error=str(error))
    print(json.dumps(result, ensure_ascii=False, indent=2))
    raise SystemExit(result['status'] != 'PASS')
