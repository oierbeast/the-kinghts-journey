/* La supernova, en 3D y desde la Luna: la estrella sube y sube, estalla poco a poco y el agujero negro que deja se lleva los planetas,
   las piezas con sus islitas, a Laika, la bandera y, al final, a nosotros.
   NOVA3D({T3, raiz, piel, tone, nz, vib, fin}) -> {carga, empieza, paso(dt), quita} */
window.NOVA3D=function(o){
const T3=o.T3,R_=o.raiz,{sin,cos,PI,min,max,abs,floor,hypot}=Math;let sd=7;const R=()=>(sd=sd*16807%2147483647)/2147483647;
const S=(a,b,t)=>{t=max(0,min(1,(t-a)/(b-a)));return t*t*(3-2*t)},mz=(a,b,t)=>a+(b-a)*t;
R_.style.cssText='position:fixed;inset:0;z-index:9200;background:#05050f;overflow:hidden;touch-action:none';
R_.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;display:block"></canvas><i style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none"></i><small style="position:absolute;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom));text-align:center;font:600 13px system-ui,sans-serif;color:#fff;opacity:0;text-shadow:0 1px 4px #000;pointer-events:none">Toca para saltar</small>';
const cv=R_.children[0],bl=R_.children[1],sm=R_.children[2],rr=new T3.WebGLRenderer({canvas:cv,antialias:true});rr.setPixelRatio(min(devicePixelRatio,1.75));
const es=new T3.Scene(),cam=new T3.PerspectiveCamera(60,1,.1,400);es.background=new T3.Color(0x07071a);
let AS=1,SX=1;const talla=()=>{const w=R_.clientWidth||innerWidth,h=R_.clientHeight||innerHeight;rr.setSize(w,h,false);AS=w/h;SX=AS<1?max(.55,min(1,AS*1.18)):min(1.7,AS*1.0);cam.aspect=AS;encuadra()};
const so=(...a)=>{try{o.tone(...a)}catch(_){}},ru=(...a)=>{try{o.nz(...a)}catch(_){}},vib=v=>{try{o.vib(v)}catch(_){}};
const lz=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.anisotropy=4;return t};
const luz=lz(128,128,(x,s)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(.6,'rgba(255,255,255,.14)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,s,s)});
const spr=(t,c=0xffffff,add=0)=>{const s=new T3.Sprite(new T3.SpriteMaterial({map:t,color:c,transparent:true,depthWrite:false,fog:false,blending:add?T3.AdditiveBlending:T3.NormalBlending}));es.add(s);return s};
/* ---------- imagenes ---------- */
const img=u=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(new Error(u));im.src=u});
const corta=(im,w,h,n)=>Array.from({length:n},(_,i)=>lz(w,h,x=>x.drawImage(im,i*w,0,w,h,0,0,w,h)));
/* ---------- cielo ---------- */
{const m=new T3.Mesh(new T3.SphereGeometry(180,24,16),new T3.ShaderMaterial({side:1,depthWrite:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 v=normalize(d);vec2 p=vec2(v.x,v.y)*3.2;float a=n(p*1.3+3.)*.6+n(p*3.1)*.28+n(p*7.)*.12;vec3 c=mix(vec3(.020,.022,.075),vec3(.055,.035,.15),smoothstep(-.2,.9,v.y));c+=vec3(.20,.05,.26)*smoothstep(.52,.86,a)*.75;c+=vec3(.03,.10,.26)*smoothstep(.55,.9,n(p*1.1+9.))*.7;gl_FragColor=vec4(c,1.);}`}));m.renderOrder=-100;es.add(m);
 for(const[n,z,c]of[[520,.55,0xffffff],[130,1.15,0xcfe2ff],[40,1.9,0xffe6b8]]){const v=[];for(let i=0;i<n;i++){const a=R()*2*PI,y=R()*1.25-.2,r=Math.sqrt(max(0,1-min(1,y*y)));v.push(cos(a)*r*150,y*150,sin(a)*r*150)}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(v,3));const p=new T3.Points(g,new T3.PointsMaterial({map:luz,size:z,color:c,transparent:true,depthWrite:false,fog:false}));p.renderOrder=-99;es.add(p)}}
/* ---------- la Luna ---------- */
const CR=[[-5.5,-7,2.3],[4.6,-9.5,2.8],[-2.2,-15,2.2],[7.5,-3,1.5],[-8,-1.5,1.6],[1.6,-5.4,1.05],[-3.4,2.6,.9],[12,-14,3.4],[-13,-14,3.6],[3.2,2.4,.8]];
const alto=(x,z)=>{let y=-(x*x+(z+2)*(z+2))/150+.16*sin(x*.9+1.3)*cos(z*.7)+.07*sin(x*2.3+z*1.7);for(const[a,b,r]of CR){const d=hypot(x-a,z-b)/r;if(d<1.5)y+=d<1?-.34*r*.5*(1-d*d*d*d)+.1*r*d*d:.1*r*max(0,1-(d-1)/.5)}const c=hypot(x,z+.4);return c<2.4?mz(y,0,S(2.4,1.2,c)):y};
const suelo=(()=>{const n=74,L=64,P=[],V=[],C=[];const g=(i,j)=>{const u=i/n*2-1,w=j/n;const x=u*(8+w*34)+(R()-.5)*.25,z=9-w*w*L-(w*8)+(R()-.5)*.25;return[x,alto(x,z),z]};for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)P.push(g(i,j));
 const c=new T3.Color();for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=P[j*(n+1)+i],b=P[j*(n+1)+i+1],d=P[(j+1)*(n+1)+i],e=P[(j+1)*(n+1)+i+1];for(const t of[[a,b,e],[a,e,d]]){const q=.62+R()*.1;c.setRGB(q*.95,q*.94,q*1.06);for(const p of t){V.push(...p);C.push(c.r,c.g,c.b)}}}
 const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(V,3));G.setAttribute('color',new T3.Float32BufferAttribute(C,3));G.computeVertexNormals();const m=new T3.Mesh(G,new T3.MeshLambertMaterial({vertexColors:true}));es.add(m);return m})();
es.fog=new T3.Fog(0x0c0b26,16,64);
const am=new T3.HemisphereLight(0x8a93d8,0x2c2748,.62);es.add(am);const di=new T3.DirectionalLight(0xbfc8ff,.42);di.position.set(-6,9,8);es.add(di);const LE=new T3.PointLight(0xffd27a,0,70,1.4);es.add(LE);
const fac=(r,d,cs,jit)=>{const g=new T3.IcosahedronGeometry(r,d),q=g.index?g.toNonIndexed():g,p=q.attributes.position,M={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(3)).join();const f=M[k]||(M[k]=1+(R()-.5)*jit);p.setXYZ(i,p.getX(i)*f,p.getY(i)*f*.85,p.getZ(i)*f)}q.computeVertexNormals();return new T3.Mesh(q,new T3.MeshLambertMaterial({color:cs}))};
const RO=[];for(const[x,z,r]of[[-3.1,-1.9,.42],[3.3,-2.6,.55],[-2.4,1.1,.2],[2.6,.9,.24],[-4.6,-4.2,.7],[5.2,-5.4,.8],[1.2,-3.4,.22],[-1.4,-4.4,.28],[3.9,-.4,.2],[-3.9,.5,.24]]){const m=fac(r,1,0x9a98ab,.34);m.position.set(x*mz(.75,1,min(1,innerWidth/innerHeight)),0,z);m.position.y=alto(m.position.x,z)+r*.35;m.rotation.set(R()*3,R()*6,0);es.add(m);RO.push({m,p:m.position.clone(),r,t:17+R()*4,w:[R()*4-2,R()*4-2]})}
/* bandera */
const BA=new T3.Group(),TE=(()=>{const g=new T3.PlaneGeometry(1.15,.76,12,6);g.translate(.575,0,0);return new T3.Mesh(g,new T3.MeshLambertMaterial({side:2,emissive:0x2a2a34,map:lz(192,128,(x)=>{for(let i=0;i<6;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#1b1a22':'#f6f3ea';x.fillRect(i*32,j*32,32,32)}})}))})();
{const p=new T3.Mesh(new T3.CylinderGeometry(.032,.04,2.5,7),new T3.MeshLambertMaterial({color:0xcfd2de,emissive:0x5a5c70}));p.position.y=1.25;const b=new T3.Mesh(new T3.SphereGeometry(.075,8,6),new T3.MeshLambertMaterial({color:0xe8b93a}));b.position.y=2.55;TE.position.set(.03,2.08,0);BA.add(p,b,TE);es.add(BA)}
const TE0=TE.geometry.attributes.position.array.slice();
const sombra=(s)=>{const m=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.MeshBasicMaterial({map:luz,color:0x06061a,transparent:true,opacity:.75,depthWrite:false,fog:false}));m.rotation.x=-PI/2;m.scale.set(s,s*.6,1);m.renderOrder=2;es.add(m);return m};
/* ---------- la estrella, la supernova y el agujero negro ---------- */
const FI=new T3.Vector3(0,18.6,-31);let ST=[],NV=null,CO={},LK=null,CA=null,TXS={};
const HA=spr(luz,0xffc95a,1),HB=spr(luz,0xffffff,1);HA.renderOrder=5;HB.renderOrder=9;
const anT=lz(256,256,(x,s)=>{const g=x.createRadialGradient(128,128,84,128,128,127);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.62,'rgba(255,255,255,.12)');g.addColorStop(.86,'rgba(255,255,255,1)');g.addColorStop(.93,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,s,s)});
const AN=[0xfff0c0,0xffa04a,0xc06bff,0x6fd0ff].map(c=>{const s=spr(anT,c,1);s.visible=false;s.renderOrder=8;return s});let ani=0;const ONDA=(t,esc,dur,op=1)=>{const s=AN[ani=(ani+1)%AN.length];s.k={t,esc,dur,op};s.visible=true};
const dT=lz(1024,1024,(x,s)=>{x.translate(512,512);const im=x;for(let i=0;i<1500;i++){const r=190+Math.pow(R(),1.35)*315,a=R()*2*PI,l=.12+R()*.7,q=(r-190)/315;x.strokeStyle='hsla('+(q<.25?48-q*40:q<.65?34-q*30:330-q*50)+',100%,'+(q<.15?88:q<.5?64:55)+'%,'+(.1+.62*(1-q)*R())+')';x.lineWidth=1+R()*5*(1-q*.4);x.beginPath();x.arc(0,0,r,a,a+l);x.stroke()}});
const AG=new T3.Group();const DI=new T3.Mesh(new T3.PlaneGeometry(2.7,2.7),new T3.MeshBasicMaterial({map:dT,transparent:true,depthWrite:false,fog:false,side:2,blending:T3.AdditiveBlending})),DJ=DI.clone();DJ.material=DI.material.clone();const dG=new T3.Group();dG.rotation.x=-1.12;dG.add(DI,DJ);DJ.scale.setScalar(.8);DJ.position.z=.02;AG.add(dG);
const NE=new T3.Mesh(new T3.SphereGeometry(.47,32,24),new T3.MeshBasicMaterial({color:0x000000,fog:false}));AG.add(NE);
const PH=new T3.Sprite(new T3.SpriteMaterial({map:lz(256,256,(x,s)=>{const g=x.createRadialGradient(128,128,70,128,128,126);g.addColorStop(0,'rgba(255,230,170,0)');g.addColorStop(.3,'rgba(255,238,200,1)');g.addColorStop(.42,'rgba(255,170,70,.75)');g.addColorStop(1,'rgba(200,60,140,0)');x.fillStyle=g;x.fillRect(0,0,s,s)}),transparent:true,depthWrite:false,fog:false,blending:T3.AdditiveBlending}));PH.scale.setScalar(1.62);AG.add(PH);AG.visible=false;AG.position.copy(FI);AG.rotation.z=.3;es.add(AG);[DI,DJ].forEach(m=>m.renderOrder=6);NE.renderOrder=7;PH.renderOrder=8;
/* estrellitas de cuatro puntas y estrellas fugaces */
const cuaT=lz(128,128,(x,s)=>{x.translate(64,64);const g=x.createRadialGradient(0,0,0,0,0,40);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(.4,'rgba(255,255,255,.16)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-64,-64,128,128);x.fillStyle='#fff';for(let i=0;i<2;i++){x.rotate(PI/2*i);x.beginPath();x.moveTo(-60,0);x.quadraticCurveTo(0,-5,60,0);x.quadraticCurveTo(0,5,-60,0);x.fill()}x.beginPath();x.arc(0,0,8,0,7);x.fill()}),
 fugT=lz(256,16,(x)=>{const g=x.createLinearGradient(0,0,256,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.85,'rgba(200,225,255,.8)');g.addColorStop(1,'#fff');x.fillStyle=g;x.beginPath();x.moveTo(0,8);x.lineTo(248,2);x.arc(248,8,6,-PI/2,PI/2);x.closePath();x.fill()});
const LUC=[[-.86,.86,1.5],[-.28,.93,1.1],[.3,.9,1.6],[.9,.93,1],[-.33,.62,1],[.34,.66,.9],[-.93,.5,1.1],[.94,.47,1.4],[-.42,.38,.8],[.38,.4,.9],[-.2,.5,.6],[.2,.02,.7],[-.24,.04,.8],[-.92,.2,.8],[.95,.12,.8],[.36,.12,.6],[-.5,.02,.7],[.14,.78,.7],[-.62,.97,.8],[.62,.97,.7],[-.08,-.1,.6],[.3,-.08,.7],[-.94,-.06,.9],[.93,-.12,.7]].map(([u,v,k],i)=>({u,v,k:k*1.5,d:58+R()*20,w:1.6+R()*3,t:15+i*.27+R()*.4,s:spr(cuaT,[0xffffff,0xffe9b4,0xc4dcff,0xf6c8ff][i%4],1)}));
const FUG=[[.9,.95,-1.1,-.55,1.1,.8],[-.95,.7,.9,-.4,2.6,.75],[.4,.98,-.9,-.5,3.7,.7],[-.7,.98,1.1,-.5,6.2,.7]].map(([u,v,a,b,t,l])=>{const s=spr(fugT,0xffffff,1);s.renderOrder=-38;s.visible=false;return{u,v,a,b,t,l,s}});
/* chispas sueltas (explosion) y rayas de luz que caen en espiral */
const CH=(()=>{const n=260,p=new Float32Array(n*3),c=new Float32Array(n*3),g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(p,3));g.setAttribute('color',new T3.BufferAttribute(c,3));const m=new T3.Points(g,new T3.PointsMaterial({map:luz,size:.9,vertexColors:true,transparent:true,depthWrite:false,fog:false,blending:T3.AdditiveBlending}));m.frustumCulled=false;m.renderOrder=9;es.add(m);const q=Array.from({length:n},()=>({l:0,m:1,x:0,y:0,z:0,a:0,b:0,c:0,r:1,g:1,u:1}));let i=0;return{m,q,echa:(x,y,z,a,b,c,l,col)=>{const e=q[i=(i+1)%n];Object.assign(e,{x,y,z,a,b,c,l,m:l,r:col[0],g:col[1],u:col[2]})},paso:dt=>{q.forEach((e,k)=>{if(e.l>0){e.l-=dt;e.x+=e.a*dt;e.y+=e.b*dt;e.z+=e.c*dt;const f=Math.exp(-dt*.7);e.a*=f;e.b*=f;e.c*=f;const w=max(0,e.l/e.m);p[k*3]=e.x;p[k*3+1]=e.y;p[k*3+2]=e.z;c[k*3]=e.r*w;c[k*3+1]=e.g*w;c[k*3+2]=e.u*w}else c[k*3]=c[k*3+1]=c[k*3+2]=0});g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true}}})();
const RY=(()=>{const n=150,v=new Float32Array(n*6),c=new Float32Array(n*6),g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(v,3));g.setAttribute('color',new T3.BufferAttribute(c,3));const m=new T3.LineSegments(g,new T3.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,fog:false,blending:T3.AdditiveBlending}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;es.add(m);const q=Array.from({length:n},(_,i)=>({u:R(),v:.24+R()*.34,a:R()*2*PI,r:10+R()*26,z:R(),s:i%3===0}));
 const P=(e,u,k)=>{const w=1-u;let x,y,z;if(e.s){const sx=cos(e.a)*7,sz=-4+sin(e.a)*9;x=mz(sx,FI.x,u*u);y=mz(alto(sx,sz),FI.y,Math.pow(u,1.5))+sin(u*PI)*1.5;z=mz(sz,FI.z,Math.pow(u,1.25))}else{const a=e.a+u*u*4.4,r=e.r*w;x=FI.x+cos(a)*r;y=FI.y+sin(a)*r*.75;z=FI.z+w*e.z*20}v[k]=x;v[k+1]=y;v[k+2]=z};
 return{m,paso:(dt,f)=>{m.visible=f>0;if(!m.visible)return;q.forEach((e,i)=>{e.u+=dt*e.v*(.5+f);if(e.u>1){e.u-=1;e.a=R()*2*PI}P(e,max(0,e.u-.05-.05*e.u),i*6);P(e,e.u,i*6+3);const w=min(1,e.u*5)*f,b=e.s?[.75,.72,.95]:[1,.86,.6];for(let k=0;k<3;k++){c[i*6+k]=0;c[i*6+3+k]=b[k]*w}});g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true}}})();
/* ---------- que hay en el cielo: en corro alrededor de la estrella, los planetas arriba y las islitas abajo ----------
   [celda, x, y (de -1 a 1 en la pantalla, medido desde la estrella), distancia, tamano (parte del ancho), segundo en que se lo traga] */
const OB=[[3,.60,.50,50,.33,15.3],[2,-.60,.52,46,.25,16.0],[4,.03,.66,40,.24,16.7],[0,-.70,.17,36,.36,17.3],[1,.70,.13,38,.27,17.9],[7,-.74,-.13,30,.2,18.4],[6,.76,-.16,29,.21,18.9],[9,-.46,-.34,25,.22,19.4],[5,.45,-.36,24,.22,19.9],[8,.02,-.26,31,.16,20.4]];
const VC=new T3.PerspectiveCamera(60,1,.1,400),FU=new T3.Vector3(),FR=new T3.Vector3();let BW=1,TN=1;
const mundo=(u,v,d,out)=>out.set(u,v,.5).unproject(VC).sub(VC.position).normalize().multiplyScalar(d).add(VC.position);
const encuadra=()=>{VC.fov=AS<1?66:54;VC.aspect=AS;VC.position.set(0,1.4,7.3);VC.lookAt(0,AS<1?7.3:5.2,-12);VC.updateProjectionMatrix();VC.updateMatrixWorld();TN=2*Math.tan(VC.fov*PI/360);BW=min(AS,.62);FU.copy(FI).project(VC);
 // la boca del agujero: un punto delante de el, para que todo se vea entrar por delante
 FR.copy(VC.position).sub(FI).normalize().multiplyScalar(5.6).add(FI)};
// con la pantalla tumbada el corro es mas ancho y mas bajo
const OH=[[.63,.24],[-.62,.26],[.25,.33],[-.36,.06],[.37,-.02],[-.68,-.27],[.68,-.31],[-.3,-.42],[.24,-.43],[0,-.33]];
const sitio=(i,bo,k,out)=>{const q=OB[i],h=AS<1?[q[1],q[2]]:OH[i];return mundo(FU.x+h[0]*k,FU.y+(h[1]+bo)*k,q[3],out)};
const T_PER=20.9,T_BAN=21.7,T_NOS=22.8,T_FIN=26;
const carga=Promise.all([img('nova/cosas.webp'),img('luna/laika.webp'),img('mapa/estrella.webp'),img(o.piel)]).then(([a,b,c,d])=>{
 const t=corta(a,320,320,10);OB.forEach(q=>{const s=spr(t[q[0]]);s.renderOrder=q[3]<-28?-20:-10;q.s=s});
 TXS.l=corta(b,300,320,8);LK=spr(TXS.l[0]);LK.center.set(.5,.05);LK.renderOrder=20;LK.o=sombra(1.1);
 const e=corta(c,420,420,4);ST=[0,1,2].map(i=>{const s=spr(e[i]);s.renderOrder=7;return s});NV=spr(e[3]);NV.renderOrder=7;NV.visible=false;
 const nc=o.n||6,w=d.naturalWidth/nc;TXS.c={};'S V1 E N V4 W'.split(' ').forEach((k,j)=>{const i=o.ix?o.ix[j]:j;TXS.c[k]=lz(w,d.naturalHeight,x=>x.drawImage(d,i*w,0,w,d.naturalHeight,0,0,w,d.naturalHeight))});CA=spr(TXS.c.N);CA.ar=w/d.naturalHeight;CA.center.set(.5,.03);CA.renderOrder=24;CA.o=sombra(1.7);talla();pinta(0,0)});
const v3=(x,y,z)=>new T3.Vector3(x,y,z);
/* camino en espiral hacia el agujero: gira alrededor del eje de la vista mientras se acerca */
const espi=(p,u,vu,out)=>{const e=u*u*(1.35-.35*u),r=1-e,a=e*vu,x=(p.x-FR.x),y=(p.y-FR.y);out.set(FR.x+(x*cos(a)-y*sin(a))*r*mz(1,min(1,AS*1.25),S(0,.3,e)),FR.y+(x*sin(a)+y*cos(a))*r,mz(p.z,FR.z,Math.pow(e,.8)));return e};
let hecho={},tm=0,ltb=0,lad=0,dest=0;const una=(k,f)=>{if(!hecho[k]){hecho[k]=1;f()}},A=v3(),B=v3();
const POP=[4.3,5.4,6.3,7.0,7.55,8.0,8.35,8.62,8.84,9.0];// cada vez mas seguidas
const traga=(i,g=1)=>una('g'+i,()=>{tm=max(tm,.12*g);dest=1;so(150,48,.3,.3*g,'sine');ru(.18,900,160,.16*g);ONDA(T_,7,.5,.6)});let T_=0;
function pinta(T,dt){T_=T;const X=SX;
 // --- la estrella sube y sube ---
 const u=S(0,4.1,T),sub=1-Math.pow(1-min(1,T/4.1),2.2);A.set(2.4*cos(T*1.25)*(1-u)*X,mz(2.6,FI.y,sub),mz(-7,FI.z,sub));
 let n=0;POP.forEach((t,i)=>{if(T>=t){n=i+1;una('p'+i,()=>{const f=(i+1)/POP.length;tm=max(tm,.05+.16*f);dest=max(dest,.45+.5*f);ONDA(T,5+9*f,.75,.9);so(210-9*i,60,.22,.3+.25*f,'sine');ru(.16+.1*f,2600,300,.18+.2*f);[1568,1175,880].forEach((h,j)=>so(h*(1-.03*i),h*.6,.12,.06,'triangle',j*.04));vib(18+4*i);for(let k=0;k<10+3*i;k++){const a=R()*2*PI,v=5+R()*9;CH.echa(A.x,A.y,A.z,cos(a)*v,sin(a)*v,(R()-.3)*6,.7+R()*.6,[1,.75-.4*f,.25])}})}});
 const cr=S(4.3,5.3,T)*(1-S(6.8,7.8,T)),ro=S(6.6,7.8,T),imp=S(9.05,9.42,T),ti=min(1,max(0,T-4.3)/4.6);
 let g=2.7+.0*u;const ul=n?POP[n-1]:0,pul=n&&T<9.05?.32*Math.exp(-(T-ul)*6):0;g=mz(2.5,4.4,u)*(1+.05*sin(T*5))*(1+.105*n+pul)*(1-imp)+.02;
 const jx=T>4.3&&T<9.4?(R()-.5)*.5*ti:0,jy=T>4.3&&T<9.4?(R()-.5)*.5*ti:0,vivo=T<9.5;
 ST.forEach((s,i)=>{s.visible=vivo;s.position.set(A.x+jx,A.y+jy,A.z+i*.02);s.scale.setScalar(g*(i===2?1.08:1));s.material.rotation=.16*sin(T*1.7)*(1-ti)+imp*7+(i===2?T*.35:0);s.material.opacity=i===0?1-S(4.3,4.9,T):i===1?cr:ro});
 HA.visible=T<9.5;HA.position.copy(A);HA.scale.setScalar(g*(2.5+.3*sin(T*7)));HA.material.color.setHSL(mz(.12,.03,ti),1,.6);HA.material.opacity=.55+.3*pul;
 if(T<4.2&&dt)for(let i=0;i<2;i++)CH.echa(A.x+(R()-.5)*.7,A.y-.6,A.z+.1,(R()-.5)*1.4,-2.5-R()*2,(R()-.5),.7+R()*.6,[1,.82,.35]);
 if(T<4.2)[0,.5,1,1.5,2,2.5,3,3.5].forEach((t,i)=>{if(T>=t)una('s'+i,()=>so(660*Math.pow(1.122,i*2),660*Math.pow(1.122,i*2+1),.34,.08,'sine'))});
 if(T>5)una('ru',()=>{ru(4.2,70,520,.26);so(46,150,4.2,.22,'sawtooth')});if(T>9.05)una('imp',()=>so(1300,60,.36,.3,'sine'));
 // --- SUPERNOVA, a camara lenta ---
 if(T>9.8)una('bum',()=>{dest=2.2;tm=.9;so(120,24,2.4,1,'sine');so(60,30,2.6,.5,'triangle',.05);ru(3,3200,60,.75);ru(.16,8000,1500,.45);vib([120,40,200]);[0,.22,.5,.95].forEach((d,i)=>ONDA(T+d,52-i*9,3-.3*i,1));for(let i=0;i<190;i++){const a=R()*2*PI,b=Math.acos(2*R()-1),v=8+R()*24,c=[[1,.9,.55],[1,.5,.2],[.85,.35,1],[.4,.8,1]][i&3];CH.echa(FI.x,FI.y,FI.z,sin(b)*cos(a)*v,sin(b)*sin(a)*v,cos(b)*v*.8,1.8+R()*2,c)}});
 const nv=T-9.8,ex=nv>0?1-Math.exp(-nv*1.25):0,enc=S(13,14.5,T);NV.visible=nv>0&&enc<1;NV.position.copy(FI);NV.scale.setScalar(max(.01,(3+25*ex+1.2*nv)*(1-enc)));NV.material.rotation=nv*.09+enc*enc*6;NV.material.opacity=min(1,1.4-enc*.4);
 HB.visible=nv>0;HB.position.copy(FI);HB.scale.setScalar((14+20*Math.exp(-max(0,nv)*1.6))*(1-enc*.55));HB.material.opacity=max(0,.95*Math.exp(-max(0,nv)*.55)*(1-enc)+.16*enc);HB.material.color.setRGB(1,mz(.95,.72,enc),mz(.85,.5,enc));
 AN.forEach(s=>{const k=s.k;if(!k)return;const q=(T-k.t)/k.dur;s.visible=q>0&&q<1;if(s.visible){s.position.copy(T<9.5?A:FI);s.scale.setScalar(k.esc*(1-Math.pow(1-q,2.4))+.1);s.material.opacity=(1-q)*(1-q)*k.op}});
 // --- lo que queda: el agujero negro ---
 if(T>13)una('enc',()=>{so(1500,70,1.5,.16,'triangle');ru(1.5,3600,140,.26)});if(T>14.35)una('ag',()=>{tm=.35;so(66,32,1.4,.8,'sine');ru(.5,500,90,.4);vib([60,30,60]);so(38,64,T_FIN-14.3,.32,'sawtooth');ru(T_FIN-14.3,90,900,.3)});
 const b=T-14.2,ab=b<=0?0:b<.75?1.18*S(0,.75,b):1+.18*Math.exp(-(b-.75)*5)*cos((b-.75)*12),cer=S(T_NOS,T_FIN,T),tr=min(1,max(0,(T-14.6)/7));AG.visible=b>0;AG.scale.setScalar(max(.01,ab*(5.6+2.8*tr)+dest*.0));DI.rotation.z=T*1.15;DJ.rotation.z=T*1.9;DI.material.opacity=1;DJ.material.opacity=.75;PH.material.opacity=.85+.15*sin(T*9);AG.quaternion.copy(cam.quaternion);AG.rotateZ(.32);
 RY.paso(dt,b>0?min(1,b/1.2)*(.55+.45*tr):0);CH.paso(dt);
 // --- planetas e islitas ---
 // la onda los aparta (la explosion queda limpia) y al cerrarse vuelven a su sitio
 const emp=nv>0?S(0,.55,nv)*(1-S(12.9,14.7,T)):0,rNV=NV.visible?NV.scale.x*.36/(FI.distanceTo(VC.position)*TN*AS):0;
 OB.forEach((q,i)=>{const s=q.s;if(!s)return;const f=T-q[5],DU=2.3,bo=.013*sin(T*.9+i*1.7),tam=q[4]*q[3]*TN*BW;sitio(i,bo,1+.95*emp,B);s.visible=f<DU;if(!s.visible){traga(i,.5+q[4]*2);return}
  const an=S(q[5]-1.4,q[5],T);s.renderOrder=b>0?12+i*.1:-30-q[3]*.1;
  if(f<=0){s.position.copy(B);if(an>0){s.position.lerp(FR,.05*an);s.position.x+=(R()-.5)*.012*q[3]*an;s.position.y+=(R()-.5)*.008*q[3]*an}s.scale.set(tam*(1+.1*an),tam*(1-.06*an),1);s.material.rotation=.05*sin(T*.6+i)+.5*emp*(q[1]<0?1:-1)*(i%3?.6:1);const rr2=AS<1?hypot(q[1],q[2]/max(.5,AS)):hypot(OH[i][0],OH[i][1]/AS)*(1+.95*emp);s.material.opacity=1-S(.02,.3,emp)*(1-S(rNV*.82,rNV*1.1,rr2));const h=1+.35*emp;s.material.color.setRGB(h,h*.95,h*.9);return}
  s.material.opacity=1;una('v'+i,()=>{so(300-i*14,620,.7,.1,'sine');ru(.8,260,1500,.12)});const w=f/DU,e=espi(B,w,(i&1?1:-1)*3.6,s.position),fin=S(.88,1,w),k=tam*(s.position.distanceTo(cam.position)/B.distanceTo(cam.position))*(1-.42*e)*(1-fin*.95),es2=1+.45*S(.45,.9,e)*(1-fin),dx=FR.x-s.position.x,dy=FR.y-s.position.y;s.scale.set(k/Math.sqrt(es2),k*es2,1);
  s.material.rotation=(i&1?1:-1)*e*4.5;s.material.color.setRGB(1+.2*e-fin*.7,1+.02*e-fin*.8,1-.14*e-fin*.7)});
 // --- estrellitas: parpadean, y al final tambien caen ---
 LUC.forEach((q,i)=>{const s=q.s,f=T-q.t;const br=.55+.45*sin(T*q.w+i*2.4),k=q.k*(.75+.4*br);if(f<0){mundo(q.u*(1+.35*emp),q.v,q.d,s.position);s.visible=true;s.scale.setScalar(k*q.d*.02);s.material.opacity=.45+.55*br;s.material.rotation=0;s.renderOrder=-40}
  else{const w=f/1.5;s.visible=w<1;if(!s.visible)return;mundo(q.u,q.v,q.d,B);const e=espi(B,w,2.6,s.position),a=Math.atan2(FR.y-s.position.y,FR.x-s.position.x);s.renderOrder=11;s.scale.set(k*q.d*.02*(1+2.4*e),k*q.d*.02*(1-.6*e),1);s.material.rotation=a+.9;s.material.opacity=1-S(.85,1,w)}});
 FUG.forEach(q=>{const u=(T-q.t)/q.l;q.s.visible=u>0&&u<1;if(q.s.visible){mundo(q.u+q.a*u,q.v+q.b*u,70,q.s.position);q.s.material.opacity=sin(u*PI)*.95;q.s.scale.set(11*min(1,u*3),.38,1);q.s.material.rotation=Math.atan2(q.b,q.a*AS)}});
 // --- piedras y polvo ---
 RO.forEach((q,i)=>{const f=T-q.t;if(f<=0){q.m.position.copy(q.p);q.m.position.y+=b>1?abs(sin(T*17+i))*.05*tr:0;return}const w=f/2.1;q.m.visible=w<1;if(q.m.visible){const e=espi(q.p,w,3,q.m.position);q.m.scale.setScalar(1-e*.9);q.m.rotation.x+=dt*q.w[0]*2;q.m.rotation.y+=dt*q.w[1]*2}});
 // --- Laika ---
 const lx=-1.75*max(.72,min(1,X)),lz0=-.7;if(LK){const f=T-T_PER,ti2=S(16.6,T_PER,T);let c=T<1.2?0:T<2.6?1:T<9.8?(T%3<2.6?2:1):4,y=alto(lx,lz0),x=lx,z=lz0;LK.visible=f<2.2;LK.o.visible=f<.3;
  if(nv>0&&nv<1.1){y+=.35*sin(min(1,nv/.45)*PI);x-=.18*S(0,.4,nv)}
  if(b>.8){c=floor(T*9)%2?5:6;const g2=(T*3)%1;x+=.35*ti2+.05*sin(T*31);z-=1.5*ti2;y=alto(x,z)+.05*g2}
  LK.material.map=TXS.l[c];if(f>0){una('la',()=>{[0,.2].forEach(t=>{so(620,300,.1,.2,'sawtooth',t);ru(.07,1500,600,.12,t)});so(500,1100,.9,.1,'sine',.35)});A.set(x,y,z);const w=f/2.2,e=espi(A,w,-3.4,LK.position);LK.position.y+=.9*sin(min(1,w*2)*PI)*(1-e);LK.material.rotation=-w*9;LK.scale.setScalar(1.75*(1+.9*e)*(1-S(.86,1,w)*.95));LK.renderOrder=26;LK.center.set(.5,.45);if(w>=1)traga('L',1)}else{LK.center.set(.5,.05);LK.position.set(x,y,z);LK.material.rotation=b>1?.12*ti2+.03*sin(T*23):0;LK.scale.setScalar(1.75);[15.4,17.4,18.9].forEach((t,i)=>{if(T>t)una('gu'+i,()=>{so(580,290,.1,.2,'sawtooth');ru(.07,1500,600,.12)})})}
  LK.o.position.set(x,alto(x,z)+.03,z+.02)}
 // --- bandera ---
 {const bx=2.0*max(.66,min(1,X)),bz=-1.5,f=T-T_BAN,by=alto(bx,bz)-.05,ti3=S(14.8,T_BAN,T),p=TE.geometry.attributes.position,fu=nv>0&&nv<2.4?1.6*Math.exp(-nv*.9):.25+1.5*ti3;for(let i=0;i<p.count;i++){const x=TE0[i*3];p.array[i*3+2]=TE0[i*3+2]+sin(x*5-T*(5+9*fu))*.09*x*(1+fu);p.array[i*3+1]=TE0[i*3+1]+(b>0?.28*ti3*x*x:0)+sin(x*4-T*7)*.02}p.needsUpdate=true;TE.geometry.computeVertexNormals();
  if(f<=0){BA.visible=true;BA.scale.setScalar(1);BA.position.set(bx,by,bz);BA.rotation.set(-.42*ti3*(1+.12*sin(T*21)),nv>0&&nv<2.4?-.6*Math.exp(-nv):-.25+1.15*ti3,(nv>0&&nv<2?-.24*Math.exp(-nv*1.6)*cos(nv*9):0)+.05*ti3*sin(T*33))}
  else{una('ba',()=>{so(900,140,.12,.3,'square');ru(.14,4200,700,.35);tm=max(tm,.1)});const w=f/2;BA.visible=w<1;if(BA.visible){A.set(bx,by,bz);const e=espi(A,w,3.2,BA.position);BA.position.y+=1.1*sin(min(1,w*2.2)*PI)*(1-e);BA.rotation.set(-.42-f*3.4,.9+f*2,f*4.2);BA.scale.setScalar((1+.7*e)*(1-S(.86,1,w)*.95))}else traga('B',1)}}
 // --- nosotros ---
 if(CA){const f=T-T_NOS,al=2.35,t4=S(15.2,T_NOS,T);let k='N',x=0,y=0,z=.4,ro2=.02*sin(T*1.4),sy=1+.012*sin(T*2.6);
  if(T>3&&T<3.35){y=.42*sin((T-3)/.35*PI)}if(T>6.35&&T<7.5)k='V1';if(T>7.5&&T<8.3)k='S';if(T>8.3&&T<9.8)k='N';
  if(nv>0&&nv<2){const h=Math.exp(-nv*2.4);z+=1.15*S(0,.35,nv)*(1-S(1.1,2,nv));ro2=.26*sin(min(1,nv*2)*PI)*h*2;y=.55*sin(min(1,nv/.55)*PI)}
  if(b>.5){const pa=(T*.8)%1;const pas=floor((T-14.7)/1.05);k=['N','S','V4','S','E','S','W','S'][max(0,pas)%8];z=mz(.4,-2.1,t4)+.22*sin(T*5.5)*(1-t4*.5);x=.09*sin(T*37)*t4+.3*sin(T*1.7)*t4;ro2=.16*sin(T*3.1)*t4+.04*sin(T*41)*t4;sy=1+.08*t4+.03*sin(T*19)*t4;if(pas!==lad&&f<0){lad=pas;ru(.22,1500,420,.2);so(130,90,.14,.16,'triangle')}}
  const gy=alto(x,z);if(f>0){una('no',()=>{so(300,1500,1.3,.18,'sine');so(200,60,2.8,.3,'sawtooth',.2);ru(2.9,300,5200,.42);vib([40,30,40,30,300])});const w=min(1,f/2.65);CA.visible=w<1;A.set(x,gy,z);k=['N','E','S','W'][floor(f*5.5)%4];const e=espi(A,w,3.3,CA.position);CA.position.x*=mz(1,min(1,AS*1.5),sin(min(1,w*1.5)*PI));CA.position.y+=1.6*sin(min(1,w*1.8)*PI)*(1-e);CA.center.set(.5,.45);CA.material.rotation=ro2-f*f*2.6;const e3=(1-Math.pow(e,5)*.6)*(1-S(.84,1,w)*.96);CA.scale.set(al*CA.ar*e3*(1-.35*e*e),al*e3*(1+.6*e*e),1);CA.o.material.opacity=.75*max(0,1-f*3)}
  else{CA.visible=true;CA.center.set(.5,.03);CA.position.set(x,gy+y,z);CA.material.rotation=ro2;CA.scale.set(al*CA.ar*(2-sy),al*sy,1);CA.o.material.opacity=.75*max(.2,1-y)}
  CA.material.map=TXS.c[k];CA.o.position.set(x,gy+.03,z+.02)
  // --- camara ---
  const s1=S(.2,3.8,T),s2=S(14,16.5,T),v=max(0,f)/(T_FIN-T_NOS),w=v*v*v*v*.94;cam.fov=(AS<1?mz(58,66,s1):mz(46,54,s1))+44*S(.35,1,v);const px=.55*(1-s1)+.25*sin(T*.3),py=mz(1.35,1.15,s1)+.25*s2,pz=mz(5.6,6.6,s1)+.7*s2;cam.position.set(px,py,pz);if(v>0){A.copy(CA.position);A.z+=6-2.2*v;A.y-=.5;cam.position.lerp(A,S(.06,.6,v)*.96);cam.position.lerp(A.copy(FR).sub(FI).multiplyScalar(.8).add(FI),S(.8,1,v)*.97)}
  B.set(0,mz(2.3,AS<1?7.3:5.2,s1)+.2*s2,-12);if(v>0){B.lerp(FI,S(0,.45,v));B.lerp(CA.position,.5*S(0,.25,v)*(1-S(.8,1,v)))}const q=tm;cam.position.x+=(R()-.5)*q;cam.position.y+=(R()-.5)*q;cam.lookAt(B);cam.rotateZ(.035*sin(T*.7)*s2+(b>0?.02*sin(T*2.3)*tr:0)+1.7*w);cam.updateProjectionMatrix()}
 tm*=Math.exp(-dt*3.2);if(tm<.004)tm=0;if(b>1)tm=max(tm,.018+.05*tr);dest*=Math.exp(-dt*(T<9.8?5:1.5));
 // --- luz ---
 LE.position.copy(T<9.8?A.set(2.4*cos(T*1.25)*(1-u)*X,mz(2.6,FI.y,sub),mz(-7,FI.z,sub)):FI);if(T<9.5){LE.position.z+=2;LE.intensity=(1.6+1.6*ti+2*pul)*(1-imp);LE.color.setHSL(mz(.12,.03,ti),1,.62)}else{LE.intensity=nv>0?max(1.15,5*Math.exp(-nv*.6))*(1+.12*sin(T*13)):0;LE.color.setRGB(1,mz(.92,.62,enc),mz(.8,.42,enc))}
 LE.distance=95;am.intensity=.62-.16*enc+(nv>0?.5*Math.exp(-nv*.8):0);
 const fl=nv>0?max(0,min(1,1.25*Math.exp(-nv*1.9))):T<9.5?min(.55,dest*.1*(T>4.2)):0,bk=max(1-S(.05,.5,T),S(T_FIN-.36,T_FIN,T));bl.style.background=bk>0?'#000':'#fff';bl.style.opacity=bk>0?bk:fl.toFixed(3);sm.style.opacity=T>1.5&&T<T_FIN-1.5?(.38+.32*sin(T*2.6)).toFixed(2):0;
 rr.render(es,cam)}
let t=0,ul=0,raf=0,muerto=false,man=false;const fin=s=>{if(muerto)return;muerto=true;if(!s){cancelAnimationFrame(raf);bl.style.background='#000';bl.style.opacity=1;o.fin();return}cancelAnimationFrame(raf);bl.style.transition='opacity .22s';bl.style.background='#000';bl.style.opacity=1;setTimeout(()=>o.fin(),240)};
const paso=dt=>{if(muerto)return;t+=dt;pinta(t,dt);if(t>=T_FIN)fin()};
const f=n=>{if(muerto||man)return;const d=min(.05,(n-ul)/1000||0);ul=n;try{paso(d)}catch(e){console.error(e);fin();return}raf=requestAnimationFrame(f)};
const al=()=>{talla()};addEventListener('resize',al);R_.addEventListener('pointerdown',e=>{e.stopPropagation();if(t>1.2)fin(1)});
return{carga,empieza(){ul=performance.now();raf=requestAnimationFrame(f)},mano(){man=true},paso,ir(x){t=x;pinta(t,.016)},get t(){return t},quita(){muerto=true;cancelAnimationFrame(raf);removeEventListener('resize',al);es.traverse(m=>{m.geometry&&m.geometry.dispose();if(m.material){m.material.map&&m.material.map.dispose();m.material.dispose()}});rr.dispose();try{rr.forceContextLoss()}catch(_){}R_.remove()}}};
