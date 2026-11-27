"""Rebuild v1.4 master from v1.3 master, v1.4 CORE update, and original V12 screenshots ZIP.
Usage: python AKASHA_CHECKPOINT_v1.4_REBUILD.py MASTER_V13.zip UPDATE_CORE_V14.zip FAR_LIGHT_MONITOR_V12_SCREENSHOTS.zip
If you only have the v1.2 master and v1.3 update packs, first run the previous v1.3 rebuild script.
Inputs are never modified. All manifest members must match byte sizes and SHA-256.
"""
from pathlib import Path
import hashlib, sys, zipfile
if len(sys.argv) != 4: raise SystemExit(__doc__)
base, core, shot = map(Path,sys.argv[1:]); out=Path('AKASHA_MASTER_CHECKPOINT_v1.4_FAR_LIGHT.zip'); tmp=out.with_suffix('.zip.tmp')
if out.exists() or tmp.exists(): raise SystemExit('Output or temporary file exists; rename before rebuilding.')
sha=lambda b:hashlib.sha256(b).hexdigest()
def parse(data):
    return {n:(h,int(sz)) for h,sz,n in (row.split('\t',2) for row in data.decode('utf-8').splitlines()[1:])}
with zipfile.ZipFile(base) as a, zipfile.ZipFile(core) as b:
    if len(a.namelist())!=len(set(a.namelist())) or len(b.namelist())!=len(set(b.namelist())):raise SystemExit('Duplicate ZIP entries')
    previous=parse(a.read('MANIFEST_SHA256.tsv'))
    if set(previous)!=set(a.namelist())-{'MANIFEST_SHA256.tsv'}:raise SystemExit('Invalid v1.3 manifest')
    for n,(h,sz) in previous.items():
        d=a.read(n)
        if len(d)!=sz or sha(d)!=h:raise SystemExit('v1.3 mismatch: '+n)
    entries={('00_management/history/v1.3/'+n if n in ('START_HERE.md','MANIFEST_SHA256.tsv') else n):(a,n) for n in a.namelist()}
    for n in b.namelist():
        if n in entries:raise SystemExit('Unexpected overwrite: '+n)
        entries[n]=(b,n)
    screen='06_codex/returns/reboot03_2/FAR_LIGHT_MONITOR_V12_SCREENSHOTS.zip'
    if screen in entries:raise SystemExit('Unexpected duplicate screenshot')
    entries[screen]=(None,shot)
    expected=parse(b.read('MANIFEST_SHA256.tsv'))
    if len(expected)!=340 or set(entries)-{'MANIFEST_SHA256.tsv'}!=set(expected):raise SystemExit('Invalid merged manifest entries')
    def read(item):
        z,n=item; return z.read(n) if z is not None else n.read_bytes()
    for n,(h,sz) in expected.items():
        data=read(entries[n]);
        if len(data)!=sz or sha(data)!=h:raise SystemExit('Merged input mismatch: '+n)
    try:
        with zipfile.ZipFile(tmp,'x',compression=zipfile.ZIP_DEFLATED,compresslevel=3) as dst:
            for n,v in entries.items():dst.writestr(n,read(v),compress_type=zipfile.ZIP_STORED if n.lower().endswith(('.zip','.png','.jpg','.pdf','.gif','.woff2')) else zipfile.ZIP_DEFLATED)
        with zipfile.ZipFile(tmp) as dst:
            if set(dst.namelist())!=set(entries):raise RuntimeError('Output members mismatch')
            for n,(h,sz) in expected.items():
                data=dst.read(n)
                if len(data)!=sz or sha(data)!=h:raise RuntimeError('Output mismatch: '+n)
        tmp.rename(out)
    finally:
        if tmp.exists():tmp.unlink()
print(f'Created {out} with {len(expected)} verified manifest members. Input archives unchanged.')
