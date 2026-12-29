/* El dibujo de los niveles de El Parque (tableros, reglas y frases: ciudad/parque/niveles.js). Los pinta CIURETO (ciudad/retos.js).
   Cada uno: {fondo, pinta(e), y opcionales choca(G,s,q), previa}. e trae el lienzo (x), la casilla (C, X0, Y0, centro), el estado (s, anim, u) y lo comun.
   Hechos: nenufares y perro. Faltan flores, tiovivo y turno.
   Dibujo que falta: el PERRO (de momento, el emoji). */
(window.CIUPARQUED=(()=>{'use strict';
const{min,max,sin,cos,abs,PI,round,floor,sign}=Math,ig=(a,b)=>a[0]===b[0]&&a[1]===b[1],esta=(l,q)=>l.some(c=>ig(c,q));
const emoji=(x,t,a,b,tam,espejo)=>{x.save();x.translate(a,b);if(espejo)x.scale(-1,1);x.textAlign='center';x.textBaseline='middle';x.font=round(tam)+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';x.fillStyle='#fff';x.fillText(t,0,0);x.restore()};
const letra=(e,t,b,color)=>{const{x,C,W}=e;x.textAlign='center';x.textBaseline='middle';x.font='900 '+round(C*.42)+'px Nunito,system-ui,sans-serif';x.lineWidth=5;x.strokeStyle='#0b1420';x.fillStyle=color;x.strokeText(t,W/2,b);x.fillText(t,W/2,b)};
/* ---- 1 · Los nenufares: el estanque de noche ---- */
function hoja(x,a,b,r,giro){x.save();x.translate(a,b);x.scale(1,.86);x.rotate(giro);x.fillStyle='rgba(2,8,20,.45)';x.beginPath();x.arc(3,6,r,0,7);x.fill();x.fillStyle='#2f7d46';x.beginPath();x.moveTo(0,0);x.arc(0,0,r,.32,PI*2-.12);x.closePath();x.fill();x.strokeStyle='#5fb46c';x.lineWidth=r*.09;x.stroke();x.strokeStyle='rgba(170,230,170,.35)';x.lineWidth=1.5;for(let k=1;k<7;k++){const q=.32+k*.86;x.beginPath();x.moveTo(0,0);x.lineTo(cos(q)*r*.82,sin(q)*r*.82);x.stroke()}x.restore()}
function loto(x,a,b,r){for(let k=0;k<8;k++){x.save();x.translate(a,b);x.rotate(k*PI/4);x.fillStyle=k%2?'#ffd1e6':'#ff9cc7';x.beginPath();x.ellipse(0,-r*.55,r*.28,r*.55,0,0,7);x.fill();x.restore()}x.fillStyle='#ffd84a';x.beginPath();x.arc(a,b,r*.3,0,7);x.fill()}
function ondas(x,a,b,r,u,alfa){x.strokeStyle='rgba(160,215,255,'+alfa*(1-u)+')';x.lineWidth=2;x.beginPath();x.ellipse(a,b,r*(.4+u),r*(.4+u)*.6,0,0,7);x.stroke()}
const nenufares={fondo:'#061426',
pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,centro,figura,yo,lpos,marcas,nivel}=e,an=C*G.ancho,al=C*G.alto;
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a2140');g.addColorStop(1,'#030b16');x.fillStyle=g;x.fillRect(0,0,W,H);
 /* la luna y su reflejo, y el agua que se mueve */
 x.fillStyle='rgba(235,240,255,.09)';for(let k=0;k<14;k++){const y=Y0+k*al/13,w=C*(.5+.35*sin(T*1.3+k));x.fillRect(X0+an*.76-w/2+sin(T+k)*5,y,w,3)}
 x.strokeStyle='rgba(120,180,230,.16)';x.lineWidth=2;for(let k=0;k<26;k++){const a=(k*137.5)%W,b=Y0-20+(k*83.7)%(al+40),d=sin(T*.9+k)*8;x.beginPath();x.moveTo(a+d,b);x.quadraticCurveTo(a+d+14,b-5,a+d+28,b);x.stroke()}
 const fl=G.d.flatMap((f,j)=>[...f].flatMap((c,i)=>c==='F'?[[i,j]]:[])),hundida=q=>esta(s.h,q);
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const c=G.d[j][i],q=[i,j],[a,b]=centro(q),bob=sin(T*1.6+i*2+j*3)*C*.018;
  if(c==='#'){if((i+j)%2){x.strokeStyle='#27563a';x.lineWidth=C*.04;for(let k=-2;k<3;k++){x.beginPath();x.moveTo(a+k*C*.08,b+C*.3);x.quadraticCurveTo(a+k*C*.1,b,a+k*C*.16+sin(T+k)*3,b-C*(.2+(k&1)*.1));x.stroke()}}continue}
  if(c==='M'){x.fillStyle='#6d6a63';x.beginPath();x.roundRect(a-C*.46,b-C*.42,C*.92,C*.84,C*.18);x.fill();x.strokeStyle='#a8a498';x.lineWidth=C*.05;x.stroke();const gl=x.createRadialGradient(a,b,0,a,b,C*.9);gl.addColorStop(0,'rgba(255,214,120,'+(.55+.12*sin(T*3))+')');gl.addColorStop(1,'rgba(255,200,100,0)');x.fillStyle=gl;x.fillRect(a-C,b-C,C*2,C*2);emoji(x,'🏮',a,b,C*.55);continue}
  if(c==='S'){x.fillStyle='#6b4a2c';for(let k=0;k<4;k++){x.beginPath();x.roundRect(a-C*.45,b-C*.4+k*C*.21,C*.9,C*.18,3);x.fill()}continue}
  if(hundida(q)){hoja(x,a,b,C*.26,i+j);x.fillStyle='rgba(6,22,44,.78)';x.beginPath();x.arc(a,b,C*.34,0,7);x.fill();ondas(x,a,b,C*.4,(T*.4+i*.3)%1,.4);continue}
  const hunde=anim&&ig(anim.a,q)?u:0;hoja(x,a,b+bob+hunde*C*.12,C*.42*(1-hunde*.35),i*1.3+j*.7);if(hunde)ondas(x,a,b,C*.5,hunde,.9);
  if(esta(fl,q)&&!esta(s.h,q)&&!ig(s.p,q))loto(x,a,b+bob,C*.24)}
 marcas(G.saltos(s).filter(q=>G.puede(nivel,s,q)),'#ffd23f');
 const p=anim?lpos(anim.a,anim.b,u):s.p,[a,b]=centro(p);figura(yo,a,b-(anim?sin(u*PI)*C*.7:0),C*1.18);
 /* las flores que llevas */
 const n=G.cogidas(s).length;for(let k=0;k<fl.length;k++){x.globalAlpha=k<n?1:.25;loto(x,W/2+(k-(fl.length-1)/2)*C*.7,Y0-C*.5,C*.24)}x.globalAlpha=1;
 if(G.d[s.p[1]][s.p[0]]==='M'&&n<fl.length&&!anim)letra(e,'Faltan flores',Y0+al+C*.35,'#ffc4de')}};
/* ---- 4 · El perro: el camino de setos ---- */
function huella(x,a,b,r,color){x.fillStyle=color;x.beginPath();x.ellipse(a,b+r*.25,r*.5,r*.4,0,0,7);x.fill();for(const[u,v]of[[-.55,-.2],[-.2,-.55],[.2,-.55],[.55,-.2]]){x.beginPath();x.ellipse(a+u*r,b+v*r,r*.17,r*.21,u*.4,0,7);x.fill()}}
function seto(x,a,b,C,i){x.fillStyle='rgba(10,20,8,.4)';x.beginPath();x.roundRect(a-C*.46,b-C*.38,C*.96,C*.92,C*.22);x.fill();x.fillStyle='#2c5a2a';x.beginPath();x.roundRect(a-C*.48,b-C*.48,C*.96,C*.92,C*.22);x.fill();for(let k=0;k<22;k++){x.fillStyle=['#3f7a34','#4e8d3c','#356b2d'][k%3];const u=((k*37+i*11)%19)/19-.5,v=((k*23+i*7)%17)/17-.5;x.beginPath();x.arc(a+u*C*.72,b+v*C*.68,C*.1,0,7);x.fill()}}
const perro={fondo:'#1d2e18',previa:true,
choca:()=>true,
pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,centro,figura,yo,lpos,marcas,nivel,aviso,previa,ganado}=e,an=C*G.ancho,al=C*G.alto;
 x.fillStyle=this.fondo;x.fillRect(0,0,W,H);x.fillStyle='rgba(120,160,70,.25)';for(let k=0;k<90;k++)x.fillRect((k*97.7)%W,(k*59.3)%H,3,7);
 x.fillStyle='#8b7551';x.beginPath();x.roundRect(X0-6,Y0-6,an+12,al+12,12);x.fill();
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const c=G.d[j][i],[a,b]=centro([i,j]);x.fillStyle=(i+j)%2?'#c9ad79':'#d6bc89';x.beginPath();x.roundRect(a-C/2+1,b-C/2+1,C-2,C-2,C*.1);x.fill();
  x.fillStyle='rgba(120,95,55,.35)';for(let k=0;k<5;k++)x.fillRect(a+(((k*31+i*17+j*5)%13)/13-.5)*C*.8,b+(((k*19+j*23+i)%11)/11-.5)*C*.8,3,2);
  if(c==='#')seto(x,a,b,C,i*7+j);
  if(c==='M'){const gl=x.createRadialGradient(a,b,0,a,b,C*.8);gl.addColorStop(0,'rgba(255,230,140,'+(.7+.2*sin(T*3))+')');gl.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=gl;x.fillRect(a-C,b-C,C*2,C*2);
   x.fillStyle='#e8dcc0';x.fillRect(a-C*.28,b-C*.08,C*.56,C*.42);x.fillStyle='#6b4a2c';x.fillRect(a-C*.08,b+C*.08,C*.16,C*.26);x.fillStyle='#2f6b52';x.beginPath();x.moveTo(a-C*.44,b-C*.06);x.lineTo(a,b-C*.46);x.lineTo(a+C*.44,b-C*.06);x.closePath();x.fill();x.strokeStyle='#d9b45a';x.lineWidth=C*.04;x.stroke()}}
 /* donde pisara el perro: una sombra tenue por cada salto posible; fuerte la de la casilla que senalas */
 if(!anim&&!aviso&&!ganado){const dest=G.saltos(s),pasos=[];for(const q of dest){const z=G.paso(s.z,q);if(!ig(z,s.z)&&!esta(pasos,z))pasos.push(z)}
  for(const z of pasos){const[a,b]=centro(z);huella(x,a,b,C*.26,'rgba(40,24,10,.3)')}
  marcas(dest.filter(q=>!ig(q,s.z)),'#1565d8');
  if(previa&&esta(dest,previa)){const z=G.paso(s.z,previa),[a,b]=centro(z),[c,d]=centro(s.z),mal=!G.puede(nivel,s,previa),[p,q]=centro(previa);
   x.fillStyle=mal?'rgba(214,48,36,.5)':'rgba(21,101,216,.22)';x.fillRect(p-C/2,q-C/2,C,C);
   x.fillStyle='rgba(20,10,4,.6)';x.beginPath();x.ellipse(a,b+C*.1,C*.34,C*.24,0,0,7);x.fill();huella(x,a,b,C*.36,'#fff1d0');
   if(!ig(z,s.z)){x.strokeStyle='rgba(40,20,8,.8)';x.lineWidth=C*.06;x.setLineDash([C*.1,C*.08]);x.beginPath();x.moveTo(c,d);x.lineTo(a,b);x.stroke();x.setLineDash([])}}}
 /* primero saltas tu y luego el da su paso */
 const uc=min(1,u/.6),ud=max(0,(u-.55)/.45),p=anim?lpos(anim.a,anim.b,uc):s.p,z0=s.z,z1=anim?G.paso(s.z,anim.b):s.z,z=aviso?aviso.q:[z0[0]+(z1[0]-z0[0])*ud,z0[1]+(z1[1]-z0[1])*ud];
 const perroPinta=()=>{const[a,b]=centro(z);x.fillStyle='rgba(30,18,8,.4)';x.beginPath();x.ellipse(a,b+C*.3,C*.34,C*.13,0,0,7);x.fill();emoji(x,'🐶',a,b-(anim?sin(ud*PI)*C*.22:abs(sin(T*5))*C*.03),C*.72,p[0]>z[0])};
 const caballo=()=>{const[a,b]=centro(p);figura(yo,a,b-(anim?sin(uc*PI)*C*.7:0),C*1.18)};
 if(z[1]<=p[1]){perroPinta();caballo()}else{caballo();perroPinta()}
 if(aviso)letra(e,'¡Guau!',Y0+al/2,'#ffd28a')}};
return{nenufares,perro}})());
