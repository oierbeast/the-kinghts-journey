/* node editor/herramientas/prueba_reyes.js : los tres niveles de los reyes de piedra tienen solucion, y cuantos saltos hacen falta */
const G=require('../../ciudad/selva/reyes.js'),R=require('../../ciudad/retos.js');let mal=0;
for(const[n,saltos]of[['facil',4],['medio',7],['dificil',10]]){const c=R.busca(G,n,G.inicio(n)),ok=c&&c.length===saltos;if(!ok)mal=1;console.log(ok?'bien':'MAL ',n,c?c.length+' saltos: '+c.map(q=>'('+q+')').join(''):'SIN SOLUCION')}process.exit(mal);
