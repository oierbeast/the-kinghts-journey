/* La Selva de los Reyes Caidos. El motor esta en ciudad/hd.js; alturas y colisiones, en selva-nav.json (fuente: editor/s/selva/). El puzle, en reyes.js.
   Lo que llevas hecho va en CIUH.d.se: 0 recien llegado · 1 el Rey Potro te ha contado lo de las estatuas · 2 los reyes han caido · 3 has leido el pedestal vacio · 4 tienes su vela · 5 has visto las luces del pueblo.
   CIUH.d.rk: niveles de los reyes ganados (0 a 3). CIUH.d.velas: velas para el altar (0 a 4). */
(window.CIUZS=window.CIUZS||{}).selva={nombre:'La Selva de los Reyes Caídos',frases:{}};
/* la selva de noche: grillos, un buho lejano y el aire. Devuelve la funcion que lo para */
window.CIUGRILLOS=(S,vol=.1)=>{let vivo=1,sal=null,iv=0;S&&S.voz&&S.voz((ac,out)=>{if(!ac)return;sal=ac.createGain();sal.gain.value=0;sal.gain.linearRampToValueAtTime(vol,ac.currentTime+2);sal.connect(out);
 const n=ac.sampleRate*4,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.03*(Math.random()*2-1))/1.02;d[i]=l*3*Math.min(1,i/9000,(n-i)/9000)}const r=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();r.buffer=b;r.loop=true;f.type='lowpass';f.frequency.value=420;g.gain.value=.7;r.connect(f).connect(g).connect(sal);r.start();sal.r=r;
 const pi=(fr,t,du,v,ty='sine')=>{const o=ac.createOscillator(),e=ac.createGain();o.type=ty;o.frequency.value=fr;e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(v,t+du*.3);e.gain.exponentialRampToValueAtTime(.0006,t+du);o.connect(e).connect(sal);o.start(t);o.stop(t+du+.02);o.onended=()=>e.disconnect()};
 iv=setInterval(()=>{if(!vivo||document.hidden)return;const t=ac.currentTime+.05,a=Math.random();if(a<.75){const q=4100+Math.floor(Math.random()*3)*330;for(let k=0;k<3;k++)pi(q,t+k*.075,.05,.16)}else if(a<.8){pi(392,t,.34,.5);pi(349,t+.5,.7,.5)}},640)});
 return()=>{vivo=0;clearInterval(iv);if(sal)try{const ac=sal.context;sal.gain.cancelScheduledValues(ac.currentTime);sal.gain.setTargetAtTime(0,ac.currentTime,.2);const s=sal;setTimeout(()=>{try{s.r.stop();s.disconnect()}catch(_){}},1200)}catch(_){}}};
window.CIUSELVA=o=>{'use strict';const Hh=window.CIUH,d=Hh.d,se=()=>d.se||0,{sin,cos,max,min,abs,PI}=Math;window.CIUREYES&&CIUREYES();
const TAB=[1217,905],ARCO=[1700,640],PEANA=[1648,1312],LUCES=[2037,389];let calla=null,ocu=0,visto=se()>=5;
const guia=A=>{const T=[['Busca quién anda detrás de la farola',[735,1054]],['Cruza las losas sin que te cojan',TAB],['Mira el pedestal vacío',PEANA],['Habla con el Rey Potro',[1610,1235]],['Pasa el arco, hacia las luces',LUCES],['',null]][min(5,se())];A.objetivo(T[0]);A.meta(T[1]?{x:T[1][0],y:T[1][1]}:null);CIUPASOS(A,[{t:'La Playa',lado:'i',si:1,f:()=>playa(A)}])};
const playa=A=>{A.ocupa(true);CIUPASA('selva','playa',{x:2110,y:405,zona:'selva'})};
/* el pedestal de cerca: unas letras rayadas a mano en la piedra */
const lee=A=>new Promise(r=>{const v=document.createElement('div');v.style.cssText='position:absolute;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%,#26302cf2,#05080afa 66%);opacity:0;transition:opacity .25s;cursor:pointer';
 v.innerHTML='<div style="width:min(82vw,460px);padding:clamp(28px,8vw,46px) clamp(22px,6vw,40px);border-radius:26px 34px 22px 30px;background:linear-gradient(160deg,#b9b8ac,#86877e 60%,#6c6e68);border:3px solid #1a1d1c;box-shadow:0 22px 50px #000c,inset 0 3px 0 #dddccf,inset 0 -8px 14px #3a3d3a88;text-align:center;color:#33352f;text-shadow:0 1px 0 #d8d7c9;font:700 clamp(25px,7vw,38px)/1.22 \'Cormorant Garamond\',Georgia,serif;transform:rotate(-1.2deg)">Salitre:<br>espérame en la barca.<br>Vuelvo rey.<p style="margin:16px 0 0;text-align:right;font-size:.8em;font-style:italic">Simón</p></div>';
 A.R.appendChild(v);v.offsetWidth;v.style.opacity=1;A.ocupa(true);const t=performance.now();v.onclick=()=>{if(performance.now()-t<600)return;v.onclick=null;v.style.opacity=0;setTimeout(()=>{v.remove();A.ocupa(false);r()},260)}});
const reyes=async A=>{if(se()<1){A.habla([['yo','Una de esas estatuas se ha movido.'],['yo','Y detrás de la farola hay alguien.']]);return}
 const g=d.rk||0,n=['facil','medio','dificil'][min(2,g)];if(g>=3){A.habla([['yo','Ya no queda ninguno en pie.']]);return}
 A.ocupa(true);const ok=await CIURETO('reyes',n,{snd:A.S_,piel:A.piel()});A.ocupa(false);if(!ok)return;Hh.pon({rk:g+1,...(se()<2?{se:2}:{})});A.pon(...(g?TAB:ARCO),'claro');A.cara('S');A.alCaballo();
 if(g===0){const p={id:'potro'};A.habla([[p,'¡Se han caído! ¡Los reyes se han caído!',2],['yo','Pesaban demasiado para ir detrás de nadie.'],[p,'Ven, ven. Te enseño una cosa. Es un secreto.',4]],()=>guia(A))}
 else{const n=o.moneda&&o.moneda(g===1?20:40),m=A.R.querySelector('.mon span');if(m&&n!==undefined)m.textContent=n;A.dice(g===1?'+20 monedas · quedan unos reyes más':'+40 monedas · ni un rey en pie')}guia(A)};
const peana=A=>{if(se()<2){A.habla([['yo','Un pedestal sin estatua.']]);return}lee(A).then(()=>{if(se()>2){A.habla([['yo','«Vuelvo rey». Y no volvió.']]);return}Hh.pon({se:3});A.habla([['yo','«Salitre Hermanos». Eran dos.'],['yo','Y uno sigue esperando en la barca.']],()=>guia(A))})};
const pueblo=A=>{if(ocu)return;ocu=1;visto=true;setTimeout(()=>ocu=0,1500);A.meta(null);A.objetivo('');const m=A.R.querySelector('.mon');if(m)m.style.opacity=0;/* el contador taparia el bocadillo */A.habla([['yo','Hay luces. Es un pueblo entero.'],['yo','Y todos gritan «¡viva yo!».']],()=>{if(m)m.style.opacity=1;if(se()<5)Hh.pon({se:5});guia(A);A.dice('El Pueblo de los Mil Reyes · próximamente')})};
const FR=['Yo soy el rey más alto de la selva. Con corona.','De mayor quiero ser rey. Otra vez.'];
const C={nombre:'La Selva',dir:'ciudad/selva/',nav:'selva-nav.json',v:'?v=1',alto:150,vecinos:0,sinMonedas:true,interior:true,musica:'puerto',intro:[1217,820],frases:{},palomas:[],
piensa:['Aquí el lunes no llega.','¿Esa estatua estaba ahí?','Huele a musgo y a corona vieja.','Alguien enciende las farolas. ¿Quién?'],
pers:[{id:'potro',x:735,y:1040,zona:'claro',alto:104,ve:()=>se()<2,aviso:()=>se()===0,frases:FR},
{id:'potro',x:1560,y:1235,zona:'claro',alto:104,ve:()=>se()===2||se()===3,aviso:()=>se()===3,frases:FR}],
toca(A,p){if(p.id!=='potro')return;
 if(se()===0){A.habla([[p,'¡Alto! Soy el rey de esta selva.',1],['yo','¿Tú?'],[p,'Bueno. De este trozo. Hasta la farola.',4],['yo','¿Y esas estatuas?'],[p,'Eran reyes de verdad. Vinieron a por la corona.',4],[p,'Se mueven cuando saltas. Por eso no puedo volver a casa.',3],['yo','¿Dónde está tu casa?'],[p,'Pasando el arco. Pero las losas se hunden, y ellos vienen detrás.',3],['yo','Se hunden. Eso me vale.']],()=>{Hh.pon({se:1});guia(A)});return 1}
 if(se()===1){A.habla([[p,'La losa que dejas se hunde. ¡No vuelvas atrás!',3],[p,'Y ellos van derechos a ti. No miran dónde pisan.',4]]);return 1}
 if(se()===2){A.habla([[p,'Todos tienen estatua. Este sitio, no.',4],[p,'Está limpio. Como si esperase a alguien.',3]]);return 1}
 if(se()===3){A.habla([[p,'¿Tú también vas al templo? Todos van.',1],['yo','Voy a buscar a uno que tarda.'],[p,'Toma. Es mi vela. De noche la tengo siempre encendida.',4],['yo','Entonces quédatela.'],[p,'En el templo está más oscuro. Y yo ya sé el camino.',2]],()=>{CIUMUESTRA(A,'ciudad/selva/vela.webp?v=1','La vela del Rey Potro · 1 de 4').then(()=>{Hh.pon({se:4,velas:max(1,d.velas||0)});guia(A);A.habla([['yo','Pesa poco. Para ser de un rey.']])})});return 1}},
puertas:[
/* suelo: se puede tocar aunque ahi se pise. Hasta que caen los reyes vale todo el tablero; despues, solo el centro */
{suelo:1,get r(){return se()<2?[792,622,1882,1160]:[1090,800,1330,960]},x:TAB[0],y:TAB[1],f:reyes},
{suelo:1,get r(){return se()<4?[1660,300,2130,618]:[1880,280,2160,470]},get x(){return se()<4?ARCO[0]:LUCES[0]},get y(){return se()<4?ARCO[1]:LUCES[1]},f:A=>{if(se()<2)A.habla([['yo','El arco está cerrado. Y me están mirando.']]);else if(se()<4)A.habla([['yo','Antes quiero ver qué me enseña el potrillo.']]);else pueblo(A)}},
{suelo:1,r:[1675,1235,1880,1390],x:PEANA[0],y:PEANA[1],f:peana},
{r:[485,460,1075,730],x:905,y:660,f:A=>A.habla([['yo','El más grande de todos. Y se cayó igual.'],['yo','La corona sigue puesta. Ni de piedra la sueltan.']])},
{r:[1870,900,2050,1260],x:1838,y:1180,f:A=>A.habla([['yo','«Rey número 214».'],['yo','Hay cola para mandar.']])},
{r:[2050,690,2330,1140],x:2010,y:960,f:A=>A.habla([['yo','«Rey número 215». «Rey número 216».'],['yo','Tienen la cara gastada. De mirar al arco.']])},
{r:[560,810,690,1000],x:690,y:1100,f:A=>A.habla([['yo','La misma farola que en la playa.'],['yo','Alguien las enciende cada noche. Para que alguien vuelva.']])}],
/* encima del mapa: rayos de luna, la farola, las luces del pueblo, ojos entre los arboles, luciernagas y niebla baja */
pinta(x,T){x.globalCompositeOperation='lighter';
 for(let k=0;k<4;k++){const a=800+k*170,v=.05+.03*sin(T*.5+k*1.7),g=x.createLinearGradient(a,40,a+190,560);g.addColorStop(0,'rgba(150,215,230,'+v+')');g.addColorStop(1,'rgba(150,215,230,0)');x.fillStyle=g;x.beginPath();x.moveTo(a,30);x.lineTo(a+60,30);x.lineTo(a+290,580);x.lineTo(a+150,580);x.closePath();x.fill()}
 {const v=.17+.04*sin(T*7)+.03*sin(T*13),g=x.createRadialGradient(650,950,0,650,950,290);g.addColorStop(0,'rgba(255,190,90,'+v*2+')');g.addColorStop(.4,'rgba(255,190,90,'+v*.5+')');g.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g;x.fillRect(360,660,580,580)}
 for(let k=0;k<9;k++){const a=1790+k*27,b=150+((k*37)%46),v=max(0,.5+.5*sin(T*(1.2+k%3*.4)+k*2)),g=x.createRadialGradient(a,b,0,a,b,13);g.addColorStop(0,'rgba(255,200,110,'+.55*v+')');g.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g;x.fillRect(a-13,b-13,26,26)}
 if(se()<2)for(const[a,b,f]of[[620,330,0],[1210,360,2.1],[1530,300,4],[2420,560,1.2],[90,700,3.1]]){const c=(T*.31+f)%5;if(c>2.3)continue;const v=min(1,c*3,(2.3-c)*3)*(c%1.1<.08?0:1);for(const e of[-13,13]){const g=x.createRadialGradient(a+e,b,0,a+e,b,17);g.addColorStop(0,'rgba(150,235,255,'+.95*v+')');g.addColorStop(.3,'rgba(80,190,255,'+.4*v+')');g.addColorStop(1,'rgba(60,160,255,0)');x.fillStyle=g;x.fillRect(a+e-17,b-17,34,34)}}
 for(let k=0;k<30;k++){const a=(k*353)%2688+sin(T*.5+k)*36,b=240+(k*197)%1150+cos(T*.7+k*2)*26,v=max(0,sin(T*1.5+k*1.9));if(v<.05)continue;const g=x.createRadialGradient(a,b,0,a,b,14);g.addColorStop(0,'rgba(210,255,130,'+v*.9+')');g.addColorStop(1,'rgba(180,255,110,0)');x.fillStyle=g;x.fillRect(a-14,b-14,28,28)}
 x.globalCompositeOperation='source-over';for(let k=0;k<7;k++){const a=((k*460+T*(9+k%3*4))%3300)-300,b=[470,1240,380,1050,1400,620,1180][k],r=250+k%3*60;x.save();x.translate(a,b);x.scale(1,.3);const g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(170,205,215,.11)');g.addColorStop(1,'rgba(170,205,215,0)');x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);x.restore()}
 if(se()===1){const v=.17+.1*sin(T*2.4);x.save();x.translate(1320,890);x.scale(1,.5);const g=x.createRadialGradient(0,0,0,0,0,420);g.addColorStop(0,'rgba(120,215,255,'+v+')');g.addColorStop(1,'rgba(90,180,255,0)');x.fillStyle=g;x.fillRect(-420,-420,840,840);x.restore()}},
cada(A){if(!visto&&se()>=4&&A.zona()==='camino'&&A.K.x>1960&&!A.K.ruta.length){visto=true;pueblo(A)}},
llega(){const L=window.CIULLEGA;if(L&&L.z==='selva'){window.CIULLEGA=null;return L}},
salir(A){A.ocupa(true);window.CIUDE='selva';o.irZona('isla',...A.PA(A.K.x,A.K.y-60))},
pisaSalida(A){playa(A)},
fin(){calla&&calla();calla=null},
entra(A){calla=CIUGRILLOS(A.S_);guia(A)},vuelve(A){if(!calla)calla=CIUGRILLOS(A.S_);guia(A)}};
return CIUHD(C,o)};
