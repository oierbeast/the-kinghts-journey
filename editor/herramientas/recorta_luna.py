"""Recorta las hojas de editor/s/luna/ (Gemini, dibujo 2D): los pulpos de la luna y su rey. Mismo hueco y mismo suelo que las tiras 3D de antes, asi el codigo no cambia."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import recorta_hojas as H,numpy as np
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));H.U=R+'/editor/s/luna/%s.jpeg'
def tira(n,W,Hh,suelo,alto):
    # suelo = fila donde apoya; alto = altura del pulpo de frente
    L=[im for f in H.figs(n,2,4,True) for _,im,cx,p in f];k=alto/L[0].height;S=Image.new('RGBA',(W*8,Hh));print(n,[(i.width,i.height) for i in L],k)
    for i,im in enumerate(L):
        e=min(k,(W-4)/im.width,(suelo-2)/im.height);q=im.resize((round(im.width*e),round(im.height*e)),Image.LANCZOS);x=round((W-q.width)/2)
        S.alpha_composite(q,(i*W+x,suelo-q.height))
    S.save(R+'/luna/%s.webp'%n,quality=88,method=6);print(S.size,os.path.getsize(R+'/luna/%s.webp'%n));return L
if __name__=='__main__':
    P=tira('pulpo',300,320,316,282);tira('rey',320,384,380,334)
    # platillo: vacio y con cuatro pulpos asomados dentro de la cupula; se cambian solo esos dos huecos de cosas.webp
    n=H.figs('nave',1,1,False)[0][0][1];w,h=n.size;print('nave',w,h);yy,xx=np.mgrid[0:h,0:w]
    X=(xx-w*.499)/(w*.264);Y=yy-h*.42;den=np.where(Y<0,(X**2+(Y/(h*.395))**2)<1,(X**2+(Y/(h*.165))**2)<1).astype(np.uint8)*255
    M=Image.fromarray(den);D=Image.new('RGBA',(w,h))
    for k,cx,suelo,al in((4,.40,.60,.50),(0,.60,.60,.52),(2,.33,.72,.44),(0,.50,.76,.50)):
        im=P[k];e=h*al/im.height;q=im.resize((round(im.width*e),round(im.height*e)),Image.LANCZOS);D.alpha_composite(q,(round(w*cx-q.width/2),round(h*suelo-q.height)))
    im=P[2].transpose(Image.FLIP_LEFT_RIGHT);e=h*.44/im.height;q=im.resize((round(im.width*e),round(im.height*e)),Image.LANCZOS);D.alpha_composite(q,(round(w*.67-q.width/2),round(h*.72-q.height)))
    # cristal por delante: un velo lila y los brillos del dibujo
    A=np.array(n).astype(float);d=np.array(D).astype(float);a=d[...,3:]/255*(den[...,None]/255.);br=np.clip((A[...,:3].min(-1,keepdims=True)-222)/25,0,1)*.8
    c=(d[...,:3]*.86+np.array([205,190,232])*.14)*(1-br)+A[...,:3]*br;B=A.copy();B[...,:3]=A[...,:3]*(1-a)+c*a;ll=Image.fromarray(B.clip(0,255).astype(np.uint8),'RGBA')
    C=Image.open(R+'/luna/cosas.webp').convert('RGBA');k=388/w
    for i,im in enumerate((n,ll)):
        q=im.resize((388,round(h*k)),Image.LANCZOS);C.paste(Image.new('RGBA',(480,420)),(i*480,0));C.alpha_composite(q,(i*480+46,414-q.height))
    C.save(R+'/luna/cosas.webp',quality=90,method=6)
    # Laika: mismo alto que en la tira 3D; la de la pata levantada es tambien el eco de la ciudad
    L=[im for f in H.figs('laika',2,4,True) for _,im,cx,p in f];k=268/L[0].height;S=Image.new('RGBA',(2400,320))
    for i,im in enumerate(L):
        e=min(k,292/im.width);q=im.resize((round(im.width*e),round(im.height*e)),Image.LANCZOS);S.alpha_composite(q,(i*300+(300-q.width)//2,315-q.height))
    S.save(R+'/luna/laika.webp',quality=88,method=6)
    im=L[4];e=min(420/im.width,488/im.height);q=im.resize((round(im.width*e),round(im.height*e)),Image.LANCZOS);E=Image.new('RGBA',(420,488));E.alpha_composite(q,((420-q.width)//2,488-q.height));E.save(R+'/ciudad/ecos/s-laika.webp',quality=88,method=6)
    # trastos del circo: huecos 2 a 5 de cosas.webp, cada uno del ancho o alto que tenia
    L=[im for f in H.figs('circo',2,2,False) for _,im,cx,p in f];C=Image.open(R+'/luna/cosas.webp').convert('RGBA');print([(i.width,i.height) for i in L])
    for i,(im,(w,h)) in enumerate(zip(L,((310,307),(300,362),(360,300),(355,300)))):
        e=min(w/im.width,h/im.height);q=im.resize((round(im.width*e),257 if i==2 else round(im.height*e)),Image.LANCZOS);C.paste(Image.new('RGBA',(480,420)),((i+2)*480,0));C.alpha_composite(q,((i+2)*480+(480-q.width)//2,415-q.height))
    C.save(R+'/luna/cosas.webp',quality=90,method=6)
    # final: platillo con los pulpos apretados contra el cristal, y con uno saliendo a la fuerza por la ventana de un lado (luna/nave2.webp)
    from PIL import ImageDraw;w,h=n.size
    def lleno(sitios):
        D=Image.new('RGBA',(w,h))
        for k,cx,suelo,al,ro,fl in sitios:
            im=P[k];im=im.transpose(Image.FLIP_LEFT_RIGHT) if fl else im;e=h*al/im.height;q=im.resize((round(im.width*e),round(im.height*e)),Image.LANCZOS).rotate(ro,expand=True,resample=Image.BICUBIC);x,y=round(w*cx-q.width/2),round(h*suelo-q.height);D.alpha_composite(q.crop((max(0,-x),max(0,-y),q.width,q.height)),(max(0,x),max(0,y)))
        d=np.array(D).astype(float);a=d[...,3:]/255*(den[...,None]/255.);c=(d[...,:3]*.88+np.array([205,190,232])*.12)*(1-br)+A[...,:3]*br;B=A.copy();B[...,:3]=A[...,:3]*(1-a)+c*a;return Image.fromarray(B.clip(0,255).astype(np.uint8),'RGBA')
    APR=[(4,.36,.44,.42,14,0),(0,.62,.42,.42,-16,0),(5,.50,.36,.40,160,0),(2,.29,.62,.46,-8,0),(2,.72,.62,.46,10,1),(4,.44,.66,.50,-6,0),(0,.58,.70,.50,8,0),(6,.37,.80,.42,0,0),(0,.66,.84,.42,-12,0),(4,.51,.86,.46,3,0)]
    ap=lleno(APR);ve=lleno(APR[:-2]);E=Image.new('RGBA',(w+round(w*.24),h));E.alpha_composite(ve,(0,0));dr=ImageDraw.Draw(E);X0,Y0,rx,ry=w*.845,h*.585,w*.085,h*.12
    for m,c in((1.32,(22,40,66,255)),(1.2,(150,180,198,255)),(1.02,(22,40,66,255)),(.92,(18,26,52,255))):dr.ellipse((X0-rx*m,Y0-ry*m,X0+rx*m,Y0+ry*m),fill=c)
    im=P[5];e=h*.44/im.height;q=im.resize((round(im.width*e),round(im.height*e)),Image.LANCZOS).rotate(-18,expand=True,resample=Image.BICUBIC);mk=Image.new('L',E.size,0);md=ImageDraw.Draw(mk);md.ellipse((X0-rx*.92,Y0-ry*.92,X0+rx*.92,Y0+ry*.92),fill=255);md.rectangle((X0,Y0-h*.4,E.width,Y0+ry*.55),fill=255);Q=Image.new('RGBA',E.size);Q.alpha_composite(q,(round(X0-q.width*.36),round(Y0-q.height*.62)));Q.putalpha(Image.fromarray(np.minimum(np.array(Q)[...,3],np.array(mk))));E.alpha_composite(Q)
    S=Image.new('RGBA',(960,420));k=388/w
    for i,im in enumerate((ap,E)):
        q=im.resize((round(im.width*k),round(h*k)),Image.LANCZOS);S.alpha_composite(q.crop((0,0,min(q.width,434),q.height)),(i*480+46,414-q.height))
    S.save(R+'/luna/nave2.webp',quality=90,method=6);print('nave2',os.path.getsize(R+'/luna/nave2.webp'))
