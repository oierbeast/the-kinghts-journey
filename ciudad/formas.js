/* Los niveles de El Centro: completar una figura saltando a caballo mientras cruzan coches. Los juega ciudad/ciudad.js (modo forma).
   d = dibujo (cada letra es un color de c; . = hueco), ini = [columna, fila] de salida, calle = filas por las que pasan coches (1 hacia la derecha, -1 hacia la izquierda),
   tipos = coches que salen, calma = segundos entre coche y coche [al empezar, a la mitad, al final], vez = coches a la vez en cada tramo.
   Las cuatro tienen solucion sin repetir ninguna casilla (comprobado) */
window.CIUFORMAS={
 111:{n:1,t:'La manzana',r:'¡COMPLETA|LA MANZANA!',d:['..rh.','.rRr.','rbrrr','rrrrR','.rRr.'],c:{r:'#e2352f',R:'#c4211f',h:'#58b947',b:'#ff9a8c'},ini:[2,0],calle:{2:1},tipos:['taxi'],calma:[3,2.6,2.2],vez:[1,1,1]},
 112:{n:2,t:'El dónut',r:'¡COMPLETA|EL DÓNUT!',d:['..rr..','.rarr.','rr..rb','ra..rr','.rrbr.','..rr..'],c:{r:'#f47fb4',a:'#ffd84a',b:'#7fd8f2'},ini:[2,5],calle:{2:-1,3:1},tipos:['taxi','taxi','moto'],calma:[2.8,2.3,1.9],vez:[1,1,2]},
 113:{n:3,t:'El taxi',r:'¡COMPLETA|EL TAXI!',d:['..aa..','.vaav.','aaaaaa','nbnbnb','.k..k.'],c:{a:'#ffc62e',v:'#8fd3ee',n:'#2b2d3c',b:'#fff3d6',k:'#4a4d63'},ini:[1,4],calle:{1:1,3:-1},tipos:['taxi','moto','bus'],calma:[2.6,2.1,1.7],vez:[1,1,2]},
 114:{n:4,t:'El rascacielos',r:'¡COMPLETA|EL RASCACIELOS!',d:['..oo..','..oo..','.eEeE.','.evvE.','.EeEe.','eEeEeE','evEevE','EeEeEe'],c:{o:'#ffc93c',e:'#d9c39a',E:'#c2a878',v:'#ffe88a'},ini:[2,7],calle:{2:1,3:-1,6:1},tipos:['taxi','moto','deportivo','bus'],calma:[2.6,2,1.6],vez:[1,2,2]}
};
