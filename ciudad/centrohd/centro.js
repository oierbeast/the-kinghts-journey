/* El Distrito (zona aparte; El Centro sigue siendo ciudad/plaza/): mapa pintado con rascacielos, la casa del protagonista y la oficina. El motor esta en ciudad/hd.js; las alturas y colisiones, en centro-nav.json.
   La historia (CIUH.st) solo corre con el juego terminado (SET.fin), en modo Developer o con ?historia en la direccion. */
window.CIUH=(()=>{const K='tkj_ciudad',D={st:0,carta:'sin',llave:0,entregada:0,resto:{}};let d;try{d={...D,...JSON.parse(localStorage.getItem(K)||'{}')}}catch(_){d={...D}}
 const h={d,get st(){return d.st},pon(o){Object.assign(d,o);try{localStorage.setItem(K,JSON.stringify(d))}catch(_){}},on:o=>!!(o.fin||o.dev||/[?&]historia/.test(location.search)),borra(){h.pon({...D,resto:{}})}};return h})();
(window.CIUZS=window.CIUZS||{}).distrito={nombre:'El Distrito',frases:{}};
window.CIUDISTRITO=o=>{'use strict';const Hh=window.CIUH,on=Hh.on(o),st=()=>on?Hh.st:-1,esc=(A,n)=>{A.S_.ambNo&&A.S_.ambNo();return CIUESCENA(n,{snd:A.S_}).then(()=>{A.S_.ambSi&&A.S_.ambSi()})};
const OF=[3640,1190],CI=[4170,1590],CA=[1330,2430];
/* objetivo y flecha de cada paso */
const guia=A=>{const s=st(),r=Hh.d.resto,n=['vapor','viejo','cartel'].filter(k=>r[k]).length;const T={1:['Ve a la oficina, en la torre',OF],2:['Ve al cine',CI],3:['Algo en la ciudad te recuerda al viaje · '+n+' de 3',null],4:['Tu hermano te espera en la torre',null],5:['Vuelve a casa',CA],6:['No puedes dormir. Baja al puerto en metro',[2110,2510]]}[s];A.objetivo(T?T[0]:'');A.meta(T&&T[1]?{x:T[1][0],y:T[1][1]}:null)};
const RES=[{k:'vapor',x:4175,y:2130,r:[4060,1880,4260,2140],t:[['yo','Ese vapor rojo. Huele a la Lava.'],['yo','Son las calderas del metro. Claro. Las calderas.']]},{k:'cartel',x:640,y:2700,r:[500,2520,680,2730],t:[['yo','Dunas y camellos. Yo dormí al pie de esa duna.'],['yo','«Oferta: siete noches en el desierto». Será eso.']]}];
const resto=(A,k)=>{if(st()!==3||Hh.d.resto[k])return;Hh.pon({resto:{...Hh.d.resto,[k]:1}});A.S_.mone&&A.S_.mone();if(['vapor','viejo','cartel'].every(k=>Hh.d.resto[k]))A.habla([['yo','No puede ser casualidad.']],()=>{Hh.pon({st:4});guia(A)});guia(A)};
const casa=async A=>{A.ocupa(true);const s=st(),n=s>=8?3:s>=5?2:1;await esc(A,'cuarto'+n);A.pon(1320,2430,'acera_casa');A.cara('S');A.alCaballo();A.ocupa(false);if(s===5){Hh.pon({st:6});A.habla([['yo','Si cierro los ojos, oigo la sirena del puerto.']]);guia(A)}};
const torre=async A=>{const s=st();if(s===1){A.ocupa(true);await esc(A,'oficina');A.pon(3600,1290,'terraza');A.alCaballo();A.ocupa(false);Hh.pon({st:2});A.habla([['yo','Seis casillas. Seis eles. Yo no quería dibujar eso.']]);guia(A);return}A.habla([['yo',s<0?'Oficinas. Todo el mundo entra y nadie sale contento.':s>1?'No pienso volver a rellenar un formulario.':'Es muy temprano.']])};
const cine=async A=>{const s=st();if(s===2){A.ocupa(true);await esc(A,'pelicula');A.pon(4110,1640,'terraza');A.alCaballo();A.ocupa(false);Hh.pon({st:3});A.habla([['yo','Era yo. Estoy casi seguro.'],['yo','O me estoy volviendo loco.']]);guia(A);return}A.habla([[A.p('vera'),s>=3?'Otra vez la misma, ¿eh? Pasa, cielo.':'La función empieza cuando empieza.']])};
const C={nombre:'El Distrito',dir:'ciudad/centrohd/',nav:'centro-nav.json',v:'?v=1',alto:150,vecinos:14,sinIntro:on&&Hh.st===0,intro:[3000,1200],frases:((window.CIUZS||{}).centro||{}).frases||{},
palomas:[['plaza',2380,1960,5,0],['terraza',2720,1180,5,1],['calle',2560,2590,4,2]],
piensa:['Llego tarde.','¿Y si no fue un sueño?','Antes me encantaba esta ciudad.','La corbata aprieta.'],
multitud:{n:on&&Hh.st>=5?12:46,im:['g','g','g',1,3,8],frases:['...','Llego tarde','Perdón','A la oficina','Es lunes'],
 rutas:[[[2090,2590,'calle'],[3160,1590,'calle'],[3640,1100,'porche_oficina']],[[560,2715,'acera_casa'],[1500,2380,'acera_casa'],[2085,1850,'calle'],[3160,1590,'calle'],[3640,1100,'porche_oficina']],[[40,1760,'acera_hotel'],[930,1440,'acera_hotel'],[1700,1800,'acera_casa'],[2160,1730,'calle'],[2700,2560,'calle'],[3160,1590,'calle'],[3640,1100,'porche_oficina']],[[4860,2120,'acera_este'],[4480,1780,'terraza'],[3640,1100,'porche_oficina']],[[3020,2735,'acera_donut'],[3640,2440,'acera_donut'],[3420,2130,'calle'],[3160,1590,'calle'],[3640,1100,'porche_oficina']],[[2430,960,'terraza'],[2700,1180,'terraza'],[3640,1100,'porche_oficina']]]},
pers:[{id:'vera',x:3960,y:1610,zona:'terraza',alto:92,frases:['La fuente está ahí abajo. Mirar es gratis; llegar tiene escalones.','Esa cara la he visto yo en una película.']},
{id:'eusebio',x:2330,y:2260,zona:'plaza',alto:80,frases:['Los caballos bajaban por esa escalera antes de que hubiera taxis.','Tú no andas como los demás. Eso es bueno.']},
{id:'nico',x:640,y:1545,zona:'acera_hotel',alto:78,frases:['Detrás del bloque hay un callejón. Yo no le he dicho nada.','¿Se aloja con nosotros? Tenemos establo. Digo, suite.']},
{id:'rafa',x:2560,y:1070,zona:'terraza',alto:92,frases:['Por la escalinata son dos tramos; por el callejón, uno. La propina es aparte.','No me quites los pedidos y nos llevaremos bien.']},
{id:'viejo',x:2960,y:2120,zona:'plaza',alto:84,frases:['¡Bu!','¿No? ¿Nada? Antes funcionaba.']},
{id:'hermano',x:3420,y:1230,zona:'terraza',alto:100,ve:()=>st()>=4,aviso:()=>st()===4,frases:['Mi puerta sigue abierta. La de arriba, la del ascensor.','Aquí ya eres alguien.']}],
puertas:[{r:[1240,2120,1360,2330],x:1300,y:2290,f:casa},{r:[3540,860,3800,1120],x:3650,y:1090,f:torre},{r:[4130,1290,4620,1560],x:4250,y:1500,f:cine},
{r:[2030,870,2170,1070],x:2095,y:1115,f:A=>{A.ocupa(true);o.tienda(...A.PA(2095,1040))}},
{r:[2770,890,2940,1075],x:2860,y:1120,f:A=>A.habla([['yo','Huele a queso y a masa. Luego.']])},{r:[230,1380,560,1600],x:430,y:1625,f:A=>A.habla([[A.p('nico'),'Está completo. Bueno, no, pero me han dicho que lo diga.']])},
{r:[3800,2480,3950,2670],x:3850,y:2675,f:A=>A.habla([['yo','Uno glaseado. Para el camino.']])},{r:[690,2440,1010,2620],x:880,y:2620,f:A=>A.habla([['yo','Hoy no hay función.']])},
{r:[2080,2340,2410,2660],x:2085,y:2585,f:A=>{A.ocupa(true);o.irZona('puerto',...A.PA(2200,2500))}},
...RES.map(q=>({r:q.r,x:q.x,y:q.y,f:A=>{if(st()===3&&!Hh.d.resto[q.k])A.habla(q.t,()=>resto(A,q.k))}}))],
toca(A,p){if(p.id==='viejo'&&st()===3&&!Hh.d.resto.viejo){A.habla([[p,'¡Bu!'],['yo','Ese susto lo conozco. Es del Rey Viejo.'],[p,'¿Rey? Yo vendía paraguas, joven.']],()=>resto(A,'viejo'));return 1}
 if(p.id==='hermano'&&st()===4){A.habla([[p,'Me ha llamado el Primo. Está preocupado.'],['yo','Vi un desierto. Y una luna. Y gané a un rey.'],[p,'Nunca saliste de la ciudad. Yo te habría visto.'],[p,'Descansa. El lunes tienes un despacho a mi lado.'],['yo','(Casi me lo creo.)']],()=>{Hh.pon({st:5});guia(A)});return 1}},
cada(A,dt){if(st()!==3)return;for(const q of RES)if(!Hh.d.resto[q.k])A.brillo&&A.brillo(q.k==='vapor'?4125:565,q.k==='vapor'?1985:2610,q.k==='vapor'?'255,80,50':'255,190,90')},
vuelve(A){guia(A)},
/* la primera vez: picado hasta la claraboya, el cuarto, la calle en primera persona y la grua que descubre la riada */
async entra(A){if(st()!==0){guia(A);return}
 A.CINE();const[W,H,MW,MH]=A.dim,z0=A.zMin(),z1=max_(W,H)/150,ease=p=>p*p*p*(p*(6*p-15)+10);A.pon(1300,2290,'porche_casa');
 await A.plano(3.4,p=>{const e=ease(p),q=Math.pow(e,1.35);return{x:MW*.5+(1214-MW*.5)*Math.min(1,q*1.6),y:MH*.5+(1728-MH*.5)*Math.min(1,q*1.6),z:z0*Math.pow(z1/z0,q),g:e*.9}});
 await esc(A,'cuarto1');await esc(A,'calle');A.pon(1320,2425,'acera_casa');A.cara('S');
 const zb=A.zBase();await A.plano(6.5,p=>{const e=ease(p);return{x:1320+(MW*.54-1320)*e,y:2300+(MH*.5-2300)*e,z:zb*1.7*Math.pow(z0/(zb*1.7),e),g:-.05*Math.sin(e*3.14)}});
 await A.plano(1.8,p=>{const e=ease(p);return{x:MW*.54+(1320-MW*.54)*e,y:MH*.5+(2340-MH*.5)*e,z:z0*Math.pow(zb/z0,e)}});
 A.FCINE();A.alCaballo();Hh.pon({st:1});guia(A)}};
const max_=Math.max;return CIUHD(C,o)};
