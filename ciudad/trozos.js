/* Los cinco trozos del mapa de la isla (historia en CONTEXT.md, punto 5). Un solo dibujo de 1200x800 cortado por roturas compartidas: al juntarlos, encajan.
   CIUTROZOS.ver({n,nuevo,texto,snd}) enseña los n primeros; con `nuevo`, ese se ve de cerca y luego encaja. Devuelve una promesa al cerrar.
   CIUTROZOS.tira(R,o) pone el boton pequeño en los mapas de la ciudad (lo llama ciudad/hd.js). Cuantos llevas lo dice CIUH.trozos (ciudad/distrito/distrito.js). */
window.CIUTROZOS=(()=>{'use strict';
const W0=1200,H0=800,hs=i=>{const v=Math.sin(i*127.1+31.7)*43758.5453;return v-Math.floor(v)},su=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)};
/* una rotura: de a a b, con dientes */
const rota=(a,b,s,amp=15)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(3,Math.round(d/27)),L=[a];for(let i=1;i<n;i++){const u=i/n+(hs(s+i*3)-.5)*.5/n,q=(hs(s+i*7)-.5)*2*amp;L.push([a[0]+(b[0]-a[0])*u-(b[1]-a[1])/d*q,a[1]+(b[1]-a[1])*u+(b[0]-a[0])/d*q])}L.push(b);return L};
const P={a:[14,16],b:[402,10],c:[798,18],d:[1186,12],e:[18,402],f:[396,396],g:[604,404],h:[804,398],i:[1184,404],j:[12,786],k:[598,790],l:[1188,784]};
const B={ab:4,bc:4,cd:4,ae:4,di:4,ej:4,jk:4,kl:4,il:4},S={};let ns=1;const lado=(p,q)=>{const k=p+q,r=q+p;if(S[k])return S[k];if(S[r])return[...S[r]].reverse();return S[k]=rota(P[p],P[q],ns++*50,B[k]||B[r]||15)};
const FOR=['abfe','bchgf','cdih','ghilk','efgkj'].map(s=>{const v=[...s],L=[];v.forEach((p,i)=>L.push(...lado(p,v[(i+1)%v.length]).slice(0,-1)));return L});
/* el camino, en saltos de L, de un trozo al siguiente */
const RUTA=[[100,110],[210,165],[265,275],[375,220],[485,165],[540,275],[650,330],[760,275],[870,220],[980,165],[1035,275],[1090,385],[980,440],[870,495],[925,605],[815,660],[705,605],[595,550],[485,605],[375,550],[265,605],[210,495],[100,550]];
const T='#50301c',ROJO='#bd2a2a';
function dibujo(x){const g=x.createRadialGradient(600,380,80,600,400,760);g.addColorStop(0,'#ecc67c');g.addColorStop(1,'#cda562');x.fillStyle=g;x.fillRect(0,0,W0,H0);
 for(let i=0;i<46;i++){const a=hs(i)*W0,b=hs(i+99)*H0,r=40+hs(i+7)*90,q=x.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,i%3?'rgba(120,78,34,.13)':'rgba(255,226,150,.2)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(a-r,b-r,2*r,2*r)}
 x.lineCap=x.lineJoin='round';const tr=(L,c=T,w=8,cierra)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();L.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));cierra&&x.closePath();x.stroke()},caja=(L,c)=>{x.fillStyle=c;x.beginPath();L.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fill();tr(L,T,7,1)};
 /* pliegues */for(const a of[200,600,1000])tr([[a,0],[a+6,H0]],'rgba(140,92,48,.45)',4);for(const b of[200,600])tr([[0,b+4],[W0,b-6]],'rgba(140,92,48,.45)',4);
 /* costa y olas */tr([[1200,560],[1130,610],[1080,700],[960,716],[860,752],[740,730],[660,770],[600,740]]);
 for(const[a,b]of[[300,740],[560,690],[420,470],[330,420],[1130,740],[60,720],[480,770],[1010,770]]){x.strokeStyle=T;x.lineWidth=6;x.beginPath();x.arc(a,b+14,24,Math.PI*1.2,Math.PI*1.8);x.stroke()}
 /* la isla */caja([[52,470],[120,440],[190,446],[262,478],[300,560],[288,640],[210,672],[120,654],[52,620],[34,545]],'#d6b36c');
 tr([[150,600],[158,556]],T,8);for(const a of[-1,1])tr([[158,556],[158+a*24,546],[158+a*38,566]],'#3f6b3a',8);
 /* cine */caja([[300,120],[300,62],[374,62],[374,120]],'#a8463c');caja([[290,84],[384,84],[384,64],[290,64]],'#f5cf62');caja([[326,120],[326,98],[348,98],[348,120]],'#4a2417');
 /* tiovivo */tr([[694,118],[694,72]],T,6);tr([[766,118],[766,72]],T,6);tr([[730,118],[730,72]],T,6);caja([[676,74],[730,34],[784,74]],'#c65447');caja([[682,128],[682,116],[778,116],[778,128]],'#ecdcb8');x.fillStyle='#ecdcb8';x.strokeStyle=T;x.lineWidth=5;for(const a of[712,748]){x.beginPath();x.ellipse(a,97,13,9,0,0,7);x.fill();x.stroke()}
 /* torre */caja([[1112,300],[1112,150],[1124,150],[1124,118],[1156,118],[1156,150],[1168,150],[1168,300]],'#8d99a5');tr([[1140,118],[1140,84]],T,7);x.fillStyle='#f7c94c';for(let i=0;i<5;i++)for(const a of[1124,1144])x.fillRect(a,164+i*26,11,13);
 /* faro */caja([[656,540],[668,450],[700,450],[712,540]],'#ece4d6');caja([[668,450],[668,424],[700,424],[700,450]],'#f7bf3f');caja([[658,424],[684,396],[710,424]],T);
 /* barca */caja([[352,664],[478,664],[454,704],[376,704]],'#9a5f34');tr([[412,664],[412,576]],T,7);caja([[418,582],[418,650],[466,650]],'#ece4d6');
 /* la ruta: rayas en L y un punto en cada caida */
 x.strokeStyle=ROJO;x.lineWidth=11;x.setLineDash([24,17]);for(let i=1;i<RUTA.length;i++){const a=RUTA[i-1],b=RUTA[i],l=Math.abs(b[0]-a[0])>Math.abs(b[1]-a[1])?[b[0],a[1]]:[a[0],b[1]];x.beginPath();x.moveTo(...a);x.lineTo(...l);x.lineTo(...b);x.stroke()}x.setLineDash([]);
 x.fillStyle=ROJO;for(const p of RUTA.slice(0,-1)){x.beginPath();x.arc(p[0],p[1],13,0,7);x.fill()}const f=RUTA[RUTA.length-1];x.lineWidth=14;tr([[f[0]-22,f[1]-22],[f[0]+22,f[1]+22]],ROJO,14);tr([[f[0]+22,f[1]-22],[f[0]-22,f[1]+22]],ROJO,14)}
let PZ=null;const camino=(x,L)=>{x.beginPath();L.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath()};
const piezas=()=>{if(PZ)return PZ;const m=document.createElement('canvas');m.width=W0;m.height=H0;dibujo(m.getContext('2d'));return PZ=FOR.map(L=>{const c=document.createElement('canvas');c.width=W0;c.height=H0;const x=c.getContext('2d');x.save();camino(x,L);x.clip();x.drawImage(m,0,0);x.strokeStyle='rgba(70,40,18,.35)';x.lineWidth=46;x.filter='blur(12px)';camino(x,L);x.stroke();x.restore();x.lineJoin='round';x.strokeStyle=T;x.lineWidth=7;camino(x,L);x.stroke();return c})};
const caja_=i=>{const X=FOR[i].map(p=>p[0]),Y=FOR[i].map(p=>p[1]),a=Math.min(...X),b=Math.min(...Y);return[a,b,Math.max(...X)-a,Math.max(...Y)-b]};
/* huecos: los que faltan, a rayas */
const hueco=(x,i,k=1)=>{x.save();x.setLineDash([14,14]);x.lineWidth=4*k;x.strokeStyle='rgba(240,215,148,.4)';x.fillStyle='rgba(240,215,148,.06)';camino(x,FOR[i]);x.fill();x.stroke();x.restore()};
const PISTA=['','En el borde hay dibujado un cine.','En el borde hay dibujado un tiovivo.','En el borde hay dibujada una torre.','En el borde hay dibujado un faro.','En el borde hay dibujada una barca.'];
const total=()=>window.CIUH?window.CIUH.trozos:0;
function ver(op={}){return new Promise(fin=>{const n=op.n===undefined?total():op.n,nu=op.nuevo||0,son=k=>{try{op.snd&&op.snd[k]&&op.snd[k]()}catch(_){}},Q=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const V=document.createElement('div');V.id='citro';V.setAttribute('role','dialog');V.setAttribute('aria-label','El mapa, '+n+' de 5 trozos');V.style.cssText='position:fixed;inset:0;z-index:9150;background:#0a0e14f2;opacity:0;transition:opacity .3s;user-select:none;-webkit-user-select:none;touch-action:manipulation';
 V.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><div style="position:absolute;left:0;right:0;bottom:calc(20px + env(safe-area-inset-bottom,0px));text-align:center;padding:0 20px"><p style="margin:0 auto 6px;max-width:560px;color:#f4ead0;font:700 clamp(19px,2.4vw,25px)/1.3 \'Cormorant Garamond\',Georgia,serif;text-shadow:0 2px 6px #000"></p><p style="margin:0 auto 14px;max-width:560px;color:#e6c878;font:700 clamp(17px,2vw,21px)/1.3 \'Cormorant Garamond\',Georgia,serif"></p><button style="display:inline-block;text-align:center;min-width:150px;min-height:48px;padding:0 22px;border-radius:24px;border:2px solid #e6c878;background:#201a10;color:#f4ead0;font:800 16px Nunito,system-ui,sans-serif;cursor:pointer"></button></div>';
 const[p1,p2]=V.querySelectorAll('p'),bt=V.querySelector('button');p1.textContent=op.texto||(n<5?'El mapa. '+n+' de 5 trozos.':'El mapa, entero.');p2.textContent=op.pista!==undefined?op.pista:PISTA[n]||'';bt.textContent=nu?'Guardar':'Cerrar';
 document.body.appendChild(V);const cv=V.querySelector('canvas'),x=cv.getContext('2d'),pz=piezas();let vivo=1,t0=0;V.offsetWidth;V.style.opacity=1;if(nu)son('mone');
 const cierra=()=>{if(!vivo)return;vivo=0;removeEventListener('keydown',te,true);V.style.opacity=0;setTimeout(()=>{V.remove();fin()},300)},te=e=>{if(e.key==='Escape'||e.key==='Enter'){e.preventDefault();e.stopPropagation();cierra()}};addEventListener('keydown',te,true);bt.onclick=cierra;
 const pinta=t=>{if(!vivo)return;t0=t0||t;const s=Q?9:(t-t0)/1000,D=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;if(cv.width!==Math.round(W*D)||cv.height!==Math.round(H*D)){cv.width=Math.round(W*D);cv.height=Math.round(H*D)}
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);const alto=H-190,u=nu?su((s-1.5)/.9):1,e1=Math.min((W-20)/W0,(alto-20)/H0,1.1);let cx=W0/2,cy=H0/2,e=e1;
  if(nu){const[a,b,w,h]=caja_(nu-1),e0=Math.min((W-50)/w,(alto-50)/h,1.3);e=e0+(e1-e0)*u;cx=a+w/2+(W0/2-a-w/2)*u;cy=b+h/2+(H0/2-b-h/2)*u}
  x.translate(W/2,10+alto/2);x.scale(e,e);x.translate(-cx,-cy);
  for(let i=0;i<5;i++){const es=i===nu-1,al=es?1:u;x.globalAlpha=al;if(i>=n){hueco(x,i);continue}x.save();if(es){const q=su(s/.45),z=1.25-.25*q;const[a,b,w,h]=caja_(i);x.globalAlpha=q;x.translate(a+w/2,b+h/2);x.scale(z,z);x.rotate((1-q)*-.12);x.translate(-a-w/2,-b-h/2)}x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=16*D;x.shadowOffsetY=6*D;x.drawImage(pz[i],0,0);x.restore()}
  x.globalAlpha=1;requestAnimationFrame(pinta)};requestAnimationFrame(pinta)})}
function tira(R,o,api){const h=window.CIUH;if(!h||!h.on(o))return;const b=document.createElement('button');b.className='trz';b.style.cssText='position:absolute;left:12px;top:calc(68px + env(safe-area-inset-top,0px));width:76px;height:54px;padding:0;border:1.5px solid #e6c878;border-radius:12px;background:#0a0a0ae0;cursor:pointer;overflow:hidden;-webkit-tap-highlight-color:transparent';const c=document.createElement('canvas');c.width=152;c.height=108;c.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';b.appendChild(c);R.appendChild(b);let va=-1;
 const pone=()=>{const n=h.trozos;if(n===va)return;va=n;b.hidden=!n;b.style.display=n?'block':'none';if(!n)return;b.setAttribute('aria-label','El mapa: '+n+' de 5 trozos');const x=c.getContext('2d'),e=.118;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,152,108);x.setTransform(e,0,0,e,5,7);piezas().forEach((p,i)=>i<n?x.drawImage(p,0,0):hueco(x,i,4))};
 pone();let visto=0;const iv=setInterval(()=>{if(R.isConnected)visto=1;else if(visto){clearInterval(iv);return}pone()},500);
 b.onclick=e=>{e.stopPropagation();if(!api.libre())return;api.ocupa(true);ver({snd:o.snd}).then(()=>api.ocupa(false))}}
return{ver,tira,piezas}})();
