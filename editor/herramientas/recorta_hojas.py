"""Recorta las hojas de Gemini de 2 filas x 4 poses (fondo verde o magenta) en tiras de charla: misma peana en las cuatro. H = {imagen: (personaje de arriba, de abajo)}."""
import cv2,numpy as np
from PIL import Image
U='/mnt/user-data/uploads/Downloads/Gemini_Generated_Image_%s.jpeg'
H={'dd52adb338dc4b99':(1,7),'ec0a5c231ac3200d':(2,9),'5790f7804494f786':(3,13),'ec6b2919121b0f7c':(4,10),'d0d2416e65a16760':(5,12),'9b2536328be9197d':(6,8),'6cf90fc5ffd69456':(11,14),'3e747c178c57d079':(15,19),'85454ec8ae6a1aef':(16,17),'e1555a8b347cfb75':(18,25)}
def alfa(I,mag):
    b,g,r=cv2.split(I)
    dom=(np.minimum(r,b)-g) if mag else (g-np.maximum(r,b))
    d0=np.percentile(dom,95);a=1-np.clip((dom-16)/(d0*.6-16),0,1)
    if mag:
        m=g+10;ex=np.clip(np.minimum(r,b)-m,0,None);r2,b2=r-ex,b-ex;C=np.dstack([b2,g,r2])
    else: C=np.dstack([b,np.minimum(g,np.maximum(r,b)+6),r])
    return a,C
def figs(k,filas,cols,mag=False):
    I=cv2.imread(U%k).astype(np.float32);a,C=alfa(I,mag);h,w=a.shape
    m=(a>.5).astype(np.uint8);n,l,st,ce=cv2.connectedComponentsWithStats(m)
    big=[i for i in range(1,n) if st[i,4]>w*h*.006];out=[[] for _ in range(filas)]
    # piezas sueltas (humo, notas) van con la figura mas cercana
    due={i:i for i in big}
    for i in range(1,n):
        if i in due or st[i,4]<60: continue
        j=min(big,key=lambda b:max(0,max(st[b,0]-ce[i][0],ce[i][0]-st[b,0]-st[b,2]))+max(0,max(st[b,1]-ce[i][1],ce[i][1]-st[b,1]-st[b,3])));due[i]=j
    for b in big:
        q=np.isin(l,[i for i in due if due[i]==b]).astype(np.uint8);q=cv2.dilate(q,np.ones((5,5)))
        ys,xs=np.where(q);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        A=(a*q)[y0:y1,x0:x1];c=C[y0:y1,x0:x1,::-1];im=Image.fromarray(np.dstack([c.clip(0,255),A*255]).astype(np.uint8),'RGBA')
        # centro de la peana: el tercio de abajo mas ancho
        f=A[int((y1-y0)*.93):int((y1-y0)*.97)].max(0)>.5;xx=np.where(f)[0];cx=(xx.min()+xx.max())/2
        out[min(filas-1,int((st[b,1]+st[b,3]/2)/h*filas))].append((x0,im,cx,xx.max()-xx.min()))
    for o in out:o.sort(key=lambda q:q[0])
    assert all(len(o)==cols for o in out),(k,[len(o) for o in out]);return out
def tira(L,n,D,alto=728):
    # misma peana en las cuatro: escala por el ancho de la peana, y la mas alta manda
    P=np.median([p for *_,p in L]);E=[(im,cx,P/p) for _,im,cx,p in L];mx=max(im.height*e for im,_,e in E);s=(alto-6)/mx
    half=max(max(cx,im.width-cx)*e*s for im,cx,e in E)+4;w=int(np.ceil(half))*2;W=Image.new('RGBA',(w*4,alto))
    for i,(im,cx,e) in enumerate(E):
        k=e*s;q=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);W.alpha_composite(q,(max(0,round(i*w+w/2-cx*k)),alto-2-q.height))
    W.save(f'{D}/{n}.webp',quality=86,method=6);print(n,w);return w
if __name__=='__main__':
    D='/home/claude/cen';WS={}
    for k,(a,b) in H.items():
        o=figs(k,2,4,k.startswith('d0d2'));WS['v%d'%a]=tira(o[0],'v%d'%a,D);WS['v%d'%b]=tira(o[1],'v%d'%b,D)
    print(WS)
