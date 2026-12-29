/* La cueva, el invernadero y el almacen por dentro: mapas pequeños por los que se anda, como la Oficina. El motor esta en ciudad/hd.js; alturas y colisiones, en los -nav.json (los generan editor/s/<sitio>).
   El puzle de cada uno se abre al tocar lo del centro (CIUSITIOS.entra, ciudad/sitios/sitios.js). Se entra desde El Parque o El Puerto y se sale al mismo sitio (SALE). */
(()=>{'use strict';const Z=window.CIUZS=window.CIUZS||{};
const SALE={cueva:{z:'parque',x:2665,y:1810,zona:'plaza'},invernadero:{z:'parque',x:1010,y:1352,zona:'invernadero'},almacen:{z:'puerto',x:400,y:1745,zona:'patio_grua'}};
const di=t=>A=>A.habla([['yo',t]]);
/* juego: lo que se toca para jugar (r), donde se pone el caballo y donde brilla (b). luces: brillos fijos que laten */
const L={
cueva:{nombre:'La cueva',musica:'ciudad-noche',piensa:['Suena a gotas.','Aquí abajo no llega la ciudad.'],
 juego:{r:[1215,725,1490,940],x:1322,y:952,b:[1350,800],c:'255,205,120'},luces:[[1210,600,'90,220,255'],[1455,600,'200,120,255'],[700,800,'90,220,255'],[2075,900,'120,190,220']],
 pers:[{id:'tino',x:1700,y:1130,zona:'suelo',alto:96,frases:['Aquí me escondo cuando llueve. Y cuando no.','Ese de la pared ya estaba. Yo solo reparto periódicos.','No pises donde suena hueco.']}],
 puertas:[{r:[760,310,1110,720],x:1040,y:745,f:A=>di(CIUSITIOS.hecho('cueva')?'Un caballo con corona. No soy el primero.':'Está muy oscuro. Parece un caballo.')(A)},{r:[1610,350,1870,740],x:1755,y:715,f:di('El túnel sigue hacia abajo. Hoy no.')},{r:[1775,700,2140,1010],x:1770,y:1030,f:di('Agua limpia. Debajo de una ciudad.')}]},
invernadero:{nombre:'El invernadero',musica:'ciudad-noche',piensa:['Hace calor.','Todo crece torcido. Me gusta.'],
 juego:{r:[1275,690,1430,925],x:1350,y:962,b:[1355,820],c:'255,170,235'},luces:[],
 pers:[{id:'martita',x:1720,y:850,zona:'suelo',alto:92,frases:['Del piso 27. No digas que me has visto.','Aquí nadie sella nada.','La del centro no para de crecer. Le hablo, pero no escucha.']}],
 puertas:[{r:[800,660,1155,875],x:1010,y:905,f:di('Tijeras, macetas y una regadera. Alguien cuida esto.')},{r:[1775,860,2090,1070],x:1775,y:960,f:di('Nenúfares. Estos no se hunden.')},{r:[1655,590,1890,800],x:1760,y:815,f:di('Un banco. Si me siento, no me levanto.')}]},
almacen:{nombre:'El almacén',musica:'puerto',piensa:['Huele a cuerda mojada.','Cuántas cajas.'],
 juego:{r:[1440,555,1645,745],x:1465,y:750,b:[1540,640],c:'255,205,110'},luces:[],
 pers:[{id:'nereida',x:1685,y:1010,zona:'suelo',alto:96,frases:['Coso redes. Las cajas no son cosa mía.','Esa de arriba llegó hace veinte años. Ya vacía.','Si mueves algo, déjalo donde diga la marca.']}],
 puertas:[{r:[720,555,960,810],x:900,y:795,f:di('Albaranes. El último es de hace veinte años.')},{r:[1810,620,1935,810],x:1850,y:832,f:di('Un ancla sin barco.')},{r:[640,820,1130,1000],x:990,y:1040,f:di('La puerta corre sola con el viento.')}]}};
for(const k in L)Z[k]={nombre:L[k].nombre,frases:{}};
/* desde la calle */
const dentro=(o,k,A)=>{A.ocupa(true);A.S_.edif&&A.S_.edif();o.irZona(k,...A.PA(A.K.x,A.K.y-60))};
const CIUSITIO=k=>o=>{const l=L[k],s=SALE[k];let t=0;const sal=A=>{window.CIULLEGA=s;A.ocupa(true);o.irZona(s.z,innerWidth/2,innerHeight/2)};
const C={nombre:l.nombre,dir:'ciudad/sitios/'+k+'/',nav:k+'-nav.json',v:'?v=1',alto:165,vecinos:0,sinIntro:true,sinMonedas:true,interior:true,musica:l.musica,intro:[1344,756],frases:{},palomas:[],piensa:l.piensa,pers:l.pers,
salir:sal,pisaSalida:sal,
puertas:[{r:l.juego.r,x:l.juego.x,y:l.juego.y,f:A=>{A.cara('N');CIUSITIOS.entra(k,A)}},...l.puertas],
cada(A,dt){t+=dt;for(const[x,y,c]of l.luces)A.brillo(x,y,c);if(!CIUSITIOS.hecho(k)&&t%2.6<1.6)A.brillo(...l.juego.b,l.juego.c)}};
return CIUHD(C,o)};
window.CIULUGARES={dentro,CIUSITIO,hay:k=>k in L,llega:z=>()=>{const q=window.CIULLEGA;if(q&&q.z===z){window.CIULLEGA=null;return q}}}})();
