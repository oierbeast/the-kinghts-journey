# Dibuja niveles35.json en laminas: una por mapa y una con todo. python3 lamina35.py
import json
from PIL import Image,ImageDraw,ImageFont
F=lambda s,b=1:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s)
N=json.load(open('niveles35.json'));C={'Jardín':'#4f9a45','Islas':'#2f8fc0','Desierto':'#d08a34','Nieve':'#6f9fd6','Lava':'#c8452c','Espacio':'#6a4fc4','Película':'#77757a'}
W,H=330,392;K=30
def carta(l):
    i=Image.new('RGB',(W*2,H*2),'#14182b');d=ImageDraw.Draw(i);col=C[l['mapa']];s=2
    d.rounded_rectangle((8,8,W*2-8,H*2-8),28,fill='#1d2340',outline=col,width=5)
    d.text((W,38),l['n'],font=F(35),fill='#fff',anchor='mm')
    t=min(560//l['W'],560//l['H'],100);x0=W-t*l['W']/2;y0=360-t*l['H']/2
    T={(a,b):k for a,b,k in l.get('T',[])};fig=l['tipo']=='figura';cas={tuple(c) for c in l['casillas']} if fig else {(x,y) for x in range(l['W']) for y in range(l['H']) if T.get((x,y))!='#'}
    for x,y in cas:
        a,b=x0+x*t,y0+y*t;osc=(x+y)%2;k=T.get((x,y));f='#cfd6ea' if not osc else '#8d99bd'
        if fig:f=col
        if k=='O':f='#3fc07a'
        if k=='H':f='#bfeaff'
        if k=='0':f='#ff7a2e'
        if k=='1':f='#7a2c25'
        if k in('<','>','^','v'):f='#58bdf0'
        d.rounded_rectangle((a+3,b+3,a+t-3,b+t-3),12,fill=f);cx,cy=a+t/2,b+t/2;q=t*.3
        if fig and osc:d.rounded_rectangle((a+3,b+3,a+t-3,b+t-3),12,fill=tuple(int(v*.78) for v in Image.new('RGB',(1,1),col).getpixel((0,0))))
        if k=='S':d.pieslice((cx-q*1.1,cy-q*1.1,cx+q*1.1,cy+q*.9),180,360,fill='#e2453c');d.rectangle((cx-q*.35,cy-q*.1,cx+q*.35,cy+q*.9),fill='#fff2d8')
        if k in('<','>','^','v'):
            v={'>':[(-1,-.8),(-1,.8),(1,0)],'<':[(1,-.8),(1,.8),(-1,0)],'^':[(-.8,1),(.8,1),(0,-1)],'v':[(-.8,-1),(.8,-1),(0,1)]}[k];d.polygon([(cx+m*q*.8,cy+n*q*.8) for m,n in v],fill='#fff')
        if k in('a','b'):d.ellipse((cx-q,cy-q,cx+q,cy+q),fill='#0a0716',outline='#ff9b3d' if k=='a' else '#5fe0ff',width=9)
        if k=='O':d.ellipse((cx-q*.7,cy-q*.7,cx+q*.7,cy+q*.7),fill='#2b8fe0')
    ce=lambda p:(x0+p[0]*t+t/2,y0+p[1]*t+t/2)
    for c in l.get('cosas',[]):
        cx,cy=ce(c);q=t*.24;d.polygon([(cx,cy-q),(cx+q,cy),(cx,cy+q),(cx-q,cy)],fill='#ffd23f',outline='#5a3a00')
    if 'meta' in l:cx,cy=ce(l['meta']);q=t*.3;d.rounded_rectangle((cx-q*.8,cy-q,cx+q*.8,cy+q),10,fill='#2a1a10',outline='#ffd23f',width=6)
    cx,cy=ce(l['sale']);q=t*.27;d.ellipse((cx-q,cy-q,cx+q,cy+q),fill='#fff',outline='#222',width=5);d.text((cx,cy),'C',font=F(int(t*.32)),fill='#222',anchor='mm')
    d.text((W,H*2-62),('%d casillas'%len(cas) if fig else '%d saltos'%l['saltos']),font=F(28,0),fill='#c9d2f0',anchor='mm')
    return i.resize((W,H),Image.LANCZOS)
ms=list(C);S=Image.new('RGB',(5*W+230,len(ms)*H),'#0d1020');d=ImageDraw.Draw(S)
for r,m in enumerate(ms):
    q=[l for l in N if l['mapa']==m];d.rectangle((0,r*H,12,r*H+H),fill=C[m]);d.text((30,r*H+60),m,font=F(32),fill='#fff')
    reg=next((l['regla'] for l in q if 'regla' in l),'Figuras de siempre: pisa todas las casillas, sin repetir.');ln='';y=r*H+115
    for w in reg.split()+['']:
        if d.textlength(ln+' '+w,font=F(19,0))>190 or not w:d.text((30,y),ln.strip(),font=F(19,0),fill='#c9d2f0');y+=27;ln=''
        ln+=' '+w
    for i,l in enumerate(q):S.paste(carta(l),(230+i*W,r*H))
S.save('niveles35.png');print(S.size)
