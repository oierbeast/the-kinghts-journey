import cv2,numpy as np,sys
from PIL import Image
U='/mnt/user-data/uploads/Downloads/Gemini_Generated_Image_%s.jpeg'
def recorta(k,nn,alto,O):
    I=cv2.imread(U%k).astype(np.float32);b,g,r=cv2.split(I);H,W=b.shape
    bg=np.median(I[:40].reshape(-1,3),0);d=np.linalg.norm(I-bg,axis=2);dom=g-np.maximum(r,b)
    dom0=bg[1]-max(bg[0],bg[2]);a=1-np.clip((dom-14)/(dom0*.62-14),0,1);a[d<38]=0
    m=(a>.5).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((9,9))))
    q=[i for i in range(1,n) if st[i,4]>W*H*.004];q.sort(key=lambda i:st[i,0]);print(k,'figuras',len(q),'esperadas',len(nn));assert len(q)==len(nn)
    # quitar el tinte verde del borde
    g2=np.minimum(g,np.maximum(r,b)+6);C=np.dstack([b,g2,r])
    esc=alto/max(st[i,3] for i in q)
    for i,nom in zip(q,nn):
        x,y,w,h=st[i,:4];A=(a*(l==i))[y:y+h,x:x+w];c=C[y:y+h,x:x+w]
        im=Image.fromarray(np.dstack([c[...,::-1].clip(0,255),A*255]).astype(np.uint8),'RGBA')
        bb=im.getchannel('A').point(lambda v:255 if v>30 else 0).getbbox();im=im.crop(bb);im=im.resize((max(1,round(im.width*esc)),max(1,round(im.height*esc))),Image.LANCZOS);im.save(f'{O}/{nom}.png');print(nom,im.size)
O='/home/claude/spr'
recorta('dc5d120fbc87c5e9',['traje-s','traje-e','traje-n','traje-w'],374,O)
recorta('52b0243bbbc188c6',['salitre','alba','teo','vera','hermano','gato'],340,O)
recorta('b47c08189599f3bb',['eusebio','nico','rafa','aurora','bruno','rosa','oficinista'],340,O)
import glob
W=Image.new('RGBA',(2300,800),(70,80,120,255));x=8;y=8
for n in ['traje-s','traje-e','traje-n','traje-w','salitre','alba','teo','vera','hermano','gato','eusebio','nico','rafa','aurora','bruno','rosa','oficinista']:
    i=Image.open(f'{O}/{n}.png')
    if x+i.width>2290:x=8;y+=395
    W.alpha_composite(i,(x,y));x+=i.width+14
W.convert('RGB').save('/tmp/spr.png')
