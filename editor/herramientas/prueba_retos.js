/* node editor/herramientas/prueba_retos.js : cada tablero tiene solucion y la apuntada en CONTEXT.md vale */
const R=require('../../ciudad/retos.js');
const c=a=>R.jaque.casilla(a),P=(...l)=>l,J=l=>l.split(' ').map(c);
const APUNTADO=[
 ['punta','facil',7,P([2,5],[3,3],[2,1],[4,2],[3,4],[2,2],[0,1],[2,0])],['punta','medio',9],['punta','dificil',11],
 ['jaque','facil',4,J('a2 c1 d3 e5 f7')],['jaque','medio',6,J('a2 c1 b3 d2 f3 g5 f7')],['jaque','dificil',8,J('b1 d2 f1 e3 d1 b2 d3 e5 f7')]];
let mal=0;for(const[k,n,saltos,sol]of APUNTADO){const G=R[k],m=R.busca(G,n,G.inicio(n));let v='';
 if(sol){let s=G.inicio(n),ok=R.igual(s.p,sol[0]);for(const q of sol.slice(1)){ok=ok&&G.puede(n,s,q);if(ok)s=G.mueve(n,s,q)}ok=ok&&G.gana(n,s);v=', apuntada '+(ok?'VALE':'NO VALE');if(!ok)mal++}
 if(!m||m.length!==saltos)mal++;console.log(k,n,': minimo',m?m.length:'SIN SOLUCION','saltos (apuntados '+saltos+')'+v)}
/* ¿cambiaria algo si se pudieran comer piezas sin defensa? */
for(const n of['facil','medio','dificil']){const G=R.jaque,ini=G.inicio(n),vis=new Set;let cola=[[ini.p,G.piezas(n),0]],min=0;
 while(cola.length&&!min){const sig=[];for(const[p,M,t]of cola)for(const q of G.saltos({p})){const comida=M[q];if(comida&&(comida==='k'||comida!==comida.toLowerCase()))continue;const N={...M};delete N[q];if(G.atacada(N,q[0],q[1]))continue;const clave=q+JSON.stringify(N);if(vis.has(clave))continue;vis.add(clave);
   const k=Object.keys(N).find(x=>N[x]==='k').split(',').map(Number);if((Math.abs(k[0]-q[0])===1&&Math.abs(k[1]-q[1])===2||Math.abs(k[0]-q[0])===2&&Math.abs(k[1]-q[1])===1)&&['1,0','-1,0','0,1','0,-1','1,1','1,-1','-1,1','-1,-1'].every(d=>{const[a,b]=d.split(',').map(Number),x=k[0]+a,y=k[1]+b;return x<0||y<0||x>7||y>7||N[x+','+y]}))min=t+1;sig.push([q,N,t+1])}cola=sig}
 console.log('jaque',n,': comiendo piezas, minimo',min)}
/* ---- los otros cuatro ---- */
const pasos=(G,n,sol)=>{let s=G.inicio(n),ok=R.igual(s.p,sol[0]);for(const q of sol.slice(1)){ok=ok&&G.puede(n,s,q);if(ok)s=G.mueve(n,s,q)}return ok&&G.gana(n,s)};
const cuenta=(G,n,s)=>G.gana(n,s)?[s.cam]:G.saltos(s).filter(q=>G.puede(n,s,q)).flatMap(q=>cuenta(G,n,G.mueve(n,s,q)));
const T=[['sello','facil',5,P([0,0],[2,1],[1,3],[3,4],[4,2],[3,0])],['espejo','facil',5,P([0,5],[1,3],[2,5],[4,4],[5,2],[4,0])],['espejo','medio',7],['espejo','dificil',9],
 ['faro','facil',8,P([0,5],[1,3],[2,1],[4,0],[5,2],[3,3],[1,4],[3,5],[5,4])],['faro','medio',12],['faro','dificil',16]];
for(const[k,n,saltos,sol]of T){const G=R[k],m=R.busca(G,n,G.inicio(n));let v='';if(sol){const ok=pasos(G,n,sol);v=', apuntada '+(ok?'VALE':'NO VALE');if(!ok)mal++}if(!m||m.length!==saltos)mal++;console.log(k,n,': minimo',m?m.length:'SIN SOLUCION','saltos (apuntados '+saltos+')'+v)}
{const S=cuenta(R.sello,'facil',R.sello.inicio());console.log('sello: soluciones distintas',S.length,'(apuntado: unica)');if(S.length!==1)mal++}
const alg=([a,b])=>[a,b].map(k=>{const[x,y]=k.split(',').map(Number);return'abcdefgh'[x]+(8-y)}).join('-');
for(const[n,apuntada]of[['facil','g5-f7'],['medio','b5-c7'],['dificil','c4-g8']]){const G=R.mesas,M=G.posicion(n),en=G.niveles[n].en,B=G.buenas(M,en).map(alg);console.log('mesas',n,': mate en',en,'con',B.join(' ')||'NADA','(apuntada '+apuntada+')');if(!B.includes(apuntada)||B.length!==1)mal++}
console.log(mal?mal+' FALLOS':'TODO BIEN');process.exit(mal?1:0);
