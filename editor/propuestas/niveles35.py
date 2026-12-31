# 35 niveles propuestos (5 por mapa). Busca tableros, comprueba que tienen solucion y escribe niveles35.json y niveles35.png. python3 niveles35.py
import json,random,sys,time
from collections import deque
from PIL import Image,ImageDraw,ImageFont
sys.setrecursionlimit(5000)
L=[(1,2),(2,1),(-1,2),(-2,1),(1,-2),(2,-1),(-1,-2),(-2,-1)]
FIG={ # figuras normales: pisar todas las casillas una vez
'Jardín':[('Corazón','.#.#.|#####|#####|.###.|..#..'),('Mariposa','##...##|#######|.#####.|##.#.##')],
'Islas':[('Estrella de mar','..#..|#####|.###.|##.##'),('Pez','.###.#|######|######|.###.#')],
'Desierto':[('Pirámide','..##..|.####.|######|######'),('Vasija','.###.|.###.|#####|#####|.###.')],
'Nieve':[('Iglú','.###.|#####|#####|##.##'),('Gorro de lana','..##..|.####.|.####.|######|######')],
'Lava':[('Escudo','######|######|.####.|..##..'),('Llama','..#..|.##..|.###.|#####|#####|.###.')],
'Espacio':[('Planeta con anillo','..##..|.####.|######|.####.|..##..'),('Satélite','#.##.#|######|######|#.##.#')],
'Película':[('Bombilla','.###.|#####|#####|.###.|..#..|..#..'),('Butaca','.###.|##.##|#####|#####|#...#'),('Guante','#.#.#|#.#.#|#####|#####|.###.'),('Tele antigua','.#..#.|..##..|######|######|######|#....#'),('Bobina de cine','.#####.|##.#.##|#######|##.#.##|.#####.')]}
def ham(c,tope=6):
    c=set(c);n=len(c);t0=time.time()
    ady={p:[(p[0]+a,p[1]+b) for a,b in L if (p[0]+a,p[1]+b) in c] for p in c}
    def dfs(p,v,cam):
        if len(cam)==n:return cam
        if time.time()-t0>tope:return None
        for q in sorted((q for q in ady[p] if q not in v),key=lambda q:sum(r not in v for r in ady[q])):
            v.add(q);r=dfs(q,v,cam+[q])
            if r:return r
            v.discard(q)
    for s in sorted(c,key=lambda p:len(ady[p])):
        r=dfs(s,{s},[s])
        if r:return r
def celdas(t):return [(x,y) for y,f in enumerate(t.split('|')) for x,k in enumerate(f) if k=='#']
def figura(t,rnd):
    # si la figura tal cual no sale, prueba a quitar o poner pocas casillas, en espejo
    F=t.split('|');W=max(map(len,F));H=len(F);base=set(celdas(t));r=ham(base,2)
    if r:return sorted(base),r,W,H
    par=lambda p:{p,(W-1-p[0],p[1])};todas=[(x,y) for x in range((W+1)//2) for y in range(H)];import itertools
    for k in (1,2,3):
        for cs in itertools.combinations(todas,k):
            c=set(base)
            for p in cs:c^=par(p)
            if abs(sum((x+y)%2 for x,y in c)*2-len(c))>1 or len(c)<8:continue
            r=ham(c,.15)
            if r:return sorted(c),r,W,H
# --- reglas de cada mapa. Siempre: coge las cosas y llega a la puerta ---
D4={'>':(1,0),'<':(-1,0),'v':(0,1),'^':(0,-1)}
def mueve(p,d,B,j,modo):
    W,H,T=B['W'],B['H'],B['T'];den=lambda q:0<=q[0]<W and 0<=q[1]<H and T.get(q)!='#'
    q=(p[0]+d[0],p[1]+d[1]);paso=[q]
    if not den(q):return None
    k=T.get(q)
    if modo=='seta' and k=='S':
        q=(q[0]+d[0],q[1]+d[1])
        if not den(q):return None
        paso.append(q)
    elif modo=='corriente' and k in D4:
        a=D4[k];r=(q[0]+a[0],q[1]+a[1])
        if den(r):q=r;paso.append(q)
    elif modo=='hielo' and k=='H':
        a=(d[0]//2,0) if abs(d[0])==2 else (0,d[1]//2);a=(1 if a[0]>0 else -1 if a[0]<0 else 0,1 if a[1]>0 else -1 if a[1]<0 else 0)
        while T.get(q)=='H':
            r=(q[0]+a[0],q[1]+a[1])
            if not den(r):break
            q=r;paso.append(q)
    elif modo=='lava' and k in('0','1') and int(k)==j%2:return None
    elif modo=='gusano' and k in('a','b'):
        o=[c for c,v in T.items() if v==k and c!=q]
        if o:q=o[0];paso.append(q)
    return q,paso
def busca(B,modo,sin=False):
    m='nada' if sin else modo;I=B['I'];todo=(1<<len(I))-1;G=4
    s=(B['s'],0,0,G);Q=deque([s]);V={s:None}
    while Q:
        e=Q.popleft();p,k,j,g=e
        if p==B['f'] and k==todo:
            c=[];x=e
            while V[x]:x,ps=V[x];c.append(ps)
            return c[::-1]
        if modo=='agua' and g==0:continue
        for d in L:
            r=mueve(p,d,B,j+1,m)
            if not r:continue
            q,ps=r;k2=k
            for i,o in enumerate(I):
                if o in ps:k2|=1<<i
            if q==B['f'] and k2!=todo:continue
            g2=(4 if B['T'].get(q)=='O' else g-1) if modo=='agua' else 0
            n=(q,k2,(j+1)%2 if modo=='lava' else 0,g2)
            if n not in V:V[n]=(e,ps);Q.append(n)
def crea(modo,W,H,ni,lo,hi,rnd):
    todas=[(x,y) for x in range(W) for y in range(H)]
    for _ in range(60000):
        c=todas[:];rnd.shuffle(c);s=next(p for p in c if p[1]==H-1);f=next(p for p in c if p[1]==0);c=[p for p in c if p not in(s,f)]
        I=[c.pop() for _ in range(ni)];T={c.pop():'#' for _ in range(rnd.randint(3,W*H//5))}
        if modo=='seta':
            for _ in range(rnd.randint(2,3)):T[c.pop()]='S'
        if modo=='corriente':
            for _ in range(rnd.randint(4,6)):T[c.pop()]=rnd.choice('<>^v')
        if modo=='agua':
            for _ in range(2):T[c.pop()]='O'
        if modo=='hielo':
            y=rnd.randint(1,H-2);x=rnd.randint(0,W-3)
            for a in range(3):
                for b in range(2):
                    if (x+a,min(H-1,y+b)) in c:T[(x+a,min(H-1,y+b))]='H'
            if sum(v=='H' for v in T.values())<4:continue
        if modo=='lava':
            for p in c[:rnd.randint(8,11)]:T[p]=str(sum(p)%2) if rnd.random()<.25 else rnd.choice('01')
        if modo=='gusano':
            for k in ('aa' if W*H<26 else 'aabb'):T[c.pop()]=k
        if modo=='gusano' and any(abs(p[0]-q[0])+abs(p[1]-q[1])<4 for p,v in T.items() for q,w in T.items() if v==w in('a','b') and p!=q):continue
        B=dict(W=W,H=H,T=T,I=I,s=s,f=f);r=busca(B,modo)
        if not r or not lo<=len(r)<=hi:continue
        pis=[q for ps in r for q in ps]
        usa={'seta':'S','corriente':'<>^v','agua':'O','hielo':'H','gusano':'ab'}.get(modo)
        if usa:
            if not any(T.get(q) and T[q] in usa for q in pis):continue
        z=busca(B,modo,True) if modo!='agua' else None
        if modo=='lava' and z and len(z)==len(r):
            continue
        if modo in('seta','corriente','hielo','gusano') and z and len(z)<=len(r)-0 and rnd.random()<.6:continue
        return B,r
REG={'Jardín':('seta','flores','Si caes en una seta, rebotas y repites el mismo salto.',['Rebote','Doble seta','La abeja']),
'Islas':('corriente','conchas','La corriente te lleva una casilla hacia donde apunta.',['La corriente','Remolino','Marea viva']),
'Desierto':('agua','gemas','Tienes 4 gotas y cada salto gasta una. El oasis las rellena.',['Cuatro gotas','El oasis','La caravana']),
'Nieve':('hielo','bufandas','En el hielo resbalas de frente hasta que se acaba.',['Patinazo','Pista de hielo','El lago']),
'Lava':('lava','espadas','La lava respira: en cada salto se encienden unas casillas y se apagan otras.',['La lava respira','Pies ligeros','El latido']),
'Espacio':('gusano','estrellas','Entras por un agujero de gusano y sales por el otro del mismo color.',['Agujero de gusano','Ida y vuelta','Cuatro bocas'])}
if __name__=='__main__':
    rnd=random.Random(31);out=[]
    for z,F in FIG.items():
        for n,t in F:
            r=figura(t,rnd)
            if not r:print('SIN SOLUCION',z,n);continue
            c,s,W,H=r;out.append(dict(mapa=z,n=n,tipo='figura',W=W,H=H,casillas=c,sale=s[0],saltos=len(s)-1,sol=[[q] for q in s[1:]],igual=sorted(celdas(t))==c));print(z,n,len(c),'casillas',out[-1]['igual'])
        if z in REG:
            modo,cosa,regla,nom=REG[z]
            for i,(W,H,ni,lo,hi) in enumerate([(4,5,2,4,6),(5,5,3,6,8),(5,6,3,8,10)]):
                r=crea(modo,W,H,ni,lo,hi,rnd)
                if not r:print('NADA',z,i);continue
                B,s=r;out.append(dict(mapa=z,n=nom[i],tipo=modo,regla=regla,cosa=cosa,W=W,H=H,T=[[*k,v] for k,v in B['T'].items()],cosas=B['I'],sale=B['s'],meta=B['f'],saltos=len(s),sol=s));print(z,nom[i],len(s),'saltos')
    json.dump(out,open('niveles35.json','w'),ensure_ascii=False,indent=0);print(len(out))
