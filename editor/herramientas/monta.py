# Monta ciudad/plaza/plaza.js y feria.js: motor.js + plaza.json + trozos de editor/editor.js y ciudad/mapa.js
import os
AQ=os.path.dirname(os.path.abspath(__file__));RA=os.path.dirname(os.path.dirname(AQ))
import json,re
E=open(RA+'/editor/editor.js').read().split('\n');M=open(RA+'/ciudad/mapa.js').read().split('\n');F=open(RA+'/editor/feria.js').read()
def coge(L,ini,fin=None):
    i=next(k for k,l in enumerate(L) if l.startswith(ini));j=i+1
    if fin:
        while not L[j].startswith(fin):j+=1
    else:
        while j<len(L) and L[j].startswith(' '):j+=1
    return '\n'.join(L[i:j])
D=json.load(open(AQ+'/plaza.json'))
ed=[coge(E,k) for k in('function pol(','function caja(','function rutaG(','function gente(','const carril=','function taxis(','function taxi(','function mete(','function cables(')]
ed='\n'.join(ed)
def r(t,a,b):
    assert a in t,a[:90];return t.replace(a,b)
ed=r(ed,"function gente(dt){depaso();","function gente(dt){")
ed=r(ed,"for(const o of GT.keys())if(!ob.includes(o)&&!GX.includes(o))GT.delete(o);const oc=new Set;for(const o of[...ob,...GX]){if(!PZ[o.n].g||KA&&o===KA.o||!KA&&o.n=='caballo')continue;","const oc=new Set;for(const o of GX){")
ed=r(ed,"if(m[id(i,j)]==AS)for(const d of DI)","if(m[id(i,j)]==AS&&!nr.para)for(const d of DI)")
ed=r(ed,"c.q=c.v<.0003?(c.q||0)+dt:0;if(c.q>18000)c.fin=1;","if(c.loco)ob_=.022;else if(c.par&&aCera(c))ob_=0;c.q=c.v<.0003&&!c.par?(c.q||0)+dt:0;if(c.q>18000)c.fin=1;")
ed=r(ed,"Math.min(.0000045*dt,ob_-c.v)","Math.min((c.loco?.00003:.0000045)*dt,ob_-c.v)")
ed=r(ed,"g.save();g.translate(X,Y);if(!v)g.scale(-1,1);","g.save();g.translate(X,Y);if(!v)g.scale(-1,1);if(c.hu>0){const q=Math.sin(c.hu*9)*c.hu*.07;g.translate(0,h*.3);g.scale(1+q*.5,1-q);g.translate(0,-h*.3)}if(c.loco)g.rotate((f?-1:1)*.05);")
let='\n'.join([coge(M,"const GLOP=(()=>","const HAZ" if 0 else "// luz que cae"),"const lat=(a,b)=>Q?.8:.68+.32*sin(TI*a+b),"+coge(M,"const lat=").split("sin(TI*a+b),",1)[1],coge(M,"const CIC="),coge(M,"const bomb="),coge(M,"let TIR="),coge(M,"const PAN="),coge(M,"function letrero("),coge(M,"const peonS="),coge(M,"function pVida("),coge(M,"const PCI="),coge(M,"function pCine("),coge(M,"const PUE="),coge(M,"const pPuerta="),coge(M,"const GLO="),coge(M,"const BRI=")])
let=re.sub(r'\bLV\b','LVL',let);let=let.replace("GE.some(g=>g.k!==25&&near(g.x,g.y))","GEN_.some(g=>near(g[0],g[1]))")
# HAZ no hace falta
i=let.index(",HAZ=(()=>");j=let.index("return c})();",i)+len("return c})();");let=let[:i]+";"+let[j:]
i=let.index("const BRI=");k=let.index(",LUZ=",i);let=let[:k]+";"
let=let.replace("const GLO=","var GLO=").replace("const BRI=","var BRI=")
# las luces redondas van primero
a=let.index("var GLO=");let=let[a:]+"\n"+let[:a]
# solo los dibujos de feria que se usan
js=open(AQ+'/motor.js').read()
js=js.replace('/*DATOS*/',json.dumps(D,separators=(',',':'),ensure_ascii=False)).replace('/*EDITOR*/',ed).replace('/*LETREROS*/',let)
tr=next(l for l in range(len(E)) if E[l].startswith('function viaducto('));T='\n'.join(E[tr:tr+30]);a=T.index("if(TN.x<0||!(KA||viva()))return;");b=T.index("\nfunction tren(");t=T[a:b];t=t.replace("if(TN.x<0||!(KA||viva()))return;","");t=t.rstrip();assert t.endswith('}');js=js.replace('/*TREN*/',t[:-1])
js=js.replace('/*TRENPASO*/',coge(E,'function tren('))
open(RA+'/ciudad/plaza/plaza.js','w').write(js)
f=F.replace("window.FERIA=","window.PLFERIA=");open(RA+'/ciudad/plaza/feria.js','w').write(f)
print(len(js))
