import cv2,numpy as np,os
from PIL import Image
I='/home/claude/isla/';P='/home/claude/fase5/ciudad/'
def fuera(k,umb=24,q=.72):
    A=cv2.imread(I+k+'.png').astype(np.float32);b,g,r=cv2.split(A);bg=np.median(A[:40].reshape(-1,3),0);dom=g-np.maximum(r,b);d0=bg[1]-max(bg[0],bg[2])
    a=1-np.clip((dom-umb)/(d0*q-umb),0,1);a[np.linalg.norm(A-bg,axis=2)<38]=0;a[a<.06]=0
    C=np.dstack([r,np.minimum(g,np.maximum(r,b)+6),b]).clip(0,255);return Image.fromarray(np.dstack([C,a*255]).astype(np.uint8),'RGBA')
box=lambda i,t=40:i.getchannel('A').point(lambda v:255 if v>t else 0).getbbox()
os.makedirs(P+'isla',exist_ok=True)
c=fuera('cosas');A=np.asarray(c.getchannel('A'));m=(A>100).any(0);s=[];a=None
col=np.convolve(m,np.ones(25),'same')>0
for x,v in enumerate(list(col)+[False]):
    if v and a is None:a=x
    if not v and a is not None:
        if x-a>120:s.append((a,x))
        a=None
print(s)
for (a,b),n,H,des in zip(s,('corbata','corbata-mano','roca1','roca2','huella'),(190,300,200,200,200),('pers/corbata','playa/corbata','playa/roca1','playa/roca2','playa/huella')):
    i=c.crop((a,0,b,c.height));i=i.crop(box(i));i=i.resize((round(i.width*H/i.height),H),Image.LANCZOS);i.save(P+des+'.webp',quality=90,method=6);print(n,i.size)
i=fuera('barca');i=i.crop(box(i));i=i.resize((1000,round(i.height*1000/i.width)),Image.LANCZOS);i.save(P+'isla/barca.webp',quality=90,method=6);print('barca',i.size)
i=fuera('rey');i=i.crop(box(i));i=i.resize((round(i.width*1700/i.height),1700),Image.LANCZOS);i.save(P+'isla/rey.webp',quality=88,method=6);print('rey',i.size)
for k,w,d in(('llegada',2000,'isla/llegada'),('ciudad',2200,'isla/ciudad'),('suelo',1000,'playa/suelo')):
    i=Image.open(I+k+'.png').convert('RGB');i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(P+d+'.webp',quality=84,method=6)
i=Image.open('/mnt/user-data/uploads/Downloads/Gemini_Generated_Image_290fe783c584430a.jpeg').convert('RGB');print(i.size);i.save(P+'isla/mapa.webp',quality=86,method=6)
f=Image.open('/mnt/user-data/outputs/charlas/fondos/fondo-isla-playa.webp').convert('RGB').resize((900,1600),Image.LANCZOS);f.save(P+'charlas/f-isla-playa.webp',quality=80,method=6)
os.system('ls -la '+P+'isla '+P+'playa | awk \'{print $5,$9}\'')
