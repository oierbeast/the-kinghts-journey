"""Repaso de la transparencia de los sitios: pone caballos en todos los bordes por los que se pisa, con la misma regla que ciudad/hd.js.
Uso: python editor/herramientas/repasa_sitios.py cueva cafe ...   Deja repaso-<sitio>.jpg en la carpeta temporal. Necesita Pillow."""
import json,sys,math,tempfile
T=tempfile.gettempdir()
from PIL import Image,ImageDraw
import os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/';S='ciudad/sitios/'
sp=Image.open(R+'ciudad/pers/traje-s.webp').convert('RGBA');h=165;sp=sp.resize((round(sp.width*h/sp.height),h))
def pip(P,x,y):
    c=False;j=len(P)-1
    for i in range(len(P)):
        a,b=P[i],P[j]
        if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]:c=not c
        j=i
    return c
def linea(B,x):
    B=sorted(B)
    if x<=B[0][0]:return B[0][1]
    for a,b in zip(B,B[1:]):
        if x<=b[0]:return a[1]+(b[1]-a[1])*(x-a[0])/max(1,b[0]-a[0])
    return B[-1][1]
def hoja(z,paso=95):
    d=json.load(open(R+S+z+'/'+z+'-nav.json'));m=Image.new('RGBA',(d['mapa']['w'],d['mapa']['h']))
    for t in d['mapa']['trozos']:m.paste(Image.open(R+S+z+'/'+t['img']).convert('RGBA').resize((t['w'],t['h'])),(t['x'],t['y']))
    fg=Image.open(R+S+z+'/foreground.webp').convert('RGBA');A={**{k:v['poligono'] for k,v in d['zonas'].items()},**{k:v['poligono'] for k,v in d['conectores'].items()}};O=list(d['obstaculos'].values());pts=[]
    for k,P in A.items():
        L=[]
        for a,b in zip(P,P[1:]+P[:1]):
            n=max(1,int(math.dist(a,b)/paso))
            for i in range(n):L.append((a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))
        cx=sum(p[0] for p in P)/len(P);cy=sum(p[1] for p in P)/len(P)
        for q in L:
            for f in(14,):
                for w in range(0,360,45):
                    x=q[0]+f*math.cos(math.radians(w));y=q[1]+f*math.sin(math.radians(w))
                    if pip(P,x,y) and not any(pip(o,x,y) for o in O) and all(math.dist((x,y),(e[0],e[1]))>70 for e in pts):pts.append((x,y,k));break
        for o in O: # y alrededor de cada obstaculo
            for q in o:
                for w in range(0,360,45):
                    x=q[0]+22*math.cos(math.radians(w));y=q[1]+16*math.sin(math.radians(w))
                    if pip(P,x,y) and not any(pip(t,x,y) for t in O) and all(math.dist((x,y),(e[0],e[1]))>70 for e in pts):pts.append((x,y,k));break
    out=[]
    for v in(0,1):
        im=m.copy()
        for i,(x,y,k) in enumerate(sorted(pts,key=lambda p:p[1])):
            if i%2!=v:continue
            capa=Image.new('RGBA',im.size);capa.alpha_composite(sp,(round(x-sp.width/2),round(y-h*.97)))
            for o in d['oclusores']:
                if k in o['zonas'] and y<linea(o['base'],x):
                    r=fg.crop((o['sx'],o['sy'],o['sx']+o['w'],o['sy']+o['h']));al=r.getchannel('A');bx=(o['x'],o['y'],o['x']+o['w'],o['y']+o['h']);c=capa.crop(bx);ca=c.getchannel('A');from PIL import ImageChops
                    c.putalpha(ImageChops.multiply(ca,ImageChops.invert(al)));capa.paste(c,bx)
            im.alpha_composite(capa)
        out.append(im.convert('RGB').crop((280,60,2420,1490)))
    return out
if __name__=='__main__':
    for z in sys.argv[1:]:
        a=hoja(z);w=Image.new('RGB',(2140,2870));w.paste(a[0],(0,0));w.paste(a[1],(0,1440));w.resize((1600,2146)).save(T+f'/repaso-{z}.jpg',quality=88)
