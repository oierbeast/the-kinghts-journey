/* La gran ciudad: fondo 3D (se carga aparte, lo usa ciudad.js) */
window.CIUFONDO=(()=>{'use strict';
const {sin,cos,PI,abs,floor,min,max}=Math,TAU=PI*2,mod=(a,b)=>((a%b)+b)%b,ESC={};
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

ESC.ciudad=()=>{const K=Kit(17,[1.06,1,.92]),G=new THREE.Group(),{R,box,cil}=K;K.inc=.5;
 K.suelo(-60,60,-46,40,26,()=>['#6b7080','#666b7b','#70768a'][floor(R()*3)]);
 // avenida de tablero en cruz y calles
 K.damero(0,-2,3,44,1.5,.1,'#e8dcc4','#cdb899');K.damero(0,11.5,60,2,1.5,.12,'#e8dcc4','#cdb899');
 for(const z of[-12.6,-9.8])for(let i=-20;i<20;i++)K.losa(i*3,z+1.4,1.4,.14,.1,'#f0ead8',{ns:1});
 const LAD=['#b5654a','#c98a5e','#8f5a4c','#d9b98a','#7c8ba3','#a9b4c4','#c26a55'],
 edif=(x,z,w,d,h,c,t)=>{box(x,0,z,w+1,.22,d+1,'#a9a59d',0,{ns:1});box(x,0,z,w,h,d,c);box(x,h,z,w+.3,.35,d+.3,'#e2d9c8');box(x,h+.3,z,w-.4,.1,d-.4,'#8d8a88',0,{ns:1});
  const n=floor(h/1.5),V=(px,y,pz,sx,sz)=>box(px,y,pz,sx,.75,sz,R()<.55?'#ffd98a':'#4a5a78',0,{ns:1,e:R()<.55?1:0});
  for(let f=0;f<n;f++){const y=.8+f*1.5;for(let i=0;i<floor(w/1.2);i++)V(x-w/2+.8+i*1.2,y,z+d/2+.02,.62,.1);for(let i=0;i<floor(d/1.2);i++){V(x+w/2+.02,y,z-d/2+.8+i*1.2,.1,.62);V(x-w/2-.02,y,z-d/2+.8+i*1.2,.1,.62)}}
  if(t==='agua'){for(const a of[-.5,.5])for(const b of[-.5,.5])box(x+a-w*.18,h+.3,z+b,.14,1.1,.14,'#5a4334');cil(x-w*.18,h+1.4,z,.95,.95,1.5,9,'#8a6243');cil(x-w*.18,h+2.9,z,.05,1.1,.7,9,'#6b4a35')}
  if(t==='aire')for(let i=0;i<3;i++)box(x-1+i*1.1,h+.3,z+.5-i*.6,.8,.6,.8,'#c8ced8');
  if(t==='heli'){cil(x,h+.35,z,1.7,1.7,.12,16,'#4b5163');K.damero(x,z,4,4,.5,h+.52,'#fff','#2b2f3d')}
  if(t==='valla'){box(x,h+.3,z-d/2+.4,.16,2.2,.16,'#555');box(x,h+1,z-d/2+.4,w*.85,2.1,.2,'#fff3d8');K.caballo(x,h+.9,z-d/2+.62,1.9,'#d9482f',0,{ns:1})}};
 [[-9.6,-18.2,4.4,4,9,0,'agua'],[-4.6,-18.6,3.6,3.6,13,4,'heli'],[8.8,-18.2,4.2,4,8,6,'valla'],[-12,-5.6,4,4.4,7,3,'aire'],[-12.2,.6,4,4.6,10,1,'agua'],[12,-5.8,4,4.2,11,5,'heli'],[12.4,.4,4,5,6,2,'valla'],[-12,6.8,4,4.2,6,6,'valla'],[12.2,6.6,4.2,4,8,0,'aire'],
  [-19,-17,6,5,15,4,'aire'],[-26,-18,5,5,10,2,'agua'],[19,-17,6,5,12,3,'agua'],[27,-18,6,6,17,5,'heli'],[-19,-5,5,5,13,5,'heli'],[-19,3,5,6,7,0,'valla'],[-27,-3,6,8,11,1,'aire'],[19.5,-5,5,5,8,1,'agua'],[20,3.5,6,6,14,4,'aire'],[28,-1,6,9,9,6,'valla'],[-20,17,6,5,8,3,'agua'],[-28,18,6,6,13,4,'heli'],[20,17.5,6,5,10,2,'aire'],[29,18,6,6,7,0,'agua'],[-34,-8,6,8,16,5,'aire'],[36,-7,6,7,13,1,'heli'],[-37,6,6,8,9,6,'agua'],[37,8,7,8,15,4,'aire']]
 .forEach(q=>edif(q[0],q[1],q[2],q[3],q[4],LAD[q[5]],q[6]));
 // rascacielos con forma de pieza
 K.torre(4.2,0,-19,14,'#d8c9a8');K.rey(0,0,-24,17,'#c7a86c','#ffd24a');K.alfil(-15,0,-24,15,'#8c98ad');K.torre(24,0,-26,17,'#9aa3b5');
 // dónut
 const don=K.parte(()=>{K.add(new THREE.TorusGeometry(1.25,.62,7,14),'#d79a55',K.mat(0,0,0,1,1,1,0,PI/2));K.add(new THREE.TorusGeometry(1.25,.56,6,14),'#ff7fae',K.mat(0,.24,0,1,1,1,0,PI/2));for(let i=0;i<16;i++){const a=i/16*TAU;box(cos(a)*1.25,.72,sin(a)*1.25,.12,.1,.34,['#fff','#6fd3ff','#ffe066','#8dff9a'][i%4],a)}});don.position.set(-12,8.1,-5.6);G.add(don);
 // parque con mesas y estatua
 K.plano([[-10,14],[-2.6,14],[-2.6,22],[-10,22]],.13,'#7fae55');K.plano([[2.6,14],[10,14],[10,22],[2.6,22]],.13,'#a8a396');
 const arb=(x,z,s)=>{cil(x,0,z,.14*s,.2*s,1.1*s,5,'#6b4a35');K.bola(x,1.9*s,z,1.15*s,()=>['#5f9e45','#6fb04f','#548f3f'][floor(R()*3)],{j:.4})};
 arb(-9,15.2,1);arb(-3.6,15,1.1);arb(-9,19.6,1.1);arb(-3.4,19.8,.9);
 for(const[x,z]of[[-7.4,15.6],[-5.2,17.2],[-7.4,18.6]]){cil(x,.1,z,.16,.2,.6,6,'#555');K.damero(x,z,4,4,.28,.76,'#f6efe0','#3b3230');box(x-1,.1,z,.4,.4,.8,'#8a6243');box(x+1,.1,z,.4,.4,.8,'#8a6243')}
 cil(6.2,.1,17,2,2.3,.5,12,'#d8cfbd');cil(6.2,.6,17,1.2,1.4,1.1,8,'#c4b8a2');K.inc=1;K.caballo(6.2,2,17.6,4.6,'#ffcb3d',0);K.inc=.5;K.LZ.push([6.2,5,18,6,.25]);
 // puesto de perritos
 box(4.2,.4,13.4,1.5,.8,.9,'#e9e2d2');for(const a of[-.5,.5])cil(3.6+a,.1,15,.22,.22,.12,8,'#333');cil(3.6,1.2,14.6,.05,.05,1.3,4,'#777');for(let i=0;i<8;i++){const a=i/8*TAU,b=(i+1)/8*TAU,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,.6,0,cos(b)*1.2,0,sin(b)*1.2,cos(a)*1.2,0,sin(a)*1.2],3));K.add(g,i%2?'#e23c32':'#fff6e6',K.mat(3.6,2.3,14.6))}
 // metro elevado
 for(let i=-10;i<=10;i++){box(i*5.5,0,-14.6,.5,4.2,.5,'#5d6472');box(i*5.5,4,-14.6,.7,.3,2.4,'#5d6472')}box(0,4.3,-14.6,120,.3,2.2,'#79808f');for(const a of[-.6,.6])box(0,4.6,-14.6+a,120,.12,.12,'#c9ced8');
 for(const[x,z]of[[-2.7,-8.4],[2.7,-13.6],[-2.7,10],[2.7,13.2]]){box(x,0,z,.16,2.6,.16,'#333');box(x,2.3,z,.4,1,.4,'#222')}
 G.add(K.bake(),K.sombra(.3));
 const tren=K.parte(()=>{for(let i=0;i<4;i++){box(i*5.2,0,0,5,1.7,1.8,'#dfe5ee');box(i*5.2,1.7,0,4.6,.16,1.5,'#b9c3d2');box(i*5.2,.8,.92,4.4,.6,.06,'#ffe9a8',0,{e:1});box(i*5.2,.25,.93,5,.25,.06,'#e2562f')}});tren.position.set(0,4.7,-14.6);G.add(tren);
 const taxi=()=>K.parte(()=>{box(0,.18,0,2.3,.55,1.15,'#ffc62e');box(-.1,.7,0,1.2,.5,1,'#ffd75c');box(-.1,.74,0,1.24,.34,.9,'#3c4a63');for(let i=0;i<8;i++)for(const s of[-1,1])box(-1+i*.28,.42,s*.58,.28,.16,.03,i%2?'#222':'#fff');box(-.1,1.2,0,.5,.16,.26,'#fff',0,{e:1});box(1.16,.36,.35,.05,.16,.24,'#fff7c8',0,{e:1});box(1.16,.36,-.35,.05,.16,.24,'#fff7c8',0,{e:1});for(const x of[-.7,.7])for(const s of[-1,1])box(x,0,s*.55,.44,.4,.16,'#222')});
 const TX=[];for(let i=0;i<7;i++){const t=taxi(),d=i%2?1:-1;t.rotation.y=d>0?0:PI;G.add(t);TX.push([t,d,i*13,i%2?-9.6:-12.6,3.4+R()*2])}
 const bus=K.parte(()=>{box(0,.2,0,4.4,1.7,1.5,'#d8432f');box(0,1.9,0,4.2,.1,1.3,'#f1e6d6');box(0,1,0,4.1,.55,1.54,'#4a5a78');});G.add(bus);
 // dirigible con cabeza de caballo
 const zep=K.parte(()=>{K.add(new THREE.IcosahedronGeometry(1,2),(x)=>floor(mod(x*1.3,2))?'#f3ead9':'#d9c9ae',K.mat(0,0,0,4.4,1.7,1.7));K.inc=1.1;K.caballo(4.3,0,1.2,3.4,'#9a6236',0);K.inc=.5;box(-.2,-2.5,0,1.8,.7,.9,'#6b4a35');for(const a of[0,PI/2])K.add(K.BX,'#c0533a',K.mat(-3.9,0,0,1.5,2.6,.14,0,a))});G.add(zep);const zs=new THREE.Mesh(new THREE.CircleGeometry(1,20),new THREE.MeshBasicMaterial({color:0x0a0c18,transparent:true,opacity:.22,depthWrite:false}));zs.rotation.x=-PI/2;zs.scale.set(4.4,1.7,1);zs.position.y=.2;G.add(zs);
 const pal=[];for(let i=0;i<9;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.55,.22),new THREE.MeshBasicMaterial({color:i%3?0xf2f2f2:0xc7ccd6,side:2}));p.rotation.x=-PI/2;G.add(p);pal.push(p)}
 const sem=[0,1,2,3].map(i=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.24,6,5),new THREE.MeshBasicMaterial());m.position.set([-2.7,2.7,-2.7,2.7][i],3.5,[-8.4,-13.6,10,13.2][i]);G.add(m);return m});
 const VA=[[-3.6,-11],[4.4,-9.6],[-9,12.8],[8.6,13]],hu=humo(G,16,0xffffff);
 return{G,fondo:0x9fb3c8,dz:1.6,tick(t){tren.position.x=mod(t*9,150)-85;TX.forEach(q=>{q[0].position.set(q[1]*(mod(t*q[4]+q[2],90)-45),.1,q[3])});bus.position.set(45-mod(t*3,90),.1,11.5);don.rotation.y=t*.5;const x=mod(t*1.5+30,80)-40;zep.position.set(x,13+sin(t*.8)*.4,-7+sin(t*.13)*3);zep.rotation.y=sin(t*.2)*.08;zs.position.x=x+6;zs.position.z=zep.position.z-7;
  pal.forEach((p,i)=>{const a=t*.7+i*.35;p.position.set(cos(a)*(5+i*.3)+4,10+sin(t+i),sin(a)*(4+i*.25)+8);p.rotation.z=-a;p.scale.y=.5+abs(sin(t*9+i))*1.4});sem.forEach((s,i)=>s.material.color.set(['#33e06a','#ffcf33','#ff4433'][floor(mod(t/2.6+i%2*1.5,3))]));
  hu.forEach((s,i)=>{const v=VA[i%4],u=mod(t*.33+i/4*.97+i*.05,1);s.position.set(v[0]+sin(u*4+i)*.5+u,u*6,v[1]);const z=1+u*3.4;s.scale.set(z,z,1);s.material.opacity=.5*sin(u*PI)})}}};

return ESC.ciudad})();
