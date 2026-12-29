/* La Sabana: se llega en barco desde las Islas al acabar la campana. El Rey Leon le ha robado las rayas a la cebra.
   Primero se recuperan esquivando a sus leones; despues, pelea con el. Se carga aparte. SABANA({raiz,ac,out,snd,mus,piel,nueva,gana,sale}) */
window.SABANA=function(o){
'use strict';const T3=THREE,R_=o.raiz;R_.innerHTML='<canvas class="L-c"></canvas><div class="S-hud"></div><div class="S-txt"></div><div class="S-boc"></div><button class="L-atr" aria-label="Volver al mapa">‹</button><button class="L-ret">Reintentar</button><div class="L-neg"></div><div class="L-iris"></div><div class="L-sal">saltar</div><div class="L-pre"><small></small><b>La Cebra</b><button class="L-seg">Continuar</button></div>';
const $=q=>R_.querySelector(q),{sin,cos,PI,abs,floor,min,max,hypot,round,random:rnd}=Math,QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,su=t=>t*t*(3-2*t);$('.L-pre small').textContent=o.nueva?'Skin nueva':'Las rayas vuelven a casa';
/* ---------- numeros faciles de tocar ---------- */
const AJ={vidas:3,rayas:5,alaVez:2,
 camara:58, // grados desde el suelo al jugar: 30 = casi de lado, 72 = como los niveles normales. Las escenas van a 30

 peon:{calma:[.62,1.05],aviso:.5,salto:.3,ko:4.2},guarda:{calma:[.8,1.3],aviso:.66,vel:9.5,ko:1.7},
 rey:[{aviso:.8,espejo:2.9,antes:2},{aviso:.68,espejo:2.5,antes:2},{aviso:.6,espejo:2.2,antes:3}]};
/* ---------- sonido ---------- */
const SO=(()=>{const A=o.ac||null;let M,mus=null,bu=null,quiere=0,ve=1;if(A){M=A.createGain();M.gain.value=o.snd?.85:0;M.connect(o.out||A.destination)}
 const T=(f,d,v,q={})=>{if(!A)return;const n=A.currentTime+(q.r||0),s=A.createOscillator(),g=A.createGain();s.type=q.t||'sine';s.frequency.setValueAtTime(f,n);if(q.a)s.frequency.exponentialRampToValueAtTime(q.a,n+d*(q.p||1));if(q.vi){const l=A.createOscillator(),k=A.createGain();l.frequency.value=q.vi;k.gain.value=f*(q.vk||.02);l.connect(k);k.connect(s.frequency);l.start(n);l.stop(n+d)}g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+(q.at||.006));g.gain.exponentialRampToValueAtTime(.0001,n+d);let z=s;if(q.lp){const l=A.createBiquadFilter();l.type='lowpass';l.frequency.value=q.lp;s.connect(l);z=l}z.connect(g);g.connect(M);s.start(n);s.stop(n+d+.03)};
 let RU=null;const ru=()=>{if(RU)return RU;RU=A.createBuffer(1,A.sampleRate,A.sampleRate);const x=RU.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=rnd()*2-1;return RU};
 const N=(d,v,f,q=1,r=0,a,ty)=>{if(!A)return;const n=A.currentTime+r,s=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain();s.buffer=ru();s.loop=true;l.type=ty||'bandpass';l.frequency.setValueAtTime(f,n);if(a)l.frequency.exponentialRampToValueAtTime(a,n+d);l.Q.value=q;g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+min(.05,d*.2));g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(l);l.connect(g);g.connect(M);s.start(n,rnd()*.5);s.stop(n+d+.02)};
 if(A&&o.mus&&o.snd)fetch('audio/sabana.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>A.decodeAudioData(b,q=>{bu=q;if(quiere)S.musica(1)},()=>{})).catch(()=>{});
 const S={
  salto:()=>{T(260,.2,.2,{a:640});N(.1,.1,1500)},cae:()=>{T(150,.13,.4,{a:62});N(.08,.24,480)},no:()=>T(170,.12,.16,{t:'square',a:120,lp:900}),
  raya:i=>[0,4,7,12].forEach((k,j)=>T(440*Math.pow(2,(k+i*2)/12),.3,.13,{r:j*.055,t:'triangle'})),
  aviso:()=>{T(210,.16,.12,{t:'sawtooth',a:320,vi:22,vk:.06,lp:1200})},zarpa:()=>{N(.16,.4,2400,.9,0,700);T(340,.14,.16,{a:120,t:'sawtooth',lp:1400})},
  pisa:()=>{T(420,.2,.34,{a:80,t:'square',lp:1800});N(.22,.5,700,.8,0,180);[660,880,1180].forEach((f,i)=>T(f,.13,.13,{r:.1+i*.06,t:'triangle'}))},
  nudillos:()=>{for(let i=0;i<3;i++)N(.035,.5,1500+i*350,2,i*.1)},carga:()=>{for(let i=0;i<7;i++)T(95,.07,.32,{a:55,r:i*.075});N(.6,.24,260,.8,0,900)},golpe:()=>{T(88,.4,.8,{a:32});N(.35,.8,300,.6,0,90,'lowpass')},
  ruge:(k=1)=>{T(150,1.05,.34*k,{t:'sawtooth',a:62,vi:26,vk:.12,lp:850,at:.09});T(98,1.15,.36*k,{t:'sawtooth',a:46,vi:19,vk:.1,lp:620,at:.09});N(1.1,.6*k,420,.7,0,190);N(.8,.2*k,1500,.8,.04,500)},
  gru:()=>{T(105,.34,.24,{t:'sawtooth',a:78,vi:24,vk:.1,lp:500})},brillo:()=>[2093,2637,3136].forEach((f,i)=>T(f,.7,.05,{r:i*.07})),
  presume:()=>[523,659,784,1047].forEach((f,i)=>T(f,.22,.07,{r:i*.08,t:'triangle',vi:6,vk:.01})),afeita:()=>{T(118,.6,.16,{t:'sawtooth',vi:50,vk:.05,lp:1700});N(.6,.14,3200,.7)},
  ay:()=>{T(620,.35,.26,{a:170,t:'sawtooth',vi:18,vk:.06,lp:1700});N(.12,.4,700)},miau:()=>{T(720,.42,.2,{a:380,t:'sawtooth',vi:7,vk:.04,lp:1500,at:.06});T(1080,.3,.06,{a:600,at:.05})},llora:()=>{for(let i=0;i<4;i++)T(640-i*30,.26,.13,{a:430-i*20,t:'triangle',r:i*.3,vi:9,vk:.04})},
  risa:()=>{for(let i=0;i<6;i++)T(200-i*7,.1,.2,{t:'sawtooth',a:140,r:i*.12,vi:22,vk:.05,lp:900})},risitas:()=>{for(let i=0;i<10;i++)T(520+rnd()*260,.08,.07,{t:'triangle',a:700,r:i*.09})},
  gana:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>T(f,.24,.19,{r:i*.105,t:'triangle'})),pierde:()=>[392,370,349,262].forEach((f,i)=>T(f,i>2?.7:.2,.22,{r:.25+i*.2,t:'triangle',vi:i>2?6:0})),
  tabla:i=>{T(260+i*8,.06,.1,{a:150,t:'triangle'});N(.04,.1,1100)},agua:()=>N(1.1,.16,900,.6,0,400),
  musica(p,v=1){quiere=p;ve=v;if(mus&&p){try{mus.s.playbackRate.setTargetAtTime(v,A.currentTime,.4)}catch(e){}return}if(!p&&mus){const m=mus;mus=null;try{m.g.gain.setTargetAtTime(0,A.currentTime,.25);m.s.stop(A.currentTime+1.4)}catch(e){}return}if(!p||!bu||!A)return;const s=A.createBufferSource(),g=A.createGain();s.buffer=bu;s.loop=true;s.loopStart=.25;s.loopEnd=min(bu.duration,64.25);s.playbackRate.value=v;g.gain.setValueAtTime(0,A.currentTime);g.gain.linearRampToValueAtTime(.46,A.currentTime+.8);s.connect(g);g.connect(M);s.start();mus={s,g}},
  fin(){quiere=0;if(mus)try{mus.s.stop(A.currentTime+.5)}catch(e){}mus=null;if(M)try{M.gain.setTargetAtTime(0,A.currentTime,.1);setTimeout(()=>M.disconnect(),700)}catch(e){}}};return S})();
/* ---------- imagenes ---------- */
const im=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('falta '+u));i.src=u}),IM={},pl=o.piel,VI=pl.k?null:['S','E','N','W'];
const carga=Promise.all([im('sabana/rey.webp').then(i=>IM.rey=i),im('sabana/rey2.webp').then(i=>IM.rey2=i),im('sabana/leones.webp').then(i=>IM.leo=i),im('sabana/cebra.webp').then(i=>IM.ceb=i),im('sabana/cebra-r.webp').then(i=>IM.cebr=i).catch(()=>{}),...['atras','vela','frente'].map(n=>im('inicio/bar-'+n+'.webp').then(i=>IM['b'+n]=i).catch(()=>{})),
 pl.k?im(pl.u).then(i=>IM.yo=i):Promise.all(VI.map(k=>im(pl.src[k]).then(i=>IM['y'+k]=i)))]).then(monta);
/* ---------- escena 3D ---------- */
const cv=$('.L-c'),rr=new T3.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'}),es=new T3.Scene(),cam=new T3.PerspectiveCamera(38,1,.3,300);rr.setPixelRatio(min(2,devicePixelRatio||1));
let W=1,H=1,an_=0;const lon=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return new T3.CanvasTexture(c)};
const X=c=>c-2.5,Z=f=>f-2.5,ZT=-6.1,HT=1.55; // trono
const MOV=[]; // cosas del fondo que se mueven solas
let TAB=[],HINT=[],DAN=[],TX={};
const PAL=[['#f4e3bd','#c9a76b','#a98650'],['#b9713f','#8a4d28','#6c3a1d']];
function fondo(){
 es.background=lon(8,512,x=>{const g=x.createLinearGradient(0,0,0,512);[[0,'#3f7fc4'],[.07,'#7db7d8'],[.13,'#ffe0ad'],[.19,'#ffc078'],[.26,'#f79a4a'],[1,'#e08a3c']].forEach(q=>g.addColorStop(...q));x.fillStyle=g;x.fillRect(0,0,8,512)});es.fog=new T3.Fog(0xf6b873,46,120);
 const K=kit3(47,[.62,.56,.56],[.62,.54,.38]),{R,mat,mul,vp,add,bake,part,jit,BX,CY,CN,SP,LT,tri,pza,shade,glow}=K,PI2=PI*2,G=new T3.Group();es.add(G);
 // sol enorme bajo, con halo
 {const gl=glow(),s=new T3.Mesh(new T3.CircleGeometry(7,40),new T3.MeshBasicMaterial({color:0xfff1c4,fog:false,transparent:true})),h=new T3.Mesh(new T3.PlaneGeometry(64,64),new T3.MeshBasicMaterial({map:gl,color:0xffc46a,transparent:true,opacity:.75,depthWrite:false,fog:false}));s.position.set(9,9.5,-88);h.position.set(9,9.5,-89);G.add(h,s);MOV.push(t=>{h.scale.setScalar(1+.04*sin(t*.8))})}
 // suelo: hierba seca en facetas, playa y mar delante
 const alt=(x,z)=>{const d=max(0,max(abs(x)-4.4,-z-9));return -.62+min(2.6,d*d*.012)*(.7+.3*sin(x*.3)*cos(z*.24))+(z<-12?min(3.2,(-z-12)*.07):0)},orl=x=>6.05+.35*sin(x*.8)+.2*sin(x*1.9+1),GR=['#cdb24a','#bda53f','#dcc05c','#aa9a3a','#e4cb6c'],P=(i,j)=>{const g=1.55,h=sin(i*12.9+j*78.2)*43758.5,q=sin(i*39.3+j*11.1)*24634.6,x=(i+(j&1)*.5+(h-floor(h)-.5)*.5)*g,z=-j*g*.9+7+(q-floor(q)-.5)*.5;return[x,alt(x,z),z]};
 for(let j=o.tierra?-8:0;j<52;j++)for(let i=-26;i<26;i++){const A=P(i,j),B=P(i+1,j),k=j&1,D=P(i+(k?1:0),j+1),F=P(i+(k?0:-1),j+1);[[A,B,D],[A,D,F]].forEach(q=>{const cx=(q[0][0]+q[1][0]+q[2][0])/3,cz=(q[0][2]+q[1][2]+q[2][2])/3;if(!o.tierra&&cz>orl(cx)+.9)return;const pl_=!o.tierra&&cz>orl(cx)-1.6;add(tri(q.flat()),pl_?['#f3d9a0','#eccf92','#f7e0ad'][R()*3|0]:GR[R()*5|0],null,{ds:1,ns:1,v:.07})})}
 // camino de tierra hasta el trono
 for(let i=0;i<9;i++)add(CY(.95+R()*.3,1,.05,7),['#c98a45','#c07f3c'][i&1],mat((R()-.5)*.5,-.56,3.6-i*1.15,1.5,1,1,R()*3),{ns:1});
 // peana del tablero
 add(BX,'#8d5a30',mat(0,-.42,0,6.7,.5,6.7),{v:.03});add(BX,'#a9713f',mat(0,-.15,0,6.42,.12,6.42),{v:.03});for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){add(CY(.3,.36,.9,6),'#c98f4e',mat(a*3.38,-.2,b*3.38,1));add(CN(.3,.34,4),'#f2b733',mat(a*3.38,.42,b*3.38,1,1,1,PI/4))}
 // la roca del trono: losas, escalones, cojin y dos columnas
 const RO=['#b5794a','#a86d40','#c18654','#9a6238'];[[0,-.2,ZT,3.3,1.0,2.5],[.1,.35,ZT-.2,2.6,1.1,2.0],[0,1.0,ZT-.3,2.1,1.0,1.6]].forEach((q,i)=>add(jit(CY(q[3]*.88,q[3],q[4],8+i),.22),RO[i],mat(q[0],q[1],q[2],1,1,q[5]/q[3],i)));
 add(jit(SP(1.5,1),.35),RO[3],mat(-3.1,.1,ZT-1.4,1.1,1.5,1));add(jit(SP(1.5,1),.35),RO[1],mat(3.2,-.1,ZT-1.7,1.2,1.25,1));add(jit(CN(1.7,4.6,6),.4),RO[0],mat(.4,2.4,ZT-2.6,1.4,1.2,1,.5));add(jit(CN(1.1,3.2,5),.3),RO[2],mat(-1.6,1.8,ZT-2.3,1.1,1.2,1,1.2));
 for(let i=0;i<4;i++)add(BX,'#d9a565',mat(0,-.42+i*.3,ZT+2.7-i*.42,1.7-i*.12,.32,.5),{v:.06});
 add(CY(1.0,1.08,.18,10),'#b3202c',mat(0,1.56,ZT-.1,1.1,1,.95));add(CY(1.06,1.06,.06,10),'#f2b733',mat(0,1.47,ZT-.1,1.1,1,.95));
 [-1,1].forEach(s=>{pza('r',mat(s*2.35,.35,ZT+.75,.42),'#e8c07a');add(CY(.06,.08,1.7,5),'#6e4527',mat(s*3.15,.4,ZT+1.3,1));add(CN(.2,.34,6),'#5a3a22',mat(s*3.15,1.3,ZT+1.3,1,-1,1))});
 // acacias de copa plana
 const acacia=(x,z,k,g)=>{const y=alt(x,z);add(CY(.13,.22,2.1,6),'#7b4c2a',mat(x,y+1*k,z,k,k,k,0,0,.12*g));add(CY(.07,.12,1.5,5),'#7b4c2a',mat(x+.5*k*g,y+2.2*k,z,k,k,k,0,0,-.75*g));add(CY(.07,.12,1.5,5),'#7b4c2a',mat(x-.55*k*g,y+2.3*k,z,k,k,k,0,0,.7*g));[[0,3,0,2.1],[1.2*g,2.75,.3,1.35],[-1.3*g,2.95,-.2,1.45],[.2,3.32,-.1,1.4]].forEach((q,i)=>add(jit(CY(q[3]*.62,q[3],.5,9),.16),['#7f9a35','#6d8a2c','#8faa40','#a0b84c'][i],mat(x+q[0]*k,y+q[1]*k,z+q[2]*k,k,k,k,R()*3)))};
 [[-5.6,-3.4,1.15,1],[6.1,-5.2,1.35,-1],[-8.8,-10.5,1.5,1],[9.6,-14,1.6,-1],[-15,-19,1.7,1],[4.2,-20,1.3,1],[17,-24,1.9,-1],[-6,-27,1.5,-1],[-23,-30,2,1],[12,-34,1.7,1],[6.6,1.6,.95,-1]].forEach(q=>acacia(...q));
 // baobab
 {const x=-7.4,z=-.2,y=alt(x,z);add(jit(CY(.75,1.05,2.9,8),.14),'#a07652',mat(x,y+1.4,z,1));for(let i=0;i<6;i++){const w=i/6*PI2;add(CY(.09,.24,1.4,5),'#a07652',mat(x+cos(w)*.7,y+3.2,z+sin(w)*.7,1,1,1,0,sin(w)*.7,-cos(w)*.7));add(jit(SP(.55,1),.14),['#7f9a35','#8faa40'][i&1],mat(x+cos(w)*1.25,y+3.85,z+sin(w)*1.25,1,.7,1))}}
 // charca
 {const g=[];for(let i=0;i<14;i++){const a=i/14*PI2,b=(i+1)/14*PI2,r=w=>1.7+.25*sin(w*3);g.push(6.3,-.5,-1.6,6.3+cos(b)*r(b)*1.2,-.5,-1.6+sin(b)*r(b),6.3+cos(a)*r(a)*1.2,-.5,-1.6+sin(a)*r(a))}add(tri(g),'#4fb4c4',null,{ds:1,ns:1,e:1,v:.12});for(let i=0;i<11;i++){const w=i/11*PI2;add(jit(SP(.24+R()*.2,0),.08),RO[i&3],mat(6.3+cos(w)*2.15,-.5,-1.6+sin(w)*1.85,1.2,.8,1,R()*3))}}
 // matas de hierba alta y rocas
 for(let i=0;i<150;i++){const x=(R()-.5)*34,z=5-R()*34;if(abs(x)<4.4&&z>-9)continue;const y=alt(x,z),k=.7+R()*.8;for(let j=0;j<4;j++)add(CN(.05,.7,3),['#a8922c','#e9cf72','#8f8a30'][j%3],mat(x+(R()-.5)*.35,y+.3*k,z+(R()-.5)*.3,k,k,k,R()*3,(R()-.5)*.6,(R()-.5)*.6),{ns:1})}
 for(let i=0;i<16;i++){const s=i&1?1:-1,x=s*(4.3+R()*9),z=5-R()*18;add(jit(SP(.34+R()*.4,0),.12),RO[i&3],mat(x,alt(x,z)+.08,z,1.2,.85,1,R()*3))}
 // huesos de una torre vieja, medio enterrada
 pza('t',mat(4.7,-.75,2.7,.5,.5,.5,.4,.25,-.3),'#efe3c4');pza('p',mat(-4.75,-.62,3.4,.42,.42,.42,0,.9,.4),'#efe3c4');
 // montes del fondo y la gran montana nevada
 for(let i=0;i<13;i++)add(jit(CN(6+R()*5,3.5+R()*4,6),.8),['#c4794f','#b56a49','#d08a5a'][i%3],mat(-54+i*9+R()*4,1.5,-62-R()*12,1,1,1,R()*3),{ns:1});
 add(jit(CN(17,17,9),1),'#8f6f8f',mat(-20,5.5,-82,1.25,1,1),{ns:1});add(jit(CN(6.1,6,9),.5),'#fbf3ea',mat(-20,11.1,-81.6,1.25,1,1),{ns:1});
 const m=bake();G.add(m);const cs=shade(G,()=>1,0x5a2a10,.3,.05);cs.visible=false;G.children.forEach(q=>{if(q!==m&&q.material&&q.material.stencilWrite){q.position.y=-.52}});
 // jirafas y elefantes con peana: piezas gigantes que pasean a lo lejos
 const bicho=(f,x,z,v)=>{const p=part(f);p.position.set(x,alt(x,z),z);G.add(p);MOV.push(t=>{const q=t*v+x;p.position.x=((q%64)+96)%64-32;p.position.y=alt(p.position.x,z)+abs(sin(t*2.2+z))*.22;p.rotation.z=.04*sin(t*2.2+z)});p.scale.x*=1;return p};
 const jir=()=>{add(LT([[0,0],[1,0],[1,.25],[.7,.45],[.7,.7],[0,.7]],9),'#8a4d28',null);add(BX,'#f0b450',mat(0,1.5,0,1.5,.8,.7));add(CY(.2,.3,2.9,6),'#f0b450',mat(.75,3.1,0,1,1,1,0,0,-.22));add(BX,'#f0b450',mat(1.35,4.6,0,.75,.36,.36));[[.3,1.7,.36],[-.4,1.4,.36],[.78,3.0,.24],[.98,3.8,.2],[-.05,1.25,.36]].forEach(q=>add(SP(.16,0),'#8a4d28',mat(q[0],q[1],q[2],1,1,.4)));[-.1,.1].forEach(s=>add(CY(.03,.03,.3,4),'#8a4d28',mat(1.15,4.92,s,1)))};
 const ele=()=>{add(LT([[0,0],[1.4,0],[1.4,.3],[1,.5],[1,.8],[0,.8]],9),'#6d6470',null);add(jit(SP(1.25,1),.1),'#9a8f9c',mat(0,1.8,0,1.2,1,.95));add(jit(SP(.75,1),.08),'#a79ba8',mat(1.45,2.3,0,1));add(CY(.12,.2,1.5,6),'#a79ba8',mat(2.1,1.6,0,1,1,1,0,0,.25));[-1,1].forEach(s=>add(CY(.62,.62,.1,8),'#8d8290',mat(1.2,2.35,s*.62,1,1,1,0,PI/2,0)))};
 bicho(jir,-9,-23,.34);bicho(jir,-13,-25,.34);bicho(ele,14,-29,-.26);
 // mar delante
 if(!o.tierra){const g=new T3.PlaneGeometry(60,14,40,8);g.rotateX(-PI/2);const m2=new T3.Mesh(g,new T3.MeshBasicMaterial({color:0x2fa9bd})),e=lon(64,16,x=>{x.fillStyle='#fff';for(let i=0;i<64;i+=1)x.fillRect(i,5+3*sin(i/64*PI*4),1,4)});m2.position.set(0,-.66,13);G.add(m2);e.wrapS=T3.RepeatWrapping;e.repeat.x=9;
  for(let k=0;k<3;k++){const l=new T3.Mesh(new T3.PlaneGeometry(40,.5),new T3.MeshBasicMaterial({map:e,transparent:true,opacity:.8-.2*k,depthWrite:false}));l.rotation.x=-PI/2;l.position.set(k*1.3,-.6,6.75+k*.9);G.add(l);MOV.push(t=>{l.position.z=6.6+k*.95+.2*sin(t*.9+k*1.7);l.position.x=k*1.3+.4*sin(t*.4+k)})}}
 // polvo dorado y pajaros
 {const n=70,q=new Float32Array(n*3),a=[];for(let i=0;i<n;i++)a.push([(rnd()-.5)*22,rnd()*6,4-rnd()*20,rnd()*9]);const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(q,3));const p=new T3.Points(g,new T3.PointsMaterial({map:glow(),color:0xffe7a8,size:.26,transparent:true,opacity:.8,depthWrite:false,blending:T3.AdditiveBlending}));p.frustumCulled=false;G.add(p);MOV.push(t=>{a.forEach((b,i)=>{q[i*3]=((b[0]+t*.5+11)%22+22)%22-11;q[i*3+1]=b[1]+.4*sin(t*.7+b[3]);q[i*3+2]=b[2]});g.attributes.position.needsUpdate=true})}
 {const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute([0,0,0,-.7,.25,0,-.25,0,.18,0,0,0,.25,0,.18,.7,.25,0],3));const ma=new T3.MeshBasicMaterial({color:0x4a2a3a,side:T3.DoubleSide});for(let i=0;i<6;i++){const b=new T3.Mesh(g,ma);G.add(b);MOV.push(t=>{const u=(t*.035+i*.05)%1;b.position.set(-34+68*u,9+i%3*1.1+sin(t+i),-34-i*2);b.scale.set(1,1+1.6*sin(t*7+i),1)})}}
 // tablero
 const caja=k=>{const g=new T3.BoxGeometry(.97,.26,.97).toNonIndexed(),n=g.attributes.normal,c=new Float32Array(n.count*3),q=new T3.Color();for(let i=0;i<n.count;i++){q.set(n.getY(i)>.5?PAL[k][0]:n.getZ(i)>.5?PAL[k][1]:PAL[k][2]);q.toArray(c,i*3)}g.setAttribute('color',new T3.BufferAttribute(c,3));return g},CA_=[caja(0),caja(1)],MT_=new T3.MeshBasicMaterial({vertexColors:true}),
  th=lon(64,64,x=>{x.fillStyle='#fff';x.beginPath();x.arc(32,32,15,0,7);x.fill();x.lineWidth=5;x.strokeStyle='#3a1c0c';x.stroke()}),td=lon(128,128,x=>{const g=x.createRadialGradient(64,64,20,64,64,74);g.addColorStop(0,'rgba(220,30,20,.42)');g.addColorStop(1,'rgba(200,10,10,.85)');x.fillStyle=g;x.fillRect(4,4,120,120);x.strokeStyle='#fff3d0';x.lineWidth=9;x.lineCap='round';for(let i=0;i<3;i++){x.beginPath();x.moveTo(34+i*26,28);x.quadraticCurveTo(28+i*26,66,44+i*26,100);x.stroke()}});
 for(let i=0;i<36;i++){const c=i%6,f=floor(i/6),m=new T3.Mesh(CA_[(c+f)%2],MT_);m.position.set(X(c),-.13,Z(f));es.add(m);TAB.push(m);const pl2=(t,s,y)=>{const q=new T3.Mesh(new T3.PlaneGeometry(s,s),new T3.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));q.rotation.x=-PI/2;q.position.set(X(c),y,Z(f));q.visible=false;q.renderOrder=2;es.add(q);return q};HINT.push(pl2(th,.62,.022));DAN.push(pl2(td,.94,.014))}
}
/* ---------- munecos: dibujos planos mirando a la camara ---------- */
const MU=[];let SOMT=null;
class Mu{constructor(h,k,x,z,al){Object.assign(this,{h,k,x,z,al,y:0,sx:1,sy:1,ro:0,op:1,fl:1,fa:rnd()*6,tem:0,suelo:0});const g=new T3.PlaneGeometry(1,1);g.translate(0,.486,0);this.m=new T3.Mesh(g,new T3.MeshBasicMaterial({transparent:true,depthWrite:false,alphaTest:.02,side:T3.DoubleSide,fog:false}));this.s=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.MeshBasicMaterial({map:SOMT,color:0x2a0e04,transparent:true,depthWrite:false}));this.s.rotation.x=-PI/2;this.s.renderOrder=3;es.add(this.m,this.s);this.pk=null;MU.push(this)}
 quita(){es.remove(this.m,this.s);this.m.geometry.dispose();this.m.material.dispose();this.s.geometry.dispose();this.s.material.dispose();const i=MU.indexOf(this);if(i>=0)MU.splice(i,1)}
 pinta(t){const q=TX[this.h],k=q.f?q.f(this.k):this.k,id=this.h+k;if(this.pk!==id){this.pk=id;const u=this.m.geometry.attributes.uv,tx=q.v?q.v[k]:q.t;if(q.v){[[0,1],[1,1],[0,0],[1,0]].forEach((p,i)=>u.setXY(i,...p));this.ar=q.ar[k]}else{const a=k/q.n,b=(k+1)/q.n;[[a,1],[b,1],[a,0],[b,0]].forEach((p,i)=>u.setXY(i,...p));this.ar=q.a}u.needsUpdate=true;if(this.m.material.map!==tx){this.m.material.map=tx;this.m.material.needsUpdate=true}}
  const h=this.al,re=this.quieto?1:1+.014*sin(t*3+this.fa),m=this.m;m.quaternion.copy(cam.quaternion);if(this.ro)m.rotateZ(this.ro);m.position.set(this.x+(this.tem?sin(t*70)*.035*this.tem:0),this.suelo+this.y+.03,this.z+.12);m.scale.set(h*this.ar*this.sx*this.fl,h*this.sy*re,1);m.material.opacity=this.op;m.visible=this.op>.01;m.renderOrder=20+round((this.z+12)*8);
  const a=cl(1-this.y*.16,.3,1);this.s.position.set(this.x,this.suelo+.03,this.z);this.s.scale.set(h*.62*a*(this.som||1),h*.34*a*(this.som||1),1);this.s.material.opacity=.42*a*this.op}}
/* ---------- trozos que vuelan ---------- */
const PA=[];let PT={};
function suelta(ti,x,y,z,n=8,k=1){if(PA.length>150)return;for(let i=0;i<n;i++){const s=new T3.Sprite(new T3.SpriteMaterial({map:PT[ti],transparent:true,depthWrite:false,fog:false,rotation:rnd()*6}));const a=rnd()*6.28,v=(.5+rnd())*k,q={s,t:0,vx:ti==='onda'?0:cos(a)*v*2,vz:ti==='onda'?0:sin(a)*v*1.2,vy:(ti==='onda'?0:ti==='polvo'?.7:2.6+rnd()*2.4)*k,g:ti==='onda'?0:ti==='polvo'?.6:ti==='brillo'?1.5:8,l:ti==='pelo'?1.3+rnd()*.7:.5+rnd()*.5,a:ti==='polvo'?.34:ti==='pelo'?.42:ti==='onda'?.8*k:.36,r:(rnd()-.5)*9,ti};s.position.set(x,y,z);s.renderOrder=400;es.add(s);PA.push(q)}}
const onda3=(y,z)=>{for(let i=0;i<4;i++)esp(i*.17).then(()=>{suelta('onda',RE?RE.x:0,y,z,1,1);const q=PA[PA.length-1];if(q)q.vx=q.vy=q.vz=q.g=0})};
/* ---------- tiempo ---------- */
let vivo=true,TI=0,AN=[],gen=0,tie=0;const an=(d,f)=>{const g=gen;return new Promise(r=>AN.push({t:0,d,f,r,g}))},esp=d=>an(d,()=>{});
let CT={x:0,y:.35,z:-1.5,k:1,g:30};const JZ=()=>an_?-.15:-.7,camara=(k,x,y,z,d,g=30)=>{const a={...CT};return an(d,p=>{const e=su(p);CT={g:a.g+(g-a.g)*e,k:a.k*Math.pow(k/a.k,e),x:a.x+(x-a.x)*e,y:a.y+(y-a.y)*e,z:a.z+(z-a.z)*e}})},casa=d=>camara(1,0,.35,JZ(),d,AJ.camara);
function mide(){W=R_.clientWidth||innerWidth;H=R_.clientHeight||innerHeight;an_=W>H?1:0;rr.setSize(W,H,false);cam.aspect=W/H;cam.fov=an_?42:62;cam.updateProjectionMatrix()}
function ponCam(){const t=Math.tan(cam.fov*PI/360),D=max(3.72/(t*cam.aspect)+(an_?0:2.4),(an_?5.6-.3*cl((CT.g-30)/28):0)/t)/CT.k,e=CT.g*PI/180,s=tie>0&&!QUIETO?tie*.22:0;cam.position.set(CT.x+(rnd()-.5)*s,CT.y+sin(e)*D+(rnd()-.5)*s,CT.z+cos(e)*D);cam.lookAt(CT.x+(rnd()-.5)*s*.4,CT.y,CT.z);if(es.fog){es.fog.near=D+26;es.fog.far=D+125}}
/* ---------- partida ---------- */
let esta='carga',CA,CE,RE,LE=[],RA=[],vidas=3,cogidas=0,saltando=0,cola=null,inv=0,sg=0,golpes=0,vRey=3;
const DEN=(c,f)=>c>=0&&f>=0&&c<6&&f<6,L8=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],ORT=[[1,0],[-1,0],[0,1],[0,-1]],saltos=()=>L8.map(d=>[CA.g[0]+d[0],CA.g[1]+d[1]]).filter(q=>DEN(...q)),ig=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const en=(c,f,no)=>LE.find(b=>b!==no&&!b.fuera&&b.g[0]===c&&b.g[1]===f),reyEn=(c,f)=>RE&&RE.en&&RE.g[0]===c&&RE.g[1]===f;
let PEL=[];const peligro=(L,d)=>{const q={L,t:0,d};PEL.push(q);return q},quitaPel=q=>{const i=PEL.indexOf(q);if(i>=0)PEL.splice(i,1)};
const pose=(m,k)=>{m.k=k},brinca=(m,x,z,al=.9,d=.34,su_)=>{const a=[m.x,m.z,m.suelo];return an(d,p=>{m.x=a[0]+(x-a[0])*p;m.z=a[1]+(z-a[1])*p;m.suelo=a[2]+((su_===undefined?a[2]:su_)-a[2])*p;m.y=sin(p*PI)*al;m.sy=p<.15?.86:1.07;m.sx=p<.15?1.12:.95}).then(()=>{m.y=0;an(.15,p=>{m.sy=1-.2*sin(p*PI);m.sx=1+.15*sin(p*PI)}).then(()=>{m.sx=m.sy=1})})};
const hud=()=>{const h=$('.S-hud');if(esta!=='juego'&&esta!=='rey'&&esta!=='pierde'){h.innerHTML='';return}const he=v=>'<svg viewBox="0 0 24 24" class="'+(v?'':'no')+'"><path d="M6 20.5C2.500 15 3 4 12 4s9.500 11 6 16.500" fill="none" stroke="#2a1206" stroke-width="7.500"/><path d="M6 20.500C2.500 15 3 4 12 4s9.500 11 6 16.500" fill="none" stroke="'+(v?'#ffd76a':'#7a5a40')+'" stroke-width="4.200"/></svg>';
 h.innerHTML='<div>'+[0,1,2].map(i=>he(i<vidas)).join('')+'</div><div>'+(esta==='rey'?[0,1,2].map(i=>'<i class="m'+(i<vRey?'':' no')+'"></i>').join(''):Array.from({length:AJ.rayas},(_,i)=>'<i class="r'+(i<cogidas?'':' no')+'"></i>').join(''))+'</div>'};
let txT=0;const cartel=t=>{const e=$('.S-txt');e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(txT);txT=setTimeout(()=>e.classList.remove('on'),2600)};
function leon(ti,c,f){const b=new Mu('leo',ti*4,X(c),Z(f),ti?2.25:1.62);Object.assign(b,{ti,g:[c,f],st:'q',te:.8+rnd()*.9,som:ti?1.25:.95});LE.push(b);return b}
// un leon peon mira, se agacha (la casilla se marca) y salta; el guardaespaldas te enfila y embiste toda la linea
function piensa(b,dt){b.te-=dt;if(b.te>0)return;const A=b.ti?AJ.guarda:AJ.peon,pr=min(.28,sg*.004+cogidas*.03),cal=()=>A.calma[0]+rnd()*(A.calma[1]-A.calma[0])-pr;
 if(b.st==='ko'){b.st='q';pose(b,b.ti*4);b.te=.5;SO.gru();an(.4,p=>{b.tem=1-p});return}
 if(b.st==='q'){const pj=CA.g,li=b.ti&&(b.g[0]===pj[0]||b.g[1]===pj[1]);
  if(li&&rnd()<.8){const d=[Math.sign(pj[0]-b.g[0]),Math.sign(pj[1]-b.g[1])];if(d[0]||d[1]){const L=[];let c=b.g[0]+d[0],f=b.g[1]+d[1];while(DEN(c,f)){L.push([c,f]);c+=d[0];f+=d[1]}b.dir=d;b.L=L;b.st='av';b.te=A.aviso-pr*.4;pose(b,5);b.fl=d[0]<0?1:-1;SO.nudillos();b.pe=peligro(L,b.te);return}}
  const O=[];for(let a=-1;a<2;a++)for(let e=-1;e<2;e++){if(!a&&!e||b.ti&&a&&e)continue;const c=b.g[0]+a,f=b.g[1]+e;if(!DEN(c,f)||en(c,f,b)||LE.some(q=>q!==b&&q.ob&&ig(q.ob,[c,f])))continue;const dd=max(abs(c-pj[0]),abs(f-pj[1])),lin=b.ti&&(c===pj[0]||f===pj[1])?-1.4:0;O.push([dd+lin+rnd()*1.3,c,f])}
  if(!O.length){b.te=.3;return}O.sort((a,c)=>a[0]-c[0]);b.ob=[O[0][1],O[0][2]];b.st=b.ti?'an':'av';if(b.ti){b.te=0;pose(b,4)}else{pose(b,1);b.te=A.aviso-pr*.4;b.pe=peligro([b.ob],b.te);SO.aviso()}b.fl=b.ob[0]>b.g[0]?-1:1;return}
 if(b.st==='an'){const q=b.ob;b.g=q;b.ob=null;b.st='q';b.te=cal();brinca(b,X(q[0]),Z(q[1]),.25,.34).then(()=>SO.cae());return}
 if(b.st==='av'&&!b.ti){quitaPel(b.pe);const q=b.ob;b.st='sa';b.te=9;pose(b,2);const g=gen;SO.zarpa();b.g=q;brinca(b,X(q[0]),Z(q[1]),.85,A.salto).then(()=>{if(g!==gen||b.st!=='sa')return;b.ob=null;suelta('polvo',b.x,.1,b.z,4,.7);pose(b,0);b.fl=1;b.st='q';b.te=cal();if(!saltando&&ig(CA.g,q))herido(b.x<CA.x?1:-1)});return}
 if(b.st==='av'){quitaPel(b.pe);b.st='em';b.te=9;pose(b,6);SO.carga();const L=b.L,g=gen,x0=b.x,z0=b.z,fin=L[L.length-1],n=L.length;let dado=0;b.g=fin;
  an(n/A.vel,p=>{if(b.st!=='em')return;b.x=x0+(X(fin[0])-x0)*p;b.z=z0+(Z(fin[1])-z0)*p;b.y=abs(sin(p*n*2.4))*.12;if(rnd()<.4)suelta('polvo',b.x,.1,b.z,1,.6);if(!dado&&!saltando&&hypot(CA.x-b.x,CA.z-b.z)<.62){dado=1;herido(b.dir[0]||1)}for(const q of LE)if(q!==b&&!q.ti&&q.st!=='ko'&&hypot(q.x-b.x,q.z-b.z)<.6)tumba(q)}).then(()=>{if(g!==gen||b.st!=='em')return;b.y=0;b.fl=1;b.st='ko';b.te=A.ko;pose(b,7);SO.golpe();tie=.2;suelta('polvo',b.x,.3,b.z,8,1);an(.3,p=>{b.sy=1-.25*sin(p*PI);b.sx=1+.2*sin(p*PI)});const o_=en(...fin,b);if(o_)tumba(o_)})}}
// un leon tumbado sale volando a otra casilla y se queda un rato mareado
function tumba(b){if(b.pe)quitaPel(b.pe);b.ob=null;b.st='ko';b.te=b.ti?6:AJ.peon.ko;pose(b,b.ti*4+3);b.fl=1;SO.miau();suelta('polvo',b.x,.3,b.z,6);const L=[];for(let c=0;c<6;c++)for(let f=0;f<6;f++)if(!en(c,f,b)&&!ig(CA.g,[c,f]))L.push([hypot(c-CA.g[0],f-CA.g[1])+rnd()*3,c,f]);L.sort((a,c)=>c[0]-a[0]);b.g=[L[0][1],L[0][2]];brinca(b,X(b.g[0]),Z(b.g[1]),2.1,.5).then(()=>suelta('polvo',b.x,.1,b.z,5));an(.5,p=>{b.ro=p*PI*2}).then(()=>{b.ro=0})}
function herido(d){if(inv>0||esta!=='juego'&&esta!=='rey')return;vidas--;inv=1.8;tie=.36;SO.ay();hud();yo('G');suelta('polvo',CA.x,.6,CA.z,8);const a=CA.x;an(.32,p=>{CA.ro=-d*.4*sin(p*PI);CA.y=.4*sin(p*PI);CA.x=a+d*.18*sin(p*PI)}).then(()=>{CA.ro=0;CA.y=0;CA.x=saltando?CA.x:a});esp(.8).then(()=>{if(CA.k==='G')yo('S')});if(CE)CE.k=5;esp(1).then(()=>{if(CE&&!CE.lista)CE.k=7});if(vidas<=0)pierde()}
const yo=k=>{CA.k=k};
async function pierde(){const g=gen;esta='pierde';SO.musica(0);SO.pierde();yo('G');PEL=[];hud();LE.forEach(b=>{b.st='x';pose(b,b.ti*4);b.te=99});if(RE){RE.st='x';RE.te=99;pose(RE,RE.h==='rey2'?7:0)}SO.risa();an(1.5,p=>{LE.concat(RE||[]).forEach((b,i)=>{b.y=abs(sin(p*PI*4+i))*.25})});await esp(1.7);if(g!==gen)return;corte(faseRey?()=>entraRey(1):partida)}
let faseRey=0;async function corte(f){const g=gen;$('.L-neg').classList.add('on');await esp(.42);if(g!==gen)return;f();$('.L-neg').classList.remove('on')}
/* rayas robadas */
function raya(){const L=[];for(let c=0;c<6;c++)for(let f=0;f<6;f++)if(!en(c,f)&&!ig(CA.g,[c,f])&&!RA.some(r=>ig(r.g,[c,f])))L.push([rnd()*3+min(3.4,hypot(c-CA.g[0],f-CA.g[1])),c,f]);L.sort((a,b)=>b[0]-a[0]);const[,c,f]=L[0],m=new Mu('ray',(cogidas+RA.length)%3,X(c),Z(f),1.15);m.g=[c,f];m.som=.6;m.quieto=1;RA.push(m);an(.4,p=>{m.y=2.6*(1-su(p));m.op=p}).then(()=>{m.li=1})}
function coge(r){RA.splice(RA.indexOf(r),1);SO.raya(cogidas);cogidas++;hud();suelta('brillo',r.x,.7,r.z,9);const a=[r.x,r.z],b=[CE.x,CE.z];r.li=0;an(.75,p=>{r.x=a[0]+(b[0]-a[0])*su(p);r.z=a[1]+(b[1]-a[1])*su(p);r.y=.4+2.4*sin(p*PI);r.ro=p*9;r.op=1-p*p*p;r.sx=r.sy=1-.5*p}).then(()=>{r.quita();if(CE&&!CE.lista){CE.k=7;an(.4,p=>{CE.y=.4*sin(p*PI)})}});
 if(cogidas>=AJ.rayas){faseRey=1;escenaRey();return}if(cogidas+RA.length<AJ.rayas)raya();if(cogidas===3&&!LE.some(b=>b.ti))nuevo(1)}
function nuevo(ti){const Q=[[0,0],[5,0],[2,0],[3,0]].filter(q=>!en(...q)&&!ig(CA.g,q)&&max(abs(q[0]-CA.g[0]),abs(q[1]-CA.g[1]))>1);if(!Q.length)return;const[c,f]=Q[0],b=leon(ti,c,f);b.te=1.5;b.x=(c<3?-1:1)*2;b.z=ZT+1;b.suelo=.9;RE&&pose(RE,2);SO.ruge(.4);esp(.9).then(()=>{if(RE&&!RE.en)pose(RE,1)});brinca(b,X(c),Z(f),1.6,.6,0).then(()=>{SO.cae();suelta('polvo',b.x,.1,b.z,6)})}
/* salto del caballo */
async function mueve(c,f){if(esta!=='juego'&&esta!=='rey')return;if(saltando){cola=[c,f];return}const d=[c-CA.g[0],f-CA.g[1]];if(abs(d[0]*d[1])!==2||!DEN(c,f)){SO.no();return}
 const g=gen,de=CA.g;saltando=1;cola=null;CA.g=[c,f];yo('J');SO.salto();await brinca(CA,X(c),Z(f),1.35,.32);if(g!==gen)return;saltando=0;yo('S');SO.cae();suelta('polvo',CA.x,.08,CA.z,4,.6);
 const b=en(c,f);if(b&&b.st!=='em'){if(b.ti&&b.st!=='ko'){SO.gru();pose(b,5);herido(1);await devuelve(de);if(g!==gen)return;pose(b,4);b.te=max(b.te,.5)}else{golpes++;SO.pisa();tie=.2;yo('V');esp(.35).then(()=>{if(CA.k==='V')yo('S')});tumba(b)}}
 if(reyEn(c,f)&&esta==='rey'){if(RE.st==='espejo'){pegaRey();return}if(RE.st!=='ko'&&RE.st!=='sa'){SO.risa();pose(RE,RE.h==='rey2'?7:0);await devuelve(de);if(g!==gen)return}}
 const r=RA.find(q=>q.li&&ig(q.g,CA.g));if(r&&esta==='juego')coge(r);if(cola&&(esta==='juego'||esta==='rey')){const q=cola;cola=null;mueve(...q)}}
async function devuelve(de){saltando=1;cola=null;let q=de;if(en(...q)||reyEn(...q)){const L=saltos().filter(s=>!en(...s)&&!reyEn(...s));if(L.length)q=L[0]}CA.g=q;an(.36,p=>{CA.ro=p*PI*2}).then(()=>{CA.ro=0});await brinca(CA,X(q[0]),Z(q[1]),1.1,.36);saltando=0;suelta('polvo',CA.x,.1,CA.z,5)}
/* ---------- el Rey Leon ---------- */
const NR=()=>AJ.rey[3-vRey]||AJ.rey[2],rk=k=>pose(RE,k);
function piensaRey(dt){const b=RE;b.te-=dt;if(b.st==='espejo'&&rnd()<dt*9)suelta('brillo',b.x+(rnd()-.5)*1.2,1+rnd()*1.4,b.z+.2,1,.4);if(b.te>0)return;const A=NR(),v=3-vRey;
 if(b.st==='q'){
  if(b.nat>=A.antes+(rnd()<.35?1:0)){b.nat=0;b.st='espejo';b.te=A.espejo;rk(1);SO.presume();SO.brillo();return}
  b.nat++;const r=rnd();
  if(v>0&&r<.18&&!LE.length){SO.ruge(.6);rk(2);b.st='llama';b.te=.8;nuevo(0);return}
  if(r<.58){b.st='agacha';b.rep=v===2?2:v===1&&rnd()<.5?2:1;b.te=A.aviso;rk(3);SO.gru();b.ob=[...CA.g];b.pe=peligro(zona(b.ob),b.te);b.fijo=.24;return}
  b.st='coge';b.te=A.aviso+.14;rk(2);b.sy=1.05;SO.gru();const D=v>1?ORT.concat([[1,1],[1,-1],[-1,1],[-1,-1]]):rnd()<.5||v===0?ORT:[[1,1],[1,-1],[-1,1],[-1,-1]];b.L=[];for(const d of D)for(let n=1;n<6;n++){const q=[b.g[0]+d[0]*n,b.g[1]+d[1]*n];if(DEN(...q))b.L.push([q,n])}b.pe=peligro(b.L.map(q=>q[0]),b.te);return}
 if(b.st==='llama'){b.st='q';b.te=.5;rk(0);return}
 if(b.st==='agacha'){quitaPel(b.pe);const q=b.ob,g=gen;b.st='sa';b.te=9;b.g=q;rk(4);b.fl=q[0]<b.x+2.5?-1:1;SO.zarpa();brinca(b,X(q[0]),Z(q[1]),2.7,.5).then(()=>{if(g!==gen||b.st!=='sa')return;b.fl=1;SO.golpe();tie=.34;suelta('polvo',b.x,.1,b.z,14,1.3);if(!saltando&&zona(q).some(z=>ig(z,CA.g))){herido(CA.x<b.x?-1:1);if(ig(CA.g,q))devuelve(q)}
   zona(q).forEach(z=>{const t=TAB[z[1]*6+z[0]];an(.26,p=>{t.position.y=-.13-.16*sin(p*PI)})});b.rep--;if(b.rep>0){b.st='agacha';b.te=A.aviso*.74;rk(3);b.ob=[...CA.g];b.pe=peligro(zona(b.ob),b.te);b.fijo=.2}else{b.st='q';b.te=.55;rk(b.h==='rey2'?0:0)}});return}
 if(b.st==='coge'){quitaPel(b.pe);b.st='ruge';b.te=.95;b.sy=1;SO.ruge();tie=.3;const g=gen,L=b.L,x0=b.x,z0=b.z;let dado=0;an(.5,p=>{b.sx=1+.1*sin(p*PI*6);b.sy=1+.08*sin(p*PI*6)}).then(()=>{b.sx=b.sy=1});for(const[q,n]of L)esp(n*.065).then(()=>{if(g!==gen)return;const t=TAB[q[1]*6+q[0]];an(.3,p=>{t.position.y=-.13+.26*sin(p*PI)});suelta('onda',X(q[0]),.25,Z(q[1]),1,.5);if(!dado&&!saltando&&ig(q,CA.g)){dado=1;herido(CA.x<x0?-1:1)}});return}
 if(b.st==='ruge'){b.st='q';b.te=.55;rk(0);return}
 if(b.st==='espejo'){b.st='q';b.te=.35;rk(0);SO.risa();return}
 if(b.st==='ko'){b.st='q';b.te=.7;b.nat=0;rk(0);return}}
const zona=q=>[q,...ORT.map(d=>[q[0]+d[0],q[1]+d[1]]).filter(z=>DEN(...z))];
function pegaRey(){const b=RE,g=gen;vRey--;hud();SO.pisa();SO.miau();tie=.4;yo('V');esp(.5).then(()=>{if(CA.k==='V')yo('S')});suelta('pelo',b.x,1.7,b.z,22,1.25);rk(5);b.st='ko';b.te=vRey?2.1:99;PEL=[];if(!vRey){final();return}
 const L=[];for(let c=1;c<5;c++)for(let f=0;f<5;f++)if(!en(c,f))L.push([hypot(c-CA.g[0],f-CA.g[1])+rnd(),c,f]);L.sort((a,c)=>c[0]-a[0]);b.g=[L[0][1],L[0][2]];an(.55,p=>{b.ro=p*PI*2}).then(()=>{b.ro=0});brinca(b,X(b.g[0]),Z(b.g[1]),2.4,.55).then(()=>{if(g!==gen)return;SO.golpe();suelta('polvo',b.x,.1,b.z,10);if(vRey===1){SO.afeita();an(.6,p=>{b.tem=1.6*(1-p);if(rnd()<.6)suelta('pelo',b.x,1.6,b.z,1,.9)}).then(()=>{b.h='rey2';rk(6);SO.ay();cartel('¡MI PELO!')})}else esp(.5).then(()=>{if(b.st==='ko')rk(5)})});SO.musica(1,vRey===1?1.14:1.07)}
/* ---------- aura del rey: dorada = le puedes dar, roja = ahora no ---------- */
const AUR={tx:{}};function aura(){const J=window.AURAJ,b=RE;if(!J)return;if(!AUR.fl){AUR.fl=new T3.Sprite(new T3.SpriteMaterial({map:J.flecha(),transparent:true,depthTest:false,depthWrite:false,fog:false}));AUR.fl.renderOrder=700;AUR.ar=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.MeshBasicMaterial({map:J.aro(),transparent:true,depthWrite:false,fog:false}));AUR.ar.rotation.x=-PI/2;AUR.ar.renderOrder=3;es.add(AUR.fl,AUR.ar)}
 AUR.fl.visible=AUR.ar.visible=false;const on=b&&b.en&&esta==='rey'&&b.st!=='ko',oro=on&&b.st==='espejo';AUR.v=(AUR.v||0)+((on?1:0)-(AUR.v||0))*.25;if(!b)return;
 if(!b.au){b.au=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.MeshBasicMaterial({transparent:true,depthWrite:false,side:T3.DoubleSide,fog:false}));b.au.position.set(0,.486,-.004);b.m.add(b.au)}
 const id=b.h+b.k;if(b.auk!==id){b.auk=id;const i=IM[b.h],w=i.naturalWidth/8,h=i.naturalHeight,t=AUR.tx[id]||(AUR.tx[id]=J.tx(i,w*b.k,w,h));b.au.material.map=t;b.au.material.needsUpdate=true;b.au.scale.set(1+2*J.P*h/w,1+2*J.P,1)}
 b.au.visible=AUR.v>.03;b.au.renderOrder=b.m.renderOrder-1;if(on)b.au.material.color.set(oro?J.ORO:J.ROJO);b.au.material.opacity=AUR.v*b.op*(oro?.86+.14*sin(TI*9):.5+.14*sin(TI*5));
 if(oro&&CA){const c=!saltando&&saltos().some(q=>ig(q,b.g)),y=b.suelo+b.al*.98+.42+.13*abs(sin(TI*7));AUR.ar.visible=true;AUR.ar.position.set(b.x,b.suelo+.05,b.z);AUR.ar.scale.setScalar(1.5+.16*sin(TI*7));AUR.ar.material.opacity=c?1:.6;if(c){AUR.fl.visible=true;AUR.fl.position.set(b.x,b.suelo,b.z).addScaledVector(V3A.set(0,1,0).applyQuaternion(cam.quaternion),y-b.suelo);AUR.fl.scale.setScalar(.85)}}}
const V3A=new T3.Vector3();
/* ---------- lo que dice la cebra: cuantas rayas le faltan ---------- */
let BOC='',bcT=0;const dice=(t,s)=>{BOC=t;bcT=s?TI+s:0},V3B=new T3.Vector3();
function boca(){const e=$('.S-boc');if(bcT&&TI>bcT){BOC='';bcT=0}const f=AJ.rayas-cogidas,t=BOC||(esta==='juego'&&f>0?(f>1?'¡Me faltan '+f+'!':'¡Me falta 1!'):'');if(!t||!CE||CE.op<.5||window.RETON){e.classList.remove('on');return}
 if(e.dataset.t!==t){e.dataset.t=t;e.textContent=t;e.classList.remove('on');void e.offsetWidth}e.classList.add('on');const la=esta==='juego'&&!an_;e.classList.toggle('la',la);V3B.set(CE.x,CE.suelo+CE.y,CE.z).addScaledVector(V3A.set(0,1,0).applyQuaternion(cam.quaternion),CE.al*(la?.62:1.02)).addScaledVector(V3A.set(1,0,0).applyQuaternion(cam.quaternion),la?CE.al*.36:0).project(cam);e.style.left=(V3B.x+1)/2*W+'px';e.style.top=(1-V3B.y)/2*H+'px'}
/* ---------- escenas ---------- */
const limpia=()=>{BOC='';bcT=0;gen++;AN=[];[...MU].forEach(m=>m.quita());LE=[];RA=[];RE=CE=CA=null;PEL=[];saltando=0;cola=null;inv=0;tie=0;sg=0;$('.L-iris').style.display='none';for(let i=0;i<36;i++){TAB[i].position.y=-.13;TAB[i].visible=true}};
const reyTrono=()=>{RE=new Mu('rey',1,0,ZT+.25,2.75);RE.suelo=HT;RE.som=.9;RE.en=0;RE.st='trono';return RE},cebra=()=>{CE=new Mu('ceb',7,an_?-4.3:-2.55,an_?2.6:4.35,2.1);CE.suelo=-.55;return CE},caballo=(c,f)=>{CA=new Mu('yo','S',X(c),Z(f),(pl.al||1.95)*.95);CA.g=[c,f];return CA};
let BO=null;const barco=()=>{if(!TX.bar||o.tierra)return null;const m=new Mu('bar',0,an_?6:2.2,an_?6.6:7.3,an_?3.6:3.1);m.suelo=-.62;m.s.visible=false;m.som=.01;BO=m;return m};
const reto=()=>window.RETO&&RETO(R_,'r','¡RECUPERA|LAS RAYAS!','Esquiva a los leones')||cartel('¡Recupera sus rayas!');
function partida(){limpia();faseRey=0;R_.classList.add('jg');$('.L-sal').classList.remove('on');vidas=AJ.vidas;cogidas=0;vRey=3;esta='juego';CT={x:0,y:.35,z:JZ(),k:1,g:AJ.camara};caballo(3,5);cebra();reyTrono();barco();leon(0,1,1);for(let i=0;i<AJ.alaVez;i++)raya();hud();SO.musica(1)}
async function intro(){limpia();const g=gen,ok=()=>{if(g!==gen)throw 0};esta='intro';hud();R_.classList.remove('jg');$('.L-sal').classList.add('on');vidas=AJ.vidas;cogidas=0;vRey=3;faseRey=0;for(let i=0;i<36;i++)TAB[i].position.y=-2.2;
 const b=barco(),bx=b?b.x:2;reyTrono();caballo(3,5);CA.k='W';CA.z=6.9;CA.suelo=-.35;CA.op=0;cebra();CE.k=6;CE.x=-7;CE.op=0;CT={x:1,y:.1,z:5.2,k:1.45,g:30};
 try{if(!o.tierra)SO.agua();if(b){b.x=bx-8;an(1.7,p=>{b.x=bx-8*(1-su(p))*(1-su(p))})}await esp(o.tierra?.35:1.35);ok();
  CA.x=bx-.35;if(o.tierra){CA.x=2.3;CA.z=8.4;}CA.op=1;CA.suelo=o.tierra?-.55:.1;SO.salto();await brinca(CA,.9,5.0,1.5,.45,-.55);ok();SO.cae();suelta('polvo',CA.x,-.4,CA.z,7);
  // la cebra llega muerta de miedo, sin una sola raya
  CE.op=1;for(let i=1;i<=3;i++){SO.salto();await brinca(CE,-7+i*1.95,4.7,.55,.27);ok()}CA.k='W';CE.k=5;SO.miau();dice('¡Mis rayas!');await esp(.75);ok();CE.k=4;SO.llora();camara(an_?2.6:3,-.95,.75,4.7,.6);await esp(.7);ok();dice('¡Me las han quitado!');CE.k=5;an(.9,p=>{CE.tem=1.2*(1-p);CE.fl=floor(p*5)%2?-1:1}).then(()=>{CE.fl=1;CE.tem=0});await esp(1);ok();CE.k=4;SO.llora();await esp(.9);ok();dice('');
  // y alli arriba esta el ladron, encantado de haberse conocido
  CE.k=7;CE.fl=1;CA.k='N';await camara(an_?1.9:1.75,0,2.7,ZT+.2,1.05);ok();SO.presume();SO.brillo();for(let i=0;i<3;i++)suelta('brillo',(rnd()-.5)*1.6,HT+2+rnd(),ZT+.4,3,.5);await esp(1.15);ok();rk(0);SO.risa();an(.7,p=>{RE.y=abs(sin(p*PI*3))*.14});await esp(.85);ok();rk(2);SO.ruge();tie=.45;onda3(HT+1.7,ZT+.8);await esp(.95);ok();
  // se levanta el tablero y bajan los leones
  casa(.8);rk(1);for(let i=0;i<36;i++){const c=i%6,f=floor(i/6);esp(.05*(5-f)+.035*abs(c-2.5)).then(()=>{if(!(c%2))SO.tabla(i);return an(.34,p=>{TAB[i].position.y=-.13-2.07*(1-(1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2)))})}).then(()=>{TAB[i].position.y=-.13})}
  await esp(.7);ok();const L=[[1,1]].map((q,i)=>{const m=leon(0,...q);m.x=(i?1:-1)*2.2;m.z=ZT+1;m.suelo=.9;m.te=1.6;return brinca(m,X(q[0]),Z(q[1]),1.6,.55,0).then(()=>{SO.cae();suelta('polvo',m.x,.1,m.z,6)})});CA.k='J';CE.fl=1;brinca(CE,an_?-4.3:-2.55,an_?2.6:4.35,.6,.4);await Promise.all([brinca(CA,X(3),Z(5),1.2,.45,0),...L]);ok();CA.k='S';SO.cae();
  esta='juego';sg=0;$('.L-sal').classList.remove('on');R_.classList.add('jg');for(let i=0;i<AJ.alaVez;i++)raya();hud();reto();SO.musica(1)
 }catch(e){if(e!==0)throw e}}
async function escenaRey(){const g=gen,ok=()=>{if(g!==gen)throw 0};esta='escena';hud();R_.classList.remove('jg');PEL=[];cola=null;SO.musica(0);
 try{LE.splice(0).forEach(b=>{if(b.pe)quitaPel(b.pe);pose(b,b.ti*4+(b.ti?0:2));const s=b.x<0?-1:1;b.fl=-s;b.st='x';SO.miau();an(1.1,p=>{b.x+=s*.09;b.y=abs(sin(p*PI*5))*.25;b.op=1-max(0,p-.6)/.4}).then(()=>b.quita())});RA.splice(0).forEach(r=>r.quita());
  await esp(.7);ok();await camara(an_?1.9:1.75,0,2.7,ZT+.2,.7);ok();rk(3);RE.tem=1;SO.gru();await esp(.7);ok();RE.tem=0;rk(2);SO.ruge(1.2);tie=.6;onda3(HT+1.7,ZT+.8);await esp(1.0);ok();casa(.55);rk(4);SO.zarpa();
  let q=[2,1];if(ig(CA.g,q)||zona(q).some(z=>ig(z,CA.g)))q=CA.g[1]>2?[3,0]:[2,5];RE.g=q;await brinca(RE,X(q[0]),Z(q[1]),3.2,.75,0);ok();rk(0);SO.golpe();tie=.55;suelta('polvo',RE.x,.1,RE.z,18,1.5);for(let i=0;i<36;i++)esp(hypot(i%6-q[0],floor(i/6)-q[1])*.05).then(()=>an(.3,p=>{TAB[i].position.y=-.13+.24*sin(p*PI)}));await esp(.5);ok();empiezaRey()
 }catch(e){if(e!==0)throw e}}
const empiezaRey=()=>{vidas=AJ.vidas;RE.en=1;RE.st='q';RE.te=.5;RE.nat=0;esta='rey';hud();R_.classList.add('jg');window.RETO&&RETO(R_,'j','¡GOLPÉALE|3 VECES!','Cuando esté despistado')||cartel('¡Dale cuando esté despistado!');SO.musica(1,1.02)};
function entraRey(){limpia();faseRey=1;vidas=AJ.vidas;vRey=3;cogidas=AJ.rayas;CT={x:0,y:.35,z:JZ(),k:1,g:AJ.camara};caballo(3,5);cebra();barco();RE=new Mu('rey',0,X(2),Z(1),2.75);RE.g=[2,1];R_.classList.add('jg');empiezaRey()}
async function final(){const g=gen,ok=()=>{if(g!==gen)throw 0};esta='final';SO.musica(0);hud();R_.classList.remove('jg');const b=RE;b.en=0;
 try{LE.splice(0).forEach(q=>{if(q.pe)quitaPel(q.pe);q.st='x';pose(q,0)});MU.filter(m=>m.h==='leo').forEach(q=>{an(.8,p=>{q.op=1-p}).then(()=>q.quita())});b.h='rey2';rk(5);SO.afeita();camara(an_?1.7:1.6,b.x*.6,.9,b.z,.6);an(.9,p=>{b.tem=2*(1-p);if(rnd()<.7)suelta('pelo',b.x,1.7,b.z,2,1)});brinca(b,X(2)+.5,Z(1)+.4,1.8,.6);await esp(1.05);ok();b.tem=0;b.h='rey';rk(7);SO.brillo();await esp(.5);ok();SO.llora();cartel('¡Calvo!');
  // sus propios leones se parten de risa
  const Q=[[-2.4,-2.2,0],[2.5,-2.3,0],[-3.3,-.2,1]].map(([x,z,t])=>{const m=new Mu('leo',t*4,x*2.4,z,t?2.25:1.62);brinca(m,x,z,.8,.5).then(()=>an(3,p=>{m.y=abs(sin(p*PI*11+x))*.16}));return m});SO.risitas();await esp(1.5);ok();SO.risitas();
  // se va corriendo tapandose la cabeza
  for(let i=1;i<=3;i++){SO.miau();await brinca(b,b.x+(i<3?.2:.3),b.z-1.75,.7,.3,i>1?i*.5:0);ok()}an(.4,p=>{b.op=1-p}).then(()=>b.quita());
  // las rayas vuelven a la cebra
  camara(an_?1.7:1.55,0,.8,.6,.7);CE.lista=1;CA.k='E';CA.fl=1;brinca(CA,-1.15,.9,.9,.4);for(let i=1,a=[CE.x,CE.z];i<=3;i++){SO.salto();await brinca(CE,a[0]+(.75-a[0])*i/3,a[1]+(.9-a[1])*i/3,.7,.3,0);ok()}CA.k='S';CE.k=7;
  for(let i=0;i<8;i++){const w=i/8*PI*2,r=new Mu('ray',i%3,CE.x+cos(w)*3,CE.z,1);r.quieto=1;r.s.visible=false;an(1,p=>{const q=1-su(p);r.x=CE.x+cos(w+p*5)*3*q;r.y=1+sin(w+p*5)*1.6*q;r.ro=p*8;r.op=min(1,(1-p)*4)}).then(()=>r.quita());SO.raya(i%6)}await esp(.98);ok();CE.k=0;SO.gana();tie=.2;suelta('brillo',CE.x,1,CE.z,26,1.3);an(.6,p=>{CE.sy=1+.25*sin(p*PI*2)*(1-p);CE.sx=1-.2*sin(p*PI*2)*(1-p)});await esp(.75);ok();CE.k=3;SO.brillo();
  await camara(an_?2.3:2.1,CE.x,.95,CE.z,.8);ok();const e=$('.L-iris'),v=(ponCam(),cam.updateMatrixWorld(),new T3.Vector3(CE.x,1.0,CE.z).project(cam)),r=min(W*.44,H*.25);e.style.left=(v.x+1)/2*W+'px';e.style.top=(1-v.y)/2*H+'px';e.style.display='block';await an(.7,p=>{const s=(1-su(p))*hypot(W,H)*2+r*2;e.style.width=e.style.height=s+'px'});ok();$('.L-pre').classList.add('on');esta='premio';
  let k=0;(async()=>{while(vivo&&g===gen){await esp(.7);if(g!==gen||!vivo)return;k++;CE.k=k%3?3:0;an(.4,p=>{CE.y=.22*sin(p*PI)})}})();try{$('.L-seg').focus({preventScroll:true})}catch(_){}
 }catch(e){if(e!==0)throw e}}
/* ---------- montaje ---------- */
function monta(){SOMT=lon(64,64,x=>{const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.6,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
 const tx=i=>{const t=new T3.Texture(i);t.needsUpdate=true;t.generateMipmaps=false;t.minFilter=T3.LinearFilter;return t},tira=(i,n)=>({t:tx(i),n,a:i.naturalWidth/n/i.naturalHeight});TX.rey=tira(IM.rey,8);TX.rey2=tira(IM.rey2,8);TX.leo=tira(IM.leo,8);TX.ceb=tira(IM.ceb,8);if(IM.cebr)for(let n=0;n<6;n++){const c=document.createElement('canvas');c.width=1020;c.height=400;c.getContext('2d').drawImage(IM.cebr,0,-n*400);TX['cr'+n]={...tira(Object.assign(c,{naturalWidth:1020,naturalHeight:400}),3),f:k=>({4:0,5:1})[k]??2}}
 if(pl.k){const L=pl.k.split(''),al={J:'J',G:'G',V:'V',W:'W',E:'E',N:'N',S:'S'};TX.yo={...tira(IM.yo,L.length),f:k=>{const i=L.indexOf(al[k]||k);return i<0?0:i}};if(/toon/.test(pl.u))TX.yo.f=k=>max(0,L.indexOf({J:'6',G:'8',V:'5'}[k]||k))}
 else{TX.yo={v:{},ar:{},f:k=>({E:'E',N:'N',W:'W',J:'E'})[k]||'S'};VI.forEach(k=>{TX.yo.v[k]=tx(IM['y'+k]);TX.yo.ar[k]=IM['y'+k].naturalWidth/IM['y'+k].naturalHeight})}
 {const c=document.createElement('canvas');c.width=3*128;c.height=128;const x=c.getContext('2d');for(let i=0;i<3;i++){x.save();x.translate(i*128+64,64);x.rotate([-.25,.2,0][i]);for(const[l,q]of[[54,'#ffd23f'],[46,'#fff'],[30,'#17120f']]){x.lineWidth=l;x.strokeStyle=q;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(-34,[16,-14,4][i]);x.bezierCurveTo(-12,[-34,30,-26][i],12,[34,-30,30][i],34,[-14,14,-6][i]);x.stroke()}x.restore()}TX.ray=tira(Object.assign(c,{naturalWidth:384,naturalHeight:128}),3)}
 if(IM.batras&&IM.bvela&&IM.bfrente){const c=document.createElement('canvas');c.width=780;c.height=649;const x=c.getContext('2d');x.drawImage(IM.batras,0,0);x.drawImage(IM.bvela,0,0,IM.bvela.naturalWidth/2,IM.bvela.naturalHeight/2,0,0,780,649);x.drawImage(IM.bfrente,0,0);TX.bar=tira(Object.assign(c,{naturalWidth:780,naturalHeight:649}),1)}
 PT={polvo:lon(64,64,x=>{[['#b98652',3],['#f6e2b4',-2]].forEach(([c,d])=>{x.fillStyle=c;[[22,36,14],[42,37,15],[32,25,15]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b+d,r,0,7);x.fill()})})}),pelo:lon(64,64,x=>{for(const[l,c]of[[19,'#4a1c0c'],[11,'#b04a1e'],[4,'#e07a35']]){x.lineWidth=l;x.strokeStyle=c;x.lineCap='round';x.beginPath();x.moveTo(12,46);x.quadraticCurveTo(24,10,52,20);x.stroke()}}),brillo:lon(64,64,x=>{x.fillStyle='#fff6c8';x.translate(32,32);for(let i=0;i<2;i++){x.rotate(PI/2*i);x.beginPath();x.moveTo(-30,0);x.quadraticCurveTo(0,-4,30,0);x.quadraticCurveTo(0,4,-30,0);x.fill()}x.beginPath();x.arc(0,0,7,0,7);x.fill()}),onda:lon(128,128,x=>{for(const[l,c]of[[13,'#c9571e'],[7,'#ffe9b0']]){x.lineWidth=l;x.strokeStyle=c;x.beginPath();x.arc(64,64,52,0,7);x.stroke()}})};
 fondo();mide()}
/* ---------- bucle ---------- */
function paso(dt){TI+=dt;tie=max(0,tie-dt);for(const a of[...AN]){if(!AN.includes(a))continue;a.t+=dt;const p=min(1,a.t/a.d);a.f(p);if(p>=1){const i=AN.indexOf(a);if(i>=0)AN.splice(i,1);a.r()}}
 if(esta==='juego'||esta==='rey'){sg+=dt;inv-=dt;for(const b of[...LE])piensa(b,dt);if(esta==='rey'&&RE){if(RE.st==='agacha'&&RE.te>RE.fijo&&!ig(RE.ob,CA.g)){RE.ob=[...CA.g];if(RE.pe)RE.pe.L=zona(RE.ob)}piensaRey(dt)}}
 PEL.forEach(q=>{q.t+=dt});for(let i=PA.length;i--;){const q=PA[i],s=q.s;q.t+=dt;if(q.t>q.l){es.remove(s);s.material.dispose();PA.splice(i,1);continue}q.vy-=q.g*dt;const f=Math.exp(-1.4*dt);q.vx*=f;q.vz*=f;if(q.ti==='pelo'&&q.vy<-1.4)q.vy=-1.4;s.position.x+=q.vx*dt;s.position.y+=q.vy*dt;s.position.z+=q.vz*dt;if(s.position.y<.05&&q.ti==='pelo')s.position.y=.05;s.material.rotation+=q.r*dt;const u=q.t/q.l;s.scale.setScalar(q.a*(q.ti==='polvo'?.7+u*1.6:q.ti==='onda'?1+u*(q.k||6):1));s.material.opacity=min(1,(1-u)*2.2)}}
function pinta(){ponCam();MOV.forEach(f=>f(TI));if(BO&&MU.includes(BO)){BO.y=.06*sin(TI*1.7);BO.ro=.03*sin(TI*1.2)}RA.forEach(r=>{if(r.li){r.y=.26+.1*sin(TI*3.4+r.fa);r.ro=.16*sin(TI*2+r.fa)}});if(RE&&RE.st==='trono'&&esta==='juego'&&rnd()<.03)suelta('brillo',RE.x-.8+rnd()*.4,HT+1.9,RE.z+.3,1,.3);
 if(CE&&TX.cr0)CE.h=CE.k===4||CE.k===5||CE.k===7?'cr'+min(5,floor(cogidas/AJ.rayas*5)):'ceb';MU.forEach(m=>m.pinta(TI));aura();boca();if(CA)CA.m.visible=CA.op>.01&&!(inv>.15&&floor(TI*14)%2&&(esta==='juego'||esta==='rey'));
 const ju=(esta==='juego'||esta==='rey')&&CA,L=ju&&!saltando?saltos():[],q=1+.08*sin(TI*5);HINT.forEach(h=>{h.visible=false});L.forEach(([c,f])=>{const h=HINT[f*6+c];h.visible=true;h.scale.setScalar(q);h.position.y=TAB[f*6+c].position.y+.152;h.material.color.set(reyEn(c,f)&&RE.st==='espejo'?0xffe14a:0xffffff);if(reyEn(c,f)&&RE.st==='espejo')h.scale.setScalar(1.5*q)});
 DAN.forEach(h=>{h.visible=false});for(const p of PEL)for(const[c,f]of p.L){const h=DAN[f*6+c],u=cl(p.t/p.d);h.visible=true;h.position.y=TAB[f*6+c].position.y+.144;h.material.opacity=.35+.6*u*(.75+.25*sin(TI*(14+u*22)));h.scale.setScalar(.7+.3*min(1,u*3))}
 rr.render(es,cam)}
let ul=performance.now();function cuadro(n){if(!vivo)return;const dt=min(.05,(n-ul)/1000);ul=n;if(!window.SABMANO){if(!document.hidden&&!window.RETON)paso(max(0,dt));pinta()}requestAnimationFrame(cuadro)}
/* ---------- mandos ---------- */
const V3=new T3.Vector3(),PP=(x,y,z)=>{V3.set(x,y,z).project(cam);return[(V3.x+1)/2*W,(1-V3.y)/2*H]};let t0=0;
const toca=e=>{if(e.target.closest('button'))return;if(esta==='intro'){if(TI-t0>.6)salta();return}if(esta!=='juego'&&esta!=='rey'||!CA)return;const r=cv.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top;let m=null,d=1e9;
 for(const q of saltos()){const p=PP(X(q[0]),0,Z(q[1])),w=PP(X(q[0])+1,0,Z(q[1]))[0]-p[0],al=reyEn(...q)?1.3:en(...q)?.8:0,k=min(hypot((a-p[0])/w,(b-p[1])/(w*.8)),al?hypot((a-p[0])/w,(b-p[1]+w*al*.7)/(w*(.7+al*.5))):9);if(k<d){d=k;m=q}}if(m&&d<.85)mueve(...m);else if(!saltando)SO.no()};
function salta(){if(esta!=='intro')return;esta='corta';gen++;AN=[];corte(()=>{partida();reto()})}
R_.addEventListener('pointerdown',toca);addEventListener('resize',mide);const tecla=e=>{if(e.key==='Escape'){if(esta==='intro')salta();else if(esta!=='premio')o.sale()}};addEventListener('keydown',tecla);
$('.L-atr').onclick=()=>{if(esta!=='premio'&&esta!=='sale'){esta='sale';SO.musica(0);o.sale()}};$('.L-ret').onclick=()=>{if(esta==='juego'||esta==='rey'){SO.musica(0);faseRey?entraRey():partida()}};$('.L-seg').onclick=()=>{if(esta==='premio'){esta='sale';o.gana()}};
return{carga:carga.then(()=>{t0=TI;requestAnimationFrame(cuadro);if(QUIETO){partida();reto()}else intro()}),
 fin(){vivo=false;gen++;AN=[];removeEventListener('resize',mide);removeEventListener('keydown',tecla);SO.fin();es.traverse(m=>{m.geometry&&m.geometry.dispose();if(m.material){m.material.map&&m.material.map.dispose();m.material.dispose()}});rr.dispose();try{rr.forceContextLoss()}catch(e){}},
 dbg:{AJ,pp:d=>PP(X(d[0]),0,Z(d[1])),paso,pinta,mueve,saltos,partida,entraRey,salta,escenaRey,final,pegaRey,info:()=>rr.info.render,est:()=>({esta,vidas,cogidas,vRey,sg,g:CA&&CA.g,saltando,inv,rey:RE&&{st:RE.st,g:RE.g,te:RE.te,k:RE.k},l:LE.map(b=>({ti:b.ti,g:b.g,st:b.st})),ra:RA.filter(r=>r.li).map(r=>r.g),pel:PEL.map(p=>[p.L,p.d-p.t])}),set:q=>{if(q.v!==undefined)vidas=q.v}}}};
