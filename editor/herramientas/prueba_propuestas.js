// Comprueba los 35 niveles propuestos: se ganan, en los saltos que dicen, y la regla nueva hace falta o acorta. node editor/herramientas/prueba_propuestas.js
const{NIV,R}=require('../../propuestas/propuestas.js');let mal=0;
for(const l of NIV){let s=R.inicio(l);const c=R.busca(l,s);let ok=!!c;if(c){for(const P of c){const Q=R.saltos(l,s).find(q=>JSON.stringify(q)===JSON.stringify(P));if(!Q){ok=false;break}s=R.mueve(l,s,Q)}ok=ok&&R.gana(l,s)&&s.t===l.n_}if(!ok)mal++;console.log(ok?'bien':'MAL ',l.m,l.n,c&&c.length,l.n_)}
console.log(NIV.length+' niveles, '+mal+' mal');process.exit(mal?1:0);
