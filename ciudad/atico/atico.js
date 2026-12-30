/* Desde el paso 5 el marco sale vacio (trozos con el prefijo vacio-): el trozo del mapa ya lo llevas tu. */
/* El atico del Hermano: se sube desde el ascensor a partir del paso 4. Mapa en ciudad/atico/ */
window.CIUATICO=o=>{'use strict';const F=window.CIUOFI,Hh=window.CIUH,on=Hh.on(o),st=()=>on?Hh.st:-1;
const guia=A=>{const s=st();A.objetivo(s===4?'Habla con tu hermano':s===5?'Vuelve a casa':'');A.meta(s===4?{x:1880,y:600}:s===5?{x:972,y:600}:null)};
const asc=A=>F.ascensor(o,A,'atico');
const reto=async(A,p)=>{A.ocupa(true);const g=await Hh.reto('espejo',A.S_);if(g){Hh.pon({st:5});A.fondo('vacio-').catch(()=>{});await CIUTROZOS.ver({n:4,texto:'El trozo del cuadro. Dibuja un faro.'})}A.ocupa(false);guia(A)};
const C={nombre:'El ático',dir:'ciudad/atico/',nav:'atico-nav.json',v:'?v=1',pre:st()>=5?'vacio-':'',alto:165,vecinos:0,sinIntro:true,sinMonedas:true,interior:true,musica:'oficina',intro:[1344,756],frases:{},
palomas:[],piensa:['Desde aquí todo parece pequeño.','Huele a cuero y a despacho.'],
pers:[{id:'hermano',x:1880,y:775,zona:'tarima',alto:100,aviso:()=>st()===4,frases:['Aquí ya eres alguien.','Mi puerta sigue abierta. La de arriba, la del ascensor.']}],
llega:F.llega('atico'),salir:A=>F.irA(o,A,'ofent',{x:735,y:760,zona:'rellano'}),pisaSalida:asc,
toca(A,p){if(st()!==4)return;A.habla([[p,'Me ha llamado el Primo. Está preocupado.'],['yo','Vi un desierto. Y una luna. Y gané a un rey.'],[p,'Nunca saliste de la ciudad. Yo te habría visto.'],['yo','¿Y ese trozo de mapa enmarcado?'],[p,'Yo también soñé con irme.'],[p,'Yo también lo encontré. Yo no fui.'],[p,'Llega a tu sitio a la vez que yo al mío, y es tuyo.']],()=>reto(A,p));return 1},
puertas:[{r:[915,445,1030,700],x:972,y:728,f:asc},
{r:[1165,250,1365,500],x:1250,y:600,f:A=>A.habla([['yo',st()>4?'El marco. Ahora sé lo que guardaba.':'Un trozo de mapa, enmarcado. Como un diploma.']])},
{r:[2030,740,2160,940],x:2000,y:930,f:A=>{F.vistas(o,A,true)}},
{r:[1150,840,1610,1080],x:1190,y:1010,f:A=>A.habla([['yo','Una partida a medias. No la ha tocado en años.']])}],
entra:guia,vuelve:guia};
return CIUHD(C,o)};
