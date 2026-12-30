/* La Oficina: el vestibulo y el piso 27. No salen en el selector: se entra por la puerta giratoria del Distrito y se sale al mismo sitio.
   El motor esta en ciudad/hd.js; alturas y colisiones, en los -nav.json (los generan editor/s/oficina-entrada y editor/s/oficina-piso).
   window.CIULLEGA={z,x,y,zona} dice donde aparece el caballo al llegar a otro mapa; si no hay, el inicio del json. */
window.CIUOFI=(()=>{'use strict';
(window.CIUZS=window.CIUZS||{}).ofent={nombre:'La Oficina',frases:{}};window.CIUZS.ofpiso={nombre:'Piso 27',frases:{}};window.CIUZS.atico={nombre:'El ático',frases:{}};
const FRASES=['Otro formulario.','Es lunes.','Copia, sella, archiva.','El 27-B va por triplicado.','¿Ya son las cinco? No.','Shh. El jefe.','Sello. Siguiente.','Hoy no he visto el sol.','Yo también soñé algo una vez. Se me pasó.','Me quedan treinta y dos años.'];
/* esquina delantera de las 16 mesas (como en datos.py): cada oficinista va en (x-12, y-52) */
const MESAS=[[1030,885],[1180,803],[1333,725],[1485,650],[1170,965],[1322,882],[1475,802],[1627,725],[1306,1038],[1460,955],[1610,875],[1765,798],[1437,1105],[1593,1028],[1748,952],[1903,873]];
const llega=z=>()=>{const L=window.CIULLEGA;if(L&&L.z===z){window.CIULLEGA=null;return L}};
const CENTRO=o=>[innerWidth/2,innerHeight/2];
const irA=(o,A,z,L)=>{window.CIULLEGA=L?{z,...L}:null;A.ocupa(true);o.irZona(z,...CENTRO())};
const bajarACalle=(o,A)=>{const d=window.CIUPUERTA_OFI;irA(o,A,'distrito',d)};
/* el panel del ascensor: estan todos los pisos; se encienden la Entrada, el 27 y, desde el paso 4 de la historia, el atico (30) */
function ascensor(o,A,aqui){if(A.R.querySelector('.asc'))return;A.ocupa(true);
 const v=document.createElement('div');v.className='asc';v.style.cssText='position:absolute;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;background:#04030ecc;font:800 15px Nunito,system-ui,sans-serif';
 const c=document.createElement('div');c.style.cssText='background:linear-gradient(#3a2e1d,#221a10);border:2px solid #c9a45a;border-radius:18px;padding:14px;box-shadow:0 18px 50px #000a;max-height:92%;overflow:auto';
 c.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;color:#f0dfb4;margin-bottom:10px"><b>ASCENSOR</b><button class="x" aria-label="Cerrar" style="width:44px;height:44px;padding:0;text-align:center;border:0;border-radius:12px;background:#0006;color:#f0dfb4;font:900 20px Nunito,system-ui,sans-serif;cursor:pointer">✕</button></div><div class="g" style="display:grid;grid-template-columns:repeat(5,48px);gap:7px"></div><div class="m" style="color:#ff9d8a;text-align:center;min-height:22px;margin-top:9px"></div>';
 const g=c.querySelector('.g'),m=c.querySelector('.m'),cierra=()=>{v.remove();A.ocupa(false)};
 for(const p of[...Array(30).keys()].map(k=>30-k).concat('E')){const H_=window.CIUH,at=p===30&&H_.on(o)&&H_.st>=4,si=p===27||p==='E'||at,b=document.createElement('button');b.textContent=p;b.dataset.p=p;b.setAttribute('aria-label',p==='E'?'Entrada':at?'Ático':'Piso '+p);if(p==='E')b.style.gridColumn='1 / -1';
  b.style.cssText+=';height:44px;padding:0;text-align:center;border-radius:50px;cursor:pointer;font:900 15px Nunito,system-ui,sans-serif;border:2px solid '+(si?'#ffe08a':'#6b5c40')+';background:'+(si?'radial-gradient(#ffe9a8,#e0a530)':'#2b2216')+';color:'+(si?'#3a2606':'#7c6c4e')+(si?';box-shadow:0 0 12px #ffcf5c99':'');if(p==='E')b.textContent='ENTRADA';
  b.onclick=()=>{if(!si){A.S_.no&&A.S_.no();m.textContent='Sin autorización';return}const d=p===27?'ofpiso':p===30?'atico':'ofent';if(d===aqui){m.textContent='Ya estás aquí';return}A.S_.edif&&A.S_.edif();v.remove();irA(o,A,d,d==='ofent'?{x:735,y:760,zona:'rellano'}:null)};g.appendChild(b)}
 c.querySelector('.x').onclick=cierra;v.onclick=e=>{if(e.target===v)cierra()};v.appendChild(c);A.R.appendChild(v)}
/* la ciudad desde la ventana: de dia, o de noche desde el paso 4; la camara barre hacia la Estatua y el faro */
function vistas(o,A,noche){if(A.R.querySelector('.vis'))return;A.ocupa(true);
 const v=document.createElement('div');v.className='vis';v.style.cssText='position:absolute;inset:0;z-index:25;overflow:hidden;background:#04030e;opacity:0;transition:opacity .5s;cursor:pointer';
 const i=new Image();i.alt='La ciudad desde la ventana';i.style.cssText='position:absolute;left:0;top:0;transform-origin:0 0;max-width:none';v.appendChild(i);A.R.appendChild(v);
 i.onload=()=>{const W=v.clientWidth,H=v.clientHeight,w=i.naturalWidth,h=i.naturalHeight,s0=Math.max(W/w,H/h);i.style.width=w+'px';
  const enc=(fx,fy,z)=>{const s=s0*z,x=Math.min(0,Math.max(W-w*s,W/2-fx*w*s)),y=Math.min(0,Math.max(H-h*s,H/2-fy*h*s));return'translate('+x+'px,'+y+'px) scale('+s+')'};
  const de=enc(.68,.62,1.12),a=enc(.435,.23,W<H?1.05:1.6);i.style.transform=a;if(!A.rm&&i.animate)i.animate([{transform:de},{transform:a}],{duration:11000,easing:'ease-in-out'});v.style.opacity=1};
 i.src='ciudad/oficina/vistas-'+(noche?'noche':'dia')+'.jpg?v=1';
 v.onclick=()=>{v.style.opacity=0;setTimeout(()=>{v.remove();A.ocupa(false)},480)}}
return{MESAS,FRASES,llega,irA,ascensor,vistas,bajarACalle}})();

window.CIUOFENT=o=>{'use strict';const F=window.CIUOFI,Hh=window.CIUH,on=Hh.on(o),st=()=>on?Hh.st:-1;
const guia=A=>{const s=st();A.objetivo(s===1?'Sube al piso 27':s===4?'Sube al ático':s===2||s===3||s>=5&&s<8?'Sal a la calle':'');A.meta(s===1||s===4?{x:735,y:590}:s===2||s===3||s===5?{x:1915,y:600}:null)};
const asc=A=>F.ascensor(o,A,'ofent');
const C={nombre:'La Oficina',dir:'ciudad/oficina-entrada/',nav:'oficina-entrada-nav.json',v:'?v=1',alto:165,vecinos:0,sinIntro:true,sinMonedas:true,interior:true,musica:'oficina',intro:[1360,765],frases:{},
palomas:[],pers:[],piensa:['Todos los días la misma puerta.','Huele a fregona.','Llego tarde.'],
llega:F.llega('ofent'),salir:A=>F.bajarACalle(o,A),
puertas:[{r:[640,470,790,752],x:735,y:760,f:asc},{r:[855,385,975,660],x:930,y:665,f:asc},
{r:[1820,520,2060,800],x:1945,y:842,f:()=>{}},
{r:[1625,760,1935,935],x:1870,y:1000,f:A=>A.habla([['yo','El mostrador está vacío. Aun así, enseño la tarjeta.']])}],
entra:guia,vuelve:guia};
return CIUHD(C,o)};

window.CIUOFPISO=o=>{'use strict';const F=window.CIUOFI,Hh=window.CIUH,on=Hh.on(o),st=()=>on?Hh.st:-1;
const guia=A=>{const s=st();A.objetivo(s===1?'Siéntate en tu mesa':s===4?'Coge el ascensor hasta el ático':s===2?'El cine está en El Centro. Coge el ascensor':'');A.meta(s===1?{x:2095,y:800}:s===2||s===4?{x:985,y:480}:null)};
const asc=A=>F.ascensor(o,A,'ofpiso');
const mesa=async A=>{A.cara('S');const s=st();if(s!==1){A.habla([['yo',s>1?'No pienso volver a rellenar un formulario.':'Mi mesa. Exactamente como la dejé. Por desgracia.']]);return}
 A.ocupa(true);A.objetivo('');if(!await Hh.reto('sello',A.S_)){A.ocupa(false);guia(A);return}
 await CIUESCENA('oficina',{snd:A.S_,hecho:1});A.pon(2130,845,'piso');A.alCaballo();Hh.pon({st:2});await CIUTROZOS.ver({n:1,texto:'El 27-B está impreso en papel reciclado. Por detrás hay un trozo de mapa: dibuja un cine.'});A.ocupa(false);A.habla([['yo','Seis casillas. Seis eles. Yo no quería dibujar eso.']]);guia(A)};
let tic=0,charla=2;
const C={nombre:'Piso 27',dir:'ciudad/oficina-piso/',nav:'oficina-piso-nav.json',v:'?v=1',alto:165,vecinos:0,sinIntro:true,sinMonedas:true,interior:true,musica:'oficina',intro:[1360,765],frases:{},
palomas:[],piensa:['El reloj no avanza.','Aquí todos respiran a la vez.','¿Cuántos lunes van?'],
pers:F.MESAS.map(([x,y],i)=>({id:'of'+i,im:'oficinista',x:x-12,y:y-52,zona:'piso',alto:80,ritmo:1,frases:[F.FRASES[i%F.FRASES.length],F.FRASES[(i+4)%F.FRASES.length]]})),
llega:F.llega('ofpiso'),salir:A=>F.irA(o,A,'ofent',{x:735,y:760,zona:'rellano'}),pisaSalida:asc,
cada(A,dt){tic+=dt;if(tic>=1){tic-=1;A.S_.tic&&A.S_.tic()}
 charla-=dt;if(charla<0){charla=3.5;const L=A.PERS.filter(p=>!(p.gt>0));const p=L[Math.random()*L.length|0];p&&A.di(p,p.frases[0],2.2)}},
puertas:[{r:[2000,805,2200,985],x:2130,y:845,f:mesa},
{r:[2060,410,2295,800],x:2130,y:845,f:A=>{A.cara('S');F.vistas(o,A,st()>=4)}},
{r:[930,450,1045,690],x:1002,y:718,f:asc},{r:[770,530,885,720],x:1002,y:718,f:asc},
{r:[800,840,898,1045],x:905,y:1040,f:A=>A.habla([['yo','El despacho del jefe. Está reunido desde 1998.']])},
{r:[1095,1130,1320,1350],x:1230,y:1175,f:A=>A.habla([['yo','Café de máquina. Sabe a lunes.']])},
{r:[1215,258,1330,365],x:1290,y:700,f:A=>A.habla([['yo','Las diez y cinco. Juraría que ayer también.']])}],
entra:guia,vuelve:guia};
return CIUHD(C,o)};

/* El atico del Hermano: se sube desde el ascensor a partir del paso 4. Mapa en ciudad/atico/ */
window.CIUATICO=o=>{'use strict';const F=window.CIUOFI,Hh=window.CIUH,on=Hh.on(o),st=()=>on?Hh.st:-1;
const guia=A=>{const s=st();A.objetivo(s===4?'Habla con tu hermano':s===5?'Vuelve a casa':'');A.meta(s===4?{x:1880,y:600}:s===5?{x:972,y:600}:null)};
const asc=A=>F.ascensor(o,A,'atico');
const reto=async(A,p)=>{A.ocupa(true);const g=await Hh.reto('espejo',A.S_);if(g){Hh.pon({st:5});await CIUTROZOS.ver({n:4,texto:'El trozo del cuadro. Dibuja un faro.'})}A.ocupa(false);guia(A)};
const C={nombre:'El ático',dir:'ciudad/atico/',nav:'atico-nav.json',v:'?v=1',alto:165,vecinos:0,sinIntro:true,sinMonedas:true,interior:true,musica:'oficina',intro:[1344,756],frases:{},
palomas:[],piensa:['Desde aquí todo parece pequeño.','Huele a cuero y a despacho.'],
pers:[{id:'hermano',x:1880,y:775,zona:'tarima',alto:100,aviso:()=>st()===4,frases:['Aquí ya eres alguien.','Mi puerta sigue abierta. La de arriba, la del ascensor.']}],
salir:A=>F.irA(o,A,'ofent',{x:735,y:760,zona:'rellano'}),pisaSalida:asc,
toca(A,p){if(st()!==4)return;A.habla([[p,'Me ha llamado el Primo. Está preocupado.'],['yo','Vi un desierto. Y una luna. Y gané a un rey.'],[p,'Nunca saliste de la ciudad. Yo te habría visto.'],['yo','¿Y ese trozo de mapa enmarcado?'],[p,'Yo también soñé con irme.'],[p,'Yo también lo encontré. Yo no fui.'],[p,'Llega a tu sitio a la vez que yo al mío, y es tuyo.']],()=>reto(A,p));return 1},
puertas:[{r:[915,445,1030,700],x:972,y:728,f:asc},
{r:[1165,250,1365,500],x:1250,y:600,f:A=>A.habla([['yo',st()>4?'El marco. Ahora sé lo que guardaba.':'Un trozo de mapa, enmarcado. Como un diploma.']])},
{r:[2030,740,2160,940],x:2000,y:930,f:A=>{F.vistas(o,A,true)}},
{r:[1150,840,1610,1080],x:1190,y:1010,f:A=>A.habla([['yo','Una partida a medias. No la ha tocado en años.']])}],
entra:guia,vuelve:guia};
return CIUHD(C,o)};
