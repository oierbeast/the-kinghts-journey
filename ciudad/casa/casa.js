/* Tu apartamento: la habitacion por la que se anda. El motor esta en ciudad/hd.js; colisiones, en casa-nav.json (fuente: editor/s/casa/). Desde el paso 5, con las tizas (trozos 'tiza-').
   Se entra por tu portal de El Distrito. En la cama: dormir (si estas despierto, ciudad/escenas/cama.js) o, en el paso 5, la escena en la que no puedes. */
(window.CIUZS=window.CIUZS||{}).casa={nombre:'Tu casa',frases:{}};
window.CIUCASA=o=>{'use strict';const Hh=window.CIUH,on=Hh.on(o),st=()=>on?Hh.st:-1,CAM=[1500,960],{sin,max}=Math,tiza=()=>st()>=5;
const guia=A=>{const s=st();A.objetivo(s===5?'Acuéstate. Mañana será otro día':s===6?'No puedes dormir. Sal y baja al puerto en metro':'');A.meta(s===5?{x:1430,y:640}:s===6?{x:866,y:800}:null)};
const cama=async A=>{A.ocupa(true);const s=st(),n=s>=8?3:s>=5?2:1;A.cara('N');
 if(o.desp&&o.dormir&&s!==5){const z=await CIUCAMA(n,{snd:A.S_});if(z){o.dormir(z);return}A.cara('S');A.ocupa(false);return}
 if(s===5){await CIUESCENA('cuarto2',{snd:A.S_});A.cara('S');A.alCaballo();if(window.CIUTROZOS)await CIUTROZOS.ver({snd:A.S_,texto:'Cuatro trozos en la pared. Falta uno. No vas a dormir.'});A.ocupa(false);Hh.pon({st:6});A.habla([['yo','Si cierro los ojos, oigo la sirena del puerto.']]);guia(A);return}
 A.ocupa(false);A.cara('S');A.habla([['yo','Mi cama. En la que dicen que he estado todo este tiempo.']])};
const di=(...t)=>A=>{A.cara('N');A.habla(t.map(q=>['yo',q]))},seg=(a,b,c)=>A=>di(...(st()>=8&&c?c:tiza()?b:a))(A);
const C={nombre:'Tu casa',dir:'ciudad/casa/',pre:tiza()?'tiza-':'',nav:'casa-nav.json',v:'?v=1',alto:205,vecinos:0,sinIntro:true,sinMonedas:true,interior:true,musica:'ciudad-noche',intro:[1360,765],frases:{},palomas:[],pers:[],
get piensa(){return tiza()?['Todo sale en L.','No he sido yo. Bueno, sí.','El vecino de abajo va a quejarse.']:['Veintisiete metros. Los conté.','Huele a café de ayer.','Mañana, oficina.']},
puertas:[{r:[1265,480,1810,975],x:CAM[0],y:CAM[1],f:cama},
{r:[735,415,915,890],x:905,y:880,f:A=>salir(A)},
{r:[1000,270,1190,620],x:1130,y:690,f:seg(['Desde aquí se ve un trozo de luna.','El resto lo tapa el edificio de enfrente.'],['La luna está más cerca que ayer.'],['El faro. Desde aquí nunca lo había visto.'])},
{r:[1340,330,1440,430],x:1290,y:690,f:seg(['Una corona de papel. De un cumpleaños, supongo.'],['Es la corona del sueño. Y es de papel.','¿Qué vino antes?'],['Una corona de papel. La única que no pesa.'])},
{r:[1280,430,1420,670],x:1290,y:690,f:di('Un paraguas verde. Nunca llueve cuando lo llevo.')},
{r:[1750,640,1910,890],x:1720,y:900,f:seg(['El despertador. Las seis y media, siempre.'],['Las cuatro. Otra vez.'],['Está parado. Por fin.'])},
{r:[1885,690,2050,920],x:1760,y:930,f:seg(['El traje. La corbata aprieta hasta colgada.'],['El traje. Hoy parece de otro.'])},
{r:[1835,840,2180,1080],x:1800,y:960,f:seg(['Facturas, un lápiz y un libro de ajedrez.'],['He dibujado sesenta y cuatro casillas. Diecinueve veces.'])},
{r:[1695,990,1915,1230],x:1650,y:1090,f:seg(['«Cómo llegar a jefe en 27 pisos». No lo he abierto.'],['Entre los libros hay una caracola. Yo no la puse ahí.'])},
{r:[1485,1150,1670,1330],x:1470,y:1190,f:seg(['La maleta. No recuerdo cuándo la usé.'],['La maleta tiene arena dentro.','De la ciudad no es.'],['La maleta. Pesa menos de lo que pensaba.'])},
{r:[640,860,970,1160],x:1010,y:1080,f:seg(['El café de ayer. Sirve para hoy.'],['He puesto el agua a hervir tres veces. No he tomado café.'])},
{r:[550,570,770,890],x:930,y:900,f:seg(['Cinco camisas blancas. Una por lunes.'],['Detrás del armario también he dibujado.'])}],
llega:()=>{const L=window.CIULLEGA;if(L&&L.z==='casa'){window.CIULLEGA=null;return L}},
/* polvo en la luz de la luna y la lampara que respira */
pinta(x,T){x.globalCompositeOperation='lighter';for(let k=0;k<22;k++){const u=(k*.173+T*.03*(1+k%3*.4))%1,a=1110+u*230+sin(T*.6+k)*14,b=560+u*360+(k*47)%90-40;x.fillStyle='rgba(190,215,255,'+.5*sin(u*3.14)+')';x.beginPath();x.arc(a,b,2.4,0,7);x.fill()}
 const v=.17+.03*sin(T*2.3)+.02*sin(T*11),g=x.createRadialGradient(1855,680,0,1855,680,330);g.addColorStop(0,'rgba(255,200,110,'+v*1.8+')');g.addColorStop(1,'rgba(255,180,80,0)');x.fillStyle=g;x.fillRect(1500,340,700,700);
 /* humo de la tetera */x.globalCompositeOperation='source-over';for(let k=0;k<5;k++){const u=(T*.28+k*.2)%1;x.fillStyle='rgba(225,230,240,'+.16*(1-u)+')';x.beginPath();x.arc(872+sin(T+k*2)*8*u+u*12,930-u*95,6+u*16,0,7);x.fill()}},
salir(A){salir(A)},pisaSalida(A){salir(A)},entra:guia,vuelve:guia};
const salir=A=>{window.CIULLEGA={z:'distrito',x:966,y:2166,zona:'acera_casa'};A.ocupa(true);A.S_.edif&&A.S_.edif();o.irZona('distrito',...A.PA(866,800))};
return CIUHD(C,o)};
