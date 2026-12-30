/* node editor/herramientas/prueba_marea.js : los tres niveles de la marea tienen solucion, y cuantos saltos hacen falta */
const G=require('../../ciudad/playa/marea.js'),R=require('../../ciudad/retos.js');let mal=0;
for(const[n,saltos]of[['facil',6],['medio',7],['dificil',9]]){const c=R.busca(G,n,G.inicio(n));const ok=c&&c.length===saltos;if(!ok)mal=1;console.log(ok?'bien':'MAL ',n,c?c.length+' saltos: '+c.map(q=>'('+q+')').join(''):'SIN SOLUCION')}process.exit(mal);
