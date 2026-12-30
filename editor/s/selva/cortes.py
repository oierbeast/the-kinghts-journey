"""Recorta lo que pinto Gemini para la selva (fondo verde) y lo deja en ciudad/. Uso: python cortes.py <carpeta con mapa.png potro4.png cosas.png fondo.png>"""
import cv2,numpy as np,os,sys
from PIL import Image
I=sys.argv[1]+os.sep;P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..','ciudad')+os.sep
def fuera(k,umb=24,q=.72):
    A=cv2.imread(I+k+'.png').astype(np.float32);b,g,r=cv2.split(A);bg=np.median(A[:40].reshape(-1,3),0);dom=g-np.maximum(r,b);d0=bg[1]-max(bg[0],bg[2])
    a=1-np.clip((dom-umb)/(d0*q-umb),0,1);a[np.linalg.norm(A-bg,axis=2)<38]=0;a[a<.06]=0
    # el musgo es verde de verdad: solo se le quita el verde al borde
    borde=cv2.dilate((a<.98).astype(np.uint8),np.ones((5,5)))>0
    G=np.where(borde,np.minimum(g,np.maximum(r,b)+6),g)
    return Image.fromarray(np.dstack([np.dstack([r,G,b]).clip(0,255),a*255]).astype(np.uint8),'RGBA')
caja=lambda i,t=40:i.getchannel('A').point(lambda v:255 if v>t else 0).getbbox()
def partes(c,hueco=25,mini=120):
    m=(np.asarray(c.getchannel('A'))>100).any(0);col=np.convolve(m,np.ones(hueco),'same')>0;s=[];a=None
    for x,v in enumerate(list(col)+[False]):
        if v and a is None:a=x
        if not v and a is not None:
            if x-a>mini:s.append((a,x))
            a=None
    return s
g=lambda i,d,q=90:(i.save(P+d+'.webp',quality=q,method=6),print(d,i.size))
al=lambda i,H:i.resize((round(i.width*H/i.height),H),Image.LANCZOS)
c=fuera('cosas');s=partes(c,5);print(s)
for (a,b),d,H in zip(s,('selva/rey','selva/rey-cae','selva/losa1','selva/losa2',None,'selva/vela'),(330,320,200,200,200,420)):
    if not d:continue
    i=c.crop((a,0,b,c.height));i=i.crop(caja(i))
    if d.endswith('vela'): # fuera el halo de la llama, que coge el verde del fondo
        A=np.asarray(i).copy();h=(A[...,3]<235)&(np.arange(A.shape[0])[:,None]<A.shape[0]*.4);A[h,3]=0;i=Image.fromarray(A,'RGBA');i=i.crop(caja(i))
    g(al(i,H),d)
# la hoja de poses: la peana, en el centro de cada casilla (ancho 4 x w, alto 728)
c=fuera('potro4');s=partes(c,5);print(s);F=[]
for a,b in s:
    i=c.crop((a,0,b,c.height));q=caja(i);i=i.crop(q);A=np.asarray(i.getchannel('A'));y=A[int(i.height*.95)]>100;n=np.nonzero(y)[0];F.append((i,(n[0]+n[-1])/2,q))
e=700/max(i.height for i,_,_ in F);w=round(2*e*max(max(m,i.width-m) for i,m,_ in F))+16;print('w',w)
H=Image.new('RGBA',(w*4,728))
for k,(i,m,_) in enumerate(F):
    j=i.resize((round(i.width*e),round(i.height*e)),Image.LANCZOS);H.alpha_composite(j,(round(k*w+w/2-m*e),728-j.height-4))
g(H,'charlas/potro',88);i=H.crop((0,0,w,728));g(al(i.crop(caja(i)),325),'pers/potro')
Image.open(I+'fondo.png').convert('RGB').resize((1000,1778),Image.LANCZOS).save(P+'selva/suelo.webp',quality=82,method=6)
