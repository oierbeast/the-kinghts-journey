/* Motor de los mapas pintados de la ciudad (El Puerto y El Distrito). El mapa es una sola pintura en 4 trozos; foreground.webp lleva lo que tapa a los personajes.
   El json de cada zona manda: zonas, conectores (E# escaleras, X# pasos de cebra, P# pasos), enlaces, obstaculos y oclusores, en pixeles del mapa. Las coordenadas son los PIES.
   CIUHD(C,o): C = lo propio de cada zona (ciudad/puerto/puerto.js, ciudad/distrito/distrito.js); o = lo que da index.html. Devuelve lo mismo que CIUPLAZA(o). */
window.CIUHD=function(C,o){'use strict';
const V=C.v,PRE=C.pre||''; /* pre='dia-': el juego de trozos de dia */
const Z=o.zona||{},DIR=C.dir,{min,max,abs,sin,cos,hypot,floor,round,ceil,random:rnd}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v,Q=matchMedia('(prefers-reduced-motion:reduce)').matches,S0=o.snd||{},S_=C.interior?new Proxy(S0,{get:(t,k)=>k==='ambSi'?()=>{}:t[k]}):S0;
const hs=(i,k=0)=>{const v=sin(i*127.1+k*74.7)*43758.5453;return v-floor(v)};
/* tamano del caballo en el mapa y cuanto es eso respecto a la plaza de El Centro (alli mide 98) */
const ALTO=C.alto,E_=ALTO/98,VESC=.75,G=12,SNAP=60;
/* ---- el mapa y por donde se pisa ---- */
const PERS=(C.pers||[]).map(p=>({...p}));let NAV=null,MW=4716,MH=2652,GW=0,GH=0;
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
 for(const p of PERS)if(!p.gato)OBS.push(forma([...Array(12).keys()].map(k=>[p.x+30*E_*.6*cos(k*.5236),p.y+18*E_*.6*sin(k*.5236)])));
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
const R=document.createElement('div');R.id='cium';R.dataset.mus=C.musica||'';R.innerHTML='<canvas></canvas><h3>'+(C.nombre)+'</h3><button class="atr" aria-label="Volver">‹</button><button class="ver" aria-label="Ver el puerto entero"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg></button><div class="pis">Arrastra para moverte · toca el suelo y tu caballo corre hasta allí</div><div class="dic"></div>';
const $=q=>R.querySelector(q),cv=$('canvas'),x=cv.getContext('2d');R.style.background='#04030e';
const MON=document.createElement('div');MON.className='mon';MON.innerHTML='<img alt="Monedas" src="ciudad/tienda/moneda.webp"><span></span>';MON.lastChild.textContent=o.monedas?o.monedas():0;R.appendChild(MON);
/* la tira del mapa: sale cuando tienes algun trozo (ciudad/trozos.js) y se abre al tocarla */
const TZ=document.createElement('button');TZ.className='trz';TZ.style.cssText='position:absolute;left:12px;top:calc(68px + env(safe-area-inset-top,0px));z-index:5;display:none;flex-direction:row;align-items:center;justify-content:center;gap:7px;width:92px;height:48px;padding:0;margin:0;white-space:nowrap;line-height:1;border-radius:14px;border:2px solid #e6c878;background:#0b0d1ce6;color:#f0dfb4;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer';R.appendChild(TZ);let ntz=0;
TZ.onclick=()=>{if(!ocup)CIUTROZOS.ver()};
function tira(){const n=window.CIUTROZOS?CIUTROZOS.n(o):0;if(n===ntz)return;ntz=n;TZ.style.display=n?'flex':'none';TZ.setAttribute('aria-label','El mapa: '+n+' de 5 trozos');TZ.textContent='';if(!n)return;const c=document.createElement('canvas');c.width=105;c.height=80;c.style.cssText='position:static;flex:none;width:40px;height:30px;border-radius:5px';const pon=()=>c.getContext('2d').drawImage(CIUTROZOS.hoja(n),0,0,105,80);pon();setTimeout(pon,600);const t=document.createElement('span');t.textContent=n+'/5';t.style.cssText='position:static;flex:none;color:#f0dfb4;font:800 14px Nunito,system-ui,sans-serif';TZ.append(c,t)}
/* ---- dibujos ---- */
const carga=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u}),IM={},pon=(q,k,u)=>carga(u).then(i=>{if(i)q[k]=i}),VEC=[...Array(20).keys()].map(k=>k+1).concat(25);
const obliga=u=>carga(u).then(i=>{if(!i)throw new Error('sin '+u);return i});
let TR=[],FG=null;const lista=fetch(DIR+C.nav+V).then(r=>{if(!r.ok)throw new Error('sin '+C.nav+'');return r.json()}).then(n=>{monta(n);pueblaTodo();return Promise.all([
 Promise.all(n.mapa.trozos.map(t=>obliga(DIR+PRE+t.img+V).then(i=>({...t,i})))).then(l=>{TR=l}),obliga(DIR+PRE+n.foreground+V).then(i=>{FG=i}),
 pon(IM,'moneda','ciudad/tienda/moneda.webp'),...Object.values(ROPAS).flatMap(p=>[...'senw'].map(d=>carga(p+d+'.webp').then(i=>{if(i)SK[p+d+'.webp']=i}))),...PERS.map(p=>pon(IM,'q'+p.id,'ciudad/pers/'+(p.im||p.id)+'.webp')),...(C.multitud?[pon(IM,'mgris','ciudad/pers/oficinista.webp')]:[]),
 ...VEC.map(k=>carga('ciudad/vec/'+k+'.webp').then(i=>{if(!i)return;const c=document.createElement('canvas'),e=min(1,300/i.naturalHeight),q=c.getContext('2d');c.width=round(i.naturalWidth*e);c.height=round(i.naturalHeight*e);q.drawImage(i,0,0,c.width,c.height);IM['p'+k]=c}))])}).then(()=>{});
/* ---- camara ---- */
let W=1,H=1,Dp=1,vivo=true,ocup=true,TI=0,vx=0,vy=0,ani=null,sigue=0,intro=null;const cam={x:0,y:0,z:.4,get s(){return this.z}};
/* zBase: el caballo se ve tan alto como en El Centro (alli, lo pintado mide unas 89 unidades) */
const zMin=()=>max(W/MW,H/MH),zMax=()=>max(1,zMin()),zBase=()=>cl(1.35*(W<700?.47:min(.62,max(.5,H/1550)))*89/ALTO,zMin(),zMax()),lim=()=>{cam.z=cl(cam.z,zMin(),zMax());const a=W/2/cam.z,b=H/2/cam.z;cam.x=cl(cam.x,a,max(a,MW-a));cam.y=cl(cam.y,b,max(b,MH-b))};
function mide(){W=innerWidth;H=innerHeight;Dp=min(2,devicePixelRatio||1);cv.width=round(W*Dp);cv.height=round(H*Dp);lim()}
const PA=(a,b)=>[(a-cam.x)*cam.z+W/2,(b-cam.y)*cam.z+H/2],MU=(a,b)=>[(a-W/2)/cam.z+cam.x,(b-H/2)/cam.z+cam.y];
function vuela(a,b,s,d){if(Q||d<2){cam.x=a;cam.y=b;cam.z=s;lim();return Promise.resolve()}const c={x:cam.x,y:cam.y,z:cam.z};return new Promise(r=>{ani&&ani.r();ani={t:0,d:d/1000,f:p=>{const e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;cam.x=c.x+(a-c.x)*e;cam.y=c.y+(b-c.y)*e;cam.z=c.z*Math.pow(s/c.z,e);lim()},r}})}
/* ---- el caballo ---- */
const GA={VEL:760*E_,ACE:2600*E_,FRE:2900*E_,ZAN:3.7,BOTE:42*E_,INC:.25,CAB:.21},K={x:0,y:0,z:0,ruta:[],al:0,sx:1,sy:1,c:'S',h:null,v:0,p:0,le:0,lv:0,be:0,bv:0,ro:0,lado:1,ant:0};
/* la ropa cuenta la historia: traje, corbata floja (tras el cine), en camisa (tras el atico) y marmol (al zarpar) */
const ROPAS={traje:'ciudad/pers/traje-',floja:'ciudad/pers/floja-',camisa:'ciudad/pers/camisa-',marmol:'mapa/marble-'},ropa=()=>{const h=window.CIUH,s=h&&h.on(o)?h.st:0;return s>=8?'marmol':s>=5?'camisa':s>=3?'floja':'traje'};
let RP=ropa(),FU=null;const PIEL=()=>{const p=ROPAS[RP];return{S:p+'s.webp',E:p+'e.webp',N:p+'n.webp',W:p+'w.webp'}},SK={},PV=[],cara=k=>{K.d=k;const s=PIEL(),u=s[k]||s.S;K.c=u;if(!SK[u]){SK[u]=new Image();SK[u].src=u}};
/* se cambia siempre a escondidas, con un fundido */
function muda(){if(FU||esc||ropa()===RP)return;const v=FU=document.createElement('div');v.className='muda';v.style.cssText='position:absolute;inset:0;z-index:30;background:#04030e;opacity:0;transition:opacity .45s;pointer-events:none';R.appendChild(v);v.offsetWidth;v.style.opacity=1;
 setTimeout(()=>{RP=ropa();cara(K.d||'S');v.style.opacity=0;setTimeout(()=>{v.remove();FU=null},500)},520)}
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
 const s=NAV.salida;if(!(AR[K.z].n===s.zona&&hypot(K.x-s.x,K.y-s.y)<s.radio))K.ens=0;else if(!K.ens&&!ocup&&!esc){K.ens=1;K.ruta=[];K.h=null;K.v=K.al=K.ro=0;C.pisaSalida?C.pisaSalida(API):sale(...PA(K.x,K.y-80))}}
const CT=document.createElement('canvas'),ct=CT.getContext('2d');
function caballo(x){const i=SK[K.c];if(!i||!i.naturalWidth)return;const S=PIEL().S,ref=SK[S]&&SK[S].naturalWidth?SK[S]:i,alto=ALTO/caja(ref).alto,pie=caja(i).pie;
 x.save();x.globalAlpha=.42;x.fillStyle='#0a0620';const so=max(.3,1-K.al/E_*.006);x.beginPath();x.ellipse(K.x+3*E_,K.y-3*E_,27*E_*so,10*E_*so,0,0,7);x.fill();x.globalAlpha=1;x.translate(K.x,K.y);const h=alto*K.sy,w=alto*i.naturalWidth/i.naturalHeight*K.sx;
 if(!K.h&&abs(K.le)+abs(K.be)<.004){x.drawImage(i,-w/2,-K.al-h*pie,w,h);x.restore();return}
 const e=K.ver?0:1,L=K.lado,n=48,nw=i.naturalWidth,nh=i.naturalHeight,sh=nh/n,pv=K.ro<0?-1:1;if(CT.width!==nw*2||CT.height!==nh){CT.width=nw*2;CT.height=nh}else ct.clearRect(0,0,nw*2,nh);
 for(let k=0;k<n;k++){const u=max(0,1-(k+.5)/n-.2)/.8,of=e*L*nh*K.be*Math.pow(u,1.5)*1.15+(K.v>180*E_?sin(TI*24-u*5)*4.5*u:0)+(1-e)*sin(K.p*6.28)*14*u;ct.drawImage(i,0,k*sh,nw,min(sh+1,nh-k*sh),nw/2+of,k*sh,nw,min(sh+1,nh-k*sh))}
 x.translate(L*pv*30*E_*e,-K.al-8*E_);x.rotate(L*e*(K.le*.75+K.ro)+(1-e)*sin(K.p*6.28)*.05);x.translate(-L*pv*30*E_*e,8*E_);x.drawImage(CT,-w,-h*pie,w*2,h);x.restore()}
function estela(x){for(const q of PV){const u=q.t/q.d;x.globalAlpha=.5*(1-u);x.fillStyle='#cfc4d6';x.beginPath();x.ellipse(q.x,q.y,q.r*(1+1.5*u),q.r*(.75+1.1*u),0,0,7);x.fill()}x.globalAlpha=1}
/* ---- vecinos: pasean por las mismas zonas que el caballo ---- */
const GT=new Map,GX=[],DIC=C.frases||{};
let LLANO=[];const azar=l=>l[floor(rnd()*l.length)];
function pueblaTodo(){const dp=window.CIUDEVP;window.CIUDEVP=null;/* dev/dev.js: caer en un sitio concreto */const sp=dp&&(ZON[dp.zona]||CON[dp.zona])?dp:(C.llega&&C.llega())||NAV.spawn;K.x=sp.x;K.y=sp.y;K.z=(ZON[sp.zona]||CON[sp.zona]).i;cam.x=K.x;cam.y=K.y;
 /* sitios anchos (no escaleras ni bordes) */
 LLANO=[...NX.keys()].filter(k=>!AR[NA_[k]].esc&&ADY[k].length>=8&&hypot(NX[k]-NAV.salida.x,NY[k]-NAV.salida.y)>200);
 for(let q=0;q<900&&GX.length<C.vecinos;q++){const k=azar(LLANO);if(hypot(NX[k]-K.x,NY[k]-K.y)<220||GX.some(e=>hypot(e.x-NX[k],e.y-NY[k])<120)||PERS.some(e=>hypot(e.x-NX[k],e.y-NY[k])<120))continue;GX.push({n:azar(VEC),x:NX[k],y:NY[k],z:NA_[k]})}
 for(let k=0;k<NMO*4&&MOX.length<NMO;k++)ponMo();
 for(const[zn,cx,cy,n,q]of C.palomas){const z=ZON[zn].i;for(let k=0,t=0;k<n&&t<200;t++){const X=cx+(rnd()-.5)*300,Y=cy+(rnd()-.5)*160;if(!enA(z,X,Y))continue;k++;PAL.push({q,z_:z,hx:X,hy:Y,x:X,y:Y,z:0,e:0,v:0,t:rnd()*2,m:rnd()<.5?1:-1,p:rnd()*6,c:rnd()<.2?'#a9a8bd':rnd()<.5?'#6a7392':'#535b7a'})}}
 C.multitud&&rutasM();C.monta&&C.monta(API)}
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
 x.scale(e,e);x.font='800 30px Nunito,system-ui,sans-serif';const L=lineas(x,t),w=max(62,...L.map(l=>x.measureText(l).width))+34,h=L.length*36+16;
 /* si se sale de la pantalla por un lado, se corre el globo y la punta se queda en quien habla */
 const m=x.getTransform(),me=(w/2+4)*m.a,CW=x.canvas.width,mx=m.e<0||m.e>CW?0:max(34-w/2,min(w/2-34,(m.e+me>CW-8?CW-8-m.e-me:m.e-me<8?8-m.e+me:0)/m.a));
 x.fillStyle='#f6efdc';x.strokeStyle='#2b2030';x.lineWidth=4;x.beginPath();x.roundRect(mx-w/2,-h-14,w,h,20);x.fill();x.stroke();x.beginPath();x.moveTo(-11,-16);x.lineTo(2,0);x.lineTo(11,-16);x.closePath();x.fill();x.beginPath();x.moveTo(-11,-14);x.lineTo(2,0);x.lineTo(11,-14);x.stroke();x.fillStyle='#2b2030';x.textAlign='center';x.textBaseline='middle';L.forEach((l,k)=>x.fillText(l,mx,-h-14+26+k*36));x.restore();x.globalAlpha=1}
const LIN=new Map,lineas=(x,t)=>{if(LIN.has(t))return LIN.get(t);const L=[];let a='';for(const p of t.split(' ')){const b=a?a+' '+p:p;if(a&&x.measureText(b).width>430){L.push(a);a=p}else a=b}L.push(a);LIN.set(t,L);return L};
let hab=3;function charla(dt){hab-=dt;if(hab<0&&!(HAB&&HAB.t>0)){hab=2.2+rnd()*3;const L=[...GT].filter(([e,A])=>!(A.gt>0)&&abs(A.x-cam.x)<W/2/cam.z-100&&abs(A.y-cam.y)<H/2/cam.z-160);if(L.length){const[e,A]=azar(L),f=DIC[e.n]||['Hola'];di(A,azar(f),2.3)}}
 for(const A of GT.values()){if(A.gt>0)A.gt-=dt;if(A.sv){A.st+=dt*2.6;A.sj=A.st<1?4*A.st*(1-A.st)*30*E_:0;if(A.st>=1)A.sv=A.sj=0}A.calma=(A.calma||0)-dt;if(K.v>150*E_&&!(A.calma>0)&&junto(A.z,K.z)&&hypot(A.x-K.x,A.y-K.y)<90){A.sv=1;A.st=0;A.calma=3;di(A,azar(['¡Eh!','¡Uy!','¡Cuidado!','¡Oye!']),1.3);S_.uy&&S_.uy()}}}
/* ---- lo vivo de la historia ---- */
let esc=0,HAB=null;const azarD=a=>a[floor(rnd()*a.length)];
for(const p of PERS){p.h=(p.alto||84)*E_;p.w=p.h*.5;p.f0=rnd()*6}
const dic=$('.dic');let dT=0;const dice=t=>{dic.textContent=t;dic.classList.add('on');clearTimeout(dT);dT=setTimeout(()=>dic.classList.remove('on'),2600)};
/* a donde ir: lo pinta ciudad/guia.js (tarjeta y flechas) */
let OBT='';const objetivo=t=>{OBT=t||''};
/* conversacion: lista de [quien,texto]; quien = personaje o 'yo'. Un toque pasa al siguiente */
/* si el personaje tiene ficha en ciudad/charlas.js, se abre la charla de cerca; si no, bocadillos */
function habla(L,fin){const CH=window.CIUCHARLA,F_=fin||(()=>{}),boc=()=>{HAB={L,k:-1,t:0,f:F_};sigueH()};if(!CH||!L.some(l=>CH.tiene(l[0]))){boc();return}
 HAB=null;ocup=true;CH({L,yo:PIEL().E,snd:S_}).then(ok=>{if(!vivo)return;ocup=false;ok?F_():boc()})}
function sigueH(){const h=HAB;if(!h)return;h.k++;if(h.k>=h.L.length){HAB=null;h.f();return}h.t=0;const[q,t]=h.L[h.k];h.q=q;h.tx=t;h.d=1.5+t.length*.052;if(q&&q!=='yo')q.salto=1;S_.hola&&S_.hola()}
function vaA(p){window.CIUCHARLA&&CIUCHARLA.pre(p.id,p.fondo);const c=cerca(p.x,p.y,200*E_*.6,ZON[p.zona].i).filter(([d])=>d>50*E_*.7).map(([d,k])=>[d+(abs(NX[k]-p.x)<44*E_*.8?90:0)+hypot(NX[k]-K.x,NY[k]-K.y)*.12,k]).sort((a,b)=>a[0]-b[0]),ya=[];
 for(const[,v]of c){if(ya.length>9)break;if(ya.some(k=>hypot(NX[k]-NX[v],NY[k]-NY[v])<44))continue;ya.push(v);if(hypot(NX[v]-K.x,NY[v]-K.y)>14&&!camino(K.x,K.y,K.z,NX[v],NY[v],NA_[v]).length)continue;ve(NX[v],NY[v],NA_[v],()=>charlaA(p));return true}return false}
let ECT=0;function charlaA(p){mira(p.x-K.x,p.y-K.y);const t=C.toca&&C.toca(API,p);if(!t&&p.eco&&window.CIUECOS){ocup=true;CIUECOS.habla(p.eco,{snd:S_,moneda:o.moneda}).then(ok=>{if(!vivo)return;ocup=false;if(ok){/* ya lo has visto como es */const n=(CIUECOS.hecho(p.eco)?'r-':'e-')+p.eco;if(p.im!==n){p.im=n;pon(IM,'q'+p.id,'ciudad/pers/'+n+'.webp')}const f=p.tras;p.tras=0;f&&f()}else habla([[p,p.frases[0]]])});return}if(!t){const f=p.frases||['...'];if(window.CIUCHARLA&&CIUCHARLA.tiene(p)){habla(f.map(t=>[p,t]));return}p.nf=((p.nf===undefined?-1:p.nf)+1)%f.length;habla([[p,f[p.nf]]])}}
function pPers(x,p){const i=IM['q'+p.id];if(!i)return;const h=p.h,w=h*i.width/i.height,b=p.gato||p.ritmo?0:sin(TI*2.1+p.f0)*.012,s=(p.sal||0)*26*E_+(p.al||0);p.w=w;x.globalAlpha=.34*(p.al?.6:1);x.fillStyle='#0a0620';x.beginPath();x.ellipse(p.x+3*E_,p.y,w*.44,w*.17,0,0,7);x.fill();x.globalAlpha=1;x.translate(p.x,p.y-s);if(p.ritmo){const u=abs(sin(TI*4.2));x.translate(0,-u*3*E_);x.rotate(sin(TI*4.2)*.04)}x.scale(p.m===-1?-1:1,1+b);x.drawImage(i,-w/2,-h*.97,w,h);
 if(p.luz&&p.luz()){x.globalCompositeOperation='lighter';const g=x.createRadialGradient(0,-h*.36,2,0,-h*.36,h*.5);g.addColorStop(0,'rgba(255,196,96,.75)');g.addColorStop(1,'rgba(255,170,60,0)');x.fillStyle=g;x.beginPath();x.arc(0,-h*.36,h*.5,0,7);x.fill()}}
function pAviso(){for(const p of PERS)if(p.gt>0)BOC.push([p.x,p.y-p.h*1.03-8,p.g,min(1,p.gt*5)]);for(const p of PERS)if(p.aviso&&p.aviso()&&!(META&&META.id===p.id)&&(!p.ve||p.ve())&&!HAB){const y=p.y-p.h*1.08-(8+4*sin(TI*4))*E_,q=E_*.62;x.save();x.translate(p.x,y);x.scale(q,q);x.fillStyle='#f0c24a';x.strokeStyle='#2b2030';x.lineWidth=5;x.beginPath();x.moveTo(-9,-46);x.lineTo(9,-46);x.lineTo(5,-16);x.lineTo(-5,-16);x.closePath();x.stroke();x.fill();x.beginPath();x.arc(0,-5,6,0,7);x.stroke();x.fill();x.restore()}
 if(HAB&&HAB.q){const h=HAB,al=min(1,h.t*6);if(h.q==='yo')BOC.push([K.x,K.y-ALTO-8,h.tx,al]);else BOC.push([h.q.x,h.q.y-h.q.h*1.03-8,h.tx,al])}}
let META=null,BRI=[],DES=null;
function pBrillo(){for(const b of BRI){const r=(90+14*sin(TI*3))*E_*.8;x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(b[0],b[1],2,b[0],b[1],r);g.addColorStop(0,'rgba('+b[2]+','+(.4+.16*sin(TI*3))+')');g.addColorStop(1,'rgba('+b[2]+',0)');x.fillStyle=g;x.beginPath();x.arc(b[0],b[1],r,0,7);x.fill();x.restore()}BRI.length=0;
 if(DES){const t=TI-DES[2],a=(t>.3&&t<.9)?sin((t-.3)/.6*3.14):(t>1.3&&t<1.9)?sin((t-1.3)/.6*3.14):0;if(t>2.4)DES=null;else if(a>0){x.save();x.globalCompositeOperation='lighter';const r=900,g=x.createRadialGradient(DES[0],DES[1],10,DES[0],DES[1],r);g.addColorStop(0,'rgba(255,214,140,'+.85*a+')');g.addColorStop(.25,'rgba(255,190,100,'+.3*a+')');g.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=g;x.beginPath();x.arc(DES[0],DES[1],r,0,7);x.fill();x.restore()}}}
/* llave u otro objeto del suelo */
const LLA=C.objeto?{...C.objeto,z:0}:null;const pLlave=x=>{const q=E_*.75,b=sin(TI*3)*3;x.save();x.globalAlpha=.3;x.fillStyle='#0a0620';x.beginPath();x.ellipse(LLA.x,LLA.y,14*q,5*q,0,0,7);x.fill();x.globalAlpha=1;x.translate(LLA.x,LLA.y-(20+b)*q);x.scale(q,q);x.rotate(-.5);x.lineWidth=9;x.lineCap='round';x.strokeStyle='#2b2030';const d=()=>{x.beginPath();x.arc(-11,0,8,0,7);x.moveTo(-3,0);x.lineTo(20,0);x.moveTo(19,0);x.lineTo(19,8);x.moveTo(12,0);x.lineTo(12,7);x.stroke()};d();x.lineWidth=4.5;x.strokeStyle='#f0c24a';d();x.restore();
 const u=(TI*.8)%1;x.globalAlpha=1-u;x.strokeStyle='#ffe9a8';x.lineWidth=2*E_;x.beginPath();x.ellipse(LLA.x,LLA.y,(16+30*u)*q,(7+13*u)*q,0,0,7);x.stroke()};
/* ---- la multitud que va al trabajo: rutas fijas, todos al mismo paso ---- */
const MUL=[];let RUT=[];
function rutasM(){const M=C.multitud;RUT=M.rutas.map(L=>{let R_=[];for(let i=0;i+1<L.length;i++){const[a,b]=[L[i],L[i+1]];R_=R_.concat(camino(a[0],a[1],ZON[a[2]].i,b[0],b[1],ZON[b[2]].i))}const p=[[L[0][0],L[0][1],ZON[L[0][2]].i],...R_];let d=0;const D=[0];for(let i=1;i<p.length;i++)D.push(d+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{p,D,d}}).filter(r=>r.d>200);
 const n=innerWidth<700?M.n*.62:M.n,T=RUT.reduce((a,r)=>a+r.d,0);for(const r of RUT){const k=max(1,round(n*r.d/T));for(let i=0;i<k;i++)MUL.push({r,s:(i+.2+rnd()*.6)*r.d/k,o:(rnd()-.5)*2,im:azarD(M.im),x:0,y:0,z:0,e:0,ve:104+rnd()*10})}for(const m of MUL)situa(m)}
function situa(m){const{p,D}=m.r;let i=m.i||1;if(D[i-1]>m.s)i=1;while(i<D.length-1&&D[i]<m.s)i++;m.i=i;const u=cl((m.s-D[i-1])/max(1,D[i]-D[i-1]),0,1),a=p[i-1],b=p[i],dx=b[0]-a[0],dy=b[1]-a[1],l=hypot(dx,dy)||1,X=a[0]+dx*u,Y=a[1]+dy*u,z=b[2],q=m.o*30*E_*.7;let ox=-dy/l*q,oy=dx/l*q*.6;if(!enA(z,X+ox,Y+oy)){ox*=.3;oy*=.3;if(!enA(z,X+ox,Y+oy))ox=oy=0}m.tx=X+ox;m.ty=Y+oy;m.z=z;m.m=dx<0?-1:1}
function multitud(dt){if(!MUL.length)return;const pas=(TI*2.1)%1,vi=pas<.62;for(const m of MUL){const d=hypot(m.x-K.x,(m.y-K.y)*1.5);m.e=max(0,m.e-dt);if(!m.e&&d<48*E_&&(K.ruta.length||m.x)){m.e=.9;m.em=1;if(rnd()<.35&&!HAB){m.g=azarD(C.multitud.frases);m.gt=1.3}S_.uy&&K.ruta.length&&rnd()<.4&&S_.uy()}
  if(vi&&!m.e)m.s+=m.ve*dt*1.6*(AR[m.z]&&AR[m.z].esc?VESC:1);if(m.s>m.r.d){m.s=0;m.i=1}situa(m);const q=m.x?1-Math.pow(.001,dt):1;m.x+=(m.tx-m.x)*q;m.y+=(m.ty-m.y)*q;if(abs(m.x-m.tx)>200)m.x=m.tx,m.y=m.ty;m.b=m.e?0:vi?sin(pas/.62*3.14):0;m.fa=min(1,m.s/70,(m.r.d-m.s)/70);if(m.gt>0)m.gt-=dt}}
function pMul(x,m){const i=m.im==='g'?IM.mgris:IM['p'+m.im];if(!i)return;const h=82*E_,w=h*i.width/i.height,s=m.b*7*E_;x.globalAlpha=.3*m.fa;x.fillStyle='#0a0620';x.beginPath();x.ellipse(m.x+3*E_,m.y,w*.44,w*.17,0,0,7);x.fill();x.globalAlpha=max(0,m.fa);x.translate(m.x,m.y-s);x.rotate(m.e?.12*m.m:m.b*.035*m.m);x.drawImage(i,-w/2,-h*.96,w,h);if(m.gt>0)BOC.push([m.x,m.y-h-6,m.g,min(1,m.gt*5)])}
/* ---- niveles: la chapa del suelo ---- */
const PL=(C.pl||[]).map(p=>({...p})),plAb=p=>{const i=PL.indexOf(p);return!!(o.dev||i<=0||o.hecho(PL[i-1].k)||o.hecho(p.k))};
function pNivel(p){const v=o.hecho(p.k),ab=plAb(p),q=.5+.5*sin(TI*3),c=v===1?['#ffe680','#e0a514','#8a6a00']:v===2?['#eef1f7','#a9b2c1','#636b7a']:v===3?['#ffb08a','#c8693a','#7a3a1a']:ab?['#f4ead0','#d8c597','#7d6a45']:['#8b8ca3','#6d6e88','#45465c'],R1=50*E_;x.save();x.translate(p.x,p.y);x.scale(1,.56);if(ab&&!v){x.globalAlpha=.25+.3*q;x.fillStyle='#ffd76a';x.beginPath();x.arc(0,0,R1*1.35,0,7);x.fill();x.globalAlpha=1}
 x.fillStyle='#1d1626';x.beginPath();x.arc(0,R1*.16,R1*1.06,0,7);x.fill();x.fillStyle=c[2];x.beginPath();x.arc(0,R1*.1,R1,0,7);x.fill();x.fillStyle=c[1];x.beginPath();x.arc(0,0,R1,0,7);x.fill();x.fillStyle=c[0];x.beginPath();x.arc(0,0,R1*.78,0,7);x.fill();x.fillStyle=c[2];x.textAlign='center';x.textBaseline='middle';x.font='900 '+R1*(ab?1:.8)+'px Nunito,system-ui,sans-serif';if(ab)x.fillText(p.n,0,R1*.06);else{x.beginPath();x.roundRect(-R1*.3,-R1*.08,R1*.6,R1*.46,R1*.08);x.fill();x.lineWidth=R1*.11;x.strokeStyle=c[2];x.beginPath();x.arc(0,-R1*.1,R1*.19,3.14,6.28);x.stroke()}x.restore()}
/* ---- pasos de cada cuadro ---- */
function vivos(dt){for(const p of PERS){if(p.gt>0)p.gt-=dt;if(p.z===undefined)p.z=ZON[p.zona].i;if(p.salto){p.salto-=dt*3.2;if(p.salto<0)p.salto=0;p.sal=4*p.salto*(1-p.salto)}if(p.gato)gato(p,dt)}
 if(HAB){HAB.t+=dt;if(HAB.t>HAB.d)sigueH()}multitud(dt);if(LLA&&LLA.ve()){LLA.z=ZON[LLA.zona].i;if(junto(LLA.z,K.z)&&hypot(K.x-LLA.x,(K.y-LLA.y)*1.5)<60*E_*.7){S_.mone&&S_.mone();LLA.coge(API)}}C.cada&&C.cada(API,dt);/* los dobles que aun no recuerdas brillan un poco */if(window.CIUECOS&&(ECT+=dt)>2.4){ECT=0;for(const p of PERS)if(p.eco&&!CIUECOS.hecho(p.eco))BRI.push([p.x,p.y-p.h*.8,'255,236,170'])}}
/* el gato: espera sentado y, cuando te acercas, salta al siguiente sitio de su camino (p.cam = [x,y,zona]) */
function gato(p,dt){const L=p.cam||[];if(p.g0===undefined){p.g0=0;p.sg=0}if(p.vu){p.vu.t+=dt/p.vu.d;const v=p.vu,u=min(1,v.t);p.x=v.a[0]+(v.b[0]-v.a[0])*u;p.y=v.a[1]+(v.b[1]-v.a[1])*u;p.al=4*u*(1-u)*(60+v.l*.22);if(u>=1){p.vu=null;p.al=0;p.z=ZON[v.b[2]].i;p.salto=.4}return}
 if(p.sigue&&!p.sigue())return;if(p.g0<L.length&&hypot(p.x-K.x,(p.y-K.y)*1.3)<190*E_*.75){const b=L[p.g0++],a=[p.x,p.y],l=hypot(b[0]-a[0],b[1]-a[1]);p.m=b[0]<a[0]?-1:1;p.vu={a,b,t:0,l,d:max(.45,l/620)};S_.salto&&S_.salto()}}
/* ---- camara de cine ---- */
const CINE_=()=>{ocup=true;esc=1;R.classList.add('ens');for(const q of['.atr','.ver','.mon','h3','.trz','.metro'])if($(q))$(q).style.opacity=0},FCINE=()=>{esc=0;ocup=false;R.classList.remove('ens');for(const q of['.atr','.ver','.mon','h3','.trz','.metro'])if($(q))$(q).style.opacity='';cv.style.transform=''};
/* plano libre: f(p) da {x,y,z,g}; g = giro en radianes (el lienzo se agranda para que no se vean esquinas) */
const plano=(d,f)=>new Promise(r=>{ani&&ani.r();sigue=0;if(Q){const c=f(1);cam.x=c.x;cam.y=c.y;cam.z=c.z;cv.style.transform='';r();return}ani={t:0,d,f:p=>{const c=f(p);cam.x=c.x;cam.y=c.y;cam.z=c.z;const a=W/2/c.z,b=H/2/c.z;cam.x=cl(cam.x,a,max(a,MW-a));cam.y=cl(cam.y,b,max(b,MH-b));const g=c.g||0,m=max(W/H,H/W),k=abs(cos(g))+abs(sin(g))*m;cv.style.transform=g?'rotate('+g+'rad) scale('+k+')':''},r}});
const API={GT,piel:()=>PIEL().S,di,zona:()=>AR[K.z].n,brillo:(a,b,c)=>BRI.push([a,b,c]),destello:(a,b)=>{DES=[a,b,TI]},K,PERS,MUL,cam,o,C,S_,R,habla,dice,objetivo,plano,CINE:CINE_,FCINE,ve,destino,cara,alCaballo:()=>alCaballo(),zMin:()=>zMin(),zBase:()=>zBase(),PA:(a,b)=>PA(a,b),meta:m=>{META=m},ocupa:v=>{ocup=v},pon:(x_,y_,zn)=>{K.x=x_;K.y=y_;K.z=ZON[zn].i;K.ruta=[];K.h=null;K.v=K.al=K.ro=0},p:id=>PERS.find(p=>p.id===id),sale:()=>sale(W/2,H/2),fondo:pre=>Promise.all(NAV.mapa.trozos.map(t=>obliga(DIR+pre+t.img+V).then(i=>({...t,i})))).then(l=>{TR=l}),get dim(){return[W,H,MW,MH]},rm:Q};
/* ---- monedas ---- */
const MOX=[],FLO=[];let tmo=0;const VMO=Z.monedas||{n:16,cada:7,vale:5},NMO=C.sinMonedas?0:12;function ponMo(){for(let q=0;q<60;q++){const k=azar(LLANO),X=NX[k],Y=NY[k];if(hypot(X-K.x,Y-K.y)<350||MOX.some(m=>hypot(m.x-X,m.y-Y)<280))continue;MOX.push({x:X,y:Y,z:NA_[k],p:rnd()*6});return}}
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
function personaje(px,py,pz,caja,dib,fan){const bx=floor(OX+caja[0]*ZZ),by=floor(OY+caja[1]*ZZ),bw=ceil(OX+caja[2]*ZZ)-bx,bh=ceil(OY+caja[3]*ZZ)-by;if(bx>cv.width||by>cv.height||bx+bw<0||by+bh<0)return;
 const T=tapan(px,py,pz).filter(q=>q.x<caja[2]&&q.x+q.w>caja[0]&&q.y<caja[3]&&q.y+q.h>caja[1]);
 if(!T.length){x.save();dib(x);x.restore();x.globalAlpha=1;return}
 if(AUX.width<bw||AUX.height<bh){AUX.width=max(AUX.width,bw);AUX.height=max(AUX.height,bh)}
 au.setTransform(1,0,0,1,0,0);au.globalCompositeOperation='source-over';au.globalAlpha=1;au.clearRect(0,0,AUX.width,AUX.height);au.setTransform(ZZ,0,0,ZZ,OX-bx,OY-by);au.save();dib(au);au.restore();au.globalAlpha=1;
 au.globalCompositeOperation='source-atop';au.imageSmoothingQuality='high';for(const q of T)au.drawImage(FG,q.sx,q.sy,q.w,q.h,q.x,q.y,q.w,q.h);au.globalCompositeOperation='source-over';
 x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(AUX,0,0,bw,bh,bx,by,bw,bh);x.restore();
 if(fan&&T.some(q=>q.w>190&&q.h>190)){au.setTransform(1,0,0,1,0,0);au.clearRect(0,0,AUX.width,AUX.height);au.setTransform(ZZ,0,0,ZZ,OX-bx,OY-by);au.save();dib(au);au.restore();au.globalAlpha=1;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=.42;x.drawImage(AUX,0,0,bw,bh,bx,by,bw,bh);x.restore()}}
const cj=(X,Y,a,ar,ab)=>[X-a*E_,Y-ar*E_,X+a*E_,Y+ab*E_];
function pinta(){const z=cam.z*Dp,ox=round(W*Dp/2-cam.x*z),oy=round(H*Dp/2-cam.y*z);ZZ=z;OX=ox;OY=oy;
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#04030e';x.fillRect(0,0,cv.width,cv.height);x.imageSmoothingQuality='high';
 /* los bordes de los cuartos se redondean igual a los dos lados: sin rendijas */
 for(const t of TR){const a=round(ox+t.x*z),b=round(oy+t.y*z),c=round(ox+(t.x+t.w)*z),d=round(oy+(t.y+t.h)*z);if(c>0&&d>0&&a<cv.width&&b<cv.height)x.drawImage(t.i,a,b,c-a,d-b)}
 x.setTransform(z,0,0,z,ox,oy);if(C.pinta){x.save();C.pinta(x,TI,API);x.restore()}
 if(K.h&&K.ruta.length){const f=K.ruta[K.ruta.length-1],q=.5+.5*sin(TI*8);x.lineWidth=4*E_;x.strokeStyle='rgba(255,214,60,.9)';x.beginPath();x.ellipse(f[0],f[1],(24+5*q)*E_,(12+3*q)*E_,0,0,7);x.stroke()}
 const P=[];
 for(const q of MOX)P.push([q.x,q.y,q.z,cj(q.x,q.y,22,60,12),c=>pMo(c,q)]);
 for(const[e,A]of GT){A.vis=0;P.push([A.x,A.y,A.z,cj(A.x,A.y,60,140,26),c=>vecino(c,e,A)])}
 for(const p of PAL)if(p.e===0)P.push([p.x,p.y,p.z_,cj(p.x,p.y,30,40,10),c=>pPal(c,p)]);
 P.push([K.x,K.y,K.z,cj(K.x,K.y,130,200,34),c=>{estela(c);caballo(c)},1]);
 for(const p of PL)pNivel(p);for(const p of PERS)if(!p.ve||p.ve())P.push([p.x,p.y,p.z,[p.x-110*E_,p.y-p.h*1.25-(p.al||0),p.x+110*E_,p.y+20*E_],c=>pPers(c,p)]);for(const m of MUL)P.push([m.x,m.y,m.z,cj(m.x,m.y,46,120,20),c=>pMul(c,m)]);if(LLA&&LLA.ve())P.push([LLA.x,LLA.y,LLA.z,cj(LLA.x,LLA.y,40,60,20),pLlave]);
 P.sort((a,b)=>a[1]-b[1]);for(const p of P)personaje(...p);pBrillo();pAviso();
 for(const p of PAL)if(p.e===1||p.e===3)pPal(x,p);
 if(K.gt>0)BOC.push([K.x,K.y-ALTO-8,K.g,min(1,K.gt*5)]);if(!API.calla)for(const q of BOC)bocadillo(...q);BOC.length=0;/* API.calla = 1: nadie habla (choque.js) */
 for(const f of FLO){const u=f.t/.9;x.globalAlpha=1-u*u;x.font='900 '+round(30*E_)+'px Nunito,system-ui,sans-serif';x.textAlign='center';x.lineWidth=7*E_;x.strokeStyle='#3a2206';x.fillStyle='#ffd84a';x.strokeText('+'+VMO.vale,f.x,f.y-46*E_*u);x.fillText('+'+VMO.vale,f.x,f.y-46*E_*u);x.globalAlpha=1}}
/* ---- bucle ---- */
const pt=new Map();
function paso(dt){TI+=dt;muda();tira();vivos(dt);gente(dt*1000);charla(dt);monedas(dt);aire(dt);if(K.gt>0)K.gt-=dt;K.sx+=(1-K.sx)*.2;K.sy+=(1-K.sy)*.2;corre(dt);
 if(ani){const a=ani;a.t+=dt;const p=min(1,a.t/a.d);a.f(p);if(p>=1&&ani===a){ani=null;a.r()}}else if(!pt.size&&!intro){if(sigue&&(K.h||K.ruta.length)){const q=1-Math.pow(.004,dt);cam.x+=(K.x-cam.x)*q;cam.y+=(K.y-60*E_-cam.y)*q;lim()}else if(abs(vx)+abs(vy)>4){cam.x-=vx*dt;cam.y-=vy*dt;const f=Math.pow(.04,dt);vx*=f;vy*=f;lim()}}}
let ul=0;const cuadro=t=>{if(!vivo)return;const dt=min(.05,(t-ul)/1000||0);ul=t;if(!document.hidden&&!R.hidden&&!window.CIUMMANO&&!(window.CIUCHARLA&&CIUCHARLA.abierta&&document.getElementById('cha'))){paso(dt);pinta()}requestAnimationFrame(cuadro)};
/* ---- dedos y raton ---- */
let mv=0,d0=0,tp=0;const zo=(f,a,b)=>{const p=MU(a,b);cam.z=cl(cam.z*f,zMin(),zMax());const q=MU(a,b);cam.x+=p[0]-q[0];cam.y+=p[1]-q[1];lim()};
/* la primera visita: del faro al caballo; un toque se la salta */
const alCaballo=()=>{cam.x=K.x;cam.y=K.y-60*E_;cam.z=zBase();lim()};
const finIntro=()=>{if(!intro)return;const f=intro;intro=null;ani=null;alCaballo();R.classList.remove('ens');ocup=false;f()};
cv.addEventListener('pointerdown',e=>{if(intro){finIntro();return}if(esc&&ani){ani.t=ani.d;return}if(ocup)return;pt.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId)}catch(_){}if(pt.size===1){mv=0;vx=vy=0;d0=0;tp=performance.now();if(ani){ani.r();ani=null}}else mv=99});
cv.addEventListener('pointermove',e=>{const a=pt.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1],t=performance.now(),q=max(8,t-tp);tp=t;a[0]=e.clientX;a[1]=e.clientY;if(pt.size===1){mv+=abs(dx)+abs(dy);if(mv<7)return;sigue=0;cam.x-=dx/cam.z;cam.y-=dy/cam.z;vx=vx*.6+dx/cam.z/q*1000*.4;vy=vy*.6+dy/cam.z/q*1000*.4;lim()}else{const[p,r]=[...pt.values()],d=hypot(p[0]-r[0],p[1]-r[1]);sigue=0;if(d0)zo(d/d0,(p[0]+r[0])/2,(p[1]+r[1])/2);d0=d}});
const finD=e=>{if(!pt.has(e.pointerId))return;pt.delete(e.pointerId);d0=0;if(performance.now()-tp>90)vx=vy=0;if(pt.size)return;if(mv<7&&e.type==='pointerup'&&!ocup)toca(...MU(e.clientX,e.clientY))};cv.addEventListener('pointerup',finD);cv.addEventListener('pointercancel',finD);
cv.addEventListener('wheel',e=>{e.preventDefault();if(ocup)return;sigue=0;if(e.ctrlKey||!e.shiftKey&&abs(e.deltaX)<1)zo(Math.exp(-e.deltaY*.0014),e.clientX,e.clientY);else{cam.x+=(e.deltaX||e.deltaY)/cam.z;if(!e.shiftKey)cam.y+=e.deltaY/cam.z;lim()}},{passive:false});
const sale=(a,b)=>{if(R.dataset.x)return;R.dataset.x=1;ocup=true;C.salir?C.salir(API,a,b):o.salir(a,b)};
/* la puerta a la que manda la historia (la de la flecha dorada). Se entra tocando la puerta, la flecha o el suelo de delante, y tambien si llegas andando hasta ella */
const pObj=()=>{const m=META,D=C.puertas||[];if(!m||m.x===undefined)return null;const en=e=>D.find(({r})=>m.x>r[0]-e&&m.x<r[2]+e&&m.y>r[1]-e&&m.y<r[3]+e);return(m.p?D[0]:en(0)||en(60))||null},entraP=p=>{const d=destino(p.x,p.y);d&&ve(...d,()=>{if(ocup)return;cara('N');p.f(API,p)})};
const tocaP=(p,a,b)=>a>p.r[0]&&a<p.r[2]&&b>p.r[1]&&b<p.r[3]||abs(a-META.x)<max(46*E_,34/cam.z)&&b>META.y-66/cam.z&&b<META.y+max(30*E_,24/cam.z);
function toca(a,b){R.classList.add('ya');if(HAB&&HAB.t>.25&&HAB.f){sigueH();return}
 {const p=pObj();if(p&&tocaP(p,a,b)){S_.edif&&S_.edif();entraP(p);return}}
 if(hypot(a-K.x,b-(K.y-ALTO/2))<44*E_&&!K.ruta.length&&!K.h){K.g=azar(C.piensa||['...']);K.gt=2.6;K.sy=.86;K.sx=1.1;S_.hola&&S_.hola();return}
 {const p=PERS.filter(p=>(!p.ve||p.ve())&&abs(a-p.x)<max(48*E_,p.w*.6)&&b<p.y+12*E_&&b>p.y-p.h*1.1).sort((p,q)=>q.y-p.y)[0];if(p){vaA(p);return}}
 {const p=PL.find(p=>hypot((a-p.x)/(64*E_),(b-p.y)/(38*E_))<1);if(p){if(!plAb(p)){S_.no&&S_.no();dice('Primero completa el '+(p.n-1));return}const d=destino(p.x,p.y);d&&ve(...d,()=>{const q=PA(p.x,p.y-20);ocup=true;setTimeout(()=>o.irNivel(p.k,...q),160)});return}}
 {const p=(C.puertas||[]).find(p=>a>p.r[0]&&a<p.r[2]&&b>p.r[1]&&b<p.r[3]&&(p.suelo||!AR.some(f=>f.i===K.z&&enA(f.i,a,b))));if(p){S_.edif&&S_.edif();const d=destino(p.x,p.y);d&&ve(...d,()=>{cara('N');p.f(API,p)});return}}
 {let B=null;for(const[e,A]of GT)if(A.vis&&abs(a-A.x)<30*E_&&b<A.y+8*E_&&b>A.y-90*E_&&(!B||A.y>B[1].y))B=[e,A];if(B){const[e,A]=B,f=DIC[e.n]||['Hola'];A.nf=((A.nf===undefined?-1:A.nf)+1)%f.length;di(A,f[A.nf],2.6);A.r=[];A.s=0;A.w=2600;S_.hola&&S_.hola();return}}
 const d=destino(a,b);if(!d){S_.no&&S_.no();return}ve(...d,()=>{const p=pObj();if(p&&!ocup&&hypot(K.x-p.x,(K.y-p.y)*1.3)<95*E_)entraP(p)})}
$('.atr').onclick=()=>sale(W/2,H/2);
$('.ver').onclick=()=>{if(ocup)return;sigue=0;cam.z>zMin()*1.06?vuela(MW/2,MH/2,zMin(),900):vuela(K.x,K.y-60*E_,zBase(),900)};
const tec=e=>{if(R.hidden||document.getElementById('luna')||document.getElementById('skm')||document.getElementById('ske'))return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(e.key==='Escape')$('.atr').click();else if(d&&!ocup){e.preventDefault();sigue=0;vuela(cam.x+d[0]*W*.35/cam.z,cam.y+d[1]*H*.35/cam.z,cam.z,260)}};addEventListener('keydown',tec);addEventListener('resize',mide);
return{el:R,carga:lista,
 abierto(){},arrancaT(fin){fin(W/2,H/2)},sueltaT(){ocup=false},
 async empieza(){S_.ambSi&&S_.ambSi();mide();cara('S');for(let i=0;i<60;i++)gente(33);
  if(o.primera&&!Q&&!C.sinIntro){cam.z=zBase();cam.x=C.intro[0];cam.y=C.intro[1];lim();R.classList.add('ens');const fin=new Promise(r=>{intro=r});requestAnimationFrame(cuadro);
   setTimeout(()=>{if(intro&&vivo)vuela(K.x,K.y-60*E_,zBase(),2600).then(finIntro)},500);await fin}
  else{alCaballo();requestAnimationFrame(cuadro);ocup=false}
  if(!C.interior&&window.CIUMETRO)CIUMETRO.boton(R,(C.dir.match(/ciudad\/(\w+)\/$/)||[])[1],{o,snd:S_,libre:()=>!ocup,ocupa:v=>{ocup=v}});C.entra&&C.entra(API)},
 vuelve(){R.hidden=false;delete R.dataset.x;S_.ambSi&&S_.ambSi();MON.lastChild.textContent=o.monedas?o.monedas():0;ocup=false;K.ruta=[];K.h=null;K.al=K.v=K.ro=K.le=K.be=K.lv=K.bv=0;cara('S');alCaballo();C.vuelve&&C.vuelve(API);return PA(K.x,K.y-ALTO/2)},
 esconde(){R.hidden=true;S_.ambNo&&S_.ambNo()},ocupa(){ocup=true},libre(){ocup=false},
 fin(){vivo=false;C.fin&&C.fin();S_.ambNo&&S_.ambNo();removeEventListener('keydown',tec);removeEventListener('resize',mide);R.remove()},
 dbg:{guia:()=>({t:OBT,m:META}),API,PERS,MUL,PL,vaA,K,PAL,GT,GX,MOX,cam,paso,pinta,ve,toca,PA,MU,pisa,camino,destino,tapan,cara,zBase,zMin,zonas:ZON,conectores:CON,areas:AR,enA,junto,nodos:()=>NX.length,
  est:()=>({cam:{x:cam.x,y:cam.y,s:cam.z},pos:[K.x,K.y],zona:AR[K.z]&&AR[K.z].n,r:K.ruta.length,ocup,intro:!!intro}),
  ponCab:(X,Y,zn)=>{K.x=X;K.y=Y;K.z=(ZON[zn]||CON[zn]).i;K.ruta=[];K.h=null;K.v=K.al=K.ro=K.le=K.be=K.lv=K.bv=0},pon:c=>{cam.x=c.x??cam.x;cam.y=c.y??cam.y;cam.z=c.z??cam.z;lim()}}}};
