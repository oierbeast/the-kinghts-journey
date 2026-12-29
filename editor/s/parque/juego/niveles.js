/* Los 5 niveles del suelo de El Parque: tableros y reglas, con la misma forma que ciudad/retos.js
   (ancho, alto, niveles, inicio, saltos, puede, mueve, gana, clave). Los comprueba editor/herramientas/prueba_parque.js.
   Casillas [columna, fila] desde arriba a la izquierda, empezando en 0. Siempre se salta en L. */
(()=>{'use strict';
const L=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],ig=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const lee=(d,c)=>{const l=[];d.forEach((f,y)=>[...f].forEach((k,x)=>{if(k===c)l.push([x,y])}));return l};
const esta=(l,q)=>l.some(c=>ig(c,q));
/* base comun: un dibujo por nivel ('.' suelo, '#' no se pisa, 'S' salida, 'M' meta) */
const base=(d,mas)=>({alto:d.length,ancho:d[0].length,d,niveles:{facil:1},
 en(x,y){return x>=0&&y>=0&&x<this.ancho&&y<this.alto&&d[y][x]!=='#'},
 inicio(){return{p:lee(d,'S')[0],t:0}},
 saltos(s){return L.map(([a,b])=>[s.p[0]+a,s.p[1]+b]).filter(q=>this.en(...q))},
 puede(n,s,q){return esta(this.saltos(s),q)},
 mueve(n,s,q){return{p:q,t:s.t+1}},
 gana(n,s){return ig(s.p,lee(d,'M')[0])},
 clave:s=>''+s.p,...mas});
/* 1 · Los nenufares: cada hoja se hunde al dejarla. Coge las flores (F) y llega a la otra orilla (M). */
const nenufares=base(['#FMF#','..F##','.#...','..#.#','.....','S..#.'],{frase:'La hoja que dejas se hunde.',
 inicio(){return{p:lee(this.d,'S')[0],t:0,h:[]}},
 puede(n,s,q){return esta(this.saltos(s),q)&&!esta(s.h,q)&&!ig(q,lee(this.d,'S')[0])},
 mueve(n,s,q){return{p:q,t:s.t+1,h:s.h.concat([s.p])}},
 cogidas(s){return lee(this.d,'F').filter(f=>esta(s.h,f)||ig(f,s.p))},
 gana(n,s){return ig(s.p,lee(this.d,'M')[0])&&this.cogidas(s).length===lee(this.d,'F').length},
 clave:s=>s.p+'|'+s.h.map(String).sort().join(' ')});
/* 2 · Las flores: donde caes, la flor se abre; si ya estaba abierta, se cierra. Dejalas todas abiertas. */
const flores=base(['o.#.#','f#.f.','.#.#.','fS..f','.o#.f'],{frase:'Que queden todas abiertas.',
 inicio(){return{p:lee(this.d,'S')[0],t:0,o:lee(this.d,'o').map(String)}},
 mueve(n,s,q){const k=''+q;return{p:q,t:s.t+1,o:this.flor(q)?(s.o.includes(k)?s.o.filter(c=>c!==k):s.o.concat([k])):s.o}},
 flor(q){return'fo'.includes(this.d[q[1]][q[0]])},
 gana(n,s){return s.o.length===lee(this.d,'f').length+lee(this.d,'o').length},
 clave:s=>s.p+'|'+[...s.o].sort().join(' ')});
/* 3 · El tiovivo: tras cada salto, el anillo gira una casilla a la derecha (como un reloj) y te lleva encima. Subete al caballo dorado (M), que gira con el. */
const tiovivo=base(['#.##..','.....#','#.##..','#.##..','#.....','S#.#..'],{frase:'Saltas y el tiovivo gira.',anillo:[[1,1],[2,1],[3,1],[4,1],[4,2],[4,3],[4,4],[3,4],[2,4],[1,4],[1,3],[1,2]],
 gira(q,v=1){const l=this.anillo.length,i=this.anillo.findIndex(c=>ig(c,q));return i<0?q:this.anillo[((i+v)%l+l)%l]},
 oro(s){return this.gira([4,4],s.t)},
 malo(s){return [[3,1],[4,2],[1,4],[1,2]].map(q=>this.gira(q,s.t))},
 inicio(){return{p:lee(this.d,'S')[0],t:0}},
 /* los caballos de madera (malo) ocupan su sitio del anillo: no se puede caer encima */
 puede(n,s,q){return esta(this.saltos(s),q)&&!esta(this.malo(s),q)},
 /* cae en q y despues gira todo: el estado ya es el de despues del giro */
 mueve(n,s,q){return{p:this.gira(q),t:s.t+1}},
 gana(n,s){return ig(s.p,this.oro(s))},
 clave(s){return s.p+'|'+s.t%this.anillo.length}});
/* 4 · El perro: tras cada salto, el perro da un paso hacia ti (tambien en diagonal). Los setos (#) lo paran. Llega al quiosco (M). */
const perro=base(['M....#','......','.#....','#D.##.','...#.#','..###.','..S...'],{frase:'Tú saltas, él da un paso.',
 inicio(){return{p:lee(this.d,'S')[0],t:0,z:lee(this.d,'D')[0]}},
 paso(z,p){const a=Math.sign(p[0]-z[0]),b=Math.sign(p[1]-z[1]);
  for(const q of[[z[0]+a,z[1]+b],Math.abs(p[0]-z[0])>=Math.abs(p[1]-z[1])?[z[0]+a,z[1]]:[z[0],z[1]+b],Math.abs(p[0]-z[0])>=Math.abs(p[1]-z[1])?[z[0],z[1]+b]:[z[0]+a,z[1]]])if(!ig(q,z)&&this.en(...q))return q;return z},
 /* no puedes caer encima del perro ni donde te alcance con su paso */
 puede(n,s,q){return esta(this.saltos(s),q)&&!ig(q,s.z)&&(ig(q,lee(this.d,'M')[0])||!ig(this.paso(s.z,q),q))},
 mueve(n,s,q){return{p:q,t:s.t+1,z:this.paso(s.z,q)}},
 clave:s=>s.p+'|'+s.z});
/* 5 · Cambio de turno: dos caballos blancos y dos grises. Que cada pareja acabe en el banco de la otra. Se toca un caballo y luego donde salta. */
const turno={ancho:4,alto:3,d:['.BB.','#..#','.GG.'],niveles:{facil:1},frase:'Cambiad de banco.',varios:true,
 en(x,y){return x>=0&&y>=0&&x<this.ancho&&y<this.alto&&this.d[y][x]!=='#'},
 inicio(){return{b:lee(this.d,'B'),g:lee(this.d,'G'),t:0}},
 /* aqui una jugada es [desde, hasta] */
 saltos(s){return s.b.concat(s.g).flatMap(p=>L.map(([a,b])=>[p,[p[0]+a,p[1]+b]])).filter(([,q])=>this.en(...q)&&!esta(s.b.concat(s.g),q))},
 puede(n,s,j){return this.saltos(s).some(k=>ig(k[0],j[0])&&ig(k[1],j[1]))},
 mueve(n,s,[a,q]){const m=l=>l.map(c=>ig(c,a)?q:c);return{b:m(s.b),g:m(s.g),t:s.t+1}},
 gana(n,s){return lee(this.d,'G').every(q=>esta(s.b,q))&&lee(this.d,'B').every(q=>esta(s.g,q))},
 clave:s=>s.b.map(String).sort()+'|'+s.g.map(String).sort()};
const N={nenufares,flores,tiovivo,perro,turno};
N.orden=['nenufares','flores','tiovivo','perro','turno'];
if(typeof window==='undefined')module.exports=N;else window.CIUPARQUEN=N})();
