/* Fondo 3D de los niveles de la Sabana. SABFONDO() devuelve {G,cs,tick} como los demas mundos */
window.SABFONDO=function(){
'use strict';
// Mismo sistema que los fondos del juego: todo en una malla con la luz ya calculada; lo que se mueve va aparte
function Kit(seed,luzCol){
 let sd=seed;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,T=THREE,L=new T.Vector3(-4,8,5).normalize(),c0=new T.Color(),nv=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),e1=new T.Vector3(),e2=new T.Vector3(),Q=new T.Quaternion(),E=new T.Euler();
 let P=[],C=[],N=[],S=[],shp=[],mov=0;const LZ=[],lc=luzCol||[1,.98,1.04];
 const mat=(x,y,z,sx=1,sy=sx,sz=sx,ry=0,rx=0,rz=0)=>new T.Matrix4().compose(new T.Vector3(x,y,z),Q.setFromEuler(E.set(rx,ry,rz)),new T.Vector3(sx,sy,sz));
 function add(g,color,m,o={}){const q=g.index?g.toNonIndexed():g,p=q.attributes.position,v=o.v===undefined?.12:o.v;
  for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2);if(m){a.applyMatrix4(m);b.applyMatrix4(m);c.applyMatrix4(m)}
   nv.crossVectors(e1.subVectors(b,a),e2.subVectors(c,a));if(nv.lengthSq()<1e-12)continue;nv.normalize();const k=1-v/2+R()*v;
   c0.set(typeof color==='function'?color((a.x+b.x+c.x)/3,(a.y+b.y+c.y)/3,(a.z+b.z+c.z)/3):color);
   for(const w of[a,b,c]){P.push(w.x,w.y,w.z);C.push(c0.r*k,c0.g*k,c0.b*k);N.push(nv.x,nv.y,nv.z);S.push(o.e||0)}
   if(!mov&&!o.ns&&!o.e)for(const w of[a,b,c]){const h=Math.max(0,w.y);shp.push(w.x+h*.5,.09,w.z-h*.62)}}}
 function bake(){const n=P.length/3,D=new Float32Array(n*3);
  for(let i=0;i<n;i++){const j=i*3,l=Math.max(0,N[j]*L.x+N[j+1]*L.y+N[j+2]*L.z),w=.5+.54*l,k=[w*lc[0],w*lc[1],w*lc[2]];
   if(!mov)for(const q of LZ){const dx=q[0]-P[j],dy=q[1]-P[j+1],dz=q[2]-P[j+2],d=Math.hypot(dx,dy,dz);if(d>q[3])continue;const f=1-d/q[3],s=q[4]*f*f*(.4+.6*Math.max(0,(dx*N[j]+dy*N[j+1]+dz*N[j+2])/(d||1))),cc=q[5]||[2.4,1.5,.5];k[0]+=s*cc[0];k[1]+=s*cc[1];k[2]+=s*cc[2]}
   for(let u=0;u<3;u++)D[j+u]=Math.min(1,C[j+u]*(S[i]||k[u]))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.BufferAttribute(D,3));P=[];C=[];N=[];S=[];return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true}))}
 const parte=f=>{const s=[P,C,N,S];P=[];C=[];N=[];S=[];mov++;f();const m=bake();mov--;[P,C,N,S]=s;return m};
 const sombra=(op,col=0x0a0c18)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(shp,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthFunc:T.LessDepth,side:2}));m.renderOrder=-4;return m};
 const jit=(g,k)=>{g=g.index?g.toNonIndexed():g;const p=g.attributes.position,H={};for(let i=0;i<p.count;i++){const h=p.getX(i).toFixed(2)+p.getY(i).toFixed(2)+p.getZ(i).toFixed(2),j=H[h]||(H[h]=[(R()-.5)*k,(R()-.5)*k,(R()-.5)*k]);p.setXYZ(i,p.getX(i)+j[0],p.getY(i)+j[1],p.getZ(i)+j[2])}return g};
 const BX=new T.BoxGeometry(1,1,1),CY=(r0,r1,h,n)=>new T.CylinderGeometry(r0,r1,h,n),LT=(p,n)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n||9);
 // las piezas se inclinan hacia atrás (K.inc) para que desde arriba se les vea la cara
 const I=()=>new T.Matrix4().makeRotationX(-(K.inc||0)),PP=(x,y,z,s,dx,dy,dz,...r)=>new T.Matrix4().makeTranslation(x,y,z).multiply(I()).multiply(mat(dx,dy,dz,...r)),PZ=(x,y,z,s,ry)=>PP(x,y,z,s,0,0,0,s,s,s,ry);
 const K={R,add,bake,parte,sombra,jit,mat,LZ,BX,CY,LT,
  box:(x,y,z,sx,sy,sz,col,ry=0,o)=>add(BX,col,mat(x,y+sy/2,z,sx,sy,sz,ry),o),
  cil:(x,y,z,r0,r1,h,n,col,o,ry=0)=>add(CY(r0,r1,h,n),col,mat(x,y+h/2,z,1,1,1,ry),o),
  bola:(x,y,z,r,col,o={},sy=1)=>add(jit(new T.IcosahedronGeometry(1,o.d||0),o.j===undefined?.35:o.j),col,mat(x,y,z,r,r*sy,r,R()*6),o),
  suelo:(x0,x1,z0,z1,n,col,al=0)=>{const g=new T.PlaneGeometry(x1-x0,z1-z0,n,Math.round(n*(z1-z0)/(x1-x0)));g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+(R()-.5)*1.6,al*R(),p.getZ(i)+(R()-.5)*1.6);add(g,col,mat((x0+x1)/2,0,(z0+z1)/2),{ns:1,v:.09})},
  plano:(pts,y,col,o={})=>{const s=new T.Shape(pts.map(q=>new T.Vector2(q[0],-q[1])));const g=new T.ShapeGeometry(s);g.rotateX(-Math.PI/2);add(g,col,mat(0,y,0),{ns:1,...o})},
  losa:(x,z,w,d,y,col,o={})=>add(BX,col,mat(x,y,z,w,.06,d),{ns:1,...o}),
  damero:(x,z,nx,nz,s,y,A,B)=>{for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)K.losa(x+(i-(nx-1)/2)*s,z+(j-(nz-1)/2)*s,s,s,y,(i+j)%2?A:B,{v:.05})},
  // piezas de ajedrez de altura 1 (se escalan)
  peon:(x,y,z,s,c,o)=>{add(LT([[0,0],[.3,0],[.3,.1],[.2,.16],[.12,.5],[.2,.56],[.1,.62]],8),c,PZ(x,y,z,s,0,x,y,z),o);add(new T.IcosahedronGeometry(.17,1),c,PP(x,y,z,s,0,.78*s,0,s),o)},
  torre:(x,y,z,s,c,o)=>{add(LT([[0,0],[.34,0],[.34,.12],[.24,.2],[.2,.62],[.29,.7],[.29,.86],[0,.86]],8),c,PZ(x,y,z,s,0,x,y,z),o);for(let i=0;i<8;i+=2){const q=(i+.5)/8*6.283;add(BX,c,PP(x,y,z,s,Math.cos(q)*.23*s,.93*s,Math.sin(q)*.23*s,.15*s,.15*s,.15*s,-q),o)}},
  alfil:(x,y,z,s,c,o)=>{add(LT([[0,0],[.3,0],[.3,.09],[.18,.16],[.11,.52],[.19,.58],[.12,.62],[.19,.74],[.1,.9],[0,.95]],8),c,PZ(x,y,z,s,0,x,y,z),o);add(new T.IcosahedronGeometry(.055,0),c,PP(x,y,z,s,0,.98*s,0,s),o)},
  rey:(x,y,z,s,c,g,o)=>{add(LT([[0,0],[.33,0],[.33,.1],[.2,.18],[.13,.56],[.24,.62],[.14,.66],[.22,.86],[0,.9]],9),c,PZ(x,y,z,s,0,x,y,z),o);add(BX,g||c,PP(x,y,z,s,0,1.0*s,0,.06*s,.22*s,.06*s),o);add(BX,g||c,PP(x,y,z,s,0,1.02*s,0,.18*s,.06*s,.06*s),o)},
  caballo:(x,y,z,s,c,ry=0,o)=>{const h=new T.Shape();[[-.2,.14],[.2,.14],[.17,.34],[.08,.5],[.2,.5],[.34,.44],[.38,.54],[.26,.68],[.14,.84],[.08,.98],[.02,.86],[-.12,.78],[-.24,.56],[-.26,.3]].forEach((q,i)=>i?h.lineTo(q[0],q[1]):h.moveTo(q[0],q[1]));const g=new T.ExtrudeGeometry(h,{depth:.16,bevelEnabled:true,bevelThickness:.05,bevelSize:.03,bevelSegments:1,steps:1});g.translate(0,0,-.08);const M=PZ(x,y,z,s,ry,x,y,z);add(g,c,M,o);add(LT([[0,0],[.33,0],[.33,.1],[.22,.16],[0,.16]],9),c,M,o)}
 };return K}
const nubeTex=(()=>{let t;return()=>{if(t)return t;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.5,'rgba(255,255,255,.4)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return t=new THREE.CanvasTexture(c)}})();
function humo(G,n,col,op){const A=[];for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:nubeTex(),color:col,transparent:true,depthWrite:false,opacity:0}));s.renderOrder=3;G.add(s);A.push(s)}return A}

const {sin,cos,PI,abs,floor,min,max}=Math,TAU=PI*2,mod=(a,b)=>((a%b)+b)%b,ESC={};
ESC.sabana=()=>{const K=Kit(67,[1.1,.98,.84]),G=new THREE.Group(),{R,box,cil}=K;K.inc=.5;
 K.suelo(-60,60,-46,40,28,()=>['#dd9a4c','#d58f43','#e6a859','#cf8640','#e0b05c'][floor(R()*5)]);
 // río con puente
 const ri=x=>-16.4+sin(x*.16)*1.3;{const A=[],B=[];for(let x=-60;x<=60;x+=3){A.push([x,ri(x)-2.3+R()*.4]);B.unshift([x,ri(x)+2.3+R()*.4])}K.plano([...A.map(q=>[q[0],q[1]-.7]),...B.map(q=>[q[0],q[1]+.7])],.1,'#b56f38');K.plano([...A,...B],.14,()=>['#3f9fd0','#4cb0de','#3792c4'][floor(R()*3)])}
 K.damero(0,-16.4,3,6,1.15,1.1,'#f0e2c4','#c9a878');box(0,.4,-16.4,3.6,.7,7,'#c9b28a');for(const s of[-1.9,1.9])for(let i=0;i<4;i++)box(s,1,-19.2+i*1.9,.4,1,.4,'#e6d4ac');
 K.plano([[-1.4,-13],[1.4,-13],[3.4,-10],[9,-8.8],[10.4,-3],[8.6,4],[9.8,9],[4,12.6],[1.4,22],[1.4,40],[-1.4,40],[-1.4,21],[1.6,11.4],[7.4,7.6],[6.4,4],[8,-3],[7,-6.8],[1.4,-8]],.12,'#eec48a');
 const aca=(x,z,s)=>{for(const[a,b]of[[-.5,.3],[.55,-.2],[0,.5]])K.add(K.CY(.1*s,.2*s,3.6*s,5),'#7a4a2b',K.mat(x+a*.7*s,1.7*s,z+b*.7*s,1,1,1,0,b*.5,-a*.5));for(const[a,b,r,y]of[[0,0,2.5,3.7],[1.6,.5,1.6,3.3],[-1.6,-.3,1.7,3.4],[.3,-1.2,1.5,3.5]])K.bola(x+a*s,y*s,z+b*s,r*s,()=>['#7d9c3c','#8dab46','#6f8c34'][floor(R()*3)],{j:.3},.34)};
 aca(-9,-11,1.05);aca(9.4,-20,1);aca(-9.8,9,1.2);aca(10.6,14.4,1.15);aca(-20,-10,1.5);aca(21,-8,1.4);aca(-24,12,1.6);aca(26,10,1.5);aca(16,3,1.2);aca(-16,1,1.1);
 // baobab con farolillos
 cil(-9.6,0,-20.4,1.3,2,5.4,8,'#a87a55');for(let i=0;i<7;i++){const a=i/7*TAU;K.add(K.CY(.16,.42,2.6,5),'#a87a55',K.mat(-9.6+cos(a)*1.4,6,-20.4+sin(a)*1.4,1,1,1,-a,0,-.7));K.bola(-9.6+cos(a)*2.4,6.9,-20.4+sin(a)*2.4,.95,'#8dab46',{},.6);box(-9.6+cos(a)*2.5,5,-20.4+sin(a)*2.5,.34,.5,.34,'#ffd76a',0,{e:1})}
 // termiteros alfil
 const ter=(x,z,s)=>K.alfil(x,0,z,s,()=>['#b5582f','#a64d28','#c0643a'][floor(R()*3)]);ter(8.8,-10.4,5.4);ter(10.6,-9,3.6);ter(-8,3.4,4);ter(-15,-15,6);ter(17,-13,5);ter(28,-2,6);
 // roca corona de los leones
 for(let i=0;i<9;i++){const a=i/9*TAU;K.add(K.jit(new THREE.ConeGeometry(.95,3.6+(i%2)*1.2,5),.3),()=>['#b98f62','#a87f55'][floor(R()*2)],K.mat(-9.6+cos(a)*2.4,1.5,-3.6+sin(a)*2.2))}K.bola(-9.6,.6,-3.6,2.7,'#c39a6c',{j:.25,d:1},.55);
 // charca
 K.bola(9.6,0,1,3.3,'#b5793f',{ns:1,j:.12,d:1},.05);K.bola(9.6,.12,1,2.8,()=>['#6f8f86','#7c9c92','#66857d'][floor(R()*3)],{ns:1,j:.12,d:2},.05);
 // esqueleto de caballo gigante medio enterrado
 {const H='#f1e4c8';for(let i=0;i<9;i++)box(-8.6+i*.9,.5+sin(i/8*PI)*.7,16.6,.7,.5,.6,H);for(let i=0;i<6;i++)for(const s of[-1,1])K.add(new THREE.TorusGeometry(1.5-abs(i-2.5)*.12,.14,4,7,PI*.62),H,K.mat(-7.2+i*.95,.6,16.6,1,1,1,s*PI/2,0,0));box(-1.2,1,16.6,.6,.5,1.8,H,.3);K.add(K.jit(new THREE.IcosahedronGeometry(1,1),.12),H,K.mat(-10,1.1,16.4,1.7,.9,.95,.3));box(-11.4,.5,16.9,1.5,.8,1,H,.3);for(const s of[-.45,.45])K.bola(-10,1.75,16.4+s,.34,'#3a2418',{ns:1})}
 // campamento
 for(const[x,z,r]of[[5.2,13.4,.4],[7.6,17.2,-.3]])K.add(new THREE.ConeGeometry(1.7,2.1,4),'#d8c69a',K.mat(x,1,z,1,1,1,r));box(8.8,.3,11.4,2.6,1,1.5,'#6f7d4a',.5);box(8.6,1.3,11.4,1.3,.8,1.3,'#c9d8d8',.5);
 for(let i=0;i<110;i++){const x=(R()-.5)*60,z=-14+R()*36;if(abs(x)<3)continue;K.add(new THREE.ConeGeometry(.22,1+R()*.6,3),['#e8c763','#d9b24e','#f0d77c'][i%3],K.mat(x,.5,z,1,1,1,R()*6),{ns:1})}
 for(let i=0;i<26;i++)K.bola((R()-.5)*56,.2,-13+R()*34,.3+R()*.6,'#b98a5c',{});
 K.LZ.push([5.6,1,15.6,5,.5]);
 G.add(K.bake(),K.sombra(.26,0x3a1608));
 const pata=(c,w,h,L)=>L.forEach(q=>box(q[0],0,q[1],w,h,w,c));
 const ele=K.parte(()=>{const c='#8d8f9c';pata(c,.85,1.6,[[-1.2,-.7],[-1.2,.7],[1,-.7],[1,.7]]);K.bola(0,2.5,0,1.9,c,{j:.15,d:1},.82);K.bola(2,3,0,1.05,c,{j:.12,d:1});for(const s of[-1,1]){K.add(K.BX,'#7d7f8c',K.mat(1.6,3.1,s*1.15,.3,1.6,1.3,s*.5));box(2.8,2.1,s*.45,.7,.16,.16,'#fff6e0')}box(-.1,4,0,2,.2,2.1,'#c23a2c');K.inc=0;K.torre(-.1,4.1,0,2.6,'#f0e2c4');K.inc=.5});const tr=K.parte(()=>{for(let i=0;i<5;i++)box(.1*i,-.5-i*.42,0,.42-.04*i,.5,.42-.04*i,'#8d8f9c')});tr.position.set(2.95,2.8,0);ele.add(tr);G.add(ele);
 const jir=K.parte(()=>{const c='#f0c060';pata('#e0ae50',.26,2.4,[[-.7,-.35],[-.7,.35],[.7,-.35],[.7,.35]]);box(0,2.3,0,1.9,1,.95,c);for(let i=0;i<4;i++)for(let j=0;j<2;j++)if((i+j)&1){box(-.7+i*.47,2.35+j*.46,0,.47,.46,.98,'#9a5a28');box(-.7+i*.47,3.28,-.22+j*.44,.47,.05,.44,'#9a5a28')}}),cu=()=>K.parte(()=>{for(let i=0;i<6;i++)box(.12*i,i*.6,0,.42,.62,.42,i&1?'#9a5a28':'#f0c060');box(1.05,3.5,0,1.1,.5,.5,'#f0c060');for(const s of[-.14,.14])box(.7,4,s,.1,.4,.1,'#6b3f1f')});
 const JI=[[7.6,-12.4,2.6],[-11,-7.6,.4],[18,-2,2],[-19,6,.6]].map((q,i)=>{const g=new THREE.Group(),b=i?jir.clone():jir,n=cu();n.position.set(.85,3,0);g.add(b,n);g.position.set(q[0],0,q[1]);g.rotation.y=q[2];G.add(g);return n});
 const CB=[0,1,2,3,4].map(()=>{const m=K.parte(()=>{pata('#2b2523',.2,.9,[[-.55,-.22],[-.55,.22],[.55,-.22],[.55,.22]]);for(let i=0;i<7;i++)box(-.75+i*.24,.85,0,.24,.75,.62,i&1?'#2b2523':'#fbf7ee');for(let i=0;i<3;i++)box(.9+i*.12,1.4+i*.3,0,.34,.34,.32,i&1?'#fbf7ee':'#2b2523');box(1.35,2.1,0,.6,.34,.34,'#fbf7ee');box(1.68,2.08,0,.16,.3,.32,'#2b2523')});G.add(m);return m});
 const HI=[0,1].map(i=>{const m=K.parte(()=>{K.bola(0,0,0,1.1,'#8a6f7c',{j:.12,d:1},.6);box(1.05,.05,0,.9,.55,.85,'#a08390');for(const s of[-.25,.25])box(1.1,.6,s,.18,.2,.16,'#6d5561')});m.position.set(8.8+i*1.9,.2,.2+i*1.6);m.rotation.y=i*2.4;G.add(m);return m});
 const CO=[0,1].map(i=>{const m=K.parte(()=>{box(0,0,0,2.6,.35,.7,'#5d7a3a');for(let k=0;k<5;k++)box(-1+k*.5,.35,0,.2,.2,.3,'#48602c');box(1.8,.02,0,1.3,.26,.5,'#6b8a44');for(const s of[-.16,.16])box(1.3,.35,s,.16,.18,.14,'#ffd23f',0,{e:1})});G.add(m);return m});
 const LE=[[-9.8,2.4,-3.2,.4],[-7.9,1.4,-2,-.6]].map(q=>{const m=K.parte(()=>{box(0,0,0,1.7,.6,.75,'#dca24a');K.bola(1,.6,0,.72,'#a5562a',{j:.25,d:1});box(1.35,.5,0,.5,.5,.5,'#e6b05a')});m.position.set(q[0],q[1],q[2]);m.rotation.y=q[3];G.add(m);return m});
 const SU=[[-3.4,12.8],[-5.4,13.6],[3.2,17.8],[-12,12.6],[12.6,-5.6]].map(q=>{const m=K.parte(()=>{box(0,0,0,.42,1.3,.36,'#c99a62');box(.08,1.2,0,.46,.42,.4,'#d8ac74');for(const s of[-.12,.12])box(.3,1.42,s,.06,.12,.1,'#2b1d14')});m.position.set(q[0],0,q[1]);G.add(m);return m});
 const BU=[0,1,2,3].map(()=>{const g=new THREE.Shape();[[0,.3],[2.2,.7],[2.4,.2],[.3,-.4],[.2,-1],[-.2,-1],[-.3,-.4],[-2.4,.2],[-2.2,.7]].forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));const m=new THREE.Mesh(new THREE.ShapeGeometry(g),new THREE.MeshBasicMaterial({color:0x3a1608,transparent:true,opacity:.28,depthWrite:false,side:2}));m.rotation.x=-PI/2;m.position.y=.16;G.add(m);return m});
 const re=humo(G,14,0xf0c890),fu=humo(G,10,0xff9a3a);
 return{G,fondo:0xe0a45c,tick(t){ele.position.set(-6.4+sin(t*.22)*2.2,abs(sin(t*1.6))*.08,-12.2);ele.rotation.y=cos(t*.22)>0?0:PI;ele.rotation.y+=sin(t*.8)*.05;tr.rotation.z=sin(t*1.1)*.4;JI.forEach((n,i)=>{n.rotation.z=sin(t*.6+i*1.7)*.16-.06;n.rotation.x=sin(t*.4+i)*.1});
  CB.forEach((m,i)=>{const x=mod(t*1.5-i*2.6,70)-35;m.position.set(x,abs(sin(t*5+i))*.18,10.6+sin(x*.3)*.7);m.rotation.z=sin(t*5+i)*.04});HI.forEach((m,i)=>m.position.y=.05+sin(t*.8+i*2)*.28);CO.forEach((m,i)=>{const x=mod(t*(.5+i*.25)+i*26,60)-30;m.position.set(i?-x:x,.1+sin(t*1.4+i)*.06,ri(i?-x:x)+(i?-1:1));m.rotation.y=(i?PI:0)+sin(t*1.2+i)*.12});LE.forEach((m,i)=>m.scale.y=1+sin(t*1.5+i)*.04);
  SU.forEach((m,i)=>{const u=mod(t*.3+i*.37,1);m.position.y=u<.55?-.2+sin(min(1,u*9)*PI/2)*.2:-1.7;m.rotation.y=sin(t*1.4+i*2)*1.4});BU.forEach((m,i)=>{const a=t*.35+i*1.57;m.position.x=cos(a)*(6+i)+2;m.position.z=sin(a)*(7+i)+2;m.rotation.z=-a+PI});
  re.forEach((s,i)=>{const u=mod(t*.5+i/14,1),X=11.4+sin(t*.17)*3,Z=6+cos(t*.21)*2;s.position.set(X+cos(t*5+i*1.4)*(.3+u*1.5),u*6,Z+sin(t*5+i*1.4)*(.3+u*1.5));const z=.8+u*2;s.scale.set(z,z,1);s.material.opacity=.3*(1-u)});
  fu.forEach((s,i)=>{const u=mod(t*1.2+i/10,1);s.position.set(5.6+sin(t*5+i)*.2,.4+u*1.9,15.8);const z=1.1*(1-u*.7);s.scale.set(z,z*1.2,1);s.material.color.set(u<.4?0xffe08a:0xff7a22);s.material.opacity=.9*(1-u)})}}};

const S=ESC.sabana(),G=new THREE.Group();S.G.position.set(0,0,-9.2+(S.dz||0));S.G.scale.setScalar(.83);G.add(S.G);
const cs=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:0x3a1608,transparent:true,opacity:.27,depthFunc:THREE.LessDepth,side:2,fog:false}));cs.position.y=.2;cs.renderOrder=-3;cs.frustumCulled=false;G.add(cs);
let t=4;S.tick(t);const Q=matchMedia('(prefers-reduced-motion:reduce)').matches;return{G,cs,tick(d){if(!Q)S.tick(t+=d)}}};
