"""Genera los archivos de un mapa pintado (alturas, colisiones y transparencia).
Uso (desde la raiz del proyecto):  python -X utf8 editor/herramientas/mapa_hd.py parque
Lee  editor/s/<zona>/<zona>-hd.webp, datos.py (zonas, conectores, obstaculos, farolas, inicio y salida) y oclu.py (lo que tapa a los personajes).
Deja en editor/s/<zona>/salida/: 4 trozos .webp, foreground.webp, <zona>-nav.json, y dos imagenes de control (zonas y transparencia).
Avisa de zonas inalcanzables con <<< . Necesita: pip install opencv-python numpy"""
import cv2,json,os,sys,numpy as np
from collections import deque
ZO=sys.argv[1];D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','s',ZO)+os.sep;O=D+'salida'+os.sep;os.makedirs(O,exist_ok=True)
_l=lambda f:cv2.imdecode(np.fromfile(f,np.uint8),1)
def _g(f,i,q=None):
    ok,b=cv2.imencode(os.path.splitext(f)[1],i,q or []);b.tofile(f)
cv2.imwrite=lambda f,i,q=None:_g(f,i,q)
F=_l(D+ZO+'-hd.webp');H,W=F.shape[:2]
exec(open(D+'datos.py',encoding='utf-8').read())
for k,(x,a,b,z) in FA.items():OBS['farola_'+k]=el(x,b,16,8)
P=lambda p:np.array(p,np.int32)
G=12;gw,gh=W//G+1,H//G+1;nom=list(Z)+list(C);cap={}
for k in nom:
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[P(Z[k][1] if k in Z else C[k][0])],1)
    for o in OBS.values():cv2.fillPoly(m,[P(o)],0)
    cap[k]=m[G//2::G,G//2::G]
for k,(p,a,b) in list(C.items()):
    e=[]
    for (z,) in(a,b):
        i,j=np.nonzero(cap[z]&cap[k])
        if not len(i):print('SIN SOLAPE',k,z);e.append((z,(0,0)));continue
        t=np.hypot(i-i.mean(),j-j.mean()).argmin();e.append((z,(int(j[t])*G+G//2,int(i[t])*G+G//2)))
    C[k]=(p,e[0],e[1])
for a,b in LL:
    if not (cap[a]&cap[b]).any():print('SIN ENLACE',a,b)
en={}
def liga(a,b):en.setdefault(a,set()).add(b);en.setdefault(b,set()).add(a)
for k,(p,a,b) in C.items():liga(k,a[0]);liga(k,b[0])
for a,b in LL:liga(a,b)
def alc(z,p,sin=()):
    s=(z,p[1]//G,p[0]//G);assert cap[z][s[1],s[2]],(z,p);v={s};Q=deque(v)
    while Q:
        z,i,j=Q.popleft()
        for z2 in[z,*en.get(z,())]:
            if z2 in sin:continue
            for a,b in((0,0),(1,0),(-1,0),(0,1),(0,-1)):
                if z2!=z and (a or b):continue
                x,y=i+a,j+b;c=cap[z2]
                if 0<=x<c.shape[0] and 0<=y<c.shape[1] and c[x,y] and (z2,x,y) not in v:v.add((z2,x,y));Q.append((z2,x,y))
    return v
v=alc(ZS,SP)
for k in nom:
    t=int(cap[k].sum());g=sum(1 for q in v if q[0]==k);print('%-24s %5d/%5d %s'%(k,g,t,'' if g>.95*t else '<<<'))
print('salida',(ZS,SA[1]//G,SA[0]//G) in v)
for k in C:
    w=alc(ZS,SP,(k,));print('sin',k,'quedan',round(100*len(w)/len(v)),'%',end=' | ')
print()
off=lambda L,d:[(x,y+d) for x,y in L]
def banda(L,ar,ab):return [(x,y-ar) for x,y in L]+[(x,y+ab) for x,y in L[::-1]]
exec(open(D+'oclu.py',encoding='utf-8').read())
lum=cv2.cvtColor(F,cv2.COLOR_BGR2GRAY).astype(np.float32);loc=cv2.GaussianBlur(lum,(0,0),16);JO=[];CAP={}
for k,(mo,ps,base,zo,*fa) in OC.items():
    m=np.zeros((H,W),np.uint8)
    for p in ps:cv2.fillPoly(m,[P(p)],255)
    if mo=='metal':d=np.clip((loc*.86-lum)/(loc*.16),0,1);d=cv2.dilate(d,np.ones((2,2)));m=(m*d).astype(np.uint8)
    else:m=np.minimum(m,cv2.GaussianBlur(m,(0,0),1.1))
    x,y,w,h=cv2.boundingRect(m)
    if fa and w<196:x=max(0,min(W-196,x-(196-w)//2));w=196 # 5o dato 'silueta': el motor solo pinta la silueta del caballo detras de cosas de mas de 190x190; asi las columnas finas tambien
    CAP[k]=(F[y:y+h,x:x+w],m[y:y+h,x:x+w]/255.);JO.append(dict(n=k,x=x,y=y,w=w,h=h,base=base,zonas=zo))
AW=2048;px=py=fh=0;at=np.zeros((9000,AW,4),np.uint8)
for q in sorted(JO,key=lambda q:-q['h']):
    if px+q['w']+4>AW:px=0;py+=fh+4;fh=0
    q['sx'],q['sy']=px,py;im,m=CAP[q['n']];at[py:py+q['h'],px:px+q['w']]=np.dstack([im,m*255]).astype(np.uint8);px+=q['w']+4;fh=max(fh,q['h'])
at=at[:py+fh];at[at[...,3]==0]=0;cv2.imwrite(O+'foreground.webp',at,[cv2.IMWRITE_WEBP_QUALITY,90]);print('atlas',at.shape,len(JO))
w2,h2=W//2,H//2;tr=[]
for f in(0,1):
    for q in(0,1):
        x,y=q*w2,f*h2;w,h=(W-w2 if q else w2),(H-h2 if f else h2);cv2.imwrite(O+ZO+f'-{f}{q}.webp',F[y:y+h,x:x+w],[cv2.IMWRITE_WEBP_QUALITY,86]);tr.append(dict(img=ZO+f'-{f}{q}.webp',x=x,y=y,w=w,h=h))
J=dict(nota='Pixeles del mapa entero (origen arriba izquierda). Los poligonos son posiciones validas de los PIES del caballo. E# = escalera, X# = paso de cebra.',mapa=dict(w=W,h=H,trozos=tr),caballo=dict(alto=ALTO),foreground='foreground.webp',spawn=dict(zona=ZS,x=SP[0],y=SP[1]),salida=dict(zona=ZS,x=SA[0],y=SA[1],radio=45),
 zonas={k:dict(cota=c,poligono=p) for k,(c,p) in Z.items()},conectores={k:dict(poligono=p,alto=dict(zona=a[0],punto=a[1]),bajo=dict(zona=b[0],punto=b[1])) for k,(p,a,b) in C.items()},enlacesPlanos=LL,obstaculos=OBS,oclusores=JO)
json.dump(J,open(O+ZO+'-nav.json','w',encoding='utf-8'),ensure_ascii=False,default=int)
S=F.copy();col={5:(255,255,140),4:(120,120,255),3:(200,120,255),2:(255,170,90),1:(90,230,120),0:(80,200,255)};lay=S.copy()
for k,(c,p) in Z.items():cv2.fillPoly(lay,[P(p)],col[c])
for k,(p,a,b) in C.items():cv2.fillPoly(lay,[P(p)],(235,235,235) if k[0]=='E' else (200,255,255))
for o in OBS.values():cv2.fillPoly(lay,[P(o)],(40,40,200))
S=cv2.addWeighted(S,.52,lay,.48,0)
for k,q in list(((k,((a[1][0]+b[1][0])//2,(a[1][1]+b[1][1])//2)) for k,(p,a,b) in C.items()))+[('INICIO',SP),('SALIDA',SA)]:
    t=k.split('_')[0];cv2.putText(S,t,q,0,1.7,(0,0,0),12);cv2.putText(S,t,q,0,1.7,(0,255,255),4)
cv2.imwrite(O+ZO+'-zonas.jpg',cv2.resize(S,(2358,round(2358*H/W)),interpolation=cv2.INTER_AREA),[1,90])
D2=F.copy()
for q in JO:
    im,m=CAP[q['n']];r=D2[q['y']:q['y']+q['h'],q['x']:q['x']+q['w']];r[:]=(r*(1-.6*m[...,None])+np.array([60,60,255])*.6*m[...,None]).astype(np.uint8)
cv2.imwrite(O+ZO+'-transparencia.jpg',cv2.resize(D2,(1900,round(1900*H/W)),interpolation=cv2.INTER_AREA))
