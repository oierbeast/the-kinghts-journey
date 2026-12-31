"""Tras galaxia_capas.py, desde la raiz: python3 editor/herramientas/galaxia_plataforma.py CARPETA (la temporal que imprime galaxia_capas.py). Repara el borde de la plataforma del 25 y saca la pequena del 24."""
import numpy as np,cv2,sys
from PIL import Image
from scipy import ndimage as nd
G=sys.argv[1]+'/';Ta=np.array(Image.open(G+'todo-a.png')).astype(np.float32);B=np.load(G+'B.npy').astype(np.float32)
x0,y0,x1,y1=1260,370,2060,2060;im=np.array(Image.open('mapa/gal/camino.webp').convert('RGBA')).astype(np.float32);print(im.shape)
X0,Y0,X1,Y1=1690,370,2050,520;d=np.abs(Ta-B).max(-1)[Y0:Y1,X0:X1];p=nd.binary_fill_holes(nd.binary_closing(d>42,iterations=3));L,_=nd.label(p);p=L==np.argmax(np.bincount(L.ravel())[1:])+1;p=nd.binary_opening(p,iterations=4)
yy,xx=np.mgrid[Y0:Y1,X0:X1];p&=(((xx-1871)/168)**2+((yy-478)/100)**2<1.0)
a=nd.gaussian_filter(p.astype(np.float32),.8)*255;s=im[Y0-y0:Y1-y0,X0-x0:X1-x0];mas=a>s[...,3];s[mas,:3]=Ta[Y0:Y1,X0:X1][mas];s[...,3]=np.maximum(s[...,3],a)
Image.fromarray(im.clip(0,255).astype(np.uint8)).save('mapa/gal/camino.webp',quality=90,method=6)
q=np.array(Image.open('mapa/gal/camino.webp').convert('RGBA'))[0:300,425:785].astype(np.float32);r,g,b,A=q.transpose(2,0,1)
yy,xx=np.mgrid[0:300,0:360];az=nd.binary_dilation(nd.gaussian_filter(((b>r+28)&(b>150)&(A>60)).astype(float),2)>.35,iterations=6);L,_=nd.label(az);S=np.bincount(L.ravel());az=np.isin(L,[i for i in range(1,len(S)) if S[i]>400])&(yy>150);cx=186
def esp(v):
    M=np.zeros_like(v)
    for x in range(v.shape[1]):
        k=2*cx-x
        if 0<=k<v.shape[1]:M[:,x]=v[:,k]
    return M
M=esp(q);Maz=esp(az);o=nd.gaussian_filter(az.astype(np.float32),1.2)[...,None];z=q*(1-o)+M*o;res=nd.binary_dilation(az&Maz,iterations=2)
rgb=cv2.inpaint(z[...,:3].clip(0,255).astype(np.uint8),(res*255).astype(np.uint8),5,cv2.INPAINT_TELEA);al=np.where(res,255,z[...,3])
al=al*nd.gaussian_filter(nd.binary_opening(al>200,iterations=3).astype(np.float32),.8)
im=Image.fromarray(np.dstack([rgb,al]).clip(0,255).astype(np.uint8));bb=Image.fromarray((al>60).astype(np.uint8)*255).getbbox();im=im.crop(bb);im.save('mapa/gal/plataforma.webp',quality=90,method=6)
# quita la mancha del centro del borde
im=np.array(im).astype(np.float32);yy,xx=np.mgrid[0:im.shape[0],0:im.shape[1]];m=np.clip((1-np.maximum(abs(xx-168)/26,abs(yy-186)/20))*4,0,1)[...,None]
s=np.roll(im,(-3,-50),(0,1));im=im*(1-m)+s*m;Image.fromarray(im.clip(0,255).astype(np.uint8)).save('mapa/gal/plataforma.webp',quality=90,method=6)
