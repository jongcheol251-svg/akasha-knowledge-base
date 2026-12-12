"""Run after reboot04-build.py. Append the sandbox without touching shipping menus."""
from pathlib import Path
import json,base64,sys
g=Path(__file__).resolve().parents[1]
d=g/'dist'
def read(f):return f.read_text(encoding='utf8')
def ui(offline):
 data={f'en11/{f.name}':'data:image/png;base64,'+base64.b64encode(f.read_bytes()).decode() for f in sorted((d/'en11').glob('*.png'))} if offline else {}
 assert not offline or len(data)==322
 return '<style>'+read(d/'en11.css')+'</style><script>globalThis.EN11Images='+json.dumps(data)+';\n'+read(d/'js/en11-portraits.js')+'\n'+read(d/'js/en11-ui.js')+'</script>'
for offline,f,out in [(False,d/'reboot04.html',d/'en11.html'),(True,g/'FAR_LIGHT_REBOOT_04_DEVELOPMENT.html',Path(sys.argv[1]))]:
 src=read(f)
 assert src.count('</body>')==1
 out.write_bytes(src.replace('</body>',ui(offline)+'</body>').encode())
 print(out.name,out.stat().st_size)
