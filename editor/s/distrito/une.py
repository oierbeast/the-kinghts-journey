import cv2,numpy as np
U='/mnt/user-data/uploads/Downloads/Gemini_Generated_Image_';D='/home/claude/di/'
K=['d48f996c2b3ec331','dc31db57dbce4e3d','704ccde5efc4d949','c7273d0a6ab9f97a']
L=cv2.imread(D+'limpio.png');H,W=L.shape[:2];w,h=1478,832;PX=[(0,0),(W-w,0),(0,H-h),(W-w,H-h)]
T=[cv2.imread(U+k+'.jpeg') for k in K];tw=T[0].shape[1];S=tw/w;FW,FH=round(W*S),round(H*S);print([t.shape for t in T],'escala',S,'final',FW,FH)
R=cv2.resize(L,(FW,FH),interpolation=cv2.INTER_CUBIC);G=lambda i:cv2.cvtColor(i,cv2.COLOR_BGR2GRAY)
O=[]
for n,(t,(x,y)) in enumerate(zip(T,PX)):
    X,Y=min(round(x*S),FW-tw),min(round(y*S),FH-round(h*S));th=min(round(h*S),FH-Y);t=cv2.resize(t,(tw,th),interpolation=cv2.INTER_LANCZOS4);r=R[Y:Y+th,X:X+tw]
    # 1 ajuste global
    M=np.eye(2,3,dtype=np.float32);a=cv2.GaussianBlur(G(r),(0,0),3);b=cv2.GaussianBlur(G(t),(0,0),3)
    cc,M=cv2.findTransformECC(a,b,M,cv2.MOTION_AFFINE,(3,200,1e-6),None,5);t1=cv2.warpAffine(t,M,(tw,th),flags=cv2.INTER_LANCZOS4|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
    # 2 ajuste local suave
    f=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);cl=cv2.createCLAHE(3,(8,8));fl=f.calc(cl.apply(cv2.GaussianBlur(G(r),(0,0),2)),cl.apply(cv2.GaussianBlur(G(t1),(0,0),2)),None)
    fl=np.stack([cv2.GaussianBlur(cv2.medianBlur(fl[...,c],5),(0,0),22) for c in(0,1)],-1);gy,gx=np.mgrid[0:th,0:tw].astype(np.float32);t2=cv2.remap(t1,gx+fl[...,0],gy+fl[...,1],cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
    m=np.hypot(fl[...,0],fl[...,1])
    # 3 tono: manda el mapa limpio en las bajas frecuencias
    lo=lambda i:cv2.GaussianBlur(i.astype(np.float32),(0,0),70);t3=np.clip(t2.astype(np.float32)+(lo(r)-lo(t2)),0,255)
    print(n+1,'corr %.3f'%cc,'desfase medio %.1f px, max %.1f'%(m.mean(),m.max()),'nitidez x%.1f'%(cv2.Laplacian(G(t3.astype('uint8')),cv2.CV_64F).var()/cv2.Laplacian(G(r),cv2.CV_64F).var()))
    O.append((X,Y,t3))
def costura(A,B): # A izq / B der, mismo tamano; devuelve mascara de B
    e=cv2.GaussianBlur(np.abs(A-B).sum(-1),(0,0),2)+.5;n,m=e.shape;c=e.copy();p=np.zeros((n,m),int)
    for i in range(1,n):
        q=np.pad(c[i-1],1,constant_values=1e9);s=np.stack([q[:-2],q[1:-1],q[2:]]);k=s.argmin(0);p[i]=k-1;c[i]+=s.min(0)
    j=c[-1,20:-20].argmin()+20;M=np.zeros((n,m),np.float32)
    for i in range(n-1,-1,-1):M[i,j:]=1;j=min(max(j+p[i,j],0),m-1)
    return M
def mezcla(A,B,M,niv=5):
    gA,gB,gM=[A],[B],[M]
    for _ in range(niv):gA.append(cv2.pyrDown(gA[-1]));gB.append(cv2.pyrDown(gB[-1]));gM.append(cv2.pyrDown(gM[-1]))
    o=gA[-1]*(1-gM[-1][...,None])+gB[-1]*gM[-1][...,None]
    for i in range(niv-1,-1,-1):
        z=(gA[i].shape[1],gA[i].shape[0]);o=cv2.pyrUp(o,dstsize=z)+(gA[i]-cv2.pyrUp(gA[i+1],dstsize=z))*(1-gM[i][...,None])+(gB[i]-cv2.pyrUp(gB[i+1],dstsize=z))*gM[i][...,None]
    return o
def junta(a,b): # horizontal
    x=b[0]-a[0];n=a[2].shape[1]-x;M=np.zeros((a[2].shape[0],x+b[2].shape[1]),np.float32);M[:,x+n:]=1;M[:,x:x+n]=costura(a[2][:,x:],b[2][:,:n])
    A=np.concatenate([a[2],b[2][:,n:]],1);B=np.concatenate([a[2][:,:x],b[2]],1);return mezcla(A,B,M),M
a,Ma=junta(O[0],O[1]);b,Mb=junta(O[2],O[3]);t=lambda i:i.transpose(1,0,2)
F,Mc=junta((0,0,t(a)),(O[2][1],0,t(b)));F=np.clip(t(F),0,255).astype('uint8');print(F.shape)
cv2.imwrite(D+'centro-hd.png',F);cv2.imwrite('/tmp/di-peq.jpg',cv2.resize(F,(1900,round(1900*FH/FW)),interpolation=cv2.INTER_AREA))
# comparacion: original / HD, a la misma escala
