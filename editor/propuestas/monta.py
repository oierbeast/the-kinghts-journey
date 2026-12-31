# Junta la plantilla propuestas.src.js con los tableros (niveles35.json) y las losas de ciudad/explica.js. Desde la raiz: python3 editor/propuestas/monta.py
import json
N=[]
for l in json.load(open('editor/propuestas/niveles35.json')):
    d=dict(m=l['mapa'],n=l['n'],W=l['W'],H=l['H'],s=l['sale'],n_=l['saltos'])
    if l['tipo']=='figura':d['c']=l['casillas']
    else:d.update(r=l['tipo'],T=l['T'],o=l['cosas'],f=l['meta'])
    N.append(d)
e=open('ciudad/explica.js',encoding='utf8').read();a=e.index("const AZ=[");b=e.index("/* flecha dorada")
s=open('editor/propuestas/propuestas.src.js',encoding='utf8').read()
lo=e[a:b].rstrip()
for c,g in (("['#12163a','#090b1e']","['#56534f','#232220']"),("['#0f1330','#080a1a']","['#4a4744','#1e1d1b']"),("['#191e46','#0c0f29']","['#6a6661','#2b2927']")):
    assert lo.count(c)==1;lo=lo.replace(c,'GR?'+g+':'+c)
s=s.replace('/*DATOS*/[]',json.dumps(N,ensure_ascii=False,separators=(',',':')).replace('},{','},\n {')).replace('/*LOSAS*/',lo)
open('propuestas/propuestas.js','w',encoding='utf8').write(s);print(len(N),'niveles',len(s))
