/* ===== Los creditos del final =====
 Primero el concierto con todas las skins y los nombres subiendo; despues tu caballo, de espaldas, mirando todos los mundos.
 Todo se dibuja en unidades de 1000 de alto, centradas en x=0; en vertical solo se ve la franja central. CREDITOS({fin}) */
window.CREDITOS=function(o){
 const D1=46.08,D2=23.04; // segundos de cada parte (a compas de su cancion)
 const cv=document.createElement('div');cv.id='cover';cv.className='cred';cv.innerHTML='<h2 class="logo" id="cvT"><small>The Knight\'s</small><b>Journey</b></h2><div id="cvR"></div><div id="cvE">GRACIAS POR JUGAR</div><div id="cvS">saltar</div><div id="cvN"></div>';document.body.appendChild(cv);
 const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,S=Math.sin,PI=Math.PI,F=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const c=document.createElement('canvas');c.id='cvC';cv.insertBefore(c,cv.firstChild);const x=c.getContext('2d'),T=document.getElementById('cvT'),E2=document.getElementById('cvE');
 const CAJ={"lava": [-1000.0, -304.7, 2000.0, 476.7], "nieve": [-1000.0, -270.7, 2000.0, 457.3], "desierto": [-1000.0, -222.7, 2000.0, 389.3], "mar": [-1000.0, -202.0, 2000.0, 350.7], "jardin": [-1000.0, -258.7, 2000.0, 442.0], "roca": [-304.0, -102.7, 642.7, 507.3], "tarima": [-1000.0, -469.3, 2000.0, 779.3], "barco": [-100.0, -181.3, 200.7, 196.0], "peon": [-63.3, -178.7, 126.7, 205.3]},I={},im=(u)=>I[u]||(I[u]=Object.assign(new Image(),{src:u})),ok=i=>i&&i.complete&&i.naturalWidth>0,L=n=>im('mapa/p-'+n+'.webp');
 let W=0,H=0,s=1,cx=0,y0=0,asp=1,px=0,py=0,tx=0,ty=0,last=-9e9,done=0,tE=0,esc=1,tC=0,raf=0;
 function fit(){const D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;s=Math.max(H/1000,W/1960)*D;cx=W*D/2;y0=H*D-1000*s;asp=cl(W/H/.46,1,2.6)}fit();addEventListener('resize',fit);
 // capa(nombre,y,profundidad): las lejanas se mueven menos
 const capa=(n,y,d,ex)=>{const i=L(n),b=CAJ[n];if(ok(i))x.drawImage(i,b[0]*1.02+px*d+(ex||0),b[1]+y+py*d*.4,b[2]*1.02,b[3])};
 const spr=(i,X,Y,h,o)=>{if(!ok(i))return;o=o||{};const sw=o.w||i.naturalWidth,sh=i.naturalHeight,w=h*sw/sh;x.save();x.translate(X,Y);if(o.r)x.rotate(o.r);x.scale(o.sx||1,o.sy||1);x.drawImage(i,(o.k||0)*sw,0,sw,sh,-w/2,-h*(o.p||.97),w,h);x.restore()};
 const sombra=(X,Y,w,a)=>{x.save();x.translate(X,Y);x.scale(1,.26);const g=x.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,'rgba(8,6,28,'+a+')');g.addColorStop(.6,'rgba(8,6,28,'+a*.6+')');g.addColorStop(1,'rgba(8,6,28,0)');x.fillStyle=g;x.fillRect(-w,-w,2*w,2*w);x.restore()};
 const luz=(X,Y,r,col,a)=>{x.save();x.globalCompositeOperation='lighter';x.globalAlpha=a;const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r);x.restore()};
 const skin=(id,k)=>{try{const q=SKINS[id].src;return im(q[k]||q.S)}catch(_){return null}},mia=()=>{try{return SKIN}catch(_){return'marble'}};
 const az=(n)=>{const v=S(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};
 const EST=Array.from({length:150},(_,i)=>[az(i)*2100-1050,Math.pow(az(i+500),1.5)*520,.6+az(i+900)*1.9,az(i+77)*7]);
 function cielo(col){const g=x.createLinearGradient(0,-20,0,700);col.forEach(([p,k])=>g.addColorStop(p,k));x.fillStyle=g;x.fillRect(-1100,-1100,2200,2200)}
 /* --- música: una canción por escena; cada una sigue donde se quedó --- */
 const BPM=125,FASE=.032,CAN=['viaje','banda'].map(n=>({u:'audio/'+n+'.mp3',b:null,o:0,s:null})),VOL=[.62,.42];let son=0,RO=null;
 const hay=()=>{try{return SET.sound&&SET.music!==false}catch(_){return false}};
 const pide=k=>{const q=CAN[k];if(q.p)return;q.p=1;try{fetch(q.u).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>{const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,d=r=>new O(2,r,r);let c2;try{c2=d(32000)}catch(_){c2=d(44100)}c2.decodeAudioData(a,b=>{q.b=b;if(son&&!done&&esc===k)toca(k)},()=>{})}).catch(()=>{})}catch(_){}};
 function pos(k){const q=CAN[k];return q.s?(q.o+ac.currentTime-q.t)%q.b.duration:null}
 function para(k,d){const q=CAN[k];if(!q.s)return;const s0=q.s,g=q.g,t=ac.currentTime;q.o=pos(k);q.s=null;try{g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+d);s0.stop(t+d+.05)}catch(_){}}
 function toca(k){const q=CAN[k];pide(k);if(!son||!q.b||q.s||!ac)return;try{const s0=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s0.buffer=q.b;s0.loop=true;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(VOL[k],t+(q.o?.5:.12));s0.connect(g).connect(OUT);s0.start(t,q.o);Object.assign(q,{s:s0,g,t})}catch(_){}}
 /* --- el viaje --- */
 const CAM=[[-104,782,30,5],[96,742,25,5],[88,690,19,4],[104,650,15,4],[58,618,13,4],[14,588,12,3],[46,562,10,3],[6,541,9,3],[30,513,8,2],[-4,490,7,2],[24,467,6,1],[-2,446,5.4,1]]; // x,y,radio,capa
 function paso(k,t){CAM.forEach(([X,Y,r,q],i)=>{if(q!==k)return;const d=[0,10,16,24,34,48][q],u=(t*1.6-i*.34)%5.2,b=u>0&&u<1.1?S(u/1.1*PI):0,Z=X+px*d,Q=Y+py*d*.4;x.fillStyle='#0004';x.beginPath();x.ellipse(Z+r*.1,Q+r*.34,r*1.08,r*.5,0,0,7);x.fill();x.fillStyle=i%2?'#8d6a1a':'#6c6f80';x.beginPath();x.ellipse(Z,Q+r*.2,r,r*.46,0,0,7);x.fill();x.fillStyle=b?'rgb('+(244+11*b)+','+(236-20*b)+','+(215-120*b)+')':i%2?'#ffd257':'#f4ecd9';x.beginPath();x.ellipse(Z,Q,r,r*.46,0,0,7);x.fill();x.strokeStyle='#ffffffb0';x.lineWidth=r*.08;x.beginPath();x.ellipse(Z,Q,r*.72,r*.32,0,0,7);x.stroke();if(b)luz(Z,Q,r*2.6,'#ffd45a',.65*b)})}
 function viaje(t,e){
  cielo([[0,'#0a0d2e'],[.2,'#1d1c58'],[.38,'#59307f'],[.52,'#c2577e'],[.64,'#ff9a5a'],[1,'#ffd08a']]);
  EST.forEach(([a,b,r,f])=>{x.globalAlpha=(1-b/540)*(.55+.45*S(t*1.6+f));x.fillStyle='#fff';x.beginPath();x.arc(a+px*4,b,r,0,7);x.fill()});x.globalAlpha=1;
  // planeta con aro ajedrezado y luna
  {const X=-128+px*6,Y=226;x.save();x.translate(X,Y);x.rotate(-.35);const g=x.createLinearGradient(-26,-26,26,26);g.addColorStop(0,'#ffb46b');g.addColorStop(.55,'#d9548c');g.addColorStop(1,'#5a2a8a');const gi=t*.12%(PI/6),aro=(a,b)=>{for(let i=a;i<b;i++){x.strokeStyle=i%2?'#1a1838':'#fff';x.lineWidth=8;x.beginPath();x.ellipse(0,0,50,13,0,i/24*2*PI+gi,(i+1)/24*2*PI+gi);x.stroke()}};x.save();x.beginPath();x.rect(-80,-60,160,60);x.clip();aro(0,24);x.restore();x.fillStyle=g;x.beginPath();x.arc(0,0,27,0,7);x.fill();x.save();x.beginPath();x.rect(-80,0,160,60);x.clip();aro(0,24);x.restore();x.restore();
   x.fillStyle='#e9ecf8';x.beginPath();x.arc(520+px*6,190,46,0,7);x.fill();x.fillStyle='#c6cce2';[[505,178,10],[536,205,13],[530,170,6]].forEach(([a,b,r])=>{x.beginPath();x.arc(a+px*6,b,r,0,7);x.fill()})}
  luz(px*10,300,330,'#ff8a3c',.42+.08*S(t*2.1));
  // el cohete despega del volcán
  {const u=(t+1.2)%9/5.2;if(u<1){const p=u*u,X=px*10+8+150*p,Y=300-430*p,a=.32*Math.min(1,u*1.7);x.save();for(let i=0;i<26;i++){const q=p-i*.013*(1+u);if(q<0)break;const f=i/26,A=px*10+8+150*q-4*S(i*2.1+t*3)*f*3,B=300-430*q+34;x.globalAlpha=.55*(1-f);x.fillStyle=f<.12?'#ffe27a':f<.25?'#ff9a3c':'#f3e9f7';x.beginPath();x.arc(A,B,4+f*15,0,7);x.fill()}x.restore();const i=im('mapa/cohete.webp');if(ok(i)){x.save();x.translate(X,Y);x.rotate(a);x.drawImage(i,1800,0,300,680,-20,-52,40,91);x.restore()}luz(X-10,Y+44,46,'#ffb347',.9)}}
  capa('lava',512,10);
  luz(px*10,236,70+6*S(t*5),'#ffcf4a',.6);for(let i=0;i<16;i++){const q=(t*.35+az(i))%1,X=px*10+(az(i+9)-.5)*70*(1+q*2.4)+S(t*2+i)*6,Y=232-q*120;x.globalAlpha=(1-q)*.95;x.fillStyle=i%2?'#ffd24a':'#ff7a2a';x.fillRect(X,Y,3.4,3.4)}x.globalAlpha=1;
  paso(1,t);
  capa('nieve',566,16);paso(2,t);x.fillStyle='#fff';for(let i=0;i<70;i++){const q=(t*(.1+az(i)*.1)+az(i+4))%1;x.globalAlpha=.85*S(q*PI);x.beginPath();x.arc((az(i+31)*1500-750)+S(t+i)*10+px*16,360+q*160,1.1+az(i+8)*1.5,0,7);x.fill()}x.globalAlpha=1;
  
  capa('desierto',632,24);paso(3,t);
  capa('mar',706,34);x.strokeStyle='#ffffffb0';x.lineWidth=2;x.lineCap='round';for(let i=0;i<34;i++){const q=(t*.22+az(i))%1,X=az(i+50)*1700-850+px*34+q*16,Y=642+az(i+70)*110;x.globalAlpha=S(q*PI)*.75;x.beginPath();x.moveTo(X-9,Y);x.quadraticCurveTo(X,Y-3.5,X+9,Y);x.stroke()}x.globalAlpha=1;
  {const b=CAJ.barco,i=L('barco'),X=((t*9+330)%1500)-750;if(ok(i)){x.save();x.translate(X+px*34,700+2.5*S(t*1.7));x.rotate(.05*S(t*1.3));x.scale(.36,.36);x.drawImage(i,b[0],b[1],b[2],b[3]);x.restore()}}
  paso(4,t);
  x.strokeStyle='#fff';x.lineWidth=2.6;for(let i=0;i<5;i++){const X=((t*(20+i*3)+i*260)%1500)-750,Y=606+i%3*17+S(t+i)*7,a=S(t*7+i*2)*5;x.beginPath();x.moveTo(X-9,Y-a);x.quadraticCurveTo(X-3,Y-4,X,Y);x.quadraticCurveTo(X+3,Y-4,X+9,Y-a);x.stroke()}
  capa('jardin',838,48);paso(5,t);
  for(let i=0;i<6;i++){const X=(az(i)*900-450)+S(t*.7+i*2)*46+px*48,Y=800+S(t*1.1+i*3)*22+i*7,a=Math.abs(S(t*9+i));x.fillStyle=['#ffd84a','#ff7ab0','#fff'][i%3];x.beginPath();x.ellipse(X-4*a,Y,5*a+.6,6,-.3,0,7);x.ellipse(X+4*a,Y,5*a+.6,6,.3,0,7);x.fill()}
  // sombra suave antes del risco y risco
  {const g=x.createLinearGradient(0,790,0,1000);g.addColorStop(0,'#1a2a1000');g.addColorStop(1,'#0c1420c0');x.fillStyle=g;x.fillRect(-1100,790,2200,220)}
  capa('roca',880,70);
  const u=e?F((e-.05)/.5):0,X=px*70+(-10)*(1-u)+(-96+px*48)*u*0+u*-90,Y=896-u*150-(e?S(u*PI)*150:0),h=312*(1-.62*u),r=RM?0:S(t*1.9);sombra(px*70-6-u*90,894-u*146,92*(1-.5*u),.5*(1-.4*u));
  const k=mia();spr(skin(k,'N'),X,Y,h,{sy:1+.012*r,sx:1-.008*r,r:.012*S(t*1.1)});
  // brisa con pétalos por delante
  for(let i=0;i<12;i++){const q=(t*.09*(1+az(i))+az(i+3))%1,X=-560+q*1150,Y=520+az(i+20)*460+S(t*1.4+i)*30+q*60;x.save();x.translate(X,Y);x.rotate(t*1.5+i);x.globalAlpha=.85*S(q*PI);x.fillStyle=i%3?'#ffb7d2':'#fff';x.beginPath();x.ellipse(0,0,6.5,3.4,0,0,7);x.fill();x.restore()}}
 /* --- la banda --- */
 const B=t=>{const p=pos(1);return p===null?t*BPM/60:(p-FASE)*BPM/60}; // pulsos: con la canción sonando, van a su compás
 function foco(X,Y,a,w,col,al){x.save();x.globalCompositeOperation='lighter';x.translate(X,Y);x.rotate(a);const g=x.createLinearGradient(0,0,0,860);g.addColorStop(0,col);g.addColorStop(1,col+'00');x.globalAlpha=al;x.fillStyle=g;x.beginPath();x.moveTo(-7,0);x.lineTo(7,0);x.lineTo(w,860);x.lineTo(-w,860);x.fill();x.restore()}
 function banda(t,e){
  const b=B(t),fr=b-Math.floor(b),n=Math.floor(b),gol=Math.exp(-fr*5),bot=(i,k)=>{const q=(b+(i||0))%1;return{sy:1+(k||.05)*(S(q*PI)-.45),sx:1-(k||.05)*.7*(S(q*PI)-.45)}},salto=(i,h)=>-(h||16)*Math.abs(S((b+(i||0))*PI/1)),z=cl(asp,1,1.75),up=e?F(e/.4)*60:0;
  cielo([[0,'#120a35'],[.3,'#3a1467'],[.55,'#8a1f7d'],[.78,'#ff5f6d'],[1,'#ffb04a']]);
  EST.forEach(([a,c1,r,f],i)=>{if(i%2)return;x.globalAlpha=(1-c1/540)*(.4+.6*S(t*2+f));x.fillStyle='#fff';x.beginPath();x.arc(a,c1,r,0,7);x.fill()});x.globalAlpha=1;
  luz(0,520,520,'#ff4f9a',.35+.2*gol);
  foco(-190*z,30,-.32+.2*S(t*.9),90,'#5fd8ff',.42);foco(190*z,30,.32+.2*S(t*.8+2),90,'#ff6bd0',.42);foco(0,10,.24*S(t*.7+1),110,'#ffe27a',.34);if(z>1.2){foco(-470,20,-.25+.25*S(t*.6),100,'#a07bff',.4);foco(470,20,.25+.25*S(t*.65+1),100,'#7bffb8',.34)}
  capa('tarima',800,14);const o=px*14;
  // altavoces que laten
  [[-360,.55],[360,.55],[-620,.7],[620,.7],[-870,.6],[870,.6]].forEach(([X,k])=>luz(X*1.02+o,520,80*k+40*gol,'#a07bff',.35*gol));
  // llamaradas
  const ll=n%8<2?1-((n%8+fr)/2):0;if(ll>0)[-1,1].forEach(q=>{const X=q*(z>1.2?300:212)+o;for(let i=0;i<20;i++){const p=(t*2.4+az(i+q))%1;x.globalAlpha=(1-p)*Math.min(1,ll*2);x.fillStyle=p<.3?'#fff3b0':p<.6?'#ffb02e':'#ff5a1c';x.beginPath();x.arc(X+S(i*3+t*9)*(5+12*p),700-p*230*ll,16*(1-p)+3,0,7);x.fill()}x.globalAlpha=1;luz(X,600,170,'#ff8a2a',.6*ll)});
  // fila de atrás
  const de=[['zebra',-172,640,.2,182],['unicorn',-90,634,.6,190],['mex',92,634,.4,196],['pixel',176,640,0,180]];de.forEach(([id,X,Y,d,h])=>{X=X*z+o;sombra(X,Y,46,.5);spr(skin(id,'S'),X,Y+salto(d,12)-up,h,Object.assign(bot(d,.06),{r:.05*S((b+d)*PI)}))});
  sombra(o,628,54,.5);spr(skin('gold','S'),o,626+salto(.5,9)-up,226,Object.assign(bot(.5,.05),{r:.035*S(b*PI)}));
  // delante: cartoon, gamberro y metalero
  {const X=-150*z+o,q=[6,7,6,7,8,5,6,9][n%8];sombra(X,858,62,.55);spr(im('mapa/toon.webp'),X,860+(q===5||q===9?-18*S(fr*PI):0)-up,262,Object.assign(bot(0,.05),{k:e?5:q,w:340,p:.985}))}
  {const X=146*z+o,m=n%8,v=m>=4&&m<6?(m-4+fr)/2:-1,al=v>=0?S(v*PI)*150:0;sombra(X,858,70*(1-al/320),.55);const i=im('mapa/rudo.webp'),k=e?8:v>=0?6:m===6?8:m===7?7:fr<.1?10:fr<.2?11:0;if(v>=0){x.save();x.translate(X,850-al-120);x.rotate(F(v)*2*PI);x.translate(0,120);spr(i,0,0,268,{k,w:340,p:.985});x.restore()}else spr(i,X,860-up,258,Object.assign(bot(0,.04),{k,w:340,p:.985}))}
  {const X=o,q=[5,6,5,6,7,7,8,8][n%8],ju=q<7?-34*S(fr*PI):0;luz(X,760,210,'#ff7a2a',.34+.2*gol);sombra(X,906,104,.6);spr(im('mapa/metal.webp'),X,908+ju-up,392,{k:e?8:q,w:340,p:.985,r:q===7?.05*S(t*13):0,sy:1+.02*S(fr*PI)})}
  // notas
  x.textAlign='center';for(let i=0;i<14;i++){const q=(t*.16+az(i))%1,X=(az(i+40)-.5)*(420*z)+S(t*1.6+i)*22,Y=760-q*560;x.globalAlpha=S(q*PI)*.95;x.font='700 '+(22+az(i+5)*22)+'px Georgia,serif';x.fillStyle=['#ffe27a','#7fe8ff','#ff8ad0','#fff'][i%4];x.fillText('♪♫♩♬'[i%4],X,Y)}x.globalAlpha=1;
  // público de peones
  const i=L('peon'),P=CAJ.peon;if(ok(i))for(let f=0;f<2;f++)for(let j=-14;j<15;j++){const X=(j+(f?.5:0))*74+px*(50+f*30),d=az(j+f*40+60),Y=(f?1062:1016)+salto(d*.35+(j&1)*.5,20),k=.72+f*.2;x.drawImage(i,X+P[0]*k,Y+P[1]*k,P[2]*k,P[3]*k)}
  {const g=x.createLinearGradient(0,880,0,1000);g.addColorStop(0,'#0a061c00');g.addColorStop(1,'#0a061ce8');x.fillStyle=g;x.fillRect(-1100,880,2200,130)}
  if(gol>.7&&n%8===6){x.globalAlpha=(gol-.7)*1.1;x.fillStyle='#fff';x.fillRect(-1100,-100,2200,1200);x.globalAlpha=1}}
 /* --- escenarios 3D: la luz y las sombras vienen calculadas de Blender (mapa/l-*.webp) y aquí solo se mueve la cámara --- */
 let G3=null,GE=0;
 const TONO='vec3 tono(vec3 c){c*=.933;float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24;float n=1.-d*d/(p+d-.76);c*=n/p;float g=1.-1./(.15*(p-n)+1.);return mix(c,vec3(n),g);}vec4 sale(vec3 c,float a){c=tono(max(c,0.));return vec4(mix(12.92*c,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c)),a);}';
 function monta3(){ // devuelve el motor cuando THREE existe
  if(G3||GE||typeof THREE==='undefined')return;const H3=THREE,k=document.createElement('canvas');k.id='cvG';let R3;
  try{R3=new H3.WebGLRenderer({canvas:k,antialias:true,alpha:false,powerPreference:'high-performance'})}catch(_){GE=1;return}
  cv.insertBefore(k,c);const g=G3={k,R:R3,E:[null,null],ok:[0,0],cam:new H3.PerspectiveCamera(50,1,.1,400)};
  g.fit=()=>{const D=Math.min(2,devicePixelRatio||1,Math.sqrt(2.6e6/(innerWidth*innerHeight)));R3.setPixelRatio(D);R3.setSize(innerWidth,innerHeight,false);g.cam.aspect=innerWidth/innerHeight;g.cam.updateProjectionMatrix()};g.fit();addEventListener('resize',g.fit);
  k.addEventListener('webglcontextlost',e=>{e.preventDefault();g.ok=[0,0];k.style.display='none'})}
 const tex=(u,li)=>{const t=new THREE.TextureLoader().load(u);t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=4;t.flipY=true;return t};
 const FOG='uniform vec3 fc;uniform vec3 fr;';
 function matL(t,U){return new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:Object.assign({m:{value:t}},U),extensions:{derivatives:true},
  vertexShader:'attribute vec3 col;attribute float ti;varying vec3 vc;varying vec2 vu;varying float vt;varying vec3 w;varying float d;void main(){vc=col*col;vu=uv;vt=ti;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;vec4 q=viewMatrix*p;d=length(q.xyz);gl_Position=projectionMatrix*q;}',
  fragmentShader:'uniform sampler2D m;uniform float t;uniform vec3 ex;'+FOG+'varying vec3 vc;varying vec2 vu;varying float vt;varying vec3 w;varying float d;'+TONO+'void main(){vec3 l=texture2D(m,vu).rgb;l=l*l*3.;vec3 c=vc*l;if(vt>2.5)c=w.z<-3.25&&w.z>-3.55&&length(w.xy-vec2(0.,4.1))<3.1?mix(vec3(.82,.05,.13),vec3(1.,.5,.07),smoothstep(1.4,6.6,w.y))*.92:vc*2.2;else if(vt>1.5)c=vc*(1.45+.3*sin(t*2.+w.x*.9+w.z*.6));else if(vt>.5){vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(n.y<0.)n=-n;float f=t*1.3;n=normalize(n+vec3(.16*sin(w.x*2.6+f)+.1*sin(w.z*5.-f*1.7),0.,.16*sin(w.z*2.1+f*1.2)+.1*sin(w.x*4.3+f)));vec3 v=normalize(cameraPosition-w),r=reflect(-v,n);float fz=.03+.6*pow(1.-max(dot(n,v),0.),4.);vec3 sk=mix(vec3(.95,.42,.2),vec3(.35,.1,.34),clamp(r.y*2.2,0.,1.));float sh=clamp(dot(l,vec3(.333))*1.1-.18,0.,1.);c=c*.92+sk*fz+vec3(1.,.72,.42)*pow(max(dot(r,normalize(vec3(-.78,.42,-.46))),0.),46.)*2.2*sh;}float f=clamp((d-fr.x)/fr.y,0.,1.)*fr.z;c=mix(c,fc,f)*ex;gl_FragColor=sale(c,1.);}'})}
 const b64=(s0,T)=>{const b=atob(s0),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
 function malla(q){const g=new THREE.BufferGeometry(),P=b64(q.p,Uint16Array),n=q.n*3,V=new Float32Array(n*3),c0=b64(q.c,Uint8Array),k0=b64(q.k,Uint8Array),C=new Uint8Array(n*3),K=new Uint8Array(n);for(let i=0;i<n*3;i++)V[i]=q.lo[i%3]+(q.hi[i%3]-q.lo[i%3])*P[i]/65535;for(let i=0;i<n;i++){const f=i/3|0;K[i]=k0[f];for(let j=0;j<3;j++)C[i*3+j]=c0[f*3+j]}
  g.setAttribute('position',new THREE.BufferAttribute(V,3));g.setAttribute('uv',new THREE.BufferAttribute(b64(q.u,Uint16Array),2,true));g.setAttribute('col',new THREE.BufferAttribute(C,3,true));g.setAttribute('ti',new THREE.BufferAttribute(K,1));g.computeBoundingSphere();return g}
 // piezas que se mueven: luz sencilla de atardecer
 const matS=(col,U,em)=>new THREE.ShaderMaterial({uniforms:Object.assign({c0:{value:new THREE.Color(...col)},em:{value:em||0}},U),extensions:{derivatives:true},vertexShader:'varying vec3 w;varying float d;void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\np=modelMatrix*p;w=p.xyz;vec4 q=viewMatrix*p;d=length(q.xyz);gl_Position=projectionMatrix*q;}',
  fragmentShader:'uniform vec3 c0;uniform float em;uniform vec3 ex,sd,sc,am,an;'+FOG+'varying vec3 w;varying float d;'+TONO+'void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));vec3 c=c0*(em+(1.-min(em,1.))*(mix(an,am,n.y*.5+.5)+sc*max(dot(n,sd),0.)));float f=clamp((d-fr.x)/fr.y,0.,1.)*fr.z;gl_FragColor=sale(mix(c,fc,f)*ex,1.);}'});
 const matT=(t,U,l,k)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:Object.assign({m:{value:t},al:{value:1},l:{value:new THREE.Vector3(...l)},r0:{value:new THREE.Vector4(0,0,1,1)}},U),vertexShader:'uniform vec4 r0;varying vec2 u;varying float d;void main(){u=r0.xy+uv*r0.zw;vec4 q=modelViewMatrix*vec4(position,1.);d=length(q.xyz);gl_Position=projectionMatrix*q;}',
  fragmentShader:'uniform sampler2D m;uniform vec3 l;uniform float al;uniform vec3 ex;'+FOG+'varying vec2 u;varying float d;'+TONO+'void main(){vec4 c=texture2D(m,u);if(c.a<.02)discard;vec3 k=pow(c.rgb,vec3(2.2))*l;float f=clamp((d-fr.x)/fr.y,0.,1.)*fr.z;gl_FragColor=sale(mix(k,fc,f)*ex,c.a*al);}'});
 let TB=null;const texB=()=>{if(TB)return TB;const q=document.createElement('canvas');q.width=q.height=128;const y=q.getContext('2d'),r=y.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.42)');r.addColorStop(.6,'rgba(255,255,255,.1)');r.addColorStop(1,'rgba(255,255,255,0)');y.fillStyle=r;y.fillRect(0,0,128,128);return TB=new THREE.CanvasTexture(q)};
 const halo=(E,X,Y,Z,s0,col,o)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:texB(),color:col,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:true}));m.position.set(X,Y,Z);m.scale.setScalar(s0);E.add(m);return m};
 function cielo3(E,R0,U,est){const g=new THREE.SphereGeometry(200,32,24),m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:Object.assign({p:{value:R0.map(r=>new THREE.Vector4(...r[1],r[0]))},t:U.t},{ex:U.ex}),vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform vec4 p[6];uniform vec3 ex;varying vec3 v;'+TONO+'void main(){float h=normalize(v).y;vec3 c=p[0].rgb;for(int i=0;i<5;i++)c=mix(c,p[i+1].rgb,clamp((h-p[i].w)/(p[i+1].w-p[i].w),0.,1.));gl_FragColor=sale(c*.72*ex,1.);}'}),q=new THREE.Mesh(g,m);q.renderOrder=-10;q.frustumCulled=false;E.add(q);
  const n=est||420,V=new Float32Array(n*3),A=new Float32Array(n);for(let i=0;i<n;i++){const a=(az(i)-.5)*4,e=.24+az(i+700)*1.1;V.set([S(a)*Math.cos(e)*180,S(e)*180,-Math.cos(a)*Math.cos(e)*180],i*3);A[i]=az(i+99)}
  const s0=new THREE.BufferGeometry();s0.setAttribute('position',new THREE.BufferAttribute(V,3));s0.setAttribute('a',new THREE.BufferAttribute(A,1));const M=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:U.t,k:{value:1}},vertexShader:'attribute float a;uniform float t,k;varying float o;void main(){o=.35+.65*pow(.5+.5*sin(t*(1.+a*2.)+a*40.),2.);gl_PointSize=k*(1.3+a*2.2);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float o;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.96,.9,1.)*o*smoothstep(.5,.15,d);}'}),P=new THREE.Points(s0,M);P.frustumCulled=false;P.renderOrder=-9;E.add(P);q.P=M;return q}
 const carga3=(u,ns,cb)=>{fetch(u).then(r=>r.ok?r.json():Promise.reject()).then(J=>{const T={};let n=ns.length;ns.forEach(k=>{T[k]=new THREE.TextureLoader().load('mapa/l-'+k+'.webp',t=>{t.anisotropy=Math.min(8,G3.R.capabilities.getMaxAnisotropy());if(!--n)cb(J,T)},undefined,()=>{GE=1})})}).catch(()=>{GE=1})};
 const spl=(K,t,k)=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],p=K[Math.max(0,i-1)],q=K[Math.min(K.length-1,i+2)],d=b[0]-a[0],u=cl((t-a[0])/d,0,1),u2=u*u,u3=u2*u,L0=i<K.length-2;return a[k].map((v,j)=>{const m0=(b[k][j]-p[k][j])/(i?b[0]-p[0]:d),m1=L0?(q[k][j]-v)/(q[0]-a[0]):0;return(2*u3-3*u2+1)*v+(u3-2*u2+u)*d*m0+(3*u2-2*u3)*b[k][j]+(u3-u2)*d*m1})};
 // suelo de relleno entre mundos, para que nunca se vea el cielo por debajo
 const suelos=(E,U)=>[[5.5,19,44,-.3,[.13,.33,.05],1],[-9.4,5,44,-.28,[.72,.34,.09],2],[-17.5,7,56,.05,[.78,.42,.14],3],[-28,10,70,.55,[.8,.84,.95],4],[-46,34,150,-.3,[.05,.03,.05],5]].forEach(([Z,d,w,y,c0,s0])=>{const g=new THREE.PlaneGeometry(w,d,Math.round(w/1.3),Math.max(3,Math.round(d/1.3))).rotateX(-PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){p.setX(i,p.getX(i)+(az(i+s0*77)-.5)*.7);p.setY(i,(az(i+s0*31)-.5)*.34-(s0===1?Math.max(0,p.getZ(i))*.035:0));}const m=new THREE.Mesh(g,matS(c0,U));m.position.set(0,y,Z);E.add(m)});
 const VUELO=[[0,[3.2,7.4,-24],[.2,9.6,-38],[52]],[2.2,[-2.6,5.6,-17],[.4,7.6,-36],[52]],[4.2,[2.2,4.3,-9.4],[-.4,4.6,-28],[52]],[6,[-1.7,3.9,-1.6],[.2,3,-20],[52]],[7.8,[1.4,4.5,5.6],[0,2.9,-14],[51]],[10,[.55,4.35,12.9],[0,3.55,-9],[50]],[16,[.3,4.25,13.5],[0,3.6,-9],[49]]];
 function viaje3(){const g=G3;if(!g||g.E[0]||GE)return;const E=g.E[0]=new THREE.Scene();carga3('mapa/viaje.json',['jardin','mar','desierto','nieve','lava','roca','barco'],(J,T)=>{
  const U={t:{value:0},ex:{value:new THREE.Vector3(1,1,1)},fc:{value:new THREE.Vector3(.577,.223,.186)},fr:{value:new THREE.Vector3(9,66,.42)},sd:{value:new THREE.Vector3(-.78,.39,.49).normalize()},sc:{value:new THREE.Vector3(2,1.36,.76)},am:{value:new THREE.Vector3(.3,.2,.42)},an:{value:new THREE.Vector3(.5,.24,.16)}};E.U=U;
  suelos(E,U);
  E.sky=cielo3(E,[[0,[1,.42,.16]],[.07,[1,.33,.15]],[.16,[.82,.14,.2]],[.28,[.3,.06,.26]],[.45,[.07,.035,.2]],[1,[.012,.016,.09]]],U);
  for(const n in J){const m=new THREE.Mesh(malla(J[n]),matL(T[n],U));m.frustumCulled=false;if(n==='barco'){const G=new THREE.Group();m.position.set(2.4,-.12,4.4);G.add(m);E.add(G);E.bar=G}else E.add(m)}
  // planeta con aro de ajedrez
  {const G=new THREE.Group();G.position.set(-19,50,-95);G.add(new THREE.Mesh(new THREE.IcosahedronGeometry(4.6,3),matS([.9,.2,.3],U,.12)));E.aro=new THREE.Group();for(let i=0;i<40;i++){const r=new THREE.RingGeometry(6.6,9,2,1,i/40*2*PI,2*PI/40);E.aro.add(new THREE.Mesh(r,(i%2?E.m1:E.m0)||(i%2?E.m1=matS([.02,.02,.07],U,.6):E.m0=matS([.95,.9,.95],U,.62))));}[E.m0,E.m1].forEach(m=>m.side=THREE.DoubleSide);const t0=new THREE.Group();t0.rotation.set(-.42,0,.38);E.aro.rotation.x=PI/2;t0.add(E.aro);G.add(t0);E.add(G)}
  const ico=new THREE.IcosahedronGeometry(1,1),mn=matS([1,.86,.8],U,.08);E.nub=[[-8.5,3,-10,.9],[9.5,3.5,-11,1],[-14,6.4,-20,1.5],[17,6.8,-21,1.6],[-26,11,-32,2.5],[24,12,-33,2.7],[4.1,2.7,-2.5,.55]].map(([X,Y,Z,k])=>{const G=new THREE.Group();[[0,0,.8],[-.85,-.12,.58],[.9,-.1,.62],[-1.5,-.25,.36],[1.55,-.24,.38],[.35,.38,.55]].forEach(([a,b,r],i)=>{const m=new THREE.Mesh(ico,mn);m.scale.set(r*k*1.1,r*k*.72,r*k*.8);m.position.set(a*k,b*k,(az(i+X)-.5)*.4*k);G.add(m)});G.position.set(X,Y,Z);E.add(G);return[G,X]});
  // caballo con la skin puesta
  E.hor=new THREE.Mesh(new THREE.PlaneGeometry(1,1).translate(0,.5,0),matT(null,U,[1.02,.8,.62]));E.hor.position.set(0,1.72,7.05);E.hor.renderOrder=5;E.hor.visible=false;E.add(E.hor);
  // cohete, llama y humo
  const tc=tex('mapa/cohete.webp');E.coh=new THREE.Mesh(new THREE.PlaneGeometry(1.588,3.6),matT(tc,U,[1.25,1,.9]));E.coh.material.uniforms.r0.value.set(1800/2700,0,300/2700,1);E.add(E.coh);E.lla=halo(E,0,0,0,4.2,0xff9a3c,.95);E.mh=matS([1,.9,.85],U,.22);E.hum=Array.from({length:26},()=>{const m=new THREE.Mesh(ico,E.mh);E.add(m);return m});
  // chispas y resplandor de la lava
  E.res=[[0,10.6,-37.6,17,.42],[-.9,8.6,-34.6,6.5,.4],[-1.2,3.9,-30.4,11,.42],[1.7,6.9,-34.6,5,.32],[1.8,4.4,-31,6,.28]].map(([X,Y,Z,k,o])=>{const h=halo(E,X,Y,Z,k,0xff6a22,o);h.material.depthTest=false;h.o=o;return h});
  E.asc=Array.from({length:54},(_,i)=>{const m=new THREE.Mesh(E.gc||(E.gc=new THREE.BoxGeometry(1,1,1)),E.ma||(E.ma=matS([1,.3,.04],U,1.5)));E.add(m);return m});
  E.pet=Array.from({length:30},(_,i)=>{const m=new THREE.Mesh(E.gp||(E.gp=new THREE.CircleGeometry(1,6)),i%4?E.mp||(E.mp=matS([1,.42,.58],U,.3)):E.mq||(E.mq=matS([1,.92,.9],U,.3)));E.add(m);return m});[E.mp,E.mq].forEach(m=>m.side=THREE.DoubleSide);
  E.niv=Array.from({length:70},()=>{const m=new THREE.Mesh(E.gn||(E.gn=new THREE.IcosahedronGeometry(1,0)),E.mb||(E.mb=matS([1,1,1],U,.8)));E.add(m);return m});
  g.k.style.display='';E.pinta=(v,t,e)=>{U.t.value=t;const C=g.cam,q=Math.min(v,16),P=spl(VUELO,q,1),L=spl(VUELO,q,2),fo=spl(VUELO,q,3)[0],id=F((v-8.5)/3),an=innerWidth>innerHeight;
   const em=e?F(e/.9):0;C.fov=fo-(an?5:0)-em*7;C.updateProjectionMatrix();C.position.set(P[0]+id*(.38*S(v*.31)-px*.9)+0,P[1]+id*.1*S(v*.43)+py*.4*id,P[2]-em*4.2);C.lookAt(L[0]+id*px*.5,L[1]+em*.6,L[2]);
   E.sky.position.set(C.position.x,0,C.position.z);E.sky.P.uniforms.k.value=g.R.getPixelRatio();
   E.bar.position.set(-2.4+((t*.13)%7)-1,.12+.04*S(t*2),-4.4);E.bar.rotation.set(.04*S(t*2.1),0,.05*S(t*1.7));E.aro.rotation.z=t*.1;E.nub.forEach(([o,X],i)=>o.position.x=X+1.6*S(t*.09*(1+i*.07)+i*2));
   const u0=(v-9)%10.5,u=v>9&&u0<5?u0/4.2:-1,s0=u*u,W=w=>[1.2+7*w*w+1.5*w,10.5+34*w,-37.5],vis=u>0;E.coh.visible=E.lla.visible=vis;if(vis){const c1=W(s0);E.coh.position.set(...c1);E.coh.rotation.z=-.34*Math.min(1,s0*3);E.lla.position.set(c1[0]-.35,c1[1]-2.6,c1[2]);E.lla.scale.setScalar(4+S(t*40)*.6)}
   E.hum.forEach((o,i)=>{const w=s0-i*.017*(.4+Math.max(0,u)),j=i/26;o.visible=vis&&w>=0;if(!o.visible)return;const c1=W(w),k=(.38+1.15*j+.3*j*S(i*5))*Math.min(1,1.6-j);o.position.set(c1[0]-.5+(.3+1.1*j)*S(i*2.3),c1[1]-3.2+.5*S(i*4),c1[2]+(.3+.8*j)*Math.cos(i*1.7));o.scale.setScalar(k);o.rotation.set(i,i*2+t*.4,i*3)});
   E.res.forEach((h,i)=>h.material.opacity=h.o*(.86+.14*S(t*2.3+i)));
   E.asc.forEach((o,i)=>{const w=(t*(.09+.1*az(i))+az(i+50))%1,a=az(i+9)*6.28+t*.5,r=1.1+3.6*w*az(i+7);o.position.set(Math.cos(a)*r+w*1.6,10.2+7*w,-38-S(a)*r+2.5*w);o.scale.setScalar(.13*(1-w)*(.6+az(i+3)));o.rotation.set(t*3+i,t*2,i)});
   E.pet.forEach((o,i)=>{const w=(t*(.05+.035*az(i))+az(i+30))%1;o.position.set(-6+12*w,1.9+3.4*az(i+8)+.35*S(t*1.3+i*2)-.8*w,9.6-7*az(i+4)-.3*S(t+i));const k=.05+.035*az(i+2);o.scale.set(k,k*.6,k);o.rotation.set(t*2+i,t*1.4+i*2,i);o.visible=o.position.distanceTo(C.position)>2.6});
   E.niv.forEach((o,i)=>{const w=(t*(.12+.1*az(i))+az(i+4))%1;o.position.set((az(i+31)-.5)*30+S(t+i)*.4,7.5-7*w,-18-9*az(i+61));o.scale.setScalar(.035+.045*az(i+8));o.visible=o.position.distanceTo(C.position)>5});
   {const i=skin(mia(),'N'),o=E.hor;if(ok(i)&&o.src!==i.src){o.src=i.src;const T1=new THREE.Texture(i);T1.needsUpdate=true;T1.minFilter=THREE.LinearFilter;T1.generateMipmaps=false;const m=o.material.uniforms.m;m.value&&m.value.dispose();m.value=T1;o.asp=i.naturalWidth/i.naturalHeight;o.visible=true}const j=e?F((e-.05)/.6):0,hh=2.5;o.position.set(-j*1.3,1.72+(e?S(j*PI)*2.2:0)-j*.6,7.05-j*6);o.scale.set((o.asp||.8)*hh,hh*(1+.007*S(t*2.2)),1);o.rotation.z=.01*S(t*1.1)}
   g.R.render(E,C)};E.R3=g.R;g.R.compile(E,g.cam);g.ok[0]=1})}
 const PLB=[[0,[0,.75,11.4],[0,2,0],[50]],[8,[.4,2.1,8.7],[0,1.75,0],[50]],[13,[-2.3,1.5,6],[-.5,1.45,.4],[48]],[17,[-.7,1.2,6.7],[0,1.62,.6],[48]],[21,[2.4,1.4,6.1],[.55,1.6,.4],[48]],[27,[.6,3.3,9.4],[0,2.5,-.6],[50]],[32,[0,.75,11.4],[0,2,0],[50]]];
 function banda3(){const g=G3;if(!g||g.E[1]||GE)return;const E=g.E[1]=new THREE.Scene();['metal','toon','rudo'].forEach(n=>im('mapa/'+n+'.webp'));carga3('mapa/concierto.json',['concierto'],(J,T)=>{const V3=THREE.Vector3;
  const U={t:{value:0},ex:{value:new V3(1.12,1.12,1.12)},fc:{value:new V3(.42,.08,.26)},fr:{value:new V3(9,40,.25)},sd:{value:new V3(-.35,.5,-.6).normalize()},sc:{value:new V3(1.5,.5,.75)},am:{value:new V3(.2,.1,.32)},an:{value:new V3(.16,.07,.3)}};E.U=U;
  E.sky=cielo3(E,[[0,[1,.4,.2]],[.08,[1,.24,.3]],[.2,[.62,.06,.36]],[.36,[.2,.03,.3]],[.6,[.05,.02,.17]],[1,[.012,.012,.08]]],U);
  const es=new THREE.Mesh(malla(J.concierto),matL(T.concierto,U));es.frustumCulled=false;E.add(es);
  // público
  const N=innerWidth>innerHeight?170:90;E.pub=new THREE.InstancedMesh(malla(J.peon),matS([.05,.035,.1],U),N);E.pub.frustumCulled=false;E.add(E.pub);E.sit=Array.from({length:N},(_,i)=>{const f=i%6,n=N/6;return[((i/6|0)-n/2+(f%2)*.5+.25)*.92+(az(i)-.5)*.3,4.3+f*.95+(az(i+300)-.5)*.3,az(i+600),.72+az(i+90)*.22]});E.M=new THREE.Matrix4();
  // personajes: cada uno con su sombra en el suelo
  const pg=new THREE.PlaneGeometry(1,1).translate(0,.5,0),per=(x0,y1,z,h,fr)=>{const o={x:x0,y:y1,z,h,n:fr||1};o.m=new THREE.Mesh(pg,matT(null,U,[1,1,1]));o.s=new THREE.Mesh(pg,matT(null,U,[0,0,0]));o.s.material.uniforms.al.value=.5;o.s.rotation.x=PI/2;o.m.visible=o.s.visible=false;o.s.renderOrder=2;o.m.renderOrder=4+z*.5;E.add(o.s,o.m);return o};
  E.P={zebra:per(-1.86,1.2,-1,1.42),unicorn:per(-.96,1.2,-.9,1.5),mex:per(.98,1.2,-.9,1.55),pixel:per(1.88,1.2,-1,1.42),gold:per(0,1.2,-1.25,1.9),toon:per(-1.42,0,1.25,1.95,12),rudo:per(1.42,0,1.25,1.95,12),metal:per(0,0,2.05,2.75,10)};
  const pon=(o,i,k)=>{if(!ok(i))return;if(o.src!==i.src){o.src=i.src;const t=new THREE.Texture(i);t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;[o.m,o.s].forEach(m=>{const v=m.material.uniforms.m;v.value=t;m.material.uniforms.r0.value.z=1/o.n;m.visible=true});o.asp=i.naturalWidth/o.n/i.naturalHeight}[o.m,o.s].forEach(m=>m.material.uniforms.r0.value.x=(k||0)/o.n)};
  // focos con haz
  const cg=new THREE.CylinderGeometry(.09,1.25,1,28,1,true).translate(0,-.5,0);const mc=c0=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color(c0)},o:{value:.3}},vertexShader:'varying float h;varying float e;void main(){h=-position.y;vec4 q=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normalize(vec3(position.x,0.,position.z)));e=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}',fragmentShader:'uniform vec3 c;uniform float o;varying float h;varying float e;void main(){gl_FragColor=vec4(c*pow(e,2.2)*pow(1.-h,1.15)*smoothstep(0.,.02,h)*o,1.);}'});
  E.foc=[[-6.25,0x5fd8ff,0],[-3.75,0xa07bff,1.4],[-1.25,0xffe27a,2.6],[1.25,0xff8ad0,3.7],[3.75,0xffb347,4.9],[6.25,0x7bffb8,6]].map(([X,c0,f])=>{const m=new THREE.Mesh(cg,mc(c0));m.position.set(X,6.55,-2.1);m.renderOrder=8;E.add(m);const p=halo(E,X,6.5,-2,.9,c0,.9),q=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:texB(),color:c0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));q.rotation.x=-PI/2;q.renderOrder=1;E.add(q);return{m,p,q,X,f,c:new THREE.Color(c0)}});
  E.sol=halo(E,0,4.1,-3.6,15,0xff5a3c,.42);E.so2=halo(E,0,3.6,-3.1,6.4,0xff8a40,.2);
  E.alt=[[-3.6,1.25],[3.6,1.25],[-6.2,1.4],[6.2,1.4],[-8.7,1.3],[8.7,1.3]].flatMap(([X,k])=>[0,1].map(i=>halo(E,X,1.2+i*.98*k+.33*k,-1.05,1.4,0xb98bff,.5)));
  E.fue=[];[-1,1].forEach(q=>{for(let i=0;i<16;i++)E.fue.push({h:halo(E,0,0,0,.5,0xff8a2a,.8),q,i})});
  E.not=Array.from({length:12},(_,i)=>{const q=document.createElement('canvas');q.width=q.height=64;const y=q.getContext('2d');y.font='700 52px Georgia,serif';y.textAlign='center';y.textBaseline='middle';y.fillStyle=['#ffe27a','#7fe8ff','#ff8ad0','#fff'][i%4];y.fillText('♪♫♩♬'[i%4],32,34);const m=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(q),transparent:true,depthWrite:false}));m.renderOrder=9;E.add(m);return m});
  const cf=new THREE.PlaneGeometry(.075,.045);E.con=Array.from({length:70},(_,i)=>{const m=new THREE.Mesh(cf,new THREE.MeshBasicMaterial({color:[0xffd84d,0xff5fa2,0x7fe8ff,0xffffff,0x8affa0][i%5],side:THREE.DoubleSide}));E.add(m);return m});
  E.pinta=(v,t,e)=>{U.t.value=t;const b=B(t),n=Math.floor(b),fr=b-n,gol=Math.exp(-fr*5),C=g.cam,an=innerWidth>innerHeight,w=((n%32+32)%32)+fr,P=spl(PLB,w,1),Lk=spl(PLB,w,2),z=an?1.34:1,em=e?F(e/.8):0,D=an?.8:1;
   C.fov=spl(PLB,w,3)[0]-1.4*gol*(n%2?0:1)-em*8;C.updateProjectionMatrix();C.position.set(P[0]*(an?1.3:1)-px*.8,Math.max(P[1]+py*.4,-.55)+(an?.25:0),Lk[2]+(P[2]-Lk[2])*D-em*2.4);C.lookAt(Lk[0]*(an?1.2:1),Lk[1],Lk[2]);E.sky.position.set(C.position.x,0,C.position.z);E.sky.P.uniforms.k.value=g.R.getPixelRatio();
   const mod=((n%8)+8)%8,sal=e?Math.abs(S(e*5))*.5:0;
   // focos
   E.foc.forEach((o,i)=>{const T0=new V3(o.X*.42+1.7*S(t*.8+o.f),0,.9+1.1*S(t*.63+o.f*1.7)),A=o.m.position,d=T0.clone().sub(A),L=d.length();o.m.quaternion.setFromUnitVectors(new V3(0,-1,0),d.normalize());o.m.scale.set(1,L*1.04,1);const k=.55+.45*((n+i)%2?gol:.45);o.m.material.uniforms.o.value=.36*k;o.p.material.opacity=.5+.5*k;o.q.position.set(T0.x,.012,Math.min(2.9,Math.max(.4,T0.z)));o.q.scale.set(2.9,2.4,1);o.q.material.opacity=.34*k;o.T=T0;o.k=k});
   const ilu=(o,bz)=>{const l=o.m.material.uniforms.l.value;l.set(.62,.5,.66).multiplyScalar(bz);E.foc.forEach(f0=>{const q=Math.exp(-((f0.T.x-o.m.position.x)**2)*.8)*f0.k*.5;l.x+=q*f0.c.r;l.y+=q*f0.c.g;l.z+=q*f0.c.b});l.multiplyScalar(1+.12*gol)};
   const caba=(id,i,k,dy,rot,sq,bz)=>{const o=E.P[id];pon(o,i,k);if(!o.asp)return;const X=o.x*z,hh=o.h*(1+sq),a=Math.atan2(C.position.x-X,C.position.z-o.z)*.55;o.m.position.set(X,o.y+dy,o.z);o.m.rotation.set(0,a,rot||0);o.m.scale.set(o.asp*o.h*(1-sq*.7),hh,1);o.s.position.set(X,o.y+.02,o.z+.03);o.s.rotation.z=-.16*(o.x||.01);o.s.scale.set(o.asp*o.h,o.h*(o.y?.42:.62)*(1-Math.min(.45,dy*.3)),1);o.s.material.uniforms.al.value=.55/(1+dy*2.4);ilu(o,bz||1)};
   const bo=(i,k)=>{const q=(((b+i)%1)+1)%1;return(k||.05)*(S(q*PI)-.45)},hop=(i,h)=>h*Math.abs(S((b+i)*PI))+sal;
   [['zebra',.2],['unicorn',.6],['mex',.4],['pixel',0]].forEach(([id,d])=>caba(id,skin(id,'S'),0,hop(d,.09),.05*S((b+d)*PI),bo(d,.05),.95));caba('gold',skin('gold','S'),0,hop(.5,.07),.04*S(b*PI),bo(.5,.05),1.05);
   {const q=[6,7,6,7,8,5,6,9][mod];caba('toon',im('mapa/toon.webp'),e?5:q,(q===5||q===9?.16*S(fr*PI):0)+sal,0,bo(0,.045),1.05)}
   {const u=mod>=4&&mod<6?(mod-4+fr)/2:-1,k=e?8:u>=0?6:mod===6?8:mod===7?7:fr<.1?10:fr<.2?11:0;caba('rudo',im('mapa/rudo.webp'),k,(u>=0?S(u*PI)*1.35:0)+sal,0,u>=0?0:bo(0,.035),1.05);if(u>=0){const o=E.P.rudo,a=F(u)*2*PI,h0=o.h*.46;o.m.rotation.z=-a;o.m.position.x+=-S(a)*h0;o.m.position.y+=h0-Math.cos(a)*h0}}
   {const q=e?8:[5,6,5,6,7,7,8,8][mod];caba('metal',im('mapa/metal.webp'),q,(q<7?.2*S(fr*PI):0)+sal,q===7?.045*S(t*13):0,bo(0,.025),1.12)}
   E.pub.count=N;E.sit.forEach(([X,Z,d,k],i)=>{const y=-2+.24*Math.abs(S((b+d*.4+(i&1)*.5)*PI))+sal*.4;const k1=Math.hypot(X-C.position.x,Z-C.position.z)<3?.0001:k;E.M.makeScale(k1,k1,k1);E.M.setPosition(X,y,Z);E.pub.setMatrixAt(i,E.M)});E.pub.instanceMatrix.needsUpdate=true;
   E.alt.forEach((h,i)=>{h.scale.setScalar(1.2+1.1*gol);h.material.opacity=.16+.6*gol});E.sol.material.opacity=.36+.14*gol;E.so2.material.opacity=.12+.12*gol;
   const ll=mod<2?1-(mod+fr)/2:0;E.fue.forEach(({h,q,i})=>{const w=(t*2.2+az(i+q*3))%1;h.visible=ll>.02;h.position.set(q*(an?4.7:2.55)+S(i*3+t*9)*(.05+.16*w),.05+w*2.7*ll,.7);h.scale.setScalar(.95*(1-w)+.15);h.material.opacity=(1-w)*Math.min(1,ll*2);h.material.color.setHex(w<.25?0xfff0b0:w<.6?0xffa02e:0xff4a1c)});
   E.not.forEach((o,i)=>{const w=(t*.13+az(i))%1;o.position.set((az(i+40)-.5)*4.6*z+.25*S(t*1.6+i),1.4+w*4.4,1+az(i+3)*1.4);o.scale.setScalar(.3+.18*az(i+5));o.material.opacity=S(w*PI)*.95});
   E.con.forEach((o,i)=>{const w=(t*(.11+.05*az(i))+az(i+30))%1;o.position.set((az(i+11)-.5)*(an?13:6)+.3*S(t+i),6.2-7*w,-.5+5*az(i+17));o.rotation.set(t*3+i,t*2.2+i*2,i)});
   g.R.render(E,C)};g.ok[1]=1})}
 const ESC=[viaje,banda],t0=performance.now();
 const lista=k=>(k?['p-tarima','p-peon','metal','toon','rudo']:['p-lava','p-nieve','p-desierto','p-mar','p-jardin','p-roca','p-barco','cohete']).map(n=>im('mapa/'+n+'.webp')).every(ok);
 let vis=0,ab=0,prev=0,pre=0,vv=10,rs=0,ant=0;const listo=()=>{try{return !!SET&&typeof going!=='undefined'}catch(_){return false}};
 function f(){const now=performance.now();if(!cv.isConnected)return;raf=requestAnimationFrame(f);if(document.hidden)return;const t=RM?2.2:(now-t0)/1000+2,e=done?(now-tE)/1000:0;if(prev&&now-prev<14)return;prev=now;
  if(!G3&&!GE)monta3();if(G3){esc?banda3():viaje3();if(vis&&now-ab>1200)esc?viaje3():banda3()}
  const g3=G3&&G3.ok[esc],esp=now-t0<9000&&!GE;
  if(!vis){if(!g3&&(esp||!lista(esc)))return;vis=1;vv=0;ab=now;tC=now;cv.classList.add('ya');setTimeout(()=>lista(1-esc),400)}
  if(!pre&&listo()){pre=1;if(hay()){son=1;toca(1);setTimeout(()=>pide(0),1500)}cv.classList.add('lis')}
  // cambio de escena: un círculo se cierra, cambia y se abre
  let R=F((now-ab)/520);const DUR=esc?D1:D2,qu=(now-tC)/1000-DUR;if(qu>0&&!done&&!esc)acaba();else if(qu>0&&!done){if(!(G3&&G3.ok[1-esc])&&!lista(1-esc))tC=now-(DUR-1)*1000;else if(RM||qu>.42){para(esc,.45);esc=1-esc;toca(esc);tC=now;vv=0;ab=now+60;R=0;}else R=Math.min(R,1-F(qu/.42))}
  if(now-last>2500){tx=S(t*.42);ty=S(t*.31)*.6}if(RM)tx=ty=0;px+=(tx*.5-px)*.05;py+=(ty*.4-py)*.05;
  if(rs){const u=(now-rs)/300;if(u>=1&&rs>0){rs=0;vv=0;ab=now;R=0}else R=Math.min(R,1-F(u))}
  const dt=Math.min(.1,(now-(ant||now))/1000);ant=now;vv+=dt;T.style.opacity=esc||done?0:F((vv-8.7)/.8);E2.style.opacity=esc||done?0:F((vv-12)/1);if(RO){const p=cl((now-tC)/1000/(D1-3.5),0,1);RO.style.transform='translateY('+(innerHeight*1.02-p*(innerHeight*1.02+RO.offsetHeight))+'px)';RO.parentNode.style.opacity=esc?1:0}
  x.setTransform(1,0,0,1,0,0);const M=Math.hypot(c.width,c.height)/2*R;
  if(G3&&G3.ok[esc]){x.clearRect(0,0,c.width,c.height);G3.E[esc].pinta(vv,t,e);if(R<1){x.fillStyle='#04040c';x.beginPath();x.rect(0,0,c.width,c.height);if(M>1){x.moveTo(c.width/2+M*1.12,c.height*.56);x.arc(c.width/2,c.height*.56,M*1.12,0,2*PI)}x.fill('evenodd')}return}
  x.fillStyle='#04040c';x.fillRect(0,0,c.width,c.height);if(M<2)return;x.save();if(R<1){x.beginPath();x.arc(c.width/2,c.height*.56,M*1.12,0,7);x.clip()}
  const zz=1+(done?F(e/.7)*.12:0);x.translate(cx,y0+600*s);x.scale(s*zz,s*zz);x.translate(0,-600);ESC[esc](t,e);x.restore()}
 raf=requestAnimationFrame(f);
 if(!RM){cv.addEventListener('pointermove',e=>{tx=-(e.clientX/innerWidth*2-1);ty=-(e.clientY/innerHeight*2-1);last=performance.now()});
  addEventListener('deviceorientation',e=>{if(e.gamma==null||done)return;tx=-cl(e.gamma/22,-1,1);ty=-cl((e.beta-45)/28,-1,1);last=performance.now()})}
 function acaba(){if(done)return;done=1;tE=performance.now();[0,1].forEach(k=>para(k,2));try{tone(320,760,.22,.14,'triangle');[523,659,784,1047].forEach((q,i)=>tone(q,q,.4,.07,'sine',.08+i*.07))}catch(_){}
  setTimeout(()=>document.getElementById('cvN').classList.add('go'),RM?0:650);setTimeout(()=>{cancelAnimationFrame(raf);removeEventListener('resize',fit);CAN.forEach(q=>q.b=null);if(G3){try{removeEventListener('resize',G3.fit);G3.R.dispose();G3.R.forceContextLoss()}catch(_){}G3=null;GE=1}o.fin(()=>{cv.classList.add('out');setTimeout(()=>{cv.remove();try{musSync()}catch(_){}},700)})},RM?250:1500)}
 // tocar: del concierto a la vista, y de la vista al final
 cv.addEventListener('pointerdown',()=>{if(done||!vis||performance.now()-ab<900)return;if(esc){if((performance.now()-tC)/1000<D1)tC=performance.now()-D1*1000}else acaba()});
 {const q=(t,n)=>'<p><i>'+t+'</i><b>'+n+'</b></p>',R=document.getElementById('cvR'),E=[['toon','El Dibujo'],['rudo','El Gamberro'],['alien','El Alien'],['peones','Dos peones'],['viejo','El Rey Viejo'],['zebra','La Cebra'],['metal','El Metalero'],['momia','La Momia'],['unicorn','El Unicornio'],['mex','El del sombrero']].filter(e=>{try{return SKINS[e[0]]}catch(_){return 0}});
  R.innerHTML='<div><h3>The Knight\'s Journey</h3>'+q('Una idea de','Oier')+q('Diseño, historia y niveles','Oier')+q('Programación','Oier y Claude')+q('Dibujos y música','hechos con Gemini')+'<h4>Reparto</h4><p class="yo"><img alt="" src="'+(((skin(mia(),'S')||{}).src)||'')+'"><b>El caballo</b><i>en el papel de sí mismo</i></p><div class="rp">'+E.map(([k,n])=>'<p><img alt="" src="'+((skin(k,'S')||{}).src||'')+'"><b>'+n+'</b></p>').join('')+'</div>'+q('También salen','Laika, el pingüino y los pulpos de la luna')+q('Los malos del oeste','los tres bandidos')+q('Y la estrella','la estrella')+'<h4>Ningún peón ha sufrido daños</h4></div>';RO=R.firstChild}
 return{dbg:{ir:k=>{tC=performance.now()-k*1000},est:()=>({esc,done,vis,g:G3&&G3.ok})}}
};
