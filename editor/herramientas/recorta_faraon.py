"""Recorta las hojas de editor/s/faraon/ (Gemini): caras nuevas del caballo, Faraon, pinguinos, remolino y fondos de la tumba."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import recorta_hojas as H,cv2,numpy as np
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));H.U=R+'/editor/s/faraon/%s.jpeg'
def pon(L,W,Hh,sal,k,base=2,cen=None):
    S=Image.new('RGBA',(W*len(L),Hh))
    for i,(im,cx) in enumerate(L):
        q=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);x=round(i*W+W/2-cx*k);x=min(max(i*W,x),(i+1)*W-q.width) if q.width<=W else i*W
        S.alpha_composite(q,(x,max(0,Hh-base-q.height)))
    S.save(R+'/'+sal,quality=88,method=6);print(sal,S.size,os.path.getsize(R+'/'+sal))
# caballo: peana al mismo ancho que en mapa/marble.webp
M=Image.open(R+'/mapa/marble.webp').convert('RGBA').crop((0,0,340,384));A=np.array(M)[...,3];ys=np.where(A.max(1)>60)[0];b=A[ys.max()-12]>120;pb=np.where(b)[0];pe=pb.max()-pb.min();print('peana marble',pe,ys.min(),ys.max())
o=H.figs('caballo-caras',2,4);L=[(im,cx) for f in o for _,im,cx,p in f];p=np.median([p for f in o for *_,p in f]);k=min(pe/p,(ys.max()+1)/max(im.height for im,_ in L));print('k',k,pe/p);pon(L,340,384,'mapa/marble-caras.webp',k,384-ys.max()-1)
o=H.figs('faraon',2,4);L=[(im,im.width/2) for f in o for _,im,cx,p in f];print([(i.width,i.height) for i,_ in L]);k=440/max(im.height for im,_ in L);pon(L,520,448,'jefes/faraon.webp',k)
o=H.figs('pinguinos',2,4);L=[(im,im.width/2) for f in o for _,im,cx,p in f];print([(i.width,i.height) for i,_ in L]);k=232/max(im.height for im,_ in L);pon(L,260,240,'jefes/pinguinos.webp',k)
o=H.figs('remolino',1,4,True);L=[(im,im.width/2) for f in o for _,im,cx,p in f];print([(i.width,i.height) for i,_ in L]);k=400/max(im.width for im,_ in L);pon(L,410,320,'mapa/s-remolino.webp',k)
for n,w in(('tumba',1080),('tumba-w',1920)):
    I=Image.open(R+'/editor/s/faraon/%s.jpeg'%n);I.resize((w,round(I.height*w/I.width)),Image.LANCZOS).save(R+'/jefes/%s.webp'%n,quality=80,method=6);print(n,os.path.getsize(R+'/jefes/%s.webp'%n))
