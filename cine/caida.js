/* La caida al mundo clasico (la Pelicula): sale del agujero negro dando vueltas, atraviesa una tira de cine que cuenta 3-2-1 y ahi pierde el color y se vuelve
   el caballo de dibujos antiguos; cae del cielo, se estampa, se mira las manos, se estira la cara y le encanta. Se cierra en circulo sobre su cara.
   CAIDA({corta,tone,nz,vib,PUF,pre,fin}): corta = version rapida (las demas veces); pre = lo pesado (montar el mapa), se hace en el primer negro;
   fin() se llama con la pantalla en negro. Devuelve {el,quita}. Un toque la salta. Todo sale del reloj; los dibujos antiguos van a 12 por segundo. */
window.CAIDA=o=>{'use strict';
const{min,max,sin,cos,abs,exp,PI,pow,floor,hypot}=Math,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,su=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)},mez=(a,b,u)=>a+(b-a)*u,az=n=>{const e=sin(n*127.1+3.7)*43758.5453;return e-floor(e)};
/* cuanto dura cada cosa: tunel, tira, caida, estampado, manos, cara, encantado, cierre */
const DU=o.corta?[.75,1.05,1.0,.75,0,0,.85,.5]:[1.7,1.65,1.55,1.25,1.05,1.05,1.25,.85],C=[.25];DU.forEach(d=>C.push(C[C.length-1]+d));const[TU,TI,CA,ES,MA,CR,EN,CI,FI]=C;
let W=1,H=1,D=1,S=1,e=1,fw=1,fh=1,suelo=0,huX=0,huY=0,CEL=1;const el=document.createElement('div'),cv=document.createElement('canvas'),x=cv.getContext('2d');
el.style.cssText='position:fixed;inset:0;z-index:9420;background:#05050d;cursor:pointer;touch-action:none';cv.style.cssText='width:100%;height:100%;display:block';el.appendChild(cv);
const pie=document.createElement('small');pie.textContent='Toca para saltar';pie.style.cssText='position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);text-align:center;font:600 .85rem system-ui,sans-serif;color:#fff;opacity:.55;text-shadow:0 1px 4px #000;pointer-events:none';el.appendChild(pie);document.body.appendChild(el);
const img=s=>{const i=new Image();i.src=s;return i},ok=i=>i.complete&&i.naturalWidth,fon=img('cine/caida-fondo.webp'),pos=img('cine/caida-poses.webp'),car=img('mapa/marble-caras.webp'),toon=img('mapa/toon.webp');
const P1=o.PUF('#fbfbf8','#cfcfcb'),CO=['255,214,120','255,150,70','190,120,255','110,200,255','255,246,214'],TL=Array.from({length:110},(_,i)=>[az(i)*2*PI,az(i+77),.5+az(i+177),CO[i%5]]);
/* decorado: cubre de ancho y deja recorrido de arriba a abajo; suelo = donde pisa */
/* se mide al empezar y cada vez que cambia la pantalla (pantalla completa, girar el movil) */
const mide=()=>{W=innerWidth;H=innerHeight;D=min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;S=min(W,H*.62);e=max(W/1200,H*1.36/2133);fw=1200*e;fh=2133*e;suelo=H-fh*.075;huX=W/2;huY=fh*.13;CEL=S*.84};mide();addEventListener('resize',mide);
const pan=t=>pow(su(CA+DU[2]*.12,ES,t),1.25)*(fh-H);
/* una pose nueva (0 cae, 1 cabeza abajo, 2 tortita, 3 manos, 4 cara, 5 encantado), apoyada en (X,Y) por los pies o centrada */
const pose=(k,X,Y,w,sx=1,sy=1,g=0,cen=0)=>{if(!ok(pos))return;x.save();x.translate(X,Y);x.rotate(g);x.scale(sx,sy);x.drawImage(pos,k*460,0,460,460,-w/2,cen?-w/2:-w*.985,w,w);x.restore()};
const marmol=(X,Y,h,g,c)=>{if(!ok(car))return;x.save();x.translate(X,Y);x.rotate(g);x.drawImage(car,c*340,0,340,384,-h*340/384/2,-h/2,h*340/384,h);x.restore()};
const muelle=(a,k=.3,w=17)=>a<0?0:k*exp(-5*a)*cos(a*w);
const gris=a=>{if(a<=0)return;x.save();x.setTransform(D,0,0,D,0,0);x.globalCompositeOperation='saturation';x.globalAlpha=min(1,a);x.fillStyle='#808080';x.fillRect(0,0,W,H);x.restore()};
const estrella=(X,Y,r,g,c='#fff')=>{x.save();x.translate(X,Y);x.rotate(g);x.beginPath();for(let i=0;i<10;i++){const a=i/10*2*PI-PI/2,q=i%2?r*.45:r;x.lineTo(cos(a)*q,sin(a)*q)}x.closePath();x.fillStyle=c;x.fill();x.lineWidth=max(1.5,r*.16);x.strokeStyle='#17171a';x.lineJoin='round';x.stroke();x.restore()};
const puf=(X,Y,s,a)=>{if(a<=0)return;x.globalAlpha=min(1,a);x.drawImage(P1,X-s/2,Y-s/2,s,s);x.globalAlpha=1};
/* suciedad de pelicula vieja */
const grano=(t,a)=>{const n=floor(t*12);x.save();x.setTransform(D,0,0,D,0,0);for(let i=0;i<8;i++){x.globalAlpha=a*(.15+.4*az(n*9+i));x.fillStyle=i%3?'#111':'#fff';const l=i%4===0;x.fillRect(az(n*3+i*7)*W,l?0:az(n*5+i)*H,l?1.2:1.5+az(n+i)*3,l?H:1.5+az(n*2+i)*4)}x.globalAlpha=a*(.05+.07*az(n));x.fillStyle='#000';x.fillRect(0,0,W,H);const g=x.createRadialGradient(W/2,H/2,min(W,H)*.35,W/2,H/2,hypot(W,H)*.56);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.62)');x.globalAlpha=a;x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()};
function tunel(t){const s=t-TU+.3,L=hypot(W,H)/2;x.save();x.translate(W/2,H/2);x.globalCompositeOperation='screen';const v=su(0,.5,s);
 let g=x.createRadialGradient(0,0,0,0,0,L);g.addColorStop(0,'rgba(255,240,205,'+.85*v+')');g.addColorStop(.12,'rgba(255,170,80,'+.5*v+')');g.addColorStop(.42,'rgba(125,60,230,'+.42*v+')');g.addColorStop(1,'rgba(20,15,70,.2)');x.fillStyle=g;x.fillRect(-W/2,-H/2,W,H);x.lineCap='round';
 for(const q of TL){const u=(q[1]+s*q[2]*.95)%1,d=L*(.06+1.1*u*u),d2=L*(.06+1.1*pow(min(1.1,u+.1),2)),a=q[0]+s*1.9+u*1.5;x.strokeStyle='rgba('+q[3]+','+min(1,u*2.4)*v*.85+')';x.lineWidth=.8+4.5*u*q[2];x.beginPath();x.moveTo(cos(a)*d,sin(a)*d);x.quadraticCurveTo(cos(a+.07)*(d+d2)/2*1.02,sin(a+.07)*(d+d2)/2*1.02,cos(a+.13)*d2,sin(a+.13)*d2);x.stroke()}x.restore()}
/* la tira: tres fotogramas, uno por golpe */
function tira(t){const b=DU[1]/3,q=(t-TI)/b,i=min(2,floor(q)),f=q-i,s=i+(i<2||q<2.7?0:0)+pow(su(.62,1,f),2)*1,w=S*1.02,al=w*.78,X=W/2-w/2;x.save();x.translate(W/2,H/2);x.rotate(-.05+.012*sin(t*31));x.translate(-W/2,-H/2);
 for(let n=-3;n<6;n++){const y=H/2+(n-s)*al-al/2;if(y>H*1.2||y+al<-H*.2)continue;x.fillStyle='#0c0b10';x.fillRect(X,y-1,w,al+2);const m=w*.105,k=205+floor(az(floor(t*12)+n)*16);x.fillStyle='rgb('+k+','+k+','+(k-6)+')';x.beginPath();x.roundRect(X+m,y+al*.03,w-2*m,al*.94,w*.02);x.fill();
  x.fillStyle='#e9e7df';for(let j=0;j<5;j++)for(const z of[X+m*.24,X+w-m*.76]){x.beginPath();x.roundRect(z,y+al*(.06+j*.2),m*.52,al*.1,m*.12);x.fill()}
  const nu=3-n;if(nu>=1&&nu<=3){const cx=W/2,cy=y+al/2,R=al*.4;x.save();x.beginPath();x.rect(X+m,y+al*.03,w-2*m,al*.94);x.clip();x.fillStyle='#00000026';x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,w,-PI/2,-PI/2+2*PI*(n===i?floor(f*12)/12:0));x.fill();x.strokeStyle='#2a2a2c';x.lineWidth=2;x.beginPath();x.moveTo(X,cy);x.lineTo(X+w,cy);x.moveTo(cx,y);x.lineTo(cx,y+al);x.stroke();x.lineWidth=4;for(const r of[R,R*.86]){x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}x.fillStyle='#1b1b1d';x.font='700 '+R*.62+"px Georgia,'Times New Roman',serif";x.textAlign='center';x.textBaseline='middle';for(const z of[-1,1])x.fillText(nu,cx+z*w*.3,cy-al*.26);x.restore()}}
 x.restore();return q}
const SO=[[TU-.15,()=>{o.nz(DU[0]+DU[1],2200,300,.12);o.tone(700,60,DU[0]+.4,.12,'sine')}],...[0,1,2].map(i=>[TI+i*DU[1]/3,()=>o.tone(i===2?1320:880,i===2?1320:880,.12,.1,'square')]),[TI+DU[1]*.45,()=>{o.nz(.3,900,3800,.12);[523,659,784,1047].forEach((f,i)=>o.tone(f,f*1.02,.1,.06,'triangle',i*.05))}],
 [CA,()=>{o.tone(1750,190,DU[2],.11,'sine');o.tone(1760,195,DU[2],.05,'triangle')}],[ES,()=>{o.nz(.22,500,90,.32);o.tone(150,42,.3,.28,'sine');o.tone(900,300,.12,.1,'square',.03);o.vib([70,30,30]);if(!o.corta)for(let i=0;i<5;i++)o.tone(1900+i%2*380,2400+i%2*300,.09,.045,'sine',.35+i*.15)}],
 ...(o.corta?[]:[[MA,()=>{o.tone(300,900,.13,.12,'triangle');[392,415,440].forEach((f,i)=>o.tone(f,f,.1,.07,'triangle',.25+i*.13))}],[CR,()=>{o.tone(260,620,.35,.09,'sawtooth');o.tone(620,180,.16,.1,'triangle',.5)}]]),[EN,()=>[523,659,784,1047,1319].forEach((f,i)=>o.tone(f,f,i<4?.12:.6,.09,'triangle',i*.075))],[CI,()=>o.tone(880,170,DU[7]*.8,.07,'triangle')]];
let si=0,vivo=1,raf=0,t0=0,hecho=0,preH=0;
function pinta(t){while(si<SO.length&&t>=SO[si][0]){try{SO[si][1]()}catch(_){}si++}
 const t12=floor(t*12)/12;x.setTransform(D,0,0,D,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#05050d';x.fillRect(0,0,W,H);if(t<TU-.2)return;
 if(t<CA){/* 1. el agujero negro y 2. la tira */
  tunel(t);const q=t>TI-.12?tira(max(t,TI)):-1,ent=su(TU-.2,TU+.35,t),g=(1-su(TI-.1,TI+DU[1]*.3,t))*(t-TI)*5.2+sin(t*4)*.09,X=W/2+sin(t*2.6)*S*.05,Y=H/2+cos(t*3.1)*S*.04+(1-ent)*-H*.75,h=CEL*mez(1.05,.86,su(TU,TI,t));
  const u=su(TI+DU[1]*.36,TI+DU[1]*.72,t);
  /* se queda sin color de abajo arriba; el borde es tinta */
  if(u<=0)marmol(X,Y,h,g,t<TI?0:1);else{const y0=h*(.56-1.12*u),on=a=>y0+sin(a*9+t*20)*h*.022;x.save();x.translate(X,Y);x.rotate(g);
   x.save();x.beginPath();x.moveTo(-h,-h);x.lineTo(h,-h);for(let i=20;i>=0;i--)x.lineTo(-h+i/20*2*h,on(i/20*4));x.closePath();x.clip();if(u<1)marmol(0,0,h,0,0);x.restore();
   x.save();x.beginPath();x.moveTo(-h,h*1.2);x.lineTo(h,h*1.2);for(let i=20;i>=0;i--)x.lineTo(-h+i/20*2*h,on(i/20*4));x.closePath();x.clip();pose(0,0,0,CEL*1.02,1,1,0,1);x.restore();
   if(u<1){x.strokeStyle='#0d0d10';x.lineWidth=h*.035;x.lineCap='round';x.beginPath();for(let i=0;i<=20;i++){const a=-h*.42+i/20*h*.84;x.lineTo(a,on((a+h)/(2*h)*4))}x.stroke();for(let i=0;i<14;i++){const p=(t*2.6+az(i))%1,a=(az(i+30)-.5)*h*.95;x.fillStyle='#0d0d10';x.beginPath();x.arc(a+(az(i+5)-.5)*h*.3*p,y0-h*.26*p+h*.4*p*p,h*.022*(1-p)+1,0,7);x.fill()}}x.restore();
   for(let i=0;i<12;i++){const p=(t-(TI+DU[1]*.42)-i*.02)/.5;if(p>0&&p<1){const a=i/12*2*PI;puf(X+cos(a)*S*(.28+.34*p),Y+sin(a)*S*(.3+.34*p),S*(.17-.07*p),(1-p)*1.6)}}}
  gris(su(TI-.05,TI+DU[1]*.55,t));grano(t,su(TI,TI+.4,t));
  const fl=su(CA-.14,CA,t);if(fl>0){x.globalAlpha=fl;x.fillStyle='#f4f3ee';x.fillRect(0,0,W,H);x.globalAlpha=1}return}
 /* 3. el cielo clasico */
 const py=pan(t),tb=t>ES?S*.045*exp(-(t-ES)*6):0;x.save();x.translate(sin(t*83)*tb,cos(t*71)*tb);if(ok(fon))x.drawImage(fon,(W-fw)/2*su(CA+DU[2]*.2,ES,t),-py,fw,fh);else{x.fillStyle='#d9d9d6';x.fillRect(0,0,W,H)}
 {/* el agujero que se queda arriba, dando vueltas, y se cierra */const r=S*.3*su(CA-.05,CA+.12,t)*(1-su(CA+DU[2]*.45,CA+DU[2]*.8,t)),Y=huY-py;if(r>1){x.save();x.translate(huX,Y);x.scale(1,.42);x.rotate(t12*7);for(let k=5;k>=0;k--){x.beginPath();for(let i=0;i<=36;i++){const a=i/36*2*PI,q=r*(.5+.15*k)*(1+.09*sin(a*3+k));x.lineTo(cos(a)*q,sin(a)*q)}x.fillStyle=['#09090b','#1b1b1e','#3c3c40','#6d6d70','#9c9c9e','#c9c9c8'][k];x.fill()}x.restore()}}
 if(t<ES){const u=(t-CA)/DU[2],Y=mez(huY,H*.46,su(0,.35,u))+(u>.72?pow((u-.72)/.28,1.8)*(suelo-H*.46-CEL*.3):0),sal=su(0,.2,u),k=u<.4?0:u<.62?1:floor(t*12)%2?0:0,X=W/2+sin(t12*8)*S*.035;
  x.strokeStyle='#1a1a1d';x.lineCap='round';for(let i=0;i<16;i++){const n=floor(t*12),a=az(i*7+n)*W,l=H*(.08+.16*az(i+n));x.globalAlpha=.35*su(.12,.3,u);x.lineWidth=1.5+2.5*az(i);const y=az(i*3+n)*H;x.beginPath();x.moveTo(a,y);x.lineTo(a,y+l);x.stroke()}x.globalAlpha=1;
  pose(k,X,Y,CEL*(.25+.75*sal),1-.08*su(.7,1,u),1+.14*su(.7,1,u),sin(t12*11)*.13+(k===1?.12:0),1)}
 else{const X=W/2,sm=(a,b,w,h)=>{x.fillStyle='rgba(20,20,24,.28)';x.beginPath();x.ellipse(a,b,w,h,0,0,7);x.fill()};sm(X,suelo+CEL*.005,CEL*(t<(o.corta?EN:MA)?.46:.25),CEL*.035);
  const fin3=o.corta?EN:MA;
  if(t<fin3){/* 4. tortita, y estrellas alrededor */const a=t-ES,m=muelle(a,.5,15),lev=su(fin3-.16,fin3,t);pose(2,X,suelo+CEL*.03,CEL*1.02,1+m*.7+.05*lev,max(.25,1-m-.35*lev));for(let i=0;i<16;i++){const p=a/.7-az(i)*.12;if(p>0&&p<1){const s=i%2?1:-1;puf(X+s*(CEL*.3+CEL*(.2+.5*az(i+4))*(1-exp(-3*p))),suelo-CEL*.05-az(i+8)*CEL*.16*p,CEL*(.12+.13*p),(1-p)*1.7)}}
   if(a<.16){x.save();x.translate(X,suelo-CEL*.06);x.strokeStyle='#17171a';x.lineWidth=CEL*.018;x.lineCap='round';for(let i=0;i<11;i++){const q=-PI*(i+.5)/11,r=CEL*(.5+a*1.4);x.beginPath();x.moveTo(cos(q)*r,sin(q)*r*.62);x.lineTo(cos(q)*(r+CEL*.13),sin(q)*(r+CEL*.13)*.62);x.stroke()}x.restore()}
   if(a>.22)for(let i=0;i<5;i++){const q=t12*4.6+i/5*2*PI,z=sin(q);estrella(X-CEL*.2+cos(q)*CEL*.22,suelo-CEL*.36+z*CEL*.05,CEL*(.035+.012*z)*su(.22,.4,a)*(1-lev),t12*3+i,i%2?'#fff':'#c9c9c6')}}
  else{const k=!o.corta&&t<CR?3:!o.corta&&t<EN?4:5,a=t-(k===3?MA:k===4?CR:EN),m=muelle(a,.3,19),sa=k===3?sin(cl(a/.26)*PI)*CEL*.2:k===5?sin(cl(a/.3)*PI)*CEL*.12:0;
   if(k===5){/* rayos girando detras */x.save();x.translate(X,suelo-CEL*.55);x.rotate(t12*.5);x.globalAlpha=.34*su(0,.2,a);x.fillStyle='#fff';for(let i=0;i<14;i++){x.beginPath();x.moveTo(0,0);const q=i/14*2*PI,L=hypot(W,H);x.lineTo(cos(q)*L,sin(q)*L);x.lineTo(cos(q+PI/14)*L,sin(q+PI/14)*L);x.fill()}x.restore()}
   const ti=k===4?.045*abs(sin(a*9)):0;pose(k,X,suelo-sa,CEL,1-m+ti,1+m-ti*.4,k===3?sin(t12*26)*.012:k===5?sin(t12*7)*.035:0);
   if(k===3&&a>.18){/* golpes de sorpresa */x.save();x.translate(X+CEL*.02,suelo-CEL*.82);x.strokeStyle='#17171a';x.lineCap='round';x.lineWidth=CEL*.02;const v=su(.18,.3,a);for(let i=0;i<5;i++){const q=-PI*.5+(i-2)*.42,r=CEL*.24;x.beginPath();x.moveTo(cos(q)*r,sin(q)*r);x.lineTo(cos(q)*(r+CEL*.1*v),sin(q)*(r+CEL*.1*v));x.stroke()}x.restore()}
   if(k===4&&a>.2){x.save();x.translate(X+CEL*.3,suelo-CEL*.86);x.rotate(.18+sin(t12*8)*.08);x.scale(su(.2,.34,a),su(.2,.34,a));x.font='700 '+CEL*.24+"px Georgia,'Times New Roman',serif";x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=CEL*.03;x.strokeStyle='#17171a';x.strokeText('?',0,0);x.fillStyle='#fff';x.fillText('?',0,0);x.restore()}
   if(k===5)for(let i=0;i<7;i++){const p=(a*1.5+az(i))%1,q=-PI*(.08+.84*i/6);estrella(X+cos(q)*CEL*(.34+.26*p),suelo-CEL*.5+sin(q)*CEL*(.42+.2*p),CEL*.045*sin(p*PI),p*3+i)}}}
 x.restore();grano(t,1);
 const re=1-su(CA,CA+.22,t);if(re>0){x.globalAlpha=re;x.fillStyle='#f4f3ee';x.fillRect(0,0,W,H);x.globalAlpha=1}
 if(t>CI){/* se cierra en circulo: se para un momento en su cara */const u=(t-CI)/DU[7],R=hypot(W,H)*.75,r=u<.45?mez(R,CEL*.27,su(0,.45,u)):u<.72?CEL*.27*(1+.05*sin((u-.45)*40)*(1-u)):CEL*.27*(1-su(.72,.95,u));x.fillStyle='#050507';x.beginPath();const cx=W/2-CEL*.05,cy=suelo-CEL*.665,rr=max(0,r);x.rect(0,0,W,H);x.moveTo(cx+rr,cy);x.arc(cx,cy,rr,0,2*PI,true);x.closePath();x.fill('evenodd')}}
const acaba=()=>{if(hecho)return;hecho=1;removeEventListener('resize',mide);prep();x.setTransform(1,0,0,1,0,0);x.fillStyle='#050507';x.fillRect(0,0,cv.width,cv.height);pie.remove();o.fin()};
const prep=()=>{if(preH)return;preH=1;try{o.pre&&o.pre()}catch(q){console.error(q)}};
const paso=n=>{if(!vivo||hecho)return;t0=t0||n;const t=(n-t0)/1000;try{pinta(t)}catch(q){console.error(q);acaba();return}if(t>=FI){acaba();return}raf=requestAnimationFrame(paso)};
el.onclick=()=>acaba();
/* primero lo pesado, con la pantalla en negro; y no empieza sin los dibujos (como mucho 1,5 s) */
setTimeout(()=>{prep();Promise.race([Promise.all([fon,pos,car].map(i=>i.decode?i.decode().catch(()=>{}):0)),new Promise(r=>setTimeout(r,1500))]).then(()=>{if(vivo&&!hecho)raf=requestAnimationFrame(paso)})},60);
return{el,T:C,pinta,quita(){vivo=0;removeEventListener('resize',mide);cancelAnimationFrame(raf);el.style.pointerEvents='none';el.animate([{opacity:1},{opacity:0}],{duration:240,fill:'both'}).onfinish=()=>el.remove();setTimeout(()=>el.remove(),600)}}};
