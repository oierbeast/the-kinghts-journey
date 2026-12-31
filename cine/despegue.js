/* El viaje del cohete, de la Lava al Espacio (lo llama launch() en index.html). Un lienzo a pantalla completa, por tiempos (T, en segundos):
   cuenta atras en la plataforma -> sale disparado y la camara le persigue -> nubes -> se apaga el motor: silencio, flota entre planetas ->
   de cerca, su cara en la ventana -> los marcianos se ponen al lado -> enciende otra vez y se va por arriba en un destello.
   DESPEGA({k0,ox,oy,wd,RKI,llama,PUF,say,tone,nz,vib,off,fin}): k0,ox,oy = escala y esquina del tramo del mapa, para que el primer fotograma sea el mapa.
   Todo sale del reloj (nada depende de los fotogramas por segundo). Devuelve {stop} */
window.DESPEGA=o=>{'use strict';
const{min,max,sin,cos,abs,exp,PI,pow,tanh,floor}=Math,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,su=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)},mez=(a,b,u)=>a+(b-a)*u;
const T={sale:1.5,corta:4.15,cerca:5.35,risa:6.05,lejos:6.75,ovni:6.85,agacha:7.75,acel:8.02,fin:9};
let W=1,H=1,D=1,M=1,{k0,ox,oy,wd}=o;const{RKI}=o,cv=document.createElement('canvas'),x=cv.getContext('2d');
/* se mide al empezar y cada vez que cambia la pantalla (pantalla completa, girar el movil); o.donde() = donde esta ahora el tramo del mapa */
const mide=q=>{W=innerWidth;H=innerHeight;D=min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;M=min(W,H*.62);if(q&&o.donde){const z=o.donde();if(z&&z.k0>0)({k0,ox,oy}=z)}};mide();addEventListener('resize',mide);
cv.className='esc';document.body.appendChild(cv);cv.animate([{opacity:0},{opacity:1}],{duration:300});
const img=s=>{const i=new Image();i.src=s;return i},ok=i=>i&&(i.complete?i.naturalWidth||i.width:0),ca=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c},azar=n=>{const e=sin(n*127.1+11.7)*43758.5453;return e-floor(e)};
const cielo=img('mapa/cielo-cohete.webp'),tie=img('mapa/despegue'+(wd?'-w':'')+'.webp'),lava=img('mapa/5-lava.webp'),li=wd&&img('mapa/lava-izq.webp'),ld=wd&&img('mapa/lava-der.webp'),pla=img('nova/cosas.webp'),cos_=img('luna/cosas.webp'),cara=img('mapa/marble-caras.webp');
/* el horizonte, sin el camino de arriba y fundido con el cielo nuevo */
let tierra=null;const horizonte=()=>{if(tierra||!ok(tie))return tierra;const s=tie.naturalHeight/1590;return tierra=ca(tie.naturalWidth,tie.naturalHeight,y=>{y.drawImage(tie,0,0);const g=y.createLinearGradient(0,520*s,0,930*s);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');y.globalCompositeOperation='destination-out';y.fillStyle=g;y.fillRect(0,0,tie.naturalWidth,930*s);y.fillStyle='#000';y.fillRect(0,0,tie.naturalWidth,521*s)})};
const P1=o.PUF('#fffaf2','#d5cbdc'),P2=o.PUF('#ffe3b8','#f0a878');
const nube=sd=>ca(520,240,y=>{const b=[];for(let i=0;i<11;i++){const u=i/10*2-1;b.push([260+u*185,150-(1-u*u)*42+azar(sd+i)*18,(1-abs(u)*.55)*(44+azar(sd*3+i)*24)])}const p=(c,dx,dy,k)=>{y.fillStyle=c;b.forEach(([X,Y,r])=>{y.beginPath();y.arc(X+dx,Y+dy,r*k,0,7);y.fill()})};y.filter='blur(1.5px)';p('#5f77ab',0,9,1);p('#93abd6',0,0,.98);p('#dbe7fa',-5,-11,.76)});
const N=[nube(2),nube(7),nube(13)],NU=Array.from({length:13},(_,i)=>({r:1080-i*235-azar(i+3)*90,x:(i%2?1:-1)*(.2+.36*azar(i*5+1)),d:i%3===1?1.7:1.12,w:.62+.4*azar(i+20),n:i%3}));
const EST=Array.from({length:80},(_,i)=>[azar(i),azar(i+200),.5+azar(i+400)*1.5]);
/* altura en filas del dibujo: arranca fuerte y, al cortar el motor, sigue por inercia */
const tc=T.corta-T.sale,hc=430*pow(tc,2.1),vc=430*2.1*pow(tc,1.1),alt=t=>{const q=t-T.sale;return q<=0?0:q<tc?430*pow(q,2.1):hc+vc*.42*(1-exp(-(q-tc)*2.4))};
const emp=t=>t<.35?0:t<T.sale?.2+.3*su(.6,T.sale,t):t<T.corta-.3?1:t<T.corta?(floor(t*22)%2?.55:.2):t<T.acel?(t>T.agacha?.25*(floor(t*20)%2):0):1.35;
const muelle=(a,k=.3)=>a<0?0:k*exp(-3.2*a)*cos(a*13);
function forma(t){if(t<T.sale){const u=su(.55,T.sale-.06,t);return[1+.16*u,1-.2*u]}if(t<T.corta){const m=muelle(t-T.sale,.3);return[1-m*.62,1+m]}if(t<T.agacha){const m=muelle(t-T.corta,-.1);return[1-m,1+m]}if(t<T.acel){const u=su(T.agacha,T.acel-.03,t);return[1+.2*u,1-.24*u]}return[.8,1.3]}
const giro=t=>.36*su(T.corta,T.cerca-.1,t)*(1-.75*su(T.cerca-.2,T.cerca+.3,t))+.2*su(T.lejos,T.lejos+.5,t)*(1-su(T.agacha-.15,T.acel-.05,t))+(t>T.corta&&t<T.acel?sin((t-T.corta)*2.1)*.05:0)-.09*su(T.lejos,T.lejos+.5,t);
const expr=t=>t<T.sale?1:t<T.corta+.35?0:t<T.risa?0:t<T.lejos+.2?3:t<T.agacha?5:7;
/* una casilla de una tira, centrada en (X,Y), ancho w */
const cas=(i,c,cw,ch,X,Y,w,a=0)=>{if(!ok(i))return;x.save();x.translate(X,Y);x.rotate(a);x.drawImage(i,c*cw,0,cw,ch,-w/2,-w*ch/cw/2,w,w*ch/cw);x.restore()};
function ventana(r,t,cerca){x.beginPath();x.arc(0,0,r,0,7);const g=x.createRadialGradient(-r*.3,-r*.4,r*.1,0,0,r*1.1);g.addColorStop(0,'#58bcd0');g.addColorStop(.7,'#1f7488');g.addColorStop(1,'#0d3a4d');x.fillStyle=g;x.fill();
 if(ok(cara)){x.save();x.clip();const h=r*2.35,w=h*340/384,fl=t>T.corta?1:0,sus=t>=T.risa&&t<T.lejos+.2?abs(sin((t-T.risa)*13))*.05:0;x.translate(fl*sin(t*1.7)*r*.09,r*(1.24+fl*.07*sin(t*2.3)-sus)+(t<T.sale?sin(t*70)*r*.03:0));x.rotate(fl*sin(t*1.3)*.09);x.drawImage(cara,expr(t)*340,0,340,384,-w/2,-h,w,h);x.restore()}
 x.save();x.beginPath();x.arc(0,0,r,0,7);x.clip();if(cerca>.05&&ok(pla)){x.globalAlpha=.2*cerca;cas(pla,1,320,320,r*(.95-1.0*su(T.cerca,T.lejos,t)),r*.62,r*.8,.3)}x.globalAlpha=.24;x.fillStyle='#fff';x.beginPath();x.moveTo(-r,-r*.1);x.quadraticCurveTo(-r*.75,-r*.85,r*.05,-r);x.lineTo(r*.32,-r);x.quadraticCurveTo(-r*.5,-r*.6,-r*.72,r*.25);x.closePath();x.fill();x.restore();
 if(cerca>.02){/* de cerca el aro se dibuja, porque la foto del cohete no da para tanto */x.globalAlpha=cerca;const a=x.createLinearGradient(-r,-r,r,r);a.addColorStop(0,'#fff0b0');a.addColorStop(.35,'#e9b442');a.addColorStop(.7,'#9a6416');a.addColorStop(1,'#e9b442');x.lineWidth=r*.26;x.strokeStyle='#3a210a';x.beginPath();x.arc(0,0,r*1.1,0,7);x.stroke();x.lineWidth=r*.21;x.strokeStyle=a;x.beginPath();x.arc(0,0,r*1.1,0,7);x.stroke();for(let i=0;i<10;i++){const b=i/10*2*PI+.3;x.fillStyle='#6d430f';x.beginPath();x.arc(cos(b)*r*1.1,sin(b)*r*1.1,r*.05,0,7);x.fill();x.fillStyle='#ffe9a0';x.beginPath();x.arc(cos(b)*r*1.1-r*.012,sin(b)*r*1.1-r*.014,r*.026,0,7);x.fill()}x.globalAlpha=1}}
function cohete(X,Y,rw,t,cerca){const rh=rw*680/300,q=rh/680,[a,b]=forma(t),e=emp(t),te=t<T.sale&&t>.35?sin(t*95)*rw*.016*su(.35,1.2,t):0,wy=-rh/2+rh*.3205+rw*.11;
 x.save();x.translate(X+te,Y);x.rotate(giro(t));x.translate(0,rh*.18);x.scale(a,b);x.translate(0,-rh*.18);
 if(e>.02){const k=[1,.88,1.1,.94,1.05,.84][floor(t*12)%6],y0=-rh/2+446*q;const g=x.createRadialGradient(0,y0+rh*.1,0,0,y0+rh*.1,rw*1.3);g.addColorStop(0,'rgba(255,176,74,'+.42*min(1,e)+')');g.addColorStop(1,'rgba(255,122,26,0)');x.fillStyle=g;x.fillRect(-rw*1.4,y0-rw*1.2,rw*2.8,rw*2.8);o.llama(x,y0,rw*.4*(.6+.4*min(1,e)),rh*.38*e*k,floor(t*12))}
 if(ok(RKI))x.drawImage(RKI,1800,0,300,460,-rw/2,-rh/2,rw,460*q);x.translate(0,wy);ventana(rw*.11,t,cerca);x.restore()}
const puf=(i,X,Y,s,a)=>{if(a<=0||Y<-s||Y>H+s)return;x.globalAlpha=min(1,a);x.drawImage(i,X-s/2,Y-s/2,s,s*.92);x.globalAlpha=1};
const S=[[0,()=>{o.nz(1.5,160,700,.12);[0,.45,.9].forEach(d=>o.tone(440,440,.12,.12,'square',.15+d))}],[T.sale,()=>{o.nz(2.7,1500,260,.2);o.tone(60,210,2.4,.14,'sawtooth');o.tone(130,44,.5,.26,'sine');o.vib([90,30,60])}],[T.corta-.3,()=>{o.nz(.12,700,200,.12);o.nz(.12,600,160,.1,.17)}],[T.corta+.2,()=>[523,784,988,1175].forEach((f,i)=>o.tone(f,f,1.5,.05,'sine',i*.24))],[T.risa,()=>[620,560,640,560].forEach((f,i)=>o.tone(f,f*.86,.09,.07,'triangle',i*.12))],[T.ovni,()=>{for(let i=0;i<6;i++)o.tone(500,900,.13,.035,'sine',i*.14)}],[T.acel,()=>{o.nz(.9,300,2600,.2);o.tone(120,980,.6,.12,'sawtooth');o.vib(50)}],[T.acel+.6,()=>{o.tone(1568,1568,.5,.07,'sine');o.tone(2093,2093,.6,.05,'sine',.08)}]];let si=0,dicho='';
let vivo=true,raf=0,t0=0;
function pinta(t){
 while(si<S.length&&t>=S[si][0]){try{S[si][1]()}catch(_){}si++}
 const n=t<.15?'':t<.6?'3':t<1.05?'2':t<T.sale?'1':'';if(n!==dicho){dicho=n;o.say(n)}
 /* camara */
 const z=k0*(1+.32*su(0,1.4,t)),mov=su(.1,1.3,t),rx=mez(ox+540*k0,W/2,mov),ry=mez(oy+1518*k0,H*.6,mov)-H*.08*su(T.sale+1,T.corta,t),h=alt(t),hl=alt(t-.24),lim=H*.27,off=lim*tanh((h-hl)*z/lim)*(1-su(T.corta-.2,T.corta+.8,t)),wy=1518-hl,Y=r=>ry+(r-wy)*z,X=c=>rx+(c-540)*z;
 const cer=su(T.cerca-.12,T.cerca+.32,t)*(1-su(T.lejos-.05,T.lejos+.38,t)),rw=300*z*mez(1,1.1,su(T.corta,T.cerca,t)),zc=pow(M*.4/(rw*.11),cer),sal=t<T.acel?0:pow((t-T.acel)/.5,2.4)*H*1.05;
 const cy=ry-off+(t>T.corta?sin((t-T.corta)*1.9)*H*.012:0),esp=su(T.corta-.9,T.corta+.1,t),tb=t<T.sale?su(.4,T.sale,t)*2.4:5.5*exp(-(t-T.sale)*1.5)+(t>T.acel?7*exp(-(t-T.acel)*4):0);
 x.setTransform(D,0,0,D,0,0);x.globalAlpha=1;x.fillStyle='#0b0a1f';x.fillRect(0,0,W,H);x.translate(sin(t*91)*tb,cos(t*77)*tb);
 /* cielo pintado: baja despacio */
 if(ok(cielo)){const e=max(W/1080,H*1.22/1886)*(1+.05*cer),w=1080*e,hh=1886*e,p=cl((h/(hc+vc*.42))*.72+.28*su(T.corta,T.fin,t));x.drawImage(cielo,(W-w)/2,(H-hh)*(1-p),w,hh)}
 /* estrellas que se estiran con la velocidad */
 const vel=t<T.corta?su(T.sale+.9,T.corta-.5,t)*(1-su(T.corta-.3,T.corta+.25,t)):t>T.acel?su(T.acel,T.acel+.2,t):0;if(vel>.01){x.strokeStyle='#eaf2ff';x.lineCap='round';EST.forEach(q=>{const l=H*.16*q[2]*vel,y=(q[1]*H*1.4+(t<T.corta?h*z*.3:(t-T.acel)*H*2.4)*q[2])%(H*1.4)-H*.2;x.globalAlpha=vel*(.2+.3*q[2]/2);x.lineWidth=q[2];x.beginPath();x.moveTo(q[0]*W,y);x.lineTo(q[0]*W,y+l);x.stroke()});x.globalAlpha=1}
 /* planetas: aparecen al salir de las nubes */
 if(esp>0){const u=cl((t-T.corta+.9)/(T.fin-T.corta+.9)),e=1-pow(1-u,2),k=1+.35*cer,py=(1-esp)*-H*.5,q=(a,b)=>[W/2+(a-.5)*W*k,H/2+(b-.5)*H*k];x.globalAlpha=esp;
  let p=q(.2,.17+.1*e);cas(pla,3,320,320,p[0],p[1]+py,M*.17*k);p=q(.83,.13+.14*e);cas(pla,0,320,320,p[0],p[1]+py*1.3,M*.5*k,-.1+.12*e);
  p=q(.1+.06*e,1.32-.42*e);cas(pla,1,320,320,p[0],p[1],M*(1.25-.45*e)*k,.25*e);
  const s=cl((t-T.corta-.1)/2.1);if(s>0&&s<1){p=q(1.25-1.6*s,.36+.1*s);cas(pla,4,320,320,p[0],p[1],M*.36*k,-.3+.9*s)}x.globalAlpha=1}
 /* la tierra y la lava, en su sitio del mapa */
 if(Y(520)<H+20){const f=horizonte(),L=wd?-1138:0,A=wd?3356:1080;if(f)x.drawImage(f,X(L),Y(0),A*z,1590*z+1);if(!wd){/* por si el zoom aun no llena los lados */}
  if(Y(1590)<H){if(wd){ok(li)&&x.drawImage(li,X(-1138),Y(1590),1164*z,1775*z);ok(ld)&&x.drawImage(ld,X(1054),Y(1590),1164*z,1775*z)}ok(lava)&&x.drawImage(lava,X(0),Y(1590),1080*z,1775*z)}
  if(ok(RKI))x.drawImage(RKI,0,0,300,680,X(390),Y(1178),300*z,680*z)}
 const nub=cerca=>NU.forEach((q,i)=>{if((q.d>1.4)!==cerca)return;const w=q.w*max(M,W*.42)*(cerca?1.35:1),y=H*.45+(q.r-(1518-h))*z*q.d;if(y<-w||y>H+w||t<T.sale)return;x.globalAlpha=(cerca?.82:.92)*su(T.sale,T.sale+.3,t);x.drawImage(N[q.n],W/2+q.x*max(W,M)*(cerca?1.15:1)-w/2,y-w*.23,w,w*240/520);x.globalAlpha=1});
 nub(false);
 /* humo: el del suelo sale a los lados y se queda; el de la estela marca por donde ha subido */
 if(t<T.corta+1.2){for(let i=0;i<44;i++){const b=.7+i*.036,a=t-b,li_=1.7+azar(i)*.8;if(a<0||a>li_)continue;const f=b<T.sale-.1?.5:1,s=(i%2?1:-1),d=(110+azar(i+50)*430)*f*(1-exp(-2.4*a)),u=a/li_;puf(azar(i+9)<.3&&a<.6?P2:P1,X(540+s*(d+30)),Y(1518+262-azar(i+70)*34-60*u*f),300*z*(.24+.42*u+.16*azar(i+90))*(.6+.4*f),(1-u)*1.7)}
  for(let i=0;i<58;i++){const b=T.sale+.05+i*.042,a=t-b,L=1.15;if(b>T.corta-.35||a<0||a>L)continue;const u=a/L;puf(a<.16?P2:P1,X(540+(azar(i+30)-.5)*70*(1+u)),Y(1518-alt(b)+235+20*u),300*z*(.27+.36*u),(1-u)*1.5)}}
 if(t>T.sale&&t<T.sale+.55){const p=(t-T.sale)/.55;x.globalAlpha=1-p;x.lineWidth=8*(1-p)+1;x.strokeStyle='#fff6df';x.beginPath();x.ellipse(X(540),Y(1770),300*z*(.4+2*p),300*z*(.1+.4*p),0,0,7);x.stroke();x.globalAlpha=1}
 /* las piezas sobre rocas pasan por delante, a los lados */
 const roca=(c,a,b,xx,w,dir)=>{const u=(t-a)/(b-a);if(u<0||u>1)return;cas(pla,c,320,320,W/2+xx*max(W*.5,M*.55)+dir*M*.12*u,-M*.4+(H+M*.8)*u,M*w,dir*(.5*u-.2))};
 roca(5,T.corta-.05,T.corta+2.5,-.78,.34,1);
 /* el ovni se pone al lado, le miran y el cohete les deja dando vueltas */
 const ov=t-T.ovni;let oX=0,oY=0;if(ov>0){const e=1-pow(1-cl(ov/.75),3),v=t-T.acel;oX=mez(-M*.4,W/2-M*.27,e)-(v>0?M*.35*v:0);oY=H*.52+sin(t*5)*H*.012+(v>0?H*.14*v:0);cas(cos_,1,480,420,oX,oY,M*.43,v>0?v*4.5*exp(-v*.5):sin(t*4)*.1+.16*(1-e))}
 /* el cohete, con el zoom a la ventana */
  if(t>T.acel)for(let i=0;i<20;i++){const b=T.acel+i*.024,a=t-b;if(a<0||a>.7)continue;const s=pow((b-T.acel)/.5,2.4)*H*1.05;puf(a<.14?P2:P1,rx+(azar(i)-.5)*rw*.25,cy-s+rw*.8,rw*(.26+.4*a),(1-a/.7)*1.4)}
 {const wyy=-rw*680/300*(.5-.3205)+rw*.11,g=giro(t),vx=W/2+(rx-W/2)-sin(g)*wyy,vy=cy+cos(g)*wyy-sal;x.save();if(cer>0){x.translate(mez(vx,W/2,cer),mez(vy,H*.48,cer));x.scale(zc,zc);x.translate(-vx,-vy)}const rox=rx+(t>T.ovni?M*.17*su(T.ovni,T.ovni+.7,t)*(1-su(T.agacha,T.acel,t)):0);if(sal<H*1.6)cohete(rox,cy-sal,rw,t,su(.1,.6,cer));x.restore();
  /* destello donde desaparece */
  const d=(t-T.acel-.56)/.4;if(d>0&&d<1){const r=M*.2*sin(d*PI),yy=H*.07;x.save();x.translate(rx,yy);x.rotate(d*.7);x.fillStyle='#fffbe6';x.beginPath();for(let i=0;i<8;i++){const a=i/8*2*PI,q=i%2?r*.13:r;x.lineTo(cos(a)*q,sin(a)*q)}x.closePath();x.fill();x.restore()}}
 roca(7,T.corta+.5,T.corta+2.2,.92,.46,-1);
 nub(true);
 /* lineas a los lados al salir */
 const ra=su(T.sale+.05,T.sale+.4,t)*(1-su(T.corta-.9,T.corta-.3,t));if(ra>.02){const st=floor(t*12);x.strokeStyle='#fffaf0';x.lineCap='round';for(let i=0;i<8;i++){const s=i%2?1:-1,XX=W/2+s*(rw*.9+azar(i*7+st)*max(50,W/2-rw)),YY=azar(i*13+st)*H,l=H*(.07+.12*azar(i+st*3));x.globalAlpha=ra*.6;x.lineWidth=2+2*azar(i+st);x.beginPath();x.moveTo(XX,YY);x.lineTo(XX,YY+l);x.stroke()}x.globalAlpha=1}
 const ne=su(T.fin-.22,T.fin,t);if(ne>0){x.setTransform(D,0,0,D,0,0);x.globalAlpha=ne;x.fillStyle='#0b0a1f';x.fillRect(0,0,W,H);x.globalAlpha=1}}
const paso=n=>{if(!vivo||o.off())return;t0=t0||n;const t=(n-t0)/1000;try{pinta(min(t,T.fin))}catch(e){console.error(e);o.fin();return}if(t>=T.fin){o.fin();return}raf=requestAnimationFrame(paso)};
/* espera (poco) a los dibujos para que no salgan a medias */
const I=[tie,cielo,cara,lava].map(i=>i.decode?i.decode().catch(()=>{}):0);Promise.race([Promise.all(I),new Promise(r=>setTimeout(r,1200))]).then(()=>{raf=requestAnimationFrame(paso)});
return{T,pinta,stop(){vivo=false;removeEventListener('resize',mide);cancelAnimationFrame(raf);cv.remove()}}};
