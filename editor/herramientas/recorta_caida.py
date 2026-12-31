# Recorta de Gemini (fondo magenta) las nieblas del mapa y las poses de la caida al mundo clasico. Desde la raiz: python3 editor/herramientas/recorta_caida.py
import numpy as np
from PIL import Image
from scipy import ndimage as nd
def piezas(f,n,gris,cierra=1):
    a=np.asarray(Image.open(f).convert('RGB')).astype(float);R,G,B=a[...,0],a[...,1],a[...,2]
    m=np.clip((np.minimum(R,B)-G)/255,0,1);al=np.clip(1-m*1.12,0,1);al[al<.14]=0
    lab,k=nd.label(nd.binary_dilation(al>.5,iterations=cierra));sz=nd.sum(al>.5,lab,range(1,k+1));dos=[int(i)+1 for i in np.argsort(sz)[::-1][:n]]
    o=nd.find_objects(lab);dos.sort(key=lambda i:(round((o[i-1][0].start+o[i-1][0].stop)/2/(a.shape[0]/2)-.5),o[i-1][1].start))
    out=[]
    for i in dos:
        s=o[i-1];A=(al*(lab==i))[s];c=a[s]
        q=np.maximum(A,.3)[...,None];mg=np.array([255.,0,255.]);rgb=np.clip((c-mg*(1-q))/q,0,255)
        if gris:rgb=np.repeat(np.minimum(rgb[...,1:2],255),3,2)
        else:
            g=rgb[...,1];rgb[...,0]=np.minimum(rgb[...,0],g+8);rgb[...,2]=np.minimum(rgb[...,2],g+46)
        out.append(Image.fromarray(np.dstack([rgb,A*255]).astype('uint8'),'RGBA'));print(f,out[-1].size)
    return out
# nieblas: seis en fila, casillas de 512x300, apoyadas abajo
N=piezas('editor/s/niebla/nieblas.jpeg',6,0);S=Image.new('RGBA',(512*6,300))
for i,p in enumerate(N):
    k=min(508/p.width,296/p.height);p=p.resize((round(p.width*k),round(p.height*k)),Image.LANCZOS);S.paste(p,(i*512+(512-p.width)//2,298-p.height))
S.save('mapa/niebla.webp',quality=82)
# poses: seis en fila, casillas de 460x460, misma escala (la corona suelta de la 2 va con ella)
P=piezas('editor/s/caida/poses.jpeg',6,1,26);k=min(452/max(p.height for p in P),452/max(p.width for p in P));S=Image.new('RGBA',(460*6,460))
for i,p in enumerate(P):p=p.resize((round(p.width*k),round(p.height*k)),Image.LANCZOS);S.paste(p,(i*460+(460-p.width)//2,456-p.height))
S.save('cine/caida-poses.webp',quality=86)
e=Image.open('editor/s/caida/decorado.jpeg').convert('L');print(e.size);e=e.resize((1200,round(1200*e.height/e.width)),Image.LANCZOS);e.convert('RGB').save('cine/caida-fondo.webp',quality=74)
