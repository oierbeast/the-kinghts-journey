"""Separa la Galaxia en objetos sueltos (mapa/gal/*.webp). Se ejecuta desde la raiz del juego: python3 editor/herramientas/galaxia_capas.py
Dibujos de Gemini en editor/s/galaxia/: fondo limpio, objetos sobre croma (izquierda, centro, derecha), camino, nubes y planeta rojo.
OJO: despues hay que repasar a mano dos cosas que ya estan hechas en mapa/gal/: el borde de arriba de la plataforma del 25 en camino.webp y plataforma.webp (la pequena del nivel 24), que salen de galaxia_plataforma.py.
Las posiciones que imprime (pos.json, en la carpeta temporal) son las que estan en mapa/galaxia.js; si se cambian, hay que pasarlas alli.
Necesita numpy, scipy, opencv y Pillow."""
import numpy as np,cv2,json,os,sys,tempfile
from PIL import Image
from scipy import ndimage as nd
G=tempfile.mkdtemp()+'/';O=os.path.abspath('mapa/gal')+'/';RA=os.getcwd()+'/'
for n in('gFondo','gL','gC','gR','gNub','gPlan','gCam'):Image.open(RA+'editor/s/galaxia/'+n+'.webp').convert('RGB').save(G+n+'.png')
os.chdir(G)
def key(n,mag):
    a=cv2.imread(n+'.png')[:,:,::-1].astype(np.float32)
    r,g,b=a[...,0],a[...,1],a[...,2]
    k=(np.minimum(r,b)-g) if mag else (g-np.maximum(r,b))   # cuanto croma
    K=np.percentile(k,97)
    al=1-np.clip((k-K*.16)/(K*.62),0,1)
    bg=np.median(a[k>K*.92],0)
    al3=al[...,None]
    c=np.where(al3>.02,(a-bg*(1-al3))/np.maximum(al3,.02),0).clip(0,255)
    # quita el tinte del borde
    r,g,b=c[...,0],c[...,1],c[...,2]
    ed=nd.minimum_filter(al,9)<.98
    if mag:
        ex=np.maximum(0,np.minimum(r,b)-g-22)*ed; c[...,0]-=ex;c[...,2]-=ex
    else:
        ex=np.maximum(0,g-np.maximum(r,b))*ed; c[...,1]-=ex
    return np.dstack([c,al*255]).astype(np.uint8)

for n,m in(('gL',0),('gC',1),('gR',1),('gCam',1)):np.save(G+n+'.npy',key(n,m))
def entero(centro):
    C=Image.new('RGBA',(3356,2447),(0,0,0,255));C.paste(Image.open(RA+'mapa/despegue-w.webp').convert('RGBA').resize((3356,1590),3).crop((0,327,3356,890)),(0,1884));C.paste(Image.open(RA+'mapa/'+centro).convert('RGBA'),(1138,0))
    for f,x in(('izq',0),('der',1465)):C.alpha_composite(Image.open(RA+f'mapa/espacio-{f}.webp').convert('RGBA'),(x,0))
    return C.convert('RGB')
entero('6-espacio.webp').save(G+'todo.png');entero('6-espacio-a.webp').save(G+'todo-a.png')
np.save(G+'B.npy',np.array(Image.open(G+'gFondo.png').resize((3356,2447),Image.LANCZOS)))
T=np.array(Image.open(G+'todo.png')).astype(np.float32);Ta=np.array(Image.open(G+'todo-a.png')).astype(np.float32);B=np.load(G+'B.npy').astype(np.float32)
H,W=2447,3356;M={}
def sv(n,im,x,y,w,h,esc=1.25,q=86,**k):
    """guarda y apunta donde va (px del mapa, x=0 en el borde izquierdo del centro)"""
    im=Image.fromarray(im) if isinstance(im,np.ndarray) else im
    e=min(1,w*esc/im.width);im=im.resize((max(1,round(im.width*e)),max(1,round(im.height*e))),Image.LANCZOS) if e<1 else im
    im.save(O+n+'.webp',quality=q,method=6);M[n]=dict(x=round(x-1138,1),y=round(y,1),w=round(w,1),h=round(h,1),**k)
S={}
for n,(x0,y0,x1,y1) in dict(gL=(0,440,1420,1760),gC=(1080,330,2380,1720),gR=(2200,480,3356,1760)).items():
    o=np.load(G+n+'.npy');h,w=o.shape[:2];S[n]=(o,x0,y0,(x1-x0)/w,(y1-y0)/h)
OC=np.zeros((H,W),np.uint8)  # todo lo que tapa la luna
def obj(n,hoja,cajas,quita=None,pad=6,**k):
    """recorta de una hoja los objetos cuyos centros caen en las cajas (px del mapa entero)"""
    o,x0,y0,sx,sy=S[hoja];L=S.setdefault(hoja+'L',nd.label(nd.binary_dilation(o[...,3]>60,iterations=2))[0]);F=S.setdefault(hoja+'F',nd.find_objects(L))
    ids=[];bb=[1e9,1e9,-1,-1]
    for i,s in enumerate(F,1):
        a=(x0+s[1].start*sx,y0+s[0].start*sy,x0+s[1].stop*sx,y0+s[0].stop*sy);cx,cy=(a[0]+a[2])/2,(a[1]+a[3])/2
        if any(c[0]<=cx<=c[2] and c[1]<=cy<=c[3] for c in cajas) and (L[s]==i).sum()>60 and not(quita and any(c[0]<=cx<=c[2] and c[1]<=cy<=c[3] for c in quita)):
            ids.append(i);bb=[min(bb[0],a[0]),min(bb[1],a[1]),max(bb[2],a[2]),max(bb[3],a[3])]
    assert ids,n
    xa,ya,xb,yb=int(max(0,(bb[0]-pad-x0)/sx)),int(max(0,(bb[1]-pad-y0)/sy)),int(min(o.shape[1],(bb[2]+pad-x0)/sx)),int(min(o.shape[0],(bb[3]+pad-y0)/sy))
    r=o[ya:yb,xa:xb].copy();r[...,3]=np.where(np.isin(L[ya:yb,xa:xb],ids),r[...,3],0)
    if k.pop('dev',0):return r,x0+xa*sx,y0+ya*sy,(xb-xa)*sx,(yb-ya)*sy
    X,Y,w,h=x0+xa*sx,y0+ya*sy,(xb-xa)*sx,(yb-ya)*sy;tapa(r[...,3],X,Y,w,h);sv(n,r,X,Y,w,h,**k)
def tapa(a,x,y,w,h):
    x,y,w,h=int(x),int(y),int(round(w)),int(round(h));m=cv2.resize(a,(w,h));y1,x1=min(H,y+h),min(W,x+w);OC[y:y1,x:x1]=np.maximum(OC[y:y1,x:x1],m[:y1-y,:x1-x])
c1=lambda x0,y0,x1,y1:[(x0,y0,x1,y1)]
# --- piezas sobre rocas
for n,b in dict(peon1=(230,640,290,690),torre=(460,780,510,830),rey1=(670,630,720,680),peon2=(830,770,870,820),peon3=(80,860,120,900),rey2=(700,930,740,970),alfil=(260,1010,300,1050)).items():obj('p-'+n,'gL',[b])
for n,b in dict(torre2=(1260,710,1310,750),caballo=(1160,810,1200,860),alfil2=(1270,930,1320,970),peon4=(1690,820,1730,850)).items():obj('p-'+n,'gC',[b])
P=[(230,640,290,690),(460,780,510,830),(670,630,720,680),(830,770,870,820),(80,860,120,900),(700,930,740,970),(260,1010,300,1050)]
obj('a-1','gL',c1(20,560,420,900),P);obj('a-2','gL',c1(421,560,1000,830),P);obj('a-3','gL',c1(20,1030,800,1230),P);obj('a-4','gL',c1(840,900,930,980),P)
obj('a-5','gC',c1(1230,660,1700,1110),[(1260,710,1310,750),(1160,810,1200,860),(1270,930,1320,970),(1690,820,1730,850)]);obj('a-6','gC',c1(1230,1580,1330,1690))
# --- planetas, astronauta, luna: cupulas, bandera, base, vehiculo
obj('colores','gC',c1(1300,440,1480,540));obj('astronauta','gC',c1(1900,880,1970,960));obj('cupula1','gC',c1(2100,1010,2170,1070));obj('cupula2','gC',c1(2120,1110,2190,1170))
obj('base','gR',c1(2400,1150,2520,1210));obj('cupula3','gR',c1(2610,1150,2680,1200));obj('rover','gR',c1(2500,1330,2580,1390))
r,x,y,w,h=obj('bandera','gC',c1(2030,970,2090,1030),dev=1);tapa(r[...,3],x,y,w,h);k=r.shape[1]/w;cx=int((2036-x)*k)
pal=r.copy();pal[:,cx:,3]=0;sv('palo',pal,x,y,w,h);tel=r[:int((1003-y)*k),cx-1:];sv('tela',tel,x+(cx-1)/k,y,tel.shape[1]/k,tel.shape[0]/k)
# --- tablero roto (solo despues de la supernova)
obj('tablero1','gC',c1(2090,590,2140,630),nova=1);obj('tablero2','gC',c1(1990,680,2040,715),nova=1)
obj('trozos1','gC',c1(2060,450,2200,740),[(2090,590,2140,630)],nova=1);obj('trozos2','gC',c1(1830,480,2059,745),[(1990,680,2040,715)],nova=1)
# --- satelites
obj('sat1','gL',c1(400,1580,470,1620));obj('sat2','gL',c1(940,1640,1000,1700));obj('sat4','gR',c1(2360,1640,2430,1700));obj('sat5','gR',c1(2720,1590,2780,1630))
# el 3 esta cortado en la hoja: la punta de abajo sale del dibujo original
r,x,y,w,h=obj('sat3','gC',c1(1980,1620,2070,1690),dev=1);h2=1742-y;k=r.shape[1]/w;q=np.zeros((int(h2*k),r.shape[1],4),np.uint8);q[:r.shape[0]]=r
ya=int((1714-y)*k);tx=np.array(Image.fromarray(T[1714:1742,int(x):int(x+w)].astype(np.uint8)).resize((q.shape[1],q.shape[0]-ya),Image.LANCZOS));dd=np.clip(tx.astype(float).max(-1)-95,0,60)/60*255
L,_=nd.label(dd>40);big=np.argmax(np.bincount(L.ravel())[1:])+1 if L.max() else 0;q[ya:,:,:3]=tx;q[ya:,:,3]=np.where(nd.binary_dilation(L==big,iterations=2),dd,0);tapa(q[...,3],x,y,w,h2);sv('sat3',q,x,y,w,h2)
def luz(n,x0,y0,x1,y1,masc=None,neg=None,t=5,g=1.0,q=84,src=T,**k):
    """lo que brilla: dibujo menos fondo limpio, con su transparencia"""
    t0=src[y0:y1,x0:x1];d=np.clip(t0-B[y0:y1,x0:x1]-t,0,255);a=np.clip((d/(255-B[y0:y1,x0:x1])).max(-1)*255*1.04*g,0,255)
    if masc is not None:a=a*masc
    a=a*np.minimum(1,np.minimum.outer(np.minimum(np.arange(y1-y0),np.arange(y1-y0)[::-1]),np.full(x1-x0,1e9))/14)*np.minimum(1,np.minimum(np.arange(x1-x0),np.arange(x1-x0)[::-1])/14)
    ax=a[...,None]/255;c=np.where(ax>.004,(t0-B[y0:y1,x0:x1]*(1-ax))/np.maximum(ax,.004),0).clip(0,255)
    if neg is not None:c=c*(1-neg[...,None])+t0*neg[...,None];a=np.maximum(a,neg*255)
    sv(n,np.dstack([c,a]).astype(np.uint8),x0,y0,x1-x0,y1-y0,esc=1,q=q,**k)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
el=lambda cx,cy,a,b,an,s,c:(lambda u,v:np.clip((1-np.sqrt((u/a)**2+(v/b)**2))/s,0,1)[c[1]:c[3],c[0]:c[2]])((xx-cx)*np.cos(an)+(yy-cy)*np.sin(an),-(xx-cx)*np.sin(an)+(yy-cy)*np.cos(an))
def blob(x0,y0,x1,y1,thr=14,dil=10,src=T):
    d=np.clip(src-B,0,255).max(-1)[y0:y1,x0:x1];m=nd.gaussian_filter(d,3)>thr;L,_=nd.label(m);b=np.argmax(np.bincount(L.ravel())[1:])+1
    return nd.gaussian_filter(nd.binary_dilation(nd.binary_fill_holes(L==b),iterations=dil).astype(np.float32),dil/2)
# camino
cam=np.load(G+'gCam.npy');ca=np.zeros((H,W),np.uint8);ca[:2098,1080:2260]=np.array(Image.fromarray(cam[...,3]).resize((1180,2098),Image.LANCZOS))
b=(230,190,890,430);luz('cometa',*b,masc=blob(*b,thr=12))
b=(2300,60,3110,580);elg=nd.gaussian_filter((((((xx-2700)*np.cos(-.42)+(yy-322)*np.sin(-.42))/385)**2+((-(xx-2700)*np.sin(-.42)+(yy-322)*np.cos(-.42))/165)**2)<1).astype(np.float32),22);luz('agujero2',*b,masc=elg[b[1]:b[3],b[0]:b[2]],neg=el(2703,318,62,52,0,.12,b))
# remolino + agujero 1: lo que cambia con la supernova
d2=np.abs(T-Ta).max(-1);nocam=1-nd.gaussian_filter(nd.binary_dilation(ca>90,iterations=2).astype(np.float32),1)
trz=np.zeros((H,W),bool)
for n in('tablero1','tablero2','trozos1','trozos2'):
    q=M[n];a=np.array(Image.open(O+n+'.webp').convert('RGBA'))[...,3];X,Y,w,h=int(q['x']+1138),int(q['y']),int(round(q['w'])),int(round(q['h']));trz[Y:Y+h,X:X+w]|=cv2.resize(a,(w,h))>40
trz=nd.binary_dilation(trz,iterations=4)
b=(1600,190,2330,820);x0,y0,x1,y1=b
lim=cv2.inpaint(T.astype(np.uint8)[y0:y1,x0:x1],(trz[y0:y1,x0:x1]*255).astype(np.uint8),5,cv2.INPAINT_TELEA).astype(np.float32);T2=T.copy();T2[y0:y1,x0:x1]=lim
bh=nd.gaussian_filter((((xx-2042)/172)**2+((yy-350)/108)**2<1).astype(np.float32),7);por=nd.gaussian_filter((np.hypot(xx-1678,yy-165)<235).astype(np.float32),10)
arr=(ca>40)&(yy<440)&(d2>18);arr=nd.binary_opening(nd.binary_closing(arr,iterations=3),iterations=3)
base=nd.binary_dilation((ca>90)&~arr,iterations=1);nb=1-nd.gaussian_filter(base.astype(np.float32),1)
luz('remolino',*b,src=T2,masc=((1-bh)*(1-por)*nb*(1-nd.gaussian_filter(arr.astype(np.float32),2)))[y0:y1,x0:x1],nova=1)
b=(1860,230,2225,470);luz('agujero1',*b,masc=(bh*nb)[b[1]:b[3],b[0]:b[2]],neg=el(2038,346,60,56,0,.1,b)*nb[b[1]:b[3],b[0]:b[2]],nova=1)
b=(1430,0,1930,420);luz('portal',*b,masc=(por*(1-nd.gaussian_filter(arr.astype(np.float32),2))*nb)[b[1]:b[3],b[0]:b[2]],nova=1)
b=(1580,170,1960,450);x0,y0,x1,y1=b;a=ca*nd.gaussian_filter(nd.binary_dilation(arr,iterations=2).astype(np.float32),.7)
sv('camino2',np.dstack([T,a])[y0:y1,x0:x1].astype(np.uint8),x0,y0,x1-x0,y1-y0,esc=1,nova=1)
# camino y plataformas, con su brillo azul
a=ca*(1-arr);dd=nd.distance_transform_edt(~((ca>90)&~arr));gl=np.clip(1-dd/34,0,1)**1.6*(dd>0)
azul=nd.gaussian_filter(((ca>90)&~arr&(T[...,2]>190)&(T[...,2]-T[...,0]>70)).astype(np.float32),13);ga=np.clip(azul*1.5,0,.75)*255
A=np.maximum(a,ga*(a<250));C=np.where((a/255)[...,None]>.5,Ta,np.array([60,150,235],np.float32));C=C*(a/255)[...,None]+np.array([60,150,235])*(1-(a/255)[...,None])
b=(1260,370,2060,2060);x0,y0,x1,y1=b;sv('camino',np.dstack([C,A])[y0:y1,x0:x1].astype(np.uint8),x0,y0,x1-x0,y1-y0,esc=1,q=90)
tapa(ca,0,0,W,H)
# --- estacion entera (izquierda de una hoja, derecha de la otra) y la Tierra por detras
gc,cx0,cy0,s1,_=S['gC'];gl_,lx0,ly0,s2,_=S['gL'];U=1.4;x0,y0,x1,y1=585,1180,1440,1650;w,h=int((x1-x0)*U),int((y1-y0)*U)
def lleva(o,ox,oy,s,X0=x0,Y0=y0,w=w,h=h):return cv2.warpAffine(o,np.float32([[s*U,0,(ox-X0)*U],[0,s*U,(oy-Y0)*U]]),(w,h),flags=cv2.INTER_AREA)
def pre(o):o=o.astype(np.float32);o[...,:3]*=o[...,3:]/255;return o
def des(o):o=o.copy();o[...,:3]=np.where(o[...,3:]>1,o[...,:3]/np.maximum(o[...,3:],1)*255,0);return o.clip(0,255).astype(np.uint8)
eA,eB=lleva(pre(gl_),lx0,ly0,s2),lleva(pre(gc),cx0,cy0,s1);v,u=np.mgrid[0:h,0:w];u=u/U+x0;v=v/U+y0
lado=((u-1155)*.85+(v-1307)*.53>0)|((u>1098)&(v>1318))
def poli(p,X0,Y0,w,h):m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.int32([[(a-X0)*U,(b-Y0)*U] for a,b in p])],255);return m>0
placa=[(1321,1352),(1405,1307.5),(1432.5,1339),(1349,1387)]
P1=poli(placa,x0,y0,w,h);tier=(((u-1465)/107)**2+((v-1300.5)/107)**2<1)|((u>1345)&(v<1337)&(u+v*0>0)&(v<1352-(u-1321)*.53-3)&(u>1347))
# lo de la estacion a la derecha: todo menos la Tierra, mas la placa entera
E=np.where(lado[...,None],eB,eA);E[(tier&~P1)]=0;fu=(u>1349)&(v<1352-(u-1321)*.535-2);E[fu&~P1]=0
E=des(E);L,_=nd.label(E[...,3]>40);E[...,3]=np.where(np.isin(L,[i for i,c in enumerate(np.bincount(L.ravel())) if i and c>1500])|(E[...,3]<=0),E[...,3],0)
tapa(E[...,3],x0,y0,x1-x0,y1-y0);sv('estacion',E,x0,y0,x1-x0,y1-y0)
X0,Y0,X1,Y1=1340,1190,1590,1410;w,h=int((X1-X0)*U),int((Y1-Y0)*U);e=des(lleva(pre(gc),cx0,cy0,s1,X0,Y0,w,h));P2=nd.binary_dilation(poli(placa,X0,Y0,w,h),iterations=5);v,u=np.mgrid[0:h,0:w];u=u/U+X0;v=v/U+Y0
disc=((u-1465)**2+(v-1300.5)**2)<94**2;e[...,:3]=cv2.inpaint(e[...,:3],(P2*255).astype(np.uint8),6,cv2.INPAINT_TELEA);e[...,3]=np.where(P2,np.where(disc,255,0),e[...,3]);e[(u<1390)&(v>1345)&~disc]=0
tapa(e[...,3],X0,Y0,X1-X0,Y1-Y0);sv('tierra',e,X0,Y0,X1-X0,Y1-Y0)
# --- nubes
os.chdir(G);nu=key('gNub',0);h,w=nu.shape[:2];sx=W/w;
z=T[1500:];zz=np.array(Image.fromarray(nu).resize((W,round(h*sx)),Image.LANCZOS)).astype(np.float32);hh=min(len(z),len(zz));mm=nd.binary_erosion(zz[:hh,:,3]>250,iterations=12)&(OC[1500:1500+hh]<10)
for c in range(3):
    p,q=zz[:hh,:,c][mm],z[:hh,:,c][mm];nu[...,c]=((nu[...,c]-p.mean())/p.std()*q.std()*.9+q.mean()*1.04).clip(0,255)
    print('nubes',c,p.mean(),q.mean())
bo=nd.minimum_filter(nu[...,3],13)<250;ex=np.maximum(0,nu[...,1].astype(int)-(nu[...,0].astype(int)+nu[...,2])//2-0)*bo;nu[...,1]=(nu[...,1]-ex).clip(0,255);nu[...,3]=nd.gaussian_filter(nd.minimum_filter(nu[...,3],3),.8)
L,_=nd.label(nd.binary_dilation(nu[...,3]>60,iterations=3));F=nd.find_objects(L)
def nube(n,f):
    ids=[i for i,s in enumerate(F,1) if f((s[1].start+s[1].stop)/2*sx,1500+(s[0].start+s[0].stop)/2*sx,(L[s]==i).sum())];ss=[F[i-1] for i in ids];xa,xb=min(s[1].start for s in ss),max(s[1].stop for s in ss);ya,yb=min(s[0].start for s in ss),max(s[0].stop for s in ss)
    r=nu[ya:yb,xa:xb].copy();r[...,3]=np.where(np.isin(L[ya:yb,xa:xb],ids),r[...,3],0);sv(n,r,xa*sx,1500+ya*sx,(xb-xa)*sx,(yb-ya)*sx,esc=1,q=82);tapa(r[...,3],xa*sx,1500+ya*sx,(xb-xa)*sx,(yb-ya)*sx)
for i,s in enumerate(F,1):
    if (L[s]==i).sum()>400:print('nube',[round(s[1].start*sx),round(1500+s[0].start*sx),round(s[1].stop*sx),round(1500+s[0].stop*sx)],(L[s]==i).sum())
nube('nubes-izq',lambda x,y,a:x<1330 and a>400 and y>1540);nube('nubes-der',lambda x,y,a:x>2010 and a>400 and y>1540 and not(y<1670 and x<2700));nube('nubecita1',lambda x,y,a:1330<=x<1660 and a>400);nube('nubecita2',lambda x,y,a:1700<x<=2010 and a>400)
def suelta(n,x0,y0,x1,y1):
    dd=np.clip(T-B,0,255).max(-1)[y0:y1,x0:x1];L,_=nd.label(nd.gaussian_filter(dd,1.5)> (20 if x0 else 13));g=np.argmax(np.bincount(L.ravel())[1:])+1;m=nd.gaussian_filter(nd.binary_fill_holes(L==g).astype(np.float32),1.2)
    sv(n,np.dstack([T[y0:y1,x0:x1],m*255]).astype(np.uint8),x0,y0,x1-x0,y1-y0,esc=1)
suelta('nubecita3',0,1440,190,1560);suelta('nubecita4',3222,1440,3356,1545)
# --- planeta rojo: rocas, polvo y el planeta nuevo
os.chdir(G);p=key('gPlan',0);m=p[...,3]>128;s=nd.find_objects(m.astype(int))[0];p=p[s];print('planeta',p.shape);R=200;sv('rojo',p,2950-R,745-R,2*R,2*R,esc=1.4)
obj('rocas1','gR',c1(2480,600,2850,1000));obj('rocas2','gR',c1(3040,480,3356,1000))
fr=np.zeros((H,W),bool)
for n in('rocas1','rocas2'):
    q=M[n];a=np.array(Image.open(O+n+'.webp'))[...,3];X,Y,w,h=int(q['x']+1138),int(q['y']),int(round(q['w'])),int(round(q['h']));m=cv2.resize(a,(w,h))>30;fr[Y:Y+h,X:X+w]|=m[:,:W-X]
fr=nd.binary_dilation(fr,iterations=5);b=(2500,560,3356,960);x0,y0,x1,y1=b;T3=T.copy();T3[y0:y1,x0:x1]=cv2.inpaint(T.astype(np.uint8)[y0:y1,x0:x1],(fr[y0:y1,x0:x1]*255).astype(np.uint8),6,cv2.INPAINT_TELEA)
pl=1-nd.gaussian_filter((np.hypot(xx-2950,yy-745)<212).astype(np.float32),8);luz('polvo',*b,src=T3,masc=(pl*nd.gaussian_filter((((((xx-2935)*np.cos(-.36)+(yy-745)*np.sin(-.36))/440)**2+((-(xx-2935)*np.sin(-.36)+(yy-745)*np.cos(-.36))/150)**2)<1).astype(np.float32),25))[y0:y1,x0:x1])
# --- estrellas fugaces y satelite de abajo
for n,b in dict(fugaz1=(1240,2140,1420,2270),fugaz2=(1840,1990,2110,2160),fugaz3=(2460,2110,2970,2380)).items():luz(n,*b,masc=blob(*b,thr=9,dil=5))
b=(1995,2260,2135,2375);x0,y0,x1,y1=b;d=np.clip(T-B,0,255).max(-1)[y0:y1,x0:x1];L,_=nd.label(nd.binary_closing(d>26,iterations=2));g=np.argmax(np.bincount(L.ravel())[1:])+1;m=nd.gaussian_filter(nd.binary_fill_holes(L==g).astype(np.float32),.7);sv('sat6',np.dstack([T[y0:y1,x0:x1],m*255]).astype(np.uint8),x0,y0,x1-x0,y1-y0)
# --- la luna: el dibujo de siempre, rellenando lo que la tapaba
x0,y0,x1,y1=1440,960,3300,1800;oc=nd.binary_dilation(OC[y0:y1,x0:x1]>25,iterations=9)
tt=T.astype(np.uint8)[y0:y1,x0:x1];s=.5;mi=cv2.resize(tt,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);mo=(cv2.resize((oc*255).astype(np.uint8),(mi.shape[1],mi.shape[0]))>20).astype(np.uint8)*255
f=cv2.inpaint(mi,mo,9,cv2.INPAINT_TELEA);f=cv2.resize(f,(x1-x0,y1-y0),interpolation=cv2.INTER_CUBIC).astype(np.float32);rng=np.random.default_rng(3);f+=(nd.gaussian_filter(rng.normal(0,1,f.shape[:2]),2.2)*18)[...,None]
o=nd.gaussian_filter(oc.astype(np.float32),2)[...,None];lu=T[y0:y1,x0:x1]*(1-o)+f*o
np.save(G+'luna_rgb.npy',lu.clip(0,255).astype(np.uint8));np.save(G+'luna_oc.npy',oc)
json.dump(M,open(G+'pos.json','w'),indent=0)
print(len(M),sum(os.path.getsize(O+f) for f in os.listdir(O))//1024,'KB')
# recorte de la luna
lu=np.load(G+'luna_rgb.npy').astype(np.float32);f0=nd.gaussian_filter(lu,(0,0,0))
gr=lu.mean(-1);tinte=np.stack([gr*.985,gr*.99,gr*1.05],-1);o=nd.gaussian_filter(oc.astype(np.float32),3)[...,None];lu=lu*(1-o)+tinte*o
pg=np.int32([[(55,248),(130,198),(235,148),(330,108),(420,66),(470,52),(560,46),(660,50),(800,56),(890,68),(925,86),(1075,122),(1245,178),(1345,241),(1480,326),(1560,416),(1655,496),(1755,630),(1790,760),(1790,840),(900,840),(620,745),(430,665),(290,565),(180,450),(90,335)]])
m=np.zeros(gr.shape,np.uint8);cv2.fillPoly(m,pg,255);pol=nd.gaussian_filter(m/255.,2.5)
d=np.clip(T[y0:y1,x0:x1]-B[y0:y1,x0:x1]-6,0,255).max(-1);d=np.where(oc,0,d);sol=np.clip(d/30,0,1);sol=np.maximum(sol,oc*(nd.gaussian_filter(m/255.,1)>.9))
rell=nd.binary_fill_holes(nd.binary_closing(sol>.5,iterations=14)&(m>0));y=np.arange(y1-y0)[:,None]/1.
fade=1-np.clip((y-560-np.clip((np.arange(x1-x0)[None]-600)/900,0,1)*160)/190,0,1)
al=np.maximum(sol*(d>0),nd.gaussian_filter(rell.astype(np.float32),2))*pol*np.maximum(fade,0)
# suaviza el borde del poligono donde no toca el contorno de verdad
al=np.where((sol>.3)|(nd.distance_transform_edt(m>0)>16),al,al*sol)
sv('luna',np.dstack([lu.clip(0,255),al*255]).astype(np.uint8),x0,y0,x1-x0,y1-y0,esc=1,q=88)
# fondo: el espacio limpio, y el trozo del centro para el movil
Fo=Image.open(G+'gFondo.png').convert('RGB');Fo.save(O+'fondo.webp',quality=84,method=6);Fo.resize((3356,2447),Image.LANCZOS).crop((1138,0,2218,2447)).save(O+'fondo-m.webp',quality=82,method=6)
json.dump(M,open(G+'pos.json','w'),indent=0)
# prueba: todo junto
ORD='remolino cometa fugaz1 fugaz2 fugaz3 agujero2 agujero1 trozos1 trozos2 tablero1 tablero2 colores polvo rojo rocas1 rocas2 luna base cupula1 cupula2 cupula3 rover palo tela tierra estacion a-1 a-2 a-3 a-4 a-5 a-6 p-peon1 p-torre p-rey1 p-peon2 p-peon3 p-rey2 p-alfil p-torre2 p-caballo p-alfil2 p-peon4 astronauta nubes-izq nubes-der nubecita1 nubecita2 nubecita3 nubecita4 sat1 sat2 sat3 sat4 sat5 sat6 portal camino2 camino'.split()
assert set(ORD)==set(M),set(M)^set(ORD)
Z=Fo.resize((3356,2447)).convert('RGBA')
for n in ORD:
    q=M[n];i=Image.open(O+n+'.webp').convert('RGBA').resize((round(q['w']),round(q['h'])));t=Image.new('RGBA',Z.size);t.paste(i,(round(q['x']+1138),round(q['y'])));Z=Image.alpha_composite(Z,t)
Z.convert('RGB').save(G+'junto.png');print('todo junto:',G+'junto.png','posiciones:',G+'pos.json')
