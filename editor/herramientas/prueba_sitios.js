/* node editor/herramientas/prueba_sitios.js : los puzles de los sitios y de las tiendas tienen solucion, la apuntada vale y es la mas corta; y la cueva se saca por logica, sin adivinar */
const N={...require('../../ciudad/sitios/sitios.js'),...require('../../ciudad/sitios/tiendas.js')},S={"cafe":[[4,2],[5,0],[4,2],[5,4],[4,2],[3,0],[2,2],[1,0],[0,2]],"hotel":[[5,4],[3,3],[4,5],[5,3],[3,2],[1,1],[2,3],[4,2],[5,0]],"relojeria":[[3,3],[1,4],[2,2],[0,1],[1,3],[3,4],[2,2],[4,1],[2,0]],"cueva":[[2,5],[4,4],[3,2],[5,1],[4,3],[3,1],[5,0]],"invernadero":[[2,4],[1,6],[2,4],[3,2],[1,1],[2,3],[4,2],[5,0]],"almacen":[[3,3],[1,2],[3,1],[2,3],[1,1],[3,2],[1,3]]};let mal=0;
for(const k in S){const J=N[k];let s=J.inicio('facil'),ok=true;S[k].forEach((q,i)=>{if(!J.puede('facil',s,q))ok=false;s=J.mueve('facil',s,q);if(J.gana('facil',s)!==(i===S[k].length-1))ok=false});
 const v=new Set([J.clave(J.inicio('facil'))]);let c=[J.inicio('facil')],t=0,min=0;while(c.length&&!min){t++;const g=[];for(const e of c)for(const q of J.saltos(e)){if(!J.puede('facil',e,q))continue;const f=J.mueve('facil',e,q);if(J.gana('facil',f)){min=t;break}const h=J.clave(f);if(!v.has(h)){v.add(h);g.push(f)}}c=g}
 if(!ok||min!==S[k].length)mal=1;console.log(ok&&min===S[k].length?'bien':'MAL ',k,'saltos',S[k].length,'minimo',min)}
/* la cueva: solo se pisa lo que los numeros demuestran que es firme */
{const J=N.cueva,s0=J.inicio('facil').p,M=[J.d[0].indexOf('M'),0]+'',vis=new Map([[s0+'',s0]]),fir=new Set([s0+'',M]),ab=new Set;let sigue=true;
 while(sigue&&!vis.has(M)){sigue=false;for(const p of[...vis.values()])for(const q of J.vecinas(p))if(fir.has(q+'')&&!vis.has(q+'')){vis.set(q+'',q);sigue=true}if(sigue)continue;
  const R=[...vis.values()].map(p=>({u:J.vecinas(p).map(String).filter(k=>!fir.has(k)&&!ab.has(k)),n:J.numero(p)-J.vecinas(p).filter(k=>ab.has(k+'')).length})).filter(r=>r.u.length),U=[...new Set(R.flatMap(r=>r.u))],cu=U.map(()=>0);let tot=0;
  for(let m=0;m<1<<U.length;m++)if(R.every(r=>r.u.reduce((a,k)=>a+(m>>U.indexOf(k)&1),0)===r.n)){tot++;U.forEach((_,i)=>cu[i]+=m>>i&1)}
  U.forEach((k,i)=>{if(!cu[i]){fir.add(k);sigue=true}else if(cu[i]===tot){ab.add(k);sigue=true}})}
 const ok=vis.has(M);if(!ok)mal=1;console.log(ok?'bien':'MAL ','cueva sin adivinar')}
process.exit(mal);
