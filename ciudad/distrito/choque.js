/* En la puerta de la oficina, antes de Hora punta: CIUCHOQUE(A). Los oficinistas salen en tromba por la puerta giratoria, uno te da un empujon,
   el cafe, el maletin y la tarjeta salen volando y la camara se va al encuadre del puzle (el fondo de `punta` en explica.js), que empieza ahi mismo.
   Devuelve una promesa. Se pinta en un lienzo encima del mapa, en coordenadas del mapa. Un toque se la salta. Dura DUR segundos. */
window.CIUCHOQUE=async A=>{'use strict';
const EX=window.CIUEX;if(A.rm||!EX)return;
const{sin,cos,abs,min,max,PI,hypot}=Math,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,su=u=>{u=cl(u);return u*u*(3-2*u)},DUR=2.9,GOLPE=.62,S=k=>{try{A.S_[k]&&A.S_[k]()}catch(_){}};
const[W,H]=A.dim,D=min(2,devicePixelRatio||1),X0=4110,Y0=2085,PX=4110,PY=1988,K=A.K,cv=document.createElement('canvas'),x=cv.getContext('2d'),ofi=new Image();ofi.src='ciudad/pers/oficinista.webp';
cv.width=W*D;cv.height=H*D;cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none';A.R.appendChild(cv);
/* la gente: cuando sale, por donde pasa al lado del caballo y hacia donde se va. El primero es el que empuja */
const G=[[.12,4158,4330,2190,1],[.42,4058,3890,2170,.96],[.72,4166,4270,2260,1.02],[.98,4052,3950,2250,.98],[1.22,4160,4350,2210,1]];
/* las tres cosas: donde caen y cuando */
const O=[['cafe',4030,2140,.74,-1],['maletin',4192,2136,.66,1],['tarjeta',4118,2188,.86,1]];
const c0={x:A.cam.x,y:A.cam.y,z:A.cam.z},z1=max(H/640,W/900),z2=max(H/1150,W/4716,H/2652);let t=0,ya={},vivo=1;const una=(k,f)=>{if(!ya[k]){ya[k]=1;f()}};
const pt=(a,b)=>A.PA(a,b);
function peon(g){const[t0,xm,xf,yf,e]=g,u=(t-t0)/.42;if(u<0||!ofi.naturalWidth)return;let a,b,q=1;if(u<1){const v=su(u);a=PX+(xm-PX)*v;b=PY+(2092-PY)*v;q=.72+.28*v}else{const v=u-1;a=xm+(xf-xm)*v*.62;b=2092+(yf-2092)*v*.62}
 const al=cl(u*4)*cl((3.1-u)*2);if(al<=0)return;const z=A.cam.z,h=98*e*q*z,w=h*ofi.naturalWidth/ofi.naturalHeight,s=abs(sin((t-t0)*11)),[X,Y]=pt(a,b);x.globalAlpha=al*.35;x.fillStyle='#0a0620';x.beginPath();x.ellipse(X,Y-2,w*.42,w*.13,0,0,7);x.fill();x.globalAlpha=al;x.save();x.translate(X,Y-s*11*z);x.rotate(sin((t-t0)*11)*.09);x.drawImage(ofi,-w/2,-h,w,h);x.restore();x.globalAlpha=1}
function cosa([k,a,b,d,s]){const u=(t-GOLPE)/d;if(u<0)return;const z=A.cam.z,v=min(1,u),r=u<1?0:abs(sin((u-1)*7))*exp((u-1)*-4)*16,h=u<1?sin(v*PI)*(120+20*s)+50*(1-v):r,X=X0+(a-X0)*v,Y=Y0+(b-Y0)*v,[p,q]=pt(X,Y),C=66*z;
 x.globalAlpha=.4;x.fillStyle='#0a0620';x.beginPath();x.ellipse(p,q,C*.34,C*.1,0,0,7);x.fill();x.globalAlpha=1;if(u>1){const g=x.createRadialGradient(p,q-C*.3,0,p,q-C*.3,C*.8);g.addColorStop(0,'rgba(255,220,120,.6)');g.addColorStop(1,'rgba(255,210,90,0)');x.fillStyle=g;x.fillRect(p-C,q-C*1.3,C*2,C*2);una(k,()=>S('cae'))}
 x.save();x.translate(p,q-C*.32-h*z);x.rotate(u<1?s*v*PI*2*(k==='maletin'?1:2):0);EX.cosa(x,k,0,0,C,t);x.restore()}
const exp=Math.exp;
function golpe(){const u=(t-GOLPE)/.34;if(u<=0||u>=1)return;const z=A.cam.z,[p,q]=pt(X0+24,Y0-62);x.strokeStyle='rgba(255,246,208,'+(1-u)+')';x.lineCap='round';x.lineWidth=(7*(1-u)+1)*z;for(let k=0;k<10;k++){const a=k/10*PI*2+.3,r=(34+62*u)*z;x.beginPath();x.moveTo(p+cos(a)*r,q+sin(a)*r);x.lineTo(p+cos(a)*(r+26*(1-u)*z),q+sin(a)*(r+26*(1-u)*z));x.stroke()}}
function globo(){const u=(t-1.3)/.16,f=cl((DUR-.55-t)/.2);if(u<=0||f<=0)return;const e=u<1?u*1.12:1+.12*exp(-(u-1)*3)*cos((u-1)*5),[p,q]=pt(X0,Y0-132);x.save();x.globalAlpha=f;x.translate(p,q);x.scale(e,e);x.font='900 19px Nunito,system-ui,sans-serif';const w=x.measureText('¡Mis cosas!').width+30;x.fillStyle='#fffaf0';x.strokeStyle='#23180f';x.lineWidth=2.5;x.beginPath();x.roundRect(-w/2,-40,w,36,14);x.fill();x.stroke();x.beginPath();x.moveTo(-8,-5.5);x.lineTo(0,7);x.lineTo(8,-5.5);x.fill();x.stroke();x.fillRect(-7,-9,14,4.5);x.fillStyle='#23180f';x.textAlign='center';x.textBaseline='middle';x.fillText('¡Mis cosas!',0,-21);x.restore()}
const pinta=()=>{if(!vivo)return;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);const c=O.slice().sort((a,b)=>a[2]-b[2]);G.forEach(peon);c.forEach(cosa);golpe();globo();requestAnimationFrame(pinta)};
/* los vecinos que esten delante se apartan */const VE=[...A.GT.values()].filter(v=>v.y>Y0-30&&v.y<Y0+190&&abs(v.x-X0)<120).map(v=>({v,x:v.x,y:v.y,d:(v.x<X0?-1:1)*(165-abs(v.x-X0))}));
A.CINE();A.calla=1;K.x=X0;K.y=Y0;A.cara('N');requestAnimationFrame(pinta);
await A.plano(DUR,p=>{t=p*DUR;una('puerta',()=>S('edif'));
 for(const q of VE){q.v.r=[];q.v.w=900;q.v.x=q.x+q.d*su(t/.5);q.v.y=q.y}
 if(t>GOLPE)una('golpe',()=>{A.cara('S');K.sx=1.3;K.sy=.72;K.bv=-13;S('uy');S('salto')});
 const g=t-GOLPE;if(g>0){K.x=X0-20*sin(cl(g/.5)*PI);K.al=g<.4?46*sin(g/.4*PI):0}if(t>1.3)una('ay',()=>{K.sy=1.2;K.sx=.88;S('hola')});
 const a=su(t/.45),b=su((t-DUR+.75)/.75),tr=g>0?exp(-9*g)*9:0,x_=c0.x+(X0-c0.x)*a,y_=c0.y+(2068-c0.y)*a,z_=c0.z*Math.pow(z1/c0.z,a);return{x:x_+sin(t*95)*tr,y:y_+(1960-y_)*b+cos(t*83)*tr,z:z_*Math.pow(z2/z_,b)}});
K.x=X0;K.al=0;
return()=>{vivo=0;A.calla=0;cv.remove();A.FCINE()}};
