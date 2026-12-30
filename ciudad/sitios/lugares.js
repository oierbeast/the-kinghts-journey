/* La cueva, el invernadero y el almacen por dentro: mapas pequeños por los que se anda, como la Oficina. El motor esta en ciudad/hd.js; alturas y colisiones, en los -nav.json (los generan editor/s/<sitio>).
   El puzle de cada uno se abre al tocar lo del centro (CIUSITIOS.entra, ciudad/sitios/sitios.js). Se entra desde El Parque o El Puerto y se sale al mismo sitio (SALE). */
(()=>{'use strict';const Z=window.CIUZS=window.CIUZS||{};
const SALE={cueva:{z:'parque',x:2665,y:1810,zona:'plaza'},invernadero:{z:'parque',x:1010,y:1352,zona:'invernadero'},almacen:{z:'puerto',x:400,y:1745,zona:'patio_grua'},
cafe:{z:'distrito',x:600,y:2300,zona:'acera_casa'},hotel:{z:'distrito',x:2150,y:1020,zona:'plaza_norte'},relojeria:{z:'distrito',x:1425,y:1950,zona:'acera_casa'}};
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
 puertas:[{r:[720,555,960,810],x:900,y:795,f:di('Albaranes. El último es de hace veinte años.')},{r:[1810,620,1935,810],x:1850,y:832,f:di('Un ancla sin barco.')},{r:[640,820,1130,1000],x:990,y:1040,f:di('La puerta corre sola con el viento.')}]},
/* las tiendas de El Distrito: puzles en ciudad/sitios/tiendas.js */
cafe:{nombre:'El café',musica:'ciudad-noche',piensa:['Huele a café de verdad.','Nadie corre aquí dentro.'],
 juego:{r:[1500,560,2030,975],x:1650,y:915,b:[1825,745],c:'255,215,120'},luces:[[1318,610,'255,170,80']],
 pers:[{id:'paquita',x:1420,y:850,zona:'suelo',alto:94,frases:['Siéntate donde quieras. Menos donde el ajedrez, que está reservado.','El café solo es para los que tienen prisa.','Si me echas una mano con las mesas, invita la casa.']}],
 puertas:[{r:[900,560,1170,815],x:1130,y:835,f:di('Una taza a medias. Aún humea.')},{r:[1250,490,1385,725],x:1310,y:770,f:di('Suena bajito. Me sé la canción y no sé de qué.')},{r:[1240,1100,1510,1340],x:1370,y:1110,f:di('Una partida a medias. Al blanco le falta un caballo.')}]},
hotel:{nombre:'El hotel',musica:'ciudad-noche',piensa:['La moqueta se traga los pasos.','Aquí todos están de paso.'],
 juego:{r:[705,560,1160,880],x:1040,y:875,b:[880,725],c:'255,220,130'},luces:[],
 pers:[{id:'paloma-r',x:1235,y:790,zona:'suelo',alto:112,frases:['¿Tiene reserva? No, claro.','Nico dice que está completo. Lo dice siempre.','Toque el timbre si quiere subir. Las llaves, de una en una.']},{id:'caballo-negro',x:1440,y:1130,zona:'suelo',alto:96,frases:['Vine por una noche. De eso hace un año.','Mi oficina está enfrente. Aun así, prefiero esto.']}],
 puertas:[{r:[1915,470,2270,970],x:1895,y:935,f:di('El ascensor no baja. Está muy bien donde está.')},{r:[1770,300,1950,570],x:1745,y:610,f:di('Cerrada. Detrás se oye roncar.')},{r:[1735,830,1945,1115],x:1720,y:1080,f:di('Maletas con pegatinas. Ninguna de una isla.')}]},
relojeria:{nombre:'La relojería',musica:'ciudad-noche',piensa:['Cada uno marca una hora distinta.','Tic. Tac. Tic.'],
 juego:{r:[1385,225,1710,718],x:1540,y:745,b:[1450,450],c:'255,220,130'},luces:[],
 pers:[{id:'silvio',x:1470,y:1040,zona:'suelo',alto:94,frases:['Los relojes no fallan. Fallan los lunes.','El grande lleva veinte años parado. No me deja ni acercarme.','¿La hora? ¿Cuál de todas?']}],
 puertas:[{r:[580,570,1145,990],x:1100,y:900,f:di('Relojes de bolsillo. Yo no tengo bolsillos.')},{r:[1595,820,1975,1190],x:1590,y:1000,f:di('Piezas diminutas. Una es una corona. De las de dar cuerda.')},{r:[2030,800,2175,985],x:2030,y:930,f:di('Un globo terráqueo. Hay una isla pintada a mano.')}]}};
for(const k in L)Z[k]={nombre:L[k].nombre,frases:{}};
/* lo que dice la tarjeta de ciudad/guia.js mientras no se haya pasado */
const QUE={cueva:'Mira la mesa de piedra',invernadero:'Acércate a la enredadera',almacen:'Sube a la caja grande',cafe:'Ayuda a Paquita con las tazas',hotel:'Toca el timbre del mostrador',relojeria:'Dale cuerda al reloj grande'};
/* desde la calle */
const dentro=(o,k,A)=>{A.ocupa(true);A.S_.edif&&A.S_.edif();o.irZona(k,...A.PA(A.K.x,A.K.y-60))};
const CIUSITIO=k=>o=>{const l=L[k],s=SALE[k];let t=0;const sal=A=>{window.CIULLEGA=s;A.ocupa(true);o.irZona(s.z,innerWidth/2,innerHeight/2)};
const C={nombre:l.nombre,dir:'ciudad/sitios/'+k+'/',nav:k+'-nav.json',v:'?v=2',alto:165,vecinos:0,sinIntro:true,sinMonedas:true,interior:true,musica:l.musica,intro:[1344,756],frases:{},palomas:[],piensa:l.piensa,pers:l.pers,
salir:sal,pisaSalida:sal,
puertas:[{r:l.juego.r,x:l.juego.x,y:l.juego.y,f:A=>{A.cara('N');CIUSITIOS.entra(k,A)}},...l.puertas],
cada(A,dt){t+=dt;const q=CIUSITIOS.hecho(k);A.objetivo(q?'':QUE[k]);A.meta(q?null:{x:l.juego.b[0],y:l.juego.b[1]-40,p:l.juego});for(const[x,y,c]of l.luces)A.brillo(x,y,c);if(!CIUSITIOS.hecho(k)&&t%2.6<1.6)A.brillo(...l.juego.b,l.juego.c)}};
return CIUHD(C,o)};
window.CIULUGARES={dentro,CIUSITIO,hay:k=>k in L,llega:z=>()=>{const q=window.CIULLEGA;if(q&&q.z===z){window.CIULLEGA=null;return q}}}})();
