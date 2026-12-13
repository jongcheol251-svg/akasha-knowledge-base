import http.server,threading,subprocess,sys,functools
from pathlib import Path
class Local(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Local,directory='dist')) as s:
 threading.Thread(target=s.serve_forever,daemon=True).start()
 for name in sys.argv[1:]:
  script=name if name in ['extra','input','sweep','visual'] else 'browser'
  subprocess.run(['node',str(Path(__file__).with_name('ri-'+script+'.cjs')),name,f'http://127.0.0.1:{s.server_port}/reboot04.html'],check=True)
 s.shutdown()
