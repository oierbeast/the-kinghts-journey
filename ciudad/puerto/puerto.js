/* El Puerto: lo propio de la zona. El motor esta en ciudad/hd.js; alturas y colisiones, en puerto-nav.json. El estado de los recados lo guarda CIUH (ciudad/distrito/distrito.js). */
(window.CIUZS=window.CIUZS||{}).puerto={nombre:'El Puerto',frases:{}};
window.CIUPUERTO=o=>{'use strict';const Hh=window.CIUH,on=Hh.on(o),d=Hh.d,st=()=>on?Hh.st:-1;
let luz=0;
const guia=A=>{const s=st();let t='';if(d.carta==='llevando')t='Lleva la carta de Alba al faro';else if(d.carta==='respondido')t='Vuelve con Alba';else if(s===6&&d.carta==='cerrado')t='Teo tiene algo en el faro';else if(s===6)t='Alguien espera junto al ancla';else if(s===7&&!d.llave)t='Busca la llave de la barca entre las cajas de la grúa';else if(s===7)t='Llévale la llave a Salitre, en los pantalanes';else if(s>=8&&!d.pl)t='Salitre te espera en los pantalanes para ir a la isla';A.objetivo(t);A.meta(!t?null:d.carta==='llevando'||s===6&&d.carta==='cerrado'?{id:'teo'}:d.carta==='respondido'||s===6?{id:'alba'}:s===7&&!d.llave?{x:1070,y:1440}:{id:'salitre'})};
const C={nombre:'El Puerto',dir:'ciudad/puerto/',nav:'puerto-nav.json',musica:'puerto',v:'?v=5',alto:170,vecinos:16,intro:[4100,1700],frases:{},
palomas:[['plaza',2300,1340,5,0],['ciudad',2000,560,4,1],['malecon_bajo',1100,1900,4,2]],piensa:['Huele a sal.','Aquí se respira.','¿Y si me voy?'],
objeto:{x:1070,y:1470,zona:'patio_grua',ve:()=>!d.llave,coge:A=>{Hh.pon({llave:1});A.dice('Has encontrado una llave oxidada');A.habla([['yo','Una llave oxidada. De un candado de barca.']]);guia(A)}},
pers:[...window.CIUECOS?CIUECOS.en('puerto'):[],{id:'alba',x:2280,y:1405,zona:'plaza',alto:92,aviso:()=>d.carta==='sin'||d.carta==='respondido',luz:()=>d.carta==='cerrado',frases:['Si parpadea dos veces, es que cena aquí.','Si te vas, vuelve. O al menos manda una luz.']},
{id:'teo',x:4238,y:1960,zona:'faro',alto:88,aviso:()=>d.carta==='llevando'||st()===6&&d.carta==='cerrado',frases:['Las torres andamos en línea recta, y ese puente es curvo.','Desde aquí se ve todo, menos lo de abajo.']},
{id:'salitre',x:872,y:2528,zona:'muelle_oeste',alto:92,aviso:()=>!!d.llave&&!d.entregada||st()===7&&!d.trato||st()>=8&&!d.pl,frases:['La isla no se mueve. Yo tampoco, hasta que aparezca esa llave.','Veinte años con este mapa y no hay quien lo ande.']},
{id:'aurora',x:1420,y:728,zona:'ciudad',alto:88,frases:['Enciendo doce farolas. La del faro no me la dejan.','De noche la ciudad hace menos ruido. Un poco.']},
{id:'bruno',x:930,y:1480,zona:'patio_grua',alto:94,frases:['Llevo un contenedor colgado desde el martes. No preguntes.','¿Albarán? Sin albarán no hay caballo.']},
{id:'rosa',x:1420,y:1890,zona:'malecon_bajo',alto:90,frases:['Castañas calientes. Queman, pero consuelan.','Por esa escalera se baja a los pantalanes.']},
{id:'gato',gato:1,x:1760,y:1360,zona:'plaza',alto:44,frases:['Miau.'],sigue:()=>!d.llave,cam:[[1560,1500,'plaza'],[1420,1545,'plaza'],[1250,1510,'patio_grua'],[1150,1505,'patio_grua']]}],
llega:CIULUGARES.llega('puerto'),
/* el almacen de la grua: se entra andando (ciudad/sitios/lugares.js) */
puertas:[{r:[295,1575,425,1735],x:400,y:1745,f:A=>CIULUGARES.dentro(o,'almacen',A)}],
cada(A,dt){luz+=dt;if(luz%3<1.3&&!CIUSITIOS.hecho('almacen'))A.brillo(362,1650,'255,210,110')},
toca(A,p){
 if(p.id==='alba'){if(d.carta==='sin'){A.habla([[p,'Dijo que volvía antes de la marea. No dijo cuál.'],...(st()===6?[[p,'A veces creo que me lo inventé.'],['yo','A mí me pasa con todo un viaje.']]:[]),[p,'¿Le llevas esta carta? Está en el faro.']],()=>{Hh.pon({carta:'llevando'});A.S_.mone&&A.S_.mone();guia(A)});return 1}
  if(d.carta==='llevando'){A.habla([[p,'El puente es curvo. Tú puedes.']]);return 1}
  if(d.carta==='respondido'){A.habla([[p,'¿Que encienda el farolillo? Por fin un plan.']],async()=>{Hh.pon({carta:'cerrado'});A.S_.mone&&A.S_.mone();guia(A);A.CINE();const[W,H]=A.dim,z=A.zBase(),a=[A.cam.x,A.cam.y],q=u=>u*u*(3-2*u);await A.plano(2,u=>({x:a[0]+(4080-a[0])*q(u),y:a[1]+(1560-a[1])*q(u),z}));A.destello(4110,1440);await A.plano(2.6,()=>({x:4080,y:1560,z}));await A.plano(1.5,u=>({x:4080+(a[0]-4080)*q(u),y:1560+(a[1]-1560)*q(u),z}));A.FCINE();A.habla([[p,'Dos destellos. Existe.'],...(st()===6?[['yo','Si lo suyo era verdad, lo mío también puede serlo.']]:[])],()=>guia(A))});return 1}}
 if(p.id==='teo'&&d.carta==='llevando'){A.habla([[p,'¿De Alba? Dile que encienda su farolillo.'],[p,'Yo contesto con el faro.']],()=>{Hh.pon({carta:'respondido'});guia(A)});return 1}
 if(p.id==='teo'&&d.carta==='cerrado'&&st()===6){A.habla([[p,'Por esta rendija entra viento. La tapo con un papel.'],['yo','Ese papel está escrito en eles.'],[p,'Llega a la barca sin que te pille el haz, y es tuyo.']],async()=>{A.ocupa(true);const g=await Hh.reto('faro',A.S_);if(g){Hh.pon({st:7});await CIUTROZOS.ver({n:5,texto:'El tapón del faro. Dibuja una barca.'})}A.ocupa(false);guia(A)});return 1}
 if(p.id==='teo'&&d.carta==='cerrado'){A.habla([[p,'Voy en cuanto pongan el puente recto.']]);return 1}
 if(p.id==='salitre'){const s=st(),trato=[[p,'En la isla hay una corona enterrada. Quien se la ponga, es rey.'],[p,'Veinte años. Y vas tú y lo lees andando.'],[p,'Yo pongo la barca. El tesoro para mí, la corona para ti.']];
  /* la primera vez se juntan los cinco trozos */
  if(s===7&&!d.trato&&!d.visto){d.visto=1;A.ocupa(true);CIUTROZOS.ver({n:5,entero:1,texto:'Los cinco trozos forman el tablero de la isla.'}).then(()=>{A.ocupa(false);C.toca(A,p)});return 1}
  if(s===7&&!d.trato&&!d.llave){A.habla([...trato,[p,'Solo me falta la llave del candado.']],()=>{Hh.pon({trato:1});guia(A)});return 1}
  if(d.llave&&s===7){A.habla([...(d.trato?[]:trato),[p,'¡Mi llave! Sube, que sopla bueno.']],async()=>{Hh.pon({trato:1,entregada:1,st:8});A.objetivo('');A.ocupa(true);A.S_.ambNo&&A.S_.ambNo();await CIUESCENA('zarpar',{snd:A.S_});if(o.creditos)o.creditos();else A.sale()});return 1}
  if(d.llave&&!d.entregada&&!on){A.habla([[p,'¡Mi llave! Cuando sople bueno, te guardo sitio.']],()=>Hh.pon({entregada:1}));return 1}
  /* ya has zarpado una vez: la barca lleva a la isla. El viaje entero se ve la primera vez */
  if(s>=8){A.habla(d.vio?[[p,'Sopla bueno, majestad. ¿Zarpamos?']]:[[p,'Sopla bueno, majestad. ¿Zarpamos?'],[p,'Agárrate. Y si ves piedras con cara, tú mira al agua.']],async()=>{A.ocupa(true);A.S_.ambNo&&A.S_.ambNo();if(!d.vio&&window.CIUVIAJE){await CIUVIAJE({snd:A.S_});Hh.pon({vio:1})}o.irZona('isla',...A.PA(p.x,p.y-60))});return 1}
  if(d.entregada){A.habla([[p,s>=8?'La isla sigue ahí. Paciencia, majestad.':'La isla sigue ahí. Paciencia, grumete.']]);return 1}}},
entra:guia,vuelve:guia};
return CIUHD(C,o)};
