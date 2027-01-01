/* ===== Animacion de la pantalla principal =====
   Escenarios de lado en bucle, dibujados con WebGL detras del menu. Los numeros se cambian en ajustes.js.
   Todo se mide en "unidades": 440 es el hueco que hay entre el titulo y el boton de Campana, sea cual sea la pantalla. */
window.Inicio=function(op){
'use strict';
const AJ=op.ajustes,RAIZ=op.raiz||'inicio/',cv=op.canvas,QUIETO=!!op.quieto;
const at={alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power',preserveDrawingBuffer:!!op.fotos};
let gl=cv.getContext('webgl2',at);const G2=!!gl;gl=gl||cv.getContext('webgl',at);if(!gl)return null;
const {sin,cos,abs,min,max,PI,floor,ceil,round,exp,atan,pow}=Math,R=Math.random,mz=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,S=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const azar=n=>{const x=sin(n*127.1+311.7)*43758.5453;return x-floor(x)},envu=(x,l)=>((x%l)+l)%l;
const MU=(m,k)=>AJ.mundos[m][k];

/* ---------- dibujar: un solo programa y todo en cuadrilateros ---------- */
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p,t;attribute vec4 c;uniform vec4 e;varying vec2 v;varying vec4 k;void main(){v=t;k=c;gl_Position=vec4(p.x*e.x+e.z,p.y*e.y+e.w,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;varying vec4 k;uniform sampler2D s;void main(){gl_FragColor=texture2D(s,v)*k;}'));
gl.bindAttribLocation(pr,0,'p');gl.bindAttribLocation(pr,1,'t');gl.bindAttribLocation(pr,2,'c');gl.linkProgram(pr);gl.useProgram(pr);
const uE=gl.getUniformLocation(pr,'e'),N=3000,D=new Float32Array(N*4*8),bv=gl.createBuffer(),bi=gl.createBuffer(),ix=new Uint16Array(N*6);
for(let i=0;i<N;i++)ix.set([i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2],i*6);
gl.bindBuffer(gl.ARRAY_BUFFER,bv);gl.bufferData(gl.ARRAY_BUFFER,D.byteLength,gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,bi);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
[[0,2,0],[1,2,8],[2,4,16]].forEach(([i,n,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,o)});
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
let nq=0,tx=null;
const suelta=()=>{if(nq){gl.bufferSubData(gl.ARRAY_BUFFER,0,D.subarray(0,nq*32));gl.drawElements(gl.TRIANGLES,nq*6,gl.UNSIGNED_SHORT,0);nq=0}};
const usa=t=>{if(t!==tx){suelta();tx=t;gl.bindTexture(gl.TEXTURE_2D,t.g)}else if(nq>=N-1)suelta()};
// color: [r,g,b,a]; b = brillo (1 = suma luz en vez de tapar)
const pto=(i,x,y,u,v,c,b)=>{const a=c[3];D[i]=x;D[i+1]=y;D[i+2]=u;D[i+3]=v;D[i+4]=c[0]*a;D[i+5]=c[1]*a;D[i+6]=c[2]*a;D[i+7]=a*(1-b)};
const BL=[1,1,1,1],NADA=undefined;
// esquinas: arriba-izq, arriba-der, abajo-izq, abajo-der
function cuad(t,x0,y0,x1,y1,x2,y2,x3,y3,u0,v0,u1,v1,c0=BL,c1=c0,c2=c0,c3=c1,b=0){usa(t);const i=nq*32;pto(i,x0,y0,u0,v0,c0,b);pto(i+8,x1,y1,u1,v0,c1,b);pto(i+16,x2,y2,u0,v1,c2,b);pto(i+24,x3,y3,u1,v1,c3,b);nq++}
const rect=(t,x,y,w,h,u0=0,v0=0,u1=1,v1=1,c0,c1,c2,c3,b)=>cuad(t,x,y,x+w,y,x,y+h,x+w,y+h,u0,v0,u1,v1,c0,c1,c2,c3,b);
const caja=(x,y,w,h,a,b=a)=>rect(LISO,x,y,w,h,0,0,1,1,a,a,b,b);
// sprite anclado: (ax,ay) es el punto de la imagen que va en (x,y); se escala y gira alrededor de el
function spr(t,x,y,w,h,ax,ay,rot,c0=BL,c1=c0,c2=c0,c3=c1,b=0,u0=0,v0=0,u1=1,v1=1){const s=sin(rot),k=cos(rot),a=-w*ax,d=w*(1-ax),e=-h*ay,f=h*(1-ay);cuad(t,x+a*k-e*s,y+a*s+e*k,x+d*k-e*s,y+d*s+e*k,x+a*k-f*s,y+a*s+f*k,x+d*k-f*s,y+d*s+f*k,u0,v0,u1,v1,c0,c1,c2,c3,b)}
const luz=(t,x,y,w,h,c,rot=0,b=1)=>spr(t,x,y,w,h,.5,.5,rot,c,NADA,NADA,NADA,b);

/* ---------- texturas ---------- */
const TX={};
function textura(im,rep){const g=gl.createTexture(),t={g,w:im.width,h:im.height},P=(k,v)=>gl.texParameteri(gl.TEXTURE_2D,k,v);suelta();tx=null;gl.bindTexture(gl.TEXTURE_2D,g);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
 const q=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;P(gl.TEXTURE_WRAP_S,q);P(gl.TEXTURE_WRAP_T,q);P(gl.TEXTURE_MAG_FILTER,gl.LINEAR);if(G2||rep){gl.generateMipmap(gl.TEXTURE_2D);P(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else P(gl.TEXTURE_MIN_FILTER,gl.LINEAR);return t}
const pinta=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const pide=(n,url)=>TX[n]||(TX[n]={p:new Promise(si=>{const im=new Image();im.onload=()=>{(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(()=>{Object.assign(TX[n],textura(im,/tierra/.test(n)));si(1)})};im.onerror=()=>{TX[n].mal=1;console.warn('inicio: falta',n);si(0)};im.src=url||op.dentro&&op.dentro[n]||RAIZ+n+'.webp'})});
const ok=n=>!!(TX[n]&&TX[n].g);
const LISO=textura(pinta(4,4,x=>{x.fillStyle='#fff';x.fillRect(0,0,4,4)})),
 LUZ=textura(pinta(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.45)');g.addColorStop(.7,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)})),
 BOLA=textura(pinta(64,64,x=>{const g=x.createRadialGradient(32,32,18,32,32,31);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)})),
 // nubecita de dibujos: cuatro bolas con sombra abajo
 NUBE=textura(pinta(128,128,x=>{[['#c9d3e2',4],['#fff',-3]].forEach(([c,d])=>{x.fillStyle=c;[[42,70,28],[84,72,30],[62,48,30],[64,84,26]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b+d,r,0,7);x.fill()})})})),
 GOTA=textura(pinta(64,64,x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(32,3);x.bezierCurveTo(38,20,52,30,52,43);x.arc(32,43,20,0,PI);x.bezierCurveTo(12,30,26,20,32,3);x.fill();x.fillStyle='#bfe9ee';x.beginPath();x.arc(36,46,11,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(32,42,11,0,7);x.fill()})),
 CHISPA=textura(pinta(64,64,x=>{x.fillStyle='#fff';x.translate(32,32);for(let i=0;i<2;i++){x.rotate(PI/2*i);x.beginPath();x.moveTo(-31,0);x.quadraticCurveTo(0,-3.5,31,0);x.quadraticCurveTo(0,3.5,-31,0);x.fill()}x.beginPath();x.arc(0,0,5,0,7);x.fill()})),
 // nubes de facetas para los cielos
 NUBES=[1,2,3].map(s=>textura(pinta(512,200,x=>{const P=[];for(let i=0;i<=9;i++){const u=i/9;P.push([20+u*472,150-(sin(u*PI)*88*(.62+.5*azar(s*9+i))+6)])}const B=[[492,158],[380,172],[250,176],[120,170],[20,158]],c=[256,132];
  const tri=(a,b,d,l)=>{x.fillStyle=x.strokeStyle='rgb('+[l*.97,l*.985,l].map(q=>q*255|0)+')';x.lineWidth=1;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.lineTo(...d);x.closePath();x.fill();x.stroke()};
  for(let i=0;i<9;i++){const m=[mz(P[i][0],c[0],.45),mz(P[i][1],c[1]+14,.5)],m2=[mz(P[i+1][0],c[0],.45),mz(P[i+1][1],c[1]+14,.5)],l=.93+.07*azar(s+i*3);tri(P[i],P[i+1],m,l);tri(P[i+1],m2,m,l-.03);tri(m,m2,c,l-.05)}
  for(let i=0;i<4;i++)tri(B[i],B[i+1],c,.82+.07*azar(s*5+i));tri(P[9],B[0],c,.88);tri(P[0],B[4],c,.9)})));

/* ---------- medidas ---------- */
let W=0,H=0,K=1,vw=1,vh=1,SU=380,arriba=0,cal=1,fbo=null,T=0,sc=1000; // T = tiempo, sc = camino recorrido
function mide(){
 const w=innerWidth,h=innerHeight,m=op.medidas(),z=max(150,m.base-m.techo);const v0=vw;K=cl(z/440,.34,2.2);vw=w/K;if(vivo){sc+=(v0-vw)/2;if(C.dx===undefined)C.dx=0}vh=h/K;SU=m.base/K-60;arriba=m.techo/K;
 const d=min(devicePixelRatio||1,op.dpr||2)*cal,a=max(1,round(w*d)),b=max(1,round(h*d));if(W!==a||H!==b){cv.width=W=a;cv.height=H=b;fbo=null}
}
function lienzo(){if(fbo)return;const g=gl.createTexture(),P=(k,v)=>gl.texParameteri(gl.TEXTURE_2D,k,v);suelta();tx=null;gl.bindTexture(gl.TEXTURE_2D,g);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);P(gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);P(gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);P(gl.TEXTURE_MIN_FILTER,gl.LINEAR);P(gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,g,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);fbo={f,t:{g}}}

/* ---------- capas del fondo ---------- */
// tira que se repite sin fin; y = pie de la tira; dy(x) la hace ondular
function tira(n,par,y,e,c=BL,c2=c,dy){if(!ok(n))return;const t=TX[n],w=t.w*e,h=t.h*e;let x=-envu(sc*par,w);for(;x<vw;x+=w)if(!dy)rect(t,x,y-h,w+.6,h,0,0,1,1,c,c,c2,c2);else for(let i=0,Q=32;i<Q;i++){const a=x+w*i/Q,b=x+w*(i+1)/Q;if(b<0||a>vw)continue;const ya=dy(a),yb=dy(b);cuad(t,a,y-h+ya,b+.5,y-h+yb,a,y+ya,b+.5,y+yb,i/Q,0,(i+1)/Q,1,c,c,c2,c2)}}
const cielo=(a,b,c,p=.6)=>{const y=(SU-60)*p;caja(0,0,vw,y,a,b);caja(0,y,vw,SU-60-y,b,c);caja(0,SU-60,vw,vh-SU+60,c)};
const cieloImg=n=>{if(!ok(n))return;const t=TX[n],h=SU+40,e=max(h/t.h,(vw+90)/t.w),w=t.w*e;rect(t,(vw-w)/2+34*sin(T*AJ.capas.cielo*3.3),min(0,h-t.h*e),w,t.h*e)};
const nubes=(L,vel,par,a,b)=>NUBES.forEach((n,i)=>{const [,y,w]=L[i],mw=max(...L.map(q=>q[2])),v=max(vw+mw,L.reduce((q,o)=>q+o[2]+46,0)),x=(L[i][0]-L[0][0])/1.32;rect(n,envu(v*(x+.1)-sc*par-T*vel,v)-mw,arriba+y,w,w*.39,0,0,1,1,a,a,b||a,b||a)});
const sol=(x,y,r,h,c)=>{luz(LUZ,x,y,h,h,c,0,.12);luz(BOLA,x,y,r,r,[1,1,.92,1],0,0)};

/* ---------- colinas ---------- */
const alto=(m,x)=>MU(m.id,'colinas')*AJ.colinas*(.58*sin(x/168+m.s)+.29*sin(x/91+m.s*2.3)+.13*sin(x/47.3+m.s*4.1));
const pend=(m,x)=>atan((alto(m,x+9)-alto(m,x-9))/18),piso=(m,x)=>SU+alto(m,x)+m.pisa;
function suelo(m){
 const nb=m.p+'-borde',nt=m.p+'-tierra';if(!ok(nb)||!ok(nt))return;const b=TX[nb],t=TX[nt];
 const e=m.eb,tw=b.w*e,n=max(40,round(tw/18)),dx=tw/n,i0=floor(sc/dx)-1,i1=ceil((sc+vw)/dx)+1,pad=46*e,hb=b.h*e,y0=hb-pad-30*e;
 // relleno: la textura va fija al mundo, no se dobla con la colina
 const [fw,fh]=m.ft,u0=floor(sc/fw),top=m.luz||BL,bot=m.hondo,ym=SU+170,va=y=>(y-SU)/fh;usa(t);
 for(let i=i0;i<i1;i++){const xa=i*dx,xb=xa+dx,ya=SU+alto(m,xa)+y0,yb=SU+alto(m,xb)+y0,a=xa-sc,c=xb-sc+.4,ua=xa/fw-u0,ub=xb/fw-u0;
  usa(t);let k=nq++*32;pto(k,a,ya,ua,va(ya),top,0);pto(k+8,c,yb,ub,va(yb),top,0);pto(k+16,a,ym,ua,va(ym),bot,0);pto(k+24,c,ym,ub,va(ym),bot,0);
  if(vh>ym){usa(t);k=nq++*32;pto(k,a,ym,ua,va(ym),bot,0);pto(k+8,c,ym,ub,va(ym),bot,0);pto(k+16,a,vh,ua,va(vh),m.fin,0);pto(k+24,c,vh,ub,va(vh),m.fin,0)}}
 // borde: la banda de arriba, que sigue la colina sin cambiar de grosor
 for(let i=i0;i<i1;i++){const xa=i*dx,ya=SU+alto(m,xa)-pad,yb=SU+alto(m,xa+dx)-pad,q=envu(i,n);cuad(b,xa-sc,ya,xa+dx-sc+.4,yb,xa-sc,ya+hb,xa+dx-sc+.4,yb+hb,q/n,0,(q+1)/n,1,top)}
}
/* objetos sobre las colinas: siempre los mismos en el mismo sitio, siguiendo la altura */
function fila(m){if(m.fi)return m.fi;const L=m.cosas,an=L.map(q=>q[1]*TX[q[0]].w/TX[q[0]].h),so=an.reduce((a,b)=>a+b,0),h=max(m.libre||96,m.hueco-so/L.length);let x=0;const c=an.map(w=>{const r=x+w/2;x+=w+h;return r});return m.fi={c,l:x}} // centros y largo de la vuelta
function pintaCosas(m){m.luces=[];const L=m.cosas;if(!L.length||!L.every(q=>ok(q[0])))return;const F=fila(m),n=L.length;
 for(let v=floor((sc-400)/F.l);v<=ceil((sc+vw+400)/F.l);v++)for(let j=0;j<n;j++){const i=v*n+j,wx=v*F.l+F.c[j],q=L[j];
  const t=TX[q[0]],h=q[1],w=h*t.w/t.h,y=SU+alto(m,wx)+q[2],a=pend(m,wx)*.6,X=wx-sc;if(X<-w-120||X>vw+w+120)continue;
  luz(LUZ,X,y,w*1.1,18,[0,0,.05,.34],a,0);spr(t,X,y,w,h,.5,1-3/t.h,a,m.obj||m.tinte||BL);
  if(q[3]){const [lx,ly,r,cr,cg,cb,br]=q[3],p=br*(.86+.14*sin(T*(7+envu(i,3))+i*2)+.06*sin(T*23+i)),s=sin(a),k=cos(a),ex=lx*w,ey=ly*h,gx=X+ex*k-ey*s,gy=y+ex*s+ey*k;m.luces.push([gx,gy,r,p,[cr,cg,cb]]);luz(LUZ,gx,gy,r*2,r*2,[cr,cg,cb,p*.62]);
   if(q[4]&&R()<.22*AJ.particulas)chis(m,gx+(R()-.5)*14,gy,'brasa')}}}
// el charco de luz que deja cada farol en el suelo
const charcos=m=>m.luces.forEach(([x,,r,p,c])=>{const X=x+sc;luz(LUZ,x,piso(m,X)+4,r*2.7,r*.62,[c[0],c[1],c[2],p*.34],pend(m,X))});

/* ---------- particulas ---------- */
function chis(m,x,y,tipo,k=1){if(m.pa.length>240||QUIETO)return;const a=R();
 const o=tipo==='nube'?{t:NUBE,vx:(R()-.5)*150*k,vy:-R()*46*k,g:-6,fr:3.2,v:.5+R()*.3,a0:9+R()*8,a1:26+R()*18*k,c:m.polvo,o:.95}
 :tipo==='brasa'?{t:LUZ,vx:-14+(R()-.5)*30,vy:-34-R()*52,g:-14,fr:.4,v:.8+R()*1.1,a0:7+R()*6,a1:1,c:a<.4?[1,.82,.34]:[1,.42,.1],o:1,b:1,z:1}
 :tipo==='grano'?{t:BOLA,vx:(R()-.5)*230*k,vy:-60-R()*150*k,g:520,fr:.5,v:.5+R()*.35,a0:3+R()*3.4,a1:2,c:m.grano,o:1}
 :tipo==='oro'?{t:CHISPA,vx:-26+(R()-.5)*34,vy:8+R()*26,g:26,fr:.8,v:.7+R()*.8,a0:9+R()*10,a1:2,c:a<.35?[1,.97,.78]:[1,.84,.32],o:1,b:.45,r:(R()-.5)*3}
 :tipo==='gota'?{t:GOTA,vx:(R()-.62)*230*k-20,vy:-(90+R()*230)*k,g:560,fr:.15,v:.75+R()*.5,a0:8+R()*10,a1:5,c:[.93,1,1],o:.95,dir:1}
 :tipo==='espuma'?{t:NUBE,vx:-20-R()*50*k,vy:-R()*26*k,g:36,fr:1.4,v:.6+R()*.6,a0:7+R()*7,a1:20+R()*12*k,c:[.94,1,1],o:.85}
 :{t:CHISPA,vx:(R()-.5)*90*k,vy:-(20+R()*70)*k,g:30,fr:.9,v:.8+R()*.8,a0:10+R()*9,a1:2,c:a<.5?[.75,.92,1]:[1,.9,.7],o:1,b:1,r:(R()-.5)*4};
 m.pa.push({x:x+sc,y,e:0,rot:R()*6,...o})}
const varias=(n,f)=>{n*=AJ.particulas;for(let i=0;i<n;i++)f(i)};
function mueve(m,dt){for(let i=m.pa.length;i--;){const p=m.pa[i];p.e+=dt;if(p.e>=p.v){m.pa.splice(i,1);continue}const f=exp(-p.fr*dt);p.vx*=f;p.vy=p.vy*f+p.g*dt;p.x+=p.vx*dt+(p.z?32*sin(p.e*6+p.rot)*dt:0);p.y+=p.vy*dt;if(p.r)p.rot+=p.r*dt}}
function pintaPa(m){for(const p of m.pa){const u=p.e/p.v,s=mz(p.a0,p.a1,p.a1>p.a0?1-(1-u)*(1-u):u),a=p.o*(u<.08?u/.08:1-S(.45,1,u)),x=p.x-sc;if(x<-60||x>vw+60)continue;
 // las gotas apuntan hacia donde van
 const r=p.dir?Math.atan2(p.vx,-p.vy):p.rot;luz(p.t,x,p.y,s,p.dir?s*(1+min(.9,abs(p.vy)/300)):s,[p.c[0],p.c[1],p.c[2],a],r,p.b||0)}}
// motas de ambiente: viven en la pantalla y vuelven a entrar por el otro lado
const motas=n=>Array.from({length:n},()=>[R(),R(),R(),R()]),cuantas=(L,n)=>min(L.length,round(n*AJ.particulas*cl(vw/420,1,2.4)));
function nieve(m,cap){const [n,s0,s1,vy,par,a]=[[46,1.8,3,26,.12,.75],[30,3.2,5.4,46,.55,.9],[11,9,16,82,1.5,.5]][cap],L=m.ni[cap],c=cuantas(L,n),k=cap===2?1.8:1;for(let i=0;i<c;i++){const q=L[i],s=mz(s0,s1,q[2])*k,x=envu(q[0]*(vw+80)-sc*par*(.8+q[3]*.4)-T*9*(cap+1)+sin(T*(.7+q[2])+q[3]*7)*9*(cap+1),vw+80)-40,y=envu(q[1]*(vh+60)+T*vy*(.75+q[3]*.5),vh+60)-30;luz(cap===2?LUZ:BOLA,x,y,s,s,[.93,.97,1,a],0,0)}}
function arena(m,del){const f=AJ.viento,L=m.ni[del?1:0],n=cuantas(L,del?16:30),ra=.55+.45*sin(T*.9);for(let i=0;i<n;i++){const q=L[i],v=(del?330:190)*f*(.7+q[3]*.6),x=envu(q[0]*(vw+160)-T*v-sc*(del?1.1:.6),vw+160)-80,y=SU-150+q[1]*(del?230:190)+sin(T*2.2+q[2]*9+x*.012)*9,w=(del?46:26)*(.5+q[2])*(.6+.6*f*ra);luz(LUZ,x,y,w,del?4.6:3.4,[1,.93,.74,(del?.75:.6)*ra],0,0)}}
function brasas(m,del){const L=m.ni[del?1:0],n=cuantas(L,del?16:34);for(let i=0;i<n;i++){const q=L[i],v=(del?58:30)*(.6+q[3]*.9),y=vh*.72-envu(q[1]*vh*.8+T*v,vh*.8),x=envu(q[0]*(vw+60)-sc*(del?1.1:.3)+sin(T*(1+q[2]*1.6)+q[0]*20)*15,vw+60)-30,s=(del?18:10)*(.6+q[2]*.9),a=(.55+.45*sin(T*(5+q[3]*7)+q[0]*30))*S(-20,vh*.16,y);luz(LUZ,x,y,s,s,[1,.45+q[2]*.35,.14,a])}}
function polvo(m,del){const L=m.ni[del?1:0],n=cuantas(L,del?16:38);for(let i=0;i<n;i++){const q=L[i],x=envu(q[0]*(vw+40)-sc*(del?.8:.06)-T*(3+q[2]*5),vw+40)-20,y=envu(q[1]*SU*1.05+sin(T*.4+q[3]*9)*8,SU*1.05),a=.35+.65*pow(.5+.5*sin(T*(1+q[3]*2.4)+q[2]*20),2),s=(del?10:14)*(.5+q[2]);luz(del?LUZ:CHISPA,x,y,s,s,[q[3]<.5?.75:1,.92,q[3]<.5?1:.78,a*(del?.6:.95)])}}

/* ---------- el caballo ----------
   8 posturas dibujadas; por codigo se estiran y aplastan ancladas en la base. Se elige la que mas se parece al aplastado de ese momento */
const POS=[[429,182],[277,277],[422,166],[381,150],[319,150],[371,150],[211,343],[389,178]],CW=372,CHH=453,AL=172;
const C={aire:false,x0:0,x1:0,t:0,P:0,ta:.7,ts:.46,imp:.7,n:0};
function deforma(){ // sy = alto (1 = normal), po = postura, hop = saltito del rebote, rot = giro propio
 const A=AJ.aplastado;if(!C.aire){const p=C.t/C.ts*.46,D=cl(A*.64*pow(C.imp,.75),0,.8);let sy,po,hop=0;
  if(p<.045)sy=mz(1+.2*A,1-D,S(0,.045,p));                                          // cae: tortita
  else if(p<.115)sy=1-D+.05*D*sin((p-.045)/.07*PI);
  else if(p<.215){sy=mz(1-D,1+.27*A,S(.115,.205,p));hop=9*A*sin((p-.115)/.1*PI*.5)} // rebota
  else if(p<.30){sy=mz(1+.27*A,1-.1*A,S(.215,.30,p));hop=9*A*(1-S(.215,.27,p))}
  else sy=mz(1-.1*A,1-cl(.52*A,0,.72),S(.30,.42,p));                                // se encoge para saltar
  po=sy<.6?6:sy<.82?1:sy>1.13?2:p<.25?7:0;return{sy,po,hop,rot:0}}
 const k=C.t/C.ta,sy=k<.3?mz(1+.46*A,1,S(0,.3,k)):k<.62?1-.05*A*sin((k-.3)/.32*PI):mz(1,1+.24*A,S(.62,.97,k));return{sy,po:k<.13?2:k<.4?3:k<.63?4:5,hop:0,rot:k<.04?0:mz(-.13,.12,S(.05,.95,k))}}
/* la corona de las 7 piezas: levita suelta sobre la cabeza y repite lo que hace el caballo 0,2 s despues, soltando brillitos.
   CAB = lo mas alto de la cabeza en cada postura (en la casilla de 372x453) */
let cor=false;const CAB=[[202,24],[206,176],[266,30],[248,70],[202,134],[252,82],[208,244],[228,64]];
function corona(m,x,y,g){ // x, y = la cabeza en la pantalla; g = giro del caballo
 if(!cor||piel||!ok('corona-7'))return;const wx=m.mar?x:x+sc;let q=m.cr;if(!q||T-q.t>.3||T<q.t||abs(wx-q.x)>300||QUIETO)q=m.cr={t:T,x:wx,y,g,H:[],n:0,r:0,w:0};
 const dt=T-q.t;q.t=T;q.H.push([T,wx,y,g]);while(q.H.length>2&&q.H[1][0]<=T-.14)q.H.shift(); // .14 de retraso y .06 de suavizado: 0,2 s
 const [a,c]=q.H,u=c?cl((T-.14-a[0])/(c[0]-a[0]||1)):0,v=i=>c?mz(a[i],c[i],u):a[i],f=1-exp(-dt/.06);q.x+=(v(1)-q.x)*f;q.y+=(v(2)-q.y)*f;q.g+=(v(3)-q.g)*f;
 // se queda atras, pero sin perderse: nunca se mete en la cabeza ni se va muy lejos
 const ex=44*Math.tanh((q.x-wx)/44),ey=q.y-y,hu=ey>0?max(4,13-ey*.25):13+95*Math.tanh(-ey/95),X=x+ex,Y=y-hu-3.5*sin(T*2.5),w=56,h=40;
 // al quedarse atras se inclina en contra del reloj (tambien al subir y al caer); cuando se para vuelve a su sitio con un balanceo, como un muelle
 const me=!m.mar&&!C.aire&&C.t>.07?0:-.5*Math.tanh((-ex+.45*abs(ey))/34);for(let i=0;i<2;i++){q.w+=((me-q.r)*210-q.w*17)*dt/2;q.r+=q.w*dt/2}const r=q.g*.35+q.r+.03*sin(T*1.7);
 luz(LUZ,X,Y-h*.45,118,92,[1,.78,.3,.42+.14*sin(T*2.9)],0,.75);spr(TX['corona-7'],X,Y,w,h,.45,.97,r);
 q.n+=dt*AJ.particulas*(9+min(22,(abs(ex)+abs(ey))*.3));while(q.n>1){q.n--;chis(m,X+(R()-.5)*w*.8,Y-R()*h*.8,'oro')}}
let piel=null; // otra skin puesta: su dibujo de lado
function posCab(m){if(!C.aire)return{x:C.x0,y:piso(m,C.x0),a:pend(m,C.x0),h:0};
 const k=C.t/C.ta,x=mz(C.x0,C.x1,k),y=mz(piso(m,C.x0),piso(m,C.x1),k)-C.P*4*k*(1-k);return{x,y,a:mz(pend(m,C.x0),pend(m,C.x1),S(.1,.9,k)),h:max(0,piso(m,x)-y)}}
function caballo(m){
 const q=posCab(m),d=deforma(),X=q.x-sc,pq=cl(1-q.h/230,.3,1);
 luz(LUZ,X,piso(m,q.x)+3,150*pq*(d.sy<1?1+(1-d.sy)*.6:1),26*pq,[...m.som,.62*pq],pend(m,q.x),0);
 // tinte del sitio y, si pasa cerca de un farol, calor por ese lado
 const T0=m.tinte||BL,col=(x,y)=>{let r=T0[0],v=T0[1],b=T0[2],z=0;for(const l of m.luces){const u=x-l[0],w=y-l[1],e=l[3]*1.15*exp(-(u*u+w*w*.5)/(l[2]*l[2]*1.9));z+=e}z=min(.85,z);return[mz(r,1.16,z),mz(v,.95,z),mz(b,.70,z),1]};
 const y=q.y-d.hop,rot=q.a*(C.aire?.8:1)+d.rot,sx=pow(d.sy,-.68);let t,w,h,u=[0,0,1,1],ay;
 if(piel&&ok(piel)){t=TX[piel];h=AL*.98*d.sy;w=AL*.98*t.w/t.h*sx;ay=.985}
 else{if(!ok('caballo'))return;t=TX.caballo;const p=POS[d.po],e=AL/429,su=!C.aire,c=d.po%4,f=d.po>>2;h=CHH*e*(su?d.sy*429/p[0]:d.sy);w=CW*e*(su?sx*182/p[1]:sx);u=[c/4+.001,f/2+.001,(c+1)/4-.001,(f+1)/2-.001];ay=1-4/CHH}
 spr(t,X,y,w,h,.5,ay,rot,col(X-w*.3,y-h*.85),col(X+w*.3,y-h*.85),col(X-w*.3,y-h*.1),col(X+w*.3,y-h*.1),0,...u);
 if(!piel){const [a,b]=CAB[d.po],p=(a/372-.5)*w,s=(b/453-ay)*h;corona(m,X+p*cos(rot)-s*sin(rot),y+p*sin(rot)+s*cos(rot),rot)}}
function andar(dt,ms){ // avanza el reloj del caballo; ms = escenarios con suelo que se estan viendo
 const m=ms[0],id=m.id,v=MU(id,'paso')*AJ.velocidad;C.t+=dt;
 if(!C.x0||abs(C.x0-sc-vw/2)>vw*1.5)Object.assign(C,{x0:sc+vw/2,x1:sc+vw/2,aire:false,t:0,ts:MU(id,'suelo')});
 if(!C.aire&&C.t>=C.ts){C.t-=C.ts;C.aire=true;C.ta=MU(id,'aire');op.salto&&op.salto(id,C.ta);C.P=MU(id,'salto')*AJ.salto*(.86+.28*R());C.x1=sc+vw/2+v*(C.ta-C.t+MU(id,'suelo')/2);ms.forEach(q=>varias(6,()=>chis(q,C.x0-sc+(R()-.5)*40,piso(q,C.x0),q.salpica,.6)))}
 else if(C.aire&&C.t>=C.ta){C.t-=C.ta;C.aire=false;const y0=piso(m,C.x0),y1=piso(m,C.x1);
  C.imp=cl((C.P+max(0,y1-y0)*1.2-max(0,y0-y1)*.5)/118,.45,1.35); // cuanto mas alta la caida, mas tortita
  C.x0=C.x1;C.ts=MU(id,'suelo');C.n++;op.cae&&op.cae(id,C.imp);
  ms.forEach(q=>{const y=piso(q,C.x0),X=C.x0-sc,z=C.imp;varias(9*z,i=>chis(q,X+(i%2?1:-1)*(30+R()*30),y-4,'nube',z));varias(12*z,()=>chis(q,X+(R()-.5)*90,y-6,q.salpica,z));q.hu.push([C.x0,T,z]);if(q.hu.length>9)q.hu.shift()})}}
const huellas=m=>{for(const [x,t,z] of m.hu){const a=1-S(1.2,3.4,T-t),X=x-sc,w=.8+z*.3,p=pend(m,x);if(a<=0||X<-80)continue;luz(BOLA,X,piso(m,x)+4,92*w,13,[m.huella[0],m.huella[1],m.huella[2],m.huella[3]*a],p,0);luz(BOLA,X,piso(m,x)+8,84*w,6,[1,1,1,.16*a],p,0)}};

/* ---------- islas ---------- */
const BAR={w:780,h:649,cab:[115,268,242,288],base:[254,540],agua:548,cx:392};
const B={y:0,vy:0,a:0,va:0,hy:0,hv:0,ha:0,hw:0,t:0,ola:-9,chap:0};
const racha=()=>AJ.viento*(.62+.38*sin(T*.83)+.22*sin(T*2.1+1)),esB=()=>min(.62,vw*.92/BAR.w);
const ola=()=>{const e=T-B.ola;return e<0||e>4.6?null:[vw/2+430-e*235,58*AJ.olas*S(0,.7,e)*(1-S(3.6,4.6,e))]};
const mar=x=>{let y=MU('islas','olas')*AJ.olas*(.62*sin(x/128-T*1.45)+.38*sin(x/67+T*1.05));const c=ola();if(c){const d=(x-sc-c[0])/118;y-=c[1]*(exp(-d*d)-.42*exp(-(d-1.7)*(d-1.7)*1.3))}return y};
function navega(dt,m){
 const x=sc+vw/2,y=mar(x),a=atan((mar(x+80)-mar(x-80))/160)*.95,e=esB()/.45,px=vw/2;
 B.t+=dt;if(B.t>1.9&&T-B.ola>AJ.olaGrande){B.ola=T;B.chap=0}
 B.vy+=((y-B.y)*95-B.vy*11)*dt;B.y+=B.vy*dt;B.va+=((a-B.a)*70-B.va*9)*dt;B.a+=B.va*dt;
 // el caballo sigue al barco con un pelin de retraso
 B.hv+=((B.y-B.hy)*120-B.hv*9)*dt;B.hy+=B.hv*dt;B.hw+=((B.a-B.ha)*46-B.hw*5.5)*dt;B.ha+=B.hw*dt;
 const c=ola();
 if(c&&!B.chap&&c[0]<px+95*e){B.chap=1;op.ola&&op.ola();varias(46,()=>chis(m,px+(120+R()*70)*e,SU+B.y-10,'gota',1.25));varias(16,()=>chis(m,px+(110+R()*80)*e,SU+B.y-6,'espuma',1.6))}
 if(c&&B.chap===1&&c[0]<px-70*e){B.chap=2;varias(34,i=>chis(m,px+(i%2?150:-150)*e+(R()-.5)*50,SU+B.y,'gota',1));varias(14,()=>chis(m,px+(R()-.5)*300*e,SU+B.y,'espuma',1.4))}
 // estela y rocio de proa, siempre
 const pr=dt*AJ.particulas;if(R()<pr*15)chis(m,px-165*e+(R()-.5)*20,SU+mar(x-165*e)+2,'espuma',1);if(R()<pr*10)chis(m,px+158*e,SU+mar(x+158*e)-2,'gota',.45);if(R()<pr*9)chis(m,px+150*e,SU+mar(x+150*e),'espuma',.8)}
function malla(t,u0,v0,u1,v1,w,h,nx,ny,f){for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=w*i/nx,X=w*(i+1)/nx,y=h*j/ny,Y=h*(j+1)/ny,a=f(x,y),b=f(X,y),d=f(x,Y),e=f(X,Y);cuad(t,a[0],a[1],b[0],b[1],d[0],d[1],e[0],e[1],mz(u0,u1,i/nx),mz(v0,v1,j/ny),mz(u0,u1,(i+1)/nx),mz(v0,v1,(j+1)/ny))}}
function barco(m){
 if(!['bar-atras','bar-frente','bar-vela'].every(ok))return;
 const e=esB(),X=vw/2,Y=SU+B.y+6,s=sin(B.a),k=cos(B.a),pon=(x,y)=>{const a=(x-BAR.cx)*e,b=(y-BAR.agua)*e;return[X+a*k-b*s,Y+a*s+b*k]},ra=racha();
 // el casco no se deforma nunca: es un solo rectangulo
 const pieza=n=>cuad(TX[n],...pon(0,0),...pon(BAR.w,0),...pon(0,BAR.h),...pon(BAR.w,BAR.h),0,0,1,1);
 pieza('bar-atras');
 // vela y bandera: los cuatro dibujos con viento, y encima se hinchan y ondean por malla
 const f=[0,1,2,3,2,1][floor(T*5.5)%6],u=f%2/2,v=(f>>1)/2;
 malla(TX['bar-vela'],u+.0005,v+.0005,u+.4995,v+.4995,BAR.w,BAR.h,13,13,(x,y)=>{let dx=0,dy=0;if(y>120&&y<445){const vy=(y-125)/315,h=sin(cl(vy)*PI)*S(300,420,x)*(1-S(600,700,x));dx=h*(15*(ra-.6)+3.5*sin(T*5.2-vy*5+x*.012)*ra);dy=h*3*sin(T*4.1+x*.02)*ra}
  if(y<90&&x<384){const w=cl((384-x)/115);dy=w*w*11*ra*sin(T*9.5+x*.05);dx=-w*5*(ra-.7)}return pon(x+dx,y+dy)});
 // el caballo, detras del borde del casco
 const [cx,cy,cw,ch]=BAR.cab,lag=cl((B.hy-B.y)/e,-22,22),la=cl(B.ha-B.a,-.2,.2),st=cl(-B.hv*.0011,-.07,.09),[bx,by]=BAR.base,sa=sin(la),ca=cos(la);
 const enB=(x,y)=>{const a=(x-bx)*(1-st*.6),b=(y-by)*(1+st);return pon(bx+a*ca-b*sa,by+a*sa+b*ca+lag)};
 if(piel&&ok(piel)){const t=TX[piel],h=292,w=h*t.w/t.h;malla(t,0,0,1,1,w,h,4,6,(x,y)=>enB(bx-w/2+x,by-h+y))}
 else if(ok('bar-caballo')){const g=floor(T*4.6+.4)%4;malla(TX['bar-caballo'],g/4+.0005,0,(g+1)/4-.0005,1,cw,ch,7,8,(x,y)=>{const w=S(120,10,x)*(1-S(150,205,y));return enB(cx+x-w*6*(ra-.5)+w*3*sin(T*8+y*.05),cy+y+w*5*ra*sin(T*7.3+y*.045+x*.03))})}
 pieza('bar-frente');if(!piel)corona(m,...enB(cx+150,cy+12),B.a+la)}
// lineas de viento: van hacia la izquierda, como la bandera y la crin
function lineas(){for(let i=0;i<4;i++){const c=2.1+i*.37,q=T/c+i*.31,n=floor(q),u=q-n,f=racha();if(azar(n*5+i)>.35+.5*f)continue;const L=95+70*azar(n+i*7),x=vw+60-u*(vw+260),y=arriba+30+(SU-arriba-150)*azar(n*3+i*11),a=sin(u*PI)*.55*min(1,f);let px,py;
 for(let j=0;j<=18;j++){const s=j/18,b=i%2&&s<.3?(.3-s)/.3*4.4:0,X=x+max(s,i%2?.3:0)*L-sin(b)*10,Y=y+sin(s*3.4+T*2+i)*4-(1-cos(b))*9;if(j){const g=1.3*sin(s*PI)+.45;cuad(LISO,px,py-g,X,Y-g,px,py+g,X,Y+g,0,0,1,1,[1,1,1,a])}px=X;py=Y}}}

// humo de los volcanes: sale de cada crater de la tira del fondo y se lo lleva el viento
const CRA=[[.1905,.76],[.5025,.985],[.8300,.85]];
function humo(y,e){if(!ok('lav-lejos'))return;const t=TX['lav-lejos'],w=t.w*e,h=t.h*e;for(let x=-envu(sc*AJ.capas.lejos,w)-w;x<vw+w;x+=w)CRA.forEach(([u,v],j)=>{const X=x+u*w,Y=y-h*v;if(X<-160||X>vw+260)return;luz(LUZ,X,Y,150,120,[1,.42,.1,.55*(.8+.2*sin(T*2+j))]);
 for(let i=0;i<13;i++){const k=envu(i/13+T*.045+j*.31,1),s=34+k*150,a=.8*S(0,.08,k)*(1-S(.45,1,k)),c=S(0,.3,k);luz(LUZ,X-k*k*110+sin(k*9+j*2+T*.3)*9*k,Y+6-k*215,s,s*.86,[mz(.95,.44,c),mz(.36,.24,c),mz(.16,.25,c),a],0,0)}})}
// velos finos en el cielo (calima, bancos de humo)
const velos=(L,par,c)=>L.forEach(([x,y,w,h],i)=>luz(LUZ,envu(vw*x-sc*par-T*(3+i),vw+w)-w/2,arriba+y,w,h,c,0,0));
// petalos: caen meciendose y dando vueltas
function petalos(m,del){const L=m.ni[del?1:0],n=cuantas(L,del?7:16);for(let i=0;i<n;i++){const q=L[i],v=(del?46:26)*(.7+q[3]*.6),x=envu(q[0]*(vw+80)-sc*(del?1.1:.4)-T*22*AJ.viento+sin(T*(1+q[2])+q[3]*8)*20,vw+80)-40,y=envu(q[1]*(SU+70)+T*v,SU+70)-20,s=(del?11:7)*(.7+q[2]*.6),g=.35+.65*abs(sin(T*(1.4+q[3])+q[0]*20)),a=.95*S(-20,30,y)*(1-S(SU+15,SU+48,y));luz(BOLA,x,y,s,s*.62*g,q[3]<.4?[1,.97,.95,a]:[1,.74,.80,a],T*(q[2]-.5)*2.4+q[0]*7,0)}}

/* ---------- los escenarios ---------- */
const farol=[0,-.79,96,1,.72,.34,.95],fuego=[0,-.42,120,1,.56,.2,1];
const PIE={des:[.93,.75,.47,1],lav:[.13,.11,.13,1]};
const M={
jardin:{p:'jar',s:.4,eb:.5,pisa:22,ft:[300,280],hondo:[.80,.74,.74,1],fin:[.36,.28,.28,1],som:[.10,.18,.04],polvo:[.95,.96,.84],grano:[.56,.76,.32],salpica:'grano',huella:[.22,.36,.10,.42],hueco:400,
 cosas:[['j-farol',158,10,[0,-.80,60,1,.80,.45,.45]],['j-banera',104,16],['j-farol',158,10,[0,-.80,60,1,.80,.45,.45]],['j-corona',118,16]],
 img:['jar-lejos','jar-medio','jar-borde','jar-tierra'],
 pinta(){cielo([.27,.58,.86,1],[.58,.82,.93,1],[.95,.96,.84,1],.6);sol(vw*.78,arriba+62,70,430,[1,.97,.80,.6]);nubes([[.12,26,200],[.6,112,140],[1.0,-34,170]],2.5,.035,[1.09,1.09,1.07,.95]);
  tira('jar-lejos',AJ.capas.lejos,SU-6,.92);caja(0,SU-190,vw,190,[.93,.97,.86,0],[.93,.97,.86,.5]);petalos(this,0);tira('jar-medio',AJ.capas.medio,SU+36,.56);caja(0,SU+35,vw,50,[.47,.62,.30,1]);pintaCosas(this);suelo(this);huellas(this);caballo(this);pintaPa(this);petalos(this,1)}},
navidad:{p:'nav',s:1.3,eb:.5,pisa:15,ft:[270,270],tinte:[.62,.72,.97,1],obj:[.80,.87,1,1],luz:[.80,.87,1.02,1],hondo:[.46,.5,.62,1],fin:[.2,.22,.32,1],som:[.05,.08,.28],polvo:[.86,.92,1],grano:[.95,.98,1],salpica:'grano',huella:[.30,.42,.72,.55],hueco:205,
 cosas:[['n-farol',150,8,farol],['n-pinguino',74,14],['n-arbol',176,8],['n-hoguera',66,16,fuego,1],['n-trineo',84,13],['n-farol',150,8,farol],['n-quiosco',128,10,[-.02,-.42,80,1,.66,.3,.7]],['n-banco',68,12],['n-cartel',92,9],['n-farol',150,8,farol],['n-estatua',122,8]],
 img:['nav-cielo','nav-lejos','nav-medio','nav-borde','nav-tierra'],
 pinta(){cieloImg('nav-cielo');caja(0,SU-200,vw,160,[.25,.36,.62,0],[.42,.52,.78,.75]);nieve(this,0);tira('nav-lejos',AJ.capas.lejos,SU-28,.92);tira('nav-medio',AJ.capas.medio,SU+52,.64);nieve(this,1);pintaCosas(this);suelo(this);charcos(this);huellas(this);caballo(this);pintaPa(this);nieve(this,2)}},
desierto:{p:'des',s:4.2,eb:.5,pisa:17,ft:[290,290],hondo:[.78,.70,.68,1],fin:[.34,.24,.26,1],som:[.36,.14,.05],polvo:[1,.90,.66],grano:[1,.86,.5],salpica:'grano',huella:[.62,.34,.12,.42],hueco:400,
 cosas:[['d-cactus',132,12],['d-camello',122,18],['d-palmera',204,10],['d-tienda',138,16],['d-arco',186,12]],
 img:['des-lejos','des-medio','des-borde','des-tierra'],
 pinta(){cielo([.22,.53,.82,1],[.60,.80,.86,1],[1,.90,.70,1],.55);sol(vw*.76,arriba+70,74,430,[1,.93,.70,.6]);velos([[.2,70,520,90],[.9,140,460,76],[1.4,40,420,70]],.03,[1,.98,.92,.30]);
  tira('des-lejos',AJ.capas.lejos,SU-44,1.02);caja(0,SU-200,vw,170,[1,.90,.70,0],[1,.90,.70,.5]);tira('des-medio',AJ.capas.medio,SU+30,.5);caja(0,SU+29,vw,50,PIE.des);caja(0,SU-130,vw,190,[1,.90,.70,0],[1,.90,.70,.26]);arena(this,0);pintaCosas(this);suelo(this);huellas(this);caballo(this);pintaPa(this);arena(this,1)}},
lava:{p:'lav',s:2.6,eb:.52,pisa:18,ft:[1260,105],hondo:[.72,.66,.68,1],fin:[.26,.16,.2,1],luz:[1.06,.98,.98,1],tinte:[1,.90,.85,1],obj:[1.18,1.08,1.08,1],som:[.04,0,.02],polvo:[.42,.34,.38],grano:[1,.5,.12],salpica:'brasa',huella:[1,.36,.06,.5],hueco:400,
 cosas:[['l-antorcha',132,10,[0,-.82,92,1,.55,.16,1],1],['l-torre',196,12,[0,-.45,70,1,.45,.12,.4]],['l-cristal',96,16,[-.1,-.5,54,1,.2,.14,.45]],['l-antorcha',132,10,[0,-.82,92,1,.55,.16,1],1],['l-forja',146,14,[-.12,-.4,78,1,.5,.14,.7]]],
 img:['lav-lejos','lav-medio','lav-borde','lav-tierra','lav-rio'],
 pinta(){cielo([.09,.04,.11,1],[.34,.10,.12,1],[.98,.42,.12,1],.62);velos([[.2,40,460,90],[.9,96,420,80],[1.4,10,380,100]],.05,[.16,.06,.10,.6]);luz(LUZ,vw/2,SU-110,vw*1.7,400,[1,.40,.10,.5*(.85+.15*sin(T*1.7))]);humo(SU+34,.8);brasas(this,0);tira('lav-lejos',AJ.capas.lejos,SU+34,.8,[1.12,1,1,1]);caja(0,SU-190,vw,150,[1,.36,.10,0],[1,.36,.10,.34]);
  tira('lav-rio',AJ.capas.lejos*1.9,SU+92,.55,BL,BL,x=>3*sin(x/60+T*1.6));caja(0,SU-110,vw,60,[1,.5,.12,0],[1,.5,.12,.22]);tira('lav-medio',AJ.capas.medio,SU+44,.5,[1.35,1.2,1.25,1]);caja(0,SU+43,vw,50,PIE.lav);pintaCosas(this);suelo(this);charcos(this);huellas(this);caballo(this);pintaPa(this);brasas(this,1)}},
espacio:{p:'esp',s:5.7,eb:.52,pisa:20,ft:[1260,131],hondo:[.72,.74,.82,1],fin:[.26,.28,.4,1],tinte:[.88,.93,1.05,1],som:[.05,.07,.18],polvo:[.80,.84,.92],grano:[.85,.9,1],salpica:'estrella',huella:[.24,.28,.42,.5],hueco:600,cosas:[],
 // van en fila, en este orden: [dibujo, altura, tamano, giro]. plHueco = separacion minima entre dos; plVel = velocidad de todos
 plHueco:84,plVel:5,
 pl:[['pl-saturno',.26,118,.02],['pl-rojo',.04,44,-.05],['pl-tierra',.38,74,.03],['pl-hielo',.10,52,.06],['pl-lava',.42,62,-.04],['pl-luna',.14,38,.05]],
 img:['esp-cielo','esp-lejos','esp-medio','esp-borde','esp-tierra','pl-saturno','pl-tierra','pl-rojo','pl-hielo','pl-lava','pl-luna'],
 pinta(){cieloImg('esp-cielo');polvo(this,0);const P=this.pl;if(P.every(q=>ok(q[0]))){const an=P.map(q=>q[2]*TX[q[0]].w/TX[q[0]].h),so=an.reduce((a,b)=>a+b,0),hu=max(this.plHueco,(vw+max(...an)-so)/P.length),l=so+hu*P.length;let c=hu/2;P.forEach(([n,y,h,g],i)=>{const w=an[i],x=envu(c+w/2+vw*.42-an[0]/2-T*this.plVel*AJ.velocidad+w/2,l)-w/2;c+=w+hu;if(x<vw+w)spr(TX[n],x,arriba+10+y*(SU-arriba-150)+4*sin(T*.5+i*2),w,h,.5,.5,n==='pl-saturno'?.05*sin(T*.3):T*g)})}
  const f=T/5.2,n=floor(f),u=(f-n)*5.2/.9;if(u<1){const x=vw*(.95-azar(n)*.5)-u*230,y=arriba+20+120*azar(n+4)+u*95,a=sin(u*PI);luz(LUZ,x+46,y-19,120,5,[.85,.95,1,a],-.39);luz(CHISPA,x,y,22,22,[1,1,1,a],T*5)}
  tira('esp-lejos',AJ.capas.lejos,SU-18,.95);tira('esp-medio',AJ.capas.medio,SU+84,.62);suelo(this);huellas(this);caballo(this);pintaPa(this);polvo(this,1)}},
islas:{mar:1,s:0,polvo:[1,1,1],grano:[1,1,1],salpica:'gota',cosas:[],img:['isl-lejos','isl-ola1','isl-ola2','isl-ola3','bar-atras','bar-frente','bar-vela','bar-caballo'],
 pinta(){cielo([.16,.50,.87,1],[.48,.79,.95,1],[.90,.97,.95,1],.62);sol(vw*.2,arriba+58,70,460,[1,.98,.86,.6]);nubes([[.5,10,230],[.05,120,150],[.95,70,190]],3,.04,[1,1,1,.95]);
  tira('isl-lejos',AJ.capas.lejos,SU+4,.86);tira('isl-ola1',.42,SU+92,.62,BL,BL,x=>5*sin(x/90+T*1.1)+mar(x+sc*.42)*.18);tira('isl-ola2',.7,SU+116,.62,BL,BL,x=>6*sin(x/75-T*1.3)+mar(x+sc)*.45);
  lineas();barco(this);const e=.56,h=328*e,y=SU-34+h;
  // la ola de delante, que tapa la parte baja del casco, y el agua de debajo
  tira('isl-ola3',1.22,y+17,e,BL,BL,x=>mar(x+sc)*.95);const n=24,ym=y+90,c=[.133,.36,.48,1];for(let i=0;i<n;i++){const a=vw*i/n,b=vw*(i+1)/n;cuad(LISO,a,y+15+mar(a+sc)*.95,b+.4,y+15+mar(b+sc)*.95,a,ym,b+.4,ym,0,0,1,1,c)}if(vh>ym)caja(0,ym,vw,vh-ym,c,[.04,.12,.22,1]);pintaPa(this)}}
};
Object.keys(M).forEach(id=>{const m=M[id];Object.assign(m,{id,pa:[],hu:[],luces:[],ni:[motas(130),motas(80),motas(30)]});m.img=[...new Set(m.img.concat(m.cosas.map(q=>q[0])))]});

/* ---------- el bucle de escenarios ---------- */
const cola=AJ.orden.filter(i=>M[i]);let act=0,ent=0,te=-1,fija=0,vivo=false,cuenta=0,suma=0,nit=0,antes=0; // te = tiempo de fundido (-1 = no hay)
const mun=i=>M[cola[envu(i,cola.length)]],carga=m=>Promise.all(m.img.map(n=>pide(n)).concat(m.mar?[]:[pide('caballo')]).map(t=>t.p));
const lista=m=>m.img.concat(m.mar?[]:['caballo']).every(n=>TX[n]&&(TX[n].g||TX[n].mal));
const listo=carga(mun(0)).then(()=>{mide();T=.001;vivo=true;setTimeout(()=>carga(mun(1)),900)});
function escena(m,f){gl.bindFramebuffer(gl.FRAMEBUFFER,f?fbo.f:null);gl.viewport(0,0,W,H);gl.uniform4f(uE,2/vw,(f?1:-1)*2/vh,-1,f?-1:1);m.pinta();suelta()}
function pasa(){const q=mun(act+1);te=0;q.pa.length=q.hu.length=0;if(q.mar){B.ola=T-99;const y=mar(sc+vw/2);Object.assign(B,{y,hy:y,vy:0,hv:0,a:0,ha:0,va:0,hw:0,t:0,chap:0})}}
function paso(dt){
 if(!vivo||gl.isContextLost())return;dt=min(.05,dt);
 // si el movil va justo, baja la nitidez; si no mejora (va a 30 fijos, por ejemplo), la deja como estaba
 if(!op.fotos&&!QUIETO&&nit<3){suma+=dt;if(++cuenta>=60){const f=suma/cuenta;cuenta=suma=0;
  if(nit===2){if(f>antes*.9){cal=min(1,cal/.8);nit=3}else nit=0}else if(f>.0215&&cal>.55){if(++nit===2){antes=f;cal*=.8}}else nit=0}}
 mide();const m=mun(act),n=te>=0?mun(act+1):null;if(QUIETO)dt=0;T+=dt;ent+=dt;
 const vel=q=>MU(q.id,'paso')*AJ.velocidad;sc+=(n?mz(vel(m),vel(n),cl(te/AJ.fundido)):vel(m))*dt;
 const L=[m,n].filter(q=>q),su=L.filter(q=>!q.mar);if(su.length)andar(dt,su);else C.x0=0;L.forEach(q=>{if(q.mar)navega(dt,q);mueve(q,dt)});
 if(n){te+=dt;lienzo();escena(n,1);escena(m,0);tx=null;rect(fbo.t,0,0,vw,vh,0,0,1,1,[1,1,1,S(0,1,te/AJ.fundido)]);suelta();tx=null;
  if(te>=AJ.fundido){te=-1;act=envu(act+1,cola.length);ent=0;m.pa.length=m.hu.length=0;setTimeout(()=>carga(mun(act+1)),700)}}
 else{escena(m,0);if(!fija&&!QUIETO&&ent>=AJ.duracion-AJ.fundido&&cola.length>1&&lista(mun(act+1)))pasa()}
}
return{paso,mide,listo,M,C,B,TX,fin(){vivo=false;const e=gl.getExtension('WEBGL_lose_context');e&&e.loseContext()},get mundo(){return mun(act).id},get cal(){return cal},
 // ir a un escenario; q=1 se queda en el
 ve(id,q){fija=q?1:0;const i=cola.indexOf(id);if(i<0)return Promise.resolve();return carga(M[id]).then(()=>{if(mun(act).id===id&&te<0)return;te=-1;act=envu(i-1,cola.length);pasa();te=AJ.fundido*.999})},
 suelta(){fija=0},
 // otra skin puesta: su dibujo de lado (null = el caballo de marmol, con sus 8 posturas)
 corona(si){cor=si;if(si)pide('corona-7','corona/corona.webp')},
 piel(id,url){if(!id){piel=null;return}piel='piel-'+id;pide(piel,url)}}
};
