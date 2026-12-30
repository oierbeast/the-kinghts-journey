/* Los sitios escondidos de la ciudad: la cueva y el invernadero (El Parque) y el almacen (El Puerto). Tableros y reglas, con la forma de ciudad/parque/niveles.js.
   Los comprueba editor/herramientas/prueba_sitios.js. Casillas [columna, fila] desde arriba a la izquierda. Siempre se salta en L. */
(()=>{'use strict';
const L=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],ig=(a,b)=>a[0]===b[0]&&a[1]===b[1],esta=(l,q)=>l.some(c=>ig(c,q));
const lee=(d,c)=>{const l=[];d.forEach((f,y)=>[...f].forEach((k,x)=>{if(k===c)l.push([x,y])}));return l};
const base=(d,mas)=>({d,alto:d.length,ancho:d[0].length,niveles:{facil:1},
 en(x,y){return x>=0&&y>=0&&x<this.ancho&&y<this.alto&&this.d[y][x]!=='#'},
 inicio(){return{p:lee(this.d,'S')[0],t:0}},saltos(s){return this.vecinas(s.p)},vecinas(p){return L.map(([a,b])=>[p[0]+a,p[1]+b]).filter(q=>this.en(...q))},
 puede(n,s,q){return esta(this.saltos(s),q)},mueve(n,s,q){return{p:q,t:s.t+1}},gana(n,s){return ig(s.p,lee(this.d,'M')[0])},clave:s=>''+s.p,...mas});
/* La cueva: hay abismos (O) que no se ven. El numero de cada casilla pisada dice cuantos hay a un salto de ella. Se puede sacar sin adivinar (lo comprueba la prueba) */
const cueva=d=>base(d,{frase:'El número: cuántos abismos hay a un salto.',
 inicio(){return{p:lee(this.d,'S')[0],t:0,v:lee(this.d,'S')}},
 abismo(q){return this.d[q[1]][q[0]]==='O'},numero(q){return this.vecinas(q).filter(c=>this.abismo(c)).length},
 puede(n,s,q){return esta(this.saltos(s),q)&&!this.abismo(q)},
 mueve(n,s,q){return{p:q,t:s.t+1,v:esta(s.v,q)?s.v:s.v.concat([q])}}});
/* El invernadero: la enredadera crece una casilla por salto, siempre por el mismo camino. Las tijeras (T) la cortan. Coge las orquideas (F) y sal por la puerta (M) */
const CORTE=5;
const invernadero=(d,ruta)=>base(d,{frase:'La enredadera crece. Las tijeras la cortan.',ruta,CORTE,
 inicio(){return{p:lee(this.d,'S')[0],t:0,l:1,c:[]}},
 rama(l){return ruta.slice(0,l)},
 puede(n,s,q){return esta(this.saltos(s),q)&&!esta(this.rama(s.l+1),q)},
 mueve(n,s,q){const k=''+q,c=this.d[q[1]][q[0]],nuevo='FT'.includes(c)&&!s.c.includes(k);let l=Math.min(ruta.length,s.l+1);if(nuevo&&c==='T')l=Math.max(1,l-CORTE);return{p:q,t:s.t+1,l,c:nuevo?s.c.concat([k]):s.c}},
 flores(s){return lee(this.d,'F').filter(f=>s.c.includes(''+f)).length},
 gana(n,s){return ig(s.p,lee(this.d,'M')[0])&&this.flores(s)===lee(this.d,'F').length},
 clave:s=>s.p+'|'+s.l+'|'+[...s.c].sort().join(' ')});
/* El almacen: si caes sobre una caja (C), se corre una casilla hacia donde acaba la L (la pata corta). Todas a sus marcas (X) */
const almacen=d=>base(d,{frase:'La caja se corre hacia donde acaba la L.',
 inicio(){return{p:lee(this.d,'S')[0],t:0,k:lee(this.d,'C')}},
 pata(a,b){const x=b[0]-a[0],y=b[1]-a[1];return Math.abs(x)===1?[x,0]:[0,y]},
 destino(s,q){const[a,b]=this.pata(s.p,q);return[q[0]+a,q[1]+b]},
 puede(n,s,q){if(!esta(this.saltos(s),q))return false;if(!esta(s.k,q))return true;const z=this.destino(s,q);return this.en(...z)&&!esta(s.k,z)},
 mueve(n,s,q){const z=this.destino(s,q);return{p:q,t:s.t+1,k:s.k.map(c=>ig(c,q)?z:c)}},
 marcas(){return lee(this.d,'X')},
 gana(n,s){return this.marcas().every(m=>esta(s.k,m))},
 clave:s=>s.p+'|'+s.k.map(String).sort().join(' ')});
const N={cueva:cueva(["...#.M",".OO...",".O...O","O##...","..O#.#","O...O.","....SO"]),
 invernadero:invernadero(["...#.M",".T#...","...FF.","......","......",".#....","#F.S.."],[[5,1],[5,2],[5,3],[4,3],[4,2],[4,1],[3,1],[3,2],[3,3],[3,4],[2,4],[2,3],[1,3],[1,4],[0,4],[0,3],[0,2],[0,1],[0,0],[1,0],[2,0]]),
 almacen:almacen(["....#.","X...S.",".C..#.","#..C..",".X....","....#."])};
if(typeof window==='undefined'){module.exports=N;return}
/* ---------- el dibujo: lo pinta CIURETO (ciudad/retos.js), igual que los niveles de El Parque ---------- */
const D=(()=>{const{min,max,sin,cos,abs,PI,round}=Math,TINTA='#1c1722',hs=(i,k=0)=>{const v=sin(i*127.1+k*74.7)*43758.5453;return v-Math.floor(v)};
const texto=(x,t,a,b,tam,c,borde='#0b0a12',w=5)=>{x.textAlign='center';x.textBaseline='middle';x.font='900 '+round(tam)+'px Nunito,system-ui,sans-serif';x.lineJoin='round';x.lineWidth=w;x.strokeStyle=borde;x.strokeText(t,a,b);x.fillStyle=c;x.fillText(t,a,b)};
const luz=(x,a,b,r,c,f=.5)=>{const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,'rgba('+c+','+f+')');g.addColorStop(1,'rgba('+c+',0)');x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
const pol=(x,L,c,w=3,t=TINTA)=>{x.beginPath();L.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();if(c){x.fillStyle=c;x.fill()}if(w){x.lineJoin='round';x.lineWidth=w;x.strokeStyle=t;x.stroke()}};
/* una piedra irregular, siempre igual para la misma semilla */
const piedra=(x,a,b,r,s,c,claro)=>{const L=[];for(let k=0;k<9;k++){const q=k/9*2*PI,e=r*(.82+.3*hs(s,k));L.push([a+cos(q)*e,b+sin(q)*e*.84])}pol(x,L,c,3);pol(x,L.map(([p,q])=>[a+(p-a)*.6-r*.12,b+(q-b)*.55-r*.2]),claro,0)};
const caballo=(e,uc=1)=>{const{x,C,s,anim,u,centro,figura,yo,lpos}=e,p=anim?lpos(anim.a,anim.b,u):s.p,[a,b]=centro(p);figura(yo,a,b-(anim?sin(u*PI)*C*.7:0),C*1.18);return[a,b]};
/* ---- La cueva ---- */
const cueva={fondo:'#0c0a14',pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,centro,marcas,aviso,lpos,ganado}=e,an=C*G.ancho,al=C*G.alto,[ca,cb]=centro(anim?lpos(anim.a,anim.b,u):s.p);
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1d1930');g.addColorStop(1,'#08070f');x.fillStyle=g;x.fillRect(-10,0,W+20,H);
 /* paredes de roca alrededor */
 const n=Math.ceil(H/52);for(let k=0;k<=n;k++)for(const l of[0,1]){const a=l?X0+an:X0,borde=l?W-a:a;for(let j=0;j<max(1,Math.ceil(borde/70));j++){const r=36+hs(k+j*9,l)*20;piedra(x,a+(l?1:-1)*(22+j*70+hs(k,j+l)*12),k*52+hs(k+j,l)*20,r,k*7+j+l*50,['#2c2840','#332d49','#272338'][(k+j)%3],'rgba(130,118,175,.10)')}}
 for(let k=0;k<W/58+1;k++)piedra(x,k*58,Y0+al+40+hs(k,5)*18,38+hs(k,6)*14,k+200,'#2a263c','rgba(130,118,175,.09)');
 /* estalactitas que gotean */
 for(let k=0;k<W/34;k++){const a=k*34+hs(k,1)*16,h=(.2+hs(k,2)*.5)*max(30,Y0-52);pol(x,[[a-13,46],[a+13,46],[a+2,56+h]],k%2?'#2f2a44':'#3a3454',3)}
 for(let k=0;k<3;k++){const a=X0+an*(.18+.32*k),v=(T*.45+k*.37)%1;x.fillStyle='rgba(150,200,255,'+(1-v)*.7+')';x.beginPath();x.ellipse(a,Y0-10+v*v*al*.8,2,5,0,0,7);x.fill()}
 /* cristales en la pared */
 for(const[a,b,c,t]of[[X0-6,Y0+al*.28,'110,220,255',1],[X0+an+6,Y0+al*.62,'200,130,255',1.2],[X0+an*.1,Y0+al+14,'110,220,255',.8],[X0+an*.86,Y0+al+18,'200,130,255',.9]]){luz(x,a,b,C*1.2*t,c,.22+.06*sin(T*2+a));for(const[d,h]of[[-.5,.34],[0,.55],[.5,.3]])pol(x,[[a+d*C*.3*t-C*.07*t,b+C*.1],[a+d*C*.42*t,b-h*C*t],[a+d*C*.3*t+C*.07*t,b+C*.1]],'rgb('+c+')',2.5)}
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const q=[i,j],[a,b]=centro(q),c=G.d[j][i],vis=esta(s.v,q),roto=aviso&&aviso.q&&ig(aviso.q,q)||cueva.sabe[G.d.join()+q];
  if(c==='#'){piedra(x,a,b,C*.5,i*7+j*13,'#3d3758','rgba(170,155,220,.16)');continue}
  if(roto&&c==='O'){x.fillStyle='#000';x.beginPath();x.roundRect(a-C*.46,b-C*.46,C*.92,C*.92,C*.16);x.fill();const h=x.createRadialGradient(a,b,0,a,b,C*.5);h.addColorStop(0,'#000');h.addColorStop(.7,'#0a0818');h.addColorStop(1,'#4b3f78');x.fillStyle=h;x.beginPath();x.ellipse(a,b,C*.42,C*.38,0,0,7);x.fill();x.strokeStyle='#6d5fa6';x.lineWidth=2.5;x.stroke();continue}
  x.fillStyle=vis?'#8d7a5e':(i+j)%2?'#4a4262':'#534a6d';x.strokeStyle=TINTA;x.lineWidth=2.5;x.beginPath();x.roundRect(a-C*.47,b-C*.47,C*.94,C*.94,C*.14);x.fill();x.stroke();x.strokeStyle='rgba(20,14,30,.35)';x.lineWidth=1.5;for(let k=0;k<2;k++){const v=hs(i*5+j,k)-.5;x.beginPath();x.moveTo(a+v*C*.7,b+(hs(i,j+k)-.5)*C*.7);x.lineTo(a+v*C*.7+C*.16,b+(hs(j,i+k)-.5)*C*.6);x.stroke()}
  if(c==='M'){luz(x,a,b,C*1.1,'255,214,120',.6+.12*sin(T*3));pol(x,[[a-C*.3,b+C*.32],[a-C*.3,b-C*.08],[a-C*.18,b-C*.34],[a+C*.18,b-C*.34],[a+C*.3,b-C*.08],[a+C*.3,b+C*.32]],'#ffe6a3',3);x.fillStyle='#8a5a24';x.font='900 '+round(C*.46)+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('♛',a,b+C*.03)}}
 /* el farol que llevas */
 luz(x,ca,cb,C*2.7,'255,196,104',.34+.03*sin(T*9));
 marcas(G.saltos(s),'#ffd23f');
 caballo(e);
 /* los numeros, por encima de todo menos del que pisas, que va en una placa */
 for(const q of s.v){const[a,b]=centro(q),n=G.numero(q),aqui=!anim&&ig(q,s.p),c=['#a9f0b4','#ffe08a','#ffb25c','#ff7f66','#ff5a5a','#ff4a6a'][min(5,n)];if(aqui&&!aviso){x.fillStyle='#15101fee';x.beginPath();x.arc(a+C*.33,b-C*.33,C*.23,0,7);x.fill();x.strokeStyle=c;x.lineWidth=2.5;x.stroke();texto(x,n,a+C*.33,b-C*.32,C*.32,c,'#15101f',2)}else if(!ig(q,s.p))texto(x,n,a,b,C*.5,c)}
 if(aviso&&aviso.q){cueva.sabe[G.d.join()+aviso.q]=1;texto(x,'¡Abismo!',W/2,Y0+al*.36,C*.6,'#ff8a6a')}
 if(ganado)luz(x,ca,cb,C*4,'255,220,130',.5*min(1,T-ganado))},sabe:{}};
/* ---- El invernadero ---- */
const flor=(x,a,b,r,T)=>{for(let k=0;k<5;k++){x.save();x.translate(a,b);x.rotate(k*PI*.4+sin(T*1.5)*.06);x.fillStyle=k%2?'#f3a4e2':'#d977d0';x.strokeStyle=TINTA;x.lineWidth=2;x.beginPath();x.ellipse(0,-r*.58,r*.33,r*.52,0,0,7);x.fill();x.stroke();x.restore()}x.fillStyle='#ffe27a';x.strokeStyle=TINTA;x.lineWidth=2;x.beginPath();x.arc(a,b,r*.26,0,7);x.fill();x.stroke()};
const tijeras=(x,a,b,r,T)=>{x.save();x.translate(a,b);x.rotate(-.5);const o=.28+.1*sin(T*4);x.lineCap='round';for(const l of[-1,1]){x.save();x.rotate(l*o);x.strokeStyle=TINTA;x.lineWidth=r*.34;x.beginPath();x.moveTo(0,r*.2);x.lineTo(0,-r);x.stroke();x.strokeStyle='#d8e2e8';x.lineWidth=r*.18;x.stroke();x.strokeStyle='#c8432f';x.lineWidth=r*.17;x.beginPath();x.arc(l*-r*.12,r*.58,r*.27,0,7);x.stroke();x.restore()}x.restore()};
const hojita=(x,a,b,r,g,c)=>{x.save();x.translate(a,b);x.rotate(g);x.fillStyle=c;x.strokeStyle=TINTA;x.lineWidth=2;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(r*.55,-r*.5,0,-r*1.25);x.quadraticCurveTo(-r*.55,-r*.5,0,0);x.fill();x.stroke();x.restore()};
const invernadero_={fondo:'#14241d',pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,nivel,centro,marcas,aviso}=e,an=C*G.ancho,al=C*G.alto;
 /* la estructura de hierro y cristal, con la noche detras */
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1c3a4a');g.addColorStop(.55,'#3a5a45');g.addColorStop(1,'#20301f');x.fillStyle=g;x.fillRect(-10,0,W+20,H);
 luz(x,W/2,Y0*.6,max(W,H)*.55,'255,214,130',.42);x.strokeStyle='#17342c';for(let k=-8;k<=8;k++){x.lineWidth=k%2?4:8;x.beginPath();x.moveTo(W/2+k*34,0);x.lineTo(W/2+k*max(74,W/9),Y0*.9);x.lineTo(W/2+k*max(74,W/9),H);x.stroke()}x.lineWidth=7;for(const b of[Y0*.42,Y0*.9]){x.beginPath();x.moveTo(-10,b);x.lineTo(W+10,b);x.stroke()}
 /* plantas a los lados y abajo */
 for(let k=0;k<26;k++){const l=k%2,a=l?X0+an+8+hs(k)*max(14,W-X0-an):X0-8-hs(k)*max(14,X0),b=Y0+al*(.1+hs(k,3)*.98);for(let q=-2;q<3;q++)hojita(x,a,b,C*(.38+hs(k,4)*.3),q*.5+sin(T*.8+k)*.05+(l?.25:-.25),['#2f6b41','#3f8450','#27593a'][(k+q+2)%3])}
 for(let k=0;k<W/26;k++)hojita(x,k*26,Y0+al+C*.75+hs(k,8)*14,C*.55,(hs(k,9)-.5)*1.1+sin(T+k)*.04,['#2a6139','#377a48'][k%2]);
 x.fillStyle='#5d2f28';x.strokeStyle=TINTA;x.lineWidth=4;x.beginPath();x.roundRect(X0-7,Y0-7,an+14,al+14,8);x.fill();x.stroke();
 const f=anim?anim.a:null,rama=G.rama(s.l),sig=G.ruta[s.l];
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const q=[i,j],[a,b]=centro(q),c=G.d[j][i];x.fillStyle=(i+j)%2?'#cfc5a6':'#e2d9bd';x.fillRect(a-C/2,b-C/2,C,C);x.strokeStyle='rgba(90,78,52,.35)';x.lineWidth=1.5;x.strokeRect(a-C/2,b-C/2,C,C);
  if(c==='#'){/* maceta */for(let k=-2;k<3;k++)hojita(x,a+k*C*.05,b+C*.02,C*.36,k*.55+sin(T+i+k)*.05,k%2?'#3f8450':'#2f6b41');pol(x,[[a-C*.3,b],[a+C*.3,b],[a+C*.2,b+C*.42],[a-C*.2,b+C*.42]],'#b5603f');pol(x,[[a-C*.35,b-C*.08],[a+C*.35,b-C*.08],[a+C*.35,b+C*.07],[a-C*.35,b+C*.07]],'#cc7250')}
  if(c==='M'){luz(x,a,b,C*.95,'255,226,140',.6+.1*sin(T*3));x.fillStyle='#235043';x.strokeStyle=TINTA;x.lineWidth=3;x.beginPath();x.roundRect(a-C*.32,b-C*.44,C*.64,C*.88,[C*.3,C*.3,3,3]);x.fill();x.stroke();x.fillStyle='#ffe9a8';for(const d of[-1,1]){x.beginPath();x.roundRect(a+(d>0?C*.03:-C*.25),b-C*.3,C*.22,C*.42,[d<0?C*.18:2,d>0?C*.18:2,2,2]);x.fill();x.stroke()}}
  if(c==='F'&&!s.c.includes(''+q)&&!esta(rama,q))flor(x,a,b+sin(T*2+i)*C*.02,C*.33,T);
  if(c==='T'&&!s.c.includes(''+q)&&!esta(rama,q))tijeras(x,a,b,C*.32,T)}
 /* donde va a brotar */
 if(sig&&!anim){const[a,b]=centro(sig);x.fillStyle='rgba(200,40,60,'+(.24+.12*sin(T*5))+')';x.fillRect(a-C/2,b-C/2,C,C);hojita(x,a,b+C*.2,C*.28,sin(T*3)*.2,'#8fd06a')}
 /* la enredadera: al saltar, asoma la punta nueva */
 const L=G.ruta.slice(0,min(G.ruta.length,s.l+(anim?1:0))),P=L.map(centro);if(anim&&P.length>s.l&&s.l){const a=P[s.l-1],b=P[s.l];P[s.l]=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]}
 const ruta=()=>{x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));if(P.length===1)x.lineTo(P[0][0]+.1,P[0][1])};x.lineCap=x.lineJoin='round';for(const[w,c]of[[.5,TINTA],[.42,'#2e6e3a'],[.16,'#5fae57']]){ruta();x.strokeStyle=c;x.lineWidth=C*w;x.stroke()}
 P.forEach(([a,b],i)=>{for(const d of[-1,1])hojita(x,a+d*C*.12,b,C*.3,d*(1+.3*sin(T*1.4+i))+(i%2)*.5,i%2?'#4f9a4a':'#3d8544');if(i%3===1){x.fillStyle='#d6402f';x.strokeStyle=TINTA;x.lineWidth=2;x.beginPath();x.arc(a,b,C*.09,0,7);x.fill();x.stroke()}});
 marcas(G.saltos(s).filter(q=>G.puede(nivel,s,q)),'#1565d8');
 caballo(e);
 const tot=lee(G.d,'F').length,n=G.flores(s);for(let k=0;k<tot;k++){x.globalAlpha=k<n?1:.3;/* arriba si cabe; si no, al lado */const lado=X0>C*1.6;flor(x,lado?X0-C*.75:W/2+(k-(tot-1)/2)*C*.75,lado?Y0+C*(.5+k*.85):Y0-C*.52,C*(lado?.34:.26),T)}x.globalAlpha=1;
 if(aviso)texto(x,'¡Te atrapa!',W/2,Y0+al/2,C*.6,'#ff9d8a')}};
/* ---- El almacen ---- */
const caja=(x,a,b,C,bien)=>{const r=C*.38;x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(a+C*.05,b+r*.98,r*1.1,r*.32,0,0,7);x.fill();const c=bien?'#e0b14c':'#b27a42';pol(x,[[a-r,b-r*.8],[a+r,b-r*.8],[a+r,b+r],[a-r,b+r]],c,3);pol(x,[[a-r,b-r*.8],[a-r*.7,b-r*1.2],[a+r*1.24,b-r*1.2],[a+r,b-r*.8]],bien?'#f3cf78':'#cf9859',3);pol(x,[[a+r,b-r*.8],[a+r*1.24,b-r*1.2],[a+r*1.24,b+r*.62],[a+r,b+r]],bien?'#b98730':'#875629',3);
 x.strokeStyle=TINTA;x.lineWidth=2.5;x.strokeRect(a-r*.76,b-r*.56,r*1.52,r*1.32);x.beginPath();x.moveTo(a-r*.76,b-r*.56);x.lineTo(a+r*.76,b+r*.76);x.stroke()};
const almacen_={fondo:'#1a1512',pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,nivel,centro,marcas,aviso,lpos,figura,yo}=e,an=C*G.ancho,al=C*G.alto;
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2b2f36');g.addColorStop(1,'#15110f');x.fillStyle=g;x.fillRect(-10,0,W+20,H);
 /* chapa ondulada al fondo, vigas y estanterias */
 x.strokeStyle='rgba(12,12,18,.5)';x.lineWidth=3;for(let a=0;a<W;a+=22){x.beginPath();x.moveTo(a,0);x.lineTo(a,H);x.stroke()}x.fillStyle='#3e2f26';x.strokeStyle=TINTA;x.lineWidth=4;for(const b of[Y0*.5]){x.beginPath();x.rect(-10,b,W+20,16);x.fill();x.stroke()}
 for(let k=0;k<W/90+1;k++)if(hs(k,2)>.25){const a=k*90+20,h=26+hs(k)*18;pol(x,[[a,Y0*.5],[a,Y0*.5-h],[a+h*1.3,Y0*.5-h],[a+h*1.3,Y0*.5]],['#7a4b32','#5b6a72','#6d5a34'][k%3],3)}
 for(let k=0;k<W/76+1;k++){const a=k*76-10+hs(k,4)*14,h=40+hs(k,5)*34,b=H-82+hs(k,6)*12;if(b>Y0+al+12)pol(x,[[a,b+h+40],[a,b],[a+62,b],[a+62,b+h+40]],['#4d3726','#3a4147','#573a24'][k%3],3)}
 x.fillStyle='#2a1e17';x.strokeStyle=TINTA;x.lineWidth=4;x.beginPath();x.roundRect(X0-7,Y0-7,an+14,al+14,6);x.fill();x.stroke();
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const[a,b]=centro([i,j]),c=G.d[j][i];x.fillStyle=(i+j)%2?'#7d6a55':'#8d7860';x.fillRect(a-C/2,b-C/2,C,C);x.strokeStyle='rgba(30,20,12,.45)';x.lineWidth=1.5;for(let k=0;k<3;k++){x.beginPath();x.moveTo(a-C/2,b-C/2+(k+1)*C/3);x.lineTo(a+C/2,b-C/2+(k+1)*C/3);x.stroke()}x.strokeRect(a-C/2,b-C/2,C,C);
  if(c==='X'){x.strokeStyle='#ffd23f';x.lineWidth=C*.07;x.setLineDash([C*.16,C*.1]);x.strokeRect(a-C*.38,b-C*.38,C*.76,C*.76);x.setLineDash([]);x.fillStyle='rgba(255,210,63,'+(.16+.07*sin(T*3))+')';x.fillRect(a-C*.38,b-C*.38,C*.76,C*.76)}}
 /* la bombilla */
 const lx=W/2+sin(T*.9)*10;x.strokeStyle=TINTA;x.lineWidth=3;x.beginPath();x.moveTo(W/2,0);x.lineTo(lx,Y0*.72);x.stroke();
 const z=anim&&esta(s.k,anim.b)?G.destino(s,anim.b):null,uz=max(0,(u-.62)/.38),p=anim?lpos(anim.a,anim.b,u):s.p;
 const cosas=[];for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++)if(G.d[j][i]==='#')cosas.push([j,()=>{const[a,b]=centro([i,j]);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(a,b+C*.4,C*.4,C*.12,0,0,7);x.fill();x.fillStyle='#4d6b78';x.strokeStyle=TINTA;x.lineWidth=3;x.beginPath();x.roundRect(a-C*.32,b-C*.36,C*.64,C*.78,C*.12);x.fill();x.stroke();x.fillStyle='#6d8d9a';x.beginPath();x.ellipse(a,b-C*.34,C*.32,C*.12,0,0,7);x.fill();x.stroke();for(const d of[-.08,.18]){x.beginPath();x.moveTo(a-C*.32,b+d*C);x.lineTo(a+C*.32,b+d*C);x.stroke()}}]);
 for(const k of s.k){const mv=z&&ig(k,anim.b),q=mv?[k[0]+(z[0]-k[0])*uz,k[1]+(z[1]-k[1])*uz]:k;cosas.push([q[1],()=>{const[a,b]=centro(q);caja(x,a,b,C,esta(G.marcas(),k)&&!mv)}])}
 cosas.push([p[1]+.05,()=>{const[a,b]=centro(p);figura(yo,a,b-(anim?sin(u*PI)*C*.75:0),C*1.18)}]);cosas.sort((a,b)=>a[0]-b[0]).forEach(c=>c[1]());
 marcas(G.saltos(s).filter(q=>G.puede(nivel,s,q)),'#ffd23f');
 /* si caes en una caja, hacia donde se corre */
 if(!anim&&!aviso&&!e.ganado)for(const q of G.saltos(s))if(esta(s.k,q)&&G.puede(nivel,s,q)){const[v,w]=G.pata(s.p,q),[a,b]=centro(q),d=C*(.5+.07*sin(T*6)),A=a+v*d,B=b+w*d;pol(x,[[A+v*C*.2,B+w*C*.2],[A-w*C*.17,B+v*C*.17],[A+w*C*.17,B-v*C*.17]],'#ffd23f',3)}
 luz(x,lx,Y0*.72,max(an,al)*.95,'255,205,120',.3+.02*sin(T*11));x.fillStyle='#fff0c0';x.strokeStyle=TINTA;x.lineWidth=2.5;x.beginPath();x.arc(lx,Y0*.72+6,8,0,7);x.fill();x.stroke();
 if(aviso)texto(x,'No se mueve',W/2,Y0+al/2,C*.55,'#ff9d8a')}};
return{cueva,invernadero:invernadero_,almacen:almacen_}})();
/* ---------- la puerta: que pasa al entrar y al ganar. Se guarda en tkj_sitios = {cueva:1,...} ---------- */
const K='tkj_sitios',leeG=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(_){return{}}};
const TXT={cueva:{antes:['Bajo las losas hay huecos. Necesito cabeza, no prisa.'],despues:['Ahora se ve bien la pared. Un caballo. Con corona.','La pintura es más vieja que la ciudad.']},
invernadero:{antes:['Crece más rápido que yo. Otra vez.'],despues:['Una orquídea que crece en L.','No soy el único que anda así.']},
almacen:{antes:['Pesan. Hay que caerles encima bien.'],despues:['La última caja está vacía. Solo hay paja.','Y la marca redonda de algo que pesaba mucho.']}};
window.CIUSITIOS={hecho:k=>!!leeG()[k],
 /* apunta los seis donde CIURETO los busca, para abrirlos desde el Developer (dev/dev.js) */
 alta(){const Q=window.CIUTIENDAS||{N:{},D:{}},P=window.CIUPARQUEN=window.CIUPARQUEN||{},B=window.CIUPARQUED=window.CIUPARQUED||{};for(const[a,b]of[[N,D],[Q.N,Q.D]])for(const k in a)if(b[k]){P[k]=a[k];B[k]=b[k]}},
 async entra(k,A){const Q=window.CIUTIENDAS||{N:{},D:{},TXT:{}},tx=TXT[k]||Q.TXT[k],yo=l=>l.map(t=>Array.isArray(t)?[t[0]==='yo'?'yo':A.p(t[0]),t[1]]:['yo',t]);A.ocupa(true);A.S_.toca&&A.S_.toca();window.CIUPARQUEN=window.CIUPARQUEN||{};window.CIUPARQUED=window.CIUPARQUED||{};window.CIUPARQUEN[k]=N[k]||Q.N[k];window.CIUPARQUED[k]=D[k]||Q.D[k];
  const h=window.CIUH,s=h&&h.on(A.o)?h.st:0,piel='ciudad/pers/'+(s>=5?'camisa':s>=3?'floja':'traje')+'-s.webp',g=await window.CIURETO(k,'facil',{snd:A.S_,piel});A.ocupa(false);
  if(!g){A.habla(yo(tx.antes));return}
  const d=leeG();if(!d[k]){d[k]=1;try{localStorage.setItem(K,JSON.stringify(d))}catch(_){}A.o.moneda&&A.o.moneda(40);const m=A.R.querySelector('.mon span');if(m&&A.o.monedas)m.textContent=A.o.monedas();A.dice('+40 monedas')}A.habla(yo(tx.despues))}};

})();
