/* El Distrito (zona aparte; El Centro sigue siendo ciudad/plaza/): mapa pintado con rascacielos, la casa del protagonista y la oficina. El motor esta en ciudad/hd.js; las alturas y colisiones, en distrito-nav.json. La pelicula de la historia se ve en el cine de El Centro (ciudad/plaza/plaza.js, entraC).
   La historia (CIUH.st) solo corre con el juego terminado (SET.fin), en modo Developer o con ?historia en la direccion. */
window.CIUH=(()=>{const K='tkj_ciudad',D={st:0,punta:0,carta:'sin',llave:0,entregada:0,resto:{}};let d;try{d={...D,...JSON.parse(localStorage.getItem(K)||'{}')}}catch(_){d={...D}}
 const h={d,get st(){return d.st},pon(o){Object.assign(d,o);try{localStorage.setItem(K,JSON.stringify(d))}catch(_){}},on:o=>!!(o.fin||o.dev||/[?&]historia/.test(location.search)),borra(){h.pon({...D,resto:{}})}};return h})();
(window.CIUZS=window.CIUZS||{}).distrito={nombre:'El Distrito',frases:{}};
window.CIUDISTRITO=o=>{'use strict';const Hh=window.CIUH,on=Hh.on(o),st=()=>on?Hh.st:-1,esc=(A,n)=>{A.S_.ambNo&&A.S_.ambNo();return CIUESCENA(n,{snd:A.S_}).then(()=>{A.S_.ambSi&&A.S_.ambSi()})};
const OF=[4100,2130],ME=[1960,2360],CA=[915,2070];
/* se despierta aqui: la historia empieza (paso 0) solo si vienes del sueño o ya estabas despierto (o.desp). DES = promesa de suenoVer: se cumple cuando se aparta el negro */
const DES=window.CIUDES||null,EMP=on&&Hh.st===0&&!!(DES||o.desp);window.CIUDES=null;if(EMP)new Image().src='ciudad/intro/intro'+(innerWidth<700?'-m':'')+'.webp?v=1';
/* objetivo y flecha de cada paso */
const guia=A=>{const s=st(),r=Hh.d.resto,n=['vapor','viejo','cartel'].filter(k=>r[k]).length;const T={1:['Ve a la oficina, en la torre',OF],2:['El cine está en El Centro. Baja al metro',ME],3:['Algo en la ciudad te recuerda al viaje · '+n+' de 3',null],4:['Tu hermano te espera en la torre',null],5:['Vuelve a casa',CA],6:['No puedes dormir. Baja al puerto en metro',ME]}[s];A.objetivo(T?T[0]:'');A.meta(T&&T[1]?{x:T[1][0],y:T[1][1]}:null)};
const RES=[{k:'vapor',x:3190,y:2125,b:[3165,1975],c:'255,80,50',r:[3080,1880,3250,2090],t:[['yo','Ese vapor. Huele a la Lava.'],['yo','Son las calderas del metro. Claro. Las calderas.']],n:'Vapor de las calderas del metro.'},{k:'cartel',x:2035,y:2335,b:[1945,2190],c:'120,235,190',r:[1885,2120,2005,2262],t:[['yo','El plano del metro. La línea verde gira en L.'],['yo','Todas giran en L. Como yo en aquel viaje.']],n:'El plano del metro. Hay que transbordar.'}];
const resto=(A,k)=>{if(st()!==3||Hh.d.resto[k])return;Hh.pon({resto:{...Hh.d.resto,[k]:1}});A.S_.mone&&A.S_.mone();if(['vapor','viejo','cartel'].every(k=>Hh.d.resto[k]))A.habla([['yo','No puede ser casualidad.']],()=>{Hh.pon({st:4});guia(A)});guia(A)};
/* despierto, en casa esta la cama (ciudad/escenas/cama.js). En el paso 5 no hay quien duerma */
const casa=async A=>{A.ocupa(true);const s=st(),n=s>=8?3:s>=5?2:1;if(o.desp&&o.dormir&&s!==5){const z=await CIUCAMA(n,{snd:A.S_});if(z){o.dormir(z);return}A.pon(966,2166,'acera_casa');A.cara('S');A.alCaballo();A.ocupa(false);return}await esc(A,'cuarto'+n);A.pon(966,2166,'acera_casa');A.cara('S');A.alCaballo();A.ocupa(false);if(s===5){Hh.pon({st:6});A.habla([['yo','Si cierro los ojos, oigo la sirena del puerto.']]);guia(A)}};
/* la puerta giratoria: dentro esta la Oficina (ciudad/oficina/oficina.js); al salir se vuelve a este mismo sitio */
const torre=async A=>{
 /* paso 1, la primera vez: Hora punta (ciudad/retos.js) antes de poder entrar. Si se sale, se queda en la puerta */
 if(st()===1&&!Hh.d.punta){A.ocupa(true);const g=await CIURETO('punta','facil',{snd:A.S_});if(!g){A.ocupa(false);A.habla([['yo','Es hora punta. No hay quien entre.']]);return}Hh.pon({punta:1})}
 window.CIUPUERTA_OFI={x:A.K.x,y:A.K.y,zona:A.zona()};A.ocupa(true);o.irZona('ofent',...A.PA(4110,1950))};
/* de dia en los pasos 0 y 1; mismo json */
const C={nombre:'El Distrito',dir:'ciudad/distrito/',pre:EMP||on&&Hh.st===1?'dia-':'',musica:'ciudad-noche',nav:'distrito-nav.json',v:'?v=1',alto:112,vecinos:14,sinIntro:EMP||!!DES,intro:[3500,2050],frases:((window.CIUZS||{}).centro||{}).frases||{},
palomas:[['plaza',2140,2450,5,0],['terraza',3420,1800,5,1],['plaza_norte',2300,1150,4,2]],
piensa:['Llego tarde.','¿Y si no fue un sueño?','Antes me encantaba esta ciudad.','La corbata aprieta.'],
multitud:{n:on&&Hh.st>=5?12:46,im:['g','g','g',1,3,8],frases:['...','Llego tarde','Perdón','A la oficina','Es lunes'],
 rutas:[[[1900,2450,'plaza'],[2560,2200,'acera_plaza'],[3150,2170,'acera_oficina'],[4100,2090,'porche_oficina']],[[40,2560,'acera_casa'],[1750,1790,'acera_casa'],[2150,1935,'acera_plaza'],[3150,2170,'acera_oficina'],[4100,2090,'porche_oficina']],[[3800,790,'anden_sur'],[3420,1360,'baja'],[3300,1760,'terraza'],[4100,2090,'porche_oficina']],[[1760,860,'plaza_norte'],[2660,1880,'acera_norte'],[3250,1720,'terraza'],[4100,2090,'porche_oficina']],[[3500,670,'anden_norte'],[2600,1080,'plaza_norte'],[2660,1880,'acera_norte'],[4100,2090,'porche_oficina']],[[4530,2710,'acera_oficina'],[4100,2090,'porche_oficina']],[[2250,2690,'acera_plaza'],[2560,2200,'acera_plaza'],[3150,2170,'acera_oficina'],[4100,2090,'porche_oficina']]]},
pers:[{id:'eusebio',x:2190,y:2440,zona:'plaza',alto:80,frases:['Los caballos bajaban por esa escalera antes de que hubiera taxis.','Tú no andas como los demás. Eso es bueno.']},
{id:'nico',x:2225,y:1082,zona:'plaza_norte',alto:78,frases:['Por debajo de la vía hay un paso. Yo no le he dicho nada.','¿Se aloja con nosotros? Tenemos establo. Digo, suite.']},
{id:'rafa',x:3250,y:1700,zona:'terraza',alto:92,frases:['En este barrio todo son escaleras. La propina es aparte.','No me quites los pedidos y nos llevaremos bien.']},
{id:'viejo',x:3490,y:1340,zona:'baja',alto:84,frases:['¡Bu!','¿No? ¿Nada? Antes funcionaba.']},
{id:'hermano',x:4110,y:2325,zona:'terraza',alto:100,ve:()=>st()>=4,aviso:()=>st()===4,frases:['Mi puerta sigue abierta. La de arriba, la del ascensor.','Aquí ya eres alguien.']}],
llega:()=>{const L=window.CIULLEGA;if(L&&L.z==='distrito'){window.CIULLEGA=null;return L}},
puertas:[...RES.map(q=>({r:q.r,x:q.x,y:q.y,f:A=>{if(st()===3&&!Hh.d.resto[q.k])A.habla(q.t,()=>resto(A,q.k));else A.habla([['yo',q.n]])}})),
{r:[835,1850,1005,2160],x:908,y:2035,f:casa},{r:[4000,1790,4235,2110],x:4110,y:2085,f:torre},
{r:[1670,2180,2005,2436],x:2035,y:2335,f:A=>{A.ocupa(true);o.irZona(st()===2?'centro':'puerto',...A.PA(1840,2320))}},
{r:[2090,820,2200,1000],x:2150,y:1020,f:A=>A.habla([[A.p('nico'),'Está completo. Bueno, no, pero me han dicho que lo diga.']])},
{r:[510,2110,690,2270],x:600,y:2300,f:A=>A.habla([['yo','Café solo. Como todos los días.']])},{r:[2540,880,2680,1040],x:2610,y:1065,f:A=>A.habla([['yo','Cerrado. Vuelven el lunes. Todos volvemos el lunes.']])}],
toca(A,p){if(p.id==='viejo'&&st()===3&&!Hh.d.resto.viejo){A.habla([[p,'¡Bu!'],['yo','Ese susto lo conozco. Es del Rey Viejo.'],[p,'¿Rey? Yo vendía paraguas, joven.']],()=>resto(A,'viejo'));return 1}
 if(p.id==='hermano'&&st()===4){A.habla([[p,'Me ha llamado el Primo. Está preocupado.'],['yo','Vi un desierto. Y una luna. Y gané a un rey.'],[p,'Nunca saliste de la ciudad. Yo te habría visto.'],[p,'Descansa. El lunes tienes un despacho a mi lado.'],['yo','(Casi me lo creo.)']],()=>{Hh.pon({st:5});guia(A)});return 1}},
cada(A,dt){if(st()!==3)return;for(const q of RES)if(!Hh.d.resto[q.k])A.brillo&&A.brillo(...q.b,q.c)},
vuelve(A){guia(A)},
/* al despertar la primera vez: abres los ojos en la cama, el traveling del cielo a tu casa mientras amanece (ciudad/intro/intro.js), negro y El Distrito */
async entra(A){
 if(DES&&!EMP){A.CINE();A.pon(966,2166,'acera_casa');await DES;const s=st();await esc(A,'cuarto'+(s>=8?3:s>=5?2:1));A.cara('S');A.FCINE();A.alCaballo();guia(A);return}
 if(!EMP){guia(A);return}
 A.CINE();A.pon(966,2166,'acera_casa');if(DES)await DES;await esc(A,'cuarto1');await CIUINTRO(A);
 const n=document.createElement('div'),es=t=>new Promise(r=>setTimeout(r,t));n.className='negro';n.style.cssText='position:absolute;inset:0;z-index:30;background:#04030e;opacity:0;transition:opacity .35s';A.R.appendChild(n);n.offsetWidth;await es(100);n.style.opacity=1;await es(650);
 A.cara('S');A.cam.z=A.zBase();A.alCaballo();Hh.pon({st:1});n.style.opacity=0;await es(380);n.remove();A.FCINE();A.alCaballo();guia(A)}};
return CIUHD(C,o)};
