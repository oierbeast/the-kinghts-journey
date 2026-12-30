// Comprueba el jefe Faraon: siempre hay salida segura y cuanto gana cada tipo de jugador
const R=require('../../jefes/faraon.js'),kk=q=>q[1]*6+q[0];let mal=0;
for(const[n,ve]of[['despistado',.72],['normal',.92],['atento',1]]){let w=0,T=0,sin=0,buS=0,buN=0;const M=600;for(let i=0;i<M;i++){const g=R.nueva();R.siembra(g,Math.random);R.planea(g,Math.random);let t=0;
 while(!g.fin&&t++<300){const S=R.saltos(g),b=R.buenas(g);buS+=b.length;buN++;if(!S.length){mal++;break}if(!b.length)sin++;const L=b.length&&Math.random()<ve?b:S;
  const d=q=>R.lejos(g,q);
  const q=L.map(z=>[d(z)+Math.random()*.9,z]).sort((a,b)=>a[0]-b[0])[0][1];R.salta(g,q,Math.random)}w+=g.fin>0;T+=t;if(!g.fin)mal++}
 console.log(n,'gana',(w/M*100).toFixed(1)+'%','saltos',(T/M).toFixed(1),'turnos sin sitio a salvo',sin,'salidas buenas',(buS/buN).toFixed(2))}
console.log(mal?'MAL '+mal:'bien');
