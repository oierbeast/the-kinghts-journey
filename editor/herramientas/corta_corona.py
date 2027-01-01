"""Dibujos de la corona de las 7 piezas, desde corona/corona.webp. Ejecutar en la carpeta del juego: python3 editor/herramientas/corta_corona.py
 corona/capas.webp   la corona en dos capas: detras | delante (560x400)
 corona/piezas.webp  las 7 piezas y el fantasma (8 x 560x400)
 corona/puesta.webp  la corona puesta en cada postura del marmol (11 x 460x494; la postura va en 60,110). Va encima del caballo: ya lleva recortada la cabeza
En L: postura, x, y, tamano, giro y 1 si va en espejo. """
from PIL import Image,ImageDraw,ImageFilter,ImageChops
C=Image.open('corona/corona.webp').convert('RGBA')
FR=[(0,0),(100,0),(98,100),(110,150),(124,215),(132,232),(147,239),(160,233),(232,158),(214,142),(210,122),(220,106),(240,99),(260,107),(269,126),(262,146),(252,156),(278,195),(300,226),(310,248),(325,259),(350,260),(366,248),(434,172),(417,158),(413,140),(422,126),(440,120),(458,127),(464,118),(464,0),(560,0),(560,400),(0,400)]
m=Image.new('L',(2240,1600),0);ImageDraw.Draw(m).polygon([(x*4,y*4) for x,y in FR],fill=255);m=m.resize((560,400),3)
a=C.getchannel('A');F=C.copy();F.putalpha(ImageChops.multiply(a,m));B=C.copy();B.putalpha(ImageChops.multiply(a,ImageChops.invert(m).filter(ImageFilter.MaxFilter(3))))
PV=(250,330)
def capa(L,x,y,k,r,fl,S=(340,384),off=(60,110)):
  # coloca el pivote del dibujo en x,y
  q=L;px=PV[0]
  if fl:q=L.transpose(Image.FLIP_LEFT_RIGHT);px=560-PV[0]
  q=q.resize((round(560*k),round(400*k)),3);o=Image.new('RGBA',(S[0]+2*off[0],S[1]+off[1]));t=Image.new('RGBA',o.size)
  t.paste(q,(round(off[0]+x-px*k),round(off[1]+y-PV[1]*k)),q);return t.rotate(-r,Image.BICUBIC,center=(off[0]+x,off[1]+y))
L=[('S',170,63,.285),('C',170,63,.285),('E',180,66,.285,8),('W',160,66,.285,-8,1),('N',172,56,.285,0,1),('J',142,84,.27,-10,1),('K',206,84,.27,10),('G',172,64,.28,2),('V',150,68,.27,-8),('L',66,262,.26,-62),('g',166,70,.27,4)]
M=Image.open('mapa/marble.webp').convert('RGBA');K='SCEWNJKGVLg'
inv=ImageChops.invert;mul=ImageChops.multiply
def encima(f,p,S):
  T=(S[0]+120,S[1]+110);al=Image.new('L',T,0);al.paste(f.getchannel('A'),(60,110))
  b=capa(B,*p,*([0]*(5-len(p))),S=S);b.putalpha(mul(b.getchannel('A'),inv(al)));q=capa(F,*p,*([0]*(5-len(p))),S=S)
  s=mul(ImageChops.offset(q.getchannel('A'),0,9).filter(ImageFilter.GaussianBlur(5)),Image.new('L',T,120));sm=Image.new('RGBA',T,(60,25,10,0));sm.putalpha(mul(s,al))
  b.alpha_composite(sm);b.alpha_composite(q);return b
o=Image.new('RGBA',(460*11,494))
for c,*p in L:n=K.index(c);o.paste(encima(M.crop((n*340,0,n*340+340,384)),p,(340,384)),(460*n,0))
o.save('corona/puesta.webp',quality=90)
o=Image.new('RGBA',(1120,400));o.paste(B,(0,0));o.paste(F,(560,0));o.save('corona/capas.webp',quality=92)
# las piezas: pincho izquierdo, pico de atras, rubi, otro pico de atras, pinchos de la derecha y el aro en dos mitades, con pestanas
Z=4
def zona(pol,mas=(),menos=()):
  m=Image.new('L',(560*Z,400*Z),0);d=ImageDraw.Draw(m);d.polygon([(x*Z,y*Z) for x,y in pol],fill=255)
  for v,c in((255,mas),(0,menos)):
    for x,y in c:d.ellipse([(x-12)*Z,(y-12)*Z,(x+12)*Z,(y+12)*Z],fill=v)
  return m.resize((560,400),3)
AR=[(0,236),(64,262),(120,290),(200,313),(300,322),(380,318),(436,300),(560,262)];tira=lambda a,b:[q for q in AR if a<=q[0]<=b]
fa,ba=F.getchannel('A'),B.getchannel('A')
T1,T2,T3,T4=(96,287),(226,324),(396,322),(262,356)
Zs=[(fa,zona([(0,0),(147,0),(147,300)]+[(120,290),(64,262),(0,236)],[T1])),(ba,zona([(0,0),(238,0),(238,400),(0,400)])),(fa,zona([(147,0),(328,0),(328,321),(300,322),(200,313),(147,299)],[T2])),(ba,zona([(238,0),(428,0),(428,400),(238,400)])),(fa,zona([(328,0),(560,0),(560,262),(436,300),(380,318),(328,321)],[T3])),
 (fa,zona([(0,236),(64,262),(120,290),(200,313),(250,317),(250,400),(0,400)],[T4],[T1,T2])),(fa,zona([(250,317),(300,322),(380,318),(436,300),(560,262),(560,400),(250,400)],(),[T4,T3]))]
o=Image.new('RGBA',(4480,400));jun=Image.new('L',(560,400),0);cen=[]
for i,(a,z) in enumerate(Zs):
  al=mul(a,z);p=C.copy();p.putalpha(al);bd=mul(ImageChops.subtract(al,al.filter(ImageFilter.MinFilter(7))),inv(Image.new('L',(560,400),60)));p=Image.composite(Image.new('RGBA',(560,400),(70,36,8,255)),p,bd);p.putalpha(al);o.paste(p,(560*i,0));jun=ImageChops.lighter(jun,bd)
  x0,y0,x1,y1=al.point(lambda v:255 if v>90 else 0).getbbox();cen.append([(x0+x1)//2,(y0+y1)//2])
f=Image.new('RGBA',(560,400),(255,214,110,0));f.putalpha(ImageChops.lighter(C.getchannel('A').point(lambda v:int(v*.17)),jun.point(lambda v:int(v*.75))));o.paste(f,(3920,0));o.save('corona/piezas.webp',quality=92);print('CEN=',cen)
