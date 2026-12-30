/* La playa de la isla: donde se desembarca. El motor esta en ciudad/hd.js; alturas y colisiones, en playa-nav.json (fuente: editor/s/playa/). El puzle, en marea.js.
   Lo que llevas hecho va en CIUH.d.pl: 0 recien llegado · 1 sigue las huellas · 2 la marea ganada, algo asoma en la arena · 3 tienes la corbata · 4 Salitre se ha callado: sube a la selva.
   CIUH.d.mar: niveles de la marea ganados (0 a 3). CIUH.d.si: 1 = le has dicho a Salitre lo que pone en el pedestal de la selva. */
(window.CIUZS=window.CIUZS||{}).playa={nombre:'La Playa',frases:{}};
/* un objeto de cerca, con su brillo; un toque lo guarda */
window.CIUMUESTRA=(A,src,txt)=>new Promise(r=>{const v=document.createElement('div');v.style.cssText='position:absolute;inset:0;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:radial-gradient(circle at 50% 45%,#3a2c14f2,#07060dfa 62%);opacity:0;transition:opacity .25s;cursor:pointer';v.innerHTML='<img alt="" src="'+src+'" style="height:min(46vh,340px);filter:drop-shadow(0 0 34px #ffcf6a88) drop-shadow(0 14px 12px #000a)"><p style="margin:0;padding:0 24px;text-align:center;color:#f4ead0;font:700 clamp(20px,5vw,28px)/1.25 \'Cormorant Garamond\',Georgia,serif;text-shadow:0 2px 6px #000">'+txt+'</p>';A.R.appendChild(v);v.offsetWidth;v.style.opacity=1;!A.rm&&v.firstChild.animate([{transform:'translateY(60px) rotate(-14deg) scale(.5)',opacity:0},{transform:'translateY(-8px) rotate(4deg) scale(1.06)',opacity:1,offset:.7},{transform:'none'}],{duration:620,easing:'ease-out'});A.ocupa(true);A.S_.mone&&A.S_.mone();const t=performance.now();v.onclick=()=>{if(performance.now()-t<500)return;v.onclick=null;v.style.opacity=0;setTimeout(()=>{v.remove();A.ocupa(false);r()},260)}});
window.CIUPLAYA=o=>{'use strict';const Hh=window.CIUH,d=Hh.d,pl=()=>d.pl||0,{sin,cos,max,min,PI}=Math;window.CIUMAREA&&CIUMAREA();
const PIE=[1690,800],HUE=[1420,770];let calla=null,visto=0,ocu=0;
const guia=A=>{const T=[['Habla con Salitre',null],['Sigue las huellas de la arena',HUE],['Mira qué asoma junto a la escalera',null],['Pregúntale a Salitre por la corbata',null],['Sube por la escalera, hacia la selva',[2110,405]],['',null]][min(5,pl())];A.objetivo(T[0]);A.meta(T[1]?{x:T[1][0],y:T[1][1]}:null);CIUPASOS(A,[{t:'La Selva',lado:'d',si:pl()>=4,f:()=>{if(pl()<5)Hh.pon({pl:5});pasa(A)}}])};
const curva=(x,P)=>{x.moveTo(...P[0]);for(let i=1;i<P.length-1;i++)x.quadraticCurveTo(...P[i],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);x.lineTo(...P[P.length-1])};
const marea=async A=>{if(pl()<1){A.habla([['yo','Huellas. Y van en L.'],['yo','A ver qué dice Salitre.']]);return}
 const g=d.mar||0,n=['facil','medio','dificil'][min(2,g)];if(g>=3){A.habla([['yo','La marea ya se sabe mis pasos. Y yo los suyos.']]);return}
 A.ocupa(true);const ok=await CIURETO('marea',n,{snd:A.S_,piel:A.piel()});A.ocupa(false);if(!ok)return;Hh.pon({mar:g+1,...(pl()<2?{pl:2}:{})});A.pon(...PIE,'arena');A.cara('S');A.alCaballo();
 if(g===0)A.habla([['yo','La última huella acaba aquí, al pie de la escalera.'],['yo','Y ahí asoma algo.']]);else{const n=o.moneda&&o.moneda(g===1?20:40),m=A.R.querySelector('.mon span');if(m&&n!==undefined)m.textContent=n;A.dice(g===1?'+20 monedas · queda una marea más':'+40 monedas · has domado la marea')}guia(A)};
const C={nombre:'La Playa',dir:'ciudad/playa/',nav:'playa-nav.json',v:'?v=1',alto:150,vecinos:0,sinMonedas:true,interior:true,musica:'puerto',intro:[430,330],frases:{},palomas:[],
piensa:['Aquí no hay semáforos.','La arena no hace ruido. Casi.','¿Quién encendió esa farola?','En la oficina serán las diez y cinco.'],
pers:[{id:'salitre',fondo:'isla-playa',x:628,y:1088,zona:'muelle',alto:92,aviso:()=>pl()===0||pl()===3||(d.se||0)>=3&&!d.si,frases:['Date prisa. Aquí la marea sube a golpes.','Aquí te espero. Siempre espero.']},
{id:'corbata',gato:1,x:1512,y:742,zona:'arena',alto:50,ve:()=>pl()===2,aviso:()=>pl()===2,frases:['']}],
toca(A,p){
 if(p.id==='corbata'){CIUMUESTRA(A,'ciudad/playa/corbata.webp?v=1','Una corbata. Rota por la mitad.').then(()=>{Hh.pon({pl:3});A.habla([['yo','Es como la mía. Igual que la mía.'],['yo','Alguien vino vestido de oficina. Hace mucho.']]);guia(A)});return 1}
 if(p.id!=='salitre')return;
 if(pl()===0){A.habla([[p,'Pues ya estamos. Huele igual que hace...'],['yo','¿Que hace qué?'],[p,'Que huele a isla. Eso.'],['yo','Hay huellas en la arena. En L.'],[p,'Serán de un cangrejo.'],['yo','Llevan herradura.'],[p,'Un cangrejo grande. Tú síguelas, que yo cuido la barca.']],()=>{Hh.pon({pl:1});guia(A)});return 1}
 if(pl()===3){A.habla([['yo','¿De quién es esta corbata?'],[p,'...'],[p,'Del mar. El mar trae de todo.'],['yo','Ni la has mirado.'],[p,'Sube tú. Yo tengo que vigilar la barca.']],()=>{Hh.pon({pl:4});guia(A)});return 1}
 if((d.se||0)>=3&&!d.si){A.habla([['yo','Tu hermano se llamaba Simón.'],[p,'...',3],[p,'¿Dónde has leído eso?',1],['yo','En una piedra. Decía que le esperases en la barca.'],[p,'Y eso hago.',3],[p,'Veinte años, majestad. La marea sube y baja, y yo aquí.',1]],()=>{Hh.pon({si:1})});return 1}
 if(d.si){A.habla([[p,'Si lo ves, dile que la barca sigue seca.',3]]);return 1}
 if(pl()>=4){A.habla([[p,'Esa escalera ya estaba. Digo yo. No sé. ¿Por qué me preguntas?'],[p,'Aquí te espero. Siempre espero.']]);return 1}},
puertas:[/* suelo: se puede tocar aunque ahi se pise. Mientras toca seguirlas vale toda la hilera; despues, solo el centro, para poder pasear */
{suelo:1,get r(){return pl()<2?[940,700,1600,830]:[1330,725,1510,815]},x:HUE[0],y:HUE[1],f:marea},
{r:[2080,870,2445,1105],x:2030,y:1010,f:A=>A.habla([['yo','Una barca partida. La madera lleva aquí unos veinte años.'],['yo','Veinte años. Qué casualidad.']])},
{r:[1115,520,1280,615],x:1200,y:650,f:A=>A.habla([['yo','Ceniza fría. Alguien hizo fuego aquí y esperó.']])},
{r:[2255,325,2465,445],x:2200,y:430,f:A=>A.habla([['yo','Un rey de piedra. Se cayó.'],['yo','O lo tiraron.']])},
{r:[650,770,800,890],x:880,y:800,f:A=>A.habla([['yo','Una caja vacía. Pone «Salitre Hermanos».']])},
{r:[2150,60,2480,215],x:2110,y:405,f:A=>selva(A)}],
/* encima del mapa: el agua que brilla, la espuma de la orilla, las luces y la niebla de la selva */
pinta(x,T){x.lineCap='round';
 for(let k=0;k<40;k++){const X=(k*313)%640,Y=200+(k*197)%1300,a=.5+.5*sin(T*1.1+k*2.1);if(X>420&&Y<900)continue;x.strokeStyle='rgba(170,215,230,'+.2*a+')';x.lineWidth=3;x.beginPath();x.moveTo(X+sin(T*.6+k)*12,Y);x.quadraticCurveTo(X+24,Y-6,X+50+sin(T*.6+k)*12,Y);x.stroke()}
 for(let k=0;k<18;k++){const X=760+(k*271)%1150,Y=1260+(k*67)%240,a=.5+.5*sin(T*1.3+k*1.7);if(Y<1180+(X-1000)*.22)continue;x.strokeStyle='rgba(170,215,230,'+.2*a+')';x.lineWidth=3;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+26,Y-6,X+56,Y);x.stroke()}
 /* la lengua de agua que entra y sale por la orilla */
 const O=[[960,1050],[1060,1062],[1150,1120],[1290,1148],[1420,1156],[1520,1180],[1600,1230],[1660,1290],[1790,1330],[1880,1352]],q=.5+.5*sin(T*.8),dx=-14*q+4,dy=-24*q+8;x.strokeStyle='rgba(225,242,246,'+(.14+.36*q)+')';x.lineWidth=7;x.lineJoin='round';x.beginPath();curva(x,O.map(([a,b],i)=>[a+dx+sin(T+i)*7,b+dy+sin(T*1.4+i*1.3)*7]));x.stroke();x.strokeStyle='rgba(225,242,246,'+(.12+.2*q)+')';x.lineWidth=3;x.beginPath();curva(x,O.map(([a,b],i)=>[a+dx*2-6,b+dy*1.9+sin(T*1.1+i)*9]));x.stroke();
 x.globalCompositeOperation='lighter';for(const[a,b,r,c,f]of[[875,762,230,'255,190,90',1],[1852,150,260,'255,205,110',2.3],[140,112,150,'255,190,110',.6]]){const v=.16+.05*sin(T*7*f)+.03*sin(T*13+f),g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,'rgba('+c+','+v*2+')');g.addColorStop(.4,'rgba('+c+','+v*.5+')');g.addColorStop(1,'rgba('+c+',0)');x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)}
 /* luciernagas en la selva */for(let k=0;k<14;k++){const a=2050+(k*97)%560+sin(T*.5+k)*30,b=60+(k*53)%330+cos(T*.7+k*2)*22,v=max(0,sin(T*1.7+k*1.9));if(v<.05)continue;const g=x.createRadialGradient(a,b,0,a,b,13);g.addColorStop(0,'rgba(210,255,130,'+v*.9+')');g.addColorStop(1,'rgba(180,255,110,0)');x.fillStyle=g;x.fillRect(a-13,b-13,26,26)}
 x.globalCompositeOperation='source-over';if(pl()>=2)return;for(let k=0;k<1;k++){const v=.18+.1*sin(T*2.4),g=x.createRadialGradient(...HUE,0,...HUE,260);if(pl()===1){g.addColorStop(0,'rgba(255,214,110,'+v+')');g.addColorStop(1,'rgba(255,200,90,0)');x.save();x.translate(0,HUE[1]*.6);x.scale(1,.4);x.fillStyle=g;x.fillRect(HUE[0]-260,HUE[1]-260,520,520);x.restore()}}},
cada(A){if(!visto&&A.zona()==='selva'&&A.K.x>2070&&!A.K.ruta.length){visto=1;selva(A)}},
salir(A){A.ocupa(true);o.irZona('isla',...A.PA(A.K.x,A.K.y-60))},pisaSalida(A){C.salir(A)},
llega(){const L=window.CIULLEGA;if(L&&L.z==='playa'){window.CIULLEGA=null;visto=1;return L}},
fin(){calla&&calla();calla=null},
entra(A){calla=window.CIUOLAS&&CIUOLAS(A.S_,.13);guia(A)},vuelve(A){if(!calla)calla=window.CIUOLAS&&CIUOLAS(A.S_,.13);guia(A)}};
const selva=A=>{if(ocu)return;ocu=1;setTimeout(()=>ocu=0,1500);A.meta(null);A.objetivo('');if(pl()<4)A.habla([['yo','Está muy oscuro. Antes quiero saber de quién eran las huellas.']],()=>guia(A));else if(pl()>=5)pasa(A);else{const m=A.R.querySelector('.mon');if(m)m.style.opacity=0;/* el contador tapaba el bocadillo */A.habla([['yo','Ahí dentro hay estatuas. Muchas.'],['yo','Y todas llevan corona.']],()=>{if(m)m.style.opacity=1;if(pl()<5)Hh.pon({pl:5});guia(A);pasa(A)})}};
const pasa=A=>{A.ocupa(true);A.S_.edif&&A.S_.edif();CIUPASA('playa','selva')};
return CIUHD(C,o)};
