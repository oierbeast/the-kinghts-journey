/* El nivel secreto de la Ciudad: se baja por una alcantarilla de la Pelicula. Primero, encender las baldosas esquivando ratas; despues, la calle.
   Se carga aparte. CIUDAD({raiz,ac,out,snd,mus,piel,nueva,calle,paso,gana,sale}). calle:1 = empezar ya en la calle */
window.CIUDAD=function(o){
'use strict';const T3=THREE,R_=o.raiz;R_.classList.add('ciu');R_.innerHTML='<canvas class="L-c"></canvas><div class="S-hud"></div><div class="S-txt"></div><button class="L-atr" aria-label="Volver al mapa">‹</button><button class="L-ret">Reintentar</button><div class="L-neg"></div><div class="L-iris"></div><div class="L-sal">saltar</div><div class="L-pre"><small></small><b>El Primo</b><button class="L-seg">Continuar</button></div>';
const $=q=>R_.querySelector(q),{sin,cos,PI,abs,floor,min,max,hypot,round,random:rnd}=Math,QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,su=t=>t*t*(3-2*t);$('.L-pre small').textContent=o.nueva?'Skin nueva':'El Primo llega a tiempo';
/* modo forma (ciudad/formas.js): completar una figura con coches cruzando. FM = la figura; BAL = sus casillas */
const FM=o.forma||null,BAL=[],BA=(c,f)=>BAL.find(b=>b.c===c&&b.f===f);
/* ---------- numeros faciles de tocar ---------- */
const AJ={
 // alcantarilla: ratas a la vez, segundos entre una y otra, lo que tardan en salir desde que asoman y a que velocidad corren
 ratas:{aLaVez:[2,3,4],calma:[1.0,.62,.4],aviso:.8,vel:5.4,atino:.65},luz:2.7,
 // calle
 vidas:3,papeles:8,alaVez:2,
 coches:{aLaVez:[2,3,4],calma:[.7,.42,.28],atino:.6},
 tipos:{taxi:{ancho:1.15,vel:8,aviso:.85},moto:{ancho:.75,vel:11,aviso:.75},deportivo:{ancho:1.2,vel:13.5,aviso:.8},bus:{ancho:1.55,vel:7.5,aviso:.95}}};
/* ---------- sonido ---------- */
const NOCH='#27336b';
const SO=(()=>{const A=o.ac||null;let M,B=null,iv=0,modo=0,paso=0,sig=0;if(A){M=A.createGain();M.gain.value=o.snd?.85:0;M.connect(o.out||A.destination);B=A.createGain();B.gain.value=o.mus?1:0;B.connect(M)}
 const T=(f,d,v,q={})=>{if(!A)return;const n=(q.en||A.currentTime)+(q.r||0),s=A.createOscillator(),g=A.createGain();s.type=q.t||'sine';s.frequency.setValueAtTime(f,n);if(q.a)s.frequency.exponentialRampToValueAtTime(q.a,n+d*(q.p||1));if(q.vi){const l=A.createOscillator(),k=A.createGain();l.frequency.value=q.vi;k.gain.value=f*(q.vk||.02);l.connect(k);k.connect(s.frequency);l.start(n);l.stop(n+d)}g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+(q.at||.006));g.gain.exponentialRampToValueAtTime(.0001,n+d);let z=s;if(q.lp){const l=A.createBiquadFilter();l.type='lowpass';l.frequency.value=q.lp;s.connect(l);z=l}z.connect(g);g.connect(q.b||M);s.start(n);s.stop(n+d+.03)};
 let RU=null;const ru=()=>{if(RU)return RU;RU=A.createBuffer(1,A.sampleRate,A.sampleRate);const x=RU.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=rnd()*2-1;return RU};
 const N=(d,v,f,q=1,r=0,a,ty,en,b)=>{if(!A)return;const n=(en||A.currentTime)+r,s=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain();s.buffer=ru();s.loop=true;l.type=ty||'bandpass';l.frequency.setValueAtTime(f,n);if(a)l.frequency.exponentialRampToValueAtTime(a,n+d);l.Q.value=q;g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+min(.05,d*.2));g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(l);l.connect(g);g.connect(b||M);s.start(n,rnd()*.5);s.stop(n+d+.02)};
 // la musica se toca aqui mismo, sin archivos: de puntillas abajo, jazz de ciudad arriba
 const nt=k=>55*Math.pow(2,k/12),ABA=[0,-99,3,-99,7,-99,6,3, 0,-99,3,-99,8,-99,7,-99, 0,-99,3,-99,7,-99,6,3, -4,-99,-2,-99,-1,-99,0,-99],ARR=[[0,4,7,9],[-3,1,4,7],[2,5,9,12],[-5,-1,2,5]],MEL=[12,-99,16,19,-99,21,19,-99, 16,-99,13,-99,12,-99,-99,-99, 14,-99,17,21,-99,24,21,-99, 19,-99,18,17,-99,14,11,-99];
 const toca=(i,t)=>{if(modo===1){const k=ABA[i%32];if(k>-50){T(nt(k+12),.2,.2,{en:t,b:B,t:'triangle',lp:900});if(i%64>31)T(nt(k+36),.12,.045,{en:t,b:B,t:'square',lp:1600})}if(i%8===4)N(.05,.09,1800,2,0,0,0,t,B);if(i%32===30)T(1500,.16,.05,{en:t,b:B,a:700})}
  else{const c=ARR[floor(i/8)%4];if(i%2===0)T(nt(c[(i/2)%4]+12),.24,.2,{en:t,b:B,t:'triangle',lp:800});if(i%2===0||i%8===3||i%8===7)N(.045,i%4===2?.1:.05,7000,1,0,0,'highpass',t,B);if(i%8===3||i%8===6)[4,7,11].forEach(k=>T(nt(c[0]+k+36),.11,.026,{en:t,b:B,t:'sawtooth',lp:1900}));const m=MEL[i%32];if(i%128>31&&m>-50)T(nt(m+24),.2,.075,{en:t,b:B,t:'square',lp:1500,vi:6,vk:.008})}};
 const S={
  salto:()=>{T(260,.2,.2,{a:640});N(.1,.1,1500)},cae:()=>{T(150,.13,.4,{a:62});N(.08,.24,480)},no:()=>T(170,.12,.16,{t:'square',a:120,lp:900}),
  luz:i=>{const k=[0,2,4,7,9][i%5]+12*floor(i/5)/2;T(nt(k+30),.35,.13,{t:'triangle'});T(nt(k+42),.2,.05,{r:.04})},apaga:()=>{T(520,.4,.2,{a:120,t:'triangle'})},
  asoma:()=>{T(1700,.09,.09,{a:2300});T(1900,.09,.08,{a:2500,r:.12})},corre:()=>{for(let i=0;i<9;i++)N(.03,.16,2600+i%2*700,3,i*.055)},risita:()=>{for(let i=0;i<7;i++)T(1300+rnd()*300,.06,.07,{t:'square',a:1000,r:i*.075,lp:3000})},
  chafa:()=>{T(420,.2,.34,{a:80,t:'square',lp:1800});N(.22,.5,700,.8,0,180);T(1500,.25,.12,{a:500,r:.05})},gota:()=>T(900,.09,.05,{a:1700}),chof:()=>{N(.5,.6,900,.7,0,220);T(120,.3,.5,{a:45})},
  pita:(k=1)=>[0,.2].forEach(r=>[392,494].forEach(f=>T(f*k,.15,.12,{t:'square',lp:2200,r}))),motor:()=>N(1.1,.3,420,.7,0,1100),frena:()=>{T(1900,.6,.1,{a:1250,vi:30,vk:.03});N(.6,.2,4800,1)},moto:()=>{for(let i=0;i<14;i++)T(115+i%3*14,.05,.16,{t:'sawtooth',lp:1200,r:i*.045})},
  atrop:()=>{T(190,.35,.7,{a:45});N(.25,.7,1500,.6);T(900,.22,.2,{a:220,r:.03});for(let i=0;i<4;i++)T(1300+i*150,.1,.05,{r:.5+i*.15})},infla:()=>T(180,.4,.3,{a:760,vi:14,vk:.08}),papel:i=>{N(.12,.25,5200,1);[0,4,7].forEach((k,j)=>T(523*Math.pow(2,(k+i)/12),.2,.11,{t:'triangle',r:.03+j*.05}))},
  silbato:()=>T(2350,.42,.1,{vi:34,vk:.06}),escalera:()=>{N(.4,.4,900,3);for(let i=0;i<5;i++)T(700+i*60,.1,.1,{t:'triangle',r:.08*i})},sube:i=>T(300+i*70,.1,.18,{a:460+i*90,t:'triangle'}),ay:()=>{T(620,.35,.26,{a:170,t:'sawtooth',vi:18,vk:.06,lp:1700});N(.12,.4,700)},
  gana:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>T(f,.24,.19,{r:i*.105,t:'triangle'})),pierde:()=>[392,370,349,262].forEach((f,i)=>T(f,i>2?.7:.2,.22,{r:.25+i*.2,t:'triangle',vi:i>2?6:0})),brillo:()=>[2093,2637,3136].forEach((f,i)=>T(f,.7,.05,{r:i*.07})),
  musica(m){if(!A||!o.mus||FM)return;clearInterval(iv);modo=m;if(!m)return;paso=0;sig=A.currentTime+.12;const D=m===1?.17:.145;iv=setInterval(()=>{if(document.hidden||A.state!=='running'){sig=A.currentTime+.1;return}if(sig<A.currentTime-.2)sig=A.currentTime+.05;while(sig<A.currentTime+.28){toca(paso,sig+(m===2&&paso%2?.03:0));paso++;sig+=D}},90)},
  fin(){clearInterval(iv);if(M)try{M.gain.setTargetAtTime(0,A.currentTime,.1);setTimeout(()=>M.disconnect(),700)}catch(e){}}};return S})();
/* ---------- imagenes ---------- */
const im=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('falta '+u));i.src=u}),IM={},pl=o.piel,VI=pl.k?null:['S','E','N','W'],HO={rat:8,rata:4,primo:4,guardia:4,paloma:4,taxi:4,deportivo:4,bus:4,moto:4};
const carga=Promise.all([...Object.keys(HO).map(n=>im('ciudad/'+n+'.webp').then(i=>IM[n]=i)),pl.k?im(pl.u).then(i=>IM.yo=i):Promise.all(VI.map(k=>im(pl.src[k]).then(i=>IM['y'+k]=i)))]).then(()=>monta());
/* ---------- escena ---------- */
const cv=$('.L-c'),rr=new T3.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'}),EA=new T3.Scene(),EB=new T3.Scene(),FO=new T3.Scene(),cam=new T3.PerspectiveCamera(45,1,.3,300);rr.setPixelRatio(min(2,devicePixelRatio||1));rr.autoClear=false;
let W=1,H=1,an_=0,calle=0,es=EA,NC=5,NF=5,CIU=null;const lon=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return new T3.CanvasTexture(c)};
const X=c=>c-(NC-1)/2,Z=f=>f-(NF-1)/2,MOV=[];
let HINT=[],TX={},LOS=[],HALO=[],FIL=[],ESCA=null,HAZ=null,GOT=[];
// ---- la alcantarilla
function fondoA(){
 EA.background=new T3.Color(0x07100d);const K=kit3(23,[.2,.27,.25],[.2,.26,.2]),{R,mat,add,bake,part,jit,BX,CY,SP,LT,tri,pza,glow}=K,G=new T3.Group();EA.add(G);
 const LA=['#5d6f62','#54665a','#67796a','#4d5d54'],la=()=>LA[R()*4|0];
 K.luz(0,1.7,-3.6,5.5,1.7,[1.5,1.05,.45]);K.luz(-5.2,1.6,1.8,4,1.3,[1.4,1,.4]);K.luz(5.2,1.6,-.6,4,1.3,[1.4,1,.4]);K.luz(0,1.4,4.9,5.5,1.3,[1.1,1.0,.55]);K.luz(-1.7,4.4,-3.2,5,1.1,[1.2,.9,.4]);
 // peana del tablero, canales a los lados y delante, bordillos
 add(BX,'#3d4a43',mat(0,-.5,0,5.5,.62,5.5),{v:.05});add(BX,'#52625a',mat(0,-.2,0,5.32,.1,5.32),{v:.05});
 for(let s=-1;s<2;s+=2)for(let i=-6;i<9;i++)add(BX,la(),mat(s*5.0,-.32,i*1.02,.8,.5+R()*.08,.98),{v:.1});
 // delante: un muelle de losas roto
 for(let i=-7;i<=7;i++)for(let k=0;k<5;k++)if(!(k===0&&(i*7+11)%5===0))add(jit(new T3.BoxGeometry(.95,.4,.9),.05),la(),mat(i*.98+(k&1?.4:0),-.5+k*.1,4.75+k*.92,1,1,1,(R()-.5)*.06),{v:.12});
 // paredes laterales de ladrillo con una boca de tubo por fila (por ahi salen las ratas)
 for(let s=-1;s<2;s+=2){for(let y=0;y<4;y++)for(let i=-9;i<9;i++){const z=i*.9+(y&1?.45:0);let q=1;for(let f=0;f<5;f++)if(hypot(z-(f-2),y*.44+.2-.3)<.4)q=0;if(q)add(BX,la(),mat(s*(5.45+R()*.06),y*.44+.12,z,.5,.4,.84),{v:.14})}
  for(let f=0;f<5;f++){const w=(r0,r1,h,c,x,k)=>{const t=CY(r0,r1,h,12);t.rotateZ(PI/2);add(t,c,mat(s*x,.3,f-2,1,1,.86),k)};w(.42,.42,2.3,()=>['#6f8478','#7a9083','#65796d'][R()*3|0],4.35,{v:.05});w(.5,.5,.2,'#8fa698',3.2,{v:.04});w(.4,.4,.03,'#020403',3.085,{e:1,v:0});w(.46,.46,.12,'#a8623c',4.1,{v:.05});add(BX,'#4a5a51',mat(s*3.7,-.45,f-2,.34,.7,.4))}}
 // pared del fondo: ladrillos y el gran arco del tunel
 for(let y=0;y<19;y++)for(let i=-8;i<=8;i++){const x=i*.98+(y&1?.49:0),yy=y*.46;if(hypot(x+1.7,max(0,yy-.9))<1.55&&yy<2.6)continue;add(BX,la(),mat(x,yy,-4.55+R()*.07,.92,.42,.5),{v:.16})}
 for(let i=0;i<=10;i++){const w=i/10*PI;add(BX,'#8b9a8e',mat(-1.7+cos(w)*1.62,.9+sin(w)*1.62,-4.25,.42,.5,.5,0,0,w+PI/2),{v:.1})}add(BX,'#020504',mat(-1.7,1.1,-4.9,3.3,3.1,.1),{e:1,v:0});
 // tuberias con valvula
 {const t=CY(.17,.17,14,8);t.rotateZ(PI/2);add(t,'#8a5a3c',mat(0,3.35,-4.1,1));add(CY(.17,.17,3.4,8),'#8a5a3c',mat(3.9,1.7,-4.1,1));add(CY(.25,.25,.2,8),'#a86d48',mat(3.9,2.4,-4.1,1));add(new T3.TorusGeometry(.34,.07,5,10),'#c23b2b',mat(3.9,1.5,-3.86,1));for(let i=0;i<4;i++)add(BX,'#c23b2b',mat(3.9,1.5,-3.86,.62,.06,.06,0,0,i*PI/4))}
 // faroles de rejilla
 for(const[x,y,z]of[[0,2.5,-4.05],[-5.05,1.75,1.8],[5.05,1.75,-.6],[-1.7,4.4,-4.05]]){add(CY(.2,.26,.12,8),'#3a423d',mat(x,y+.2,z,1));add(SP(.2,1),'#ffd98a',mat(x,y,z,1),{e:1,v:0})}
 // cosas perdidas: barril, neumatico, piezas
 add(CY(.42,.38,.95,9),'#7a5a34',mat(1.7,.3,5.5,1));for(const y of[.04,.54])add(CY(.45,.45,.09,9),'#3a3f3c',mat(1.7,y,5.5,1));add(CY(.42,.38,.95,9),'#8a673c',mat(2.7,.3,5.8,1));for(const y of[.04,.54])add(CY(.45,.45,.09,9),'#3a3f3c',mat(2.7,y,5.8,1));pza('t',mat(-2.4,-.2,5.6,.42,.42,.42,.4,0,.12),'#c9bfa2');pza('p',mat(-1.2,-.1,5.5,.42,.42,.42,0,1.3,.4),'#e0d6b8');
 {const t=new T3.TorusGeometry(.36,.15,6,12);t.rotateX(PI/2);add(t,'#1d2422',mat(.2,-.12,6.1,1));add(t,'#252d2a',mat(.27,.14,6.15,1))}
 G.add(bake());
 // agua verde que corre
 const ag=lon(128,128,x=>{x.fillStyle='#1f6b4a';x.fillRect(0,0,128,128);for(let i=0;i<26;i++){x.strokeStyle=i%3?'#2f8f5c':'#57c07a';x.lineWidth=2+R()*3;const y=R()*128,a=R()*128;for(const d of[-128,0,128]){x.beginPath();x.moveTo(a+d,y);x.quadraticCurveTo(a+d+16,y-6,a+d+34,y);x.stroke()}}});ag.wrapS=ag.wrapT=T3.RepeatWrapping;ag.repeat.set(7,7);const am=new T3.Mesh(new T3.PlaneGeometry(26,22),new T3.MeshBasicMaterial({map:ag,color:0x9dbfa8}));am.rotation.x=-PI/2;am.position.set(0,-.62,2);G.add(am);MOV.push([0,t=>{ag.offset.x=-t*.05;ag.offset.y=t*.02}]);
 // un pato de goma y unos ojos de cocodrilo que asoman
 {const p=part(()=>{add(SP(.26,1),'#ffd23f',mat(0,.12,0,1.25,.85,1));add(SP(.17,1),'#ffd23f',mat(.2,.42,0,1));add(BX,'#ff7a2e',mat(.4,.4,0,.16,.06,.14));add(SP(.035,0),'#16120c',mat(.3,.48,.12,1),{e:1})});p.material=p.material.clone();p.material.color.setRGB(2.4,2.1,1.6);G.add(p);MOV.push([0,t=>{const u=(t*.32)%16-8;p.position.set(u,-.6+.04*sin(t*2),3.6);p.rotation.y=.5*sin(t*.6);p.rotation.z=.12*sin(t*2.1)}]);
  const c=part(()=>{add(jit(SP(.34,1),.05),'#3f8a4a',mat(0,.02,0,1.2,.6,1));for(const s of[-1,1]){add(SP(.15,1),'#4fa35a',mat(s*.2,.24,0,1));add(SP(.09,1),'#ffe66b',mat(s*.2,.28,.1,1),{e:1});add(BX,'#101010',mat(s*.2,.28,.185,.03,.13,.02),{e:1})}});G.add(c);MOV.push([0,t=>{const q=t%11,u=q<1?q:q<5?1:q<6?6-q:0;c.position.set(floor(t/11)%2?1.6:-1.7,-1.1+.68*su(cl(u)),4.35);c.rotation.y=.4*sin(t*.8);c.scale.y=q>2.6&&q<2.75?.5:1}])}
 // baldosas: apagadas en piedra, encendidas con un ajedrezado de luz
 const pi=(a,b)=>lon(128,128,x=>{x.fillStyle=b;x.fillRect(0,0,128,128);x.fillStyle=a;x.fillRect(5,5,118,118);x.strokeStyle='#00000030';x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.moveTo(R()*128,R()*128);x.lineTo(R()*128,R()*128);x.stroke()}}),
  lu=(a,b)=>lon(128,128,x=>{const g=x.createRadialGradient(64,64,8,64,64,84);g.addColorStop(0,'#fffbe0');g.addColorStop(.5,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,128,128);x.strokeStyle='#fff8d0';x.lineWidth=5;x.strokeRect(8,8,112,112)});
 const TP=[pi('#a9b8a8','#5b6a60'),pi('#7d8f86','#42504a')],TL=[lu('#ffe27a','#f0a92e'),lu('#ffc94f','#d9861c')],GB=new T3.BoxGeometry(.96,.24,.96),gl=glow();
 for(let i=0;i<25;i++){const k=(i%5+floor(i/5))%2,lado=new T3.MeshBasicMaterial({color:0x3a4741}),top=new T3.MeshBasicMaterial({map:TP[k]}),m=new T3.Mesh(GB,[lado,lado,top,lado,lado,lado]);m.position.set(i%5-2,-.12,floor(i/5)-2);EA.add(m);const h=new T3.Mesh(new T3.PlaneGeometry(2.1,2.1),new T3.MeshBasicMaterial({map:gl,color:0xffc24a,transparent:true,opacity:0,depthWrite:false,blending:T3.AdditiveBlending}));h.rotation.x=-PI/2;h.position.set(i%5-2,.03,floor(i/5)-2);h.renderOrder=2;EA.add(h);HALO.push(h);LOS.push({m,top,lado,k,on:0,v:0,P:TP[k],L:TL[k],c:i%5,f:floor(i/5)})}
 // aviso de fila
 const av=lon(256,32,x=>{const g=x.createLinearGradient(0,0,256,0);g.addColorStop(0,'rgba(255,60,40,.95)');g.addColorStop(1,'rgba(255,60,40,.12)');x.fillStyle=g;x.fillRect(0,3,256,26)});
 for(let f=0;f<5;f++){const m=new T3.Mesh(new T3.PlaneGeometry(5.6,.86),new T3.MeshBasicMaterial({map:av,transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(0,.035,f-2);m.renderOrder=3;EA.add(m);FIL.push(m)}
 // la escalera y el chorro de luz de la salida
 ESCA=new T3.Group();const e=part(()=>{for(const s of[-1,1])add(BX,'#c9b27a',mat(s*.36,3.4,0,.12,7,.12));for(let i=0;i<14;i++)add(BX,'#e6d29a',mat(0,.2+i*.5,0,.72,.1,.1))});e.material=new T3.MeshBasicMaterial({vertexColors:true,color:0xffffff});e.material.color.setRGB(2.2,2.1,1.9);ESCA.add(e);const lz=new T3.Mesh(new T3.CylinderGeometry(.7,1.35,8,20,1,true),new T3.MeshBasicMaterial({map:lon(8,128,x=>{const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,8,128)}),color:0xfff0b0,transparent:true,opacity:.5,depthWrite:false,side:T3.DoubleSide,blending:T3.AdditiveBlending}));lz.position.y=4;ESCA.add(lz);HAZ=lz;ESCA.position.set(2,9,-3.05);ESCA.visible=false;EA.add(ESCA);
 // gotas del techo
 for(let i=0;i<7;i++){const s=new T3.Sprite(new T3.SpriteMaterial({map:gl,color:0x9affc8,transparent:true,depthWrite:false}));s.scale.set(.09,.26,1);EA.add(s);GOT.push({s,t:rnd()*3,x:0,z:0})}
}
// ---- la calle: el tablero sobre la ciudad
let CAR=[],HUE=null,AVC=[],FAR=[];const ESCD=FM?Object.keys(FM.calle).map(Number):[1,2,4,5],DIR=FM?FM.calle:{1:-1,2:-1,4:1,5:1};
// cada casilla: columna alta de color noche; al pisarla se pone de su color. Las calles cruzan por debajo
function figura(box,zz){const w=FM.d[0].length;for(const f of ESCD){box(0,zz(f),44,1.02,'#4c5262',.5,-.1);const q=new T3.MeshBasicMaterial({color:0xf4f1e4}),a=new T3.MeshBasicMaterial({color:0xffd23f});for(const s of[-1,1]){const l=new T3.Mesh(new T3.BoxGeometry(44,.05,.05),a);l.position.set(0,-.09,zz(f)+s*.45);EB.add(l)}for(let i=-21;i<22;i+=2){const l=new T3.Mesh(new T3.BoxGeometry(.8,.05,.07),q);l.position.set(i+.5,-.09,zz(f));EB.add(l)}}
 FM.d.forEach((l,f)=>[...l].forEach((k,c)=>{if(k==='.')return;const m=box(c-(w-1)/2,zz(f),.95,.95,NOCH,ESCD.includes(f)?.16:26,0),b={c,f,m,v:0,co:new T3.Color(FM.c[k]),no:new T3.Color(NOCH),a:new T3.Color(NOCH),y:0,lu:0};
  b.al=ESCD.includes(f)?.16:26;b.ba=-b.al/2;const g=new T3.Mesh(new T3.PlaneGeometry(.95,.95),new T3.MeshBasicMaterial({map:MARC(),transparent:true,depthWrite:false}));g.rotation.x=-PI/2;g.position.set(m.position.x,.012,m.position.z);g.renderOrder=1;EB.add(g);b.g=g;BAL.push(b)}))}
let MAR_=null;const MARC=()=>MAR_||(MAR_=lon(64,64,x=>{x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=4;x.strokeRect(4,4,56,56);x.fillStyle='rgba(255,255,255,.07)';x.fillRect(6,6,52,14)}));
const LZ=[.42,.62,1,.3,.55,.3];
// v: 0 sin pisar, 1 bien, 2 repetida (naranja), 3 se cae
function pinBal(b){const q=b.v===2?AMA:b.v===3?ROJ:b.v?b.co:b.no;b.a.lerp(q,.2);b.lu*=.93;b.m.material.forEach((m,i)=>m.color.copy(b.a).multiplyScalar(LZ[i]*(1+b.lu*.5)));b.m.position.y=b.ba+b.y;b.g.position.y=.012+b.y;b.m.visible=b.g.visible=b.y>-14}
const AMA=new T3.Color('#ff8a1e'),ROJ=new T3.Color('#e0392c');
function fondoB(){CIU=window.CIUFONDO();CIU.G.position.set(0,-30,-7.6);CIU.G.scale.setScalar(.83);FO.add(CIU.G);FO.background=new T3.Color(CIU.fondo);FO.fog=new T3.Fog(CIU.fondo,40,115);
 const box=(x,z,w,d,c,h=29,y=0)=>{const q=new T3.Color(c),a=l=>new T3.MeshBasicMaterial({color:q.clone().multiplyScalar(l)}),m=new T3.Mesh(new T3.BoxGeometry(w,h,d),[a(.42),a(.62),a(1),a(.3),a(.55),a(.3)]);m.position.set(x,y-h/2,z);EB.add(m);return m},zz=f=>f-(FM?(FM.d.length-1)/2:3.5);
 if(FM)figura(box,zz);else{
 for(let f=0;f<8;f++){if(ESCD.includes(f))continue;for(let c=0;c<6;c++)box(c-2.5,zz(f),.96,.96,(c+f)%2?'#c9a878':'#f3e6ca')}
 for(const z of[-2,1]){box(0,z,40,2,'#4c5262',.5,-.04);for(let i=-19;i<20;i+=2)box(i,z,1,.09,'#f4f1e4',.1,.006);for(const s of[-1,1])box(0,z+s*.95,40,.07,'#ffd23f',.1,.004);for(let c=0;c<6;c++)for(const s of[-.5,.5]){const m=box(c-2.5,z+s,.9,.86,(c+(s>0?1:0))%2?'#596074':'#525869',.02,.012)}}
 }
 // pasos de cebra (la cebra ya tiene las rayas)
 const lu=lon(256,64,x=>{const g=x.createLinearGradient(0,0,256,0);g.addColorStop(0,'rgba(255,236,140,.95)');g.addColorStop(1,'rgba(255,220,90,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,22);x.lineTo(256,0);x.lineTo(256,64);x.lineTo(0,42);x.fill()}),ro=lon(8,8,x=>{x.fillStyle='#ff3b28';x.fillRect(0,0,8,8)});
 for(const f of ESCD){const m=new T3.Mesh(new T3.PlaneGeometry(FM?40:6,.86),new T3.MeshBasicMaterial({map:ro,transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(0,.03,zz(f));m.renderOrder=2;EB.add(m);AVC[f]=m;const l=new T3.Mesh(new T3.PlaneGeometry(7,1.1),new T3.MeshBasicMaterial({map:lu,transparent:true,opacity:0,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide}));l.rotation.x=-PI/2;l.scale.x=DIR[f];l.position.set(-DIR[f]*.6,.04,zz(f));l.renderOrder=3;EB.add(l);FAR[f]=l}
 HUE=new T3.Mesh(new T3.PlaneGeometry(1.5,.2),new T3.MeshBasicMaterial({map:lon(256,64,x=>{x.fillStyle='#15121c';for(let i=0;i<13;i++){x.beginPath();x.moveTo(i*20,8);x.lineTo(i*20+12,8);x.lineTo(i*20+22,32);x.lineTo(i*20+12,56);x.lineTo(i*20,56);x.lineTo(i*20+10,32);x.fill()}}),transparent:true,depthTest:false,depthWrite:false}));HUE.visible=false;HUE.renderOrder=900;EB.add(HUE);
}
/* ---------- munecos: dibujos planos mirando a la camara ---------- */
const MU=[];let SOMT=null;
class Mu{constructor(h,k,x,z,al){Object.assign(this,{h,k,x,z,al,y:0,sx:1,sy:1,ro:0,op:1,fl:1,fa:rnd()*6,tem:0,suelo:0,e:es,lu:1});const g=new T3.PlaneGeometry(1,1);g.translate(0,.486,0);this.m=new T3.Mesh(g,new T3.MeshBasicMaterial({transparent:true,depthWrite:false,alphaTest:.02,side:T3.DoubleSide,fog:false}));this.s=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.MeshBasicMaterial({map:SOMT,color:0x07060f,transparent:true,depthWrite:false}));this.s.rotation.x=-PI/2;this.s.renderOrder=4;es.add(this.m,this.s);this.pk=null;MU.push(this)}
 quita(){this.e.remove(this.m,this.s);this.m.geometry.dispose();this.m.material.dispose();this.s.geometry.dispose();this.s.material.dispose();const i=MU.indexOf(this);if(i>=0)MU.splice(i,1)}
 pinta(t){const q=TX[this.h],k=q.f?q.f(this.k):this.k,id=this.h+k;if(this.pk!==id){this.pk=id;const u=this.m.geometry.attributes.uv,tx=q.v?q.v[k]:q.t;if(q.v){[[0,1],[1,1],[0,0],[1,0]].forEach((p,i)=>u.setXY(i,...p));this.ar=q.ar[k]}else{const a=k/q.n,b=(k+1)/q.n;[[a,1],[b,1],[a,0],[b,0]].forEach((p,i)=>u.setXY(i,...p));this.ar=q.a}u.needsUpdate=true;if(this.m.material.map!==tx){this.m.material.map=tx;this.m.material.needsUpdate=true}}
  const h=this.al,re=this.quieto?1:1+.014*sin(t*3+this.fa),m=this.m;m.quaternion.copy(cam.quaternion);if(this.ro)m.rotateZ(this.ro);m.position.set(this.x+(this.tem?sin(t*70)*.035*this.tem:0),this.suelo+this.y+.03,this.z+.2);m.scale.set(h*this.ar*this.sx*this.fl,h*this.sy*re,1);m.material.opacity=this.op;m.material.color.setScalar(this.lu);m.visible=this.op>.01;m.renderOrder=20+round((this.z+12)*8)+(this.ade||0);
  const a=cl(1-this.y*.16,.3,1),w=h*(this.som||.62);this.s.visible=!this.ns;this.s.position.set(this.x,this.suelo+.045,this.z);this.s.scale.set(w*a,h*.3*a,1);this.s.material.opacity=.45*a*this.op}}
/* ---------- trozos que vuelan ---------- */
const PA=[];let PT={};
function suelta(ti,x,y,z,n=8,k=1){if(PA.length>140)return;for(let i=0;i<n;i++){const s=new T3.Sprite(new T3.SpriteMaterial({map:PT[ti],transparent:true,depthWrite:false,fog:false,rotation:rnd()*6})),a=rnd()*6.28,v=(.5+rnd())*k,p=ti==='polvo',q={s,e:es,t:0,vx:cos(a)*v*2,vz:sin(a)*v*1.2,vy:(p?.7:2.6+rnd()*2.4)*k,g:p?.6:ti==='brillo'?1.5:8,l:.5+rnd()*.5,a:p?.34:ti==='agua'?.26:.36,r:(rnd()-.5)*9,ti};s.position.set(x,y,z);s.renderOrder=400;es.add(s);PA.push(q)}}
/* ---------- tiempo y camara ---------- */
let vivo=true,TI=0,AN=[],gen=0,tie=0;const an=(d,f)=>{const g=gen;return new Promise(r=>AN.push({t:0,d,f,r,g}))},esp=d=>an(d,()=>{});
let VH=3.45,CT={x:0,y:0,z:0,k:1};const JZ=()=>calle?(an_?0:-.75):(an_?0:-.55),camara=(k,x,y,z,d)=>{const a={...CT};return an(d,p=>{const e=su(p);CT={k:a.k*Math.pow(k/a.k,e),x:a.x+(x-a.x)*e,y:a.y+(y-a.y)*e,z:a.z+(z-a.z)*e}})},casa=d=>camara(1,0,0,JZ(),d);
function mide(){W=R_.clientWidth||innerWidth;H=R_.clientHeight||innerHeight;an_=W>H?1:0;rr.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
function ponCam(){const t=Math.tan(22.5*PI/180),g=(calle?63:57)*PI/180,D=max((FM?NC/2+.5:calle?3.45:3.25)/(t*cam.aspect)+(calle?0:.9),(FM?NF/2+1.35:calle?5.1:4.1)/t)/CT.k,s=tie>0&&!QUIETO?tie*.24:0;VH=D*CT.k*t*cam.aspect;cam.position.set(CT.x+(rnd()-.5)*s,CT.y+sin(g)*D+(rnd()-.5)*s,CT.z+cos(g)*D);cam.lookAt(CT.x+(rnd()-.5)*s*.4,CT.y,CT.z)}
/* ---------- partida ---------- */
let esta='carga',CA,saltando=0,cola=null,inv=0,sg=0,vidas=3,cogidos=0,RT=[],PAP=[],prox=0,PR=null,GU=null,PO=null,RM=null;
const TAPA=()=>FM?[]:calle?[[0,7],[5,7],[5,0]]:[],DEN=(c,f)=>FM?!!BA(c,f)&&BA(c,f).v<3:c>=0&&f>=0&&c<NC&&f<NF&&!TAPA().some(q=>q[0]===c&&q[1]===f),L8=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],saltos=()=>L8.map(d=>[CA.g[0]+d[0],CA.g[1]+d[1]]).filter(q=>DEN(...q)),ig=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const juega=()=>esta==='abajo'||esta==='calle',yo=k=>{CA.k=k};
const brinca=(m,x,z,al=.9,d=.34,su_)=>{const a=[m.x,m.z,m.suelo];return an(d,p=>{m.x=a[0]+(x-a[0])*p;m.z=a[1]+(z-a[1])*p;m.suelo=a[2]+((su_===undefined?a[2]:su_)-a[2])*p;m.y=sin(p*PI)*al;m.sy=p<.15?.86:1.07;m.sx=p<.15?1.12:.95}).then(()=>{m.y=0;an(.15,p=>{m.sy=1-.2*sin(p*PI);m.sx=1+.15*sin(p*PI)}).then(()=>{m.sx=m.sy=1})})};
const hechas=()=>BAL.filter(b=>b.v).length;
const encend=()=>LOS.filter(l=>l.on).length;
const hud=()=>{const h=$('.S-hud');if(!juega()&&esta!=='pierde'){h.innerHTML='';return}
 if(!calle){h.innerHTML='<div class="cu"><u></u>'+encend()+'<small>/25</small></div>';return}
 const he=v=>'<svg viewBox="0 0 24 24" class="'+(v?'':'no')+'"><path d="M6 20.5C2.500 15 3 4 12 4s9.500 11 6 16.500" fill="none" stroke="#10131f" stroke-width="7.500"/><path d="M6 20.500C2.500 15 3 4 12 4s9.500 11 6 16.500" fill="none" stroke="'+(v?'#ffd76a':'#6a7288')+'" stroke-width="4.200"/></svg>';
 if(FM){h.innerHTML='<div>'+[0,1,2].map(i=>he(i<vidas)).join('')+'</div><div class="cu">'+hechas()+'<small>/'+BAL.length+'</small></div>';return}
 h.innerHTML='<div>'+[0,1,2].map(i=>he(i<vidas)).join('')+'</div><div class="pp">'+Array.from({length:AJ.papeles},(_,i)=>'<i class="'+(i<cogidos?'':'no')+'"></i>').join('')+'</div>'};
let txT=0;const cartel=t=>{const e=$('.S-txt');e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(txT);txT=setTimeout(()=>e.classList.remove('on'),2600)};
function caballo(c,f){CA=new Mu('yo','S',X(c),Z(f),pl.al||2);CA.g=[c,f];CA.quieto=0}
function limpia(){gen++;AN=[];tie=0;inv=0;saltando=0;cola=null;RT=[];CAR=[];PAP=[];PR=GU=PO=RM=null;[...MU].forEach(m=>m.quita());PA.splice(0).forEach(q=>{q.e.remove(q.s);q.s.material.dispose()});R_.classList.remove('jg');$('.L-pre').classList.remove('on');$('.L-iris').style.display='none';$('.L-sal').classList.remove('on');FIL.forEach(m=>{m.material.opacity=0});AVC.forEach(m=>{m.material.opacity=0});FAR.forEach(m=>{m.material.opacity=0});if(HUE)HUE.visible=false;hud()}
function mundo(b){calle=b;es=b?EB:EA;NC=FM?FM.d[0].length:b?6:5;NF=FM?FM.d.length:b?8:5;CT={x:0,y:0,z:JZ(),k:1}}
const pone=(l,v)=>{l.on=v;l.top.map=v?l.L:l.P;l.top.needsUpdate=true};
async function corte(f){const g=gen;$('.L-neg').classList.add('on');await esp(.42);if(g!==gen)return;f();$('.L-neg').classList.remove('on')}
/* --- abajo: las ratas --- */
function abajo(){limpia();mundo(0);ESCA.visible=false;LOS.forEach(l=>{pone(l,0);l.v=0});caballo(2,2);empiezaAbajo()}
function empiezaAbajo(){esta='abajo';sg=0;prox=1.5;pone(LOS[CA.g[1]*5+CA.g[0]],1);R_.classList.add('jg');$('.L-sal').classList.remove('on');hud();SO.musica(1);window.RETO&&RETO(R_,'a','¡ENCIENDE|TODAS|LAS LUCES!','Esquiva a las ratas')||cartel('¡Enciende todas!')}
const niv=()=>{const e=encend();return e<8?0:e<17?1:2};
function sacaRata(){const L=[0,1,2,3,4].filter(f=>!RT.some(r=>r.f===f&&r.st!=='ko'));if(!L.length)return;const f=rnd()<AJ.ratas.atino&&L.includes(CA.g[1])?CA.g[1]:L[floor(rnd()*L.length)],d=rnd()<.5?1:-1,r=new Mu('rat',0,-d*3.0,Z(f),1.75);Object.assign(r,{f,d,fl:d,st:'av',t:0,ro_:0,ns:1,som:.9,op:0});r.oj=[-1,1].map(s=>{const o_=new T3.Sprite(new T3.SpriteMaterial({map:PT.ojo,transparent:true,depthWrite:false,depthTest:false}));o_.scale.set(.2,.24,1);o_.position.set(-d*3.02+s*.12,.36,r.z+.06);o_.renderOrder=500;EA.add(o_);return o_});SO.asoma();RT.push(r)}
const finRata=r=>{r.oj.forEach(q=>{EA.remove(q);q.material.dispose()});r.oj=[];const i=RT.indexOf(r);if(i>=0)RT.splice(i,1);if(MU.includes(r))r.quita()};
function pasoRata(r,dt){const A=AJ.ratas;r.t+=dt;if(r.st==='av'){const q=r.t/A.aviso;r.oj.forEach((e,i)=>{e.material.opacity=cl(q*4);e.scale.y=r.t%.5<.07?.03:.24+.05*sin(TI*20)});FIL[r.f].material.opacity=.25+.6*q*(.7+.3*sin(TI*24));FIL[r.f].scale.x=r.d;if(q>=1){r.st='va';r.t=0;r.op=1;r.ns=0;r.oj.forEach(e=>{e.visible=false});SO.corre()}return}
 if(r.st==='va'){FIL[r.f].material.opacity=max(0,.4-r.t*1.4);r.x+=r.d*A.vel*(r.lle?1.05:1+niv()*.09)*dt;r.k=r.lle?2+floor(r.t*9)%2:floor(r.t*12)%2;r.y=abs(sin(r.t*(r.lle?14:18)))*.09;if(!saltando&&inv<=0&&CA.g[1]===r.f&&abs(CA.x-r.x)<.6&&!r.lle&&esta==='abajo')roba(r);{const q=abs(r.x)>2.75?cl(1-(abs(r.x)-2.75)*3.2):1;r.sx=r.sy=.35+.65*q;r.op=q>.02?1:0}if(abs(r.x)>3.08&&r.x*r.d>0)finRata(r);return}
 if(r.st==='ko'){if(r.t>1.3){r.op=max(0,1-(r.t-1.3)*3);if(r.op<=0)finRata(r)}}}
function roba(r){inv=1.5;SO.ay();tie=.2;yo('G');const d=r.d,x=CA.x;an(.4,p=>{CA.y=.5*sin(p*PI);CA.ro=-d*.35*sin(p*PI)}).then(()=>{CA.y=CA.ro=0});esp(.7).then(()=>{if(CA&&CA.k==='G')yo('S')});
 const L=LOS.filter(l=>l.on&&!(l.c===CA.g[0]&&l.f===CA.g[1]));r.t=0;r.lle=1;if(!L.length){r.los=null;return}const l=L[floor(rnd()*L.length)];pone(l,0);r.los=l;SO.apaga();SO.risita();hud();suelta('brillo',l.c-2,.3,l.f-2,7)}
function chafa(r){r.st='ko';r.t=0;r.k=5;r.y=0;SO.chafa();tie=.18;suelta('polvo',r.x,.2,r.z,6);an(.25,p=>{r.sy=1-.4*sin(p*PI);r.sx=1+.3*sin(p*PI)});if(r.los&&!r.los.on){const l=r.los;pone(l,1);l.v=1.6;SO.luz(encend()%10);suelta('brillo',l.c-2,.3,l.f-2,8);hud()}r.lle=0;r.los=null}
async function arriba(){const g=gen,ok=()=>{if(g!==gen)throw 0};esta='sube';SO.musica(0);SO.gana();R_.classList.remove('jg');hud();cola=null;try{[...RT].forEach(r=>{if(r.st==='av')finRata(r);else if(r.st==='va'){r.lle=0;r.k=6}});FIL.forEach(m=>{m.material.opacity=0});an(.6,p=>{RT.forEach(r=>{r.op=1-p})}).then(()=>[...RT].forEach(finRata));
  LOS.forEach(l=>{const d=hypot(l.c-CA.g[0],l.f-CA.g[1])*.1;esp(d+.01).then(()=>{l.v=1.8;an(.35,p=>{l.m.position.y=-.12+.28*sin(p*PI)})})});yo('V');await esp(.9);ok();ESCA.visible=true;SO.escalera();await an(.55,p=>{const e=1-p;ESCA.position.y=9*e*e});ok();tie=.22;suelta('polvo',2,.1,-2.6,8);camara(1.25,.6,.4,-.7,.8);if(o.paso)o.paso();await esp(.35);ok();
  yo('E');SO.salto();await brinca(CA,2,-1.95,1.2,.4);ok();SO.cae();await esp(.12);ok();yo('N');SO.salto();await brinca(CA,2,-2.72,.5,.26,.35);ok();
  for(let i=0;i<7;i++){const a=CA.suelo;SO.sube(i);await an(.15,p=>{CA.suelo=a+.95*p;CA.sx=1+.12*sin(p*PI);CA.ro=(i&1?.08:-.08)*sin(p*PI)});ok()}
  corte(()=>saleCalle())}catch(e){if(e!==0)throw e}}
/* --- arriba: la calle --- */
function decorado(){GU=new Mu('guardia',0,X(0),Z(7),2);PO=new Mu('paloma',1,X(5),Z(0),1.85);PR=new Mu('primo',1,X(5),Z(7),2.15)}
async function saleCalle(){if(FM)return formaYa();limpia();mundo(1);esta='sale0';const g=gen,ok=()=>{if(g!==gen)throw 0};decorado();$('.L-sal').classList.add('on');try{RM=new Mu('rata',1,X(2),Z(7),1.7);RM.ns=1;CT={x:X(2),y:.4,z:Z(6),k:1.6};await esp(.8);ok();RM.k=2;SO.escalera();RM.op=1;an(.2,p=>{RM.sy=1+.2*sin(p*PI)});await esp(.35);ok();caballo(2,6);CA.x=X(2);CA.z=Z(7);CA.suelo=-.2;CA.sy=.3;SO.salto();casa(.9);await brinca(CA,X(2),Z(6),1.7,.5,0);ok();SO.cae();suelta('polvo',CA.x,.1,CA.z,5);RM.k=0;await esp(.35);ok();
  // un taxi pasa rozando
  PR.k=2;yo('N');const T=pasaCoche('taxi',5,1);await esp(.75);ok();yo('G');GU.k=1;SO.silbato();await esp(.8);ok();yo('S');GU.k=0;PR.k=1;await esp(.25);ok();empiezaCalle()}catch(e){if(e!==0)throw e}}
/* --- modo forma --- */
async function formaYa(){limpia();mundo(1);esta='sale0';const g=gen,ok=()=>{if(g!==gen)throw 0};BAL.forEach(b=>{b.v=0;b.lu=0;b.a.copy(b.no);b.y=QUIETO?0:-15});try{
 if(!QUIETO){CT.k=1.12;casa(1);BAL.forEach(b=>{esp(.01+hypot(b.c-FM.ini[0],b.f-FM.ini[1])*.07).then(()=>an(.42,p=>{const q=1-Math.pow(1-p,3);b.y=-9*(1-q)+.22*sin(p*PI)*p}).then(()=>{b.y=0}))});SO.escalera();await esp(.62);ok()}
 caballo(...FM.ini);if(!QUIETO){CA.y=6;SO.salto();await an(.36,p=>{CA.y=6*(1-p*p);CA.sy=1.12;CA.sx=.92});ok();CA.y=0;SO.cae();suelta('polvo',CA.x,.1,CA.z,5);tie=.12;an(.2,p=>{CA.sy=1-.25*sin(p*PI);CA.sx=1+.2*sin(p*PI)}).then(()=>{if(CA)CA.sx=CA.sy=1});await esp(.35);ok()}
 esta='calle';sg=0;prox=2.2;vidas=AJ.vidas;pisa();R_.classList.add('jg');hud();window.RETO&&RETO(R_,'f',FM.r,'Pisa todas las casillas. En rojo, viene un coche')||cartel('Pisa todas las casillas')}catch(e){if(e!==0)throw e}}
// pisar: la primera vez se pone de su color; repetir la deja naranja; a la tercera se cae
function pisa(){const b=BA(...CA.g);if(!b)return;b.v++;b.lu=1.6;const g=gen;
 if(b.v===1){SO.luz((hechas()-1)%15);suelta('brillo',CA.x,.2,CA.z,4,.7)}else if(b.v===2)SO.apaga();else{SO.no();esp(.12).then(()=>{if(g!==gen)return;an(.7,p=>{b.y=-15*p*p})});tie=.1}
 an(.24,p=>{if(b.v<3)b.y=-.1*sin(p*PI)});hud();
 if(hechas()===BAL.length){finForma();return}
 if(b.v>=3){saltando=1;cola=null;yo('G');const y=CA.y;esp(.16).then(()=>an(.55,p=>{if(CA){CA.suelo=-9*p*p}})).then(()=>{if(g===gen)pierdeForma('Esa ya no aguanta más')});return}
 if(!saltos().length)esp(.5).then(()=>{if(g===gen&&!saltando)pierdeForma('Te quedaste sin salida')})}
function pierdeForma(t){esta='pierde';SO.pierde();cartel(t);R_.classList.remove('jg');const g=gen;esp(1.5).then(()=>{if(g===gen)corte(formaYa)})}
async function finForma(){const g=gen,ok=()=>{if(g!==gen)throw 0};esta='final';R_.classList.remove('jg');cola=null;inv=0;const rep=BAL.reduce((a,b)=>a+max(0,b.v-1),0),med=rep===0?1:rep<=4?2:3;FM.med=med;try{
 CAR.forEach(m=>{if(m.st==='av'){m.st='va';m.t=1;m.k=0}});await esp(.25);ok();SO.gana();yo('V');BAL.forEach(b=>{b.v=1;esp(.01+hypot(b.c-CA.g[0],b.f-CA.g[1])*.075).then(()=>{b.lu=1.8;an(.42,p=>{b.y=.42*sin(p*PI)})})});
 for(let i=0;i<3;i++){an(.34,p=>{if(CA)CA.y=.75*sin(p*PI)});suelta('brillo',CA.x,.8,CA.z,14,1.1);await esp(.4);ok()}
 const e=$('.L-pre');e.querySelector('small').textContent=med===1?'Perfecto, sin repetir':med===2?'Completado, repitiendo '+rep:'Completado';e.querySelector('b').textContent=FM.t;e.classList.add('on');esta='premio';SO.brillo();try{$('.L-seg').focus({preventScroll:true})}catch(_){}}catch(e){if(e!==0)throw e}}
function calleYa(){if(FM)return formaYa();limpia();mundo(1);decorado();caballo(2,6);empiezaCalle()}
function empiezaCalle(){esta='calle';sg=0;prox=.8;vidas=AJ.vidas;cogidos=0;R_.classList.add('jg');$('.L-sal').classList.remove('on');for(let i=0;i<AJ.alaVez;i++)papel();if(RM){const r=RM;esp(1.2).then(()=>{r.k=1;an(.5,p=>{r.op=1-p}).then(()=>{r.quita();if(RM===r)RM=null})})}hud();SO.musica(2);window.RETO&&RETO(R_,'c','¡COGE|TODOS LOS|PAPELES!','Que no te atropellen')||cartel('¡Coge sus papeles!')}
const nivC=()=>FM?(hechas()<BAL.length*.4?0:hechas()<BAL.length*.75?1:2):cogidos<2?0:cogidos<5?1:2;
function papel(){const L=[];for(let f=0;f<8;f++)for(let c=0;c<6;c++)if(DEN(c,f)&&!ig(CA.g,[c,f])&&!PAP.some(p=>ig(p.g,[c,f]))&&f!==7)L.push([rnd()*2.4+(ESCD.includes(f)?1.6:0)+min(2,hypot(c-CA.g[0],f-CA.g[1])*.6)+(PAP.some(p=>p.g[1]===f)?-1:0),c,f]);L.sort((a,b)=>b[0]-a[0]);const[,c,f]=L[0],m=new Mu('papel',PAP.length+cogidos&1,X(c),Z(f),.95);m.g=[c,f];m.quieto=1;m.som=.6;PAP.push(m);an(.6,p=>{m.y=3*(1-su(p));m.x=X(c)+.5*sin(p*9)*(1-p);m.op=cl(p*3)}).then(()=>{m.x=X(c);m.li=1})}
function coge(p){PAP.splice(PAP.indexOf(p),1);SO.papel(cogidos);cogidos++;hud();suelta('brillo',p.x,.6,p.z,8);const a=[p.x,p.z],b=[PR.x,PR.z];p.li=0;an(.7,q=>{p.x=a[0]+(b[0]-a[0])*su(q);p.z=a[1]+(b[1]-a[1])*su(q);p.y=.4+2*sin(q*PI);p.ro=q*9;p.op=1-q*q*q}).then(()=>{p.quita();if(PR&&esta==='calle')an(.35,q=>{PR.y=.35*sin(q*PI)})});if(cogidos>=AJ.papeles){final();return}if(cogidos+PAP.length<AJ.papeles)papel()}
const LEJ=()=>FM?VH*1.25+2.4:max(6.2,cam.aspect*5.4+2.4),BOR=()=>FM?min(NC/2+1.3,max(NC/2+.1,VH-.1)):min(4.35,max(3.0,cam.aspect*5.2+1.1));
function pasaCoche(ti,f,ya){const A=AJ.tipos[ti],d=DIR[f],m=new Mu(ti,1,-d*LEJ(),Z(f),{taxi:2.0,deportivo:1.95,bus:2.75,moto:2.2}[ti]);Object.assign(m,{ti,f,d,fl:d,A,st:'av',t:0,av:ya?.25:A.aviso*(FM?1.5:1),som:1.35,quieto:1,ade:3});CAR.push(m);if(!ya||ti==='taxi')ti==='moto'?SO.moto():SO.pita({taxi:1,deportivo:1.25,bus:.62}[ti]);if(GU&&esta==='calle'){GU.k=1;SO.silbato()}return m}
function sacaCoche(){const oc=CAR.map(c=>c.f),L=ESCD.filter(f=>!oc.includes(f));if(!L.length)return;const n=nivC(),ti=FM?FM.tipos[floor(rnd()*FM.tipos.length)]:(n===0?['taxi','taxi','moto']:n===1?['taxi','moto','deportivo','bus']:['taxi','moto','deportivo','deportivo','bus'])[floor(rnd()*(n===0?3:n===1?4:5))],f=rnd()<(FM?.4:AJ.coches.atino)&&L.includes(CA.g[1])?CA.g[1]:L[floor(rnd()*L.length)];pasaCoche(ti,f)}
function pasoCoche(m,dt){m.t+=dt;const L=LEJ(),B=BOR();if(m.st==='av'){const q=m.t/m.av;m.x=-m.d*(L+(B-L)*su(cl(q*2.2)));m.tem=1.5;m.y=abs(sin(m.t*26))*.04;if(AVC[m.f]){AVC[m.f].material.opacity=.18+.4*cl(q)*(.6+.4*sin(TI*22));FAR[m.f].material.opacity=(m.t%.24<.14?.85:.25)*cl(q*3)}if(q>=1){m.st='va';m.t=0;m.k=2;m.tem=0;m.x0=m.x;SO.motor();if(m.ti==='deportivo')SO.frena()}return}
 const v=m.A.vel*(FM?.82:1+nivC()*.06);m.x+=m.d*v*min(1,m.t*5+.25)*dt;m.y=m.bo>0?.28*sin(cl(m.bo/.18)*PI):abs(sin(m.t*30))*.03;if(m.bo>0)m.bo-=dt;AVC[m.f].material.opacity=max(0,.4-m.t);FAR[m.f].material.opacity=max(0,.6-m.t*1.2);
 if(esta==='calle'&&!saltando&&inv<=0&&CA.g[1]===m.f&&abs(CA.x-m.x)<m.A.ancho)atropella(m);if(m.x*m.d>L+1){const i=CAR.indexOf(m);if(i>=0)CAR.splice(i,1);m.quita();if(GU&&!CAR.length&&GU.k===1)GU.k=0}}
function plancha(M,t1,sale){HUE.visible=false;const w=M.sx;an(.1,p=>{M.sy=1-.66*p;M.sx=1+.5*p}).then(()=>{HUE.visible=true;HUE.position.set(M.x,.34,M.z+.36);HUE.quaternion.copy(cam.quaternion);return an(t1,p=>{const b=1+.09*sin(p*26)*Math.exp(-p*5);M.sx=1.5*b;M.sy=.34/b})}).then(()=>{HUE.visible=false;SO.infla();return an(.45,p=>{const b=1-Math.exp(-p*5)*cos(p*17)*.66;M.sy=max(.3,b);M.sx=1+.5*max(0,1-b);M.y=.6*sin(p*PI)})}).then(()=>{M.sx=M.sy=1;M.y=0;sale&&sale()})}
function atropella(m){vidas--;m.bo=.18;tie=.42;inv=2.6;saltando=1;cola=null;SO.atrop();yo('G');hud();suelta('polvo',CA.x,.3,CA.z,8);if(navigator.vibrate&&o.vib)navigator.vibrate(60);if(PO){PO.k=3;an(1.2,p=>{PO.y=abs(sin(p*22))*.12}).then(()=>{if(PO){PO.k=1;PO.y=0}})}if(GU)GU.k=3;const g=gen;
 if(vidas<=0){esta='pierde';SO.musica(0);SO.pierde();plancha(CA,1.1);PR&&(PR.k=3);R_.classList.remove('jg');esp(2.3).then(()=>{if(g===gen)corte(calleYa)});return}
 plancha(CA,.65,()=>{if(g!==gen)return;saltando=0;yo('S');if(GU)GU.k=0})}
/* salto del caballo */
async function mueve(c,f){if(!juega())return;if(saltando){cola=[c,f];return}const d=[c-CA.g[0],f-CA.g[1]];if(abs(d[0]*d[1])!==2||!DEN(c,f)){SO.no();return}
 const g=gen;saltando=1;cola=null;CA.g=[c,f];yo('J');CA.fl=1;SO.salto();await brinca(CA,X(c),Z(f),1.35,.32);if(g!==gen)return;saltando=0;yo('S');SO.cae();suelta('polvo',CA.x,.08,CA.z,3,.6);
 if(!calle){const r=RT.find(q=>q.st==='va'&&q.f===f&&abs(q.x-CA.x)<.75);if(r){chafa(r);yo('V');esp(.35).then(()=>{if(CA.k==='V')yo('S')});inv=max(inv,.25)}const l=LOS[f*5+c];if(!l.on){pone(l,1);l.v=1.5;SO.luz((encend()-1)%15);suelta('brillo',CA.x,.2,CA.z,4,.7);hud();if(encend()===25){arriba();return}}}
 else if(FM)pisa();
 else{const p=PAP.find(q=>q.li&&ig(q.g,CA.g));if(p)coge(p)}
 if(cola&&juega()){const q=cola;cola=null;mueve(...q)}}
/* --- final: el Primo cruza sin mirar --- */
async function final(){const g=gen,ok=()=>{if(g!==gen)throw 0};esta='final';hud();R_.classList.remove('jg');SO.musica(0);SO.gana();cola=null;inv=0;try{CAR.forEach(m=>{if(m.st==='av'){m.st='va';m.t=1;m.k=0}});await esp(.4);ok();yo('V');GU.k=0;PR.k=1;PR.fl=-1;for(let i=0;i<2;i++){SO.salto();await an(.3,p=>{PR.y=.6*sin(p*PI)});ok()}while(CAR.length){await esp(.1);ok()}
  if(CA.g[1]>=4&&!ig(CA.g,[0,6])){SO.salto();yo('J');CA.g=[0,6];await brinca(CA,X(0),Z(6),1.3,.4);ok();yo('S')}
  camara(1.35,.9,.3,1.6,.7);PR.k=2;SO.salto();await brinca(PR,X(4),Z(6),.8,.32);ok();SO.salto();await brinca(PR,X(3),Z(5),.9,.34);ok();PR.fl=1;PR.k=1;GU.k=3;yo('G');SO.pita(.62);await esp(.4);ok();
  const b=pasaCoche('bus',5,1);while(abs(b.x-PR.x)>1.1&&b.x<PR.x){await esp(.016);ok()}b.bo=.18;tie=.5;SO.atrop();PR.k=3;suelta('polvo',PR.x,.3,PR.z,10);let ya=0;plancha(PR,.8,()=>{ya=1});PO.k=3;an(1.6,p=>{PO.y=abs(sin(p*26))*.14});while(!ya){await esp(.05);ok()}
  yo('S');await esp(.3);ok();SO.salto();await brinca(PR,X(3),Z(6),1,.36);ok();PR.fl=1;SO.brillo();suelta('brillo',PR.x,1,PR.z,22,1.2);PR.h='primo';PR.k=0;an(.5,p=>{PR.sy=1+.22*sin(p*PI*2)*(1-p)});await esp(.5);ok();
  await camara(an_?2.5:2.3,PR.x,.9,PR.z,.8);ok();const e=$('.L-iris'),v=(ponCam(),cam.updateMatrixWorld(),new T3.Vector3(PR.x,.95,PR.z-.3).project(cam)),r=min(W*.44,H*.25);e.style.left=(v.x+1)/2*W+'px';e.style.top=(1-v.y)/2*H+'px';e.style.display='block';await an(.7,p=>{const s=(1-su(p))*hypot(W,H)*2+r*2;e.style.width=e.style.height=s+'px'});ok();$('.L-pre').classList.add('on');esta='premio';
  (async()=>{while(vivo&&g===gen){await esp(.9);if(g!==gen||!vivo)return;an(.4,p=>{PR.y=.16*sin(p*PI)})}})();try{$('.L-seg').focus({preventScroll:true})}catch(_){}
 }catch(e){if(e!==0)throw e}}
/* ---------- entrada: cae por el agujero ---------- */
async function intro(){limpia();mundo(0);const g=gen,ok=()=>{if(g!==gen)throw 0};esta='intro';ESCA.visible=false;LOS.forEach(l=>{pone(l,0);l.v=0});$('.L-sal').classList.add('on');try{caballo(2,2);yo('G');CA.y=11;CA.op=1;CT={x:0,y:.6,z:0,k:1.55};await esp(.35);ok();await an(.75,p=>{CA.y=11*(1-p*p);CA.ro=p*PI*2;CA.sy=1.15;CA.sx=.9});ok();CA.y=CA.ro=0;SO.chof();tie=.4;suelta('polvo',0,.1,0,10);suelta('agua',0,.1,.4,12);await an(.45,p=>{const b=1-Math.exp(-p*4)*cos(p*14)*.5;CA.sy=b;CA.sx=2-b});ok();CA.sy=CA.sx=1;yo('S');await esp(.3);ok();
  // ojos en la oscuridad
  const O=[];for(let i=0;i<6;i++){const m=new Mu('rat',7,(i%2?1:-1)*(2.55+rnd()*.15),floor(i/2)*1.7-1.7,1.6);m.fl=i%2?-1:1;m.op=0;m.osc=1;O.push(m);SO.asoma();an(.15,p=>{m.op=p});await esp(.13);ok()}yo('G');casa(.8);await esp(.45);ok();SO.risita();O.forEach((m,i)=>{m.k=4;an(.8,p=>{m.y=abs(sin(p*18+i))*.16})});await esp(.85);ok();SO.corre();O.forEach(m=>{m.fl*=-1;m.k=0;const x=m.x;an(.4,p=>{m.x=x*(1+p*.2);m.k=floor(p*6)%2;m.op=1-p*p}).then(()=>m.quita())});await esp(.45);ok();yo('S');empiezaAbajo()}catch(e){if(e!==0)throw e}}
/* ---------- montaje ---------- */
function monta(){SOMT=lon(64,64,x=>{const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.6,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
 const tx=i=>{const t=new T3.Texture(i);t.needsUpdate=true;t.generateMipmaps=false;t.minFilter=T3.LinearFilter;return t},tira=(i,n)=>({t:tx(i),n,a:i.naturalWidth/n/i.naturalHeight});for(const n in HO)TX[n]=tira(IM[n],HO[n]);
 if(pl.k){const L=pl.k.split('');TX.yo={...tira(IM.yo,L.length),f:k=>{const i=L.indexOf(k);return i<0?0:i}};if(/toon/.test(pl.u))TX.yo.f=k=>max(0,L.indexOf({J:'6',G:'8',V:'5'}[k]||k))}
 else{TX.yo={v:{},ar:{},f:k=>({E:'E',N:'N',W:'W',J:'E'})[k]||'S'};VI.forEach(k=>{TX.yo.v[k]=tx(IM['y'+k]);TX.yo.ar[k]=IM['y'+k].naturalWidth/IM['y'+k].naturalHeight})}
 {const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');for(let i=0;i<2;i++){x.save();x.translate(i*128+64,64);x.rotate(i?.16:-.14);x.lineJoin='round';x.fillStyle='#fffdf4';x.strokeStyle='#1c1a26';x.lineWidth=7;x.beginPath();x.moveTo(-36,-46);x.lineTo(20,-46);x.lineTo(38,-28);x.lineTo(38,46);x.lineTo(-36,46);x.closePath();x.stroke();x.fill();x.fillStyle='#d9d3c2';x.beginPath();x.moveTo(20,-46);x.lineTo(20,-28);x.lineTo(38,-28);x.fill();x.strokeStyle='#7f88a8';x.lineWidth=5;for(let j=0;j<4;j++){x.beginPath();x.moveTo(-24,-22+j*13);x.lineTo(j===3?4:26,-22+j*13);x.stroke()}x.fillStyle='#d93a2e';x.beginPath();x.arc(20,32,9,0,7);x.fill();x.restore()}TX.papel=tira(Object.assign(c,{naturalWidth:256,naturalHeight:128}),2)}
 PT={polvo:lon(64,64,x=>{[['#8d8f98',3],['#e8e8ee',-2]].forEach(([c,d])=>{x.fillStyle=c;[[22,36,14],[42,37,15],[32,25,15]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b+d,r,0,7);x.fill()})})}),agua:lon(64,64,x=>{x.fillStyle='#7fe0a4';x.beginPath();x.arc(32,36,16,0,7);x.fill();x.fillStyle='#d6ffe6';x.beginPath();x.arc(27,31,5,0,7);x.fill()}),brillo:lon(64,64,x=>{x.fillStyle='#fff6c8';x.translate(32,32);for(let i=0;i<2;i++){x.rotate(PI/2*i);x.beginPath();x.moveTo(-30,0);x.quadraticCurveTo(0,-4,30,0);x.quadraticCurveTo(0,4,-30,0);x.fill()}x.beginPath();x.arc(0,0,7,0,7);x.fill()}),ojo:lon(64,64,x=>{x.fillStyle='#ffe14a';x.beginPath();x.ellipse(32,32,22,27,0,0,7);x.fill();x.fillStyle='#1a0d05';x.beginPath();x.ellipse(32,34,7,16,0,0,7);x.fill()})};
 const th=lon(64,64,x=>{x.fillStyle='#fff';x.beginPath();x.arc(32,32,15,0,7);x.fill();x.lineWidth=5;x.strokeStyle='#14161f';x.stroke()});FM||fondoA();fondoB();
 HINT=[EA,EB].map(e=>Array.from({length:8},()=>{const m=new T3.Mesh(new T3.PlaneGeometry(.62,.62),new T3.MeshBasicMaterial({map:th,transparent:true,depthWrite:false}));m.rotation.x=-PI/2;m.visible=false;m.renderOrder=5;e.add(m);return m}));mide()}
/* ---------- bucle ---------- */
function paso(dt){TI+=dt;tie=max(0,tie-dt);for(const a of[...AN]){if(!AN.includes(a))continue;a.t+=dt;const p=min(1,a.t/a.d);a.f(p);if(p>=1){const i=AN.indexOf(a);if(i>=0)AN.splice(i,1);a.r()}}
 if(juega()){sg+=dt;prox-=dt}if(inv>0)inv-=dt;
 if(esta==='abajo'){if(prox<=0){const n=niv();prox=AJ.ratas.calma[n]*(.75+rnd()*.5);if(RT.filter(r=>r.st!=='ko').length<AJ.ratas.aLaVez[n])sacaRata()}}for(const r of[...RT])pasoRata(r,dt);
 if(esta==='calle'&&prox<=0){const n=nivC();prox=(FM?FM.calma:AJ.coches.calma)[n]*(.75+rnd()*.5);if(CAR.length<(FM?FM.vez:AJ.coches.aLaVez)[n])sacaCoche()}for(const c of[...CAR])pasoCoche(c,dt);
 for(let i=PA.length;i--;){const q=PA[i],s=q.s;q.t+=dt;if(q.t>q.l){q.e.remove(s);s.material.dispose();PA.splice(i,1);continue}q.vy-=q.g*dt;const f=Math.exp(-1.4*dt);q.vx*=f;q.vz*=f;s.position.x+=q.vx*dt;s.position.y+=q.vy*dt;s.position.z+=q.vz*dt;s.material.rotation+=q.r*dt;const u=q.t/q.l;s.scale.setScalar(q.a*(q.ti==='polvo'?.7+u*1.6:1));s.material.opacity=min(1,(1-u)*2.2)}}
function pinta(){ponCam();const ju=juega()&&CA;
 if(!calle){MOV.forEach(q=>q[1](TI));HAZ.material.opacity=.42+.08*sin(TI*3);const cx=CA?CA.x:0,cz=CA?CA.z:0,al=CA?cl(1-CA.y*.08,.2,1):0;
  LOS.forEach((l,i)=>{l.v+=((l.on?1:0)-l.v)*.12;const d=hypot(l.c-2-cx,l.f-2-cz),b=.2+.85*al*cl(1-d/AJ.luz)**.8,q=l.on?1:b;l.top.color.setScalar(l.on?.92+.1*l.v:q);l.lado.color.setRGB(.23*(q+.3)+(l.on?.35:0),.28*(q+.3)+(l.on?.2:0),.25*(q+.3));HALO[i].material.opacity=.34*l.v*(1+.12*sin(TI*3+i))});
  GOT.forEach(q=>{q.t-=.016;if(q.t<0){q.t=1.5+rnd()*3;q.x=rnd()<.5?-3.2-rnd():3.2+rnd();q.z=rnd()*6-3;if(rnd()<.3&&esta==='abajo')SO.gota()}const y=q.t*9;q.s.visible=y<7;q.s.position.set(q.x,y-.5,q.z)});
  // lo que esta lejos de la luz se oscurece
  MU.forEach(m=>{if(m===CA||m.h==='yo'){m.lu=1;return}const l=LOS[cl(round(m.z+2),0,4)*5+cl(round(m.x+2),0,4)],d=hypot(m.x-cx,m.z-cz);m.lu=m.osc?.75:max(.45,cl(1.25-d/AJ.luz*.6),l&&l.on?1:0)})}
 PAP.forEach(p=>{if(p.li){p.y=.2+.1*sin(TI*3.4+p.fa);p.ro=.14*sin(TI*2+p.fa)}});MU.forEach(m=>m.pinta(TI));if(CA)CA.m.visible=CA.op>.01&&!(inv>.1&&!saltando&&juega()&&floor(TI*14)%2);
 const L=ju&&!saltando?saltos():[],q=1+.08*sin(TI*5),HT=HINT[calle];HT.forEach((h,i)=>{const s=L[i];h.visible=!!s;if(s){h.position.set(X(s[0]),.05,Z(s[1]));const pa=calle&&PAP.some(p=>p.li&&ig(p.g,s));h.scale.setScalar(q*(pa?1.5:1));h.material.color.set(FM&&BA(...s).v?0xffc89a:pa?0xffe14a:!calle&&LOS[s[1]*5+s[0]].on?0xffa53a:0xffffff)}});
 if(FM)BAL.forEach(pinBal);
 rr.clear();if(calle){CIU.tick(TI+3);rr.render(FO,cam);rr.clearDepth();rr.render(EB,cam)}else rr.render(EA,cam)}
let ul=performance.now();function cuadro(n){if(!vivo)return;const dt=min(.05,(n-ul)/1000);ul=n;if(!window.CIUMANO){if(!document.hidden&&!window.RETON)paso(max(0,dt));pinta()}requestAnimationFrame(cuadro)}
/* ---------- mandos ---------- */
const V3=new T3.Vector3(),PP=(x,y,z)=>{V3.set(x,y,z).project(cam);return[(V3.x+1)/2*W,(1-V3.y)/2*H]};let t0=0;
const toca=e=>{if(e.target.closest('button'))return;if(esta==='intro'||esta==='sale0'){if(TI-t0>.5)salta();return}if(!juega()||!CA)return;const r=cv.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top;let m=null,d=1e9;for(const q of saltos()){const p=PP(X(q[0]),0,Z(q[1])),w=PP(X(q[0])+1,0,Z(q[1]))[0]-p[0],k=hypot((a-p[0])/w,(b-p[1])/(w*.86));if(k<d){d=k;m=q}}if(m&&d<.85)mueve(...m);else if(!saltando)SO.no()};
function salta(){if(esta==='intro'){esta='corta';gen++;AN=[];corte(abajo)}else if(esta==='sale0'&&!FM){esta='corta';gen++;AN=[];corte(calleYa)}}
R_.addEventListener('pointerdown',toca);addEventListener('resize',mide);const tecla=e=>{if(e.key==='Escape'){if(esta==='intro'||esta==='sale0')salta();else if(esta!=='premio'&&esta!=='sale'){esta='sale';SO.musica(0);o.sale()}}};addEventListener('keydown',tecla);
$('.L-atr').onclick=()=>{if(esta!=='premio'&&esta!=='sale'){esta='sale';SO.musica(0);o.sale()}};$('.L-ret').onclick=()=>{if(juega()){SO.musica(0);calle?calleYa():abajo()}};$('.L-seg').onclick=()=>{if(esta==='premio'){esta='sale';o.gana(FM?FM.med:0)}};
return{carga:carga.then(()=>{t0=TI;requestAnimationFrame(cuadro);if(o.calle)QUIETO?calleYa():saleCalle();else QUIETO?abajo():intro()}),
 fin(){vivo=false;gen++;AN=[];removeEventListener('resize',mide);removeEventListener('keydown',tecla);SO.fin();[EA,EB,FO].forEach(e=>e.traverse(m=>{m.geometry&&m.geometry.dispose();if(m.material)[].concat(m.material).forEach(q=>{q.map&&q.map.dispose();q.dispose()})}));rr.dispose();try{rr.forceContextLoss()}catch(e){}},
 dbg:{AJ,BAL,FM,pisa,finForma,CARS:()=>CAR,pp:d=>PP(X(d[0]),0,Z(d[1])),paso,pinta,mueve,saltos,abajo,calleYa,saleCalle,arriba,final,salta,intro,LOS,pone,info:()=>rr.info.render,est:()=>({esta,calle,vidas,cogidos,luces:encend(),sg,g:CA&&CA.g,saltando,inv,ratas:RT.map(r=>({f:r.f,x:r.x,d:r.d,st:r.st,t:r.t,lle:!!r.lle})),coches:CAR.map(c=>({ti:c.ti,f:c.f,x:c.x,d:c.d,st:c.st,t:c.t,av:c.av,v:c.A.vel,w:c.A.ancho})),pap:PAP.filter(p=>p.li).map(p=>p.g)})}}};
