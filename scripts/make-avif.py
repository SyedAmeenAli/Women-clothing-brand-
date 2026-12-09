"""Adds 360w WebP and AVIF (360/480/900/1400) variants next to every WebP in public/assets/images and updates photos.json.
Source = the existing 1400px WebP (already face-safe cropped). Usage: python scripts/make-avif.py"""
import json, os
from PIL import Image
J='src/data/photos.json'; R='public/assets/images'; m=json.load(open(J)); missing=[]
for name,v in m.items():
    d=f"{R}/{v['dir']}"; f=f"{d}/{name}-1400.webp"
    if not os.path.exists(f): print('MISSING (dropping from manifest):',name); missing.append(name); continue
    src=Image.open(f).convert('RGB')
    for w in (360,480,900,1400):
        im=src if w==1400 else src.resize((w,round(src.height*w/src.width)),Image.LANCZOS)
        if w==360: im.save(f"{d}/{name}-360.webp",'WEBP',quality=74,method=6)
        im.save(f"{d}/{name}-{w}.avif",'AVIF',quality=52,speed=6)
    v['ws']=sorted(set(v['ws'])|{360}); v['avif']=True
[m.pop(n) for n in missing]
json.dump(m,open(J,'w'),indent=1)
tot=lambda e:sum(os.path.getsize(os.path.join(dp,f)) for dp,_,fs in os.walk(R) for f in fs if f.endswith(e))
print('webp KB',tot('.webp')//1024,'avif KB',tot('.avif')//1024)
