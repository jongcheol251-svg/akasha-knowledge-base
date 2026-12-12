import sys
sys.path.insert(0,'../en-qc/lib')
import numpy as np,hashlib,csv,itertools
from PIL import Image
from pathlib import Path
root=Path.home()/'Desktop/ENEMY'
rows=[];thumb=[];zones={}
for f in sorted(root.rglob('*.png')):
 im=Image.open(f);im.load()
 g=f.parent.name;s=f.stem.replace('GAURD','GUARD').replace(' ','_')
 a=np.asarray(im)[:,:,3]; h,w=a.shape
 y,x=np.where(a>=128); box=np.array([min(x),min(y),max(x),max(y)],float)/w
 cx=(box[2]+box[0])/2;foot=box[3];size=box[3]-box[1]
 if s=='BASE':base=(cx,foot,size)
 b=np.array(im.convert('RGBa').resize((32,32)),float)/255;thumb.append(b)
 if g=='H-B02':zones[s]=np.array(im.convert('RGBa').resize((256,256)),float)
 edge=[a[:,0],a[0],a[:,-1],a[-1]]
 rows.append([g,s,f.relative_to(root).as_posix(),hashlib.sha256(f.read_bytes()).hexdigest(),f.stat().st_size,im.format,im.mode,w,h,a.min(),a.max(),((a>0)&(a<255)).sum(),max(t.max() for t in edge),''.join(k for k,t in zip('LTRB',edge) if t.max()>=128),str(a[::h-1,::w-1].flatten().tolist()),*np.round([*box,cx-base[0],foot-base[1],size/base[2],(a[int(.85*h):]>0).mean()],4)])
t=np.stack(thumb).reshape(len(rows),-1);z=(t*t).mean(1);m=np.sqrt(np.maximum(0,z[:,None]+z[None,:]-2*t@t.T/t.shape[1]));np.fill_diagonal(m,10)
with open('../en-qc/qc.csv','w',newline='',encoding='utf8') as o:
 c=csv.writer(o);c.writerow('group state original sha256 bytes format mode width height alphaMin alphaMax translucent edgeMax edge128 corners left top right bottom deltaCenter deltaGround heightRatio lowerAlphaCoverage nearest rmse derivative'.split())
 for r,v in zip(rows,m):c.writerow(r+[rows[v.argmin()][2],round(v.min(),6),'NONE'])
with open('../en-qc/zones.txt','w') as o:
 for k in range(4):
  for combo in itertools.combinations('ABC',k):
   masks=[np.abs(zones['ZONE_'+i+'_DOWN']-zones['BASE']).max(2)>32 for i in combo]
   print(''.join(combo) or 'BASE',*[int(a.sum()) for a in masks], 'overlap',int((sum(masks)>1).sum()) if masks else 0,file=o)
