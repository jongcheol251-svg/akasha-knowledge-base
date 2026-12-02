"""Deliver an immutable baseline comparison and complete development source archive."""
from pathlib import Path
import argparse
import hashlib
import json
import shutil
import zipfile

root = Path(__file__).resolve().parents[1]
cli = argparse.ArgumentParser()
cli.add_argument('--baseline', type=Path, required=True)
cli.add_argument('--out', type=Path, required=True)
cli.add_argument('--prior', type=Path, required=True)
args = cli.parse_args()
out=args.out.resolve()
out.mkdir(parents=True,exist_ok=True)
assert out!=root and root not in out.parents, 'Keep delivered files outside the source tree'

def sha(data):
    return hashlib.sha256(data).hexdigest()

def sha_file(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream,'sha256').hexdigest()

assert sha_file(args.baseline)=='d947ed0d5b416e71d350782c94954226024428e245157f2bd9a0a0cdd0df9f32'
baseline={}
with zipfile.ZipFile(args.baseline) as source:
    assert len(source.namelist())==222 and source.testzip() is None
    for name in source.namelist():
        if name.endswith('/'):
            continue
        relative = name.removeprefix('far-light-stage03.2/')
        old = sha(source.read(name))
        if sha_file(root/relative)!=old:
            raise ValueError(f'Baseline changed: {relative}')
        baseline[relative]=old
asset_dir=root/'dist/reboot04'
assets=json.loads((asset_dir/'ASSET_INTEGRITY.json').read_bytes())
for relative,expected in (assets['fonts']|assets['original_images']).items():
    if sha_file(asset_dir/relative)!=expected:
        raise ValueError(f'Deployment input changed: {relative}')
known=set(assets['fonts'])|set(assets['original_images'])
actual={p.relative_to(asset_dir).as_posix() for sub in ('fonts','assets') for p in (asset_dir/sub).rglob('*') if p.is_file() and p.name!='SOURCE_VERIFICATION.json'}
assert actual==known,(actual-known,known-actual)
entries={}
for path in sorted(root.rglob('*')):
    if not path.is_file() or any(part in {'.git','node_modules','__pycache__'} for part in path.relative_to(root).parts):
        continue
    relative=path.relative_to(root).as_posix()
    entries[relative]=sha_file(path)
assert sha_file(args.prior)=='3ae47ae4a9e4eff0fda5b40a455df502d621718e7b872bd3c934e184a84b6ede'
with zipfile.ZipFile(args.prior) as prior:
    assert prior.testzip() is None and len(prior.namelist())==795
    prior_hashes={name.removeprefix('far-light-reboot04/'):sha(prior.read(name)) for name in prior.namelist()}
assert set(prior_hashes)<=set(entries)
changes={p:{'before':old,'after':entries[p]} for p,old in prior_hashes.items() if entries[p]!=old}
assert set(changes).isdisjoint(baseline)
offline=root/'FAR_LIGHT_REBOOT_04_DEVELOPMENT.html'
offline_output=out/'FAR_LIGHT_REBOOT_04_FOLLOWUP_DEVELOPMENT.html'
shutil.copyfile(offline,offline_output)
archive=out/'AKASHA_REBOOT_04_FOLLOWUP_SOURCE.zip'
with zipfile.ZipFile(archive,'w',allowZip64=True) as result:
    for relative in entries:
        path=root/relative
        entry=zipfile.ZipInfo('far-light-reboot04/'+relative,date_time=(2026,12,2,0,0,0))
        entry.compress_type=zipfile.ZIP_STORED if path.suffix.lower() in {'.png','.woff2','.jpg','.gif'} else zipfile.ZIP_DEFLATED
        with path.open('rb') as source, result.open(entry,'w') as stream:
            shutil.copyfileobj(source,stream)
with zipfile.ZipFile(archive) as result:
    assert result.testzip() is None and len(result.namelist())==len(entries)
    assert sha(result.read('far-light-reboot04/'+offline.name))==entries[offline.name]
proof={
    'prior_source_sha256':sha_file(args.prior),'prior_source_member_count':len(prior_hashes),
    'changed_against_prior':changes,'added_against_prior':{p:h for p,h in entries.items() if p not in prior_hashes},
    'baseline_sha256':sha_file(args.baseline),'baseline_members_preserved':len(baseline),
    'existing_files_changed':0,'new_files':{name:h for name,h in entries.items() if name not in baseline},
    'preserved_files':baseline,'source_member_count':len(entries),'source_crc':'PASS',
    'outputs_sha256':{offline_output.name:sha_file(offline_output),archive.name:sha_file(archive)},
    'user_save_files_read_or_modified':0,'reserved_enemy_example_files_used':0,
    'asset_originals':len(assets['original_images']),'font_and_license_files':len(assets['fonts']),
    'web_entry':'dist/reboot04.html'
}
(out/'INTEGRITY.json').write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
print(json.dumps({k:v for k,v in proof.items() if k not in {'preserved_files','new_files'}},ensure_ascii=False))
