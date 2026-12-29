/* Los puzles de las tiendas de El Distrito: el cafe, el hotel y la relojeria. Misma forma que ciudad/sitios/sitios.js, que es quien los abre (CIUSITIOS.entra).
   Los comprueba editor/herramientas/prueba_sitios.js. Casillas [columna, fila] desde arriba a la izquierda. Siempre se salta en L. */
(()=>{'use strict';
const L=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],ig=(a,b)=>a[0]===b[0]&&a[1]===b[1],esta=(l,q)=>l.some(c=>ig(c,q));
const lee=(d,c)=>{const l=[];d.forEach((f,y)=>[...f].forEach((k,x)=>{if(k===c)l.push([x,y])}));return l};
const base=(d,mas)=>({d,alto:d.length,ancho:d[0].length,niveles:{facil:1},que(q){return this.d[q[1]][q[0]]},
 en(x,y){return x>=0&&y>=0&&x<this.ancho&&y<this.alto&&this.d[y][x]!=='#'},
 inicio(){return{p:lee(this.d,'S')[0],t:0}},saltos(s){return L.map(([a,b])=>[s.p[0]+a,s.p[1]+b]).filter(q=>this.en(...q))},
 puede(n,s,q){return esta(this.saltos(s),q)},mueve(n,s,q){return{p:q,t:s.t+1}},gana(n,s){return ig(s.p,lee(this.d,'M')[0])},clave:s=>''+s.p,...mas});
/* El cafe: coges una taza (r, a, m) y la dejas en la mesa de su color (R, A, M). Solo llevas una a la vez, y a una mesa solo se sube con su taza */
const cafe=d=>base(d,{frase:'Una taza cada vez, a la mesa de su color.',
 inicio(){return{p:lee(this.d,'S')[0],t:0,c:'',h:''}},
 puede(n,s,q){if(!esta(this.saltos(s),q))return false;const k=this.que(q);if('RAM'.includes(k))return s.c===k.toLowerCase();if('ram'.includes(k)&&!s.h.includes(k)&&s.c!==k)return !s.c;return true},
 mueve(n,s,q){const k=this.que(q),z={p:q,t:s.t+1,c:s.c,h:s.h};if('ram'.includes(k)&&!s.h.includes(k)&&!s.c)z.c=k;else if('RAM'.includes(k)&&s.c===k.toLowerCase()){z.h=[...s.h,s.c].sort().join('');z.c=''}return z},
 gana(n,s){return s.h.length===3},clave:s=>s.p+s.c+'|'+s.h});
/* El hotel: las puertas (R, A, V) estan cerradas hasta que coges la llave de su color (r, a, v). Llega a la habitacion (M) */
const hotel=d=>base(d,{frase:'Cada llave abre las puertas de su color.',
 inicio(){return{p:lee(this.d,'S')[0],t:0,k:''}},
 puede(n,s,q){if(!esta(this.saltos(s),q))return false;const c=this.que(q);return !'RAV'.includes(c)||s.k.includes(c.toLowerCase())},
 mueve(n,s,q){const c=this.que(q);return{p:q,t:s.t+1,k:'rav'.includes(c)&&!s.k.includes(c)?[...s.k,c].sort().join(''):s.k}},clave:s=>s.p+s.k});
/* La relojeria: el pendulo barre las columnas de lado a lado, una por salto. No caigas donde vaya a estar. Toca las campanas 1, 2, 3 y 4 en orden */
const relojeria=d=>base(d,{frase:'Toca las campanas en orden. Ojo con el péndulo.',
 col(t){const n=this.ancho-1,k=t%(2*n);return k<=n?k:2*n-k},
 inicio(){return{p:lee(this.d,'S')[0],t:0,k:0}},
 puede(n,s,q){if(!esta(this.saltos(s),q)||q[0]===this.col(s.t+1))return false;const c=+this.que(q);return !c||c<=s.k+1},
 mueve(n,s,q){return{p:q,t:s.t+1,k:+this.que(q)===s.k+1?s.k+1:s.k}},
 gana(n,s){return s.k===4},clave(s){return s.p+'|'+s.k+'|'+s.t%8}});
const N={cafe:cafe([".a.r.m","#.##..","A.R...","......","...S.M","#..#.."]),
 hotel:hotel(["....#M",".r#RA#","A.#VR.","V.RaV.","....#v","....A.","#...S."]),
 relojeria:relojeria(["..4..","....3",".#...",".1...","..#2#","..S.."])};
if(typeof window==='undefined'){module.exports=N;return}
/* ---------- el dibujo ---------- */
const D=(()=>{const{min,max,sin,cos,abs,PI,round}=Math,TINTA='#1c1722',hs=(i,k=0)=>{const v=sin(i*127.1+k*74.7)*43758.5453;return v-Math.floor(v)};
const texto=(x,t,a,b,tam,c,w=5)=>{x.textAlign='center';x.textBaseline='middle';x.font='900 '+round(tam)+'px Nunito,system-ui,sans-serif';x.lineJoin='round';x.lineWidth=w;x.strokeStyle='#0b0a12';x.strokeText(t,a,b);x.fillStyle=c;x.fillText(t,a,b)};
const luz=(x,a,b,r,c,f=.5)=>{const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,'rgba('+c+','+f+')');g.addColorStop(1,'rgba('+c+',0)');x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
const pol=(x,L,c,w=3)=>{x.beginPath();L.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();if(c){x.fillStyle=c;x.fill()}if(w){x.lineJoin='round';x.lineWidth=w;x.strokeStyle=TINTA;x.stroke()}};
const cj=(x,a,b,w,h,r,c,l=3)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=c;x.fill();if(l){x.lineWidth=l;x.strokeStyle=TINTA;x.stroke()}};
const sombra=(x,a,b,r)=>{x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(a,b,r,r*.32,0,0,7);x.fill()};
const caballo=(e,extra)=>{const{x,C,s,anim,u,centro,figura,yo,lpos}=e,p=anim?lpos(anim.a,anim.b,u):s.p,[a,b]=centro(p),z=anim?sin(u*PI)*C*.7:0;figura(yo,a,b-z,C*1.18);extra&&extra(a,b-z)};
const fondoPared=(x,W,H,Y0,c1,c2,zoc,ray)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(-10,0,W+20,H);x.fillStyle=ray;for(let a=0;a<W;a+=34)x.fillRect(a,0,13,H);x.fillStyle=zoc;x.fillRect(-10,Y0*.82,W+20,H);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(-10,Y0*.82,W+20,4);x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=3;for(let a=10;a<W;a+=92)x.strokeRect(a,Y0*.82+18,74,H)};
const lampara=(x,a,b,T,c='#c79a45')=>{const o=sin(T*.9+a)*3;x.strokeStyle=TINTA;x.lineWidth=3;x.beginPath();x.moveTo(a,0);x.lineTo(a+o,b);x.stroke();luz(x,a+o,b+14,120,'255,214,130',.34);x.fillStyle=c;x.beginPath();x.moveTo(a+o-24,b+16);x.quadraticCurveTo(a+o,b-22,a+o+24,b+16);x.closePath();x.fill();x.stroke();x.fillStyle='#fff3c8';x.beginPath();x.arc(a+o,b+18,6,0,7);x.fill()};
/* ---- El cafe ---- */
const COL={r:'#c8483f',a:'#4a7fb5',m:'#e0b23c'},CLA={r:'#e07a70',a:'#7fb0dd',m:'#f4d47a'};
const taza=(x,a,b,r,k,T)=>{x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=max(1.5,r*.09);for(const d of[-.22,.12]){x.beginPath();for(let v=0;v<=6;v++){const y=b-r*(.55+v*.13),q=a+d*r+sin(T*3+v*.9+d*9)*r*.08;v?x.lineTo(q,y):x.moveTo(q,y)}x.stroke()}
 x.fillStyle='#efe6d0';x.strokeStyle=TINTA;x.lineWidth=2.5;x.beginPath();x.ellipse(a,b+r*.5,r*.85,r*.24,0,0,7);x.fill();x.stroke();x.strokeStyle=COL[k];x.lineWidth=r*.17;x.beginPath();x.arc(a+r*.55,b+r*.05,r*.24,-1.3,1.5);x.stroke();x.fillStyle=COL[k];x.strokeStyle=TINTA;x.lineWidth=2.5;x.beginPath();x.moveTo(a-r*.56,b-r*.32);x.quadraticCurveTo(a-r*.5,b+r*.52,a,b+r*.5);x.quadraticCurveTo(a+r*.5,b+r*.52,a+r*.56,b-r*.32);x.closePath();x.fill();x.stroke();x.fillStyle='#4a2a17';x.beginPath();x.ellipse(a,b-r*.32,r*.56,r*.17,0,0,7);x.fill();x.stroke()};
const cafeD={fondo:'#22301f',pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,nivel,centro,marcas}=e,an=C*G.ancho,al=C*G.alto;fondoPared(x,W,H,Y0,'#efe0bd','#d5c092','#2f5340','rgba(160,130,80,.13)');{const v=x.createLinearGradient(0,0,0,74);v.addColorStop(0,'rgba(34,20,10,.92)');v.addColorStop(1,'rgba(34,20,10,0)');x.fillStyle=v;x.fillRect(-10,0,W+20,74)}lampara(x,W*.2,Y0*.52,T);lampara(x,W*.8,Y0*.52,T);
 cj(x,X0-8,Y0-8,an+16,al+16,8,'#6d4527',4);
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const[a,b]=centro([i,j]);x.fillStyle=j===0?'#a9713f':'#efe5c8';x.fillRect(a-C/2,b-C/2,C,C);if(j===0){x.strokeStyle='rgba(60,30,10,.4)';x.lineWidth=2;for(const d of[-.2,.14]){x.beginPath();x.moveTo(a-C/2,b+d*C);x.lineTo(a+C/2,b+d*C);x.stroke()}}else{x.fillStyle='#7f9f78';for(const[c,d]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]]){const q=C*.11;x.save();x.translate(a+c*C,b+d*C);x.rotate(PI/4);x.fillRect(-q/2,-q/2,q,q);x.restore()}}x.strokeStyle='rgba(80,70,40,.28)';x.lineWidth=1.5;x.strokeRect(a-C/2,b-C/2,C,C)}
 x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X0,Y0+C-3,an,7);
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const[a,b]=centro([i,j]),c=G.d[j][i];
  if(c==='#'){/* silla */sombra(x,a,b+C*.36,C*.3);cj(x,a-C*.24,b-C*.42,C*.48,C*.44,[C*.24,C*.24,4,4],'#8a5530');cj(x,a-C*.14,b-C*.32,C*.28,C*.32,[C*.14,C*.14,2,2],'#efe5c8');for(const d of[-.22,.15])cj(x,a+d*C,b+C*.1,C*.07,C*.28,2,'#6d4022',2);cj(x,a-C*.29,b-C*.02,C*.58,C*.17,C*.08,'#a96c3e')}
  if('RAM'.includes(c)){const k=c.toLowerCase(),va=s.c===k;sombra(x,a,b+C*.4,C*.4);if(va)luz(x,a,b,C*.95,'255,235,150',.55+.2*sin(T*5));x.fillStyle=COL[k];x.strokeStyle=TINTA;x.lineWidth=3;x.beginPath();x.moveTo(a-C*.44,b-C*.06);for(let v=0;v<=6;v++)x.lineTo(a-C*.44+v*C*.147,b+C*(.32+(v%2)*.09));x.lineTo(a+C*.44,b-C*.06);x.closePath();x.fill();x.stroke();x.fillStyle=CLA[k];x.beginPath();x.ellipse(a,b-C*.06,C*.44,C*.25,0,0,7);x.fill();x.stroke();if(s.h.includes(k))taza(x,a,b-C*.14,C*.27,k,T)}
  if('ram'.includes(c)&&!s.h.includes(c)&&s.c!==c)taza(x,a,b,C*.34,c,T)}
 marcas(G.saltos(s).filter(q=>G.puede(nivel,s,q)),'#1565d8');
 caballo(e,s.c?(a,b)=>taza(x,a+C*.36,b-C*.02,C*.24,s.c,T):0)}};
/* ---- El hotel ---- */
const KO={r:'#d2453c',a:'#3f86cf',v:'#3fa35c'};
const llave=(x,a,b,r,k,T)=>{x.save();x.translate(a,b+sin(T*2.4+a)*r*.07);x.rotate(-.7);for(const[w,c]of[[.46,TINTA],[.27,KO[k]]]){x.strokeStyle=c;x.lineWidth=r*w;x.lineCap='round';x.lineJoin='round';x.beginPath();x.arc(0,-r*.5,r*.32,0,7);x.moveTo(0,-r*.16);x.lineTo(0,r*.8);x.moveTo(0,r*.45);x.lineTo(r*.3,r*.45);x.moveTo(0,r*.76);x.lineTo(r*.36,r*.76);x.stroke()}x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=r*.07;x.beginPath();x.arc(0,-r*.5,r*.35,3.4,4.9);x.stroke();x.restore()};
const hotelD={fondo:'#2b1116',pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,nivel,centro,marcas}=e,an=C*G.ancho,al=C*G.alto;fondoPared(x,W,H,Y0,'#7d2a33','#5b1c25','#4a2a1b','rgba(220,170,90,.09)');
 for(const a of[W*.12,W*.88]){luz(x,a,Y0*.5,110,'255,205,120',.4);cj(x,a-11,Y0*.5-16,22,30,[9,9,3,3],'#ffeebb');cj(x,a-5,Y0*.5+14,10,14,2,'#c79a45')}
 cj(x,X0-12,Y0-12,an+24,al+24,8,'#c99a3e',4);cj(x,X0-5,Y0-5,an+10,al+10,4,'#6b1f27',3);
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const[a,b]=centro([i,j]);x.fillStyle=(i+j)%2?'#a4343a':'#b8434a';x.fillRect(a-C/2,b-C/2,C,C);x.strokeStyle='rgba(240,198,89,.35)';x.lineWidth=1.5;x.strokeRect(a-C/2,b-C/2,C,C);x.save();x.translate(a,b);x.rotate(PI/4);x.strokeRect(-C*.1,-C*.1,C*.2,C*.2);x.restore()}
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const[a,b]=centro([i,j]),c=G.d[j][i];
  if(c==='#'){/* maletas */sombra(x,a,b+C*.38,C*.38);cj(x,a-C*.38,b-C*.02,C*.76,C*.38,C*.06,'#8a5a34');cj(x,a-C*.28,b-C*.34,C*.56,C*.32,C*.06,'#b98a4c');for(const d of[-.2,.13])cj(x,a+d*C,b-C*.02,C*.07,C*.38,1,'#5c3820',2);cj(x,a-C*.09,b-C*.41,C*.18,C*.08,3,'#5c3820',2)}
  if('RAV'.includes(c)){const k=c.toLowerCase(),ab=s.k.includes(k);if(ab){x.globalAlpha=.9;cj(x,a-C*.4,b-C*.46,C*.8,C*.92,[C*.12,C*.12,2,2],'#2a1418');x.globalAlpha=1;pol(x,[[a-C*.4,b-C*.44],[a-C*.22,b-C*.34],[a-C*.22,b+C*.42],[a-C*.4,b+C*.46]],KO[k]);luz(x,a+C*.06,b,C*.5,'255,220,140',.45)}else{cj(x,a-C*.4,b-C*.48,C*.8,C*.96,[C*.3,C*.3,2,2],'#3a1c10');cj(x,a-C*.32,b-C*.4,C*.64,C*.88,[C*.24,C*.24,1,1],KO[k]);for(const d of[-.23,.03])cj(x,a+d*C,b-C*.26,C*.2,C*.64,[C*.1,C*.1,2,2],'rgba(0,0,0,.16)',2);x.fillStyle='#f0c659';x.strokeStyle=TINTA;x.lineWidth=2.5;x.beginPath();x.arc(a+C*.25,b+C*.08,C*.07,0,7);x.fill();x.stroke()}}
  if('rav'.includes(c)&&!s.k.includes(c)){luz(x,a,b,C*.7,'255,225,140',.45);llave(x,a,b,C*.36,c,T)}
  if(c==='M'){luz(x,a,b,C*1.1,'255,225,140',.6+.12*sin(T*3));cj(x,a-C*.4,b-C*.47,C*.8,C*.94,[C*.36,C*.36,2,2],'#f0c659');cj(x,a-C*.29,b-C*.35,C*.58,C*.82,[C*.27,C*.27,2,2],'#5b2430');texto(x,'64',a,b+C*.02,C*.32,'#ffe9a8',3)}}
 marcas(G.saltos(s).filter(q=>G.puede(nivel,s,q)),'#ffe27a');caballo(e);
 /* las llaves que llevas */
 const lado=X0>C*1.6;'rav'.split('').forEach((k,i)=>{x.globalAlpha=s.k.includes(k)?1:.25;llave(x,lado?X0-C*.85:W/2+(i-1)*C*.8,lado?Y0+C*(.6+i*1.05):Y0-C*.56,C*(lado?.36:.25),k,0)});x.globalAlpha=1}};
/* ---- La relojeria ---- */
const campana=(x,a,b,r,n,dado,T)=>{const o=dado?sin(T*9)*.12*max(0,1):0;x.save();x.translate(a,b-r*.6);x.rotate(o);x.fillStyle=TINTA;x.beginPath();x.arc(0,r*1.38,r*.18,0,7);x.fill();x.fillStyle=dado?'#8ed28a':'#e8b84a';x.strokeStyle=TINTA;x.lineWidth=3;x.beginPath();x.moveTo(-r*.8,r*1.2);x.quadraticCurveTo(-r*.55,r*.95,-r*.52,r*.45);x.quadraticCurveTo(-r*.45,-r*.18,0,-r*.18);x.quadraticCurveTo(r*.45,-r*.18,r*.52,r*.45);x.quadraticCurveTo(r*.55,r*.95,r*.8,r*1.2);x.closePath();x.fill();x.stroke();x.beginPath();x.arc(0,-r*.27,r*.11,0,7);x.fill();x.stroke();x.restore();texto(x,n,a,b+r*.1,r*.8,'#fff',4)};
const rueda=(x,a,b,r,n,g,c)=>{x.save();x.translate(a,b);x.rotate(g);x.beginPath();for(let k=0;k<n*2;k++){const q=k/n*PI,R=k%2?r:r*.84;x.lineTo(cos(q-.06)*R,sin(q-.06)*R);x.lineTo(cos(q+.09)*R,sin(q+.09)*R)}x.closePath();x.arc(0,0,r*.55,0,7,true);x.fillStyle=c;x.strokeStyle=TINTA;x.lineWidth=2.5;x.fill('evenodd');x.stroke();for(let k=0;k<3;k++){x.save();x.rotate(k*PI/3);x.fillRect(-r*.6,-r*.06,r*1.2,r*.12);x.restore()}x.beginPath();x.arc(0,0,r*.16,0,7);x.fill();x.stroke();x.restore()};
const relojD={fondo:'#131a2b',pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,nivel,centro,marcas,aviso}=e,an=C*G.ancho,al=C*G.alto;fondoPared(x,W,H,Y0,'#26385a','#1a2540','#4a2d1b','rgba(255,255,255,.025)');
 for(let k=0;k<9;k++){const l=k%2,h=X0>70?0:1,a=h?(k+.5)*W/9:l?X0+an+34+hs(k)*max(10,X0-70):34+hs(k)*max(10,X0-70),b=h?H-92+hs(k,2)*16:Y0+al*(.05+hs(k,3)*.95);rueda(x,a,b,22+hs(k,5)*26,10+k%3*2,(l?1:-1)*T*(.3+hs(k,6)*.5),['#a97b35','#8a6430','#c1923f'][k%3])}
 cj(x,X0-9,Y0-9,an+18,al+18,8,'#7a4d2b',4);
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const[a,b]=centro([i,j]);x.fillStyle=(i+j)%2?'#b98b58':'#c99c68';x.fillRect(a-C/2,b-C/2,C,C);x.strokeStyle='rgba(70,40,15,.35)';x.lineWidth=1.5;for(let k=-2;k<3;k++){x.beginPath();x.moveTo(a-C/2,b+k*C*.2);x.lineTo(a,b+k*C*.2+((i+j)%2?1:-1)*C*.1);x.lineTo(a+C/2,b+k*C*.2);x.stroke()}x.strokeRect(a-C/2,b-C/2,C,C)}
 /* la columna que va a barrer: roja; la de ahora, el pendulo encima */
 const c0=G.col(s.t),c1=G.col(s.t+1),q=c0+(c1-c0)*(anim?u*u*(3-2*u):0);if(!anim&&!aviso&&!e.ganado){x.fillStyle='rgba(214,50,40,'+(.27+.1*sin(T*5))+')';x.fillRect(X0+c1*C,Y0,C,al);const d=c1>c0?1:-1,a=X0+(c0+.5+d*.5)*C+sin(T*5)*3;pol(x,[[a+d*C*.16,Y0+al+C*.24],[a-d*C*.1,Y0+al+C*.1],[a-d*C*.1,Y0+al+C*.38]],'#ff8a6a',2.5)}
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const[a,b]=centro([i,j]),c=G.d[j][i];if(c==='#'){sombra(x,a,b+C*.38,C*.34);cj(x,a-C*.28,b-C*.42,C*.56,C*.8,[C*.26,C*.26,3,3],'#7a4526');x.fillStyle='#f4ecd6';x.strokeStyle=TINTA;x.lineWidth=2.5;x.beginPath();x.arc(a,b-C*.14,C*.19,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(a,b-C*.27);x.lineTo(a,b-C*.14);x.lineTo(a+C*.09,b-C*.09);x.stroke()}
  if(+c){const da=+c<=s.k,sig=+c===s.k+1;if(sig)luz(x,a,b,C*.8,'255,230,140',.6+.2*sin(T*5));x.globalAlpha=da||sig?1:.72;campana(x,a,b,C*.36,c,da,T);x.globalAlpha=1}}
 marcas(G.saltos(s).filter(q=>G.puede(nivel,s,q)),'#1565d8');caballo(e);
 /* el pendulo: cuelga de arriba y barre la columna entera */
 const px=X0+(q+.5)*C,top=min(Y0-14,60),bb=Y0+al-C*.5;x.save();x.globalAlpha=.88;x.strokeStyle=TINTA;x.lineCap='round';x.lineWidth=C*.15;x.beginPath();x.moveTo(X0+an/2,top);x.lineTo(px,bb);x.stroke();x.strokeStyle='#e0b04a';x.lineWidth=C*.08;x.stroke();const g=x.createRadialGradient(px-C*.12,bb-C*.12,2,px,bb,C*.42);g.addColorStop(0,'#fff0b8');g.addColorStop(1,'#c08a2c');x.fillStyle=g;x.strokeStyle=TINTA;x.lineWidth=3.5;x.beginPath();x.arc(px,bb,C*.38,0,7);x.fill();x.stroke();x.restore();
 if(aviso)texto(x,'¡Tolón!',W/2,Y0+al*.4,C*.6,'#ff8a6a')}};
return{cafe:cafeD,hotel:hotelD,relojeria:relojD}})();
/* antes: si sales sin ganar. despues: al ganar. ['yo',t] habla el caballo; otro nombre, ese personaje */
const TXT={cafe:{antes:[['paquita','Se enfría, cielo.']],despues:[['paquita','Ni una gota. ¿Tú has servido mesas?'],['yo','En un sueño, creo.']]},
hotel:{antes:[['paloma-r','Las llaves se devuelven, caballero.']],despues:[['paloma-r','La 64 no la pide nadie. La reservó un rey y no volvió.'],['yo','Sesenta y cuatro. Como un tablero.']]},
relojeria:{antes:[['silvio','Con calma. El tiempo no se va a ninguna parte.']],despues:[['silvio','Veinte años parado. Y vas tú y le das cuerda.'],['yo','Veinte años. Siempre son veinte años.']]}};
window.CIUTIENDAS={N,D,TXT};
})();
