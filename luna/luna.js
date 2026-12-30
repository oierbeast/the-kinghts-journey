/* Los pulpos de la luna: nivel escondido del Espacio. Se carga al tocar el pulpo del mapa. LUNA({raiz,ac,out,snd,mus,piel,nueva,gana,sale}) */
window.LUNA=function(o){
'use strict';const R_=o.raiz,PX_=!!o.piel.k;R_.innerHTML='<canvas class="L-c"></canvas><button class="L-atr" aria-label="Volver al mapa">‹</button><button class="L-ret">Reintentar</button><div class="L-neg"></div><div class="L-iris"></div><div class="L-sal">saltar</div><div class="L-pre"><small></small><b>Caballo alien</b><button class="L-seg">Continuar</button></div>';const $=q=>R_.querySelector(q.replace('#','.L-'));R_.querySelector('.L-pre small').textContent=o.nueva?'Skin nueva':'Otra vez a la nave';
// Piezas sacadas tal cual del juego: columnas de marmol y fondo 3D del Espacio (nivel 21)
const scene=new THREE.Scene(),MRM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,TPAL={};
function marble(x,seed,light){
 let s=seed*9301+49297;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<260;i++){x.fillStyle=r()<.5?'#ffffff0d':'#0000000f';x.beginPath();x.arc(r()*128,r()*128,r()*4,0,7);x.fill()}
 for(let v=0;v<6;v++){
  let px=r()*128,py=-10;x.beginPath();x.moveTo(px,py);
  while(py<138){const nx=px+(r()-.4)*34,ny=py+10+r()*20;x.quadraticCurveTo(px+(r()-.5)*22,(py+ny)/2,nx,ny);px=nx;py=ny}
  x.strokeStyle=light?(v<2?'#7a6a5270':'#9a8c7440'):(v<2?'#d8d8e055':'#c9a24b35');x.lineWidth=v<2?1.8:.8;x.stroke();
 }
}
const stone=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#ddd';x.fillRect(0,0,128,128);marble(x,99,true);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,24);return t})();
function face(dark,red,num,seed,cr,th,trap,bl,na){
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 x.fillStyle=red?(dark?'#8a0f16':'#c3202a'):TPAL[th]?TPAL[th][dark?1:0]:th==='p'?'#ffb8d4':th==='c'?'#ffd84d':(dark?'#0d0d0d':'#f3ecdd');x.fillRect(0,0,128,128);
 marble(x,seed,!dark&&!red);
 x.strokeStyle='#c9a24baa';x.lineWidth=3;x.strokeRect(2,2,124,124);
 if(num){const a=na===undefined?1:na,t=document.createElement('canvas');t.width=t.height=128;const tx=t.getContext('2d');tx.fillStyle=red||dark?'#fff':'#000';tx.font="700 "+(num>99?50:num>9?60:70)+"px 'Cinzel','Cormorant Garamond',Georgia,serif";tx.textAlign='center';tx.textBaseline='middle';tx.fillText(num,64,68);
  let src=t;if(a<.98){const w=Math.max(12,Math.round(128*(.18+.82*a))),s2=document.createElement('canvas');s2.width=s2.height=w;s2.getContext('2d').drawImage(t,0,0,w,w);src=s2}
  x.save();x.globalAlpha=Math.min(1,a*1.25);x.imageSmoothingEnabled=true;x.drawImage(src,0,0,128,128);x.restore()}
 if(cr)(typeof th==='string'&&th[0]==='+'?grietas:drawCracks)(x,seed,cr);
 if(trap)drawTrap(x,trap===2);
 if(bl){const sm=document.createElement('canvas');sm.width=sm.height=18;const sx=sm.getContext('2d');sx.drawImage(c,0,0,18,18);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.clearRect(0,0,128,128);x.drawImage(sm,0,0,128,128)}
 return new THREE.CanvasTexture(c);
}
function kit3(seed,amb,sun){
 let sd=seed;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,T=THREE,L=new T.Vector3(-4,8,5).normalize(),c0=new T.Color(),nv=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),e1=new T.Vector3(),e2=new T.Vector3(),Q=new T.Quaternion(),E=new T.Euler(),PI2=Math.PI*2,HP=Math.PI/2;
 let P=[],C=[],N=[],S=[];const shp=[],LZ=[];
 const mat=(x,y,z,sx,sy,sz,ry,rx,rz)=>new T.Matrix4().compose(new T.Vector3(x,y,z),Q.setFromEuler(E.set(rx||0,ry||0,rz||0)),new T.Vector3(sx,sy===undefined?sx:sy,sz===undefined?sx:sz)),mul=(m,n)=>new T.Matrix4().multiplyMatrices(m,n),vp=(m,x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(m);
 // o.e = brilla sola; o.ns = sin sombra; o.ds = doble cara
 function add(g,color,m,o){o=o||{};const q=g.index?g.toNonIndexed():g,p=q.attributes.position,v=o.v===undefined?.1:o.v;
  for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2);if(m){a.applyMatrix4(m);b.applyMatrix4(m);c.applyMatrix4(m)}
   nv.crossVectors(e1.subVectors(b,a),e2.subVectors(c,a)).normalize();if(o.ds&&nv.y<-.01)nv.negate();const k=(1-v/2+R()*v)*(o.k||1);
   c0.set(typeof color==='function'?color((a.x+b.x+c.x)/3,(a.y+b.y+c.y)/3,(a.z+b.z+c.z)/3,nv):color);
   (o.ds?[a,b,c,a,c,b]:[a,b,c]).forEach(w=>{P.push(w.x,w.y,w.z);C.push(c0.r*k,c0.g*k,c0.b*k);N.push(nv.x,nv.y,nv.z);S.push(o.e||0)});
   if(!o.ns&&!o.e)[a,b,c].forEach(w=>{const h=Math.max(0,w.y);shp.push(w.x+h*.5,.09,w.z-h*.62)})}}
 const bake=()=>{const n=P.length/3,D=new Float32Array(n*3);
  for(let i=0;i<n;i++){const j=i*3,nx=N[j],ny=N[j+1],nz=N[j+2],l=Math.max(0,nx*L.x+ny*L.y+nz*L.z),w=[0,1,2].map(k=>amb[k]+sun[k]*l);
   for(const q of LZ){const dx=q[0]-P[j],dy=q[1]-P[j+1],dz=q[2]-P[j+2];if(Math.abs(dx)>q[3]||Math.abs(dz)>q[3])continue;const d=Math.hypot(dx,dy,dz);if(d>q[3])continue;const f=1-d/q[3],s=q[4]*f*f*(.4+.6*Math.max(0,(dx*nx+dy*ny+dz*nz)/(d||1)));for(let k=0;k<3;k++)w[k]+=s*q[5][k]}
   const e=S[i];for(let k=0;k<3;k++)D[j+k]=Math.min(1,C[j+k]*(e||w[k]))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.BufferAttribute(D,3));P=[];C=[];N=[];S=[];return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true}))};
 // pieza suelta (para animarla): se hornea aparte y no deja sombra fija
 const part=f=>{const s=[P,C,N,S,shp.length];P=[];C=[];N=[];S=[];f();const m=bake();[P,C,N,S]=s;shp.length=s[4];return m};
 const jit=(g,k)=>{const p=g.attributes.position,H={};for(let i=0;i<p.count;i++){const h=p.getX(i).toFixed(2)+p.getY(i).toFixed(2)+p.getZ(i).toFixed(2),j=H[h]||(H[h]=[(R()-.5)*k,(R()-.5)*k,(R()-.5)*k]);p.setXYZ(i,p.getX(i)+j[0],p.getY(i)+j[1],p.getZ(i)+j[2])}return g};
 const BX=new T.BoxGeometry(1,1,1),CY=(r0,r1,h,n)=>new T.CylinderGeometry(r0,r1,h,n),CN=(r,h,n)=>new T.ConeGeometry(r,h,n),SP=(r,n)=>new T.IcosahedronGeometry(r,n||0),LT=(p,n)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n||9),NS={ns:1};
 const tri=l=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(l,3));return g};
 const luz=(x,y,z,rad,k,cc)=>LZ.push([x,y,z,rad,k,cc]);
 // piezas de ajedrez: peón, torre, alfil, dama, rey y caballo
 const BS=[[0,0],[1,0],[1,.28],[.86,.36],[.9,.5],[.62,.72]],GL='#f2b733',hs=new T.Shape();[[-.85,0],[.8,0],[.78,.3],[.55,.55],[.62,1.15],[.84,1.6],[.72,2.3],[.36,2.72],[.2,3.16],[.02,2.72],[-.34,2.5],[-1.12,1.86],[-1.05,1.5],[-.7,1.42],[-.2,1.66],[-.18,1.36],[-.55,.92],[-.55,.5],[-.78,.3]].forEach((p,i)=>hs[i?'lineTo':'moveTo'](p[0],p[1]));
 const HG=new T.ExtrudeGeometry(hs,{depth:.62,bevelEnabled:true,bevelThickness:.2,bevelSize:.1,bevelSegments:1}).translate(0,0,-.31);
 const pza=(t,m,cc,o)=>{const q=[0,cc][1],k=(g,c,n,w)=>add(g,c,n?mul(m,n):m,Object.assign({v:.1},o,w));
  if(t==='p'){k(LT(BS.concat([[.42,1.1],[.32,1.65],[.58,1.75],[.58,1.86],[.3,1.95]]),9),q);k(SP(.52,1),q,mat(0,2.32,0,1))}
  if(t==='t'){k(LT(BS.concat([[.56,1],[.5,2.1],[.76,2.35],[.8,2.45],[.8,2.75],[0,2.75]]),10),q);for(let i=0;i<6;i++){const w=i/6*PI2;k(BX,q,mat(Math.sin(w)*.66,2.92,Math.cos(w)*.66,.42,.36,.24,w))}}
  if(t==='a'){k(LT(BS.concat([[.4,1.2],[.32,2.05],[.6,2.18],[.6,2.3],[.34,2.42],[.5,2.75],[.48,3.05],[.26,3.45],[0,3.7]]),9),q);k(SP(.14,1),GL,mat(0,3.78,0,1))}
  if(t==='d'){k(LT(BS.concat([[.44,1.3],[.36,2.3],[.68,2.45],[.68,2.58],[.4,2.7],[.62,3.35],[0,3.4]]),9),q);for(let i=0;i<8;i++){const w=i/8*PI2;k(CN(.14,.36,4),GL,mat(Math.sin(w)*.56,3.5,Math.cos(w)*.56,1))}k(SP(.24,1),GL,mat(0,3.62,0,1))}
  if(t==='r'){k(LT(BS.concat([[.48,1.4],[.38,2.5],[.72,2.65],[.72,2.8],[.42,2.92],[.66,3.6],[.4,3.8],[0,3.88]]),9),q);k(CY(.52,.48,.14,9),GL,mat(0,3,0,1));k(BX,GL,mat(0,4.2,0,.17,.76,.17));k(BX,GL,mat(0,4.25,0,.52,.17,.17))}
  if(t==='c'){k(LT([[0,0],[1,0],[1,.28],[.9,.36],[.95,.55],[.74,.8],[.74,1.02],[0,1.02]],10),q);k(HG,q,mat(0,1,0,1));[-1,1].forEach(s=>k(SP(.1),GL,mat(-.02,3.14,s*.5,1),{e:1.1}))}};
 const pts=(n,s,cc,TF)=>{const g=new T.BufferGeometry(),p=new Float32Array(n*3);g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.Points(g,new T.PointsMaterial({map:TF,color:cc,size:s,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));m.frustumCulled=false;m.renderOrder=3;return{p,g,m}};
 const glow=()=>{const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d'),l=x.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,'rgba(255,255,255,1)');l.addColorStop(.25,'rgba(255,255,255,.42)');l.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=l;x.fillRect(0,0,64,64);return new T.CanvasTexture(k)};
 const shm=(cc,op)=>new T.MeshBasicMaterial({color:cc,transparent:true,opacity:op,depthWrite:false,stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc,stencilZPass:T.ReplaceStencilOp,side:T.DoubleSide,fog:false});
 // sombras fijas (solo donde hay suelo) y hueco para la de las columnas
 const shade=(G,ok,cc,op,y)=>{const k=[];for(let i=0;i<shp.length;i+=9){let g=1;for(let j=0;j<9;j+=3)if(!ok(shp[i+j],shp[i+j+2]))g=0;if(g)for(let j=0;j<9;j++)k.push(shp[i+j])}const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(k,3));const s=new T.Mesh(sg,shm(cc,op));s.renderOrder=-4;s.position.y=.05;G.add(s);const cs=new T.Mesh(new T.BufferGeometry(),shm(cc,op));cs.renderOrder=-4;cs.position.y=y;cs.frustumCulled=false;G.add(cs);return cs};
 return{R,T,PI2,HP,mat,mul,vp,add,bake,part,jit,BX,CY,CN,SP,LT,NS,tri,luz,pza,pts,glow,shade,GL}
}
function spaceBuild(){
 const K=kit3(91,[.5,.48,.66],[.56,.52,.46]),{R,T,PI2,HP,mat,mul,vp,add,bake,part,jit,BX,CY,CN,SP,LT,NS,tri,luz,pza,pts,glow,shade,GL}=K,CI=[.25,.95,1.25],OR=[1.3,.8,.3],WH='#f1ead9',BL='#3d3850',HI=['#8fe4ff','#6fd0f7','#a9ecff'];
 // --- islote principal: roca lunar con cráteres
 const IW=(w,r)=>r*(1+.07*Math.sin(3*w+.8)+.05*Math.sin(5*w+2)+.03*Math.sin(9*w)),IP=(w,r)=>[2+Math.cos(w)*IW(w,r)*1.08,-1.5+Math.sin(w)*IW(w,r)],inI=(x,z)=>{const dx=(x-2)/1.08,dz=z+1.5;return Math.hypot(dx,dz)<IW(Math.atan2(dz,dx),15.6)};
 const roca=(cx,cy,cz,f,n,rs,top)=>{for(let k=0;k<rs.length-1;k++)for(let i=0;i<n;i++){const p=(j,q)=>{const w=j/n*PI2,s=f(w,rs[q][0]),z=q>1?Math.sin(j*5.3+q*3)*.09*rs[q][0]:0;return[cx+s[0]+z,cy+rs[q][1]+z*.8,cz+s[1]-z]},A=p(i,k),B=p((i+1)%n,k),D=p(i,k+1),F=p((i+1)%n,k+1),cc=k<top?['#9d95c0','#8f87b4','#a69ec8'][(i+k)%3]:['#6d6494','#5b5382','#7a71a2'][(i*2+k)%3],o={ds:1,ns:1,v:.12};add(tri([...A,...B,...D]),cc,null,o);add(tri([...B,...F,...D]),cc,null,o)}};
 roca(0,0,0,IP,34,[[15,.02],[15.6,-.1],[16,-1.1],[13,-4.6],[8.4,-8.2],[3,-11.6],[.1,-13]],1);
 {const g=2.3,J=(i,j)=>{const h=Math.sin(i*12.9+j*78.2)*43758.5,q=Math.sin(i*39.3+j*11.1)*24634.6;let x=(i+(h-Math.floor(h)-.5)*.6+(j&1)*.5)*g,z=(j+(q-Math.floor(q)-.5)*.6)*g*.9;const w=Math.atan2(z,x),d=Math.hypot(x,z),m=IW(w,15.1);if(d>m){x*=m/d;z*=m/d}return[2+x*1.08,Math.abs(h*7%1)*.14*(d<m?1:0)+.02,-1.5+z]},in2=(i,j)=>Math.hypot((i+(j&1)*.5)*g,j*g*.9)<19.5;
  for(let i=-10;i<10;i++)for(let j=-10;j<10;j++){const o=j&1,A=J(i,j),B=J(i+1,j),D=J(i+(o?1:0),j+1),F=J(i+(o?0:-1),j+1);if(!in2(i,j))continue;[[A,B,D],[A,D,F]].forEach(q=>add(tri(q.flat()),['#8f87b4','#9890be','#a39bc8','#877fac'][R()*4|0],null,{ds:1,ns:1,v:.08}))}}
 [[-9.6,-9,1.7],[12.6,-6.4,1.5],[-8.2,8.6,1.4],[10.4,6.8,1.7],[4.6,-14,1.6],[-3.4,-13.6,1],[14.8,1,1],[-12,-.6,1.1],[3.6,11,1.1],[-4,11.6,.8]].forEach(([x,z,r])=>{add(CY(r*.72,r*.72,.05,10),'#6a618f',mat(x,.05,z,1),NS);for(let i=0;i<10;i++){const w=i/10*PI2;add(jit(new T.BoxGeometry(r*.72,.5,r*.42),.12),i%2?'#aaa2cc':'#968ebb',mat(x+Math.cos(w)*r*.92,.08,z+Math.sin(w)*r*.92,1,1,1,-w+HP),{ns:1})}});
 // plaza: losa de ajedrez con aro dorado y ladrillos de luz
 {const n=32,q=(r0,r1,y0,y1,cc,o)=>{for(let i=0;i<n;i++){const A=i/n*PI2,B=(i+1)/n*PI2,p=(w,r,y)=>[Math.cos(w)*r*1.04,y,Math.sin(w)*r];add(tri([...p(A,r0,y0),...p(B,r0,y0),...p(A,r1,y1),...p(B,r0,y0),...p(B,r1,y1),...p(A,r1,y1)]),typeof cc==='function'?cc(i):cc,null,Object.assign({ds:1,ns:1,v:.05},o))}};
  q(0,3.4,.62,.62,i=>(i>>1)%2?'#e9e4f2':'#b0a8cc');q(3.4,5.1,.62,.62,i=>(i>>1)%2?'#b0a8cc':'#e9e4f2');q(5.1,5.4,.62,.7,'#ffd76a');q(5.4,5.7,.7,.62,'#e6a92e');q(5.7,6.6,.6,.5,i=>HI[i%3],{e:.98});q(6.6,7.2,.5,.02,'#7d74a8')}
 for(let i=0;i<10;i++){const w=i/10*PI2;luz(Math.cos(w)*6.6,1.2,Math.sin(w)*6.3,4.4,.34,CI)}
 // --- puentes de luz
 const br=(x0,y0,z0,x1,y1,z1)=>{const d=Math.hypot(x1-x0,z1-z0),n=Math.round(d/.92),ry=-Math.atan2(z1-z0,x1-x0),sx=Math.sin(ry),sz=Math.cos(ry);for(let i=0;i<=n;i++){const u=i/n,y=y0+(y1-y0)*(u*u*(3-2*u))+Math.sin(u*Math.PI)*.7;for(let k=-1;k<2;k++)add(BX,HI[(i+k+3)%3],mat(x0+(x1-x0)*u+sx*k*.86,y,z0+(z1-z0)*u+sz*k*.86,.82,.2,.8,ry+(R()-.5)*.06),{ns:1,e:.96,v:.12})}};
 const ISL=[[-23,-1.5,-13,5.2],[23.5,-2.2,-10.5,5.4],[-20,-4,11.5,4.6],[22,-4,11.5,4.8],[1.5,-1,-30,6.4]];
 br(-13,-.1,-6,-19,-1.5,-10.6);br(17.4,-.1,-5,20.6,-2.2,-7.6);br(-12.6,-.1,4,-17.4,-4,8.6);br(17,-.1,3.6,19.6,-4,8.6);br(2,-.1,-16.4,1.6,-1,-25);
 ISL.forEach(([x,y,z,r],q)=>{const f=(w,s)=>[Math.cos(w)*s*(1+.1*Math.sin(3*w+q)),Math.sin(w)*s*(1+.08*Math.sin(4*w+q))];roca(x,y,z,f,14,[[.1,.05],[r*.96,.02],[r,-.6],[r*.8,-r*.7],[r*.42,-r*1.25],[.1,-r*1.5]],1)});
 const en=(i,x,z,s,ry,rx,rz)=>mat(ISL[i][0]+x,ISL[i][1]+.05,ISL[i][2]+z,s,s,s,ry||0,rx===undefined?-.24:rx,rz||0),NB={ns:1};
 pza('t',en(0,-.6,-.9,1.7),WH,NB);pza('p',en(0,2.4,1.2,.8),WH,NB);pza('p',en(0,-2.6,1.6,.72),WH,NB);
 pza('c',en(1,.2,-.3,1.65,.25,-.75),BL,NB);pza('p',en(1,-2.6,1,.76),BL,NB);pza('p',en(1,2.6,1.6,.7),BL,NB);
 // antena
 {const m=en(2,-.2,-.4,1.1,.5),k=(g,c,n,o)=>add(g,c,mul(m,n),Object.assign({ns:1},o));k(CY(.9,1.2,.7,8),'#7d74a8',mat(0,.35,0,1));k(CY(.16,.2,2.2,6),'#d6d0ea',mat(0,1.6,0,1));k(new T.ConeGeometry(1.9,.9,12,1,true),(x,y,z)=>'#f1eefc',mat(0,3.2,.5,1,1,1,0,-2.2),{ds:1});k(CY(.05,.05,1.5,5),'#ffcf5a',mat(0,3.7,1.2,1,1,1,0,.94));k(SP(.2,1),'#ff5a6a',mat(0,4.15,1.82,1),{e:1.1});k(BX,'#3f6fc0',mat(2.4,.8,1.2,1.7,.08,1.1,.3,.5));k(BX,'#3f6fc0',mat(-2.4,.8,1.4,1.7,.08,1.1,-.3,.5))}
 // cohete de ajedrez en su base
 {const m=en(3,0,-.5,1.12,.4),k=(g,c,n,o)=>add(g,c,mul(m,n),Object.assign({ns:1},o));k(CY(1.9,2.1,.3,12),'#7d74a8',mat(0,.15,0,1));k(LT([[0,.9],[.62,.9],[.95,1.9],[1,3.2],[.74,4.6],[.36,5.6]],10),WH,null===0?0:mat(0,0,0,1));k(LT([[.8,4.42],[.4,5.6],[0,6.3]],10),'#e0263c',mat(0,0,0,1));k(CY(1.04,1.02,.3,10),GL,mat(0,2.9,0,1));for(let i=0;i<3;i++){const w=i/3*PI2+.5;k(jit(new T.BoxGeometry(.2,1.9,1.2),.1),'#e0263c',mat(Math.sin(w)*1.3,1.15,Math.cos(w)*1.3,1,1,1,w,-.3))}k(SP(.42,1),'#6fe0ff',mat(0,3.7,.8,1,1,.5),{e:1.05});k(new T.TorusGeometry(.44,.09,5,12),GL,mat(0,3.7,.88,1))}
 // portal dorado con el rey
 {const m=en(4,0,-1.4,1,0,-.1);for(let i=0;i<22;i++){const w=i/22*PI2;add(jit(new T.BoxGeometry(1.35,.9,.9),.08),i%2?'#ffd257':'#f0b02c',mul(m,mat(Math.cos(w)*4.4,4.6+Math.sin(w)*4.4,0,1,1,1,0,0,w+HP)),{ns:1,k:1.12});if(i%2)add(new T.OctahedronGeometry(.3),'#7ff0ff',mul(m,mat(Math.cos(w)*4.4,4.6+Math.sin(w)*4.4,.62,1)),{ns:1,e:1.1})}add(new T.CircleGeometry(3.9,20),(x,y)=>['#ffe9a0','#ffd97a','#fff2c4'][Math.abs(Math.round(x+y*1.3))%3],mul(m,mat(0,4.6,-.1,1)),{ns:1,e:.95});pza('r',en(4,0,1.6,1.25),WH,NB);luz(ISL[4][0],4,ISL[4][2]+4,13,.8,OR)}
 // decorado del islote: piezas pequeñas, cristales, rocas, banderas
 pza('p',mat(-8.4,0,-4.6,.85,.85,.85,0,-.24),WH);pza('p',mat(11.4,0,-1.4,.85,.85,.85,0,-.24),BL);pza('a',mat(-7.6,0,-13.2,1,1,1,0,-.24),WH);pza('d',mat(10.2,0,-12,1,1,1,0,-.24),BL);
 const cry=(x,z,s,cc,lc)=>{for(let i=0;i<5;i++){const w=i/5*PI2+R(),h=(i?1.1+R()*.7:2.3)*s;add(CN(.3*s,h,5),cc[i%2],mat(x+Math.cos(w)*(i?.42*s:0),h/2,z+Math.sin(w)*(i?.42*s:0),1,1,1,R(),(i?.35*Math.sin(w):0)-.2,i?-.4*Math.cos(w):0),{e:1.02,v:.3})}luz(x,1,z,4*s,.5,lc)},CZ=['#7ff0ff','#4cc8f0'],MG=['#ff9af0','#d968e0'];
 cry(-11.4,-4.4,1.1,CZ,CI);cry(7.4,-9.6,1,MG,[1.2,.4,1.2]);cry(-10.4,4.4,.9,MG,[1.2,.4,1.2]);cry(8.2,10.4,1,CZ,CI);cry(-.6,-11.4,.8,CZ,CI);cry(15,-9.6,1.1,CZ,CI);
 [[-6.8,-9.6,.8],[8.4,3.4,.6],[-6.4,6.4,.5],[13.4,-3.4,.8],[-1.4,10.4,.7],[1.2,-9.4,.5],[6.6,8.4,.55],[-9.6,-1,.6]].forEach(([x,z,s])=>add(jit(SP(1),.42),['#8f87b4','#7a71a2'][R()*2|0],mat(x,.3*s,z,s*1.2,s,s,R()*3),{v:.16}));
 // --- planetas
 const pl=(x,y,z,r,cs,n)=>{const W=cs.map(()=>new T.Vector3(R()-.5,R()-.5,R()-.5).normalize()),A=cs.map(q=>new T.Color(q)),o=new T.Color(),v=new T.Vector3();add(SP(r,n===undefined?2:n),(a,b,c)=>{v.set(a-x,b-y,c-z).normalize();let s=0,q=[0,0,0];W.forEach((w,i)=>{const k=Math.exp(2.6*v.dot(w));s+=k;q[0]+=A[i].r*k;q[1]+=A[i].g*k;q[2]+=A[i].b*k});return o.setRGB(q[0]/s,q[1]/s,q[2]/s)},mat(x,y,z,1),{ns:1,v:.16})};
 pl(-37,-9,-34,9,['#5b2a9c','#c14fd0','#ff7ab8','#3d2f96']);pl(39,-8,-36,10,['#1f6fd0','#4fd0f0','#2a3fae','#8af0e0']);pl(33,-13,-1,3.4,['#ff8a5c','#d94f3a','#ffd07a'],1);pl(-33,-15,1,3.8,['#59d0a0','#2a8fa8','#b8f08a'],1);pl(-9.4,-22,17,4.4,['#ffd45c','#ff9a3a','#fff0a0'],1);pl(9,-26,21,6,['#2a8fe0','#4fbf6a','#e8f6ff','#1f6fd0'],2);pl(54,-4,-22,2.2,['#e8e2f4','#a59cc0'],1);
 {const m=mat(-37,-9,-34,1,1,1,.2,.42,-.2),n=44;for(let k=0;k<3;k++)for(let i=0;i<n;i++){const p=(j,q)=>{const w=j/n*PI2,r=12.4+q*1.7,v=vp(m,Math.cos(w)*r,0,Math.sin(w)*r);return[v.x,v.y,v.z]},A=p(i,k),B=p(i+1,k),D=p(i,k+1),F=p(i+1,k+1);add(tri([...A,...B,...D,...B,...F,...D]),(i+k)%2?'#f4f1ff':'#2b2547',null,{ds:1,ns:1,e:.95,v:0})}}
 const G=new T.Group();G.add(bake());const TF=glow(),cs=shade(G,inI,0x0a0628,.34,.67);
 // --- cosas que se mueven
 const AS=[0,1,2].map(q=>{const m=part(()=>{for(let i=0;i<13;i++){const w=R()*PI2,r=21+R()*24,s=.3+R()*1.1;add(jit(SP(1),.45),['#8d86a0','#a39bb6','#776f8d'][i%3],mat(Math.cos(w)*r,-3-R()*12,-6+Math.sin(w)*r*.8,s*1.2,s,s,R()*3),NS)}});G.add(m);return m});
 const FL=[['p',WH,-13.5,3,-19],['t',BL,12.8,4,-20],['a',WH,-14.6,-3,17.5],['p',BL,14.8,-3,18.5]].map(([t,cc,x,y,z],i)=>{const m=part(()=>pza(t,mat(0,-1.3,0,.95),cc,NS));m.position.set(x,y,z);G.add(m);return{m,y,i}});
 const SA=part(()=>{add(BX,'#e6e1f4',mat(0,0,0,1.1,1.1,1.7),NS);[-1,1].forEach(s=>{add(BX,'#3f6fc0',mat(s*2.3,0,0,3,.08,1.3),NS);add(BX,'#6f9be0',mat(s*2.3,.05,0,.1,.08,1.3),NS)});add(CN(.7,.5,8),'#ffcf5a',mat(0,-.7,.4,1,1,1,0,Math.PI),NS)});G.add(SA);
 const sp=(x,y,z,s,cc,o)=>{const m=new T.Sprite(new T.SpriteMaterial({map:TF,color:cc,transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending,opacity:o}));m.scale.setScalar(s);m.position.set(x,y,z);m.userData={o,s};G.add(m);return m};
 [[-26,-34,-30,60,0x7a2fd0,.34],[24,-36,-22,64,0x2b4fd8,.34],[-20,-32,14,52,0xd0389a,.26],[20,-34,20,50,0x4a35d0,.3],[0,-36,-46,70,0xa034c0,.3]].forEach(q=>{const m=sp(...q);m.renderOrder=-6});
 const PG=sp(1.5,3.8,-30.6,15,0xffc860,.6),stars=(n,s,cc)=>{const q=pts(n,s,cc,TF);for(let i=0;i<n;i++){q.p[i*3]=(R()-.5)*150;q.p[i*3+1]=-38+R()*R()*50;q.p[i*3+2]=R()*110-72;const x=q.p[i*3],z=q.p[i*3+2];if(q.p[i*3+1]>-9&&Math.hypot(x,z)<30)q.p[i*3+1]=-34}q.m.renderOrder=-5;G.add(q.m);return q},S1=stars(200,.9,0xffffff),S2=stars(120,1.5,0xbcd8ff),S3=stars(50,2.1,0xffe2a8);
 const CM=pts(26,2.1,0xa8e8ff,TF);G.add(CM.m);const DU=pts(40,.5,0x9fe8ff,TF);G.add(DU.m);const dv=Array.from({length:40},()=>[R()*PI2,3+R()*11,R()*9,.4+R()*.7]);
 G.position.y=-30;G.visible=false;scene.add(G);let t=0;
 const tick=dt=>{if(MRM())return;t+=dt;AS.forEach((m,i)=>{m.rotation.y=t*(.012+i*.007)*(i%2?-1:1);m.position.y=Math.sin(t*.4+i*2)*.7});
  FL.forEach(q=>{q.m.position.y=q.y+Math.sin(t*.7+q.i*1.7)*.8;q.m.rotation.set(Math.sin(t*.35+q.i)*.6,t*.3+q.i,Math.cos(t*.3+q.i*2)*.5)});
  const w=t*.16;SA.position.set(Math.cos(w)*27,5+Math.sin(w*2)*2,-9+Math.sin(w)*19);SA.rotation.set(.3,-w,.25);
  PG.material.opacity=.5+.16*Math.sin(t*1.6);S1.m.material.opacity=.72+.2*Math.sin(t*1.1);S2.m.material.opacity=.6+.35*Math.sin(t*1.7+1);S3.m.material.opacity=.55+.4*Math.sin(t*2.3+2);
  const u=(t%9)/2.2,i0=Math.floor(t/9),x0=-34+((i0*37)%50),z0=-30+((i0*23)%26);for(let i=0;i<26;i++){const q=u*46-i*.62;CM.p[i*3]=x0+q;CM.p[i*3+1]=u>1.25?-99:-6-q*.16;CM.p[i*3+2]=z0+q*.5}CM.g.attributes.position.needsUpdate=true;CM.m.material.opacity=u<1.25?Math.sin(Math.min(1,u/1.25)*Math.PI)*.9:0;
  for(let i=0;i<40;i++){const q=dv[i],y=(q[2]+t*q[3])%9;DU.p[i*3]=Math.cos(q[0]+t*.08)*q[1];DU.p[i*3+1]=.6+y;DU.p[i*3+2]=Math.sin(q[0]+t*.08)*q[1]}DU.g.attributes.position.needsUpdate=true;DU.m.material.opacity=.6};tick(.01);
 return{G,cs,tick,sh:13}
}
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

// Partida sencilla: tu caballo contra los pulpos. Se gana al comerse al rey. Tablero de 6x6; fila 0 arriba.
const NB=6,SA=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],DENTRO=(c,f)=>c>=0&&f>=0&&c<NB&&f<NB;
function nueva(){return{k:[2,5],a:[{t:'p',c:1,f:1,d:1},{t:'p',c:4,f:1,d:1},{t:'p',c:0,f:2,d:1},{t:'p',c:5,f:2,d:1},{t:'p',c:3,f:2,d:1},{t:'r',c:2,f:0,h:2}]}}
const en=(g,c,f)=>g.a.find(x=>x.c===c&&x.f===f),rey=g=>g.a.find(x=>x.t==='r');
// ¿come este pulpo en (c,f)? el peón en diagonal hacia donde mira, el rey todo lo que tiene al lado
const come=(x,c,f)=>x.t==='r'?Math.max(Math.abs(x.c-c),Math.abs(x.f-f))===1:x.f+x.d===f&&Math.abs(x.c-c)===1;
const saltos=g=>SA.map(s=>[g.k[0]+s[0],g.k[1]+s[1]]).filter(q=>DENTRO(...q));
const peligro=(g,c,f)=>!!rey(g)&&!(rey(g).c===c&&rey(g).f===f)&&g.a.some(x=>!(x.c===c&&x.f===f)&&come(x,c,f));
const ataca=(k,c,f)=>Math.abs(k[0]-c)*Math.abs(k[1]-f)===2;
// turno de los pulpos: devuelve {q:pulpo, a:[c,f], come, huye}; no toca la partida
function turno(g,rnd){const R=rey(g);if(!R||!g.a.length)return null;const x=g.a.find(x=>come(x,...g.k));if(x)return{q:x,a:[...g.k],come:1};
 if(ataca(g.k,R.c,R.f)&&R.h>0){const o=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const c=R.c+i,f=R.f+j;if((i||j)&&DENTRO(c,f)&&!en(g,c,f)&&!ataca(g.k,c,f)&&!(c===g.k[0]&&f===g.k[1]))o.push([c,f])}if(o.length)return{q:R,a:o[Math.floor(rnd()*o.length)],huye:1}}
 const o=[];for(const p of g.a){if(p.t!=='p')continue;let d=p.d;if(!DENTRO(p.c,p.f+d))d=-d;const f=p.f+d;if(en(g,p.c,f)||(g.k[0]===p.c&&g.k[1]===f))continue;const z={...p,f,d};
  let s=rnd()*2;for(const q of saltos(g))if(come(z,...q)&&!en(g,...q))s+=.8;if(ataca(g.k,p.c,f))s-=1;o.push([s,p,f,d])}
 if(!o.length)return null;o.sort((a,b)=>b[0]-a[0]);return{q:o[0][1],a:[o[0][1].c,o[0][2]],d:o[0][3]}}
function aplica(g,t){if(!t)return;if(t.come){g.fin=-1;return}t.q.c=t.a[0];t.q.f=t.a[1];if(t.d)t.q.d=t.d;if(t.huye)t.q.h--}
function salta(g,c,f){const x=en(g,c,f);g.k=[c,f];if(x){g.a.splice(g.a.indexOf(x),1);if(x.t==='r')g.fin=1}return x}
const SO=(()=>{let A=o.ac||null,M,mus=null,on=!!o.snd,rt=null,lv=0;if(A){M=A.createGain();M.gain.value=on?.8:0;M.connect(o.out||A.destination)}
 const go=()=>{};
 const T=(f,d,v,o={})=>{if(!A)return;const n=A.currentTime+(o.r||0),s=A.createOscillator(),g=A.createGain();s.type=o.t||'sine';s.frequency.setValueAtTime(f,n);if(o.a)s.frequency.exponentialRampToValueAtTime(o.a,n+d*(o.p||1));if(o.vi){const l=A.createOscillator(),q=A.createGain();l.frequency.value=o.vi;q.gain.value=f*.09;l.connect(q);q.connect(s.frequency);l.start(n);l.stop(n+d)}g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+(o.at||.008));g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(g);g.connect(M);s.start(n);s.stop(n+d+.03)};
 const R=(d,v,f,q=1,r=0,a)=>{if(!A)return;const n=A.currentTime+r,b=A.createBuffer(1,A.sampleRate*d|0,A.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const s=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain();s.buffer=b;l.type='bandpass';l.frequency.setValueAtTime(f,n);if(a)l.frequency.exponentialRampToValueAtTime(a,n+d);l.Q.value=q;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(l);l.connect(g);g.connect(M);s.start(n)};
 // música provisional: marcha de circo espacial en re menor, con un silbido tipo theremín
 const hz=m=>440*Math.pow(2,(m-69)/12),AC=[[38,33,[62,65,69]],[38,33,[62,65,69]],[43,38,[62,67,70]],[45,40,[61,64,67]],[38,33,[62,65,69]],[46,41,[62,65,70]],[45,40,[61,64,67]],[38,33,[62,65,69]]],
  ME=[[74,3],[77,1],[76,2],[74,2],[69,4],[0,2],[69,1],[73,1],[74,2],[70,2],[67,4],[69,3],[70,1],[69,2],[67,1],[64,1],[74,3],[77,1],[76,2],[79,2],[77,4],[74,2],[70,2],[69,2],[73,2],[76,2],[79,2],[77,1],[76,1],[74,4],[0,2]],MP={};{let k=0;for(const[m,d]of ME){if(m)MP[k]=[m,d];k+=d}}
 let ul=0;const nota=(i,r)=>{r=Math.max(0,r);const p=i%64,c=AC[p>>3],b=p%8,vu=(i>>6)%2;if(b%4===0)T(hz(b?c[1]:c[0]),.3,.2,{t:'triangle',r});if(b%4===2)c[2].forEach(m=>T(hz(m),.12,.045,{t:'square',r}));if(b%2)R(.03,.035,6500,1,r);if(b===4)R(.09,.07,1700,.8,r);
  const m=MP[p];if(m){const f=hz(m[0]+(vu?0:0));if(vu)T(f,.2,.11,{t:'triangle',r}),T(f*2,.12,.04,{r});else T(ul||f,m[1]*.226+.05,.085,{a:f,p:.18,vi:6,at:.05,r});ul=f}};
 const S={pop:()=>{T(700,.12,.35,{a:70,t:'square'});R(.28,.6,900,.7,0,160);T(1300,.08,.12,{a:2400,r:.03})},sube:()=>{T(55,1.7,.4,{a:150,t:'triangle'});R(1.7,.3,120,.8,0,1400);[0,.4,.8,1.2].forEach((r,i)=>T(220*Math.pow(1.335,i),.35,.1,{r,t:'triangle'}))},bombo:(v=.7)=>{T(120,.3,v,{a:44});R(.06,v*.4,900)},blub:(k=1)=>{T(230*k,.1,.2,{a:520*k});T(480*k,.12,.16,{a:250*k,r:.08})},
  chilla:(v=.09)=>{const f=500+Math.random()*700;T(f,.13,v,{a:f*(Math.random()<.5?1.6:.65),t:'triangle',vi:26})},
  salto:()=>{T(260,.2,.16,{a:620});R(.1,.07,1500)},cae:()=>{T(150,.13,.32,{a:62});R(.07,.16,480)},
  come:()=>{T(420,.16,.3,{a:90,t:'square'});R(.2,.35,700,1,0,200);[660,880,1180].forEach((f,i)=>T(f,.13,.12,{r:.1+i*.06,t:'triangle'}))},
  abduce:()=>{T(300,.9,.12,{a:1500,vi:14})},no:()=>{T(170,.12,.16,{t:'square',a:120})},
  guau:(n=1)=>{for(let i=0;i<n;i++){T(520,.11,.3,{a:260,t:'sawtooth',r:i*.2,p:.9});R(.08,.24,1300,1.4,i*.2,600)}},
  rey:()=>{[0,.16,.32].forEach((r,i)=>T(210-i*22,.15,.22,{t:'sawtooth',a:150,r,vi:18}))},pum:()=>{T(90,.7,.9,{a:30});R(.5,.5,220,.7,0,70)},
  susto:()=>{T(500,.3,.18,{a:1100,vi:20})},redoble:d=>{for(let r=0;r<d;r+=.055)R(.05,.05+.2*r/d,260,1,r)},
  pierde:()=>{[392,370,349,262].forEach((f,i)=>T(f,i>2?.7:.2,.2,{r:.25+i*.2,t:'triangle',vi:i>2?6:0}))},gana:()=>{[523,659,784,1047,784,1047,1319].forEach((f,i)=>T(f,.24,.17,{r:i*.105,t:'triangle'}))},
  nave:()=>{T(180,2.2,.14,{a:1300,vi:9});R(2,.16,300,1,0,2600)},magia:()=>{for(let i=0;i<14;i++)T(520*Math.pow(1.122,i),.2,.08,{r:i*.05})},triste:()=>T(620,.5,.13,{a:330,vi:7})};
 return{go,...S,jaleo(n){lv=n;clearInterval(rt);if(!n)return;let i=0;rt=setInterval(()=>{if(!A||document.hidden)return;if(lv>1&&i%2===0)S.bombo(.16+.09*lv);for(let j=0;j<lv;j++)if(Math.random()<.5)S.chilla(.05);i++},230)},musica(p){if(!!p===!!mus)return;clearInterval(mus);mus=null;if(!p||!A||!on||!o.mus)return;let i=0,n=A.currentTime+.1;mus=setInterval(()=>{if(document.hidden){n=A.currentTime+.1;return}while(n<A.currentTime+.25){nota(i,n-A.currentTime);i++;n+=.226}},60)},
  fin(){clearInterval(mus);clearInterval(rt);mus=null;if(M)try{M.gain.setTargetAtTime(0,A.currentTime,.1);setTimeout(()=>M.disconnect(),600)}catch(e){}}}})();
const {sin,cos,PI,abs,floor,min,max,hypot}=Math,T3=THREE,QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- dibujos ---------- */
const HJ={pulpo:[['S','N','E','T','V','A','O','L'],300,320],rey:[['S','N','E','T','V','A','O','L'],320,384],laika:[['S','T','Q','E','P','R','J','C'],300,320],alien:['SCEWNJKGVL14A'.split(''),340,384],caballo:PX_?[o.piel.k.split(''),340,384]:[['S','V1','E','N','V4','W'],312,400],cosas:[['nave','navep','bombo','aro','tarima','rocas'],480,420],nave2:[['apre','vent'],480,420]},TX={},AL={pulpo:{W:'E<','W<':'E'},rey:{W:'E<',P:'V'},laika:{F:'S',N:'S'}},ali=(h,k)=>AL[h]&&AL[h][k]||k;
const carga=Promise.all(Object.keys(HJ).map(n=>new Promise((ok,no)=>{const im=new Image();im.onerror=no;im.onload=()=>{const[k,w,h]=HJ[n];TX[n]={w,h,im};k.forEach((q,i)=>{for(const fl of['','<']){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(fl){x.translate(w,0);x.scale(-1,1)}x.drawImage(im,i*w,0,w,h,0,0,w,h);const t=new T3.CanvasTexture(c);t.anisotropy=4;TX[n][q+fl]=t}});ok()};im.src=n==='caballo'?o.piel.u:n==='alien'?'mapa/alien.webp':'luna/'+n+'.webp?v=4'})));
/* ---------- escena ---------- */
const rr=new T3.WebGLRenderer({canvas:$('#c'),antialias:true,stencil:true}),es=scene,cam=new T3.PerspectiveCamera(45,1,.1,400);
es.background=(()=>{const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#0b0a2a');g.addColorStop(.6,'#1d1048');g.addColorStop(1,'#2a1550');x.fillStyle=g;x.fillRect(0,0,4,256);return new T3.CanvasTexture(c)})();
es.add(new T3.HemisphereLight(0xffffff,0x555577,.8));{const l=new T3.DirectionalLight(0xffffff,.6);l.position.set(-4,8,5);es.add(l)}es.fog=new T3.Fog(0x0b1636,45,120);
const CT={p:new T3.Vector3(0,2.4,8.6),m:new T3.Vector3(0,1,0)};let SU=-.62,tierra;const ESP=spaceBuild();ESP.G.visible=true;
{const v=[],dx=6.5,dz=-8.06,q4=(x0,x1,z0,z1)=>{const q=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];for(let k=0;k<4;k++){const A=q[k],B=q[(k+1)%4];v.push(A[0],0,A[1],B[0],0,B[1],B[0]+dx,0,B[1]+dz,A[0],0,A[1],B[0]+dx,0,B[1]+dz,A[0]+dx,0,A[1]+dz)}};q4(-3,3,-3,3);q4(-3.2,1.3,-5.1,-3.8);ESP.cs.geometry.setAttribute('position',new T3.Float32BufferAttribute(v,3))}
(function cielo(){const E=Kit(5),R=E.R;const ti=(x,y,z)=>{const n=sin(x*1.1+1)*cos(y*1.3)+sin(z*1.4+y)*.7;return abs(y)>4.3?'#f2f6ff':n>.42?['#6fae4d','#83bb58','#b9a26a'][floor(R()*3)]:['#2f79c9','#2a6dba','#3c88d6'][floor(R()*3)]};E.add(new T3.IcosahedronGeometry(5,4),ti,null,{ns:1});tierra=E.bake();tierra.material.fog=false;tierra.position.set(-13,17,-52);es.add(tierra);
 const q=[];for(let i=0;i<700;i++){const a=R()*6.283,e=R()*1.35,r=190;q.push(cos(a)*cos(e)*r,sin(e)*r-14,sin(a)*cos(e)*r)}const s=new T3.BufferGeometry();s.setAttribute('position',new T3.Float32BufferAttribute(q,3));es.add(new T3.Points(s,new T3.PointsMaterial({color:0xdfe6ff,size:2.2,sizeAttenuation:false,fog:false})))})();
// tablero: las mismas columnas del juego (mármol crema y negro con filo dorado)
const X=c=>c-2.5,Z=f=>f-2.5,ALT=0,LO=[],BJ=new T3.BoxGeometry(.96,30,.96);
for(let f=0;f<6;f++)for(let c=0;c<6;c++){const d=(c+f)%2,l=new T3.MeshLambertMaterial({color:d?0x2c2c32:0xc8c8d0,map:stone}),t=new T3.MeshLambertMaterial({map:face(d,false,0,f*8+c+1)}),m=new T3.Mesh(BJ,[l,l,t,l,l,l]);t.map.anisotropy=8;m.position.set(X(c),-15,Z(f));m.visible=false;es.add(m);LO.push(m)}
// pista de Laika: otra columna, alargada
const PI_=(()=>{const c=document.createElement('canvas');c.width=460;c.height=134;const x=c.getContext('2d');x.fillStyle='#0d0d0d';x.fillRect(0,0,460,134);for(let i=0;i<4;i++){x.save();x.translate(i*118,0);marble(x,i+70,false);x.restore()}x.strokeStyle='#c9a24b';x.lineWidth=4;x.strokeRect(3,3,454,128);const t=new T3.CanvasTexture(c);t.anisotropy=8;const l=new T3.MeshLambertMaterial({color:0x2c2c32,map:stone}),m=new T3.Mesh(new T3.BoxGeometry(4.5,30,1.31),[l,l,new T3.MeshLambertMaterial({map:t}),l,l,l]);m.position.set(-.95,-15,-4.45);m.visible=false;es.add(m);return m})();
// sombras y marcas
const cv=(f,s=128)=>{const c=document.createElement('canvas');c.width=c.height=s;f(c.getContext('2d'),s);return new T3.CanvasTexture(c)};
const tS=cv((x,s)=>{const g=x.createRadialGradient(s/2,s/2,2,s/2,s/2,s/2);g.addColorStop(0,'rgba(12,8,38,.62)');g.addColorStop(.6,'rgba(12,8,38,.36)');g.addColorStop(1,'rgba(12,8,38,0)');x.fillStyle=g;x.fillRect(0,0,s,s)});
const PG=new T3.PlaneGeometry(1,1);
const plano=(t,s,o=1)=>{const m=new T3.Mesh(PG,new T3.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:o}));m.rotation.x=-PI/2;m.scale.set(s,s,1);return m};
/* ---------- muñecos ---------- */
const MU=[];class Mu{constructor(h,k,al,x=0,z=0,y=0){this.h=h;this.al=al;this.x=x;this.y=y;this.z=z;this.sy=1;this.sx=1;this.ro=0;this.op=1;this.fr='';this.fa=Math.random()*3;this.s=new T3.Sprite(new T3.SpriteMaterial({transparent:true,depthWrite:false,depthTest:false}));this.o=plano(tS,al*.85);this.o.renderOrder=-3;es.add(this.s,this.o);this.g=0;this.c(k);MU.push(this)}
 c(k){if(k===this.fr)return;this.fr=k;this.pon(ali(this.h,k))}
 pon(k){if(this.dk===k)return;this.dk=k;this.s.material.map=TX[this.h][k];this.s.material.needsUpdate=true}
 pinta(t){const w=TX[this.h].w/TX[this.h].h,q=1+(this.vivo===0?0:sin(t*2.6+this.fa)*.014);this.s.center.set(.5,.045);this.s.scale.set(this.al*w*this.sx,this.al*this.sy*q,1);this.s.position.set(this.x,this.y,this.z);this.s.material.rotation=this.ro;this.s.material.opacity=this.op;this.s.renderOrder=20+this.z*10+(this.enc||0);this.o.position.set(this.x,(this.g||0)+.02,this.z+.02);const a=max(0,this.y-this.g);this.o.material.opacity=this.op*max(0,1-a*.2)*(this.sinS?0:1);const e=this.al*.8*(1-min(.5,a*.08));this.o.scale.set(e,e*.62,1)}
 quita(){es.remove(this.s,this.o);const i=MU.indexOf(this);if(i>=0)MU.splice(i,1)}}
/* ---------- movimientos ---------- */
let rap=1,AN=[],TR=[];const an=(d,f)=>new Promise(r=>AN.push({t:0,d,f,r})),esp=d=>an(d,()=>{}),su=t=>t*t*(3-2*t);
const brinca=(m,x,z,y,al=1.1,d=.36)=>{const a=[m.x,m.z,m.y];return an(d,p=>{const e=p;m.x=a[0]+(x-a[0])*e;m.z=a[1]+(z-a[1])*e;m.y=a[2]+(y-a[2])*e+sin(p*PI)*al;m.g=p>.5?y:a[2];m.sy=p<.15?.88:1.06;m.sx=p<.15?1.1:.96}).then(()=>an(.14,p=>{m.sy=1-.16*sin(p*PI);m.sx=1+.12*sin(p*PI)})).then(()=>{m.sx=m.sy=1})};
let caK=null;const camara=(p,m,d)=>{const a=CT.p.clone(),b=CT.m.clone(),P=new T3.Vector3(...p),M=new T3.Vector3(...m),k=caK={};return an(d,t=>{if(k!==caK)return;const e=su(t);CT.p.lerpVectors(a,P,e);CT.m.lerpVectors(b,M,e)})};let tie=0;
const vistaJ=()=>{const as=innerWidth/innerHeight,A=PI/10,D=max(4.35/Math.tan(PI/8)/as,(3+2.75)/Math.tan(PI/8));const z=as<1?-.9:-1.35;return[[0,D*cos(A),D*sin(A)+z],[0,0,z]]};
/* ---------- partida ---------- */
const LK=.86;let G,CA,LA,PU=[],NA,PR=[],turnoMio=false,MAR=[],SK=null,esta='carga',ult=0;
const caF=(dx,dz)=>abs(dx)>abs(dz)?(dx>0?'E':'W'):dz>0?'S':'N';
const cAl=()=>PX_?(o.piel.al||1.75):1.8;
// moco del alien en las casillas que pisa
let MO=[],MOT=null;function moco(c,f){if(!o.moco)return;{const v=MO.find(m=>m.k===f*6+c);if(v)mocoQuita(v)}if(!MOT){const m=k=>{const t=new T3.CanvasTexture(k);t.anisotropy=4;return new T3.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,side:2,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})};MOT={p:o.moco.p.map(m),g:m(o.moco.g),P:new T3.PlaneGeometry(.95,.95).rotateX(-PI/2),G:new T3.PlaneGeometry(.26,1).translate(0,-.5,0)}}
 const g=new T3.Group(),n=MO.length,s=n%2?-1:1,a=new T3.Mesh(MOT.P,MOT.p[n%3]),d=new T3.Mesh(MOT.G,MOT.g);a.renderOrder=d.renderOrder=-5;d.position.set(s*.1187,-.005,.483);d.scale.y=.001;g.add(a,d);g.position.y=15.012;LO[f*6+c].add(g);MO.push({k:f*6+c,g,a,d,s});const h=.34+Math.random()*.5;
 an(.5,p=>{const e=p<.24?p/.24*1.2:1+.2*Math.exp(-(p-.24)*3.5)*cos((p-.24)*9.5);a.scale.set(s*max(.01,e),1,max(.01,e))});esp(.3).then(()=>an(1,p=>{if(MO.some(m=>m.d===d&&m.h))return;d.scale.y=max(.001,h*(1-Math.pow(1-p,2.4)))}))}
// a los 2 segundos de irse se escurre hasta el borde y cae como un goterón
const mocoQuita=m=>{m.no=1;m.g.parent&&m.g.parent.remove(m.g);const i=MO.indexOf(m);if(i>=0)MO.splice(i,1)};
async function mocoVa(m){if(m.va)return;m.va=1;await esp(1.35);if(m.no)return;let k=0;await an(1,p=>{if(m.no)return;const w=min(1,p/.5),z=w*w*(3-2*w),y=max(0,min(1,(p-.45)/.5));if(p>.15&&!k){k=1;o.asco&&o.asco('gota')}m.a.visible=z<.99;m.a.scale.set(m.s*(1-.82*z),1,1-.9*z);m.a.position.set(m.s*.1187*z,0,.42*z);if(!m.h)m.h=m.d.scale.y;m.d.scale.set(1+.35*z-.55*y,max(.001,m.h*(1+1.1*z)*(1-.45*y)),1);m.d.position.y=-.005-7*y*y});if(!m.no)mocoQuita(m)}
function limpia(){MO.forEach(m=>{m.no=1});MO.splice(0).forEach(m=>m.g.parent&&m.g.parent.remove(m.g));[...MU].forEach(m=>m.quita());MAR.forEach(m=>es.remove(m));MAR=[];PU=[];LO.concat(PI_).forEach(l=>{l.visible=false;l.position.y=-15});TR.splice(0).forEach(q=>es.remove(q.s))}
function marcas(){MAR.forEach(m=>es.remove(m));MAR=[];if(!turnoMio)return;for(const[c,f]of saltos(G)){const co=en(G,c,f),pe=peligro(G,c,f),m=new T3.Mesh(PG,new T3.MeshBasicMaterial({color:pe?0xff2d22:co?0xffd21f:0x9fd6a0,transparent:true,opacity:0,depthWrite:false,fog:false}));m.rotation.x=-PI/2;m.scale.set(.86,.86,1);m.position.set(X(c),.02,Z(f));m.renderOrder=-4;m.k=pe||co?.72:.68;es.add(m);MAR.push(m)}}
const muDe=q=>PU.find(p=>p.q===q);
const miraA=q=>q.t==='r'?'S':q.d>0?'S':'N';
async function abduce(m){m.enc=60;m.vivo=0;m.c('L');SO.come();const a=[m.x,m.y,m.z];await an(.16,p=>{m.sy=1-.45*sin(p*PI)});m.sinS=1;SO.abduce();await an(.85,p=>{const e=su(p);m.x=a[0]+(NA.x-a[0])*e;m.z=a[2]+(NA.z+.1-a[2])*e;m.y=a[1]+(NA.y+.3-a[1])*e+sin(p*PI)*1.4;m.ro=p*9;m.sx=m.sy=1-.75*e});m.quita();SO.blub(1.3);an(.3,p=>{NA.sy=1+.12*sin(p*PI)})}
const tT=['#b6e84a','#8fce2f','#5fa022','#e8ffb0'].map(c=>{const k=document.createElement('canvas');k.width=k.height=48;const x=k.getContext('2d');x.fillStyle=c;x.beginPath();x.moveTo(6,38);x.lineTo(24,5);x.lineTo(43,33);x.fill();x.fillStyle='#0002';x.beginPath();x.moveTo(24,5);x.lineTo(43,33);x.lineTo(23,28);x.fill();return new T3.CanvasTexture(k)}),
 tF=(()=>{const k=document.createElement('canvas');k.width=k.height=96;const x=k.getContext('2d'),g=x.createRadialGradient(48,48,2,48,48,47);g.addColorStop(0,'#fffff0');g.addColorStop(.4,'#d8ff70d0');g.addColorStop(1,'#a0ff3000');x.fillStyle=g;x.fillRect(0,0,96,96);return new T3.CanvasTexture(k)})();
// se hincha, revienta en trocitos verdes y lo que queda (un pulpito) sale disparado a la nave
async function explota(m){m.enc=40;m.vivo=0;const x0=m.x;await an(.42,p=>{m.sx=m.sy=1+.38*p*p;m.x=x0+sin(p*70)*.05*(1+p)});SO.pop();tie=.14;
 const f=new T3.Sprite(new T3.SpriteMaterial({map:tF,transparent:true,depthTest:false,depthWrite:false,fog:false}));f.position.set(m.x,m.y+.6,m.z);f.renderOrder=90;es.add(f);an(.32,p=>{f.scale.setScalar(.8+3*p);f.material.opacity=1-p}).then(()=>es.remove(f));
 for(let i=0;i<20;i++){const s=new T3.Sprite(new T3.SpriteMaterial({map:tT[i%4],transparent:true,depthTest:false,depthWrite:false,fog:false})),a=i/20*6.283+Math.random()*.3,v=1.6+Math.random()*2.6;s.position.set(m.x,m.y+.55,m.z);s.renderOrder=80;const e=.16+Math.random()*.24;s.scale.set(e,e,1);es.add(s);TR.push({s,x:cos(a)*v,z:sin(a)*v*.8,y:2.4+Math.random()*3.4,r:(Math.random()-.5)*16,t:0,l:.75+Math.random()*.5})}
 m.al*=.5;m.sinS=1;m.sx=m.sy=1;m.x=x0;const a=[m.x,m.y+.3,m.z];SO.abduce();await an(.8,p=>{const e=su(p);m.x=a[0]+(NA.x-a[0])*e;m.z=a[2]+(NA.z+.1-a[2])*e;m.y=a[1]+(NA.y+.3-a[1])*e+sin(p*PI)*2;m.ro=p*12;m.sx=m.sy=1-.4*e});m.quita();SO.blub(1.5);an(.25,p=>{NA.sy=1+.12*sin(p*PI)})}
async function mueve(c,f){if(!turnoMio)return;if(!ataca(G.k,c,f)){SO.no();const x=CA.x;an(.25,p=>{CA.x=x+sin(p*PI*4)*.07});return}
 turnoMio=false;marcas();const co=salta(G,c,f),dx=X(c)-CA.x,dz=Z(f)-CA.z;o.asco?o.asco('salta'):SO.salto();MO.forEach(m=>mocoVa(m));CA.c(PX_?(dx>0?'K':'J'):caF(dx,dz));await brinca(CA,X(c),Z(f),ALT,1.5,.44);o.asco?o.asco('cae'):SO.cae();
 if(PX_){if(TX.caballo.A){CA.c('A');esp(.2).then(()=>{if(CA.fr==='A')CA.c('S')})}else CA.c('S')}moco(c,f);
 if(co){const m=muDe(co);PU=PU.filter(p=>p!==m);tie=.12;const a=abduce(m);LA.c('F');SO.guau(1);esp(1).then(()=>{if(esta==='juego')LA.c('S')});if(PX_)esp(.2).then(()=>{CA.c('G');esp(.7).then(()=>CA.c('S'))});if(G.fin){esta='cae';SO.musica(0);PU.forEach(p=>{p.c('O')});SO.susto();await a;await Promise.all(PU.map((p,i)=>esp(.17*i).then(()=>explota(p))));PU=[];return final()}await esp(.5)}
 await esp(.12);const t=turno(G,Math.random);aplica(G,t);if(t){const m=muDe(t.q);if(t.come)return pierde(m);
  if(t.huye){m.c('O');SO.susto();await esp(.28);await brinca(m,X(t.a[0]),Z(t.a[1]),ALT,.5,.3)}else{m.c(t.a[0]<t.q.c?'W':miraA(t.q));SO.blub();await brinca(m,X(t.a[0]),Z(t.a[1]),ALT,.45,.26)}
  m.c(miraA(m.q))}
 const R=rey(G);if(R&&ataca(G.k,R.c,R.f)&&!R.h)muDe(R).c('O');else if(R)muDe(R).c('S');
 LA.c(R&&saltos(G).every(q=>peligro(G,...q))?'C':'S');turnoMio=true;marcas()}
async function pierde(m){LA.c('C');m.c('A');m.enc=60;tie=.1;SO.susto();await brinca(m,CA.x,CA.z,ALT,.8,.24);SO.come();o.asco?o.asco('pierde'):SO.pierde();tie=.25;m.c('V');CA.enc=70;CA.sinS=1;if(PX_)CA.c('L');const a=[CA.x,CA.y,CA.z];PU.forEach(p=>p.c('V'));SO.jaleo(3);
 await an(1.5,p=>{CA.x=a[0]+(a[0]>0?3:-3)*p;CA.y=a[1]+sin(p*PI*.62)*7;CA.z=a[2]+1.5*p;CA.ro=p*15;PU.forEach((q,i)=>{q.y=ALT+abs(sin(p*11+i))*.35})});SO.jaleo(0);await corte(()=>ponPartida())}
const reto=()=>window.RETO&&RETO(R_,'l','¡CÓMETE|AL REY|PULPO!','Que no te coman a ti');
async function corte(f){$('#neg').classList.add('on');await esp(.45);f();await esp(.1);$('#neg').classList.remove('on')}
function decorado(){const z=-4.5;NA=new Mu('cosas','nave',2.5,2,z-.6,1.6);NA.vivo=0;NA.nave=1;const ta=new Mu('cosas','tarima',1.55,-.95,z);ta.vivo=0;ta.y=-.06;const bo=new Mu('cosas','bombo',1.15,.55,z+.1);bo.vivo=0;const ar=new Mu('cosas','aro',1.4,-2.45,z+.1);ar.vivo=0;ar.enc=2;PR=[ta,bo,ar]}
function ponPartida(){limpia();esta='juego';$('#sal').classList.remove('on');SO.jaleo(0);G=nueva();SU=-30;LO.concat(PI_).forEach(l=>{l.visible=true});decorado();LA=new Mu('laika','S',LK,-.95,-4.46,.86);LA.g=.86;LA.enc=3;
 PU=G.a.map(q=>{const m=new Mu(q.t==='r'?'rey':'pulpo','S',q.t==='r'?1.66:1.22,X(q.c),Z(q.f),ALT);m.g=ALT;m.q=q;return m});CA=new Mu('caballo','N',cAl(),X(G.k[0]),Z(G.k[1]),ALT);CA.g=ALT;const[p,m]=vistaJ();caK=null;CT.p.set(...p);CT.m.set(...m);turnoMio=true;marcas();SO.musica(1)}
/* ---------- la escena del corro ---------- */
let cin=0;async function corro(){const id=++cin,vivo=()=>{if(id!==cin)throw 0};limpia();SU=-.62;esta='corro';SO.musica(0);$('#sal').classList.add('on');
 const po=innerWidth<innerHeight,k=po?1:1.12;caK=null;CT.p.set(0,3.4,po?12.4:9);CT.m.set(0,po?.9:.95,0);decorado();NA.op=0;NA.sinS=1;PR.slice(0,3).forEach(m=>{m.op=0});const bo=new Mu('cosas','bombo',1.35,po?-1.25:-2.15,-1.1);bo.vivo=0;const ar=new Mu('cosas','aro',1.5,po?1.2:1.95,-1.3);ar.vivo=0;
 LA=new Mu('laika','S',.8,0,0);G=nueva();
 const si=po?[[-.95,1.25],[.95,1.25],[-1.42,.2],[1.42,.2],[0,1.6]]:[[-1.02,1.25],[1.02,1.25],[-1.75,.35],[1.75,.35],[0,1.55]];PU=G.a.filter(q=>q.t==='p').map((q,i)=>{const m=new Mu('pulpo',i<2||i===4?'N':i===2?'W<':'W',1.42,...si[i]);m.q=q;m.sal=1;return m});SO.jaleo(5);
 try{await esp(1.5);vivo();CA=new Mu('caballo','N',po?1.45:1.7,po?1.3:3.4,5);CA.y=0;SO.salto();await brinca(CA,po?1.05:2.7,po?2.7:3.5,0,1.1,.45);SO.cae();await esp(.35);vivo();
  // se callan uno a uno
  const or=[1,4,0,3,2];for(let i=0;i<5;i++){vivo();const m=PU[or[i]];m.sal=0;m.y=0;m.c('S');SO.jaleo(4-i);SO.blub(1.2-i*.1);await esp(i?.26:.5)}
  await esp(.6);vivo();PU[4].c('O');await esp(.25);
  // se apartan
  CA.sale=1;SO.salto();brinca(CA,po?1.3:3.1,po?1.5:3.2,0,.6,.3);await Promise.all((po?[[-1.25,.6],[1.75,-.9],[-1.75,-.6],[1.15,-1.7],[-.95,-1.9]]:[[-1.95,.75],[1.95,.6],[-2.65,-.1],[2.65,-.2],[-1.2,-1.3]]).map((q,i)=>brinca(PU[i],q[0],q[1],0,.5,.34)));vivo();PU.forEach(m=>m.c('S'));camara([0,3,po?10.9:7.6],[0,po?.8:.8,0],1.5);await esp(1.15);vivo();LA.c('Q');SO.triste();await esp(.9);vivo();
  // llega el rey
  SO.redoble(.9);const h=an(.9,()=>{tie=.05});await h;vivo();LA.c('S');const r=G.a.find(q=>q.t==='r'),R=new Mu('rey','A',2.3,0,-2.3,9);R.q=r;PU.push(R);await an(.42,p=>{R.y=9*(1-p*p)});SO.pum();tie=.4;R.c('S');PU.forEach(m=>{if(m!==R)an(.4,p=>{m.y=sin(p*PI)*.7})});await an(.3,p=>{R.sy=1-.3*sin(p*PI);R.sx=1+.2*sin(p*PI)});await esp(.35);vivo();R.c('P');SO.rey();await esp(.75);vivo();R.c('V');SO.rey();await esp(.55);vivo();
  // sube el tablero y cada uno a su sitio
  $('#sal').classList.remove('on');for(const m of[bo,ar])an(.3,p=>{m.op=1-p}).then(()=>m.quita());SO.redoble(1.5);
  an(.9,q=>{SU=-.62-.55*su(q);tie=.05});LO.concat(PI_).forEach((l,i)=>{const d=i>35?.3:(i%6+floor(i/6))*.045;l.position.y=-15.8;esp(d).then(()=>{l.visible=true;return an(.4,q=>{l.position.y=-15.8+.8*(1+2.2*Math.pow(q-1,3)+1.2*Math.pow(q-1,2))})})});
  await esp(.35);vivo();const su2=(m,x,z,y,a,i)=>esp(i*.08).then(()=>{const a0=m.al;an(.4,q=>{m.al=a0+(a-a0)*q});SO.blub();return brinca(m,x,z,y,1.4,.45)});PR.slice(0,3).forEach(x=>an(.4,q=>{x.op=q}));
  LA.enc=3;await Promise.all([...PU.map((m,i)=>su2(m,X(m.q.c),Z(m.q.f),ALT,m.q.t==='r'?1.66:1.22,i)),su2(LA,-.95,-4.46,.86,LK,3),su2(CA,X(2),Z(5),ALT,cAl(),6)]);vivo();
  // las columnas crecen hasta el cielo y el islote se queda abajo
  SO.sube();const[p,m]=vistaJ();camara(p,m,1.7);PU.forEach(q=>q.c('O'));an(.6,q=>{NA.op=q});const s0=SU;await an(1.7,q=>{SU=s0+(-30-s0)*su(q);tie=.03});PU.forEach(q=>q.c('S'));vivo();await esp(.2);vivo();esta='juego';CA.c('N');turnoMio=true;marcas();SO.musica(1);reto()
 }catch(e){if(e!==0)throw e}}
/* ---------- final ---------- */
async function final(){const id=++cin,vivo=()=>{if(id!==cin)throw 0};esta='final';turnoMio=false;marcas();o.asco?o.asco('gana'):SO.gana();MO.forEach(m=>mocoVa(m));LA.c('J');
 try{an(1.2,p=>{LA.y=.86+abs(sin(p*PI*3))*.5}).then(()=>LA.c('F'));await esp(1.3);vivo();
  // no caben: se apretujan contra el cristal, la nave no puede subir, se abre una ventana y echan a uno
  const pone=(h,k)=>{NA.h=h;NA.fr=NA.dk='';NA.c(k)},pv=innerWidth<innerHeight,dg=(t,d=1.15)=>{const e=document.createElement('div'),v=new T3.Vector3(NA.x-.1,NA.y+2.15,NA.z).project(cam);e.textContent=t;e.style.cssText='position:absolute;z-index:6;left:'+Math.max(24,Math.min(76,(v.x+1)*50))+'%;top:'+Math.max(12,(1-v.y)*50)+'%;transform:translate(-50%,-100%);background:#fff;color:#1d1440;border:3px solid #1d1440;border-radius:16px;padding:6px 14px;font:900 clamp(17px,5vw,26px)/1.1 "Baloo 2",system-ui,sans-serif;white-space:nowrap;pointer-events:none';R_.appendChild(e);e.animate([{transform:'translate(-50%,-70%) scale(.5)',opacity:0},{transform:'translate(-50%,-104%) scale(1.08)',opacity:1},{transform:'translate(-50%,-100%)'}],{duration:220,easing:'ease-out'});esp(d).then(()=>e.remove())};
  camara([NA.x*.55,3.1,pv?4.2:1.6],[NA.x*(pv?.86:.7),NA.y+.75,NA.z],.7);NA.g=0;NA.enc=40;for(let i=0;i<4;i++){SO.blub(.8+i*.18);if(i===1)pone('cosas','navep');if(i===3)pone('nave2','apre');await an(.2,p=>{const e=sin(p*PI);NA.sx=1+.1*e;NA.sy=1-.13*e});vivo()}
  dg('¡No cabemos!',1.5);{const y0=NA.y,x0=NA.x;for(let i=0;i<2;i++){SO.nave();await an(.55,p=>{NA.y=y0+.75*sin(p*PI*.5)*(1+i*.25);NA.x=x0+sin(p*46)*.05*(1+i);NA.ro=sin(p*31)*.045*(1+i);NA.sx=1+.05*sin(p*38);NA.sy=1-.05*sin(p*38)});await an(.16,p=>{NA.y=y0+.75*(1+i*.25)*(1-p*p)});NA.x=x0;NA.ro=0;NA.y=y0;SO.cae();tie=.16;await an(.2,p=>{const e=sin(p*PI);NA.sx=1+.14*e;NA.sy=1-.18*e});vivo()}}
  // se abre la ventana: medio cuerpo fuera, se agarra, y empujon
  pone('nave2','vent');SO.blub(1.5);SO.chilla(.14);await an(.22,p=>{NA.sx=1+.08*sin(p*PI)});dg('¡Fuera!',.9);for(let i=0;i<3;i++){await an(.17,p=>{NA.ro=(i%2?1:-1)*.05*sin(p*PI);NA.sx=1+.07*sin(p*PI);NA.sy=1-.05*sin(p*PI)});SO.blub(1+i*.2)}vivo();
  const w=2,pe=new Mu('pulpo','A',.62,NA.x+w*.52,NA.z+.3,NA.y+.62);pe.enc=60;pone('cosas','navep');SO.pop();SO.chilla(.2);tie=.2;const a=[NA.x,NA.y],b=[pe.x,pe.y,pe.z],po_=innerWidth<innerHeight;camara([.1,po_?4.9:3.8,po_?9:6.8],[.3,1.2,-1.4],1.1);
  an(.3,p=>{NA.x=a[0]-.35*sin(p*PI);NA.ro=.12*sin(p*PI)}).then(()=>{SO.nave();return an(1.7,p=>{const e=p*p*p;NA.x=a[0]+sin(p*17)*.35*(1-p)+3.6*e;NA.y=a[1]+.35*sin(p*PI)+14*e;NA.ro=-.4*e+sin(p*17)*.09*(1-p);NA.sx=1-.12*e;NA.sy=1+.2*e})});
  await an(.95,p=>{pe.x=b[0]+(1.2-b[0])*p+sin(p*PI)*.5;pe.z=b[2]+(-1.5-b[2])*p;pe.y=b[1]+(ALT-b[1])*p+sin(p*PI)*1.9;pe.ro=-p*18.85;pe.al=.62+.43*p});pe.enc=0;pe.ro=0;pe.g=ALT;SO.cae();tie=.14;await an(.25,p=>{pe.sy=1-.45*sin(p*PI);pe.sx=1+.35*sin(p*PI)});await an(.3,p=>{pe.y=ALT+.35*sin(p*PI)});pe.c('L');pe.y=ALT;await esp(.55);vivo();pe.sx=1;pe.c('N');await esp(.35);vivo();for(let i=0;i<3;i++){SO.chilla(.16);await brinca(pe,1.2,-1.5,ALT,.6,.2)}SO.triste();pe.sy=.94;await esp(.9);vivo();
  // mira al caballo y lo copia
  const po=innerWidth<innerHeight;const kx=-.75;CA.c('N');SO.salto();await brinca(CA,kx,-.2,ALT,1,.4);CA.c('E');camara([.1,po?4.6:3.6,po?8.2:6],[.1,.95,-1],1.1);pe.c('S');SO.blub(1.3);await esp(.9);vivo();pe.c('O');await esp(.45);SO.magia();
  await an(.75,p=>{pe.sx=max(.08,abs(cos(p*p*22)));pe.sy=1+.15*p;pe.y=ALT+p*.5});vivo();const al=new Mu('alien','S',1.85,pe.x,pe.z,ALT);al.g=ALT;pe.quita();const de=$('#neg');de.style.transition='none';de.style.background='#eaffc4';de.style.opacity=.9;requestAnimationFrame(()=>requestAnimationFrame(()=>{de.style.transition='opacity .5s';de.style.opacity=''}));
  await an(.4,p=>{al.sy=1+.25*sin(p*PI*2)*(1-p);al.sx=2-al.sy});de.style.background=de.style.transition='';al.c('G');SO.blub(.8);await esp(.8);vivo();al.c('S');
  // Laika baja y da la pata
  LA.enc=0;LA.c('R');for(const q of[[-1.3,-2.6],[-1.2,-.9],[.2,.85]]){SO.cae();await brinca(LA,q[0],q[1],ALT,.5,.25);LA.g=ALT}LA.al=.95;vivo();CA.c('S');LA.c('P<');SO.guau(2);await esp(1.3);vivo();LA.c('J');al.c('V');SO.gana();await an(1,p=>{LA.y=ALT+abs(sin(p*PI*2))*.6;al.y=ALT+abs(sin(p*PI*2+.6))*.4});al.y=LA.y=ALT;LA.c('F');al.c('S');await esp(.35);vivo();
  // el círculo negro se cierra sobre la skin
  al.solo=1;esta='premio';al.enc=90;const v=new T3.Vector3(al.x,ALT+.85,al.z);camara([al.x,2.3,po?5.4:4.4],[al.x,ALT+.55,al.z],1.1);const ir=$('#iris');ir.style.display='block';await an(1.1,p=>{const e=su(p),r=innerHeight*1.3*(1-e)+min(innerWidth,innerHeight)*.36*e;const w=v.clone().project(cam);ir.style.left=(w.x+1)*50+'%';ir.style.top=(1-w.y)*50+'%';ir.style.width=ir.style.height=2*r+'px'});vivo();$('#pre').classList.add('on');SO.magia();
  SK=al;(async()=>{while(id===cin){await esp(1.3);if(id!==cin)break;al.c('G');SO.blub(.8);await esp(.7);if(id!==cin)break;al.c('S');await esp(1);if(id!==cin)break;SO.salto();al.c('J');await brinca(al,al.x,al.z,ALT,.6,.4);al.c('S')}})()
 }catch(e){if(e!==0)throw e}}
/* ---------- entrar y salir ---------- */
function mide(){const w=innerWidth,h=innerHeight,d=min(devicePixelRatio||1,2);rr.setPixelRatio(d);rr.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
 if(esta==='juego'){const[p,m]=vistaJ();caK=null;CT.p.set(...p);CT.m.set(...m)}}
// círculo que se cierra sobre un punto (o se abre desde él)
const iris=(x,y,a,b,d)=>{const e=$('#iris').style;e.left=x+'px';e.top=y+'px';e.display='block';return an(d,p=>{const r=a+(b-a)*su(p);e.width=e.height=2*r+'px'})};
$('#atr').onclick=()=>{if(turnoMio){turnoMio=false;marcas();SO.musica(0);iris(innerWidth/2,innerHeight/2,hypot(innerWidth,innerHeight),0,.5).then(()=>{o.sale()})}};$('#ret').onclick=()=>{if(turnoMio){turnoMio=false;corte(ponPartida)}};
$('#seg').onclick=()=>{if(esta!=='premio')return;esta='sale';cin++;$('#pre').classList.remove('on');const i=$('#iris').getBoundingClientRect();iris(i.left+i.width/2,i.top+i.height/2,i.width/2,0,.4).then(()=>o.gana())};
const vis=()=>SO.musica(!document.hidden&&esta==='juego');document.addEventListener('visibilitychange',vis);
$('#c').addEventListener('pointerdown',e=>{if(esta==='corro'){cin++;SO.jaleo(0);esta='entra';corte(()=>{ponPartida();reto()});return}if(!turnoMio)return;let b=null,bd=1e9;const v=new T3.Vector3();for(let f=0;f<6;f++)for(let c=0;c<6;c++)for(const y of ataca(G.k,c,f)?[ALT,en(G,c,f)?.8:ALT]:[ALT]){v.set(X(c),y,Z(f)).project(cam);const d=hypot((v.x+1)/2*innerWidth-e.clientX,(1-v.y)/2*innerHeight-e.clientY)*(ataca(G.k,c,f)?.8:1);if(d<bd){bd=d;b=[c,f]}}
 if(b&&bd<innerWidth/9+14&&!(b[0]===G.k[0]&&b[1]===G.k[1]))mueve(...b)});
/* ---------- bucle ---------- */
function paso(dt,t){for(const a of[...AN]){a.t+=dt;const p=min(1,a.t/a.d);a.f(p);if(p>=1){const i=AN.indexOf(a);if(i>=0)AN.splice(i,1);a.r()}}
 for(const m of MU){if(m.sal)m.y=abs(sin(t*(5.2+m.fa*.5)+m.fa*4))*.55;if(m.nave&&esta!=='final'){m.y=1.6+sin(t*1.6)*.12;m.ro=sin(t*1.1)*.04}
  if(m.h==='laika'&&(m.fr==='S'||m.fr==='F'))m.pon(floor(t/(m.fr==='F'?.13:.8))%2?'T':'S');
  if((m.h==='alien'||PX_&&m.h==='caballo')&&(m.fr==='S'||m.pa)){const q=(t+m.fa*2.1)%3.4;if(q<.13&&!m.pa){m.pa=1;m.c('C')}else if(q>=.13&&m.pa){m.pa=0;if(m.fr==='C')m.c('S')}}m.pinta(t)}
 MAR.forEach(m=>{m.g=min(1,(m.g||0)+dt*4);m.material.opacity=m.g*(m.k+.12*sin(t*2.2))});ESP.tick(dt);ESP.G.position.y=SU;if(tierra)tierra.rotation.y=t*.03;
 for(const q of[...TR]){q.t+=dt;q.y-=9*dt;q.s.position.x+=q.x*dt;q.s.position.y+=q.y*dt;q.s.position.z+=q.z*dt;q.s.material.rotation+=q.r*dt;q.s.material.opacity=min(1,(q.l-q.t)*4);if(q.t>q.l){es.remove(q.s);TR.splice(TR.indexOf(q),1)}}
 tie=max(0,tie-dt);cam.position.copy(CT.p);if(tie&&!QUIETO){cam.position.x+=sin(t*90)*tie*.25;cam.position.y+=cos(t*77)*tie*.25}cam.lookAt(CT.m);
 R_.classList.toggle('jg',esta==='juego');rr.render(es,cam)}
let t0=0,vivo_=true;const bu=n=>{if(!vivo_)return;const dt=min(.05,(n-t0)/1000||0);t0=n;ult+=dt;paso(dt,ult);if(!window.PARA)requestAnimationFrame(bu)};
addEventListener('resize',mide);mide();
return{carga:carga.then(()=>{if(QUIETO){ponPartida();reto()}else corro();if(!window.PARA)requestAnimationFrame(bu);else paso(.01,ult)}),
 fin(){vivo_=false;cin++;AN=[];SO.fin();removeEventListener('resize',mide);document.removeEventListener('visibilitychange',vis);es.traverse(m=>{m.geometry&&m.geometry.dispose()});for(const h in TX)for(const k in TX[h])TX[h][k].dispose&&TX[h][k].dispose();rr.dispose();try{rr.forceContextLoss()}catch(e){}},
 final(){cin++;ponPartida();[...PU].forEach(m=>m.quita());PU=[];final()},// Developer: ver el final
 _:{get esta(){return esta},get G(){return G},get mio(){return turnoMio},paso(d=1/30){ult+=d;paso(d,ult)},mueve,saltos,peligro,en,X,Z,cam,salta,rey,ataca}}}
