/* El dibujo de los niveles de El Parque (tableros, reglas y frases: ciudad/parque/niveles.js). Los pinta CIURETO (ciudad/retos.js).
   Cada uno: {fondo, pinta(e), y opcionales choca(G,s,q), previa}. e trae el lienzo (x), la casilla (C, X0, Y0, centro), el estado (s, anim, u) y lo comun.
   Los cinco estan hechos. escena() pinta el sitio de fondo y tabla(hay) el tablero de losas azules (ciudad/explica.js). */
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
 e.escena();e.tabla();if(!anim&&!aviso&&!ganado)marcas(G.saltos(s).filter(q=>!ig(q,s.z)),'#1565d8');
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const c=G.d[j][i],[a,b]=centro([i,j]);
  if(c==='#')seto(x,a,b,C,i*7+j);
  if(c==='M'){const gl=x.createRadialGradient(a,b,0,a,b,C*.8);gl.addColorStop(0,'rgba(255,230,140,'+(.7+.2*sin(T*3))+')');gl.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=gl;x.fillRect(a-C,b-C,C*2,C*2);
   x.fillStyle='#e8dcc0';x.fillRect(a-C*.28,b-C*.08,C*.56,C*.42);x.fillStyle='#6b4a2c';x.fillRect(a-C*.08,b+C*.08,C*.16,C*.26);x.fillStyle='#2f6b52';x.beginPath();x.moveTo(a-C*.44,b-C*.06);x.lineTo(a,b-C*.46);x.lineTo(a+C*.44,b-C*.06);x.closePath();x.fill();x.strokeStyle='#d9b45a';x.lineWidth=C*.04;x.stroke()}}
 /* donde pisara el perro: una sombra tenue por cada salto posible; fuerte la de la casilla que senalas */
 if(!anim&&!aviso&&!ganado){const dest=G.saltos(s),pasos=[];for(const q of dest){const z=G.paso(s.z,q);if(!ig(z,s.z)&&!esta(pasos,z))pasos.push(z)}
  for(const z of pasos){const[a,b]=centro(z);huella(x,a,b,C*.26,'rgba(255,236,190,.55)')}
  if(previa&&esta(dest,previa)){const z=G.paso(s.z,previa),[a,b]=centro(z),[c,d]=centro(s.z),mal=!G.puede(nivel,s,previa),[p,q]=centro(previa);
   x.fillStyle=mal?'rgba(214,48,36,.5)':'rgba(21,101,216,.22)';x.fillRect(p-C/2,q-C/2,C,C);
   x.fillStyle='rgba(20,10,4,.6)';x.beginPath();x.ellipse(a,b+C*.1,C*.34,C*.24,0,0,7);x.fill();huella(x,a,b,C*.36,'#fff1d0');
   if(!ig(z,s.z)){x.strokeStyle='rgba(40,20,8,.8)';x.lineWidth=C*.06;x.setLineDash([C*.1,C*.08]);x.beginPath();x.moveTo(c,d);x.lineTo(a,b);x.stroke();x.setLineDash([])}}}
 /* primero saltas tu y luego el da su paso */
 const uc=min(1,u/.6),ud=max(0,(u-.55)/.45),p=anim?lpos(anim.a,anim.b,uc):s.p,z0=s.z,z1=anim?G.paso(s.z,anim.b):s.z,z=aviso?aviso.q:[z0[0]+(z1[0]-z0[0])*ud,z0[1]+(z1[1]-z0[1])*ud];
 const perroPinta=()=>{const[a,b]=centro(z);x.fillStyle='rgba(30,18,8,.4)';x.beginPath();x.ellipse(a,b+C*.3,C*.34,C*.13,0,0,7);x.fill();{const i=e.EX.perro();figura(i,a,b-(anim?sin(ud*PI)*C*.22:abs(sin(T*5))*C*.03),C)}};
 const caballo=()=>{const[a,b]=centro(p);figura(yo,a,b-(anim?sin(uc*PI)*C*.7:0),C*1.18)};
 if(z[1]<=p[1]){perroPinta();caballo()}else{caballo();perroPinta()}
 if(aviso)letra(e,'¡Guau!',Y0+al/2,'#ffd28a')}};
/* ---- 2 · Las flores: el jardin. Cerradas son capullos; abiertas, flores grandes ---- */
const flores={fondo:'#1d2e18',ult:null,tc:-9,
pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,nivel,centro,figura,yo,lpos,marcas,EX}=e;if(s!==this.ult){this.ult=s;this.tc=T}
 e.escena();e.tabla((i,j)=>G.d[j][i]!=='#');marcas(G.saltos(s).filter(q=>G.puede(nivel,s,q)));
 const p=anim?lpos(anim.a,anim.b,u):s.p,F=[];let tot=0;
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const q=[i,j];if(!G.flor(q))continue;const k=tot++,[a,b]=centro(q),ab=s.o.includes(''+q),piso=ig(q,s.p)&&!anim,v=ig(q,s.p)?min(1,(T-this.tc)/.35):1,r=1+sin(v*PI)*.35;
  F.push([j-.1,()=>{if(ab){const g=x.createRadialGradient(a,b,0,a,b,C*.62);g.addColorStop(0,'rgba(255,214,120,'+(.4+.1*sin(T*2+k))+')');g.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=g;x.fillRect(a-C*.6,b-C*.6,C*1.2,C*1.2)}x.save();x.translate(a,b+(piso?C*.12:0));x.scale(r,r);EX.cosa(x,'flor:'+(ab?1:0),0,0,C*(ab?1.12:.95),T);x.restore()}])}
 F.push([p[1],()=>{const[a,b]=centro(p);figura(yo,a,b-(anim?sin(u*PI)*C*.7:0),C*1.18)}]);F.sort((a,b)=>a[0]-b[0]).forEach(f=>f[1]());
 /* cuantas hay abiertas */
 for(let k=0;k<tot;k++)EX.cosa(x,'flor:'+(k<s.o.length?1:0),W/2+(k-(tot-1)/2)*C*.62,Y0-C*.42,C*.62,T)}};
/* ---- 3 · El tiovivo: el anillo gira una casilla despues de cada salto y se lleva lo que tiene encima ---- */
const tiovivo={fondo:'#1a1d33',dur:.85,
pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,nivel,centro,figura,yo,lpos,marcas,EX}=e,A=G.anillo,uj=min(1,u/.55),v=max(0,(u-.55)/.45),ug=v*v*(3-2*v),en=q=>A.findIndex(c=>ig(c,q));
 e.escena();e.tabla((i,j)=>G.d[j][i]!=='#'||en([i,j])>=0);
 /* el suelo redondo del tiovivo: gira con los caballos */
 for(const q of A){const[a,b]=centro(q);x.fillStyle='rgba(196,62,52,.34)';x.fillRect(a-C/2+2,b-C/2+2,C-4,C-4)}
 marcas(G.saltos(s).filter(q=>G.puede(nivel,s,q)));
 if(!anim)for(let i=0;i<A.length;i++){const q=A[i],n=A[(i+1)%A.length],[a,b]=centro([(q[0]+n[0])/2,(q[1]+n[1])/2]),g=Math.atan2(n[1]-q[1],n[0]-q[0]),f=(T*1.5-i*.3)%1;x.save();x.translate(a,b);x.rotate(g);x.globalAlpha=.55+.45*sin(f*PI*2);x.strokeStyle='#4a2606';x.lineCap=x.lineJoin='round';for(const[w,c]of[[.13,'#4a2606'],[.07,'#ffd23f']]){x.strokeStyle=c;x.lineWidth=C*w;x.beginPath();x.moveTo(-C*.06,-C*.1);x.lineTo(C*.06,0);x.lineTo(-C*.06,C*.1);x.stroke()}x.restore()}
 const gira=q=>{const i=en(q);if(i<0||!anim)return q;const n=A[(i+1)%A.length];return[q[0]+(n[0]-q[0])*ug,q[1]+(n[1]-q[1])*ug]},F=[],col=['#c9584a','#5a86b8','#7a9a55','#a5744a'];
 {const[a,b]=centro([2.5,2.5]);F.push([2.5,()=>{const r=C*.5;x.fillStyle='#8c3a34';x.strokeStyle='#1c1722';x.lineWidth=3;x.beginPath();x.roundRect(a-r*.42,b-r*1.1,r*.84,r*2,6);x.fill();x.stroke();for(let k=0;k<3;k++){x.fillStyle=['#ffd84a','#fff3c4'][(k+floor(T*3))%2];x.beginPath();x.arc(a,b-r*.7+k*r*.6,r*.14,0,7);x.fill()}x.beginPath();x.moveTo(a-C*1.02,b-C*.42);x.lineTo(a,b-C*1.25);x.lineTo(a+C*1.02,b-C*.42);x.closePath();x.fillStyle='#d8503f';x.fill();x.stroke();x.save();x.clip();x.fillStyle='#f4ead0';for(let k=-3;k<4;k+=2){x.beginPath();x.moveTo(a,b-C*1.25);x.lineTo(a+k*C*.3,b);x.lineTo(a+(k+1)*C*.3,b);x.closePath();x.fill()}x.restore();x.beginPath();x.moveTo(a-C*1.02,b-C*.42);x.lineTo(a,b-C*1.25);x.lineTo(a+C*1.02,b-C*.42);x.closePath();x.stroke()}])}
 G.malo(s).forEach((q,k)=>{const c=gira(q);F.push([c[1],()=>{const[a,b]=centro(c);EX.caballito(x,a,b+sin(T*2.2+k*1.7)*C*.05,C*.46,col[k%4])}])});
 {const c=gira(G.oro(s));F.push([c[1]-.02,()=>{const[a,b]=centro(c),g=x.createRadialGradient(a,b,0,a,b,C*.8);g.addColorStop(0,'rgba(255,224,120,'+(.65+.15*sin(T*4))+')');g.addColorStop(1,'rgba(255,210,90,0)');x.fillStyle=g;x.fillRect(a-C*.8,b-C*.8,C*1.6,C*1.6);EX.caballito(x,a,b+sin(T*2.2)*C*.05,C*.48,'#ffd23f',true)}])}
 const p=anim?uj<1?lpos(anim.a,anim.b,uj):gira(anim.b):s.p;F.push([p[1]+.05,()=>{const[a,b]=centro(p);figura(yo,a,b-(anim&&uj<1?sin(uj*PI)*C*.7:0),C*1.18)}]);F.sort((a,b)=>a[0]-b[0]).forEach(f=>f[1]())}};
/* ---- 5 · Cambio de turno: dos bancos. Los blancos tienen que acabar abajo y los grises arriba ---- */
const turno={fondo:'#1a2030',
pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,nivel,centro,figura,yo,lpos,marcas,EX,SEL,ganado}=e,gr=EX.gris(),an=C*G.ancho,al=C*G.alto;
 e.escena();e.tabla((i,j)=>G.d[j][i]!=='#');
 /* los bancos, uno arriba y otro abajo, con quien tiene que acabar en cada uno */
 const banco=(b,im,t)=>{x.fillStyle='rgba(0,0,0,.4)';x.fillRect(X0+C*.9,b+C*.2,C*2.2,C*.12);for(const[d,h]of[[-.2,.12],[-.04,.12],[.12,.1]]){x.fillStyle='#a4703f';x.strokeStyle='#1c1722';x.lineWidth=2.5;x.beginPath();x.roundRect(X0+C*.8,b+d*C,C*2.4,h*C,3);x.fill();x.stroke()}x.font='800 '+round(max(13,C*.2))+'px Nunito,system-ui,sans-serif';const w=x.measureText(t).width+26;x.fillStyle='#0b0d1ce8';x.beginPath();x.roundRect(W/2-w/2,b-C*.02-13,w,26,13);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(t,W/2,b-C*.02+1)};
 banco(Y0-C*.42,gr,'Aquí, los grises');banco(Y0+al+C*.5,yo,'Aquí, los blancos');
 const todos=[...s.b.map(q=>[q,yo]),...s.g.map(q=>[q,gr])];
 if(SEL&&!anim){const[a,b]=centro(SEL);x.fillStyle='rgba(255,210,63,.55)';x.fillRect(a-C/2+1,b-C/2+1,C-2,C-2);marcas(G.saltos(s).filter(j=>ig(j[0],SEL)).map(j=>j[1]))}
 todos.map(([q,i])=>{const m=anim&&ig(anim.a,q),p=m?lpos(anim.a,anim.b,u):q;return[p[1],()=>{const[a,b]=centro(p),sa=m?sin(u*PI)*C*.7:SEL&&ig(SEL,q)?abs(sin(T*5))*C*.1:0;if(!SEL&&!anim&&!ganado){x.strokeStyle='rgba(255,210,63,'+(.45+.35*sin(T*4))+')';x.lineWidth=max(2,C*.05);x.beginPath();x.ellipse(a,b+C*.34,C*.38,C*.14,0,0,7);x.stroke()}figura(i,a,b-sa,C*(i===yo?1.12:1.22))}]}).sort((a,b)=>a[0]-b[0]).forEach(f=>f[1]())}};
return{nenufares,flores,tiovivo,perro,turno}})());
