# Crops (face-free) + exports responsive WebP. Usage: python scripts/process-photos.py <source-dir>
import sys, os, json
from PIL import Image
S = sys.argv[1]; out = 'public/assets/images'
J = {  # name: (pexels id, folder, crop l,t,r,b as fractions)
 'saree-red-back': (26887687,'products',(0,.40,1,1)), 'saree-green-back': (5912108,'products',(0,.52,1,1)),
 'blouse-lace-green': (38995453,'products',(0,.50,1,1)), 'saree-black-back': (29172769,'products',(0,.40,1,1)),
 'saree-kerala-gold': (36109857,'products',(0,.42,1,1)), 'lehenga-red-walk': (36965759,'products',(0,.32,1,1)),
 'lehenga-arch-back': (13661789,'products',(.08,.42,.92,.96)), 'lehenga-ivory-back': (37476812,'products',(0,.28,1,1)),
 'lehenga-white-twirl': (40529860,'products',(0,.30,1,1)), 'lehenga-ivory-balcony': (35637857,'products',(0,.38,1,1)),
 'suit-pistachio': (28512787,'products',(0,.32,1,.9)), 'suit-lilac-back': (22064212,'products',(0,.38,1,1)),
 'suit-pink-chikankari': (22064196,'products',(0,.45,1,1)), 'suit-cream-embroidered': (20788490,'products',(0,.20,1,1)),
 'lehenga-green-birds': (28405810,'products',(0,.50,1,1)), 'tulle-twirl': (8881958,'products',(0,.30,1,1)),
 'detail-bangles-arm': (30703873,'details',(0,0,1,1)), 'detail-bangles-marigold': (8886987,'details',(0,0,1,1)),
 'detail-feet-ivory': (38712979,'details',(0,0,1,1)),
}
m = json.load(open('src/data/photos.json'))
for n,(i,f,(l,t,r,b)) in J.items():
    im = Image.open(f'{S}/p{i}.jpg').convert('RGB'); w,h = im.size
    im = im.crop((int(l*w),int(t*h),int(r*w),int(b*h))); os.makedirs(f'{out}/{f}',exist_ok=True); ws=[]
    for tw in (480,900,1400):
        if tw>im.width and ws: continue
        k=min(tw,im.width); im.resize((k,round(im.height*k/im.width)),Image.LANCZOS).save(f'{out}/{f}/{n}-{k}.webp','WEBP',quality=76,method=6); ws.append(k)
    m[n]=dict(dir=f,ws=ws,ar=round(im.width/im.height,4))
json.dump(m,open('src/data/photos.json','w'),indent=1)
