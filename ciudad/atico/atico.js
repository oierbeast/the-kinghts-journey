/* El atico del Hermano: se sube en el ascensor de la Oficina desde el paso 4. El motor esta en ciudad/hd.js; alturas y colisiones, en atico-nav.json (lo genera editor/s/atico).
   Desde el paso 5 el marco sale vacio (trozos con el prefijo vacio-): el trozo del mapa ya lo llevas tu. */
window.CIUATICO=o=>{'use strict';const F=window.CIUOFI,Hh=window.CIUH,on=Hh.on(o),st=()=>on?Hh.st:-1;
const guia=A=>{const s=st();A.objetivo(s===4?'Habla con tu hermano':s===5?'Vuelve a casa':'');A.meta(s===5?{x:972,y:520}:null)};
const asc=A=>F.ascensor(o,A,'atico');
const espejo=(A,h)=>A.habla([[h,'Me ha llamado el Primo. Está preocupado.'],['yo','Vi un desierto. Y una luna. Y gané a un rey.'],[h,'Nunca saliste de la ciudad. Yo te habría visto.'],['yo','Eso del marco es un trozo de mapa.'],[h,'Es decoración. Haz lo que yo, y se te pasa.']],async()=>{A.ocupa(true);
 if(!await CIURETO('espejo','facil',{snd:A.S_,piel:'ciudad/pers/floja-s.webp'})){A.ocupa(false);A.habla([[h,'Descansa. El lunes tienes un despacho a mi lado.']]);return}
 Hh.pon({st:5});A.fondo('vacio-').catch(()=>{});await CIUTROZOS.ver({nuevo:4,snd:A.S_,texto:'Tu hermano lo tenía enmarcado.'});A.ocupa(false);A.habla([[h,'Yo también soñé con irme. Yo también lo encontré.'],[h,'Yo no fui.'],['yo','(Por un momento, éramos el mismo.)']]);guia(A)});
const C={nombre:'El ático',dir:'ciudad/atico/',nav:'atico-nav.json',v:'?v=1',pre:st()>=5?'vacio-':'',alto:165,vecinos:0,sinIntro:true,sinMonedas:true,interior:true,musica:'oficina',intro:[1344,756],frases:{},
palomas:[],piensa:['Desde aquí todos parecen peones.','Aquí arriba no se oye nada.'],
pers:[{id:'hermano',x:1880,y:775,zona:'tarima',alto:100,aviso:()=>st()===4,frases:['Mi puerta sigue abierta. La del ascensor.','Aquí ya eres alguien.']}],
llega:F.llega('atico'),salir:A=>F.irA(o,A,'ofent',{x:735,y:760,zona:'rellano'}),pisaSalida:asc,
puertas:[{r:[915,440,1055,700],x:1040,y:790,f:asc},
{r:[1165,250,1365,500],x:1250,y:640,f:A=>A.habla([['yo',st()>=5?'El marco vacío. Queda mejor así.':'Un trozo de mapa, enmarcado. Va en saltos de L.']])},
{r:[1250,840,1500,1010],x:1300,y:1060,f:A=>A.habla([['yo','Un ajedrez de adorno. Nadie ha movido nunca.']])},
{r:[2040,740,2160,930],x:2070,y:965,f:A=>F.vistas(o,A,true)}],
toca(A,p){if(p.id==='hermano'&&st()===4){espejo(A,p);return 1}},
entra:guia,vuelve:guia};
return CIUHD(C,o)};
