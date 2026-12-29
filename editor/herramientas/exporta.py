# Exporta las capas del plano H del editor. Antes: cd editor && python3 -m http.server 8189. Despues: python3 monta.py
import os
AQ=os.path.dirname(os.path.abspath(__file__));RA=os.path.dirname(os.path.dirname(AQ))
import json,base64,os,shutil,io
from PIL import Image
from playwright.sync_api import sync_playwright as P
O=RA+'/ciudad/plaza/';shutil.rmtree(O+'c',ignore_errors=True);os.makedirs(O+'c')
MX=(-2650,2700,-800,2560)
def ED(r):
    # abre el editor sin tren y con una puerta (EV) para leer sus funciones
    t=open(RA+'/editor/editor.js',encoding='utf-8').read()
    for a,b in(("if(TN.x<0||!(KA||viva()))return;const T=","if(window.SINTREN||TN.x<0||!(KA||viva()))return;const T="),("window.ED={","window.EV=x=>eval(x);window.ED={")):
        assert a in t,a;t=t.replace(a,b,1)
    r.fulfill(body=t,content_type='application/javascript')
with P() as p:
    b=p.chromium.launch();g=b.new_page(viewport=dict(width=900,height=700));g.on('pageerror',lambda e:print('ERR',e));g.route('**/editor.js*',ED);g.goto('http://localhost:8189/');g.wait_for_selector('#car',state='detached')
    g.evaluate("()=>{ED.MV=false;SINTREN=1;ED.carga('H',1)}");g.wait_for_timeout(500)
    J=g.evaluate("""()=>EV(`(()=>{
      ob=ob.filter(o=>!PZ[o.n].g);deduce();
      // celdas a las que se llega andando
      const re=new Uint8Array(N*N),Q=[id(16,14)];re[Q[0]]=1;while(Q.length){const k=Q.pop(),i=k/N|0,j=k%N;for(const[a,b]of DI){const x=i+a,y=j+b;if(pisa(x,y)&&Math.abs(sx(x+.5,y+.5))<2480&&sy(x+.5,y+.5)<2400&&!re[id(x,y)]&&sube(i,j,x,y)){re[id(x,y)]=1;Q.push(id(x,y))}}}
      // que se apaga alguna vez
      const ap=new Set;KA={o:{n:'caballo'},a:0,b:0,z:0,s:0,r:[]};for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(re[id(i,j)]){KA.a=i;KA.b=j;KA.i=i;KA.j=j;APA.clear();apaga(16);for(const o of APA.keys())ap.add(o)}APA.clear();KA=null;
      const R=o=>{const[x,y,w,h]=sitio(o);return[x,y,w,h]},toca=(p,q)=>p[0]<q[0]+q[2]&&q[0]<p[0]+p[2]&&p[1]<q[1]+q[3]&&q[1]<p[1]+p[3],MRX=[${MX}];
      const L=orden.filter(e=>e.k>=0).map(e=>ob[e.k]).filter(o=>toca(R(o),[MRX[0],MRX[2],MRX[1]-MRX[0],MRX[3]-MRX[2]])),fijo=o=>PZ[o.n].c=='casa'||o.n=='rey'||o.n=='cristal',B=new Set,C=new Set,otros=[];
      for(const o of L){if(fijo(o)&&!veta(o.i,o.j)&&!ap.has(o)&&!otros.some(q=>toca(q,R(o))))B.add(o);else if(!veta(o.i,o.j))otros.push(R(o))}
      for(const o of L)if(veta(o.i,o.j)&&PZ[o.n].c!='obj')C.add(o);
      window.LAY={L,B,C,ap,re};
      return{N,m:[...m],cr:[...CR],re:[...re],sol:[...m].map((_,k)=>{const o=OC[k];return o>=0?1:0}),n:[L.length,B.size,C.size,ap.size],
       ob:L.map((o,q)=>({q,o})).filter(({o})=>!B.has(o)&&!C.has(o)).map(({q,o})=>({n:o.n,i:o.i,j:o.j,k:PZ[o.n].k,c:PZ[o.n].c,ap:ap.has(o)?1:0,q,fu:FA(o.n)&&fund(o)?1:0,r:R(o).map(v=>Math.round(v*10)/10)}))}})()`)""".replace('${MX}',','.join(map(str,MX))))
    print(J['n'],len(J['ob']),[o['n'] for o in J['ob'] if o['c']!='obj'])
    def capa(js,z,x0,x1,y0,y1,nom,q,rec=True):
        u=g.evaluate("""([js,z,x0,x1,y0,y1])=>EV(`(()=>{const c=document.createElement('canvas');c.width=Math.round(((${x1})-(${x0}))*${z});c.height=Math.round(((${y1})-(${y0}))*${z});const g=c.getContext('2d'),z=${z},ox=-(${x0})*z,oy=-(${y0})*z,ve=()=>true;g.imageSmoothingQuality='high';cam.z=.6;${js};return c.toDataURL('image/png')})()`)""",[js,z,x0,x1,y0,y1])
        i=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1])))
        bx=(0,0)+i.size
        if rec:bx=i.getchannel('A').getbbox();i=i.crop(bx)
        else:i=i.convert('RGB')
        i.save(O+nom,quality=q,method=6);print(nom,i.size,os.path.getsize(O+nom)//1024,'KB');return[round(x0+bx[0]/z,1),round(y0+bx[1]/z,1),round((bx[2]-bx[0])/z,1),round((bx[3]-bx[1])/z,1)]
    CAP={}
    CAP['fondo']=capa("fondo(g,c.width,c.height,z,ox,oy);viaducto(g,z,ox,oy,ve)",.76,*MX,'fondo.webp',84,False)
    CAP['casas']=capa("g.setTransform(z,0,0,z,ox,oy);for(const o of LAY.L)if(LAY.B.has(o)){const[x,y,w,h]=sitio(o);g.drawImage(PZ[o.n].c=='casa'?hecha(o).c:IM[o.n],x,y,w,h)}",.74,*MX,'casas.webp',84)
    CAP['delante']=capa("g.setTransform(z,0,0,z,ox,oy);for(const o of LAY.L)if(LAY.C.has(o)){const[x,y,w,h]=sitio(o);g.drawImage(hecha(o).c,x,y,w,h)}",.6,*MX,'delante.webp',82)
    for q,o in enumerate(J['ob']):
        if o['c']!='casa':continue
        u=g.evaluate("q=>EV(`hecha(LAY.L[${q}]).c.toDataURL()`)",o['q']);Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).save(O+f'c/{q}.webp',quality=86,method=6);o['s']=q
    LA=g.evaluate("()=>EV(`(()=>{trenMide();return lar})()`)")
    cel=lambda a:''.join('0123456789abcdef'[v] for v in a)
    D=dict(N=J['N'],m=cel(J['m']),cr=cel(J['cr']),re=cel(J['re']),sol=cel(J['sol']),lar=LA,cap=CAP,ob=[{k:v for k,v in o.items() if k!='q'} for o in J['ob']]);json.dump(D,open(AQ+'/plaza.json','w'),separators=(',',':'))
    N=J['N']
    for i in range(0,44):print(i,''.join('.' if J['re'][i*N+j] else '#' if J['m'][i*N+j]==1 else 'o' if J['sol'][i*N+j] else ' ' for j in range(42)))
