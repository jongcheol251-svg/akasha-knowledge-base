"""Rebuild AKASHA v1.3 from v1.2 and both v1.3 update packs. Never modifies inputs.
Usage: python AKASHA_CHECKPOINT_v1.3_REBUILD.py MASTER_V12.zip UPDATE_CORE.zip UPDATE_HISTORY.zip
"""
import hashlib, sys, zipfile, pathlib
if len(sys.argv)!=4: raise SystemExit(__doc__)
base,core,history=map(pathlib.Path,sys.argv[1:]); out=pathlib.Path('AKASHA_MASTER_CHECKPOINT_v1.3_FAR_LIGHT.zip')
if out.exists(): raise SystemExit(f'Output already exists: {out}')
sha=lambda x:hashlib.sha256(x).hexdigest()
if sha(base.read_bytes())!='55a6a842ffa425d42e29157b9c89626b64b5df45be459cd3b8cfa9db34d15d27':raise SystemExit('Wrong v1.2 master file')
with zipfile.ZipFile(base) as a,zipfile.ZipFile(core) as b,zipfile.ZipFile(history) as c:
    entries={}
    for n in a.namelist():
        k='00_management/history/v1.2/'+n if n in ('START_HERE.md','MANIFEST_SHA256.tsv') else n
        entries[k]=(a,n)
    for z in (b,c):
        for n in z.namelist():
            if n in entries:raise SystemExit('Duplicate: '+n)
            entries[n]=(z,n)
    manifest=b.read('MANIFEST_SHA256.tsv').decode().splitlines()[1:]
    expected={n:(h,int(size)) for h,size,n in (row.split('\t',2) for row in manifest)}
    if set(entries)-{'MANIFEST_SHA256.tsv'}!=set(expected):raise SystemExit('Missing or extra entries')
    for n,(h,size) in expected.items():
        z,k=entries[n];data=z.read(k)
        if len(data)!=size or sha(data)!=h:raise SystemExit('Mismatch: '+n)
    temp=out.with_suffix('.zip.tmp')
    if temp.exists():raise SystemExit('Temporary output exists; remove or rename it first.')
    try:
        with zipfile.ZipFile(temp,'x',compression=zipfile.ZIP_DEFLATED,compresslevel=3) as dst:
            for n,(z,k) in entries.items():dst.writestr(n,z.read(k),compress_type=zipfile.ZIP_STORED if n.lower().endswith(('.zip','.png','.jpg','.pdf','.gif','.woff2')) else zipfile.ZIP_DEFLATED)
        with zipfile.ZipFile(temp) as z:
            if set(z.namelist())!=set(entries):raise RuntimeError('Rebuilt entries mismatch')
            for n,(h,size) in expected.items():
                data=z.read(n)
                if len(data)!=size or sha(data)!=h:raise RuntimeError('Rebuilt mismatch: '+n)
        temp.rename(out)
    finally:
        if temp.exists():temp.unlink()
print(f'Verified {len(expected)} entries; created {out}. ZIP container hash can differ from original build; manifest contents are authoritative.')
