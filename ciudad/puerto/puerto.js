/* El Puerto. El mapa es una sola pintura de 4716x2652 en 4 cuartos (puerto-00..11.webp); foreground.webp lleva lo que tapa a los personajes.
   puerto-nav.json manda: zonas, conectores, enlaces, obstaculos y oclusores, en pixeles del mapa. Las coordenadas son los PIES de cada personaje.
   CIUPUERTO(o) devuelve lo mismo que CIUPLAZA(o). */
(window.CIUZS=window.CIUZS||{}).puerto={nombre:'El Puerto',frases:{}};
window.CIUPUERTO=function(o){'use strict';
const V='?v=4'; /* subir cada vez que cambie una imagen o el json de ciudad/puerto/ */
const Z=o.zona||{},DIR='ciudad/puerto/',{min,max,abs,sin,cos,hypot,floor,round,ceil,random:rnd}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v,Q=matchMedia('(prefers-reduced-motion:reduce)').matches,S_=o.snd||{};
const hs=(i,k=0)=>{const v=sin(i*127.1+k*74.7)*43758.5453;return v-floor(v)};
/* tamano del caballo en el mapa y cuanto es eso respecto a la plaza de El Centro (alli mide 98) */
const ALTO=170,E_=ALTO/98,VESC=.75,G=12,SNAP=60;
/* ---- el mapa y por donde se pisa ---- */
let NAV=null,MW=4716,MH=2652,GW=0,GH=0;
const AR=[],ZON={},CON={},OBS=[],LINK=new Set,NX=[],NY=[],NA_=[],ADY=[];let IDN=null;
const forma=p=>{const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);return{p,x0:min(...xs),x1:max(...xs),y0:min(...ys),y1:max(...ys)}};
const dentro=(f,x,y)=>{if(x<f.x0||x>f.x1||y<f.y0||y>f.y1)return false;let d=false;const p=f.p;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])d=!d}return d};
const libre=(x,y)=>!OBS.some(f=>dentro(f,x,y)),enA=(a,x,y)=>dentro(AR[a],x,y)&&libre(x,y),junto=(a,b)=>a===b||LINK.has(a*64+b);
const pisa=(x,y)=>AR.some((_,a)=>enA(a,x,y));
function monta(n){NAV=n;MW=n.mapa.w;MH=n.mapa.h;GW=ceil(MW/G);GH=ceil(MH/G);
 const mete=(nom,p,esc)=>{const q=forma(p);q.n=nom;q.i=AR.length;q.esc=esc;AR.push(q);return q};
 for(const k in n.zonas)ZON[k]=mete(k,n.zonas[k].poligono,false);
 for(const k in n.conectores){const c=n.conectores[k];CON[k]=mete(k,c.poligono,k[0]==='E');CON[k].alto=c.alto;CON[k].bajo=c.bajo}
 for(const k in n.obstaculos)OBS.push(forma(n.obstaculos[k]));
 const une=(a,b)=>{LINK.add(a*64+b);LINK.add(b*64+a)};
 for(const k in CON)for(const z of[CON[k].alto.zona,CON[k].bajo.zona])une(CON[k].i,ZON[z].i);
 for(const[a,b]of n.enlacesPlanos)une(ZON[a].i,ZON[b].i);
 /* un nodo por (zona, casilla de 12 px) */
 const nc=GW*GH;IDN=new Int32Array(AR.length*nc).fill(-1);const CEL=new Map;
 for(const f of AR)for(let j=max(0,floor(f.y0/G));j<min(GH,ceil(f.y1/G));j++)for(let i=max(0,floor(f.x0/G));i<min(GW,ceil(f.x1/G));i++){const x=i*G+G/2,y=j*G+G/2;if(!enA(f.i,x,y))continue;const k=NX.length,c=j*GW+i;IDN[f.i*nc+c]=k;NX.push(x);NY.push(y);NA_.push(f.i);let l=CEL.get(c);if(!l)CEL.set(c,l=[]);l.push(k)}
 for(let k=0;k<NX.length;k++){const a=NA_[k],i=floor(NX[k]/G),j=floor(NY[k]/G),at=(u,w)=>u>=0&&w>=0&&u<GW&&w<GH?IDN[a*nc+w*GW+u]:-1,l=[];
  for(const[du,dw]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const q=at(i+du,j+dw);if(q<0||du&&dw&&(at(i+du,j)<0||at(i,j+dw)<0))continue;l.push([q,(du&&dw?G*1.4142:G)/(AR[a].esc?VESC:1)])}
  for(const q of CEL.get(j*GW+i))if(q!==k&&LINK.has(a*64+NA_[q]))l.push([q,1]);
  ADY.push(l)}}
/* nodos a menos de r de un punto */
function cerca(x,y,r,a){const L=[];for(let j=max(0,floor((y-r)/G));j<=min(GH-1,floor((y+r)/G));j++)for(let i=max(0,floor((x-r)/G));i<=min(GW-1,floor((x+r)/G));i++)for(let z=0;z<AR.length;z++){if(a!==undefined&&z!==a)continue;const k=IDN[z*GW*GH+j*GW+i];if(k>=0){const d=hypot(NX[k]-x,NY[k]-y);if(d<=r)L.push([d,k])}}return L.sort((p,q)=>p[0]-q[0])}
function astar(s,t,tope){const g=new Map([[s,0]]),pa=new Map,ya=new Set,H_=[[0,s]],h=k=>hypot(NX[k]-NX[t],NY[k]-NY[t]);
 const mete=(f,k)=>{let i=H_.push([f,k])-1;while(i){const p=(i-1)>>1;if(H_[p][0]<=f)break;H_[i]=H_[p];i=p}H_[i]=[f,k]},saca=()=>{const r=H_[0],u=H_.pop();if(H_.length){let i=0;for(;;){let c=2*i+1;if(c>=H_.length)break;if(c+1<H_.length&&H_[c+1][0]<H_[c][0])c++;if(H_[c][0]>=u[0])break;H_[i]=H_[c];i=c}H_[i]=u}return r[1]};
 for(let n=0;H_.length&&n<(tope||1e9);){const k=saca();if(k===t){const L=[k];for(let e=k;pa.has(e);){e=pa.get(e);L.unshift(e)}return L}if(ya.has(k))continue;ya.add(k);n++;for(const[q,c]of ADY[k]){const v=g.get(k)+c;if(!(g.get(q)<=v)){g.set(q,v);pa.set(q,k);mete(v+h(q),q)}}}return null}
/* recta de p a q pasando, en orden, por las zonas de seq (se cambia en un punto que sea de las dos). Devuelve los puntos [x,y,zona] o null */
function recta(p,q,seq){const n=max(1,ceil(hypot(q[0]-p[0],q[1]-p[1]))),M=seq.length,P=[];let viv=[0];
 for(let s=0;s<=n;s++){const x=p[0]+(q[0]-p[0])*s/n,y=p[1]+(q[1]-p[1])*s/n,fila=new Int8Array(M),ahora=[];const ok=k=>enA(seq[k],x,y);
  for(const k of viv)if(ok(k)){fila[k]=1;ahora.push(k)}
  for(let k=1;k<M;k++)if(!fila[k]&&fila[k-1]&&ok(k)){fila[k]=2;ahora.push(k)}
  if(!ahora.length)return null;P.push(fila);viv=ahora}
 let k=M-1;if(!P[n][k])return null;const R=[[q[0],q[1],seq[k]]];for(let s=n;s>=0&&k>0;s--)while(k>0&&P[s][k]===2){const x=p[0]+(q[0]-p[0])*s/n,y=p[1]+(q[1]-p[1])*s/n;k--;R.unshift([x,y,seq[k]])}
 return R}
/* camino suavizado de (x0,y0,a0) a (x1,y1,a1): lista de [x,y,zona del tramo que llega a ese punto] */
function camino(x0,y0,a0,x1,y1,a1,tope){
 const pega=(x,y,a)=>{let L=[];for(let r=24;r<=192&&!L.length;r*=2)L=cerca(x,y,r,a);const v=L.find(([,k])=>recta([x,y],[NX[k],NY[k]],[a]));return v?v[1]:L.length?L[0][1]:-1};
 const s=pega(x0,y0,a0),t=pega(x1,y1,a1);if(s<0||t<0)return[];const N=astar(s,t,tope);if(!N)return[];
 const C=[[x0,y0,a0],...N.map(k=>[NX[k],NY[k],NA_[k]]),[x1,y1,a1]];
 const P=C.filter((q,k)=>{const a=C[k-1],b=C[k+1];return!a||!b||a[2]!==q[2]||b[2]!==q[2]||abs((q[0]-a[0])*(b[1]-q[1])-(q[1]-a[1])*(b[0]-q[0]))>.01});
 const R=[];for(let i=0;i<P.length-1;){let j=P.length-1,r=null;for(;j>i;j--){const seq=[];for(let k=i;k<=j;k++)if(seq[seq.length-1]!==P[k][2])seq.push(P[k][2]);if(r=recta(P[i],P[j],seq))break}
  if(!r){j=i+1;r=[P[j]]}R.push(...r);i=j}
 return R.filter((q,k)=>hypot(q[0]-(k?R[k-1][0]:x0),q[1]-(k?R[k-1][1]:y0))>.5||q[2]!==(k?R[k-1][2]:a0))}
/* punto pisable mas cercano a donde se toca (o nada, si queda lejos) */
function destino(x,y){const L=AR.filter(f=>enA(f.i,x,y));if(L.length){const f=L.find(f=>f.i===K.z)||L.find(f=>!f.esc)||L[0];return[x,y,f.i]}const c=cerca(x,y,SNAP)[0];return c?[NX[c[1]],NY[c[1]],NA_[c[1]]]:null}
/* ---- oclusores ---- */
const baseY=(b,x)=>{if(x<b[0][0]||x>b[b.length-1][0])return null;for(let k=1;k<b.length;k++)if(x<=b[k][0]){const[a,c]=b[k-1],[d,e]=b[k];return c+(e-c)*(d>a?(x-a)/(d-a):1)}return null};
const tapan=(x,y,a)=>NAV.oclusores.filter(q=>{if(!q.zonas.includes(AR[a].n))return false;const b=baseY(q.base,x);return b!==null&&y<b});
/* ---- pantalla ---- */
const R=document.createElement('div');R.id='cium';R.innerHTML='<canvas></canvas><h3>'+(Z.nombre||'El Puerto')+'</h3><button class="atr" aria-label="Volver">‹</button><button class="ver" aria-label="Ver el puerto entero"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg></button><div class="pis">Arrastra para moverte · toca el suelo y tu caballo corre hasta allí</div><div class="dic"></div>';
const $=q=>R.querySelector(q),cv=$('canvas'),x=cv.getContext('2d');R.style.background='#04030e';
const MON=document.createElement('div');MON.className='mon';MON.innerHTML='<img alt="Monedas" src="ciudad/tienda/moneda.webp"><span></span>';MON.lastChild.textContent=o.monedas?o.monedas():0;R.appendChild(MON);
/* ---- dibujos ---- */
const carga=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u}),IM={},pon=(q,k,u)=>carga(u).then(i=>{if(i)q[k]=i}),VEC=[...Array(20).keys()].map(k=>k+1).concat(25);
const obliga=u=>carga(u).then(i=>{if(!i)throw new Error('sin '+u);return i});
let TR=[],FG=null;const lista=fetch(DIR+'puerto-nav.json'+V).then(r=>{if(!r.ok)throw new Error('sin puerto-nav.json');return r.json()}).then(n=>{monta(n);pueblaTodo();return Promise.all([
 Promise.all(n.mapa.trozos.map(t=>obliga(DIR+t.img+V).then(i=>({...t,i})))).then(l=>{TR=l}),obliga(DIR+n.foreground+V).then(i=>{FG=i}),
 pon(IM,'moneda','ciudad/tienda/moneda.webp'),
 ...VEC.map(k=>carga('ciudad/vec/'+k+'.webp').then(i=>{if(!i)return;const c=document.createElement('canvas'),e=min(1,300/i.naturalHeight),q=c.getContext('2d');c.width=round(i.naturalWidth*e);c.height=round(i.naturalHeight*e);q.drawImage(i,0,0,c.width,c.height);IM['p'+k]=c}))])}).then(()=>{});
/* ---- camara ---- */
let W=1,H=1,Dp=1,vivo=true,ocup=true,TI=0,vx=0,vy=0,ani=null,sigue=0,intro=null;const cam={x:1250,y:770,z:.4,get s(){return this.z}};
/* zBase: el caballo se ve tan alto como en El Centro (alli, lo pintado mide unas 89 unidades) */
const zMin=()=>max(W/MW,H/MH),zMax=()=>max(1,zMin()),zBase=()=>cl(1.35*(W<700?.47:min(.62,max(.5,H/1550)))*89/ALTO,zMin(),zMax()),lim=()=>{cam.z=cl(cam.z,zMin(),zMax());const a=W/2/cam.z,b=H/2/cam.z;cam.x=cl(cam.x,a,max(a,MW-a));cam.y=cl(cam.y,b,max(b,MH-b))};
function mide(){W=innerWidth;H=innerHeight;Dp=min(2,devicePixelRatio||1);cv.width=round(W*Dp);cv.height=round(H*Dp);lim()}
const PA=(a,b)=>[(a-cam.x)*cam.z+W/2,(b-cam.y)*cam.z+H/2],MU=(a,b)=>[(a-W/2)/cam.z+cam.x,(b-H/2)/cam.z+cam.y];
function vuela(a,b,s,d){if(Q||d<2){cam.x=a;cam.y=b;cam.z=s;lim();return Promise.resolve()}const c={x:cam.x,y:cam.y,z:cam.z};return new Promise(r=>{ani&&ani.r();ani={t:0,d:d/1000,f:p=>{const e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;cam.x=c.x+(a-c.x)*e;cam.y=c.y+(b-c.y)*e;cam.z=c.z*Math.pow(s/c.z,e);lim()},r}})}
/* ---- el caballo ---- */
const GA={VEL:760*E_,ACE:2600*E_,FRE:2900*E_,ZAN:3.7,BOTE:42*E_,INC:.25,CAB:.21},K={x:1250,y:770,z:0,ruta:[],al:0,sx:1,sy:1,c:'S',h:null,v:0,p:0,le:0,lv:0,be:0,bv:0,ro:0,lado:1,ant:0};
const SK={},PV=[],cara=k=>{const s=o.piel(),u=s[k]||s.S;K.c=u;if(!SK[u]){SK[u]=new Image();SK[u].src=u}};
/* que parte de cada dibujo esta pintada, para que el caballo mida ALTO y apoye justo en sus pies */
const caja=i=>{if(i.caja)return i.caja;const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const q=c.getContext('2d');q.drawImage(i,0,0);let a=0,b=c.height-1;try{const d=q.getImageData(0,0,c.width,c.height).data,hay=y=>{for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>60)return true;return false};while(a<b&&!hay(a))a++;while(b>a&&!hay(b))b--}catch(_){}return i.caja={alto:(b+1-a)/c.height,pie:(b+1)/c.height}};
let llega=null;function ve(x,y,a,cb){const P=camino(K.x,K.y,K.z,x,y,a);llega=cb||null;if(!P.length){K.ruta=[];const f=llega;llega=null;K.h=null;K.v=K.al=K.ro=0;f&&f();return}K.ruta=P;sigue=1;S_.toca&&S_.toca()}
const polvo=(n,f)=>{if(Q)return;for(let i=0;i<n;i++)PV.push({x:K.x-K.lado*(6+rnd()*15)*E_,y:K.y+(-1+rnd()*5)*E_,vx:-K.lado*(23+rnd()*86)*f*E_,vy:-(12+rnd()*40)*f*E_,r:(4+rnd()*6)*E_,t:0,d:.38+rnd()*.3})};
const mira=(a,b)=>{const v=abs(a)<abs(b)*.35;if(!v)K.lado=a>0?1:-1;K.ver=v;cara(v?(b<0?'N':'S'):a>0?'E':'W')},rumbo=()=>{let a=[K.x,K.y],q=100*E_;for(const b of K.ruta){const d=hypot(b[0]-a[0],b[1]-a[1]);if(d>=q){a=[a[0]+(b[0]-a[0])*q/d,a[1]+(b[1]-a[1])*q/d];break}q-=d;a=b}if(hypot(a[0]-K.x,a[1]-K.y)>14)mira(a[0]-K.x,a[1]-K.y)};
/* avanza por la ruta; en las escaleras va un 25 % mas lento */
function avanza(dt){while(dt>1e-6&&K.ruta.length){const b=K.ruta[0],d=hypot(b[0]-K.x,b[1]-K.y),v=K.v*(AR[b[2]].esc?VESC:1);K.z=b[2];if(d<=v*dt){K.x=b[0];K.y=b[1];dt-=d/v;K.ruta.shift();if(K.ruta.length)rumbo()}else{K.x+=(b[0]-K.x)/d*v*dt;K.y+=(b[1]-K.y)/d*v*dt;dt=0}}}
function corre(dt){for(let i=PV.length;i--;){const q=PV[i];q.t+=dt;if(q.t>q.d){PV.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.94;q.vy*=.93}
 let ob_=0,ob2=0;
 if(K.ruta.length){if(!K.h){K.h={c:1};K.ant=.1;K.p=0;rumbo()}
  if(K.ant>0){K.ant-=dt;ob_=-.2;ob2=-.12;K.sy+=(.86-K.sy)*.4;K.sx+=(1.1-K.sx)*.4;if(K.ant<=0){polvo(7,1.5);S_.salto&&S_.salto()}}
  else{let q=0,a=[K.x,K.y];for(const b of K.ruta){q+=hypot(b[0]-a[0],b[1]-a[1]);a=b}
   const fr=K.v*K.v/(2*GA.FRE)>=q-3;K.v=fr?max(60*E_,K.v-GA.FRE*dt):min(GA.VEL,K.v+GA.ACE*dt);avanza(dt);
   const n=K.v/GA.VEL,p0=K.p;if(fr&&n>.12){ob_=-.3;ob2=-.2;K.al*=.6;K.ro*=.7;if(rnd()<.6)polvo(1,1.1)}
   else{ob_=GA.INC*n;ob2=.1*n;K.p=(K.p+dt*GA.ZAN*(.65+.35*n))%1;const ai=.7;if(K.p<ai){const u=K.p/ai;K.al=4*u*(1-u)*GA.BOTE*n;K.ro=(-1+2*u)*GA.CAB*n;K.sy=1+.07*n*sin(u*3.14);K.sx=1-.05*n*sin(u*3.14)}else{const u=(K.p-ai)/(1-ai);K.al=0;K.ro=(1-2*u)*GA.CAB*n;K.sy=1-.13*n*sin(u*3.14);K.sx=1+.1*n*sin(u*3.14)}
    if(p0<ai&&K.p>=ai){polvo(4,1);K.nu=(K.nu||0)+1;K.nu%2?S_.cae&&S_.cae():S_.salto&&S_.salto()}}
   if(!K.ruta.length){K.h=null;K.v=0;K.al=0;K.ro=0;polvo(5,.8);S_.cae&&S_.cae();const f=llega;llega=null;f&&f();if(!K.ruta.length)setTimeout(()=>{if(!K.h&&vivo)cara('S')},420)}}}
 else{K.v=0;K.al*=.6;K.ro*=.7}
 K.lv+=((ob_-K.le)*230-K.lv*15)*dt;K.le+=K.lv*dt;K.bv+=((ob2+K.ro*.55-K.be)*300-K.bv*13)*dt;K.be+=K.bv*dt;
 const s=NAV.salida;if(!ocup&&AR[K.z].n===s.zona&&hypot(K.x-s.x,K.y-s.y)<s.radio){K.ruta=[];K.h=null;K.v=K.al=K.ro=0;sale(...PA(K.x,K.y-80))}}
const CT=document.createElement('canvas'),ct=CT.getContext('2d');
function caballo(x){const i=SK[K.c];if(!i||!i.naturalWidth)return;const S=o.piel().S,ref=SK[S]&&SK[S].naturalWidth?SK[S]:i,alto=ALTO/caja(ref).alto,pie=caja(i).pie;
 x.save();x.globalAlpha=.42;x.fillStyle='#0a0620';const so=max(.3,1-K.al/E_*.006);x.beginPath();x.ellipse(K.x+3*E_,K.y-3*E_,27*E_*so,10*E_*so,0,0,7);x.fill();x.globalAlpha=1;x.translate(K.x,K.y);const h=alto*K.sy,w=alto*i.naturalWidth/i.naturalHeight*K.sx;
 if(!K.h&&abs(K.le)+abs(K.be)<.004){x.drawImage(i,-w/2,-K.al-h*pie,w,h);x.restore();return}
 const e=K.ver?0:1,L=K.lado,n=48,nw=i.naturalWidth,nh=i.naturalHeight,sh=nh/n,pv=K.ro<0?-1:1;if(CT.width!==nw*2||CT.height!==nh){CT.width=nw*2;CT.height=nh}else ct.clearRect(0,0,nw*2,nh);
 for(let k=0;k<n;k++){const u=max(0,1-(k+.5)/n-.2)/.8,of=e*L*nh*K.be*Math.pow(u,1.5)*1.15+(K.v>180*E_?sin(TI*24-u*5)*4.5*u:0)+(1-e)*sin(K.p*6.28)*14*u;ct.drawImage(i,0,k*sh,nw,min(sh+1,nh-k*sh),nw/2+of,k*sh,nw,min(sh+1,nh-k*sh))}
 x.translate(L*pv*30*E_*e,-K.al-8*E_);x.rotate(L*e*(K.le*.75+K.ro)+(1-e)*sin(K.p*6.28)*.05);x.translate(-L*pv*30*E_*e,8*E_);x.drawImage(CT,-w,-h*pie,w*2,h);x.restore()}
function estela(x){for(const q of PV){const u=q.t/q.d;x.globalAlpha=.5*(1-u);x.fillStyle='#cfc4d6';x.beginPath();x.ellipse(q.x,q.y,q.r*(1+1.5*u),q.r*(.75+1.1*u),0,0,7);x.fill()}x.globalAlpha=1}
/* ---- vecinos: pasean por las mismas zonas que el caballo ---- */
const GT=new Map,GX=[],DIC=Z.frases||{};
let LLANO=[];const azar=l=>l[floor(rnd()*l.length)];
function pueblaTodo(){const sp=NAV.spawn;K.x=sp.x;K.y=sp.y;K.z=ZON[sp.zona].i;cam.x=K.x;cam.y=K.y;
 /* sitios anchos (no escaleras ni bordes) */
 LLANO=[...NX.keys()].filter(k=>!AR[NA_[k]].esc&&ADY[k].length>=8&&hypot(NX[k]-NAV.salida.x,NY[k]-NAV.salida.y)>200);
 for(let q=0;q<900&&GX.length<20;q++){const k=azar(LLANO);if(hypot(NX[k]-K.x,NY[k]-K.y)<220||GX.some(e=>hypot(e.x-NX[k],e.y-NY[k])<120))continue;GX.push({n:azar(VEC),x:NX[k],y:NY[k],z:NA_[k]})}
 for(let k=0;k<NMO*4&&MOX.length<NMO;k++)ponMo();
 for(const[zn,cx,cy,n,q]of[['plaza',2300,1340,5,0],['ciudad',2000,560,4,1],['malecon_bajo',1100,1900,4,2]]){const z=ZON[zn].i;for(let k=0,t=0;k<n&&t<200;t++){const X=cx+(rnd()-.5)*300,Y=cy+(rnd()-.5)*160;if(!enA(z,X,Y))continue;k++;PAL.push({q,z_:z,hx:X,hy:Y,x:X,y:Y,z:0,e:0,v:0,t:rnd()*2,m:rnd()<.5?1:-1,p:rnd()*6,c:rnd()<.2?'#a9a8bd':rnd()<.5?'#6a7392':'#535b7a'})}}}
function gente(dt){for(const e of GX){if(!GT.has(e))GT.set(e,{x:e.x,y:e.y,z:e.z,r:[],s:0,d:0,w:rnd()*4000,ve:240+hs(GT.size,204)*110})}
 let busca=1;for(const A of GT.values()){if(A.w>0){A.w-=dt;continue}
  if(!A.r.length){if(!busca)continue;busca=0;const c=cerca(A.x+(rnd()-.5)*700,A.y+(rnd()-.5)*400,48);const v=c.find(([,k])=>!AR[NA_[k]].esc);if(v)A.r=camino(A.x,A.y,A.z,NX[v[1]],NY[v[1]],NA_[v[1]],2500);if(!A.r.length)A.w=600+rnd()*900;continue}
  let l=A.ve*dt/1000;while(l>0&&A.r.length){const b=A.r[0],d=hypot(b[0]-A.x,b[1]-A.y),f=AR[b[2]].esc?VESC:1;A.z=b[2];if(d<=l*f){A.x=b[0];A.y=b[1];l-=d/f;A.r.shift()}else{A.x+=(b[0]-A.x)/d*l*f;A.y+=(b[1]-A.y)/d*l*f;A.d+=l*f;l=0}}
  A.s=A.r.length?abs(sin(A.d*.045))*5*E_:0;if(!A.r.length)A.w=900+rnd()*4200}
 const L=[...GT.values()].filter(A=>A.w>700&&!A.r.length);for(const A of GT.values())A.ch=0;for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++)if(L[a].z===L[b].z&&hypot(L[a].x-L[b].x,L[a].y-L[b].y)<130){L[a].ch=1;if(!L[a].cha){L[a].cha=L[b].cha=1;L[a].w=L[b].w=3000+rnd()*6000}}for(const A of GT.values())if(A.r.length)A.cha=0}
const BOC=[],di=(A,t,s)=>{A.g=t;A.gt=s||2};
function vecino(x,e,A){const i=IM['p'+e.n];if(!i)return;const h=84*E_,w=h*i.width/i.height,X=A.x,Y=A.y,s=(A.s||0)+(A.sj||0);x.globalAlpha=.32;x.fillStyle='#0a0620';x.beginPath();x.ellipse(X+4*E_,Y,w*.46,w*.2,0,0,7);x.fill();x.globalAlpha=1;x.drawImage(i,X-w/2,Y-s-h*.95,w,h);
 A.vis=1;if(A.gt>0)BOC.push([X,Y-s-h-4,A.g,min(1,A.gt*5)]);else if(A.ch)BOC.push([X,Y-h-4,null,1])}
function bocadillo(a,b,t,al){x.globalAlpha=al;const e=cl(13.5/cam.z,18*E_,34*E_)/30;x.save();x.translate(a,b);
 if(t===null){x.scale(E_,E_);x.fillStyle='#f6f1e6';x.strokeStyle='#15101f';x.lineWidth=2;x.beginPath();x.roundRect(-6,-22,38,21,10);x.fill();x.stroke();x.fillStyle='#2a2140';for(let q=0;q<3;q++){x.beginPath();x.arc(4+q*9,-11-max(0,sin(TI*6-q*.9))*3,2.4,0,7);x.fill()}x.restore();x.globalAlpha=1;return}
 x.scale(e,e);x.font='800 30px Nunito,system-ui,sans-serif';const w=max(62,x.measureText(t).width+34),h=50;x.fillStyle='#fffdf4';x.strokeStyle='#2b2030';x.lineWidth=4;x.beginPath();x.roundRect(-w/2,-h-14,w,h,20);x.fill();x.stroke();x.beginPath();x.moveTo(-11,-16);x.lineTo(2,0);x.lineTo(11,-16);x.closePath();x.fill();x.beginPath();x.moveTo(-11,-14);x.lineTo(2,0);x.lineTo(11,-14);x.stroke();x.fillStyle='#2b2030';x.textAlign='center';x.textBaseline='middle';x.fillText(t,0,-h/2-13);x.restore();x.globalAlpha=1}
let hab=3;function charla(dt){hab-=dt;if(hab<0){hab=2.2+rnd()*3;const L=[...GT].filter(([e,A])=>!(A.gt>0)&&abs(A.x-cam.x)<W/2/cam.z-100&&abs(A.y-cam.y)<H/2/cam.z-160);if(L.length){const[e,A]=azar(L),f=DIC[e.n]||['Hola'];di(A,azar(f),2.3)}}
 for(const A of GT.values()){if(A.gt>0)A.gt-=dt;if(A.sv){A.st+=dt*2.6;A.sj=A.st<1?4*A.st*(1-A.st)*30*E_:0;if(A.st>=1)A.sv=A.sj=0}A.calma=(A.calma||0)-dt;if(K.v>150*E_&&!(A.calma>0)&&junto(A.z,K.z)&&hypot(A.x-K.x,A.y-K.y)<90){A.sv=1;A.st=0;A.calma=3;di(A,azar(['¡Eh!','¡Uy!','¡Cuidado!','¡Oye!']),1.3);S_.uy&&S_.uy()}}}
/* ---- monedas ---- */
const MOX=[],FLO=[];let tmo=0;const VMO=Z.monedas||{n:16,cada:7,vale:5},NMO=12;function ponMo(){for(let q=0;q<60;q++){const k=azar(LLANO),X=NX[k],Y=NY[k];if(hypot(X-K.x,Y-K.y)<350||MOX.some(m=>hypot(m.x-X,m.y-Y)<280))continue;MOX.push({x:X,y:Y,z:NA_[k],p:rnd()*6});return}}
function monedas(dt){tmo+=dt;if(tmo>VMO.cada){tmo=0;if(MOX.length<NMO)ponMo()}for(let i=MOX.length;i--;){const q=MOX[i];if(junto(q.z,K.z)&&hypot(q.x-K.x,(q.y-K.y)*1.6)<46*E_){MOX.splice(i,1);FLO.push({x:q.x,y:q.y-46*E_,t:0});MON.lastChild.textContent=o.moneda?o.moneda(VMO.vale):0;!Q&&MON.animate([{transform:'none'},{transform:'scale(1.16)'},{transform:'none'}],{duration:240});S_.mone&&S_.mone()}}for(let i=FLO.length;i--;){FLO[i].t+=dt;if(FLO[i].t>.9)FLO.splice(i,1)}}
const pMo=(x,q)=>{const i=IM.moneda;if(!i)return;const u=sin(TI*3+q.p),c=cos(TI*3.4+q.p),w=36*E_*max(.12,abs(c)),h=36*E_,b=q.y-(30+u*4)*E_;x.globalAlpha=.3;x.fillStyle='#0a0620';x.beginPath();x.ellipse(q.x,q.y,(13-u)*E_,5*E_,0,0,7);x.fill();x.globalAlpha=1;x.drawImage(i,q.x-w/2,b-h/2,w,h)};
/* ---- palomas: picotean y echan a volar si se acerca el caballo ---- */
const PAL=[];
function aire(dt){for(const p of PAL){p.t-=dt;
  if(p.e===0){if(p.t<0){p.t=.4+rnd()*1.8;p.pi=rnd()<.6;if(rnd()<.35)p.m=-p.m;else if(rnd()<.4){const X=cl(p.x+p.m*10,p.hx-32,p.hx+32);if(enA(p.z_,X,p.y))p.x=X}}
   if(hypot(p.x-K.x,(p.y-K.y)*1.7)<(K.v>250*E_?150:66)*E_){if(!PAL.some(w=>w.q===p.q&&w.e===1&&w.v<.3))S_.alas&&S_.alas();const s=(p.x-K.x||rnd()-.5)>0?1:-1;p.e=1;p.v=0;p.vx=s*(150+rnd()*150)*E_;p.vy=(-40-rnd()*60)*E_;p.m=s}}
  else if(p.e===1){p.v+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=(180+p.v*160)*E_*dt;if(p.v>2.4){p.e=2;p.t=4+rnd()*5}}
  else if(p.e===2){if(p.t<0){if(hypot(p.hx-K.x,(p.hy-K.y)*1.7)>300*E_){p.e=3;p.v=0;p.x0=p.x=p.hx+(rnd()<.5?-1:1)*480*E_;p.y=p.hy;p.z=520*E_;p.m=p.hx>p.x0?1:-1}else p.t=2}}
  else{p.v+=dt/1.9;const e=1-(1-min(1,p.v))**2;p.x=p.x0+(p.hx-p.x0)*e;p.z=520*E_*(1-e);if(p.v>=1){p.e=0;p.z=p.v=0;p.t=1}}}}
const pPal=(x,p)=>{const v=p.e>0,a=TI*26+p.p,k=max(.3,1-p.z/E_*.0015),pi=!v&&p.pi&&!Q?.5+.5*sin(TI*13+p.p):0,hx=9+pi*5,hy=-20+pi*15;x.globalAlpha=.4*k;x.fillStyle='#0a0620';x.beginPath();x.ellipse(p.x,p.y,11*E_*k,4*E_*k,0,0,7);x.fill();x.globalAlpha=1;
 x.save();x.translate(p.x,p.y-p.z);x.scale(p.m*.8*E_,.8*E_);x.lineWidth=2;x.strokeStyle='#1d2032';x.fillStyle=p.c;x.beginPath();x.moveTo(-15,-7);x.lineTo(-24,-9);x.lineTo(-15,-12);x.closePath();x.fill();x.stroke();x.beginPath();x.ellipse(-3,-10,13,8,-.18,0,7);x.fill();x.stroke();x.beginPath();x.arc(hx,hy,5.4,0,7);x.fill();x.stroke();
 x.fillStyle='#4f9a86';x.beginPath();x.ellipse(6+pi*2,-14+pi*4,4,3.4,.6,0,7);x.fill();x.fillStyle='#e8a23a';x.beginPath();x.moveTo(hx+5,hy-1);x.lineTo(hx+11,hy+1.5);x.lineTo(hx+5,hy+3);x.fill();x.fillStyle='#12101a';x.beginPath();x.arc(hx+1.5,hy-1,1.4,0,7);x.fill();
 if(v){const w=sin(a);x.fillStyle=p.c;x.beginPath();x.moveTo(3,-13);x.quadraticCurveTo(-4,-20-w*16,-16,-13-w*24);x.quadraticCurveTo(-12,-10,-7,-9);x.closePath();x.fill();x.stroke()}else{x.strokeStyle='#d0713f';x.lineWidth=1.8;x.beginPath();x.moveTo(-3,-3);x.lineTo(-3,1);x.moveTo(2,-3);x.lineTo(2,1);x.stroke()}x.restore()};
/* ---- pintar: el mapa y despues los personajes de atras a delante, cada uno con lo que le tapa recortado a su silueta ---- */
const AUX=document.createElement('canvas'),au=AUX.getContext('2d');let OX=0,OY=0,ZZ=1;
/* caja = lo que puede ocupar el personaje en el mapa: [x0,y0,x1,y1] */
function personaje(px,py,pz,caja,dib){const bx=floor(OX+caja[0]*ZZ),by=floor(OY+caja[1]*ZZ),bw=ceil(OX+caja[2]*ZZ)-bx,bh=ceil(OY+caja[3]*ZZ)-by;if(bx>cv.width||by>cv.height||bx+bw<0||by+bh<0)return;
 const T=tapan(px,py,pz).filter(q=>q.x<caja[2]&&q.x+q.w>caja[0]&&q.y<caja[3]&&q.y+q.h>caja[1]);
 if(!T.length){x.save();dib(x);x.restore();x.globalAlpha=1;return}
 if(AUX.width<bw||AUX.height<bh){AUX.width=max(AUX.width,bw);AUX.height=max(AUX.height,bh)}
 au.setTransform(1,0,0,1,0,0);au.globalCompositeOperation='source-over';au.globalAlpha=1;au.clearRect(0,0,AUX.width,AUX.height);au.setTransform(ZZ,0,0,ZZ,OX-bx,OY-by);au.save();dib(au);au.restore();au.globalAlpha=1;
 au.globalCompositeOperation='source-atop';au.imageSmoothingQuality='high';for(const q of T)au.drawImage(FG,q.sx,q.sy,q.w,q.h,q.x,q.y,q.w,q.h);au.globalCompositeOperation='source-over';
 x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(AUX,0,0,bw,bh,bx,by,bw,bh);x.restore()}
const cj=(X,Y,a,ar,ab)=>[X-a*E_,Y-ar*E_,X+a*E_,Y+ab*E_];
function pinta(){const z=cam.z*Dp,ox=round(W*Dp/2-cam.x*z),oy=round(H*Dp/2-cam.y*z);ZZ=z;OX=ox;OY=oy;
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#04030e';x.fillRect(0,0,cv.width,cv.height);x.imageSmoothingQuality='high';
 /* los bordes de los cuartos se redondean igual a los dos lados: sin rendijas */
 for(const t of TR){const a=round(ox+t.x*z),b=round(oy+t.y*z),c=round(ox+(t.x+t.w)*z),d=round(oy+(t.y+t.h)*z);if(c>0&&d>0&&a<cv.width&&b<cv.height)x.drawImage(t.i,a,b,c-a,d-b)}
 x.setTransform(z,0,0,z,ox,oy);
 if(K.h&&K.ruta.length){const f=K.ruta[K.ruta.length-1],q=.5+.5*sin(TI*8);x.lineWidth=4*E_;x.strokeStyle='rgba(255,214,60,.9)';x.beginPath();x.ellipse(f[0],f[1],(24+5*q)*E_,(12+3*q)*E_,0,0,7);x.stroke()}
 const P=[];
 for(const q of MOX)P.push([q.x,q.y,q.z,cj(q.x,q.y,22,60,12),c=>pMo(c,q)]);
 for(const[e,A]of GT){A.vis=0;P.push([A.x,A.y,A.z,cj(A.x,A.y,60,140,26),c=>vecino(c,e,A)])}
 for(const p of PAL)if(p.e===0)P.push([p.x,p.y,p.z_,cj(p.x,p.y,30,40,10),c=>pPal(c,p)]);
 P.push([K.x,K.y,K.z,cj(K.x,K.y,130,200,34),c=>{estela(c);caballo(c)}]);
 P.sort((a,b)=>a[1]-b[1]);for(const p of P)personaje(...p);
 for(const p of PAL)if(p.e===1||p.e===3)pPal(x,p);
 if(K.gt>0)BOC.push([K.x,K.y-ALTO-8,K.g,min(1,K.gt*5)]);for(const q of BOC)bocadillo(...q);BOC.length=0;
 for(const f of FLO){const u=f.t/.9;x.globalAlpha=1-u*u;x.font='900 '+round(30*E_)+'px Nunito,system-ui,sans-serif';x.textAlign='center';x.lineWidth=7*E_;x.strokeStyle='#3a2206';x.fillStyle='#ffd84a';x.strokeText('+'+VMO.vale,f.x,f.y-46*E_*u);x.fillText('+'+VMO.vale,f.x,f.y-46*E_*u);x.globalAlpha=1}}
/* ---- bucle ---- */
const pt=new Map();
function paso(dt){TI+=dt;gente(dt*1000);charla(dt);monedas(dt);aire(dt);if(K.gt>0)K.gt-=dt;K.sx+=(1-K.sx)*.2;K.sy+=(1-K.sy)*.2;corre(dt);
 if(ani){const a=ani;a.t+=dt;const p=min(1,a.t/a.d);a.f(p);if(p>=1&&ani===a){ani=null;a.r()}}else if(!pt.size&&!intro){if(sigue&&(K.h||K.ruta.length)){const q=1-Math.pow(.004,dt);cam.x+=(K.x-cam.x)*q;cam.y+=(K.y-60*E_-cam.y)*q;lim()}else if(abs(vx)+abs(vy)>4){cam.x-=vx*dt;cam.y-=vy*dt;const f=Math.pow(.04,dt);vx*=f;vy*=f;lim()}}}
let ul=0;const cuadro=t=>{if(!vivo)return;const dt=min(.05,(t-ul)/1000||0);ul=t;if(!document.hidden&&!R.hidden&&!window.CIUMMANO){paso(dt);pinta()}requestAnimationFrame(cuadro)};
/* ---- dedos y raton ---- */
let mv=0,d0=0,tp=0;const zo=(f,a,b)=>{const p=MU(a,b);cam.z=cl(cam.z*f,zMin(),zMax());const q=MU(a,b);cam.x+=p[0]-q[0];cam.y+=p[1]-q[1];lim()};
/* la primera visita: del faro al caballo; un toque se la salta */
const alCaballo=()=>{cam.x=K.x;cam.y=K.y-60*E_;cam.z=zBase();lim()};
const finIntro=()=>{if(!intro)return;const f=intro;intro=null;ani=null;alCaballo();R.classList.remove('ens');ocup=false;f()};
cv.addEventListener('pointerdown',e=>{if(intro){finIntro();return}if(ocup)return;pt.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId)}catch(_){}if(pt.size===1){mv=0;vx=vy=0;d0=0;tp=performance.now();if(ani){ani.r();ani=null}}else mv=99});
cv.addEventListener('pointermove',e=>{const a=pt.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1],t=performance.now(),q=max(8,t-tp);tp=t;a[0]=e.clientX;a[1]=e.clientY;if(pt.size===1){mv+=abs(dx)+abs(dy);if(mv<7)return;sigue=0;cam.x-=dx/cam.z;cam.y-=dy/cam.z;vx=vx*.6+dx/cam.z/q*1000*.4;vy=vy*.6+dy/cam.z/q*1000*.4;lim()}else{const[p,r]=[...pt.values()],d=hypot(p[0]-r[0],p[1]-r[1]);sigue=0;if(d0)zo(d/d0,(p[0]+r[0])/2,(p[1]+r[1])/2);d0=d}});
const finD=e=>{if(!pt.has(e.pointerId))return;pt.delete(e.pointerId);d0=0;if(performance.now()-tp>90)vx=vy=0;if(pt.size)return;if(mv<7&&e.type==='pointerup'&&!ocup)toca(...MU(e.clientX,e.clientY))};cv.addEventListener('pointerup',finD);cv.addEventListener('pointercancel',finD);
cv.addEventListener('wheel',e=>{e.preventDefault();if(ocup)return;sigue=0;if(e.ctrlKey||!e.shiftKey&&abs(e.deltaX)<1)zo(Math.exp(-e.deltaY*.0014),e.clientX,e.clientY);else{cam.x+=(e.deltaX||e.deltaY)/cam.z;if(!e.shiftKey)cam.y+=e.deltaY/cam.z;lim()}},{passive:false});
const sale=(a,b)=>{if(R.dataset.x)return;R.dataset.x=1;ocup=true;o.salir(a,b)};
function toca(a,b){R.classList.add('ya');if(hypot(a-K.x,b-(K.y-ALTO/2))<44*E_&&!K.ruta.length&&!K.h){o.tocaCab(()=>{for(const k in SK)delete SK[k];cara('S')});return}
 {let B=null;for(const[e,A]of GT)if(A.vis&&abs(a-A.x)<30*E_&&b<A.y+8*E_&&b>A.y-90*E_&&(!B||A.y>B[1].y))B=[e,A];if(B){const[e,A]=B,f=DIC[e.n]||['Hola'];A.nf=((A.nf===undefined?-1:A.nf)+1)%f.length;di(A,f[A.nf],2.6);A.r=[];A.s=0;A.w=2600;S_.hola&&S_.hola();return}}
 const d=destino(a,b);if(!d){S_.no&&S_.no();return}ve(...d)}
$('.atr').onclick=()=>sale(W/2,H/2);
$('.ver').onclick=()=>{if(ocup)return;sigue=0;cam.z>zMin()*1.06?vuela(MW/2,MH/2,zMin(),900):vuela(K.x,K.y-60*E_,zBase(),900)};
const tec=e=>{if(R.hidden||document.getElementById('luna')||document.getElementById('skm')||document.getElementById('ske'))return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(e.key==='Escape')$('.atr').click();else if(d&&!ocup){e.preventDefault();sigue=0;vuela(cam.x+d[0]*W*.35/cam.z,cam.y+d[1]*H*.35/cam.z,cam.z,260)}};addEventListener('keydown',tec);addEventListener('resize',mide);
return{el:R,carga:lista,
 abierto(){},arrancaT(fin){fin(W/2,H/2)},sueltaT(){ocup=false},
 async empieza(){S_.ambSi&&S_.ambSi();mide();cara('S');for(let i=0;i<60;i++)gente(33);
  if(o.primera&&!Q){cam.z=zBase();cam.x=4100;cam.y=1700;lim();R.classList.add('ens');const fin=new Promise(r=>{intro=r});requestAnimationFrame(cuadro);
   setTimeout(()=>{if(intro&&vivo)vuela(K.x,K.y-60*E_,zBase(),2600).then(finIntro)},500);await fin}
  else{alCaballo();requestAnimationFrame(cuadro);ocup=false}},
 vuelve(){R.hidden=false;delete R.dataset.x;S_.ambSi&&S_.ambSi();MON.lastChild.textContent=o.monedas?o.monedas():0;ocup=false;K.ruta=[];K.h=null;K.al=K.v=K.ro=K.le=K.be=K.lv=K.bv=0;cara('S');alCaballo();return PA(K.x,K.y-ALTO/2)},
 esconde(){R.hidden=true;S_.ambNo&&S_.ambNo()},ocupa(){ocup=true},libre(){ocup=false},
 fin(){vivo=false;S_.ambNo&&S_.ambNo();removeEventListener('keydown',tec);removeEventListener('resize',mide);R.remove()},
 dbg:{K,PAL,GT,GX,MOX,cam,paso,pinta,ve,toca,PA,MU,pisa,camino,destino,tapan,cara,zBase,zMin,zonas:ZON,conectores:CON,areas:AR,enA,junto,nodos:()=>NX.length,
  est:()=>({cam:{x:cam.x,y:cam.y,s:cam.z},pos:[K.x,K.y],zona:AR[K.z]&&AR[K.z].n,r:K.ruta.length,ocup,intro:!!intro}),
  ponCab:(X,Y,zn)=>{K.x=X;K.y=Y;K.z=(ZON[zn]||CON[zn]).i;K.ruta=[];K.h=null;K.v=K.al=K.ro=K.le=K.be=K.lv=K.bv=0},pon:c=>{cam.x=c.x??cam.x;cam.y=c.y??cam.y;cam.z=c.z??cam.z;lim()}}}};
