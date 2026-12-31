"""Saca los dibujos del despertar (ciudad/escenas) y del vagon (ciudad/metro) de las pinturas de Gemini.
   Uso, desde la raiz del proyecto: python3 editor/herramientas/recorta_despertar.py"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
S='editor/s/';E='ciudad/escenas/';M='ciudad/metro/'
def llave(p):
    """quita el magenta y limpia el borde rosa"""
    a=np.asarray(Image.open(p).convert('RGB')).astype(np.float32);r,g,b=a[...,0],a[...,1],a[...,2]
    m=np.clip((np.minimum(r,b)-g)/255,0,1);al=1-np.clip((m-.10)/.62,0,1)
    k=np.maximum(al,.02)[...,None];c=np.clip((a-(1-k)*np.array([255,0,255]))/k,0,255)
    t=np.clip(np.minimum(c[...,0],c[...,2])-c[...,1]-6,0,255);c[...,0]-=t;c[...,2]-=t
    al[al<.04]=0;return Image.fromarray(np.dstack([np.clip(c,0,255),al*255]).astype(np.uint8),'RGBA')
def tira(p,cortes,alto,sal):
    i=llave(p);H=[i.crop((int(a*i.width),0,int(b*i.width),i.height)) for a,b in cortes]
    H=[h.crop(h.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()) for h in H]
    e=alto/max(h.height for h in H);H=[h.resize((round(h.width*e),round(h.height*e)),Image.LANCZOS) for h in H]
    w=max(h.width for h in H)+8;R=Image.new('RGBA',(w*len(H),alto+4),(0,0,0,0))
    for k,h in enumerate(H):R.paste(h,(w*k+(w-h.width)//2,alto+2-h.height))
    R.save(sal,quality=88,method=6);print(sal,R.size,'casilla',w,[h.size for h in H])
T=(1920,1080)
Image.open(S+'escenas/dormido.jpeg').convert('RGB').resize(T,Image.LANCZOS).save(E+'dormido.webp',quality=84,method=6)
l=Image.open(S+'escenas/lecho.jpeg').convert('RGB');l.resize(T,Image.LANCZOS).save(E+'lecho.webp',quality=84,method=6)
"""la manta va aparte, por delante del caballo"""
B=[(200,1512),(300,1400),(360,1345),(430,1310),(520,1235),(550,1175),(610,1125),(670,1072),(750,1050),(900,1046),(1100,1047),(1180,1034),(1300,1024),(1420,1036),(1540,1050),(1600,1062),(1700,1062),(1840,1053),(1940,1064),(2040,1095),(2100,1158),(2160,1195),(2193,1260),(2245,1290),(2320,1385),(2400,1410),(2490,1512)]
m=Image.new('L',l.size,0);ImageDraw.Draw(m).polygon(B,fill=255);l.putalpha(m.filter(ImageFilter.GaussianBlur(1.6)))
l=l.resize(T,Image.LANCZOS).crop((0,700,1920,1080));l.save(E+'manta.webp',quality=84,method=6)
v=llave(S+'escenas/ventana.jpeg');h=np.asarray(v.getchannel('A'))<20;y,x=np.where(h);print('hueco de la ventana',x.min()/v.width,x.max()/v.width,y.min()/v.height,y.max()/v.height)
v.resize(T,Image.LANCZOS).save(E+'ventana.webp',quality=84,method=6)
tira(S+'escenas/reloj.jpeg',[(0,.5),(.5,1)],520,E+'reloj.webp')
v=llave(S+'metro/vagon.jpeg');v.resize(T,Image.LANCZOS).save(M+'vagon.webp',quality=82,method=6)
tira(S+'metro/gente.jpeg',[(0,.204),(.204,.392),(.392,.594),(.594,.791),(.791,1)],420,M+'gente.webp')
