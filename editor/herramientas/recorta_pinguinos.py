"""Recorta las hojas de editor/s/pinguinos/ (Gemini, 2D): el pinguino perdido (mapa/s-pingu.webp), los del Faraon (jefes/pinguinos.webp) y el iglu (mapa/s-iglu.webp). Mismos huecos que las tiras 3D de antes."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import recorta_hojas as H,numpy as np
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));H.U=R+'/editor/s/pinguinos/%s.jpeg'
def tira(n,mag,W,Hh,suelos,alto,sal,z=1):
    L=[im for f in H.figs(n,2,4,mag) for _,im,cx,p in f];k=alto/L[0].height;S=Image.new('RGBA',(W*8*z,Hh*z));print(n,[(i.width,i.height) for i in L])
    for i,im in enumerate(L):
        e=min(k,(W-4)/im.width);q=im.resize((round(im.width*e*z),round(im.height*e*z)),Image.LANCZOS);x=(W*z-q.width)//2;x=round(W*z*.47-q.width*.42) if n=='pingu' and i<2 else x;S.alpha_composite(q,(i*W*z+x,suelos[i]*z-q.height))
    S.save(R+'/'+sal,quality=88,method=6);print(S.size,os.path.getsize(R+'/'+sal))
tira('pingu',False,168,192,[168,168,166,168,157,168,168,168],147,'mapa/s-pingu.webp',2)
tira('faraones',False,260,240,[238]*8,229,'jefes/pinguinos.webp')
im=H.figs('iglu',1,1,True)[0][0][1];S=Image.new('RGBA',(650,450));S.alpha_composite(im.resize((547,274),Image.LANCZOS),(64,117));S.save(R+'/mapa/s-iglu.webp',quality=90,method=6);print(im.size)
