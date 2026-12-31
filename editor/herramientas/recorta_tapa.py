# Recorta la tapa y el agujero de la alcantarilla (Gemini, fondo magenta) y prepara el cielo del cohete.
# python3 recorta_tapa.py tapa.jpeg espacio.jpeg   (desde la raiz del juego)
import sys
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float)
R,G,B=a[...,0],a[...,1],a[...,2]
m=(np.minimum(R,B)-G)/255                      # cuanto magenta hay
al=np.clip(1-m*1.15,0,1);al[al<.12]=0
lab,n=nd.label(al>.5);sz=nd.sum(al>.5,lab,range(1,n+1));dos=np.argsort(sz)[-2:]+1
o=sorted([nd.find_objects((lab==k).astype(int))[0] for k in dos],key=lambda s:s[1].start)
g=np.minimum(G,255)                            # blanco y negro: el verde no lleva magenta
out=[]
for k,s in zip(sorted(dos,key=lambda k:nd.find_objects((lab==k).astype(int))[0][1].start),o):
    y0,y1,x0,x1=s[0].start,s[0].stop,s[1].start,s[1].stop
    A=(al*nd.binary_dilation(lab==k,iterations=3))[y0:y1,x0:x1];L=g[y0:y1,x0:x1]/np.maximum(A,.3)
    L=np.clip(L,0,255)
    out.append(Image.merge('RGBA',[Image.fromarray(L.astype('uint8'))]*3+[Image.fromarray((A*255).astype('uint8'))]))
for n,i in zip(('tapa','hueco'),out):
    i=i.resize((520,round(520*i.height/i.width)),Image.LANCZOS);i.save(f'ciudad/alc-{n}.webp',quality=86);print(n,i.size)
e=Image.open(sys.argv[2]).convert('RGB');e=e.resize((1080,round(1080*e.height/e.width)),Image.LANCZOS);e.save('mapa/cielo-cohete.webp',quality=80);print(e.size)
