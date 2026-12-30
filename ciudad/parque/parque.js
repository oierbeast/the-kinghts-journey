/* El Parque: lo propio de la zona. El motor esta en ciudad/hd.js; alturas y colisiones, en parque-nav.json (lo generan editor/s/parque/datos.py y oclu.py).
   Los 5 niveles del suelo estan en ciudad/parque/niveles.js y los pinta CIURETO (ciudad/retos.js). No usa nada nuevo de index.html:
   lo ganado se guarda aparte, en localStorage tkj_parque = {n:{nivel:1},h:{herradura:1},premio:1}. */
(window.CIUZS=window.CIUZS||{}).parque={nombre:'El Parque',frases:{}};
window.CIUPARQUE=o=>{'use strict';
const D=(()=>{try{return JSON.parse(localStorage.getItem('tkj_parque'))||{}}catch(_){return{}}})();D.n=D.n||{};D.h=D.h||{};
const guarda=()=>{try{localStorage.setItem('tkj_parque',JSON.stringify(D))}catch(_){}};
/* herraduras: cada una esta detras de algo que la tapa entera; al acercarte, brilla */
const HER=[['carrusel',2217,1835,'plaza'],['quiosco',2600,1090,'glorieta'],['sauce',2490,2040,'plaza'],['arboles',1950,512,'ciudad'],['curva',4554,1705,'sendero']];
const van=()=>HER.filter(h=>D.h[h[0]]).length;
const coge=(A,k)=>{if(D.h[k])return;D.h[k]=1;guarda();A.S_.mone&&A.S_.mone();o.moneda&&o.moneda(10);const n=van();
 if(n<HER.length){A.dice('Herradura '+n+' de '+HER.length);return}
 A.dice('¡Las cinco herraduras!');if(!D.premio){D.premio=1;guarda();o.moneda&&o.moneda(100)}A.habla([['yo','Cinco herraduras. Y yo sin patas.']])};
/* los niveles: el motor pregunta si estan hechos y pide abrirlos; aqui se desvian a CIURETO */
const op={...o,hecho:k=>D.n[k]||0,irNivel:k=>{const fin=()=>window.CIMAP&&CIMAP.vuelve&&CIMAP.vuelve();
 window.CIURETO(k,'facil',{snd:o.snd,piel:'ciudad/pers/traje-s.webp'}).then(g=>{if(g){if(!D.n[k])o.moneda&&o.moneda(20);D.n[k]=1;guarda()}fin()},fin)}};
/* paso 3 de la historia (CIUH, ciudad/distrito/distrito.js): Eusebio y su mesa coja */
const Hh=window.CIUH,st=()=>Hh.on(o)?Hh.st:-1,guia=A=>{const s=st();A.objetivo(s===3?'Eusebio juega junto al quiosco':s===4?'El trozo dibuja una torre: la de tu oficina':'');A.meta(s===3?{x:2400,y:1310}:null)};
const mesa=(A,p)=>A.habla([[p,'¿Una partida? La mesa cojea, pero aguanta.'],['yo','La calza un papel viejo. Con una L dibujada.'],[p,'Si me ganas, te llevas la mesa coja.']],async()=>{A.ocupa(true);
 if(!await CIURETO('mesas','facil',{snd:A.S_,piel:'ciudad/pers/floja-s.webp'})){A.ocupa(false);A.habla([[p,'Vuelve cuando quieras. Yo no me muevo. Son las reglas.']]);return}
 Hh.pon({st:4});await CIUTROZOS.ver({nuevo:3,snd:A.S_,texto:'Eusebio lo usaba para calzar la mesa.'});A.ocupa(false);A.habla([[p,'Mate con el caballo. Cómo no lo vi.'],[p,'Tú no andas como los demás. Eso es bueno.']]);guia(A)});
let luz=0;
const C={nombre:'El Parque',dir:'ciudad/parque/',nav:'parque-nav.json',musica:'ciudad-noche',v:'?v=1',alto:112,vecinos:14,intro:[4350,900],frases:((window.CIUZS||{}).centro||{}).frases||{},
palomas:[['glorieta',2350,1340,5,0],['plaza',2560,1900,6,1],['ciudad',2350,560,4,2],['sendero',3900,1800,4,3]],
piensa:['Huele a hierba mojada.','Aquí no hay líneas rectas.','¿Desde cuándo no paseaba?'],
pl:[{n:1,k:'nenufares',x:1960,y:2190},{n:2,k:'flores',x:1004,y:1664},{n:3,k:'tiovivo',x:2214,y:2085},{n:4,k:'perro',x:3862,y:1926},{n:5,k:'turno',x:2430,y:640}],
pers:[...window.CIUECOS?CIUECOS.en('parque'):[],{id:'eusebio',x:2400,y:1310,zona:'glorieta',alto:80,aviso:()=>st()===3,frases:['¿Una partida? La mesa cojea, pero aguanta.','Los caballos siempre saltan por donde no miro.','Tú no andas como los demás. Eso es bueno.']},
{id:'pq-viejo',im:'caballo-viejo',x:1935,y:1960,zona:'plaza',alto:84,frases:['Ese tiovivo gira hacia el mismo lado desde que era potro.','Se me cayó una herradura por aquí. O cinco. Ya no me acuerdo.','Los de madera tampoco llegan a ningún sitio, y míralos: contentos.']},
{id:'pq-gris',im:'caballo-gris',x:2230,y:690,zona:'mirador',alto:80,frases:['Salí a las cinco. No sé qué se hace ahora.','Este banco es mío hasta las seis. Luego cambiamos.','¿Tú también oyes la fuente? Pensaba que era el fax.']},
{id:'pq-marron',im:'caballo-marron',x:3312,y:1310,zona:'valle',alto:80,frases:['He bajado a ver la cascada. Nadie me ha pedido un formulario.','Por las piedras se cruza. De una en una.','Si un perro te sigue, dale la espalda a un seto.']},
...HER.map(([k,x,y,zona])=>({id:'her-'+k,her:k,im:'herradura',gato:1,x,y,zona,alto:34,ve:()=>!D.h[k],frases:['']}))],
llega:CIULUGARES.llega('parque'),
/* la cueva de detras del tiovivo y el invernadero: se entra andando (ciudad/sitios/lugares.js) */
puertas:[{r:[2575,1590,2750,1765],x:2665,y:1800,f:A=>CIULUGARES.dentro(o,'cueva',A)},{r:[900,1160,1035,1340],x:1010,y:1350,f:A=>CIULUGARES.dentro(o,'invernadero',A)}],
entra:guia,vuelve:guia,
toca(A,p){if(p.id==='eusebio'&&st()===3){mesa(A,p);return 1}if(p.her){coge(A,p.her);return 1}},
/* se cogen al pasar; cerca de una, un brillo la delata aunque este tapada */
cada(A,dt){luz+=dt;if(luz%3<1.3){if(!CIUSITIOS.hecho('cueva'))A.brillo(2662,1690,'120,220,255');if(!CIUSITIOS.hecho('invernadero'))A.brillo(965,1255,'255,170,235')}for(const p of A.PERS)if(p.her&&!D.h[p.her]){const d=Math.hypot(p.x-A.K.x,(p.y-A.K.y)*1.5);if(d<62)coge(A,p.her);else if(d<520&&luz%2.4<1)A.brillo(p.x,p.y-20,'255,214,110')}}};
return CIUHD(C,op)};
