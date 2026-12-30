/* Lo comun de los puzles de la ciudad (los pinta ciudad/retos.js): el tablero con el estilo de los niveles de la campana (losas azules en alto, borde dorado, verde donde puedes caer),
   el sitio pintado de fondo, la flecha dorada de a donde hay que ir y la tarjeta que explica cada puzle antes de empezar (y con el boton «?»).
   Un puzle nuevo: su entrada en I = {t: titulo, m(s,G,n): que hay que hacer ahora, f: fondo [carpeta/prefijo, ancho y alto del mapa, x, y, alto visible], a(s,G,n): casillas con flecha, p: pasos de la tarjeta}.
   Un paso = [texto, escena]. Escena: {n:[columnas,filas], no:casillas sin losa, c:{'x,y':cosa fija}, f:[cuadros]}. Cuadro: {p:[x,y] tu caballo, o:{nombre:[cosa,x,y]} lo que se mueve, v:'si'|'no', r:[x,y,ancho,alto] zona roja, z:zona de luz}. */
(()=>{'use strict';
const{min,max,sin,cos,abs,PI,round,floor,ceil}=Math,TINTA='#1c1722',ig=(a,b)=>a[0]===b[0]&&a[1]===b[1],hs=(i,k=0)=>{const v=sin(i*127.1+k*74.7)*43758.5453;return v-floor(v)};
const su=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)};
/* ---- el tablero ---- */
const AZ=['#34407c','#3b4888','#2f3971','#414d90'];
function losa(x,a,b,C,i,j,tipo){const m=max(.6,C*.012),l=C-m*2,X=a-C/2+m,Y=b-C/2+m;
 x.fillStyle=tipo==='claro'?['#c9c6b8','#d3d0c3'][(i+j)%2]:tipo==='pisada'?'#7c86bd':tipo==='oro'?'#d9a92e':tipo==='verde'?['#5a9a9d','#64a5a6'][(i*3+j)%2]:AZ[floor(hs(i*7+j*13)*4)];x.fillRect(X,Y,l,l);
 x.save();x.beginPath();x.rect(X,Y,l,l);x.clip();x.lineCap='round';x.strokeStyle=tipo==='claro'?'rgba(90,86,72,.28)':'rgba(196,208,255,.2)';x.lineWidth=max(.7,C*.018);
 for(let k=0;k<2;k++){let u=hs(i+k*5,j)*l,v=0;x.beginPath();x.moveTo(X+u,Y);while(v<l){u+=(hs(i*3+k,j*5+v)-.5)*l*.36;v+=l*(.14+.14*hs(j,i+v));x.lineTo(X+u,Y+v)}x.stroke()}
 x.fillStyle='rgba(255,255,255,.10)';for(let k=0;k<9;k++)x.fillRect(X+hs(k,i*9+j)*l,Y+hs(k+20,j*7+i)*l,1.2,1.2);
 const g=x.createLinearGradient(X,Y,X+l,Y+l);g.addColorStop(0,'rgba(255,255,255,.13)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,20,.16)');x.fillStyle=g;x.fillRect(X,Y,l,l);x.restore();
 x.strokeStyle=tipo==='claro'?'#8b7a4c':'#c4b27c';x.lineWidth=max(1,C*.028);x.strokeRect(X,Y,l,l)}
/* el bloque: las losas que hay (hay(i,j)) y los lados, que se estrechan hacia abajo como en la campana */
function bloque(x,C,X0,Y0,nc,nf,hay,tipo){const cx=X0+nc*C/2,fy=Y0+nf*C*1.42,k=.62,pr=(a,b)=>[cx+(a-cx)*k,fy+(b-fy)*k];
 const cara=(a,b,c,d,col)=>{const p=pr(c,d),q=pr(a,b),g=x.createLinearGradient(0,min(b,d),0,max(p[1],q[1]));g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);x.fillStyle=g;x.strokeStyle='#0a0c1c';x.lineWidth=1;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(...p);x.lineTo(...q);x.closePath();x.fill();x.stroke()};
 {const p=pr(cx,Y0+nf*C);x.fillStyle='rgba(4,4,16,.38)';x.beginPath();x.ellipse(cx,p[1],nc*C*.42,C*.42,0,0,7);x.fill()}
 for(let j=0;j<nf;j++)for(let i=0;i<nc;i++){if(!hay(i,j))continue;const a=X0+i*C,b=Y0+j*C;
  if(!(i>0&&hay(i-1,j)))cara(a,b,a,b+C,['#12163a','#090b1e']);if(!(i<nc-1&&hay(i+1,j)))cara(a+C,b,a+C,b+C,['#0f1330','#080a1a']);if(!(j<nf-1&&hay(i,j+1)))cara(a,b+C,a+C,b+C,['#191e46','#0c0f29'])}
 for(let j=0;j<nf;j++)for(let i=0;i<nc;i++)if(hay(i,j)){const a=X0+(i+.5)*C,b=Y0+(j+.5)*C;x.fillStyle='#0c0f26';x.fillRect(a-C/2,b-C/2,C,C);losa(x,a,b,C,i,j,tipo&&tipo(i,j))}}
/* flecha dorada, como la del mapa de la campana */
function flecha(x,a,b,t,T,c){const y=b-abs(sin(T*3.4))*t*.35;x.save();x.translate(a,y);x.scale(t/40,t/40);x.lineJoin='round';x.beginPath();for(const[p,q]of[[-7,-46],[7,-46],[7,-22],[20,-22],[0,0],[-20,-22],[-7,-22]])x.lineTo(p,q);x.closePath();x.strokeStyle='#4a2606';x.lineWidth=6;x.stroke();const g=x.createLinearGradient(0,-46,0,0);g.addColorStop(0,c?'#e2f4ff':'#fff6b8');g.addColorStop(1,c||'#ffc21e');x.fillStyle=g;x.fill();x.restore()}
/* ---- el fondo: el sitio de la ciudad donde estas ---- */
const TR={};
function escena(x,f,W,H){if(!f)return false;const[ruta,mw,mh,cx,cy,alto]=f,l=TR[ruta]||(TR[ruta]=['00','01','10','11'].map(k=>{const i=new Image();i.src='ciudad/'+ruta+k+'.webp?v='+(f[6]||1);return i}));
 const z=max(H/alto,W/mw,H/mh),a=min(max(cx,W/2/z),mw-W/2/z),b=min(max(cy,H/2/z),mh-H/2/z);let ya=0;x.fillStyle='#141a28';x.fillRect(-10,-10,W+20,H+20);
 l.forEach((i,k)=>{if(!i.complete||!i.naturalWidth)return;ya++;const w=mw/2*z,h=mh/2*z;x.drawImage(i,W/2-a*z+(k%2)*w,H/2-b*z+(k>>1)*h,w+1,h+1)});
 x.fillStyle='rgba(10,12,34,.2)';x.fillRect(-10,-10,W+20,H+20);for(const[p,q]of[[0,150],[H,H-150]]){const g=x.createLinearGradient(0,p,0,q);g.addColorStop(0,'rgba(8,8,24,.88)');g.addColorStop(1,'rgba(8,8,24,0)');x.fillStyle=g;x.fillRect(-10,min(p,q),W+20,150)}return ya===4}
/* ---- lo que sale en los dibujos de la tarjeta ---- */
const IMG={},im=u=>IMG[u]||(IMG[u]=(()=>{const i=new Image();i.src=u;return i})()),FI={ofi:'ciudad/pers/oficinista.webp',el:'ciudad/pers/hermano.webp',perro:'ciudad/pers/r-laika.webp',gris:'ciudad/pers/caballo-gris.webp',rey:'ciudad/selva/rey.webp'};
const pol=(x,L,c,w)=>{x.beginPath();for(const p of L)x.lineTo(...p);x.closePath();x.fillStyle=c;x.fill();if(w){x.strokeStyle=TINTA;x.lineWidth=w;x.lineJoin='round';x.stroke()}};
const rr=(x,a,b,w,h,r,c,l)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=c;x.fill();if(l){x.strokeStyle=TINTA;x.lineWidth=l;x.stroke()}};
const txt=(x,t,a,b,s,c,bo='#0b0a12')=>{x.textAlign='center';x.textBaseline='middle';x.font='900 '+s+'px Nunito,system-ui,sans-serif';x.lineJoin='round';x.lineWidth=s*.2;x.strokeStyle=bo;x.strokeText(t,a,b);x.fillStyle=c;x.fillText(t,a,b)};
const KO={r:'#d2453c',a:'#3f86cf',m:'#e0b23c',v:'#3fa35c'};
function pieza(x,i,a,b,h){if(!i||!i.complete||!i.naturalWidth)return;const w=h*i.naturalWidth/i.naturalHeight;x.drawImage(i,a-w/2,b-h,w,h)}
function llave(x,a,b,r,c){x.save();x.translate(a,b);x.rotate(-.7);for(const[w,k]of[[.5,TINTA],[.28,c]]){x.strokeStyle=k;x.lineWidth=r*w;x.lineCap=x.lineJoin='round';x.beginPath();x.arc(0,-r*.5,r*.32,0,7);x.moveTo(0,-r*.16);x.lineTo(0,r*.8);x.moveTo(0,r*.45);x.lineTo(r*.3,r*.45);x.moveTo(0,r*.78);x.lineTo(r*.36,r*.78);x.stroke()}x.restore()}
function flor(x,a,b,r,ab,c='#ff9cc7',d='#ffd1e6'){if(!ab){x.strokeStyle='#2f6b41';x.lineWidth=r*.16;x.beginPath();x.moveTo(a,b+r*.9);x.lineTo(a,b);x.stroke();x.fillStyle='#6fae5c';x.strokeStyle=TINTA;x.lineWidth=2;x.beginPath();x.ellipse(a,b-r*.15,r*.34,r*.6,0,0,7);x.fill();x.stroke();x.fillStyle=c;x.beginPath();x.ellipse(a,b-r*.52,r*.17,r*.24,0,0,7);x.fill();return}
 for(let k=0;k<6;k++){x.save();x.translate(a,b);x.rotate(k*PI/3);x.fillStyle=k%2?d:c;x.strokeStyle=TINTA;x.lineWidth=1.5;x.beginPath();x.ellipse(0,-r*.55,r*.3,r*.46,0,0,7);x.fill();x.stroke();x.restore()}x.fillStyle='#ffd84a';x.beginPath();x.arc(a,b,r*.28,0,7);x.fill();x.stroke()}
function barca(x,a,b,r){pol(x,[[a-r*.05,b-r*.95],[a-r*.05,b+r*.2],[a-r*.68,b+r*.2]],'#f4ecd6',2);pol(x,[[a+r*.08,b-r*.7],[a+r*.08,b+r*.2],[a+r*.6,b+r*.2]],'#d9604a',2);pol(x,[[a-r*.85,b+r*.32],[a+r*.85,b+r*.32],[a+r*.5,b+r*.8],[a-r*.5,b+r*.8]],'#9a6236',2.5)}
/* t = cosa[:dato], (a,b) = centro de la casilla, C = casilla */
function cosa(x,t,a,b,C,T=0){const[k,d]=t.split(':');
 if(FI[k]){x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(a,b+C*.34,C*.3,C*.1,0,0,7);x.fill();pieza(x,im(FI[k]),a,b+C*.42,C*(k==='rey'?1.4:k==='perro'?.95:1.08));return}
 if(k==='puerta'){rr(x,a-C*.4,b-C*.46,C*.8,C*.92,[C*.38,C*.38,2,2],'#e8b84a',2.5);rr(x,a-C*.27,b-C*.3,C*.54,C*.76,[C*.25,C*.25,1,1],'#fff0b4',2);if(d)txt(x,d,a,b+C*.08,C*.32,'#5b2430','#fff0b4')}
 else if(k==='oro'||k==='azul'){x.strokeStyle=k==='oro'?'#ffd23f':'#6fc3ff';x.fillStyle=k==='oro'?'rgba(255,210,63,.4)':'rgba(111,195,255,.4)';x.fillRect(a-C*.44,b-C*.44,C*.88,C*.88);x.lineWidth=C*.08;x.strokeRect(a-C*.42,b-C*.42,C*.84,C*.84)}
 else if(k==='caja'||k==='marca'){if(k==='marca'){x.strokeStyle='#ffd23f';x.lineWidth=C*.07;x.setLineDash([C*.16,C*.1]);x.strokeRect(a-C*.38,b-C*.38,C*.76,C*.76);x.setLineDash([]);return}rr(x,a-C*.36,b-C*.34,C*.72,C*.7,3,d?'#e0b14c':'#b27a42',2.5);x.strokeStyle=TINTA;x.lineWidth=2;x.strokeRect(a-C*.27,b-C*.25,C*.54,C*.52);x.beginPath();x.moveTo(a-C*.27,b-C*.25);x.lineTo(a+C*.27,b+C*.27);x.stroke()}
 else if(k==='llave')llave(x,a,b+sin(T*2.4)*C*.03,C*.36,KO[d]||'#f0c24a');
 else if(k==='cerrada'||k==='abierta'){rr(x,a-C*.38,b-C*.46,C*.76,C*.92,[C*.3,C*.3,2,2],k==='abierta'?'#2a1418':'#3a1c10',2.5);if(k==='cerrada'){rr(x,a-C*.29,b-C*.36,C*.58,C*.8,[C*.22,C*.22,1,1],KO[d],2);x.fillStyle='#f0c659';x.beginPath();x.arc(a+C*.17,b+C*.08,C*.07,0,7);x.fill()}else pol(x,[[a-C*.36,b-C*.4],[a-C*.18,b-C*.3],[a-C*.18,b+C*.4],[a-C*.36,b+C*.44]],KO[d],2)}
 else if(k==='maleta'){rr(x,a-C*.36,b-C*.08,C*.72,C*.42,C*.06,'#8a5a34',2.5);rr(x,a-C*.26,b-C*.36,C*.52,C*.28,C*.05,'#b98a4c',2.5)}
 else if(k==='barca')barca(x,a,b+sin(T*2)*C*.03,C*.44);
 else if(k==='loto')flor(x,a,b,C*.36,1);else if(k==='flor')flor(x,a,b,C*.38,d==='1','#f3a03c','#ffd27a');else if(k==='orq')flor(x,a,b,C*.36,1,'#d977d0','#f3a4e2');
 else if(k==='farol'){const g=x.createRadialGradient(a,b,0,a,b,C*.7);g.addColorStop(0,'rgba(255,220,120,.8)');g.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=g;x.fillRect(a-C*.7,b-C*.7,C*1.4,C*1.4);rr(x,a-C*.2,b-C*.24,C*.4,C*.46,C*.14,'#e2503c',2.5);rr(x,a-C*.12,b-C*.36,C*.24,C*.12,2,'#5a3a20',2);rr(x,a-C*.12,b+C*.22,C*.24,C*.1,2,'#5a3a20',2)}
 else if(k==='hoja'||k==='hundida'){if(k==='hundida'){x.strokeStyle='rgba(180,220,255,.8)';x.lineWidth=2;for(const r of[.2,.36]){x.beginPath();x.ellipse(a,b,C*r,C*r*.6,0,0,7);x.stroke()}return}x.fillStyle='#2f7d46';x.strokeStyle='#5fb46c';x.lineWidth=2;x.beginPath();x.moveTo(a,b);x.ellipse(a,b,C*.44,C*.38,0,.32,PI*2-.1);x.closePath();x.fill();x.stroke()}
 else if(k==='seto'){rr(x,a-C*.45,b-C*.45,C*.9,C*.9,C*.2,'#2c5a2a',2);for(let i=0;i<12;i++){x.fillStyle=['#3f7a34','#4e8d3c','#356b2d'][i%3];x.beginPath();x.arc(a+(hs(i)-.5)*C*.62,b+(hs(i,2)-.5)*C*.62,C*.1,0,7);x.fill()}}
 else if(k==='quiosco'){x.fillStyle='#e8dcc0';x.fillRect(a-C*.28,b-C*.08,C*.56,C*.42);x.fillStyle='#6b4a2c';x.fillRect(a-C*.08,b+C*.08,C*.16,C*.26);pol(x,[[a-C*.44,b-C*.06],[a,b-C*.46],[a+C*.44,b-C*.06]],'#2f6b52',2)}
 else if(k==='tio'){caballito(x,a,b,C*.46,d==='oro'?'#ffd23f':['#c9584a','#5a86b8','#7a9a55','#a5744a'][+d||0],d==='oro')}
 else if(k==='taza'){x.fillStyle='#efe6d0';x.strokeStyle=TINTA;x.lineWidth=2;x.beginPath();x.ellipse(a,b+C*.18,C*.3,C*.09,0,0,7);x.fill();x.stroke();pol(x,[[a-C*.2,b-C*.12],[a+C*.2,b-C*.12],[a+C*.13,b+C*.18],[a-C*.13,b+C*.18]],KO[d],2)}
 else if(k==='cafe'){x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=C*.035;for(const e of[-.08,.08]){x.beginPath();for(let v=0;v<6;v++)x.lineTo(a+e*C+sin(T*3+v)*C*.02,b-C*(.36+v*.03));x.stroke()}pol(x,[[a-C*.2,b-C*.2],[a+C*.2,b-C*.2],[a+C*.14,b+C*.36],[a-C*.14,b+C*.36]],'#f6efdd',2.5);pol(x,[[a-C*.19,b-C*.04],[a+C*.19,b-C*.04],[a+C*.16,b+C*.18],[a-C*.16,b+C*.18]],'#a4683a',2);rr(x,a-C*.24,b-C*.3,C*.48,C*.12,3,'#5b3a22',2.5)}
 else if(k==='maletin'){x.strokeStyle=TINTA;x.lineWidth=C*.12;x.beginPath();x.arc(a,b-C*.16,C*.13,PI,0);x.stroke();x.strokeStyle='#c98a4b';x.lineWidth=C*.05;x.stroke();rr(x,a-C*.36,b-C*.16,C*.72,C*.5,C*.08,'#9a5c2e',2.5);x.fillStyle='#7c4722';x.fillRect(a-C*.34,b+C*.04,C*.68,C*.05);rr(x,a-C*.07,b-C*.01,C*.14,C*.14,2,'#ffd23f',2)}
 else if(k==='tarjeta'){pol(x,[[a-C*.2,b-C*.44],[a-C*.1,b-C*.44],[a+C*.03,b-C*.2],[a-C*.05,b-C*.2]],'#d2453c',1.5);pol(x,[[a+C*.2,b-C*.44],[a+C*.1,b-C*.44],[a-C*.03,b-C*.2],[a+C*.05,b-C*.2]],'#d2453c',1.5);rr(x,a-C*.25,b-C*.22,C*.5,C*.6,C*.06,'#f6f3e6',2.5);x.fillStyle='#3f86cf';x.fillRect(a-C*.23,b-C*.19,C*.46,C*.12);x.fillStyle='#8a92ad';x.beginPath();x.arc(a,b+C*.05,C*.08,0,7);x.fill();x.fillRect(a-C*.15,b+C*.17,C*.3,C*.04);x.fillRect(a-C*.15,b+C*.25,C*.3,C*.04)}
 else if(k==='candado'){x.strokeStyle=TINTA;x.lineWidth=C*.13;x.beginPath();x.arc(a,b-C*.08,C*.11,PI,0);x.stroke();x.strokeStyle='#dfe4ee';x.lineWidth=C*.06;x.stroke();rr(x,a-C*.18,b-C*.08,C*.36,C*.28,C*.05,'#ffc93c',2.5)}
 else if(k==='mesa'){pol(x,[[a-C*.42,b-C*.04],[a+C*.42,b-C*.04],[a+C*.42,b+C*.36],[a-C*.42,b+C*.36]],KO[d],2.5);x.beginPath();x.ellipse(a,b-C*.04,C*.42,C*.22,0,0,7);x.fillStyle={r:'#e07a70',a:'#7fb0dd',m:'#f4d47a'}[d];x.fill();x.stroke()}
 else if(k==='silla'){rr(x,a-C*.22,b-C*.4,C*.44,C*.44,[C*.2,C*.2,3,3],'#8a5530',2.5);rr(x,a-C*.27,b,C*.54,C*.16,4,'#a96c3e',2.5);rr(x,a-C*.22,b+C*.16,C*.07,C*.22,1,'#6d4022',1.5);rr(x,a+C*.15,b+C*.16,C*.07,C*.22,1,'#6d4022',1.5)}
 else if(k==='campana'){pol(x,[[a-C*.34,b+C*.26],[a-C*.2,b+C*.08],[a-C*.18,b-C*.18],[a,b-C*.36],[a+C*.18,b-C*.18],[a+C*.2,b+C*.08],[a+C*.34,b+C*.26]],d[1]?'#8ed28a':'#e8b84a',2.5);txt(x,d[0],a,b+C*.02,C*.34,'#fff')}
 else if(k==='num')txt(x,d,a,b,C*.5,d==='0'?'#a9f0b4':'#ffb25c');
 else if(k==='sello'){txt(x,d,a,b,C*.42,'#3b2f22','#f4ead0');x.strokeStyle='#b22e28';x.lineWidth=C*.06;x.beginPath();x.arc(a,b,C*.38,0,7);x.stroke()}
 else if(k==='n')txt(x,d,a,b,C*.42,'#3b2f22','#f4ead0');
 else if(k==='hueco'){x.fillStyle='#04040c';x.beginPath();x.ellipse(a,b,C*.42,C*.38,0,0,7);x.fill();x.strokeStyle='#6d5fa6';x.lineWidth=2;x.stroke()}
 else if(k==='rama'){for(const e of[-.28,0,.28]){x.fillStyle=e?'#4f9a4a':'#2e6e3a';x.strokeStyle=TINTA;x.lineWidth=2;x.beginPath();x.ellipse(a+e*C,b-abs(e)*C*.3,C*.2,C*.34,e*2,0,7);x.fill();x.stroke()}x.fillStyle='#d6402f';x.beginPath();x.arc(a,b+C*.12,C*.1,0,7);x.fill();x.stroke()}
 else if(k==='tijeras'){x.save();x.translate(a,b);x.rotate(-.5);x.lineCap='round';for(const l of[-1,1]){x.save();x.rotate(l*(.28+.1*sin(T*4)));for(const[w,c]of[[.12,TINTA],[.06,'#d8e2e8']]){x.strokeStyle=c;x.lineWidth=C*w;x.beginPath();x.moveTo(0,C*.06);x.lineTo(0,-C*.34);x.stroke()}x.strokeStyle='#c8432f';x.lineWidth=C*.07;x.beginPath();x.arc(-l*C*.04,C*.2,C*.1,0,7);x.stroke();x.restore()}x.restore()}
 else if(k==='huella')pieza(x,im('ciudad/playa/huella.webp?v=1'),a,b+C*.4,C*.8);
 else if(k==='arco'){rr(x,a-C*.44,b-C*.46,C*.88,C*.92,[C*.44,C*.44,2,2],'#8d8a80',2.5);rr(x,a-C*.28,b-C*.28,C*.56,C*.74,[C*.28,C*.28,1,1],d?'#ffe08a':'#1a1d1a',2)}
 else if(k==='escalera'){for(let i=0;i<4;i++)rr(x,a-C*(.44-i*.05),b+C*(.24-i*.2),C*(.88-i*.1),C*.2,2,['#8a7a62','#9a8a70','#aa997e','#c4b18e'][i],2)}
 else if(k==='pn'||k==='pb'){x.textAlign='center';x.textBaseline='middle';x.font=C*.86+'px "Segoe UI Symbol","Noto Sans Symbols2",serif';x.lineJoin='round';x.lineWidth=C*.1;x.strokeStyle=k==='pn'?'#f2f2ee':'#1c1a16';x.fillStyle=k==='pn'?'#141414':'#fbfaf2';x.strokeText(d+'︎',a,b+C*.04);x.fillText(d+'︎',a,b+C*.04)}
 else if(k==='flecha'){const q=+d,e=((T*1.2)%1-.5)*C*.3;x.save();x.translate(a+q*e,b);x.strokeStyle='#ffc21e';x.lineWidth=C*.11;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-q*C*.1,-C*.17);x.lineTo(q*C*.1,0);x.lineTo(-q*C*.1,C*.17);x.stroke();x.restore()}}
/* un caballito de madera del tiovivo */
function caballito(x,a,b,r,c,oro){x.save();x.translate(a,b);x.lineJoin='round';x.strokeStyle='#e9d9a0';x.lineWidth=r*.16;x.beginPath();x.moveTo(0,-r*1.05);x.lineTo(0,r*.95);x.stroke();x.fillStyle=c;x.strokeStyle=TINTA;x.lineWidth=max(1.5,r*.1);x.beginPath();x.moveTo(-r*.8,-r*.1);x.quadraticCurveTo(-r*.5,-r*.42,0,-r*.26);x.quadraticCurveTo(r*.22,-r*.3,r*.34,-r*.78);x.lineTo(r*.52,-r*.98);x.lineTo(r*.6,-r*.76);x.lineTo(r*.98,-r*.46);x.lineTo(r*.86,-r*.26);x.lineTo(r*.6,-r*.32);x.quadraticCurveTo(r*.66,r*.06,r*.46,r*.24);x.lineTo(r*.7,r*.66);x.lineTo(r*.5,r*.76);x.lineTo(r*.16,r*.34);x.lineTo(-r*.3,r*.34);x.lineTo(-r*.62,r*.78);x.lineTo(-r*.82,r*.66);x.lineTo(-r*.6,r*.22);x.closePath();x.fill();x.stroke();x.fillStyle=oro?'#fff6c8':'#f4ead0';x.beginPath();x.ellipse(-r*.04,-r*.16,r*.26,r*.15,0,0,7);x.fill();x.stroke();x.fillStyle=TINTA;x.beginPath();x.arc(r*.62,-r*.56,r*.07,0,7);x.fill();if(oro){x.fillStyle='#fff';for(const[p,q]of[[-.7,-.8],[.95,.2]]){x.beginPath();x.arc(p*r,q*r,r*.09,0,7);x.fill()}}x.restore()}
const lpos=(a,b,u)=>{const l=abs(b[0]-a[0])===2?[b[0],a[1]]:[a[0],b[1]],v=u<.66?u/.66:(u-.66)/.34,p=u<.66?a:l,q=u<.66?l:b;return[p[0]+(q[0]-p[0])*v,p[1]+(q[1]-p[1])*v]};
/* pinta la escena E en un lienzo de w x h; cada cuadro dura 1,15 s y el ultimo se queda un poco mas */
function mini(x,E,w,h,T,yo){const[nc,nf]=E.n,C=floor(min((w-8)/nc,(h-6)/(nf+.62))),X0=round((w-C*nc)/2),Y0=round((h-C*(nf*1.14+.42))/2+C*.42),F=E.f,D=1.15,tot=F.length*D+.7,t=T%tot,i=min(F.length-1,floor(t/D)),f=F[i],g=F[i+1]||f,u=i<F.length-1?max(0,min(1,(t-i*D-.5)/.5)):0,no=E.no||[],hay=(a,b)=>!no.includes(a+','+b),ce=(a,b)=>[X0+(a+.5)*C,Y0+(b+.5)*C];
 x.clearRect(0,0,w,h);bloque(x,C,X0,Y0,nc,nf,hay,E.papel?()=>'claro':E.damas?(a,b)=>(a+b)%2?0:'claro':0);
 const z=(u>.5?g:f);if(z.z){const[a,b,c,d]=z.z;x.fillStyle='rgba(255,236,150,.62)';x.fillRect(X0+a*C,Y0+b*C,c*C,d*C)}if(f.r&&!u){const[a,b,c,d]=f.r;x.fillStyle='rgba(222,52,40,'+(.42+.14*sin(T*6))+')';x.fillRect(X0+a*C,Y0+b*C,c*C,d*C)}if(z.ag!==undefined){x.fillStyle='rgba(38,110,150,.8)';x.fillRect(0,Y0+z.ag*C,w,h)}
 for(const q of f.ve||[])if(!u)losa(x,...ce(...q),C,q[0],q[1],'verde');
 const L=[];for(const k in E.c||{}){const q=k.split(',').map(Number);L.push([q[1]-.2,()=>cosa(x,E.c[k],...ce(...q),C,T)])}
 for(const k in f.o||{}){const[c,a,b]=f.o[k],s=(g.o||{})[k]||f.o[k],v=su(u),A=a+(s[1]-a)*v,B=b+(s[2]-b)*v,q=E.sal&&E.sal.includes(k)&&(a!==s[1]||b!==s[2])?lpos([a,b],[s[1],s[2]],u):[A,B];L.push([q[1],()=>{const[m,n]=ce(...q);cosa(x,u>.7?s[0]:c,m,n-(E.sal&&E.sal.includes(k)?sin(u*PI)*C*.4:0),C,T)}])}
 if(f.p){const mv=g.p&&!ig(f.p,g.p),q=mv?lpos(f.p,g.p,u):f.p;L.push([q[1]+.1,()=>{const[a,b]=ce(...q);if(mv&&!u||mv&&u<1){x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=max(2,C*.08);x.lineCap=x.lineJoin='round';const l=abs(g.p[0]-f.p[0])===2?[g.p[0],f.p[1]]:[f.p[0],g.p[1]];x.beginPath();x.moveTo(...ce(...f.p));x.lineTo(...ce(...l));x.lineTo(...ce(...g.p));x.stroke()}pieza(x,yo,a,b+C*.42-(mv?sin(u*PI)*C*.5:0),C*1.3)}])}
 L.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());
 if(f.v&&!u){const si=f.v==='si',a=w-17,b=17;x.fillStyle=si?'#2f9e55':'#d23c30';x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.arc(a,b,12.5,0,7);x.fill();x.stroke();x.lineWidth=3.4;x.lineCap='round';x.beginPath();if(si){x.moveTo(a-5.5,b+.5);x.lineTo(a-1.5,b+4.5);x.lineTo(a+5.5,b-4.5)}else{x.moveTo(a-4.5,b-4.5);x.lineTo(a+4.5,b+4.5);x.moveTo(a+4.5,b-4.5);x.lineTo(a-4.5,b+4.5)}x.stroke()}}
/* ---- los puzles ---- */
const DI='distrito/dia-distrito-',PA='parque/parque-',PU='puerto/puerto-',SI=k=>['sitios/'+k+'/'+k+'-',2688,1512,1344,760,1500,2],lee=(G,c)=>{const l=[];G.d.forEach((f,y)=>[...f].forEach((k,x)=>{if(k===c)l.push([x,y])}));return l},esta=(l,q)=>l.some(c=>ig(c,q));
const I={
punta:{t:'Hora punta',m:s=>{const q=[['c','el café'],['m','el maletín'],['t','la tarjeta']].filter(([k])=>!s.c.includes(k)).map(k=>k[1]);return q.length?'Coge '+(q.length>1?q.slice(0,-1).join(', ')+' y ':'')+q[q.length-1]:'Ya lo tienes todo. Entra en la oficina'},f:[DI,4716,2652,4110,1960,1150],a:(s,G)=>s.c.length<3?['c','m','t'].filter(k=>!s.c.includes(k)).flatMap(k=>G.busca(k)):G.busca('P'),p:[
 ['Salta en L a una casilla verde.',{n:[3,3],f:[{p:[0,2],ve:[[1,0],[2,1]]},{p:[1,0]},{p:[1,0]}]}],
 ['Coge tus tres cosas: el café, el maletín y la tarjeta.',{n:[3,3],c:{'0,0':'ofi'},f:[{p:[0,2],o:{a:['maletin',1,0]}},{p:[1,0],v:'si'},{p:[1,0],v:'si'}]}],
 ['Con todo, la puerta se abre. ¡Entra!',{n:[3,3],c:{'0,0':'ofi','1,0':'puerta'},f:[{p:[0,2]},{p:[1,0],v:'si'},{p:[1,0],v:'si'}]}]]},
sello:{t:'Formulario 27-B',m:(s,G)=>{const q=G.largo-s.cam.length;return q>1?'Pon '+q+' sellos más. Todos tienen que sumar 27':q?'Pon el último sello. Tienen que sumar 27':''},p:[
 ['La primera casilla ya está sellada. Salta en L para sellar la siguiente.',{n:[3,3],papel:1,c:{'0,0':'sello:2','1,0':'n:2','2,0':'n:5','0,1':'n:3','1,1':'n:1','0,2':'n:7','1,2':'n:1','2,2':'n:0'},f:[{o:{a:['n:1',2,1]}},{o:{a:['sello:1',2,1]},v:'si'},{o:{a:['sello:1',2,1]},v:'si'}]}],
 ['Cada sello suma su número. Son seis en total y no se repite casilla.',{n:[3,1],papel:1,f:[{o:{a:['sello:2',0,0],b:['n:7',1,0],c:['n:6',2,0]}},{o:{a:['sello:2',0,0],b:['sello:7',1,0],c:['n:6',2,0]}},{o:{a:['sello:2',0,0],b:['sello:7',1,0],c:['sello:6',2,0]}}]}],
 ['Con el sexto, la suma tiene que dar 27 justos.',{n:[2,1],papel:1,f:[{o:{a:['n:2',0,0],b:['n:8',1,0]},v:'no'},{o:{a:['n:2',0,0],b:['n:7',1,0]},v:'si'},{o:{a:['n:2',0,0],b:['n:7',1,0]},v:'si'}]}]]},
jaque:{t:'Jaque al Rey',m:()=>'Salta hasta dar mate al rey negro',p:[
 ['Solo se mueve tu caballo, en L. Las negras no se mueven.',{n:[3,3],damas:1,f:[{p:[0,2]},{p:[1,0]},{p:[1,0]}]}],
 ['No caigas donde te pueda comer una pieza negra.',{n:[3,3],damas:1,c:{'0,0':'pn:♜'},f:[{p:[0,2],r:[1,0,2,1]},{p:[1,0],v:'no',r:[1,0,2,1]},{p:[1,0],v:'no',r:[1,0,2,1]}]}],
 ['Ganas cuando atacas al rey y no tiene a dónde ir.',{n:[3,3],damas:1,c:{'2,0':'pn:♚','1,0':'pn:♜','1,1':'pn:♟','2,1':'pn:♟'},f:[{p:[0,1],v:'si'}],}]]},
mesas:{t:'La mesa de Eusebio',m:(s,G,n)=>s.en>1?'Juegas con blancas. Da mate en '+s.en+' jugadas':'Juegas con blancas. Da mate en una jugada',f:[PA,4716,2652,2420,1150,1150],p:[
 ['Toca una pieza blanca y luego la casilla a la que va.',{n:[3,3],damas:1,f:[{p:[0,2],ve:[[1,0],[2,1]]},{p:[1,0]},{p:[1,0]}]}],
 ['Tu caballo salta en L. El resto se mueve como en el ajedrez.',{n:[3,3],damas:1,f:[{o:{r:['pb:♚',1,1]}},{o:{r:['pb:♚',2,0]}},{o:{r:['pb:♚',2,0]}}]}],
 ['Ganas si atacas al rey negro y no puede escapar.',{n:[3,3],damas:1,c:{'2,0':'pn:♚','1,0':'pn:♜','1,1':'pn:♟','2,1':'pn:♟'},f:[{p:[0,1],v:'si'}]}]]},
espejo:{t:'El espejo',m:()=>'Tú a la casilla dorada y él a la azul, a la vez',f:['atico/atico-',2688,1512,1344,740,1300],a:(s,G)=>[G.meta,[...G.suMeta,'#6fc3ff']],p:[
 ['Tu hermano salta a la vez que tú, pero al revés, como en un espejo.',{n:[5,3],sal:['h'],f:[{p:[0,2],o:{h:['el',4,2]}},{p:[1,0],o:{h:['el',3,0]}},{p:[1,0],o:{h:['el',3,0]}}]}],
 ['Si a él le toca un mueble o el borde, se queda quieto.',{n:[5,3],c:{'3,0':'caja'},f:[{p:[0,2],o:{h:['el',4,2]}},{p:[1,0],o:{h:['el',4,2]}},{p:[1,0],o:{h:['el',4,2]}}]}],
 ['Ganas cuando caéis los dos en el mismo salto: tú en la dorada y él en la azul.',{n:[5,3],sal:['h'],c:{'3,0':'oro','1,0':'azul'},f:[{p:[2,2],o:{h:['el',2,2]}},{p:[3,0],o:{h:['el',1,0]},v:'si'},{p:[3,0],o:{h:['el',1,0]},v:'si'}]}]]},
faro:{t:'El haz del faro',m:s=>s.k?'Ya tienes la llave. Ve a la barca':'Primero, coge la llave',f:[PU,4716,2652,4080,1500,1300,5],a:(s,G)=>[s.k?G.barca:G.llave],p:[
 ['La luz gira un cuarto de vuelta con cada salto.',{n:[4,4],f:[{z:[0,0,2,2]},{z:[2,0,2,2]},{z:[2,2,2,2]},{z:[0,2,2,2]}]}],
 ['El recuadro a rayas es donde alumbrará después. No caigas ahí.',{n:[4,4],f:[{p:[0,3],r:[0,0,2,2],z:[0,2,2,2]},{p:[1,1],z:[0,0,2,2],v:'no'},{p:[1,1],z:[0,0,2,2],v:'no'}]}],
 ['Primero la llave y después la barca.',{n:[4,3],c:{'3,2':'barca'},f:[{p:[0,2],o:{l:['llave',1,0]}},{p:[1,0]},{p:[3,1]},{p:[3,1]}]}]]},
nenufares:{t:'Los nenúfares',m:(s,G)=>{const q=lee(G,'F').length-G.cogidas(s).length;return q?(q===1?'Coge la última flor':'Coge las '+q+' flores')+' y ve al farol':'Ya las tienes. Ve al farol'},a:(s,G)=>{const q=lee(G,'F').filter(f=>!esta(G.cogidas(s),f));return q.length?q:lee(G,'M')},p:[
 ['La hoja que dejas se hunde. No puedes volver.',{n:[3,3],no:['0,0','1,0','2,0','0,1','1,1','2,1','0,2','1,2','2,2'],c:{'1,0':'hoja','2,1':'hoja','2,2':'hoja'},f:[{p:[0,2],o:{a:['hoja',0,2]}},{p:[1,0],o:{a:['hundida',0,2]}},{p:[1,0],o:{a:['hundida',0,2]}}]}],
 ['Pasa por todas las flores.',{n:[3,3],no:['0,0','1,0','2,0','0,1','1,1','2,1','0,2','1,2','2,2'],c:{'0,2':'hoja','1,0':'hoja'},f:[{p:[0,2],o:{a:['loto',1,0]}},{p:[1,0],v:'si'},{p:[1,0],v:'si'}]}],
 ['Con todas, salta al farol.',{n:[3,3],no:['0,0','1,0','2,0','0,1','1,1','2,1','0,2','1,2','2,2'],c:{'0,2':'hoja','1,0':'farol'},f:[{p:[0,2]},{p:[1,0],v:'si'},{p:[1,0],v:'si'}]}]]},
flores:{t:'Las flores',m:(s,G)=>{const q=lee(G,'f').length+lee(G,'o').length-s.o.length;return q>1?'Abre todas. Quedan '+q+' cerradas':'Abre todas. Queda una cerrada'},f:[PA,4716,2652,1000,1600,1150],p:[
 ['Si caes en una flor cerrada, se abre.',{n:[3,3],f:[{p:[0,2],o:{a:['flor:0',1,0]}},{p:[1,0],o:{a:['flor:1',1,0]},v:'si'},{p:[1,0],o:{a:['flor:1',1,0]},v:'si'}]}],
 ['Si caes en una abierta, se cierra.',{n:[3,3],f:[{p:[0,2],o:{a:['flor:1',1,0]}},{p:[1,0],o:{a:['flor:0',1,0]},v:'no'},{p:[1,0],o:{a:['flor:0',1,0]},v:'no'}]}],
 ['Ganas cuando están todas abiertas.',{n:[3,2],c:{'0,0':'flor:1','1,1':'flor:1','2,0':'flor:1'},f:[{v:'si'}]}]]},
tiovivo:{t:'El tiovivo',m:()=>'Súbete al caballo dorado',f:[PA,4716,2652,2214,1800,1150],a:(s,G)=>[G.oro(s)],p:[
 ['Con cada salto, el tiovivo gira una casilla. Si vas encima, te lleva.',{n:[3,3],f:[{o:{a:['tio:0',0,0],b:['tio:1',2,1],c:['tio:oro',0,2]}},{o:{a:['tio:0',1,0],b:['tio:1',2,2],c:['tio:oro',0,1]}},{o:{a:['tio:0',2,0],b:['tio:1',1,2],c:['tio:oro',0,0]}}]}],
 ['Los caballos de madera ocupan sitio. Ahí no puedes caer.',{n:[3,3],c:{'1,0':'tio:0'},f:[{p:[0,2],v:'no'}]}],
 ['Ganas si caes en el dorado.',{n:[3,3],f:[{p:[0,2],o:{a:['tio:oro',1,0]}},{p:[1,0],v:'si'},{p:[1,0],v:'si'}]}]]},
perro:{t:'El perro',m:()=>'Llega al quiosco sin que te alcance',f:[PA,4716,2652,3862,1800,1150],a:(s,G)=>lee(G,'M'),p:[
 ['Tú saltas y él da un paso hacia ti.',{n:[4,3],f:[{p:[0,2],o:{a:['perro',3,0]}},{p:[1,0],o:{a:['perro',2,0]}},{p:[1,0],o:{a:['perro',2,0]}}]}],
 ['Los setos lo paran. Úsalos.',{n:[4,3],c:{'1,1':'seto','1,2':'seto','1,0':'seto'},f:[{p:[0,2],o:{a:['perro',2,1]},v:'si'}]}],
 ['Deja el dedo sobre una casilla para ver a dónde irá. Suelta para saltar.',{n:[4,3],f:[{p:[0,2],ve:[[1,0]],o:{a:['perro',3,1]}},{p:[0,2],ve:[[1,0]],r:[2,0,1,1],o:{a:['perro',3,1]}},{p:[1,0],o:{a:['perro',2,0]},v:'no'}]}]]},
turno:{t:'Cambio de turno',m:()=>'Los blancos abajo y los grises arriba',f:[PA,4716,2652,2430,560,1050],p:[
 ['Toca un caballo y luego la casilla a la que salta.',{n:[3,3],f:[{p:[0,2],ve:[[1,0],[2,1]]},{p:[1,0]},{p:[1,0]}]}],
 ['Nunca puede haber dos en la misma casilla.',{n:[3,3],c:{'1,0':'gris'},f:[{p:[0,2],v:'no'}]}],
 ['Ganas cuando cada pareja está en el banco de la otra.',{n:[2,3],f:[{p:[0,0],o:{a:['gris',1,2]}},{p:[1,2],o:{a:['gris',0,0]},v:'si'},{p:[1,2],o:{a:['gris',0,0]},v:'si'}],sal:['a']}]]},
cafe:{t:'El café',m:s=>{const n={r:'roja',a:'azul',m:'amarilla'};return s.c?'Llévala a la mesa '+n[s.c]:s.h.length?'Coge otra taza':'Coge una taza'},f:SI('cafe'),a:(s,G)=>s.c?lee(G,s.c.toUpperCase()):['r','a','m'].filter(k=>!s.h.includes(k)).flatMap(k=>lee(G,k)),p:[
 ['Cae en una taza para cogerla. Solo puedes llevar una.',{n:[3,3],f:[{p:[0,2],o:{a:['taza:r',1,0]}},{p:[1,0],v:'si'},{p:[1,0],v:'si'}]}],
 ['Llévala a la mesa de su color. En las sillas no se puede caer.',{n:[3,3],c:{'0,0':'silla','1,0':'mesa:r'},f:[{p:[0,2],o:{t:['taza:r',0.35,1.9]}},{p:[1,0],o:{t:['taza:r',1,-.1]},v:'si'},{p:[1,0],o:{t:['taza:r',1,-.1]},v:'si'}]}],
 ['Ganas al servir las tres mesas.',{n:[3,1],c:{'0,0':'mesa:a','1,0':'mesa:r','2,0':'mesa:m'},f:[{o:{a:['taza:a',0,-.1],b:['taza:r',1,-.1],c:['taza:m',2,-.1]},v:'si'}]}]]},
hotel:{t:'El hotel',m:s=>s.k.length<3?'Busca las llaves y llega a la 64':'Ve a la habitación 64',f:SI('hotel'),a:(s,G)=>[...lee(G,'M'),...['r','a','v'].filter(k=>!s.k.includes(k)).flatMap(k=>lee(G,k)).map(q=>[...q,0,1])],p:[
 ['Cae en una llave para cogerla.',{n:[3,3],f:[{p:[0,2],o:{a:['llave:r',1,0]}},{p:[1,0],v:'si'},{p:[1,0],v:'si'}]}],
 ['Abre todas las puertas de su color. Sin llave no pasas.',{n:[3,3],f:[{p:[0,2],o:{a:['cerrada:r',1,0]},v:'no'},{p:[0,2],o:{a:['cerrada:r',1,0],l:['llave:r',2,2]}},{p:[1,0],o:{a:['abierta:r',1,0]},v:'si'}]}],
 ['Llega a la 64. Donde hay maletas no se puede caer.',{n:[3,3],c:{'1,0':'puerta:64','0,0':'maleta','2,1':'maleta'},f:[{p:[0,2]},{p:[1,0],v:'si'},{p:[1,0],v:'si'}]}]]},
relojeria:{t:'La relojería',m:s=>'Toca la campana '+(s.k+1),f:SI('relojeria'),a:(s,G)=>lee(G,''+(s.k+1)),p:[
 ['Toca las cuatro campanas en orden: 1, 2, 3 y 4.',{n:[3,3],f:[{p:[0,2],o:{a:['campana:1',1,0]}},{p:[1,0],o:{a:['campana:11',1,0]},v:'si'},{p:[1,0],o:{a:['campana:11',1,0]},v:'si'}]}],
 ['Con cada salto, el péndulo cambia de columna.',{n:[4,3],f:[{z:[0,0,1,3]},{z:[1,0,1,3]},{z:[2,0,1,3]},{z:[3,0,1,3]}]}],
 ['La columna roja es la siguiente. No caigas ahí.',{n:[3,3],f:[{p:[0,2],r:[1,0,1,3]},{p:[1,0],z:[1,0,1,3],v:'no'},{p:[1,0],z:[1,0,1,3],v:'no'}]}]]},
cueva:{t:'La cueva',m:()=>'Llega a la salida dorada',f:SI('cueva'),a:(s,G)=>lee(G,'M'),p:[
 ['Hay casillas falsas. Si caes en una, al abismo.',{n:[3,3],f:[{p:[0,2]},{o:{a:['hueco',1,0]},v:'no'},{o:{a:['hueco',1,0]},v:'no'}]}],
 ['El número dice cuántas falsas hay a un salto de ahí.',{n:[3,3],c:{'0,2':'num:1'},f:[{o:{}},{o:{a:['hueco',1,0]}},{o:{a:['hueco',1,0]}}]}],
 ['Un 0 es seguro: puedes saltar a cualquiera.',{n:[3,3],c:{'0,2':'num:0'},f:[{ve:[[1,0],[2,1]],v:'si'}]}]]},
invernadero:{t:'El invernadero',m:(s,G)=>{const q=lee(G,'F').length-G.flores(s);return q?(q===1?'Coge la última orquídea':'Coge las '+q+' orquídeas')+' y sal por la puerta':'Ya las tienes. Sal por la puerta'},f:SI('invernadero'),a:(s,G)=>{const q=lee(G,'F').filter(f=>!s.c.includes(''+f));return q.length?q:lee(G,'M')},p:[
 ['Con cada salto, la enredadera crece una casilla. La roja es la siguiente.',{n:[3,3],c:{'2,0':'rama'},f:[{p:[0,2],r:[2,1,1,1]},{p:[1,0],o:{a:['rama',2,1]}},{p:[1,0],o:{a:['rama',2,1]}}]}],
 ['No puedes caer en ella. Las tijeras la cortan.',{n:[3,3],f:[{p:[0,2],o:{t:['tijeras',1,0],a:['rama',2,1]}},{p:[1,0],v:'si'},{p:[1,0],v:'si'}]}],
 ['Coge las orquídeas y sal por la puerta.',{n:[4,3],c:{'3,1':'puerta'},f:[{p:[0,2],o:{a:['orq',1,0]}},{p:[1,0]},{p:[3,1],v:'si'}]}]]},
almacen:{t:'El almacén',m:(s,G)=>{const q=G.marcas().filter(m=>!esta(s.k,m)).length;return q>1?'Lleva una caja a cada marca amarilla':'Falta una marca amarilla'},f:SI('almacen'),a:(s,G)=>G.marcas().filter(m=>!esta(s.k,m)),p:[
 ['Cae encima de una caja y se correrá una casilla.',{n:[4,3],f:[{p:[0,2],o:{a:['caja',1,0]}},{p:[1,0],o:{a:['caja',2,0]}},{p:[1,0],o:{a:['caja',2,0]}}]}],
 ['Se mueve hacia donde acaba tu L. La flecha te lo enseña.',{n:[4,3],c:{'2,0':'flecha:1'},f:[{p:[0,2],o:{a:['caja',1,0]}},{p:[1,0],o:{a:['caja',2,0]}},{p:[1,0],o:{a:['caja',2,0]}}]}],
 ['Pon una caja en cada marca amarilla.',{n:[4,3],c:{'2,0':'marca'},f:[{p:[0,2],o:{a:['caja',1,0]}},{p:[1,0],o:{a:['caja:1',2,0]},v:'si'},{p:[1,0],o:{a:['caja:1',2,0]},v:'si'}]}]]},
marea:{t:'La marea',m:(s,G,n)=>{const q=G.huellas(n).length-s.h.length;return q?(q===1?'Pisa la última huella':'Pisa las '+q+' huellas'):'Ya están. Sube a la escalera'},a:(s,G,n)=>{const q=G.huellas(n).filter(h=>!esta(s.h,h));return q.length?q:G.busca(n,'M')},p:[
 ['Cada dos saltos, el agua sube una fila.',{n:[3,4],f:[{p:[0,2],ag:4},{p:[1,0],ag:4},{p:[1,0],ag:3},{p:[1,0],ag:3}]}],
 ['Pisa las huellas antes de que se las lleve el agua.',{n:[3,4],f:[{p:[0,2],o:{a:['huella',2,3]},ag:4},{p:[0,2],ag:3,v:'no'},{p:[0,2],ag:3,v:'no'}]}],
 ['Con todas pisadas, sube a la escalera.',{n:[3,3],c:{'1,0':'escalera'},f:[{p:[0,2]},{p:[1,0],v:'si'},{p:[1,0],v:'si'}]}]]},
reyes:{t:'Los reyes de piedra',m:s=>s.k.length?'Haz que los reyes caigan al agua':'El arco está abierto. Sal por él',a:(s,G,n)=>s.k.length?[]:G.busca(n,'M'),p:[
 ['La losa de la que saltas se hunde.',{n:[3,3],no:['0,2'],c:{'0,2':'hundida'},f:[{p:[1,0]}]}],
 ['Cuando saltas, cada rey da un paso hacia ti. Si te toca, pierdes.',{n:[4,3],f:[{p:[0,2],o:{a:['rey',3,0]}},{p:[1,0],o:{a:['rey',2,0]}},{p:[1,0],o:{a:['rey',2,0]}}]}],
 ['Si un rey pisa un hueco, se cae. Sin reyes, se abre el arco.',{n:[4,3],no:['1,1'],c:{'1,1':'hundida','0,0':'arco:1'},f:[{o:{a:['rey',2,1]}},{o:{a:['hundida',1,1]},v:'si'},{o:{a:['hundida',1,1]},v:'si'}]}]]}};
/* ---- la tarjeta ---- */
const CSS=`#cexp{position:absolute;inset:0;z-index:3;display:grid;place-items:center;overflow:auto;background:rgba(6,6,20,.72);opacity:0;transition:opacity .22s;font-family:Nunito,system-ui,sans-serif;touch-action:pan-y}#cexp.on{opacity:1}
#cexp .tj{box-sizing:border-box;width:min(92vw,430px);margin:14px auto;padding:18px 16px 16px;border-radius:24px;border:2px solid #e6c878;background:linear-gradient(#1d2350,#11152f);box-shadow:0 18px 60px #000d;color:#fff;text-align:center;transform:translateY(16px) scale(.96);transition:transform .28s cubic-bezier(.2,1.3,.4,1)}#cexp.on .tj{transform:none}
#cexp h2{margin:0;padding:0;font:700 clamp(27px,8vw,35px)/1.05 'Cormorant Garamond',Georgia,serif;color:#fff3c4;text-shadow:0 2px 0 #7a5a14,0 5px 12px #000}
#cexp ol{list-style:none;margin:12px 0 14px;padding:0;display:grid;gap:9px}#cexp li{display:grid;grid-template-columns:148px 1fr;align-items:center;gap:12px;padding:5px 12px 5px 5px;border-radius:16px;background:#ffffff12;text-align:left;font-size:16px;font-weight:700;line-height:1.28;color:#f4f0e2}#cexp canvas{display:block;width:148px;height:128px;border-radius:12px;background:#2d5148}
#cexp .ju{width:100%;min-height:54px;border:0;border-radius:40px;background:linear-gradient(#fff0b4,#f0ae2c);color:#3a2206;font:800 20px/1 Nunito,system-ui,sans-serif;cursor:pointer;box-shadow:0 5px 0 #8a5c12,0 10px 20px #0007;-webkit-tap-highlight-color:transparent}#cexp .ju:active{transform:translateY(3px);box-shadow:0 2px 0 #8a5c12}#cexp .ju:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media(max-height:700px){#cexp canvas{height:104px}#cexp ol{gap:6px;margin:8px 0 10px}#cexp .tj{padding:12px 14px}#cexp li{font-size:15px}}
@media(min-width:900px) and (max-height:900px){#cexp .tj{width:min(92vw,900px)}#cexp ol{grid-template-columns:repeat(3,1fr);gap:12px}#cexp li{grid-template-columns:1fr;justify-items:center;text-align:center;align-content:start;padding:10px}#cexp canvas{width:230px;height:190px}#cexp .ju{max-width:320px}}
@media(prefers-reduced-motion:reduce){#cexp,#cexp .tj{transition:none}}`;
/* abre(V,nombre,yo) -> promesa que se cumple al cerrar */
function abre(V,nombre,yo,son){const q=I[nombre];if(!q||V.querySelector('#cexp'))return Promise.resolve();return new Promise(fin=>{
 const E=document.createElement('div');E.id='cexp';E.setAttribute('role','dialog');E.setAttribute('aria-label','Cómo se juega: '+q.t);E.innerHTML='<style>'+CSS+'</style><div class="tj"><h2>'+q.t+'</h2><ol>'+q.p.map(p=>'<li><canvas></canvas><span>'+p[0]+'</span></li>').join('')+'</ol><button class="ju">¡A jugar!</button></div>';V.appendChild(E);
 for(const k in FI)im(FI[k]);const D=min(2,devicePixelRatio||1),L=[...E.querySelectorAll('canvas')].map((c,i)=>{const w=c.clientWidth,h=c.clientHeight;c.width=round(w*D);c.height=round(h*D);return[c.getContext('2d'),q.p[i][1],w,h]}),Q=matchMedia('(prefers-reduced-motion:reduce)').matches;let t0=0,viva=true;
 const cu=t=>{if(!viva||!E.isConnected)return;t0=t0||t;const T=Q?.2:(t-t0)/1000;L.forEach(([x,e,w,h],i)=>{x.setTransform(D,0,0,D,0,0);mini(x,e,w,h,max(0,T-i*.25),yo)});requestAnimationFrame(cu)};requestAnimationFrame(cu);E.offsetWidth;E.classList.add('on');
 const cierra=()=>{if(!viva)return;viva=false;son&&son('toca');E.classList.remove('on');setTimeout(()=>E.remove(),230);fin()};E.cierra=cierra;E.querySelector('.ju').onclick=cierra;for(const v of['pointerdown','pointerup','pointermove','click'])E.addEventListener(v,e=>e.stopPropagation())})}
window.CIUEX={I,bloque,losa,flecha,escena,abre,cosa,caballito,llave,barca,perro:()=>im(FI.perro),gris:()=>im(FI.gris),rr,txt}})();
