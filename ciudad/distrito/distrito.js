/* El Distrito (zona aparte; El Centro sigue siendo ciudad/plaza/): mapa pintado con rascacielos, la casa del protagonista y la oficina. El motor esta en ciudad/hd.js; las alturas y colisiones, en distrito-nav.json. La pelicula de la historia se ve en el cine de El Centro (ciudad/plaza/plaza.js, entraC).
   La historia (CIUH.st) solo corre con el juego terminado (SET.fin), en modo Developer o con ?historia en la direccion. */
window.CIUH=(()=>{const K='tkj_ciudad',D={v:2,st:0,carta:'sin',llave:0,entregada:0,trato:0,punta:0,vista:0,peli:0,faro:0,pl:0,mar:0,vio:0,se:0,rk:0,velas:0,si:0,resto:{}};
 /* una partida guardada con la historia vieja (sin v:2) empieza la nueva desde 0 */
 let d;try{const s=JSON.parse(localStorage.getItem(K)||'{}');d=s.v===2?{...D,...s}:{...D,resto:{}}}catch(_){d={...D,resto:{}}}
 const h={d,get st(){return d.st},get trozos(){const s=d.st;return s>=7?5:s>=5?4:s>=2?s-1:0},pon(o){Object.assign(d,o);try{localStorage.setItem(K,JSON.stringify(d))}catch(_){}},on:o=>!!(o.fin||o.dev||/[?&]historia/.test(location.search)),borra(){h.pon({...D,resto:{}})},
  /* el puzle de un paso (ciudad/retos.js), en su nivel facil; promesa: true si se gana */
  reto(n,snd,op){const s=d.st,p=s>=5?'camisa':s>=3?'floja':'traje';return CIURETO(n,'facil',{snd,piel:'ciudad/pers/'+p+'-s.webp',...op})}};return h})();
(window.CIUZS=window.CIUZS||{}).distrito={nombre:'El Distrito',frases:{}};
window.CIUDISTRITO=o=>{'use strict';const Hh=window.CIUH,on=Hh.on(o),st=()=>on?Hh.st:-1,esc=(A,n,p)=>{A.S_.ambNo&&A.S_.ambNo();return CIUESCENA(n,{snd:A.S_,...p}).then(()=>{A.S_.ambSi&&A.S_.ambSi()})};
const OF=[4100,2130],ME=[1960,2360],CA=[915,2070];
/* se despierta aqui: la historia empieza (paso 0) solo si vienes del sueño o ya estabas despierto (o.desp). DES = promesa de suenoVer: se cumple cuando se aparta el negro */
const DES=window.CIUDES||null,EMP=on&&Hh.st===0&&!!(DES||o.desp);window.CIUDES=null;if(EMP)new Image().src='ciudad/intro/intro'+(innerWidth<700?'-m':'')+'.webp?v=1';
/* objetivo y flecha de cada paso */
const guia=A=>{const s=st();const T={1:['Ve a la oficina, en la torre',OF],2:['El trozo dibuja un cine. Baja al metro',ME],3:['El trozo dibuja un tiovivo. Al Parque, en metro',ME],4:['El trozo dibuja una torre. Sube al ático',OF],5:['Vuelve a casa',CA],6:['No puedes dormir. El trozo dibuja un faro: al metro',ME],7:['El mapa está entero. Salitre espera en el puerto',ME]}[s];A.objetivo(T?T[0]:'');A.meta(T&&T[1]?{x:T[1][0],y:T[1][1]}:null)};
const RES=[{k:'vapor',x:3190,y:2125,b:[3165,1975],c:'255,80,50',r:[3080,1880,3250,2090],t:[['yo','Ese vapor. Huele a la Lava.'],['yo','Son las calderas del metro. Claro. Las calderas.']],n:'Vapor de las calderas del metro.'},{k:'cartel',x:2035,y:2335,b:[1945,2190],c:'120,235,190',r:[1885,2120,2005,2262],t:[['yo','El plano del metro. La línea verde gira en L.'],['yo','Todas giran en L. Como yo en aquel viaje.']],n:'El plano del metro. Hay que transbordar.'}];
/* los recuerdos del viaje: detalles sueltos, no hacen falta para seguir. Brillan hasta que se miran */
const rec=k=>st()>=1&&!Hh.d.resto[k];
const resto=(A,k)=>{if(!rec(k))return;Hh.pon({resto:{...Hh.d.resto,[k]:1}});A.S_.mone&&A.S_.mone();if(['vapor','viejo','cartel'].every(k=>Hh.d.resto[k]))A.habla([['yo','No puede ser casualidad.']],()=>{})};
/* tu portal: dentro esta tu apartamento (ciudad/casa/casa.js), con la cama. Al salir se vuelve a esta acera */
const casa=A=>{A.ocupa(true);A.S_.edif&&A.S_.edif();o.irZona('casa',...A.PA(908,2000))};
/* la puerta giratoria: dentro esta la Oficina (ciudad/oficina/oficina.js); al salir se vuelve a este mismo sitio */
const torre=async A=>{/* para entrar hay que coger tus cosas entre la gente (puzle punta) */
 if(st()===1&&!Hh.d.punta){A.ocupa(true);const fin=!CHO&&window.CIUCHOQUE?await CIUCHOQUE(A).catch(e=>{console.error(e);A.calla=0;A.FCINE()}):0;CHO=1;const r=Hh.reto('punta',A.S_,{entra:!!fin});if(fin)setTimeout(()=>{fin();A.alCaballo();A.ocupa(true)},400);const g=await r;A.ocupa(false);if(!g){A.habla([['yo','Sin mis cosas no me dejan entrar.']]);return}Hh.pon({punta:1})}
 window.CIUPUERTA_OFI={x:A.K.x,y:A.K.y,zona:A.zona()};A.ocupa(true);o.irZona('ofent',...A.PA(4110,1950))};
let luz=0,CHO=0;/* CHO: el empujon de la puerta (choque.js) ya se ha visto; si sales del puzle y vuelves, se entra directo */
/* de dia en los pasos 0 y 1; mismo json */
const C={nombre:'El Distrito',dir:'ciudad/distrito/',pre:EMP||on&&Hh.st===1?'dia-':'',musica:'ciudad-noche',nav:'distrito-nav.json',v:'?v=1',alto:112,vecinos:14,sinIntro:EMP||!!DES,intro:[3500,2050],frases:((window.CIUZS||{}).centro||{}).frases||{},
palomas:[['plaza',2140,2450,5,0],['terraza',3420,1800,5,1],['plaza_norte',2300,1150,4,2]],
piensa:['Llego tarde.','¿Y si no fue un sueño?','Antes me encantaba esta ciudad.','La corbata aprieta.'],
multitud:{n:on&&Hh.st>=5?12:46,im:['g','g','g',1,3,8],frases:['...','Llego tarde','Perdón','A la oficina','Es lunes'],
 rutas:[[[1900,2450,'plaza'],[2560,2200,'acera_plaza'],[3150,2170,'acera_oficina'],[4100,2090,'porche_oficina']],[[40,2560,'acera_casa'],[1750,1790,'acera_casa'],[2150,1935,'acera_plaza'],[3150,2170,'acera_oficina'],[4100,2090,'porche_oficina']],[[3800,790,'anden_sur'],[3420,1360,'baja'],[3300,1760,'terraza'],[4100,2090,'porche_oficina']],[[1760,860,'plaza_norte'],[2660,1880,'acera_norte'],[3250,1720,'terraza'],[4100,2090,'porche_oficina']],[[3500,670,'anden_norte'],[2600,1080,'plaza_norte'],[2660,1880,'acera_norte'],[4100,2090,'porche_oficina']],[[4530,2710,'acera_oficina'],[4100,2090,'porche_oficina']],[[2250,2690,'acera_plaza'],[2560,2200,'acera_plaza'],[3150,2170,'acera_oficina'],[4100,2090,'porche_oficina']]]},
pers:[{id:'nico',x:2225,y:1082,zona:'plaza_norte',alto:78,frases:['Por debajo de la vía hay un paso. Yo no le he dicho nada.','¿Se aloja con nosotros? Tenemos establo. Digo, suite.']},
{id:'rafa',x:3250,y:1700,zona:'terraza',alto:92,frases:['En este barrio todo son escaleras. La propina es aparte.','No me quites los pedidos y nos llevaremos bien.']},
{id:'hermano',x:4110,y:2325,zona:'terraza',alto:100,ve:()=>st()>=5,frases:['Mi puerta sigue abierta. La de arriba, la del ascensor.','Aquí ya eres alguien.']},
...window.CIUECOS?CIUECOS.en('distrito'):[]],
llega:()=>{const L=window.CIULLEGA;if(L&&L.z==='distrito'){window.CIULLEGA=null;return L}},
puertas:[...RES.map(q=>({r:q.r,x:q.x,y:q.y,f:A=>{if(rec(q.k))A.habla(q.t,()=>resto(A,q.k));else A.habla([['yo',q.n]])}})),
{r:[835,1850,1005,2160],x:908,y:2035,f:casa},{r:[4000,1790,4235,2110],x:4110,y:2085,f:torre},
{r:[1670,2180,2005,2436],x:2035,y:2335,f:A=>CIUMETRO.abre('distrito',{o,snd:A.S_,ocupa:v=>A.ocupa(v)})},
/* el hotel, el cafe y la relojeria: se entra andando (ciudad/sitios/lugares.js) */
{r:[2090,820,2200,1000],x:2150,y:1020,f:A=>CIULUGARES.dentro(o,'hotel',A)},{r:[1345,1735,1445,1900],x:1425,y:1950,f:A=>CIULUGARES.dentro(o,'relojeria',A)},
{r:[510,2110,690,2270],x:600,y:2300,f:A=>CIULUGARES.dentro(o,'cafe',A)},{r:[2540,880,2680,1040],x:2610,y:1065,f:A=>A.habla([['yo','Cerrado. Vuelven el lunes. Todos volvemos el lunes.']])}],
/* Don Fausto (ciudad/ecos.js) cuenta como el recuerdo «viejo» */
toca(A,p){if(p.eco==='viejo')p.tras=()=>resto(A,'viejo')},
cada(A,dt){luz+=dt;if(luz%3<1.3)for(const[k,x,y]of[['cafe',600,2190],['hotel',2145,910],['relojeria',1395,1820]])if(!CIUSITIOS.hecho(k))A.brillo(x,y,'255,214,120');for(const q of RES)if(rec(q.k))A.brillo&&A.brillo(...q.b,q.c)},
vuelve(A){guia(A)},
/* al despertar la primera vez: abres los ojos en la cama, el traveling del cielo a tu casa mientras amanece (ciudad/intro/intro.js), negro y El Distrito */
async entra(A){
 if(DES&&!EMP){A.CINE();A.pon(966,2166,'acera_casa');await DES;const s=st();await esc(A,'cuarto'+(s>=8?3:s>=5?2:1));A.cara('S');A.FCINE();A.alCaballo();guia(A);return}
 if(!EMP){guia(A);return}
 A.CINE();A.pon(966,2166,'acera_casa');if(DES)await DES;await esc(A,'cuarto1',{sigue:1});await CIUINTRO(A);
 const n=document.createElement('div'),es=t=>new Promise(r=>setTimeout(r,t));n.className='negro';n.style.cssText='position:absolute;inset:0;z-index:30;background:#04030e;opacity:0;transition:opacity .35s';A.R.appendChild(n);n.offsetWidth;await es(100);n.style.opacity=1;await es(650);
 A.cara('S');A.cam.z=A.zBase();A.alCaballo();Hh.pon({st:1});n.style.opacity=0;await es(380);n.remove();A.FCINE();A.alCaballo();guia(A)}};
return CIUHD(C,o)};
